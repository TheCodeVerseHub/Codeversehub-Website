"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

interface Greeting {
  text: string;
  lang: string;
  code: string;
  dir?: "rtl";
}

/* A world tour of "hello", from Apple's hello screen by way of the community. */
const GREETINGS: Greeting[] = [
  { text: "Hello", lang: "English", code: "EN" },
  { text: "Bonjour", lang: "French", code: "FR" },
  { text: "Hola", lang: "Spanish", code: "ES" },
  { text: "Olá", lang: "Portuguese", code: "PT" },
  { text: "Ciao", lang: "Italian", code: "IT" },
  { text: "Hallo", lang: "German", code: "DE" },
  { text: "Привет", lang: "Russian", code: "RU" },
  { text: "Γεια σας", lang: "Greek", code: "EL" },
  { text: "Merhaba", lang: "Turkish", code: "TR" },
  { text: "नमस्ते", lang: "Hindi", code: "HI" },
  { text: "こんにちは", lang: "Japanese", code: "JA" },
  { text: "你好", lang: "Chinese", code: "ZH" },
  { text: "안녕하세요", lang: "Korean", code: "KO" },
  { text: "مرحبا", lang: "Arabic", code: "AR", dir: "rtl" },
  { text: "שלום", lang: "Hebrew", code: "HE", dir: "rtl" },
  { text: "Xin chào", lang: "Vietnamese", code: "VI" },
];

const GREETING_MS = 150;
const WELCOME_HOLD_MS = 460;
const EXIT_MS = 620;
const TOTAL_MS = GREETINGS.length * GREETING_MS + WELCOME_HOLD_MS;

type Stage = "greeting" | "welcome" | "leaving" | "hidden";

const SEEN_KEY = "cvh-loader-seen";

function shouldSkipIntro() {
  if (document.documentElement.dataset.loader === "skip") return true;
  // Deep links like /#faq should jump straight to the section.
  if (window.location.hash.length > 1) return true;
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage can be blocked; the intro simply plays again on the next load.
  }
}

export default function LoadingScreen() {
  const [stage, setStage] = useState<Stage>("greeting");
  const [index, setIndex] = useState(0);

  const skip = useCallback(() => {
    setStage((current) => {
      if (current === "hidden" || current === "leaving") return "hidden";
      return "leaving";
    });
  }, []);

  // Cycle through the greetings, then hold on the welcome line.
  useEffect(() => {
    if (stage !== "greeting") return;

    if (shouldSkipIntro()) {
      const id = window.setTimeout(() => setStage("hidden"), 0);
      return () => window.clearTimeout(id);
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      markIntroSeen();
      const id = window.setTimeout(() => setStage("hidden"), 0);
      return () => window.clearTimeout(id);
    }

    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      if (step >= GREETINGS.length) {
        window.clearInterval(id);
        setStage("welcome");
      } else {
        setIndex(step);
      }
    }, GREETING_MS);
    return () => window.clearInterval(id);
  }, [stage]);

  // Hold the final line, then slide the curtain up.
  useEffect(() => {
    if (stage !== "welcome") return;
    const id = window.setTimeout(() => setStage("leaving"), WELCOME_HOLD_MS);
    return () => window.clearTimeout(id);
  }, [stage]);

  useEffect(() => {
    if (stage !== "leaving") return;
    markIntroSeen();
    const id = window.setTimeout(() => setStage("hidden"), EXIT_MS);
    return () => window.clearTimeout(id);
  }, [stage]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") skip();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [skip]);

  if (stage === "hidden") return null;

  const isWelcome = stage === "welcome" || stage === "leaving";
  const current = GREETINGS[index];
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className={`cvh-loader${stage === "leaving" ? " is-leaving" : ""}`}
      onClick={skip}
    >
      <span className="sr-only" role="status">
        Loading The CodeVerse Hub
      </span>

      <div className="cvh-loader-grid" aria-hidden="true" />
      <div className="cvh-loader-glow" aria-hidden="true" />

      <header className="cvh-loader-top" aria-hidden="true">
        <div className="cvh-loader-brand">
          <Image src="/logo.png" alt="" width={26} height={26} />
          <span>CodeVerse Hub</span>
        </div>
        <span className="cvh-loader-cmd">
          <i>$</i> say hello --all
        </span>
      </header>

      <div className="cvh-loader-center" aria-hidden="true">
        {isWelcome ? (
          <div key="welcome" className="cvh-loader-word-wrap">
            <span className="cvh-loader-word is-final">Hello, developer.</span>
            <span className="cvh-loader-meta">
              <b>Welcome to The CodeVerse Hub</b>
            </span>
          </div>
        ) : (
          <div key={current.code} className="cvh-loader-word-wrap">
            <span
              className="cvh-loader-word"
              lang={current.code.toLowerCase()}
              dir={current.dir}
            >
              {current.text}
            </span>
            <span className="cvh-loader-meta">
              <b>{current.lang}</b>
              <i />
              <span>{current.code}</span>
              <i />
              <span>
                {pad(index + 1)} / {pad(GREETINGS.length)}
              </span>
            </span>
          </div>
        )}
      </div>

      <footer className="cvh-loader-bottom">
        <span className="cvh-loader-status" aria-hidden="true">
          <i className="cvh-loader-dot" /> initializing experience
        </span>
        <div className="cvh-loader-progress" aria-hidden="true">
          <span style={{ animationDuration: `${TOTAL_MS}ms` }} />
        </div>
        <button
          type="button"
          className="cvh-loader-skip"
          onClick={(event) => {
            event.stopPropagation();
            skip();
          }}
        >
          skip <kbd>esc</kbd>
        </button>
      </footer>
    </div>
  );
}
