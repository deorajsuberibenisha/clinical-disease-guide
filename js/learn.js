/* Interactive learning (25 Dec 2026): ECG, echo, X-ray, ultrasound and blood gases, as they look at the bedside.
   Lessons are data: CDG_LEARN.add(section, [lesson, …]) in js/learn-ecg*.js, learn-gas.js, learn-echo.js, learn-usg.js, learn-xray.js. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KEY = "cdg-learn-v1"; let P = {}; try { P = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) {} };
  const SEC = [["ecg", "ECG", "Live 12-lead and monitor, with the treatment"], ["echo", "Echo", "Real moving hearts and what to do next"], ["usg", "Ultrasound", "Lungs, belly, injury, pregnancy, eyes and skin"], ["xray", "X-ray", "Real films with the findings marked"], ["gas", "Blood gases", "ABG and VBG, read step by step"]];
  const L = { ecg: [], echo: [], usg: [], xray: [], gas: [] }, BY = {};
  let stopAll = []; const keep = x => { if (x && x.stop) stopAll.push(x); return x; };
  const clean = () => { stopAll.forEach(x => { try { x.stop(); } catch (e) {} }); stopAll = []; };
  addEventListener("hashchange", () => { if (!/^#\/learn/.test(location.hash)) clean(); });
  function add(sec, list) { list.forEach(l => { if (BY[l.id]) return; l.sec = sec; BY[l.id] = l; L[sec].push(l); }); }
  const link = l => `#/learn/${l.sec}/${l.id}`;
  const nameOf = s => SEC.find(x => x[0] === s)[1];

  /* ---------- hub ---------- */
  function hub(v) {
    document.title = "Interactive learning · Clinical Disease Guide";
    const all = Object.values(BY), done = all.filter(l => P[l.id] && P[l.id].q).length, last = P._last && BY[P._last];
    v.innerHTML = `<div class="lr lr-hub"><header class="lr-top"><h1>Interactive learning</h1><p>See it live, read it step by step, then treat it.</p></header>
      <div class="lr-hero" data-hero></div>
      <div class="lr-herocap"><span>Normal sinus rhythm, running now</span><a class="lr-btn" href="#/learn/test">Test yourself</a></div>
      <nav class="lr-doors" aria-label="Sections">${SEC.filter(s => L[s[0]].length).map(s => { const n = L[s[0]].length, d = L[s[0]].filter(l => P[l.id] && P[l.id].q).length; return `<a href="#/learn/${s[0]}"><span class="lr-pic" data-pic="${s[0]}"></span><b>${s[1]}</b><small>${s[2]}</small><em>${n} lesson${n > 1 ? "s" : ""}${d ? `, ${d} done` : ""}</em></a>`; }).join("")}</nav>
      ${last ? `<a class="lr-cont" href="${link(last)}"><small>Continue</small><b>${esc(last.t)}</b><span>${nameOf(last.sec)}</span></a>` : ""}
      ${done ? `<p class="lr-prog">${done} of ${all.length} lessons finished on this device.</p>` : ""}</div>`;
    keep(CDG_LIVE.live(v.querySelector("[data-hero]"), { spec: { k: "sinus", x: [] }, hr: 72, age: 40, mode: "monitor", v: "V5", sp: 98, bp: "118/74", rr: 14, label: "Live monitor, normal sinus rhythm" }));
    v.querySelectorAll("[data-pic]").forEach(el => pic(el, el.dataset.pic));
  }
  function pic(el, s) {
    const l = L[s].find(x => x.cover) || L[s][0]; if (!l) return;
    if (l.ecg) { el.innerHTML = "<canvas></canvas>"; el.classList.add("ecg"); CDG_LIVE.thumb(el.firstChild, l.ecg); }
    else if (l.media) { const m = l.media[0]; el.innerHTML = m.poster || !m.vid ? `<img${m.top ? ' class="crop"' : ""} src="${esc(m.poster || m.src)}" alt="" loading="lazy" crossorigin="anonymous">` : ""; }
    else el.innerHTML = '<span class="lr-gasp">pH 7.40<br>pCO₂ 40<br>HCO₃ 24</span>';
  }

  /* ---------- list of lessons ---------- */
  function list(v, s) {
    document.title = nameOf(s) + " · Interactive learning"; const G = []; L[s].forEach(l => { let g = G.find(x => x[0] === l.grp); if (!g) G.push(g = [l.grp, []]); g[1].push(l); });
    v.innerHTML = `<div class="lr"><nav class="lr-back"><a href="#/learn">Interactive learning</a></nav><header class="lr-top"><h1>${nameOf(s)}</h1><p>${SEC.find(x => x[0] === s)[2]}</p></header>${s === "gas" && window.CDG_GAS ? '<section class="lr-tool" data-gas></section>' : ""}
      ${G.map(g => `<section class="lr-grp"><h2>${esc(g[0])}</h2><div class="lr-rows">${g[1].map(l => `<a class="lr-row" href="${link(l)}">${l.ecg ? `<span class="lr-th ecg"><canvas data-th="${l.id}"></canvas></span>` : l.media ? `<span class="lr-th">${l.media[0].poster || !l.media[0].vid ? `<img${l.media[0].top ? ' class="crop"' : ""} src="${esc(l.media[0].poster || l.media[0].src)}" alt="" loading="lazy" crossorigin="anonymous">` : ""}</span>` : `<span class="lr-th g">${esc(l.mini || "")}</span>`}<span class="lr-tx"><b>${esc(l.t)}</b><small>${esc(l.see)}</small></span>${P[l.id] && P[l.id].q ? `<span class="lr-ok">${P[l.id].q[0]}/${P[l.id].q[1]}</span>` : ""}</a>`).join("")}</div></section>`).join("")}</div>`;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); { const l = BY[e.target.dataset.th]; CDG_LIVE.thumb(e.target, Object.assign({ lead: (l.beat || ["II"])[0] }, l.ecg)); }; } }), { rootMargin: "300px" }); v.querySelectorAll("[data-th]").forEach(c => io.observe(c));
    const gx = v.querySelector("[data-gas]"); if (gx) keep(CDG_GAS.tool(gx));
  }

  /* ---------- one lesson ---------- */
  const li = a => a && a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>` : "", ol = a => `<ol class="lr-steps">${a.map(x => Array.isArray(x) ? `<li><b>${x[0]}</b>${x[1] ? `<span>${x[1]}</span>` : ""}</li>` : `<li><span>${x}</span></li>`).join("")}</ol>`;
  const secn = (id, h, body) => body ? `<section class="lr-sec" id="lr-${id}"><h2>${h}</h2>${body}</section>` : "";
  const G3 = [["bt", "Bhutan"], ["sa", "South Asia"], ["int", "International"]];
  const num = x => { const r = x >= 100 ? Math.round(x) : x >= 10 ? Math.round(x * 10) / 10 : Math.round(x * 100) / 100; return String(r); };
  function doses(l) {
    if (!l.dose) return ""; const kid = l.dose.some(d => d.kg);
    return secn("dose", "Doses", `${kid ? `<label class="lr-kg">Child's weight <input type="number" inputmode="decimal" min="1" max="60" step="0.5" value="15" data-kg> kg</label>` : ""}<div class="lr-doses">${l.dose.map((d, i) => `<div class="lr-dose"><h3>${d.d}</h3>${d.a ? `<p><i>Adult</i>${d.a}</p>` : ""}${d.kg || d.c ? `<p><i>Child</i>${d.c || ""}${d.kg ? `<strong data-d="${i}"></strong>` : ""}</p>` : ""}${d.how ? `<p class="how">${d.how}</p>` : ""}${d.no ? `<p class="no"><b>Do not give:</b> ${d.no}</p>` : ""}${d.bt ? `<p class="stk">${d.bt}</p>` : ""}</div>`).join("")}</div>`);
  }
  function calcKg(v, l) {
    const i = v.querySelector("[data-kg]"); if (!i) return; const run = () => { const w = parseFloat(i.value); v.querySelectorAll("[data-d]").forEach(el => { const k = l.dose[+el.dataset.d].kg; if (!(w >= 1 && w <= 60)) { el.textContent = "Enter a weight from 1 to 60 kg"; return; }
      el.innerHTML = [].concat(k).map(q => { const raw = w * q.per, x = q.max ? Math.min(raw, q.max) : raw, hi = q.to ? Math.min(w * q.to, q.max || 1e9) : 0; return `${q.n ? q.n + ": " : ""}${num(x)}${hi && hi > x ? "–" + num(hi) : ""} ${q.u}${q.max && raw >= q.max ? " (maximum)" : ""}${q.mgml ? ` = ${num(x / q.mgml)}${hi && hi > x ? "–" + num(hi / q.mgml) : ""} mL of ${q.mgml} ${q.u.split(" ")[0]}/mL` : ""} <small>${num(w)} × ${q.per}${q.to ? "–" + q.to : ""} ${q.u}/kg</small>`; }).join("<br>"); }); }; i.oninput = run; run();
  }
  function screen(v, l) {   // the live ECG with its controls
    const box = v.querySelector("[data-live]"); if (!box) return; const e = l.ecg, base = Object.assign({ label: "Live ECG: " + l.t }, e), S = keep(CDG_LIVE.live(box, base));
    const fz = v.querySelector("[data-fz]"), vw = v.querySelectorAll("[data-vw]"), say = v.querySelector("[data-say]"), nm = v.querySelector("[data-norm]"); let tm = 0, T = [];
    S.onfreeze = f => { fz.textContent = f ? "Run" : "Freeze"; fz.setAttribute("aria-pressed", f); }; S.onfreeze(S.frozen); fz.onclick = () => S.freeze(!S.frozen);
    vw.forEach(b => b.onclick = () => { vw.forEach(k => { k.classList.toggle("on", k === b); k.setAttribute("aria-pressed", k === b); }); S.view(b.dataset.vw); });
    nm.onclick = () => { const on = nm.getAttribute("aria-pressed") !== "true"; T.forEach(clearTimeout); nm.setAttribute("aria-pressed", on); S.reset(on ? { spec: { k: "sinus", x: [] }, hr: 72, age: e.age, bp: "118/74", sp: 98, rr: 14 } : base); say.textContent = on ? "This is a normal ECG. Tap again to go back." : ""; };
    v.querySelectorAll("[data-act]").forEach(b => b.onclick = () => { const a = l.act[+b.dataset.act]; T.forEach(clearTimeout); T = []; if (nm.getAttribute("aria-pressed") === "true") nm.click(); v.querySelectorAll("[data-act]").forEach(k => k.classList.toggle("on", k === b)); if (a.from) S.reset(Object.assign({}, base, a.from)); else if (S.changed) S.reset(base); S.changed = 1; say.innerHTML = `<b>${a.b}</b> ${a.wait || ""}`; let t = 900;
      a.to.forEach(n => { T.push(setTimeout(() => S.change(Object.assign({ age: e.age, rr: e.rr }, n)), t)); if (n.say) T.push(setTimeout(() => { say.innerHTML = `<b>${a.b}</b> ${n.say}`; }, t + 700)); t += n.for || 4000; });
      T.push(setTimeout(() => { say.innerHTML = `<b>${a.b}</b> ${a.end}`; }, t)); });
    const rs = v.querySelector("[data-rs]"); if (rs) rs.onclick = () => { T.forEach(clearTimeout); T = []; S.changed = 0; v.querySelectorAll("[data-act]").forEach(k => k.classList.remove("on")); S.reset(base); say.textContent = ""; };
    keep({ stop() { T.forEach(clearTimeout); } });
  }
  function lesson(v, id) {
    const l = BY[id]; if (!l) { v.innerHTML = '<div class="lr"><p>This lesson was not found.</p><p><a href="#/learn">Interactive learning</a></p></div>'; return; }
    document.title = l.t + " · Interactive learning"; P[id] = P[id] || {}; P[id].s = 1; P._last = id; save();
    if (l.ecg) ["nobeat", "lad", "qt"].forEach(k => { if (l[k] !== undefined && l.ecg[k] === undefined) l.ecg[k] = l[k]; });
    const all = L[l.sec], ix = all.indexOf(l), nx = all[ix + 1], e = l.ecg, g = l.g || {}, mx = l.mx || {};
    v.innerHTML = `<div class="lr"><nav class="lr-back"><a href="#/learn">Interactive learning</a><a href="#/learn/${l.sec}">${nameOf(l.sec)}</a></nav><header class="lr-top"><h1>${esc(l.t)}</h1><p>${esc(l.see)}</p></header>
      ${e ? `<div class="lr-live"><div data-live></div><div class="sc-bar"><div class="lr-seg" role="group" aria-label="Screen"><button type="button" data-vw="paper" class="on" aria-pressed="true">12-lead</button><button type="button" data-vw="monitor" aria-pressed="false">Monitor</button></div><button type="button" class="lr-chip" data-fz>Freeze</button><button type="button" class="lr-chip" data-norm aria-pressed="false">Compare with normal</button><span class="lr-hint">Freeze, then drag on the paper to measure</span></div></div>` : ""}
      ${e && l.act ? `<div class="lr-act"><h2>Try the treatment</h2><div>${l.act.map((a, i) => `<button type="button" class="lr-btn" data-act="${i}">${a.b}</button>`).join("")}<button type="button" class="lr-chip" data-rs>Start again</button></div></div>` : ""}<p class="lr-say" data-say aria-live="polite"></p>
      ${l.media ? `<div class="lr-media">${l.media.map((m, i) => `<figure data-m="${i}">${m.h2 ? `<h2>${m.h2}</h2>` : ""}<div></div></figure>`).join("")}</div>` : ""}${l.gas && window.CDG_GAS ? '<div data-slip></div>' : ""}
      ${secn("key", "How to spot it", l.key ? ol(l.key) : "")}
      ${l.rd ? secn("read", "The reading", `<div class="lr-read">${l.rd.map(r => `<div${r[2] ? ' class="ab"' : ""}><b>${r[0]}</b><span>${r[1]}</span></div>`).join("")}</div>${e && !e.nobeat ? `<div class="lr-beats">${(l.beat || ["II"]).map(b => `<canvas data-beat="${b}" role="img" aria-label="One beat in lead ${b}, enlarged"></canvas>`).join("")}</div>` : ""}`) : ""}
      ${l.why ? secn("why", e ? "What the heart is doing" : "Why it looks like this", `${e && e.lad !== 0 && !e.nobeat ? '<canvas class="lr-lad" data-lad role="img" aria-label="Rhythm strip with a ladder diagram: atria, AV node, ventricles"></canvas>' : ""}<p>${l.why}</p>`) : ""}
      ${secn("cause", "Causes", li(l.cause))}
      ${mx.first || mx.a ? secn("mx", "What to do", (mx.first ? `<h3>First minutes</h3>${ol(mx.first)}` : "") + (mx.a || []).map(x => `<h3>${x[0]}</h3>${ol(x[1])}`).join("") + (mx.after ? `<h3>Afterwards</h3>${li(mx.after)}` : "")) : ""}
      ${doses(l)}
      ${g.bt || g.sa || g.int ? secn("guide", "What the guidelines say", `<dl class="lr-g">${G3.filter(k => g[k[0]]).map(k => `<dt>${k[1]}</dt><dd>${g[k[0]]}</dd>`).join("")}</dl>`) : ""}
      ${l.trap ? secn("trap", "Do not be fooled", `<dl class="lr-g">${l.trap.map(t => `<dt>${t[2] && BY[t[2]] ? `<a href="${link(BY[t[2]])}">${t[0]}</a>` : t[0]}</dt><dd>${t[1]}</dd>`).join("")}</dl>`) : ""}
      ${l.q ? secn("q", "Check yourself", `<div data-quiz></div>`) : ""}
      ${l.ch && l.ch.length ? secn("more", "Read the full chapter", `<p class="lr-ch">${l.ch.map(c => `<a class="lr-btn" href="#/d/${c[0]}">${esc(c[1])}</a>`).join("")}</p>`) : ""}
      ${l.src ? `<details class="lr-src"><summary>Sources</summary>${li(l.src.map(s => s[1] ? `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>` : esc(s[0])))}${e ? "<p>The ECG is a simulation drawn from measured normal values and the published criteria for this pattern. It is not a recording of a patient.</p>" : ""}</details>` : ""}
      ${nx ? `<a class="lr-cont" href="${link(nx)}"><small>Next</small><b>${esc(nx.t)}</b><span>${esc(nx.grp)}</span></a>` : ""}</div>`;
    screen(v, l); v.querySelectorAll("[data-beat]").forEach(c => CDG_LIVE.closeup(c, e, c.dataset.beat, l.ghost !== 0)); const ld = v.querySelector("[data-lad]"); if (ld) CDG_LIVE.ladder(ld, e);
    v.querySelectorAll("[data-m]").forEach(f => { const m = l.media[+f.dataset.m]; keep((m.vid ? CDG_SCAN.clip : CDG_SCAN.film)(f.lastElementChild, m)); });
    const sl = v.querySelector("[data-slip]"); if (sl) keep(CDG_GAS.slip(sl, l)); calcKg(v, l); const qz = v.querySelector("[data-quiz]"); if (qz) quiz(qz, l.q, r => { P[id].q = r; save(); });
  }

  /* ---------- questions ---------- */
  function quiz(el, Q, done) {
    let right = 0, n = 0; el.innerHTML = Q.map((q, i) => `<div class="lr-q" data-q="${i}"><p><b>${i + 1}.</b> ${q.q}</p><div>${order(q.o.length, i + q.q.length).map(k => `<button type="button" data-o="${k}">${q.o[k]}</button>`).join("")}</div><p class="lr-ans" hidden></p></div>`).join("");
    el.onclick = e => { const b = e.target.closest("[data-o]"); if (!b) return; const w = b.closest("[data-q]"), q = Q[+w.dataset.q]; if (w.dataset.d) return; w.dataset.d = 1; n++; const ok = +b.dataset.o === 0; if (ok) right++; w.querySelectorAll("[data-o]").forEach(k => { k.disabled = true; if (+k.dataset.o === 0) k.classList.add("ok"); else if (k === b) k.classList.add("no"); }); const a = w.querySelector(".lr-ans"); a.hidden = false; a.innerHTML = `<b>${ok ? "Correct." : "Not this one."}</b> ${q.w}`; if (n === Q.length) done([right, n]); };
  }
  const order = (n, s) => { const a = [...Array(n).keys()]; let x = s * 7919 + 13; for (let i = n - 1; i > 0; i--) { x = (x * 1103515245 + 12345) % 2147483648; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };   // the first option in the data is the right one

  /* ---------- test: a live picture, four answers ---------- */
  function test(v) {
    document.title = "Test yourself · Interactive learning"; const pool = Object.values(BY).filter(l => l.dis && (l.ecg || l.media || l.gas)); let k = 0, right = 0; const set = pool.map(l => [Math.random(), l]).sort((a, b) => a[0] - b[0]).slice(0, 10).map(x => x[1]);
    const next = () => { clean(); if (k >= set.length) { v.innerHTML = `<div class="lr"><nav class="lr-back"><a href="#/learn">Interactive learning</a></nav><header class="lr-top"><h1>${right} of ${set.length} correct</h1><p>${right >= 9 ? "Excellent reading." : right >= 6 ? "Good. Look again at the ones you missed." : "Open the lessons you missed, then try again."}</p></header><div class="lr-rows">${set.map(l => `<a class="lr-row" href="${link(l)}"><span class="lr-tx"><b>${esc(l.t)}</b><small>${nameOf(l.sec)}</small></span><span class="lr-ok${l._r ? "" : " x"}">${l._r ? "Correct" : "Missed"}</span></a>`).join("")}</div><p><button type="button" class="lr-btn pri" data-again>Another ten</button></p></div>`; v.querySelector("[data-again]").onclick = () => { test(v); scrollTo(0, 0); }; return; }
      const l = set[k], op = [l.t].concat(l.dis.map(d => BY[d] ? BY[d].t : d)).slice(0, 4), m = l.media && (l.media.find(x => !x.tell) || l.media[0]);
      v.innerHTML = `<div class="lr"><nav class="lr-back"><a href="#/learn">Interactive learning</a><span>${k + 1} of ${set.length}</span></nav><header class="lr-top"><h1>What is this?</h1><p>${esc(l.tease || "Read it step by step, then choose.")}</p></header><div class="lr-live" data-pic></div><div class="lr-q big"><div>${order(op.length, Math.floor(Math.random() * 999)).map(i => `<button type="button" data-o="${i}">${esc(op[i])}</button>`).join("")}</div><div class="lr-ans" hidden></div></div></div>`;
      const pc = v.querySelector("[data-pic]"); if (l.ecg) keep(CDG_LIVE.live(pc, Object.assign({}, l.ecg, { mode: "paper", label: "Live ECG to read" }))); else if (l.media) keep((m.vid ? CDG_SCAN.clip : CDG_SCAN.film)(pc, Object.assign({}, m, { cap: "", pts: null, alt: "Scan to read", note: "" }))); else keep(CDG_GAS.slip(pc, l, true));
      v.querySelectorAll("[data-o]").forEach(b => b.onclick = () => { const ok = +b.dataset.o === 0; l._r = ok; if (ok) right++; v.querySelectorAll("[data-o]").forEach(q => { q.disabled = true; if (+q.dataset.o === 0) q.classList.add("ok"); else if (q === b) q.classList.add("no"); }); const a = v.querySelector(".lr-ans"); a.hidden = false; a.innerHTML = `<p><b>${ok ? "Correct." : "It is " + esc(l.t) + "."}</b> ${esc(l.see)}</p><p><button type="button" class="lr-btn pri" data-nx>${k + 1 < set.length ? "Next" : "See the result"}</button> <a class="lr-btn" href="${link(l)}">Open the lesson</a></p>`; k++; a.querySelector("[data-nx]").onclick = () => { next(); scrollTo(0, 0); }; }); };
    next();
  }
  function render(v, a, b) { clean(); if (a === "test") test(v); else if (a && b) lesson(v, decodeURIComponent(b)); else if (a && L[a] && L[a].length) list(v, a); else hub(v); }
  window.CDG_LEARN = { add, render, by: BY, lists: L, clean };
})();
