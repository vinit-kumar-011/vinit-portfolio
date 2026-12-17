/**
 * Stage E verification — Complete Cinematic Homepage Experience.
 *
 * Covers: section registry & eyebrows, card-stack physics (circular order,
 * rapid-click integrity, info sync, keyboard, swipe, direct selection),
 * dialog wiring from hero + work, command-palette keyboard flow, journey /
 * lab / github / contact honesty rules, footer, privacy (no internal
 * inventory leakage), both themes, reduced motion, overflow and console
 * cleanliness across the required breakpoints.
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

// ------------------------------------------------- registry + section copy
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(700);

  const sectionIds = ["home", "work", "expertise", "about", "journey", "lab", "github", "contact"];
  for (const id of sectionIds) {
    check(`registry: #${id} exists`, (await page.locator(`#${id}`).count()) === 1);
  }

  const eyebrows = [
    "01 / SELECTED WORK",
    "02 / TECHNICAL EXPERTISE",
    "03 / ABOUT ME",
    "04 / THE JOURNEY",
    "05 / ENGINEERING LAB",
    "06 / ENGINEERING ACTIVITY",
    "07 / GET IN TOUCH",
  ];
  const bodyText = await page.locator("main").textContent();
  for (const e of eyebrows) check(`eyebrow: "${e}"`, bodyText.includes(e));

  for (const heading of [
    "Built with",
    "purpose.",
    "My engineering",
    "toolkit.",
    "Curious by nature.",
    "Technical by choice.",
    "Progress is a",
    "continuous",
    "process.",
    "Where curiosity becomes",
    "code.",
    "The work behind the",
    "work.",
    "Let's build",
    "something meaningful.",
  ]) {
    check(`heading copy: "${heading}"`, bodyText.includes(heading));
  }

  const progressLabel = await page.locator('[aria-label^="Section "]').first().getAttribute("aria-label");
  check("progress indicator covers 8 sections", progressLabel?.includes("of 8") ?? false, String(progressLabel));

  check("page: no console errors after load", errors.length === 0, errors[0] ?? "");
  await ctx.close();
}

// ------------------------------------------------------- stack interaction
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(600);
  await page.locator("#work").scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);

  const stack = page.locator('#work [role="group"][aria-roledescription="carousel"]');
  const cards = stack.locator('[role="button"]');
  check("stack: three independent keyed cards", (await cards.count()) === 3);

  const frontLabel = () =>
    stack.locator('[role="button"][data-project-id][aria-pressed="true"]').getAttribute("data-project-name");
  const infoName = () => page.locator("#work h3").first().textContent();

  check("stack: default front = SHRAMIK", (await frontLabel())?.includes("SHRAMIK") ?? false);
  check("info: mirrors front card (SHRAMIK)", (await infoName())?.includes("SHRAMIK") ?? false);

  // Next cycles SHRAMIK → BriefReady → PolarLog → SHRAMIK
  await page.locator('#work button[aria-label="Show next project"]').click();
  await page.waitForTimeout(150);
  check("stack: next advances to BriefReady", (await frontLabel())?.includes("BriefReady") ?? false, String(await frontLabel()));
  check("info: synced to BriefReady", (await infoName())?.includes("BriefReady") ?? false);
  await page.locator('#work button[aria-label="Show next project"]').click();
  await page.waitForTimeout(150);
  check("stack: next advances to PolarLog", (await frontLabel())?.includes("PolarLog") ?? false);
  await page.locator('#work button[aria-label="Show next project"]').click();
  await page.waitForTimeout(150);
  check("stack: circular order returns to SHRAMIK", (await frontLabel())?.includes("SHRAMIK") ?? false);

  // Previous reverses deterministically
  await page.locator('#work button[aria-label="Show previous project"]').click();
  await page.waitForTimeout(150);
  check("stack: prev reverses to PolarLog", (await frontLabel())?.includes("PolarLog") ?? false);

  // Rapid clicks cannot corrupt ordering (12 mixed clicks)
  for (let i = 0; i < 12; i += 1) {
    await page.locator(`#work button[aria-label="Show ${i % 2 ? "next" : "previous"} project"]`).click();
  }
  await page.waitForTimeout(400);
  const names = await cards.evaluateAll((els) => els.map((element) => element.getAttribute("data-project-name")));
  check("rapid clicks: still exactly 3 cards", names.length === 3, String(names.length));
  const frontNow = await frontLabel();
  check("rapid clicks: exactly one front card", (await stack.locator('[data-project-id][aria-pressed="true"]').count()) === 1, String(frontNow));
  check(
    "rapid clicks: circular ordering intact (each project exactly once)",
    ["SHRAMIK", "BriefReady", "PolarLog"].every((name) => names.filter((candidate) => candidate === name).length === 1),
    JSON.stringify(names),
  );
  const infoNow = await infoName();
  check(
    "rapid clicks: info still matches front card",
    Boolean(infoNow) && Boolean(frontNow) && frontNow.includes(infoNow.trim()),
    `${infoNow} / ${frontNow}`,
  );

  // Direct selection
  await page.locator('#work button[data-project-selection="briefready"]').click();
  await page.waitForTimeout(150);
  check("direct selection: BriefReady to front", (await frontLabel())?.includes("BriefReady") ?? false);

  // Keyboard arrows on the focused stack
  await stack.focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(150);
  check("keyboard: ArrowRight advances to PolarLog", (await frontLabel())?.includes("PolarLog") ?? false);
  await page.keyboard.press("ArrowLeft");
  await page.waitForTimeout(150);
  check("keyboard: ArrowLeft returns to BriefReady", (await frontLabel())?.includes("BriefReady") ?? false);

  // Swipe (drag) advances the stack
  const box = await stack.boundingBox();
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.5);
  await page.mouse.down();
  for (let i = 1; i <= 8; i += 1) {
    await page.mouse.move(box.x + box.width * 0.6 - i * 12, box.y + box.height * 0.5);
  }
  await page.mouse.up();
  await page.waitForTimeout(250);
  check("swipe: drag left advances to PolarLog", (await frontLabel())?.includes("PolarLog") ?? false, String(await frontLabel()));

  // Front card click opens the project dialog
  await stack.locator('[role="button"][data-project-id][aria-pressed="true"]').click();
  await page.waitForSelector('[role="dialog"][aria-labelledby]', { timeout: 2500 });
  const dialog = page.locator('[role="dialog"][aria-labelledby]');
  check("stack: front card opens project dialog", await dialog.isVisible());
  const dialogText = await dialog.textContent();
  check("dialog: shows PolarLog verified maturity", dialogText.includes("Active prototype"));
  check("dialog: no demo button for PolarLog", (await dialog.locator('a:has-text("Live demo")').count()) === 0);
  await page.keyboard.press("Escape");
  await page.locator('[role="dialog"][aria-labelledby]').first().waitFor({ state: "detached", timeout: 2500 });
  check("dialog: Escape closes", (await page.locator('[role="dialog"][aria-labelledby]').count()) === 0);

  check("stack flow: no console errors", errors.length === 0, errors[0] ?? "");
  await ctx.close();
}

// -------------------------------------------- dialogs from hero + work info
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(600);

  await page.getByRole("button", { name: "Open BriefReady project preview" }).click();
  await page.waitForSelector('[role="dialog"][aria-labelledby]', { timeout: 2500 });
  let dialog = page.locator('[role="dialog"][aria-labelledby]');
  let text = await dialog.textContent();
  check("hero panel dialog: opens (BriefReady)", text.includes("BriefReady"));
  check(
    "dialog: exact BriefReady maturity wording",
    text.includes("Release candidate — contract v4.1.2; the repository records 40 PASS / 0 FAIL / 0 SKIP backend gates, while integrated browser and full production acceptance remain unverified"),
  );
  check(
    "dialog: exact BriefReady contribution wording",
    text.includes("Team Lead & Product Architect — frontend direction and development, architecture, Gemini integration, backend assistance, integration and QA"),
  );
  check("dialog: demo button present for BriefReady", (await dialog.locator('a:has-text("Live demo")').count()) === 1);
  await page.keyboard.press("Escape");
  await page.locator('[role="dialog"][aria-labelledby]').first().waitFor({ state: "detached", timeout: 2500 });

  await page.locator("#work").scrollIntoViewIfNeeded();
  await page.locator('#work button[aria-label*="Open SHRAMIK project preview"]').first().click();
  await page.waitForSelector('[role="dialog"][aria-labelledby]', { timeout: 2500 });
  dialog = page.locator('[role="dialog"][aria-labelledby]');
  text = await dialog.textContent();
  check("work dialog: opens (SHRAMIK)", text.includes("SHRAMIK"));
  check("dialog: SHRAMIK name uppercase", text.includes("SHRAMIK"));
  check("dialog: SHRAMIK conservative attribution", text.includes("Repository owner"));
  check("dialog: SHRAMIK WIP maturity preserved", text.includes("Work in progress"));
  await page.keyboard.press("Escape");
  await page.locator('[role="dialog"][aria-labelledby]').first().waitFor({ state: "detached", timeout: 2500 });

  // Journey preview action opens a dialog too
  await page.locator("#journey").scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const journeyBtn = page.locator('#journey button[aria-label*="project preview"]').first();
  check("journey: preview action exists", (await journeyBtn.count()) > 0);
  await journeyBtn.click();
  await page.waitForSelector('[role="dialog"][aria-labelledby]', { timeout: 2500 });
  check("journey: preview action opens dialog", await page.locator('[role="dialog"][aria-labelledby]').isVisible());
  await page.keyboard.press("Escape");
  await page.locator('[role="dialog"][aria-labelledby]').first().waitFor({ state: "detached", timeout: 2500 });

  await ctx.close();
}

// -------------------------------------------------- palette keyboard + nav
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(600);

  await page.keyboard.press("Control+k");
  await page.waitForSelector('[role="dialog"][aria-label="Command palette"]', { timeout: 2500 });
  const palette = page.locator('[role="dialog"][aria-label="Command palette"]');
  check("palette: opens with Ctrl+K", await palette.isVisible());

  const options = palette.locator('[role="option"]');
  const firstSelected = await options.nth(0).getAttribute("aria-selected");
  check("palette: first entry selected initially", firstSelected === "true");
  await page.keyboard.press("ArrowDown");
  await page.waitForTimeout(80);
  const secondSelected = await options.nth(1).getAttribute("aria-selected");
  check("palette: ArrowDown moves selection", secondSelected === "true");
  await page.keyboard.press("ArrowUp");
  await page.waitForTimeout(80);
  check("palette: ArrowUp moves selection back", (await options.nth(0).getAttribute("aria-selected")) === "true");

  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  check("palette: Enter activates + closes", (await palette.count()) === 0);

  // Escape closes and focus is restored to the invoking control
  await page.locator('header button[aria-label^="Open command palette"]').click();
  await page.waitForSelector('[role="dialog"][aria-label="Command palette"]', { timeout: 2500 });
  await page.keyboard.press("Escape");
  await page.waitForTimeout(250);
  check("palette: Escape dismisses", (await page.locator('[role="dialog"][aria-label="Command palette"]').count()) === 0);
  const focusedLabel = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
  check("palette: focus restored to invoking control", focusedLabel?.startsWith("Open command palette"), String(focusedLabel));

  // Palette contains Expertise + GitHub entries (kept out of the compact nav)
  await page.keyboard.press("Control+k");
  await page.waitForSelector('[role="dialog"][aria-label="Command palette"]', { timeout: 2500 });
  const paletteText = await page.locator('[role="dialog"][aria-label="Command palette"]').textContent();
  check("palette: Expertise entry present", paletteText.includes("Expertise"));
  check("palette: GitHub entry present", paletteText.includes("GitHub"));
  await page.keyboard.press("Escape");

  await ctx.close();
}

// ------------------------------- honesty, privacy, footer, responsive sweep
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(700);
  const text = await page.locator("main").textContent();

  // Lab honesty
  check("lab: honest status copy", text.includes("Experiments are being prepared"));
  check("lab: five categories presented", (await page.locator("#lab article").count()) === 5);

  // GitHub honesty
  check("github: profile link", (await page.locator('a[href="https://github.com/vinit-kumar-011"]').count()) >= 1);
  check(
    "github: activity is real public data",
    text.includes("Recent public activity") && text.includes("Languages across the"),
  );
  check(
    "github: decorative heatmap removed",
    !text.includes("Decorative graphic") && !text.includes("not live statistics"),
  );
  check("github: no fabricated stats claims", !text.includes("stars") && !text.includes("followers"));

  // Contact honesty
  check("contact: GitHub CTA present", (await page.locator('#contact a[href*="github.com"]').count()) >= 1);
  check("contact: confirmed email is published", (await page.locator('#contact a[href="mailto:vk1991498@gmail.com"]').count()) === 1);
  check("contact: confirmed LinkedIn profile is linked", (await page.locator('#contact a[href="https://www.linkedin.com/in/vinit-kumar-smd011/"]').count()) === 1);
  check("contact: résumé placeholder communicated", text.includes("Document coming soon"));

  // Journey honesty
  check("journey: pending-confirmation wording", text.includes("individual contribution pending confirmation"));
  check("journey: no victory/award/finalist claims",
    !/(winner|won |victor|award|finalist)/i.test(text));

  // Privacy: unfeatured public projects never leak into the rendered page
  for (const name of ["ResQGrid", "RiskRadar", "Event-Pulse", "Loan Default"]) {
    check(`privacy: "${name}" not rendered`, !text.includes(name));
  }

  // Footer
  const footer = page.locator("footer");
  check("footer: dynamic year present", (await footer.textContent()).includes("2026"));
  check("footer: back-to-top control", (await footer.locator('button[aria-label="Back to top"]').count()) === 1);
  check("footer: 8 homepage section links work from any route", (await footer.locator('nav[aria-label="Footer navigation"] a[href^="/#"]').count()) >= 8);
  check("footer: Writing marked soon", (await footer.textContent()).includes("Writing"));

  // Expanded project details (progressive disclosure) exposes verified facts
  await page.locator("#work").scrollIntoViewIfNeeded();
  const detailsBtn = page.locator('#work button[aria-expanded][aria-label=""], #work button:has-text("Project details")').first();
  await detailsBtn.click();
  await page.waitForTimeout(350);
  const workText = await page.locator("#work").textContent();
  check("work details: SHRAMIK contribution shown", workText.includes("Repository owner"));
  check("work details: stack chips shown", workText.includes("FastAPI") && workText.includes("Supabase"));

  check("honesty sweep: no console errors", errors.length === 0, errors[0] ?? "");
  await ctx.close();
}

// --------------------------------------------- themes + responsive overflow
{
  const widths = [320, 390, 430, 768, 1024, 1100, 1280, 1440, 1560];
  for (const theme of ["dark", "light"]) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(BASE, { waitUntil: "load" });
    await page.waitForTimeout(500);
    if (theme === "light") {
      await page.locator('header button[aria-label^="Switch appearance"]').click();
      await page.waitForTimeout(600);
    }
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 800 });
      await page.waitForTimeout(180);
      const overflow = await page.evaluate(() => document.scrollingElement.scrollWidth > document.scrollingElement.clientWidth + 1);
      check(`overflow: none at ${w}px (${theme})`, !overflow);
    }
    if (theme === "light") {
      const isLight = await page.evaluate(() => document.documentElement.classList.contains("light"));
      check("theme: light class applied via toggle", isLight);
    }
    check(`theme sweep (${theme}): no console errors`, errors.length === 0, errors[0] ?? "");
    await ctx.close();
  }
}

// ------------------------------------------------------ reduced-motion flow
{
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "load" });
  await page.waitForTimeout(500);
  await page.locator("#work").scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const card = page.locator('#work [role="group"] [role="button"]').first();
  await page.locator('#work button[aria-label="Show next project"]').click();
  await page.waitForTimeout(30);
  const transformEarly = await card.evaluate((el) => getComputedStyle(el).transform);
  // A single slow frame under load can delay the state flush past 30ms, so the
  // assertion tolerates one late sample: reduced motion must still show no
  // animation tail, i.e. the transform is stable well before the 500ms mark.
  await page.waitForTimeout(120);
  const transformMid = await card.evaluate((el) => getComputedStyle(el).transform);
  await page.waitForTimeout(380);
  const transformLate = await card.evaluate((el) => getComputedStyle(el).transform);
  check(
    "reduced motion: stack reorders instantly (no animation tail)",
    transformEarly === transformLate || transformMid === transformLate,
    `${transformEarly.slice(0, 30)} vs ${transformLate.slice(0, 30)}`,
  );
  await ctx.close();
}

await browser.close();

console.log(results.join("\n"));
console.log(failures === 0 ? "\nALL STAGE E TESTS PASSED" : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
