import { NextResponse } from "next/server";
import { getOrgProfile, getRepos } from "@/lib/github";
import { getCached, getFreshCached, setCache } from "@/lib/github-storage";
import { FALLBACK_REPOS } from "@/lib/github-fallback";
import { logger } from "@/lib/appeal-logger";

export const revalidate = 600;
const CACHE_TTL_MS = 600_000;

export async function GET() {
  const fresh = getFreshCached<Record<string, unknown>>("org", CACHE_TTL_MS);
  if (fresh) {
    return NextResponse.json(fresh, {
      headers: { "Cache-Control": "public, max-age=600, s-maxage=600" },
    });
  }

  try {
    const [org, repos] = await Promise.all([getOrgProfile(), getRepos()]);
    const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);
    const languages = repos.reduce(
      (acc, r) => {
        if (r.language) acc[r.language] = (acc[r.language] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    const data = { ...org, totalStars, totalForks, languages, repoCount: repos.length };
    setCache("org", data);
    return NextResponse.json(data, {
      headers: { "Cache-Control": "public, max-age=600, s-maxage=600" },
    });
  } catch (err) {
    logger.error("Failed to fetch org data from GitHub", { error: String(err) });
    const cached = getCached<Record<string, unknown>>("org");
    if (cached) {
      logger.info("Serving stale org data from cache");
      return NextResponse.json(cached, {
        headers: { "Cache-Control": "public, max-age=60, s-maxage=60" },
      });
    }
    const totalStars = FALLBACK_REPOS.reduce((sum, r) => sum + r.stargazers_count, 0);
    const totalForks = FALLBACK_REPOS.reduce((sum, r) => sum + r.forks_count, 0);
    const languages = FALLBACK_REPOS.reduce<Record<string, number>>((acc, r) => {
      if (r.language) acc[r.language] = (acc[r.language] || 0) + 1;
      return acc;
    }, {});
    logger.warn("Serving bundled fallback org data");
    return NextResponse.json(
      {
        login: "TheCodeVerseHub",
        public_repos: FALLBACK_REPOS.length,
        followers: 0,
        avatar_url: "/logo.png",
        description: "An open-source developer community building real software together.",
        totalStars,
        totalForks,
        languages,
        repoCount: FALLBACK_REPOS.length,
      },
      {
        headers: {
          "Cache-Control": "public, max-age=60, s-maxage=60",
          "X-Data-Source": "fallback",
        },
      },
    );
  }
}
