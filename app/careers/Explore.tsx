"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { careers, categories, categoryMarker, pathways, search } from "@/lib/data";
import { trialForCareer } from "@/lib/trials";
import { L } from "@/components/L";
import { CompareButton } from "@/components/CareerActions";
import { ReelPlate } from "@/components/ReelPlate";

// Decision moments students actually face, from the pathways database.
const moments = [
  { id: "P01", q: "Is PCM the only safe stream?" },
  { id: "P02", q: "PCB without MBBS?" },
  { id: "P04", q: "Is arts for people who couldn't get science?" },
  { id: "P09", q: "Is CA worth it?" },
  { id: "P16", q: "Thinking about architecture?" },
  { id: "P07", q: "Can psychology be a real career?" },
];

const suggestions = ["drawing", "maths", "people", "biology", "writing", "computers", "sports", "law"];

export function Explore() {
  const params = useSearchParams();
  const [q, setQ] = useState("");
  const [field, setField] = useState(params.get("field") || categories[0]);
  const results = useMemo(() => search(q), [q]);
  const list = q ? results : careers.filter((c) => c.category === field).sort((a, b) => a.priority - b.priority || a.name.localeCompare(b.name));

  return (
    <>
      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">ii.</span>
            <span className="chapter__name">Explore</span>
            <span className="chapter__aside">{categories.length} fields · {pathways.length} decision routes</span>
          </div>
          <div className="ex__head">
            <h1 className="d1">
              The World of <em>Careers</em>
            </h1>
            <div>
              <label htmlFor="q" className="label">Search the way you&rsquo;d say it</label>
              <input id="q" className="ex__search" placeholder="Try “biology but not doctor” or “maths and design”" value={q} onChange={(e) => setQ(e.target.value)} />
              <div className="ex__sugg">
                {suggestions.map((s) => (
                  <button key={s} className="tag" onClick={() => setQ(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {!q && (
        <section className="section--tight">
          <div className="wrap">
            <div className="chapter">
              <span className="chapter__no">01</span>
              <span className="chapter__name">Start from a decision you&rsquo;re facing</span>
              <L to="/pathways" className="chapter__aside textlink">All {pathways.length} decision routes</L>
            </div>
            <div className="moments">
              {moments.map((m, i) => {
                const p = pathways.find((x) => x.id === m.id);
                if (!p) return null;
                return (
                  <L key={m.id} to="/pathway" q={{ id: m.id }} className="moment">
                    <span className="moment__no">{String(i + 1).padStart(2, "0")}</span>
                    <span className="d3">{m.q}</span>
                    <span className="small">{p.name}</span>
                  </L>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {!q && (
        <section className="section--tight">
          <div className="wrap">
            <div className="chapter">
              <span className="chapter__no">02</span>
              <span className="chapter__name">Watch the work</span>
              <span className="chapter__aside">Reels from people who do it</span>
            </div>
            <div className="reels">
              <ReelPlate field="Design" title="A day redesigning one screen" />
              <ReelPlate field="Health" title="What a physio actually does" />
              <ReelPlate field="Food" title="Service at 8 pm" />
              <ReelPlate field="Data" title="The question before the model" />
              <ReelPlate field="Policy" title="One page for a busy minister" />
            </div>
          </div>
        </section>
      )}

      <section className="section--tight" id="browse">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">{q ? "→" : "03"}</span>
            <span className="chapter__name">{q ? `${results.length} careers match “${q}”` : "Browse by field"}</span>
            {q && (
              <button className="chapter__aside textlink" style={{ background: "none", border: 0, cursor: "pointer" }} onClick={() => setQ("")}>
                Clear search
              </button>
            )}
          </div>
          <div className={q ? "" : "ex__browse"}>
            {!q && (
              <nav className="ex__fields" aria-label="Fields">
                {categories.map((c) => (
                  <button key={c} className={`ex__field ${c === field ? "is-on" : ""}`} style={{ ["--m" as string]: categoryMarker(c) }} onClick={() => setField(c)}>
                    <span className="marker" />
                    {c}
                  </button>
                ))}
              </nav>
            )}
            <div className="ex__list ruled">
              {list.map((c) => {
                const t = trialForCareer(c.id);
                return (
                  <div key={c.id} className="ex__row">
                    <L to="/career" q={{ id: c.id }} className="ex__name">
                      {c.name}
                    </L>
                    <span className="ex__meta small">
                      {q ? `${c.category} · ` : ""}
                      {c.sub}
                    </span>
                    <span className="ex__tools">
                      {t && (
                        <L to="/trial" q={{ t: t.slug }} className="tag tag--ignite">Trial</L>
                      )}
                      <CompareButton id={c.id} small />
                    </span>
                  </div>
                );
              })}
              {q && !results.length && <p className="muted" style={{ padding: "20px 0" }}>Nothing yet. Try fewer words, or a subject you enjoy.</p>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
