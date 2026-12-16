# VINIT. — Cinematic Developer Portfolio

Personal portfolio of **Vinit Kumar** — Full-Stack Developer & AI/ML Enthusiast.
The homepage hero is an immersive, art-directed cinematic experience ("Beyond the
Interface") reconstructed from independent visual assets and functional
HTML/CSS components — never a flat screenshot.

> **Current stage: E complete** (cinematic homepage and all major sections).
> Dedicated project pages, case studies, verified contact details and a final
> résumé remain future work. Source snapshot: Stage E (b5e8ce9).

## Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** with CSS design tokens for both themes
- **next-themes** (dark / light / system, persistent)
- **Motion for React** + **GSAP** *(installed for the motion stage)*
- **Lucide React** + **simple-icons** (bundled brand glyphs, no remote icons)
- **Playwright** (visual + interaction test harness)

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all routes static)
npm run lint       # eslint (clean)
npx tsc --noEmit   # strict type check (clean)
```

Visual/interaction QA (with the dev server running):

```bash
node tests/screenshot.mjs     # 11-viewport screenshot matrix → tests/shots/
node tests/interactions.mjs   # palette, theme toggle, mobile menu, focus trail
node tests/motion-tests.mjs   # entrance, dialogs + focus trap, theme persist,
                              # reduced motion, nav validity, overflow (33 checks)
node tests/record.mjs         # motion recordings → tests/recordings/*.webm
node tests/stage-e-tests.mjs  # full homepage and project showcase checks
node tests/stage-e-shots.mjs  # full-page and section screenshots
```

## Motion system

Motion ownership is split so the two libraries never fight over a transform:

| Layer | Owner | What |
| --- | --- | --- |
| First-visit entrance (~2s) | GSAP | `data-entrance` timeline in `motion/cinematicEntrance.ts`; skipped on return navigations (sessionStorage) and reduced motion |
| Scroll handoff | GSAP ScrollTrigger | hero fades/parallaxes into Selected Work |
| Pointer parallax | Motion | shared motion values (`ParallaxContext`), per-layer multipliers; off on touch + reduced motion |
| Ambient float | Motion | per-panel phase/duration loops; paused offscreen/hidden tab (`useHeroActivity`) |
| Hover springs + magnetic CTA | Motion | panel lift/rotation flatten, "View project" affordance |
| Theme reveal | View Transitions | circular clip expansion from the toggle, with fallback |

Everything is usable without JS animation: CSS defaults are the final state.
Project panels open accessible preview dialogs (focus trap, Escape, focus
restore); nav links only point at sections that actually render.

## Structure

```
src/
  app/                layout, page, globals.css, icon.svg, /resume placeholder
  components/
    hero/             CinematicHero + background, portal, subject, atmosphere,
                      floating panels (code editor, SHRAMIK, BriefReady,
                      PolarLog, ML wireframe, chip) + intro/metrics/stack/controls
    motion/           PanelLayer stack, ParallaxContext, MagneticButton,
                      cinematicEntrance (GSAP)
    projects/         ProjectPreviewDialog (accessible, reusable)
    sections/         SelectedWork, About, TechnicalExpertise, EngineeringLab,
                      DeveloperJourney, GitHubActivity, ContactSection
    navigation/       Navbar, MobileMenu, CommandPalette, ThemeToggle
    ui/               brand glyph icons
  config/             personal.ts (all personal data), navigation.ts
  data/               verified projects, skills, experiments, milestones
  hooks/              useMounted, usePointerParallax, useHeroActivity,
                      useActiveSection
  theme/              ThemeProvider
scripts/              asset processing (chroma-key, alpha ring, enhance, webp)
tests/                screenshot matrix, interaction + motion suites, recordings
public/assets/hero/   landscape dark/light, portal ring (alpha webp),
                      subject cutout (alpha webp)
```

Generated QA media, development caches, original design-reference files and
private audit records are intentionally excluded from this public repository.

## Editing personal information

Everything personal lives in **`src/config/personal.ts`** (social links, résumé
URL, availability, headline copy, metrics) and **`src/data/projects.ts`**.
Unverified numbers and links are deliberately omitted — add them to the config
and the UI picks them up automatically.

## Asset provenance

Environmental artwork (landscape, portal ring, seated silhouette) is generated,
original imagery processed by `scripts/` — no part of the design reference
screenshot is embedded in the site.

The alpha assets (portal ring, subject) are served with `next/image`
`unoptimized`: the optimizer's resize pipeline premultiplies wide
semi-transparent regions and renders them as a black matte. The files are
already compressed (alpha webp), so bypassing the optimizer is safe — if you
replace them, re-check the light theme first.
