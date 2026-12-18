# Stage P — Final browser QA and release verification

**Branch:** `arena/73e89a93-vinit-portfolio`  
**Test build:** Next.js production build served locally at `http://127.0.0.1:3100`  
**Environment:** Arena sandbox, Node 22.22.3, Playwright 1.66.0, Chromium 158.0.8127.0, Lighthouse 12.8.2  
**Scope:** Local verification only. No push, merge, deployment or DNS changes were made.

## Outcome

Stage P uncovered and fixed two small defects, without changing the portfolio’s visual direction:

- The `/projects` card grid had a 355px minimum-content width at a 320px viewport. Adding `min-w-0` to the grid item and card removed horizontal overflow; the final 320px matrix check passes.
- A case-study contact card was marked up as a nested complementary (`aside`) landmark. Replacing that card wrapper with a neutral `div` removes the axe-core landmark violation without changing the presentation.

The existing regression scripts also contained stale expectations from earlier page/navigation structures. Those checks now assert current project ordering, copy, accessible preview paths, navigation, and case-study behavior rather than obsolete labels/selectors.

## Browser and QA conditions

The official Playwright Chromium download was blocked by `ECONNRESET` from `cdn.playwright.dev`. A separately installed, Playwright-compatible `@sparticuz/chromium@158.0.1` fallback launched successfully; its browser reported version `158.0.8127.0`. The browser was run against the local production build. No TLS verification or browser security checks were disabled to obtain the browser. Lighthouse completed, though Chrome emitted `DOM.pushNodeByPathToFrontend` artifact-collection messages; treat these as local lab data, not production or field telemetry.

## Regression and verification results

| Suite/check | Result |
|---|---:|
| Stage E — homepage, project stack, disclosures, navigation, theme and reduced motion | 120 checks passed |
| Stage F — routes, case studies, metadata, keyboard interaction and responsive checks | 175 checks passed |
| Stage G — Lab, Motion Studio, visualizer, KNN, terminal, palette and 404 | 82 checks passed |
| Stage H — release/evidence, indexing and route checks | 95 checks passed |
| Motion/interaction suite — entrance, dialogs, focus, theme, reduced motion and responsive | 34 checks passed |
| Dedicated interaction suite — command palette, keyboard controls and mobile menu | Passed |
| Résumé suite — HTML/PDF route and command discovery | 19 checks passed |
| Logic + GitHub evidence suites | Passed |
| ESLint | Passed |
| TypeScript + production build | Passed |
| Production HTTP and page checks from previous verification | 30 passed; existing résumé PDF hash/content remained unchanged |

The Stage G Motion Studio controls were tested under both reduced-motion and normal-motion browser preferences; pause/resume/replay, keyboard slider changes, mode switching, easing, reset, snippet updates and reduced-motion static behavior passed.

## Viewport, theme and console sweep

`viewport-audit.json` records **160 actual browser renders**: 10 routes × 8 viewport widths × 2 themes. Widths were **320, 390, 430, 768, 1024, 1366, 1440 and 1920px**. Routes were the homepage, project index, all three case studies, About, Contact, Lab, résumé, and a deliberate missing-route check. All expected statuses were returned (200 for public routes, 404 for the missing route); each render had one main H1, the requested theme was applied, and **there was no horizontal document/body overflow or uncaught page error** in the matrix.

Full-page screenshots were captured after scrolling through the page to activate viewport-reveal content. Included desktop/mobile and dark/light screenshots cover the homepage and Lab:

- `home-mobile-dark.png`, `home-mobile-light.png`
- `home-desktop-dark.png`, `home-desktop-light.png`
- `lab-mobile-dark.png`, `lab-mobile-light.png`
- `lab-desktop-dark.png`, `lab-desktop-light.png`

The screenshot sizes are 390×844 mobile and 1440×900 desktop viewports. No pre-Stage-P screenshot baseline was available, so before/after image comparisons are not claimed.

## Accessibility

Axe-core 4.10.3 ran on all 10 routes in both dark and light themes (**20 scans; 852 passing rules; zero remaining violations**). The initial scan found one moderate nested-complementary-landmark violation on case studies; the non-semantic contact-card wrapper fix resolved it. Lighthouse Accessibility scored 100 on each of its four audited runs. Keyboard navigation, mobile-menu focus entry/trap/restore, dialog focus handling, theme control, experiment labels and reduced-motion behavior were also covered by the browser regression suites.

## Performance measurements

Lighthouse values below are **local lab scores**, not CrUX/real-user data. Lighthouse 12.8.2 ran against the production build in this sandbox, using Chromium 158; mobile used Lighthouse’s simulated mobile/network/CPU configuration, and desktop used the desktop preset.

| Route / profile | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` mobile | 83 | 100 | 100 | 100 | 0.9 s | **4.5 s** | 0.001 | 140 ms |
| `/` desktop | 98 | 100 | 100 | 100 | 0.3 s | 1.0 s | 0.000 | 90 ms |
| `/lab` mobile | 87 | 100 | 100 | 100 | 1.9 s | **3.8 s** | 0.001 | 40 ms |
| `/projects` mobile | 88 | 100 | 100 | 100 | 0.9 s | **3.9 s** | 0.001 | 40 ms |
| `/projects/briefready` mobile | 88 | 100 | 100 | 100 | 0.9 s | **3.8 s** | 0.001 | 100 ms |

The desired performance/LCP goals (Performance ≥90 and LCP <2.5s) were **not met on the tested mobile Lighthouse runs**; the desktop homepage met them. Lighthouse identifies the decorative portal-ring image as the homepage LCP element, with most of its measured LCP time attributed to render delay. The LCP request is already discoverable, eagerly loaded and given high fetch priority. This should remain a focused follow-up rather than prompting an unreviewed redesign. The manual `perf-check.mjs --max-ms 4000` run separately measured **1,368ms LCP** on a 390×844, DPR-3 mobile context with 150ms latency, 1.6Mbps down / 0.75Mbps up and 4× CPU throttling; the hero image transfer total in that run was 75,756 bytes. This is a different harness and should not be substituted for the Lighthouse measurements.

CLS was below the requested 0.1 threshold in every Lighthouse report. No field INP/CrUX value is available for this local sandbox origin; TBT is reported as the Lighthouse lab proxy, not as INP. Raw reports are retained as `lighthouse-*.json`.

## Remaining caveats and release recommendation

- **Mobile performance remains the principal release follow-up:** four Lighthouse mobile LCP results were 3.8–4.5s and mobile Performance scores were 83–88. The simulated Lighthouse profile is not a field-user measure, but the stated target is still missed.
- Lighthouse/axe and screenshots used a sandbox-local production server; no live production origin, CDN, or device/user telemetry was tested.
- The build uses the existing verified GitHub snapshot fallback because outbound GitHub API TLS verification is unavailable in this sandbox. The build also retains the pre-existing Next.js Edge Runtime deprecation/static-generation warning.
- There was no visual baseline for before/after comparisons.

**Recommendation:** accept the implementation as QA-verified for a release candidate, but keep the mobile performance target explicitly open and collect a follow-up Lighthouse run after a narrowly scoped LCP investigation. Accessibility, responsive behavior, evidence presentation, interactions, résumé delivery, and local production build checks passed. This is not a deployment authorization.

## Commit history before Stage P changes

- `cb6ddb5` — `test(portfolio): refresh recruiter journey checks and handoff docs`
- `dbd5b73` — `fix(lab): improve studio focus and touch controls`
- `a3c171b` — `feat(github): highlight merged pull requests with evidence`
- `55844b2` — `feat(lab): add lazy-loaded Motion Engineering Studio`
- `a9b0545` — `refactor(home): simplify recruiter navigation and section flow`
- `d2e96cd` — `feat(projects): lead with BriefReady and surface contribution evidence`
- `e52a928` — `feat(hero): surface role and recruiter actions immediately`
- `5d15ccf` — `feat(resume): add recruiter view and verified PDF download`

## Evidence files

- `viewport-audit.json` — route, status, theme, width, title, H1, scroll width and browser-error records for 160 renders.
- `axe-report.json` — 20 axe-core route/theme reports.
- `lighthouse-home-mobile.json`, `lighthouse-home-desktop.json`, `lighthouse-lab-mobile.json`, `lighthouse-projects-mobile.json`, `lighthouse-briefready-mobile.json` — raw Lighthouse results.
- Eight PNG screenshots listed above.
