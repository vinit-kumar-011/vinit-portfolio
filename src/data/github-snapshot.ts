/**
 * Verified offline snapshot of the public GitHub profile.
 *
 * Used only when the live REST call fails (rate limit, network, CI sandbox).
 * Values were read from the public profile on 2026-12-17 and are labelled as a
 * snapshot in the UI — they are never presented as live statistics.
 */
import type { GitHubActivity } from "@/lib/github";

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
  events: [
    {
      id: "30411640649",
      type: "PushEvent",
      summary: "Pushed to BriefReady",
      repoName: "vinit-kumar-011/BriefReady",
      repoUrl: "https://github.com/vinit-kumar-011/BriefReady",
      createdAt: "2026-12-15T17:32:40Z",
    },
    {
      id: "23790451832",
      type: "PullRequestEvent",
      summary: "Opened pull request #2 in vinit-portfolio",
      repoName: "vinit-kumar-011/vinit-portfolio",
      repoUrl: "https://github.com/vinit-kumar-011/vinit-portfolio",
      createdAt: "2026-12-17T06:02:55Z",
    },
    {
      id: "23782248452",
      type: "PullRequestEvent",
      summary: "Merged pull request #1 in vinit-portfolio",
      repoName: "vinit-kumar-011/vinit-portfolio",
      repoUrl: "https://github.com/vinit-kumar-011/vinit-portfolio",
      createdAt: "2026-12-17T04:21:20Z",
    },
    {
      id: "23781944323",
      type: "PullRequestEvent",
      summary: "Opened pull request #1 in vinit-portfolio",
      repoName: "vinit-kumar-011/vinit-portfolio",
      repoUrl: "https://github.com/vinit-kumar-011/vinit-portfolio",
      createdAt: "2026-12-17T04:17:39Z",
    },
    {
      id: "30386225774",
      type: "PushEvent",
      summary: "Pushed to BriefReady",
      repoName: "vinit-kumar-011/BriefReady",
      repoUrl: "https://github.com/vinit-kumar-011/BriefReady",
      createdAt: "2026-12-15T14:57:44Z",
    },
    {
      id: "30384499815",
      type: "CreateEvent",
      summary: "Created a branch in BriefReady",
      repoName: "vinit-kumar-011/BriefReady",
      repoUrl: "https://github.com/vinit-kumar-011/BriefReady",
      createdAt: "2026-12-15T14:46:53Z",
    },
  ],
  source: "snapshot",
};
