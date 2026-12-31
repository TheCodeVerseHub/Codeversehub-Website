"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "motion/react";
import { GitBranch, GitMerge, GitPullRequest, MessageSquareCode } from "lucide-react";
import { soundEngine } from "@/lib/sound-engine";
import type { WorkbenchSample } from "@/lib/github";
import {
  fetchCommunitySnapshot,
  type CommunitySnapshot,
} from "@/lib/community";

interface CinemaBandProps {
  chapter: string;
  title: string;
  caption: string;
  variant: "branches" | "review" | "heatmap";
  swellFreq?: number;
  id?: string;
}

function timeAgo(date: string): string {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

/**
 * Engineering chapter band (Blueprint #2 Linear Precision Dark).
 * Renders live GitHub artifacts with subtle scroll choreography.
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

  const [samples, setSamples] = useState<WorkbenchSample[] | null>(null);
  const [workbenchFailed, setWorkbenchFailed] = useState(false);
  const [community, setCommunity] = useState<CommunitySnapshot | null>(null);
  const [communityFailed, setCommunityFailed] = useState(false);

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

  useEffect(() => {
    let active = true;

    if (variant === "heatmap") {
      fetchCommunitySnapshot().then((data) => {
        if (!active) return;
        if (data) setCommunity(data);
        else setCommunityFailed(true);
      });
    } else {
      fetch("/api/github/workbench")
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!active) return;
          if (Array.isArray(data) && data.length > 0) setSamples(data);
          else setWorkbenchFailed(true);
        })
        .catch(() => {
          if (active) setWorkbenchFailed(true);
        });
    }

    return () => {
      active = false;
    };
  }, [variant]);

  const sample =
    variant === "review"
      ? (samples?.[1] ?? samples?.[0] ?? null)
      : (samples?.[0] ?? null);
  const additions = sample
    ? sample.lines.filter((line) => line.type === "add").length
    : 0;
  const deletions = sample
    ? sample.lines.filter((line) => line.type === "del").length
    : 0;
  const reviewLines = sample ? sample.lines.slice(0, 8) : [];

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
              {sample ? (
                <>
                  <div className="cvh-wf-header">
                    <span className="cvh-wf-branch">
                      <GitBranch className="w-3.5 h-3.5" />
                      <span>main</span>
                      <span className="cvh-wf-arrow">←</span>
                      <span className="cvh-wf-branch-feat">
                        {sample.branch}
                      </span>
                    </span>
                    <span className="cvh-wf-status">
                      <GitMerge className="w-3 h-3" />
                      <span>PR {sample.prNumber} merged</span>
                    </span>
                  </div>

                  <div className="cvh-wf-timeline">
                    <svg
                      className="cvh-wf-graph"
                      viewBox="0 0 420 56"
                      fill="none"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <path
                        d="M36 38 H384"
                        className="cvh-wf-rail-base"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M36 38 C76 38 92 16 144 16 H276 C328 16 344 38 384 38"
                        className="cvh-wf-rail-base"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                      <motion.path
                        d="M36 38 C76 38 92 16 144 16 H276 C328 16 344 38 384 38"
                        stroke="#10b981"
                        strokeWidth="2"
                        strokeLinecap="round"
                        style={{ pathLength: highlightProgress }}
                      />
                      <circle cx="36" cy="38" r="5" className="cvh-wf-node" strokeWidth="1.75" />
                      <circle cx="152" cy="16" r="5" className="cvh-wf-node cvh-wf-node-feat" strokeWidth="1.75" />
                      <circle cx="268" cy="16" r="5" className="cvh-wf-node cvh-wf-node-feat" strokeWidth="1.75" />
                      <circle cx="384" cy="38" r="6" className="cvh-wf-node-merged" />
                    </svg>

                    <div className="cvh-wf-steps">
                      {[
                        { label: "repo", value: sample.repo, merged: false },
                        { label: "branch", value: sample.branch, merged: false },
                        { label: "file", value: sample.file, merged: false },
                        { label: "merged", value: sample.author, merged: true },
                      ].map((step) => (
                        <div key={step.label} className="cvh-wf-step">
                          <span className={`cvh-wf-step-tag${step.merged ? " is-merged" : ""}`}>
                            {step.label}
                          </span>
                          <span className="cvh-wf-step-hash">{step.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="cvh-wf-list">
                    <div className="cvh-wf-row">
                      <GitPullRequest className="w-3.5 h-3.5 cvh-wf-ico-open shrink-0" />
                      <span className="cvh-wf-row-msg truncate">
                        {sample.prTitle}
                      </span>
                      <span className="cvh-wf-row-hash shrink-0">
                        {sample.repo}
                      </span>
                    </div>
                    <div className="cvh-wf-row">
                      <GitMerge className="w-3.5 h-3.5 cvh-wf-ico-merged shrink-0" />
                      <span className="cvh-wf-row-msg truncate">
                        {sample.file}
                      </span>
                      <span className="cvh-wf-row-hash shrink-0">
                        {sample.prNumber}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="cvh-wf-header">
                  <span className="cvh-wf-branch">
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>
                      {workbenchFailed
                        ? "Live pull requests are unavailable right now"
                        : "Loading live pull requests…"}
                    </span>
                  </span>
                </div>
              )}
            </div>
          )}

          {variant === "review" && (
            <div className="cvh-wf-card">
              {sample ? (
                <>
                  <div className="cvh-wf-header">
                    <span className="cvh-wf-branch">
                      <MessageSquareCode className="w-3.5 h-3.5" />
                      <span className="cvh-wf-branch-feat">{sample.file}</span>
                    </span>
                    <span className="cvh-eng-review-stat">
                      +{additions} −{deletions}
                    </span>
                  </div>

                  <div className="cvh-rev-code">
                    {reviewLines.map((line, index) => (
                      <div
                        key={`${sample.id}-${index}`}
                        className={`cvh-rev-line${
                          line.type === "add"
                            ? " is-add"
                            : line.type === "del"
                              ? " is-del"
                              : ""
                        }`}
                      >
                        <span className="cvh-rev-ln">
                          {line.newNum ?? line.oldNum ?? ""}
                        </span>
                        <code>
                          {line.type === "add" ? "+ " : line.type === "del" ? "− " : "  "}
                          {line.code}
                        </code>
                      </div>
                    ))}
                  </div>

                  <div className="cvh-rev-thread">
                    <div className="cvh-rev-comment">
                      <span className="cvh-rev-author">{sample.author}</span>
                      <span className="cvh-rev-text">{sample.prTitle}</span>
                    </div>
                    <div className="cvh-rev-resolved">
                      <GitMerge className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Merged {sample.prNumber} in {sample.repo}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="cvh-wf-header">
                  <span className="cvh-wf-branch">
                    <MessageSquareCode className="w-3.5 h-3.5" />
                    <span>
                      {workbenchFailed
                        ? "Live review data is unavailable right now"
                        : "Loading live review data…"}
                    </span>
                  </span>
                </div>
              )}
            </div>
          )}

          {variant === "heatmap" && (
            <div className="cvh-wf-card">
              <div className="cvh-wf-header">
                <span className="cvh-wf-branch">
                  <span className="cvh-wf-branch-feat">org/recent-activity</span>
                </span>
                <span className="cvh-wf-muted">Recently updated repositories</span>
              </div>

              {community?.recentlyUpdated?.length ? (
                <div className="cvh-wf-list">
                  {community.recentlyUpdated.slice(0, 4).map((repo) => (
                    <div key={repo.name} className="cvh-wf-row">
                      <GitBranch className="w-3.5 h-3.5 cvh-wf-ico-open shrink-0" />
                      <span className="cvh-wf-row-msg truncate">{repo.name}</span>
                      <span className="cvh-wf-row-hash shrink-0">
                        {repo.language ? `${repo.language} · ` : ""}
                        {timeAgo(repo.pushed_at)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="cvh-wf-header">
                  <span className="cvh-wf-branch">
                    <span>
                      {communityFailed
                        ? "Live repository activity is unavailable right now"
                        : "Loading live repository activity…"}
                    </span>
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
