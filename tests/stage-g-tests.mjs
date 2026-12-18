/**
 * Stage G verification — Lab route, searchable palette, Easter eggs, and the
 * interactive experiments.
 *
 * Usage: node tests/stage-g-tests.mjs  (server on PORTFOLIO_URL, default :3000)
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
const context = await browser.newContext({
  viewport: { width: 1280, height: 900 },
  reducedMotion: "reduce",
  colorScheme: "dark",
  permissions: ["clipboard-read", "clipboard-write"],
});
const page = await context.newPage();
const pageErrors = [];
const consoleErrors = [];
const consoleWarnings = [];
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
  if (message.type() === "warning") consoleWarnings.push(message.text());
});

const goto = async (path) => {
  const response = await page.goto(new URL(path, BASE).toString(), { waitUntil: "load" });
  await page.waitForTimeout(150);
  return response;
};

// --------------------------------------------------------------- Lab route
{
  const response = await goto("/lab");
  check("lab: responds successfully", response?.status() === 200, String(response?.status()));
  check("lab: route-specific title", (await page.title()).includes("Lab"));
  check(
    "lab: description metadata",
    Boolean(await page.locator('meta[name="description"]').getAttribute("content")),
  );
  check("lab: single H1", (await page.locator("main h1").count()) === 1);

  for (const id of ["motion-studio", "algorithm-visualizer", "knn-playground", "terminal"]) {
    check(`lab: #${id} section exists`, (await page.locator(`#${id}`).count()) === 1);
  }

  const experimentLinks = page.locator('main a[href^="/lab#"]');
  check("lab: four working experiment links", (await experimentLinks.count()) === 4, String(await experimentLinks.count()));
  check("lab: obsolete coming-soon panel removed", !(await page.locator("main").textContent()).includes("Experiments are being prepared."));
  check("lab: experiment previews are present", (await page.locator("main a[href^='/lab#'] [aria-hidden='true']").count()) >= 4);
  const previewBars = page.locator("[data-preview-bar]");
  const visibleBars = await previewBars.evaluateAll((bars) => bars.filter((bar) => {
    const rect = bar.getBoundingClientRect();
    const color = getComputedStyle(bar).backgroundColor;
    return rect.width > 0 && rect.height > 0 && color !== "transparent" && !color.endsWith(", 0)");
  })).then((bars) => bars.length);
  check("lab: algorithm preview bars are visible, opaque and nonzero", visibleBars >= 10, `${visibleBars} bars`);
  check("lab: KNN query marker is visible", await page.locator("[data-preview-query]").evaluate((marker) => {
    const rect = marker.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && getComputedStyle(marker).backgroundColor !== "transparent";
  }));
  check("lab: progress accent has visible dimensions", await page.locator("[data-preview-progress]").evaluate((bar) => {
    const rect = bar.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && getComputedStyle(bar).backgroundColor !== "transparent";
  }));
}

// ---------------------------------------------------- Motion Engineering Studio
{
  const studio = page.locator("#motion-studio");
  await studio.scrollIntoViewIfNeeded();
  await studio.locator("[data-motion-stage]").waitFor({ state: "visible" });
  await studio.getByRole("heading", { name: "Tune the motion. Inspect the code." }).waitFor({ state: "visible" });
  const captionBelowStack = await studio.evaluate((root) => {
    const stage = root.querySelector("[data-motion-stage]").getBoundingClientRect();
    const caption = root.querySelector("[data-motion-caption]").getBoundingClientRect();
    return caption.top >= stage.bottom;
  });
  check("motion studio: caption stays below animation bounds", captionBelowStack);
  const cardSurfaceOpaque = await studio.locator("[data-motion-card]").evaluate((card) => {
    const color = getComputedStyle(card).backgroundColor;
    return !color.endsWith(", 0)");
  });
  check("motion studio: animated card has opaque theme surface", cardSurfaceOpaque);
  const stiffness = studio.getByRole("slider", { name: "Stiffness" });
  await stiffness.focus();
  await page.keyboard.press("ArrowRight");
  const adjustedStiffness = await stiffness.inputValue();
  check("motion studio: slider is keyboard-adjustable", Number(adjustedStiffness) > 220, adjustedStiffness);
  check("motion studio: spring snippet follows current control", (await studio.locator("pre code").textContent()).includes(`stiffness: ${adjustedStiffness}`));

  const warningsBeforeModes = consoleWarnings.length;
  await studio.getByRole("button", { name: "tween", exact: true }).click();
  check("motion studio: tween mode is selected", await studio.getByRole("button", { name: "tween", exact: true }).getAttribute("aria-pressed") === "true");
  check("motion studio: mode switch enables tween controls", !(await studio.getByRole("slider", { name: "Duration" }).isDisabled()));
  const easing = studio.getByLabel("Tween easing");
  await easing.selectOption("easeOut");
  check("motion studio: selected easing appears in snippet", (await studio.locator("pre code").textContent()).includes('ease: "easeOut"'));
  check("motion studio: selected tween has two keyframes and reverse repeat", (await studio.locator("pre code").textContent()).includes('y: [0, -18]') && (await studio.locator("pre code").textContent()).includes('repeatType: "reverse"'));
  await studio.getByRole("button", { name: "spring", exact: true }).click();
  check("motion studio: spring mode is selected", await studio.getByRole("button", { name: "spring", exact: true }).getAttribute("aria-pressed") === "true");
  check("motion studio: spring controls retain adjusted setting", (await studio.locator("pre code").textContent()).includes(`stiffness: ${adjustedStiffness}`));
  check("motion studio: spring and tween switch emits no console warnings", consoleWarnings.length === warningsBeforeModes, consoleWarnings.slice(warningsBeforeModes).join(" | "));
  await studio.getByRole("button", { name: "Copy code" }).click();
  const copiedSnippet = await page.evaluate(() => navigator.clipboard.readText());
  check("motion studio: copied code exactly matches displayed snippet", copiedSnippet === await studio.locator("pre code").textContent());

  await studio.getByRole("button", { name: "Reset settings" }).click();
  check("motion studio: reset restores spring mode", await studio.getByRole("button", { name: "spring", exact: true }).getAttribute("aria-pressed") === "true");
  check("motion studio: reset restores defaults", (await studio.getByRole("slider", { name: "Stiffness" }).inputValue()) === "220" && (await studio.locator("pre code").textContent()).includes("stiffness: 220"));
  check("motion studio: reduced-motion preference keeps preview static", (await studio.textContent()).includes("Reduced motion preference is active; preview is static."));
  check("motion studio: pause is disabled for reduced-motion users", await studio.getByRole("button", { name: "Pause" }).isDisabled());
  const motionContext = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "no-preference" });
  const motionPage = await motionContext.newPage();
  await motionPage.goto(new URL("/lab", BASE).toString(), { waitUntil: "load" });
  const motionPreview = motionPage.locator("#motion-studio");
  await motionPreview.scrollIntoViewIfNeeded();
  const pauseButton = motionPreview.getByRole("button", { name: "Pause" });
  await pauseButton.click();
  check("motion studio: pause state is announced", await motionPreview.getByRole("button", { name: "Resume" }).getAttribute("aria-pressed") === "true");
  await motionPreview.getByRole("button", { name: "Resume" }).click();
  check("motion studio: animation resumes", await motionPreview.getByRole("button", { name: "Pause" }).getAttribute("aria-pressed") === "false");
  await motionPreview.getByRole("button", { name: "Replay animation" }).click();
  check("motion studio: replay control is available", await motionPreview.getByRole("button", { name: "Replay animation" }).isEnabled());
  await motionContext.close();
}

// ------------------------------------------------------- Algorithm visualizer
{
  const viz = page.locator("#algorithm-visualizer");
  const bars = viz.locator('[role="img"] > div');
  const initialBarCount = await bars.count();
  check("visualizer: bars render", initialBarCount === 28, String(initialBarCount));

  const cardText = () => viz.locator(".editorial-card").textContent();
  const readStats = async () => {
    const text = await cardText();
    return {
      comparisons: Number(text.match(/Comparisons\s*(\d+)/)?.[1] ?? 0),
      swaps: Number(text.match(/Swaps\s*(\d+)/)?.[1] ?? 0),
    };
  };

  const before = await readStats();
  await viz.getByRole("button", { name: "Play" }).click();
  await page.waitForTimeout(500);
  const during = await readStats();
  check("visualizer: play advances the run", during.comparisons > before.comparisons, `${before.comparisons} → ${during.comparisons}`);
  check("visualizer: swaps are counted", during.swaps > before.swaps, String(during.swaps));

  await viz.getByRole("button", { name: "Pause" }).click();
  const paused = await readStats();
  await page.waitForTimeout(250);
  const pausedLater = await readStats();
  check("visualizer: pause holds the step", paused.comparisons === pausedLater.comparisons);

  await viz.getByRole("button", { name: "Step" }).click();
  const stepped = await readStats();
  check("visualizer: step advances exactly once", stepped.comparisons === paused.comparisons + 1, `${paused.comparisons} → ${stepped.comparisons}`);

  await viz.getByRole("button", { name: "Reset" }).click();
  const reset = await readStats();
  check("visualizer: reset returns to zero", reset.comparisons === 0 && reset.swaps === 0, JSON.stringify(reset));

  await viz.locator('select').first().selectOption("merge");
  await page.waitForTimeout(120);
  check(
    "visualizer: algorithm switch re-queues steps",
    (await viz.locator('[role="status"]').textContent()).includes("merge sort"),
    await viz.locator('[role="status"]').textContent(),
  );

  await viz.getByRole("button", { name: "Shuffle" }).click();
  check("visualizer: shuffle keeps the bar count", (await bars.count()) === initialBarCount);
}

// ------------------------------------------------------------- KNN playground
{
  const knn = page.locator("#knn-playground");
  const svg = knn.locator('svg[role="img"]');
  check("knn: plot renders", (await svg.count()) === 1);
  check("knn: cluster points render", (await knn.locator("circle").count()) >= 40, String(await knn.locator("circle").count()));

  const box = await svg.boundingBox();
  await svg.click({ position: { x: (130 / 600) * box.width, y: (120 / 420) * box.height } });
  await page.waitForTimeout(120);

  const status = await knn.locator('[role="status"]').textContent();
  check("knn: click classifies a query", /class [ABC] wins/.test(status), status.trim());
  check("knn: prediction panel updates", (await knn.locator(".editorial-card").textContent()).match(/Prediction\s*Class [ABC]/) !== null);

  await knn.getByRole("button", { name: "Decision regions" }).click();
  await page.waitForTimeout(120);
  check("knn: decision regions render", (await knn.locator("rect").count()) === 630, String(await knn.locator("rect").count()));

  const kRange = knn.locator('input[type="range"]');
  await kRange.fill("1");
  await page.waitForTimeout(120);
  const k1Status = await knn.locator('[role="status"]').textContent();
  check("knn: k = 1 uses a single neighbour", /1 of 1 neighbours/.test(k1Status), k1Status.trim());

  // Add a user point with the class brush, then clear it again.
  const baseCount = await knn.locator("circle").count();
  await knn.getByRole("button", { name: "Class B" }).click();
  await svg.click({ position: { x: (430 / 600) * box.width, y: (130 / 420) * box.height } });
  await page.waitForTimeout(120);
  const withAdded = await knn.locator("circle").count();
  check("knn: brush adds a class point", withAdded === baseCount + 1, `${baseCount} → ${withAdded}`);
  await knn.getByRole("button", { name: "Clear mine" }).click();
  await page.waitForTimeout(120);
  check("knn: clear mine removes only added points", (await knn.locator("circle").count()) === baseCount, String(await knn.locator("circle").count()));

  await knn.getByRole("button", { name: "Reset" }).click();
  await page.waitForTimeout(120);
  check("knn: reset clears the query", !(await knn.locator('[role="status"]').textContent()).includes("wins"));
}

// --------------------------------------------------------------- Dev terminal
{
  const terminal = page.locator("#terminal");
  const input = page.getByLabel("Terminal command");
  const log = terminal.locator('[role="log"]');

  await input.fill("help");
  await input.press("Enter");
  await page.waitForTimeout(100);
  check("terminal: help lists commands", (await log.textContent()).includes("Available commands:"));

  await input.fill("projects");
  await input.press("Enter");
  await page.waitForTimeout(100);
  const logText = await log.textContent();
  check("terminal: projects answers with real data", logText.includes("SHRAMIK") && logText.includes("BriefReady"));

  await input.fill("sudo");
  await input.press("Enter");
  await page.waitForTimeout(100);
  check("terminal: sudo is refused", (await log.textContent()).includes("read-only"));

  await input.fill("theme light");
  await input.press("Enter");
  await page.waitForTimeout(200);
  check("terminal: theme command switches appearance", await page.evaluate(() => document.documentElement.classList.contains("light")));

  await input.fill("theme dark");
  await input.press("Enter");
  await page.waitForTimeout(200);

  await input.fill("konami");
  await input.press("Enter");
  await page.waitForTimeout(200);
  const toast = page.locator('[role="status"][aria-live="polite"]').filter({ hasText: "Achievement unlocked" });
  check("terminal: konami command triggers the Easter egg", (await toast.count()) >= 1);
  await page.waitForTimeout(6400);
}

// --------------------------------------------------------- Searchable palette
{
  await goto("/");
  await page.keyboard.press("Control+k");
  const palette = page.locator('[role="dialog"][aria-label="Command palette"]');
  await palette.waitFor({ state: "visible" });
  const combobox = palette.getByRole("combobox");

  const totalOptions = await palette.locator('[role="option"]').count();
  await combobox.fill("lab");
  await page.waitForTimeout(120);
  const labOptions = await palette.locator('[role="option"]').count();
  check("palette: search narrows the list", labOptions > 0 && labOptions < totalOptions, `${totalOptions} → ${labOptions}`);
  const labLabels = await palette.locator('[role="option"]').allTextContents();
  check(
    "palette: results match the query",
    labLabels.every((label) => label.toLowerCase().includes("lab")),
    labLabels.join(", "),
  );

  await combobox.fill("konami");
  await page.waitForTimeout(120);
  check(
    "palette: hidden Easter egg appears for the magic word",
    (await palette.locator('[role="option"]').allTextContents()).some((label) => label.includes("Konami")),
  );
  await palette.getByRole("option").first().click();
  await page.waitForTimeout(250);
  check("palette: Easter egg action fires", (await page.locator('[role="status"]').filter({ hasText: "Achievement unlocked" }).count()) >= 1);
  await page.waitForTimeout(6400);

  await page.keyboard.press("Control+k");
  await palette.waitFor({ state: "visible" });
  await palette.getByRole("combobox").fill("zzzz");
  await page.waitForTimeout(120);
  check("palette: empty state for no matches", (await palette.locator("text=No actions match").count()) === 1);
  await page.keyboard.press("Escape");
}

// ----------------------------------------------------------- Konami + 404 + nav
{
  await goto("/");
  for (const key of ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]) {
    await page.keyboard.press(key);
  }
  await page.waitForTimeout(250);
  check(
    "easter egg: Konami code unlocks the toast",
    (await page.locator('[role="status"]').filter({ hasText: "Achievement unlocked" }).count()) >= 1,
  );
  await page.waitForTimeout(6400);

  const missing = await goto("/this-route-does-not-exist");
  check("404: unknown route returns 404", missing?.status() === 404, String(missing?.status()));
  check("404: honest playful copy", (await page.locator("main").textContent()).includes("wrong turn"));

  const home = await goto("/");
  check("home: responds successfully", home?.status() === 200);
  const homeText = await page.locator("main").textContent();
  check("home: Lab section surfaces live experiments", ["Motion Engineering Studio", "Algorithm Visualizer", "KNN Playground", "Developer Terminal"].every((title) => homeText.includes(title)));
  check("home: Lab section links to the Lab route", (await page.locator('#lab a[href^="/lab"]').count()) >= 1);
  check("nav: Lab points at the dedicated route", (await page.locator('header nav a[href="/lab"]').count()) === 1);

  const footerHrefs = await page.locator('footer nav[aria-label="Footer navigation"] a[href^="/#"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute("href")),
  );
  for (const href of ["/#home", "/#work", "/#expertise", "/#about", "/#journey", "/#lab", "/#github", "/#contact"]) {
    check(`footer: ${href} still present`, footerHrefs.includes(href));
  }
}

// ------------------------------------------------------------ overflow sweep
{
  await goto("/lab");
  const widths = [320, 390, 430, 768, 1024, 1280, 1440, 1560];
  for (const theme of ["dark", "light"]) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate((value) => localStorage.setItem("theme", value), theme);
      await page.reload({ waitUntil: "domcontentloaded" });
      await page.waitForFunction((value) => document.documentElement.classList.contains(value), theme, { timeout: 4000 });
      if (width === 320) {
        await page.locator("#motion-studio").scrollIntoViewIfNeeded();
        await page.locator("[data-motion-caption]").waitFor({ state: "visible", timeout: 5000 });
        const captionBelow = await page.evaluate(() => {
          const stage = document.querySelector("[data-motion-stage]").getBoundingClientRect();
          const caption = document.querySelector("[data-motion-caption]").getBoundingClientRect();
          return caption.top >= stage.bottom;
        });
        check(`motion studio: caption remains below stack in ${theme} theme`, captionBelow);
        const visibleThemeBars = await page.locator("[data-preview-bar]").evaluateAll((bars) => bars.filter((bar) => {
          const rect = bar.getBoundingClientRect();
          const color = getComputedStyle(bar).backgroundColor;
          return rect.width > 0 && rect.height > 0 && color !== "transparent" && !color.endsWith(", 0)");
        })).then((bars) => bars.length);
        check(`lab: visible algorithm bars in ${theme} theme`, visibleThemeBars >= 10, `${visibleThemeBars} bars`);
        await page.evaluate(() => window.scrollTo(0, 0));
      }
      const overflow = await page.evaluate(() => ({
        html: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        viewport: window.innerWidth,
      }));
      const hasOverflow = Math.max(overflow.html, overflow.body) > overflow.viewport + 1;
      check(`overflow: /lab · ${theme} · ${width}px`, !hasOverflow,
        hasOverflow ? `document ${Math.max(overflow.html, overflow.body)}px > viewport ${overflow.viewport}px` : "");
    }
  }
}

// The intentional 404 navigation logs a document-level "Failed to load
// resource" console error; everything else is a real problem.
const unexpectedConsoleErrors = consoleErrors.filter((text) => !text.includes("status of 404"));

check("no uncaught browser page errors", pageErrors.length === 0, pageErrors.slice(0, 2).join(" | "));
check("no unexpected console errors", unexpectedConsoleErrors.length === 0, unexpectedConsoleErrors.slice(0, 2).join(" | "));

await context.close();
await browser.close();
console.log(results.join("\n"));
console.log(failures === 0 ? `\nALL STAGE G TESTS PASSED (${results.length} checks)` : `\n${failures} FAILURES / ${results.length} checks`);
process.exit(failures === 0 ? 0 : 1);
