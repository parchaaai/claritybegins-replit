"use client";

import { update, useClarity, toggleIn } from "@/lib/store";

export function CompareButton({ id, small }: { id: string; small?: boolean }) {
  const s = useClarity();
  const on = s.compare.includes(id);
  return (
    <button
      className={`btn ${small ? "btn--sm" : ""} ${on ? "btn--ink" : ""}`}
      aria-pressed={on}
      onClick={() => update((x) => ({ ...x, compare: toggleIn(x.compare, id) }))}
    >
      {on ? "In compare ✓" : "+ Compare"}
    </button>
  );
}

export function ShortlistButton({ id }: { id: string }) {
  const s = useClarity();
  const on = s.shortlist.includes(id);
  const full = !on && s.shortlist.length >= 3;
  return (
    <button
      className={`btn ${on ? "btn--ink" : ""}`}
      aria-pressed={on}
      disabled={full}
      title={full ? "Your shortlist holds three. Remove one in My Clarity first." : undefined}
      onClick={() => update((x) => ({ ...x, shortlist: toggleIn(x.shortlist, id) }))}
    >
      {on ? "On my shortlist ✓" : full ? "Shortlist is full (3)" : "Add to shortlist"}
    </button>
  );
}
