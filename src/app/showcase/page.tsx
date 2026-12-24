import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShinyText from "@/components/ShinyText";
import { showcaseProjects } from "@/lib/showcase";
import { LINKS } from "@/lib/constants";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Image as ImageIcon,
  MessageCircle,
  Rocket,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Community Showcase",
  description:
    "Projects built by members of The CodeVerse Hub. Browse what the community ships and submit your own.",
  alternates: { canonical: "/showcase" },
};

const submitHref = `${LINKS.EMAIL}?subject=${encodeURIComponent(
  "Community showcase submission",
)}&body=${encodeURIComponent(
  "Project name:\nWho built it:\nDescription:\nScreenshot link:\nDemo link:\nGitHub repo:\n",
)}`;

export default function ShowcasePage() {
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
              <span className="section-label mb-6">Showcase</span>
              <h1 className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-4 mt-5">
                <ShinyText
                  text="Built by members"
                  shineColor="#fefefe"
                  color="#fefefe"
                  speed={5}
                  spread={150}
                  direction="left"
                  yoyo={true}
                />
              </h1>
              <p className="text-[#666666] text-base md:text-lg leading-relaxed">
                Real projects from people in the community. Screenshots, source
                and demo links, all in one wall.
              </p>
            </header>

            {showcaseProjects.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
                {showcaseProjects.map((item) => (
                  <article key={item.id} className="card p-5 flex flex-col">
                    <div className="aspect-[16/9] mb-4 border border-[#1a1a1a] bg-[rgba(255,255,255,0.02)] flex items-center justify-center overflow-hidden">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-white/20" />
                      )}
                    </div>
                    <h2 className="font-heading text-sm font-semibold text-white mb-1.5">
                      {item.title}
                    </h2>
                    <p className="text-[0.8125rem] text-[#666666] leading-relaxed mb-4 flex-1">
                      {item.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {item.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-[0.625rem] font-mono text-white/40 border border-[#1a1a1a] px-2 py-0.5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="text-[0.75rem] text-[#afafaf] mb-4">
                      by <span className="text-white">{item.author}</span>
                    </p>
                    <div className="flex items-center gap-3 border-t border-[#1a1a1a] pt-3">
                      {item.github && (
                        <a
                          href={item.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[0.75rem] text-white/50 hover:text-white transition-colors duration-150"
                        >
                          <Github className="w-3.5 h-3.5" /> Source
                        </a>
                      )}
                      {item.demo && (
                        <a
                          href={item.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[0.75rem] text-white/50 hover:text-white transition-colors duration-150"
                        >
                          <Rocket className="w-3.5 h-3.5" /> Demo
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="max-w-2xl mx-auto border border-dashed border-[#1a1a1a] p-10 md:p-14 text-center">
                <ImageIcon className="w-6 h-6 text-white/20 mx-auto mb-5" />
                <p className="text-white/50 text-base md:text-lg leading-relaxed">
                  The wall is empty for now. Built something with the community?
                  Send it in and it can be the first one here.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={submitHref}
                    className="btn-primary h-10 px-6 text-[0.8125rem]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Submit your project
                  </a>
                  <a
                    href={LINKS.DISCORD}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary h-10 px-6 text-[0.8125rem]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Share on Discord
                  </a>
                </div>
              </div>
            )}

            <p className="text-center text-[0.8125rem] text-[#666666] mt-10 max-w-xl mx-auto">
              To get featured, send a project name, one or two lines about it, a
              screenshot link and any repo or demo links.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
