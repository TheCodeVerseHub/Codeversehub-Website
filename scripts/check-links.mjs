#!/usr/bin/env node
/**
 * Link checker.
 *
 * Default: checks every URL in the running site's sitemap, plus internal links
 * found on the home page.
 *   node scripts/check-links.mjs --base http://localhost:3000
 *
 * With --external: also checks every external URL found in the resource data
 * and the markdown docs (slow: hundreds of requests).
 *   node scripts/check-links.mjs --external
 */
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const baseArg = args.indexOf("--base");
const base = (
  baseArg >= 0
    ? args[baseArg + 1]
    : process.env.CHECK_BASE_URL || "http://localhost:3000"
).replace(/\/$/, "");
const checkExternal = args.includes("--external");

const failures = [];
let checked = 0;

const withTimeout = (url, options = {}) =>
  fetch(url, {
    method: options.method || "GET",
    redirect: "follow",
    signal: AbortSignal.timeout(10000),
    headers: { "User-Agent": "CodeVerseHub-LinkChecker/1.0" },
  });

async function check(url) {
  checked += 1;
  try {
    const res = await withTimeout(url);
    return res.status >= 200 && res.status < 400 ? 0 : res.status;
  } catch (error) {
    return error?.name === "TimeoutError" ? "timeout" : "network";
  }
}

async function checkInternal() {
  console.log(`Checking internal links on ${base} ...`);
  let urls = [];
  try {
    const res = await withTimeout(`${base}/sitemap.xml`);
    if (res.ok) {
      const xml = await res.text();
      urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
        m[1].replace(/^https?:\/\/[^/]+/, base),
      );
    }
  } catch {
    // Fall through to the home page check.
  }

  if (urls.length === 0) {
    urls = [`${base}/`];
  }

  // Also pick up in-page links from the home page HTML.
  try {
    const home = await withTimeout(`${base}/`);
    if (home.ok) {
      const html = await home.text();
      for (const match of html.matchAll(/href="(\/[^"#?]*)"/g)) {
        const href = match[1];
        if (href.startsWith("/_next")) continue;
        urls.push(`${base}${href}`);
      }
    }
  } catch {}

  const unique = [...new Set(urls)];
  for (const url of unique) {
    const status = await check(url);
    if (status !== 0) {
      failures.push(`${url} -> ${status}`);
      console.log(`FAIL ${url} (${status})`);
    }
  }
  console.log(`Checked ${checked} internal URLs, ${failures.length} failed.`);
}

function collectSourceUrls() {
  const urls = new Set();
  const roots = [
    path.join(process.cwd(), "content", "pages"),
    path.join(process.cwd(), "src", "lib", "resources", "data"),
  ];
  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    for (const file of fs.readdirSync(root)) {
      if (!/\.(md|ts)$/.test(file)) continue;
      const text = fs.readFileSync(path.join(root, file), "utf8");
      for (const match of text.matchAll(/https?:\/\/[^\s"'`)<>]+/g)) {
        const url = match[0].replace(/[.,;:]+$/, "");
        urls.add(url);
      }
    }
  }
  return [...urls];
}

async function checkExternalUrls() {
  const urls = collectSourceUrls();
  console.log(`Checking ${urls.length} external URLs (concurrency 8)...`);
  const queue = [...urls];
  const workers = Array.from({ length: 8 }, async () => {
    while (queue.length > 0) {
      const url = queue.shift();
      if (!url) break;
      const status = await check(url);
      if (status !== 0) {
        failures.push(`${url} -> ${status}`);
        console.log(`FAIL ${url} (${status})`);
      }
    }
  });
  await Promise.all(workers);
  console.log(`Checked ${urls.length} external URLs, ${failures.length} total failed.`);
}

await checkInternal();
if (checkExternal) {
  await checkExternalUrls();
}

if (failures.length > 0) {
  console.log(`\n${failures.length} link(s) failed:`);
  for (const failure of failures) console.log(`- ${failure}`);
  process.exit(1);
}
console.log("All checked links are OK.");
