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

export type GitHubActivity = {
  repos: GitHubRepo[];
  profile: GitHubProfile;
  totalPublicRepos: number;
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
  return repos
    .filter((repo) => !repo.fork && repo.name !== USER)
    .sort((a, b) => {
      const byStars = b.stargazers_count - a.stargazers_count;
      if (byStars !== 0) return byStars;
      return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
    })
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

function isRawRepo(value: unknown): value is RawRepo {
  return typeof value === "object" && value !== null && "id" in value && "name" in value;
}

function isRawProfile(value: unknown): value is RawProfile {
  return typeof value === "object" && value !== null && "login" in value && "public_repos" in value;
}

export async function getGitHubActivity(): Promise<GitHubActivity> {
  const syncedAt = new Date().toISOString();

  try {
    const [profileRaw, reposRaw] = await Promise.all([
      fetchJson(`/users/${USER}`),
      fetchJson(`/users/${USER}/repos?per_page=100&sort=updated&type=owner`),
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
      source: "live",
      syncedAt,
    };
  } catch (error) {
    // Never fail the build or the page because a public API is unavailable.
    console.warn("[github] live fetch unavailable, rendering verified snapshot:", error);
    return { ...githubSnapshot, syncedAt };
  }
}
