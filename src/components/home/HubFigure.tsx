"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const VIEW_W = 460;
const VIEW_H = 360;
const UX = 22.5;
const UY = 13;
const UZ = 26;
const OX = 230;
const OY = 190;

type Pt = readonly [number, number];

function iso(a: number, b: number, z: number): Pt {
  return [OX + (a - b) * UX, OY + (a + b) * UY - z * UZ];
}

function pt(p: Pt) {
  return `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
}

function line(a: Pt, b: Pt) {
  return `M ${pt(a)} L ${pt(b)}`;
}

function polyline(points: Pt[]) {
  return points.map((p, i) => `${i === 0 ? "M" : "L"} ${pt(p)}`).join(" ");
}

function boxPaths(a0: number, b0: number, a1: number, b1: number, z0: number, z1: number) {
  const tBack = iso(a0, b0, z1);
  const tRight = iso(a1, b0, z1);
  const tFront = iso(a1, b1, z1);
  const tLeft = iso(a0, b1, z1);
  const bRight = iso(a1, b0, z0);
  const bFront = iso(a1, b1, z0);
  const bLeft = iso(a0, b1, z0);

  return {
    silhouette: `${polyline([tBack, tRight, bRight, bFront, bLeft, tLeft])} Z`,
    top: `${polyline([tBack, tRight, tFront, tLeft])} Z`,
    crease: polyline([tLeft, tFront, tRight]),
  };
}

function seams(a0: number, b0: number, a1: number, b1: number, levels: number[]) {
  return levels.map((z) => polyline([iso(a0, b1, z), iso(a1, b1, z), iso(a1, b0, z)])).join(" ");
}

function ring(cx: number, cy: number, r: number) {
  return `M ${(cx - r).toFixed(1)} ${cy.toFixed(1)} a ${r} ${(r * 0.5).toFixed(1)} 0 1 0 ${(r * 2).toFixed(1)} 0 a ${r} ${(r * 0.5).toFixed(1)} 0 1 0 ${(-r * 2).toFixed(1)} 0`;
}

const hub = boxPaths(-1.1, -1.1, 1.1, 1.1, 0, 2.4);
const hubSeams = seams(-1.1, -1.1, 1.1, 1.1, [1.6, 0.8]);
const hubTopCenter = iso(0, 0, 2.4);

const nodes = [
  {
    id: "distro",
    title: "Linux distributions",
    blurb: "A community-maintained distro, built and packaged in the open.",
    box: boxPaths(-4.45, 0.35, -3.35, 1.45, 0, 1.05),
    lower: boxPaths(-4.45, 0.35, -3.35, 1.45, 0, 0.56),
    anchor: iso(-3.9, 0.9, 1.05),
    link: line(iso(-1.1, 0.9, 0), iso(-3.9, 0.9, 0)),
    face: null as { eyes: Pt[]; ringAt: Pt; accent?: Pt } | null,
    center: { a: -3.9, b: 0.9 },
  },
  {
    id: "tools",
    title: "Developer tools",
    blurb: "CLI utilities, libraries, and the website you are reading now.",
    box: boxPaths(0.35, -4.45, 1.45, -3.35, 0, 0.95),
    lower: null,
    anchor: iso(0.9, -3.9, 0.95),
    link: line(iso(0.9, -1.1, 0), iso(0.9, -3.9, 0)),
    face: null,
    center: { a: 0.9, b: -3.9 },
  },
  {
    id: "bots",
    title: "Discord bots",
    blurb: "Moderation, leveling, and utility bots running every day.",
    box: boxPaths(3.65, 3.65, 4.75, 4.75, 0, 1.05),
    lower: null,
    anchor: iso(4.2, 4.2, 1.05),
    link: line(iso(1.1, 1.1, 0), iso(4.2, 4.2, 0)),
    face: null,
    center: { a: 4.2, b: 4.2 },
  },
] as const;

const toolStep = boxPaths(0.62, -4.18, 1.18, -3.62, 0.95, 1.52);
const distroRing = ring(
  iso(-3.9, 0.9, 1.05)[0],
  iso(-3.9, 0.9, 1.05)[1] - 5,
  17,
);
const botEyes = [iso(3.95, 4.75, 0.68), iso(4.45, 4.75, 0.68)];

export default function HubFigure() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const active = hovered ?? selected;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 110, damping: 18, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 110, damping: 18, mass: 0.5 });

  const groundX = useTransform(springX, (v) => v * -4);
  const groundY = useTransform(springY, (v) => v * -3);
  const midX = useTransform(springX, (v) => v * -8);
  const midY = useTransform(springY, (v) => v * -6);
  const hubX = useTransform(springX, (v) => v * -13);
  const hubY = useTransform(springY, (v) => v * -9);

  const handlePointer = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const vx = ((event.clientX - rect.left) / rect.width) * VIEW_W;
    const vy = ((event.clientY - rect.top) / rect.height) * VIEW_H;

    let closest: number | null = null;
    let best = 92;
    nodes.forEach((node, index) => {
      const distance = Math.hypot(vx - node.anchor[0], vy - node.anchor[1]);
      if (distance < best) {
        best = distance;
        closest = index;
      }
    });
    setHovered((current) => (current === closest ? current : closest));

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    rawX.set(Math.max(-1, Math.min(1, (vx - VIEW_W / 2) / (VIEW_W / 2))));
    rawY.set(Math.max(-1, Math.min(1, (vy - VIEW_H / 2) / (VIEW_H / 2))));
  };

  const handleLeave = () => {
    setHovered(null);
    rawX.set(0);
    rawY.set(0);
  };

  const activeNode = active !== null ? nodes[active] : null;

  return (
    <div className={`hero-panel glass${active !== null ? " has-active" : ""}`}>
      <div className="hero-panel-head">
        <span className="hero-panel-title">Inside the hub</span>
        <span className="hero-panel-meta">github.com/TheCodeVerseHub</span>
      </div>

      <div
        ref={stageRef}
        className="hub-stage"
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
        onPointerLeave={handleLeave}
      >
        <svg
          className="hub-figure"
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          role="img"
          aria-label="Isometric diagram of the CodeVerse Hub: a central hub linked to a Linux distribution, developer tools, and Discord bots"
        >
          <motion.g style={{ x: groundX, y: groundY }}>
            {[
              iso(-6, 0, 0),
              iso(6, 0, 0),
              iso(0, -6, 0),
              iso(0, 6, 0),
            ].map((p, i) => (
              <circle key={i} cx={p[0]} cy={p[1]} r="2" className="hub-ground-dot" />
            ))}
            <path d={polyline([iso(-6, 0, 0), iso(6, 0, 0)])} className="hub-ground-line" />
            <path d={polyline([iso(0, -6, 0), iso(0, 6, 0)])} className="hub-ground-line" />
          </motion.g>

          <motion.g style={{ x: midX, y: midY }}>
            {nodes.map((node, index) => (
              <path
                key={node.id}
                d={node.link}
                className={`hub-link${active === index ? " is-active" : ""}`}
              />
            ))}
          </motion.g>

          <motion.g style={{ x: midX, y: midY }}>
            {nodes.map((node, index) => {
              const on = active === index;
              return (
                <g
                  key={node.id}
                  className={`hub-node hub-node--${node.id}${on ? " is-active" : ""}`}
                >
                  <path d={node.box.silhouette} className="hub-face" />
                  <path d={node.box.top} className="hub-top" />
                  <path d={node.box.silhouette} className="hub-sil" />
                  <path d={node.box.crease} className="hub-crease" />
                  {node.id === "tools" && (
                    <>
                      <path d={toolStep.silhouette} className="hub-face" />
                      <path d={toolStep.silhouette} className="hub-sil" />
                      <path d={toolStep.crease} className="hub-crease" />
                    </>
                  )}
                  {node.id === "distro" && (
                    <>
                      <path d={distroRing} className="hub-crease" />
                      <path
                        d={line(iso(-4.45, 1.45, 0.56), iso(-3.35, 1.45, 0.56))}
                        className="hub-crease"
                      />
                      <path
                        d={line(iso(-3.35, 1.45, 0.56), iso(-3.35, 0.35, 0.56))}
                        className="hub-crease"
                      />
                    </>
                  )}
                  {node.id === "bots" && (
                    <>
                      <path
                        d={line(iso(3.65, 4.75, 0.56), iso(4.75, 4.75, 0.56))}
                        className="hub-crease"
                      />
                      <path
                        d={line(iso(4.75, 4.75, 0.56), iso(4.75, 3.65, 0.56))}
                        className="hub-crease"
                      />
                      {botEyes.map((eye, i) => (
                        <circle key={i} cx={eye[0]} cy={eye[1]} r="3.2" className="hub-eye" />
                      ))}
                    </>
                  )}
                  {on && <circle cx={node.anchor[0]} cy={node.anchor[1]} r="4" className="hub-node-mark" />}
                </g>
              );
            })}
          </motion.g>

          <motion.g style={{ x: hubX, y: hubY }}>
            <g className="hub-node hub-node--hub">
              <path d={hub.silhouette} className="hub-face" />
              <path d={hub.top} className="hub-top" />
              <path d={hub.silhouette} className="hub-sil" />
              <path d={hub.crease} className="hub-crease" />
              <path d={hubSeams} className="hub-crease" />
              <circle
                cx={hubTopCenter[0]}
                cy={hubTopCenter[1] - 2}
                r="5.5"
                className="hub-rest"
              />
              {active === null && (
                <circle
                  cx={hubTopCenter[0]}
                  cy={hubTopCenter[1] - 2}
                  r="5.5"
                  className="hub-pulse"
                />
              )}
            </g>
          </motion.g>
        </svg>
      </div>

      <div className="hub-readout" aria-live="polite">
        <span className="hub-readout-key">{activeNode ? activeNode.title : "Rest"}</span>
        <span className="hub-readout-text">
          {activeNode ? activeNode.blurb : "Hover a part of the diagram to see what we ship."}
        </span>
      </div>

      <div className="hub-tabs" role="group" aria-label="Explore what the hub connects">
        {nodes.map((node, index) => (
          <button
            key={node.id}
            type="button"
            className={`hub-tab${active === index ? " is-active" : ""}`}
            aria-pressed={selected === index}
            onPointerEnter={() => setHovered(index)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
            onClick={() => setSelected((current) => (current === index ? null : index))}
          >
            {node.title}
          </button>
        ))}
      </div>
    </div>
  );
}
