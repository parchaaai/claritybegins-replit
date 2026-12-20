"use client";

import { useClarity } from "@/lib/store";
import { trials } from "@/lib/trials";

// The evidence ladder: what you said, what you tried, what you discussed. Never an aptitude score.
export function TrialProgress() {
  const s = useClarity();
  const tried = Object.keys(s.trials).length;
  const rungs = [
    { k: "Said", v: Object.keys(s.reactions).length ? "You reacted to careers" : "React to careers in Discover", on: Object.keys(s.reactions).length > 0 },
    { k: "Tried", v: tried ? `${tried} of ${trials.length} trials done` : "Do one trial", on: tried > 0 },
    { k: "Discussed", v: s.requests.length ? "Conversation requested" : "Talk to a Career Strategist", on: s.requests.length > 0 },
  ];
  return (
    <div className="ladder">
      <span className="label">Your evidence ladder</span>
      <ol>
        {rungs.map((r) => (
          <li key={r.k} className={r.on ? "is-on" : ""}>
            <b>{r.k}</b> <span className="small">{r.v}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
