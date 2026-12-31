import Link from "next/link";
import {
  ArrowLeft,
  Eye,
  Code2,
  Users,
  Shield,
  GitPullRequest,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getRepos } from "@/lib/github";
import { LINKS } from "@/lib/constants";
import type { Metadata } from "next";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "About",
  description:
    "Why The CodeVerse Hub exists: an open-source developer community built on learning by building, honest code reviews, and real projects shipped together.",
  alternates: { canonical: "/about" },
};

const philosophy = [
  {
    icon: Code2,
    title: "Learning by Building",
    description:
      "We don't believe in tutorial marathons. The best way to learn is to ship real software with real users, and get real feedback on it. That's the whole model.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "Decisions are made transparently. Maintainers are elected from active contributors. Roadmaps are discussed in the open. The community shapes every project's direction.",
  },
  {
    icon: GitPullRequest,
    title: "Engineering Culture",
    description:
      "Code reviews are thorough but constructive. Every PR gets meaningful feedback. Our workflow mirrors professional teams, so what you learn here transfers straight to industry roles.",
  },
  {
    icon: Shield,
    title: "Open by Default",
    description:
      "Code, decisions, and discussions are public. No gatekeeping, no paid tiers, no 'secret sauce'. Anyone can read how we work and why.",
  },
];

const journey = [
  "Join the Discord",
  "Ask questions",
  "Pick a project",
  "Open a PR",
  "Get reviewed",
  "Ship & contribute",
];

export default async function AboutPage() {
  let stats: {
    repos: string;
    stars: string;
    forks: string;
    openIssues: string;
  } | null = null;
  try {
    const repos = await getRepos();
    const stars = repos.reduce((s, r) => s + r.stargazers_count, 0);
    const forks = repos.reduce((s, r) => s + r.forks_count, 0);
    const openIssues = repos.reduce((s, r) => s + r.open_issues_count, 0);
    stats = {
      repos: repos.length.toLocaleString(),
      stars: stars.toLocaleString(),
      forks: forks.toLocaleString(),
      openIssues: openIssues.toLocaleString(),
    };
  } catch {
    stats = null;
  }

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 md:px-6 pt-28 md:pt-32 pb-16 w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-text-secondary hover:text-white transition-colors duration-150 text-sm mb-10"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>

        {/* Hero */}
        <section className="mb-20 text-center max-w-2xl mx-auto">
          <h1 className="heading-xl text-4xl md:text-5xl text-white mb-6 tracking-tight">
            We build open-source software.{" "}
            <span className="text-[#10b981]">Together.</span>
          </h1>
          <p className="text-text-secondary text-base md:text-lg leading-relaxed">
            The CodeVerse Hub is an open-source developer community, not just a
            programming chat room. We&apos;re people who believe the best way to
            learn is to build real software, review real code, and ship real
            projects alongside each other.
          </p>
        </section>

        {/* Why we exist */}
        <section className="mb-20">
          <h2 className="font-heading text-2xl font-bold text-white mb-6">
            Why TCVH exists
          </h2>
          <div className="space-y-5 text-text-secondary leading-relaxed">
            <p>
              Most programming communities stop at answering questions. Someone
              asks, someone answers, everyone moves on, and nobody actually
              builds anything. We wanted a space where the answer to &ldquo;how
              do I get experience?&rdquo; isn&apos;t a tutorial link, but a
              repository you can fork.
            </p>
            <p>
              So we maintain real open-source projects: Discord bots used by real
              communities, a Linux distribution, a Wayland compositor
              written from scratch, developer tools, and this website. When you
              contribute here, your code ships to real users, and your name goes
              on a real contribution graph.
            </p>
            <p>
              That&apos;s the whole point. Beginners get a safe place to make
              their first PR. Experienced developers get a community that treats
              engineering seriously. And everyone gets a portfolio of software
              they actually helped build.
            </p>
          </div>
        </section>

        {/* Philosophy */}
        <section className="mb-20">
          <h2 className="font-heading text-2xl font-bold text-white mb-8">
            What we believe
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {philosophy.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="cvh-card p-6 group">
                  <div className="w-10 h-10 flex items-center justify-center mb-3.5 border border-[#1a1a1a] bg-[rgba(255,255,255,0.04)] transition-all duration-300 group-hover:scale-110">
                    <Icon className="w-5 h-5 text-[#10b981]" />
                  </div>
                  <h3 className="text-white font-semibold mb-1.5">{p.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {p.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Journey */}
        <section className="mb-20">
          <h2 className="font-heading text-2xl font-bold text-white mb-4">
            The path from member to maintainer
          </h2>
          <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-8 max-w-2xl">
            Everyone starts the same way: you join, you ask questions, and
            somewhere along the way you open your first pull request. From
            there, the journey is yours to make.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {journey.map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <span className="cvh-card px-3.5 py-2 text-[0.8125rem] text-text-secondary">
                  {step}
                </span>
                {i < journey.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[#10b981]/70" />
                )}
              </div>
            ))}
          </div>
          <p className="text-text-secondary text-sm leading-relaxed mt-8 max-w-2xl">
            The community nominates and votes on maintainers. Candidates build
            experience by submitting pull requests, reviewing code, and helping
            other contributors.
          </p>
        </section>

        {/* Numbers */}
        <section className="mb-20">
          <h2 className="font-heading text-2xl font-bold text-white mb-8">
            Where we are today
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { value: stats?.repos ?? "—", label: "Repositories" },
              { value: stats?.stars ?? "—", label: "GitHub Stars" },
              { value: stats?.forks ?? "—", label: "Forks" },
              { value: stats?.openIssues ?? "—", label: "Open Issues" },
            ].map((s) => (
              <div key={s.label} className="cvh-card px-5 py-6 text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">
                  {s.value}
                </p>
                <p className="text-xs text-text-secondary mt-1.5 font-mono">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          <p className="text-text-muted text-[0.6875rem] font-mono mt-3">
            {stats
              ? "Repository, star, fork and issue counts stream live from GitHub."
              : "Live GitHub data is temporarily unavailable."}
          </p>
        </section>

        {/* Vision */}
        <section className="cvh-card p-8 md:p-10">
          <div className="w-11 h-11 rounded-lg bg-[rgba(255,255,255,0.06)] flex items-center justify-center mb-4">
            <Eye className="w-5 h-5 text-[#10b981]" />
          </div>
          <h2 className="text-xl font-bold text-white mb-3">
            The long-term vision
          </h2>
          <p className="text-text-secondary leading-relaxed">
            We want open-source contribution to become the default path for
            developer growth, a world where your first PR is a rite of passage,
            and where maintainers are made, not born. We&apos;ll get there one
            merged pull request at a time.
          </p>
        </section>

        {/* CTA */}
        <section className="mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <a
            href={LINKS.DISCORD}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary h-11 px-8 text-[0.8125rem]"
          >
            <MessageCircle className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Join the community</span>
          </a>
          <Link
            href="/projects"
            className="btn-secondary h-11 px-8 text-[0.8125rem]"
          >
            See what we build
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
