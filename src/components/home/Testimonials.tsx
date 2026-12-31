"use client";

import Image from "next/image";
import { useState } from "react";
import ShinyText from "@/components/ShinyText";
import InfiniteCarousel from "@/components/InfiniteCarousel";
import TestimonialForm from "@/components/home/TestimonialForm";
import { ExternalLink, MessageCircle, PenLine, Quote } from "lucide-react";
import { LINKS } from "@/lib/constants";
import {
  testimonialSourceLinks,
  testimonials,
  type TestimonialEntry,
} from "@/components/home/testimonials-data";

function platformStyles(platform: TestimonialEntry["platform"]) {
  return platform === "Top.gg"
    ? "border-white/15 bg-white/5 text-white"
    : "border-[#1a1a1a] bg-[rgba(255,255,255,0.03)] text-text-secondary";
}

const REVIEW_LIMIT = 220;

function TestimonialCard({ t }: { t: TestimonialEntry }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = t.review.length > REVIEW_LIMIT + 20;
  const shown =
    !isLong || expanded
      ? t.review
      : `${t.review.slice(0, REVIEW_LIMIT).replace(/\s+\S*$/, "")}…`;

  return (
    <figure className="card testimonial-card relative p-6 md:p-8 flex flex-col h-full overflow-hidden">
      <Quote
        className="w-16 h-16 absolute top-5 right-5 text-[#10b981]/12 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative flex items-center gap-4 mb-6">
        {t.avatarSource ? (
          <Image
            src={t.avatarSource}
            alt={`${t.username} profile picture`}
            width={52}
            height={52}
            unoptimized
            className="w-[52px] h-[52px] rounded-full border border-[#1a1a1a] bg-[#0a0a0a] shrink-0"
          />
        ) : (
          <span
            aria-hidden="true"
            className="w-[52px] h-[52px] rounded-full border border-[#1a1a1a] bg-[rgba(255,255,255,0.04)] text-text-secondary font-semibold flex items-center justify-center shrink-0"
          >
            {t.username.trim().charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <figcaption className="text-[0.9375rem] font-semibold text-white leading-tight truncate">
            {t.username}
          </figcaption>
          <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[0.6875rem] font-mono text-text-secondary">
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[0.625rem] tracking-wider uppercase ${platformStyles(
                t.platform,
              )}`}
            >
              {t.platform}
            </span>
            <span>{t.dateLabel}</span>
          </p>
        </div>
      </div>

      <blockquote className="relative text-[0.9375rem] md:text-base text-text-secondary leading-relaxed flex-1">
        {shown}
      </blockquote>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="relative mt-3 self-start text-[0.75rem] font-mono uppercase tracking-wider text-[#34d399] hover:text-white transition-colors duration-150"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}

      <footer className="relative mt-6 pt-5 border-t border-[#1a1a1a] flex items-center justify-between gap-3">
        <span className="text-[0.625rem] font-mono uppercase tracking-wider text-text-muted">
          Public review
        </span>
        <a
          href={t.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[0.6875rem] font-mono uppercase tracking-wider text-text-muted hover:text-white transition-colors duration-150"
        >
          View source
          <ExternalLink className="w-3 h-3" />
        </a>
      </footer>
    </figure>
  );
}

export default function Testimonials() {
  const [showForm, setShowForm] = useState(false);

  return (
    <section className="section-spacing" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2
            id="testimonials-heading"
            className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-4"
          >
            <ShinyText
              text="From the community"
              shineColor="#fefefe"
              color="#fefefe"
              speed={5}
              spread={150}
              direction="left"
              yoyo={true}
            />
          </h2>
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            Real words from members who build, review, and learn with us.
          </p>
        </div>

        {testimonials.length > 0 ? (
          <InfiniteCarousel
            items={testimonials}
            keyOf={(t) => t.id}
            ariaLabel="Community testimonials"
            renderItem={(t) => <TestimonialCard t={t} />}
          />
        ) : (
          /* Honest placeholder your words could be here. */
          <div className="max-w-2xl border border-dashed border-[#1a1a1a] p-10 md:p-14 text-center">
            <Quote className="w-6 h-6 text-white/20 mx-auto mb-5" />
            <p className="text-text-secondary text-base md:text-lg leading-relaxed">
              Testimonials are coming soon. Join the community, ship something,
              and tell us how it went — your words could end up here.
            </p>
            <a
              href={LINKS.DISCORD}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary h-10 px-6 text-[0.8125rem] mt-8"
            >
              <MessageCircle className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Join and be the first</span>
            </a>
          </div>
        )}

        <p className="text-center text-[0.8125rem] text-text-muted mt-10">
          Reviews are sourced from our public{" "}
          <a
            href={testimonialSourceLinks.topgg}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-text-secondary transition-colors duration-150"
          >
            Top.gg
          </a>{" "}
          and{" "}
          <a
            href={testimonialSourceLinks.disboard}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-text-secondary transition-colors duration-150"
          >
            DISBOARD
          </a>{" "}
          listings.
        </p>

        <div className="text-center mt-6">
          <button
            type="button"
            onClick={() => setShowForm((value) => !value)}
            aria-expanded={showForm}
            className="btn-secondary h-10 px-6 text-[0.8125rem]"
          >
            <PenLine className="w-4 h-4" />
            {showForm ? "Hide review form" : "Share your review"}
          </button>
        </div>

        {showForm && (
          <div className="mt-8">
            <TestimonialForm />
          </div>
        )}
      </div>
    </section>
  );
}
