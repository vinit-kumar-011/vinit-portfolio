export type GitHubPullRequest = {
  id: string;
  number: number;
  title: string;
  repoName: string;
  url: string;
  mergedAt: string;
  note?: string;
};

export type PullRequestSelection = {
  items: GitHubPullRequest[];
  source: "live" | "verified";
};

type PublicPullRequestEvent = {
  type?: unknown;
  created_at?: unknown;
  repo?: { name?: unknown } | null;
  payload?: {
    action?: unknown;
    pull_request?: {
      number?: unknown;
      title?: unknown;
      html_url?: unknown;
      merged?: unknown;
      merged_at?: unknown;
    };
  };
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Select closed-and-merged public PR events, de-duplicated by repository + number. */
export function selectMergedPullRequests(
  events: unknown[],
  fallback: GitHubPullRequest[],
  limit = 5,
): PullRequestSelection {
  const candidates = events
    .filter(isObject)
    .map((event) => event as PublicPullRequestEvent)
    .filter((event) => event.type === "PullRequestEvent" && event.payload?.action === "closed")
    .filter((event) => event.payload?.pull_request?.merged === true || Boolean(event.payload?.pull_request?.merged_at))
    .filter((event) => {
      const pr = event.payload?.pull_request;
      return Number.isInteger(pr?.number) && typeof pr?.title === "string" && typeof pr?.html_url === "string" && typeof event.repo?.name === "string";
    })
    .sort((a, b) => {
      const aDate = String(a.payload?.pull_request?.merged_at || a.created_at || "");
      const bDate = String(b.payload?.pull_request?.merged_at || b.created_at || "");
      return new Date(bDate).getTime() - new Date(aDate).getTime();
    });

  const unique = new Map<string, GitHubPullRequest>();
  for (const event of candidates) {
    const pullRequest = event.payload?.pull_request;
    const rawRepo = String(event.repo?.name);
    const repoName = rawRepo.replace(/^[^/]+\//, "");
    const number = Number(pullRequest?.number);
    const mergedAt = String(pullRequest?.merged_at || event.created_at || "");
    const id = `${repoName}#${number}`;
    if (unique.has(id)) continue;
    unique.set(id, {
      id,
      number,
      title: String(pullRequest?.title),
      repoName,
      url: String(pullRequest?.html_url),
      mergedAt,
    });
    if (unique.size >= limit) break;
  }

  return unique.size > 0
    ? { items: [...unique.values()], source: "live" }
    : { items: fallback.slice(0, limit), source: "verified" };
}
