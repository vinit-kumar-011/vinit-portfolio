# VINIT. — Cinematic Developer Portfolio

Personal portfolio of **Vinit Kumar**, a Full-Stack Developer & AI/ML Enthusiast. The homepage is an art-directed, responsive experience built from functional HTML, CSS and React components; it is not a flat screenshot.

> **Current stage: G complete.** The portfolio includes the cinematic homepage, a project index and three evidence-qualified case studies, dedicated About and Contact pages, a dedicated Engineering Lab route with three working experiments, live public GitHub data with ISR, a searchable command palette, a read-only developer terminal, and CI quality gates. The résumé route remains an honest noindex placeholder until a real document is supplied.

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

### Stage G verification (2026-12-17)

- `npm run lint`, `npx tsc --noEmit`, `npm run test:logic`, and `npm run build` passed.
- The interaction, motion, Stage E, Stage F and Stage G suites passed against the production build. Stage F remains **175/175**; Stage G adds **69** checks covering the Lab route, the visualizer, the k-NN playground, the terminal, palette search and the Easter eggs.
- Mobile homepage LCP (390×844, DPR 3, Slow 4G, 4× CPU throttle): **≈1.36–1.46 s**, down from the 4.586 s baseline. The three hero images together transfer roughly **76 KB** instead of ~590 KB because the alpha assets are served as responsive AVIF/WebP (see asset provenance).
- The GitHub section renders live public repository data from the unauthenticated REST API, cached for one hour with ISR, and falls back to a labelled verified snapshot if the API is unreachable.

Run the LCP check locally after a production build:

```bash
node tests/perf-check.mjs --max-ms 4000
```

### Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request: lint, strict types, the logic tests and a production build, then the full browser regression suites (Stage E, Stage F, interactions, motion, Stage G) against `next start` on Ubuntu with Chromium.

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
public/assets/hero/    Original generated and processed environmental artwork
scripts/               Asset-processing utilities
tests/                 Interaction, motion, Stage E/F/G, logic and LCP suites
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

Confirmed public profile links and email live in `src/config/personal.ts`. The optional site origin is in `src/config/site.ts`. No university name, employer, award, résumé file or project contribution is added unless verified. Private audit notes and the internal project inventory are excluded by `.gitignore`; credentials, generated QA screenshots/recordings, build output and development caches are not source deliverables.

## Asset provenance

The landscape, portal ring and seated silhouette are original generated imagery processed by the repository's `scripts/`; no design-reference screenshot is embedded. The transparent alpha assets (the ring and the subject cutout) are served through Next Image optimization as responsive AVIF/WebP: the current resize pipeline preserves the emitted-colour + intensity-matte alpha channel (checked against the source: alpha range intact, mean per-pixel difference below 1/255). `images.deviceSizes` is trimmed to the widths the layout actually uses, so a 250 px mobile slot never downloads a 1024 px master. Re-check the light theme if the assets are regenerated.
