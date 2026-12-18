/**
 * Stage F route, evidence, accessibility, interaction, theme, and responsive QA.
 * Run with the Next.js dev server on PORTFOLIO_URL (default localhost:3000).
 */
import { chromium } from "playwright";

const BASE = process.env.PORTFOLIO_URL ?? "http://localhost:3000";
const widths = [320, 390, 430, 768, 1024, 1280, 1440, 1560];
const results = [];
let failures = 0;

function check(name, ok, detail = "") {
  results.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures += 1;
}

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  reducedMotion: "reduce",
  colorScheme: "dark",
});
try {
  await context.grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: new URL(BASE).origin,
  });
} catch {
  // Clipboard APIs can be disabled by a managed browser; copy feedback is
  // still exercised below and the browser's denial message is checked.
}
const page = await context.newPage();
const pageErrors = [];
const themeScriptWarnings = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error" && message.text().includes("Encountered a script tag while rendering React component")) {
    themeScriptWarnings.push(message.text());
  }
});

const goto = async (path) => {
  const response = await page.goto(new URL(path, BASE).toString(), { waitUntil: "load" });
  await page.waitForTimeout(120);
  return response;
};
const sectionLinksWork = async () => {
  const hrefs = await page.locator('footer nav[aria-label="Footer navigation"] a[href^="/#"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  );
  const expected = ["/#home", "/#work", "/#expertise", "/#about", "/#journey", "/#lab", "/#github", "/#contact"];
  return expected.every((href) => hrefs.includes(href));
};

// Directory route, discoverability, metadata, and shared homepage anchors.
{
  const response = await goto("/projects");
  check("projects directory responds successfully", response?.status() === 200, String(response?.status()));
  check("projects directory has route-specific title", (await page.title()).includes("Projects"));
  check("projects directory has description metadata", Boolean(await page.locator('meta[name="description"]').getAttribute("content")));
  check("projects directory lists three case studies", (await page.locator("main ol > li > article h2 a[href^='/projects/']").count()) === 3);
  check("projects directory art is clearly conceptual", (await page.locator("main").textContent()).includes("not a product screenshot"));
  check("shared footer exposes all homepage anchors", await sectionLinksWork());
  check("Projects is discoverable in primary navigation", (await page.locator('header nav a[href="/projects"]').count()) === 1);
}

// Evidence-backed case studies, their distinct claims, metadata and tabs.
const caseExpectations = {
  shramik: ["SHRAMIK", "React", "TypeScript", "Vite", "feature branch", "unavailable"],
  briefready: ["BriefReady", "40 passing checks are team backend results", "integrated browser", "full production acceptance remain unverified", "Release candidate"],
  polarlog: ["PolarLog", "Active prototype", "IndexedDB", "Queued changes", "No production deployment, live service integration or field reliability claim is made"],
};
for (const [slug, expectedCopy] of Object.entries(caseExpectations)) {
  const response = await goto(`/projects/${slug}`);
  const body = await page.locator("main").textContent();
  check(`${slug}: case study responds successfully`, response?.status() === 200, String(response?.status()));
  check(`${slug}: route-specific H1`, (await page.locator("main h1").first().textContent())?.includes(expectedCopy[0]));
  check(`${slug}: evidence and maturity qualifiers present`, expectedCopy.slice(1).every((copy) => body.includes(copy)), expectedCopy.slice(1).filter((copy) => !body.includes(copy)).join(", "));
  check(`${slug}: conceptual artwork disclaimer visible`, body.includes("not a product screenshot") || body.includes("not a screenshot"));
  check(`${slug}: repository link is present`, (await page.locator('main a[href^="https://github.com/vinit-kumar-011/"]').count()) >= 1);
  check(`${slug}: full homepage anchors work from route`, await sectionLinksWork());
  check(`${slug}: case study metadata is specific`, (await page.title()).includes(expectedCopy[0]) && Boolean(await page.locator('meta[property="og:title"]').getAttribute("content")));

  const tabs = page.getByRole("tab");
  check(`${slug}: workflow tablist exposes three steps`, (await tabs.count()) === 3);
  await tabs.first().focus();
  await page.keyboard.press("ArrowRight");
  check(`${slug}: ArrowRight selects and focuses next workflow step`,
    (await tabs.nth(1).getAttribute("aria-selected")) === "true" &&
    (await page.evaluate(() => document.activeElement?.id)) === await tabs.nth(1).getAttribute("id"));
  await page.keyboard.press("End");
  check(`${slug}: End selects final step`, (await tabs.nth(2).getAttribute("aria-selected")) === "true");
  await page.keyboard.press("Home");
  check(`${slug}: Home returns to first step`, (await tabs.nth(0).getAttribute("aria-selected")) === "true");
  check(`${slug}: reduced-motion panel is visible immediately`,
    Number(await page.locator('[role="tabpanel"]').evaluate((element) => getComputedStyle(element).opacity)) === 1);
}

// Unknown case studies remain a real 404, not a fabricated project page.
{
  const response = await goto("/projects/not-a-project");
  check("unknown project slug returns 404", response?.status() === 404, String(response?.status()));
}

// About and contact have dedicated route metadata, real cross-links, and the
// confirmed personal facts. Email copy is keyboard-operable and announced.
{
  const aboutResponse = await goto("/about");
  const aboutText = await page.locator("main").textContent();
  check("about page responds successfully", aboutResponse?.status() === 200);
  check("about page identifies confirmed education and location",
    aboutText.includes("B.Tech in Computer Science and Engineering") && aboutText.includes("Bhubaneswar, Odisha, India"));
  check("about page links to projects and contact",
    (await page.locator('main a[href="/projects"]').count()) >= 1 && (await page.locator('main a[href="/contact"]').count()) >= 1);

  const contactResponse = await goto("/contact");
  check("contact page responds successfully", contactResponse?.status() === 200);
  check("contact page has route-specific title", (await page.title()).includes("Contact"));
  check("contact page has confirmed mailto address",
    (await page.locator('main a[href="mailto:vk1991498@gmail.com"]').count()) === 1);
  check("contact page links to the confirmed GitHub and LinkedIn profiles",
    (await page.locator('main a[href="https://github.com/vinit-kumar-011"]').count()) === 1 &&
    (await page.locator('main a[href="https://www.linkedin.com/in/vinit-kumar-smd011/"]').count()) === 1);

  const copyButton = page.getByRole("button", { name: "Copy email" });
  check("copy control has a live announcement target",
    (await copyButton.getAttribute("aria-describedby")) === "email-copy-status" &&
    (await page.locator("#email-copy-status").getAttribute("aria-live")) === "polite");
  await copyButton.focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.querySelector("#email-copy-status")?.textContent?.length > 0, null, { timeout: 3000 });
  const copyStatus = await page.locator("#email-copy-status").textContent();
  check("keyboard activation gives copy feedback", copyStatus.includes("copied") || copyStatus.includes("Clipboard") || copyStatus.includes("Could not access"), copyStatus);
  if (copyStatus.includes("copied")) {
    check("clipboard contains the confirmed address", await page.evaluate(() => navigator.clipboard.readText()).then((value) => value === "vk1991498@gmail.com"));
  }
}

// The global command palette can reach a homepage section from a nested route;
// router history remains reversible. Primary navigation also reaches /about.
{
  await goto("/projects/shramik");
  await page.locator('header button[aria-label^="Open command palette"]').click();
  const palette = page.locator('[role="dialog"][aria-label="Command palette"]');
  await palette.waitFor({ state: "visible" });
  check("command palette includes page actions", (await palette.locator('[id="palette-option-page-/projects"]').count()) === 1);
  await palette.locator('#palette-option-section-contact').click();
  await page.waitForFunction(() => location.pathname === "/" && location.hash === "#contact", null, { timeout: 6000 });
  check("palette section action navigates to homepage contact from nested route", Boolean(await page.locator("#contact").count()));
  await page.goBack({ waitUntil: "domcontentloaded" });
  await page.waitForURL(/\/projects\/shramik$/);
  check("browser back returns from homepage anchor to case study", page.url().endsWith("/projects/shramik"));

  await page.locator('header nav a[href="/about"]').click();
  await page.waitForURL(/\/about$/);
  check("primary navigation opens dedicated About route", (await page.locator("main h1").textContent()).includes("Curious by nature"));
}

// Mobile navigation traps focus while open, closes on Escape, and restores it.
{
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(new URL("/about", BASE).toString(), { waitUntil: "load" });
  const trigger = page.locator('header button[aria-label="Open menu"]');
  await trigger.waitFor({ state: "visible" });
  await page.waitForTimeout(300);
  await trigger.click();
  const menu = page.locator('[data-mobile-menu][role="dialog"]');
  await menu.waitFor({ state: "visible" });
  check("mobile menu moves initial focus to Close", (await page.evaluate(() => document.activeElement?.getAttribute("aria-label"))) === "Close menu");
  const menuLinks = await menu.locator("a[href]").count();
  for (let i = 0; i < menuLinks + 3; i += 1) await page.keyboard.press("Tab");
  check("mobile menu keeps keyboard focus inside dialog", await menu.evaluate((element) => element.contains(document.activeElement)));
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.querySelector("[data-mobile-menu]")?.getAttribute("aria-hidden") === "true");
  await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Open menu");
  check("Escape closes mobile menu and restores its trigger", (await page.evaluate(() => document.activeElement?.getAttribute("aria-label"))) === "Open menu");
}

// Both themes and all requested widths on each new route family. The existing
// Stage E suite independently sweeps the homepage at these same widths.
const responsiveRoutes = [
  "/projects",
  "/projects/shramik",
  "/projects/briefready",
  "/projects/polarlog",
  "/about",
  "/contact",
];
for (const theme of ["dark", "light"]) {
  for (const route of responsiveRoutes) {
    await goto(route);
    await page.evaluate((value) => localStorage.setItem("theme", value), theme);
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction((value) => document.documentElement.classList.contains(value), theme, { timeout: 4000 });
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(100);
      const overflow = await page.evaluate(() => ({
        html: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        viewport: window.innerWidth,
      }));
      const hasOverflow = Math.max(overflow.html, overflow.body) > overflow.viewport + 1;
      check(`overflow: ${route} · ${theme} · ${width}px`, !hasOverflow,
        hasOverflow ? `document ${Math.max(overflow.html, overflow.body)}px > viewport ${overflow.viewport}px` : "");
    }
    check(`theme persists on ${route} (${theme})`, await page.evaluate((value) => document.documentElement.classList.contains(value), theme));
  }
}

// Production-facing metadata routes exist without guessing a canonical domain.
{
  const robots = await page.request.get(new URL("/robots.txt", BASE).toString());
  const sitemap = await page.request.get(new URL("/sitemap.xml", BASE).toString());
  const homeResponse = await page.request.get(new URL("/", BASE).toString());
  const homeHtml = await homeResponse.text();
  check("robots.txt route responds", robots.status() === 200, String(robots.status()));
  check("sitemap.xml route responds", sitemap.status() === 200, String(sitemap.status()));
  check("theme bootstrap remains executable in server HTML", /<script\b[^>]*\btype="text\/javascript"/.test(homeHtml));
  const canonical = await page.locator('link[rel="canonical"]').getAttribute("href").catch(() => null);
  const configured = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinitdev.cv";
  check(
    "canonical host matches the configured production origin",
    Boolean(canonical) && canonical.startsWith(new URL(configured).origin),
    canonical ?? "omitted until production origin is configured",
  );
}

check("no uncaught browser page errors", pageErrors.length === 0, pageErrors.slice(0, 2).join(" | "));
check("next-themes remount produces no React script warning", themeScriptWarnings.length === 0, themeScriptWarnings.slice(0, 1).join(" | "));

await context.close();
await browser.close();
console.log(results.join("\n"));
console.log(failures === 0 ? `\nALL STAGE F TESTS PASSED (${results.length} checks)` : `\n${failures} FAILURES / ${results.length} checks`);
process.exit(failures === 0 ? 0 : 1);
