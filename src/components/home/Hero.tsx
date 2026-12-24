"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import DotGrid from "@/components/DotGrid";
import DiscordPresence from "@/components/DiscordPresence";
import { useTheme } from "@/lib/theme";

const words = [
  "Real Software",
  "Linux Distros",
  "Discord Bots",
  "Wayland Compositors",
  "Developer Tools",
  "Developers",
];

export default function Hero() {
  const theme = useTheme();
  const [ready, setReady] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [wordPhase, setWordPhase] = useState<"idle" | "out" | "in">("idle");

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let flipTimer: number | undefined;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      setWordPhase("out");
      flipTimer = window.setTimeout(() => {
        setWordIndex((i) => (i + 1) % words.length);
        setWordPhase("in");
      }, 350);
    }, 2400);
    return () => {
      window.clearInterval(interval);
      if (flipTimer) window.clearTimeout(flipTimer);
    };
  }, []);

  return (
    <section className={`cvh-hero${ready ? " ready" : ""}`} id="home">
      <div className="cvh-hero-dots" aria-hidden="true">
        <DotGrid
          dotSize={3}
          gap={16}
          baseColor={theme === "light" ? "#cfcfd4" : "#262626"}
          activeColor={theme === "light" ? "#2563eb" : "#3b82f6"}
          proximity={120}
          shockRadius={200}
          shockStrength={3}
          resistance={650}
          returnDuration={1.2}
        />
      </div>
      <div className="cvh-hero-inner">
        <span className="cvh-tag reveal-hero">
          <i /> Community-driven open source
        </span>
        <h1 className="cvh-hero-title reveal-hero">
          <span className="line">Hi, we&apos;re CodeVerse.</span>
          <span className="line muted">We build</span>
        </h1>

        <div className="cvh-notepad reveal-hero" id="notepad">
          <div className="cvh-rings" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="cvh-notepad-page">
            <span
              key={wordIndex}
              className={`cvh-notepad-word${
                wordPhase === "out" ? " cvh-flip-out" : wordPhase === "in" ? " cvh-flip-in" : ""
              }`}
            >
              {words[wordIndex]}
            </span>
            <span className="cvh-notepad-index">
              {String(wordIndex + 1).padStart(2, "0")} / {String(words.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <p className="cvh-hero-sub reveal-hero">
          A community-driven open-source organization focused on building real-world projects,
          learning collaboratively, and growing developers at every level.
        </p>

        <div className="cvh-hero-cta reveal-hero">
          <a
            className="cvh-btn-cream"
            href="https://discord.gg/3xKFvKhuGR"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join us <span className="arrow">→</span>
          </a>
          <Link className="cvh-btn-dark" href="/projects">
            See our projects
          </Link>
        </div>

        <DiscordPresence className="mt-5" />
      </div>

      <div className="cvh-hero-bottom">
        <span>
          <i className="cvh-dot-live" /> Open for contributions
        </span>
        <span>Remote-first, worldwide</span>
        <Link href="/about">Scroll to explore ↓</Link>
      </div>
    </section>
  );
}
