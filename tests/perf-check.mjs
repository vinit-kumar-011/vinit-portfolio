/**
 * Mobile homepage LCP and critical-resource budget (local production build).
 *
 * Conditions: 390×844 CSS px, DPR 3, 150 ms latency, 1.6 Mbps down,
 * 0.75 Mbps up, and 4× CPU slowdown. The LCP observer is installed before
 * application scripts so late paint candidates are not missed. Resource bytes
 * are collected after the configured settle window, across every request (not
 * just the ten largest resources).
 *
 * Usage:
 *   npm run build && npm run start -- --port 3000
 *   node tests/perf-check.mjs [--max-ms 2500] [--settle-ms 5000] [--json]
 */
import { chromium } from "playwright";

const BASE = process.env.PORTFOLIO_URL ?? "http://localhost:3000";
const ROUTE = process.env.PORTFOLIO_PATH ?? "/";
const args = process.argv.slice(2);

function numberOption(name, fallback, minimum = 0) {
  const index = args.indexOf(name);
  if (index < 0) return fallback;
  const value = Number(args[index + 1]);
  if (!Number.isFinite(value) || value < minimum) {
    throw new Error(`${name} must be a finite number greater than or equal to ${minimum}.`);
  }
  return value;
}

const maxMs = numberOption("--max-ms", 2500, 1);
const settleMs = numberOption("--settle-ms", 5000, 1000);
const asJson = args.includes("--json");

const browser = await chromium.launch();
const browserVersion = browser.version();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
});
const page = await context.newPage();

// This executes before the app's scripts and preserves every LCP candidate.
await page.addInitScript(() => {
  window.__stageQLcpCandidates = [];
  try {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const element = entry.element;
        const className = typeof element?.className === "string" ? element.className : "";
        window.__stageQLcpCandidates.push({
          startTime: entry.startTime,
          size: entry.size,
          url: entry.url || element?.currentSrc || element?.getAttribute?.("src") || "",
          tagName: element?.tagName ?? "",
          className,
          id: element?.id ?? "",
          selector: `${element?.tagName?.toLowerCase() ?? "?"}${element?.id ? `#${element.id}` : ""}${className ? `.${className.trim().split(" ").filter(Boolean).join(".")}` : ""}`,
        });
      }
    });
    observer.observe({ type: "largest-contentful-paint", buffered: true });
  } catch {
    window.__stageQLcpObserverError = "Largest Contentful Paint observer could not be installed.";
  }
});

const client = await context.newCDPSession(page);
await client.send("Network.enable");
await client.send("Network.setCacheDisabled", { cacheDisabled: true });
await client.send("Network.emulateNetworkConditions", {
  offline: false,
  latency: 150,
  downloadThroughput: (1.6 * 1024 * 1024) / 8,
  uploadThroughput: (0.75 * 1024 * 1024) / 8,
});
await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });

const response = await page.goto(new URL(ROUTE, BASE).toString(), { waitUntil: "load" });
if (!response?.ok()) {
  await browser.close();
  throw new Error(`Homepage returned HTTP ${response?.status() ?? "no response"}.`);
}
await page.waitForTimeout(settleMs);

const measurement = await page.evaluate(() => {
  const candidates = window.__stageQLcpCandidates ?? [];
  const lcp = candidates.at(-1) ?? null;
  const navigation = performance.getEntriesByType("navigation")[0];
  const resources = performance.getEntriesByType("resource").map((entry) => ({
    name: entry.name,
    initiatorType: entry.initiatorType,
    transferSize: entry.transferSize,
    encodedBodySize: entry.encodedBodySize,
    decodedBodySize: entry.decodedBodySize,
    duration: Math.round(entry.duration),
    startTime: Math.round(entry.startTime),
    responseEnd: Math.round(entry.responseEnd),
  }));

  const lcpResource = lcp?.url
    ? performance.getEntriesByName(lcp.url).at(-1)
    : undefined;
  const requestStart = lcpResource?.requestStart ?? lcpResource?.startTime;
  const responseEnd = lcpResource?.responseEnd;
  const phases = navigation && lcp
    ? {
        timeToFirstByte: Math.max(0, navigation.responseStart - navigation.startTime),
        resourceLoadDelay: lcpResource && requestStart !== undefined
          ? Math.max(0, requestStart - navigation.responseStart)
          : null,
        resourceLoadDuration: lcpResource && requestStart !== undefined && responseEnd !== undefined
          ? Math.max(0, responseEnd - requestStart)
          : null,
        elementRenderDelay: lcpResource && responseEnd !== undefined
          ? Math.max(0, lcp.startTime - responseEnd)
          : null,
      }
    : null;

  const parsed = (value) => new URL(value, location.href);
  const isHeroImage = (url) => {
    const resource = parsed(url);
    const source = decodeURIComponent(resource.searchParams.get("url") ?? resource.pathname);
    return source.toLowerCase().includes("/assets/hero/");
  };
  const isImage = (resource) => {
    const pathname = parsed(resource.name).pathname.toLowerCase();
    return resource.initiatorType === "img"
      || pathname === "/_next/image"
      || [".avif", ".gif", ".jpg", ".jpeg", ".png", ".svg", ".webp"].some((extension) => pathname.endsWith(extension));
  };
  const isJavaScript = (resource) => resource.initiatorType === "script"
    || [".js", ".mjs"].some((extension) => parsed(resource.name).pathname.endsWith(extension));
  const sum = (items) => items.reduce((total, resource) => total + (resource.transferSize || 0), 0);
  const imageResources = resources.filter(isImage);
  const heroImages = resources.filter((resource) => isHeroImage(resource.name));
  const jsResources = resources.filter(isJavaScript);

  return {
    observerError: window.__stageQLcpObserverError ?? null,
    candidates,
    lcp,
    phases,
    initialJavaScriptBytes: sum(jsResources),
    initialImageBytes: sum(imageResources),
    heroImageBytes: sum(heroImages),
    resources,
    javaScriptResources: jsResources,
    imageResources,
    heroImages,
  };
});

await context.close();
await browser.close();

const lcpMs = measurement.lcp ? Math.round(measurement.lcp.startTime) : null;
const summary = {
  route: new URL(ROUTE, BASE).toString(),
  browser: browserVersion,
  viewport: { width: 390, height: 844, deviceScaleFactor: 3 },
  throttling: { latencyMs: 150, downloadMbps: 1.6, uploadMbps: 0.75, cpuSlowdown: 4 },
  settleMs,
  maxMs,
  lcpMs,
  lcpElement: measurement.lcp?.selector ?? null,
  lcpImageUrl: measurement.lcp?.url ?? null,
  lcpPhasesMs: measurement.phases,
  initialJavaScriptBytes: measurement.initialJavaScriptBytes,
  initialImageBytes: measurement.initialImageBytes,
  heroImageBytes: measurement.heroImageBytes,
  lcpCandidates: measurement.candidates,
  resources: measurement.resources,
  javaScriptResources: measurement.javaScriptResources,
  imageResources: measurement.imageResources,
  heroImages: measurement.heroImages,
};

if (asJson) {
  console.log(JSON.stringify(summary, null, 2));
} else {
  console.log(`Mobile LCP (Slow 4G, 4× CPU): ${lcpMs ?? "MISSING"} ms`);
  console.log(`LCP element: ${summary.lcpElement ?? "MISSING"}`);
  console.log(`Initial JS transfer: ${summary.initialJavaScriptBytes} bytes`);
  console.log(`Initial image transfer: ${summary.initialImageBytes} bytes`);
  console.log(`Hero image transfer: ${summary.heroImageBytes} bytes`);
  console.log(`LCP phases: ${JSON.stringify(summary.lcpPhasesMs)}`);
}

if (!measurement.lcp || lcpMs === null || measurement.observerError) {
  console.error(`\nLCP measurement failed: ${measurement.observerError ?? "no LCP entry was observed"}.`);
  process.exitCode = 1;
} else if (lcpMs > maxMs) {
  console.error(`\nLCP ${lcpMs} ms exceeds the ${maxMs} ms budget.`);
  process.exitCode = 1;
} else if (!asJson) {
  console.log(`\nLCP within the ${maxMs} ms budget.`);
}
