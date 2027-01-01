# Graph Report - site  (2027-01-01)

## Corpus Check
- 164 files · ~102,222 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 20 file(s) not represented in the graph (top: .ttf 12, (none) 3, .woff2 2)

## Summary
- 1177 nodes · 2108 edges · 65 communities (62 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.79)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8dea4866`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- resources/page.tsx
- JoinOrganizationForm.tsx
- join-organization/route.ts
- with
- faq.md
- issue-triage.mjs
- github.ts
- FeaturedProjects.tsx
- appeal-storage.ts
- components.json
- package.json
- app/page.tsx
- contributing.md
- ci.yml
- compilerOptions
- staff-roles.md
- attributes
- BanAppealForm.tsx
- how-to-help.md
- updates
- attributes
- attributes
- attributes
- theme.ts
- dependencies
- app/layout.tsx
- next
- lucide-react
- Changelog
- Writing a Great Question
- body
- Testimonials.tsx
- rules.md
- General Python
- join-organization/page.tsx
- DotGrid.tsx
- og-image.tsx
- og-image.tsx
- events/page.tsx
- case-studies/index.ts
- code-of-conduct.md
- The Codeverse Hub Website
- next
- terms-of-service.md
- testimonials-data.ts
- check-links.mjs
- GitHubActivity.tsx
- eslint.config.mjs
- resources.md
- Contributing to CodeVerse Hub
- Security Policy
- clsx
- AGENTS.md
- hall-of-fame.md
- privacy-policy.md
- world-map-data.ts
- scripts
- pull_request_template.md
- join.md
- moderation-guide.md
- security-notice.md
- server-info.md
- acknowledgements.md
- postcss.config.mjs
- Navbar

## God Nodes (most connected - your core abstractions)
1. `next` - 51 edges
2. `lucide-react` - 43 edges
3. `Navbar()` - 38 edges
4. `Footer()` - 36 edges
5. `ShinyText()` - 33 edges
6. `react` - 33 edges
7. `POST()` - 22 edges
8. `LINKS` - 22 edges
9. `getRepos()` - 19 edges
10. `category()` - 18 edges

## Surprising Connections (you probably didn't know these)
- `ThemeToggle()` --calls--> `useTheme()`  [EXTRACTED]
  src/components/ThemeToggle.tsx → src/lib/theme.ts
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

## Communities (65 total, 3 thin omitted)

### Community 0 - "resources/page.tsx"
Cohesion: 0.09
Nodes (36): BadgePill(), badgeStyles, categoryIcons, categoryLabels, categoryLoaders, logos, MetaPill(), ResourceCard() (+28 more)

### Community 1 - "JoinOrganizationForm.tsx"
Cohesion: 0.11
Nodes (26): ACTIVITY_OPTIONS, CONTRIBUTION_OPTIONS, DiscordMemberStatus, EXPERIENCE_OPTIONS, FieldError(), FormErrors, FormState, GithubLookupStatus (+18 more)

### Community 2 - "join-organization/route.ts"
Cohesion: 0.05
Nodes (67): GET(), getClientIp(), hitCounts, isThrottled(), isValidGitHubUsername(), buildField(), Field, fitFieldsToBudget() (+59 more)

### Community 3 - "with"
Cohesion: 0.04
Nodes (45): concurrency, cancel-in-progress, group, GH_TOKEN, HAS_APP_CREDENTIALS, PROJECT_NUMBER, PROJECT_OWNER, PROJECT_TITLE (+37 more)

### Community 4 - "faq.md"
Cohesion: 0.06
Nodes (31): 1. Joining & Getting Started, 2. Contributing to Open Source, 3. Maintainership & Ownership, 4. The Discord, 5. Bots & Commands, 6. Events, Contests & Projects, 7. Asking for Help, 8. Safety, Rules & Moderation (+23 more)

### Community 5 - "issue-triage.mjs"
Cohesion: 0.16
Nodes (23): desiredStatus(), fetchOwnerProjects(), fetchProjectByNumber(), getLinkedIssueNumbers(), graphqlFetch(), handleIssueEvent(), handlePullRequestEvent(), handleWorkflowDispatch() (+15 more)

### Community 6 - "github.ts"
Cohesion: 0.07
Nodes (57): GET(), revalidate, GET(), revalidate, GET(), revalidate, GET(), revalidate (+49 more)

### Community 7 - "FeaturedProjects.tsx"
Cohesion: 0.16
Nodes (12): go(), CarouselProps, jumpTo(), Difficulty, difficultyColor, langColor(), languageColors, projectCategories (+4 more)

### Community 8 - "appeal-storage.ts"
Cohesion: 0.18
Nodes (21): containsSpamPatterns(), getClientIp(), isValidDiscordId(), normalizeOptionalString(), POST(), truncate(), verifyTurnstile(), AppealRecord (+13 more)

### Community 9 - "components.json"
Cohesion: 0.10
Nodes (20): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+12 more)

### Community 10 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, shadcn@^4.23.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^26, @types/react@^19, @types/react-dom@^19, typescript@^6.0.3 (+10 more)

### Community 11 - "app/page.tsx"
Cohesion: 0.12
Nodes (27): Home(), Carousel(), DiscordPresence(), CommunityPartners(), CommunityPillars(), features, CommunityShowcase(), CommunityStats() (+19 more)

### Community 12 - "contributing.md"
Cohesion: 0.10
Nodes (19): 1. Find something to work on, 2. Fork and clone, 3. Set up the upstream remote, 4. Install dependencies, 5. Create a branch, Code of Conduct, Code Style, Commit Convention (+11 more)

### Community 13 - "ci.yml"
Cohesion: 0.07
Nodes (26): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, GITHUB_TOKEN (+18 more)

### Community 14 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 15 - "staff-roles.md"
Cohesion: 0.11
Nodes (17): Additional Staff Roles, Admins, Community Manager, Community Team, Community & Technical Branch, Entry Level, Executive Branch, Head Admin (+9 more)

### Community 16 - "attributes"
Cohesion: 0.11
Nodes (17): description, label, options, placeholder, render, value, body, attributes (+9 more)

### Community 17 - "BanAppealForm.tsx"
Cohesion: 0.09
Nodes (26): gray-matter@^4.0.3, gray-matter, dynamic, GET(), SearchItem, sitePages, trim(), DocSidebar() (+18 more)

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

### Community 23 - "theme.ts"
Cohesion: 0.21
Nodes (12): toggle(), applyTheme(), DocumentWithViewTransition, getThemeServerSnapshot(), getThemeSnapshot(), listeners, setTheme(), subscribeTheme() (+4 more)

### Community 24 - "dependencies"
Cohesion: 0.13
Nodes (15): dependencies, geist@^1.10.0, lucide-react@^0.563.0, motion@^15.0.3, next@^16.5.1, react@19.3.1, react-dom@19.3.1, remark@^15.0.1 (+7 more)

### Community 25 - "app/layout.tsx"
Cohesion: 0.13
Nodes (17): geist, geistPixel, jetbrainsMono, metadata, RootLayout(), spaceGrotesk, viewport, Analytics() (+9 more)

### Community 26 - "next"
Cohesion: 0.16
Nodes (7): nextConfig, next, metadata, metadata, rankedContributors, Partner, partners

### Community 27 - "lucide-react"
Cohesion: 0.19
Nodes (9): react, SearchItem, WidgetData, disciplines, langDots, LiveRepo, SoundToggle(), Listener (+1 more)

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
Cohesion: 0.26
Nodes (7): lucide-react, TestimonialForm(), platformStyles(), TestimonialCard(), Testimonials(), InfiniteCarousel(), InfiniteCarouselProps

### Community 32 - "rules.md"
Cohesion: 0.15
Nodes (12): Follow Discord Terms & Guidelines, No Advertising, No NSFW, Gore, or Shock Content, No Politics or Religious Debates, No Raids, Doxxing, or Swatting, No Rule Loopholes Use Common Sense, No Scams, Malware, or Malicious Links, No Sharing Personal Information (+4 more)

### Community 33 - "General Python"
Cohesion: 0.15
Nodes (12): args-kwargs, async-await, codeblock, cogs, Common Pitfalls, Discord.py / Nextcord, General Python, intents (+4 more)

### Community 34 - "join-organization/page.tsx"
Cohesion: 0.33
Nodes (5): motion, highlights, metadata, ScrollReveal(), ScrollRevealProps

### Community 35 - "DotGrid.tsx"
Cohesion: 0.24
Nodes (8): gsap@^3.15.1, gsap, Dot, DotGrid(), DotGridProps, hexToRgb(), PointerState, throttle()

### Community 36 - "og-image.tsx"
Cohesion: 0.22
Nodes (13): alt, contentType, OpenGraphImage(), size, alt, contentType, size, TwitterImage() (+5 more)

### Community 38 - "events/page.tsx"
Cohesion: 0.26
Nodes (10): EventCard(), EventsPage(), formatDate(), formats, formatTime(), metadata, CommunityEvent, EventKind (+2 more)

### Community 39 - "case-studies/index.ts"
Cohesion: 0.10
Nodes (33): CaseStudiesIndex(), metadata, ArchitectureBlock(), CaseStudyPage(), ChallengePair(), generateMetadata(), generateStaticParams(), PageProps (+25 more)

### Community 40 - "code-of-conduct.md"
Cohesion: 0.20
Nodes (9): Acknowledgment, Appeals Process, Consequences of Unacceptable Behavior, Expected Behavior, Moderation Policy, Our Goal, Reporting Violations, Scope (+1 more)

### Community 41 - "The Codeverse Hub Website"
Cohesion: 0.20
Nodes (9): Build, Deployment, Environment Variables, Features, Getting Started, License, Pages, Tech Stack (+1 more)

### Community 42 - "next"
Cohesion: 0.13
Nodes (10): metadata, faqCategories, FaqCategory, FaqQuestion, ShinyTextProps, FORMSPREE_ENDPOINT, LINKS, SITE (+2 more)

### Community 43 - "terms-of-service.md"
Cohesion: 0.22
Nodes (8): 1. The Basics, 2. Acceptable Use, 3. Content You Post, 4. Our Projects & This Website, 5. Moderation & Enforcement, 6. Privacy, 7. Changes to These Terms, 8. Contact

### Community 44 - "testimonials-data.ts"
Cohesion: 0.33
Nodes (6): createPlaceholderAvatar(), hashString(), TestimonialEntry, TestimonialPlatform, testimonials, testimonialSourceLinks

### Community 45 - "check-links.mjs"
Cohesion: 0.22
Nodes (10): args, base, baseArg, check(), checkExternal, checkExternalUrls(), checkInternal(), collectSourceUrls() (+2 more)

### Community 46 - "GitHubActivity.tsx"
Cohesion: 0.14
Nodes (21): CinemaBand(), CinemaBandProps, timeAgo(), StatCard, buildFeeds(), Feed, FeedPanel(), GitHubActivity() (+13 more)

### Community 47 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.4.6, eslint, eslint-config-next

### Community 48 - "resources.md"
Cohesion: 0.29
Nodes (6): Data Science & Machine Learning, General & Beginner Friendly, Interactive Learning, Intermediate & Advanced, Tools & Editors, Video Tutorials

### Community 49 - "Contributing to CodeVerse Hub"
Cohesion: 0.29
Nodes (6): Code Style, Commit & PR Guidelines, Community & Support, Contributing to CodeVerse Hub, Quick Start, What to Work On

### Community 50 - "Security Policy"
Cohesion: 0.29
Nodes (6): Disclosure Policy, Out of Scope, Reporting a Vulnerability, Security Policy, Supported Projects, Thank You

### Community 53 - "clsx"
Cohesion: 0.33
Nodes (4): clsx@^2.1.1, tailwind-merge@^3.7.3, clsx, tailwind-merge

### Community 54 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): Commit and stage rule (mandatory), Graphify (code graph), Next.js upgrade reminders, This is NOT the Next.js you know

### Community 56 - "hall-of-fame.md"
Cohesion: 0.40
Nodes (4): Banner & Visuals, Everyone Who Helps, Server Boosters, Website Contributors

### Community 57 - "privacy-policy.md"
Cohesion: 0.40
Nodes (4): Assurance on Processing, Contact, What Data Do We Store?, Your Rights

### Community 58 - "world-map-data.ts"
Cohesion: 0.15
Nodes (13): @formspree/react@^3.0.0, @formspree/react, ContactSection(), FormErrors, socialLinks, validateForm(), MAP_MARKERS, MapMarker (+5 more)

### Community 59 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, check:links, dev, lint, start

### Community 61 - "pull_request_template.md"
Cohesion: 0.25
Nodes (7): AI assistance disclosure, Checklist, How was this tested?, Related issue, Screenshots / recordings, Summary, Type of change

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

### Community 68 - "Navbar"
Cohesion: 0.08
Nodes (38): AboutPage(), journey, metadata, philosophy, revalidate, BanAppealPage(), SubmitState, Window (+30 more)

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `resources/page.tsx`, `JoinOrganizationForm.tsx`, `join-organization/route.ts`, `github.ts`, `FeaturedProjects.tsx`, `appeal-storage.ts`, `package.json`, `app/page.tsx`, `BanAppealForm.tsx`, `dependencies`, `app/layout.tsx`, `lucide-react`, `Testimonials.tsx`, `join-organization/page.tsx`, `og-image.tsx`, `events/page.tsx`, `case-studies/index.ts`, `next`, `GitHubActivity.tsx`, `Navbar`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Should `resources/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09376890502117362 - nodes in this community are weakly interconnected._
- **Why does `react` connect `lucide-react` to `resources/page.tsx`, `JoinOrganizationForm.tsx`, `FeaturedProjects.tsx`, `package.json`, `app/page.tsx`, `BanAppealForm.tsx`, `theme.ts`, `dependencies`, `app/layout.tsx`, `next`, `Testimonials.tsx`, `join-organization/page.tsx`, `DotGrid.tsx`, `case-studies/index.ts`, `next`, `GitHubActivity.tsx`, `world-map-data.ts`, `Navbar`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `JoinOrganizationForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Testimonials.tsx` to `resources/page.tsx`, `JoinOrganizationForm.tsx`, `github.ts`, `FeaturedProjects.tsx`, `package.json`, `app/page.tsx`, `BanAppealForm.tsx`, `dependencies`, `next`, `lucide-react`, `join-organization/page.tsx`, `events/page.tsx`, `case-studies/index.ts`, `next`, `GitHubActivity.tsx`, `world-map-data.ts`, `Navbar`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **Should `join-organization/route.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.054414414414414414 - nodes in this community are weakly interconnected._
- **Should `with` be split into smaller, more focused modules?**
  _Cohesion score 0.043478260869565216 - nodes in this community are weakly interconnected._