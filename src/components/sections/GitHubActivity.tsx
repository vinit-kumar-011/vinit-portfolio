import { GitFork, Star } from "lucide-react";
import { FLAGSHIP_REPOS, type GitHubActivity, type GitHubRepo } from "@/lib/github";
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

function languageColor(language: string | null): string {
  if (!language) return "var(--text-secondary)";
  return LANGUAGE_COLORS[language] ?? "var(--flame)";
}

function RepoCard({ repo }: { repo: GitHubRepo }) {
  return (
    <li>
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
                  style={{ background: languageColor(repo.language) }}
                  aria-hidden="true"
                />
                {repo.language}
              </span>
            )}
            {repo.stars > 0 && (
              <span className="flex items-center gap-1" aria-label={`${repo.stars} stars`}>
                <Star className="h-3 w-3" aria-hidden="true" />
                {repo.stars}
              </span>
            )}
            {repo.forks > 0 && (
              <span className="flex items-center gap-1" aria-label={`${repo.forks} forks`}>
                <GitFork className="h-3 w-3" aria-hidden="true" />
                {repo.forks}
              </span>
            )}
          </span>
        </span>
        {repo.description && (
          <span className="line-clamp-2 text-[0.8125rem] leading-relaxed text-ink-soft">
            {repo.description}
          </span>
        )}
        <span className="text-[0.6875rem] text-ink-muted">
          Updated <time dateTime={repo.pushedAt}>{formatDate(repo.pushedAt)}</time>
        </span>
      </a>
    </li>
  );
}

/**
 * Section 06 — Engineering Activity. Live public GitHub data (repositories,
 * languages, push/pull-request events) fetched from the unauthenticated REST
 * API and cached with ISR. If the API is unreachable the section honestly
 * falls back to a labelled verified snapshot.
 *
 * Every figure is a real public fact. There is no contribution heatmap, no
 * commit total and no fabricated activity metric.
 */
export function GitHubActivity({ activity }: { activity: GitHubActivity }) {
  const { repos, profile, totalPublicRepos, pullRequests, pullRequestSource, source, syncedAt } = activity;

  const flagship = repos.filter((repo) =>
    FLAGSHIP_REPOS.includes(repo.name as (typeof FLAGSHIP_REPOS)[number]),
  );
  const secondary = repos.filter(
    (repo) => !FLAGSHIP_REPOS.includes(repo.name as (typeof FLAGSHIP_REPOS)[number]),
  );

  // Language mix is derived only from the repositories actually displayed.
  const languageCounts = repos.reduce<Record<string, number>>((counts, repo) => {
    const key = repo.language ?? "Not reported";
    counts[key] = (counts[key] ?? 0) + 1;
    return counts;
  }, {});
  const languageEntries = Object.entries(languageCounts).sort((a, b) => b[1] - a[1]);
  const languageTotal = repos.length;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,54fr)_minmax(0,46fr)] lg:gap-14">
      <div>
        <SectionHeading
          eyebrow="07 / ENGINEERING ACTIVITY"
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

          <p className="mt-7 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
            Flagship projects
          </p>
          <ul className="mt-3 space-y-3">
            {flagship.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </ul>

          {secondary.length > 0 && (
            <>
              <p className="mt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Also public
              </p>
              <ul className="mt-2 divide-y" style={{ borderColor: "var(--editorial-border)" }}>
                {secondary.map((repo) => (
                  <li key={repo.id}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 py-2.5 text-[0.8125rem]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="font-mono font-semibold text-ink transition-colors group-hover:text-flame">
                          {repo.name}
                        </span>
                        {repo.language && (
                          <span className="flex items-center gap-1.5 font-mono text-[0.6875rem] text-ink-muted">
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ background: languageColor(repo.language) }}
                              aria-hidden="true"
                            />
                            {repo.language}
                          </span>
                        )}
                      </span>
                      <span className="shrink-0 font-mono text-[0.6875rem] text-ink-muted">
                        <time dateTime={repo.pushedAt}>{formatDate(repo.pushedAt)}</time>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}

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

      <div className="space-y-6 lg:pt-1">
        <SectionReveal delay={0.16}>
          <div className="editorial-card p-6">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Selected merged pull requests
            </p>
            <p className="mt-1.5 text-xs text-ink-muted">
              {pullRequestSource === "live" ? "Recent public GitHub event data · merged only" : "Verified public merge records · event history is partial"}
            </p>
            <ol className="mt-4 space-y-4">
              {pullRequests.map((pullRequest) => (
                <li key={pullRequest.id} className="border-b pb-4 last:border-b-0 last:pb-0" style={{ borderColor: "var(--editorial-border)" }}>
                  <a href={pullRequest.url} target="_blank" rel="noopener noreferrer" className="group text-[0.8125rem] font-semibold leading-relaxed text-ink transition-colors hover:text-flame">
                    {pullRequest.title}<span className="ml-1 font-mono text-[0.6875rem] text-flame">#{pullRequest.number}</span>
                  </a>
                  <p className="mt-1 font-mono text-[0.6875rem] text-ink-muted">
                    {pullRequest.repoName} · merged <time dateTime={pullRequest.mergedAt}>{formatDate(pullRequest.mergedAt)}</time>
                  </p>
                  {pullRequest.note && <p className="mt-1.5 text-[0.75rem] leading-relaxed text-ink-soft">{pullRequest.note}</p>}
                </li>
              ))}
            </ol>
            <a href={`${profile.url}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex text-[0.75rem] font-semibold text-flame underline-offset-4 hover:underline">
              Browse repositories on GitHub
            </a>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.22}>
          <div className="editorial-card p-6">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-ink-muted">
              Languages across the {languageTotal} repositories shown
            </p>
            <div
              className="mt-4 flex h-2 overflow-hidden rounded-full"
              role="img"
              aria-label={languageEntries
                .map(([language, count]) => `${language} ${count} of ${languageTotal}`)
                .join(", ")}
            >
              {languageEntries.map(([language, count]) => (
                <span
                  key={language}
                  style={{
                    width: `${(count / languageTotal) * 100}%`,
                    background: languageColor(language === "Not reported" ? null : language),
                  }}
                />
              ))}
            </div>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {languageEntries.map(([language, count]) => (
                <li key={language} className="flex items-center gap-1.5 text-[0.75rem] text-ink-soft">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: languageColor(language === "Not reported" ? null : language) }}
                    aria-hidden="true"
                  />
                  {language}
                  <span className="font-mono text-[0.6875rem] text-ink-muted">{count}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.75rem] leading-relaxed text-ink-muted">
              Repository languages are reported by GitHub; “Not reported” means the repository has no
              dominant language detected.
            </p>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
