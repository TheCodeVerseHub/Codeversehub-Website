import { NextResponse } from "next/server";
import { getAllContentPages } from "@/lib/content-pages";
import { getCaseStudies } from "@/lib/case-studies";
import { getRepos } from "@/lib/github";
import { resourceCategories } from "@/lib/resources";

export const dynamic = "force-dynamic";

export interface SearchItem {
  id: string;
  title: string;
  description: string;
  href: string;
  group: "Site" | "Docs" | "Case Studies" | "Projects" | "Resources";
  tag?: string;
  external?: boolean;
}

const trim = (text: string | null | undefined, max = 150) => {
  const value = (text ?? "").replace(/\s+/g, " ").trim();
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
};

const sitePages: SearchItem[] = [
  { id: "site-home", title: "Home", description: "Start page of The CodeVerse Hub", href: "/", group: "Site" },
  { id: "site-about", title: "About", description: "Why The CodeVerse Hub exists and what we believe", href: "/about", group: "Site" },
  { id: "site-projects", title: "Projects", description: "Open-source repos from the organization", href: "/projects", group: "Site" },
  { id: "site-contributing", title: "Contribution Guide", description: "How to open your first pull request", href: "/contributing", group: "Site" },
  { id: "site-case-studies", title: "Case Studies", description: "Deep dives into flagship projects", href: "/case-studies", group: "Site" },
  { id: "site-resources", title: "Learning Resources", description: "500+ curated developer resources", href: "/resources", group: "Site" },
  { id: "site-team", title: "Team & Contributors", description: "Maintainers and contributors", href: "/team", group: "Site" },
  { id: "site-join-org", title: "Join GitHub Organization", description: "Apply to contribute as an org member", href: "/join-organization", group: "Site" },
  { id: "site-events", title: "Events & Workshops", description: "Upcoming community sessions", href: "/events", group: "Site" },
  { id: "site-showcase", title: "Community Showcase", description: "Projects built by members", href: "/showcase", group: "Site" },
  { id: "site-changelog", title: "Changelog", description: "What the org shipped each month", href: "/changelog", group: "Site" },
  { id: "site-stats", title: "Open-source Stats", description: "Stars, languages and merged PRs", href: "/stats", group: "Site" },
  { id: "site-partnership", title: "Partnerships", description: "Work with The CodeVerse Hub", href: "/partnership", group: "Site" },
  { id: "site-pages", title: "All Pages", description: "Server guides and documentation", href: "/pages", group: "Site" },
  { id: "site-ban-appeal", title: "Ban Appeal", description: "Appeal a server ban", href: "/ban-appeal", group: "Site" },
];

export async function GET() {
  const items: SearchItem[] = [...sitePages];

  try {
    for (const page of getAllContentPages()) {
      items.push({
        id: `doc-${page.slug}`,
        title: page.title,
        description: trim(page.description),
        href: `/pages/${page.slug}`,
        group: "Docs",
      });
    }
  } catch {}

  try {
    for (const study of getCaseStudies()) {
      items.push({
        id: `cs-${study.slug}`,
        title: study.title,
        description: trim(study.description),
        href: `/case-studies/${study.slug}`,
        group: "Case Studies",
        tag: study.category,
      });
    }
  } catch {}

  try {
    for (const category of resourceCategories) {
      for (const sub of category.subcategories) {
        for (const resource of sub.resources) {
          items.push({
            id: `res-${resource.url}`,
            title: resource.title,
            description: trim(resource.description, 120),
            href: resource.url,
            group: "Resources",
            tag: category.label,
            external: true,
          });
        }
      }
    }
  } catch {}

  try {
    for (const repo of await getRepos()) {
      items.push({
        id: `repo-${repo.name}`,
        title: repo.name,
        description: trim(repo.description, 120) || "Open-source project",
        href: repo.html_url,
        group: "Projects",
        tag: repo.language ?? "Repository",
        external: true,
      });
    }
  } catch {}

  return NextResponse.json({ items, generatedAt: new Date().toISOString() });
}
