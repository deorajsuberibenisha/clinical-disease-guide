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

  /* ---------- light start (24 Dec 2026) ----------
     index.html keeps the case files inside <template id="lazygame">. js/game-index.js lists every case in one light line
     (title, teaser, department, level …); the full case is fetched only when it is opened. A case file the index does not
     know yet is loaded with the hub, so a new set still shows if the index was not rebuilt. */
  const A = () => window.CDG_ART;
  const tpl = () => typeof document !== "undefined" && typeof document.getElementById === "function" ? document.getElementById("lazygame") : null;
  const gsrc = () => { const t = tpl(); return t ? [...t.content.querySelectorAll("script[src]")].map(x => x.getAttribute("src")) : []; };
  const loads = {};
  const loadJs = src => loads[src] || (loads[src] = new Promise((ok, no) => { const el = document.createElement("script"); el.src = src; el.async = false; el.onload = ok;
    el.onerror = () => { delete loads[src]; el.remove(); no(new Error("Could not load the case. Check your connection and try again.")); }; document.head.appendChild(el); }));
  const srcOf = f => gsrc().find(x => x.split("?")[0] === "js/" + f) || "js/" + f;
  let readyP = null;
  function ready() {
    if (!tpl()) return Promise.resolve();
    return readyP || (readyP = Promise.all([loadJs(srcOf("game-art.js")), loadJs(srcOf("game-index.js")), loadJs(srcOf("game-monitor.js")), loadJs(srcOf("game-ecg.js"))]).then(() => {
      const ix = window.CDG_GIX; if (!ix) return;
      ix.c.forEach(r => { if (BY[r[0]]) return; const c = { id: r[0], chapter: r[1], title: r[2], teaser: r[3], specialty: r[4], ward: r[5], diff: r[6], band: r[7], badge: r[8], patient: r[9], setting: r[10], dx: r[11], target: r[12], n: r[13], f: r[14], u: r[15], stub: true }; CASES.push(c); BY[c.id] = c; });
      const known = new Set(ix.files.concat(ix.ups).map(f => "js/" + f));
      return Promise.all(gsrc().filter(x => /game-(cases|upgrades)-/.test(x) && !known.has(x.split("?")[0])).map(loadJs));
    }).catch(e => { readyP = null; throw e; }));
  }
  // The full case, with its upgrade files. Resolves at once when it is already here.
  const ensure = id => ready().then(() => { const c = BY[id]; if (!c || !c.stub) return c; const ix = window.CDG_GIX;
    return Promise.all([loadJs(srcOf(ix.files[c.f]))].concat((c.u || []).map(i => loadJs(srcOf(ix.ups[i]))))).then(() => BY[id]); });
  // Which chapter the reader came from, so "back" returns there and "next" stays with the same disease
  const origin = () => { try { return JSON.parse(sessionStorage.getItem("cdg-game-from") || "null"); } catch (e) { return null; } };
  const setOriginOf = o => { try { o ? sessionStorage.setItem("cdg-game-from", JSON.stringify(o)) : sessionStorage.removeItem("cdg-game-from"); } catch (e) {} };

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
    // counters for the achievements; older profiles start from the single badges they had earned
    if (!p.cnt) p.cnt = { noharm: p.badges.noharm ? 1 : 0, frugal: p.badges.frugal ? 1 : 0, review: 0, reason: p.badges.reasoner ? 1 : 0 };
    return p;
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
  Object.assign(I, { go: SV('<path d="m9 5.5 6.5 6.5L9 18.5"/>', "go"), search: SV('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>'), clip: SV('<rect x="5" y="4.5" width="14" height="16" rx="2"/><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 13.5h7M8.5 17h4"/>'),
    people: SV('<path d="M4.5 20.5v-15l7-2.5v17.5M11.5 8.5h8v12M3 20.5h18M7.5 8.5h1M7.5 12h1M7.5 15.5h1M15 12h1M15 15.5h1"/>'), eye: SV('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>'), pulse: SV('<path d="M3 12.5h4l2.5-7 4.5 13 2.5-6H21"/>'),
    grid: SV('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'), stairs: SV('<path d="M3.5 19.5H9V15h5.5v-4.5H20V5"/><path d="m17 8 3-3 3 3" transform="translate(-2.5 0)"/>'), calendar: SV('<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/>') });
  const TYPE_IC = { history: I.chat, exam: I.steth, tests: I.flask, choose: I.brain };

  /* ---------- run state ---------- */
  let run = null, view = null, flash = "", lastKey = "", shellRun = null, monKey = "", justSeen = "";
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
    if (pool.length < 3) CASES.forEach(k => { if (k.id !== c.id && k.stages) k.stages.forEach(s => { if (hasReason(s) && pool.length < 12) { const t = reasonOf(s); if (t && t !== right) pool.push(t); } }); });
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
  // What a picture is, without saying what it shows: the caption names the disease, so it waits for the end of the case.
  const picKind = cap => { const t = String(cap); for (const [r, k] of [[/\becg\b|electrocardio/i, "ECG"], [/x-?ray|radiograph/i, "X-ray"], [/\bmri?\b|magnetic/i, "MRI"], [/\bct\b|tomograph/i, "CT scan"], [/ultraso|sonogra|echocard|doppler/i, "Ultrasound"],
    [/smear|microscop|histolog|stain|biops|culture|film|egg|larva|parasite/i, "Microscopy"], [/fundus|retina/i, "Fundus photograph"], [/endoscop|colonoscop|gastroscop/i, "Endoscopy"], [/angiogra/i, "Angiogram"]]) if (r.test(t)) return k; return "Photograph"; };
  // These pictures have the answer printed on them: they are shown only at the end of the case
  const LABELLED = /images\/(scrub-rdt|acs-mi-schematic|ptx-signs|ugib-free-air|ectopic-blob|drowning-chain|stroke-fast)\./;
  function picture(p, reveal) {
    if (!p || (!reveal && LABELLED.test(p.src))) return "";
    const s = typeof imgSources === "function" ? imgSources(p.src) : { src: p.src, full: p.src }, kind = picKind(p.cap), cap = reveal ? p.cap : kind;
    return `<figure class="img gq-fig"><div class="pic" data-full="${esc(s.full)}" data-cap="${esc(cap)}" data-page="${reveal ? esc(p.page) : ""}" role="button" tabindex="0" aria-label="Enlarge: ${esc(cap)}"><img src="${esc(s.src)}" alt="${esc(cap)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"${s.svg ? ' style="background:#fff;padding:6px"' : ""}></div>
      <figcaption>${reveal ? `<b class="t">${esc(p.cap)}</b><div class="lic">Source: <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}</a> · ${esc(p.lic)}</div>` : `<b class="t">${kind}</b><div class="lic">Look first. The finding and the image credit are shown at the end of the case.</div>`}</figcaption></figure>`;
  }
  const condState = v => v >= 70 ? ["Stable", "good"] : v >= 40 ? ["Unstable", "mid"] : v > 0 ? ["Critical", "bad"] : ["Died", "dead"];
  // Age and sex for the wristband, read from the case's own patient line ("Man, 58 years, 60 kg" gives 58 M)
  function band(txt) {
    const t = String(txt || ""), sx = /^(man|boy|male)\b|^(monk)\b|newborn boy|baby boy/i.test(t) ? "M" : /^(woman|girl|female|nun)\b|newborn girl|baby girl/i.test(t) ? "F" : "";
    const m = t.match(/^[^,(]*,\s*(\d+(?:\.\d+)?)\s*(years?|yrs?|months?|mo\b|weeks?|wks?|days?|hours?|h\b)?(?!\s*(?:kg|g\b))/i);
    if (!m || (!sx && !/^(child|newborn|baby|infant|teacher|farmer|herder|shopkeeper|taxi|market|contractor|engineer)/i.test(t))) return { age: "", unit: "", sx };
    const u = (m[2] || "years").toLowerCase(); return { age: m[1], unit: /^y/.test(u) ? "" : /^m/.test(u) ? "mo" : /^w/.test(u) ? "wk" : /^d/.test(u) ? "d" : "h", sx };
  }
  const wrist = (txt, cls = "") => { const b = band(txt); return `<span class="gq-wrist ${cls}" aria-hidden="true">${b.age ? `<b>${b.age}<i>${b.unit}</i></b>${b.sx ? `<small>${b.sx}</small>` : ""}` : b.sx ? `<b>${b.sx}</b>` : I.people}</span>`; };
  const VIT = k => /^(hr|pulse|heart|fhr|fetal)/i.test(k) ? "v-hr" : /^(spo|sat)/i.test(k) ? "v-ox" : /^(bp|map)/i.test(k) ? "v-bp" : /^(rr|resp)/i.test(k) ? "v-rr" : /^(temp|t$|fever)/i.test(k) ? "v-t" : "";
  /* The bedside monitor. Numbers are the case's own; only the heart rate is counted live from the ECG being drawn.
     A value the case does not give stays "– –": nothing is invented. Patients without a recorded pulse get the plain list. */
  const E = () => window.CDG_MON && window.CDG_ECG;
  const ageOf = c => { const b = band(c.patient), n = parseFloat(b.age); return !b.age ? 40 : b.unit === "" ? n : b.unit === "mo" ? n / 12 : b.unit === "wk" ? n / 52 : n / 365; };
  function vitals(c) {
    const v = Object.assign({}, run.vit, E() ? E().vitAt(c.id, run.i) : {}), ks = Object.keys(v), used = {}, take = (...res) => { for (const re of res) { const k = ks.find(q => re.test(q) && /\d/.test(v[q])); if (k) { used[k] = 1; return String(v[k]); } } return ""; };
    const hk = ks.find(k => /^(hr|pulse)$/i.test(k)), hr = hk ? parseFloat(v[hk]) || 0 : 0; if (hk) used[hk] = 1;
    const split = (t, re) => { const m = t.match(re); return m ? [m[1], t.slice(m[0].length).replace(/^[\s,;(]+|[)\s]+$/g, "")] : ["", t]; };
    const o = { hr, ox: split(take(/^spo.?2?$/i, /^spo.*(rest|right)/i), /^(\d+)\s*%?/), rr: split(take(/^(rr|resp)$/i), /^(\d+)/), bp: split(take(/^bp$/i, /^bp (right|lying|right arm)$/i), /^(\d+\/\d+)/), t: split(take(/^(t|temp)$/i), /^(\d+(?:\.\d+)?)\s*°?C?/) };
    const m = o.bp[0].split("/"); o.map = m.length === 2 ? Math.round((+m[0] + 2 * m[1]) / 3) : 0;
    o.rest = ks.filter(k => !used[k]).map(k => [k, v[k]]); return o;
  }
  const specOf = c => E() ? E().specAt(c.id, run.i) : null;
  const wired = (c, V, sp) => !!E() && (V.hr >= 20 || !!sp.hr || /^(vf|torsades|asystole)$/.test(sp.k)) && !/^hod-/.test(c.id);
  const condHtml = () => { const [lab, cls] = condState(run.cond); return `<div class="gq-cond ${cls}" title="Patient condition"><span>Condition</span><span class="gq-cond-bar" role="meter" aria-label="Patient condition" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${run.cond}"><i style="transform:scaleX(${run.cond / 100})"></i></span><b>${lab}</b></div>`; };
  const cell = (cls, lab, unit, [n, note], sub) => `<div class="gq-num ${cls}"><small>${lab}<i>${unit}</i></small><b>${n ? esc(n) : "– –"}</b>${sub ? `<span>${sub}</span>` : note ? `<span>${esc(note)}</span>` : ""}</div>`;
  const listHtml = L => L.length ? `<div class="gq-vits">${L.map(([k, v]) => `<span class="gq-vit ${VIT(k)}${String(v).length > 9 ? " long" : ""}"><small>${esc(k)}</small><b>${esc(v)}</b></span>`).join("")}</div>` : "";
  const numsHtml = V => { const no = ["", ""], d = run.dead; return `<div class="gq-num v-hr"><small>HR<i>/min</i></small><b data-hr>– –</b></div>${cell("v-ox", "SpO₂", "%", d ? no : V.ox)}${cell("v-bp", "BP", "mmHg", d ? no : V.bp, !d && V.map ? "mean " + V.map : "")}${cell("v-rr", "RR", "/min", d ? ["0", ""] : V.rr)}${cell("v-t", "Temp", "°C", V.t)}`; };
  let MON = null, monFull = false;
  const monOpt = (c, V, sp) => ({ spec: sp, hr: V.hr, sp: V.ox[0], rr: parseFloat(V.rr[0]) || 0, age: ageOf(c), dead: run.dead, v2: E().leadOf(c.id), seed: c.id.length * 7 + 3 });
  function monitor(c) {
    const V = vitals(c), sp = specOf(c), on = wired(c, V, sp || {});
    const head = `<div class="gq-mon-id">${wrist(c.patient)}<div class="gq-pt"><b>${esc(c.patient)}</b><span>${esc(c.setting)}</span></div>
        <div class="gq-mon-r"><span class="gq-chip" title="Time spent on this patient">${I.clock}<b>${run.clock}</b> min</span><span class="gq-chip" title="Score">${I.star}<b>${run.score}</b></span></div></div>`;
    if (!on) return head + listHtml(Object.entries(run.vit)) + `<div class="gq-wave flat" aria-hidden="true"></div>` + condHtml();
    return head + `<div class="gq-scr${monFull ? " full" : ""}"><div class="gq-scr-t"><canvas aria-hidden="true"></canvas><span class="gq-scr-l" aria-hidden="true">II</span><button type="button" class="gq-scr-l" data-lead title="Change the second lead">V5</button></div><div class="gq-nums">${numsHtml(V)}</div>
        <div class="gq-scr-b"><button type="button" data-freeze aria-pressed="false">Freeze</button><button type="button" class="more" data-more aria-expanded="${monFull}">${monFull ? "Fewer traces" : "All traces"}</button><span>25 mm/s, simulated from the case</span></div></div>${listHtml(V.rest)}` + condHtml();
  }
  function mountMon(c, mon) {   // called after every change of vital signs, rhythm or outcome
    const V = vitals(c), sp = specOf(c), on = wired(c, V, sp || {}), scr = mon.querySelector(".gq-scr");
    if (MON && scr && on && MON.id === c.id && MON.el === scr) { scr.querySelector(".gq-nums").innerHTML = numsHtml(V); MON.api.set(monOpt(c, V, sp)); return; }
    if (MON) { MON.api.off(); MON = null; }
    mon.innerHTML = monitor(c);
    const el = mon.querySelector(".gq-scr"); if (!el) return;
    MON = { id: c.id, el, api: window.CDG_MON.monitor(el, monOpt(c, V, sp)) };
    el.querySelector("[data-more]").addEventListener("click", () => { monFull = el.classList.contains("full"); });
  }
  // The 12-lead sheet under an ECG result. The caption says only what kind of recording it is.
  const SHEETS = new Map();
  function ecgFig(c, i, j) {
    if (!E()) return "";
    return E().figs(c, i, j).map((f, n) => `<figure class="img gq-fig gq-ecg" data-ecg="${i}:${j}:${n}"><div class="pic" role="button" tabindex="0"></div><figcaption>${f.l ? `<b class="t">${esc(f.l)}</b>` : ""}<div class="lic"></div></figcaption></figure>`).join("");
  }
  function drawEcgs(c, root, st) {
    if (!E()) return;
    root.querySelectorAll(".gq-ecg[data-ecg]").forEach(el => {
      const [i, j, n] = el.dataset.ecg.split(":").map(Number), f = E().figs(c, i, j)[n], narrow = innerWidth < 620, key = c.id + el.dataset.ecg + narrow; el.removeAttribute("data-ecg"); if (!f) { el.remove(); return; }
      const hk = Object.keys((st || run).vit).find(k => /^(hr|pulse)$/i.test(k)), hr = hk ? parseFloat((st || run).vit[hk]) || 0 : 0;
      let s = SHEETS.get(key); if (!s) { s = window.CDG_MON.sheet(f.s, f.s.hr || hr || 75, ageOf(c), narrow); SHEETS.set(key, s); if (SHEETS.size > 8) SHEETS.delete(SHEETS.keys().next().value); }
      const kind = f.s.strip ? "Rhythm strip, lead " + f.s.strip : "12-lead ECG", p = el.querySelector(".pic"); p.dataset.full = s.url; p.dataset.cap = kind; p.dataset.page = ""; p.setAttribute("aria-label", "Enlarge: " + kind);
      p.innerHTML = `<img src="${s.url}" alt="${kind}. The finding is written in the result." width="${s.w}" height="${s.h}">`; el.querySelector(".lic").textContent = `${kind}, 25 mm/s, ${s.gain} mm/mV. Simulated from the case.`;
    });
  }
  const steps = c => c.stages.map((s, j) => `<li class="${j < run.i || (j === run.i && run.done[j]) ? "done" : ""}${j === run.i ? " on" : ""}"><span>${TYPE_IC[s.type]}</span><small>${STAGE_ICON[s.type]}</small></li>`).join("");
  // Everything found so far stays in view: the reader reasons from the notes, not from memory of an earlier screen.
  function notes(c) {
    let n = 0;
    const part = (s, i) => {
      if (s.type === "choose") { if (!run.done[i]) return ""; const ok = s.options.filter(o => o.ok === true); return `<li class="gq-nd">${I.ok}<span>${ok.map(o => o.t).join("; ")}</span></li>`; }
      return s.items.map((x, j) => { if (!run.seen[i + ":" + j] && !(run.done[i] && x.k === "key")) return ""; n++; return `<li><b>${esc(x.t)}</b><span>${x.a}</span></li>`; }).join("");
    };
    const g = [["History", "history"], ["Examination", "exam"], ["Results", "tests"], ["Decisions made", "choose"]].map(([t, k]) => { const h = c.stages.map((s, i) => s.type === k ? part(s, i) : "").join(""); return h ? `<h4>${t}</h4><ul>${h}</ul>` : ""; }).join("");
    return `<details class="gq-notes-d"${matchMedia("(min-width:1080px)").matches || run.notesOpen ? " open" : ""}><summary>${I.clip}<b>Patient notes</b><small>${n ? n + " finding" + (n === 1 ? "" : "s") : "empty"}</small></summary><div class="gq-notes-b">${g || `<p class="gq-notes-0">What you ask, examine and test is written here, so you can weigh it all together before you decide.</p>`}</div></details>`;
  }

  /* ---------- the case screen ---------- */
  const back = () => { const o = origin(); return o ? [`#/d/${o.id}`, o.t] : ["#/game", "Clinical Quest"]; };
  const topbar = c => { const [h, t] = back(); return `<div class="gq-top"><a class="gq-back" href="${esc(h)}">${I.back}<span>${esc(t)}</span></a><span class="gq-casetitle">${esc(c.title)}</span></div>`; };
  function caseView(c) {
    const s = c.stages[run.i];
    document.title = c.title + " · Clinical Quest";
    const answered = !!run.done[run.i];
    let body = "";
    const kind = s.type === "choose" ? (s.tag || "Decision") : s.label || STAGE_ICON[s.type];
    body += `<div class="gq-stage-h"><span class="gq-stage-k">${esc(kind)}</span><span class="gq-stage-n">${run.i + 1} / ${c.stages.length}</span></div>`;
    if (run.i === 0 && !answered) body += `<div class="gq-intro">${c.intro}</div>`;
    if (run.profMode && s.type === "choose") body += `<p class="gq-profchip">${I.cap} Professor mode: the reason first, then the action</p>`;
    if (s.scene) body += `<div class="gq-scene">${s.scene}</div>`;
    if (s.img) body += picture(s.img);
    body += `<h2 class="gq-q">${s.q}</h2>`;
    if (s.type === "choose") body += chooseBody(c, s, answered); else body += gatherBody(c, s, answered);
    const k = c.id + ":" + run.i, fresh = k !== lastKey; lastKey = k;   // animate only when a new step opens, not on every tap
    let sh = view.querySelector(".gq-case");
    if (!sh || sh.dataset.id !== c.id || shellRun !== run) {   // build the frame once; later taps only change what changed, so nothing flickers
      view.innerHTML = `<div class="wrap gq gq-case" data-id="${esc(c.id)}">${topbar(c)}<section class="gq-mon" aria-label="Patient monitor"></section><ol class="gq-steps" aria-label="Case progress"></ol>
        <div class="gq-work"><section class="gq-card" id="gqCard"></section><aside class="gq-notes" id="gqNotes" aria-label="Patient notes"></aside></div></div>`;
      sh = view.querySelector(".gq-case"); shellRun = run; monKey = ""; if (MON) { MON.api.off(); MON = null; } wire(c);
    }
    refresh(c);
    const card = sh.querySelector("#gqCard"); card.innerHTML = body; drawEcgs(c, card); card.classList.remove("rise"); if (fresh) { void card.offsetWidth; card.classList.add("rise"); }
    justSeen = "";
  }

  function refresh(c) {
    const sh = view.querySelector(".gq-case");
    const mon = sh.querySelector(".gq-mon"), mk = JSON.stringify([run.vit, run.dead, specOf(c), E() && E().vitAt(c.id, run.i)]);
    if (mk !== monKey) { mountMon(c, mon); monKey = mk; }
    {   // the traces keep running; numbers and the condition bar change in place
      const [lab, cls] = condState(run.cond), cd = mon.querySelector(".gq-cond"), ch = mon.querySelectorAll(".gq-chip b");
      ch[0].textContent = run.clock; ch[1].textContent = run.score; cd.className = "gq-cond " + cls; cd.querySelector("i").style.transform = `scaleX(${run.cond / 100})`; cd.querySelector("b").textContent = lab; cd.querySelector(".gq-cond-bar").setAttribute("aria-valuenow", run.cond);
    }
    mon.dataset.c = condState(run.cond)[1];
    sh.querySelector(".gq-steps").innerHTML = steps(c);
    sh.querySelector("#gqNotes").innerHTML = notes(c);
    if (flash) { mon.classList.remove("hit", "lift"); void mon.offsetWidth; mon.classList.add(flash); flash = ""; }
  }

  const LET = "ABCDEFGHIJKL";
  function gatherBody(c, s, answered) {
    const isTest = s.type === "tests";
    const hint = s.hint || (s.type === "history" ? "Ask only what helps you decide. Each question takes about 2 minutes." : s.type === "exam" ? "Examine what matters. Each step takes about 2 minutes." :
      "Tests run side by side, so the clock moves by the slowest result you wait for. Results slower than 2 hours arrive later.");
    const items = s.items.map((x, j) => itemHtml(s, x, j, answered)).join("");
    const nSeen = s.items.filter((x, j) => run.seen[run.i + ":" + j]).length;
    const foot = answered ? stageFeedback(c, s) + nextBtn(c) :
      `<div class="gq-act"><span class="gq-count">${nSeen} chosen</span>${guideBtn(s, false)}<button type="button" class="gq-btn pri" id="gqDone">${s.type === "tests" ? "I have enough results" : "Move on"}</button></div>`;
    return `<p class="gq-hint">${hint}</p><ul class="gq-items${isTest ? " tests" : ""}">${items}</ul>${foot}`;
  }
  function itemHtml(s, x, j, answered) {
      const isTest = s.type === "tests", seen = run.seen[run.i + ":" + j];
      const tier = isTest ? `<span class="gq-tm"><span class="gq-tier t${x.tier}" title="${esc(TIERS[x.tier][1])}">${esc(TIERS[x.tier][0])}</span><span class="gq-tat">${x.tat > WAIT_MAX ? (x.tat >= 1440 ? Math.round(x.tat / 1440) + (x.tat >= 2880 ? " days" : " day") : Math.round(x.tat / 60) + " h") + ", later" : x.tat + " min"}</span></span>` : "";
      let verdict = "";
      if (answered) {
        verdict = x.k === "key" ? `<span class="gq-v key">${seen ? I.ok + "Key finding" : I.warn + "Missed key finding"}</span>` : x.k === "low" ? (seen ? `<span class="gq-v low">${I.warn}Low yield</span>` : "") :
          x.k === "harm" ? (seen ? `<span class="gq-v harm">${I.no}Harmful</span>` : "") : seen ? `<span class="gq-v okk">${I.ok}Reasonable</span>` : "";
      }
      const show = seen || (answered && x.k === "key");
      return `<li class="gq-item${seen ? " seen" : ""}${justSeen === run.i + ":" + j ? " new" : ""}${answered ? " fin k-" + x.k : ""}">
        <button type="button" class="gq-ask" data-j="${j}"${seen || answered ? " disabled" : ""}><span class="gq-ask-t">${esc(x.t)}</span>${tier}</button>
        ${show ? `<div class="gq-ans">${x.a}${seen ? ecgFig(run && BY[run.id], run.i, j) : ""}${x.img && seen ? picture(x.img) : ""}${answered && x.why ? `<p class="gq-why">${x.why}</p>` : ""}</div>` : ""}${verdict}</li>`;
  }

  const guideBtn = (s, answered) => answered || !guideSec(s) ? "" :
    `<button type="button" class="gq-btn ghost gq-guide" id="gqGuide" title="Opens the chapter, which names the disease">${I.book}<span>${run.guide[run.i] ? "Open the guide again" : "Read the guide"}</span><small>+${GUIDE_MIN} min</small></button>`;
  const refLine = o => o.ref ? `<span class="gq-ref">${I.book}${esc(o.ref)}</span>` : "";

  function chooseBody(c, s, answered) {
    const rs = run.retry[run.i], asking = rs && rs.phase === "ask", again = rs && rs.phase === "again";
    // Professor mode: the reasoning question comes first.
    if (run.profMode && hasReason(s) && !answered && !asking && !again && run.reason[run.i] == null) {
      const R = reasonSet(c, run.i);
      return `<p class="gq-hint">${I.cap} First, the logic. Which principle should decide this step? The actions appear after you choose.</p>
        <ul class="gq-opts gq-reasons">${R.list.map((t, r) => `<li><button type="button" class="gq-opt gq-rsn" data-r="${r}"><span class="gq-let">${LET[r]}</span><span class="gq-ot">${t}</span></button></li>`).join("")}</ul>
        <div class="gq-act">${guideBtn(s, false)}</div>`;
    }
    const sel = run.pick[run.i] || [], first = rs ? rs.first : [];
    const order = permOf(s, run.i);
    const opts = order.map((j, at) => {
      const o = s.options[j], on = sel.includes(j), crossed = (again || asking) && first.includes(j) && o.ok !== true;
      let cls = on ? " sel" : "", mark = "";
      if (answered) {
        const good = o.ok === true || o.ok === 0.5, was = on || first.includes(j);
        cls += good ? (o.ok === 0.5 ? " part" : " right") : was ? " wrong" : " dim";
        if (o.harm && was) cls += " harm";
        mark = good ? I.ok : was ? I.no : "";
      } else if (asking && first.includes(j)) {
        // single choice: the pick was wrong; select-all: do not reveal which picks were right until the end
        if (!s.multi) { cls = " wrong"; mark = I.no; } else cls = " sel";
      }
      else if (crossed) cls += " crossed";
      const mine = on || first.includes(j) || o.ok === true || o.ok === 0.5, showWhy = answered && o.why;   // every option explains itself: knowing why the others are wrong is half the lesson
      const hm = o.harm && (on || first.includes(j));
      return `<li><button type="button" class="gq-opt${cls}" data-j="${j}" aria-pressed="${on}"${answered || asking || crossed ? " disabled" : ""}><span class="gq-let">${mark || LET[at]}</span><span class="gq-ot">${o.t}</span></button>
        ${showWhy ? `<p class="gq-why${hm ? " harm" : mine ? "" : " quiet"}">${hm ? `<b>Harm:</b> ` : ""}${o.why}${refLine(o)}</p>` : ""}</li>`;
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
    return `<div class="gq-fb">${bits.join("")}${s.teach ? `<div class="gq-teach"><b>Teaching point</b><p>${s.teach}</p></div>` : ""}${secLink(c, s.sec)}</div>`;
  }
  const nextBtn = c => run.dead ? `<div class="gq-act"><button type="button" class="gq-btn danger" id="gqNext">See what happened</button></div>` :
    `<div class="gq-act"><button type="button" class="gq-btn pri" id="gqNext">${run.i + 1 < c.stages.length ? "Next" : "Finish the case"}</button></div>`;

  function wire(c) {
    const card = view.querySelector("#gqCard");
    view.querySelector("#gqNotes").addEventListener("toggle", e => { if (run) run.notesOpen = e.target.open; }, true);
    card.addEventListener("click", e => {
      if (!run || run.id !== c.id) return;
      const s = c.stages[run.i];
      const ask = e.target.closest(".gq-ask");
      if (ask && !ask.disabled) {
        const j = +ask.dataset.j, x = s.items[j];
        run.seen[run.i + ":" + j] = 1; justSeen = run.i + ":" + j;
        tick(c, s.type === "tests" ? 1 : (x.min || 2));
        if (s.type === "tests") run.tests.push({ t: x.t, tier: x.tier, k: x.k });
        if (x.k === "harm") hurt(x.harm || 10, x.why || x.t);
        saveRun();
        if (run.dead) { finishStage(c, s); return; }
        const li = ask.closest(".gq-item"), t = document.createElement("template"); t.innerHTML = itemHtml(s, x, j, false);   // tapItem: only this line changes
        const ni = t.content.firstElementChild; li.replaceWith(ni); drawEcgs(c, ni); justSeen = "";
        const ct = card.querySelector(".gq-count"); if (ct) ct.textContent = s.items.filter((q, n) => run.seen[run.i + ":" + n]).length + " chosen";
        if (x.k === "harm") flash = "hit";
        refresh(c); return;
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
    sh.id = "gqSheet"; sh.className = "gq gq-sheet"; sh.setAttribute("role", "dialog"); sh.setAttribute("aria-label", "The guide");
    sh.innerHTML = `<div class="gq-sheet-box"><div class="gq-sheet-bar"><span>${I.book}<b>${"The guide"}</b><small>Reading costs the patient ${GUIDE_MIN} minutes</small></span>
      <button type="button" class="gq-btn pri" id="gqSheetClose" aria-label="Back to the patient">${I.back}<span>Back to the patient</span></button></div>
      <iframe src="${esc(base)}#/d/${esc(c.chapter)}${sec ? "/" + esc(sec) : ""}" name="gq-guide" title="The guide" loading="eager"></iframe></div>`;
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
  const jumpTop = () => { const t = view.querySelector(".gq-steps"); scrollTo({ top: t ? Math.max(0, t.getBoundingClientRect().top + scrollY - 70) : 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };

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
    const lvBefore = mLevel(p.mastery[c.id]), tierBefore = Object.keys(AWARDS).map(k => awardTier(k, p)), wasDue = !!(m.due && m.due <= td0);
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
    // achievements: counters that cannot be worked out from the saved results
    if (safe) p.cnt.noharm++;
    if (frugal) p.cnt.frugal++;
    if (flawless && wasDue) p.cnt.review++;
    if (run.profMode && reasons.length && reasons.every(Boolean)) p.cnt.reason++;
    const got = [], nm = mastered(p);
    if (lvAfter > lvBefore && lvAfter >= 1) got.push(["cap", lvAfter, LEVELS[lvAfter], "This case"]);
    Object.keys(AWARDS).forEach((k, i) => { const t = awardTier(k, p); if (t > tierBefore[i]) got.push([AWARDS[k][0], t, AWARDS[k][1], ["", "Bronze", "Silver", "Gold"][t] + " achievement"]); });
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
    return `<section class="gq-card gq-debrief"><h2>${I.cap} Your learning</h2>${L.length ? `<ul class="gq-notes-l">${L.join("")}</ul>` : ""}${obj}${pit}</section>`;
  }

  const doseRing = (pct, cls) => `<svg class="gq-ring ${cls}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43"/><circle class="v" cx="50" cy="50" r="43" pathLength="100" style="--p:${pct}"/></svg>`;
  function endView(c, res, r) {
    document.title = (res.alive ? "Case complete" : "Case stopped") + " · Clinical Quest";
    shellRun = null; if (MON) { MON.api.off(); MON = null; }
    const taught = E() ? E().teach(c.id) : [];
    const missed = [], pics = [];
    c.stages.forEach((s, i) => { if (s.img) pics.push(s.img);
      if (s.type !== "choose") s.items.forEach((x, j) => { if (x.k === "key" && !r.seen[i + ":" + j]) missed.push(`<li><small>${esc(x.t)}</small><div>${x.a}</div></li>`); if (x.img && r.seen[i + ":" + j]) pics.push(x.img); });
    });
    const o = origin(), nx = nextCase(c), same = questsFor(c.chapter).filter(k => k.id !== c.id), medalN = ["", "Bronze", "Silver", "Gold"][res.stars];
    view.innerHTML = `<div class="wrap gq gq-end">
      ${topbar(c)}
      <section class="gq-result ${res.alive ? "won" : "lost"}">
        <div class="gq-res-h"><div class="gq-res-score">${doseRing(res.pct, res.alive ? "" : "bad")}<b>${res.pct}<i>%</i></b></div>
        <div><p class="gq-res-k">${res.alive ? "Patient safe" : "Case stopped"}</p>
        <h1>${res.alive ? esc(c.diagnosis) : "Your patient came to serious harm"}</h1>
        ${res.alive ? `<p class="gq-res-m">${A() ? A().medal("star", res.stars) : ""}<span><b>${medalN}</b> ${res.stars === 3 ? "85% or more" : res.stars === 2 ? "65 to 84%" : "below 65%"}</span></p>` : `<p class="gq-death">${res.deathWhy}</p>`}</div></div>
        <div class="gq-res-grid">
          <div><small>Score</small><b>${res.total}<i> / ${res.mx}</i></b></div>
          <div><small>Time</small><b>${res.clock}<i> min, target ${c.target || 60}</i></b></div>
          <div><small>XP earned</small><b>+${res.xpGain}</b></div>
          <div><small>Rank</small><b>${esc(res.rank)}${res.rankUp ? "<i> promoted</i>" : ""}</b></div>
        </div>
        <div class="gq-flags">
          <span class="${res.safe ? "on" : ""}">${res.safe ? I.ok : I.no} No harmful decisions</span>
          <span class="${res.frugal ? "on" : ""}">${res.frugal ? I.ok : I.no} Fast and frugal tests</span>
          <span class="${res.eff >= 30 ? "on" : ""}">${res.eff >= 30 ? I.ok : I.no} Inside the time</span>
          <span class="${res.flawless ? "on" : ""}">${res.flawless ? I.ok : I.no} Flawless run</span>
        </div>
        ${res.got.length ? `<div class="gq-newbadges">${res.got.map(g => `<div class="gq-won">${A() ? A().medal(g[0], g[1]) : ""}<span><small>${esc(g[3])}</small><b>${esc(g[2])}</b></span></div>`).join("")}</div>` : ""}
      </section>
      ${res.harms.length ? `<section class="gq-card gq-debrief bad"><h2>${I.warn} What harmed the patient</h2><ul>${res.harms.map(h => `<li>${h}</li>`).join("")}</ul></section>` : ""}
      ${missed.length ? `<section class="gq-card gq-debrief"><h2>${I.warn} Key findings you missed</h2><ul class="gq-missed">${missed.join("")}</ul></section>` : ""}
      ${learnNotes(c, res, r)}
      <section class="gq-card gq-debrief"><h2>${I.brain} Debrief</h2>${c.debrief}
        <p class="gq-reflect"><b>Reflect.</b> Which single finding made the diagnosis, and when did you first suspect it? What will you do differently for the next patient like this?</p>
        ${masteryLine(res)}</section>
      ${pics.length ? `<section class="gq-card gq-debrief"><h2>${I.eye} What the image${pics.length > 1 ? "s" : ""} showed</h2>${pics.map(p => picture(p, true)).join("")}</section>` : ""}
      ${taught.length ? `<section class="gq-card gq-debrief gq-rhythm"><h2>${I.pulse} What the monitor showed</h2>${taught.map(t => `<div><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p></div>`).join("")}</section>` : ""}
      <a class="gq-chap" href="#/d/${esc(c.chapter)}">${I.book}<span><small>The evidence behind every answer</small><b>${esc(c.chapterTitle)}</b></span>${I.go}</a>
      ${same.length ? `<div class="gq-list-h"><h2>More patients with this condition</h2></div><div class="gq-rows">${same.slice(0, 4).map(k => row(k, prof())).join("")}</div>` : ""}
      <div class="gq-act center"><button type="button" class="gq-btn" id="gqAgain">${I.retry}<span>Play again</span></button>${nx ? `<a class="gq-btn pri" href="#/game/${esc(nx.id)}"><span>Next patient</span>${I.go}</a>` : ""}</div>
    </div>`;
    view.querySelector("#gqAgain").addEventListener("click", () => { run = newRun(c); saveRun(); caseView(c); scrollTo(0, 0); });
  }
  // Cases in curriculum order: career band, then difficulty, then the order they were added (common before rare).
  let ordN = -1, ordL = [];
  const ordered = () => { if (ordN !== CASES.length) { ordN = CASES.length; ordL = CASES.map((k, n) => [k, n]).sort((a, b) => bandOf(a[0]) - bandOf(b[0]) || diffOf(a[0]) - diffOf(b[0]) || a[1] - b[1]).map(x => x[0]); } return ordL; };
  const bandOpen = (b, p) => {
    if (DEV_OPEN) return true;
    const bands = [...new Set(ordered().map(bandOf))], at = bands.indexOf(b);
    if (at <= 0) return true;
    const prev = CASES.filter(k => bandOf(k) === bands[at - 1]);
    return prev.filter(k => ((p.best[k.id] || {}).stars || 0) >= 2).length >= Math.ceil(prev.length * 0.8);
  };
  const dailyCase = () => CASES.length ? CASES[((dayNo(today()) % CASES.length) + CASES.length) % CASES.length] : null;
  const saved = (p, k) => !!(p.best[k.id] || {}).alive;
  const hashN = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  /* The board: patients waiting now. Unsolved cases of the chosen level, mixed across departments, in a new order every day.
     Mixing departments is deliberate: in a real queue nobody tells you which specialty the next patient belongs to. */
  function board(p, n) {
    const lv = p.level || 0, pool = ordered().filter(k => bandOpen(bandOf(k), p) && !saved(p, k) && (!lv || bandOf(k) === lv)), seed = today() + (p.shuffle || 0), used = {}, out = [];
    const mine = lv ? 0 : Math.min(7, rankOf(p.xp, mastered(p)) + 1);   // "all levels" leans towards the player's own rank
    pool.map(k => [k, hashN(seed + k.id) / 4294967296 + (mine ? Math.abs(bandOf(k) - mine) * .22 : 0)]).sort((a, b) => a[1] - b[1]).some(([k]) => { const w = k.ward || k.specialty; if (used[w]) return false; used[w] = 1; out.push(k); return out.length >= n; });
    if (out.length < n) pool.some(k => { if (!out.includes(k)) out.push(k); return out.length >= n; });
    return out;
  }
  const baseOf = id => String(id).replace(/-(adult|child|pregnancy|preg)$/, "");
  // Cases for a chapter: the same page first, then the same disease in adults, children or pregnancy
  const questsFor = ch => { const same = CASES.filter(c => c.chapter === ch), sib = CASES.filter(c => c.chapter !== ch && baseOf(c.chapter) === baseOf(ch)); return same.concat(sib).sort((a, b) => (a.chapter === ch ? 0 : 1) - (b.chapter === ch ? 0 : 1) || bandOf(a) - bandOf(b)); };
  const nextCase = c => { const p = prof(), o = origin();
    if (o) { const k = questsFor(o.id).find(x => x.id !== c.id && !saved(p, x)); if (k) return k; }
    return board(p, 9).find(k => k.id !== c.id) || null; };

  /* ---------- achievements: ten lines of work, three grades each ---------- */
  const AWARDS = {
    lives: ["heart", "Lives saved", "Bring different patients through alive", [5, 50, 250], p => Object.values(p.best).filter(b => b.alive).length],
    noharm: ["shield", "First, do no harm", "Finish cases without one harmful decision", [1, 25, 100], p => p.cnt.noharm],
    frugal: ["leaf", "Fast and frugal", "Reach every key result with tests a district hospital has", [1, 25, 100], p => p.cnt.frugal],
    flawless: ["target", "Flawless", "100%, no harm, no guide, no second try, in time", [1, 10, 50], p => Object.values(p.mastery).reduce((a, m) => a + (m.flaw || 0), 0)],
    gold: ["star", "Gold standard", "Win gold on different cases", [5, 50, 250], p => Object.values(p.best).filter(b => b.stars === 3).length],
    reason: ["bulb", "Clear reasoner", "Professor mode: every reason right in a case", [1, 10, 50], p => p.cnt.reason],
    rounds: ["hospital", "Grand rounds", "Save a patient in different departments", [5, 12, 20], p => new Set(CASES.filter(k => saved(p, k)).map(k => k.ward || k.specialty)).size],
    streak: ["calendar", "On duty", "Play on days in a row", [3, 7, 30], p => p.streak.max || 0],
    review: ["book", "Long memory", "Repeat a case flawlessly when its review is due", [1, 20, 100], p => p.cnt.review],
    master: ["cap", "Mastery", `Master cases: ${MASTER_RUNS} flawless runs on ${MASTER_DAYS} days`, [1, 10, 50], p => mastered(p)] };
  const awardTier = (k, p) => { const n = AWARDS[k][4](p) || 0; return AWARDS[k][3].filter(x => n >= x).length; };

  /* ---------- shared pieces ---------- */
  const LVL = b => (BANDS[b] || ["Level " + b])[0];
  const wardName = k => A() && A().WARDS[k.ward] ? A().WARDS[k.ward][0] : k.specialty;
  const tagless = t => String(t || "").replace(/<[^>]+>/g, "");
  function row(k, p) {
    const b = p.best[k.id] || {}, st = b.stars || 0, lv = mLevel(p.mastery[k.id]);
    const state = lv >= 1 ? `<span class="gq-st l${lv}">${LEVELS[lv]}</span>` : b.pct != null ? `<span class="gq-st s${st}">${b.alive ? ["", "Bronze", "Silver", "Gold"][st] : "Lost"} ${b.pct}%</span>` : "";
    return `<a class="gq-row${b.alive ? " solved" : ""}" href="#/game/${esc(k.id)}">${wrist(k.patient)}<span class="gq-row-t"><b>${esc(tagless(k.title))}</b><small>${esc(b.alive && (k.dx || k.diagnosis) ? tagless(k.dx || k.diagnosis) : tagless(k.teaser))}</small></span>
      <span class="gq-row-m"><em>${esc(LVL(bandOf(k)))}</em><small>${esc(wardName(k))}</small></span>${state}${I.go}</a>`;
  }
  const NAV = [["", "On call", "pulse"], ["departments", "Departments", "grid"], ["career", "Career", "stairs"], ["honours", "Record", "medal"]];
  const nav = at => `<nav class="gq-nav" aria-label="Clinical Quest">${NAV.map(([id, t, ic]) => `<a href="#/game${id ? "/" + id : ""}"${at === id ? ' class="on" aria-current="page"' : ""}>${I[ic]}<span>${t}</span></a>`).join("")}</nav>`;
  const frame = (at, title, html) => { document.title = (title ? title + " · " : "") + "Clinical Quest"; shellRun = null; view.innerHTML = `<div class="wrap gq gq-hub">${nav(at)}${html}</div>`; };
  const bar = (n, d) => `<span class="gq-bar"><i style="transform:scaleX(${d ? Math.min(1, n / d) : 0})"></i></span>`;

  /* ---------- On call ---------- */
  function hub() {
    setOriginOf(null);
    const p = prof(), nm = mastered(p), ri = rankOf(p.xp, nm), r = RANKS[ri], nx = RANKS[ri + 1];
    const need = nx ? [p.xp < nx[0] ? (nx[0] - p.xp).toLocaleString() + " XP" : "", nx[3] && nm < nx[3] ? (nx[3] - nm) + " mastered" : ""].filter(Boolean).join(" and ") + " to " + nx[1] : "Highest rank";
    const rs = load(RUN, null), rc = rs && caseOf(rs.id), dc = dailyCase(), did = !!p.daily[today()];
    const streak = p.streak.day && dayNo(today()) - dayNo(p.streak.day) <= 1 ? p.streak.n : 0;
    const due = ordered().filter(k => { const m = p.mastery[k.id]; return m && m.due && m.due <= today(); }), q = board(p, 8), first = rc || q[0], nSaved = Object.values(p.best).filter(b => b.alive).length;
    frame("", "", `<section class="gq-hero"><div class="gq-hero-w" aria-hidden="true"><canvas></canvas></div>
        <div class="gq-hero-t"><h1>Clinical Quest</h1><p>Real decisions, one patient at a time. Take the history, examine, test, decide, and answer for the outcome.</p>
          ${first ? `<a class="gq-btn go" href="#/game/${esc(first.id)}">${I.play}<span>${rc ? "Return to your patient" : "See the next patient"}</span></a>${rc ? `<small class="gq-hero-s">${esc(tagless(rc.title))}, step ${rs.i + 1} of ${rc.n || (rc.stages || []).length}</small>` : ""}` : ""}</div>
        <a class="gq-rank" href="#/game/career">${A() ? A().emblem(ri) : ""}<span class="gq-rank-t"><small>Your rank</small><b>${esc(r[1])}</b>${bar(nx ? p.xp - r[0] : 1, nx ? nx[0] - r[0] : 1)}<em>${esc(need)}</em></span></a>
        <dl class="gq-stats"><div><dt>Patients saved</dt><dd>${nSaved}</dd></div><div><dt>Day streak</dt><dd>${streak}</dd></div><div><dt>Cases mastered</dt><dd>${nm}</dd></div></dl></section>
      <div class="gq-two"><section><div class="gq-list-h"><h2>Waiting to be seen</h2><label class="gq-sel"><span class="sr">Level</span><select id="gqLevel"><option value="0">All levels</option>${Object.keys(BANDS).map(b => `<option value="${b}"${+b === (p.level || 0) ? " selected" : ""}>${esc(LVL(b))}</option>`).join("")}</select></label><button type="button" class="gq-icb" id="gqShuffle" title="Show other patients" aria-label="Show other patients">${I.retry}</button></div>
        <div class="gq-rows">${q.length ? q.map(k => row(k, p)).join("") : `<p class="gq-empty">Every patient at this level is saved. Choose another level, or review your cases for mastery.</p>`}</div></section>
      <aside class="gq-side">
        ${dc ? `<a class="gq-panel gq-daily${did ? " done" : ""}" href="#/game/${esc(dc.id)}"><small>${I.calendar} Case of the day${did ? ", done" : ", +25 XP"}</small><b>${esc(tagless(dc.title))}</b><span>${esc(dc.patient)}</span></a>` : ""}
        ${due.length ? `<div class="gq-panel"><small>${I.retry} Due for review</small><ul class="gq-due">${due.slice(0, 5).map(k => `<li><a href="#/game/${esc(k.id)}">${esc(tagless(k.title))}</a></li>`).join("")}</ul><span>Reviews come back after ${BOXES.join(", ")} days, just before you would forget.</span></div>` : ""}
        <div class="gq-panel gq-mode"><span><b>Professor mode</b><small>Choose the reason before the action. Slower, and it trains the logic itself.</small></span><button type="button" class="gq-switch" id="gqProf" role="switch" aria-checked="${!!p.profMode}" aria-label="Professor mode"><i></i></button></div>
      </aside></div>`);
    if (E()) window.CDG_MON.monitor(view.querySelector(".gq-hero-w"), { spec: { k: "sinus", x: [] }, hr: 72, age: 40, one: 1, seed: 5 });   // stops by itself when the page changes
    const on = (id, ev, f) => { const e = view.querySelector(id); if (e) e.addEventListener(ev, f); };
    const redo = f => { const q = prof(); f(q); save(KEY, q); const y = scrollY; hub(); scrollTo(0, y); };
    on("#gqProf", "click", () => redo(q => { q.profMode = !q.profMode; }));
    on("#gqLevel", "change", e => redo(q => { q.level = +e.target.value; }));
    on("#gqShuffle", "click", () => redo(q => { q.shuffle = (q.shuffle || 0) + 1; }));
  }

  /* ---------- Departments, lists ---------- */
  function departments() {
    setOriginOf(null);
    const p = prof(), W = A().WARDS, m = {}; CASES.forEach(k => { const w = m[k.ward || "medicine"] || (m[k.ward || "medicine"] = [0, 0]); w[1]++; if (saved(p, k)) w[0]++; });
    frame("departments", "Departments", `<div class="gq-list-h"><h1>Departments</h1></div>${finder("")}<div id="gqFound"></div><div class="gq-wards" id="gqWards">${Object.keys(W).filter(w => m[w]).map(w => `<a class="gq-ward" href="#/game/dept-${w}">${A().ward(w)}<span><b>${esc(W[w][0])}</b><small>${esc(W[w][1])}</small>${bar(m[w][0], m[w][1])}<em>${m[w][0]} of ${m[w][1]} saved</em></span></a>`).join("")}</div>`);
    wireFind(CASES, p, f => { view.querySelector("#gqWards").hidden = f; });
  }
  const finder = ph => `<label class="gq-find">${I.search}<input id="gqQ" type="search" placeholder="${ph || "Search all patients"}" aria-label="Search patients" autocomplete="off"></label>`;
  const hay = k => tagless([k.title, k.teaser, k.patient, k.setting, k.specialty].join(" ")).toLowerCase();
  function wireFind(list, p, on) {
    const q = view.querySelector("#gqQ"), out = view.querySelector("#gqFound"); let t = 0;
    q.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { const w = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean); on(!!w.length);
      if (!w.length) { out.innerHTML = ""; return; }
      const hit = list.filter(k => { const h = hay(k); return w.every(x => h.includes(x)); });
      out.innerHTML = hit.length ? `<div class="gq-rows">${hit.slice(0, 40).map(k => row(k, p)).join("")}</div>${hit.length > 40 ? `<p class="gq-empty">Showing 40 of ${hit.length}. Add a word to narrow it.</p>` : ""}` : `<p class="gq-empty">No patient matches. Search by symptom, place or age, such as "chest pain" or "Paro".</p>`; }, 90); });
  }
  const lf = {};   // the filters of each list, kept while the app is open
  function listView(id) {
    setOriginOf(null);
    const p = prof(), isDept = id.startsWith("dept-"), key = id.replace(/^(dept|level)-/, ""), all = ordered().filter(k => isDept ? (k.ward || "medicine") === key : bandOf(k) === +key);
    if (!all.length) { departments(); return; }
    const f = lf[id] || (lf[id] = { s: "todo", l: 0, n: 20 }), w = isDept && A().WARDS[key], n = all.filter(k => saved(p, k)).length;
    const lvls = [...new Set(all.map(bandOf))].sort(), pass = k => (f.s === "all" || (f.s === "done") === saved(p, k)) && (!f.l || (isDept ? bandOf(k) === f.l : k.ward === f.l)), list = all.filter(pass);
    const opts = isDept ? lvls.map(b => [b, LVL(b)]) : Object.keys(A().WARDS).filter(x => all.some(k => k.ward === x)).map(x => [x, A().WARDS[x][0]]);
    frame(isDept ? "departments" : "career", isDept ? w[0] : LVL(+key), `<header class="gq-dept">${isDept ? A().ward(key) : A().emblem(+key - 1)}<div><h1>${esc(isDept ? w[0] : LVL(+key))}</h1><p>${esc(isDept ? w[1] : BANDS[key][1])}</p></div><span class="gq-dept-n"><b>${n}</b> of ${all.length} saved${bar(n, all.length)}</span></header>
      <div class="gq-filt"><div class="gq-seg" role="group" aria-label="Show">${[["todo", "Waiting"], ["done", "Saved"], ["all", "All"]].map(([k, t]) => `<button type="button" data-s="${k}" aria-pressed="${f.s === k}">${t}</button>`).join("")}</div>
        <label class="gq-sel"><span class="sr">Filter</span><select id="gqF"><option value="">${isDept ? "All levels" : "All departments"}</option>${opts.map(([v, t]) => `<option value="${v}"${String(f.l) === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label></div>
      <div class="gq-rows">${list.slice(0, f.n).map(k => row(k, p)).join("") || `<p class="gq-empty">${f.s === "done" ? "No patient saved here yet." : "Nobody is waiting here."}</p>`}</div>
      ${list.length > f.n ? `<div class="gq-act center"><button type="button" class="gq-btn" id="gqMore">Show more (${list.length - f.n})</button></div>` : ""}`);
    const redo = () => { const y = scrollY; listView(id); scrollTo(0, y); };
    view.querySelectorAll(".gq-seg button").forEach(b => b.addEventListener("click", () => { f.s = b.dataset.s; f.n = 20; redo(); }));
    view.querySelector("#gqF").addEventListener("change", e => { f.l = isDept ? +e.target.value : e.target.value; f.n = 20; redo(); });
    const mo = view.querySelector("#gqMore"); if (mo) mo.addEventListener("click", () => { f.n += 20; redo(); });
  }

  /* ---------- Career ---------- */
  function career() {
    setOriginOf(null);
    const p = prof(), nm = mastered(p), ri = rankOf(p.xp, nm);
    frame("career", "Career", `<div class="gq-list-h"><h1>Career</h1><span class="gq-sub">${p.xp.toLocaleString()} XP</span></div><ol class="gq-path">${RANKS.map((r, i) => { const b = i + 1, ks = CASES.filter(k => bandOf(k) === b), n = ks.filter(k => saved(p, k)).length;
      return `<li class="${i < ri ? "past" : i === ri ? "now" : "next"}">${A().emblem(i)}<div><h2>${esc(r[1])}${i === ri ? "<small>You are here</small>" : ""}</h2><p>${esc(r[2])}</p><span class="gq-req">${i ? r[0].toLocaleString() + " XP" + (r[3] ? " and " + r[3] + " mastered cases" : "") : "Start"}</span></div>
        ${ks.length ? `<a class="gq-lvl" href="#/game/level-${b}"><b>${esc(LVL(b))} cases</b>${bar(n, ks.length)}<small>${n} of ${ks.length} saved</small></a>` : `<span class="gq-lvl none"><small>Reached by mastering cases of every level</small></span>`}</li>`; }).join("")}</ol>${howTo()}`);
  }

  /* ---------- Record: achievements and reasoning profile ---------- */
  function honours() {
    setOriginOf(null);
    const p = prof(), tags = Object.entries(p.tags).filter(t => t[1][1] >= 3).map(([t, v]) => [t, Math.round(v[0] / v[1] * 100), v[1]]).sort((a, b) => a[1] - b[1]);
    const tagRow = ([t, pc, n]) => `<li><span>${esc(t)}</span>${bar(pc, 100)}<b>${pc}%</b><small>${n} tries</small></li>`;
    frame("honours", "Record", `<div class="gq-list-h"><h1>Record</h1></div><div class="gq-awards">${Object.entries(AWARDS).map(([k, a]) => { const n = a[4](p) || 0, t = awardTier(k, p), nx = a[3][t];
        return `<div class="gq-award${t ? "" : " off"}">${A().medal(a[0], t)}<div><b>${esc(a[1])}</b><p>${esc(a[2])}</p>${bar(n, nx || a[3][2])}<small>${nx ? `${n} of ${nx} for ${["bronze", "silver", "gold"][t]}` : `${n}, gold`}</small></div></div>`; }).join("")}</div>
      <div class="gq-list-h"><h2>Reasoning profile</h2></div>${tags.length ? `<div class="gq-prof"><div><h3>Work on these</h3><ul>${tags.slice(0, 6).map(tagRow).join("")}</ul></div>${tags.length > 6 ? `<div><h3>Your strongest</h3><ul>${tags.slice(-6).reverse().map(tagRow).join("")}</ul></div>` : ""}</div>` : `<p class="gq-empty">Finish a few cases. The kinds of decision you get right first time, and those you do not, appear here.</p>`}
      ${p.plays ? `<p class="gq-reset"><button type="button" id="gqReset">Reset my game progress</button></p>` : ""}`);
    const rs = view.querySelector("#gqReset");
    if (rs) rs.addEventListener("click", () => { if (confirm("Delete all your Clinical Quest progress on this device?")) { drop(KEY); drop(RUN); run = null; honours(); } });
  }
  const howTo = () => `<details class="gq-how"><summary>How scoring works</summary><div>
        <p><b>Ask, examine, investigate.</b> Each key finding scores ${PTS.key}. A low-yield choice costs ${-PTS.low} and wastes time. Tests show where they are available and how long the result takes.</p>
        <p><b>Decide.</b> The right answer scores ${PTS.right}, a reasonable second choice ${PTS.part}. In "select all" questions each right choice scores ${PTS.mRight} and each wrong one costs ${-PTS.mWrong}. Options come in a new order every time.</p>
        <p><b>Second try.</b> After a wrong decision the patient feels the harm, but you may read the guide and try once more for half the points.</p>
        <p><b>The patient.</b> Harmful decisions and delay lower the condition. At zero the patient dies and the case ends. Reading the guide costs ${GUIDE_MIN} minutes.</p>
        <p><b>Bonuses.</b> ${PTS.safe} for no harmful decision and up to ${PTS.eff} for finishing within the target time. 85% is gold, 65% silver, otherwise bronze.</p>
        <p><b>Mastery.</b> A flawless run is 100%, no harm, no guide, no second try, inside the target time. One makes you Competent, ${PROF_RUNS} on ${PROF_DAYS} different days Proficient, and ${MASTER_RUNS} on at least ${MASTER_DAYS} days a Master of that case.</p>
        <p class="gq-note">Your progress stays on this device. This is a learning tool: real decisions follow your local guidelines and senior advice.</p></div></details>
      <details class="gq-how"><summary>Why it teaches this way</summary><div>
        <p><b>Practise to a fixed standard.</b> Simulation with mastery learning gives large gains in clinical skill over no training: pooled effect size about 1.3 in a meta-analysis of 82 studies (Cook et al., Acad Med 2013).</p>
        <p><b>Virtual patients.</b> They improve clinical reasoning, most consistently data gathering, so history, examination and tests score separately (systematic review, BMC Med Educ 2022).</p>
        <p><b>Reflection.</b> Most games for clinical reasoning leave it out (scoping review, 2024). Here every option carries its reason and every case ends in a debrief.</p>
        <p class="gq-note">Sources: <a href="https://bpb-us-e2.wpmucdn.com/sites.uci.edu/dist/2/2095/files/2019/02/McGaghie_et_al-2014-Simulation-based-Mastery-Learning.pdf" target="_blank" rel="noopener">McGaghie et al. 2014</a> · <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9098350/" target="_blank" rel="noopener">BMC Med Educ 2022</a> · <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10896137/" target="_blank" rel="noopener">Scoping review 2024</a></p></div></details>`;

  /* ---------- quests on a disease page ---------- */
  // Called by the app after a chapter is drawn: el is the empty block at the end of the chapter.
  function chapterBlock(el, pg) {
    ready().then(() => {
      if (!el.isConnected) return;
      const p = prof(); let list = questsFor(pg.id), rel = false;
      if (!list.length) { rel = true; const seen = new Set(); (pg.related || []).forEach(r => questsFor(r).slice(0, 2).forEach(k => { if (!seen.has(k.id)) { seen.add(k.id); list.push(k); } })); list = list.slice(0, 4); }
      if (!list.length) { el.remove(); const t = document.querySelectorAll('a[data-sec="practise"]'); t.forEach(a => a.parentElement.remove()); return; }
      const draw = n => { el.innerHTML = `<div class="gq gq-inch"><div class="gq-inch-h">${A().ward(list[0].ward || "medicine")}<div><h2>${rel ? "Practise on related patients" : "Now treat the patient"}</h2><p>${rel ? "No case for this disease yet. These come from related chapters." : `${list.length} patient${list.length === 1 ? "" : "s"} with this condition. Decide as you would on duty, then compare with the evidence.`}</p></div></div>
        <div class="gq-rows">${list.slice(0, n).map(k => row(k, p)).join("")}</div>${list.length > n ? `<div class="gq-act center"><button type="button" class="gq-btn" data-more>Show all ${list.length}</button></div>` : ""}</div>`;
        const mo = el.querySelector("[data-more]"); if (mo) mo.onclick = () => draw(99); };
      draw(5); if (/\/practise$/.test(location.hash)) el.scrollIntoView({ block: "start" });
      el.addEventListener("click", e => { if (e.target.closest(".gq-row")) setOriginOf({ id: pg.id, t: pg.title }); });
    }).catch(() => el.remove());
  }

  /* ---------- keyboard: letters or numbers choose, Enter goes on ---------- */
  if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", e => {
    if (!run || !shellRun || !view || !view.querySelector("#gqCard") || document.getElementById("gqSheet") || e.metaKey || e.ctrlKey || e.altKey || /input|select|textarea/i.test(e.target.tagName)) return;
    const lb = document.getElementById("lightbox"); if (lb && !lb.hidden) return;
    const card = view.querySelector("#gqCard"), n = /^[1-9]$/.test(e.key) ? +e.key - 1 : /^[a-l]$/i.test(e.key) ? LET.indexOf(e.key.toUpperCase()) : -1;
    if (n >= 0) { const b = card.querySelectorAll(".gq-opt,.gq-ask")[n]; if (b && !b.disabled) { e.preventDefault(); b.click(); } }
    else if (e.key === "Enter" && !(e.target.closest && e.target.closest("button:not(.gq-opt):not(.gq-ask),a"))) { const b = card.querySelector("#gqNext,#gqConfirm:not([disabled]),#gqDone,#gqRetry"); if (b) { e.preventDefault(); b.click(); } }
  });

  /* ---------- entry ---------- */
  function render(el, id) {
    view = el;
    if (id === "departments") return departments();
    if (id === "career") return career();
    if (id === "honours") return honours();
    if (/^(dept|level)-/.test(id || "") && !BY[id]) return listView(id);
    if (!id) { hub(); return; }
    const c = caseOf(id);
    if (!c || c.stub || !bandOpen(bandOf(c), prof())) { hub(); return; }
    const saved = load(RUN, null); shellRun = null;
    if (run && run.id === id) { /* keep */ } else if (saved && saved.id === id) run = saved; else run = newRun(c);
    upRun(run); saveRun(); lastKey = ""; caseView(c);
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
  function upgrade(id, u) { if (BY[id] && !BY[id].stub) applyUpgrade(BY[id], u); else PENDING.push([id, u]); }
  window.CDG_GAME = { add(c) { const o = BY[c.id]; if (o && !o.stub) return;
      if (o) { const { ward, title, teaser } = o; Object.assign(o, c, { ward, title, teaser }); delete o.stub; c = o; } else { CASES.push(c); BY[c.id] = c; }
      PENDING.filter(p => p[0] === c.id).forEach(p => applyUpgrade(c, p[1])); },
    upgrade, cases: CASES, render, ready, ensure, chapterBlock, questsFor, files: gsrc, get count() { const t = tpl(); return t ? +t.dataset.n : CASES.length; }, _max: caseMax, _misses: MISSES, _pending: PENDING,
    v: 3, DEV_OPEN, RANKS, BANDS, diffOf, bandOf, mLevel, GUIDE_MIN };
})();
