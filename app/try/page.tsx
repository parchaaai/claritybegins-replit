import { trials } from "@/lib/trials";
import { careerById } from "@/lib/data";
import { L } from "@/components/L";
import { TrialProgress } from "./TrialProgress";

export const metadata = { title: "Try a Career | ClarityBegins" };

export default function Page() {
  return (
    <>
      <section className="section--tight">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">iii.</span>
            <span className="chapter__name">Try a Career</span>
            <span className="chapter__aside">{trials.length} trials in this preview</span>
          </div>
          <div className="try__head">
            <h1 className="d1">
              Don&rsquo;t read about the work. <em>Do a slice of it.</em>
            </h1>
            <p className="lede">
              Each trial is a real moment from the job. You make the calls, see what happens, hear how a practitioner thinks, then notice
              how it felt. There&rsquo;s no score. What you notice about yourself is the result.
            </p>
          </div>
          <TrialProgress />
        </div>
      </section>
      <section className="section--tight">
        <div className="wrap">
          <ol className="trials">
            {trials.map((t, i) => (
              <li key={t.slug}>
                <L to="/trial" q={{ t: t.slug }} className="trialcard">
                  <span className="trialcard__no">Trial {String(i + 1).padStart(2, "0")}</span>
                  <span className="small">{t.field} · {t.minutes} min</span>
                  <span className="d2 trialcard__title">{t.title}</span>
                  <span className="muted">You are a {t.role}. {t.setup.split(". ")[0]}.</span>
                  <span className="small">Leads to: {t.careers.map((c) => careerById(c)?.name).filter(Boolean).join(", ")}</span>
                  <span className="textlink arrow" style={{ alignSelf: "start" }}>View this trial</span>
                </L>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
