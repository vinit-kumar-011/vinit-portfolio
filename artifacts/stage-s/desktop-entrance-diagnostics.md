# Stage S.1 — Desktop entrance timing diagnostics

## Method

- Candidate before correction: `652282e59e0dbb632dfb4e6952af951cc02f759f`.
- Production build served locally at `http://127.0.0.1:3103`.
- Cold load = fresh Chromium browser context (fresh storage/cache) per repetition; desktop viewport 1280×800; `prefers-reduced-motion: no-preference`.
- Times below are milliseconds relative to `PerformanceNavigationTiming.startTime` (navigation start = 0). Animation initialization was timestamped when the existing `sessionStorage` marker is written immediately after `runCinematicEntrance()` creates the GSAP timeline. Subject and panel starts were timestamped on first computed opacity transition; settlement was all three decorative panels at opacity ≥0.999. The existing test's assertion time is included.

## Ten cold loads in stock Chromium

| Run | Hydration / timeline init | Subject starts | First panel starts | All panels settled | Existing assertion | Result |
| ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| 1 | 399 | 559 | 1,159 | 1,839 | 2,965 | PASS |
| 2 | 317 | 466 | 1,008 | 1,663 | 2,873 | PASS |
| 3 | 417 | 547 | 1,164 | 1,844 | 2,951 | PASS |
| 4 | 396 | 551 | 1,149 | 1,826 | 2,954 | PASS |
| 5 | 328 | 454 | 1,017 | 1,716 | 2,858 | PASS |
| 6 | 422 | 535 | 1,202 | 1,861 | 2,940 | PASS |
| 7 | 314 | 480 | 988 | 1,688 | 2,886 | PASS |
| 8 | 458 | 581 | 1,206 | 1,906 | 2,990 | PASS |
| 9 | 397 | 559 | 1,161 | 1,839 | 2,962 | PASS |
| 10 | 363 | 534 | 1,141 | 1,801 | 2,940 | PASS |

The existing fixed wait passed **10/10** in stock Chromium. Full panel opacity was reached 1.66–1.91 s after navigation (1.35–1.45 s after timeline initialization), consistent with the source timeline's 1.54 s scheduled final keyframe (`0.7 s` panel offset + `0.24 s` stagger + `0.6 s` tween). The existing assertion actually ran about 2.86–2.99 s after navigation because it waited 2.4 s *after* detecting the subject transition; thus its “≤2.5s” label did not measure a navigation-to-settlement budget.

## Environment comparison

The Arena-provided `@sparticuz/chromium` headless-shell fallback reproduced the failure in 10/10 cold contexts: decorative panels remained partway through the first panel transition at the old assertion point, then eventually completed. A visible-page trace showed the fallback's animation-frame callbacks stalled after approximately 1.0 s while wall-clock time continued; in the follow-through observations, settlement was around 5.6–6.8 s from navigation. `page.bringToFront()` and standard background-throttling flags did not change this. The fallback's stale intermediate animation state is not representative of stock Chromium: stock Chromium had 10/10 passes and completed on the intended schedule. Exact-candidate GitHub CI's browser regression suite was also green before the correction.

## Root cause and correction

- **Implementation:** no defect found. The GSAP timeline durations and offsets remain unchanged; stock-browser observed full settlement is within the intended navigation-to-visible budget.
- **Test:** synchronization defect. The test used an unconditional 2.4 s sleep from an intermediate subject-animation state, then called it a 2.5 s settlement bound without measuring elapsed time from navigation.
- **Environment:** the custom headless-shell fallback additionally exhibited a severe frame-progression stall. Do not interpret its delayed local result as a user-visible animation duration.
- **Smallest correction:** `tests/motion-tests.mjs` now waits for the existing entrance elements' visible state using a 50 ms poll and a **remaining deadline computed from the fixed 2,500 ms navigation budget**. The assertion still fails if the animation misses that same deadline; no timeout was extended, assertion removed, animation changed, or dependency added.

After the test change, the deadline-based cold-load check passed 10/10 in stock Chromium (settlement threshold ≥0.95 at 1.49–1.71 s). The complete motion suite passed, including reduced-motion behavior. The test only changed; the cinematic implementation did not.
