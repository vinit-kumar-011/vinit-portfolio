/**
 * Stage D motion & interaction verification.
 *
 * Covers: first-visit entrance + skip-on-return, panel hover affordance,
 * project preview dialogs (open/Escape/focus restore/focus trap), theme
 * persistence, reduced-motion behaviour, navigation target validity, the
 * Selected Work section, console errors and horizontal overflow.
 */
import { chromium } from "playwright";

const BASE = process.env.PORTFOLIO_URL ?? "http://localhost:3000";
const results = [];
let failures = 0;

function check(name, ok, detail = "") {
  results.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures += 1;
}

const browser = await chromium.launch();

// ---------------------------------------------------------------- entrance
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(BASE, { waitUntil: "load" });

  // Content must be in the DOM immediately (usable during the entrance).
  await page.waitForTimeout(150);
  check("entrance: hero copy present at 150ms", (await page.locator("h1").count()) > 0);
  check(
    "entrance: CTA reachable during entrance",
    await page.locator('a[href*="#work"]').first().isVisible(),
  );

  // First visit plays the entrance: wait for hydration (flag set by the
  // entrance effect), then the headline mask-inners must carry gsap transforms.
  await page.waitForFunction(() => sessionStorage.getItem("vinit-entrance-played") === "1", { timeout: 8000 });
  await page.waitForFunction(() => {
    const subject = document.querySelector('[data-entrance="subject"]');
    return subject && Number.parseFloat(getComputedStyle(subject).opacity) < 0.95;
  }, { timeout: 2000 });
  const playing = await page.locator('[data-entrance="subject"]').evaluate((el) => ({
    opacity: getComputedStyle(el).opacity,
    transform: getComputedStyle(el).transform,
  }));
  check("entrance: decorative subject enters with GSAP motion", Number(playing.opacity) < 0.95 && playing.transform !== "none", JSON.stringify(playing));

  // Wait on the actual entrance state, but keep the original 2.5s total
  // navigation-to-settlement budget. A fixed sleep after the subject begins
  // does not synchronize with the timeline and can hide a delayed entrance.
  const settledBeforeDeadline = await page.evaluate(() =>
    Math.max(1, 2500 - performance.now()),
  );
  let entranceSettled = false;
  try {
    await page.waitForFunction(
      () => {
        const elements = [...document.querySelectorAll("[data-entrance]")];
        return elements.length > 0 && elements.every(
          (element) => Number.parseFloat(getComputedStyle(element).opacity) >= 0.95,
        );
      },
      null,
      { timeout: settledBeforeDeadline, polling: 50 },
    );
    entranceSettled = true;
  } catch {
    // Keep the final computed state for a useful failure message below.
  }
  const settled = await page.evaluate(() => ({
    elapsedMs: performance.now(),
    elements: [...document.querySelectorAll("[data-entrance]")].map((element) => ({
      opacity: Number.parseFloat(getComputedStyle(element).opacity),
      name: element.getAttribute("data-entrance"),
    })),
  }));
  const hidden = settled.elements.filter((element) => element.opacity < 0.95);
  check(
    "entrance: all elements settle within 2.5s of navigation",
    entranceSettled && settled.elapsedMs <= 2500,
    hidden.length
      ? `${hidden.map((element) => `${element.name}=${element.opacity.toFixed(2)}`).join(", ")}; ${settled.elapsedMs.toFixed(0)}ms`
      : `${settled.elapsedMs.toFixed(0)}ms from navigation`,
  );
  check("entrance: sessionStorage flag set", await page.evaluate(() => sessionStorage.getItem("vinit-entrance-played") === "1"));
  check("entrance: no console errors", errors.length === 0, errors[0] ?? "");

  // Second load in the same context (subsequent navigation) skips choreography.
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(120);
  const skipState = await page.evaluate(() => {
    const inner = document.querySelector('[data-entrance="headline-line"]');
    return inner ? getComputedStyle(inner).transform : "no-el";
  });
  check("entrance: skipped on return visit (no transform)", skipState === "none", String(skipState));
  await ctx.close();
}

// On compact screens, the preloaded portal LCP layer must not be hidden until
// after hydration; the remaining cinematic layers still enter normally.
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(800);
  const portalState = await page.locator('[data-entrance="portal"]').evaluate((element) => ({
    opacity: getComputedStyle(element).opacity,
    imageLoaded: [...element.querySelectorAll("img")].every((image) => image.complete && image.naturalWidth > 0),
  }));
  check("mobile entrance: portal LCP layer stays immediately paintable", portalState.opacity === "1" && portalState.imageLoaded, JSON.stringify(portalState));
  check("mobile entrance: headline and primary action remain usable", await page.getByRole("heading", { level: 1 }).isVisible() && await page.getByRole("link", { name: "Explore My Work" }).isVisible());
  await ctx.close();
}

// ------------------------------------------------------ dialogs + keyboard
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(600);

  // Hover affordance on an interactive panel (poll to full reveal).
  const briefBtn = page.locator('[data-entrance="panel"] button').nth(1);
  await briefBtn.hover();
  let chipOpacity = -1;
  for (let i = 0; i < 25; i += 1) {
    chipOpacity = await briefBtn.evaluate((btn) => {
      const chip = [...btn.querySelectorAll("span[aria-hidden='true']")].find((c) =>
        c.textContent?.includes("View project"),
      );
      return chip ? parseFloat(getComputedStyle(chip).opacity) : -1;
    });
    if (chipOpacity > 0.8) break;
    await page.waitForTimeout(100);
  }
  check("hover: affordance chip reveals on hover", chipOpacity > 0.8, `opacity=${chipOpacity}`);

  // Open dialog.
  await briefBtn.click();
  await page.waitForSelector('[role="dialog"][aria-labelledby]', { timeout: 2000 });
  const dialog = page.locator('[role="dialog"][aria-labelledby]');
  check("dialog: opens from panel", await dialog.isVisible());
  check("dialog: names project", (await dialog.textContent()).includes("BriefReady"));
  check("dialog: aria-modal set", (await dialog.getAttribute("aria-modal")) === "true");

  // Focus starts inside the dialog (close button).
  const focusInDialog = await page.evaluate(() => {
    const panel = document.querySelector('[role="dialog"][aria-labelledby]');
    return panel?.contains(document.activeElement) ?? false;
  });
  check("dialog: initial focus inside dialog", focusInDialog);

  // Tab cycles inside the dialog (focus trap).
  for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
  const stillTrapped = await page.evaluate(() => {
    const panel = document.querySelector('[role="dialog"][aria-labelledby]');
    return panel?.contains(document.activeElement) ?? false;
  });
  check("dialog: focus trapped during Tab cycling", stillTrapped);

  // Escape closes and restores focus to the trigger.
  await page.keyboard.press("Escape");
  await page.waitForTimeout(350);
  check("dialog: Escape closes", (await page.locator('[role="dialog"][aria-labelledby]').count()) === 0);
  const restored = await page.evaluate(() => {
    const active = document.activeElement;
    return active?.querySelector(".sr-only")?.textContent?.trim() ?? active?.getAttribute("aria-label") ?? "";
  });
  check("dialog: focus restored to trigger", restored.includes("BriefReady"), restored);

  // Selected Work section previews open dialogs too.
  await page.locator("#work button", { hasText: "Preview" }).first().click();
  await page.waitForSelector('[role="dialog"][aria-labelledby]', { timeout: 2000 });
  check("work: row Preview opens dialog", (await page.locator('[role="dialog"][aria-labelledby]').count()) === 1);
  await page.keyboard.press("Escape");

  check("dialogs: no console errors", errors.length === 0, errors[0] ?? "");
  await ctx.close();
}

// ------------------------------------------------------------- theme state
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(500);
  const before = await page.evaluate(() => document.documentElement.classList.contains("light"));
  await page.locator('header button[aria-label^="Switch appearance"]').click();
  await page.waitForTimeout(700);
  const after = await page.evaluate(() => document.documentElement.classList.contains("light"));
  check("theme: toggle flips theme", before !== after);
  await page.reload({ waitUntil: "load" });
  await page.waitForTimeout(500);
  const persisted = await page.evaluate(() => document.documentElement.classList.contains("light"));
  check("theme: preference persists across reload", persisted === after);
  await ctx.close();
}

// ScrollTrigger is deferred from initial hydration, then restored on first scroll.
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "no-preference" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  const scriptsBeforeScroll = await page.evaluate(() => performance.getEntriesByType("resource").filter((entry) => entry.name.endsWith(".js")).length);
  await page.evaluate(() => window.scrollTo(0, 180));
  await page.waitForFunction(() => {
    const visuals = document.querySelector('[data-scroll-group="visuals"]');
    return visuals && Number.parseFloat(getComputedStyle(visuals).opacity) < 0.99;
  }, null, { timeout: 5000 });
  const scriptsAfterScroll = await page.evaluate(() => performance.getEntriesByType("resource").filter((entry) => entry.name.endsWith(".js")).length);
  check("scroll handoff: lazy ScrollTrigger still animates after first scroll", scriptsAfterScroll > scriptsBeforeScroll);
  await ctx.close();
}

// ---------------------------------------------------------- reduced motion
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(150);
  const state = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const inner = document.querySelector('[data-entrance="headline-line"]');
    return {
      h1Opacity: h1 ? getComputedStyle(h1).opacity : "0",
      transform: inner ? getComputedStyle(inner).transform : "no-el",
    };
  });
  check("reduced-motion: content fully visible immediately", state.h1Opacity === "1", state.h1Opacity);
  check("reduced-motion: entrance transforms skipped", state.transform === "none", state.transform);
  await ctx.close();
}

// -------------------------------------------- nav validity + work section
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(400);

  const navAudit = await page.evaluate(() => {
    const anchors = [...document.querySelectorAll('a[href*="#"]')].filter((anchor) => {
      return new URL(anchor.href, location.href).pathname === "/";
    });
    return anchors.map((anchor) => {
      const id = new URL(anchor.href, location.href).hash.slice(1);
      return { href: anchor.getAttribute("href"), valid: Boolean(document.getElementById(id)) };
    });
  });
  const broken = navAudit.filter((n) => !n.valid);
  check("nav: every hash link has a real target", broken.length === 0, broken.map((b) => b.href).join(","));

  const disabled = await page.evaluate(() => document.querySelectorAll('header nav [aria-disabled="true"]').length);
  check("nav: no unavailable placeholder links are exposed", disabled === 0, `count=${disabled}`);

  const desktopLabels = await page.evaluate(() =>
    [...document.querySelectorAll("header nav ul a")].map((a) => a.textContent?.trim()),
  );
  const expected = ["Home", "Projects", "Lab", "About", "Contact"];
  check(
    "nav: compact desktop nav links primary routes",
    JSON.stringify(desktopLabels) === JSON.stringify(expected),
    JSON.stringify(desktopLabels),
  );

  const work = await page.locator("#work");
  check("work: section exists", await work.isVisible());
  const workText = await work.textContent();
  check("work: heading copy present", workText.includes("Built with") && workText.includes("purpose."));
  const stackCards = await page.locator('#work [role="group"][aria-roledescription="carousel"] [role="button"]').count();
  check("work: three featured project stack cards", stackCards === 3, `cards=${stackCards}`);
  const frontLabel = await page
    .locator('#work [role="group"][aria-roledescription="carousel"] [role="button"][aria-pressed="true"]')
    .getAttribute("data-project-name");
  check("work: default front card is BriefReady", frontLabel?.includes("BriefReady") ?? false, String(frontLabel));

  // Scroll-driven handoff target reached via Scroll indicator.
  await page.locator('a[href*="#work"]').first().click();
  await page.waitForTimeout(700);
  const scrolled = await page.evaluate(() => window.scrollY > 200);
  check("scroll: handoff reaches Selected Work", scrolled);

  // Overflow audit across widths.
  const widths = [320, 390, 768, 1024, 1560];
  for (const w of widths) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.waitForTimeout(250);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    check(`overflow: none at ${w}px`, !overflow);
  }
  await ctx.close();
}

await browser.close();

console.log(results.join("\n"));
console.log(failures === 0 ? "\nALL MOTION/INTERACTION TESTS PASSED" : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
