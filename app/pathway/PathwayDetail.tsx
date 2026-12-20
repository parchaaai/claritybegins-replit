"use client";

import { useSearchParams } from "next/navigation";
import { careerById, pathwayById } from "@/lib/data";
import { trialForCareer } from "@/lib/trials";
import { L } from "@/components/L";
import { Evidence } from "@/components/Evidence";

export function PathwayDetail() {
  const p = pathwayById(useSearchParams().get("id") || "");
  if (!p)
    return (
      <section className="section wrap">
        <h1 className="d2">We couldn&rsquo;t find that route.</h1>
        <div className="actions"><L to="/pathways" className="btn">All decision routes</L></div>
      </section>
    );
  const linked = p.careers.map(careerById).filter((c): c is NonNullable<typeof c> => !!c);
  const facts: [string, string][] = [
    ["Entry stream", p.stream],
    ["Entrance or admission route", p.route],
    ["Typical duration", p.duration],
    ["Well-known institutions", `${p.institutions} (examples, not a ranking)`],
    ["Key skills", p.skills],
  ];

  return (
    <article>
      <section className="section--tight">
        <div className="wrap">
          <p className="small crumbs">
            <L to="/careers">World of Careers</L> / <L to="/pathways">Decision routes</L> / {p.group}
          </p>
          <h1 className="d1 pw__title">{p.name}</h1>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className="pw__myth">
            <div>
              <p className="label">The myth</p>
              <p className="d2">&ldquo;{p.myth}&rdquo;</p>
            </div>
            <div>
              <p className="label">The reality</p>
              <p className="lede" style={{ color: "var(--ink)" }}>{p.reality}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap grid-2">
          <div>
            <p className="label">Who it suits</p>
            <p className="d3">{p.suits}</p>
          </div>
          <div>
            <p className="label">Who it may not suit</p>
            <p className="d3">{p.notFor}</p>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className="pw__step plate">
            <p className="label">A real first step this month</p>
            <p className="d3">{p.firstStep}</p>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap cd__understand">
          <dl className="facts ruled">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div>
              <dt>Cost and pay</dt>
              <dd className="muted">Not shown yet. We publish money figures only once each is verified with a source and date.</dd>
            </div>
          </dl>
          <Evidence state={p.verification} checked={p.checked} sources={p.sources} />
        </div>
      </section>

      {linked.length > 0 && (
        <section className="section--tight">
          <div className="wrap">
            <div className="chapter">
              <span className="chapter__no">→</span>
              <span className="chapter__name">Careers this route leads to</span>
            </div>
            <ul className="near ruled">
              {linked.map((c) => {
                const t = trialForCareer(c.id);
                return (
                  <li key={c.id}>
                    <L to="/career" q={{ id: c.id }}>{c.name}</L>
                    {t ? <L to="/trial" q={{ t: t.slug }} className="tag tag--ignite">Trial open</L> : <span className="small">{c.category}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
