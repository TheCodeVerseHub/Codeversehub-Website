import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShinyText from "@/components/ShinyText";
import { LINKS } from "@/lib/constants";
import { partners } from "@/lib/partners";
import { ExternalLink, Handshake, Mail, MessageCircle } from "lucide-react";

const title = "Partnerships";
const fullTitle = "Partnerships | The CodeVerse Hub";
const description =
  "Partner with The CodeVerse Hub. Meet the organizations that build alongside our community, or contact us to become a partner.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/partnership" },
  openGraph: {
    title: fullTitle,
    description,
    url: "/partnership",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: fullTitle,
    description,
  },
};

export default function PartnershipPage() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="section-spacing pt-28 md:pt-32">
          <div className="section-container">
            <div className="text-center max-w-2xl mx-auto">
              <span className="section-label mb-6">Partnerships</span>
              <h1 className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-5 mt-5">
                <ShinyText
                  text="Want to become a partner?"
                  shineColor="#fefefe"
                  color="#fefefe"
                  speed={5}
                  spread={150}
                  direction="left"
                  yoyo={true}
                />
              </h1>
              <p className="text-[#666666] text-base md:text-lg leading-relaxed">
                Work with The CodeVerse Hub to reach developers, co-build open
                source, or support community events. Send us a short message
                about your organization and how you want to partner with us.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={LINKS.EMAIL}
                  className="btn-primary h-11 px-6 text-[0.8125rem]"
                >
                  <Mail className="w-4 h-4" />
                  Contact CodeVerse Hub
                </a>
                <a
                  href={LINKS.DISCORD}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary h-11 px-6 text-[0.8125rem]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Ask on Discord
                </a>
              </div>
              <p className="mt-4 text-[0.8125rem] text-[#666666] font-mono">
                contact@thecodeversehub.tech
              </p>
            </div>

            <div className="section-divider mt-14 md:mt-16 mb-12" />

            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="section-label mb-6">Our partners</span>
              <h2
                id="partners-list-heading"
                className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-4"
              >
                <ShinyText
                  text="CodeVerse partners"
                  shineColor="#fefefe"
                  color="#fefefe"
                  speed={5}
                  spread={150}
                  direction="left"
                  yoyo={true}
                />
              </h2>
              <p className="text-[#666666] text-base md:text-lg leading-relaxed">
                Organizations and projects that build alongside our community.
              </p>
            </div>

            {partners.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
                {partners.map((partner) => {
                  const content = (
                    <>
                      {partner.logo ? (
                        <Image
                          src={partner.logo}
                          alt={`${partner.name} logo`}
                          width={48}
                          height={48}
                          unoptimized
                          className="w-12 h-12 object-contain mb-4"
                        />
                      ) : (
                        <div className="w-12 h-12 flex items-center justify-center mb-4 border border-[#1a1a1a] bg-[rgba(255,255,255,0.03)]">
                          <Handshake className="w-5 h-5 text-[#3b82f6]" />
                        </div>
                      )}
                      <h3 className="font-heading text-sm font-semibold text-white mb-1.5 flex items-center gap-1.5">
                        {partner.name}
                        {partner.href && (
                          <ExternalLink className="w-3 h-3 text-[#666666]" />
                        )}
                      </h3>
                      <p className="text-[0.8125rem] text-[#666666] leading-relaxed flex-1">
                        {partner.description}
                      </p>
                    </>
                  );

                  return partner.href ? (
                    <a
                      key={partner.id}
                      href={partner.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card p-6 group flex flex-col"
                    >
                      {content}
                    </a>
                  ) : (
                    <article key={partner.id} className="card p-6 flex flex-col">
                      {content}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="max-w-2xl mx-auto border border-dashed border-[#1a1a1a] p-10 md:p-14 text-center">
                <Handshake className="w-6 h-6 text-white/20 mx-auto mb-5" />
                <p className="text-white/50 text-base md:text-lg leading-relaxed">
                  Partners are coming soon. Be the first organization to build
                  with The CodeVerse Hub.
                </p>
                <a
                  href={LINKS.EMAIL}
                  className="btn-primary h-10 px-6 text-[0.8125rem] mt-8"
                >
                  <Mail className="w-4 h-4" />
                  Contact CodeVerse Hub
                </a>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
