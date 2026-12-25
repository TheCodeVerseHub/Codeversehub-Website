# Graph Report - site  (2026-12-25)

## Corpus Check
- 159 files · ~97,563 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: .ttf 14, (none) 3, .woff2 2)

## Summary
- 1105 nodes · 1928 edges · 67 communities (65 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dbc98b7e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- resources/page.tsx
- JoinOrganizationForm.tsx
- join-organization/route.ts
- Icons.tsx
- faq.md
- Navbar
- github.ts
- Footer
- appeal-storage.ts
- components.json
- package.json
- case-studies/index.ts
- contributing.md
- HubFigure.tsx
- compilerOptions
- staff-roles.md
- attributes
- app/page.tsx
- how-to-help.md
- updates
- attributes
- attributes
- attributes
- team/page.tsx
- dependencies
- app/layout.tsx
- og-image.tsx
- next
- Changelog
- Writing a Great Question
- body
- Testimonials.tsx
- rules.md
- General Python
- pages/[slug]/page.tsx
- Hero.tsx
- about/page.tsx
- join-organization/page.tsx
- events/page.tsx
- FeaturedProjects.tsx
- code-of-conduct.md
- The Codeverse Hub Website
- CommunityStats.tsx
- terms-of-service.md
- changelog/page.tsx
- check-links.mjs
- GitHubActivity.tsx
- ContactSection.tsx
- resources.md
- Contributing to CodeVerse Hub
- Security Policy
- motion
- eslint.config.mjs
- clsx
- AGENTS.md
- Ponytail
- hall-of-fame.md
- privacy-policy.md
- scripts
- FAQ.tsx
- TechMarquee.tsx
- join.md
- moderation-guide.md
- security-notice.md
- server-info.md
- acknowledgements.md
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `next` - 49 edges
2. `lucide-react` - 40 edges
3. `Navbar()` - 37 edges
4. `Footer()` - 36 edges
5. `ShinyText()` - 35 edges
6. `react` - 33 edges
7. `POST()` - 22 edges
8. `getRepos()` - 20 edges
9. `category()` - 18 edges
10. `subcategory()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `ContributingPage()` --calls--> `Footer()`  [EXTRACTED]
  src/app/contributing/page.tsx → src/components/Footer.tsx
- `ResourceCardProps` --references--> `Resource`  [EXTRACTED]
  src/app/resources/page.tsx → src/lib/resources/types.ts
- `SearchItem` --references--> `Resource`  [EXTRACTED]
  src/app/resources/page.tsx → src/lib/resources/types.ts
- `StatCard` --references--> `CommunitySnapshot`  [EXTRACTED]
  src/components/home/CommunityStats.tsx → src/lib/community.ts
- `AnalysisInput` --references--> `GitHubProfile`  [EXTRACTED]
  src/lib/application-analysis.ts → src/lib/github-profile.ts

## Import Cycles
- None detected.

## Communities (67 total, 2 thin omitted)

### Community 0 - "resources/page.tsx"
Cohesion: 0.09
Nodes (37): BadgePill(), badgeStyles, categoryIcons, categoryLabels, categoryLoaders, logos, MetaPill(), ResourceCard() (+29 more)

### Community 1 - "JoinOrganizationForm.tsx"
Cohesion: 0.06
Nodes (52): GET(), getClientIp(), hitCounts, isThrottled(), isValidGitHubUsername(), ACTIVITY_OPTIONS, CONTRIBUTION_OPTIONS, DiscordMemberStatus (+44 more)

### Community 2 - "join-organization/route.ts"
Cohesion: 0.09
Nodes (41): buildField(), Field, fitFieldsToBudget(), getClientIp(), isAllowedOrigin(), isValidDiscordId(), isValidEmail(), isValidGitHubUsername() (+33 more)

### Community 3 - "Icons.tsx"
Cohesion: 0.06
Nodes (3): base, IconComponent, IconProps

### Community 4 - "faq.md"
Cohesion: 0.06
Nodes (31): 1. Joining & Getting Started, 2. Contributing to Open Source, 3. Maintainership & Ownership, 4. The Discord, 5. Bots & Commands, 6. Events, Contests & Projects, 7. Asking for Help, 8. Safety, Rules & Moderation (+23 more)

### Community 5 - "Navbar"
Cohesion: 0.16
Nodes (13): BanAppealPage(), SubmitState, Window, ContributingPage(), metadata, steps, tips, metadata (+5 more)

### Community 6 - "github.ts"
Cohesion: 0.08
Nodes (45): AboutPage(), GET(), revalidate, GET(), revalidate, GET(), revalidate, escapeXml() (+37 more)

### Community 7 - "Footer"
Cohesion: 0.20
Nodes (10): metadata, PartnershipPage(), categories, Footer(), FooterLink, LinkCategory, LinkList(), socialLinks (+2 more)

### Community 8 - "appeal-storage.ts"
Cohesion: 0.17
Nodes (21): containsSpamPatterns(), getClientIp(), isValidDiscordId(), normalizeOptionalString(), POST(), truncate(), verifyTurnstile(), AppealRecord (+13 more)

### Community 9 - "components.json"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 10 - "package.json"
Cohesion: 0.13
Nodes (20): devDependencies, @netlify/plugin-nextjs@^5.16.8, shadcn@^4.23.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^26, @types/react@^19, @types/react-dom@^19 (+12 more)

### Community 11 - "case-studies/index.ts"
Cohesion: 0.08
Nodes (36): dynamic, GET(), SearchItem, sitePages, trim(), ArchitectureBlock(), CaseStudyPage(), ChallengePair() (+28 more)

### Community 12 - "contributing.md"
Cohesion: 0.10
Nodes (19): 1. Find something to work on, 2. Fork and clone, 3. Set up the upstream remote, 4. Install dependencies, 5. Create a branch, Code of Conduct, Code Style, Commit Convention (+11 more)

### Community 13 - "HubFigure.tsx"
Cohesion: 0.16
Nodes (15): botEyes, boxPaths(), distroRing, hub, HubFigure(), hubSeams, hubTopCenter, iso() (+7 more)

### Community 14 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 15 - "staff-roles.md"
Cohesion: 0.11
Nodes (17): Additional Staff Roles, Admins, Community Manager, Community Team, Community & Technical Branch, Entry Level, Executive Branch, Head Admin (+9 more)

### Community 16 - "attributes"
Cohesion: 0.11
Nodes (17): description, label, options, placeholder, render, value, body, attributes (+9 more)

### Community 17 - "app/page.tsx"
Cohesion: 0.18
Nodes (16): Home(), CommunityPartners(), CommunityPillars(), CommunityShowcase(), Contributors(), rankedContributors, DiscordSection(), FAQ() (+8 more)

### Community 18 - "how-to-help.md"
Cohesion: 0.12
Nodes (16): 1. Understand the real problem, 2. Start from what they know, 3. Show, don't just tell, 4. Be honest about your limits, Be kind to beginners, Before You Start Helping, Don't farm clout, How to Give a Helpful Answer (+8 more)

### Community 19 - "updates"
Cohesion: 0.12
Nodes (16): prefix, dependency-type, dev-dependencies, day, interval, time, timezone, updates (+8 more)

### Community 20 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, value, body, attributes, id (+8 more)

### Community 21 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, value, body, attributes, id (+8 more)

### Community 22 - "attributes"
Cohesion: 0.12
Nodes (16): description, label, options, placeholder, value, body, attributes, id (+8 more)

### Community 23 - "team/page.tsx"
Cohesion: 0.40
Nodes (4): ContributorData, maintainers, metadata, revalidate

### Community 24 - "dependencies"
Cohesion: 0.11
Nodes (18): dependencies, @formspree/react@^3.0.0, geist@^1.10.0, gsap@^3.15.1, lucide-react@^0.563.0, next@^16.5.1, react@19.3.1, react-dom@19.3.1 (+10 more)

### Community 25 - "app/layout.tsx"
Cohesion: 0.10
Nodes (18): geist, geistPixel, jetbrainsMono, metadata, RootLayout(), spaceGrotesk, viewport, Analytics() (+10 more)

### Community 26 - "og-image.tsx"
Cohesion: 0.22
Nodes (13): alt, contentType, OpenGraphImage(), size, alt, contentType, size, TwitterImage() (+5 more)

### Community 27 - "next"
Cohesion: 0.22
Nodes (6): nextConfig, lucide-react, next, CaseStudiesIndex(), metadata, CaseStudyCard()

### Community 28 - "Changelog"
Cohesion: 0.14
Nodes (13): [0.1.0] 2025-11-XX, [0.2.0] 2025-12-XX, [0.3.0] 2026-02-XX, Added, Added, Added, Added, Changed (+5 more)

### Community 29 - "Writing a Great Question"
Cohesion: 0.14
Nodes (13): Check before posting, Closing Resolved Posts, Further Reading, Help others reproduce the problem, How to Ask a Good Question, Include relevant tags, Introduce the problem before you post any code, Pretend you're talking to a busy colleague (+5 more)

### Community 30 - "body"
Cohesion: 0.14
Nodes (13): description, label, placeholder, value, body, attributes, id, type (+5 more)

### Community 31 - "Testimonials.tsx"
Cohesion: 0.19
Nodes (12): TestimonialForm(), createPlaceholderAvatar(), hashString(), TestimonialEntry, TestimonialPlatform, testimonials, testimonialSourceLinks, platformStyles() (+4 more)

### Community 32 - "rules.md"
Cohesion: 0.15
Nodes (12): Follow Discord Terms & Guidelines, No Advertising, No NSFW, Gore, or Shock Content, No Politics or Religious Debates, No Raids, Doxxing, or Swatting, No Rule Loopholes Use Common Sense, No Scams, Malware, or Malicious Links, No Sharing Personal Information (+4 more)

### Community 33 - "General Python"
Cohesion: 0.15
Nodes (12): args-kwargs, async-await, codeblock, cogs, Common Pitfalls, Discord.py / Nextcord, General Python, intents (+4 more)

### Community 34 - "pages/[slug]/page.tsx"
Cohesion: 0.11
Nodes (22): gray-matter@^4.0.3, gray-matter, metadata, PagesIndex(), DocSidebar(), DocSidebarProps, TocItem, contentDirectory (+14 more)

### Community 35 - "Hero.tsx"
Cohesion: 0.12
Nodes (23): DiscordPresence(), Dot, DotGrid(), DotGridProps, hexToRgb(), PointerState, throttle(), BlueprintDecorations() (+15 more)

### Community 36 - "about/page.tsx"
Cohesion: 0.16
Nodes (11): journey, metadata, philosophy, revalidate, WidgetData, areas, audiences, COMMUNITY (+3 more)

### Community 37 - "join-organization/page.tsx"
Cohesion: 0.38
Nodes (5): highlights, JoinOrganizationPage(), metadata, ScrollReveal(), ScrollRevealProps

### Community 38 - "events/page.tsx"
Cohesion: 0.26
Nodes (10): EventCard(), EventsPage(), formatDate(), formats, formatTime(), metadata, CommunityEvent, EventKind (+2 more)

### Community 39 - "FeaturedProjects.tsx"
Cohesion: 0.16
Nodes (14): Carousel(), go(), CarouselProps, jumpTo(), Difficulty, difficultyColor, FallbackRepos, langColor() (+6 more)

### Community 40 - "code-of-conduct.md"
Cohesion: 0.20
Nodes (9): Acknowledgment, Appeals Process, Consequences of Unacceptable Behavior, Expected Behavior, Moderation Policy, Our Goal, Reporting Violations, Scope (+1 more)

### Community 41 - "The Codeverse Hub Website"
Cohesion: 0.20
Nodes (9): Build, Deployment, Environment Variables, Features, Getting Started, License, Pages, Tech Stack (+1 more)

### Community 42 - "CommunityStats.tsx"
Cohesion: 0.22
Nodes (8): react, metadata, features, CommunityStats(), statCards, CountUp(), SpotlightCard(), useSpotlight()

### Community 43 - "terms-of-service.md"
Cohesion: 0.22
Nodes (8): 1. The Basics, 2. Acceptable Use, 3. Content You Post, 4. Our Projects & This Website, 5. Moderation & Enforcement, 6. Privacy, 7. Changes to These Terms, 8. Contact

### Community 44 - "changelog/page.tsx"
Cohesion: 0.19
Nodes (8): ChangelogPage(), formatDate(), metadata, ShinyTextProps, changelog, ChangelogEntry, ShowcaseProject, showcaseProjects

### Community 45 - "check-links.mjs"
Cohesion: 0.15
Nodes (15): args, base, baseArg, check(), checkExternal, checkExternalUrls(), checkInternal(), collectSourceUrls() (+7 more)

### Community 46 - "GitHubActivity.tsx"
Cohesion: 0.17
Nodes (17): StatCard, buildFeeds(), Feed, FeedPanel(), GitHubActivity(), repoNameFromUrl(), timeAgo(), CommunityContributor (+9 more)

### Community 47 - "ContactSection.tsx"
Cohesion: 0.18
Nodes (11): ContactSection(), FormErrors, socialLinks, validateForm(), MAP_MARKERS, MapMarker, WORLD_MAP_COLS, WORLD_MAP_MASK (+3 more)

### Community 48 - "resources.md"
Cohesion: 0.29
Nodes (6): Data Science & Machine Learning, General & Beginner Friendly, Interactive Learning, Intermediate & Advanced, Tools & Editors, Video Tutorials

### Community 49 - "Contributing to CodeVerse Hub"
Cohesion: 0.29
Nodes (6): Code Style, Commit & PR Guidelines, Community & Support, Contributing to CodeVerse Hub, Quick Start, What to Work On

### Community 50 - "Security Policy"
Cohesion: 0.29
Nodes (6): Disclosure Policy, Out of Scope, Reporting a Vulnerability, Security Policy, Supported Projects, Thank You

### Community 51 - "motion"
Cohesion: 0.40
Nodes (3): motion@^14.14.0, motion, GradientTextProps

### Community 52 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 53 - "clsx"
Cohesion: 0.33
Nodes (4): clsx@^2.1.1, tailwind-merge@^3.7.3, clsx, tailwind-merge

### Community 54 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): Commit and stage rule (mandatory), Graphify (code graph), Next.js upgrade reminders, This is NOT the Next.js you know

### Community 55 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 56 - "hall-of-fame.md"
Cohesion: 0.40
Nodes (4): Banner & Visuals, Everyone Who Helps, Server Boosters, Website Contributors

### Community 57 - "privacy-policy.md"
Cohesion: 0.40
Nodes (4): Assurance on Processing, Contact, What Data Do We Store?, Your Rights

### Community 59 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, check:links, dev, lint, start

### Community 60 - "FAQ.tsx"
Cohesion: 0.50
Nodes (3): faqCategories, FaqCategory, FaqQuestion

### Community 61 - "TechMarquee.tsx"
Cohesion: 0.50
Nodes (4): MarqueeTrack(), TechMarquee(), techRow1, techRow2

### Community 62 - "join.md"
Cohesion: 0.50
Nodes (3): How to Join, What to Do First, Why Join?

### Community 63 - "moderation-guide.md"
Cohesion: 0.50
Nodes (3): Appeals Process, Handling Reports, Reporting Violations

### Community 64 - "security-notice.md"
Cohesion: 0.50
Nodes (3): Reporting a Vulnerability, Response, Scope

### Community 65 - "server-info.md"
Cohesion: 0.50
Nodes (3): Bots, Community Roles, Staff Roles

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `resources/page.tsx`, `JoinOrganizationForm.tsx`, `join-organization/route.ts`, `Navbar`, `github.ts`, `Footer`, `appeal-storage.ts`, `package.json`, `case-studies/index.ts`, `app/page.tsx`, `team/page.tsx`, `dependencies`, `app/layout.tsx`, `og-image.tsx`, `Testimonials.tsx`, `pages/[slug]/page.tsx`, `Hero.tsx`, `about/page.tsx`, `join-organization/page.tsx`, `events/page.tsx`, `FeaturedProjects.tsx`, `CommunityStats.tsx`, `changelog/page.tsx`, `GitHubActivity.tsx`, `FAQ.tsx`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Should `resources/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09175920514319112 - nodes in this community are weakly interconnected._
- **Why does `react` connect `CommunityStats.tsx` to `resources/page.tsx`, `JoinOrganizationForm.tsx`, `Icons.tsx`, `Navbar`, `package.json`, `case-studies/index.ts`, `HubFigure.tsx`, `app/page.tsx`, `dependencies`, `app/layout.tsx`, `Testimonials.tsx`, `pages/[slug]/page.tsx`, `Hero.tsx`, `about/page.tsx`, `join-organization/page.tsx`, `FeaturedProjects.tsx`, `changelog/page.tsx`, `GitHubActivity.tsx`, `ContactSection.tsx`, `motion`, `FAQ.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `JoinOrganizationForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06038961038961039 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `next` to `resources/page.tsx`, `JoinOrganizationForm.tsx`, `Navbar`, `github.ts`, `Footer`, `package.json`, `case-studies/index.ts`, `app/page.tsx`, `team/page.tsx`, `dependencies`, `app/layout.tsx`, `Testimonials.tsx`, `pages/[slug]/page.tsx`, `Hero.tsx`, `about/page.tsx`, `join-organization/page.tsx`, `events/page.tsx`, `FeaturedProjects.tsx`, `CommunityStats.tsx`, `changelog/page.tsx`, `GitHubActivity.tsx`, `ContactSection.tsx`, `FAQ.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `join-organization/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08985507246376812 - nodes in this community are weakly interconnected._
- **Should `Icons.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._