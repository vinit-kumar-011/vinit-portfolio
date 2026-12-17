/**
 * Live-deployment smoke test.
 *
 * Runs against an already-deployed URL (a Vercel deployment alias or the custom
 * domain) from a runner with open internet access. It checks the things a
 * server-rendered fetch cannot: real browser behaviour, themes, animation
 * settling, the Lab interactions, the command palette, console errors, CSP
 * violations and axe accessibility across every public route.
 *
 * Usage:
 *   node tests/live-smoke.mjs <baseURL>
 *   PORTFOLIO_URL=https://example.com node tests/live-smoke.mjs
 */
import { readFileSync } from "node:fs";
import { chromium } from "playwright";

const BASE = process.argv[2] ?? process.env.PORTFOLIO_URL ?? "http://localhost:3000";
const ROUTES = ["/", "/projects", "/projects/shramik", "/projects/briefready", "/projects/polarlog", "/about", "/contact", "/lab", "/resume"];

const results = [];
let failures = 0;
function check(name, ok, detail = "") {
  results.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures += 1;
}

const axeSource = readFileSync("node_modules/axe-core/axe.min.js", "utf8");
const browser = await chromium.launch();

const consoleErrors = [];
const pageErrors = [];
const cspViolations = [];
const blockedRequests = [];

const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: "dark" });
const page = await context.newPage();
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("console", (message) => {
  const text = message.text();
  if (message.type() === "error" && /Content Security Policy|Refused to/i.test(text)) cspViolations.push(text);
});
// Next.js cancels Router Cache prefetches (`?_rsc=`) when a navigation
// supersedes them; those aborts are expected, not blocked requests.
page.on("requestfailed", (request) => {
  const reason = request.failure()?.errorText;
  if (reason === "net::ERR_ABORTED" || reason === "net::ERR_CANCELLED") return;
  blockedRequests.push(`${request.url()} — ${reason}`);
});

const goto = async (path) => {
  const response = await page.goto(new URL(path, BASE).toString(), { waitUntil: "load", timeout: 60_000 });
  await page.waitForTimeout(250);
  return response;
};

// 1. Every route serves and renders without runtime errors.
for (const route of ROUTES) {
  const response = await goto(route);
  check(`${route}: responds 200`, response?.status() === 200, String(response?.status()));
  const h1 = await page.locator("main h1").first().textContent().catch(() => null);
  check(`${route}: renders an h1`, Boolean(h1 && h1.trim()), (h1 ?? "").trim().slice(0, 40));
}

// 2. Accessibility across every route.
for (const route of ROUTES) {
  await goto(route);
  await page.waitForTimeout(400);
  await page.evaluate((source) => {
    window.__axeSource = source;
    const script = document.createElement("script");
    script.text = source;
    document.head.appendChild(script);
  }, axeSource);
  const violations = await page.evaluate(async () => {
    if (!window.axe) return [{ id: "axe-missing", nodes: [{ target: ["window"] }] }];
    const result = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
    });
    return result.violations;
  });
  const count = violations.reduce((total, violation) => total + violation.nodes.length, 0);
  check(`${route}: axe clean`, count === 0, count ? `${violations.map((v) => v.id).join(", ")}` : "");
}

// 3. Theme switching and persistence.
{
  await goto("/");
  const before = await page.evaluate(() => document.documentElement.className);
  await page.locator('button[aria-label^="Switch appearance"]').first().click();
  await page.waitForTimeout(400);
  const after = await page.evaluate(() => document.documentElement.className);
  check("theme toggle changes the document theme", before !== after, `${before || "(none)"} -> ${after || "(none)"}`);
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(400);
  const persisted = await page.evaluate(() => document.documentElement.className);
  check("theme persists across a reload", persisted === after, `${persisted || "(none)"}`);
}

// 4. Homepage animation settling: every section becomes visible.
{
  await goto("/");
  await page.waitForTimeout(600);
  for (const id of ["work", "expertise", "about", "journey", "lab", "github", "contact"]) {
    await page.evaluate((target) => document.getElementById(target)?.scrollIntoView({ block: "start" }), id);
    await page.waitForTimeout(1400);
  }
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll("main section")].filter((section) => {
      const style = getComputedStyle(section);
      return Number(style.opacity) < 0.99 || style.visibility === "hidden";
    }).length,
  );
  check("all homepage sections settle to fully visible", hidden === 0, `${hidden} still hidden`);
}

// 5. Engineering Lab: visualizer, k-NN playground and terminal.
{
  await goto("/lab");
  await page.waitForTimeout(600);

  await page.locator("#algorithm-visualizer").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Play" }).click();
  await page.waitForTimeout(1800);
  const comparisons = await page.locator("#algorithm-visualizer").textContent();
  const comparisonCount = Number((comparisons ?? "").match(/Comparisons\s*(\d+)/i)?.[1] ?? 0);
  check("algorithm visualizer runs and counts steps", comparisonCount > 0, `comparisons = ${comparisonCount}`);

  await page.locator("#knn-playground").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Random query" }).click();
  await page.waitForTimeout(500);
  const knn = await page.locator("#knn-playground").textContent();
  check("k-NN playground classifies a query", /Class [ABC]/.test(knn ?? ""), (knn ?? "").match(/Class [ABC]/)?.[0] ?? "no prediction");
  check("k-NN readout is labelled neighbour vote share", (knn ?? "").includes("Neighbour vote share"));

  await page.locator("#terminal").scrollIntoViewIfNeeded();
  await page.getByLabel("Terminal command").fill("help");
  await page.getByLabel("Terminal command").press("Enter");
  await page.waitForTimeout(500);
  const terminal = await page.getByRole("log", { name: "Terminal output" }).textContent();
  check("developer terminal answers a command", (terminal ?? "").length > 20, (terminal ?? "").trim().slice(0, 60));
}

// 6. Command palette.
{
  await goto("/");
  await page.keyboard.press("Control+k");
  await page.getByLabel("Search actions").fill("proj");
  await page.waitForTimeout(400);
  const options = await page.getByRole("option").count();
  check("command palette opens and filters actions", options > 0, `${options} options`);
  await page.keyboard.press("Escape");
}

// 7. Mobile: no horizontal overflow, menu opens.
{
  await page.setViewportSize({ width: 390, height: 844 });
  await goto("/");
  await page.waitForTimeout(800);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check("mobile homepage has no horizontal overflow", overflow <= 1, `${overflow}px`);
  await page.locator('button[aria-label="Open menu"]').click();
  await page.waitForTimeout(400);
  const menu = await page.locator("#mobile-menu").getAttribute("role");
  check("mobile menu opens", menu === "dialog", String(menu));
  await page.locator('button[aria-label="Close menu"]').click().catch(() => {});
  await page.setViewportSize({ width: 1280, height: 900 });
}

// 8. Custom-domain TLS and redirects (only meaningful for the production host;
//    a Vercel preview alias has no www host or HTTP-to-HTTPS rule of its own).
{
  const host = new URL(BASE).hostname;
  if (host === "vinitdev.cv") {
    // `redirect: "manual"` keeps the redirect response so its status and
    // Location header can be asserted; Node's fetch also validates the TLS
    // certificate, which is what proves the domain's HTTPS is provisioned.
    const probe = async (url) => {
      try {
        const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30_000) });
        return { status: response.status, location: response.headers.get("location") ?? "" };
      } catch (error) {
        return { status: 0, location: "", error: String(error).slice(0, 140) };
      }
    };
    const redirectStatuses = [301, 302, 303, 307, 308];

    const https = await probe("https://vinitdev.cv/");
    check("custom domain serves over HTTPS with a valid certificate",
      https.status === 200, `${https.status}${https.error ? ` — ${https.error}` : ""}`);

    const http = await probe("http://vinitdev.cv/");
    check("http redirects to https",
      redirectStatuses.includes(http.status) && http.location.startsWith("https://vinitdev.cv"),
      `${http.status} -> ${http.location || http.error}`);

    const www = await probe("https://www.vinitdev.cv/");
    check("www redirects to the apex domain",
      redirectStatuses.includes(www.status) && www.location.includes("https://vinitdev.cv"),
      `${www.status} -> ${www.location || www.error}`);
  }
}

// 9. Console / CSP health.
check("no uncaught page errors", pageErrors.length === 0, pageErrors.slice(0, 2).join(" | "));
check("no browser console errors", consoleErrors.length === 0, consoleErrors.slice(0, 3).join(" | "));
check("no Content Security Policy violations", cspViolations.length === 0, cspViolations.slice(0, 3).join(" | "));
check("no blocked network requests", blockedRequests.length === 0, [...new Set(blockedRequests)].slice(0, 3).join(" | "));

await context.close();
await browser.close();

console.log(results.join("\n"));
console.log(failures === 0 ? `\nLIVE SMOKE PASSED (${results.length} checks) — ${BASE}` : `\n${failures} FAILURES / ${results.length} checks — ${BASE}`);
process.exit(failures === 0 ? 0 : 1);
