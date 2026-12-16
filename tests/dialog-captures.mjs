/** Stage D.5 dialog QA captures. */
import { chromium } from "playwright";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "load" });
await page.waitForTimeout(600);

for (const [id, name] of [["shramik", "SHRAMIK"], ["polarlog", "PolarLog"]]) {
  await page.locator(`#home button[aria-label="Open ${name} project preview"]`).click();
  await page.waitForSelector('[role="dialog"][aria-labelledby]', { timeout: 2000 });
  await page.waitForTimeout(350);
  await page.screenshot({ path: `/tmp/dialog-${id}.png` });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
}

await ctx.close();
await browser.close();
console.log("dialog captures done");
