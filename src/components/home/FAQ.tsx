"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Search, X } from "lucide-react";
import { faqCategories } from "@/components/home/faq-data";
import { LINKS } from "@/lib/constants";
import styles from "./FAQ.module.css";

export default function FAQ() {
  const [activeId, setActiveId] = useState(faqCategories[0].id);
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const activeCategory = faqCategories.find((category) => category.id === activeId) ?? faqCategories[0];
  const questions = (search ? faqCategories : [activeCategory]).flatMap((category) =>
    category.questions
      .filter((item) => !search || `${item.q} ${item.a} ${category.label}`.toLowerCase().includes(search))
      .map((item) => ({ ...item, category: category.label, id: `${category.id}-${category.questions.indexOf(item)}` })),
  );

  return (
    <section className={`section-spacing ${styles.section}`} id="faq" aria-labelledby="faq-heading">
      <div className="section-divider" />
      <div className="section-container pt-10 md:pt-12">
        <div className={styles.intro}>
          <div>
            <span className="section-label mb-6">The community handbook</span>
            <h2 id="faq-heading" className={styles.title}>Good questions.<br /><span>Clear answers.</span></h2>
            <p className={styles.description}>Your first contribution starts with a little clarity. Find your way around CodeVerse.</p>
          </div>
          <div className={styles.searchArea}>
            <label htmlFor="faq-search" className={styles.searchLabel}>What would you like to know?</label>
            <div className={styles.searchBox}>
              <Search size={18} aria-hidden="true" />
              <input id="faq-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search questions and answers…" />
              {query && <button type="button" aria-label="Clear FAQ search" onClick={() => setQuery("")}><X size={16} /></button>}
            </div>
            <p className={styles.searchHint}>Joining, first pull requests, community life & more.</p>
          </div>
        </div>

        <div className={styles.layout}>
          <nav className={styles.topics} aria-label="FAQ topics">
            <p className={styles.eyebrow}>Explore by topic</p>
            <div className={styles.topicList}>
              {faqCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={!search && activeId === category.id}
                  className={styles.topic}
                  onClick={() => { setActiveId(category.id); setQuery(""); }}
                >
                  <span>{category.label}</span><span className={styles.count}>{String(category.questions.length).padStart(2, "0")}</span>
                </button>
              ))}
            </div>
            <Link className={styles.guideLink} href="/pages/faq">Read the full handbook <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </nav>

          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h3>{search ? "Search results" : activeCategory.label}</h3>
              <span role="status" aria-live="polite">{questions.length} {questions.length === 1 ? "answer" : "answers"}</span>
            </div>
            <div key={search ? `search-${search}` : activeId}>
              {questions.map((item, index) => (
                <details className={styles.item} key={item.id} open={index === 0}>
                  <summary className={styles.question}>
                    <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <span>{search && <span className={styles.resultTopic}>{item.category}</span>}{item.q}</span>
                    <span className={styles.toggle}><ChevronDown size={17} aria-hidden="true" /></span>
                  </summary>
                  <div className={styles.answer}><p>{item.a}</p></div>
                </details>
              ))}
              {questions.length === 0 && (
                <div className={styles.empty}>
                  <Search size={28} aria-hidden="true" />
                  <h4>No matching questions yet.</h4>
                  <p>Try a shorter phrase, browse a topic, or ask us on Discord.</p>
                  <button className="btn-secondary" type="button" onClick={() => setQuery("")}>Browse all topics</button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={styles.support}>
          <div><span className={styles.supportLabel}>A conversation away</span><h3>Still have a question?</h3><p>Bring it to the community. We’ll help you find your next step.</p></div>
          <a href={LINKS.DISCORD} target="_blank" rel="noopener noreferrer">Ask on Discord <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
