import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

type ViewTransition = {
  ready: Promise<void>;
  finished: Promise<void>;
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (update: () => void) => ViewTransition;
};

const listeners = new Set<() => void>();

export function subscribeTheme(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function getThemeServerSnapshot(): Theme {
  return "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("cvh-theme", theme);
  } catch {
    // Storage can be blocked; the toggle still works for this visit.
  }
  listeners.forEach((listener) => listener());
}

/**
 * Switch theme with a smooth circular radial clip-path wipe expanding from the
 * toggle button (View Transitions API), with a clean fallback for older browsers.
 */
export function setTheme(theme: Theme, origin?: ThemeTransitionOrigin) {
  if (typeof document === "undefined") return;

  const doc = document as DocumentWithViewTransition;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (!doc.startViewTransition || reducedMotion || !origin) {
    applyTheme(theme);
    return;
  }

  const { x, y } = origin;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const transition = doc.startViewTransition(() => {
    applyTheme(theme);
  });

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 560,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      // Transition may be interrupted by rapid clicks; theme is already applied.
    });
}

/** Read the current day/night mode and re-render when it changes. */
export function useTheme(): Theme {
  return useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
}
