import { L } from "@/components/L";

export const metadata = { title: "Schools & Colleges | ClarityBegins" };

const needs = [
  {
    who: "Schools",
    lead: "Stream and course choices, with parents in the room.",
    points: [
      "Class 9 to 12 students discover, explore and try careers before stream and course forms are due.",
      "Parents see the same evidence their child does, through a simple family card.",
      "Counsellors get structure and a lighter load, not a replacement.",
    ],
  },
  {
    who: "Colleges",
    lead: "Direction inside and after the degree.",
    points: [
      "Students test specialisations and first roles through trials before internships.",
      "Pivot routes show where their skills travel beyond the obvious job.",
      "Conversations with Career Strategists who work in the fields students are considering.",
    ],
  },
];

const pilot = [
  { w: "Week 1", v: "Discover: students build a first map and shortlist." },
  { w: "Weeks 2–3", v: "Explore and Try: comparisons and trials, in class or at home." },
  { w: "Weeks 4–5", v: "Decide: small-group sessions with Career Strategists." },
  { w: "Week 6", v: "Review: an anonymised summary of what your students explored." },
];

export default function Page() {
  return (
    <>
      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">—</span>
            <span className="chapter__name">Schools & Colleges</span>
          </div>
          <div className="grid-2" style={{ alignItems: "end" }}>
            <h1 className="d1">
              Exposure for every student, <em>not only the confident ones.</em>
            </h1>
            <p className="lede">
              Bring the ClarityBegins loop to a cohort for four to six weeks. Students discover, explore, try and decide, and you see the
              pattern without anyone&rsquo;s data being sold or shared.
            </p>
          </div>
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap grid-2">
          {needs.map((n) => (
            <div key={n.who} className="hair" style={{ ["--m" as string]: n.who === "Schools" ? "var(--aspire)" : "var(--navigate)", paddingTop: 16 }}>
              <p className="label">{n.who}</p>
              <h2 className="d3" style={{ margin: "8px 0 16px" }}>{n.lead}</h2>
              <ul className="ruled" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {n.points.map((p) => (
                  <li key={p} style={{ padding: "12px 0" }}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">01</span>
            <span className="chapter__name">A four to six week pilot</span>
          </div>
          <div className="habits">
            {pilot.map((p) => (
              <div key={p.w} className="habit">
                <span className="habit__no">{p.w}</span>
                <p className="d3">{p.v}</p>
              </div>
            ))}
          </div>
          <p className="notice" style={{ marginTop: 40 }}>
            School insight is aggregate and anonymised. We never sell or share student information as leads.
          </p>
          <div className="home-end">
            <h2 className="d2">Shape the pilot <em>with us.</em></h2>
            <L to="/decide" className="btn btn--primary">Discuss a pilot</L>
          </div>
        </div>
      </section>
    </>
  );
}
