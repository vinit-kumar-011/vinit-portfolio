/** Dependency-free tests for curated, de-duplicated merged-PR evidence. */
import { selectMergedPullRequests } from "../src/lib/github-prs.ts";

let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
  if (!ok) failures += 1;
}

const mergedEvents = [
  { type: "PullRequestEvent", created_at: "2026-12-13T12:00:00Z", repo: { name: "vinit-kumar-011/BriefReady" }, payload: { action: "closed", pull_request: { number: 9, title: "Backend integration", html_url: "https://github.com/vinit-kumar-011/BriefReady/pull/9", merged: true, merged_at: "2026-12-13T11:00:00Z" } } },
  { type: "PullRequestEvent", created_at: "2026-12-13T12:01:00Z", repo: { name: "vinit-kumar-011/BriefReady" }, payload: { action: "closed", pull_request: { number: 9, title: "Backend integration duplicate event", html_url: "https://github.com/vinit-kumar-011/BriefReady/pull/9", merged: true, merged_at: "2026-12-13T11:00:00Z" } } },
  { type: "PullRequestEvent", created_at: "2026-12-14T12:00:00Z", repo: { name: "vinit-kumar-011/BriefReady" }, payload: { action: "closed", pull_request: { number: 11, title: "Closed without merge", html_url: "https://github.com/vinit-kumar-011/BriefReady/pull/11", merged: false } } },
  { type: "PullRequestEvent", created_at: "2026-12-12T12:00:00Z", repo: { name: "vinit-kumar-011/SHRAMIK" }, payload: { action: "closed", pull_request: { number: 48, title: "API foundation", html_url: "https://github.com/vinit-kumar-011/SHRAMIK/pull/48", merged: true, merged_at: "2026-12-12T11:00:00Z" } } },
];
const selectedPRs = selectMergedPullRequests(mergedEvents, []);
check("GitHub evidence: only merged pull requests are selected", selectedPRs.source === "live" && selectedPRs.items.length === 2 && selectedPRs.items.every((pr) => pr.number !== 11));
check("GitHub evidence: duplicate events deduplicate by repo and PR number", selectedPRs.items.length === 2 && selectedPRs.items.filter((pr) => pr.id === "BriefReady#9").length === 1);
check("GitHub evidence: distinct repositories keep same-number PRs distinct", selectedPRs.items.some((pr) => pr.id === "SHRAMIK#48") && selectedPRs.items.some((pr) => pr.id === "BriefReady#9"));
check("GitHub evidence: latest merged item is first", selectedPRs.items[0]?.id === "BriefReady#9");
const fallbackPR = { id: "Fallback#1", number: 1, title: "Verified", repoName: "Fallback", url: "https://github.com/example/fallback/pull/1", mergedAt: "2026-01-01T00:00:00Z" };
check("GitHub evidence: empty live event feed uses verified fallback", selectMergedPullRequests([], [fallbackPR]).source === "verified" && selectMergedPullRequests([], [fallbackPR]).items[0]?.id === "Fallback#1");

console.log(failures === 0 ? "\nALL GITHUB PR TESTS PASSED" : `\n${failures} FAILURES`);
process.exit(failures === 0 ? 0 : 1);
