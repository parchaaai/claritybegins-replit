"use client";

import { useEffect, useRef, useState } from "react";
import { deck, stages, pressures, pressurePathways } from "@/lib/deck";
import { careerById, categoryMarker, pathwayById } from "@/lib/data";
import { trialBySlug } from "@/lib/trials";
import { update, useClarity, type Reaction } from "@/lib/store";
import { L } from "@/components/L";

type Step = "intro" | "stage" | "pressure" | "swipe" | "picked";
const order: Step[] = ["intro", "stage", "pressure", "swipe", "picked"];

export function Onboarding() {
  const s = useClarity();
  const [step, setStep] = useState<Step>("intro");
  const [i, setI] = useState(0);
  const n = order.indexOf(step);
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  return (
    <section className="ob">
      <div className="wrap">
        <div className="ob__bar">
          <span className="label">Discover myself</span>
          {step !== "intro" && (
            <span className="small">
              Step {Math.min(n, 4)} of 4
            </span>
          )}
          <div className="ob__progress" aria-hidden="true">
            <span style={{ width: `${(n / 4) * 100}%` }} />
          </div>
        </div>

        {step === "intro" && (
          <div className="ob__intro">
            <h1 className="d1">
              Two questions matter. <em>Will this career suit me?</em> And what do I do next?
            </h1>
            <p className="lede">
              We start with you, not a catalogue of careers. A few taps about where you are, then a set of real careers to react to.
              You&rsquo;ll leave with a shortlist and the reason each one made it.
            </p>
            <div className="actions">
              <button className="btn btn--primary" onClick={() => setStep("stage")}>Discover myself</button>
            </div>
            <p className="small" style={{ marginTop: 20 }}>
              About five minutes. No sign-up. Saved only on this device, in My Clarity.
            </p>
          </div>
        )}

        {step === "stage" && (
          <div className="ob__q">
            <p className="ob__in">You&rsquo;re in.</p>
            <h1 className="d2">Where are you right now?</h1>
            <div className="ob__opts">
              {stages.map((o) => (
                <button
                  key={o.id}
                  className={`opt ${s.stage === o.id ? "is-on" : ""}`}
                  onClick={() => {
                    update((x) => ({ ...x, stage: o.id }));
                    setStep("pressure");
                  }}
                >
                  <span className="opt__label">{o.label}</span>
                  <span className="opt__note">{o.note}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === "pressure" && (
          <div className="ob__q">
            <h1 className="d2">What&rsquo;s pressing on you?</h1>
            <p className="lede">Pick any that are true. It changes what we show you next.</p>
            <div className="ob__opts ob__opts--multi">
              {pressures.map((o) => {
                const on = s.pressures.includes(o.id);
                return (
                  <button
                    key={o.id}
                    className={`opt ${on ? "is-on" : ""}`}
                    aria-pressed={on}
                    onClick={() =>
                      update((x) => ({ ...x, pressures: on ? x.pressures.filter((p) => p !== o.id) : [...x.pressures, o.id] }))
                    }
                  >
                    <span className="opt__label">{o.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="actions">
              <button className="btn" onClick={() => setStep("stage")}>Back</button>
              <button className="btn btn--primary" onClick={() => setStep("swipe")}>
                Show me careers
              </button>
            </div>
          </div>
        )}

        {step === "swipe" && <Swipe i={i} setI={setI} onDone={() => setStep("picked")} />}
        {step === "picked" && <Picked onRestart={() => { setI(0); setStep("swipe"); }} />}
      </div>
    </section>
  );
}

const reactions: { r: Reaction; label: string; key: string }[] = [
  { r: "no", label: "Not for me", key: "←" },
  { r: "curious", label: "Curious", key: "↓" },
  { r: "love", label: "Love it", key: "→" },
];

function Swipe({ i, setI, onDone }: { i: number; setI: (n: number) => void; onDone: () => void }) {
  const card = deck[i];
  const c = card ? careerById(card.id) : undefined;
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);

  const react = (r: Reaction) => {
    if (!card) return;
    update((x) => ({ ...x, reactions: { ...x.reactions, [card.id]: r } }));
    setDx(0);
    if (i + 1 >= deck.length) onDone();
    else setI(i + 1);
  };

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") react("no");
      if (e.key === "ArrowRight") react("love");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") react("curious");
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  if (!card || !c) return null;
  const hint = dx > 60 ? "Love it" : dx < -60 ? "Not for me" : "";

  return (
    <div className="sw">
      <div className="sw__head">
        <h1 className="d3">React to each career. Go with your gut.</h1>
        <span className="small">
          {i + 1} of {deck.length}
        </span>
      </div>
      <article
        className="sw__card plate"
        style={{ transform: `translateX(${dx}px) rotate(${dx / 40}deg)`, ["--m" as string]: categoryMarker(c.category) }}
        onPointerDown={(e) => {
          start.current = e.clientX;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => start.current !== null && setDx(e.clientX - start.current)}
        onPointerUp={() => {
          if (dx > 110) react("love");
          else if (dx < -110) react("no");
          else setDx(0);
          start.current = null;
        }}
      >
        <div className="sw__top hair">
          <span className="small">{c.category}</span>
          {hint && <span className="sw__hint">{hint}</span>}
        </div>
        <h2 className="d1 sw__name">{c.name}</h2>
        <dl className="sw__dl">
          <div>
            <dt>The work</dt>
            <dd>{card.work}</dd>
          </div>
          <div>
            <dt>The honest trade-off</dt>
            <dd>{card.tradeoff}</dd>
          </div>
          <div>
            <dt>A practitioner&rsquo;s lens</dt>
            <dd className="it sw__lens">&ldquo;{card.lens}&rdquo;</dd>
          </div>
        </dl>
        <p className="small sw__src">Lens written by ClarityBegins for this preview, to be reviewed by a Career Strategist.</p>
      </article>
      <div className="sw__btns">
        {reactions.map((r) => (
          <button key={r.r} className={`btn ${r.r === "love" ? "btn--primary" : ""}`} onClick={() => react(r.r)}>
            {r.label} <span className="small" aria-hidden="true">{r.key}</span>
          </button>
        ))}
      </div>
      <p className="small" style={{ textAlign: "center" }}>Swipe the card, use the buttons, or your arrow keys.</p>
    </div>
  );
}

function Picked({ onRestart }: { onRestart: () => void }) {
  const s = useClarity();
  const scored = deck
    .map((d, idx) => ({ d, idx, score: s.reactions[d.id] === "love" ? 2 : s.reactions[d.id] === "curious" ? 1 : 0 }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.idx - b.idx)
    .slice(0, 3);

  useEffect(() => {
    if (scored.length) update((x) => ({ ...x, shortlist: Array.from(new Set([...scored.map((p) => p.d.id), ...x.shortlist])).slice(0, 3) }));
    // run once when the shortlist is shown
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stageLabel = stages.find((x) => x.id === s.stage)?.label.toLowerCase();
  const chapters = Array.from(new Set(s.pressures.flatMap((p) => pressurePathways[p] || []))).slice(0, 3);

  if (!scored.length)
    return (
      <div className="ob__q">
        <h1 className="d2">Nothing clicked yet. That&rsquo;s useful too.</h1>
        <p className="lede">
          Saying no tells us something. The best next move is to try one piece of work and see how it feels, rather than read more.
        </p>
        <div className="actions">
          <L to="/try" className="btn btn--primary">Browse trials</L>
          <button className="btn" onClick={onRestart}>React again</button>
        </div>
      </div>
    );

  return (
    <div className="pk">
      <div className="pk__head">
        <p className="label">Picked for you</p>
        <h1 className="d1">
          Your first <em>edit.</em>
        </h1>
        <p className="lede">
          A first map, not a verdict. Each career made the edit for a reason you gave us. The next step is to try the work.
        </p>
      </div>
      <ol className="pk__list">
        {scored.map(({ d, score }, n) => {
          const c = careerById(d.id)!;
          const t = d.trial ? trialBySlug(d.trial) : undefined;
          const open = stageLabel && s.stage !== "Parent" && c.stages.includes(s.stage || "");
          return (
            <li key={d.id} className="pk__item" style={{ ["--m" as string]: categoryMarker(c.category) }}>
              <span className="pk__no">{n + 1}</span>
              <div>
                <span className="small">{c.category}</span>
                <h2 className="d2">{c.name}</h2>
                <p>
                  <b>Why it made the edit.</b> You said <em>{score === 2 ? "Love it" : "Curious"}</em>
                  {open ? `, and it's a route you can start preparing for from ${stageLabel}.` : "."} The work: {d.work.charAt(0).toLowerCase() + d.work.slice(1)}
                </p>
                <p className="muted">
                  <b>Watch out for.</b> {d.tradeoff}
                </p>
                <div className="actions" style={{ marginTop: 16 }}>
                  {t ? (
                    <L to="/trial" q={{ t: t.slug }} className="btn btn--primary">View this trial</L>
                  ) : (
                    <L to="/try" className="btn btn--primary">Find a related trial</L>
                  )}
                  <L to="/career" q={{ id: c.id }} className="btn">Explore this career</L>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      {chapters.length > 0 && (
        <div className="pk__chapters">
          <div className="chapter">
            <span className="chapter__no">+</span>
            <span className="chapter__name">Because of what&rsquo;s pressing on you</span>
          </div>
          <div className="ruled">
            {chapters.map((id) => {
              const p = pathwayById(id);
              if (!p) return null;
              return (
                <L key={id} to="/pathway" q={{ id }} className="pk__chapter">
                  <span className="d3">{p.name}</span>
                  <span className="muted">Myth: {p.myth}</span>
                </L>
              );
            })}
          </div>
        </div>
      )}
      <p className="small" style={{ marginTop: 32 }}>
        Saved to <L to="/my-clarity" className="textlink">My Clarity</L> on this device.{" "}
        <button className="textlink" style={{ background: "none", border: 0, cursor: "pointer" }} onClick={onRestart}>
          React again
        </button>
      </p>
    </div>
  );
}
