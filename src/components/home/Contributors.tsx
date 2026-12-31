"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface OrgContributor {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
  contributions: number;
  repos: string[];
}

export default function Contributors() {
  const [contributors, setContributors] = useState<OrgContributor[] | null>(null);
  const [expanded, setExpanded] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github/contributors")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active) return;
        setContributors(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (active) setContributors([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const rankedContributors = contributors
    ? [...contributors].sort((a, b) => b.contributions - a.contributions)
    : [];

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll(".cvh-contributor");
    if (!cards) return;

    if (!("IntersectionObserver" in window)) {
      cards.forEach((card) => card.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    cards.forEach((card, i) => {
      (card as HTMLElement).style.transitionDelay = `${Math.min(i, 20) * 0.03}s`;
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [expanded, contributors]);

  return (
    <section className="cvh-contributors section-spacing" id="contributors" aria-labelledby="contributors-heading">
      <div className="section-divider mb-0" />
      <div className="section-container pt-10 md:pt-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="contributors-heading" className="heading-lg text-3xl sm:text-4xl md:text-5xl mb-4">
            The People <span className="text-text-muted">Behind Us</span>
          </h2>
          <p className="text-text-muted text-base md:text-lg leading-relaxed">
            Building a structured open-source ecosystem where developers learn, contribute, and
            create impactful software together.
          </p>
        </div>

        {contributors === null ? (
          <p className="text-center text-sm text-text-muted">
            Loading contributors from GitHub…
          </p>
        ) : rankedContributors.length > 0 ? (
          <div id="home-contributors-grid" className={`cvh-contributors-grid${expanded ? " is-expanded" : ""}`} ref={gridRef}>
            {rankedContributors.map((person) => (
              <a
                key={person.id}
                className="cvh-contributor"
                href={person.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={`${person.avatar_url}&s=128`}
                  alt={person.login}
                  width={64}
                  height={64}
                  loading="lazy"
                  unoptimized
                />
                <b>{person.login}</b>
                <span>
                  {person.contributions} contribution{person.contributions === 1 ? "" : "s"}
                </span>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-text-muted">
            Contributor data is temporarily unavailable. View everyone on{" "}
            <a
              href="https://github.com/TheCodeVerseHub"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-text-secondary"
            >
              GitHub
            </a>
            .
          </p>
        )}

        <div className="mt-8 text-center">
          {rankedContributors.length > 12 && (
            <button
              type="button"
              className="btn-secondary hidden md:inline-flex min-h-11"
              aria-expanded={expanded}
              aria-controls="home-contributors-grid"
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? "Show less" : "Show more"}
            </button>
          )}
          <Link href="/team" className="btn-secondary inline-flex md:hidden min-h-11">
            Show all
          </Link>
        </div>
      </div>
    </section>
  );
}
