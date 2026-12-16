/** QA captures: #work section (both themes) + light hero controls area. */
import { chromium } from "playwright";

const browser = await chromium.launch();
for (const theme of ["dark", "light"]) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
  const page = await ctx.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "load" });
  await page.waitForTimeout(700);
  await page.locator("#work").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.screenshot({ path: `/tmp/work-${theme}.png` });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: `/tmp/herolight-${theme}-bottom.png`, clip: { x: 0, y: 620, width: 1280, height: 180 } });
  await ctx.close();
}
await browser.close();
console.log("qa captures done");
