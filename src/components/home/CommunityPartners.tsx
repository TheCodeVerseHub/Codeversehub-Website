"use client";

import Link from "next/link";
import ShinyText from "@/components/ShinyText";
import { Handshake } from "lucide-react";
import { partners } from "@/lib/partners";

export default function CommunityPartners() {
  if (partners.length === 0) return null;

  return (
    <section className="section-spacing" id="partners" aria-labelledby="partners-heading">
      <div className="section-divider mb-0" />
      <div className="section-container pt-10 md:pt-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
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
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            Organizations and projects that build alongside our community.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {partners.map((partner) => (
            <article key={partner.id} className="card p-6 group flex flex-col">
              <h3 className="font-heading text-sm font-semibold text-white mb-1.5">
                {partner.name}
              </h3>
              <p className="text-[0.8125rem] text-text-muted leading-relaxed flex-1">
                {partner.description}
              </p>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/partnership"
            className="btn-secondary h-10 px-6 text-[0.8125rem]"
          >
            <Handshake className="w-4 h-4" />
            Become a partner
          </Link>
        </div>
      </div>
    </section>
  );
}
