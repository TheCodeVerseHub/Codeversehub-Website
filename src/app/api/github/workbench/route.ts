import { NextResponse } from "next/server";
import { getWorkbenchSamples, type WorkbenchSample } from "@/lib/github";
import { getCached, getFreshCached, setCache } from "@/lib/github-storage";
import { logger } from "@/lib/appeal-logger";

export const revalidate = 600;
const CACHE_TTL_MS = 600_000;

export async function GET() {
  const fresh = getFreshCached<WorkbenchSample[]>("workbench", CACHE_TTL_MS);
  if (fresh) {
    return NextResponse.json(fresh, {
      headers: { "Cache-Control": "public, max-age=600, s-maxage=600" },
    });
  }

  try {
    const samples = await getWorkbenchSamples();
    if (samples.length === 0) {
      return NextResponse.json(
        { error: "No merged pull requests available" },
        { status: 503 },
      );
    }
    setCache("workbench", samples);
    return NextResponse.json(samples, {
      headers: { "Cache-Control": "public, max-age=600, s-maxage=600" },
    });
  } catch (err) {
    logger.error("Failed to fetch workbench PRs from GitHub", {
      error: String(err),
    });
    const cached = getCached<WorkbenchSample[]>("workbench");
    if (cached) {
      return NextResponse.json(cached, {
        headers: { "Cache-Control": "public, max-age=60, s-maxage=60" },
      });
    }
    return NextResponse.json(
      { error: "Failed to fetch merged pull requests" },
      { status: 503 },
    );
  }
}
