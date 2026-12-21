import { L } from "@/components/L";
import { Crossroads } from "@/components/Crossroads";
import { ReactDemo, NextDoorDemo, TrialDemo } from "@/components/HomeDemos";

// Career names for the moving road. Names only, no counts.
const ROAD_A = ["Air Traffic Controller", "Service Designer", "Actuary", "Neuroscientist", "Podcast Producer", "Foreign Service Officer", "Urban Planner", "Behavioural Scientist", "Agricultural Scientist", "Game Designer", "Risk Analyst", "Biomedical Engineer"];
const ROAD_B = ["Creative Director", "Physiotherapist", "Cloud Architect", "Railway Officer", "Content Strategist", "Chartered Accountant", "Sociologist", "Structural Engineer", "Performance Marketer", "Pharmacist", "Management Consultant", "Architect"];
const tones = ["aspire", "navigate", "bloom", "sage", "ignite"];

function RoadRow({ names, rev }: { names: string[]; rev?: boolean }) {
  const items = [...names, ...names];
  return (
    <div className={`road__row ${rev ? "road__row--rev" : ""}`} aria-hidden={rev ? true : undefined}>
      {items.map((n, i) => (
        <span key={i} className={`road__tag ${i % 4 === 1 ? `is-lit tone-${tones[i % 5]}` : ""}`}>{n}</span>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="hero-wrap">
        <section className="hero">
          <div>
            <span className="eyebrow">For Class 9 to college, and the parents beside them</span>
            <h1 className="hero__title">
              See the work before you <em>choose the course.</em>
            </h1>
            <p className="hero__lede">
              Most people pick a stream, then a degree, then find out what the job is. <b>Flip that.</b> Meet real jobs, try a few
              minutes of one, and talk it through with someone who does it.
            </p>
            <div className="hero__ctas">
              <L to="/discover" className="btn btn--primary">Discover myself <span className="arr">→</span></L>
              <L to="/try" className="btn">Try a career now</L>
            </div>
            <p className="hero__note"><span className="dot" />No marks, no personality labels, no &ldquo;perfect match&rdquo; score. Just what you notice when you try.</p>
          </div>
          <Crossroads />
        </section>
      </div>

      <section className="road" aria-label="More careers">
        <RoadRow names={ROAD_A} />
        <RoadRow names={ROAD_B} rev />
        <p className="road__cap">
          And plenty more roads most of us were never shown. <L to="/careers" className="textlink">Explore careers</L>
        </p>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="eyebrow">How it works</span>
              <h2 className="d1">Four stops. One clear next step.</h2>
            </div>
            <p className="lede">Each stop is something you do, not something you read. Try them right here, they work.</p>
          </div>
          <div className="stops">
            <div className="stop2 tone-aspire">
              <span className="stop2__no">1</span>
              <div>
                <span className="eyebrow">Discover</span>
                <h3 className="d3">React to real jobs</h3>
                <p className="muted">No quiz about your personality. You see what a job actually involves and say how it makes you feel.</p>
                <L to="/discover" className="textlink">Discover myself</L>
              </div>
              <ReactDemo />
            </div>
            <div className="stop2 tone-navigate">
              <span className="stop2__no">2</span>
              <div>
                <span className="eyebrow">Explore</span>
                <h3 className="d3">Find the jobs next door</h3>
                <p className="muted">Like one career? There are usually a few you&rsquo;ve never heard of that use the same strengths.</p>
                <L to="/careers" className="textlink">Explore careers</L>
              </div>
              <NextDoorDemo />
            </div>
            <div className="stop2 tone-bloom">
              <span className="stop2__no">3</span>
              <div>
                <span className="eyebrow">Try a career</span>
                <h3 className="d3">Do a slice of the work</h3>
                <p className="muted">Short, real-feeling tasks. You make the calls someone in the job makes, and see what happens.</p>
                <L to="/try" className="textlink">See all trials</L>
              </div>
              <TrialDemo />
            </div>
            <div className="stop2 tone-sage">
              <span className="stop2__no">4</span>
              <div>
                <span className="eyebrow">Decide</span>
                <h3 className="d3">Ask someone who&rsquo;s done it</h3>
                <p className="muted">Bring your shortlist and your trial notes to a Career Strategist: a working professional who has walked that road.</p>
                <L to="/decide" className="textlink">Meet Career Strategists</L>
              </div>
              <div className="demo">
                <div className="demo__lbl"><span>What a conversation can sound like</span><span>Illustrative</span></div>
                <div className="strat-note">
                  <span className="strat-note__av">CS</span>
                  <div>
                    <q>You chose to watch people before redesigning anything. That instinct is the job. Before you pick a degree, build one small project this month and see if you still enjoy it in week three.</q>
                    <small>Example written for this preview. Real Career Strategists are verified professionals.</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="statement">
        <div className="wrap statement__in">
          <h2 className="d1">A brochure tells you what a job is. <em>A trial shows you</em> whether you like doing it.</h2>
          <div className="statement__vs">
            <div className="panel"><h4>What a trial can show you</h4><p>The kind of problems you&rsquo;d solve, the calls you&rsquo;d make, and whether that gives you energy or drains it.</p></div>
            <div className="panel"><h4>What it can&rsquo;t prove</h4><p>Whether you&rsquo;re &ldquo;good enough&rdquo;. Skill comes with practice. We say this on every trial, so nobody reads it as a verdict.</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap strategists">
          <div>
            <span className="eyebrow">Career Strategists</span>
            <h2 className="d1" style={{ margin: "16px 0 32px" }}>Why hear it from someone who&rsquo;s done it</h2>
            <ol className="reasons">
              <li><h4>They know the boring parts</h4><p>Websites list the exciting bits. People in the job tell you what fills a Tuesday afternoon.</p></li>
              <li><h4>They know the real routes</h4><p>Which exams matter, which ones don&rsquo;t, and the side doors nobody puts in a brochure.</p></li>
              <li><h4>They&rsquo;ve made the choice you&rsquo;re making</h4><p>Many of them chose the wrong thing first. That story is often the most useful part.</p></li>
            </ol>
          </div>
          <div className="sign ask-card tone-aspire">
            <h3 className="d3">Ask a Career Strategist</h3>
            <p>Tell us which careers you&rsquo;re weighing. We&rsquo;ll find someone who works in one of them.</p>
            <ul>
              <li>You send a request, nobody books or pays here</li>
              <li>Under 18? We talk to you through a parent or your school</li>
              <li>Your shortlist and trial notes come with you</li>
            </ul>
            <L to="/decide" className="btn btn--primary">Ask a Career Strategist <span className="arr">→</span></L>
          </div>
        </div>
      </section>

      <section className="section section--top0">
        <div className="wrap doors3">
          <L to="/my-clarity" className="sign door tone-navigate"><span className="eyebrow">Parents</span><h3 className="d3">Decide it together</h3><p>Your child&rsquo;s shortlist, trials and notes in one family card you can talk through, without the pressure.</p><span className="textlink">See the family card</span></L>
          <L to="/schools" className="sign door tone-bloom"><span className="eyebrow">Schools & colleges</span><h3 className="d3">Run a 4&ndash;6 week pilot</h3><p>Trials in class, insight for counsellors, and only aggregate data shared with the school.</p><span className="textlink">Discuss a pilot</span></L>
          <L to="/mentors" className="sign door tone-sage"><span className="eyebrow">Professionals</span><h3 className="d3">Become a Career Strategist</h3><p>Give a student the conversation you wish you&rsquo;d had at sixteen.</p><span className="textlink">Why become a mentor</span></L>
        </div>
      </section>
    </>
  );
}
