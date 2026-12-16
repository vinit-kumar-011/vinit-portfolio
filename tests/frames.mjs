/** Captures two mid-entrance frames for visual QA. */
import { chromium } from "playwright";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3000", { waitUntil: "load" });
// Wait for hydration/entrance start, then sample two moments.
await page.waitForFunction(() => sessionStorage.getItem("vinit-entrance-played") === "1", { timeout: 8000 });
await page.waitForTimeout(350);
await page.screenshot({ path: "/tmp/ent-early.png" });
await page.waitForTimeout(800);
await page.screenshot({ path: "/tmp/ent-mid.png" });
await ctx.close();
await browser.close();
console.log("frames captured");
