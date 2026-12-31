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

interface DiffLine {
  oldNum?: number;
  newNum?: number;
  type: "ctx" | "del" | "add";
  code: string;
}

interface DiffSample {
  id: string;
  repo: string;
  file: string;
  branch: string;
  prTitle: string;
  prNumber: string;
  author: string;
  lines: DiffLine[];
}

const diffSamples: DiffSample[] = [
  {
    id: "linux",
    repo: "CodeVerseLinuxDistro",
    file: "scripts/build-iso.sh",
    branch: "feat/reproducible-iso",
    prTitle: "Deterministic SquashFS timestamps for reproducible builds",
    prNumber: "#142",
    author: "merged into main",
    lines: [
      { oldNum: 41, newNum: 41, type: "ctx", code: "set -euo pipefail" },
      { oldNum: 42, newNum: 42, type: "ctx", code: 'OUT_ISO="dist/codeverse-${VERSION}.iso"' },
      { oldNum: 43, type: "del", code: "mksquashfs rootfs airootfs.sfs -comp zstd" },
      { newNum: 43, type: "add", code: 'SOURCE_DATE_EPOCH="${BUILD_EPOCH:-$(git log -1 --format=%ct)}"' },
      { newNum: 44, type: "add", code: "mksquashfs rootfs airootfs.sfs -comp zstd -all-time \"$SOURCE_DATE_EPOCH\"" },
      { oldNum: 44, newNum: 45, type: "ctx", code: 'sha256sum "$OUT_ISO" > "${OUT_ISO}.sha256"' },
    ],
  },
  {
    id: "bot",
    repo: "Eigen-Bot",
    file: "cogs/code_review.py",
    branch: "fix/thread-rate-limit",
    prTitle: "Batch review comments and guard Discord thread rate limits",
    prNumber: "#89",
    author: "merged into main",
    lines: [
      { oldNum: 68, newNum: 68, type: "ctx", code: "async def post_review(thread: discord.Thread, notes: list[str]):" },
      { oldNum: 69, type: "del", code: "    for note in notes:" },
      { oldNum: 70, type: "del", code: "        await thread.send(note)" },
      { newNum: 69, type: "add", code: "    for chunk in chunk_messages(notes, limit=1900):" },
      { newNum: 70, type: "add", code: "        await send_with_backoff(thread, chunk)" },
      { oldNum: 71, newNum: 71, type: "ctx", code: "    return len(notes)" },
    ],
  },
  {
    id: "web",
    repo: "Codeversehub-Website",
    file: "src/lib/github.ts",
    branch: "perf/cache-org-stats",
    prTitle: "Deduplicate GitHub org fetches with bounded revalidate cache",
    prNumber: "#214",
    author: "merged into main",
    lines: [
      { oldNum: 19, newNum: 19, type: "ctx", code: "export async function getOrgRepos(): Promise<Repo[]> {" },
      { oldNum: 20, type: "del", code: "  const res = await fetch(`${API}/orgs/TheCodeVerseHub/repos`);" },
      { newNum: 20, type: "add", code: "  const res = await fetch(`${API}/orgs/TheCodeVerseHub/repos`, {" },
      { newNum: 21, type: "add", code: "    next: { revalidate: 600 }," },
      { newNum: 22, type: "add", code: "  });" },
      { oldNum: 21, newNum: 23, type: "ctx", code: "  return res.ok ? res.json() : [];" },
    ],
  },
];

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

const fallbackRepos: LiveRepo[] = [
  {
    id: 1,
    name: "EclipseLinux",
    description: "Void-based Linux distribution maintained in the open.",
    html_url: "https://github.com/TheCodeVerseHub/EclipseLinux",
    language: "Lua",
    stargazers_count: 17,
    forks_count: 1,
  },
  {
    id: 2,
    name: "Eigen-Bot",
    description: "Production utility Discord bot built by CVH members.",
    html_url: "https://github.com/TheCodeVerseHub/Eigen-Bot",
    language: "Python",
    stargazers_count: 13,
    forks_count: 14,
  },
  {
    id: 3,
    name: "CodeVerseLinuxDistro",
    description: "Community-built Linux distribution and tooling.",
    html_url: "https://github.com/TheCodeVerseHub/CodeVerseLinuxDistro",
    language: "Shell",
    stargazers_count: 10,
    forks_count: 13,
  },
  {
    id: 4,
    name: "Codeversehub-Website",
    description: "The official open-source CodeVerse Hub platform.",
    html_url: "https://github.com/TheCodeVerseHub/Codeversehub-Website",
    language: "TypeScript",
    stargazers_count: 8,
    forks_count: 3,
  },
];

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
  const [repos, setRepos] = useState<LiveRepo[]>(fallbackRepos);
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
    fetch("/api/github/repos")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data)) return;
        const top = data
          .filter((r: LiveRepo) => !r.name.includes(".") && !r.archived)
          .sort((a: LiveRepo, b: LiveRepo) => b.stargazers_count - a.stargazers_count)
          .slice(0, 4);
        if (top.length > 0) setRepos(top);
      })
      .catch(() => {});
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

  const currentDiff = diffSamples[activeDiff];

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

      {/* Linear Precision Dark signature code-diff & merged-PR workbench */}
      <motion.div
        className="cvh-workbench reveal-hero"
        style={{ y: frameY, scale: frameScale }}
      >
        <div className="cvh-workbench-header">
          <div className="cvh-workbench-tabs" role="tablist" aria-label="Sample pull requests">
            {diffSamples.map((sample, idx) => (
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
            <span className="truncate">{currentDiff.branch}</span>
          </div>
        </div>

        <div className="cvh-wb-filebar">
          <span className="cvh-wb-filepath">{currentDiff.file}</span>
          <span className="cvh-wb-merged">
            <GitMerge className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Merged {currentDiff.prNumber}</span>
          </span>
        </div>

        <div className="cvh-wb-code" role="region" aria-label={`Code diff for ${currentDiff.file}`}>
          {currentDiff.lines.map((line, i) => (
            <div
              key={`${currentDiff.id}-${i}`}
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
            <span className="truncate">{currentDiff.prTitle}</span>
            <span className="cvh-wb-sep" aria-hidden="true">·</span>
            <span className="cvh-wb-muted shrink-0">{currentDiff.author}</span>
          </div>
          <a
            href={`${LINKS.GITHUB_ORG}/${currentDiff.repo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="cvh-wb-link shrink-0"
            onClick={() => soundEngine.playClick()}
          >
            View repo
            <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      {/* Live 4-repo strip anchored cleanly under the workbench (Blueprint #2) */}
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
