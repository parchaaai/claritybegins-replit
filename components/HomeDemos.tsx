"use client";

import { useState } from "react";
import { deck } from "@/lib/deck";
import { trialBySlug } from "@/lib/trials";
import { update, useClarity } from "@/lib/store";
import { L } from "./L";

export function ReactDemo() {
  const s = useClarity();
  const chef = deck.find((d) => d.id === "CB-CAR-258")!;
  const r = s.reactions[chef.id];
  const say = { no: "Noted. Knowing what you don't want counts too.", curious: "Curious is the best place to start. There's a trial for it.", love: "Saved. Chef will show up in your picks, with a trial to try." };
  return (
    <div className="demo">
      <div className="demo__lbl"><span>{chef.field}</span><span>Your reaction</span></div>
      <div className="demo__big">{chef.name}</div>
      <p className="demo__p">{chef.work}</p>
      <div className="demo__reacts">
        {(["no", "curious", "love"] as const).map((k) => (
          <button key={k} className={`react react--${k}`} aria-pressed={r === k} onClick={() => update((x) => ({ ...x, reactions: { ...x.reactions, [chef.id]: k } }))}>
            {k === "no" ? "Not for me" : k === "curious" ? "Curious" : "Love it"}
          </button>
        ))}
      </div>
      <div className="demo__out" aria-live="polite">{r ? say[r] : ""}</div>
    </div>
  );
}

const NEXT_DOOR = [
  ["Service Designer", "navigate", "You'd still study how people behave, but across a whole service: a hospital visit, a train journey."],
  ["Product Manager", "bloom", "You'd decide what gets built and why, rather than how it looks."],
  ["Behavioural Scientist", "sage", "You'd work out why people make the choices they do, with research instead of screens."],
  ["Content Strategist", "aspire", "You'd shape what an app or brand says, and in what order."],
];

export function NextDoorDemo() {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="demo">
      <div className="demo__lbl"><span>If you like</span><span>Try these too</span></div>
      <div className="demo__from"><span className="sign tone-aspire">UX Designer</span><span>uses the same muscles as</span></div>
      <div className="demo__chips">
        {NEXT_DOOR.map(([n, t], i) => (
          <button key={n} className={`chip tone-${t}`} aria-pressed={pick === i} onClick={() => setPick(i)}>{n}</button>
        ))}
      </div>
      <div className="demo__out" aria-live="polite">
        {pick === null ? "Tap one to see what's shared and what's different." : <><b>{NEXT_DOOR[pick][0]}:</b> {NEXT_DOOR[pick][2]}</>}
      </div>
    </div>
  );
}

export function TrialDemo() {
  const t = trialBySlug("ux-designer")!;
  const [pick, setPick] = useState<number | null>(null);
  const step = t.steps[0];
  return (
    <div className="demo">
      <div className="demo__lbl"><span>{t.role} · decision 1 of {t.steps.length}</span><span>{t.minutes} min trial</span></div>
      <p className="demo__p" style={{ marginTop: 16 }}>{t.setup}</p>
      <p className="demo__q">{step.prompt}</p>
      {step.choices.map((c, i) => (
        <button key={i} className={`choice ${pick === i ? "is-picked" : ""}`} disabled={pick !== null} onClick={() => setPick(i)}>{c.label}</button>
      ))}
      {pick !== null && (
        <>
          <div className="conseq">{step.choices[pick].consequence}</div>
          <div style={{ marginTop: 16 }}>
            <L to="/trial" q={{ t: t.slug }} className="btn btn--ink btn--sm">Finish this trial <span className="arr">→</span></L>
          </div>
        </>
      )}
    </div>
  );
}
