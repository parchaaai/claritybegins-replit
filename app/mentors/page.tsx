import { L } from "@/components/L";

export const metadata = { title: "Become a Mentor | ClarityBegins" };

const why = [
  { k: "You'd have wanted this", v: "Most of us chose our work with very little exposure. You can give someone the conversation you never had." },
  { k: "Small, real contributions", v: "Start with ten minutes: review a trial in your field, answer one question, or share a short story about your work." },
  { k: "Your experience, credited", v: "Trials and career pages you review carry your perspective, so students know it comes from someone who has done the work." },
];

const ladder = [
  "Review a trial in your field",
  "Answer one real student question",
  "Share a short Reel or story about your work",
  "Then, if it suits you, Career Clarity Sessions",
];

export default function Page() {
  return (
    <>
      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">—</span>
            <span className="chapter__name">Become a Mentor</span>
          </div>
          <h1 className="d1" style={{ maxWidth: "16ch" }}>
            Your experience could be someone&rsquo;s <em>shortcut.</em>
          </h1>
          <p className="lede" style={{ marginTop: 24 }}>
            Young people don&rsquo;t lack potential. They lack exposure. Career Strategists are the practitioners who give it to them,
            honestly, from inside the work.
          </p>
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap grid-3">
          {why.map((w) => (
            <div key={w.k} className="habit">
              <h2 className="d3" style={{ marginBottom: 10 }}>{w.k}</h2>
              <p className="muted">{w.v}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap grid-2">
          <div>
            <div className="chapter">
              <span className="chapter__no">01</span>
              <span className="chapter__name">Start small</span>
            </div>
            <ol className="ruled mlad">
              {ladder.map((l, i) => (
                <li key={l}>
                  <span className="habit__no" style={{ margin: 0 }}>{i + 1}</span>
                  <span className="d3">{l}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="plate" style={{ padding: 28, alignSelf: "start" }}>
            <p className="label">Interested?</p>
            <p className="d3">Tell us your field and we&rsquo;ll send one trial for you to review first.</p>
            <div className="actions">
              <L to="/decide" className="btn btn--primary">Register interest</L>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
