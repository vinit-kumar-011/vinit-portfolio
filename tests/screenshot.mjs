/**
 * Screenshot harness for visual QA against the reference.
 * Usage: node tests/screenshot.mjs  (dev server must be running on :3000)
 */
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const OUT = "tests/shots";
mkdirSync(OUT, { recursive: true });

const targets = [
  { name: "hero-1560x865-dark", width: 1560, height: 865, theme: "dark" },
  { name: "hero-1560x865-light", width: 1560, height: 865, theme: "light" },
  { name: "hero-1440x900-dark", width: 1440, height: 900, theme: "dark" },
  { name: "hero-1280x800-dark", width: 1280, height: 800, theme: "dark" },
  { name: "hero-1100x800-dark", width: 1100, height: 800, theme: "dark" },
  { name: "hero-1024x768-dark", width: 1024, height: 768, theme: "dark" },
  { name: "hero-768x1024-dark", width: 768, height: 1024, theme: "dark" },
  { name: "hero-430x932-dark", width: 430, height: 932, theme: "dark" },
  { name: "hero-390x844-dark", width: 390, height: 844, theme: "dark" },
  { name: "hero-320x700-dark", width: 320, height: 700, theme: "dark" },
  { name: "hero-390x844-light", width: 390, height: 844, theme: "light" },
];

const browser = await chromium.launch();
const errors = [];

for (const t of targets) {
  const context = await browser.newContext({
    viewport: { width: t.width, height: t.height },
    deviceScaleFactor: 1,
  });
  await context.addInitScript((theme) => {
    window.localStorage.setItem("theme", theme);
  }, t.theme);
  const page = await context.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`[${t.name}] ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`[${t.name}] pageerror: ${err.message}`));
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(2400); // let the entrance settle
  await page.screenshot({ path: `${OUT}/${t.name}.png` });

  // horizontal overflow check
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  if (overflow > 1) errors.push(`[${t.name}] horizontal overflow: ${overflow}px`);

  await context.close();
  console.log(`captured ${t.name}`);
}

await browser.close();

if (errors.length) {
  console.log("ISSUES:");
  for (const e of errors) console.log(" -", e);
} else {
  console.log("no console errors, no overflow");
}
