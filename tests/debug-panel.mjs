import { chromium } from "playwright";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1560, height: 865 } });
await p.goto("http://localhost:3000", { waitUntil: "load" });
await p.waitForTimeout(800);
const info = await p.evaluate(() => {
  const titles = [...document.querySelectorAll("p")].filter((x) => x.textContent === "BriefReady");
  const t = titles[0];
  const textDiv = t.parentElement;
  const header = textDiv.parentElement;
  const panel = header.parentElement;
  const sub = t.nextElementSibling;
  const r = (el) => (el ? { w: Math.round(el.getBoundingClientRect().width), display: getComputedStyle(el).display, flexBasis: getComputedStyle(el).flexBasis, minW: getComputedStyle(el).minWidth } : null);
  return { panel: r(panel), header: r(header), textDiv: r(textDiv), title: r(t), sub: r(sub) };
});
console.log(JSON.stringify(info, null, 2));
await b.close();
