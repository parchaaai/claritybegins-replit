import Link from "next/link";
import { TryTeaser } from "./components/TryTeaser";
import { CAREER_COUNT, routes, PRIMARY_CTA } from "./site";

// Real careers most students have never been shown. Used as floating chips in the hero.
const hiddenCareers = [
  "Sports Physiotherapist",
  "Foley Artist",
  "Heritage Conservator",
  "Urban Planner",
  "UX Researcher",
  "Marine Biologist",
  "Forensic Accountant",
  "Game Designer",
  "Patent Attorney",
  "Speech Therapist",
  "Ethical Hacker",
  "Wildlife Photographer",
];

const stakes = [
  {
    title: "Four years of your life",
    body: "A degree is years of your days. It should lead somewhere you actually want to go.",
    color: "var(--blush)",
  },
  {
    title: "A big investment",
    body: "Families put a lot into a degree. It's worth knowing where it leads before anyone pays for it.",
    color: "var(--butter)",
  },
  {
    title: "Work you wake up for",
    body: "The goal isn't just a job. It's work that makes you want to get up every morning.",
    color: "var(--mint)",
  },
];

const journey = [
  {
    step: "01",
    title: "Take the test",
    body: `Instead of scrolling through ${CAREER_COUNT} careers, answer a few questions and get a shortlist that's worth your time.`,
    href: routes.test,
    cta: PRIMARY_CTA,
    color: "var(--blush)",
  },
  {
    step: "02",
    title: "Explore the World of Careers",
    body: "Open any career and see the ones next to it in the same field, the ones you could pivot into, and compare them side by side.",
    href: routes.careers,
    cta: "Explore careers",
    color: "var(--sky)",
  },
  {
    step: "03",
    title: "Try a career",
    body: "Do a small piece of the real work. See how it feels before you commit years to it.",
    href: routes.tryCareer,
    cta: "Try one now",
    color: "var(--butter)",
  },
  {
    step: "04",
    title: "Talk to someone who does it",
    body: "Hear from mentors who have walked the path, including the parts nobody writes down.",
    href: routes.mentors,
    cta: "Meet the mentors",
    color: "var(--mint)",
  },
];

const mentorReasons = [
  { title: "The real day-to-day", body: "What a Tuesday actually looks like, not what the brochure says." },
  { title: "Routes nobody shows you", body: "The side doors, the courses that matter, and the ones that don't." },
  { title: "The mistakes, already made", body: "So you can skip a few of them." },
  { title: "Honest trade-offs", body: "What they love, what they'd change, and who the job really suits." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero__chips" aria-hidden="true">
          {hiddenCareers.map((c, i) => (
            <span key={c} className={`float-chip float-chip--${i}`}>
              {c}
            </span>
          ))}
        </div>
        <div className="container hero__inner">
          <p className="eyebrow">The map before the commitment</p>
          <h1 className="hero__title">
            There are more <span className="hl">careers</span> than you&rsquo;ve been told about.
          </h1>
          <p className="lead hero__lead">
            ClarityBegins helps you discover {CAREER_COUNT} careers, shortlist the ones that fit you, try the real work,
            and hear from people who already do it. All before you spend four years on a degree.
          </p>
          <div className="cta-row cta-row--center">
            <Link href={routes.test} className="btn btn--primary btn--lg">
              {PRIMARY_CTA}
            </Link>
            <Link href={routes.careers} className="btn btn--ghost btn--lg">
              See all {CAREER_COUNT} careers
            </Link>
          </div>
        </div>
      </section>

      {/* Why the right time matters */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">Why it matters now</p>
          <h2 className="h2">You&rsquo;re not just picking a course.</h2>
          <p className="lead narrow">
            Choosing a career at the right time saves you from spending years, and a lot of money, on something you
            were never excited about.
          </p>
          <div className="grid-3">
            {stakes.map((s) => (
              <article key={s.title} className="tile" style={{ ["--tile" as string]: s.color }}>
                <h3 className="h3">{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The journey */}
      <section className="section section--tint">
        <div className="container">
          <p className="eyebrow">How it works</p>
          <h2 className="h2">From &ldquo;no idea&rdquo; to a career you&rsquo;ve actually tried.</h2>
          <ol className="journey">
            {journey.map((j) => (
              <li key={j.step} className="journey__step" style={{ ["--step" as string]: j.color }}>
                <span className="journey__num">{j.step}</span>
                <h3 className="h3">{j.title}</h3>
                <p>{j.body}</p>
                <Link href={j.href} className="link-arrow">
                  {j.cta}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Try a career teaser */}
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Try a career</p>
            <h2 className="h2">Don&rsquo;t just read about a job. Do a bit of it.</h2>
            <p className="lead">
              Pick a field and step into a real moment from the work. There&rsquo;s no score, just a feel for how people
              in that job think.
            </p>
          </div>
          <TryTeaser />
        </div>
      </section>

      {/* Mentors: the cherry on top */}
      <section className="section mentors">
        <div className="container">
          <p className="eyebrow">Mentors</p>
          <h2 className="h2">The best career advice comes from someone who has done the job.</h2>
          <p className="lead narrow">
            Every career on ClarityBegins leads back to real people who have lived it. A test can point you somewhere.
            A mentor tells you what it&rsquo;s really like when you get there.
          </p>
          <div className="grid-4">
            {mentorReasons.map((m) => (
              <article key={m.title} className="mentor-card">
                <h3 className="h3">{m.title}</h3>
                <p>{m.body}</p>
              </article>
            ))}
          </div>
          <div className="cta-row">
            <Link href={routes.mentors} className="btn btn--primary">
              Meet the mentors
            </Link>
            <Link href={routes.mentors} className="btn btn--ghost">
              Done the job? Become a mentor
            </Link>
          </div>
        </div>
      </section>

      {/* Schools & colleges */}
      <section className="section">
        <div className="container schools">
          <div>
            <p className="eyebrow">For schools and colleges</p>
            <h2 className="h2">Give every student a map, not a guess.</h2>
            <p className="lead">
              Bring the test, the World of Careers, Try a Career and mentor sessions to your students. Pick the plan
              that fits your school or college.
            </p>
          </div>
          <Link href={routes.schools} className="btn btn--primary btn--lg">
            Pick a plan
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section final">
        <div className="container final__box">
          <h2 className="h2">Your career is too important to pick by accident.</h2>
          <p className="lead">Start with a few questions. See where they take you.</p>
          <Link href={routes.test} className="btn btn--primary btn--lg">
            {PRIMARY_CTA}
          </Link>
        </div>
      </section>
    </>
  );
}
