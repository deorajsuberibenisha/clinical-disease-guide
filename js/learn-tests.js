/* Interactive learning, part 6: laboratory tests (26 Dec 2026).
   A test page is a lesson with `lt`: quantities with ranges by age and sex, bands with meaning, causes with their mechanism, disease patterns and report slips.
   Pages are data in js/learn-tests-*.js, written with CDG_LEARN.add("lab", [ … ]). Ages are in days. */
(function () {
  "use strict";
  const LN = window.CDG_LEARN, { by: BY, lists: L, P, save, esc, link, nameOf } = LN;
  const Y = 365.25, M = Y / 12, UNIT = { d: 1, w: 7, m: M, y: Y };
  const who = { age: 35, u: "y", s: "f", p: 0 }, kept = { ...who };   // the person chosen last, kept while the reader moves between tests
  const days = w => w.age * UNIT[w.u];
  const fits = (r, w) => { const d = days(w), a = r.a || [0, null]; return d >= (a[0] || 0) && (a[1] == null || d < a[1]) && (!r.s || r.s === w.s) && (r.p ? !!w.p && (r.p === 1 || r.p === w.p) : true); };
  // pregnancy rows come first when they fit; a row without `p` serves everyone
  const best = (rows, w) => { const f = (rows || []).filter(r => fits(r, w)); return (w.p && (f.find(r => r.p === w.p) || f.find(r => r.p))) || f.find(r => !r.p); };   // the exact trimester first
  const f = x => { const n = +x; if (!isFinite(n)) return ""; const s = Math.abs(n) >= 1000 ? Math.round(n).toLocaleString("en-US") : String(+n.toPrecision(4)); return s; };
  const tick = v => { const a = +v.toPrecision(3); return f(Math.abs(a - v) <= Math.abs(v) * .0006 ? a : v); };   // 0.5201 is written 0.52
  const span = r => r.lo == null ? "under " + f(r.hi) : r.hi == null ? f(r.lo) + " or more" : `${f(r.lo)}–${f(r.hi)}`;
  const band = (b, x) => b.find(k => k[0] == null || x < k[0]);   // [upper limit (not included), name, meaning, next step, tone]
  const mean = b => b.replace(/^\s+|\s+$/g, "");
  const li = a => a && a.length ? `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>` : "", ol = a => `<ol class="lr-steps">${a.map(x => Array.isArray(x) ? `<li><b>${x[0]}</b>${x[1] ? `<span>${x[1]}</span>` : ""}</li>` : `<li><span>${x}</span></li>`).join("")}</ol>`;
  const sec = (id, h, body) => body ? `<section class="lr-sec" id="lt-${id}"><h2>${h}</h2>${body}</section>` : "";
  const para = p => [].concat(p || []).map(x => `<p>${x}</p>`).join("");
  const table = (head, rows, cls) => `<div class="lr-tab${cls ? " " + cls : ""}"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td data-h="${esc(head[i])}">${c == null ? "" : c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const dis = c => c[3] ? `<a href="#/d/${c[3]}">${c[0]}</a>` : c[0];

  /* ---------- the reader: a number, a person, an answer. The marker can be dragged and every range can be tapped ---------- */
  function reader(el, l) {
    let k = 0, dom = null; const T = l.lt, any = t => T.some(q => (q.r || []).concat(q.z || []).some(r => r[t])), uses = any("s"), preg = any("p");
    if (!T.length) return;
    const val = T.map(q => q.v0 != null ? q.v0 : ""), un = T.map(() => 0);
    el.innerHTML = `<div class="lt-rd lt5-rd">${T.length > 1 ? `<div class="lt-qs" role="group" aria-label="Which result">${T.map((q, i) => `<button type="button" class="lr-chip" data-q="${i}">${q.n}</button>`).join("")}</div>` : ""}
      <div class="lt5-in"><label class="lt5-val"><span data-n></span><span><input type="number" inputmode="decimal" step="any" data-val><select data-u aria-label="Unit"></select></span></label>
      <div class="lt5-who"><label>Age<span><input type="number" inputmode="decimal" min="0" data-age><select data-au aria-label="Unit of age"><option value="d">days</option><option value="w">weeks</option><option value="m">months</option><option value="y">years</option></select></span></label>
      ${uses || preg ? `<div class="lt-f"><span class="lt-l">Sex</span><div class="lr-seg" role="group" aria-label="Sex"><button type="button" data-s="f">Female</button><button type="button" data-s="m">Male</button></div></div>` : ""}
      ${preg ? '<label data-pw>Pregnant<select data-p><option value="0">No</option><option value="1">1st trimester</option><option value="2">2nd trimester</option><option value="3">3rd trimester</option></select></label>' : ""}</div></div>
      <div data-bar></div><div data-say aria-live="polite"></div><div data-lad></div></div>`;
    const $ = s => el.querySelector(s), age = $("[data-age]"), au = $("[data-au]"), vi = $("[data-val]"), us = $("[data-u]"), ps = $("[data-p]");
    age.value = who.age; au.value = who.u; if (ps) ps.value = who.p;
    const units = q => [[q.u, 1]].concat(q.alt || []), U = () => units(T[k])[un[k]], has = () => val[k] !== "" && isFinite(val[k]) && val[k] >= 0;
    const now = () => ({ q: T[k], r: best(T[k].r, who), z: best(T[k].z, who) }), put = () => { vi.value = val[k] === "" ? "" : +(val[k] * U()[1]).toPrecision(4); };
    const bands = (r, z) => z ? z.b : r ? [r.lo != null && [r.lo, "Low", "", "", "w"], r.hi != null && [r.hi * 1.000001, "Normal", "", "", "n"], [null, r.hi == null ? "Normal" : "High", "", "", r.hi == null ? "n" : "w"]].filter(Boolean) : [];
    // a test made for one sex sets that sex, and an age outside every range moves to the first one
    const rows = q => (q.r || []).concat(q.z || []), only = q => { const a = rows(q); return a.length && a.every(x => x.s && x.s === a[0].s) ? a[0].s : ""; };
    function pickQ(i) {
      k = i; Object.assign(who, kept); const q = T[i], a = rows(q), one = only(q); if (one) who.s = one; const sx = $(".lt-f"); if (sx) sx.hidden = !!one;
      const fits = x => !x.a || days(who) >= x.a[0] && (x.a[1] == null || days(who) < x.a[1]);
      if (a.length && !a.some(fits)) { const d = Math.min(...a.map(x => x.a[0])); who.u = d >= Y ? "y" : "d"; who.age = d >= Y ? Math.ceil(d / Y) : d; }
      age.value = who.age; au.value = who.u;
      el.querySelectorAll("[data-q]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.q === i)); $("[data-n]").innerHTML = "Result: " + q.n; us.innerHTML = units(q).map((u, j) => `<option value="${j}">${u[0]}</option>`).join(""); us.value = un[i]; put(); draw(); }
    // the scale depends on the person and the test, not on the result, so the marker moves and the colours stay
    function scale(r, z) {
      const pts = bands(r, z).map(b => b[0]).filter(v => v != null).concat(r ? [r.lo, r.hi].filter(v => v != null) : []); if (!pts.length) return null;
      const lo = Math.min(...pts), hi = Math.max(...pts), log = lo > 0 && hi / lo > 25, pad = (hi - lo) * .22 || hi * .4, a = log ? lo / 2.2 : Math.max(0, lo - pad), b = log ? hi * 2.2 : hi + pad;
      return { a, b, at: v => { const t = log ? (Math.log(Math.max(v, a)) - Math.log(a)) / (Math.log(b) - Math.log(a)) : (v - a) / (b - a); return Math.max(0, Math.min(100, t * 100)); }, inv: t => log ? Math.exp(Math.log(a) + t * (Math.log(b) - Math.log(a))) : a + t * (b - a) };
    }
    function draw() {
      el.querySelectorAll("[data-s]").forEach(b => { const on = b.dataset.s === who.s; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      const can = who.s === "f" && days(who) >= 12 * Y && days(who) < 55 * Y; if (ps) { $("[data-pw]").hidden = !can; if (!can) who.p = 0; ps.value = who.p; }
      const { q, r, z } = now(), c = U()[1], u = U()[0], B = bands(r, z); dom = scale(r, z);
      if (dom) {
        let from = dom.a, seg = "", last = -20; B.forEach(b => { if (b[0] != null && b[0] <= dom.a) return; const to = b[0] == null ? dom.b : Math.min(b[0], dom.b); if (to > from) seg += `<i class="${b[4] || "n"}" style="left:${dom.at(from)}%;width:${dom.at(to) - dom.at(from)}%"></i>`; from = to; });
        const ticks = [...new Set(B.map(b => b[0]).filter(v => v != null))].sort((p, m) => p - m).map(v => { const p = dom.at(v); if (p - last < 11) return ""; last = p; return `<span style="left:${p}%">${tick(v * c)}</span>`; }).join("");
        $("[data-bar]").innerHTML = `<div class="lt5-bar"><div class="lt-line">${seg}</div><b class="lt5-mk" data-mk></b><input type="range" min="0" max="1000" data-sl aria-label="Drag to change the result"></div><div class="lt-tk">${ticks}</div>`;
        $("[data-sl]").oninput = e => { val[k] = +dom.inv(e.target.value / 1000).toPrecision(3); put(); say(true); };
      } else $("[data-bar]").innerHTML = "";
      let lo = null; $("[data-lad]").innerHTML = B.length > 1 ? `<div class="lt5-lad"><h3>Every range. Tap one to try it</h3>${B.map((b, i) => { const t = lo == null ? "under " + tick(b[0] * c) : b[0] == null ? tick(lo * c) + " or more" : `${tick(lo * c)} to ${tick(b[0] * c)}`; lo = b[0]; return `<button type="button" data-b="${i}"><i class="${b[4] || "n"}"></i><span>${b[1]}</span><small>${t}</small></button>`; }).join("")}</div>` : "";
      say();
    }
    function say(drag) {
      const { r, z } = now(), c = U()[1], u = U()[0], B = bands(r, z), out = $("[data-say]"), mk = $("[data-mk]"), sl = $("[data-sl]");
      let h = ""; const ref = r ? `<p class="lt-ref">Normal for ${r.w.charAt(0).toLowerCase() + r.w.slice(1)}: <b>${span({ lo: r.lo == null ? null : r.lo * c, hi: r.hi == null ? null : r.hi * c })} ${u}</b><small>${r.src}</small></p>` : T[k].r && T[k].r.length ? '<p class="lt-ref">No reliable normal range was found for this age. Use the range printed by your laboratory.</p>' : "";
      if (mk) mk.hidden = !has();
      if (has()) {
        const x = val[k], b = B.length ? band(B, x) : null, st = r ? (r.lo != null && x < r.lo ? "Low" : r.hi != null && x > r.hi ? "High" : "Within the normal range") : "", tone = b && z && b[4] ? b[4] : st === "Low" || st === "High" ? "w" : "n";
        if (dom) { mk.style.left = dom.at(x) + "%"; if (!drag) sl.value = dom.at(x) * 10; sl.setAttribute("aria-valuetext", `${f(x * c)} ${u}${b ? ", " + mean(b[1]) : ""}`); }
        el.querySelectorAll("[data-b]").forEach(n => n.setAttribute("aria-pressed", B[+n.dataset.b] && b && B[+n.dataset.b][1] === b[1] && B[+n.dataset.b][0] === b[0]));
        h = `<div class="lt5-say ${tone}"><p class="lt5-num">${f(x * c)} <small>${u}</small></p><p class="lt5-ttl">${z && b ? b[1] : st}</p>${z && b && b[2] ? `<p>${mean(b[2])}</p>` : ""}${z && b && b[3] ? `<p class="lt5-nxt"><b>What to do</b>${b[3]}</p>` : ""}${z && b && b[4] === "n" && st && st !== "Within the normal range" ? `<p>${st} against the normal range below.</p>` : ""}</div>`;
      } else { el.querySelectorAll("[data-b]").forEach(n => n.setAttribute("aria-pressed", false)); h = '<p class="lr-hint">Type a result, or tap a range below.</p>'; }
      out.innerHTML = h + ref;
    }
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-q],[data-s],[data-b]"); if (!b) return;
      if (b.dataset.q) pickQ(+b.dataset.q); else if (b.dataset.s) { kept.s = who.s = b.dataset.s; draw(); }
      else { const { r, z } = now(), B = bands(r, z), i = +b.dataset.b, a = i ? B[i - 1][0] : null, z2 = B[i][0]; val[k] = +(a == null ? z2 * .7 : z2 == null ? a * 1.25 : a > 0 && z2 / a > 5 ? Math.sqrt(a * z2) : (a + z2) / 2).toPrecision(3); put(); say(); }
    });
    age.oninput = () => { const a = parseFloat(age.value); kept.age = who.age = a >= 0 ? Math.min(a, 120 * Y) : 0; kept.u = who.u; draw(); }; au.onchange = () => { kept.u = who.u = au.value; kept.age = who.age; draw(); }; if (ps) ps.onchange = () => { kept.p = who.p = +ps.value; draw(); };
    vi.oninput = () => { const x = parseFloat(vi.value); val[k] = isFinite(x) ? x / U()[1] : ""; say(); };
    us.onchange = () => { un[k] = +us.value; put(); draw(); };
    pickQ(0);
  }

  /* ---------- the printed report ---------- */
  const flag = r => r[4] || "";   // rows: [test, result, unit, normal, "H" | "L" | "HH" | "LL" | "A"]
  function slip(c) {
    return `<div class="gs-slip lt-slip"><header><b>LABORATORY REPORT</b><br>${c.who}</header><table><thead><tr><th scope="col">Test</th><th scope="col">Result</th><th scope="col">Unit</th><th scope="col">Normal</th></tr></thead><tbody>${c.rows.map(r => r.length === 1 ? `<tr class="hd"><td colspan="4">${r[0]}</td></tr>` : `<tr${flag(r) ? ' class="ab"' : ""}><td>${r[0]}</td><td${String(r[1]).length > 14 ? ' class="tx"' : ""}>${r[1]}${flag(r) ? flag(r) === "A" ? ' <b role="img" aria-label="abnormal">!</b>' : ` <b>${flag(r)}</b>` : ""}</td><td>${r[2] || ""}</td><td>${r[3] || ""}</td></tr>`).join("")}</tbody></table></div>`;
  }
  function cases(el, l) {
    const N = l.cs.length, done = l.cs.map(() => ""); let at = 0;
    el.innerHTML = `${N > 1 ? `<div class="lt5-pg" role="group" aria-label="Choose a report">${l.cs.map((c, i) => `<button type="button" data-go="${i}" aria-label="Report ${i + 1}">${i + 1}</button>`).join("")}</div>` : ""}${l.cs.map((c, i) => `<article class="lt-case" data-c="${i}"><p class="lt5-st">${c.story}</p><div class="gs-two">${slip(c)}<div class="lr-q"><p><b>${c.q}</b></p><div>${LN.order(c.o.length, i * 7 + c.q.length).map(k => `<button type="button" data-o="${k}">${c.o[k]}</button>`).join("")}</div><div class="lr-ans" hidden></div></div></div></article>`).join("")}`;
    const show = i => { at = i; el.querySelectorAll("[data-c]").forEach((x, j) => { x.hidden = j !== i; }); el.querySelectorAll(".lt5-pg button").forEach((b, j) => { b.className = done[j]; b.setAttribute("aria-current", j === i); }); };
    el.onclick = e => {
      const g = e.target.closest("[data-go]"); if (g) { show(+g.dataset.go); if (g.dataset.nx) el.scrollIntoView({ block: "start" }); return; }
      const b = e.target.closest("[data-o]"); if (!b || b.disabled) return; const w = b.closest("[data-c]"), i = +w.dataset.c, c = l.cs[i], ok = +b.dataset.o === 0; done[i] = ok ? "ok" : "no";
      w.querySelectorAll("[data-o]").forEach(k => { k.disabled = true; if (+k.dataset.o === 0) k.classList.add("ok"); else if (k === b) k.classList.add("no"); });
      const a = w.querySelector(".lr-ans"); a.hidden = false; a.innerHTML = `<p><b>${ok ? "Correct." : "Not this one."}</b> ${c.w}</p>${c.st ? ol(c.st) : ""}${i + 1 < N ? `<button type="button" class="lr-btn" data-go="${i + 1}" data-nx="1">Next report</button>` : ""}`; show(at);
    };
    show(0);
  }
  /* ---------- cards to turn: say the answer, then look. Unknown cards come back at the end ---------- */
  function deck(el, all, o) {   // all: { k: kind, up, front, back, more }
    let q, n = 0; const start = () => { q = o.keep ? all.slice() : all.map(c => [Math.random(), c]).sort((a, b) => a[0] - b[0]).map(x => x[1]); n = 0; face(); };
    const face = () => { const d = q[0]; el.innerHTML = d ? `<div class="lt5-card"><p class="lt5-cnt">${n} of ${all.length} known</p>${d.k ? `<p class="lt5-dir${d.up == null ? " no" : d.up ? " up" : " dn"}">${d.k}</p>` : ""}<p class="lt5-clue">${d.front}</p><button type="button" class="lr-btn pri" data-turn>${o.ask}</button></div>` : `<div class="lt5-card"><p class="lt5-clue">You know all ${all.length}.</p><button type="button" class="lr-btn" data-again>Go through them again</button></div>`; };
    el.onclick = e => {
      const h = s => e.target.closest(s), d = q[0];
      if (h("[data-turn]")) { h("[data-turn]").outerHTML = `<div class="lt5-back"><p class="lt5-ans">${d.back}</p>${d.more ? `<p>${d.more}</p>` : ""}</div><div class="lt5-two"><button type="button" class="lr-btn" data-no>Show again later</button><button type="button" class="lr-btn pri" data-yes>I knew it</button></div>`; el.querySelector("[data-yes]").focus({ preventScroll: true }); }
      else if (h("[data-yes]")) { if (o.mark) o.mark(d, true); q.shift(); n++; face(); } else if (h("[data-no]")) { if (o.mark) o.mark(d, false); q.push(q.shift()); face(); } else if (h("[data-again]")) start();
    };
    start();
  }
  // a clue describes the patient or the result. Sentences that only give an order ("Repeat it.", "Use the microscope.") are left out
  const ORDER = /^(do not|don't|never|always|use|ask|look|check|repeat|compare|stop|treat|judge|interpret|take|give|send|test|read|think|think of|find|measure|count|see|see also|drug history|drug list|exclude|examine|refer|double|correct|wait|start|call|warm|confirm|feel|review|consider|search|trust|add|order|note|rely|keep|say|tell|try|watch|press|collect|spin|redo|avoid|report|look for|proof|a good sign|harmless|clinical diagnosis)\b/i;
  const clean = t => (t || "").split(/(?<=[.;?])\s+(?=[A-Z<0-9])/).filter(x => !ORDER.test(x.replace(/<[^>]+>/g, "").trim())).join(" ").trim();
  const clues = l => [[l.hi, l.hiT || "High", 1], [l.lo, l.loT || "Low", 0]].flatMap(([a, h, up]) => (a || []).map((c, i) => ({ id: `u:${l.id}:${up ? "h" : "l"}${i}`, l, c: [c[0], c[1], clean(c[2]), c[3]], k: h, up })).filter(x => x.c[2].replace(/<[^>]+>/g, "").trim().split(/\s+/).length > 4));
  const cards = (el, l) => deck(el, clues(l).map(x => ({ k: x.k, up: x.up, front: x.c[2], back: dis(x.c), more: x.c[1] })), { ask: "Show the cause" });

  /* ---------- normal values ---------- */
  // pregnancy rows come last, and trimesters with the same limits share one line
  const TR = ["", "first", "second", "third"];
  const tidy = R => { const out = R.filter(r => !r.p), G = []; R.filter(r => r.p).forEach(r => { const g = G.find(x => x.lo === r.lo && x.hi === r.hi && x.src === r.src); if (g) g.ps.push(r.p); else G.push(Object.assign({}, r, { ps: [r.p] })); }); return out.concat(G.map(g => g.ps.length > 1 ? Object.assign({}, g, { w: g.ps.length === 3 ? "Pregnant women, all trimesters" : `Pregnant women, ${g.ps.map(p => TR[p]).join(" and ")} trimester` }) : g)); };
  function normals(l) {
    return l.lt.filter(q => q.r && q.r.length).map(q => { const A = (q.alt || [])[0], h = ["Who", `Normal, ${q.u}`].concat(A ? [A[0]] : [], "Source"); return `${l.lt.length > 1 ? `<h3>${q.n}</h3>` : ""}${table(h, tidy(q.r).map(r => [r.w, `<b>${span(r)}</b>`].concat(A ? [span({ lo: r.lo == null ? null : r.lo * A[1], hi: r.hi == null ? null : r.hi * A[1] })] : [], r.src)), "lt-nv")}${q.note ? `<p class="lt-note">${q.note}</p>` : ""}`; }).join("");
  }
  const LEV = ["National referral hospital", "Regional referral hospitals", "40 to 60 bed hospitals", "20 bed hospitals", "10 bed hospitals", "Thromde health centres", "Primary health centres"];
  const where = b => { const a = b.lv ? b.lv.split("").map((c, i) => [LEV[i], c === "1"]) : null; return `${a ? `<p class="lr-hint">Where the Health Service Standard 2019 says this test should be offered</p><ul class="lt-lev">${a.map(x => `<li class="${x[1] ? "y" : ""}">${x[0]}<span>${x[1] ? "Yes" : "Refer"}</span></li>`).join("")}</ul>` : ""}${para(b.t)}`; };

  /* ---------- a test page: five short steps, one on the screen at a time ---------- */
  let whole = false; try { whole = localStorage.getItem("cdg-lab-whole") === "1"; } catch (e) {}
  const slug = g => "g-" + g.toLowerCase().replace(/[^a-z]+/g, "-");
  const fold = (h, body, open) => body ? `<details class="lt5-fold"${open ? " open" : ""}><summary>${h}</summary><div>${body}</div></details>` : "";
  const part = (h, body, cls) => body ? `<section class="lr-sec${cls ? " " + cls : ""}"><h2>${h}</h2>${body}</section>` : "";
  function page(v, l) {
    const id = l.id, all = L.lab, nx = all[all.indexOf(l) + 1], g = l.g || {}; document.title = l.t + " · Lab tests"; P[id] = P[id] || {}; P[id].s = 1; P._last = id; save();
    const H = l.hiT || "High", W = l.loT || "Low", hi = l.hi || [], lo = l.lo || [], two = hi.length && lo.length;
    const cause = (a, up) => `<div class="lt5-cs" data-side="${up ? "hi" : "lo"}"${two && !up ? " hidden" : ""}>${two ? "" : `<h3>${up ? H : W}</h3>`}${a.map((c, i) => `<article class="${up ? "up" : "dn"}"${i > 5 && a.length > 7 ? " data-more hidden" : ""}><h3>${dis(c)}</h3>${c[2] ? `<p>${c[2]}</p>` : ""}${c[1] ? `<p class="why"><b>Why:</b> ${c[1]}</p>` : ""}</article>`).join("")}${a.length > 7 ? `<button type="button" class="lr-btn lt5-mr" data-rest>Show ${a.length - 6} more</button>` : ""}</div>`;
    const first = (a, h, up) => a.length ? `<div class="${up ? "up" : "dn"}"><h3>${h}</h3><ul>${a.slice(0, 4).map(c => `<li>${c[0]}</li>`).join("")}</ul></div>` : "";
    const list2 = a => a ? `<dl class="lr-g">${a.map(x => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join("")}</dl>` : "";
    const nv = normals(l) + (l.nv ? para(l.nv) : ""), rel = (l.rel || []).filter(r => BY[r]);
    const S = [
      ["Read", (l.lt.length ? "<div data-reader></div>" : "") + (hi.length || lo.length ? part("What to think of first", `<div class="lt5-gl">${first(lo, W, 0)}${first(hi, H, 1)}</div>`) : "") + fold("Normal values for every age", nv, !l.lt.length)],
      ["Understand", part("What it measures", para(l.what) + (l.flow ? `<ol class="lt5-flow">${l.flow.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join("")}</ol>` : "")) + part("Read it step by step", l.key ? ol(l.key) : "")],
      ["Causes", (hi.length || lo.length ? part("Why it goes up or down", (two ? `<div class="lt5-ud" role="group" aria-label="High or low"><button type="button" data-ud="hi" aria-pressed="true">${H}</button><button type="button" data-ud="lo" aria-pressed="false">${W}</button></div>` : "") + (hi.length ? cause(hi, 1) : "") + (lo.length ? cause(lo, 0) : "")) : "") + part("Compare the patterns", (l.pat || []).map(p => `${p.h ? `<h3>${p.h}</h3>` : ""}${table(p.hd, p.rows, "lt-pat")}`).join(""))],
      ["Take care", part("Dangerous results", l.crit ? `<div class="lt5-dan">${l.crit.map(c => `<article><h3>${c[0]}</h3><p>${c[1]}</p><p class="do"><b>Do now</b>${c[2]}</p></article>`).join("")}</div>` : "") + part("When the number is wrong", list2(l.pit)) + part("Children, pregnancy and others", list2(l.sp)) + (l.bt ? fold("In Bhutan: where this test is done", where(l.bt)) : "") + fold("What the guidelines say", ["bt", "sa", "int"].some(k => g[k]) ? list2([["bt", "Bhutan"], ["sa", "South Asia"], ["int", "International"]].filter(k => g[k[0]]).map(k => [k[1], g[k[0]]])) : "")],
      ["Practise", (clues(l).length > 3 ? part("Name the cause from the clue", "<div data-cards></div>") : "") + part("Read these reports", l.cs && l.cs.length ? "<div data-cases></div>" : "") + part("Check yourself", l.q ? "<div data-quiz></div>" : "") + part("Read next", [rel.map(r => `<a class="lr-btn" href="${link(BY[r])}">${esc(BY[r].t)}</a>`).join(""), (l.ch || []).map(c => `<a class="lr-btn" href="#/d/${c[0]}">${esc(c[1])}</a>`).join("")].filter(Boolean).map(x => `<p class="lr-ch">${x}</p>`).join(""))]
    ].filter(x => x[1]);
    const seen = P[id].v || (P[id].v = []); let at = 0; const star = () => (P._star || []).includes(id);
    v.innerHTML = `<div class="lr lt lt5" style="--tc:${hue(l.grp)}"><nav class="lr-back"><a href="#/learn/lab">Lab tests</a><a href="#/learn/lab/${slug(l.grp)}">${esc(l.grp)}</a></nav>
      <header class="lt5-top"><span class="lt-ic">${svg(GI[l.grp] || PULSE)}</span><div><h1>${esc(l.t)}</h1><p>${esc(l.see)}</p></div><button type="button" class="lt5-star" data-star aria-pressed="${star()}" aria-label="Save this test">${star() ? "★" : "☆"}</button></header>
      <nav class="lt5-nav" aria-label="Steps of this lesson">${S.map((x, i) => `<button type="button" data-st="${i}"><i>${i + 1}</i><span>${x[0]}</span></button>`).join("")}</nav>
      ${S.map((x, i) => `<div class="lt5-step" data-step="${i}"><h2 class="lt5-sh" tabindex="-1">${x[0]}</h2>${x[1]}${i + 1 < S.length ? `<button type="button" class="lr-btn pri lt5-go" data-st="${i + 1}">Next: ${S[i + 1][0]}</button>` : ""}</div>`).join("")}
      ${nx ? `<a class="lr-cont" data-last href="${link(nx)}"><small>Next test</small><b>${esc(nx.t)}</b><span>${esc(nx.grp)}</span></a>` : ""}
      ${l.src ? `<details class="lr-src"><summary>Sources</summary>${li(l.src.map(s => s[1] ? `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>` : esc(s[0])))}</details>` : ""}
      <p class="lt5-all"><button type="button" class="lr-chip" data-whole></button></p></div>`;
    const root = v.querySelector(".lt5"), nav = v.querySelector(".lt5-nav"), last = v.querySelector("[data-last]");
    const paint = () => { root.classList.toggle("whole", whole); nav.hidden = whole; if (last) last.hidden = !whole && at !== S.length - 1; v.querySelectorAll("[data-step]").forEach((x, i) => { x.hidden = !whole && i !== at; }); nav.querySelectorAll("button").forEach((b, i) => { b.setAttribute("aria-current", i === at ? "step" : "false"); b.classList.toggle("seen", seen.includes(i)); }); v.querySelector("[data-whole]").textContent = whole ? "Show one step at a time" : "Show everything on one page"; };
    const go = (i, move) => { at = i; if (!seen.includes(i)) { seen.push(i); save(); } paint(); if (move) { topOf(); v.querySelector(`[data-step="${i}"] .lt5-sh`).focus({ preventScroll: true }); } };
    const topOf = () => { const h = root.querySelector(".lt5-top"), b = h.getBoundingClientRect().bottom + scrollY - 66; scrollTo(0, Math.max(0, b)); };
    root.addEventListener("click", e => {
      const b = e.target.closest("[data-st],[data-ud],[data-rest],[data-star],[data-whole]"); if (!b) return;
      if ("rest" in b.dataset) { b.parentNode.querySelectorAll("[data-more]").forEach(x => { x.hidden = false; }); b.remove(); }
      else if (b.dataset.st) go(+b.dataset.st, true);
      else if (b.dataset.ud) { root.querySelectorAll("[data-ud]").forEach(x => x.setAttribute("aria-pressed", x === b)); root.querySelectorAll("[data-side]").forEach(x => { x.hidden = x.dataset.side !== b.dataset.ud; }); }
      else if ("whole" in b.dataset) { whole = !whole; try { localStorage.setItem("cdg-lab-whole", whole ? "1" : "0"); } catch (x) {} paint(); topOf(); }
      else { const s = P._star || (P._star = []), i = s.indexOf(id); if (i < 0) s.push(id); else s.splice(i, 1); save(); b.textContent = star() ? "★" : "☆"; b.setAttribute("aria-pressed", star()); }
    });
    const rd = v.querySelector("[data-reader]"); if (rd) reader(rd, l); const cs = v.querySelector("[data-cases]"); if (cs) cases(cs, l); const cd = v.querySelector("[data-cards]"); if (cd) cards(cd, l);
    const qz = v.querySelector("[data-quiz]"); if (qz) LN.quiz(qz, l.q, r => { P[id].q = r; save(); });
    go(0);
  }

  /* ---------- the ten data files, loaded when they are needed ---------- */
  const got = {}, TP = document.getElementById("lazylearn"), URLS = {}; if (TP) TP.content.querySelectorAll("script[src]").forEach(x => { const m = x.getAttribute("src").match(/learn-tests-(\d+)\./); if (m) URLS[m[1]] = x.getAttribute("src"); });
  const file = n => got[n] || (got[n] = new Promise((ok, no) => { const s = document.createElement("script"); s.src = URLS[n]; s.onload = ok; s.onerror = () => { got[n] = null; no(); }; document.head.appendChild(s); }));
  function need(v, ns, then) {
    const at = location.hash, N = ns || [...new Set(L.lab.filter(l => l.stub).map(l => l.n))].concat(window.CDG_INTERP && !Object.keys(CDG_INTERP.mods).length ? 11 : []); if (!N.length) return then(); v.innerHTML = '<div class="lr"><p class="lr-hint">Loading…</p></div>';
    Promise.all(N.map(file)).then(() => { if (location.hash === at) then(); }, () => { if (location.hash === at) { v.innerHTML = '<div class="lr"><p>This part could not be loaded. Check the connection.</p><p><button type="button" class="lr-btn pri">Try again</button></p></div>'; v.querySelector("button").onclick = () => need(v, ns, then); } });
  }

  const GR = ["Start here", "Blood count", "Anaemia and iron", "Clotting and blood bank", "Liver and proteins", "Kidney and salts", "Sugar and fats", "Heart and muscle", "Inflammation and infection", "Thyroid and hormones", "Tropical infections", "Viruses, syphilis and tuberculosis", "Urine, stool and body fluids", "Immune tests", "Tumour markers", "Pancreas, vitamins and drugs", "Fertility, women and genes"];
  const ORD = g => { const i = GR.indexOf(g); return i < 0 ? 99 : i; };

  /* ---------- the list: by body system, by bedside problem, as a study path, A to Z (27 Dec 2026) ---------- */
  const PROB = [["Fever", "lab-fever lab-cbc lab-malaria lab-dengue lab-scrub lab-lepto lab-typhoid lab-bcx lab-crp lab-pct lab-urine lab-brucella lab-kala lab-je lab-chik"],
    ["Pale or tired", "lab-hb lab-indices lab-retic lab-ferritin lab-iron lab-b12 lab-hbel lab-haemolysis lab-smear lab-tsh lab-marrow lab-flow lab-lead"],
    ["Bleeding or bruising", "lab-plt lab-smear lab-pt lab-aptt lab-fibrinogen lab-ddimer lab-crossmatch lab-lft lab-factors"],
    ["Jaundice", "lab-lft lab-bili lab-bili-nb lab-alt lab-alp lab-albumin lab-pt lab-havhev lab-hbv lab-hcv lab-haemolysis lab-lepto lab-ammonia lab-copper"],
    ["Swelling or kidney trouble", "lab-rft lab-creat lab-urea lab-urine lab-uprot lab-albumin lab-k lab-phos lab-bnp lab-comp lab-spep lab-stone lab-filaria"],
    ["Vomiting, diarrhoea, weakness", "lab-na lab-k lab-cl lab-mg lab-ca lab-glucose lab-urea lab-stool lab-osm lab-cortisol"],
    ["Chest pain or breathlessness", "lab-trop lab-bnp lab-ddimer lab-ck lab-ldh lab-lactate lab-resp lab-pleural"],
    ["Confused or fitting", "lab-glucose lab-na lab-ca lab-mg lab-ammonia lab-csf lab-ketone lab-poison lab-drugs lab-je lab-cohb lab-rabies"],
    ["Diabetes and weight", "lab-glucose lab-a1c lab-ketone lab-insulin lab-lipids lab-uprot lab-creat lab-tsh"],
    ["Long cough or weight loss", "lab-tb lab-mantoux lab-resp lab-hiv lab-esr lab-ada lab-pleural"],
    ["Joint pain or rash", "lab-uric lab-rf lab-ana lab-comp lab-aso lab-esr lab-crp lab-synovial lab-anca lab-ebv lab-leprosy lab-anthrax lab-fungal"],
    ["Pregnancy and newborn", "lab-hcg lab-crossmatch lab-hb lab-glucose lab-torch lab-syph lab-hiv lab-hbv lab-bili-nb lab-nbs lab-aps lab-down lab-pap"],
    ["Wants a child, periods, puberty", "lab-semen lab-fsh lab-testo lab-prolactin lab-tsh lab-hcg lab-karyo"],
    ["High blood pressure", "lab-k lab-creat lab-uprot lab-aldo lab-metan lab-cortisol"],
    ["Tummy pain", "lab-amylase lab-lft lab-urine lab-hcg lab-hpylori lab-ascites lab-fob lab-coeliac lab-worms lab-stone lab-lead"]];
  const STAGE = [["Basics", "Read any report and the blood count", ["Start here", "Blood count", "Anaemia and iron"]], ["Everyday ward tests", "Kidney, salts, liver, sugar, clotting, infection", ["Kidney and salts", "Liver and proteins", "Sugar and fats", "Clotting and blood bank", "Inflammation and infection"]], ["Infections of Bhutan", "Fever, viruses, TB, body fluids", ["Tropical infections", "Viruses, syphilis and tuberculosis", "Urine, stool and body fluids"]], ["Special tests", "Heart, hormones, immune, tumour and others", ["Heart and muscle", "Thyroid and hormones", "Immune tests", "Tumour markers", "Pancreas, vitamins and drugs", "Fertility, women and genes"]]];
  const HUE = ["#47566b", "#c0392b", "#d35400", "#a03d7c", "#2f7d57", "#1d6fa5", "#b7791f", "#c0392b", "#d35400", "#6d4bc3", "#0f766e", "#3b5bdb", "#b7791f", "#6d4bc3", "#a03d7c", "#47566b", "#c2417a"];
  const hue = g => HUE[GR.indexOf(g)] || HUE[0];
  const VIEWS = [["learn", "Learn"], ["prob", "By problem"], ["rep", "Read a report"], ["az", "A to Z"], ["star", "Saved"]];
  let view = "learn"; try { view = localStorage.getItem("cdg-lab-view") || view; } catch (e) {} if (!VIEWS.some(x => x[0] === view)) view = "learn";
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const DROP = '<path d="M12 3.5s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10.500 12 3.500 12 3.500z"/>', TUBE = '<path d="M8 3h8M9.500 3v14.500a2.500 2.500 0 0 0 5 0V3M9.500 11h5"/>', PULSE = '<path d="M2.500 12.500h4l2-6 3.600 12 2.600-9 1.500 3h5.300"/>', BUG = '<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.600 5.600l2.900 2.900M15.500 15.500l2.900 2.900M18.400 5.600l-2.900 2.900M8.500 15.500l-2.900 2.900"/>';
  const GI = { "Start here": '<path d="M5 4h11l3 3v13H5zM8.500 10h7M8.500 14h7"/>', "Blood count": '<circle cx="9" cy="9" r="5.500"/><circle cx="15.500" cy="15.500" r="5"/>', "Anaemia and iron": DROP, "Clotting and blood bank": '<path d="M12 3l8 3v6c0 4.500-3.400 7.600-8 9-4.600-1.400-8-4.500-8-9V6z"/>', "Liver and proteins": '<path d="M3 9c3-4 13-4.500 18-2 0 5-4 7-8 7-1 3-3 5-6 5-3-1-4-6-4-10z"/>', "Kidney and salts": '<path d="M14.500 4c4 0 5.500 3.500 5.500 8s-2 8-5.500 8c-3 0-3.500-2.500-2.500-4.500s1-5 0-7S11 4 14.500 4zM12 12H8c-2 0-3 1.500-3 3.500V21"/>', "Sugar and fats": '<path d="M12 3l7.800 4.500v9L12 21l-7.800-4.500v-9z"/>', "Heart and muscle": '<path d="M12 20S3.500 15 3.500 9.200A4.400 4.400 0 0 1 12 7a4.400 4.400 0 0 1 8.500 2.200C20.500 15 12 20 12 20z"/>', "Inflammation and infection": '<path d="M10 13.500V5a2 2 0 0 1 4 0v8.500a4 4 0 1 1-4 0z"/>', "Thyroid and hormones": '<path d="M12 9c-1-4-7-5-7.500 1S8 20 10.500 17c.600-.800.600-2 1.500-2s.900 1.200 1.500 2c2.500 3 6.500-1 6-7S13 5 12 9z"/>', "Tropical infections": BUG, "Viruses, syphilis and tuberculosis": BUG, "Urine, stool and body fluids": TUBE, "Immune tests": '<path d="M12 12v9M12 12L6 5M12 12l6-7M8.500 4L4 9M15.500 4L20 9"/>', "Tumour markers": '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3.500"/>', "Pancreas, vitamins and drugs": '<path d="M10.500 20.500a4.900 4.900 0 0 1-7-7l10-10a4.900 4.900 0 0 1 7 7zM8.500 8.500l7 7"/>', "Fertility, women and genes": '<circle cx="12" cy="8.500" r="5"/><path d="M12 13.500V21M8.500 17.500h7"/>', "1. Basics": DROP, "2. Everyday ward tests": TUBE, "3. Infections of Bhutan": BUG, "4. Special tests": PULSE };
  const short = t => t.split(/[:,(]/)[0].trim();
  const doneQ = l => !!(P[l.id] && P[l.id].q);
  const steps = l => (P[l.id] && P[l.id].v || []).length;
  const row = (l, n) => { const s = (P._star || []).includes(l.id), d = doneQ(l); return `<div class="lt-item${d ? " done" : ""}" style="--tc:${hue(l.grp)}"><a href="${link(l)}"><i class="lt5-no">${d ? "✓" : n || svg(GI[l.grp] || PULSE)}</i><span><b>${esc(l.t)}</b><small>${esc(l.see)}</small>${d ? `<em>${P[l.id].q[0]} of ${P[l.id].q[1]} right</em>` : steps(l) > 1 ? `<em>Step ${steps(l)} of 5 reached</em>` : ""}</span></a><button type="button" data-star="${l.id}" aria-pressed="${s}" aria-label="Save ${esc(l.t)}">${s ? "★" : "☆"}</button></div>`; };
  const prog = ls => { const d = ls.filter(doneQ).length; return `<span class="lt-n">${d ? `${d} of ` : ""}${ls.length}</span><i class="lt-pg"><i style="width:${ls.length ? 100 * d / ls.length : 0}%"></i></i>`; };
  const box = (title, sub, ls, col, open) => ls.length ? `<details class="lt-box" style="--tc:${col}"${open ? " open" : ""}><summary><span class="lt-ic">${svg(GI[title] || PULSE)}</span><span class="lt-h"><b>${esc(title)}</b><small>${esc(sub || ls.map(l => short(l.t)).join(" · "))}</small></span>${prog(ls)}</summary><div class="lt-rows">${ls.map(l => row(l)).join("")}</div></details>` : "";
  function list(v, sub) {
    const all = L.lab.slice(), inG = g => all.filter(l => l.grp === g), next = STAGE.flatMap(s => s[2].flatMap(inG)).find(l => !doneQ(l)), G = sub && GR.find(g => slug(g) === sub);
    const starred = body => { body.addEventListener("click", e => { const b = e.target.closest("[data-star]"); if (!b) return; const id = b.dataset.star, s = P._star || (P._star = []), i = s.indexOf(id); if (i < 0) s.push(id); else s.splice(i, 1); save(); body.querySelectorAll(`[data-star="${id}"]`).forEach(x => { x.textContent = i < 0 ? "★" : "☆"; x.setAttribute("aria-pressed", i < 0); }); }); };
    // one group: its tests in the order to study them
    if (G) {
      document.title = G + " · Lab tests"; const ls = inG(G), d = ls.filter(doneQ).length, i = GR.indexOf(G), order = STAGE.flatMap(s => s[2]), ng = order[order.indexOf(G) + 1];
      v.innerHTML = `<div class="lr lt5 lt5-hub" style="--tc:${hue(G)}"><nav class="lr-back"><a href="#/learn">Interactive learning</a><a href="#/learn/lab">Lab tests</a></nav><header class="lt5-top"><span class="lt-ic">${svg(GI[G] || PULSE)}</span><div><h1>${esc(G)}</h1><p>${ls.length} tests${d ? `, ${d} finished` : ". Start at the top"}</p></div></header><div class="lt-rows" data-body>${ls.map((l, k) => row(l, k + 1)).join("")}</div>${ng ? `<a class="lr-cont" href="#/learn/lab/${slug(ng)}"><small>Next topic</small><b>${esc(ng)}</b></a>` : ""}</div>`;
      return starred(v.querySelector("[data-body]"));
    }
    document.title = "Lab tests · Interactive learning"; const cur = P._last && BY[P._last] && BY[P._last].sec === "lab" && !doneQ(BY[P._last]) ? BY[P._last] : next, begun = all.some(l => steps(l)), dn = all.filter(doneQ).length;
    const reps = window.CDG_INTERP && CDG_INTERP.list ? CDG_INTERP.list() : [], repRow = n => `<div class="lt-item" style="--tc:#1d6fa5"><a href="#/learn/lab/${n.id}"><i class="lt5-no">${svg(GI["Start here"])}</i><span><b>${esc(n.t)}</b><small>${esc(n.see)}</small></span></a></div>`;
    v.innerHTML = `<div class="lr lt5 lt5-hub"><nav class="lr-back"><a href="#/learn">Interactive learning</a></nav><header class="lr-top"><h1>Bloods and lab</h1><p>Learn one test in five short steps, or type in a report and read it.</p></header>
      ${cur ? `<a class="lt5-cur" style="--tc:${hue(cur.grp)}" href="${link(cur)}"><span class="lt-ic">${svg(GI[cur.grp] || PULSE)}</span><span><small>${begun ? "Continue" : "Start here"}</small><b>${esc(cur.t)}</b></span><em>${begun ? "Go on" : "Start"}</em></a>` : ""}
      <div class="lt5-do"><a href="#/learn/practice/lab"><b>Practise</b><small>Mixed reports with answers</small></a><button type="button" data-view="rep"><b>Read a report</b><small>Type results, see what fits</small></button></div>
      <div class="lt-find"><input type="search" placeholder="Find a test: ferritin, TSH, dengue" aria-label="Find a test" data-f></div>
      <div class="lt5-tabs" role="group" aria-label="Arrange tests">${VIEWS.map(x => `<button type="button" data-view="${x[0]}">${x[1]}</button>`).join("")}</div>
      <div data-body></div><p class="lr-hint" data-none hidden>No test by that name. Try a shorter word.</p>
      <p class="lt5-tot">${all.length} test pages and ${reps.length} report readers. ${dn} finished.</p></div>`;
    const body = v.querySelector("[data-body]"), find = v.querySelector("[data-f]");
    const tile = g => { const ls = inG(g), d = ls.filter(doneQ).length; return ls.length ? `<a href="#/learn/lab/${slug(g)}" style="--tc:${hue(g)}"><span class="lt-ic">${svg(GI[g] || PULSE)}</span><b>${esc(g)}</b><small>${d ? `${d} of ${ls.length} finished` : `${ls.length} tests`}</small><i class="lt5-pr"><i style="width:${100 * d / ls.length}%"></i></i></a>` : ""; };
    function draw() {
      const words = find.value.toLowerCase().trim().split(/\s+/).filter(Boolean), hits = (a, f2) => a.filter(l => { const s = [l.t, l.see, l.grp || ""].concat(l.also || []).join(" ").toLowerCase(); return words.every(w => s.includes(w)); }).map(f2);
      v.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", !words.length && b.dataset.view === view));
      let h = "", n = 1; const rows = a => `<div class="lt-rows">${a.join("")}</div>`;
      if (words.length) { const a = hits(all, l => row(l)).concat(hits(reps, repRow)); n = a.length; h = n ? rows(a) : ""; }
      else if (view === "prob") h = PROB.map((p, i) => box(p[0], "", p[1].split(" ").map(id => BY[id]).filter(Boolean), HUE[(i + 1) % HUE.length])).join("");
      else if (view === "rep") h = `<p class="lr-hint">Type in the results you have. The page shows what is dangerous, what fits best and what to do next.</p>${rows(reps.map(repRow))}`;
      else if (view === "az") h = rows(all.slice().sort((a, b) => a.t.localeCompare(b.t)).map(l => row(l)));
      else if (view === "star") { const ls = (P._star || []).map(id => BY[id]).filter(Boolean); h = ls.length ? rows(ls.map(l => row(l))) : '<p class="lr-hint">Tap ☆ beside a test to keep it here.</p>'; }
      else h = STAGE.map((s, i) => `<section class="lt5-stage"><h2><i>${i + 1}</i>${s[0]}</h2><p>${s[1]}</p><div class="lt5-tiles">${s[2].map(tile).join("")}</div></section>`).join("");
      body.innerHTML = h; v.querySelector("[data-none]").hidden = n > 0;
    }
    find.oninput = draw; starred(body);
    v.querySelector(".lt5-hub").addEventListener("click", e => { const b = e.target.closest("[data-view]"); if (!b) return; view = b.dataset.view; find.value = ""; try { localStorage.setItem("cdg-lab-view", view); } catch (x) {} draw(); if (b.closest(".lt5-do")) v.querySelector(".lt5-tabs").scrollIntoView({ block: "center" }); });
    draw();
  }
  /* ---------- practice: reports, and results without end ---------- */
  const reports = () => L.lab.flatMap(l => (l.cs || []).map((c, i) => ({ id: `c:${l.id}:${i}`, l, c })));
  // a random person and a random result, answered from the ranges on the page
  function numQ(g) {
    const pool = L.lab.filter(l => !g || l.grp === g).flatMap(l => l.lt.filter(q => !q.np && (q.r || []).some(r => r.lo != null && r.hi != null && !r.p)).map(q => [l, q])); if (!pool.length) return null; const [l, q] = pool[Math.floor(Math.random() * pool.length)], rs = q.r.filter(r => r.lo != null && r.hi != null && !r.p && r.lo > 0), r = rs[Math.floor(Math.random() * rs.length)]; if (!r) return numQ(g);
    const t = Math.floor(Math.random() * 3), w = r.hi - r.lo, x = t === 0 ? r.lo * (.55 + Math.random() * .3) : t === 1 ? r.lo + w * (.15 + Math.random() * .7) : r.hi * (1.25 + Math.random() * .9), s = +x.toPrecision(3);
    const real = s < r.lo ? 0 : s > r.hi ? 2 : 1, N = ["Low", "Normal", "High"], c = (real === 0 ? l.lo : l.hi) || [];
    return { id: "", sec: "norm", l, h: "Low, normal or high?",  t: `${q.n} ${f(s)} ${q.u}, ${r.w}`, q: `<b>${q.n} ${f(s)} ${q.u}</b><br>${r.w}`, a: N.map((n, i) => [n, i === real]), w: `Normal is ${span(r)} ${q.u} (${r.src}).${real !== 1 && l.lt.length === 1 && c.length ? ` Think of: ${c.slice(0, 3).map(k => k[0].toLowerCase()).join(", ")}.` : ""}` };
  }
  window.CDG_TESTS = { clues, deck, order: STAGE.flatMap(s => s[2]), icon: g => `<span class="lt-ic">${svg(GI[g] || PULSE)}</span>`, hue, page, list, need, slip, reports, numQ, reader, GR, best, band, span, Y, M };
})();
