"use client";

import ShinyText from "@/components/ShinyText";
import { Handshake, MessageCircle } from "lucide-react";
import { LINKS } from "@/lib/constants";

/**
 * Community partners. Empty until partner entries are added from a CMS,
 * the community form, or a manual list.
 */
interface Partner {
  id: string;
  name: string;
  description: string;
  logo?: string;
  href?: string;
}

const partners: Partner[] = [];

export default function CommunityPartners() {
  return (
    <section className="section-spacing" aria-labelledby="partners-heading">
      <div className="section-divider mb-0" />
      <div className="section-container pt-10 md:pt-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="section-label mb-6">Partners</span>
          <h2
            id="partners-heading"
            className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-4"
          >
            <ShinyText
              text="Community partners"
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
            {partners.map((partner) => (
              <article key={partner.id} className="card p-6 group flex flex-col">
                <h3 className="font-heading text-sm font-semibold text-white mb-1.5">
                  {partner.name}
                </h3>
                <p className="text-[0.8125rem] text-[#666666] leading-relaxed flex-1">
                  {partner.description}
                </p>
              </article>
            ))}
          </div>
        ) : (
          /* Honest placeholder no invented partners. */
          <div className="grid gap-4 sm:grid-cols-3 max-w-5xl mx-auto">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="border border-dashed border-[#1a1a1a] p-8 flex flex-col items-center justify-center text-center min-h-[14rem]"
              >
                <div className="w-10 h-10 flex items-center justify-center mb-4 border border-[#1a1a1a] bg-[rgba(255,255,255,0.03)]">
                  <Handshake className="w-5 h-5 text-white/20" />
                </div>
                <p className="text-sm text-white/40 font-medium">
                  Your logo here
                </p>
                <p className="text-[0.75rem] text-white/25 mt-1.5 leading-relaxed">
                  Partners are coming soon. Want to work with the community?
                  Reach out on Discord.
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <a
            href={LINKS.DISCORD}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary h-10 px-6 text-[0.8125rem]"
          >
            <MessageCircle className="w-4 h-4" />
            Become a partner
          </a>
        </div>
      </div>
    </section>
  );
}
