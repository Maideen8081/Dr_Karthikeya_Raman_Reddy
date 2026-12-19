"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MousePointerClick,
  Droplets,
  Eye,
  Flame,
  MoveVertical,
  Siren,
  Stethoscope,
  Waves,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ImageAsset } from "@/types";
import { warningSigns } from "@/data/faqs";

export type ResolvedSymptom = {
  id: string;
  label: string;
  short: string;
  explainer: string;
  urgent?: string;
  conditions: { slug: string; name: string; summary: string; image: ImageAsset }[];
  procedures: { slug: string; name: string; usedFor: string }[];
};

const icons: Record<string, LucideIcon> = {
  heartburn: Flame,
  jaundice: Eye,
  "liver-report": Droplets,
  "upper-pain": Zap,
  swallowing: MoveVertical,
  "bowel-change": Waves,
  bloating: Wind,
};

/* Wheel geometry, in the 600 × 600 viewBox. Petals are ring sectors with an even gap between them;
   a thick round-joined stroke in the fill colour softens their corners. */
const SIZE = 600;
const C = SIZE / 2;
const INNER = 150;
const OUTER = 296;
const ROUND = 36;
const GAP = ROUND / 2 + 6;

function petalPath(i: number, count: number) {
  const step = (2 * Math.PI) / count;
  const mid = -Math.PI / 2 + i * step;
  const r1 = INNER + ROUND / 2;
  const r2 = OUTER - ROUND / 2;
  const at = (r: number, a: number) => `${(C + r * Math.cos(a)).toFixed(2)} ${(C + r * Math.sin(a)).toFixed(2)}`;
  const o = Math.asin(GAP / r2);
  const n = Math.asin(GAP / r1);
  return [
    `M${at(r2, mid - step / 2 + o)}`,
    `A${r2} ${r2} 0 0 1 ${at(r2, mid + step / 2 - o)}`,
    `L${at(r1, mid + step / 2 - n)}`,
    `A${r1} ${r1} 0 0 0 ${at(r1, mid - step / 2 + n)}`,
    "Z",
  ].join("");
}

function petalCentre(i: number, count: number) {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / count;
  const r = (INNER + OUTER) / 2 + 4;
  return { left: `${((C + r * Math.cos(a)) / SIZE) * 100}%`, top: `${((C + r * Math.sin(a)) / SIZE) * 100}%` };
}

const pad = (n: number) => String(n).padStart(2, "0");

export function SymptomTabs({ symptoms }: { symptoms: ResolvedSymptom[] }) {
  const [active, setActive] = useState(0);
  // Starts closed: only the wheel shows, centred. Choosing a symptom slides it left and opens the panel.
  const [open, setOpen] = useState(false);
  // Plays the petal entrance once, when the wheel first scrolls into view.
  const wheelRef = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  // "Armed" hides the wheel until it is seen. Set only once this script runs, so without JS it shows normally.
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const el = wheelRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Starts a little before the wheel reaches the screen, so the reader never scrolls past an empty space.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setArmed(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0, rootMargin: "0px 0px 20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // 3D tilt: the wheel leans toward the cursor. Written straight to CSS variables, so React does not re-render.
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--rx", `${(-y * 16).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--ry", `${(x * 16).toFixed(2)}deg`);
  };
  const untilt = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  };
  const count = symptoms.length;
  const show = (i: number) => {
    setActive(i);
    setOpen(true);
  };
  const move = (step: number) => show((active + step + count) % count);
  const choose = (i: number) => {
    // Choosing the open symptom again closes the panel.
    if (open && i === active) return setOpen(false);
    show(i);
  };

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const next = ["ArrowRight", "ArrowDown"].includes(e.key);
    if (!next && !["ArrowLeft", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const index = (active + (next ? 1 : -1) + count) % count;
    show(index);
    e.currentTarget.querySelectorAll("button")[index].focus({ preventScroll: true });
  }

  return (
    <>
      <div className={open ? "guide-layout" : "guide-layout is-closed"}>
        <select className="guide-select" aria-label="Choose a symptom" value={active}
          onChange={e => show(Number(e.target.value))}>
          {symptoms.map((s, i) => <option key={s.id} value={i}>{s.label}</option>)}
        </select>
        <div ref={wheelRef} className={["guide-wheel", armed && "is-armed", seen && "is-seen"].filter(Boolean).join(" ")} role="group" aria-label="Symptoms" onKeyDown={onKeyDown}
          onPointerMove={tilt} onPointerLeave={untilt}
          style={{ "--active": active, "--n": count } as CSSProperties}>
          <svg aria-hidden="true" className="absolute size-0">
            <defs>
              <linearGradient id="petal-active" x2="1" y2="1">
                <stop stopColor="var(--color-brand)" />
                <stop offset="1" stopColor="var(--color-accent-deep)" />
              </linearGradient>
              <linearGradient id="petal-outline" x2="1" y2=".35">
                <stop stopColor="var(--guide-gold)" />
                <stop offset=".46" stopColor="#ffe39a" />
                <stop offset=".55" stopColor="#fff7d2" />
                <stop offset="1" stopColor="var(--guide-gold)" />
              </linearGradient>
            </defs>
          </svg>
          {symptoms.map((s, i) => {
            const Icon = icons[s.id] ?? Stethoscope;
            const d = petalPath(i, count);
            return (
              <button key={s.id} type="button" aria-pressed={open && i === active} aria-expanded={open && i === active} aria-controls="symptom-panel"
                aria-label={s.label} onClick={() => choose(i)} style={{ "--i": i, "--n": count } as CSSProperties}>
                <svg className="petal-shape" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true" strokeLinejoin="round">
                  {/* The petal's side wall: a copy set lower, so each petal reads as a raised 3D tile. */}
                  <path className="petal-depth" d={d} strokeWidth={ROUND + 2} transform="translate(0 9)" />
                  <path d={d} strokeWidth={ROUND + (open && i === active ? 6 : 2)} stroke="url(#petal-outline)" />
                  <path className="petal-face" d={d} strokeWidth={ROUND} />
                </svg>
                <span className="type-petal" style={petalCentre(i, count)}>
                  <Icon strokeWidth={1.6} aria-hidden="true" />
                  {s.short}
                </span>
              </button>
            );
          })}
          <div className="guide-centre">
            <Image src="/images/symptom-shield.png" alt="" fill unoptimized />
          </div>
        </div>

        <div id="symptom-panel" aria-live="polite" inert={!open}>
          <svg aria-hidden="true" width="0" height="0" className="absolute">
            <defs>
              <clipPath id="guide-curve" clipPathUnits="objectBoundingBox">
                <path d="M0 1 C.22 .94 .18 .62 .31 .32 Q.43 0 .62 0 H1 V1 Z" />
              </clipPath>
            </defs>
          </svg>
          {symptoms.map((s, i) => (
            <article key={s.id} aria-hidden={i !== active} inert={i !== active}>
              <div className="guide-overview">
                <div className="guide-photo">
                  <Image src={s.conditions[0].image.src} alt="" fill sizes="(min-width: 1100px) 32vw, 45vw" />
                </div>
                <div className="guide-copy">
                  <p className="guide-count"><strong>{pad(i + 1)}</strong> / {pad(count)}
                    <span className="guide-dots" aria-hidden="true">
                      {symptoms.map((item, index) => <i key={item.id} className={index === i ? "current" : undefined} />)}
                    </span>
                  </p>
                  <h3 className="type-guide-title">{s.label.slice(0, s.label.lastIndexOf(" "))} <span>{s.label.split(" ").at(-1)}</span></h3>
                  <p>{s.explainer}</p>
                </div>
              </div>
              <div className="guide-tests">
                <svg viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="6" width="52" height="43" rx="4" />
                  <rect x="10" y="13" width="38" height="29" rx="1" />
                  <path d="M26 18q-1 9 5 6c8-6 13 12 1 12q-10-3-12 2m4-17q6 11-5 11l-2 4M18 75C20 39 70 104 70 46V35m-5-15h10v13l-5 6-5-6zM68 20v-5h4v5" />
                </svg>
                <h4>Procedures used</h4>
                <ul>{s.procedures.map(p => (
                  <li key={p.slug}>
                    <b>{p.name}</b>
                    <span>{p.usedFor}</span>
                  </li>
                ))}</ul>
              </div>
              <div className="guide-warning">
                <Siren aria-hidden="true" strokeWidth={1.5} /><h4>When to seek urgent care</h4>
                {s.urgent ? <p>{s.urgent}</p> : (
                  <ul>{warningSigns.slice(0, 4).map(sign => <li key={sign.title}>{sign.title}</li>)}</ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="guide-footer">
        {open ? (
          <div className="guide-controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous symptom"><ChevronLeft /></button>
            <span aria-hidden="true"><strong>{pad(active + 1)}</strong> / {pad(count)}</span>
            <button type="button" onClick={() => move(1)} aria-label="Next symptom"><ChevronRight /></button>
          </div>
        ) : (
          <p className="guide-hint">
            <MousePointerClick aria-hidden="true" />
            Click a symptom on the wheel to see what it can mean, the procedures used and when to seek urgent care
          </p>
        )}
      </div>
    </>
  );
}
