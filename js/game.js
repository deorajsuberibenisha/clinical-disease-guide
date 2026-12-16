/* Clinical Quest: the clinical decision game of the Clinical Disease Guide (16 Dec 2026).
   Cases live in js/game-cases-*.js and register with CDG_GAME.add({...}). Every fact, dose and image in a case is
   taken from the app's own sourced chapter (case.chapter); each feedback links back to the chapter section.
   Progress (XP, best scores, badges, streak) is kept on this device in localStorage "cdg-game-v1"; the case in
   progress is kept in "cdg-game-run", so reading a chapter section mid-case and coming back resumes it. */
(function () {
  "use strict";
  const CASES = [], BY = {};
  // Inside the "Read the guide" sheet the app runs in an iframe named gq-guide: hide its own top bar there.
  try { if (window.name === "gq-guide" && window.self !== window.top) document.documentElement.classList.add("gq-embed"); } catch (e) {}
  const KEY = "cdg-game-v1", RUN = "cdg-game-run";
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const drop = k => { try { localStorage.removeItem(k); } catch (e) {} };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const dayNo = s => Math.floor(Date.parse(s + "T00:00:00Z") / 864e5);

  /* ---------- v2 (16 Dec 2026): career ladder, difficulty bands, mastery ---------- */
  // While the owner tests the game every level stays open. Set to false when the game is complete: a band then opens
  // once 80% of the cases in the band before it have silver or better.
  const DEV_OPEN = true;
  // [XP needed, rank, what this level of thinking means, mastered cases needed]
  const RANKS = [
    [0, "Medical Student", "Recognise the common illness, take a focused history and know the red flags."],
    [300, "Intern", "Work up and start first-line treatment of common ward and emergency problems under supervision."],
    [900, "Medical Officer", "Run a district hospital alone: emergencies, weight-based doses, and when to refer."],
    [2000, "Resident", "Manage complex inpatients: several organs, complications and the meaning of each test."],
    [3600, "Senior Resident", "Make time-critical decisions in deteriorating patients and catch the dangerous mimics."],
    [6000, "Consultant", "Handle ambiguity and limited resources, and avoid over-investigation."],
    [9500, "Head of Department", "Lead the system: triage, outbreaks, audit and the team.", 3],
    [14000, "Professor", "Teach it: explain the logic of every step without a mistake.", 10]];
  // Career bands group the cases on the hub, from simple to hard (case.band; default from case.diff).
  const BANDS = { 1: ["Student year", "One common OPD illness, a clear story, the first-line treatment"],
    2: ["Internship", "Common ward and emergency problems with one key decision or a weight-based dose"],
    3: ["District Medical Officer", "Emergencies at a district hospital: resuscitate, then a definitive plan"],
    4: ["Resident", "Complex inpatients, complications, several organs, reading the tests"],
    5: ["Senior Resident", "Time-critical, several systems, dangerous mimics, a deteriorating patient"],
    6: ["Consultant", "Ambiguity, limited resources, more than one patient"],
    7: ["Head of Department", "Systems, outbreaks, audit and teaching"] };
  const diffOf = c => c.diff || c.level || 1;
  const bandOf = c => c.band || ({ 1: 1, 2: 2, 3: 3, 4: 5, 5: 6 })[diffOf(c)] || 3;
  const GUIDE_MIN = 3;                 // reading the guide mid-case costs 3 minutes of the patient's time
  const BOXES = [1, 3, 7, 14, 30];     // spaced review: a flawless case comes back after 1, 3, 7, 14, 30 days
  const MASTER_RUNS = 10, MASTER_DAYS = 5, PROF_RUNS = 3, PROF_DAYS = 3;
  const LEVELS = ["Learner", "Competent", "Proficient", "Master"];
  const addDays = (s, n) => { const d = new Date(Date.parse(s + "T00:00:00Z") + n * 864e5); return d.toISOString().slice(0, 10); };
  const mLevel = m => !m ? -1 : m.flaw >= MASTER_RUNS && m.days.length >= MASTER_DAYS ? 3 : m.flaw >= PROF_RUNS && m.days.length >= PROF_DAYS ? 2 : m.flaw >= 1 ? 1 : 0;
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const TIERS = { 1: ["BHU / PHC", "Available at primary care"], 2: ["District hospital", "Available at most district hospitals"],
    3: ["Referral centre", "Regional or national referral hospital or RCDC: usually means transfer or a long wait"] };
  const PTS = { key: 10, ok: 0, low: -4, harm: -10, right: 20, part: 10, mRight: 6, mWrong: -4, safe: 30, eff: 40 };
  const STAGE_ICON = { history: "Ask", exam: "Examine", tests: "Investigate", choose: "Decide" };

  const mastered = p => Object.values(p.mastery || {}).filter(m => mLevel(m) === 3).length;
  // A rank needs its XP and, for the top two, mastered cases; ranks are climbed in order.
  const rankOf = (xp, nm = 0) => { let i = 0; for (let j = 1; j < RANKS.length; j++) { if (xp >= RANKS[j][0] && nm >= (RANKS[j][3] || 0)) i = j; else break; } return i; };
  // Profile schema 2 adds mastery, review and settings. Older profiles are migrated, never wiped.
  const prof = () => {
    const p = Object.assign({ xp: 0, best: {}, badges: {}, tags: {}, streak: { day: "", n: 0, max: 0 }, daily: {}, plays: 0, saves: 0 }, load(KEY, {}));
    if (!p.v || p.v < 2) { p.v = 2; p.mastery = p.mastery || {}; p.profMode = !!p.profMode; }
    p.mastery = p.mastery || {};
    return p;
  };

  const SPECIAL = {
    noharm: ["First, do no harm", "Finish a case without a single harmful decision"],
    frugal: ["Fast and frugal", "Reach every key finding with only tests a district hospital can do, and no wasted test"],
    perfect: ["Perfect score", "Score 100% on a case"],
    flawless: ["Flawless", "100%, no harm, no guide, no second try, inside the target time"],
    life5: ["Lifesaver", "Bring five different patients through alive"],
    streak3: ["Three-day streak", "Play on three days in a row"],
    streak7: ["Seven-day streak", "Play on seven days in a row"],
    allgold: ["Gold standard", "Win gold on every case in the game"],
    reasoner: ["Clear reasoner", "Professor mode: pick the right reason at every decision of a case"],
    warrior: ["Clinical Warrior", "Master ten cases (" + MASTER_RUNS + " flawless runs each)"],
    legend: ["Legend of Medicine", "Master every case in the game"]
  };

  /* ---------- small icons ---------- */
  const SV = (p, c = "") => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const I = {
    heart: SV('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M5 12h3l1.5-3 3 6 1.5-3H19"/>'),
    clock: SV('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    star: SV('<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
    medal: SV('<circle cx="12" cy="15" r="5"/><path d="M8.5 3.5 12 10l3.5-6.5"/><path d="m12 13 .9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3z"/>'),
    fire: SV('<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.5-5.4 3.6-8.3.6 1.7 1.6 2.6 2.7 3.1C12 6.4 13.6 4 15.6 3c-.4 2.6.6 4.4 1.9 6.2 1 1.4 1.5 3 1.5 4.9 0 4-2.9 6.9-7 6.9z"/>'),
    book: SV('<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z"/>'),
    ok: SV('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
    no: SV('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    warn: SV('<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2v.3"/>'),
    play: SV('<path d="M8 5.5v13l10.5-6.5z"/>'),
    back: SV('<path d="M15 5.5 8.5 12l6.5 6.5"/>'),
    flask: SV('<path d="M9.5 3.5h5M10.5 3.5v5.2L5.3 18a1.8 1.8 0 0 0 1.6 2.6h10.2a1.8 1.8 0 0 0 1.6-2.6l-5.2-9.3V3.5"/><path d="M7.6 14.5h8.8"/>'),
    chat: SV('<path d="M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16.5h-8.5L6 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z"/>'),
    steth: SV('<path d="M6 3.5v5a4.5 4.5 0 0 0 9 0v-5"/><path d="M10.5 13v2.5a4.5 4.5 0 0 0 9 0V13"/><circle cx="19.5" cy="11" r="2"/>'),
    brain: SV('<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.3A3 3 0 0 0 7.5 17.5 2.5 2.5 0 0 0 12 19V5.5A2.5 2.5 0 0 0 9 4.5z"/><path d="M15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.3 3 3 0 0 1-3 4.7A2.5 2.5 0 0 1 12 19"/>'),
    lock: SV('<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
    retry: SV('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4h4"/>'),
    cap: SV('<path d="m2.5 9.5 9.5-5 9.5 5-9.5 5z"/><path d="M6.5 11.6V16c1.5 1.6 3.4 2.5 5.5 2.5s4-.9 5.5-2.5v-4.4"/><path d="M21.5 9.5v5"/>'),
    trophy: SV('<path d="M8 4.5h8v4a4 4 0 0 1-8 0z"/><path d="M8 6.5H5a2.5 2.5 0 0 0 3 3.5M16 6.5h3a2.5 2.5 0 0 1-3 3.5"/><path d="M12 12.5v3.5M8.5 20h7M9.5 16h5v4h-5z"/>')
  };
  const TYPE_IC = { history: I.chat, exam: I.steth, tests: I.flask, choose: I.brain };

  /* ---------- run state ---------- */
  let run = null, view = null, flash = "", lastKey = "";
  function newRun(c) {
    return { id: c.id, i: 0, score: 0, max: 0, cond: c.start || 60, clock: 0, decayed: 0, harms: [], seen: {}, done: {}, pick: {}, log: [],
      tests: [], startedAt: Date.now(), dead: false, deathWhy: "", tags: {}, vit: Object.assign({}, c.vitals || {}),
      v: 2, perm: {}, retry: {}, guide: {}, reason: {}, rset: {}, pits: [], profMode: !!prof().profMode };
  }
  // v1 runs saved before the update lack the v2 fields: add them so a resumed case keeps working.
  const upRun = r => { ["perm", "retry", "guide", "reason", "rset"].forEach(k => { if (!r[k]) r[k] = {}; }); if (!r.pits) r.pits = []; return r; };
  // Options are shown in a new random order on every run, so mastery is real and not memorised positions.
  const permOf = (s, i) => { if (!run.perm[i] || run.perm[i].length !== s.options.length) run.perm[i] = shuffle(s.options.map((_, j) => j)); return run.perm[i]; };
  const guideSec = s => s.sec || ((s.items || []).find(x => x.sec) || {}).sec || "";
  // Professor mode: before acting, pick the principle behind the decision. The right reason is the stage's teaching
  // line (or the correct option's explanation); the distractors are true principles from the case's other decisions.
  const reasonOf = s => s.teach || ((s.options || []).find(o => o.ok === true) || {}).why || "";
  // A reason must be a real principle, not a short label like "Without antipyretics.": steps without one skip the reasoning question.
  const hasReason = s => s.type === "choose" && reasonOf(s).replace(/<[^>]+>/g, "").trim().length >= 45;
  function reasonSet(c, i) {
    if (run.rset[i]) return run.rset[i];
    const right = reasonOf(c.stages[i]);
    let pool = c.stages.map((s, j) => j !== i && hasReason(s) ? reasonOf(s) : "").filter(t => t && t !== right);
    if (pool.length < 3) CASES.forEach(k => { if (k.id !== c.id) k.stages.forEach(s => { if (hasReason(s) && pool.length < 12) { const t = reasonOf(s); if (t && t !== right) pool.push(t); } }); });
    pool = shuffle([...new Set(pool)]).slice(0, 3);
    const list = shuffle([right].concat(pool));
    run.rset[i] = { list, right: list.indexOf(right) }; saveRun();   // keep the same set if the player leaves and resumes
    return run.rset[i];
  }
  const saveRun = () => { if (run) save(RUN, run); };
  const caseOf = id => BY[id];

  function stageMax(s) {
    if (s.type === "choose") return s.multi ? s.options.filter(o => o.ok === true).length * PTS.mRight : PTS.right;
    return s.items.filter(x => x.k === "key").length * PTS.key;
  }
  const caseMax = c => c.stages.reduce((a, s) => a + stageMax(s), 0) + PTS.safe + PTS.eff;

  function hurt(n, why) {
    if (!n) return;
    run.cond = Math.max(0, run.cond - n); run.harms.push(why);
    if (run.cond <= 0 && !run.dead) { run.dead = true; run.deathWhy = why; }
  }
  const heal = n => { if (n) run.cond = Math.min(100, run.cond + n); };
  function tick(c, mins) {
    run.clock += mins || 0;
    const d = c.decay; if (!d) return;
    const due = Math.max(0, Math.floor((run.clock - d.grace) / d.every) + (run.clock > d.grace ? 1 : 0) - 1);
    const n = Math.max(0, due - run.decayed);
    if (n > 0) { run.decayed = due; hurt(n * d.drop, d.why || "Delay: the patient deteriorated while the clock ran."); }
  }
  const tagHit = (tag, right) => { if (!tag) return; const t = run.tags[tag] || [0, 0]; t[0] += right ? 1 : 0; t[1] += 1; run.tags[tag] = t; };

  /* ---------- rendering helpers ---------- */
  const secLink = (c, sec, label) => sec ? `<a class="gq-read" href="#/d/${esc(c.chapter)}/${esc(sec)}">${I.book}<span>${esc(label || "Read this in the chapter")}</span></a>` : "";
  function picture(p) {
    if (!p) return "";
    const s = typeof imgSources === "function" ? imgSources(p.src) : { src: p.src, full: p.src };
    return `<figure class="img gq-fig"><div class="pic" data-full="${esc(s.full)}" data-cap="${esc(p.cap)}" data-page="${esc(p.page)}" role="button" tabindex="0" aria-label="Enlarge: ${esc(p.cap)}"><img src="${esc(s.src)}" alt="${esc(p.cap)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"${s.svg ? ' style="background:#fff;padding:6px"' : ""}></div>
      <figcaption><b class="t">${esc(p.cap)}</b><div class="lic">Source: <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}</a> · ${esc(p.lic)}</div></figcaption></figure>`;
  }
  const condState = v => v >= 70 ? ["Stable", "good"] : v >= 40 ? ["Unstable", "mid"] : v > 0 ? ["Critical", "bad"] : ["Died", "dead"];
  function hud(c) {
    const [lab, cls] = condState(run.cond);
    const vit = Object.entries(run.vit).map(([k, v]) => `<span class="gq-vit"><small>${esc(k)}</small><b>${esc(v)}</b></span>`).join("");
    return `<div class="gq-hud">
      <div class="gq-pt"><b>${esc(c.patient)}</b><span>${esc(c.setting)}</span></div>
      <div class="gq-vits">${vit}</div>
      <div class="gq-meters">
        <div class="gq-cond ${cls}" title="Patient condition"><span class="gq-cond-ic">${I.heart}</span><span class="gq-cond-bar"><i style="width:${run.cond}%"></i></span><b>${lab}</b></div>
        <div class="gq-chip" title="Time spent on this patient">${I.clock}<b>${run.clock} min</b></div>
        <div class="gq-chip" title="Score">${I.star}<b>${run.score}</b></div>
      </div></div>`;
  }
  function dots(c) {
    return `<ol class="gq-dots" aria-label="Case progress">${c.stages.map((s, j) => `<li class="${j < run.i ? "done" : j === run.i ? "on" : ""}" title="${esc(s.label || STAGE_ICON[s.type])}"></li>`).join("")}</ol>`;
  }

  /* ---------- the case screen ---------- */
  function caseView(c) {
    const s = c.stages[run.i];
    document.title = c.title + " · Clinical Quest";
    const answered = !!run.done[run.i];
    const head = `<div class="gq-top"><a class="gq-back" href="#/game">${I.back}<span>All cases</span></a><span class="gq-casetitle">${esc(c.title)}</span></div>`;
    let body = "";
    const kind = s.type === "choose" ? (s.tag || "Decision") : s.label || STAGE_ICON[s.type];
    body += `<div class="gq-stage-h"><span class="gq-stage-ic">${TYPE_IC[s.type] || I.brain}</span><span class="gq-stage-k">${esc(kind)}</span><span class="gq-stage-n">Step ${run.i + 1} of ${c.stages.length}</span></div>`;
    if (run.i === 0 && !answered) body += `<div class="gq-intro">${c.intro}</div>` + (c.objectives && c.objectives.length ?
      `<div class="gq-obj"><b>${I.cap} In this case you will learn to</b><ul>${c.objectives.map(o => `<li>${typeof o === "string" ? o : o.t}</li>`).join("")}</ul></div>` : "");
    if (run.profMode) body += `<p class="gq-profchip">${I.cap} Professor mode: choose the reason first, then the action</p>`;
    if (s.scene) body += `<div class="gq-scene">${s.scene}</div>`;
    if (s.img) body += picture(s.img);
    body += `<h2 class="gq-q">${s.q}</h2>`;
    if (s.type === "choose") body += chooseBody(c, s, answered); else body += gatherBody(c, s, answered);
    const k = c.id + ":" + run.i, fresh = k !== lastKey; lastKey = k;   // animate only when a new step opens, not on every tap
    view.innerHTML = `<div class="wrap gq gq-case">${head}${hud(c)}${dots(c)}<section class="gq-card${fresh ? " rise" : ""}" id="gqCard">${body}</section></div>`;
    wire(c, s);
    if (flash) { const f = view.querySelector(".gq-cond"); if (f) { f.classList.add(flash); } flash = ""; }
  }

  function gatherBody(c, s, answered) {
    const isTest = s.type === "tests";
    const hint = s.hint || (s.type === "history" ? "Ask what you need. Each question takes about 2 minutes." : s.type === "exam" ? "Examine what matters. Each step takes about 2 minutes." :
      "Order what you need. Tests run side by side: the clock moves on by the slowest result you wait for. Results that take over 2 hours arrive later and do not hold you up. The badge shows where each test is available in South Asian public hospitals.");
    const items = s.items.map((x, j) => {
      const seen = run.seen[run.i + ":" + j];
      const tier = isTest ? `<span class="gq-tier t${x.tier}" title="${esc(TIERS[x.tier][1])}">${esc(TIERS[x.tier][0])}</span><span class="gq-tat">${x.tat > WAIT_MAX ? (x.tat >= 1440 ? Math.round(x.tat / 1440) + (x.tat >= 2880 ? " days" : " day") : Math.round(x.tat / 60) + " h") + " · later" : x.tat + " min"}</span>` : "";
      let verdict = "";
      if (answered) {
        verdict = x.k === "key" ? `<span class="gq-v key">${seen ? I.ok + "Key" : I.warn + "Missed: key"}</span>` : x.k === "low" ? (seen ? `<span class="gq-v low">${I.warn}Low yield</span>` : "") :
          x.k === "harm" ? (seen ? `<span class="gq-v harm">${I.no}Harmful</span>` : "") : seen ? `<span class="gq-v okk">${I.ok}Reasonable</span>` : "";
      }
      const show = seen || (answered && x.k === "key");
      return `<li class="gq-item${seen ? " seen" : ""}${answered ? " fin k-" + x.k : ""}">
        <button type="button" class="gq-ask" data-j="${j}"${seen || answered ? " disabled" : ""}><span class="gq-ask-t">${esc(x.t)}</span>${tier}</button>
        ${show ? `<div class="gq-ans">${x.a}${x.img && seen ? picture(x.img) : ""}${answered && x.why ? `<p class="gq-why">${x.why}</p>` : ""}${answered && x.sec ? secLink(c, x.sec) : ""}</div>` : ""}${verdict}</li>`;
    }).join("");
    const nSeen = s.items.filter((x, j) => run.seen[run.i + ":" + j]).length;
    const foot = answered ? stageFeedback(c, s) + nextBtn(c) :
      `<div class="gq-act"><span class="gq-count">${nSeen} chosen</span>${guideBtn(s, false)}<button type="button" class="gq-btn pri" id="gqDone">${s.type === "tests" ? "I have enough results" : "Move on"}</button></div>`;
    return `<p class="gq-hint">${hint}</p><ul class="gq-items${isTest ? " tests" : ""}">${items}</ul>${foot}`;
  }

  const guideBtn = (s, answered) => answered || !guideSec(s) ? "" : run.guide[run.i] ?
    `<button type="button" class="gq-btn ghost gq-guide" id="gqGuide">${I.book}<span>Open the guide again</span><small>+${GUIDE_MIN} min</small></button>` :
    `<button type="button" class="gq-btn ghost gq-guide" id="gqGuide">${I.book}<span>Read the guide</span><small>+${GUIDE_MIN} min</small></button>`;
  const refLine = o => o.ref ? `<span class="gq-ref">${I.book}${esc(o.ref)}</span>` : "";

  function chooseBody(c, s, answered) {
    const rs = run.retry[run.i], asking = rs && rs.phase === "ask", again = rs && rs.phase === "again";
    // Professor mode: the reasoning question comes first.
    if (run.profMode && hasReason(s) && !answered && !asking && !again && run.reason[run.i] == null) {
      const R = reasonSet(c, run.i);
      return `<p class="gq-hint">${I.cap} First, the logic. Which principle should decide this step? The actions appear after you choose.</p>
        <ul class="gq-opts gq-reasons">${R.list.map((t, r) => `<li><button type="button" class="gq-opt gq-rsn" data-r="${r}">${t}</button></li>`).join("")}</ul>
        <div class="gq-act">${guideBtn(s, false)}</div>`;
    }
    const sel = run.pick[run.i] || [], first = rs ? rs.first : [];
    const order = permOf(s, run.i);
    const opts = order.map(j => {
      const o = s.options[j], on = sel.includes(j), crossed = (again || asking) && first.includes(j) && o.ok !== true;
      let cls = on ? " sel" : "", mark = "";
      if (answered) {
        const good = o.ok === true || o.ok === 0.5, was = on || first.includes(j);
        cls += good ? (o.ok === 0.5 ? " part" : " right") : was ? " wrong" : " dim";
        if (o.harm && was) cls += " harm";
        mark = good ? `<span class="gq-mk ok">${I.ok}</span>` : was ? `<span class="gq-mk no">${I.no}</span>` : "";
      } else if (asking && first.includes(j)) {
        // single choice: the pick was wrong; select-all: do not reveal which picks were right until the end
        if (!s.multi) { cls = " wrong"; mark = `<span class="gq-mk no">${I.no}</span>`; } else cls = " sel";
      }
      else if (crossed) cls += " crossed";
      const showWhy = answered && (on || first.includes(j) || o.ok === true || o.ok === 0.5) && o.why;
      const hm = o.harm && (on || first.includes(j));
      return `<li><button type="button" class="gq-opt${cls}" data-j="${j}" aria-pressed="${on}"${answered || asking || crossed ? " disabled" : ""}>${mark}<span>${o.t}</span></button>
        ${showWhy ? `<p class="gq-why${hm ? " harm" : ""}">${hm ? `<b>Harm:</b> ` : ""}${o.why}${refLine(o)}</p>` : ""}</li>`;
    }).join("");
    let pre = "";
    if (run.profMode && hasReason(s) && run.reason[run.i] != null) {
      const R = reasonSet(c, run.i), ok = run.reason[run.i] === R.right;
      pre = `<div class="gq-rsn-res ${ok ? "ok" : "no"}">${ok ? I.ok : I.no}<span><b>${ok ? "Right reason." : "Not the deciding principle."}</b>${answered || ok ? "" : " Now choose the action."}${answered && !ok ? ` The principle here: ${R.list[R.right]}` : ""}</span></div>`;
    }
    let foot;
    if (answered) foot = stageFeedback(c, s) + nextBtn(c);
    else if (asking) foot = `<div class="gq-retry"><p><b>${I.warn} Not the best choice.</b> ${rs.hurt ? `The patient felt it (condition −${rs.hurt}). ` : ""}You may read the guide and try once more, for half the points, or see the answer now.</p>
      <div class="gq-act">${guideBtn(s, false)}<button type="button" class="gq-btn" id="gqReveal">Show the answer</button><button type="button" class="gq-btn pri" id="gqRetry">${I.retry}<span>Try again</span></button></div></div>`;
    else foot = `<div class="gq-act"><span class="gq-count">${again ? "Second try · " : ""}${s.multi ? "Select all that apply" : "Choose one"}</span>${guideBtn(s, false)}<button type="button" class="gq-btn pri" id="gqConfirm"${sel.length ? "" : " disabled"}>Confirm</button></div>`;
    return `${pre}<ul class="gq-opts${s.multi ? " multi" : ""}">${opts}</ul>${foot}`;
  }

  function stageFeedback(c, s) {
    const L = run.log.find(l => l.i === run.i) || {};
    const bits = [];
    if (L.gained != null) bits.push(`<span class="gq-pts${L.gained > 0 ? " up" : ""}">${L.gained > 0 ? "+" : ""}${L.gained} points</span>`);
    if (L.hurt) bits.push(`<span class="gq-pts down">${I.heart} Patient condition −${L.hurt}</span>`);
    if (L.healed) bits.push(`<span class="gq-pts up">${I.heart} Patient condition +${L.healed}</span>`);
    if (L.retried) bits.push(`<span class="gq-pts">${I.retry} Second try: half points</span>`);
    if (run.guide[L.i]) bits.push(`<span class="gq-pts">${I.book} Guide used</span>`);
    return `<div class="gq-fb">${bits.join("")}${s.teach ? `<div class="gq-teach"><b>Teaching point</b> ${s.teach}</div>` : ""}${secLink(c, s.sec)}</div>`;
  }
  const nextBtn = c => run.dead ? `<div class="gq-act"><button type="button" class="gq-btn danger" id="gqNext">See what happened</button></div>` :
    `<div class="gq-act"><button type="button" class="gq-btn pri" id="gqNext">${run.i + 1 < c.stages.length ? "Next" : "Finish the case"}</button></div>`;

  function wire(c, s) {
    const card = view.querySelector("#gqCard");
    card.addEventListener("click", e => {
      const ask = e.target.closest(".gq-ask");
      if (ask && !ask.disabled) {
        const j = +ask.dataset.j, x = s.items[j];
        run.seen[run.i + ":" + j] = 1;
        tick(c, s.type === "tests" ? 1 : (x.min || 2));
        if (s.type === "tests") run.tests.push({ t: x.t, tier: x.tier, k: x.k });
        if (x.k === "harm") hurt(x.harm || 10, x.why || x.t);
        saveRun(); const y = scrollY; caseView(c); scrollTo(0, y);
        if (run.dead) finishStage(c, s);
        return;
      }
      const rsn = e.target.closest(".gq-rsn");
      if (rsn) { run.reason[run.i] = +rsn.dataset.r; saveRun(); const y = scrollY; caseView(c); scrollTo(0, y); return; }
      const opt = e.target.closest(".gq-opt");
      if (opt && !opt.disabled) {
        const j = +opt.dataset.j; let sel = run.pick[run.i] || [];
        sel = s.multi ? (sel.includes(j) ? sel.filter(v => v !== j) : sel.concat(j)) : [j];
        run.pick[run.i] = sel; saveRun();
        card.querySelectorAll(".gq-opt").forEach(b => { const on = sel.includes(+b.dataset.j); b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); });
        const cf = card.querySelector("#gqConfirm"); if (cf) cf.disabled = !sel.length;
        return;
      }
      if (e.target.closest("#gqGuide")) { openGuide(c, s); return; }
      if (e.target.closest("#gqRetry")) { const rs = run.retry[run.i]; rs.phase = "again"; run.pick[run.i] = []; saveRun(); const y = scrollY; caseView(c); scrollTo(0, y); return; }
      if (e.target.closest("#gqReveal")) { const rs = run.retry[run.i]; rs.phase = "shown"; run.pick[run.i] = rs.first.slice(); finishStage(c, s); return; }
      if (e.target.closest("#gqDone") || e.target.closest("#gqConfirm")) { finishStage(c, s); return; }
      if (e.target.closest("#gqNext")) {
        if (run.dead || run.i + 1 >= c.stages.length) { endCase(c); return; }
        run.i++; saveRun(); caseView(c); jumpTop();
      }
    });
  }
  /* Read the guide: the chapter section opens in a sheet over the case (the case itself stays put). It costs the
     patient GUIDE_MIN minutes, does not cost points, but a run that used the guide cannot count as flawless. */
  function openGuide(c, s) {
    const sec = guideSec(s);
    run.guide[run.i] = (run.guide[run.i] || 0) + 1;
    tick(c, GUIDE_MIN); saveRun();
    const old = document.getElementById("gqSheet"); if (old) old.remove();
    const base = location.href.split("#")[0];
    const sh = document.createElement("div");
    sh.id = "gqSheet"; sh.className = "gq gq-sheet"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-label", "Guide: " + c.chapterTitle);
    sh.innerHTML = `<div class="gq-sheet-box"><div class="gq-sheet-bar"><span>${I.book}<b>${esc(c.chapterTitle)}</b><small>Reading costs the patient ${GUIDE_MIN} minutes</small></span>
      <button type="button" class="gq-btn pri" id="gqSheetClose" aria-label="Back to the patient">${I.back}<span>Back to the patient</span></button></div>
      <iframe src="${esc(base)}#/d/${esc(c.chapter)}${sec ? "/" + esc(sec) : ""}" name="gq-guide" title="${esc(c.chapterTitle)}" loading="eager"></iframe></div>`;
    document.body.appendChild(sh); document.documentElement.classList.add("gq-noscroll");
    const close = () => {
      sh.remove(); document.documentElement.classList.remove("gq-noscroll"); document.removeEventListener("keydown", onKey);
      if (!run || run.id !== c.id) return;
      const y = scrollY; caseView(c); scrollTo(0, y);
      if (run.dead && !run.done[run.i]) finishStage(c, c.stages[run.i]);   // the delay itself may have cost the patient
    };
    const onKey = e => { if (e.key === "Escape") close(); };
    sh.querySelector("#gqSheetClose").addEventListener("click", close);
    sh.addEventListener("click", e => { if (e.target === sh) close(); });
    document.addEventListener("keydown", onKey);
    sh.querySelector("#gqSheetClose").focus();
  }
  const jumpTop = () => { const t = view.querySelector(".gq-hud"); scrollTo({ top: t ? Math.max(0, t.getBoundingClientRect().top + scrollY - 70) : 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };

  function finishStage(c, s) {
    if (run.done[run.i]) return;
    let rs = run.retry[run.i];
    const before = rs ? rs.before : run.cond; let gained = 0, retried = false;
    if (s.type === "choose") {
      let sel = run.pick[run.i] || [];
      const isRight = sl => s.multi ? s.options.every((o, j) => (o.ok === true) === sl.includes(j)) : (s.options[sl[0]] || {}).ok === true;
      const isPart = sl => !s.multi && (s.options[sl[0]] || {}).ok === 0.5;
      const wrongHarm = (sl, skip) => sl.forEach(j => { const o = s.options[j]; if (o && o.ok !== true && o.ok !== 0.5 && o.harm && !skip.includes(j)) hurt(o.harm, o.why || o.t); });
      if (!rs && !isRight(sel) && !isPart(sel)) {
        // First wrong answer: the patient feels the harm now. Offer one more try (or the answer) unless the patient died.
        const b0 = run.cond;
        wrongHarm(sel, []);
        rs = run.retry[run.i] = { first: sel.slice(), phase: "ask", before: b0, hurt: b0 - run.cond };
        (run.pits || (run.pits = [])).push(...sel.map(j => s.options[j].pit).filter(Boolean));
        if (!run.dead) { saveRun(); const y = scrollY; caseView(c); scrollTo(0, y); return; }
        rs.phase = "shown";
      }
      if (rs && rs.phase === "again") {
        retried = true;
        wrongHarm(sel, rs.first);                       // harm is felt once per wrong option
        (run.pits || (run.pits = [])).push(...sel.filter(j => !rs.first.includes(j)).map(j => s.options[j].pit).filter(Boolean));
      } else if (rs) sel = rs.first;                     // revealed: score the first answer; its harm was already applied
      if (s.multi) {
        sel.forEach(j => { gained += s.options[j].ok === true ? PTS.mRight : PTS.mWrong; });
        gained = Math.max(0, gained);
      } else {
        const o = s.options[sel[0]];
        gained = !o ? 0 : o.ok === true ? PTS.right : o.ok === 0.5 ? PTS.part : 0;
      }
      if (retried) gained = Math.floor(gained / 2);
      const right = isRight(sel);
      if (right && s.heal) heal(s.heal);
      tagHit(s.tag, right && !rs);
      run.pick[run.i] = sel;
      tick(c, s.min || 0);
    } else {
      s.items.forEach((x, j) => { if (!run.seen[run.i + ":" + j]) return; gained += x.k === "key" ? PTS.key : x.k === "low" ? PTS.low : x.k === "harm" ? PTS.harm : 0; });
      gained = Math.max(0, gained);
      if (s.type === "tests") tick(c, testWait(s));
      if (s.heal && s.items.every((x, j) => x.k !== "key" || run.seen[run.i + ":" + j])) heal(s.heal);
    }
    if (s.vitals && !run.dead) Object.assign(run.vit, s.vitals);
    run.score += gained; run.max += stageMax(s); run.done[run.i] = 1;
    const d = run.cond - before;
    run.log.push({ i: run.i, gained, hurt: d < 0 ? -d : 0, healed: d > 0 ? d : 0, retried, revealed: !!(rs && rs.phase === "shown") });
    flash = d < 0 ? "hit" : d > 0 ? "lift" : "";
    saveRun(); const y = scrollY; caseView(c); scrollTo(0, y);
    const fb = view.querySelector(".gq-fb"); if (fb && fb.getBoundingClientRect().top > innerHeight - 80) fb.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const WAIT_MAX = 120;   // results slower than this arrive later and do not hold the patient up
  const testWait = s => Math.max(0, ...s.items.filter((x, j) => run.seen[run.i + ":" + j] && x.tat <= WAIT_MAX).map(x => x.tat));

  /* ---------- the end of a case ---------- */
  function endCase(c) {
    const p = prof(), alive = !run.dead, mx = caseMax(c);
    const keyTests = (c.stages.find(s => s.type === "tests") || { items: [] }).items;
    const allKeyTests = keyTests.every((x, j) => x.k !== "key" || run.seen[c.stages.findIndex(s => s.type === "tests") + ":" + j]);
    const frugal = alive && keyTests.length > 0 && allKeyTests && run.tests.every(t => t.tier <= 2 && t.k !== "low" && t.k !== "harm");
    const safe = alive && run.harms.length === 0;
    let eff = 0;
    if (alive) { const over = Math.max(0, run.clock - (c.target || 60)); eff = Math.max(0, PTS.eff - Math.ceil(over / 5) * 2); }
    const total = Math.min(mx, run.score + (safe ? PTS.safe : 0) + eff);
    const pct = Math.round(total / mx * 100);
    const stars = !alive ? 0 : pct >= 85 ? 3 : pct >= 65 ? 2 : 1;
    const prev = p.best[c.id] || { score: 0, stars: 0 };
    const isDaily = dailyCase() && dailyCase().id === c.id && !p.daily[today()];
    const dailyBonus = isDaily && alive ? 25 : 0;
    const xpGain = Math.max(0, (alive ? total : Math.round(total * 0.1)) - prev.score) + 10 + dailyBonus;
    const rankBefore = rankOf(p.xp, mastered(p));
    // Flawless: survived, 100%, no harm, no guide, no second try, inside the target time (Professor mode also needs every reason right).
    const guided = Object.keys(run.guide || {}).length > 0, retried = Object.keys(run.retry || {}).length > 0;
    const chooseIdx = c.stages.map((s, i) => hasReason(s) ? i : -1).filter(i => i >= 0);
    const reasons = run.profMode ? chooseIdx.map(i => run.rset[i] && run.reason[i] === run.rset[i].right) : [];
    const reasonsOk = !run.profMode || reasons.every(Boolean);
    const flawless = alive && pct === 100 && run.harms.length === 0 && !guided && !retried && run.clock <= (c.target || 60) && reasonsOk;
    const td0 = today(), m = p.mastery[c.id] || { plays: 0, flaw: 0, days: [], box: 0, due: "", prof: 0 };
    const lvBefore = mLevel(p.mastery[c.id]);
    m.plays++; m.last = td0;
    if (flawless) {
      m.flaw++; if (!m.days.includes(td0)) m.days.push(td0); m.days = m.days.slice(-MASTER_RUNS);
      m.box = Math.min(m.box + 1, BOXES.length); m.due = addDays(td0, BOXES[m.box - 1]);
      if (run.profMode) m.prof = (m.prof || 0) + 1;
    } else if (m.flaw > 0) { m.box = 0; m.due = addDays(td0, 1); }
    p.mastery[c.id] = m;
    const lvAfter = mLevel(m);
    p.xp += xpGain; p.plays++;
    if (alive) p.saves++;
    if (total > prev.score || stars > prev.stars) p.best[c.id] = { score: Math.max(total, prev.score), stars: Math.max(stars, prev.stars), pct: Math.max(pct, prev.pct || 0), alive: alive || !!prev.alive, at: today() };
    if (isDaily) p.daily[today()] = c.id;
    Object.entries(run.tags).forEach(([t, v]) => { const o = p.tags[t] || [0, 0]; p.tags[t] = [o[0] + v[0], o[1] + v[1]]; });
    // streak
    const td = today();
    if (p.streak.day !== td) { p.streak.n = p.streak.day && dayNo(td) - dayNo(p.streak.day) === 1 ? p.streak.n + 1 : 1; p.streak.day = td; p.streak.max = Math.max(p.streak.max || 0, p.streak.n); }
    // badges
    const got = [];
    const give = (k, label) => { if (!p.badges[k]) { p.badges[k] = td; got.push(label); } };
    const medal = ["", "bronze", "silver", "gold"];   // record every tier reached, announce only the highest new one
    const newTiers = [1, 2, 3].filter(n => alive && stars >= n && !p.badges["case:" + c.id + ":" + n]);
    newTiers.forEach(n => { p.badges["case:" + c.id + ":" + n] = td; });
    if (newTiers.length) got.push(c.badge + " (" + medal[newTiers[newTiers.length - 1]] + ")");
    if (safe) give("noharm", SPECIAL.noharm[0]);
    if (frugal) give("frugal", SPECIAL.frugal[0]);
    if (alive && pct === 100) give("perfect", SPECIAL.perfect[0]);
    if (Object.values(p.best).filter(b => b.alive).length >= 5) give("life5", SPECIAL.life5[0]);
    if (p.streak.n >= 3) give("streak3", SPECIAL.streak3[0]);
    if (p.streak.n >= 7) give("streak7", SPECIAL.streak7[0]);
    if (CASES.length && CASES.every(k => (p.best[k.id] || {}).stars === 3)) give("allgold", SPECIAL.allgold[0]);
    if (flawless) give("flawless", SPECIAL.flawless[0]);
    if (run.profMode && reasons.length && reasons.every(Boolean)) give("reasoner", SPECIAL.reasoner[0]);
    if (lvAfter > lvBefore && lvAfter >= 1) got.push(c.badge + " — " + LEVELS[lvAfter]);
    const nm = mastered(p);
    if (nm >= 10) give("warrior", SPECIAL.warrior[0]);
    if (CASES.length && nm >= CASES.length) give("legend", SPECIAL.legend[0]);
    save(KEY, p);
    const ri = rankOf(p.xp, nm);
    const res = { alive, total, mx, pct, stars, eff, safe, frugal, xpGain, dailyBonus, rankUp: ri > rankBefore, rank: RANKS[ri][1], got, clock: run.clock, harms: run.harms.slice(), deathWhy: run.deathWhy,
      flawless, guided, retried, m, lv: lvAfter, reasons, profMode: run.profMode };
    const r = run; drop(RUN); run = null;
    endView(c, res, r);
  }

  const stageName = s => s.type === "choose" ? (s.tag || "Decision") : (s.label || STAGE_ICON[s.type]);
  function masteryLine(res) {
    const m = res.m, lv = res.lv;
    const next = lv < 1 ? "1 flawless run makes you Competent" : lv < 2 ? `${PROF_RUNS} flawless runs on ${PROF_DAYS} different days make you Proficient` :
      lv < 3 ? `${MASTER_RUNS} flawless runs, on at least ${MASTER_DAYS} different days, make you a Master of this case` : "You have mastered this case";
    const due = m.due ? (m.due <= today() ? "due again today" : "review again on " + m.due) : "";
    return `<div class="gq-mastery"><span class="gq-mlv l${Math.max(0, lv)}">${I.medal}${LEVELS[Math.max(0, lv)]}</span>
      <span>${m.flaw} of ${MASTER_RUNS} flawless runs · ${m.days.length} day${m.days.length === 1 ? "" : "s"}${due ? " · " + due : ""}<small>${next}.</small></span></div>`;
  }
  function learnNotes(c, res, r) {
    const L = [];
    const g = Object.keys(r.guide || {}).map(i => stageName(c.stages[i]));
    if (g.length) L.push(`<li>${I.book} You used the guide on: <b>${g.map(esc).join(", ")}</b>. Replay the case to do it from memory.</li>`);
    const t = Object.keys(r.retry || {}).map(i => stageName(c.stages[i]));
    if (t.length) L.push(`<li>${I.retry} Second try needed on: <b>${t.map(esc).join(", ")}</b>. Read why the first choice was wrong before you replay.</li>`);
    if (res.profMode && res.reasons.length) { const n = res.reasons.filter(Boolean).length; L.push(`<li>${I.cap} Professor mode: you chose the right reason at <b>${n} of ${res.reasons.length}</b> decisions.</li>`); }
    let obj = "";
    if (c.objectives && c.objectives.length) {
      const stageOk = i => { const l = r.log.find(x => x.i === i); return l && !l.retried && !l.revealed && l.gained >= stageMax(c.stages[i]); };
      obj = `<h3>Learning objectives</h3><ul class="gq-objlist">${c.objectives.map(o => {
        const met = typeof o === "string" ? res.alive && res.pct >= 85 : (o.stages || []).every(stageOk);
        return `<li class="${met ? "met" : ""}">${met ? I.ok : I.no}<span>${typeof o === "string" ? o : o.t}</span></li>`; }).join("")}</ul>`;
    }
    let pit = "";
    if (c.pitfalls && c.pitfalls.length) {
      pit = `<h3>Classic pitfalls</h3><ul class="gq-objlist">${c.pitfalls.map(p => { const id = typeof p === "string" ? "" : p.id, made = id && (r.pits || []).includes(id);
        return `<li class="${made ? "made" : ""}">${made ? I.warn : I.ok}<span>${typeof p === "string" ? p : p.t}${made ? " <b>— you fell into this one</b>" : ""}</span></li>`; }).join("")}</ul>`;
    }
    if (!L.length && !obj && !pit) return "";
    return `<section class="gq-card gq-debrief"><h2>${I.cap} Your learning</h2>${L.length ? `<ul class="gq-notes">${L.join("")}</ul>` : ""}${obj}${pit}</section>`;
  }

  function endView(c, res, r) {
    document.title = (res.alive ? "Case complete" : "Patient lost") + " · Clinical Quest";
    const starsHtml = [1, 2, 3].map(n => `<span class="gq-bigstar${n <= res.stars ? " on" : ""}" style="--d:${n * 0.18}s">${I.star}</span>`).join("");
    const missed = [];
    c.stages.forEach((s, i) => {
      if (s.type !== "choose") s.items.forEach((x, j) => { if (x.k === "key" && !r.seen[i + ":" + j]) missed.push(`<li><b>${esc(x.t)}</b> — ${x.a}</li>`); });
    });
    view.innerHTML = `<div class="wrap gq gq-end">
      <div class="gq-top"><a class="gq-back" href="#/game">${I.back}<span>All cases</span></a><span class="gq-casetitle">${esc(c.title)}</span></div>
      <section class="gq-result ${res.alive ? "won" : "lost"}">
        <p class="gq-res-k">${res.alive ? "Patient survived" : "The patient died"}</p>
        <h1>${res.alive ? esc(c.diagnosis) : "Your patient did not survive"}</h1>
        ${res.alive ? `<div class="gq-stars">${starsHtml}</div>` : `<p class="gq-death">${esc(res.deathWhy)}</p>`}
        <div class="gq-res-grid">
          <div><small>Score</small><b>${res.total} / ${res.mx}</b><em>${res.pct}%</em></div>
          <div><small>Time</small><b>${res.clock} min</b><em>target ${c.target || 60}</em></div>
          <div><small>XP earned</small><b class="gq-count-up" data-n="${res.xpGain}">+${res.xpGain}</b><em>${res.dailyBonus ? "incl. daily bonus" : "&nbsp;"}</em></div>
          <div><small>Rank</small><b>${esc(res.rank)}</b><em>${res.rankUp ? "Promoted!" : "&nbsp;"}</em></div>
        </div>
        <div class="gq-flags">
          <span class="${res.safe ? "on" : ""}">${res.safe ? I.ok : I.no} No harmful decisions</span>
          <span class="${res.frugal ? "on" : ""}">${res.frugal ? I.ok : I.no} Fast and frugal tests</span>
          <span class="${res.eff >= 30 ? "on" : ""}">${res.eff >= 30 ? I.ok : I.no} Efficient (${res.eff}/${PTS.eff})</span>
          <span class="${res.flawless ? "on" : ""}">${res.flawless ? I.ok : I.no} Flawless run</span>
        </div>
        ${masteryLine(res)}
        ${res.got.length ? `<div class="gq-newbadges"><p>New badge${res.got.length > 1 ? "s" : ""}</p>${res.got.map(g => `<span class="gq-badge new">${I.medal}${esc(g)}</span>`).join("")}</div>` : ""}
      </section>
      ${res.harms.length ? `<section class="gq-card gq-debrief"><h2>${I.warn} What harmed the patient</h2><ul>${res.harms.map(h => `<li>${h}</li>`).join("")}</ul></section>` : ""}
      ${missed.length ? `<section class="gq-card gq-debrief"><h2>${I.warn} Key findings you missed</h2><ul>${missed.join("")}</ul></section>` : ""}
      ${learnNotes(c, res, r)}
      <section class="gq-card gq-debrief"><h2>${I.brain} Debrief</h2>${c.debrief}
        <p class="gq-reflect"><b>Reflect:</b> what was the single finding that made the diagnosis, and when did you first suspect it? What would you do differently next time?</p>
        <p class="gq-src">${I.book} Built from the chapter <a href="#/d/${esc(c.chapter)}">${esc(c.chapterTitle)}</a>, which lists the guidelines and references behind every answer.</p></section>
      <div class="gq-act center"><a class="gq-btn" href="#/game">All cases</a><button type="button" class="gq-btn pri" id="gqAgain">${I.play}<span>Play again</span></button>${nextCase(c) ? `<a class="gq-btn pri" href="#/game/${esc(nextCase(c).id)}">Next case</a>` : ""}</div>
    </div>`;
    view.querySelector("#gqAgain").addEventListener("click", () => { run = newRun(c); saveRun(); caseView(c); scrollTo(0, 0); });
  }
  // Cases in curriculum order: career band, then difficulty, then the order they were added (common before rare).
  const ordered = () => CASES.map((k, n) => [k, n]).sort((a, b) => bandOf(a[0]) - bandOf(b[0]) || diffOf(a[0]) - diffOf(b[0]) || a[1] - b[1]).map(x => x[0]);
  const bandOpen = (b, p) => {
    if (DEV_OPEN) return true;
    const bands = [...new Set(ordered().map(bandOf))], at = bands.indexOf(b);
    if (at <= 0) return true;
    const prev = CASES.filter(k => bandOf(k) === bands[at - 1]);
    return prev.filter(k => ((p.best[k.id] || {}).stars || 0) >= 2).length >= Math.ceil(prev.length * 0.8);
  };
  const nextCase = c => { const p = prof(); return ordered().find(k => k.id !== c.id && bandOpen(bandOf(k), p) && !(p.best[k.id] || {}).alive) || null; };
  const dailyCase = () => CASES.length ? CASES[((dayNo(today()) % CASES.length) + CASES.length) % CASES.length] : null;

  /* ---------- the hub ---------- */
  function hub() {
    document.title = "Clinical Quest · Clinical Disease Guide";
    const p = prof(), nm = mastered(p), ri = rankOf(p.xp, nm), r = RANKS[ri], nx = RANKS[ri + 1];
    const prog = nx ? Math.max(0, Math.min(100, Math.round((p.xp - r[0]) / (nx[0] - r[0]) * 100))) : 100;
    const nxNeed = nx ? (p.xp < nx[0] ? (nx[0] - p.xp).toLocaleString() + " XP" : "") + (nx[3] && nm < nx[3] ? (p.xp < nx[0] ? " and " : "") + (nx[3] - nm) + " more mastered case" + (nx[3] - nm === 1 ? "" : "s") : "") : "";
    const dc = dailyCase(), doneToday = !!p.daily[today()];
    const resume = load(RUN, null), rc = resume && caseOf(resume.id);
    const streakLive = p.streak.day && dayNo(today()) - dayNo(p.streak.day) <= 1 ? p.streak.n : 0;
    const due = ordered().filter(k => { const m = p.mastery[k.id]; return m && m.due && m.due <= today(); });
    const card = k => {
      const b = p.best[k.id] || {}, st = b.stars || 0, d = diffOf(k), lv = mLevel(p.mastery[k.id]), open = bandOpen(bandOf(k), p);
      const inner = `<span class="gq-cc-top"><span class="gq-cc-spec">${esc(k.specialty)}</span><span class="gq-cc-lvl" title="Difficulty ${d} of 5">${"●".repeat(d)}${"○".repeat(5 - d)}</span></span>
        <b>${esc(k.title)}</b><small>${esc(k.teaser)}</small>
        <span class="gq-cc-foot"><span class="gq-cc-stars">${[1, 2, 3].map(n => `<i class="${n <= st ? "on" : ""}">${I.star}</i>`).join("")}</span>${lv >= 1 ? `<span class="gq-mlv sm l${lv}">${esc(LEVELS[lv])}</span>` : ""}${b.pct != null ? `<em>Best ${b.pct}%</em>` : `<em>New</em>`}</span>`;
      return open ? `<a class="gq-case-card" href="#/game/${esc(k.id)}" style="--h:${k.hue || 200}">${inner}</a>` :
        `<div class="gq-case-card locked" style="--h:${k.hue || 200}" aria-disabled="true">${inner}<span class="gq-lockic">${I.lock}</span></div>`;
    };
    const bands = [...new Set(ordered().map(bandOf))];
    const groups = bands.map(b => {
      const ks = ordered().filter(k => bandOf(k) === b), open = bandOpen(b, p), bn = BANDS[b] || ["Level " + b, ""];
      const gold = ks.filter(k => ((p.best[k.id] || {}).stars || 0) >= 2).length;
      return `<div class="gq-group"><div class="gq-group-h"><span class="gq-group-n">${b}</span><div><h3>${esc(bn[0])}${open ? "" : ` ${I.lock}`}</h3><p>${esc(bn[1])}${open ? "" : " · opens when 80% of the previous level's cases have silver or better"}</p></div><span class="gq-group-c">${gold}/${ks.length} silver+</span></div>
        <div class="gq-grid">${ks.map(card).join("")}</div></div>`;
    }).join("");
    const caseBadges = ordered().map(k => { const st = (p.best[k.id] || {}).stars || 0; return `<span class="gq-badge${st ? " m" + st : " off"}" title="${esc(k.badge)}${st ? "" : " — not yet earned"}">${I.medal}${esc(k.badge)}</span>`; }).join("");
    const special = Object.entries(SPECIAL).map(([k, v]) => `<span class="gq-badge${p.badges[k] ? " sp" : " off"}" title="${esc(v[1])}">${I.trophy}${esc(v[0])}</span>`).join("");
    const tags = Object.entries(p.tags).filter(t => t[1][1] >= 2).sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1]);
    const profOpen = DEV_OPEN || Object.values(p.mastery).some(m => mLevel(m) === 3);
    view.innerHTML = `<div class="wrap gq gq-hub">
      <section class="gq-hero">
        <div class="gq-hero-t"><span class="gq-kicker">Clinical decision game</span><h1>Clinical Quest</h1>
        <p>Take the history, examine, choose tests that South Asian hospitals actually have, make the diagnosis, and treat. Climb from medical student to professor. Every answer comes from the guide's own sourced chapters. One unsafe decision can cost the patient's life.</p></div>
        <div class="gq-rank">
          <span class="gq-rank-ic">${I.medal}</span>
          <div class="gq-rank-t"><small>Rank ${ri + 1} of ${RANKS.length}</small><b>${esc(r[1])}</b>
          <span class="gq-xpbar"><i style="width:${prog}%"></i></span><em>${p.xp.toLocaleString()} XP${nx ? (nxNeed ? " · " + nxNeed + " to " + esc(nx[1]) : " · " + esc(nx[1]) + " next") : " · top rank"}</em></div>
          <p class="gq-rank-d">${esc(r[2])}</p>
          <div class="gq-rank-stats"><span>${I.fire}<b>${streakLive}</b><small>day streak</small></span><span>${I.heart}<b>${Object.values(p.best).filter(b => b.alive).length}</b><small>patients saved</small></span><span>${I.medal}<b>${nm}</b><small>mastered</small></span></div>
        </div>
      </section>
      ${DEV_OPEN ? `<p class="gq-devchip">${I.lock} Developer mode: all levels are open for testing</p>` : ""}
      ${rc ? `<a class="gq-resume" href="#/game/${esc(rc.id)}">${I.play}<span><b>Resume your patient</b><small>${esc(rc.title)} · step ${resume.i + 1} of ${rc.stages.length}</small></span></a>` : ""}
      ${due.length ? `<div class="gq-due"><span class="gq-daily-k">${I.retry} Due for review today (${due.length})</span><div class="gq-due-l">${due.map(k => `<a href="#/game/${esc(k.id)}">${esc(k.title)}</a>`).join("")}</div><small>Spaced review: a flawless case comes back after ${BOXES.join(", ")} days, so it stays in long-term memory.</small></div>` : ""}
      ${dc ? `<a class="gq-daily${doneToday ? " done" : ""}" href="#/game/${esc(dc.id)}" style="--h:${dc.hue || 200}"><span class="gq-daily-k">${I.fire} Today's case${doneToday ? " · done" : " · +25 XP bonus"}</span><b>${esc(dc.title)}</b><small>${esc(dc.teaser)}</small></a>` : ""}
      <div class="gq-mode${p.profMode ? " on" : ""}">
        <span>${I.cap}<b>Professor mode</b><small>${profOpen ? "Before every decision, choose the reason that should drive it. Trains the logic, not just the answer." : "Opens when you master a case."}</small></span>
        <button type="button" class="gq-switch" id="gqProf" role="switch" aria-checked="${!!p.profMode}"${profOpen ? "" : " disabled"}><i></i><span class="sr">Professor mode</span></button>
      </div>
      <div class="sec-h"><h2>Your career</h2><span class="gq-sub">${CASES.length} patients, simple to hard · more added as the guide grows</span></div>
      ${groups}
      <div class="sec-h"><h2>Badges</h2></div>
      <div class="gq-badges">${caseBadges}</div>
      <div class="gq-badges sp-row">${special}</div>
      ${tags.length ? `<div class="sec-h"><h2>Your strengths</h2></div><div class="gq-tags">${tags.map(([t, v]) => { const pc = Math.round(v[0] / v[1] * 100); return `<div class="gq-tagrow"><span>${esc(t)}</span><span class="gq-tagbar"><i style="width:${pc}%"></i></span><b>${pc}%</b></div>`; }).join("")}</div>` : ""}
      <details class="gq-how"><summary>How scoring works</summary><div>
        <p><b>Ask, examine, investigate:</b> each key finding scores ${PTS.key}. A low-yield choice costs ${-PTS.low} and wastes time. Tests show where they are available (BHU/PHC, district hospital, referral centre) and how long the result takes.</p>
        <p><b>Decisions:</b> the right answer scores ${PTS.right} (a reasonable second choice ${PTS.part}). In "select all" questions each right choice scores ${PTS.mRight} and each wrong one costs ${-PTS.mWrong}. Options come in a new order every time.</p>
        <p><b>Second try:</b> after a wrong decision the patient feels the harm, but you may read the guide and try once more for half the points, or see the answer.</p>
        <p><b>Read the guide:</b> opens the chapter section beside the patient. It costs the patient ${GUIDE_MIN} minutes and no points, but the run cannot be flawless.</p>
        <p><b>The patient:</b> harmful decisions and delay lower the patient's condition. If it reaches zero, the patient dies and the case ends.</p>
        <p><b>Bonuses:</b> ${PTS.safe} for no harmful decision, up to ${PTS.eff} for finishing within the target time. Stars: 85% or more is gold, 65% silver, otherwise bronze.</p>
        <p><b>Mastery:</b> a flawless run is 100%, no harm, no guide, no second try, inside the target time. 1 flawless run = Competent; ${PROF_RUNS} on ${PROF_DAYS} different days = Proficient; ${MASTER_RUNS} flawless runs on at least ${MASTER_DAYS} different days = Master. Head of Department needs ${RANKS[6][3]} mastered cases and Professor ${RANKS[7][3]}.</p>
        <p><b>Fast and frugal:</b> find every key result using only tests a district hospital can do, with no wasted test: the simplest, cheapest and quickest route used in Bhutan, India, Nepal, Bangladesh and Sri Lanka.</p>
        <p>XP counts your best score on each case, plus 10 for every finished case and 25 for today's case. Your progress stays on this device.</p>
        <p class="gq-note">This is a learning game. Real decisions must follow your local guidelines and senior advice.</p></div></details>
      <details class="gq-how"><summary>How this game teaches</summary><div>
        <p><b>Practise to a fixed standard.</b> Mastery learning (practise until a set standard is met) with simulation gives large gains in clinical skills over no training: a meta-analysis of 82 studies found a pooled effect size of about 1.3 (Cook et al., Acad Med 2013). Hence the ${MASTER_RUNS}-flawless-run standard.</p>
        <p><b>Virtual patients.</b> Case-based virtual patients improve clinical reasoning, most consistently data gathering (systematic review, BMC Med Educ 2022). Hence history, examination and test choices score separately.</p>
        <p><b>Reflection.</b> Most serious games for clinical reasoning leave out reflection (scoping review, 2024). Hence a reason on every option, a teaching point after decisions, Professor mode and the debrief.</p>
        <p><b>Spacing.</b> Cases you have done flawlessly come back after growing gaps (${BOXES.join(", ")} days).</p>
        <p class="gq-note">Sources: <a href="https://bpb-us-e2.wpmucdn.com/sites.uci.edu/dist/2/2095/files/2019/02/McGaghie_et_al-2014-Simulation-based-Mastery-Learning.pdf" target="_blank" rel="noopener">McGaghie et al. 2014</a> · <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9098350/" target="_blank" rel="noopener">BMC Med Educ 2022</a> · <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10896137/" target="_blank" rel="noopener">Scoping review 2024</a></p></div></details>
      ${p.plays ? `<p class="gq-reset"><button type="button" id="gqReset">Reset my game progress</button></p>` : ""}
    </div>`;
    const rs = view.querySelector("#gqReset");
    if (rs) rs.addEventListener("click", () => { if (confirm("Delete all your Clinical Quest progress on this device?")) { drop(KEY); drop(RUN); hub(); } });
    const pm = view.querySelector("#gqProf");
    if (pm) pm.addEventListener("click", () => { const q = prof(); q.profMode = !q.profMode; save(KEY, q); hub(); });
  }

  /* ---------- entry ---------- */
  function render(el, id) {
    view = el;
    if (!id) { hub(); return; }
    const c = caseOf(id);
    if (!c || !bandOpen(bandOf(c), prof())) { hub(); return; }
    const saved = load(RUN, null);
    if (run && run.id === id) { /* keep */ } else if (saved && saved.id === id) run = saved; else run = newRun(c);
    upRun(run); saveRun(); caseView(c);
  }
  /* Upgrade layer (17 Dec 2026): js/game-upgrades-*.js add teaching content to older cases without rewriting them.
     CDG_GAME.upgrade(caseId, { objectives, pitfalls, stages: { <index>: { teach, opts: { "<start of option text>": { why, ref, pit } } } } }).
     Options are matched by the start of their visible text, so a reordered or reworded case fails loudly (MISSES) instead of
     silently attaching the wrong explanation; the validator treats any miss as an error. */
  const PENDING = [], MISSES = [];
  const plain = h => String(h || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  function applyUpgrade(c, u) {
    if (u.objectives) c.objectives = u.objectives;
    if (u.pitfalls) c.pitfalls = u.pitfalls;
    Object.entries(u.stages || {}).forEach(([i, su]) => {
      const s = c.stages[+i];
      if (!s) { MISSES.push(c.id + "#" + i + ": no stage"); return; }
      if (su.q && plain(s.q).indexOf(su.q) !== 0) { MISSES.push(c.id + "#" + i + ": stage text changed"); return; }
      if (su.teach) s.teach = su.teach;
      Object.entries(su.opts || {}).forEach(([start, f]) => {
        const list = (s.options || []).filter(o => plain(o.t).indexOf(start) === 0);
        if (list.length !== 1) { MISSES.push(c.id + "#" + i + ": option '" + start + "' matched " + list.length); return; }
        Object.assign(list[0], f);
      });
    });
  }
  function upgrade(id, u) { if (BY[id]) applyUpgrade(BY[id], u); else PENDING.push([id, u]); }
  window.CDG_GAME = { add(c) { if (!BY[c.id]) { CASES.push(c); BY[c.id] = c; PENDING.filter(p => p[0] === c.id).forEach(p => applyUpgrade(c, p[1])); } },
    upgrade, cases: CASES, render, _max: caseMax, _misses: MISSES, _pending: PENDING,
    v: 2, DEV_OPEN, RANKS, BANDS, diffOf, bandOf, mLevel, GUIDE_MIN };
})();
