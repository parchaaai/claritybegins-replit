"use client";

import { useState } from "react";
import { useClarity, update } from "@/lib/store";
import { careerById } from "@/lib/data";
import { trialBySlug } from "@/lib/trials";
import { stages } from "@/lib/deck";
import { L } from "@/components/L";

export function MyClarity() {
  const s = useClarity();
  const [text, setText] = useState(s.nextStep?.text || "");
  const [date, setDate] = useState(s.nextStep?.date || "");
  const [copied, setCopied] = useState(false);
  const trialsDone = Object.entries(s.trials);
  const stage = stages.find((x) => x.id === s.stage)?.label;

  const family = [
    "My Clarity, from ClarityBegins",
    stage ? `Where I am: ${stage}` : "",
    `Shortlist: ${s.shortlist.map((id) => careerById(id)?.name).join(", ") || "not yet"}`,
    `Trials done: ${trialsDone.map(([slug, v]) => `${trialBySlug(slug)?.title} (felt ${v.reflection})`).join("; ") || "none yet"}`,
    s.nextStep?.text ? `Next step: ${s.nextStep.text} by ${s.nextStep.date}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const goals = [
    { k: "Shortlist of three or fewer", on: s.shortlist.length > 0 && s.shortlist.length <= 3 },
    { k: "One trial done", on: trialsDone.length > 0 },
    { k: "One comparison", on: s.compare.length >= 2 },
    { k: "A dated next step", on: !!s.nextStep?.date },
  ];

  return (
    <section className="section--tight">
      <div className="wrap">
        <div className="chapter">
          <span className="chapter__no">✦</span>
          <span className="chapter__name">My Clarity</span>
          <span className="chapter__aside">Saved on this device only</span>
        </div>
        <h1 className="d1" style={{ marginBottom: 40 }}>
          Where you are, <em>so far.</em>
        </h1>

        <div className="mc__goals">
          {goals.map((g) => (
            <div key={g.k} className={`mc__goal ${g.on ? "is-on" : ""}`}>
              <span>{g.on ? "●" : "○"}</span> {g.k}
            </div>
          ))}
        </div>

        <div className="grid-2" style={{ marginTop: 56 }}>
          <div>
            <h2 className="d3">My shortlist</h2>
            <ul className="near ruled" style={{ marginTop: 12 }}>
              {s.shortlist.map((id) => (
                <li key={id}>
                  <L to="/career" q={{ id }}>{careerById(id)?.name}</L>
                  <button className="small cmp__rm" onClick={() => update((x) => ({ ...x, shortlist: x.shortlist.filter((i) => i !== id) }))}>Remove</button>
                </li>
              ))}
              {!s.shortlist.length && <li className="muted">Empty. <L to="/discover" className="textlink">Discover myself</L> builds one.</li>}
            </ul>
          </div>
          <div>
            <h2 className="d3">Trials I&rsquo;ve done</h2>
            <ul className="near ruled" style={{ marginTop: 12 }}>
              {trialsDone.map(([slug, v]) => (
                <li key={slug}>
                  <L to="/trial" q={{ t: slug }}>{trialBySlug(slug)?.title}</L>
                  <span className="small">Felt {v.reflection} · {v.at}</span>
                </li>
              ))}
              {!trialsDone.length && <li className="muted">None yet. <L to="/try" className="textlink">Try a Career</L></li>}
            </ul>
          </div>
        </div>

        <div className="grid-2" style={{ marginTop: 56 }}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              update((x) => ({ ...x, nextStep: { text, date } }));
            }}
          >
            <h2 className="d3" style={{ marginBottom: 16 }}>My next step</h2>
            <div className="field">
              <label htmlFor="ns">One real thing I&rsquo;ll do</label>
              <input id="ns" value={text} onChange={(e) => setText(e.target.value)} placeholder="Try one CLAT sample section" />
            </div>
            <div className="field">
              <label htmlFor="nd">By</label>
              <input id="nd" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <button className="btn btn--ink" type="submit">Save my next step</button>
          </form>
          <div>
            <h2 className="d3" style={{ marginBottom: 16 }}>Family card</h2>
            <pre className="mc__card plate">{family}</pre>
            <button
              className="btn"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(family);
                  setCopied(true);
                } catch {
                  setCopied(false);
                }
              }}
            >
              {copied ? "Copied" : "Copy to share with family"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
