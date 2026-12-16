/**
 * Stage D motion recordings. Captures webm clips of:
 *   1. entrance-desktop.webm — first-visit cinematic entrance (1280×800)
 *   2. interactions-desktop.webm — panel hover + dialog + theme reveal
 *   3. entrance-mobile.webm — mobile entrance + rhythm (390×844)
 */
import { chromium } from "playwright";
import { mkdirSync, renameSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const BASE = "http://localhost:3000";
const OUT = "tests/recordings";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

async function record(name, viewport, script) {
  const dir = join(OUT, `.tmp-${name}`);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({
    viewport,
    recordVideo: { dir, size: viewport },
  });
  const page = await ctx.newPage();
  await script(page);
  await ctx.close();
  const file = readdirSync(dir).find((f) => f.endsWith(".webm"));
  if (file) {
    renameSync(join(dir, file), join(OUT, `${name}.webm`));
    rmSync(dir, { recursive: true, force: true });
    console.log(`recorded ${name}.webm`);
  }
}

// 1 — first-visit entrance (fresh context, no sessionStorage).
await record("entrance-desktop", { width: 1280, height: 800 }, async (page) => {
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(3200);
});

// 2 — hover affordance, dialog open/close, theme circular reveal.
await record("interactions-desktop", { width: 1280, height: 800 }, async (page) => {
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(2800);
  const brief = page.locator("#home button[aria-label=\"Open BriefReady project preview\"]");
  await brief.hover();
  await page.waitForTimeout(900);
  await brief.click();
  await page.waitForTimeout(1400);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(700);
  await page.locator('button[aria-label^="Switch appearance"]').click();
  await page.waitForTimeout(1200);
  await page.locator('button[aria-label^="Switch appearance"]').click();
  await page.waitForTimeout(1200);
});

// 3 — mobile entrance + composition.
await record("entrance-mobile", { width: 390, height: 844 }, async (page) => {
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(3400);
});

await browser.close();
console.log("recordings complete");
