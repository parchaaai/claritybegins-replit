import { L } from "@/components/L";
import { CoverPlate } from "@/components/CoverPlate";
import { careers, categories, categoryMarker } from "@/lib/data";

const verbs = [
  { no: "i", verb: "Discover", line: "A first map of you, not a verdict. A few minutes, then a shortlist with reasons.", to: "/discover", cta: "Discover myself" },
  { no: "ii", verb: "Explore", line: "Every career we've mapped: the route, the trade-offs, the fields next door and the ones you can pivot to.", to: "/careers", cta: "Explore careers" },
  { no: "iii", verb: "Try", line: "Do a slice of the real work. Notice whether it energises you or drains you.", to: "/try", cta: "Try a Career" },
  { no: "iv", verb: "Decide", line: "Talk it through with a Career Strategist who has done the work you're considering.", to: "/decide", cta: "Meet a Career Strategist" },
];

const habits = [
  { k: "A shortlist of three", v: "Not thirty. Small enough to look at properly." },
  { k: "One trial", v: "Feel the work before you trust the idea of it." },
  { k: "One comparison", v: "Side by side, so trade-offs become visible." },
  { k: "One dated next step", v: "Something real you'll do by a date you choose." },
];

export default function Home() {
  // Career index: a few names from every field, highest priority first.
  const index = categories.map((cat) => ({
    cat,
    names: careers
      .filter((c) => c.category === cat)
      .sort((a, b) => a.priority - b.priority)
      .slice(0, 4),
  }));

  return (
    <>
      {/* Screen 1: the cover */}
      <section className="cover">
        <div className="wrap">
          <div className="cover__meta">
            <span>A field guide to careers for students in India</span>
            <span>Edition 2.0</span>
          </div>
          <div className="cover__grid">
            <div className="cover__text">
              <h1 className="cover-title">
                See the work <em className="ignite">before</em> you choose the course.
              </h1>
              <p className="lede">
                ClarityBegins helps you find careers you didn&rsquo;t know existed, try the real work, and decide with someone who has
                done it.
              </p>
              <div className="actions">
                <L to="/discover" className="btn btn--primary">Discover myself</L>
                <L to="/careers" className="btn">Explore careers</L>
              </div>
            </div>
            <CoverPlate />
          </div>
        </div>
      </section>

      {/* Screen 2: what it does, as a verb index */}
      <section className="section">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">01</span>
            <span className="chapter__name">How ClarityBegins helps</span>
          </div>
          <div className="verbs ruled">
            {verbs.map((v) => (
              <L key={v.verb} to={v.to} className="verbs__row">
                <span className="verbs__no">{v.no}.</span>
                <span className="verbs__verb">{v.verb}</span>
                <span className="verbs__line">{v.line}</span>
                <span className="verbs__cta arrow">{v.cta}</span>
              </L>
            ))}
          </div>
        </div>
      </section>

      {/* Screen 3: the career index */}
      <section className="section index-sec">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">02</span>
            <span className="chapter__name">The index</span>
            <span className="chapter__aside">{categories.length} fields</span>
          </div>
          <h2 className="d1 index-sec__title">
            Careers you didn&rsquo;t know you <em>could</em> choose.
          </h2>
          <ol className="cindex">
            {index.map((f, i) => (
              <li key={f.cat} className="cindex__field" style={{ ["--m" as string]: categoryMarker(f.cat) }}>
                <div className="cindex__head">
                  <span className="cindex__no">{String(i + 1).padStart(2, "0")}</span>
                  <L to="/careers" q={{ field: f.cat }} className="cindex__cat">{f.cat}</L>
                </div>
                <ul>
                  {f.names.map((c) => (
                    <li key={c.id}>
                      <L to="/career" q={{ id: c.id }}>{c.name}</L>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="actions">
            <L to="/careers" className="btn">Open the full index</L>
          </div>
        </div>
      </section>

      {/* Screen 4: why use it */}
      <section className="section">
        <div className="wrap grid-2 why-home">
          <div>
            <div className="chapter">
              <span className="chapter__no">03</span>
              <span className="chapter__name">Why it matters</span>
            </div>
            <blockquote className="d2 pull">
              &ldquo;Don&rsquo;t take directions from someone who&rsquo;s never been where you&rsquo;re going.&rdquo;
            </blockquote>
          </div>
          <div className="why-home__body">
            <p className="lede">
              A course is years of your life and a serious investment for your family. Most of us choose it from a handful of careers
              we&rsquo;ve heard of, and advice from people who haven&rsquo;t done the work.
            </p>
            <p className="lede">
              Young people don&rsquo;t lack potential. They lack exposure. So every page here leads back to the work itself, and to
              Career Strategists: practitioners who have walked the route and can tell you what it&rsquo;s really like.
            </p>
            <div className="actions">
              <L to="/decide" className="textlink arrow">How Career Strategists help</L>
            </div>
          </div>
        </div>
      </section>

      {/* Screen 5: how to get the most from it */}
      <section className="section">
        <div className="wrap">
          <div className="chapter">
            <span className="chapter__no">04</span>
            <span className="chapter__name">Getting the most from it</span>
            <span className="chapter__aside">Aim for these in two weeks</span>
          </div>
          <div className="habits">
            {habits.map((h, i) => (
              <div key={h.k} className="habit">
                <span className="habit__no">{i + 1}</span>
                <h3 className="d3">{h.k}</h3>
                <p className="muted">{h.v}</p>
              </div>
            ))}
          </div>
          <div className="home-end">
            <h2 className="d2">
              Start with you, <em>not a catalogue.</em>
            </h2>
            <L to="/discover" className="btn btn--primary">Discover myself</L>
          </div>
          <div className="doors ruled">
            <L to="/schools"><span>For schools and colleges</span><span className="arrow">Discuss a pilot</span></L>
            <L to="/mentors"><span>Done the work? Become a mentor</span><span className="arrow">Why mentor</span></L>
            <L to="/why"><span>How we know what we say</span><span className="arrow">Why ClarityBegins</span></L>
          </div>
        </div>
      </section>
    </>
  );
}
