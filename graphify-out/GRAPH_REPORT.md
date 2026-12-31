# Graph Report - codeversehub-website (1)  (2026-12-31)

## Corpus Check
- 165 files · ~104,206 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 22 file(s) not represented in the graph (top: .ttf 14, (none) 3, .woff2 2)

## Summary
- 1143 nodes · 2022 edges · 75 communities (72 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1e138bf2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- resources/page.tsx
- JoinOrganizationForm.tsx
- join-organization/route.ts
- Icons.tsx
- faq.md
- pages/[slug]/page.tsx
- github.ts
- join-organization/page.tsx
- appeal-storage.ts
- components.json
- package.json
- content-pages.ts
- contributing.md
- HubFigure.tsx
- compilerOptions
- staff-roles.md
- attributes
- og-image.tsx
- how-to-help.md
- updates
- attributes
- attributes
- attributes
- app/page.tsx
- dependencies
- app/layout.tsx
- case-studies/index.ts
- next
- Changelog
- Writing a Great Question
- body
- Testimonials.tsx
- rules.md
- General Python
- theme.ts
- DotGrid.tsx
- lucide-react
- DevSoundEngine
- events/page.tsx
- FeaturedProjects.tsx
- code-of-conduct.md
- The Codeverse Hub Website
- react
- terms-of-service.md
- changelog/page.tsx
- check-links.mjs
- CommunityStats.tsx
- stats/page.tsx
- resources.md
- Contributing to CodeVerse Hub
- Security Policy
- ContactSection.tsx
- eslint.config.mjs
- clsx
- AGENTS.md
- Ponytail
- hall-of-fame.md
- privacy-policy.md
- OpenSourceJourney.tsx
- scripts
- constants.ts
- TechMarquee.tsx
- join.md
- moderation-guide.md
- security-notice.md
- server-info.md
- acknowledgements.md
- postcss.config.mjs
- Footer
- Hero.tsx
- LoadingScreen.tsx
- GitHubActivity.tsx
- CommunityStats.tsx
- Navbar.tsx
- FAQ.tsx

## God Nodes (most connected - your core abstractions)
1. `next` - 49 edges
2. `lucide-react` - 43 edges
3. `Navbar()` - 38 edges
4. `Footer()` - 36 edges
5. `react` - 36 edges
6. `ShinyText()` - 33 edges
7. `POST()` - 22 edges
8. `LINKS` - 22 edges
9. `getRepos()` - 20 edges
10. `category()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `AboutPage()` --calls--> `getRepos()`  [EXTRACTED]
  src/app/about/page.tsx → src/lib/github.ts
- `GET()` --calls--> `getRepos()`  [EXTRACTED]
  src/app/api/search/route.ts → src/lib/github.ts
- `StatsPage()` --calls--> `getRepos()`  [EXTRACTED]
  src/app/stats/page.tsx → src/lib/github.ts
- `StatsPage()` --calls--> `getMergedPRs()`  [EXTRACTED]
  src/app/stats/page.tsx → src/lib/github.ts
- `ResourceCardProps` --references--> `Resource`  [EXTRACTED]
  src/app/resources/page.tsx → src/lib/resources/types.ts

## Import Cycles
- None detected.

## Communities (75 total, 3 thin omitted)

### Community 0 - "resources/page.tsx"
Cohesion: 0.09
Nodes (36): BadgePill(), badgeStyles, categoryIcons, categoryLabels, categoryLoaders, logos, MetaPill(), ResourceCard() (+28 more)

### Community 1 - "JoinOrganizationForm.tsx"
Cohesion: 0.11
Nodes (26): ACTIVITY_OPTIONS, CONTRIBUTION_OPTIONS, DiscordMemberStatus, EXPERIENCE_OPTIONS, FieldError(), FormErrors, FormState, GithubLookupStatus (+18 more)

### Community 2 - "join-organization/route.ts"
Cohesion: 0.05
Nodes (67): GET(), getClientIp(), hitCounts, isThrottled(), isValidGitHubUsername(), buildField(), Field, fitFieldsToBudget() (+59 more)

### Community 3 - "Icons.tsx"
Cohesion: 0.06
Nodes (3): base, IconComponent, IconProps

### Community 4 - "faq.md"
Cohesion: 0.06
Nodes (31): 1. Joining & Getting Started, 2. Contributing to Open Source, 3. Maintainership & Ownership, 4. The Discord, 5. Bots & Commands, 6. Events, Contests & Projects, 7. Asking for Help, 8. Safety, Rules & Moderation (+23 more)

### Community 5 - "pages/[slug]/page.tsx"
Cohesion: 0.21
Nodes (10): remark-gfm@^4.0.1, remark-gfm, contentDirectory, extractToc(), generateMetadata(), getPageContent(), PageProps, TocItem (+2 more)

### Community 6 - "github.ts"
Cohesion: 0.08
Nodes (49): GET(), revalidate, GET(), revalidate, GET(), revalidate, escapeXml(), GET() (+41 more)

### Community 7 - "join-organization/page.tsx"
Cohesion: 0.26
Nodes (11): EventsPage(), highlights, JoinOrganizationPage(), metadata, PartnershipPage(), ResourcesPage(), ShowcasePage(), Navbar() (+3 more)

### Community 8 - "appeal-storage.ts"
Cohesion: 0.18
Nodes (21): containsSpamPatterns(), getClientIp(), isValidDiscordId(), normalizeOptionalString(), POST(), truncate(), verifyTurnstile(), AppealRecord (+13 more)

### Community 9 - "components.json"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 10 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, shadcn@^4.23.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^26, @types/react@^19, @types/react-dom@^19, typescript@^7 (+10 more)

### Community 11 - "content-pages.ts"
Cohesion: 0.16
Nodes (9): gray-matter@^4.0.3, gray-matter, DocSidebar(), DocSidebarProps, TocItem, contentDirectory, ContentPageMeta, ContentPageNavItem (+1 more)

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

### Community 17 - "og-image.tsx"
Cohesion: 0.22
Nodes (13): alt, contentType, OpenGraphImage(), size, alt, contentType, size, TwitterImage() (+5 more)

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

### Community 23 - "app/page.tsx"
Cohesion: 0.29
Nodes (9): Home(), CinemaBand(), CommunityPartners(), CommunityShowcase(), Contributors(), rankedContributors, FAQ(), FeaturedProjects() (+1 more)

### Community 24 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, @formspree/react@^3.0.0, geist@^1.10.0, gsap@^3.15.1, lucide-react@^0.563.0, next@^16.5.1, react@19.3.1, react-dom@19.3.1 (+8 more)

### Community 25 - "app/layout.tsx"
Cohesion: 0.17
Nodes (11): geist, geistPixel, jetbrainsMono, metadata, RootLayout(), spaceGrotesk, viewport, Analytics() (+3 more)

### Community 26 - "case-studies/index.ts"
Cohesion: 0.11
Nodes (27): dynamic, GET(), SearchItem, sitePages, trim(), ArchitectureBlock(), CaseStudyPage(), ChallengePair() (+19 more)

### Community 27 - "next"
Cohesion: 0.21
Nodes (6): nextConfig, next, CaseStudiesIndex(), metadata, CaseStudyCard(), SearchItem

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

### Community 34 - "theme.ts"
Cohesion: 0.20
Nodes (13): ThemeToggle(), toggle(), applyTheme(), DocumentWithViewTransition, getThemeServerSnapshot(), getThemeSnapshot(), listeners, setTheme() (+5 more)

### Community 35 - "DotGrid.tsx"
Cohesion: 0.23
Nodes (11): Dot, DotGrid(), DotGridProps, hexToRgb(), PointerState, throttle(), BlueprintDecorations(), CursorSpotlight() (+3 more)

### Community 36 - "lucide-react"
Cohesion: 0.22
Nodes (8): lucide-react, metadata, metadata, ShinyTextProps, Partner, partners, ShowcaseProject, showcaseProjects

### Community 38 - "events/page.tsx"
Cohesion: 0.27
Nodes (9): EventCard(), formatDate(), formats, formatTime(), metadata, CommunityEvent, EventKind, events (+1 more)

### Community 39 - "FeaturedProjects.tsx"
Cohesion: 0.16
Nodes (14): Carousel(), go(), CarouselProps, jumpTo(), Difficulty, difficultyColor, FallbackRepos, langColor() (+6 more)

### Community 40 - "code-of-conduct.md"
Cohesion: 0.20
Nodes (9): Acknowledgment, Appeals Process, Consequences of Unacceptable Behavior, Expected Behavior, Moderation Policy, Our Goal, Reporting Violations, Scope (+1 more)

### Community 41 - "The Codeverse Hub Website"
Cohesion: 0.20
Nodes (9): Build, Deployment, Environment Variables, Features, Getting Started, License, Pages, Tech Stack (+1 more)

### Community 42 - "react"
Cohesion: 0.17
Nodes (8): motion@^15.0.3, motion, react, metadata, GradientTextProps, CinemaBandProps, HEAT_CELLS, WORKFLOW_COMMITS

### Community 43 - "terms-of-service.md"
Cohesion: 0.22
Nodes (8): 1. The Basics, 2. Acceptable Use, 3. Content You Post, 4. Our Projects & This Website, 5. Moderation & Enforcement, 6. Privacy, 7. Changes to These Terms, 8. Contact

### Community 44 - "changelog/page.tsx"
Cohesion: 0.38
Nodes (5): ChangelogPage(), formatDate(), metadata, changelog, ChangelogEntry

### Community 45 - "check-links.mjs"
Cohesion: 0.15
Nodes (15): args, base, baseArg, check(), checkExternal, checkExternalUrls(), checkInternal(), collectSourceUrls() (+7 more)

### Community 46 - "CommunityStats.tsx"
Cohesion: 0.24
Nodes (10): StatCard, CommunityContributor, CommunityRelease, CommunityRepoFeedItem, CommunitySnapshot, CommunityStats, CommunityUpdatedRepo, GitHubIssue (+2 more)

### Community 47 - "stats/page.tsx"
Cohesion: 0.36
Nodes (7): Bars(), dynamic, languageColors, metadata, monthKey(), monthLabel(), StatsPage()

### Community 48 - "resources.md"
Cohesion: 0.29
Nodes (6): Data Science & Machine Learning, General & Beginner Friendly, Interactive Learning, Intermediate & Advanced, Tools & Editors, Video Tutorials

### Community 49 - "Contributing to CodeVerse Hub"
Cohesion: 0.29
Nodes (6): Code Style, Commit & PR Guidelines, Community & Support, Contributing to CodeVerse Hub, Quick Start, What to Work On

### Community 50 - "Security Policy"
Cohesion: 0.29
Nodes (6): Disclosure Policy, Out of Scope, Reporting a Vulnerability, Security Policy, Supported Projects, Thank You

### Community 51 - "ContactSection.tsx"
Cohesion: 0.18
Nodes (11): ContactSection(), FormErrors, socialLinks, validateForm(), MAP_MARKERS, MapMarker, WORLD_MAP_COLS, WORLD_MAP_MASK (+3 more)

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

### Community 58 - "OpenSourceJourney.tsx"
Cohesion: 0.33
Nodes (6): FlowCard(), flowRows, journey, JourneyStep, OpenSourceJourney(), principles

### Community 59 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, check:links, dev, lint, start

### Community 60 - "constants.ts"
Cohesion: 0.12
Nodes (14): AboutPage(), journey, metadata, philosophy, revalidate, DiscordPresence(), WidgetData, areas (+6 more)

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

### Community 68 - "Footer"
Cohesion: 0.12
Nodes (18): BanAppealPage(), SubmitState, Window, ContributingPage(), metadata, steps, tips, metadata (+10 more)

### Community 69 - "Hero.tsx"
Cohesion: 0.20
Nodes (9): DiffLine, DiffSample, diffSamples, disciplines, fallbackRepos, langDots, LiveRepo, Listener (+1 more)

### Community 70 - "LoadingScreen.tsx"
Cohesion: 0.38
Nodes (6): Greeting, GREETINGS, LoadingScreen(), markIntroSeen(), shouldSkipIntro(), Stage

### Community 71 - "GitHubActivity.tsx"
Cohesion: 0.52
Nodes (6): buildFeeds(), Feed, FeedPanel(), GitHubActivity(), repoNameFromUrl(), timeAgo()

### Community 72 - "CommunityStats.tsx"
Cohesion: 0.29
Nodes (8): CommunityPillars(), features, CommunityStats(), statCards, CountUp(), SpotlightCard(), useSpotlight(), fetchCommunitySnapshot()

### Community 73 - "Navbar.tsx"
Cohesion: 0.18
Nodes (8): ContributorData, maintainers, metadata, revalidate, DiscordIcon(), moreLinks, navLinks, SoundToggle()

### Community 74 - "FAQ.tsx"
Cohesion: 0.40
Nodes (3): faqCategories, FaqCategory, FaqQuestion

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `resources/page.tsx`, `JoinOrganizationForm.tsx`, `join-organization/route.ts`, `pages/[slug]/page.tsx`, `github.ts`, `join-organization/page.tsx`, `appeal-storage.ts`, `package.json`, `content-pages.ts`, `og-image.tsx`, `app/page.tsx`, `dependencies`, `app/layout.tsx`, `case-studies/index.ts`, `Testimonials.tsx`, `lucide-react`, `events/page.tsx`, `FeaturedProjects.tsx`, `react`, `changelog/page.tsx`, `stats/page.tsx`, `OpenSourceJourney.tsx`, `constants.ts`, `Footer`, `Hero.tsx`, `GitHubActivity.tsx`, `CommunityStats.tsx`, `Navbar.tsx`, `FAQ.tsx`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Should `resources/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09376890502117362 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `resources/page.tsx`, `JoinOrganizationForm.tsx`, `Icons.tsx`, `join-organization/page.tsx`, `package.json`, `content-pages.ts`, `HubFigure.tsx`, `app/page.tsx`, `dependencies`, `app/layout.tsx`, `case-studies/index.ts`, `next`, `Testimonials.tsx`, `theme.ts`, `DotGrid.tsx`, `lucide-react`, `FeaturedProjects.tsx`, `ContactSection.tsx`, `constants.ts`, `Footer`, `Hero.tsx`, `LoadingScreen.tsx`, `GitHubActivity.tsx`, `CommunityStats.tsx`, `Navbar.tsx`, `FAQ.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `JoinOrganizationForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `resources/page.tsx`, `JoinOrganizationForm.tsx`, `pages/[slug]/page.tsx`, `github.ts`, `join-organization/page.tsx`, `package.json`, `content-pages.ts`, `dependencies`, `case-studies/index.ts`, `next`, `Testimonials.tsx`, `events/page.tsx`, `FeaturedProjects.tsx`, `react`, `changelog/page.tsx`, `stats/page.tsx`, `ContactSection.tsx`, `OpenSourceJourney.tsx`, `constants.ts`, `Footer`, `Hero.tsx`, `GitHubActivity.tsx`, `CommunityStats.tsx`, `Navbar.tsx`, `FAQ.tsx`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `join-organization/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.054414414414414414 - nodes in this community are weakly interconnected._
- **Should `Icons.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._