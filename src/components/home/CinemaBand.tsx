"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { Check, GitBranch, GitMerge, GitPullRequest, MessageSquareCode } from "lucide-react";
import { soundEngine } from "@/lib/sound-engine";

interface CinemaBandProps {
  chapter: string;
  title: string;
  caption: string;
  variant: "branches" | "review" | "heatmap";
  swellFreq?: number;
  id?: string;
}

const HEAT_CELLS = Array.from({ length: 7 * 24 }, (_, i) => {
  const wave = Math.sin(i * 0.45) + Math.cos(i * 0.23) + Math.sin(i * 0.13) * 0.4;
  if (wave > 1.25) return 3;
  if (wave > 0.42) return 2;
  if (wave > -0.3) return 1;
  return 0;
});

const WORKFLOW_COMMITS = [
  { hash: "a4f2c19", label: "fork", msg: "Fork repo & create feature branch", branch: "origin/main", merged: false },
  { hash: "7d8e102", label: "commit", msg: "feat: deterministic SquashFS epoch", branch: "feat/repro-iso", merged: false },
  { hash: "c93e77a", label: "review", msg: "Address maintainer review feedback", branch: "PR #142", merged: false },
  { hash: "f12b6a0", label: "merged", msg: "Merge pull request #142 into main", branch: "main", merged: true },
];

/**
 * Engineering chapter band (Blueprint #2 Linear Precision Dark).
 * Renders crisp, connected engineering artifacts with subtle scroll choreography.
 */
export default function CinemaBand({
  chapter,
  title,
  caption,
  variant,
  swellFreq = 329.63,
  id,
}: CinemaBandProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: false });
  const prevInView = useRef(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const highlightProgress = useTransform(scrollYProgress, [0.05, 0.55], [0, 1]);
  const copyY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  useEffect(() => {
    if (inView && !prevInView.current) {
      soundEngine.playChapterSwell(swellFreq);
    }
    prevInView.current = inView;
  }, [inView, swellFreq]);

  return (
    <section
      ref={ref}
      id={id}
      className="cvh-eng-band"
      aria-label={`${chapter} ${title}`}
    >
      <div className="cvh-eng-band-inner">
        <motion.div className="cvh-eng-band-copy" style={{ y: copyY }}>
          <p className="cvh-eng-band-chapter">{chapter}</p>
          <h2 className="cvh-eng-band-title">{title}</h2>
          <p className="cvh-eng-band-caption">{caption}</p>
        </motion.div>

        <div className="cvh-eng-band-visual" aria-hidden="true">
          {variant === "branches" && (
            <div className="cvh-wf-card">
              <div className="cvh-wf-header">
                <span className="cvh-wf-branch">
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>main</span>
                  <span className="cvh-wf-arrow">←</span>
                  <span className="cvh-wf-branch-feat">feat/repro-iso</span>
                </span>
                <span className="cvh-wf-status">
                  <GitMerge className="w-3 h-3" />
                  <span>PR #142 merged</span>
                </span>
              </div>

              <div className="cvh-wf-timeline">
                {/* Complete base rail — nodes are always anchored, never floating */}
                <svg
                  className="cvh-wf-graph"
                  viewBox="0 0 420 56"
                  fill="none"
                  preserveAspectRatio="xMidYMid meet"
                >
                  {/* Base main line */}
                  <path
                    d="M36 38 H384"
                    className="cvh-wf-rail-base"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  {/* Base feature branch loop */}
                  <path
                    d="M36 38 C76 38 92 16 144 16 H276 C328 16 344 38 384 38"
                    className="cvh-wf-rail-base"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  {/* Scroll-illuminated active emerald merge path */}
                  <motion.path
                    d="M36 38 C76 38 92 16 144 16 H276 C328 16 344 38 384 38"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{ pathLength: highlightProgress }}
                  />
                  {/* Always-connected anchored commit nodes */}
                  <circle cx="36" cy="38" r="5" className="cvh-wf-node" strokeWidth="1.75" />
                  <circle cx="152" cy="16" r="5" className="cvh-wf-node cvh-wf-node-feat" strokeWidth="1.75" />
                  <circle cx="268" cy="16" r="5" className="cvh-wf-node cvh-wf-node-feat" strokeWidth="1.75" />
                  <circle cx="384" cy="38" r="6" className="cvh-wf-node-merged" />
                </svg>

                <div className="cvh-wf-steps">
                  {WORKFLOW_COMMITS.map((step) => (
                    <div key={step.hash} className="cvh-wf-step">
                      <span className={`cvh-wf-step-tag${step.merged ? " is-merged" : ""}`}>
                        {step.label}
                      </span>
                      <span className="cvh-wf-step-hash">{step.hash}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cvh-wf-list">
                {WORKFLOW_COMMITS.slice(1).map((step) => (
                  <div key={step.hash} className="cvh-wf-row">
                    {step.merged ? (
                      <GitMerge className="w-3.5 h-3.5 cvh-wf-ico-merged shrink-0" />
                    ) : (
                      <GitPullRequest className="w-3.5 h-3.5 cvh-wf-ico-open shrink-0" />
                    )}
                    <span className="cvh-wf-row-msg truncate">{step.msg}</span>
                    <span className="cvh-wf-row-hash shrink-0">{step.hash}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {variant === "review" && (
            <div className="cvh-wf-card">
              <div className="cvh-wf-header">
                <span className="cvh-wf-branch">
                  <MessageSquareCode className="w-3.5 h-3.5" />
                  <span className="cvh-wf-branch-feat">kernel/sched.rs</span>
                </span>
                <span className="cvh-eng-review-stat">+42 −11</span>
              </div>

              <div className="cvh-rev-code">
                <div className="cvh-rev-line">
                  <span className="cvh-rev-ln">118</span>
                  <code>fn pick_next(queue: &amp;RunQueue) -&gt; Option&lt;TaskId&gt; {"{"}</code>
                </div>
                <div className="cvh-rev-line is-del">
                  <span className="cvh-rev-ln">119</span>
                  <code>−  queue.ready.clone().into_iter().next()</code>
                </div>
                <div className="cvh-rev-line is-add">
                  <span className="cvh-rev-ln">119</span>
                  <code>+  queue.ready.front().copied()</code>
                </div>
              </div>

              <div className="cvh-rev-thread">
                <div className="cvh-rev-comment">
                  <span className="cvh-rev-author">@maintainer</span>
                  <span className="cvh-rev-text">
                    Avoid cloning the ready queue on the scheduler hot path.
                  </span>
                </div>
                <div className="cvh-rev-resolved">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>Resolved in 7f3a91c · Approved for merge</span>
                </div>
              </div>
            </div>
          )}

          {variant === "heatmap" && (
            <div className="cvh-wf-card">
              <div className="cvh-wf-header">
                <span className="cvh-wf-branch">
                  <span className="cvh-wf-branch-feat">org/contributions</span>
                </span>
                <span className="cvh-wf-muted">Weekly open-source activity</span>
              </div>

              <div className="cvh-heat-wrap">
                <div className="cvh-heat-days">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>
                <div className="cvh-eng-heatmap">
                  {HEAT_CELLS.map((level, i) => (
                    <span
                      key={i}
                      className={`cvh-heat-cell cvh-heat-${level}`}
                    />
                  ))}
                </div>
              </div>

              <div className="cvh-heat-legend">
                <span>Less</span>
                <span className="cvh-heat-cell" />
                <span className="cvh-heat-cell cvh-heat-1" />
                <span className="cvh-heat-cell cvh-heat-2" />
                <span className="cvh-heat-cell cvh-heat-3" />
                <span>More</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
