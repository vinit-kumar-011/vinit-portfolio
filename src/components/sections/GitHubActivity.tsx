"use client";

import { SectionHeading } from "@/components/layout/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";

const profileUrl = "https://github.com/vinit-kumar-011";

/** Selected public repositories — verified links only. */
const repositories = [
  { name: "SHRAMIK", url: `${profileUrl}/SHRAMIK`, note: "Labour market intelligence" },
  { name: "BriefReady", url: `${profileUrl}/BriefReady`, note: "AI scope compiler" },
  { name: "PolarLog", url: `${profileUrl}/PolarLog`, note: "Polar expedition logistics" },
];

/**
 * Section 06 — Engineering Activity. A premium profile presentation using
 * only verified information: username, profile link and selected public
 * repositories. Decorative graphics are labelled decorative; no commit
 * totals, stars, followers or language percentages are claimed (live
 * GitHub integration is intentionally deferred).
 */
export function GitHubActivity() {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] lg:gap-14">
      <div>
        <SectionHeading
          eyebrow="06 / ENGINEERING ACTIVITY"
          lines={[<>The work behind the <em className="font-serif font-normal italic text-flame">work.</em></>]}
          supporting="I build in public whenever I can. My GitHub is where experiments, iterations and open engineering work live — from labour-market intelligence to AI-assisted products."
        />

        <SectionReveal delay={0.12}>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-[0.875rem] font-semibold text-ink transition-colors hover:border-flame hover:text-flame"
              style={{ borderColor: "color-mix(in srgb, var(--text-primary) 26%, transparent)" }}
              aria-label="Open GitHub profile vinit-kumar-011"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                />
              </svg>
              github.com/vinit-kumar-011
            </a>
          </div>

          <ul className="mt-7 space-y-3">
            {repositories.map((repo) => (
              <li key={repo.name}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:border-flame"
                  aria-label={`Open ${repo.name} repository`}
                >
                  <span>
                    <span className="font-mono text-[0.875rem] font-semibold text-ink transition-colors group-hover:text-flame">
                      {repo.name}
                    </span>
                    <span className="mt-0.5 block text-[0.75rem] text-ink-muted">{repo.note}</span>
                  </span>
                  <svg viewBox="0 0 12 12" className="h-3 w-3 text-ink-muted transition-transform group-hover:-translate-y-0.5" aria-hidden="true">
                    <path d="M3 9 9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </SectionReveal>
      </div>

      {/* Decorative activity graphic — clearly labelled decorative */}
      <SectionReveal delay={0.18}>
        <div className="editorial-card relative overflow-hidden p-7">
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-ink-muted">
            Decorative graphic — not live statistics
          </p>
          <div className="mt-5 grid grid-cols-[repeat(26,minmax(0,1fr))] gap-[3px]" aria-hidden="true">
            {Array.from({ length: 26 * 7 }).map((_, i) => {
              const seed = (i * 2654435761) % 97;
              const intensity = seed < 52 ? 0 : Math.min(3, Math.floor(seed / 26));
              return (
                <span
                  key={i}
                  className="aspect-square rounded-[2px]"
                  style={{
                    background:
                      intensity === 0
                        ? "var(--editorial-fill)"
                        : `color-mix(in srgb, var(--accent-emerald) ${18 + intensity * 22}%, transparent)`,
                  }}
                />
              );
            })}
          </div>
          <div className="mt-6 space-y-2.5">
            {[78, 62, 88, 47].map((w, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ background: "var(--editorial-fill)" }}>
                  <span
                    className="block h-full rounded-full"
                    style={{ width: `${w}%`, background: ["var(--flame)", "var(--lavender)", "var(--accent-emerald)", "var(--accent-ice)"][i] }}
                  />
                </span>
                <span className="w-14 text-right font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-ink-muted">
                  Decorative
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[0.75rem] leading-relaxed text-ink-muted">
            Live contribution activity will appear here in a future release. Nothing shown above
            represents real contribution statistics.
          </p>
        </div>
      </SectionReveal>
    </div>
  );
}
