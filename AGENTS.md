## Graphify (code graph)

This repository is indexed in Graphify. The graph is in `graphify-out/graph.json`. Use the graph before you search or read code.

- Before the first grep, glob or file read in a task, run `graphify query "<symbol or keywords>"` and open the files it returns first.
- Use `graphify explain "<symbol>()"` for one symbol, and `graphify path "A" "B"` to trace how two parts connect.
- Before you change a function, ask the graph for its callers and affected files.
- Use grep for exact strings: error messages, identifiers and config keys.
- After you edit code, run `graphify update .` so the next question sees the change.
- The graph is a map, not the source of truth. Read the current file from disk before you edit it.
- Do not commit `graphify-out/cache/`, `graphify-out/graph.html` or `graphify-out/.graphify_*` (ignored in `.gitignore`). Commit `graph.json` and `GRAPH_REPORT.md` when the graph changed.

## Commit and stage rule (mandatory)

Commit and stage your work after every significant change. A change is significant when:

- you add or remove about 100–200 lines of code in total, or
- you finish a feature, fix, refactor or doc change that stands on its own, or
- you finish a chat session that changed files. (whatever is minimum)

Before you commit:

1. Run the smallest check for the change (`npm run typecheck`, focused `npm test`, `npm run build` when relevant). If a check fails, fix the cause first.
2. Stage only the files of this change. Do not stage `.env`, `data/`, `*.db`, secrets, or `graphify-out/cache/`.
3. Write a short commit message that says why, not only what.
4. Commit locally. Do not push unless the user asks.

If the work is in progress and you stop mid-task, stage the files and make a `wip:` commit, or state clearly why you did not commit.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
