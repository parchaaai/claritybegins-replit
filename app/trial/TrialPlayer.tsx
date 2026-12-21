"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { trialBySlug, type Trial } from "@/lib/trials";
import { careerById } from "@/lib/data";
import { update, today, type Reflection } from "@/lib/store";
import { L } from "@/components/L";

const feelings: { r: Reflection; label: string; line: string }[] = [
  { r: "energised", label: "Energised", line: "I'd happily do more of this" },
  { r: "curious", label: "Curious", line: "Interesting, I want to know more" },
  { r: "bored", label: "Bored", line: "I kept wanting it to end" },
  { r: "drained", label: "Drained", line: "It took more out of me than it gave" },
];

export function TrialPlayer() {
  const t = trialBySlug(useSearchParams().get("t") || "");
  if (!t)
    return (
      <section className="section wrap">
        <h1 className="d2">We couldn&rsquo;t find that trial.</h1>
        <div className="actions"><L to="/try" className="btn">All trials</L></div>
      </section>
    );
  return <Player key={t.slug} t={t} />;
}

function Player({ t }: { t: Trial }) {
  const [stage, setStage] = useState<"brief" | "play" | "lens" | "reflect" | "done">("brief");
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);
  const [reflection, setReflection] = useState<Reflection | null>(null);
  const current = t.steps[step];
  const picked = picks[step];

  const finish = (r: Reflection) => {
    setReflection(r);
    update((x) => ({ ...x, trials: { ...x.trials, [t.slug]: { reflection: r, choices: picks, at: today() } } }));
    setStage("done");
  };

  const nextSlug = reflection === "energised" || reflection === "curious" ? t.next.similar : t.next.contrast;
  const next = trialBySlug(nextSlug);

  return (
    <section className="tp">
      <div className="wrap">
        <div className="tp__bar">
          <L to="/try" className="small textlink">All trials</L>
          <span className="small">
            {t.role} · {stage === "play" ? `Moment ${step + 1} of ${t.steps.length}` : stage === "brief" ? "Briefing" : stage === "lens" ? "Practitioner lens" : "Reflection"}
          </span>
        </div>

        {stage === "brief" && (
          <div className="tp__brief">
            <p className="label">{t.field} · about {t.minutes} minutes</p>
            <h1 className="d1">{t.title}</h1>
            <p className="tp__you">You are a {t.role}.</p>
            <p className="lede" style={{ color: "var(--ink)" }}>{t.setup}</p>
            <div className="actions">
              <button className="btn btn--primary" onClick={() => setStage("play")}>Begin the activity</button>
            </div>
            <p className="small" style={{ marginTop: 20 }}>
              An illustrative scenario written by ClarityBegins, to be reviewed by a practising Career Strategist. There&rsquo;s no score.
            </p>
          </div>
        )}

        {stage === "play" && current && (
          <div className="tp__play">
            <h2 className="d2">{current.prompt}</h2>
            {current.context && <p className="small">{current.context}</p>}
            <div className="tp__choices">
              {current.choices.map((c, i) => (
                <button
                  key={c.label}
                  className={`opt ${picked === i ? "is-on" : ""}`}
                  disabled={picked !== undefined && picked !== i}
                  onClick={() => picked === undefined && setPicks((p) => { const n = [...p]; n[step] = i; return n; })}
                >
                  <span className="opt__label">{c.label}</span>
                </button>
              ))}
            </div>
            {picked !== undefined && (
              <div className="tp__consequence">
                <p className="label">What happens</p>
                <p className="d3">{current.choices[picked].consequence}</p>
                <div className="actions">
                  <button className="btn btn--ink" onClick={() => (step + 1 < t.steps.length ? setStep(step + 1) : setStage("lens"))}>
                    {step + 1 < t.steps.length ? "Next moment" : "Hear from a practitioner"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {stage === "lens" && (
          <div className="tp__brief">
            <p className="label">The practitioner lens</p>
            <blockquote className="d2 it" style={{ margin: 0 }}>&ldquo;{t.lens}&rdquo;</blockquote>
            <p className="small" style={{ marginTop: 16 }}>Written by ClarityBegins for this preview, to be reviewed by a Career Strategist.</p>
            <div className="actions">
              <button className="btn btn--primary" onClick={() => setStage("reflect")}>How did that feel?</button>
            </div>
          </div>
        )}

        {stage === "reflect" && (
          <div className="tp__brief">
            <h1 className="d2">Be honest. How did that feel?</h1>
            <p className="lede">Not how well you did. How it felt to do.</p>
            <div className="ob__opts">
              {feelings.map((f) => (
                <button key={f.r} className="opt" onClick={() => finish(f.r)}>
                  <span className="opt__label">{f.label}</span>
                  <span className="opt__note">{f.line}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {stage === "done" && reflection && (
          <div className="tp__done">
            <p className="label">Saved to My Clarity · you felt {reflection}</p>
            <h1 className="d1">What this <em>reveals</em>, and what it doesn&rsquo;t.</h1>
            <div className="grid-2" style={{ marginTop: 40 }}>
              <div className="hair" style={{ ["--m" as string]: "var(--sage)", paddingTop: 14 }}>
                <p className="label">What it reveals</p>
                <p className="d3">{t.reveals}</p>
              </div>
              <div className="hair" style={{ ["--m" as string]: "var(--bloom)", paddingTop: 14 }}>
                <p className="label">What it does not prove</p>
                <p className="d3">{t.notProve}</p>
              </div>
            </div>
            <div className="tp__next plate">
              <div>
                <p className="label">Your next trial</p>
                {next && (
                  <>
                    <p className="d3">{next.title}</p>
                    <p className="muted">
                      {reflection === "energised" || reflection === "curious"
                        ? `You liked this. ${next.role} uses some of the same muscles in a different setting, so it tests whether it's the work or the topic you enjoyed.`
                        : `This didn't land. ${next.role} is a very different kind of work, so it helps you rule things in, not only out.`}
                    </p>
                  </>
                )}
              </div>
              <div className="actions" style={{ marginTop: 0 }}>
                {next && <L to="/trial" q={{ t: next.slug }} className="btn btn--primary">View this trial</L>}
                <L to="/career" q={{ id: t.careers[0] }} className="btn">Explore {careerById(t.careers[0])?.name || "the career"}</L>
                <L to="/decide" q={{ career: t.careers[0] }} className="btn">Talk to a Career Strategist</L>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
