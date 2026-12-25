import { getRepos, getContributors } from "@/lib/github";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Team & Contributors",
  description: "Meet the maintainers and contributors building open-source projects at The CodeVerse Hub.",
  alternates: { canonical: "/team" },
};

interface ContributorData {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  contributions: number;
  repos: string[];
}

const maintainers = [
  { login: "youngcoder45", role: "Founder & Lead Maintainer" },
  { login: "sinisterMage", role: "Core Maintainer" },
  { login: "HyScript7", role: "Maintainer" },
];

export default async function TeamPage() {
  let topContributors: ContributorData[] = [];

  try {
    const repos = await getRepos();
    const contribMap = new Map<number, ContributorData>();

    await Promise.all(
      repos.map(async (repo) => {
        try {
          const contribs = await getContributors(repo.name);
          for (const c of contribs) {
            if (maintainers.some((maintainer) => maintainer.login.toLowerCase() === c.login.toLowerCase())) continue;
            const existing = contribMap.get(c.id);
            if (existing) {
              existing.contributions += c.contributions;
              existing.repos.push(repo.name);
            } else {
              contribMap.set(c.id, { ...c, repos: [repo.name] });
            }
          }
        } catch {}
      }),
    );

    topContributors = Array.from(contribMap.values())
      .sort((a, b) => b.contributions - a.contributions)
      .slice(0, 30);
  } catch {}

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto px-4 md:px-6 pt-28 md:pt-32 pb-16 w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-[#fefefe] hover:text-[#fefefe] mb-8 transition-colors duration-150 text-sm">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <header className="mb-12 text-center max-w-2xl mx-auto">
          <span className="cvh-label mb-4">People</span>
          <h1 className="heading-xl text-3xl md:text-5xl text-white mb-4 tracking-tight">Team & Contributors</h1>
          <p className="text-white/50 text-base md:text-lg leading-relaxed">
            Our projects are built by a distributed team of maintainers and community contributors.
            Everyone is welcome to join.
          </p>
        </header>

        {/* Maintainers */}
        <section className="mb-16">
          <h2 className="text-xl font-bold text-white mb-6 tracking-tight">Maintainers</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {maintainers.map((m) => (
              <a
                key={m.login}
                href={`https://github.com/${m.login}`}
                target="_blank"
                rel="noopener noreferrer"
                className="cvh-card p-5 flex items-center gap-4 group"
              >
                <Image
                  src={`https://avatars.githubusercontent.com/${m.login}?s=80`}
                  alt={m.login}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full"
                />
                <div className="min-w-0">
                  <p className="text-white font-semibold group-hover:text-[#fefefe] transition-colors duration-150 truncate">
                    {m.login}
                  </p>
                  <p className="text-white/40 text-sm">{m.role}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-[#fefefe] ml-auto shrink-0 transition-colors duration-150" />
              </a>
            ))}
          </div>
        </section>

        {/* Contributors */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white tracking-tight">Top Contributors</h2>
            <a
              href="https://github.com/TheCodeVerseHub"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[#fefefe] hover:text-[#fefefe] transition-colors duration-150"
            >
              <Github className="w-4 h-4" />
              View all on GitHub
            </a>
          </div>

          {topContributors.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {topContributors.map((c) => (
                <a
                  key={c.id}
                  href={c.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cvh-card p-4 flex items-center gap-3 group"
                >
                  <Image
                    src={`${c.avatar_url}&s=48`}
                    alt={c.login}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-white text-sm font-medium group-hover:text-[#fefefe] transition-colors duration-150 truncate">
                      {c.login}
                    </p>
                    <p className="text-white/30 text-xs">{c.contributions} contributions</p>
                  </div>
                  <ExternalLink className="w-3 h-3 text-white/15 group-hover:text-[#fefefe] shrink-0 transition-colors duration-150" />
                </a>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-8 text-center">
              <p className="text-white/40">Contributor data will load from GitHub automatically.</p>
            </div>
          )}

          <div className="mt-8 text-center">
            <Link
              href="/contributing"
              className="inline-flex items-center gap-2 text-[#fefefe] hover:text-[#fefefe] transition-colors duration-150"
            >
              Learn how to contribute →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
