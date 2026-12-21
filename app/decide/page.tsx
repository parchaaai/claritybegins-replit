import { Suspense } from "react";
import { InterestForm } from "./InterestForm";

export const metadata = { title: "Decide with a Career Strategist | ClarityBegins" };

const steps = [
  { k: "Curated match", v: "We match you with a Career Strategist who has done the work you're considering, based on your shortlist and trials." },
  { k: "A Career Clarity Session", v: "A focused conversation about the real day-to-day, the route, the trade-offs, and what they'd do in your place." },
  { k: "Your Career Architecture Report", v: "What you explored, what you tried, what you learned, and one dated next step. Shareable with your family." },
];

export default function Page() {
  return (
    <>
      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">iv.</span>
            <span className="chapter__name">Decide</span>
          </div>
          <div className="grid-2" style={{ alignItems: "end" }}>
            <h1 className="d1">
              Decide with someone who has <em>done the work.</em>
            </h1>
            <p className="lede">
              Career Strategists are practitioners, not counsellors reading from a report. They have walked the route you&rsquo;re
              considering, and they&rsquo;ll tell you what it&rsquo;s really like, including the parts that don&rsquo;t make it into
              brochures.
            </p>
          </div>
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap">
          <div className="habits" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
            {steps.map((s, i) => (
              <div key={s.k} className="habit">
                <span className="habit__no">{i + 1}</span>
                <h2 className="d3">{s.k}</h2>
                <p className="muted">{s.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap grid-2">
          <div>
            <h2 className="d2">Request a conversation</h2>
            <p className="muted" style={{ marginTop: 12 }}>
              Sessions open in small groups while we match carefully. Tell us what you&rsquo;re weighing and we&rsquo;ll be in touch
              when a match is ready.
            </p>
            <p className="notice" style={{ marginTop: 20 }}>
              Under 18? We arrange conversations through a parent or your school, never directly.
            </p>
          </div>
          <Suspense>
            <InterestForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
