export interface ShowcaseProject {
  id: string;
  title: string;
  author: string;
  description: string;
  /** Screenshot or cover image URL. */
  image?: string;
  /** Live demo or project page. */
  demo?: string;
  /** Source code link. */
  github?: string;
  /** Discord thread or forum post. */
  discordThread?: string;
  tech: string[];
}

/**
 * Member-built projects shown on the home page and on /showcase.
 * Add entries here to feature them.
 */
export const showcaseProjects: ShowcaseProject[] = [];
