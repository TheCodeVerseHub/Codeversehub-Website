"use client";

/**
 * Spotlight card, animated like the React Bits "SpotlightCard" component.
 * A soft radial light follows the pointer over the card surface.
 */
export function useSpotlight<T extends HTMLElement>() {
  return (event: React.MouseEvent<T>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };
}

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 255, 255, 0.065)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const onMouseMove = useSpotlight<HTMLDivElement>();

  return (
    <div
      className={`spotlight-card ${className}`}
      onMouseMove={onMouseMove}
      style={{ "--spot-color": spotlightColor } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
