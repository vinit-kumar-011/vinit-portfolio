# VINIT. — Portfolio and Engineering Lab

Personal portfolio of **Vinit Kumar**, built with the existing Next.js App Router, React, TypeScript, Tailwind, Motion and GSAP stack. The site retains its editorial visual identity, original hero artwork, interactive project panels, dark/light themes, command palette and browser-based experiments.

> **Release boundary (2026-12-17):** the Stage I–O recruiter-experience work is being prepared on `arena/73e89a93-vinit-portfolio`. The résumé, hero, case-study, homepage/navigation and current Lab/GitHub changes in that branch are local source changes only; they have not been pushed, merged or deployed. The previously deployed production build remains unchanged until the owner approves a release. See [`LAUNCH.md`](LAUNCH.md) for the production boundary and operational checklist.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero, selected work, Engineering Lab, About/skills, Journey, GitHub and Contact |
| `/projects` | Full selected-project index |
| `/projects/briefready` | BriefReady team case study and verified evidence |
| `/projects/shramik` | SHRAMIK case study, with API scope and contribution boundaries |
| `/projects/polarlog` | PolarLog interface redesign case study |
| `/lab` | Motion Engineering Studio, sorting visualizer, KNN playground and read-only terminal |
| `/about` | Biography, skills, current learning and full dated journey |
| `/contact` | Confirmed email and professional contact links |
| `/resume` | Server-rendered recruiter résumé; HTML is indexable and the PDF is separately noindexed |
| `/Vinit_Kumar_Resume.pdf` | Supplied PDF résumé download and browser-view link |
| `/robots.txt`, `/sitemap.xml` | Search metadata routes |

The primary navigation is Home, Projects, Lab, About and Contact, with separate search, theme and résumé actions. The project index, case studies, palette, mobile navigation and footer retain direct route access. Homepage anchors such as `/#work`, `/#expertise`, `/#journey` and `/#github` remain addressable.

### Engineering Lab

`/lab` hosts four working, browser-side experiments. The interactive Motion Studio chunk is loaded on demand; examples use fixed code templates and never execute visitor-provided code.

- **Motion Engineering Studio** — tune stiffness, damping and mass in spring mode, or duration and easing in tween mode. Includes stacked-card and scroll-transition examples, keyboard-adjustable controls, replay, pause, reset, reduced-motion behavior and a copyable React snippet that reflects current settings.
- **Algorithm Visualizer** — bubble, selection, insertion, merge and quick sort with play/pause/single-step, adjustable size and speed, and comparison/swap counters.
- **KNN Playground** — place class/query points, choose k and Euclidean/Manhattan distance, and inspect nearest neighbours, the explicitly labelled neighbour vote share and optional decision regions. Uses synthetic teaching data, not a benchmark.
- **Developer Terminal** — read-only commands answered from local portfolio data. No shell, network access or evaluation.

Each experiment has a visual preview and a single direct action. The Lab no longer shows the obsolete “experiments are being prepared” panel or a separate category inventory. Registry data lives in `src/data/experiments.ts`.

### Résumé and recruiter path

`/resume` is the primary HTML destination and shares verified source data with the hero, About and projects. Its PDF controls link directly to the supplied `public/Vinit_Kumar_Resume.pdf`; download uses a same-origin anchor, while a separate ordinary link opens the PDF if the browser ignores the download attribute. The raw PDF receives `X-Robots-Tag: noindex`; the HTML résumé appears once in the sitemap. No Word document or source upload is published.

### GitHub evidence

The homepage uses unauthenticated GitHub REST data with the existing one-hour ISR cache, timeout and verified-snapshot fallback. Repository summaries remain transparent about live versus snapshot data. The activity panel now selects closed-and-merged pull requests, deduplicates by repository and PR number, and falls back to a small set of verified public merge records instead of repetitive push events. No contribution heatmap or inferred daily activity is rendered; no token is sent to the browser.

## Stack

- **Next.js 16.5** App Router, **React 19**, **TypeScript** (strict)
- **Tailwind CSS v4** with design tokens for dark and light themes
- **next-themes** for persistent dark / light / system preferences
- **Motion for React** and **GSAP** for motion and scroll choreography
- **Lucide React** and **simple-icons** for bundled interface and brand icons
- **Playwright** for browser interaction, route and responsive checks

## Run and verify

```bash
npm ci
npm run dev                 # http://localhost:3000
npm run lint                # ESLint
npx tsc --noEmit            # strict TypeScript check
npm run test:logic          # sorting/KNN/motion + merged-PR selection tests (Node 22 type stripping)
npm run build               # production build
npm run start -- --hostname 0.0.0.0
```

`NEXT_PUBLIC_SITE_URL` overrides the confirmed canonical origin only when a deployment should claim a different host. The HTML résumé is indexable; the raw PDF response is noindexed. Preview deployments retain the existing noindex protections.

With the development or production server running, execute the browser suites from the repository root:

```bash
node tests/interactions.mjs
node tests/motion-tests.mjs
node tests/stage-e-tests.mjs
node tests/stage-f-tests.mjs
node tests/stage-g-tests.mjs
node tests/stage-h-tests.mjs
node tests/resume-tests.mjs
```

The screenshot/recording helpers write under `tests/shots/` and `tests/recordings/`; both paths are ignored and are not part of source commits. The final review screenshots are local QA artifacts, not website assets.

Local-only QA helpers (also gitignored, run them from the repository root with a server on port 3000):

```bash
node tests/shots/axe-all.mjs        # axe sweep: 9 routes × 2 themes × 2 viewports
node tests/shots/stage-g-shots.mjs  # desktop/mobile, dark/light screenshots
node tests/shots/stage-g-review.mjs # geometry + asset-loading sanity report
node tests/perf-check.mjs           # mobile LCP budget gate
```

### Stage G verification (2026-12-17)

Quality gates: `npm run lint`, `npx tsc --noEmit`, `npm run test:logic`, and `npm run build` all pass. The interaction, motion, Stage E, Stage F and Stage G browser suites pass against the production build — Stage F remains **175/175**, Stage G adds **69** checks for the Lab route, the visualizer, the k-NN playground, the terminal, palette search and the Easter eggs.

Accessibility: an axe-core sweep (WCAG 2.0/2.1/2.2 A/AA plus best-practice tags) ran across **all nine public routes × dark/light × desktop/mobile = 36 scans** with **0 violation nodes**.

Performance (Lighthouse, mobile emulation, production build). Homepage scores varied 88–94 across runs because the throttled run is sensitive to machine load; LCP was stable at **1.37–1.4 s**.

| Route | Performance | LCP | CLS | TBT |
| --- | --- | --- | --- | --- |
| `/` | 88–94 | 1.37–1.4 s | 0 | 276–460 ms |
| `/lab` | 100 | 0.76 s | 0 | 55 ms |
| `/projects` | 100 | 0.77 s | 0 | 85 ms |
| `/about` | 100 | 0.77 s | 0 | 48 ms |
| `/contact` | 100 | 0.76 s | 0 | 66 ms |
| `/resume` | 100 | 0.77 s | 0 | 36 ms |
| `/projects/shramik` | 100 | 0.91 s | 0 | 76 ms |

Homepage accessibility, best-practices and SEO each score **100**; the homepage LCP is **~1.4 s**, down from the **4.586 s** G-A baseline. The three hero images together transfer roughly **76 KB** instead of ~590 KB because the alpha assets are served as responsive AVIF/WebP (see asset provenance). Run Lighthouse with nothing else competing for the CPU — a concurrent browser sweep skews the score by 15+ points.

Run the LCP check locally after a production build:

```bash
node tests/perf-check.mjs --max-ms 4000
```

#### GitHub failure behaviour

The GitHub section renders live public repository data from the unauthenticated REST API, cached for one hour with ISR. Three failure modes were exercised by stubbing `fetch` during a clean build:

| Simulated condition | Result |
| --- | --- |
| `403` rate limit (`x-ratelimit-remaining: 0`) | labelled verified snapshot, no error |
| Network timeout (8 s abort) | labelled verified snapshot, no error |
| `200` with an unexpected payload | labelled verified snapshot, no error |
| API outage after a warm cache | page still served (`x-nextjs-cache: HIT`) from ISR |

The repository snapshot is labelled "not live". Repository names, descriptions, languages, star/fork counts and push dates are public facts; the contribution panel uses merged-PR records rather than a push-event timeline. There is no decorative heatmap or fabricated daily activity metric.

#### Reveal robustness

`SectionReveal` and `MaskLine` hide below-the-fold content until it scrolls into view, but content can never stay invisible: the server and first client paint render at rest (no hidden inline styles), an `IntersectionObserver` drives the reveal, and if that observer never reports a geometric fallback arms shortly after mount and re-checks on scroll and resize. Reduced-motion users get the same content with no animation. Full-page screenshots must scroll through the document first — a naive `fullPage` capture shows the page before the reveals fire.

### Stage H verification (2026-12-17)

Stage H is launch readiness — no redesign, no new features. Everything below was run against a production `next build` served by `next start`.

**Canonical origin and SEO.** `src/config/site.ts` defaults to `https://vinitdev.cv` (owner-confirmed), which drives `metadataBase`, canonical links, the sitemap, `robots.txt` and Open Graph URLs. `NEXT_PUBLIC_SITE_URL` overrides it for a deployment that should claim its own origin. Every route now carries a canonical link, an `og:title` and exactly one `h1`. Structured data: `Person` + `WebSite` on the home layout, `ProfilePage` on `/about`, and `BreadcrumbList` + `CreativeWork` on each case study. The `CreativeWork` author is emitted only for SHRAMIK (repository owner); BriefReady and PolarLog are team efforts and are deliberately left without an individual author claim.

**Social cards and icons.** `src/app/opengraph-image.tsx` and `src/app/projects/[slug]/opengraph-image.tsx` render 1200×630 PNG cards on the edge runtime (no server cost, CDN-cached). `src/app/apple-icon.tsx` renders the 180×180 touch icon; `src/app/icon.svg` is the favicon.

**Security.** A strict Content-Security-Policy plus `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` and `Strict-Transport-Security` are applied to every route, and the `X-Powered-By` header is disabled. No third-party script, style, font or image origin is allowed; `connect-src` permits only `https://api.github.com`. A browser sweep over all nine routes reports **0 CSP violations and 0 blocked requests**. Preview deployments (`VERCEL_ENV=preview`) render `noindex, nofollow, nocache` and a `robots.txt` that disallows `/`; verified with a real preview-env build.

**Content corrections.** The k-NN readout is labelled **Neighbour vote share** instead of "confidence", matching what the number actually is.

**Tests.** `tests/stage-h-tests.mjs` adds **83 checks** for robots/sitemap, canonical origin, per-route metadata, heading structure, JSON-LD types, social-card dimensions, security headers, the preview guard and the KNN label. Alongside it: lint, `tsc`, logic tests, Stage E, Stage F **175/175**, Stage G **69/69**, interactions and motion all pass; the axe sweep is clean across **36 scans**; the CSP sweep is clean.

**Performance.** Stage G's gains are preserved — the three hero images still transfer ~76 KB. Compared against a build of the pre-Stage-H commit (`8f6a770`) under identical same-machine conditions, Stage H was equal or marginally better (Lighthouse mobile `/`: baseline 70 / Stage H 72, LCP 2.8 s / 2.4 s; `perf-check` LCP 1928 ms / 1464 ms). The absolute numbers are lower than the figures recorded in the Stage G section because this machine is slower under the current load — the fair comparison is the paired run, not the historical one. In that pre-Stage-I baseline, `/resume` was still a noindex placeholder and scored 66 on SEO for that reason; Stage I replaced it with an indexable recruiter résumé and a separately noindexed PDF.

### Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request: lint, strict types, the logic tests and a production build, then the full browser regression suites (Stage E, Stage F, interactions, motion, Stage G, Stage H) against `next start` on Ubuntu with Chromium.

### Stage F verification (2026-12-16)

- `npm run lint`, `npx tsc --noEmit`, and `npm run build` passed.
- The combined interaction, motion, Stage E and Stage F browser suites passed on the development server. Stage F passed **175/175 checks** on both development and production builds after adding theme-script regression coverage.
- Responsive sweeps covered the six new route families in dark and light themes at 320, 390, 430, 768, 1024, 1280, 1440 and 1560 px; the existing homepage suite covers the corresponding homepage widths.
- A manual axe-core 4.14.1 audit covered seven routes in both themes (14 route/theme scans) against WCAG 2.0/2.1/2.2 A/AA and best-practice tags: **zero violation nodes**.
- Theme persistence was exercised across reloads. The `next-themes` bootstrap keeps an executable server-rendered script and marks its client-rendered copy as `application/json` through the package's supported `scriptProps` API, avoiding React 19's development-only script warning without disabling the pre-paint theme initialization.
- These are local verification results. They do not assert a production deployment or external service acceptance.

## Project evidence and attribution

Project names, URLs, stacks, status and contribution notes are centralized in `src/data/projects.ts`; detailed evidence boundaries and walkthroughs are in `src/data/case-studies.ts`. Artwork on those pages is explicitly labelled conceptual and is not presented as product screenshots or live data.

- **SHRAMIK:** the public `feature/frontend-unified-app` branch contains the unified React/TypeScript/Vite workspace; `main` is documentation-only. The project's readiness notes describe missing validated analytics and an incomplete dashboard API. Vinit's specific contribution on that feature branch is not independently confirmed.
- **BriefReady:** the public project README identifies Vinit as Team Lead & Product Architect and lists frontend direction/development, architecture, Gemini integration, backend assistance, integration and QA. The repository records **40 PASS / 0 FAIL / 0 SKIP backend gates**, but that evidence is from the backend baseline; integrated browser acceptance and full production readiness remain unverified.
- **PolarLog:** the public source includes frontend modules, Flask routes, MySQL schema and prototype offline/sync code. The README describes an active project and says product screenshots are forthcoming. Runtime/deployment behavior and Vinit's individual contribution are not confirmed, so the case study keeps both qualified.

Claims remain bounded to the public repository evidence reviewed. A source file or repository-reported test result is not treated as proof of a deployed product, live data, field reliability or an individual's unverified work.

## Architecture

```text
src/
  app/                 Home, About, Contact, Projects, case-study routes,
                       Lab, recruiter résumé, 404, robots and sitemap
  components/
    contact/           Email and clipboard actions
    hero/              Cinematic hero, project panels, controls and metrics
    lab/               Lazy Motion Studio, algorithm visualizer, KNN playground, terminal and previews
    layout/            Shared footer and editorial section headings
    motion/            Reduced-motion-aware reveal, entrance and panel behavior
    navigation/        Route-aware navbar, mobile menu, searchable palette, theme toggle
    projects/          Case-study walkthroughs, conceptual art and preview dialog
    sections/          Homepage work, About, Journey, Lab, GitHub and Contact
    EasterEgg.tsx      Konami-code toast
  config/              Confirmed personal data, site origin and navigation
  data/                Résumé profile, milestones, projects, case studies, Lab registry, GitHub snapshot and merged-PR evidence
  lib/                 GitHub REST/PR selection, sorting/KNN engines, motion settings/snippet and terminal commands
  theme/               Persistent theme provider
  hooks/               Mounted state, pointer parallax, hero activity, Konami code
  StructuredData.tsx   Person/WebSite/ProfilePage/BreadcrumbList/CreativeWork JSON-LD
public/assets/hero/    Original generated and processed environmental artwork
scripts/               Asset-processing utilities
tests/                 Interaction, motion, Stage E/F/G/H, logic and LCP suites
LAUNCH.md              DNS records, Search Console steps and the launch checklist
```

### Motion system

| Layer | Owner | Behavior |
| --- | --- | --- |
| First-visit entrance | GSAP | `data-entrance` timeline; skipped on return visits and for reduced motion |
| Scroll handoff | GSAP ScrollTrigger | Hero transitions into Selected Work |
| Pointer parallax and ambient float | Motion | Disabled for touch/reduced motion; paused offscreen or in hidden tabs |
| Hover and panel affordances | Motion | Accessible preview dialogs remain usable without motion |
| Theme reveal | View Transitions | Circular reveal when supported, instant fallback otherwise |

CSS defaults are usable without JavaScript animation. Dialogs and mobile navigation manage Escape, focus containment and focus restoration.

## Personal information and privacy

Confirmed public profile links and email live in `src/config/personal.ts`. The site origin is in `src/config/site.ts` and defaults to the owner-confirmed `https://vinitdev.cv`; `NEXT_PUBLIC_SITE_URL` overrides it only when a deployment should claim a different origin. No university name, employer, award or project contribution is added unless verified; the supplied PDF résumé is published unchanged at the documented public path. Private audit notes and the internal project inventory are excluded by `.gitignore`; credentials, generated QA screenshots/recordings, build output and development caches are not source deliverables. Structured data and Open Graph cards are generated from the same verified facts — the `CreativeWork` author field is omitted for team projects where individual attribution is not confirmed.

## Asset provenance

The landscape, portal ring and seated silhouette are original generated imagery processed by the repository's `scripts/`; no design-reference screenshot is embedded. The transparent alpha assets (the ring and the subject cutout) are served through Next Image optimization as responsive AVIF/WebP: the current resize pipeline preserves the emitted-colour + intensity-matte alpha channel (checked against the source: alpha range intact, mean per-pixel difference below 1/255). `images.deviceSizes` is trimmed to the widths the layout actually uses, so a 250 px mobile slot never downloads a 1024 px master. Re-check the light theme if the assets are regenerated.

## Current release notes and limitations

- Changes on `arena/73e89a93-vinit-portfolio` are local until explicitly approved, published and deployed. Do not use a production deployment, DNS mutation, remote push or PR publication as part of this handoff.
- The GitHub API is unauthenticated and rate-limited. Its existing timeout, one-hour revalidation and labelled verified fallback remain in place. Public event history is partial; it is not used to infer a contribution heatmap.
- Case-study statements are bounded to public repository and résumé evidence. A merged PR or test report is not proof of deployment, complete product acceptance or field reliability.
- The KNN clusters and algorithm-step counters are educational demonstrations, not benchmark results. The Motion Studio code view uses a fixed snippet template and performs no arbitrary execution.
- Historical Stage G/H QA and Lighthouse results earlier in this file describe the dated baseline at the time they ran. They are not measurements of the current Stage I–O branch; rerun the browser/a11y/performance suites before handing off final results.
- Local build performance can vary with machine load. Keep development and production-build measurements separate.

## Backlog after the core release

These are explicitly out of scope for this handoff and must not be represented as current features: prioritize a pathfinding visualizer, then a small neural-network demo. Follow with model comparison, API lifecycle, indexing and Git branching explorations; add a clearly labelled mesh simulation only if it can be presented honestly. Optional later work includes engineering articles, verified achievement galleries, genuine before/after comparisons and an approved-material-only portfolio Q&A assistant. Do not add third-party AI services or empty placeholder sections.

## Current branch verification (2026-12-17)

Verified locally on `arena/73e89a93-vinit-portfolio`:

- `npm run lint`, `npx tsc --noEmit`, `npm run test:logic` (sorting, KNN, Motion settings/snippet accuracy, merged-PR filtering/deduplication/fallback), and `npm run build` passed.
- A production-server HTTP smoke check passed **30 checks** across `/`, the project index and three case studies, About, Contact, Lab, résumé, robots, sitemap and the raw PDF. Every HTML route returned 200 with one `h1`; the résumé is canonical/indexable and appears once in the sitemap; the PDF is `application/pdf`, starts with `%PDF-`, and responds with `X-Robots-Tag: noindex, nofollow, noarchive`.
- PDF text extraction confirmed **Vinit Kumar**, **9.48**, **August 2029** and **BriefReady**. SHA-256: `45f3680f495dc60d3a39d8d6486c249916a92b2eb651edf8bca9714974f27466` (matches the tracked PDF from the résumé integration commit).
- The production build used the verified GitHub snapshot because this sandbox's TLS verification fails for `api.github.com` (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`). The build still completed; the existing transparent fallback was exercised.
- **Browser verification remains incomplete:** Playwright could not launch because its Chromium headless-shell executable is absent. `PORTFOLIO_URL=http://127.0.0.1:3000 node tests/stage-g-tests.mjs` stopped before assertions. Chromium installation had previously failed at the browser CDN with a TLS reset. Therefore the current branch has no new browser-download, viewport/theme, keyboard-interaction, axe, screenshot-comparison or performance result. The older Stage G/H figures above are historical baseline measurements only.
- The local Stage I–O changes are not pushed, merged or deployed. Production and DNS were left unchanged.
