"use client";

import { useEffect, useRef } from "react";

/**
 * Clean architectural engineering grid backdrop with subtle cursor spotlight.
 * Zero space/starfield gimmicks — built for a focused open-source developer organization.
 */
export default function SiteBackground() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty("--mx", `${e.clientX}px`);
        el.style.setProperty("--my", `${e.clientY}px`);
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} aria-hidden="true">
      {/* Subtle precision drafting grid */}
      <div className="absolute inset-0 bg-blueprint-grid" />
      {/* Quiet cursor-reactive surface sheen */}
      <div ref={glowRef} className="cvh-ambient-glow" />
      {/* Whisper-subtle top-to-bottom depth fade */}
      <div className="cvh-dev-vignette" />
    </div>
  );
}
