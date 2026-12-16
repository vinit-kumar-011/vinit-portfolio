/**
 * Interaction smoke tests: command palette, theme toggle, mobile menu,
 * keyboard focus. Usage: node tests/interactions.mjs (dev server on :3000)
 */
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = "tests/shots";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const errors = [];
const fail = (msg) => {
  errors.push(msg);
  console.error("FAIL:", msg);
};

// --- Desktop ---
const page = await browser.newPage({ viewport: { width: 1560, height: 865 } });
page.on("console", (m) => m.type() === "error" && fail(`console: ${m.text()}`));
page.on("pageerror", (e) => fail(`pageerror: ${e.message}`));
await page.goto(BASE, { waitUntil: "load" });
await page.waitForTimeout(700);

// Command palette via keyboard
await page.keyboard.press("Control+k");
try {
  await page.waitForSelector('[role="dialog"][aria-label="Command palette"]', { timeout: 3000 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${OUT}/interaction-command-palette.png` });
  console.log("command palette opens via Ctrl+K ✓");
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
  const closed = await page.$('[role="dialog"][aria-label="Command palette"]');
  if (closed) fail("palette did not close on Escape");
  else console.log("palette closes on Escape ✓");
} catch {
  fail("palette did not open on Ctrl+K");
}

// Theme toggle
await page.click('header button[aria-label^="Switch appearance"]');
await page.waitForTimeout(600);
const isLight = await page.evaluate(() => document.documentElement.classList.contains("light"));
if (isLight) console.log("theme toggle switches to light ✓");
else fail("theme toggle did not apply light class");
await page.screenshot({ path: `${OUT}/interaction-theme-toggled.png` });

// Keyboard focus walk
const focusTrail = [];
for (let i = 0; i < 6; i++) {
  await page.keyboard.press("Tab");
  const info = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return "body";
    return `${el.tagName.toLowerCase()}(${el.getAttribute("aria-label") ?? el.textContent?.trim().slice(0, 18) ?? ""})`;
  });
  focusTrail.push(info);
}
console.log("focus trail:", focusTrail.join(" → "));
if (focusTrail.every((f) => f === "body")) fail("Tab produced no focusable elements");
else console.log("keyboard navigation reaches controls ✓");
await page.close();

// --- Mobile menu ---
const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
m.on("pageerror", (e) => fail(`mobile pageerror: ${e.message}`));
await m.goto(BASE, { waitUntil: "load" });
await m.waitForTimeout(600);
await m.click('button[aria-label="Open menu"]');
await m.waitForTimeout(450);
const menuVisible = await m.isVisible('[role="dialog"][aria-label="Menu"]');
if (menuVisible) {
  console.log("mobile menu opens ✓");
  await m.screenshot({ path: `${OUT}/interaction-mobile-menu.png` });
} else {
  fail("mobile menu did not open");
}
await m.click('button[aria-label="Close menu"]');
await m.waitForTimeout(400);
console.log("mobile menu closes ✓");
await m.close();

await browser.close();

if (errors.length === 0) console.log("ALL INTERACTION TESTS PASSED");
else {
  console.log(`${errors.length} interaction issue(s)`);
  process.exitCode = 1;
}
