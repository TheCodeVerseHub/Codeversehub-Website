/**
 * Shared constants for The CodeVerse Hub.
 * Centralized to avoid duplication across the codebase.
 */

/** Formspree contact form endpoint */
export const FORMSPREE_ENDPOINT = `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID || "mdkvwgln"}`;

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === "http:" || parsed.protocol === "https:") {
        return raw.replace(/\/+$/, "");
      }
    } catch {
      // Ignore invalid placeholder values and fall back to default
    }
  }
  return "https://thecodeversehub.tech";
}

/** External links used across the site */
export const LINKS = {
  DISCORD: "https://discord.gg/3xKFvKhuGR",
  GITHUB_ORG: "https://github.com/TheCodeVerseHub",
  GITHUB_REPOS: "https://github.com/TheCodeVerseHub/",
  EMAIL: "mailto:contact@thecodeversehub.tech",
  MATRIX: "https://matrix.to/#/#the-codeverse-hub:matrix.org",
  FLUXER: "https://fluxer.gg/RbLwebqH",
  INSTAGRAM: "https://instagram.com/thecodeversehub",
  REDDIT: "https://www.reddit.com/r/CodeVerseHub/",
  SITE_URL: resolveSiteUrl(),
} as const;

/** Site metadata */
export const SITE = {
  NAME: "The CodeVerse Hub",
  SHORT_NAME: "CodeVerse Hub",
  DESCRIPTION:
    "A developer community that builds real open-source software, hosts community activities, and ships Discord bots, Linux distros, developer tools, and more.",
  TAGLINE: "Write Code. Review PRs. Ship Together.",
} as const;
