import { href, asset } from "@/lib/links";

// Plate I: a student at the fork, routes running out to named careers. Drawn, not stock.
const stops = [
  { id: "CB-CAR-013", name: "Commercial Pilot", x: 50, y: 160, m: "var(--navigate)" },
  { id: "CB-CAR-258", name: "Chef", x: 40, y: 360, m: "var(--aspire)", trial: true },
  { id: "CB-CAR-033", name: "UX Designer", x: 270, y: 80, m: "var(--bloom)", trial: true },
  { id: "CB-CAR-012", name: "Architect", x: 200, y: 270, m: "var(--sage)" },
  { id: "CB-CAR-070", name: "Urban Planner", x: 390, y: 200, m: "var(--navigate)" },
  { id: "CB-CAR-215", name: "Psychologist", x: 560, y: 40, m: "var(--sage)", trial: true },
  { id: "CB-CAR-003", name: "Data Scientist", x: 900, y: 90, m: "var(--aspire)", trial: true, end: true },
  { id: "CB-CAR-029", name: "Lawyer", x: 790, y: 220, m: "var(--aspire)", end: true },
  { id: "CB-CAR-035", name: "Product Manager", x: 1160, y: 170, m: "var(--navigate)", trial: true, end: true },
  { id: "CB-CAR-032", name: "Policy Analyst", x: 1010, y: 300, m: "var(--bloom)", trial: true, end: true },
  { id: "CB-CAR-017", name: "Physiotherapist", x: 1160, y: 400, m: "var(--sage)", end: true },
];

const fx = 600;
const fy = 600;

export function CoverPlate() {
  return (
    <figure className="cover-plate">
      <div className="plate cover-plate__frame">
        <svg viewBox="0 0 1200 760" role="img" aria-labelledby="plate-title">
          <title id="plate-title">A student stands at a signpost where routes lead to named careers</title>
          {/* horizon and ground lines */}
          <line x1="0" y1="480" x2="1200" y2="480" stroke="var(--rule)" />
          <line x1="0" y1="720" x2="1200" y2="720" stroke="var(--rule)" />
          {stops.map((s, i) => {
            const cx = (fx + s.x) / 2 + (s.x < fx ? -60 : 60);
            const d = `M ${fx} ${fy - 190} C ${fx} ${fy - 300}, ${cx} ${s.y + 140}, ${s.x} ${s.y}`;
            return (
              <path key={s.id} d={d} className="route" style={{ animationDelay: `${0.25 + i * 0.12}s` }} pathLength={1} />
            );
          })}
          {stops.map((s, i) => (
            <a key={s.id} href={href("/career", { id: s.id })} className="stop" style={{ animationDelay: `${1 + i * 0.12}s` }}>
              <circle cx={s.x} cy={s.y} r="10" fill={s.m} stroke="var(--ink)" strokeWidth="1" />
              <text x={s.end ? s.x - 18 : s.x + 18} y={s.y + 9} textAnchor={s.end ? "end" : "start"} className="stop__name">
                {s.name}
              </text>
              {s.trial && (
                <text x={s.end ? s.x - 18 : s.x + 18} y={s.y + 32} textAnchor={s.end ? "end" : "start"} className="stop__note">
                  trial open
                </text>
              )}
            </a>
          ))}
          {/* the signpost: the ClarityBegins logo itself */}
          <image href={asset("/brand/logo.png")} x={fx - 105} y={fy - 200} width="210" height="190" />
          <line x1={fx} y1={fy - 14} x2={fx} y2="720" stroke="var(--ink)" strokeWidth="4" />
          {/* the student, at the decision point */}
          <g transform="translate(470 612)" className="student" stroke="var(--ink)" strokeWidth="2" fill="none" strokeLinecap="round">
            <circle cx="0" cy="0" r="13" fill="var(--canvas)" />
            <path d="M0 13 L0 62 M0 62 L-12 100 M0 62 L12 100 M0 28 L-16 52 M0 28 L20 18" />
            <path d="M-4 22 q-16 6 -14 30 l12 0" fill="var(--bloom)" />
          </g>
        </svg>
      </div>
      <figcaption className="caption">
        <b>Plate I.</b>
        <span>
          The fork in the road. Every route on this map ends in real work. Where it says <em>trial open</em>, you can try a slice of
          that work today.
        </span>
      </figcaption>
    </figure>
  );
}
