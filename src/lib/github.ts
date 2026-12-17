/**
 * Public GitHub REST integration.
 *
 * Read-only, unauthenticated calls to the public REST API. Results are cached
 * with ISR (`revalidate`) so the homepage stays static and fast while the data
 * refreshes in the background. There is no token, no write scope and no
 * contribution heatmap — only real public repository facts, with a verified
 * snapshot as a build-time fallback if the API is unreachable.
 */
import { githubSnapshot } from "@/data/github-snapshot";

const API_ROOT = "https://api.github.com";
const USER = "vinit-kumar-011";
const REQUEST_TIMEOUT_MS = 8_000;
const REVALIDATE_SECONDS = 3_600;
const MAX_REPOS = 6;
const MAX_EVENTS = 6;

/**
 * Flagship repositories the homepage showcase leads with, in display order.
 * Everything else stays reachable in the secondary list and on the profile.
 */
export const FLAGSHIP_REPOS = ["SHRAMIK", "BriefReady", "PolarLog", "vinit-portfolio"] as const;

export type GitHubRepo = {
  id: number;
  name: string;
  description: string;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
};

export type GitHubProfile = {
  login: string;
  name: string;
  url: string;
  publicRepos: number;
};

export type GitHubEvent = {
  id: string;
  /** Normalised public event type, e.g. "PushEvent". */
  type: string;
  /** One-line, human-readable description of what actually happened. */
  summary: string;
  repoName: string;
  repoUrl: string;
  createdAt: string;
};

export type GitHubActivity = {
  repos: GitHubRepo[];
  profile: GitHubProfile;
  totalPublicRepos: number;
  events: GitHubEvent[];
  /** "live" = GitHub REST, "snapshot" = verified offline fallback. */
  source: "live" | "snapshot";
  syncedAt: string;
};

type RawRepo = {
  id: number;
  name: string;
  description?: string | null;
  html_url: string;
  language?: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
};

type RawProfile = {
  login: string;
  name?: string | null;
  html_url: string;
  public_repos: number;
};

type RawEvent = {
  id: string;
  type: string;
  created_at: string;
  repo?: { name: string; url: string } | null;
  payload?: {
    action?: string;
    ref_type?: string;
    number?: number;
    size?: number;
    commits?: unknown[];
    release?: { name?: string | null; tag_name?: string | null };
  };
};

async function fetchJson(path: string): Promise<unknown> {
  const response = await fetch(`${API_ROOT}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "vinit-portfolio",
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    next: { revalidate: REVALIDATE_SECONDS, tags: ["github-activity"] },
  });

  if (!response.ok) {
    throw new Error(`GitHub API responded ${response.status} for ${path}`);
  }
  return response.json();
}

/** Owner repositories worth showing: no forks, no profile-config repo. */
function selectRepos(repos: RawRepo[]): GitHubRepo[] {
  const eligible = repos.filter((repo) => !repo.fork && repo.name !== USER);

  const flagship = FLAGSHIP_REPOS.flatMap((name) => {
    const match = eligible.find((repo) => repo.name === name);
    return match ? [match] : [];
  });

  const rest = eligible
    .filter((repo) => !FLAGSHIP_REPOS.includes(repo.name as (typeof FLAGSHIP_REPOS)[number]))
    .sort((a, b) => {
      const byStars = b.stargazers_count - a.stargazers_count;
      if (byStars !== 0) return byStars;
      return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
    });

  return [...flagship, ...rest]
    .slice(0, MAX_REPOS)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description?.trim() || "Public repository — no description supplied.",
      url: repo.html_url,
      language: repo.language ?? null,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      pushedAt: repo.pushed_at,
    }));
}

/** "owner/repo" -> "repo", for readable one-line summaries. */
function shortRepo(name: string): string {
  return name.replace(/^[^/]+\//, "");
}

/** Turn a raw public event into one honest line. Unknown types stay literal. */
function summarizeEvent(event: RawEvent): string {
  const repo = event.repo?.name ? shortRepo(event.repo.name) : "a repository";
  const payload = event.payload ?? {};
  const number = payload.number;

  switch (event.type) {
    case "PushEvent": {
      const commits = payload.size ?? payload.commits?.length;
      return commits == null
        ? `Pushed to ${repo}`
        : `Pushed ${commits} commit${commits === 1 ? "" : "s"} to ${repo}`;
    }
    case "PullRequestEvent":
      return payload.action
        ? `${payload.action === "opened" ? "Opened" : payload.action === "closed" ? "Closed" : payload.action} pull request ${number ? `#${number} ` : ""}in ${repo}`
        : `Updated a pull request in ${repo}`;
    case "CreateEvent":
      return `Created a ${payload.ref_type ?? "reference"} in ${repo}`;
    case "DeleteEvent":
      return `Deleted a reference in ${repo}`;
    case "PublicEvent":
      return `Made ${repo} public`;
    case "ForkEvent":
      return `Forked ${repo}`;
    case "WatchEvent":
      return `Followed ${repo}`;
    case "IssuesEvent":
      return `${payload.action === "opened" ? "Opened" : "Updated"} issue ${number ? `#${number} ` : ""}in ${repo}`;
    case "IssueCommentEvent":
      return `Commented on issue ${number ? `#${number} ` : ""}in ${repo}`;
    case "ReleaseEvent":
      return `Published ${payload.release?.name ?? payload.release?.tag_name ?? "a release"} in ${repo}`;
    default:
      return `${event.type} in ${repo}`;
  }
}

function isRawRepo(value: unknown): value is RawRepo {
  return typeof value === "object" && value !== null && "id" in value && "name" in value;
}

function isRawProfile(value: unknown): value is RawProfile {
  return typeof value === "object" && value !== null && "login" in value && "public_repos" in value;
}

function isRawEvent(value: unknown): value is RawEvent {
  return typeof value === "object" && value !== null && "id" in value && "type" in value;
}

function selectEvents(events: RawEvent[]): GitHubEvent[] {
  return events
    .filter(isRawEvent)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, MAX_EVENTS)
    .map((event) => ({
      id: event.id,
      type: event.type,
      summary: summarizeEvent(event),
      repoName: event.repo?.name ?? "",
      repoUrl: event.repo
        ? `https://github.com/${event.repo.name}`
        : `https://github.com/${USER}`,
      createdAt: event.created_at,
    }));
}

export async function getGitHubActivity(): Promise<GitHubActivity> {
  const syncedAt = new Date().toISOString();

  try {
    const [profileRaw, reposRaw, eventsRaw] = await Promise.all([
      fetchJson(`/users/${USER}`),
      fetchJson(`/users/${USER}/repos?per_page=100&sort=updated&type=owner`),
      // The events feed is a separate public endpoint; a failure here must not
      // take down the repository data.
      fetchJson(`/users/${USER}/events/public?per_page=30`).catch(() => []),
    ]);

    if (!isRawProfile(profileRaw)) throw new Error("Unexpected GitHub profile payload.");
    if (!Array.isArray(reposRaw) || !reposRaw.every(isRawRepo)) {
      throw new Error("Unexpected GitHub repositories payload.");
    }

    return {
      repos: selectRepos(reposRaw),
      profile: {
        login: profileRaw.login,
        name: profileRaw.name?.trim() || profileRaw.login,
        url: profileRaw.html_url,
        publicRepos: profileRaw.public_repos,
      },
      totalPublicRepos: profileRaw.public_repos,
      events: Array.isArray(eventsRaw) ? selectEvents(eventsRaw) : [],
      source: "live",
      syncedAt,
    };
  } catch (error) {
    // Never fail the build or the page because a public API is unavailable.
    console.warn("[github] live fetch unavailable, rendering verified snapshot:", error);
    return { ...githubSnapshot, syncedAt };
  }
}
