import { GitFork, Star } from "lucide-react";
import type { GitHubActivity } from "@/lib/github";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { SectionReveal } from "@/components/motion/SectionReveal";

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572a5",
  Java: "#b07219",
  Shell: "#89e051",
  Jupyter: "#da5b0b",
};

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

/**
 * Section 06 — Engineering Activity. Live public GitHub data (repository
 * names, descriptions, languages and real repository counts) fetched from the
 * unauthenticated REST API and cached with ISR. If the API is unreachable the
 * section honestly falls back to a labelled verified snapshot.
 *
 * No contribution heatmap, commit totals or fabricated activity metrics are
 * rendered. The right-hand panel stays decorative and is labelled as such.
 */
export function GitHubActivity({ activity }: { activity: GitHubActivity }) {
  const { repos, profile, totalPublicRepos, source, syncedAt } = activity;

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
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-[0.875rem] font-semibold text-ink transition-colors hover:border-flame hover:text-flame"
              style={{ borderColor: "color-mix(in srgb, var(--text-primary) 26%, transparent)" }}
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
                />
              </svg>
              github.com/{profile.login}
            </a>
            <span className="rounded-full border px-3.5 py-2 font-mono text-[0.6875rem] text-ink-muted" style={{ borderColor: "var(--editorial-border)" }}>
              {totalPublicRepos} public repositories
            </span>
          </div>

          <ul className="mt-7 space-y-3">
            {repos.map((repo) => (
              <li key={repo.id}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-card group flex flex-col gap-1.5 px-5 py-4 transition-colors hover:border-flame"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.875rem] font-semibold text-ink transition-colors group-hover:text-flame">
                      {repo.name}
                    </span>
                    <span className="flex items-center gap-3 font-mono text-[0.6875rem] text-ink-muted">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ background: LANGUAGE_COLORS[repo.language] ?? "var(--flame)" }}
                            aria-hidden="true"
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1" aria-label={`${repo.stars} stars`}>
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stars}
                      </span>
                      <span className="flex items-center gap-1" aria-label={`${repo.forks} forks`}>
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        {repo.forks}
                      </span>
                    </span>
                  </span>
                  <span className="line-clamp-2 text-[0.8125rem] leading-relaxed text-ink-soft">
                    {repo.description}
                  </span>
                  <span className="text-[0.6875rem] text-ink-muted">
                    Updated <time dateTime={repo.pushedAt}>{formatDate(repo.pushedAt)}</time>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-[0.75rem] leading-relaxed text-ink-muted">
            {source === "live" ? (
              <>
                Live data from the GitHub REST API · synced{" "}
                <time dateTime={syncedAt}>{formatDate(syncedAt)}</time> · cached for one hour.
              </>
            ) : (
              <>
                Verified snapshot — the GitHub REST API was unreachable, so these figures are not
                live. Last read <time dateTime={syncedAt}>{formatDate(syncedAt)}</time>.
              </>
            )}{" "}
            <a
              href={`${profile.url}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-flame underline-offset-4 transition-colors hover:underline"
            >
              View all repositories
            </a>
          </p>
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
