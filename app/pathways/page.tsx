import { pathways } from "@/lib/data";
import { L } from "@/components/L";

export const metadata = { title: "Decision routes | ClarityBegins" };

export default function Page() {
  const groups = Array.from(new Set(pathways.map((p) => p.group)));
  return (
    <section className="section--tight">
      <div className="wrap">
        <div className="chapter">
          <span className="chapter__no">ii.</span>
          <span className="chapter__name">Explore · Decision routes</span>
        </div>
        <h1 className="d1" style={{ maxWidth: "14ch", marginBottom: 48 }}>
          The decisions <em>before</em> the decision.
        </h1>
        {groups.map((g) => (
          <div key={g} style={{ marginBottom: 48 }}>
            <p className="label" style={{ marginBottom: 8 }}>{g}</p>
            <div className="ruled">
              {pathways
                .filter((p) => p.group === g)
                .map((p) => (
                  <L key={p.id} to="/pathway" q={{ id: p.id }} className="pk__chapter">
                    <span className="d3">{p.name}</span>
                    <span className="muted">Myth: {p.myth}</span>
                  </L>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
