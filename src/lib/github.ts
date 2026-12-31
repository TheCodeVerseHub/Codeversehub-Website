const ORG = "TheCodeVerseHub";
const GITHUB_API = "https://api.github.com";

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  topics: string[];
  license: { spdx_id: string } | null;
  updated_at: string;
  pushed_at: string;
  created_at: string;
  archived: boolean;
  fork: boolean;
}

export interface GitHubContributor {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  contributions: number;
}

export interface GitHubRepoWithContributors extends GitHubRepo {
  contributors: GitHubContributor[];
  primaryLanguage: string;
}

const token = process.env.GITHUB_TOKEN;

const headers: Record<string, string> = {
  Accept: "application/vnd.github.v3+json",
  "User-Agent": "TheCodeVerseHub-Website",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function githubFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${GITHUB_API}${path}`, { headers, next: { revalidate: 600 } });
  if (!res.ok) {
    const rateLimited =
      res.headers.get("x-ratelimit-remaining") === "0" || res.status === 429;
    if (rateLimited) {
      const reset = res.headers.get("x-ratelimit-reset");
      const resetAt = reset ? new Date(Number(reset) * 1000).toISOString() : "unknown";
      throw new Error(
        `GitHub API rate limit exceeded${token ? "" : " (set GITHUB_TOKEN to raise the limit)"}; resets at ${resetAt}`,
      );
    }
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getRepos(): Promise<GitHubRepo[]> {
  const repos = await githubFetch<GitHubRepo[]>(`/orgs/${ORG}/repos?per_page=100&sort=updated&direction=desc`);
  return repos.filter((r) => !r.fork);
}

export async function getRepo(name: string): Promise<GitHubRepo> {
  return githubFetch<GitHubRepo>(`/repos/${ORG}/${name}`);
}

export async function getContributors(name: string): Promise<GitHubContributor[]> {
  return githubFetch<GitHubContributor[]>(`/repos/${ORG}/${name}/contributors?per_page=10`);
}

export interface GitHubOrgContributor extends GitHubContributor {
  repos: string[];
}

/** Real contributors aggregated across all of the org's non-fork repos. */
export async function getOrgContributors(): Promise<GitHubOrgContributor[]> {
  const repos = await getRepos();
  const contributorMap = new Map<number, GitHubOrgContributor>();

  await Promise.all(
    repos.map(async (repo) => {
      try {
        const contributors = await getContributors(repo.name);
        for (const contributor of contributors) {
          if (contributor.login.endsWith("[bot]")) continue;
          const existing = contributorMap.get(contributor.id);
          if (existing) {
            existing.contributions += contributor.contributions;
            if (!existing.repos.includes(repo.name)) existing.repos.push(repo.name);
          } else {
            contributorMap.set(contributor.id, {
              ...contributor,
              repos: [repo.name],
            });
          }
        }
      } catch {
        // Skip repos whose contributor list is unavailable.
      }
    }),
  );

  return Array.from(contributorMap.values()).sort(
    (a, b) => b.contributions - a.contributions,
  );
}

export async function getAllContributors(): Promise<Map<string, GitHubContributor[]>> {
  const repos = await getRepos();
  const map = new Map<string, GitHubContributor[]>();
  await Promise.all(
    repos.map(async (repo) => {
      try {
        const contributors = await getContributors(repo.name);
        map.set(repo.name, contributors);
      } catch {
        map.set(repo.name, []);
      }
    }),
  );
  return map;
}

export async function getOrgProfile() {
  return githubFetch<{ public_repos: number; followers: number; login: string; avatar_url: string; description: string }>(
    `/orgs/${ORG}`,
  );
}

/* ═══════════════════════════════════════════════════════════
   ACTIVITY FEEDS
   ═══════════════════════════════════════════════════════════ */

export interface GitHubSearchUser {
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface GitHubPR {
  number: number;
  title: string;
  html_url: string;
  state: string;
  merged_at: string | null;
  user: GitHubSearchUser;
  repository_url: string;
}

export interface GitHubIssue {
  number: number;
  title: string;
  html_url: string;
  state: string;
  created_at: string;
  user: GitHubSearchUser;
  labels: { name: string; color: string }[];
}

export interface GitHubRelease {
  tag_name: string;
  name: string;
  html_url: string;
  published_at: string;
  draft: boolean;
  prerelease: boolean;
}

export interface GitHubCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: { name: string; date: string };
  };
  author: GitHubSearchUser | null;
}

interface SearchResult<T> {
  total_count: number;
  items: T[];
}

/** Latest merged pull requests across the org (GitHub search API). */
export async function getMergedPRs(perPage = 6): Promise<{ count: number; items: GitHubPR[] }> {
  const q = encodeURIComponent(`org:${ORG} is:pr is:merged`);
  const data = await githubFetch<SearchResult<GitHubPR>>(
    `/search/issues?q=${q}&sort=updated&order=desc&per_page=${perPage}`,
  );
  return { count: data.total_count, items: data.items };
}

/** Open issues across the org (GitHub search API). */
export async function getOpenIssues(perPage = 6): Promise<{ count: number; items: GitHubIssue[] }> {
  const q = encodeURIComponent(`org:${ORG} is:issue is:open`);
  const data = await githubFetch<SearchResult<GitHubIssue>>(
    `/search/issues?q=${q}&sort=updated&order=desc&per_page=${perPage}`,
  );
  return { count: data.total_count, items: data.items };
}

/** Most recent release of a repo, or null when it has none. */
export async function getLatestRelease(repo: string): Promise<GitHubRelease | null> {
  try {
    return await githubFetch<GitHubRelease>(`/repos/${ORG}/${repo}/releases/latest`);
  } catch {
    return null;
  }
}

/** Latest commits of a repo (empty on error). */
export async function getLatestCommits(repo: string, perPage = 3): Promise<GitHubCommit[]> {
  try {
    return await githubFetch<GitHubCommit[]>(`/repos/${ORG}/${repo}/commits?per_page=${perPage}`);
  } catch {
    return [];
  }
}

export interface WorkbenchDiffLine {
  oldNum?: number;
  newNum?: number;
  type: "ctx" | "del" | "add";
  code: string;
}

export interface WorkbenchSample {
  id: string;
  repo: string;
  file: string;
  branch: string;
  prTitle: string;
  prNumber: string;
  author: string;
  url: string;
  lines: WorkbenchDiffLine[];
}

interface GitHubPRFile {
  filename: string;
  patch?: string;
}

interface GitHubPRDetail {
  head: { ref: string };
}

function parsePatch(patch: string): WorkbenchDiffLine[] {
  const lines: WorkbenchDiffLine[] = [];
  let oldLine = 0;
  let newLine = 0;

  for (const raw of patch.split("\n")) {
    const hunk = raw.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)(?:,\d+)? @@/);
    if (hunk) {
      oldLine = Number(hunk[1]);
      newLine = Number(hunk[2]);
      continue;
    }
    if (raw.startsWith("\\")) continue;
    if (raw.startsWith("+")) {
      lines.push({ newNum: newLine, type: "add", code: raw.slice(1) });
      newLine += 1;
    } else if (raw.startsWith("-")) {
      lines.push({ oldNum: oldLine, type: "del", code: raw.slice(1) });
      oldLine += 1;
    } else if (raw.startsWith(" ")) {
      lines.push({
        oldNum: oldLine,
        newNum: newLine,
        type: "ctx",
        code: raw.slice(1),
      });
      oldLine += 1;
      newLine += 1;
    }
    if (lines.length >= 18) break;
  }

  return lines;
}

/** Real recently merged human PRs with actual file patches for the hero workbench. */
export async function getWorkbenchSamples(limit = 3): Promise<WorkbenchSample[]> {
  const { items } = await getMergedPRs(20);
  const humanPrs = items.filter((pr) => !pr.user.login.endsWith("[bot]"));
  const samples: WorkbenchSample[] = [];

  for (const pr of humanPrs) {
    if (samples.length >= limit) break;
    const repo = pr.repository_url.split("/").pop();
    if (!repo) continue;

    try {
      const [detail, files] = await Promise.all([
        githubFetch<GitHubPRDetail>(`/repos/${ORG}/${repo}/pulls/${pr.number}`),
        githubFetch<GitHubPRFile[]>(
          `/repos/${ORG}/${repo}/pulls/${pr.number}/files?per_page=20`,
        ),
      ]);
      const file = files.find(
        (candidate) =>
          candidate.patch &&
          !candidate.filename.endsWith("lock") &&
          !candidate.filename.includes("lockfile") &&
          !candidate.filename.endsWith(".json"),
      );
      if (!file?.patch) continue;
      const lines = parsePatch(file.patch);
      if (lines.length === 0) continue;

      samples.push({
        id: `${repo}-${pr.number}`,
        repo,
        file: file.filename,
        branch: detail.head.ref,
        prTitle: pr.title,
        prNumber: `#${pr.number}`,
        author: `@${pr.user.login}`,
        url: pr.html_url,
        lines,
      });
    } catch {
      // Skip PRs whose details/files cannot be loaded.
    }
  }

  return samples;
}

export function categorizeRepos(repos: GitHubRepo[]) {
  const categories: Record<string, GitHubRepo[]> = {
    "Discord Bots": [],
    "Developer Tools": [],
    "Linux & Systems": [],
    Websites: [],
    "Learning & Docs": [],
    Utilities: [],
    Archived: [],
  };

  for (const repo of repos) {
    if (repo.archived) {
      categories.Archived.push(repo);
      continue;
    }

    const name = repo.name.toLowerCase();
    const desc = (repo.description || "").toLowerCase();
    const topics = repo.topics.map((t) => t.toLowerCase());

    if (
      name.includes("bot") ||
      desc.includes("discord") ||
      desc.includes("bot") ||
      topics.includes("discord-bot")
    ) {
      categories["Discord Bots"].push(repo);
    } else if (
      name.includes("linux") ||
      name.includes("distro") ||
      desc.includes("linux") ||
      desc.includes("distro") ||
      desc.includes("compositor") ||
      desc.includes("wayland")
    ) {
      categories["Linux & Systems"].push(repo);
    } else if (
      name.includes("website") ||
      name.includes("web") ||
      desc.includes("website") ||
      desc.includes("site")
    ) {
      categories.Websites.push(repo);
    } else if (
      name.includes("intro") ||
      desc.includes("tutorial") ||
      desc.includes("learn") ||
      desc.includes("introduction")
    ) {
      categories["Learning & Docs"].push(repo);
    } else if (
      desc.includes("tool") ||
      desc.includes("utility") ||
      desc.includes("automation") ||
      desc.includes("cli")
    ) {
      categories["Developer Tools"].push(repo);
    } else {
      categories.Utilities.push(repo);
    }
  }

  return Object.fromEntries(Object.entries(categories).filter(([, repos]) => repos.length > 0));
}
