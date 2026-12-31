"use client";

import { useEffect, useState } from "react";
import ShinyText from "@/components/ShinyText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import CountUp from "@/components/reactbits/CountUp";
import {
  fetchCommunitySnapshot,
  type CommunitySnapshot,
} from "@/lib/community";

interface StatCard {
  key: string;
  label: string;
  /** Human note displayed under the value. */
  note: string;
  /** Computed from live GitHub/Discord data. */
  live?: (s: CommunitySnapshot | null, online: number | null) => string;
}

const statCards: StatCard[] = [
  {
    key: "online",
    label: "Online on Discord",
    note: "right now on Discord",
    live: (_s, online) =>
      online === null ? "—" : online.toLocaleString(),
  },
  {
    key: "repositories",
    label: "Repositories",
    note: "public on GitHub",
    live: (s) => s?.stats?.repoCount?.toLocaleString() ?? "—",
  },
  {
    key: "stars",
    label: "GitHub Stars",
    note: "across all repos",
    live: (s) => s?.stats?.totalStars?.toLocaleString() ?? "—",
  },
  {
    key: "forks",
    label: "GitHub Forks",
    note: "across all repos",
    live: (s) => s?.stats?.totalForks?.toLocaleString() ?? "—",
  },
  {
    key: "contributors",
    label: "Contributors",
    note: "across the org",
    live: (s) => s?.stats?.contributorsCount?.toLocaleString() ?? "—",
  },
  {
    key: "merged-prs",
    label: "Merged PRs",
    note: "merged on GitHub",
    live: (s) => s?.stats?.mergedPrsCount?.toLocaleString() ?? "—",
  },
  {
    key: "open-issues",
    label: "Open Issues",
    note: "currently open on GitHub",
    live: (s) => s?.stats?.issueCount?.toLocaleString() ?? "—",
  },
  {
    key: "languages",
    label: "Languages",
    note: "used across repositories",
    live: (s) =>
      s?.stats?.languages
        ? Object.keys(s.stats.languages).length.toLocaleString()
        : "—",
  },
];

export default function CommunityStats() {
  const [snapshot, setSnapshot] = useState<CommunitySnapshot | null>(null);
  const [online, setOnline] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let mounted = true;

    Promise.all([
      fetchCommunitySnapshot(),
      fetch("/api/discord/widget")
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null),
    ]).then(([community, widget]) => {
      if (!mounted) return;
      if (community?.stats) setSnapshot(community);
      if (widget && typeof widget.online === "number") {
        setOnline(widget.online);
      }
      setLoaded(true);
    });

    return () => {
      mounted = false;
    };
  }, []);

  const live = Boolean(snapshot?.stats) || online !== null;

  return (
    <section className="section-spacing" id="stats" aria-labelledby="stats-heading">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2
            id="stats-heading"
            className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-4"
          >
            <ShinyText
              text="Community Stats"
              shineColor="#fefefe"
              color="#fefefe"
              speed={5}
              spread={150}
              direction="left"
              yoyo={true}
            />
          </h2>
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            {live
              ? "Live numbers pulled straight from our GitHub organization and Discord server."
              : loaded
                ? "Live stats are temporarily unavailable. Please check back soon."
                : "Loading live stats from GitHub and Discord…"}
          </p>
          {live && snapshot?.fetchedAt && (
            <p className="mt-3 text-[0.7rem] font-mono text-[#34d399] tracking-wider tabular-nums">
              Updated{" "}
              {new Date(snapshot.fetchedAt).toLocaleTimeString()}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {statCards.map((stat) => {
            const value = live && stat.live ? stat.live(snapshot, online) : "—";
            return (
              <SpotlightCard
                key={stat.key}
                className="card p-6 md:p-8 text-center group cursor-default"
              >
                <CountUp
                  value={value}
                  className={`font-heading text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-none ${
                    stat.key === "online" ? "text-[#10b981]" : "text-[#f4f4f5]"
                  }`}
                />
                <span className="block mt-3 text-[0.6875rem] text-text-muted uppercase tracking-[0.12em] font-medium font-mono">
                  {stat.label}
                </span>
                <span className="block mt-1 text-[0.625rem] text-text-muted font-mono">
                  {stat.note}
                </span>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
