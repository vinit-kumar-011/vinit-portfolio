import type { GitHubPullRequest } from "@/lib/github-prs";

/** Public merge records selected as concrete engineering evidence, not event counts. */
export const verifiedPullRequestHighlights: GitHubPullRequest[] = [
  {
    id: "BriefReady#10",
    number: 10,
    title: "Add animated stacked product carousel",
    repoName: "BriefReady",
    url: "https://github.com/vinit-kumar-011/BriefReady/pull/10",
    mergedAt: "2026-12-15T00:00:00.000Z",
  },
  {
    id: "BriefReady#9",
    number: 9,
    title: "Integrate the application with the backend",
    repoName: "BriefReady",
    url: "https://github.com/vinit-kumar-011/BriefReady/pull/9",
    mergedAt: "2026-12-13T00:00:00.000Z",
    note: "The PR records 40 backend checks; integrated browser acceptance remained pending.",
  },
  {
    id: "BriefReady#4",
    number: 4,
    title: "Integrate the frontend workspace and add safeguards",
    repoName: "BriefReady",
    url: "https://github.com/vinit-kumar-011/BriefReady/pull/4",
    mergedAt: "2026-12-11T00:00:00.000Z",
  },
  {
    id: "SHRAMIK#48",
    number: 48,
    title: "Add the FastAPI service foundation",
    repoName: "SHRAMIK",
    url: "https://github.com/vinit-kumar-011/SHRAMIK/pull/48",
    mergedAt: "2026-10-05T00:00:00.000Z",
    note: "Foundation only: health, settings, request IDs and error responses; business APIs were not part of this PR.",
  },
  {
    id: "SHRAMIK#47",
    number: 47,
    title: "Define API contracts and data provenance rules",
    repoName: "SHRAMIK",
    url: "https://github.com/vinit-kumar-011/SHRAMIK/pull/47",
    mergedAt: "2026-10-05T00:00:00.000Z",
  },
];
