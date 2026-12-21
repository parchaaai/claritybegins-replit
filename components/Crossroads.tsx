"use client";

import { useEffect, useState } from "react";
import { deck } from "@/lib/deck";
import { update, useClarity, toggleIn } from "@/lib/store";
import { L } from "./L";

const tones = ["aspire", "navigate", "bloom", "sage", "ignite"];
export const toneFor = (id: string) => tones[Math.max(0, deck.findIndex((c) => c.id === id)) % tones.length];

// Each sign: career id, one-line hook, side of the pole, tilt, vertical position (%).
const SIGNS: [string, string, "r" | "l", number, number][] = [
  ["CB-CAR-033", "Find out why people quit an app", "r", -2.5, 6],
  ["CB-CAR-258", "Same dish, perfect, all night", "l", 2.5, 17],
  ["CB-CAR-013", "Most of the job is preparation", "r", 1.5, 29],
  ["CB-CAR-215", "Listening is the skill", "l", -2, 41],
  ["CB-CAR-003", "Ask messy data a good question", "r", -2.5, 53],
  ["CB-CAR-032", "Write for people who must decide", "l", 2, 65],
];

export function Crossroads() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="cross" aria-label="Careers you could walk towards">
      <div className="cross__hint">
        Pick a sign. Each one is a job you can try.
        <svg width="60" height="38" viewBox="0 0 60 38" fill="none" aria-hidden="true">
          <path d="M56 3C40 6 22 14 10 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M4 26l6 7 8-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="cross__pole" />
      {SIGNS.map(([id, hook, side, r, top], i) => {
        const c = deck.find((d) => d.id === id)!;
        return (
          <button
            key={id}
            className={`sign csign csign--${side} tone-${toneFor(id)}`}
            style={{ ["--r" as string]: `${r}deg`, ["--i" as string]: i, top: `${top}%` }}
            onClick={() => setOpen(id)}
          >
            <span className="csign__go" aria-hidden="true">{side === "r" ? "→" : "←"}</span>
            <span className="csign__nm">{c.name}</span>
            <span className="csign__ds">{hook}</span>
          </button>
        );
      })}
      <div className="cross__base" />
      <div className="cross__here">
        <span className="cross__pin" />
        You are here<small>· choosing what&rsquo;s next</small>
      </div>
      {open && <Peek id={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

export function Peek({ id, onClose }: { id: string; onClose: () => void }) {
  const s = useClarity();
  const c = deck.find((d) => d.id === id)!;
  const inList = s.shortlist.includes(id);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="peek" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`peek__card tone-${toneFor(id)}`} role="dialog" aria-modal="true" aria-label={c.name}>
        <button className="peek__x" onClick={onClose} aria-label="Close" autoFocus>✕</button>
        <div className="peek__top">
          <span className="eyebrow">{c.field}</span>
          <h2 className="d2">{c.name}</h2>
        </div>
        <div className="peek__body">
          <div><h6>The work, on an ordinary day</h6><p>{c.work}</p></div>
          <div><h6>The catch</h6><p>{c.tradeoff}</p></div>
          <div><h6>What people who do it tend to say</h6><p className="peek__lens">&ldquo;{c.lens}&rdquo;</p></div>
          <div className="peek__actions">
            {c.trial ? (
              <L to="/trial" q={{ t: c.trial }} className="btn btn--primary">View this trial <span className="arr">→</span></L>
            ) : (
              <L to="/career" q={{ id }} className="btn btn--primary">See the full career <span className="arr">→</span></L>
            )}
            <button
              className="btn"
              disabled={!inList && s.shortlist.length >= 3}
              onClick={() => update((x) => ({ ...x, shortlist: toggleIn(x.shortlist, id) }))}
            >
              {inList ? "On your shortlist ✓" : s.shortlist.length >= 3 ? "Shortlist is full" : "Add to shortlist"}
            </button>
          </div>
          <p className="small">Written by ClarityBegins for this preview. A Career Strategist checks every card before launch.</p>
        </div>
      </div>
    </div>
  );
}
