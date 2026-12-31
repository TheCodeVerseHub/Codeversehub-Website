"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

interface Greeting {
  text: string;
  language: string;
  lang: string;
}

const GREETINGS: Greeting[] = [
  { text: "Hello", language: "English", lang: "en" },
  { text: "नमस्ते", language: "Hindi", lang: "hi" },
  { text: "こんにちは", language: "Japanese", lang: "ja" },
  { text: "Hola", language: "Spanish", lang: "es" },
  { text: "Bonjour", language: "French", lang: "fr" },
  { text: "안녕하세요", language: "Korean", lang: "ko" },
  { text: "Ciao", language: "Italian", lang: "it" },
  { text: "Hallo", language: "German", lang: "de" },
  { text: "你好", language: "Chinese", lang: "zh" },
  { text: "مرحبا", language: "Arabic", lang: "ar" },
  { text: "Olá", language: "Portuguese", lang: "pt" },
  { text: "Привет", language: "Russian", lang: "ru" },
  { text: "Γεια σου", language: "Greek", lang: "el" },
  { text: "Merhaba", language: "Turkish", lang: "tr" },
  { text: "Halló", language: "Icelandic", lang: "is" },
  { text: "Habari", language: "Swahili", lang: "sw" },
];

const FIRST_MS = 320;
const STEP_MS = 140;
const FINAL_HOLD_MS = 640;
const EXIT_MS = 620;
const SEEN_KEY = "cvh-loader-seen";

type Stage = "cycling" | "final" | "leaving" | "hidden";

function shouldSkipIntro() {
  if (document.documentElement.dataset.loader === "skip") return true;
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
    // Storage may be blocked.
  }
}

export default function LoadingScreen() {
  const [stage, setStage] = useState<Stage>("cycling");
  const [index, setIndex] = useState(0);

  const totalDurationMs = useMemo(
    () => FIRST_MS + (GREETINGS.length - 1) * STEP_MS + FINAL_HOLD_MS,
    [],
  );

  const skip = useCallback(() => {
    setStage((current) =>
      current === "hidden" || current === "leaving" ? current : "leaving",
    );
  }, []);

  useEffect(() => {
    if (stage !== "cycling") return;

    if (
      index === 0 &&
      (shouldSkipIntro() ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      markIntroSeen();
      const id = window.setTimeout(() => setStage("hidden"), 0);
      return () => window.clearTimeout(id);
    }

    const delay = index === 0 ? FIRST_MS : STEP_MS;
    const id = window.setTimeout(() => {
      if (index < GREETINGS.length - 1) {
        setIndex((i) => i + 1);
      } else {
        setStage("final");
      }
    }, delay);

    return () => window.clearTimeout(id);
  }, [stage, index]);

  useEffect(() => {
    if (stage !== "final") return;
    const id = window.setTimeout(() => setStage("leaving"), FINAL_HOLD_MS);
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

  const active = GREETINGS[index] ?? GREETINGS[0];
  const isFinal = stage === "final" || stage === "leaving";

  return (
    <div
      className={`cvh-loader${stage === "leaving" ? " is-leaving" : ""}`}
      role="status"
      aria-label="Loading The CodeVerse Hub"
    >
      <div className="cvh-loader-grid" aria-hidden="true" />
      <div className="cvh-loader-glow" aria-hidden="true" />

      <div className="cvh-loader-top">
        <span className="cvh-loader-brand">
          <img src="/logo.png" alt="" width={26} height={26} />
          <span>The CodeVerse Hub</span>
        </span>
        <span className="cvh-loader-cmd">
          <i>$</i> init open-source
        </span>
      </div>

      <div className="cvh-loader-center">
        <div className="cvh-loader-word-wrap">
          {isFinal ? (
            <span className="cvh-loader-word is-final" lang="en">
              Hello, Developer!
            </span>
          ) : (
            <span
              key={`word-${active.language}`}
              className="cvh-loader-word"
              lang={active.lang}
              dir={active.lang === "ar" ? "rtl" : undefined}
            >
              {active.text}
            </span>
          )}
          <span
            className="cvh-loader-meta"
            key={`meta-${isFinal ? "final" : active.language}`}
          >
            <b>{isFinal ? "The CodeVerse Hub" : active.language}</b>
            <i aria-hidden="true" />
            <span>
              {isFinal
                ? "Building opensource softwares"
                : `${String(index + 1).padStart(2, "0")} / ${String(GREETINGS.length).padStart(2, "0")}`}
            </span>
          </span>
        </div>
      </div>

      <div className="cvh-loader-bottom">
        <span className="cvh-loader-status">
          <span className="cvh-loader-dot" aria-hidden="true" />
          <span>{isFinal ? "Ready" : "Greeting contributors"}</span>
        </span>

        <div className="cvh-loader-progress" aria-hidden="true">
          <span style={{ animationDuration: `${totalDurationMs}ms` }} />
        </div>

        <button
          type="button"
          className="cvh-loader-skip"
          onClick={skip}
          aria-label="Skip intro"
        >
          <span>Skip</span>
          <kbd>ESC</kbd>
        </button>
      </div>
    </div>
  );
}
