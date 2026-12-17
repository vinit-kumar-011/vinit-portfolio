# VINIT. — Cinematic Developer Portfolio

Personal portfolio of **Vinit Kumar**, a Full-Stack Developer & AI/ML Enthusiast. The homepage is an art-directed, responsive experience built from functional HTML, CSS and React components; it is not a flat screenshot.

> **Current stage: F complete.** The portfolio includes the homepage, a project index and three evidence-qualified case studies, dedicated About and Contact pages, route-aware navigation, and supporting metadata routes. The résumé route remains an honest noindex placeholder until a real document is supplied.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Cinematic homepage and portfolio sections |
| `/projects` | Index of three selected projects |
| `/projects/shramik` | SHRAMIK case study |
| `/projects/briefready` | BriefReady case study |
| `/projects/polarlog` | PolarLog case study |
| `/about` | Dedicated biography, current focus and learning direction |
| `/contact` | Confirmed email and professional contact links |
| `/resume` | Noindex placeholder; no résumé file is claimed |
| `/robots.txt`, `/sitemap.xml` | Search metadata routes |

The primary navigation is route-aware. Homepage section links resolve from nested routes, the mobile menu and command palette support keyboard focus management, and project walkthroughs and previews are keyboard-operable.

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
```

The screenshot/recording helpers write under `tests/shots/` and `tests/recordings/`; both paths are ignored and are not part of source commits. The final review screenshots are local QA artifacts, not website assets.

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
                       résumé placeholder, robots and sitemap
  components/
    contact/           Email and clipboard actions
    hero/              Cinematic hero, project panels, controls and metrics
    layout/            Shared footer and editorial section headings
    motion/            Reduced-motion-aware reveal, entrance and panel behavior
    navigation/        Route-aware navbar, mobile menu, palette and theme toggle
    projects/          Case-study walkthroughs, conceptual art and preview dialog
    sections/          Homepage work, About, Journey, Lab, GitHub and Contact
  config/              Confirmed personal data, site origin and navigation
  data/                Project registry and source-qualified case studies
  theme/               Persistent theme provider
  hooks/               Mounted state, pointer parallax and hero activity
public/assets/hero/    Original generated and processed environmental artwork
scripts/               Asset-processing utilities
tests/                  Interaction, motion, Stage E and Stage F browser suites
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

The landscape, portal ring and seated silhouette are original generated imagery processed by the repository's `scripts/`; no design-reference screenshot is embedded. Transparent alpha assets are already compressed WebP and bypass Next Image optimization because the optimizer's resize pipeline can premultiply wide transparent regions and create a black matte. Re-check the light theme if replacing them.
