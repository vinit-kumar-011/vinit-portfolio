import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:3000";
const expectedHash = "45f3680f495dc60d3a39d8d6486c249916a92b2eb651edf8bca9714974f27466";
const browser = await chromium.launch({ headless: true });
let failures = 0;
const check = (name, condition, detail = "") => {
  console.log(`${condition ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!condition) failures += 1;
};

try {
  const response = await fetch(new URL("/resume", base));
  const html = await response.text();
  check("HTML résumé responds successfully", response.status === 200, String(response.status));
  check("HTML résumé contains a single descriptive h1", (html.match(/<h1\b/g) ?? []).length === 1 && html.includes("Vinit Kumar"));
  check("HTML résumé exposes verified education and selected work", ["9.48", "August 2029", "BriefReady", "First-year"].every((text) => html.includes(text)));
  check("HTML résumé canonical URL is /resume", html.includes('rel="canonical" href="https://vinitdev.cv/resume"'));
  check("résumé index policy permits the HTML recruiter page", /<meta name="robots" content="index, follow"/.test(html));
  check("download anchor uses same-origin path and expected filename", html.includes('href="/Vinit_Kumar_Resume.pdf" download="Vinit_Kumar_Resume.pdf"'));
  check("ordinary Open PDF link remains available", html.includes('target="_blank"') && html.includes("Open PDF"));

  const pdfResponse = await fetch(new URL("/Vinit_Kumar_Resume.pdf", base));
  const pdf = Buffer.from(await pdfResponse.arrayBuffer());
  const servedHash = createHash("sha256").update(pdf).digest("hex");
  check("PDF responds HTTP 200 with application/pdf", pdfResponse.status === 200 && /application\/pdf/i.test(pdfResponse.headers.get("content-type") ?? ""), `${pdfResponse.status} ${pdfResponse.headers.get("content-type")}`);
  check("PDF has a valid PDF signature", pdf.subarray(0, 5).toString("ascii") === "%PDF-");
  check("PDF response carries noindex", /noindex/.test(pdfResponse.headers.get("x-robots-tag") ?? ""), pdfResponse.headers.get("x-robots-tag") ?? "missing");
  check("PDF response is not immutable-cached", !/immutable/.test(pdfResponse.headers.get("cache-control") ?? ""), pdfResponse.headers.get("cache-control") ?? "missing");
  check("served PDF SHA-256 matches the supplied original", servedHash === expectedHash, servedHash);

  const page = await browser.newPage({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
  await page.goto(new URL("/", base).toString(), { waitUntil: "load" });
  const heroDownload = page.locator('a[download="Vinit_Kumar_Resume.pdf"]');
  check("hero offers a direct PDF download", await heroDownload.count() === 1);
  const downloadPromise = page.waitForEvent("download");
  await heroDownload.click();
  const download = await downloadPromise;
  const path = await download.path();
  const downloadBytes = path ? await readFile(path) : Buffer.alloc(0);
  check("browser completes download with the intended filename", download.suggestedFilename() === "Vinit_Kumar_Resume.pdf", download.suggestedFilename());
  check("browser download bytes match the supplied original", createHash("sha256").update(downloadBytes).digest("hex") === expectedHash);

  await page.goto(new URL("/resume", base).toString(), { waitUntil: "load" });
  check("Résumé page has semantic education, skills and contribution sections", await page.locator("main section").count() >= 3);
  check("résumé PDF actions are easy to reach at top", await page.getByRole("link", { name: /Download résumé \(PDF\)/ }).first().isVisible());

  await page.keyboard.press("Control+k");
  const search = page.getByRole("combobox", { name: "Search actions" });
  await search.fill("CV");
  check("command search finds résumé actions using CV", await page.getByRole("option", { name: "View résumé" }).isVisible());
  await search.fill("resume");
  check("command search finds résumé actions without accent", await page.getByRole("option", { name: /Download résumé/ }).isVisible());
  await page.keyboard.press("Escape");
  await page.close();
} finally {
  await browser.close();
}

assert.equal(failures, 0, `${failures} résumé checks failed`);
console.log("\nALL RÉSUMÉ CHECKS PASSED");
