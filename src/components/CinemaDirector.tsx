"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { soundEngine } from "@/lib/sound-engine";

/**
 * Global site-wide motion & audio director.
 * - Renders the razor-thin event-horizon scroll progress beam along the top viewport edge.
 * - Drives scroll-reactive Web Audio filter acoustics & CSS scroll progress variable.
 * - Wires delegated subtle hover/click audio feedback across all buttons & links.
 * - Applies smooth 70mm optical scroll-reveal focus pulls to sections and cards site-wide.
 */
export default function CinemaDirector() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Scroll progress bar + ambient hue var + scroll-reactive Web Audio
  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.max(0, Math.min(1, y / maxScroll));
      const velocity = Math.min(1, Math.abs(y - lastY) / 140);
      lastY = y;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      document.documentElement.style.setProperty(
        "--cvh-scroll-p",
        progress.toFixed(4),
      );
      soundEngine.updateScrollAcoustics(progress, velocity);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Delegated tactile sound cues for interactive controls across the whole site
  useEffect(() => {
    const isInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest("a, button, [role='button']"));
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (isInteractive(e.target)) soundEngine.playHover();
    };

    const onClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest(".cvh-theme-toggle")) {
        return;
      }
      if (isInteractive(e.target)) soundEngine.playClick();
    };

    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("click", onClick, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Site-wide optical scroll reveal observer (compositor-only, respects reduced motion)
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const selectors = "main > section, .cvh-cinema-reveal";
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selectors));
    if (!elements.length) return;

    const vh = window.innerHeight || 900;
    const toObserve: HTMLElement[] = [];

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      // Keep above-the-fold sections immediately visible (zero latency!)
      if (rect.top < vh * 0.92) {
        el.classList.add("cvh-reveal-visible");
      } else {
        el.classList.add("cvh-reveal-ready");
        toObserve.push(el);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("cvh-reveal-visible");
            entry.target.classList.remove("cvh-reveal-ready");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -40px 0px" },
    );

    for (const el of toObserve) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div className="cvh-scroll-rail" aria-hidden="true">
      <div ref={progressBarRef} className="cvh-scroll-beam" />
    </div>
  );
}
