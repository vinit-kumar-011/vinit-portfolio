# Stage Q — Focused mobile performance and regression verification

**Branch:** `arena/73e89a93-vinit-portfolio`

**Starting commit:** `323e00e`
**Scope:** Local production builds only. No push, merge, deployment, or DNS changes.

## Outcome

A narrow hero/initial-JavaScript pass reduced mobile homepage Lighthouse 13.9.0 median LCP from **1.456s to 1.223s** across matched five-run groups, reduced median initial JavaScript transfer by **41,703 bytes (13.3%)**, and brought all five final mobile Performance scores to **94–99**. Final desktop median LCP is **318ms** and all five desktop scores are **100**. Mobile median CLS is zero; one final run reported 0.022, still below 0.1.

The cinematic layout and assets were retained. The portal ring, landscape, seated subject, panels, and image bytes are unchanged; matched full-page dark/light screenshots are provided. Desktop keeps its portal entrance animation, reduced-motion paths pass, and hero copy/actions remain visible and usable. These are local lab results, not field-user telemetry.

## Changes

- Kept the portal-ring LCP image paintable during the **mobile** entrance; the desktop portal entrance remains animated.
- Lowered fetch priority for the landscape and seated subject so they do not compete with the portal ring.
- Deferred GSAP/ScrollTrigger loading and setup until meaningful scroll, without removing the scroll handoff effect.
- Split project preview dialog content into a lazy-loaded module, and lazy-load command palette/mobile menu code on first use while retaining close, focus restoration, and exit behavior.
- Extended the mobile motion regression for visible portal/headline/action and first-scroll animation behavior.
- Reworked `tests/perf-check.mjs`: configurable `--max-ms` and `--settle-ms`, explicit failure for missing LCP, pre-app buffered LCP-candidate observation, late candidate capture, LCP phase data, complete observed resource accounting (including hero assets), and documented test conditions. `PORTFOLIO_PATH` supports a test route.

## Matched Lighthouse comparison

Lighthouse **13.9.0**, same fallback Chromium 158, local production build, cold browser/cache per run, same machine and profile settings. Mobile used Lighthouse simulated mobile throttling (150ms RTT, 1,638.4Kbps throughput, 4× CPU); desktop used the desktop preset. Each cell below is the median of five runs. Raw reports are in `before/` and `after/` as `lighthouse-v13-home-{profile}-01..05.json`.

| Profile | Stage | Performance | FCP | LCP | TBT | CLS | Speed Index | JS transfer | Image transfer |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile | Before | 92 | 930ms | 1,456ms | 356ms | 0.000 | 2,129ms | 313,830 B | 52,918 B |
| Mobile | After | **96** | **923ms** | **1,223ms** | **215ms** | **0.000** | **1,675ms** | **272,127 B** | 52,918 B |
| Desktop | Before | 100 | 259ms | 361ms | 0ms | 0.00034 | 767ms | 313,830 B | 81,271 B |
| Desktop | After | 100 | 261ms | **318ms** | 8ms | 0.00034 | **608ms** | **288,512 B** | 81,271 B |

### LCP evidence and interpretation

The actual Lighthouse LCP element is the portal ring (`img.object-contain`) in every run. Lighthouse’s five-run median LCP breakdown was:

| Profile | Stage | TTFB | Resource load delay | Resource load duration | Element render delay |
|---|---|---:|---:|---:|---:|
| Mobile | Before | 16ms | 29ms | 56ms | 179ms |
| Mobile | After | 16ms | 25ms | 29ms | 169ms |
| Desktop | Before | 15ms | 15ms | 44ms | 360ms |
| Desktop | After | 14ms | 28ms | 20ms | 286ms |

The separate `perf-check.mjs` harness ran five fresh, cache-disabled mobile contexts in each build at 390×844, DPR 3, 150ms latency, 1.6Mbps down / 0.75Mbps up, and 4× CPU. Its median LCP was **1,432ms before / 1,212ms after**; median JS transfer **299,943 / 262,344 bytes**; image and hero-image transfer were unchanged at **86,502 bytes**. The same portal image was the last/only LCP candidate in these runs. Its measured phase medians shifted from approximately **152/776/451/73ms** (TTFB/load delay/load duration/render delay) to **152/161/492/401ms**. In this harness, lower competing-image priority greatly shortened portal request delay; rendering then accounted for more of the remaining interval. This phase breakdown is from a different browser harness and must not be mixed with Lighthouse’s simulated timings.

One Lighthouse result in each mobile group was a slow-run outlier (3.460s before; 2.783s in an earlier post-change set). The **final exact-build** mobile group was tighter at 1.211–1.232s. Medians and raw individual runs are retained; the earlier 12.8.2 pilot reports are not used as matched comparisons. Stage P’s Lighthouse 12.8.2 observations also differ materially from this Lighthouse 13.9.0 group, so those cross-version readings are not presented as a before/after pair.

## Other evidence

- `before/perf-check/mobile-01..05.json` and `after/perf-check/mobile-01..05.json`: manual cold-cache resource accounting and actual LCP element/phase details.
- `after/perf-check-final.json`: final single manual diagnostic run (1,140ms LCP; 262,344B JS; 86,502B image/hero transfer).
- `after/viewport-audit.json`: **160** final production renders (10 routes, 8 widths 320–1920px, dark/light): expected status and one main H1 per route, 80 renders per theme, no horizontal overflow, no uncaught browser errors.
- `after/axe-report.json`: **20** route/theme axe-core 4.14.1 scans, **856** passing rules and zero violation nodes.
- `before/home-{mobile,desktop}-{dark,light}.png` and `after/home-{mobile,desktop}-{dark,light}.png`: matched full-page screenshots at 390×844 / 1440×900, dark/light. Both sets were scrolled through to activate reveals before capture; full-page dimensions match.
- `after/missing-lcp-failure.json` and `logs/perf-check-missing-lcp.txt`: empty-page fixture confirmed the performance check exits 1 with “no LCP entry was observed.”

## Regression checks

All were run against the final local production build unless noted:

| Check | Result |
|---|---:|
| Stage E | 120 checks passed |
| Stage F | 175 checks passed |
| Stage G | 82 checks passed |
| Stage H | 95 checks passed |
| Motion + interaction suite | 37 checks passed |
| Dedicated interaction suite | Passed |
| Résumé suite | 19 checks passed |
| Logic and GitHub evidence suites | Passed |
| Responsive/theme matrix | 160 renders, no issues (above) |
| Accessibility | 20 scans, zero violations (above) |
| ESLint, TypeScript, production build | Passed |
| Résumé PDF | Byte-for-byte unchanged; SHA-256 `45f3680f495dc60d3a39d8d6486c249916a92b2eb651edf8bca9714974f27466` |

## Conditions and remaining limitations

- Lighthouse and the manual performance check are local lab simulations, not CrUX, INP, or real-device data. The target of Performance ≥90 and LCP <2.5s is met by the final Lighthouse medians, but the lab outcome should be verified on real devices/field data before treating it as a user-wide guarantee.
- The existing build warning about Edge Runtime deprecation remains. The live GitHub API fetch cannot verify its TLS certificate in this sandbox; the build used the repository’s verified snapshot fallback. TLS validation was not bypassed.
- No visual direction or image quality was intentionally altered. The matched screenshot captures preserve the same viewport sizes and both themes.

## Reproduction

1. `npm run build`
2. `npm run start -- --hostname 0.0.0.0 --port 3100`
3. Run the Lighthouse CLI five times per profile against `http://127.0.0.1:3100/` using the same CLI version, Chromium, flags, mobile default / `--preset=desktop`, and save JSON reports.
4. Run `PORTFOLIO_URL=http://127.0.0.1:3100 node tests/perf-check.mjs --max-ms 2500 --settle-ms 5000 --json` for the complementary manual measurement.
