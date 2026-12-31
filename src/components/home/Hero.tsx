"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import DiscordPresence from "@/components/DiscordPresence";
import { LINKS } from "@/lib/constants";
import heroOrbitalHorizon from "@/assets/images/hero_orbital_horizon_1798714386715.jpg";

const disciplines = [
  "Real Software",
  "Linux Distros",
  "Discord Bots",
  "Wayland Compositors",
  "Developer Tools",
  "Open Source",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [wordPhase, setWordPhase] = useState<"idle" | "out" | "in">("idle");
  const flipTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const advanceWord = useCallback(() => {
    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    setWordPhase("out");
    flipTimerRef.current = window.setTimeout(() => {
      setWordIndex((i) => (i + 1) % disciplines.length);
      setWordPhase("in");
    }, 280);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      if (document.hidden) return;
      advanceWord();
    }, 2800);

    return () => {
      window.clearInterval(interval);
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, [advanceWord]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty("--hx", `${(nx * 24).toFixed(2)}px`);
        el.style.setProperty("--hy", `${(ny * 14).toFixed(2)}px`);
        el.style.setProperty("--mx", `${((nx + 0.5) * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${((ny + 0.5) * 100).toFixed(1)}%`);
      });
    };

    const onPointerLeave = () => {
      cancelAnimationFrame(rafId);
      el.style.setProperty("--hx", "0px");
      el.style.setProperty("--hy", "0px");
    };

    el.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onPointerLeave, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`cvh-hero${ready ? " ready" : ""}`}
      id="home"
    >
      {/* Orbital planetary horizon backdrop */}
      <div className="cvh-hero-backdrop" aria-hidden="true">
        <div className="cvh-hero-horizon-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroOrbitalHorizon.src}
            alt=""
            referrerPolicy="no-referrer"
            className="cvh-hero-horizon-img"
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <div className="cvh-hero-light-arc" />
        <div className="cvh-hero-spotlight" />

        {/* Ultra-minimal precision orbital geometry */}
        <svg
          className="cvh-hero-rings"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMax slice"
        >
          <circle
            cx="720"
            cy="1120"
            r="560"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeOpacity="0.16"
          />
          <circle
            cx="720"
            cy="1120"
            r="720"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeOpacity="0.09"
            strokeDasharray="2 14"
          />
          <line
            x1="720"
            y1="220"
            x2="720"
            y2="460"
            stroke="url(#cvhAxisFade)"
            strokeWidth="0.75"
          />
          <defs>
            <linearGradient
              id="cvhAxisFade"
              x1="720"
              y1="220"
              x2="720"
              y2="460"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.22" />
            </linearGradient>
          </defs>
        </svg>

        <div className="cvh-hero-scrim" />
      </div>

      {/* Main focal centerpiece */}
      <div className="cvh-hero-inner">
        <h1 className="cvh-hero-title reveal-hero">
          <span className="cvh-hero-primary">We&apos;re CodeVerse.</span>
          <span className="cvh-hero-secondary">
            <span className="cvh-hero-prefix">We build</span>
            <button
              type="button"
              onClick={advanceWord}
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
          An open-source developer community building real software, reviewing
          code in the open, and shipping projects together worldwide.
        </p>

        <div className="cvh-hero-cta reveal-hero">
          <a
            className="cvh-btn-primary"
            href={LINKS.DISCORD}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Join the Discord</span>
            <ArrowRight className="w-4 h-4 cvh-btn-arrow" aria-hidden="true" />
          </a>
          <Link className="cvh-btn-ghost" href="/projects">
            Explore projects
          </Link>
        </div>

        <DiscordPresence className="cvh-hero-presence reveal-hero" />
      </div>

      {/* Quiet bottom horizon rail */}
      <div className="cvh-hero-bottom reveal-hero">
        <span>Open for contributions</span>
        <span>Remote-first · Worldwide</span>
        <a href="#stats" className="cvh-hero-scroll">
          <span>Explore</span>
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
