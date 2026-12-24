import { NextResponse } from "next/server";
import { LINKS } from "@/lib/constants";

/* Public Discord widget endpoint for The CodeVerse Hub server. */
const GUILD_ID = process.env.DISCORD_GUILD_ID || "1263067254153805905";

export async function GET() {
  try {
    const res = await fetch(
      `https://discord.com/api/guilds/${GUILD_ID}/widget.json`,
      { next: { revalidate: 60 } },
    );
    if (!res.ok) throw new Error(`Discord widget error: ${res.status}`);
    const data = (await res.json()) as {
      name?: string;
      presence_count?: number;
    };
    return NextResponse.json(
      {
        name: data.name || "The CodeVerse Hub",
        online: data.presence_count ?? 0,
        // Always use the permanent server invite, not Discord's temporary widget invite.
        invite: LINKS.DISCORD,
      },
      { headers: { "Cache-Control": "public, max-age=60, s-maxage=60" } },
    );
  } catch {
    return NextResponse.json(
      { error: "Discord widget unavailable" },
      { status: 503 },
    );
  }
}
