"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  GitBranch,
  GitFork,
  GitMerge,
  Star,
} from "lucide-react";
import DiscordPresence from "@/components/DiscordPresence";
import SoundToggle from "@/components/SoundToggle";
import { soundEngine } from "@/lib/sound-engine";
import { LINKS } from "@/lib/constants";
import type { WorkbenchSample } from "@/lib/github";

interface LiveRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  archived?: boolean;
}

const langDots: Record<string, string> = {
  TypeScript: "#e4e4e7",
  JavaScript: "#d4d4d8",
  Python: "#10b981",
  Rust: "#a1a1aa",
  Go: "#34d399",
  Lua: "#71717a",
  Shell: "#10b981",
  CSS: "#a1a1aa",
};

const disciplines = [
  "real software",
  "Linux distros",
  "Discord bots",
  "Wayland compositors",
  "developer tools",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [activeDiff, setActiveDiff] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [wordPhase, setWordPhase] = useState<"idle" | "out" | "in">("idle");
  const [repos, setRepos] = useState<LiveRepo[]>([]);
  const [samples, setSamples] = useState<WorkbenchSample[] | null>(null);
  const flipTimerRef = useRef<number | undefined>(undefined);

  // Subtle scroll-linked parallax & settle on the workbench frame
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const frameScale = useTransform(scrollYProgress, [0, 1], [1, 0.965]);
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/github/repos")
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null),
      fetch("/api/github/workbench")
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null),
    ]).then(([repoData, workbenchData]) => {
      if (!active) return;
      if (Array.isArray(repoData)) {
        setRepos(
          repoData
            .filter((r: LiveRepo) => !r.name.includes(".") && !r.archived)
            .sort((a: LiveRepo, b: LiveRepo) => b.stargazers_count - a.stargazers_count)
            .slice(0, 4),
        );
      }
      setSamples(Array.isArray(workbenchData) ? workbenchData : []);
    });
    return () => {
      active = false;
    };
  }, []);

  const advanceWord = useCallback((withSound = false) => {
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    if (withSound) soundEngine.playTick(1.1);
    setWordPhase("out");
    flipTimerRef.current = window.setTimeout(() => {
      setWordIndex((i) => (i + 1) % disciplines.length);
      setWordPhase("in");
    }, 240);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      advanceWord(false);
    }, 3200);
    return () => {
      window.clearInterval(interval);
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, [advanceWord]);

  const activeSample = samples?.[activeDiff] ?? samples?.[0] ?? null;

  return (
    <section
      ref={sectionRef}
      className={`cvh-hero${ready ? " ready" : ""}`}
      id="home"
    >
      {/* Top focal typography — zero top badge, zero pulsing dot */}
      <motion.div
        className="cvh-hero-inner"
        style={{ y: headlineY, opacity: headlineOpacity }}
      >
        <h1 className="cvh-hero-title reveal-hero">
          <span className="cvh-hero-primary">
            Building Opensource
            <br />
            Softwares
          </span>
          <span className="cvh-hero-secondary">
            <span className="cvh-hero-prefix">An open-source org building</span>
            <button
              type="button"
              onClick={() => advanceWord(true)}
              onMouseEnter={() => soundEngine.playHover()}
              className="cvh-hero-rotator"
              aria-label={`Currently showing ${disciplines[wordIndex]}. Click to cycle focus areas.`}
            >
              <span
                key={wordIndex}
                className={`cvh-hero-word${
                  wordPhase === "out"
                    ? " cvh-word-out"
                    : wordPhase === "in"
                      ? " cvh-word-in"
                      : ""
                }`}
              >
                {disciplines[wordIndex]}
              </span>
              <span className="cvh-hero-beam" aria-hidden="true" />
            </button>
          </span>
        </h1>

        <p className="cvh-hero-sub reveal-hero">
          Write production code, get honest line-by-line PR reviews from active
          maintainers, and ship tools used worldwide.
        </p>

        <div className="cvh-hero-cta reveal-hero">
          <Link
            className="cvh-btn-primary"
            href="/projects"
            onClick={() => soundEngine.playClick()}
            onMouseEnter={() => soundEngine.playHover()}
          >
            <span>Explore repositories</span>
            <ArrowRight className="w-4 h-4 cvh-btn-arrow" aria-hidden="true" />
          </Link>
          <a
            className="cvh-btn-ghost"
            href={LINKS.DISCORD}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEngine.playClick()}
            onMouseEnter={() => soundEngine.playHover()}
          >
            Join the Discord
          </a>
        </div>

        <DiscordPresence className="cvh-hero-presence reveal-hero" />
      </motion.div>

      {/* Live recently merged PR workbench */}
      <motion.div
        className="cvh-workbench reveal-hero"
        style={{ y: frameY, scale: frameScale }}
      >
        {samples === null ? (
          <div className="cvh-workbench-header">
            <div className="cvh-workbench-tabs">
              <span className="cvh-wb-tab is-active">Loading merged pull requests…</span>
            </div>
          </div>
        ) : activeSample ? (
          <>
            <div className="cvh-workbench-header">
              <div className="cvh-workbench-tabs" role="tablist" aria-label="Recently merged pull requests">
                {samples.map((sample, idx) => (
                  <button
                    key={sample.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeDiff}
                    className={`cvh-wb-tab${idx === activeDiff ? " is-active" : ""}`}
                    onClick={() => {
                      setActiveDiff(idx);
                      soundEngine.playTick(1.0 + idx * 0.08);
                    }}
                    onMouseEnter={() => soundEngine.playHover()}
                  >
                    <span className="truncate">{sample.repo}</span>
                  </button>
                ))}
              </div>

              <div className="cvh-wb-meta">
                <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{activeSample.branch}</span>
              </div>
            </div>

            <div className="cvh-wb-filebar">
              <span className="cvh-wb-filepath">{activeSample.file}</span>
              <span className="cvh-wb-merged">
                <GitMerge className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Merged {activeSample.prNumber}</span>
              </span>
            </div>

            <div className="cvh-wb-code" role="region" aria-label={`Code diff for ${activeSample.file}`}>
              {activeSample.lines.map((line, i) => (
                <div
                  key={`${activeSample.id}-${i}`}
                  className={`cvh-diff-line cvh-diff-${line.type}`}
                >
                  <span className="cvh-diff-num">{line.oldNum ?? ""}</span>
                  <span className="cvh-diff-num">{line.newNum ?? ""}</span>
                  <span className="cvh-diff-sigil" aria-hidden="true">
                    {line.type === "add" ? "+" : line.type === "del" ? "−" : " "}
                  </span>
                  <code className="cvh-diff-code">{line.code}</code>
                </div>
              ))}
            </div>

            <div className="cvh-wb-footer">
              <div className="cvh-wb-prline">
                <GitMerge className="w-3.5 h-3.5 text-[#10b981] shrink-0" aria-hidden="true" />
                <span className="truncate">{activeSample.prTitle}</span>
                <span className="cvh-wb-sep" aria-hidden="true">·</span>
                <span className="cvh-wb-muted shrink-0">{activeSample.author}</span>
              </div>
              <a
                href={activeSample.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cvh-wb-link shrink-0"
                onClick={() => soundEngine.playClick()}
              >
                View PR
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </>
        ) : (
          <div className="cvh-workbench-header">
            <div className="cvh-workbench-tabs">
              <span className="cvh-wb-tab is-active">
                Live merged pull requests are unavailable right now.
              </span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Live 4-repo strip anchored cleanly under the workbench */}
      {repos.length > 0 && (
        <div className="cvh-hero-repos reveal-hero">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="cvh-repo-tile"
              onClick={() => soundEngine.playClick()}
              onMouseEnter={() => soundEngine.playHover()}
            >
              <div className="cvh-repo-tile-top">
                <span className="cvh-repo-name">{repo.name}</span>
                <span className="cvh-repo-lang">
                  <i
                    aria-hidden="true"
                    style={{
                      backgroundColor:
                        (repo.language && langDots[repo.language]) || "#71717a",
                    }}
                  />
                  {repo.language ?? "Source"}
                </span>
              </div>
              <p className="cvh-repo-desc">{repo.description}</p>
              <div className="cvh-repo-stats">
                <span>
                  <Star className="w-3 h-3" aria-hidden="true" />
                  {repo.stargazers_count}
                </span>
                <span>
                  <GitFork className="w-3 h-3" aria-hidden="true" />
                  {repo.forks_count}
                </span>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* Quiet bottom rail */}
      <div className="cvh-hero-bottom reveal-hero">
        <div className="cvh-hero-bottom-left">
          <SoundToggle variant="inline" />
        </div>
        <span>Open for contributions · MIT &amp; GPL projects</span>
        <a
          href="#stats"
          className="cvh-hero-scroll"
          onClick={() => soundEngine.playClick()}
          onMouseEnter={() => soundEngine.playHover()}
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
