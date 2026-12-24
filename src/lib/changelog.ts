export interface ChangelogEntry {
  id: string;
  /** ISO date, for example "2026-12-24". */
  date: string;
  title: string;
  summary: string;
  items: string[];
}

/** What the org shipped, newest first. Add a new entry each month. */
export const changelog: ChangelogEntry[] = [
  {
    id: "2026-12-platform-update",
    date: "2026-12-24",
    title: "Site refresh, day mode and a faster way to find things",
    summary:
      "A full pass over the website: one centered layout, a day and night switch, new pages and a command palette.",
    items: [
      "Unified centered layout and headings across every home section and subpage",
      "Day and night mode with a toggle in the navbar, saved per browser",
      "New loading intro that says hello in 16 languages and plays once per tab",
      "Ctrl+K site search across projects, resources, docs and case studies",
      "New /partnership, /events, /showcase, /changelog and /stats pages",
      "Live Discord online count next to the join buttons",
      "Light-mode fixes, pause-on-hidden background animations and a branded share image",
    ],
  },
  {
    id: "2026-12-learning-resources",
    date: "2026-12-10",
    title: "Learning resources hub",
    summary:
      "Curated resources across 17 topics with search, difficulty and access badges.",
    items: [
      "500+ hand-picked resources across languages, web, systems, AI, design and more",
      "Search that pulls in every topic as you type",
      "Resources load on demand so the first page stays fast",
    ],
  },
];
