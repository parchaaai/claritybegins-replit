"use client";

import { useSearchParams } from "next/navigation";
import { careerById, categoryMarker, pathwaysFor, pivots, sameField } from "@/lib/data";
import { trialForCareer } from "@/lib/trials";
import { deck } from "@/lib/deck";
import { L } from "@/components/L";
import { CompareButton, ShortlistButton } from "@/components/CareerActions";
import { ReelPlate } from "@/components/ReelPlate";
import { Evidence } from "@/components/Evidence";

export function CareerDetail() {
  const id = useSearchParams().get("id") || "";
  const c = careerById(id);
  if (!c)
    return (
      <section className="section wrap">
        <h1 className="d2">We couldn&rsquo;t find that career.</h1>
        <div className="actions"><L to="/careers" className="btn">Back to the World of Careers</L></div>
      </section>
    );

  const t = trialForCareer(c.id);
  const card = deck.find((d) => d.id === c.id);
  const routes = pathwaysFor(c.id);
  const near = sameField(c);
  const piv = pivots(c);
  const rows: [string, string][] = [
    ["Stream", c.stream],
    ["Helpful subjects", c.subjects],
    ["Typical qualification", c.degree],
    ["Entrance route", c.exams],
    ["Core skills", c.skills],
    ["In government", c.govt],
    ["In the private sector", c.private],
    ["Remote work possible", c.remote],
    ["Can you start your own?", c.entrepreneurship],
  ].filter((r): r is [string, string] => !!r[1]);

  return (
    <article style={{ ["--m" as string]: categoryMarker(c.category) }}>
      <section className="section--tight">
        <div className="wrap">
          <p className="small crumbs">
            <L to="/careers">World of Careers</L> / <L to="/careers" q={{ field: c.category }}>{c.category}</L>
          </p>
          <div className="cd__head hair">
            <h1 className="d1">{c.name}</h1>
            <p className="lede">{card ? card.work : c.sub}</p>
            <div className="actions">
              {t && <L to="/trial" q={{ t: t.slug }} className="btn btn--primary">View this trial</L>}
              <ShortlistButton id={c.id} />
              <CompareButton id={c.id} />
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">01</span>
            <span className="chapter__name">See the work</span>
          </div>
          <div className="cd__see">
            <ReelPlate field={c.category} title={`A day as a ${c.name}`} />
            <div>
              {card && (
                <>
                  <p className="label">The honest trade-off</p>
                  <p className="d3" style={{ marginBottom: 24 }}>{card.tradeoff}</p>
                  <p className="label">A practitioner&rsquo;s lens</p>
                  <p className="it" style={{ fontSize: 24 }}>&ldquo;{card.lens}&rdquo;</p>
                  <p className="small">Written by ClarityBegins for this preview, to be reviewed by a Career Strategist.</p>
                </>
              )}
              {t ? (
                <L to="/trial" q={{ t: t.slug }} className="cd__trial plate">
                  <span className="label">Try a Career · {t.minutes} minutes</span>
                  <span className="d3">{t.title}</span>
                  <span className="textlink arrow" style={{ alignSelf: "start" }}>View this trial</span>
                </L>
              ) : (
                <div className="cd__trial plate">
                  <span className="label">Try a Career</span>
                  <span className="d3">No trial for this career yet.</span>
                  <L to="/try" className="textlink arrow" style={{ alignSelf: "start" }}>See trials in other fields</L>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">02</span>
            <span className="chapter__name">Understand the route</span>
          </div>
          <div className="cd__understand">
            <dl className="facts ruled">
              {rows.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
              <div>
                <dt>Pay</dt>
                <dd className="muted">Not shown yet. We only publish pay with a source, a place and a date.</dd>
              </div>
            </dl>
            <Evidence state={`From our career research database (${c.sourceType.toLowerCase()} source). Route details are guidance; check each institution before you apply.`} sources={c.source} />
          </div>
          {routes.length > 0 && (
            <div className="cd__routes">
              <p className="label">Decision routes that lead here</p>
              <div className="ruled">
                {routes.map((p) => (
                  <L key={p.id} to="/pathway" q={{ id: p.id }} className="pk__chapter">
                    <span className="d3">{p.name}</span>
                    <span className="muted">Myth: {p.myth}</span>
                  </L>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">03</span>
            <span className="chapter__name">Decide</span>
          </div>
          <div className="grid-2">
            <div>
              <h2 className="d3" style={{ marginBottom: 12 }}>In the same field</h2>
              <ul className="near ruled">
                {near.map((x) => (
                  <li key={x.id}>
                    <L to="/career" q={{ id: x.id }}>{x.name}</L>
                    <span className="small">{x.sub}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="d3" style={{ marginBottom: 12 }}>Fields you could pivot into</h2>
              <ul className="near ruled">
                {piv.map(({ career: x, shared }) => (
                  <li key={x.id}>
                    <L to="/career" q={{ id: x.id }}>{x.name}</L>
                    <span className="small">Shares: {shared.slice(0, 3).join(", ")}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="cd__decide plate">
            <div>
              <p className="label">Talk to someone who has done it</p>
              <p className="d3">A Career Strategist can tell you what the brochures leave out.</p>
            </div>
            <L to="/decide" q={{ career: c.id }} className="btn btn--ink">Request a conversation</L>
          </div>
        </div>
      </section>
    </article>
  );
}
