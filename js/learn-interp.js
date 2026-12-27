/* Interactive learning, part 7: whole-report interpreters (26 Dec 2026).
   Enter a full report, get one combined reading. Normal ranges and meanings come from the lab test pages, so both always agree.
   Modules are data plus a `run` function, built from _work/learn/lab/interp/<id>.js into js/learn-tests-11.js. Ages are in days. */
(function () {
  "use strict";
  const LN = window.CDG_LEARN, T = window.CDG_TESTS, { by: BY, P, save, esc, link } = LN, Y = 365.25, UNIT = { d: 1, w: 7, m: Y / 12, y: Y };
  const MOD = {}; let NAMES = [];
  const num = x => { const n = +x; return !isFinite(n) ? "" : Math.abs(n) >= 1000 ? Math.round(n).toLocaleString("en-US") : String(+n.toPrecision(4)); };
  const li = a => a && a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>` : "";
  const units = q => [[q.u, 1]].concat(q.alt || []);
  // a field takes its ranges and bands from a test page; a field of its own may carry r and z
  const src = q => { if (q.q && BY[q.q[0]] && BY[q.q[0]].lt) { const s = BY[q.q[0]].lt.find(x => x.n === q.q[1]); if (s) return s; } return q; };

  /* one reading: what a module's run() may ask */
  function ctx(m, S) {
    const w = { age: S.age, u: S.u, s: S.s, p: S.s === "f" ? S.p : 0 }, F = {}; m.f.forEach(q => { F[q.k] = q; });
    const h = {
      w, days: S.age * UNIT[S.u], y: S.age * UNIT[S.u] / Y, sex: S.s, preg: w.p, f: num,
      v: k => typeof S.val[k] === "number" ? S.val[k] : NaN, has: (...k) => k.every(x => isFinite(h.v(x))), on: k => S.val[k] === true, sel: k => S.val[k] || "",
      r: k => T.best(src(F[k]).r, w) || null, band: k => { const z = T.best(src(F[k]).z, w); return z && h.has(k) ? T.band(z.b, h.v(k)) : null; },
      st: k => { if (!h.has(k)) return ""; const r = h.r(k), x = h.v(k); return !r ? "?" : r.lo != null && x < r.lo ? "low" : r.hi != null && x > r.hi ? "high" : "ok"; },
      low: k => h.st(k) === "low", high: k => h.st(k) === "high", ok: k => h.st(k) === "ok"
    };
    return h;
  }
  const blank = m => ({ age: m.age ? m.age[0] : 35, u: m.age ? m.age[1] : "y", s: "f", p: 0, val: {} });
  function read(m, S) {
    const h = ctx(m, S), given = m.f.filter(q => !q.yn && !q.sel && h.has(q.k)); if (!given.length && !m.f.some(q => q.sel && h.sel(q.k))) return null;
    const o = m.run(h) || {}; ["danger", "dx", "work", "next", "odd"].forEach(k => { o[k] = (o[k] || []).filter(Boolean); });
    o.vals = given.map(q => { const r = h.r(q.k), b = h.band(q.k), st = h.st(q.k); return { q, x: h.v(q.k), r, b, st, tone: b ? b[4] : st === "low" || st === "high" ? "w" : "n" }; }); return o;
  }

  const TONE = { d: "Danger", b: "Important", w: "Mild", n: "No clear fault" };
  function answer(o) {
    if (!o) return '<p class="lr-hint">Type the values you have. One is enough to start; each further value makes the reading sharper.</p>';
    const s = o.sum || ["n", "Nothing abnormal in these values", ""], ch = c => c ? ` <a href="#/d/${c}">Open the chapter</a>` : "";
    return `<div class="lt-say ${s[0]}"><b class="lt-tag">${s[1]}</b>${s[2] ? `<p>${s[2]}</p>` : ""}</div>
      ${o.danger.length ? `<div class="li-dan"><h3>Act now</h3>${o.danger.map(d => `<p><b>${d[0]}</b> ${d[1]}</p>`).join("")}</div>` : ""}
      ${o.dx.length ? `<h3>What fits, most likely first</h3><ol class="lr-steps li-dx">${o.dx.map(d => `<li><b>${d[0]}</b><span>${d[1]}</span> ${d[2] ? `<span><b>Confirm:</b> ${d[2]}${ch(d[3])}</span>` : ch(d[3]) ? `<span>${ch(d[3])}</span>` : ""}</li>`).join("")}</ol>` : ""}
      ${o.odd.length ? `<h3>Look again at this</h3>${li(o.odd)}` : ""}
      ${o.next.length ? `<h3>Next steps</h3>${li(o.next)}` : ""}
      ${o.work.length ? `<h3>Calculated from your values</h3><div class="lr-tab lt-stack2"><table><thead><tr><th scope="col">Index</th><th scope="col">Result</th><th scope="col">What it says</th></tr></thead><tbody>${o.work.map(w => `<tr><th scope="row">${w[0]}</th><td data-h="Result"><b>${w[1]}</b></td><td data-h="What it says">${w[2]}</td></tr>`).join("")}</tbody></table></div>` : ""}
      ${o.vals.length ? `<details class="li-each"${o.dx.length ? "" : " open"}><summary>Each value on its own</summary>${o.vals.map(v => `<div class="li-v ${v.tone}"><b>${v.q.n} ${num(v.x)} ${v.q.u}${v.b ? ": " + v.b[1] : v.st === "low" ? ": Low" : v.st === "high" ? ": High" : v.st === "ok" ? ": Normal" : ""}</b><small>${v.r ? "Normal " + T.span(v.r) + " " + v.q.u + ", " + v.r.src : "No reliable range found for this person"}</small>${v.b && v.b[2] && v.b[4] !== "n" ? `<p>${v.b[2]}</p>` : ""}${v.q.q && BY[v.q.q[0]] ? `<a href="${link(BY[v.q.q[0]])}">${esc(BY[v.q.q[0]].t)}</a>` : ""}</div>`).join("")}</details>` : ""}`;
  }

  function form(m, S) {
    const G = []; m.f.forEach(q => { const n = q.g || "Results"; let g = G.find(x => x[0] === n); if (!g) G.push(g = [n, []]); g[1].push(q); });
    return `<div class="lt-form li-who"><label>Age<span><input type="number" inputmode="decimal" min="0" data-age><select data-au aria-label="Unit of age"><option value="d">days</option><option value="w">weeks</option><option value="m">months</option><option value="y">years</option></select></span></label>
      <div class="lt-f"><span class="lt-l">Sex</span><div class="lr-seg" role="group" aria-label="Sex"><button type="button" data-s="f">Female</button><button type="button" data-s="m">Male</button></div></div>
      <label data-pw>Pregnant<select data-p><option value="0">No</option><option value="1">1st trimester</option><option value="2">2nd trimester</option><option value="3">3rd trimester</option></select></label></div>
      ${G.map(g => `<fieldset class="li-g"><legend>${g[0]}</legend><div class="li-in">${g[1].map(q => q.yn ? `<label class="li-yn"><input type="checkbox" data-k="${q.k}"><span>${q.n}</span></label>` : q.sel ? `<label class="li-sel"><span>${q.n}</span><select data-k="${q.k}"><option value="">Not known</option>${q.sel.map(o => `<option value="${o[0]}">${o[1]}</option>`).join("")}</select></label>` : `<label><span>${q.n}</span><span class="li-num"><input type="number" inputmode="decimal" step="any" min="0" data-k="${q.k}">${q.alt ? `<select data-un="${q.k}" aria-label="Unit of ${esc(q.n.replace(/<[^>]+>/g, ""))}">${units(q).map((u, i) => `<option value="${i}">${u[0]}</option>`).join("")}</select>` : `<i>${q.u}</i>`}</span></label>`).join("")}</div></fieldset>`).join("")}
      <p class="li-bar"><button type="button" class="lr-chip" data-clear>Clear all</button></p>`;
  }

  const ageOf = c => `${c.age[0]} ${{ d: "day", w: "week", m: "month", y: "year" }[c.age[1]]}${c.age[0] === 1 ? "" : "s"}`;
  const caseWho = c => `${c.age[1] === "y" && c.age[0] >= 18 ? (c.s === "m" ? "Man" : "Woman") : c.s === "m" ? "Boy" : "Girl"}, ${ageOf(c)}${c.p ? ", pregnant" : ""}`;
  // a published case as a printed report, with flags from the same ranges the reading uses
  function report(m, c) {
    const h = ctx(m, { age: c.age[0], u: c.age[1], s: c.s, p: c.p || 0, val: c.val }), rows = []; let g = "";
    m.f.filter(q => !q.yn && !q.sel && h.has(q.k)).forEach(q => { const n = (q.g || "Results"), r = h.r(q.k), b = h.band(q.k), st = h.st(q.k), k = st === "low" ? "L" : st === "high" ? "H" : ""; if (n !== g) rows.push([g = n]); rows.push([q.n, num(h.v(q.k)), q.u, r ? T.span(r) : "", b && b[4] === "d" ? k + k : k]); });
    const seen = m.f.filter(q => q.yn ? h.on(q.k) : q.sel && h.sel(q.k)).map(q => q.yn ? q.n : `${q.n}: ${(q.sel.find(o => o[0] === h.sel(q.k)) || [, ""])[1]}`);
    return T.slip({ who: caseWho(c), rows }) + (seen.length ? `<p class="lt-note">Also known: ${seen.join(", ")}.</p>` : "");
  }
  const said = c => `<p><b>${c.dx}</b></p><p>${c.how}</p>${c.w ? `<p><b>Why not the others:</b> ${c.w}</p>` : ""}${c.lesson ? `<p><b>Lesson:</b> ${c.lesson}</p>` : ""}<p class="lt-note">${c.src[1] ? `<a href="${esc(c.src[1])}" target="_blank" rel="noopener">${esc(c.src[0])}</a>` : esc(c.src[0])}${c.conv ? ". " + c.conv : ""}</p>`;
  const caseBox = (m, c, i) => `<article class="lt-case" data-c="${i}"><h3>${caseWho(c)}</h3><p>${c.story}</p><div class="gs-two"><div>${report(m, c)}</div><div class="lr-q">${c.o ? `<p><b>${c.ask}</b></p><div>${LN.order(c.o.length, i * 7 + c.ask.length).map(k => `<button type="button" data-o="${k}">${c.o[k]}</button>`).join("")}</div>` : `<p><button type="button" class="lr-chip" data-show aria-expanded="false">Show what it was</button></p>`}<div class="lr-ans" hidden></div></div></div></article>`;
  const real = () => NAMES.map(n => MOD[n.id]).filter(Boolean).flatMap(m => m.cs.map((c, i) => ({ id: `x:${m.id}:${i}`, m, c }))).filter(x => x.c.o);
  function page(v, id) {
    const m = MOD[id]; if (!m) { v.innerHTML = '<div class="lr"><p>This interpreter was not found.</p><p><a href="#/learn/lab">Lab tests</a></p></div>'; return; }
    document.title = m.t + " · Lab tests"; let S = blank(m), un = {}; P[id] = P[id] || {}; P[id].s = 1; save();
    v.innerHTML = `<div class="lr lt li"><nav class="lr-back"><a href="#/learn">Interactive learning</a><a href="#/learn/lab">Lab tests</a></nav><header class="lr-top"><h1>${esc(m.t)}</h1><p>${esc(m.see)}</p></header>
      <div class="li-two"><section class="lt-rd" aria-label="Your report" data-form>${form(m, S)}</section><section class="li-out" aria-live="polite" data-out></section></div>
      <button type="button" class="li-jump" data-jump hidden></button>
      ${m.how ? `<section class="lr-sec"><h2>How it reasons</h2><ol class="lr-steps">${m.how.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join("")}</ol></section>` : ""}
      <section class="lr-sec" data-cases><h2>Real cases</h2><p>Published patients, with the values printed in the report. Read the report, decide, then see what it was and how the interpreter reads it.</p>${m.cs.map((c, i) => caseBox(m, c, i)).join("")}</section>
      <section class="lr-sec"><h2>Limits</h2><p>${m.limit || "This reads numbers, not the patient. It cannot see the examination, the drugs or the trend."} Decide with the patient in front of you, repeat a result that does not fit, and follow your national guideline.</p></section>
      ${(m.rel || []).some(r => BY[r]) || (m.ch || []).length ? `<section class="lr-sec"><h2>Read next</h2><p class="lr-ch">${(m.rel || []).filter(r => BY[r]).map(r => `<a class="lr-btn" href="${link(BY[r])}">${esc(BY[r].t)}</a>`).join("")}${(m.ch || []).map(c => `<a class="lr-btn" href="#/d/${c[0]}">${esc(c[1])}</a>`).join("")}</p></section>` : ""}
      <details class="lr-src"><summary>Sources</summary>${li(m.src.map(s => s[1] ? `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>` : esc(s[0])))}</details></div>`;
    const F = v.querySelector("[data-form]"), out = v.querySelector("[data-out]"), jump = v.querySelector("[data-jump]"), $ = s => F.querySelector(s);
    const draw = () => {
      F.querySelectorAll("[data-s]").forEach(b => { const on = b.dataset.s === S.s; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      const y = S.age * UNIT[S.u] / Y, can = S.s === "f" && y >= 12 && y < 55; $("[data-pw]").hidden = !can; if (!can) S.p = 0; $("[data-p]").value = S.p; const o = read(m, S); out.innerHTML = answer(o); jump.hidden = !o; if (o) { const s = o.sum || ["n", "Nothing abnormal"]; jump.className = "li-jump " + s[0]; jump.innerHTML = `<b>${s[1]}</b><span>See the reading</span>`; }
    };
    const fill = () => {
      $("[data-age]").value = S.age; $("[data-au]").value = S.u;
      m.f.forEach(q => { const el = $(`[data-k="${q.k}"]`), x = S.val[q.k]; if (q.yn) el.checked = x === true; else if (q.sel) el.value = x || ""; else el.value = x == null ? "" : +(x * units(q)[un[q.k] || 0][1]).toPrecision(6); }); draw();
    };
    F.addEventListener("input", e => {
      const t = e.target, k = t.dataset.k; if (t.dataset.age != null) { const a = parseFloat(t.value); S.age = a >= 0 ? Math.min(a, 45000) : 0; } else if (t.dataset.au != null) S.u = t.value; else if (t.dataset.p != null) S.p = +t.value;
      else if (t.dataset.un) { un[t.dataset.un] = +t.value; return fill(); }
      else if (k) { const q = m.f.find(x => x.k === k); if (q.yn) S.val[k] = t.checked; else if (q.sel) S.val[k] = t.value; else { const x = parseFloat(t.value); if (x >= 0) S.val[k] = x / units(q)[un[k] || 0][1]; else delete S.val[k]; } } draw();
    });
    F.addEventListener("click", e => { const b = e.target.closest("[data-s],[data-clear]"); if (!b) return; if (b.dataset.s) { S.s = b.dataset.s; draw(); } else { const w = S; S = blank(m); S.age = w.age; S.u = w.u; S.s = w.s; S.p = w.p; fill(); } });
    v.querySelector("[data-cases]").addEventListener("click", e => {
      const b = e.target.closest("[data-load],[data-show],[data-o]"); if (!b || b.disabled) return;
      if (b.dataset.load) { const c = m.cs[+b.dataset.load]; S = { age: c.age[0], u: c.age[1], s: c.s, p: c.p || 0, val: Object.assign({}, c.val) }; un = {}; F.querySelectorAll("[data-un]").forEach(s => { s.value = 0; }); fill(); F.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }); }
      else { const w = b.closest("article"), i = +w.dataset.c, a = w.querySelector(".lr-ans"), ok = b.dataset.o === "0"; w.querySelectorAll("[data-o]").forEach(k => { k.disabled = true; if (k.dataset.o === "0") k.classList.add("ok"); else if (k === b) k.classList.add("no"); }); if (!b.dataset.o) b.hidden = true; a.hidden = false; a.innerHTML = `${b.dataset.o ? `<p><b>${ok ? "Correct." : "Not this one."}</b></p>` : ""}${said(m.cs[i])}<p><button type="button" class="lr-btn" data-load="${i}">See how the interpreter reads it</button></p>`; }
    });
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth"; jump.onclick = () => out.scrollIntoView({ behavior: calm, block: "start" });
    fill();
  }
  // the module and every test page it reads from must be loaded first
  function open(v, id) { const n = NAMES.find(x => x.id === id); if (!n) return page(v, id); const ns = [...new Set((n.uses || []).map(u => BY[u]).filter(l => l && l.stub).map(l => l.n))]; T.need(v, MOD[id] ? ns : ns.concat(11), () => page(v, id)); }
  const cards = () => NAMES.length ? `<section class="lr-grp"><h2>Read a whole report</h2><div class="lt-list">${NAMES.map(n => `<a href="#/learn/lab/${n.id}" data-s="${esc([n.t, n.see].concat(n.also || []).join(" ").toLowerCase())}"><b>${esc(n.t)}</b><small>${esc(n.see)}</small></a>`).join("")}</div></section>` : "";
  window.CDG_INTERP = { add: a => a.forEach(m => { MOD[m.id] = m; }), names: a => { NAMES = a; }, list: () => NAMES, is: id => NAMES.some(n => n.id === id), open, cards, mods: MOD, read, page, real, report, said };
})();
