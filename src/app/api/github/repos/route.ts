import { NextResponse } from "next/server";
import { getRepos, getContributors } from "@/lib/github";
import { getCached, getFreshCached, setCache } from "@/lib/github-storage";
import { FALLBACK_REPOS } from "@/lib/github-fallback";
import { logger } from "@/lib/appeal-logger";

export const revalidate = 600;
const CACHE_TTL_MS = 600_000;

export async function GET() {
  const fresh = getFreshCached<unknown[]>("repos", CACHE_TTL_MS);
  if (fresh) {
    return NextResponse.json(fresh, {
      headers: { "Cache-Control": "public, max-age=600, s-maxage=600" },
    });
  }

  try {
    const repos = await getRepos();
    const enriched = await Promise.all(
      repos.map(async (repo) => {
        let contributors: { login: string; id: number; avatar_url: string; html_url: string; contributions: number }[] = [];
        try {
          contributors = await getContributors(repo.name);
        } catch {}
        return { ...repo, contributors, primaryLanguage: repo.language || "Unknown" };
      }),
    );
    setCache("repos", enriched);
    return NextResponse.json(enriched, {
      headers: { "Cache-Control": "public, max-age=600, s-maxage=600" },
    });
  } catch (err) {
    logger.error("Failed to fetch repositories from GitHub", { error: String(err) });
    const cached = getCached<unknown[]>("repos");
    if (cached) {
      logger.info("Serving stale repos data from cache");
      return NextResponse.json(cached, {
        headers: { "Cache-Control": "public, max-age=60, s-maxage=60" },
      });
    }
    logger.warn("Serving bundled fallback repositories");
    return NextResponse.json(FALLBACK_REPOS, {
      headers: {
        "Cache-Control": "public, max-age=60, s-maxage=60",
        "X-Data-Source": "fallback",
      },
    });
  }
}
