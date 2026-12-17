/**
 * Stage E visual capture: full-page screenshots (desktop + mobile, both
 * themes), individual section captures, and the card-stack front states.
 * Output: tests/shots/stage-e-*.png
 */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

mkdirSync("tests/shots", { recursive: true });

const BASE = "http://localhost:3000";
const browser = await chromium.launch();

async function settle(page, ms = 900) {
  await page.waitForTimeout(ms);
  // Freeze reveals: jump to final state by scrolling through once.
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y < h; y += 600) window.scrollTo(0, y);
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
}

async function shoot(theme, viewport, suffix) {
  const ctx = await browser.newContext({ viewport, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(600);
  if (theme === "light") {
    await page.locator('header button[aria-label^="Switch appearance"]').click();
    await page.waitForTimeout(500);
  }
  await settle(page);

  await page.screenshot({ path: `tests/shots/stage-e-full-${suffix}.png`, fullPage: true });

  if (suffix === "desktop-dark" || suffix === "desktop-light") {
    for (const id of ["work", "expertise", "about", "journey", "lab", "github", "contact"]) {
      await page.evaluate((id) => window.scrollTo(0, document.getElementById(id).offsetTop - 60), id);
      await page.waitForTimeout(1100);
      await page.screenshot({ path: `tests/shots/stage-e-${id}-${theme}.png` });
    }
  }

  if (suffix === "desktop-dark") {
    // Stack front states: capture each project in front.
    await page.locator("#work").scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    for (const [name, id] of [["SHRAMIK", "shramik"], ["BriefReady", "briefready"], ["PolarLog", "polarlog"]]) {
      await page.locator(`#work button[data-project-selection="${id}"]`).click();
      await page.waitForTimeout(650);
      await page.screenshot({ path: `tests/shots/stage-e-stack-${name.toLowerCase()}-front.png` });
    }
    // Open the dialog for the record.
    await page.locator('#work [role="group"] [role="button"][aria-pressed="true"]').click();
    await page.waitForSelector('[role="dialog"][aria-labelledby]');
    await page.waitForTimeout(500);
    await page.screenshot({ path: "tests/shots/stage-e-stack-dialog.png" });
  }

  await ctx.close();
}

await shoot("dark", { width: 1440, height: 900 }, "desktop-dark");
await shoot("light", { width: 1440, height: 900 }, "desktop-light");
await shoot("dark", { width: 390, height: 844 }, "mobile-dark");
await shoot("light", { width: 390, height: 844 }, "mobile-light");

await browser.close();
console.log("stage-e captures written to tests/shots/");
