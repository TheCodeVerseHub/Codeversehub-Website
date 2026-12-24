import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShinyText from "@/components/ShinyText";
import { getRepos, getMergedPRs, type GitHubRepo, type GitHubPR } from "@/lib/github";
import { ArrowLeft, Star, GitFork, GitPullRequest, BookOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Open-source Stats",
  description:
    "Live GitHub stats for The CodeVerse Hub: stars by project, language mix and merged pull requests over time.",
  alternates: { canonical: "/stats" },
};

const languageColors: Record<string, string> = {
  Python: "#3572A5",
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  Rust: "#DEA584",
  Go: "#00ADD8",
  CSS: "#563D7C",
  Lua: "#000080",
  HTML: "#E34F26",
  Shell: "#89E051",
  C: "#555555",
  "C++": "#f34b7d",
  Java: "#b07219",
};

const monthKey = (date: string) => date.slice(0, 7);
const monthLabel = (key: string) =>
  new Date(`${key}-02T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

function Bars({
  rows,
  colorFor,
}: {
  rows: { label: string; value: number; hint?: string }[];
  colorFor?: (label: string) => string;
}) {
  const max = Math.max(1, ...rows.map((row) => row.value));
  return (
    <div className="space-y-3">
      {rows.map((row) => (
        <div key={row.label}>
          <div className="flex items-baseline justify-between gap-3 mb-1.5">
            <span className="text-[0.8125rem] text-white/70 truncate">
              {row.label}
            </span>
            <span className="text-[0.75rem] font-mono text-[#666666] shrink-0">
              {row.value.toLocaleString()}
              {row.hint ? ` · ${row.hint}` : ""}
            </span>
          </div>
          <div className="h-2 bg-[rgba(255,255,255,0.04)] border border-[#1a1a1a] overflow-hidden">
            <div
              className="h-full"
              style={{
                width: `${Math.max(4, Math.round((row.value / max) * 100))}%`,
                backgroundColor: colorFor ? colorFor(row.label) : "#3b82f6",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default async function StatsPage() {
  let repos: GitHubRepo[] = [];
  let merged: GitHubPR[] = [];
  let failed = false;

  try {
    repos = await getRepos();
  } catch {
    failed = true;
  }
  try {
    const result = await getMergedPRs(100);
    merged = result.items;
  } catch {}

  const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
  const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
  const totalOpenIssues = repos.reduce((sum, repo) => sum + repo.open_issues_count, 0);

  const starsByRepo = [...repos]
    .filter((repo) => repo.stargazers_count > 0)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 8)
    .map((repo) => ({ label: repo.name, value: repo.stargazers_count }));

  const languageCounts = repos.reduce<Record<string, number>>((acc, repo) => {
    if (repo.language) acc[repo.language] = (acc[repo.language] || 0) + 1;
    return acc;
  }, {});
  const languageRows = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([language, count]) => ({
      label: language,
      value: count,
      hint: count === 1 ? "repo" : "repos",
    }));

  const now = new Date();
  const months: string[] = [];
  for (let i = 5; i >= 0; i -= 1) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 2));
    months.push(d.toISOString().slice(0, 7));
  }
  const mergedByMonth = new Map<string, number>(months.map((m) => [m, 0]));
  for (const pr of merged) {
    if (!pr.merged_at) continue;
    const key = monthKey(pr.merged_at);
    if (mergedByMonth.has(key)) {
      mergedByMonth.set(key, (mergedByMonth.get(key) ?? 0) + 1);
    }
  }
  const mergedRows = months.map((key) => ({
    label: monthLabel(key),
    value: mergedByMonth.get(key) ?? 0,
  }));

  const summary = [
    { icon: BookOpen, label: "Public Repositories", value: repos.length || "—" },
    { icon: Star, label: "GitHub Stars", value: failed ? "—" : totalStars.toLocaleString() },
    { icon: GitFork, label: "Forks", value: failed ? "—" : totalForks.toLocaleString() },
    { icon: GitPullRequest, label: "Open Issues", value: failed ? "—" : totalOpenIssues.toLocaleString() },
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="section-spacing pt-28 md:pt-32">
          <div className="section-container">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-white/40 hover:text-white mb-8 transition-colors duration-150 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            <header className="text-center max-w-2xl mx-auto mb-12">
              <span className="section-label mb-6">Open source</span>
              <h1 className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-4 mt-5">
                <ShinyText
                  text="Open-source stats"
                  shineColor="#fefefe"
                  color="#fefefe"
                  speed={5}
                  spread={150}
                  direction="left"
                  yoyo={true}
                />
              </h1>
              <p className="text-[#666666] text-base md:text-lg leading-relaxed">
                Live numbers from the GitHub organization, refreshed every 10
                minutes.
              </p>
            </header>

            {failed ? (
              <p className="text-center text-[#666666]">
                GitHub data is not available right now. Please try again later.
              </p>
            ) : (
              <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                  {summary.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="card p-5 text-center">
                        <Icon className="w-4 h-4 text-[#3b82f6] mx-auto mb-3" />
                        <p className="font-heading text-2xl md:text-3xl font-bold text-white tracking-tight leading-none">
                          {item.value}
                        </p>
                        <p className="mt-2 text-[0.625rem] text-[#666666] uppercase tracking-[0.12em] font-mono">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="card p-6">
                    <h2 className="font-heading text-base font-semibold text-white mb-5">
                      Stars by project
                    </h2>
                    {starsByRepo.length > 0 ? (
                      <Bars rows={starsByRepo} />
                    ) : (
                      <p className="text-sm text-[#666666]">
                        No stars recorded yet.
                      </p>
                    )}
                  </div>

                  <div className="card p-6">
                    <h2 className="font-heading text-base font-semibold text-white mb-5">
                      Languages across repositories
                    </h2>
                    {languageRows.length > 0 ? (
                      <Bars
                        rows={languageRows}
                        colorFor={(label) => languageColors[label] || "#3b82f6"}
                      />
                    ) : (
                      <p className="text-sm text-[#666666]">
                        No language data yet.
                      </p>
                    )}
                  </div>
                </div>

                <div className="card p-6 mt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
                    <h2 className="font-heading text-base font-semibold text-white">
                      Merged pull requests
                    </h2>
                    <span className="text-[0.6875rem] font-mono text-[#666666]">
                      Last 6 months · latest {merged.length} merged PRs
                    </span>
                  </div>
                  <Bars rows={mergedRows} />
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
