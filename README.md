# VINIT. — Cinematic Developer Portfolio

Personal portfolio of **Vinit Kumar**, a Full-Stack Developer & AI/ML Enthusiast. The homepage is an art-directed, responsive experience built from functional HTML, CSS and React components; it is not a flat screenshot.

> **Current stage: H — production readiness complete, launch pending owner approval.** The portfolio includes the cinematic homepage, a project index and three evidence-qualified case studies, dedicated About and Contact pages, a dedicated Engineering Lab route with three working experiments, live public GitHub data with ISR, a searchable command palette, a read-only developer terminal, and CI quality gates. Stage H adds the canonical origin, per-route SEO metadata and structured data, Open Graph and Apple touch icons, a strict Content-Security-Policy and security headers, preview-deployment noindex, and a launch runbook. The résumé route remains an honest noindex placeholder until a real document is supplied.

**Deploying?** Read [`LAUNCH.md`](LAUNCH.md) first — it has the exact DNS records Vercel needs, the Search Console steps and the launch checklist. DNS changes and the production deployment are gated on explicit owner approval.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Cinematic homepage and portfolio sections |
| `/projects` | Index of three selected projects |
| `/projects/shramik` | SHRAMIK case study |
| `/projects/briefready` | BriefReady case study |
| `/projects/polarlog` | PolarLog case study |
| `/lab` | Engineering Lab: sorting visualizer, k-NN playground, read-only terminal |
| `/about` | Dedicated biography, current focus and learning direction |
| `/contact` | Confirmed email and professional contact links |
| `/resume` | Noindex placeholder; no résumé file is claimed |
| `/robots.txt`, `/sitemap.xml` | Search metadata routes |

The primary navigation is route-aware. Homepage section links resolve from nested routes, the mobile menu and command palette support keyboard focus management, and project walkthroughs and previews are keyboard-operable.

### Engineering Lab

`/lab` hosts three working experiments, each running entirely in the browser:

- **Algorithm Visualizer** — bubble, selection, insertion, merge and quick sort executed as immutable step snapshots, with play/pause/single-step, adjustable size and speed, and live comparison/swap counters.
- **KNN Playground** — k-nearest-neighbours on synthetic clusters: click to add class points or a query, choose k and a Euclidean/Manhattan metric, inspect the neighbours, confidence and an optional decision-region map. Teaching data, not a benchmark.
- **Developer Terminal** — a read-only command playground answered from local portfolio data (`help`, `projects`, `skills`, `socials`, `lab`, `theme`, `history`, `clear`). No evaluation, no shell, no network.

The Lab registry lives in `src/data/experiments.ts`; only real, publicly viewable experiments are ever listed. The command palette (⌘K) filters sections, pages and appearance actions by text, and a Konami-code Easter egg (plus hidden palette/terminal commands) unlocks a small toast.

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
npm run test:logic          # dependency-free Lab engine tests (Node 22 type stripping)
npm run build               # production build
npm run start -- --hostname 0.0.0.0
```

Set `NEXT_PUBLIC_SITE_URL` only when the canonical public origin is known. Canonical links and absolute sitemap URLs are omitted when it is unset; no domain is guessed. The résumé placeholder remains `noindex, follow`.

With the development or production server running, execute the browser suites from the repository root:

```bash
node tests/interactions.mjs
node tests/motion-tests.mjs
node tests/stage-e-tests.mjs
node tests/stage-f-tests.mjs
node tests/stage-g-tests.mjs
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

The snapshot is always labelled "not live". The section renders only real public facts — repository names, descriptions, languages, star/fork counts, push dates and the public events feed — so there is no decorative heatmap and no fabricated activity metric.

#### Reveal robustness

`SectionReveal` and `MaskLine` hide below-the-fold content until it scrolls into view, but content can never stay invisible: the server and first client paint render at rest (no hidden inline styles), an `IntersectionObserver` drives the reveal, and if that observer never reports a geometric fallback arms shortly after mount and re-checks on scroll and resize. Reduced-motion users get the same content with no animation. Full-page screenshots must scroll through the document first — a naive `fullPage` capture shows the page before the reveals fire.

### Stage H verification (2026-12-17)

Stage H is launch readiness — no redesign, no new features. Everything below was run against a production `next build` served by `next start`.

**Canonical origin and SEO.** `src/config/site.ts` defaults to `https://vinitdev.cv` (owner-confirmed), which drives `metadataBase`, canonical links, the sitemap, `robots.txt` and Open Graph URLs. `NEXT_PUBLIC_SITE_URL` overrides it for a deployment that should claim its own origin. Every route now carries a canonical link, an `og:title` and exactly one `h1`. Structured data: `Person` + `WebSite` on the home layout, `ProfilePage` on `/about`, and `BreadcrumbList` + `CreativeWork` on each case study. The `CreativeWork` author is emitted only for SHRAMIK (repository owner); BriefReady and PolarLog are team efforts and are deliberately left without an individual author claim.

**Social cards and icons.** `src/app/opengraph-image.tsx` and `src/app/projects/[slug]/opengraph-image.tsx` render 1200×630 PNG cards on the edge runtime (no server cost, CDN-cached). `src/app/apple-icon.tsx` renders the 180×180 touch icon; `src/app/icon.svg` is the favicon.

**Security.** A strict Content-Security-Policy plus `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` and `Strict-Transport-Security` are applied to every route, and the `X-Powered-By` header is disabled. No third-party script, style, font or image origin is allowed; `connect-src` permits only `https://api.github.com`. A browser sweep over all nine routes reports **0 CSP violations and 0 blocked requests**. Preview deployments (`VERCEL_ENV=preview`) render `noindex, nofollow, nocache` and a `robots.txt` that disallows `/`; verified with a real preview-env build.

**Content corrections.** The k-NN readout is labelled **Neighbour vote share** instead of "confidence", matching what the number actually is.

**Tests.** `tests/stage-h-tests.mjs` adds **83 checks** for robots/sitemap, canonical origin, per-route metadata, heading structure, JSON-LD types, social-card dimensions, security headers, the preview guard and the KNN label. Alongside it: lint, `tsc`, logic tests, Stage E, Stage F **175/175**, Stage G **69/69**, interactions and motion all pass; the axe sweep is clean across **36 scans**; the CSP sweep is clean.

**Performance.** Stage G's gains are preserved — the three hero images still transfer ~76 KB. Compared against a build of the pre-Stage-H commit (`8f6a770`) under identical same-machine conditions, Stage H was equal or marginally better (Lighthouse mobile `/`: baseline 70 / Stage H 72, LCP 2.8 s / 2.4 s; `perf-check` LCP 1928 ms / 1464 ms). The absolute numbers are lower than the figures recorded in the Stage G section because this machine is slower under the current load — the fair comparison is the paired run, not the historical one. Accessibility, best-practices and SEO remain 100 on every route except `/resume`, which scores 66 on SEO solely because it is deliberately `noindex`.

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
                       Lab, résumé placeholder, 404, robots and sitemap
  components/
    contact/           Email and clipboard actions
    hero/              Cinematic hero, project panels, controls and metrics
    lab/               Algorithm visualizer, k-NN playground, developer terminal
    layout/            Shared footer and editorial section headings
    motion/            Reduced-motion-aware reveal, entrance and panel behavior
    navigation/        Route-aware navbar, mobile menu, searchable palette, theme toggle
    projects/          Case-study walkthroughs, conceptual art and preview dialog
    sections/          Homepage work, About, Journey, Lab, GitHub and Contact
    EasterEgg.tsx      Konami-code toast
  config/              Confirmed personal data, site origin and navigation
  data/                Project registry, case studies, Lab experiments, GitHub snapshot
  lib/                 GitHub REST client, sorting/k-NN engines, terminal commands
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

Confirmed public profile links and email live in `src/config/personal.ts`. The site origin is in `src/config/site.ts` and defaults to the owner-confirmed `https://vinitdev.cv`; `NEXT_PUBLIC_SITE_URL` overrides it only when a deployment should claim a different origin. No university name, employer, award, résumé file or project contribution is added unless verified. Private audit notes and the internal project inventory are excluded by `.gitignore`; credentials, generated QA screenshots/recordings, build output and development caches are not source deliverables. Structured data and Open Graph cards are generated from the same verified facts — the `CreativeWork` author field is omitted for team projects where individual attribution is not confirmed.

## Asset provenance

The landscape, portal ring and seated silhouette are original generated imagery processed by the repository's `scripts/`; no design-reference screenshot is embedded. The transparent alpha assets (the ring and the subject cutout) are served through Next Image optimization as responsive AVIF/WebP: the current resize pipeline preserves the emitted-colour + intensity-matte alpha channel (checked against the source: alpha range intact, mean per-pixel difference below 1/255). `images.deviceSizes` is trimmed to the widths the layout actually uses, so a 250 px mobile slot never downloads a 1024 px master. Re-check the light theme if the assets are regenerated.

## Known limitations

- **GitHub data is public and rate-limited.** The unauthenticated REST API allows 60 requests per hour per IP, so the section is ISR-cached for one hour and makes three read-only calls per revalidation (profile, repositories, public events). Forks and the profile-config repository are deliberately excluded. SHRAMIK, BriefReady, PolarLog and vinit-portfolio lead the showcase; the remaining public repositories sit in a secondary "Also public" list and the full profile stays one link away. There is no contribution heatmap and no follower/commit counters.
- **The activity feed is only as fresh as the public events API.** Events are cached for the same hour as everything else; if the endpoint fails while profile and repository data succeed, the timeline is simply omitted rather than replaced with an estimate.
- **Live GitHub data needs network access at build/revalidate time.** If the API is unreachable the page renders the verified snapshot, which is visibly labelled as not live. In this sandbox Node's TLS chain cannot verify `api.github.com`, so a plain local build renders the snapshot; the live path was verified with TLS verification relaxed.
- **The résumé route is a noindex placeholder.** No résumé file is claimed until one is supplied. It is absent from the sitemap and reports "not indexed" in Lighthouse by design.
- **The Content-Security-Policy is intentionally strict.** Adding any third-party script, font, image host or analytics provider requires editing `next.config.ts` and re-running the CSP sweep; there is no `'unsafe-eval'` and no blanket `https:` source to fall back on.
- **The canonical domain is not yet live.** `vinitdev.cv` resolves to no address record as of 2026-12-17 and `www` points at Cloudflare, so canonical URLs and social cards are correct in the code but only resolve once the DNS records in `LAUNCH.md` are added.
- **The Lab experiments are teaching tools, not benchmarks.** The k-NN playground uses seeded synthetic clusters, and the algorithm visualizer's counters measure its own step model rather than a real runtime profile.
- **The command palette and terminal are client-side conveniences.** The palette indexes the sections and pages known at build time; the terminal answers from local portfolio data and never evaluates input or reaches the network.
- **Source PNG masters are retained.** `public/assets/hero/portal-ring.png` and `subject.png` are the uncompressed originals the WebP assets were derived from; nothing references them at runtime, so they could be moved to cold storage if repository size matters.
- **Motion Engineering Studio is deferred** and not part of this stage.
- **Local Lighthouse timings vary.** The figures above are from a throttled mobile run on this machine, not a production deployment.
