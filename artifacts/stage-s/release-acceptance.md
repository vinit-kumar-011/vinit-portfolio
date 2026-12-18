# Stage S — Final Release Acceptance (updated after S.1)

**Decision: GO for release-candidate review; no production action taken.** PR #7 is still OPEN. GO means the acceptance gates for the candidate passed; it does **not** authorize merge, production deployment, DNS edits, or Vercel setting changes. Those still require explicit owner approval.

## Candidate and deployment state

- Branch: `arena/73e89a93-vinit-portfolio`
- Final candidate: `5f11834a027a6d34eb66f1c9371a868fc2880ed3`
- PR #7: https://github.com/vinit-kumar-011/vinit-portfolio/pull/7 — OPEN
- Exact-SHA GitHub CI runs `50326548722` and `50326558177`: both passed lint/types/logic/build and browser regression suites. The browser suite includes the corrected motion test.
- Exact-SHA Vercel preview: deployment `dpl_21UgwSe7keQTLwyuk7dCo2EDUrdY`, READY/STAGED; https://vinit-portfolio-p2g6rdpwr-kenastro011-7347s-projects.vercel.app
- Correction commit: `5f11834` (`test(motion): synchronize entrance timing assertion`). No cinematic implementation or visual design changes were made.

## Stage S.1 blocker diagnosis and resolution

The GSAP implementation was not defective in stock Chromium. Its configured final panel keyframe is at 1.54 seconds from timeline start (`0.7` s offset + `0.24` s stagger + `0.6` s tween). Ten independent cold loads in stock Chromium measured full panel settlement 1.66–1.91 seconds from navigation, consistent with the intended motion timing.

The old test used a fixed 2.4-second sleep after detecting the subject mid-animation, then labeled the result a 2.5-second settlement check without measuring from navigation. It was changed to wait for the existing entrance elements to reach the same visible threshold (`opacity >= 0.95`) using 50 ms polling, with a timeout equal to the **remaining portion of the original 2,500 ms navigation-to-settlement budget**. No timeout was lengthened and no assertion was removed or weakened.

The Arena `@sparticuz/chromium` headless-shell fallback did reproduce the local symptom in 10/10 cold contexts: animation frames stalled and panels remained partway through the first transition at the old assertion point. The same exact sequence in stock Chromium passed 10/10, and the exact-SHA GitHub browser CI passed. This is recorded as an environment-specific headless-shell frame-progression issue, not a site animation defect. Full timestamp methodology and per-run measurements are in `artifacts/stage-s/desktop-entrance-diagnostics.md`.

## Final acceptance evidence

Passed against a production build of the final candidate or, where noted, the unchanged app code in the immediately preceding exact-SHA build:

- **Cold desktop entrance:** 10/10 independent stock-Chromium runs passed the 2.5 s navigation-to-visible deadline; measured settlement at opacity ≥0.95 was 1.50–1.71 s. Full-opacity timing in the detailed trace was 1.66–1.91 s.
- **Complete motion regression:** `tests/motion-tests.mjs` passed, including first-visit/return behavior, mobile hero visibility, panel/subject motion, dialogs, keyboard focus, theme persistence, reduced-motion behavior, navigation, and overflow checks.
- **Lint, TypeScript, logic, and build:** passed locally; exact-SHA CI also passed all four.
- **Accessibility and behavior:** `tests/live-smoke.mjs` passed all 41 checks on the rebuilt candidate: all nine routes, axe on all nine, Lab interactions, no browser/page errors, CSP violations, or blocked requests.
- **Mobile hero:** readable H1 and visible primary CTA with no overflow at 320, 360, 375, 390, and 430 px; observed H1 size 44.8 px.
- **Performance:** Slow 4G / 4× CPU mobile run reported LCP **1,216 ms**, below the 2,500 ms budget.
- **Résumé integrity:** `tests/resume-tests.mjs` passed all checks; served PDF SHA-256 remains `45f3680f495dc60d3a39d8d6486c249916a92b2eb651edf8bca9714974f27466` and browser download bytes match.
- **SEO, metadata, generated JSX, project links, and contact functionality:** prior Stage S checks remain passed; app source was unchanged by S.1. Exact-SHA browser CI passed after the test-only correction.

## Production and rollback record

- Current production deployment remains `dpl_HDscRP5k51DwSyhhcF8pf5K86ud2`, commit `8534295a2ff5ceda76a96e401ba87d2fb0f1cf84`.
- Retained prior-production rollback candidate: `dpl_5QHXHfY6Y6dK7oyAFCqEpUvy5U37`, commit `993b9423eb121437ce4cc86e29ea47537d693b4f`.
- If rollback is explicitly approved later, use Vercel to roll back/redeploy the retained prior production deployment; leave DNS and project-domain settings unchanged. General procedure: `LAUNCH.md` §Rollback (deployment identifiers in that runbook predate this record).

## Workspace boundary

Only the motion regression test and Stage S evidence artifacts changed. Existing untracked `artifacts/stage-r/` was preserved. No merge, production deployment, DNS change, or Vercel setting change was made.
