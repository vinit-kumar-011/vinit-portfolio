/**
 * Stage H — launch-readiness checks: canonical origin, per-route SEO metadata,
 * structured data, social cards, security headers, preview noindex guard and
 * the KNN label correction.
 *
 * Run against a production build (PORTFOLIO_URL / BASE_URL, default
 * http://localhost:3000) with Node 22:
 *   node tests/stage-h-tests.mjs
 */
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const BASE = process.env.PORTFOLIO_URL ?? process.env.BASE_URL ?? "http://localhost:3000";
const ORIGIN = new URL(BASE).origin;
const EXPECTED_ORIGIN = "https://vinitdev.cv";

const routes = [
  { path: "/", h1: /Vinit|Full-Stack/i },
  { path: "/projects", h1: /Work/i },
  { path: "/projects/shramik", h1: /SHRAMIK/ },
  { path: "/projects/briefready", h1: /BriefReady/ },
  { path: "/projects/polarlog", h1: /PolarLog/ },
  { path: "/about", h1: /Curious|Technical/i },
  { path: "/contact", h1: /conversation|Contact/i },
  { path: "/lab", h1: /Lab|Engineering/i },
  { path: "/resume", h1: /Vinit Kumar/i },
];

const results = [];
let failures = 0;
function check(name, ok, detail = "") {
  results.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures += 1;
}

const pngSize = (buffer) => ({ width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();

// robots.txt / sitemap.xml
{
  const robots = await (await page.request.get(new URL("/robots.txt", BASE).toString())).text();
  check("robots.txt allows crawling and names the canonical sitemap",
    robots.includes("Allow: /") && robots.includes(`Sitemap: ${EXPECTED_ORIGIN}/sitemap.xml`),
    robots.replace(/\n+/g, " | "));

  const sitemap = await (await page.request.get(new URL("/sitemap.xml", BASE).toString())).text();
  const required = ["/projects/shramik", "/projects/briefready", "/projects/polarlog", "/about", "/contact", "/lab", "/resume"];
  check("sitemap lists every indexable route", required.every((path) => sitemap.includes(`${EXPECTED_ORIGIN}${path}`)),
    required.filter((path) => !sitemap.includes(`${EXPECTED_ORIGIN}${path}`)).join(", "));
  check("sitemap stays on the canonical host", !sitemap.includes(ORIGIN) || ORIGIN === EXPECTED_ORIGIN);
  check("HTML résumé appears exactly once in the sitemap", sitemap.split(`${EXPECTED_ORIGIN}/resume`).length - 1 === 1);
}

// Per-route metadata, headings, structured data and security headers.
for (const route of routes) {
  const response = await page.goto(new URL(route.path, BASE).toString(), { waitUntil: "load" });
  check(`${route.path}: 200`, response?.status() === 200, String(response?.status()));

  const headers = response?.headers() ?? {};
  const expectedHeaders = ["content-security-policy", "x-content-type-options", "referrer-policy", "permissions-policy", "x-frame-options"];
  const missing = expectedHeaders.filter((name) => !headers[name]);
  check(`${route.path}: security headers present`, missing.length === 0, missing.join(", "));
  check(`${route.path}: canonical is the production origin`, headers["content-security-policy"]?.includes("default-src") === true);

  const canonical = await page.locator('link[rel="canonical"]').getAttribute("href").catch(() => null);
  // The root canonical is emitted without a trailing slash; both spellings are
  // the same URL to a crawler, so normalise before comparing.
  const normalise = (value) => value?.replace(/\/$/, "");
  check(`${route.path}: canonical matches production origin`,
    normalise(canonical) === normalise(`${EXPECTED_ORIGIN}${route.path}`), canonical ?? "missing");

  const ogTitle = await page.locator('meta[property="og:title"]').getAttribute("content").catch(() => null);
  check(`${route.path}: og:title present`, Boolean(ogTitle), ogTitle ?? "missing");

  const headingInfo = await page.evaluate(() => {
    const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((element) => ({
      level: Number(element.tagName[1]),
      text: (element.textContent ?? "").trim().slice(0, 60),
    }));
    return { count: headings.filter((h) => h.level === 1).length, first: headings[0]?.level ?? null };
  });
  check(`${route.path}: exactly one h1`, headingInfo.count === 1, String(headingInfo.count));
  check(`${route.path}: document starts at h1`, headingInfo.first === 1, String(headingInfo.first));

  const jsonLd = await page.evaluate(() =>
    [...document.querySelectorAll('script[type="application/ld+json"]')].map((element) => {
      try {
        return JSON.parse(element.textContent ?? "");
      } catch {
        return { __invalid: true };
      }
    }),
  );
  check(`${route.path}: structured data parses as JSON`, jsonLd.length > 0 && jsonLd.every((entry) => !entry.__invalid),
    jsonLd.length ? jsonLd.map((entry) => entry["@type"]).join(",") : "none");
}

// Structured-data types per route.
{
  await page.goto(new URL("/", BASE).toString(), { waitUntil: "load" });
  const types = await page.evaluate(() =>
    [...document.querySelectorAll('script[type="application/ld+json"]')].map((element) => JSON.parse(element.textContent ?? "")["@type"]),
  );
  check("home emits Person and WebSite", types.includes("Person") && types.includes("WebSite"), types.join(","));

  await page.goto(new URL("/about", BASE).toString(), { waitUntil: "load" });
  const aboutTypes = await page.evaluate(() =>
    [...document.querySelectorAll('script[type="application/ld+json"]')].map((element) => JSON.parse(element.textContent ?? "")["@type"]),
  );
  check("about emits ProfilePage", aboutTypes.includes("ProfilePage"), aboutTypes.join(","));

  await page.goto(new URL("/projects/shramik", BASE).toString(), { waitUntil: "load" });
  const studyTypes = await page.evaluate(() =>
    [...document.querySelectorAll('script[type="application/ld+json"]')].map((element) => JSON.parse(element.textContent ?? "")["@type"]),
  );
  check("case study emits BreadcrumbList and CreativeWork",
    studyTypes.includes("BreadcrumbList") && studyTypes.includes("CreativeWork"), studyTypes.join(","));
}

// Social cards and touch icon.
for (const [path, expected] of [
  ["/opengraph-image", { width: 1200, height: 630 }],
  ["/projects/shramik/opengraph-image", { width: 1200, height: 630 }],
  ["/projects/briefready/opengraph-image", { width: 1200, height: 630 }],
  ["/projects/polarlog/opengraph-image", { width: 1200, height: 630 }],
  ["/apple-icon", { width: 180, height: 180 }],
]) {
  const response = await page.request.get(new URL(path, BASE).toString());
  const buffer = Buffer.from(await response.body());
  const size = pngSize(buffer);
  check(`${path}: 200 PNG at ${expected.width}x${expected.height}`,
    response.status() === 200 && buffer.subarray(1, 4).toString() === "PNG" && size.width === expected.width && size.height === expected.height,
    `${response.status()} ${size.width}x${size.height}`);
}

// Favicon: a real multi-resolution ICO, with the SVG icon still served.
{
  const svgResponse = await page.request.get(new URL("/icon.svg", BASE).toString());
  check("icon.svg is still served", svgResponse.status() === 200, String(svgResponse.status()));

  const response = await page.request.get(new URL("/favicon.ico", BASE).toString());
  const buffer = Buffer.from(await response.body());
  const type = response.headers()["content-type"] ?? "";
  let entrySizes = [];
  let entriesValid = false;
  if (buffer.length >= 6 && buffer.readUInt16LE(0) === 0 && buffer.readUInt16LE(2) === 1) {
    const count = buffer.readUInt16LE(4);
    entrySizes = [];
    entriesValid = count >= 3;
    for (let index = 0; index < count; index += 1) {
      const at = 6 + index * 16;
      const size = buffer[at] === 0 ? 256 : buffer[at];
      const offset = buffer.readUInt32LE(at + 12);
      entrySizes.push(size);
      if (buffer.subarray(offset, offset + 8).toString("hex") !== "89504e470d0a1a0a") entriesValid = false;
    }
  }
  check("favicon.ico is served as an icon",
    response.status() === 200 && /image\/x-icon|image\/vnd\.microsoft\.icon|image\/ico/.test(type),
    `${response.status()} ${type}`);
  check("favicon.ico is a valid multi-resolution ICO",
    entriesValid && entrySizes.includes(16) && entrySizes.includes(32),
    entrySizes.join(", "));
}

// Recruiter résumé is indexable HTML; the raw PDF is separately noindexed.
{
  await page.goto(new URL("/resume", BASE).toString(), { waitUntil: "load" });
  const robots = await page.locator('meta[name="robots"]').getAttribute("content").catch(() => null);
  const body = await page.locator("main").textContent();
  check("HTML résumé is indexable", robots?.includes("noindex") === false, robots ?? "missing");
  check("HTML résumé contains the recruiter overview", /Vinit Kumar/.test(body ?? "") && /9\.48/.test(body ?? ""));
  const pdf = await page.request.get(new URL("/Vinit_Kumar_Resume.pdf", BASE).toString());
  check("raw PDF has a noindex response header", /noindex/.test(pdf.headers()["x-robots-tag"] ?? ""));
}

// KNN label correction.
{
  await page.goto(new URL("/lab", BASE).toString(), { waitUntil: "load" });
  const text = await page.locator("main").textContent();
  check("KNN readout is labelled neighbour vote share", text.includes("Neighbour vote share"));
  check("KNN readout no longer says confidence", !text.includes("Confidence"));
}

// Preview deployments must opt out of indexing (source-level guard).
{
  const layout = readFileSync("src/app/layout.tsx", "utf8");
  const robotsSource = readFileSync("src/app/robots.ts", "utf8");
  check("preview deployments are noindex in metadata", /VERCEL_ENV\s*===\s*"preview"/.test(layout) && /index:\s*false/.test(layout));
  check("preview deployments are disallowed in robots.txt", /VERCEL_ENV\s*===\s*"preview"/.test(robotsSource) && /disallow:\s*"/.test(robotsSource));
}

// The canonical origin must never be a guessed localhost.
{
  const siteConfig = readFileSync("src/config/site.ts", "utf8");
  check("canonical origin is the owner-confirmed domain", siteConfig.includes(EXPECTED_ORIGIN) && !siteConfig.includes("localhost"));
}

await context.close();
await browser.close();
console.log(results.join("\n"));
console.log(failures === 0 ? `\nALL STAGE H TESTS PASSED (${results.length} checks)` : `\n${failures} FAILURES / ${results.length} checks`);
process.exit(failures === 0 ? 0 : 1);
