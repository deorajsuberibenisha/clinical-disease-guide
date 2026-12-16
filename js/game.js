/* Clinical Quest: the clinical decision game of the Clinical Disease Guide (16 Dec 2026).
   Cases live in js/game-cases-*.js and register with CDG_GAME.add({...}). Every fact, dose and image in a case is
   taken from the app's own sourced chapter (case.chapter); each feedback links back to the chapter section.
   Progress (XP, best scores, badges, streak) is kept on this device in localStorage "cdg-game-v1"; the case in
   progress is kept in "cdg-game-run", so reading a chapter section mid-case and coming back resumes it. */
(function () {
  "use strict";
  const CASES = [], BY = {};
  const KEY = "cdg-game-v1", RUN = "cdg-game-run";
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const drop = k => { try { localStorage.removeItem(k); } catch (e) {} };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const dayNo = s => Math.floor(Date.parse(s + "T00:00:00Z") / 864e5);

  /* ---------- ranks, tiers, scoring ---------- */
  const RANKS = [[0, "Intern"], [250, "House Officer"], [700, "Medical Officer"], [1400, "Senior Medical Officer"], [2400, "Registrar"],
    [3600, "Specialist"], [5500, "Consultant"], [8000, "Professor"], [12000, "Clinical Warrior"], [18000, "Legend of Medicine"]];
  const TIERS = { 1: ["BHU / PHC", "Available at primary care"], 2: ["District hospital", "Available at most district hospitals"],
    3: ["Referral centre", "Regional or national referral hospital or RCDC: usually means transfer or a long wait"] };
  const PTS = { key: 10, ok: 0, low: -4, harm: -10, right: 20, part: 10, mRight: 6, mWrong: -4, safe: 30, eff: 40 };
  const STAGE_ICON = { history: "Ask", exam: "Examine", tests: "Investigate", choose: "Decide" };

  const rankOf = xp => { let i = 0; RANKS.forEach((r, j) => { if (xp >= r[0]) i = j; }); return i; };
  const prof = () => Object.assign({ xp: 0, best: {}, badges: {}, tags: {}, streak: { day: "", n: 0, max: 0 }, daily: {}, plays: 0, saves: 0 }, load(KEY, {}));

  const SPECIAL = {
    noharm: ["First, do no harm", "Finish a case without a single harmful decision"],
    frugal: ["Fast and frugal", "Reach every key finding with only tests a district hospital can do, and no wasted test"],
    perfect: ["Flawless", "Score 100% on a case"],
    life5: ["Lifesaver", "Bring five different patients through alive"],
    streak3: ["Three-day streak", "Play on three days in a row"],
    streak7: ["Seven-day streak", "Play on seven days in a row"],
    allgold: ["Clinical Warrior", "Win gold on every case in the game"]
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
    trophy: SV('<path d="M8 4.5h8v4a4 4 0 0 1-8 0z"/><path d="M8 6.5H5a2.5 2.5 0 0 0 3 3.5M16 6.5h3a2.5 2.5 0 0 1-3 3.5"/><path d="M12 12.5v3.5M8.5 20h7M9.5 16h5v4h-5z"/>')
  };
  const TYPE_IC = { history: I.chat, exam: I.steth, tests: I.flask, choose: I.brain };

  /* ---------- run state ---------- */
  let run = null, view = null, flash = "", lastKey = "";
  function newRun(c) {
    return { id: c.id, i: 0, score: 0, max: 0, cond: c.start || 60, clock: 0, decayed: 0, harms: [], seen: {}, done: {}, pick: {}, log: [],
      tests: [], startedAt: Date.now(), dead: false, deathWhy: "", tags: {}, vit: Object.assign({}, c.vitals || {}) };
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
    if (run.i === 0 && !answered) body += `<div class="gq-intro">${c.intro}</div>`;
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
      `<div class="gq-act"><span class="gq-count">${nSeen} chosen</span><button type="button" class="gq-btn pri" id="gqDone">${s.type === "tests" ? "I have enough results" : "Move on"}</button></div>`;
    return `<p class="gq-hint">${hint}</p><ul class="gq-items${isTest ? " tests" : ""}">${items}</ul>${foot}`;
  }

  function chooseBody(c, s, answered) {
    const sel = run.pick[run.i] || [];
    const opts = s.options.map((o, j) => {
      const on = sel.includes(j);
      let cls = on ? " sel" : "", mark = "";
      if (answered) {
        const good = o.ok === true || o.ok === 0.5;
        cls += good ? (o.ok === 0.5 ? " part" : " right") : on ? " wrong" : " dim";
        if (o.harm && on) cls += " harm";
        mark = good ? `<span class="gq-mk ok">${I.ok}</span>` : on ? `<span class="gq-mk no">${I.no}</span>` : "";
      }
      return `<li><button type="button" class="gq-opt${cls}" data-j="${j}" aria-pressed="${on}"${answered ? " disabled" : ""}>${mark}<span>${o.t}</span></button>
        ${answered && (on || o.ok === true || o.ok === 0.5) && o.why ? `<p class="gq-why${o.harm && on ? " harm" : ""}">${o.harm && on ? `<b>Harm:</b> ` : ""}${o.why}</p>` : ""}</li>`;
    }).join("");
    const foot = answered ? stageFeedback(c, s) + nextBtn(c) :
      `<div class="gq-act"><span class="gq-count">${s.multi ? "Select all that apply" : "Choose one"}</span><button type="button" class="gq-btn pri" id="gqConfirm"${sel.length ? "" : " disabled"}>Confirm</button></div>`;
    return `<ul class="gq-opts${s.multi ? " multi" : ""}">${opts}</ul>${foot}`;
  }

  function stageFeedback(c, s) {
    const L = run.log.find(l => l.i === run.i) || {};
    const bits = [];
    if (L.gained != null) bits.push(`<span class="gq-pts${L.gained > 0 ? " up" : ""}">${L.gained > 0 ? "+" : ""}${L.gained} points</span>`);
    if (L.hurt) bits.push(`<span class="gq-pts down">${I.heart} Patient condition −${L.hurt}</span>`);
    if (L.healed) bits.push(`<span class="gq-pts up">${I.heart} Patient condition +${L.healed}</span>`);
    return `<div class="gq-fb">${bits.join("")}${s.teach ? `<div class="gq-teach">${s.teach}</div>` : ""}${secLink(c, s.sec)}</div>`;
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
      const opt = e.target.closest(".gq-opt");
      if (opt && !opt.disabled) {
        const j = +opt.dataset.j; let sel = run.pick[run.i] || [];
        sel = s.multi ? (sel.includes(j) ? sel.filter(v => v !== j) : sel.concat(j)) : [j];
        run.pick[run.i] = sel; saveRun();
        card.querySelectorAll(".gq-opt").forEach(b => { const on = sel.includes(+b.dataset.j); b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on); });
        const cf = card.querySelector("#gqConfirm"); if (cf) cf.disabled = !sel.length;
        return;
      }
      if (e.target.closest("#gqDone") || e.target.closest("#gqConfirm")) { finishStage(c, s); return; }
      if (e.target.closest("#gqNext")) {
        if (run.dead || run.i + 1 >= c.stages.length) { endCase(c); return; }
        run.i++; saveRun(); caseView(c); jumpTop();
      }
    });
  }
  const jumpTop = () => { const t = view.querySelector(".gq-hud"); scrollTo({ top: t ? Math.max(0, t.getBoundingClientRect().top + scrollY - 70) : 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };

  function finishStage(c, s) {
    if (run.done[run.i]) return;
    const before = run.cond; let gained = 0;
    if (s.type === "choose") {
      const sel = run.pick[run.i] || [];
      if (s.multi) {
        s.options.forEach((o, j) => { if (!sel.includes(j)) return; if (o.ok === true) gained += PTS.mRight; else { gained += PTS.mWrong; if (o.harm) hurt(o.harm, o.why || o.t); } });
        gained = Math.max(0, gained);
        const allRight = s.options.every((o, j) => (o.ok === true) === sel.includes(j));
        tagHit(s.tag, allRight);
        if (allRight && s.heal) heal(s.heal);
      } else {
        const o = s.options[sel[0]];
        if (o) {
          if (o.ok === true) { gained = PTS.right; heal(s.heal); } else if (o.ok === 0.5) gained = PTS.part; else if (o.harm) hurt(o.harm, o.why || o.t);
          tagHit(s.tag, o.ok === true);
        }
      }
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
    run.log.push({ i: run.i, gained, hurt: d < 0 ? -d : 0, healed: d > 0 ? d : 0 });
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
    const rankBefore = rankOf(p.xp);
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
    save(KEY, p);
    const res = { alive, total, mx, pct, stars, eff, safe, frugal, xpGain, dailyBonus, rankUp: rankOf(p.xp) > rankBefore, rank: RANKS[rankOf(p.xp)][1], got, clock: run.clock, harms: run.harms.slice(), deathWhy: run.deathWhy };
    const r = run; drop(RUN); run = null;
    endView(c, res, r);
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
        </div>
        ${res.got.length ? `<div class="gq-newbadges"><p>New badge${res.got.length > 1 ? "s" : ""}</p>${res.got.map(g => `<span class="gq-badge new">${I.medal}${esc(g)}</span>`).join("")}</div>` : ""}
      </section>
      ${res.harms.length ? `<section class="gq-card gq-debrief"><h2>${I.warn} What harmed the patient</h2><ul>${res.harms.map(h => `<li>${h}</li>`).join("")}</ul></section>` : ""}
      ${missed.length ? `<section class="gq-card gq-debrief"><h2>${I.warn} Key findings you missed</h2><ul>${missed.join("")}</ul></section>` : ""}
      <section class="gq-card gq-debrief"><h2>${I.brain} Debrief</h2>${c.debrief}
        <p class="gq-reflect"><b>Reflect:</b> what was the single finding that made the diagnosis, and when did you first suspect it? What would you do differently next time?</p>
        <p class="gq-src">${I.book} Built from the chapter <a href="#/d/${esc(c.chapter)}">${esc(c.chapterTitle)}</a>, which lists the guidelines and references behind every answer.</p></section>
      <div class="gq-act center"><a class="gq-btn" href="#/game">All cases</a><button type="button" class="gq-btn pri" id="gqAgain">${I.play}<span>Play again</span></button>${nextCase(c) ? `<a class="gq-btn pri" href="#/game/${esc(nextCase(c).id)}">Next case</a>` : ""}</div>
    </div>`;
    view.querySelector("#gqAgain").addEventListener("click", () => { run = newRun(c); saveRun(); caseView(c); scrollTo(0, 0); });
  }
  const nextCase = c => { const p = prof(); return CASES.find(k => k.id !== c.id && !(p.best[k.id] || {}).alive) || null; };
  const dailyCase = () => CASES.length ? CASES[((dayNo(today()) % CASES.length) + CASES.length) % CASES.length] : null;

  /* ---------- the hub ---------- */
  function hub() {
    document.title = "Clinical Quest · Clinical Disease Guide";
    const p = prof(), ri = rankOf(p.xp), r = RANKS[ri], nx = RANKS[ri + 1];
    const prog = nx ? Math.round((p.xp - r[0]) / (nx[0] - r[0]) * 100) : 100;
    const dc = dailyCase(), doneToday = !!p.daily[today()];
    const resume = load(RUN, null), rc = resume && caseOf(resume.id);
    const streakLive = p.streak.day && dayNo(today()) - dayNo(p.streak.day) <= 1 ? p.streak.n : 0;
    const card = k => {
      const b = p.best[k.id] || {}, st = b.stars || 0;
      return `<a class="gq-case-card" href="#/game/${esc(k.id)}" style="--h:${k.hue || 200}">
        <span class="gq-cc-top"><span class="gq-cc-spec">${esc(k.specialty)}</span><span class="gq-cc-lvl">${"●".repeat(k.level || 1)}${"○".repeat(3 - (k.level || 1))}</span></span>
        <b>${esc(k.title)}</b><small>${esc(k.teaser)}</small>
        <span class="gq-cc-foot"><span class="gq-cc-stars">${[1, 2, 3].map(n => `<i class="${n <= st ? "on" : ""}">${I.star}</i>`).join("")}</span>${b.pct != null ? `<em>Best ${b.pct}%</em>` : `<em>New</em>`}</span></a>`;
    };
    const caseBadges = CASES.map(k => { const st = (p.best[k.id] || {}).stars || 0; return `<span class="gq-badge${st ? " m" + st : " off"}" title="${esc(k.badge)}${st ? "" : " — not yet earned"}">${I.medal}${esc(k.badge)}</span>`; }).join("");
    const special = Object.entries(SPECIAL).map(([k, v]) => `<span class="gq-badge${p.badges[k] ? " sp" : " off"}" title="${esc(v[1])}">${I.trophy}${esc(v[0])}</span>`).join("");
    const tags = Object.entries(p.tags).filter(t => t[1][1] >= 2).sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1]);
    view.innerHTML = `<div class="wrap gq gq-hub">
      <section class="gq-hero">
        <div class="gq-hero-t"><span class="gq-kicker">Clinical decision game</span><h1>Clinical Quest</h1>
        <p>Take the history, examine, choose tests that South Asian hospitals actually have, make the diagnosis, and treat. Every answer comes from the guide's own sourced chapters. One unsafe decision can cost the patient's life.</p></div>
        <div class="gq-rank">
          <span class="gq-rank-ic">${I.medal}</span>
          <div class="gq-rank-t"><small>Rank ${ri + 1} of ${RANKS.length}</small><b>${esc(r[1])}</b>
          <span class="gq-xpbar"><i style="width:${prog}%"></i></span><em>${p.xp.toLocaleString()} XP${nx ? " · " + (nx[0] - p.xp).toLocaleString() + " to " + esc(nx[1]) : " · top rank"}</em></div>
          <div class="gq-rank-stats"><span>${I.fire}<b>${streakLive}</b><small>day streak</small></span><span>${I.heart}<b>${Object.values(p.best).filter(b => b.alive).length}</b><small>patients saved</small></span><span>${I.trophy}<b>${Object.keys(p.badges).length}</b><small>badges</small></span></div>
        </div>
      </section>
      ${rc ? `<a class="gq-resume" href="#/game/${esc(rc.id)}">${I.play}<span><b>Resume your patient</b><small>${esc(rc.title)} · step ${resume.i + 1} of ${rc.stages.length}</small></span></a>` : ""}
      ${dc ? `<a class="gq-daily${doneToday ? " done" : ""}" href="#/game/${esc(dc.id)}" style="--h:${dc.hue || 200}"><span class="gq-daily-k">${I.fire} Today's case${doneToday ? " · done" : " · +25 XP bonus"}</span><b>${esc(dc.title)}</b><small>${esc(dc.teaser)}</small></a>` : ""}
      <div class="sec-h"><h2>Cases</h2><span class="gq-sub">${CASES.length} patients · more added as the guide grows</span></div>
      <div class="gq-grid">${CASES.map(card).join("")}</div>
      <div class="sec-h"><h2>Badges</h2></div>
      <div class="gq-badges">${caseBadges}</div>
      <div class="gq-badges sp-row">${special}</div>
      ${tags.length ? `<div class="sec-h"><h2>Your strengths</h2></div><div class="gq-tags">${tags.map(([t, v]) => { const pc = Math.round(v[0] / v[1] * 100); return `<div class="gq-tagrow"><span>${esc(t)}</span><span class="gq-tagbar"><i style="width:${pc}%"></i></span><b>${pc}%</b></div>`; }).join("")}</div>` : ""}
      <details class="gq-how"><summary>How scoring works</summary><div>
        <p><b>Ask, examine, investigate:</b> each key finding scores ${PTS.key}. A low-yield choice costs ${-PTS.low} and wastes time. Tests show where they are available (BHU/PHC, district hospital, referral centre) and how long the result takes.</p>
        <p><b>Decisions:</b> the right answer scores ${PTS.right} (a reasonable second choice ${PTS.part}). In "select all" questions each right choice scores ${PTS.mRight} and each wrong one costs ${-PTS.mWrong}.</p>
        <p><b>The patient:</b> harmful decisions and delay lower the patient's condition. If it reaches zero, the patient dies and the case ends.</p>
        <p><b>Bonuses:</b> ${PTS.safe} for no harmful decision, up to ${PTS.eff} for finishing within the target time. Stars: 85% or more is gold, 65% silver, otherwise bronze.</p>
        <p><b>Fast and frugal:</b> find every key result using only tests a district hospital can do, with no wasted test: the simplest, cheapest and quickest route used in Bhutan, India, Nepal, Bangladesh and Sri Lanka.</p>
        <p>XP counts your best score on each case, plus 10 for every finished case and 25 for today's case. Your progress stays on this device.</p>
        <p class="gq-note">This is a learning game. Real decisions must follow your local guidelines and senior advice.</p></div></details>
      ${p.plays ? `<p class="gq-reset"><button type="button" id="gqReset">Reset my game progress</button></p>` : ""}
    </div>`;
    const rs = view.querySelector("#gqReset");
    if (rs) rs.addEventListener("click", () => { if (confirm("Delete all your Clinical Quest progress on this device?")) { drop(KEY); drop(RUN); hub(); } });
  }

  /* ---------- entry ---------- */
  function render(el, id) {
    view = el;
    if (!id) { hub(); return; }
    const c = caseOf(id);
    if (!c) { hub(); return; }
    const saved = load(RUN, null);
    if (run && run.id === id) { /* keep */ } else if (saved && saved.id === id) run = saved; else run = newRun(c);
    saveRun(); caseView(c);
  }
  window.CDG_GAME = { add(c) { if (!BY[c.id]) { CASES.push(c); BY[c.id] = c; } }, cases: CASES, render, _max: caseMax };
})();
