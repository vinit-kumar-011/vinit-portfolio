/**
 * Mobile homepage LCP check (manual / local perf gate).
 *
 * Runs the production build with a Slow 4G network profile and 4x CPU
 * throttle, then reports the Largest Contentful Paint and the heaviest
 * resources. Not part of CI (throttled timings vary by runner); use it when
 * touching the hero, the image pipeline or the initial bundle.
 *
 * Usage:
 *   npm run build && npm run start -- --port 3000 &
 *   node tests/perf-check.mjs [--max-ms 4000] [--json]
 */
import { chromium } from "playwright";

const BASE = process.env.PORTFOLIO_URL ?? "http://localhost:3000";
const args = process.argv.slice(2);
const maxMs = Number(args.indexOf("--max-ms") >= 0 ? args[args.indexOf("--max-ms") + 1] : 4000);
const asJson = args.includes("--json");

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();
const client = await context.newCDPSession(page);

await client.send("Network.enable");
await client.send("Network.emulateNetworkConditions", {
  offline: false,
  latency: 150,
  downloadThroughput: (1.6 * 1024 * 1024) / 8,
  uploadThroughput: (0.75 * 1024 * 1024) / 8,
});
await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });

await page.goto(new URL("/", BASE).toString(), { waitUntil: "load" });
await page.waitForTimeout(1500);

const metrics = await page.evaluate(
  () =>
    new Promise((resolve) => {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        window.__lcp = {
          startTime: last.startTime,
          element: `${last.element?.tagName ?? "?"}.${last.element?.className ?? ""}`,
        };
      });
      observer.observe({ type: "largest-contentful-paint", buffered: true });
      setTimeout(() => {
        resolve({
          lcp: window.__lcp ?? null,
          resources: performance
            .getEntriesByType("resource")
            .map((entry) => ({
              name: entry.name,
              transferSize: entry.transferSize,
              duration: Math.round(entry.duration),
            }))
            .sort((a, b) => b.transferSize - a.transferSize)
            .slice(0, 10),
        });
      }, 400);
    }),
);

await browser.close();

const lcpMs = metrics.lcp ? Math.round(metrics.lcp.startTime) : null;
const heroBytes = metrics.resources
  .filter((resource) => resource.name.includes("/assets/hero/") || resource.name.includes("_next/image"))
  .reduce((total, resource) => total + resource.transferSize, 0);

const summary = { lcpMs, element: metrics.lcp?.element ?? null, heroBytes, resources: metrics.resources };
if (asJson) {
  console.log(JSON.stringify(summary, null, 2));
} else {
  console.log(`Mobile LCP (Slow 4G, 4x CPU): ${lcpMs ?? "n/a"} ms`);
  console.log(`LCP element: ${summary.element ?? "n/a"}`);
  console.log(`Hero image bytes transferred: ${heroBytes}`);
  console.log("Heaviest resources:");
  for (const resource of metrics.resources) {
    console.log(`  ${(resource.transferSize / 1024).toFixed(1).padStart(7)} KB  ${resource.name}`);
  }
}

if (lcpMs !== null && lcpMs > maxMs) {
  console.error(`\nLCP ${lcpMs} ms exceeds the ${maxMs} ms budget.`);
  process.exit(1);
}
console.log(`\nLCP within the ${maxMs} ms budget.`);
