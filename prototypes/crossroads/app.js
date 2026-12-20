(() => {
  const { deck, stages, pressures, trials } = window.CB;
  const $ = (s, r = document) => r.querySelector(s);
  const app = $("#app");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const COLORS = ["aspire", "navigate", "bloom", "sage", "ignite"];
  const FIELD = { "CB-CAR-033": "Design", "CB-CAR-013": "Aviation", "CB-CAR-215": "Psychology", "CB-CAR-258": "Food", "CB-CAR-003": "Data & tech", "CB-CAR-035": "Business", "CB-CAR-012": "Design & build", "CB-CAR-017": "Health", "CB-CAR-029": "Law", "CB-CAR-032": "Public policy", "CB-CAR-054": "Games", "CB-CAR-070": "Cities" };
  const byId = Object.fromEntries(deck.map((c, i) => [c.id, { ...c, field: FIELD[c.id] || c.field, color: COLORS[i % COLORS.length] }]));
  const trialBy = Object.fromEntries(trials.map((t) => [t.slug, t]));
  const TRIAL_COLOR = { "ux-designer": "aspire", "cricket-analyst": "sage", chef: "bloom", psychologist: "navigate", "product-manager": "aspire", "policy-analyst": "sage" };

  // ---------- state ----------
  const KEY = "cb.proto.v1";
  const blank = { stage: null, pressures: [], reactions: {}, shortlist: [], trials: {} };
  let S;
  try { S = { ...blank, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { S = { ...blank }; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} renderCount(); };
  function renderCount() { $("#slCount").textContent = S.shortlist.length; }
  function toast(msg) {
    document.querySelectorAll(".toast").forEach((t) => t.remove());
    const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
  }
  function toggleShort(id) {
    const c = byId[id];
    if (S.shortlist.includes(id)) { S.shortlist = S.shortlist.filter((x) => x !== id); toast(`${c.name} removed from your shortlist`); }
    else if (S.shortlist.length >= 3) { toast("Your shortlist holds three. Remove one to add this."); return; }
    else { S.shortlist.push(id); toast(`${c.name} added to your shortlist`); const p = $("#slPill"); p.classList.remove("bump"); void p.offsetWidth; p.classList.add("bump"); }
    save();
  }

  // ---------- peek ----------
  const peek = $("#peek");
  function openPeek(id) {
    const c = byId[id]; if (!c) return;
    const inList = S.shortlist.includes(id);
    peek.innerHTML = `<div class="peek-card c-${c.color}" role="dialog" aria-modal="true" aria-label="${esc(c.name)}">
      <button class="x" data-close aria-label="Close">✕</button>
      <div class="peek-top"><div class="eyebrow">${esc(c.field)}</div><h2 class="disp">${esc(c.name)}</h2></div>
      <div class="peek-body">
        <div><h6>The work, on an ordinary day</h6><p>${esc(c.work)}</p></div>
        <div><h6>The catch</h6><p>${esc(c.tradeoff)}</p></div>
        <div><h6>What people who do it tend to say</h6><p class="lens">“${esc(c.lens)}”</p></div>
        <div class="peek-actions">
          ${c.trial ? `<a class="btn btn-ignite" href="#/trial/${c.trial}" data-close>View this trial <span class="arr">→</span></a>` : `<a class="btn btn-ignite" href="#/" data-scroll="strategists" data-close>Ask someone who does it <span class="arr">→</span></a>`}
          <button class="btn" data-short="${id}">${inList ? "On your shortlist ✓" : "Add to shortlist"}</button>
        </div>
        <p class="fine-note">Written by ClarityBegins for this preview. A Career Strategist checks every card before launch.</p>
      </div></div>`;
    peek.hidden = false; $(".x", peek).focus();
  }
  const closePeek = () => { peek.hidden = true; peek.innerHTML = ""; };
  peek.addEventListener("click", (e) => {
    if (e.target === peek || e.target.closest("[data-close]")) { const a = e.target.closest("a[data-close]"); closePeek(); if (a && a.dataset.scroll) { e.preventDefault(); go("#/", a.dataset.scroll); } return; }
    const s = e.target.closest("[data-short]"); if (s) { toggleShort(s.dataset.short); openPeek(s.dataset.short); }
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !peek.hidden) closePeek(); });

  // ---------- HOME ----------
  const SIGNS = [
    ["CB-CAR-033", "Find out why people quit an app", "r", -2.5, 6],
    ["CB-CAR-258", "Same dish, perfect, all night", "l", 2.5, 17],
    ["CB-CAR-013", "Most of the job is preparation", "r", 1.5, 29],
    ["CB-CAR-215", "Listening is the skill", "l", -2, 41],
    ["CB-CAR-003", "Ask messy data a good question", "r", -2.5, 53],
    ["CB-CAR-032", "Write for people who must decide", "l", 2, 65],
  ];
  const ROAD1 = ["Air Traffic Controller", "Service Designer", "Actuary", "Neuroscientist", "Podcast Producer", "Foreign Service Officer", "Urban Planner", "Behavioural Scientist", "Agricultural Scientist", "Game Designer", "Risk Analyst", "Biomedical Engineer"];
  const ROAD2 = ["Creative Director", "Physiotherapist", "Cloud Architect", "Railway Officer", "Content Strategist", "Chartered Accountant", "Sociologist", "Structural Engineer", "Performance Marketer", "Pharmacist", "Management Consultant", "Architect"];
  const roadRow = (arr, cls) => { const t = arr.map((n, i) => `<span class="tag ${i % 4 === 1 ? `lit c-${COLORS[i % 5]}` : ""}">${esc(n)}</span>`).join(""); return `<div class="road-row ${cls}">${t}${t}</div>`; };

  function home() {
    const ux = trialBy["ux-designer"];
    app.innerHTML = `
    <div class="hero-wrap"><section class="hero">
      <div>
        <div class="eyebrow">For Class 9 to college, and the parents beside them</div>
        <h1 class="disp">See the work<br>before you<br><span class="hl">choose the course.</span></h1>
        <p class="lede">Most people pick a stream, then a degree, then find out what the job is. <b>Flip that.</b> Meet real jobs, try a few minutes of one, and talk it through with someone who does it.</p>
        <div class="hero-ctas">
          <a class="btn btn-ignite" href="#/discover">Discover myself <span class="arr">→</span></a>
          <a class="btn" href="#/trial/ux-designer">Try a career now</a>
        </div>
        <div class="hero-note"><span class="dot"></span>No marks, no personality labels, no “perfect match” score. Just what you notice when you try.</div>
      </div>
      <div class="cross" aria-label="Careers you could walk towards">
        <div class="cross-hint">Pick a sign. Each one is a job you can try.
          <svg width="60" height="38" viewBox="0 0 60 38" fill="none"><path d="M56 3C40 6 22 14 10 32" stroke="#2c2b29" stroke-width="2.5" stroke-linecap="round"/><path d="M4 26l6 7 8-4" stroke="#2c2b29" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
        <div class="pole"></div>
        ${SIGNS.map(([id, ds, side, r, top], i) => { const c = byId[id]; return `
          <button class="sign csign ${side} c-${c.color}" style="--r:${r}deg;--i:${i};top:${top}%" data-peek="${id}">
            <span class="go" aria-hidden="true">${side === "r" ? "→" : "←"}</span>
            <span class="nm">${esc(c.name)}</span><span class="ds">${esc(ds)}</span>
          </button>`; }).join("")}
        <div class="base"></div>
        <div class="here"><span class="pin"></span>You are here<small>· choosing what's next</small></div>
      </div>
    </section></div>

    <section class="road" id="explore" aria-label="More careers">
      ${roadRow(ROAD1, "")}${roadRow(ROAD2, "rev")}
      <p class="road-cap">And plenty more roads most of us were never shown. Browse them by what you'd actually do all day.</p>
    </section>

    <section class="sec" id="how">
      <div class="sec-head">
        <div><div class="eyebrow">How it works</div><h2 class="disp">Four stops.<br>One clear next step.</h2></div>
        <p>Each stop is something you do, not something you read. Try them right here, they work.</p>
      </div>
      <div class="route">
        <div class="stop c-aspire">
          <div class="num">1</div>
          <div><div class="eyebrow">Discover</div><h3 class="disp">React to real jobs</h3><p>No quiz about your personality. You see what a job actually involves and say how it makes you feel.</p></div>
          <div class="demo" id="demo1">
            <div class="lbl"><span>Food</span><span>Your reaction</span></div>
            <div class="big">Chef</div>
            <div style="font-weight:600">${esc(byId["CB-CAR-258"].work)}</div>
            <div class="react-row">
              <button class="react no" data-r="no" aria-pressed="false">Not for me</button>
              <button class="react cur" data-r="curious" aria-pressed="false">Curious</button>
              <button class="react love" data-r="love" aria-pressed="false">Love it</button>
            </div>
            <div class="demo-out" aria-live="polite"></div>
          </div>
        </div>
        <div class="stop c-navigate">
          <div class="num">2</div>
          <div><div class="eyebrow">Explore</div><h3 class="disp">Find the jobs next door</h3><p>Like one career? There are usually three you've never heard of that use the same strengths.</p></div>
          <div class="demo">
            <div class="lbl"><span>If you like</span><span>Try these too</span></div>
            <div class="from"><span class="sign c-aspire">UX Designer</span><span>uses the same muscles as</span></div>
            <div class="chips" id="demo2">
              <button class="chip" style="--c:var(--navigate)" data-why="You'd still study how people behave, but across a whole service: a hospital visit, a train journey.">Service Designer</button>
              <button class="chip" style="--c:var(--bloom)" data-why="You'd decide what gets built and why, rather than how it looks.">Product Manager</button>
              <button class="chip" style="--c:var(--sage)" data-why="You'd work out why people make the choices they do, with research instead of screens.">Behavioural Scientist</button>
              <button class="chip" style="--c:var(--aspire)" data-why="You'd shape what an app or brand says, and in what order.">Content Strategist</button>
            </div>
            <div class="demo-out" id="demo2out" aria-live="polite">Tap one to see what's shared and what's different.</div>
          </div>
        </div>
        <div class="stop c-bloom">
          <div class="num">3</div>
          <div><div class="eyebrow">Try a career</div><h3 class="disp">Do a slice of the work</h3><p>Short, real-feeling tasks. You make the calls someone in the job makes, and see what happens.</p></div>
          <div class="demo" id="demo3">
            <div class="lbl"><span>UX Designer · step 1 of 3</span><span>${ux.minutes} min trial</span></div>
            <div style="font-weight:600;margin:12px 0 4px">${esc(ux.setup)}</div>
            <div style="font-weight:800;margin-top:10px">${esc(ux.steps[0].prompt)}</div>
            ${ux.steps[0].choices.map((c, i) => `<button class="choice" data-c="${i}">${esc(c.label)}</button>`).join("")}
            <div class="demo3-out"></div>
          </div>
        </div>
        <div class="stop c-sage">
          <div class="num">4</div>
          <div><div class="eyebrow">Decide</div><h3 class="disp">Ask someone who's done it</h3><p>Bring your shortlist and your trial notes to a Career Strategist: a working professional who has walked that road.</p></div>
          <div class="demo">
            <div class="lbl"><span>What a conversation can sound like</span><span>Illustrative</span></div>
            <div class="strat-note"><div class="av">CS</div><div>
              <q>You chose to watch people before redesigning anything. That instinct is the job. Before you pick a degree, build one small project this month and see if you still enjoy it in week three.</q>
              <small>Example written for this preview. Real Career Strategists are verified professionals.</small></div></div>
          </div>
        </div>
      </div>
    </section>

    <section class="statement">
      <div class="sec">
        <h2 class="disp">A brochure tells you what a job is. <em>A trial shows you</em> whether you like doing it.</h2>
        <div class="vs">
          <div class="sign c-paper"><h4>What a trial can show you</h4><p>The kind of problems you'd solve, the calls you'd make, and whether that gives you energy or drains it.</p></div>
          <div class="sign c-paper"><h4>What it can't prove</h4><p>Whether you're “good enough”. Skill comes with practice. We say this on every trial, so nobody reads it as a verdict.</p></div>
        </div>
      </div>
    </section>

    <section class="sec" id="strategists">
      <div class="strategists">
        <div>
          <div class="eyebrow">Career Strategists</div>
          <h2 class="disp" style="font-size:clamp(44px,6vw,88px);margin:12px 0 30px">Why hear it from someone who's done it</h2>
          <div class="reasons">
            <div class="reason"><div><h4>They know the boring parts</h4><p>Websites list the exciting bits. People in the job tell you what fills a Tuesday afternoon.</p></div></div>
            <div class="reason"><div><h4>They know the real routes</h4><p>Which exams matter, which ones don't, and the side doors nobody puts in a brochure.</p></div></div>
            <div class="reason"><div><h4>They've made the choice you're making</h4><p>Many of them chose the wrong thing first. That story is often the most useful part.</p></div></div>
          </div>
        </div>
        <div class="sign c-aspire ask-card" style="margin-top:20px">
          <h3>Ask a Career Strategist</h3>
          <p>Tell us which careers you're weighing. We'll find someone who works in one of them.</p>
          <ul><li>You send a request, nobody books or pays here</li><li>Under 18? We talk to you through a parent or your school</li><li>Your shortlist and trial notes come with you</li></ul>
          <a class="btn btn-ignite" href="#/discover">Start with Discover myself <span class="arr">→</span></a>
        </div>
      </div>
    </section>

    <section class="sec" style="padding-top:0">
      <div class="doors">
        <a class="sign door c-navigate" href="#/discover"><div class="eyebrow" style="color:inherit">Parents</div><h3>Decide it together</h3><p>Your child's shortlist, trials and notes in one card you can talk through, without the pressure.</p><span class="link">See the family card →</span></a>
        <a class="sign door c-bloom" href="#/"><div class="eyebrow" style="color:inherit">Schools & colleges</div><h3>Run a 4–6 week pilot</h3><p>Trials in class, aggregate insight for counsellors, and no student-level data shared.</p><span class="link">Discuss a pilot →</span></a>
        <a class="sign door c-sage" href="#/" data-scroll="strategists"><div class="eyebrow" style="color:inherit">Professionals</div><h3>Become a Career Strategist</h3><p>Give a student the conversation you wish you'd had at sixteen.</p><span class="link">Why become a mentor →</span></a>
      </div>
    </section>
    ${footer()}`;
  }
  function footer() {
    return `<footer class="foot"><div class="foot-in">
      <div><p class="tag">Clarity begins<br>with trying.</p></div>
      <div><h5>Students</h5><a href="#/discover">Discover myself</a><a href="#/trial/ux-designer">Try a career</a><a href="#/shortlist">My shortlist</a></div>
      <div><h5>Grown-ups</h5><a href="#/">Parents</a><a href="#/">Schools & colleges</a><a href="#/">Become a Career Strategist</a></div>
      <div><h5>Us</h5><a href="#/">Why ClarityBegins</a><a href="#/">How we check our facts</a></div>
      <div class="fine">Private preview. Career cards and trials are illustrative and will be reviewed by practising professionals before launch.</div>
    </div></footer>`;
  }

  app.addEventListener("click", (e) => {
    const pk = e.target.closest("[data-peek]"); if (pk) { openPeek(pk.dataset.peek); return; }
    const r = e.target.closest("#demo1 .react");
    if (r) {
      document.querySelectorAll("#demo1 .react").forEach((b) => b.setAttribute("aria-pressed", b === r ? "true" : "false"));
      S.reactions["CB-CAR-258"] = r.dataset.r; save();
      $("#demo1 .demo-out").textContent = { no: "Noted. Knowing what you don't want counts too.", curious: "Curious is the best place to start. We'll show you a trial for it.", love: "Saved. Chef will show up in your picks, with a trial to try." }[r.dataset.r];
      return;
    }
    const ch = e.target.closest("#demo2 .chip"); if (ch) { $("#demo2out").innerHTML = `<b>${esc(ch.textContent)}:</b> ${esc(ch.dataset.why)}`; return; }
    const c3 = e.target.closest("#demo3 .choice");
    if (c3 && !c3.disabled) {
      const ux = trialBy["ux-designer"]; const i = +c3.dataset.c;
      document.querySelectorAll("#demo3 .choice").forEach((b) => { b.disabled = true; b.classList.toggle("picked", b === c3); });
      $("#demo3 .demo3-out").innerHTML = `<div class="conseq">${esc(ux.steps[0].choices[i].consequence)}</div><div style="margin-top:16px"><a class="btn btn-sm btn-aspire" href="#/trial/ux-designer">Finish this trial <span class="arr">→</span></a></div>`;
    }
  });

  // ---------- DISCOVER ----------
  let dStep = 0; let order = [];
  const STEPS = ["About you", "What's on your mind", "Meet some jobs", "Picked for you"];
  function flowFrame(inner, p) {
    return `<section class="flow"><div class="flow-bar">
      <a href="#/" class="link" style="font-size:15px">← Home</a>
      <div class="prog">${STEPS.map((_, i) => `<i class="${i < dStep ? "done" : i === dStep ? "now" : ""}" style="--p:${p ?? 0.5}"></i>`).join("")}</div>
      <span class="flow-step">${dStep + 1} of 4 · ${STEPS[dStep]}</span></div>
      <div class="flow-main"><div class="flow-in">${inner}</div></div></section>`;
  }
  function discover() {
    if (dStep === 0) {
      app.innerHTML = flowFrame(`<div class="eyebrow">Discover myself</div><h1 class="disp">Where are you right now?</h1>
        <p class="sub">So we show you the right roads. Takes about three minutes, and nothing here is a test.</p>
        <div class="opts">${stages.map((s) => `<button class="opt ${S.stage === s.id ? "sel" : ""}" data-stage="${s.id}"><b>${esc(s.label)}</b><span>${esc(s.note)}</span></button>`).join("")}</div>`);
    } else if (dStep === 1) {
      app.innerHTML = flowFrame(`<div class="eyebrow">Be honest, nobody else sees this</div><h1 class="disp">What's making this hard?</h1>
        <p class="sub">Pick any that feel true. We'll keep them in mind when we suggest a next step.</p>
        <div class="opts">${pressures.map((p) => `<button class="opt small ${S.pressures.includes(p.id) ? "sel" : ""}" data-pr="${p.id}" aria-pressed="${S.pressures.includes(p.id)}"><b>${esc(p.label)}</b></button>`).join("")}</div>
        <div class="flow-foot"><button class="btn btn-ignite" data-next>Show me some jobs <span class="arr">→</span></button><button class="link" data-back>Back</button></div>`);
    } else if (dStep === 2) {
      if (!order.length) order = deck.map((c) => c.id).filter((id) => !S.reactions[id] || id === "CB-CAR-258" ? true : true);
      renderSwipe();
    } else picks();
  }
  function seenCount() { return deck.filter((c) => S.reactions[c.id]).length; }
  function renderSwipe() {
    const left = deck.filter((c) => !S.reactions[c.id]);
    const done = deck.length - left.length;
    if (!left.length) { dStep = 3; return discover(); }
    const top = byId[left[0].id];
    const tally = deck.filter((c) => S.reactions[c.id] && S.reactions[c.id] !== "no").map((c) => `<li>${esc(c.name || byId[c.id].name)}<span class="${S.reactions[c.id]}">${S.reactions[c.id] === "love" ? "Love it" : "Curious"}</span></li>`).join("");
    app.innerHTML = flowFrame(`<div class="swipe-wrap"><div>
        <div class="eyebrow">Job ${done + 1} of ${deck.length} · go with your gut</div>
        <div class="stack" style="margin-top:16px">
          ${left[2] ? `<div class="sign scard behind2 c-${byId[left[2].id].color}" aria-hidden="true"></div>` : ""}
          ${left[1] ? `<div class="sign scard behind c-${byId[left[1].id].color}" aria-hidden="true"></div>` : ""}
          <article class="sign scard c-${top.color}" id="topCard" data-id="${top.id}">
            <div class="stamp" id="stamp"></div>
            <div class="field">${esc(top.field)}</div>
            <h2>${esc(top.name)}</h2>
            <h6>The work</h6><p>${esc(top.work)}</p>
            <h6>The catch</h6><p>${esc(top.tradeoff)}</p>
            <div class="meta"><span>${top.trial ? "★ Has a trial you can try" : ""}</span><span>Drag, or use the buttons</span></div>
          </article>
        </div>
        <div class="react-big">
          <button class="no" data-react="no">Not for me<kbd>←</kbd></button>
          <button class="cur" data-react="curious">Curious<kbd>↓</kbd></button>
          <button class="love" data-react="love">Love it<kbd>→</kbd></button>
        </div></div>
        <aside class="tally"><h6>Caught your eye</h6>${tally ? `<ul>${tally}</ul>` : `<p class="empty">Jobs you mark Curious or Love it collect here.</p>`}
        ${done >= 5 ? `<button class="btn btn-sm" style="margin-top:18px" data-finish>Show my picks now</button>` : ""}</aside></div>`, done / deck.length);
    bindDrag();
  }
  function react(kind) {
    const card = $("#topCard"); if (!card || card.dataset.gone) return;
    card.dataset.gone = 1;
    const dx = kind === "love" ? 1 : kind === "no" ? -1 : 0;
    const st = $("#stamp"); st.textContent = { love: "Love it", curious: "Curious", no: "Not for me" }[kind];
    st.style.color = kind === "love" ? "#c2417a" : kind === "curious" ? "#2a6f93" : "#5b5853"; st.style.opacity = 1;
    card.style.transition = "transform .45s cubic-bezier(.5,0,.75,0), opacity .45s";
    card.style.transform = `translate(${dx * 140}%, ${dx ? 10 : 120}%) rotate(${dx * 22}deg)`; card.style.opacity = 0;
    S.reactions[card.dataset.id] = kind; save();
    setTimeout(renderSwipe, 380);
  }
  function bindDrag() {
    const card = $("#topCard"); if (!card) return;
    let sx = 0, sy = 0, dx = 0, dy = 0, on = false;
    card.addEventListener("pointerdown", (e) => { on = true; sx = e.clientX; sy = e.clientY; card.setPointerCapture(e.pointerId); card.style.transition = "none"; });
    card.addEventListener("pointermove", (e) => {
      if (!on) return; dx = e.clientX - sx; dy = e.clientY - sy;
      card.style.transform = `translate(${dx}px, ${Math.max(dy, 0) * 0.6}px) rotate(${dx / 18}deg)`;
      const st = $("#stamp"); const k = dx > 60 ? "love" : dx < -60 ? "no" : dy > 70 ? "curious" : null;
      st.style.opacity = k ? Math.min(1, (Math.max(Math.abs(dx), dy) - 40) / 80) : 0;
      if (k) { st.textContent = { love: "Love it", curious: "Curious", no: "Not for me" }[k]; st.style.color = k === "love" ? "#c2417a" : k === "curious" ? "#2a6f93" : "#5b5853"; }
    });
    const end = () => {
      if (!on) return; on = false;
      if (dx > 110) react("love"); else if (dx < -110) react("no"); else if (dy > 120) react("curious");
      else { card.style.transition = "transform .35s cubic-bezier(.3,1.5,.5,1)"; card.style.transform = ""; $("#stamp").style.opacity = 0; }
      dx = dy = 0;
    };
    card.addEventListener("pointerup", end); card.addEventListener("pointercancel", end);
  }
  function computePicks() {
    const score = (id) => (S.reactions[id] === "love" ? 2 : S.reactions[id] === "curious" ? 1 : 0);
    return deck.filter((c) => score(c.id) > 0).sort((a, b) => score(b.id) - score(a.id) || (b.trial ? 1 : 0) - (a.trial ? 1 : 0)).slice(0, 3).map((c) => byId[c.id]);
  }
  function picks() {
    const p = computePicks();
    const st = stages.find((s) => s.id === S.stage);
    const fam = S.pressures.includes("family") || S.stage === "Parent";
    const deadline = S.pressures.includes("deadline");
    const body = p.length ? `<div class="picks">${p.map((c, i) => `
      <article class="sign pick c-${c.color}">
        <div class="l"><div class="rank">Pick ${i + 1} · ${esc(c.field)}</div><h3>${esc(c.name)}</h3>
          <h6 style="opacity:.75">Why it's here</h6><p>You said <b>${S.reactions[c.id] === "love" ? "Love it" : "Curious"}</b> to the work: ${esc(c.work.charAt(0).toLowerCase() + c.work.slice(1))}</p></div>
        <div class="r"><div><h6>Watch out for</h6><p>${esc(c.tradeoff)}</p></div>
          <div><h6>Your next step</h6><p>${c.trial ? `Try the ${esc(trialBy[c.trial].minutes)}-minute trial and notice what you enjoy.` : "No trial yet. Ask a Career Strategist what a week really looks like."}</p></div>
          <div class="acts">${c.trial ? `<a class="btn btn-sm btn-ignite" href="#/trial/${c.trial}">View this trial <span class="arr">→</span></a>` : `<a class="btn btn-sm btn-ignite" href="#/" data-scroll="strategists">Ask a Career Strategist</a>`}
          <button class="btn btn-sm" data-short="${c.id}">${S.shortlist.includes(c.id) ? "On shortlist ✓" : "Add to shortlist"}</button></div></div>
      </article>`).join("")}</div>` : `<p class="sub">Nothing caught your eye yet, and that's useful to know. Let's look at a different set of roads.</p><button class="btn btn-ignite" data-reset>Show me more jobs</button>`;
    app.innerHTML = flowFrame(`<div class="eyebrow">${st ? esc(st.label) + " · " : ""}Picked for you</div>
      <h1 class="disp">${p.length ? "Three roads worth trying" : "Let's widen the map"}</h1>
      <p class="sub">${deadline ? "Your form is due soon, so start with the trial at the top this week. " : ""}Built only from how you reacted just now. It's a starting point, not a verdict.</p>
      ${body}
      <div class="honest"><b>How we got here:</b> no scores, no personality types. We ranked the jobs you marked Love it, then Curious, and put the ones you can try first.${fam ? " <b>Family pressure?</b> Share these picks with a parent before deciding. The trials make a good conversation starter." : ""}</div>
      <div class="flow-foot"><button class="link" data-reset>Start again</button></div>`, 1);
  }
  function onFlowClick(e) {
    if (!location.hash.startsWith("#/discover")) return;
    const s = e.target.closest("[data-stage]"); if (s) { S.stage = s.dataset.stage; save(); dStep = 1; discover(); window.scrollTo(0, 0); return; }
    const p = e.target.closest("[data-pr]"); if (p) { const id = p.dataset.pr; S.pressures = S.pressures.includes(id) ? S.pressures.filter((x) => x !== id) : [...S.pressures, id]; save(); p.classList.toggle("sel"); p.setAttribute("aria-pressed", S.pressures.includes(id)); return; }
    if (e.target.closest("[data-next]")) { dStep = 2; discover(); window.scrollTo(0, 0); return; }
    if (e.target.closest("[data-back]")) { dStep = 0; discover(); return; }
    const r = e.target.closest("[data-react]"); if (r) { react(r.dataset.react); return; }
    if (e.target.closest("[data-finish]")) { dStep = 3; discover(); window.scrollTo(0, 0); return; }
    if (e.target.closest("[data-reset]")) { S.reactions = {}; save(); dStep = 2; discover(); return; }
    const sh = e.target.closest("[data-short]"); if (sh) { toggleShort(sh.dataset.short); picks(); }
  }
  app.addEventListener("click", onFlowClick);
  document.addEventListener("keydown", (e) => {
    if (!$("#topCard") || !peek.hidden) return;
    if (e.key === "ArrowRight") react("love"); else if (e.key === "ArrowLeft") react("no"); else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); react("curious"); }
  });

  // ---------- TRIAL ----------
  let T = null;
  function trial(slug) {
    const t = trialBy[slug] || trials[0];
    if (!T || T.slug !== t.slug) T = { slug: t.slug, phase: "intro", step: 0, picked: null, choices: [] };
    const color = TRIAL_COLOR[t.slug] || "aspire";
    const n = t.steps.length;
    const marks = ["Setup", ...t.steps.map((_, i) => `Decision ${i + 1}`), "Reflect"];
    const at = T.phase === "intro" ? 0 : T.phase === "step" ? T.step + 1 : n + 1;
    let main = "";
    if (T.phase === "intro") {
      main = `<div class="eyebrow">The situation</div><p class="setup">${esc(t.setup)}</p>
        <p style="color:var(--ink-2);font-weight:550;max-width:52ch;margin:0 0 28px">You'll make ${n} calls someone in this job makes. There's no score. Notice which moments you enjoy and which ones you'd rather skip.</p>
        <button class="btn btn-ignite" data-t="begin">Begin the activity <span class="arr">→</span></button>`;
    } else if (T.phase === "step") {
      const s = t.steps[T.step];
      main = `<div class="eyebrow">Decision ${T.step + 1} of ${n}</div><h2 class="q">${esc(s.prompt)}</h2>
        ${s.context ? `<p style="font-weight:600">${esc(s.context)}</p>` : ""}
        ${s.choices.map((c, i) => `<button class="choice ${T.picked === i ? "picked" : ""}" data-tc="${i}" ${T.picked !== null ? "disabled" : ""}>${esc(c.label)}</button>`).join("")}
        ${T.picked !== null ? `<div class="conseq">${esc(s.choices[T.picked].consequence)}</div>
          <div style="margin-top:22px"><button class="btn btn-aspire" data-t="next">${T.step + 1 < n ? "Next decision" : "See what this job is really like"} <span class="arr">→</span></button></div>` : ""}`;
    } else {
      const saved = S.trials[t.slug];
      const sim = trialBy[t.next.similar], con = trialBy[t.next.contrast];
      main = `<div class="sign lens-box c-${color}"><h6>The practitioner's view</h6><p>${esc(t.lens)}</p></div>
        <div class="two"><div><h6>What this shows you</h6><p>${esc(t.reveals)}</p></div><div><h6>What it doesn't prove</h6><p>${esc(t.notProve)}</p></div></div>
        <div class="eyebrow" style="margin-bottom:10px">Your reflection</div>
        <h2 class="q" style="margin-top:0">Which moment did you enjoy, and which did you want to skip?</h2>
        <textarea id="refl" placeholder="A sentence or two is enough. This stays on your device in this preview.">${esc(saved?.reflection || "")}</textarea>
        <div class="flow-foot" style="margin-top:16px"><button class="btn btn-ignite" data-t="save">${saved ? "Update my notes" : "Save to My Clarity"}</button>${saved ? `<span class="saved">✓ Saved ${esc(saved.at)}</span>` : ""}</div>
        <div class="eyebrow" style="margin:44px 0 12px">Try one more</div>
        <div class="doors" style="grid-template-columns:1fr 1fr">
          ${sim ? `<a class="sign door c-${TRIAL_COLOR[sim.slug]}" href="#/trial/${sim.slug}" style="min-height:0"><div class="eyebrow" style="color:inherit">Similar · ${esc(sim.role)}</div><h3 style="font-size:28px">${esc(sim.title)}</h3><span class="link">View this trial →</span></a>` : ""}
          ${con ? `<a class="sign door c-${TRIAL_COLOR[con.slug]}" href="#/trial/${con.slug}" style="min-height:0"><div class="eyebrow" style="color:inherit">Something different · ${esc(con.role)}</div><h3 style="font-size:28px">${esc(con.title)}</h3><span class="link">View this trial →</span></a>` : ""}
        </div>`;
    }
    app.innerHTML = `<section class="trial c-${color}">
      <aside class="trial-side"><div class="sticky">
        <a href="#/" class="link" style="font-size:14.5px;display:inline-block;margin-bottom:22px">← Home</a><br>
        <div class="eyebrow">Try a career · ${esc(t.role)} · ${t.minutes} min</div>
        <h1 class="disp">${esc(t.title)}</h1>
        <p>A slice of the work, written as a scenario. Illustrative until a practising ${esc(t.role)} reviews it.</p>
        <ol class="trial-steps">${marks.map((m, i) => `<li class="${i < at ? "done" : i === at ? "on" : ""}"><i>${i < at ? "✓" : i + 1}</i>${m}</li>`).join("")}</ol>
      </div></aside>
      <div class="trial-main">${main}</div></section>`;
  }
  app.addEventListener("click", (e) => {
    if (!location.hash.startsWith("#/trial")) return;
    const t = trialBy[T.slug];
    const b = e.target.closest("[data-t]"); const c = e.target.closest("[data-tc]");
    if (c && T.picked === null) { T.picked = +c.dataset.tc; T.choices[T.step] = T.picked; trial(T.slug); return; }
    if (!b) return;
    const k = b.dataset.t;
    if (k === "begin") { T.phase = "step"; T.step = 0; T.picked = null; }
    else if (k === "next") { if (T.step + 1 < t.steps.length) { T.step++; T.picked = null; } else T.phase = "done"; }
    else if (k === "save") { S.trials[t.slug] = { reflection: $("#refl").value.trim(), choices: T.choices, at: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" }) }; save(); toast("Saved to My Clarity"); }
    trial(T.slug); window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------- SHORTLIST ----------
  function shortlist() {
    const items = S.shortlist.map((id) => byId[id]);
    const tr = Object.keys(S.trials);
    app.innerHTML = `<section class="sec"><div class="eyebrow">My Clarity</div><h1 class="disp" style="font-size:clamp(48px,7vw,96px);margin:12px 0 18px">My shortlist</h1>
      <p style="font-size:19px;color:var(--ink-2);max-width:46ch">Up to three careers you're seriously weighing. Your goal: one trial and one conversation for each.</p>
      <div class="sl-list">${items.length ? items.map((c) => `<div class="sign sl-item c-${c.color}"><b>${esc(c.name)}</b><span style="display:flex;gap:10px;flex-wrap:wrap">${c.trial ? `<a class="btn btn-sm" href="#/trial/${c.trial}">${S.trials[c.trial] ? "Trial done ✓" : "View this trial"}</a>` : ""}<button class="btn btn-sm" data-unshort="${c.id}">Remove</button></span></div>`).join("") : `<div class="honest">Nothing here yet. <a class="link" href="#/discover">Discover myself</a> to find a few roads worth trying.</div>`}</div>
      ${tr.length ? `<div class="eyebrow" style="margin:40px 0 10px">Trials you've done</div>${tr.map((s) => `<p style="font-weight:600;margin:6px 0"><a class="link" href="#/trial/${s}">${esc(trialBy[s].role)}: ${esc(trialBy[s].title)}</a> · ${esc(S.trials[s].at)}</p>`).join("")}` : ""}
    </section>${footer()}`;
  }
  app.addEventListener("click", (e) => { const u = e.target.closest("[data-unshort]"); if (u) { toggleShort(u.dataset.unshort); shortlist(); } });

  // ---------- router ----------
  function go(hash, scrollId) { if (location.hash !== hash) { location.hash = hash; pendingScroll = scrollId; } else if (scrollId) document.getElementById(scrollId)?.scrollIntoView(); }
  let pendingScroll = null;
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-scroll]"); if (!a || a.closest("#peek")) return;
    e.preventDefault(); $("#nav").classList.remove("open"); go("#/", a.dataset.scroll);
  });
  $("#menuBtn").addEventListener("click", () => $("#nav").classList.toggle("open"));
  $("#nav").addEventListener("click", () => $("#nav").classList.remove("open"));
  function route() {
    const h = location.hash || "#/";
    closePeek();
    document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("on", (h.startsWith("#/discover") && a.getAttribute("href") === "#/discover") || (h.startsWith("#/trial") && a.getAttribute("href").startsWith("#/trial"))));
    if (h.startsWith("#/discover")) { if (dStep > 3) dStep = 0; discover(); }
    else if (h.startsWith("#/trial/")) { T = T && T.slug === h.slice(8) ? T : null; trial(h.slice(8)); }
    else if (h.startsWith("#/shortlist")) shortlist();
    else home();
    if (pendingScroll) { const id = pendingScroll; pendingScroll = null; requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView()); }
    else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  renderCount(); route();
})();
