"use client";

import { useClarity, update } from "@/lib/store";
import { careerById } from "@/lib/data";
import { L } from "./L";

/** A quiet bar that follows you while you collect careers to compare. Never capped at two. */
export function CompareTray() {
  const s = useClarity();
  if (!s.compare.length) return null;
  return (
    <div className="tray" role="region" aria-label="Compare">
      <div className="wrap tray__row">
        <span className="label">Comparing</span>
        <div className="tray__items">
          {s.compare.map((id) => (
            <button key={id} className="tag" onClick={() => update((x) => ({ ...x, compare: x.compare.filter((c) => c !== id) }))} aria-label={`Remove ${careerById(id)?.name}`}>
              {careerById(id)?.name} ×
            </button>
          ))}
        </div>
        <L to="/compare" className="btn btn--ink btn--sm">
          {s.compare.length < 2 ? "Add one more to compare" : `Compare ${s.compare.length}`}
        </L>
      </div>
    </div>
  );
}
