/**
 * Stage E motion recordings (Playwright frame sequences; ffmpeg is not
 * available in this environment). Two recordings:
 *   1. card stack next×2 / prev×1 / direct-select (tests/recordings/stage-e-stack/)
 *   2. hero → Selected Work scroll transition (tests/recordings/stage-e-scroll/)
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = "http://localhost:3000";
const browser = await chromium.launch();

// ------------------------------------------------------------- stack frames
{
  mkdirSync("tests/recordings/stage-e-stack", { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(900);
  await page.locator("#work").scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);

  let n = 0;
  async function burst(label) {
    for (let i = 0; i < 6; i += 1) {
      await page.screenshot({ path: `tests/recordings/stage-e-stack/${String(n).padStart(3, "0")}-${label}.png` });
      n += 1;
      await page.waitForTimeout(130);
    }
  }

  await burst("rest");
  await page.locator('#work button[aria-label="Show next project"]').click();
  await burst("next-1");
  await page.locator('#work button[aria-label="Show next project"]').click();
  await burst("next-2");
  await page.locator('#work button[aria-label="Show previous project"]').click();
  await burst("prev-1");
  await page.locator('#work button[data-project-selection="shramik"]').click();
  await burst("direct-shramik");
  await ctx.close();
}

// ------------------------------------------------------------ scroll frames
{
  mkdirSync("tests/recordings/stage-e-scroll", { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(2600); // entrance choreography

  let n = 0;
  for (let step = 0; step <= 14; step += 1) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), step * 60);
    await page.waitForTimeout(90);
    await page.screenshot({ path: `tests/recordings/stage-e-scroll/${String(n).padStart(3, "0")}-handoff.png` });
    n += 1;
  }
  await ctx.close();
}

await browser.close();
console.log("stage-e frame recordings written to tests/recordings/");
