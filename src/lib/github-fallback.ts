import type { GitHubRepoWithContributors } from "./github";
import type { CommunitySnapshot } from "./community";
import contributorsData from "@/data/contributors.json";

const STAMP = "2025-01-01T00:00:00Z";

function fallbackRepo(
  repo: Pick<GitHubRepoWithContributors, "id" | "name" | "description" | "language" | "stargazers_count" | "forks_count">,
): GitHubRepoWithContributors {
  return {
    ...repo,
    full_name: `TheCodeVerseHub/${repo.name}`,
    html_url: `https://github.com/TheCodeVerseHub/${repo.name}`,
    homepage: null,
    open_issues_count: 0,
    topics: [],
    license: null,
    updated_at: STAMP,
    pushed_at: STAMP,
    created_at: STAMP,
    archived: false,
    fork: false,
    contributors: [],
    primaryLanguage: repo.language || "Unknown",
  };
}

/** Bundled snapshot used when GitHub is unreachable or rate-limited. */
export const FALLBACK_REPOS: GitHubRepoWithContributors[] = [
  fallbackRepo({
    id: 1,
    name: "EclipseLinux",
    description: "Void-based Linux distribution maintained in the open.",
    language: "Lua",
    stargazers_count: 17,
    forks_count: 1,
  }),
  fallbackRepo({
    id: 2,
    name: "Eigen-Bot",
    description: "Production utility Discord bot built by CVH members.",
    language: "Python",
    stargazers_count: 13,
    forks_count: 14,
  }),
  fallbackRepo({
    id: 3,
    name: "CodeVerseLinuxDistro",
    description: "Community-built Linux distribution and tooling.",
    language: "Shell",
    stargazers_count: 10,
    forks_count: 13,
  }),
  fallbackRepo({
    id: 4,
    name: "Codeversehub-Website",
    description: "The official open-source CodeVerse Hub platform.",
    language: "TypeScript",
    stargazers_count: 8,
    forks_count: 3,
  }),
  fallbackRepo({
    id: 5,
    name: "Miku",
    description: "A Discord bot with leveling, reaction roles, and utilities.",
    language: "Python",
    stargazers_count: 3,
    forks_count: 7,
  }),
];

export function buildFallbackCommunitySnapshot(): CommunitySnapshot {
  const totalStars = FALLBACK_REPOS.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = FALLBACK_REPOS.reduce((sum, r) => sum + r.forks_count, 0);
  const languages = FALLBACK_REPOS.reduce<Record<string, number>>((acc, r) => {
    if (r.language) acc[r.language] = (acc[r.language] || 0) + 1;
    return acc;
  }, {});

  return {
    stats: {
      repoCount: FALLBACK_REPOS.length,
      activeRepoCount: FALLBACK_REPOS.length,
      totalStars,
      totalForks,
      contributorsCount: contributorsData.length,
      mergedPrsCount: 0,
      issueCount: 0,
      languages,
    },
    newestRepos: FALLBACK_REPOS.map((r) => ({
      name: r.name,
      description: r.description,
      html_url: r.html_url,
      language: r.language,
      stargazers_count: r.stargazers_count,
      created_at: r.created_at,
    })),
    recentlyUpdated: FALLBACK_REPOS.map((r) => ({
      name: r.name,
      html_url: r.html_url,
      language: r.language,
      pushed_at: r.pushed_at,
    })),
    mergedPrs: [],
    openIssues: [],
    releases: [],
    topContributors: contributorsData.slice(0, 8).map((c) => ({ ...c, repos: [] })),
  };
}
