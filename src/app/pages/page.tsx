import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllContentPages } from "@/lib/content-pages";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pages | The CodeVerse Hub",
  description:
    "All server guides and reference pages of The CodeVerse Hub in one place.",
  alternates: { canonical: "/pages" },
};

export default function PagesIndex() {
  const pages = getAllContentPages();

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-6 pt-28 md:pt-32 pb-16">
        <header className="text-center max-w-2xl mx-auto mb-12">
          <span className="cvh-label mb-4">Docs</span>
          <h1 className="heading-xl text-3xl md:text-5xl text-white mb-4 tracking-tight">
            Pages
          </h1>
          <p className="text-white/50 text-base md:text-lg leading-relaxed">
            Every server guide and reference page in one place. Pick a topic to
            open it.
          </p>
        </header>

        <ul className="max-w-2xl mx-auto border-t border-white/[0.08]">
          {pages.map(({ slug, title, description }) => (
            <li key={slug} className="border-b border-white/[0.08]">
              <Link
                href={`/pages/${slug}`}
                className="group flex items-start gap-3 py-4 px-2 -mx-2 transition-colors duration-150 hover:bg-white/[0.03]"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-base md:text-lg text-white/85 group-hover:text-white transition-colors duration-150">
                    {title}
                  </span>
                  <span className="block mt-0.5 text-sm text-white/35 leading-relaxed">
                    {description}
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 mt-1.5 shrink-0 text-white/25 group-hover:text-[#3b82f6] group-hover:translate-x-0.5 transition-all duration-150" />
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
