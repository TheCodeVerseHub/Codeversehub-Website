"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Count-up number, animated like the React Bits "CountUp" component.
 * Accepts display strings such as "2,400+" or "124" and keeps the prefix,
 * suffix and separators while the number counts up into view.
 */
export default function CountUp({
  value,
  duration = 1400,
  className,
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // The animated text is tagged with the input it was made for, so a new
  // `value` prop (for example a live GitHub update) always shows the new number.
  const [animated, setAnimated] = useState<{ input: string; text: string } | null>(
    null,
  );
  const display = animated && animated.input === value ? animated.text : value;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const match = value.match(/^(\D*?)([\d,]+)(.*)$/);
    if (!match) return;

    const [, prefix, rawNumber, suffix] = match;
    const target = Number(rawNumber.replace(/,/g, ""));
    if (!Number.isFinite(target) || target <= 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const format = (n: number) =>
      `${prefix}${Math.round(n).toLocaleString("en-US")}${suffix}`;

    let frame = 0;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting || started) return;
        started = true;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setAnimated({ input: value, text: format(target * eased) });
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
