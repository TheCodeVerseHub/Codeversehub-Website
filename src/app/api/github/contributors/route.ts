import { NextResponse } from "next/server";
import { getOrgContributors } from "@/lib/github";
import { getCached, getFreshCached, setCache } from "@/lib/github-storage";
import { logger } from "@/lib/appeal-logger";

export const revalidate = 600;
const CACHE_TTL_MS = 600_000;

export async function GET() {
  const fresh = getFreshCached<unknown[]>("contributors", CACHE_TTL_MS);
  if (fresh) {
    return NextResponse.json(fresh, {
      headers: { "Cache-Control": "public, max-age=600, s-maxage=600" },
    });
  }

  try {
    const contributors = await getOrgContributors();
    setCache("contributors", contributors);
    return NextResponse.json(contributors, {
      headers: { "Cache-Control": "public, max-age=600, s-maxage=600" },
    });
  } catch (err) {
    logger.error("Failed to fetch contributors from GitHub", {
      error: String(err),
    });
    const cached = getCached<unknown[]>("contributors");
    if (cached) {
      return NextResponse.json(cached, {
        headers: { "Cache-Control": "public, max-age=60, s-maxage=60" },
      });
    }
    return NextResponse.json(
      { error: "Failed to fetch contributors" },
      { status: 503 },
    );
  }
}
