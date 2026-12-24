import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShinyText from "@/components/ShinyText";
import { changelog } from "@/lib/changelog";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "What The CodeVerse Hub shipped each month: new projects, site updates and community milestones.",
  alternates: { canonical: "/changelog" },
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="section-spacing pt-28 md:pt-32">
          <div className="section-container">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-white/40 hover:text-white mb-8 transition-colors duration-150 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>

            <header className="text-center max-w-2xl mx-auto mb-12">
              <span className="section-label mb-6">Dev log</span>
              <h1 className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-4 mt-5">
                <ShinyText
                  text="Changelog"
                  shineColor="#fefefe"
                  color="#fefefe"
                  speed={5}
                  spread={150}
                  direction="left"
                  yoyo={true}
                />
              </h1>
              <p className="text-[#666666] text-base md:text-lg leading-relaxed">
                Short notes about what the org shipped each month.
              </p>
            </header>

            <div className="max-w-2xl mx-auto">
              {changelog.map((entry) => (
                <article
                  key={entry.id}
                  className="relative pl-8 pb-12 border-l border-[#1a1a1a] last:pb-0"
                >
                  <span
                    className="absolute left-0 top-1.5 w-2 h-2 -translate-x-1/2 rounded-full bg-[#3b82f6]"
                    aria-hidden="true"
                  />
                  <p className="text-[0.6875rem] font-mono uppercase tracking-widest text-[#666666] mb-2">
                    {formatDate(entry.date)}
                  </p>
                  <h2 className="font-heading text-lg md:text-xl font-semibold text-white mb-2">
                    {entry.title}
                  </h2>
                  <p className="text-[0.875rem] text-white/50 leading-relaxed mb-4">
                    {entry.summary}
                  </p>
                  <ul className="space-y-2">
                    {entry.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[0.8125rem] text-[#afafaf] leading-relaxed"
                      >
                        <span className="text-[#3b82f6] mt-0.5" aria-hidden="true">
                          +
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
