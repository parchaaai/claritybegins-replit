"use client";

import { useMemo, useState } from "react";
import { careerById, search, type Career } from "@/lib/data";
import { trialForCareer } from "@/lib/trials";
import { useClarity, update } from "@/lib/store";
import { L } from "@/components/L";

const rows: [string, (c: Career) => string][] = [
  ["Field", (c) => c.category],
  ["Stream", (c) => c.stream],
  ["Typical qualification", (c) => c.degree],
  ["Entrance route", (c) => c.exams],
  ["Core skills", (c) => c.skills],
  ["In government", (c) => c.govt],
  ["In the private sector", (c) => c.private],
  ["Remote work possible", (c) => c.remote],
  ["Start your own", (c) => c.entrepreneurship],
  ["Pay", () => "Not shown until verified"],
];

export function CompareView() {
  const s = useClarity();
  const [q, setQ] = useState("");
  const hits = useMemo(() => search(q).filter((c) => !s.compare.includes(c.id)).slice(0, 6), [q, s.compare]);
  const list = s.compare.map(careerById).filter((c): c is Career => !!c);

  return (
    <section className="section--tight">
      <div className="wrap">
        <div className="chapter">
          <span className="chapter__no">ii.</span>
          <span className="chapter__name">Explore · Compare</span>
          <span className="chapter__aside">Start with two. Compare as many as you need.</span>
        </div>
        <h1 className="d1" style={{ marginBottom: 32 }}>
          Side by side, the trade-offs <em>show.</em>
        </h1>
        <div className="cmp__add">
          <label htmlFor="add" className="label">Add a career</label>
          <input id="add" className="ex__search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a career or a subject" />
          {q && (
            <div className="ex__sugg">
              {hits.map((c) => (
                <button key={c.id} className="tag" onClick={() => { update((x) => ({ ...x, compare: [...x.compare, c.id] })); setQ(""); }}>
                  + {c.name}
                </button>
              ))}
            </div>
          )}
        </div>
        {list.length === 0 ? (
          <p className="lede" style={{ marginTop: 40 }}>
            Nothing to compare yet. Add careers above, or use &ldquo;+ Compare&rdquo; anywhere in the <L to="/careers" className="textlink">World of Careers</L>.
          </p>
        ) : (
          <div className="cmp scroll">
            <table>
              <thead>
                <tr>
                  <th />
                  {list.map((c) => (
                    <th key={c.id}>
                      <L to="/career" q={{ id: c.id }} className="cmp__name">{c.name}</L>
                      <button className="small cmp__rm" onClick={() => update((x) => ({ ...x, compare: x.compare.filter((i) => i !== c.id) }))}>
                        Remove
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([k, f]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    {list.map((c) => (
                      <td key={c.id} className={k === "Pay" ? "muted" : ""}>{f(c) || "—"}</td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row">Feel the work</th>
                  {list.map((c) => {
                    const t = trialForCareer(c.id);
                    return (
                      <td key={c.id}>
                        {t ? <L to="/trial" q={{ t: t.slug }} className="textlink">View this trial</L> : <span className="muted">No trial yet</span>}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}
        <p className="small" style={{ marginTop: 24 }}>Route details come from our career research database and are guidance. Check each institution before you apply.</p>
      </div>
    </section>
  );
}
