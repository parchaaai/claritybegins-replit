import { L } from "@/components/L";

export const metadata = { title: "Why ClarityBegins | ClarityBegins" };

const rules = [
  { k: "Sources and dates on facts that matter", v: "Routes, exams and eligibility show where they came from and when they were checked." },
  { k: "No unverified money figures", v: "Pay and fees appear only with a source, a place and a date. Until then we say so." },
  { k: "No match percentages", v: "We give a shortlist with reasons and watch-outs, never a score that pretends to know you." },
  { k: "Illustrative means labelled", v: "Trials and lenses written by us say so, until a practitioner has reviewed them." },
  { k: "Your data stays yours", v: "Students' information is never sold as leads. School insight is aggregate and anonymised." },
  { k: "Under 18, through family or school", v: "We contact younger students only through a parent or their school." },
];

const not = ["A personality test with a verdict", "A list of colleges", "A content account", "A replacement for your own judgement"];

export default function Page() {
  return (
    <>
      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">—</span>
            <span className="chapter__name">Why ClarityBegins</span>
          </div>
          <h1 className="d1" style={{ maxWidth: "15ch" }}>
            A decision system, <em>not a test.</em>
          </h1>
          <p className="lede" style={{ marginTop: 24 }}>
            Explore first. Understand deeply. Commit consciously. Teenage interests change, so we don&rsquo;t measure people harder. We
            help them try the work, then decide, with evidence that grows: what you said, what you tried, what you discussed.
          </p>
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">01</span>
            <span className="chapter__name">How we keep what we say honest</span>
          </div>
          <div className="grid-3">
            {rules.map((r) => (
              <div key={r.k} className="habit">
                <h2 className="d3" style={{ marginBottom: 10 }}>{r.k}</h2>
                <p className="muted">{r.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap grid-2">
          <div>
            <div className="chapter">
              <span className="chapter__no">02</span>
              <span className="chapter__name">What we are not</span>
            </div>
            <ul className="ruled" style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {not.map((n) => (
                <li key={n} className="d3" style={{ padding: "14px 0", color: "var(--ink-2)" }}>{n}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="chapter">
              <span className="chapter__no">03</span>
              <span className="chapter__name">Where our data comes from</span>
            </div>
            <p className="lede">
              A career research database built from official and credible labour-market sources, and a set of decision routes checked
              against regulators and institutions where we could reach them. Where something isn&rsquo;t verified yet, the page says so.
            </p>
            <div className="actions">
              <L to="/pathways" className="textlink arrow">See the decision routes and their sources</L>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
