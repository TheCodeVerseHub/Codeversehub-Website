"use client";

import { useEffect, useState } from "react";
import { LINKS } from "@/lib/constants";

interface WidgetData {
  online: number;
  invite: string | null;
}

/** Small live pill showing how many members are online in Discord. */
export default function DiscordPresence({ className = "" }: { className?: string }) {
  const [data, setData] = useState<WidgetData | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/discord/widget")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { online?: number; invite?: string | null } | null) => {
        if (!active || !json || typeof json.online !== "number") return;
        setData({ online: json.online, invite: json.invite ?? null });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (!data || data.online <= 0) return null;

  return (
    <a
      href={data.invite || LINKS.DISCORD}
      target="_blank"
      rel="noopener noreferrer"
      className={`cvh-presence ${className}`}
    >
      <span className="cvh-presence-dot" aria-hidden="true" />
      <span>
        <b>{data.online.toLocaleString()}</b> online now
      </span>
      <span className="cvh-presence-sep" aria-hidden="true" />
      <span className="cvh-presence-link">Join the Discord →</span>
    </a>
  );
}
