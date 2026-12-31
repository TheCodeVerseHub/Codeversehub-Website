"use client";

import { useEffect, useState } from "react";
import { LINKS } from "@/lib/constants";

interface WidgetData {
  online: number;
}

/** Minimal live readout showing how many members are online in Discord. */
export default function DiscordPresence({ className = "" }: { className?: string }) {
  const [data, setData] = useState<WidgetData | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/discord/widget")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { online?: number } | null) => {
        if (!active || !json || typeof json.online !== "number") return;
        setData({ online: json.online });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (!data || data.online <= 0) return null;

  return (
    <a
      href={LINKS.DISCORD}
      target="_blank"
      rel="noopener noreferrer"
      className={`cvh-presence ${className}`}
    >
      <span className="tabular-nums">
        <b>{data.online.toLocaleString()}</b> online now on Discord
      </span>
      <span aria-hidden="true" className="cvh-presence-sep">·</span>
      <span className="cvh-presence-link">Join server</span>
    </a>
  );
}
