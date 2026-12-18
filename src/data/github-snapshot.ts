/**
 * Verified offline snapshot of the public GitHub profile.
 *
 * Used only when the live REST call fails (rate limit, network, CI sandbox).
 * Values were read from the public profile on 2026-12-17 and are labelled as a
 * snapshot in the UI — they are never presented as live statistics.
 */
import type { GitHubActivity } from "@/lib/github";
import { verifiedPullRequestHighlights } from "@/data/pull-request-highlights";

export const githubSnapshot: Omit<GitHubActivity, "syncedAt"> = {
  repos: [
    {
      id: 1,
      name: "SHRAMIK",
      description:
        "Evidence-driven labour market intelligence and skill-shortage early-warning platform.",
      url: "https://github.com/vinit-kumar-011/SHRAMIK",
      language: null,
      stars: 1,
      forks: 0,
      pushedAt: "2026-12-06T10:36:39Z",
    },
    {
      id: 2,
      name: "PolarLog",
      description:
        "Integrated logistics and asset management platform for polar expeditions.",
      url: "https://github.com/vinit-kumar-011/PolarLog",
      language: "HTML",
      stars: 1,
      forks: 1,
      pushedAt: "2026-10-09T07:47:04Z",
    },
    {
      id: 3,
      name: "BriefReady",
      description:
        "AI-powered scope compiler for evidence-backed requirement verification.",
      url: "https://github.com/vinit-kumar-011/BriefReady",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      pushedAt: "2026-12-15T17:32:39Z",
    },
    {
      id: 4,
      name: "vinit-portfolio",
      description: "This portfolio — cinematic homepage, case studies and the Lab.",
      url: "https://github.com/vinit-kumar-011/vinit-portfolio",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      pushedAt: "2026-12-17T04:21:20Z",
    },
  ],
  profile: {
    login: "vinit-kumar-011",
    name: "Vinit Kumar",
    url: "https://github.com/vinit-kumar-011",
    publicRepos: 9,
  },
  totalPublicRepos: 9,
  pullRequests: verifiedPullRequestHighlights,
  pullRequestSource: "verified",
  source: "snapshot",
};
