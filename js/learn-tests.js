/* Interactive learning, part 6: laboratory tests (26 Dec 2026).
   A test page is a lesson with `lt`: quantities with ranges by age and sex, bands with meaning, causes with their mechanism, disease patterns and report slips.
   Pages are data in js/learn-tests-*.js, written with CDG_LEARN.add("lab", [ … ]). Ages are in days. */
(function () {
  "use strict";
  const LN = window.CDG_LEARN, { by: BY, lists: L, P, save, esc, link, nameOf } = LN;
  const Y = 365.25, M = Y / 12, UNIT = { d: 1, w: 7, m: M, y: Y };
  const who = { age: 35, u: "y", s: "f", p: 0 };   // the person chosen last, kept while the reader moves between tests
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

  /* ---------- the reader: a person, a number, an answer ---------- */
  function reader(el, l) {
    let k = 0; const T = l.lt, uses = T.some(q => (q.r || []).concat(q.z || []).some(r => r.s)), preg = T.some(q => (q.r || []).concat(q.z || []).some(r => r.p));
    if (!T.length) return;
    const val = T.map(q => q.v0 != null ? q.v0 : ""), un = T.map(() => 0);
    el.innerHTML = `<div class="lt-rd">${T.length > 1 ? `<div class="lt-qs" role="group" aria-label="Which result">${T.map((q, i) => `<button type="button" class="lr-chip" data-q="${i}">${q.n}</button>`).join("")}</div>` : ""}
      <div class="lt-form"><label>Age<span><input type="number" inputmode="decimal" min="0" data-age><select data-au aria-label="Unit of age"><option value="d">days</option><option value="w">weeks</option><option value="m">months</option><option value="y">years</option></select></span></label>
      ${uses || preg ? `<div class="lt-f"><span class="lt-l">Sex</span><div class="lr-seg" role="group" aria-label="Sex"><button type="button" data-s="f">Female</button><button type="button" data-s="m">Male</button></div></div>` : ""}
      ${preg ? '<label data-pw>Pregnant<select data-p><option value="0">No</option><option value="1">1st trimester</option><option value="2">2nd trimester</option><option value="3">3rd trimester</option></select></label>' : ""}
      <label class="lt-v"><span data-n></span><span><input type="number" inputmode="decimal" step="any" data-val><select data-u aria-label="Unit"></select></span></label></div>
      <div data-out aria-live="polite"></div></div>`;
    const $ = s => el.querySelector(s), age = $("[data-age]"), au = $("[data-au]"), vi = $("[data-val]"), us = $("[data-u]"), ps = $("[data-p]");
    age.value = who.age; au.value = who.u; if (ps) ps.value = who.p;
    const units = q => [[q.u, 1]].concat(q.alt || []);
    function pickQ(i) { k = i; const q = T[i]; el.querySelectorAll("[data-q]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.q === i)); $("[data-n]").innerHTML = q.n; us.innerHTML = units(q).map((u, j) => `<option value="${j}">${u[0]}</option>`).join(""); us.value = un[i]; us.hidden = false; vi.value = val[i] === "" ? "" : +(val[i] * units(q)[un[i]][1]).toPrecision(5); draw(); }
    function draw() {
      el.querySelectorAll("[data-s]").forEach(b => { const on = b.dataset.s === who.s; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      const can = who.s === "f" && days(who) >= 12 * Y && days(who) < 55 * Y; if (ps) { $("[data-pw]").hidden = !can; if (!can) who.p = 0; ps.value = who.p; }
      const q = T[k], U = units(q)[un[k]], c = U[1], x = val[k], r = best(q.r, who), z = best(q.z, who), out = $("[data-out]"), show = o => ({ lo: o.lo == null ? null : o.lo * c, hi: o.hi == null ? null : o.hi * c });
      let h = r ? `<p class="lt-ref">Normal for ${r.w.charAt(0).toLowerCase() === r.w.charAt(0) ? r.w : r.w.charAt(0).toLowerCase() + r.w.slice(1)}: <b>${span(show(r))} ${U[0]}</b><small>${r.src}</small></p>` : q.r && q.r.length ? `<p class="lt-ref">No reliable normal range was found for this age. Use the range printed by your laboratory.</p>` : "";
      if (x !== "" && isFinite(x) && x >= 0) {
        const B = z ? band(z.b, x) : null, st = r ? (r.lo != null && x < r.lo ? "Low" : r.hi != null && x > r.hi ? "High" : "Within the normal range") : "", tone = B && B[4] ? B[4] : st === "Low" || st === "High" ? "w" : "n";
        h += bar(r, z, x, c, U[0]) + `<div class="lt-say ${tone}"><b class="lt-tag">${f(x * c)} ${U[0]}${B ? ": " + B[1] : st ? ": " + st : ""}</b>${B && B[2] ? `<p>${mean(B[2])}</p>` : ""}${B && B[3] ? `<p><b>Next:</b> ${B[3]}</p>` : ""}${B && st && B[4] === "n" && st !== "Within the normal range" ? `<p>${st} against the range above.</p>` : ""}</div>`;
      } else h += '<p class="lr-hint">Type the result to see what it means for this person.</p>';
      out.innerHTML = h;
    }
    // one line: the normal zone, the bands, and where this result sits
    function bar(r, z, x, c, u) {
      const cut = z ? z.b.map(b => b[0]).filter(v => v != null) : [], pts = cut.concat(r ? [r.lo, r.hi].filter(v => v != null) : []); if (!pts.length) return "";
      let lo = Math.min(...pts), hi = Math.max(...pts); const log = hi / Math.max(lo, 1e-9) > 25 && lo > 0, pad = (hi - lo) * .22 || hi * .3; let a, b2; if (log) { a = lo / 2.2; b2 = hi * 2.2; } else { a = Math.max(0, lo - pad); b2 = hi + pad; } a = Math.min(a, x > 0 || !log ? x : a); b2 = Math.max(b2, x); if (log && a <= 0) a = lo / 4;
      const at = v => { const t = log ? (Math.log(Math.max(v, a)) - Math.log(a)) / (Math.log(b2) - Math.log(a)) : (v - a) / (b2 - a); return Math.max(0, Math.min(100, t * 100)); };
      let seg = "", from = a; (z ? z.b : [[r.lo, "", "", "", "w"], [r.hi, "", "", "", "n"], [null, "", "", "", "w"]]).forEach(b => { if (b[0] != null && b[0] <= a) return; const to = b[0] == null ? b2 : Math.min(b[0], b2); if (to > from) seg += `<i class="${b[4] || "n"}" style="left:${at(from)}%;width:${at(to) - at(from)}%"></i>`; from = to; });
      let last = -20; const ticks = [...new Set(cut.length ? cut : pts)].sort((p, q) => p - q).map(v => { const p = at(v); if (p - last < 9) return ""; last = p; return `<span style="left:${p}%">${tick(v * c)}</span>`; }).join("");
      return `<div class="lt-bar" role="img" aria-label="Result ${f(x * c)} ${esc(u)}${r ? ", normal " + esc(span({ lo: r.lo == null ? null : r.lo * c, hi: r.hi == null ? null : r.hi * c })) : ""}"><div class="lt-line">${seg}<b style="left:${at(x)}%"></b></div><div class="lt-tk">${ticks}</div></div>`;
    }
    el.addEventListener("click", e => { const b = e.target.closest("[data-q],[data-s]"); if (!b) return; if (b.dataset.q) pickQ(+b.dataset.q); else { who.s = b.dataset.s; draw(); } });
    age.oninput = () => { const a = parseFloat(age.value); who.age = a >= 0 ? Math.min(a, 120 * Y) : 0; draw(); }; au.onchange = () => { who.u = au.value; draw(); }; if (ps) ps.onchange = () => { who.p = +ps.value; draw(); };
    vi.oninput = () => { const x = parseFloat(vi.value); val[k] = isFinite(x) ? x / units(T[k])[un[k]][1] : ""; draw(); };
    us.onchange = () => { un[k] = +us.value; vi.value = val[k] === "" ? "" : +(val[k] * units(T[k])[un[k]][1]).toPrecision(5); draw(); };
    pickQ(0);
  }

  /* ---------- the printed report ---------- */
  const flag = r => r[4] || "";   // rows: [test, result, unit, normal, "H" | "L" | "HH" | "LL" | "A"]
  function slip(c) {
    return `<div class="gs-slip lt-slip"><header><b>LABORATORY REPORT</b><br>${c.who}</header><table><thead><tr><th scope="col">Test</th><th scope="col">Result</th><th scope="col">Unit</th><th scope="col">Normal</th></tr></thead><tbody>${c.rows.map(r => r.length === 1 ? `<tr class="hd"><td colspan="4">${r[0]}</td></tr>` : `<tr${flag(r) ? ' class="ab"' : ""}><td>${r[0]}</td><td>${r[1]}${flag(r) ? ` <b>${flag(r)}</b>` : ""}</td><td>${r[2] || ""}</td><td>${r[3] || ""}</td></tr>`).join("")}</tbody></table></div>`;
  }
  function cases(el, l) {
    el.innerHTML = l.cs.map((c, i) => `<article class="lt-case" data-c="${i}">${l.cs.length > 1 ? `<h3>Report ${i + 1}</h3>` : ""}<p>${c.story}</p><div class="gs-two">${slip(c)}<div class="lr-q"><p><b>${c.q}</b></p><div>${LN.order(c.o.length, i * 7 + c.q.length).map(k => `<button type="button" data-o="${k}">${c.o[k]}</button>`).join("")}</div><div class="lr-ans" hidden></div></div></div></article>`).join("");
    el.onclick = e => { const b = e.target.closest("[data-o]"); if (!b || b.disabled) return; const w = b.closest("[data-c]"), c = l.cs[+w.dataset.c], ok = +b.dataset.o === 0; w.querySelectorAll("[data-o]").forEach(k => { k.disabled = true; if (+k.dataset.o === 0) k.classList.add("ok"); else if (k === b) k.classList.add("no"); }); const a = w.querySelector(".lr-ans"); a.hidden = false; a.innerHTML = `<p><b>${ok ? "Correct." : "Not this one."}</b> ${c.w}</p>${c.st ? ol(c.st) : ""}`; };
  }

  /* ---------- normal values ---------- */
  // pregnancy rows come last, and trimesters with the same limits share one line
  const TR = ["", "first", "second", "third"];
  const tidy = R => { const out = R.filter(r => !r.p), G = []; R.filter(r => r.p).forEach(r => { const g = G.find(x => x.lo === r.lo && x.hi === r.hi && x.src === r.src); if (g) g.ps.push(r.p); else G.push(Object.assign({}, r, { ps: [r.p] })); }); return out.concat(G.map(g => g.ps.length > 1 ? Object.assign({}, g, { w: g.ps.length === 3 ? "Pregnant women, all trimesters" : `Pregnant women, ${g.ps.map(p => TR[p]).join(" and ")} trimester` }) : g)); };
  function normals(l) {
    return l.lt.filter(q => q.r && q.r.length).map(q => { const A = (q.alt || [])[0], h = ["Who", `Normal, ${q.u}`].concat(A ? [A[0]] : [], "Source"); return `${l.lt.length > 1 ? `<h3>${q.n}</h3>` : ""}${table(h, tidy(q.r).map(r => [r.w, `<b>${span(r)}</b>`].concat(A ? [span({ lo: r.lo == null ? null : r.lo * A[1], hi: r.hi == null ? null : r.hi * A[1] })] : [], r.src)), "lt-nv")}${q.note ? `<p class="lt-note">${q.note}</p>` : ""}`; }).join("");
  }
  const LEV = ["National referral hospital", "Regional referral hospitals", "40 to 60 bed hospitals", "20 bed hospitals", "10 bed hospitals", "Thromde health centres", "Primary health centres"];
  const where = b => { const a = b.lv ? b.lv.split("").map((c, i) => [LEV[i], c === "1"]) : null; return `${a ? `<p class="lr-hint">Where the Health Service Standard 2019 says this test should be offered</p><ul class="lt-lev">${a.map(x => `<li class="${x[1] ? "y" : ""}">${x[0]}<span>${x[1] ? "Yes" : "Refer"}</span></li>`).join("")}</ul>` : ""}${para(b.t)}`; };

  /* ---------- a test page ---------- */
  function page(v, l) {
    const id = l.id, all = L.lab, nx = all[all.indexOf(l) + 1], g = l.g || {}; document.title = l.t + " · Lab tests"; P[id] = P[id] || {}; P[id].s = 1; P._last = id; save();
    const cz = (rows, h) => rows && rows.length ? `<h3>${h}</h3>` + table(["Cause", "Why it happens", "How to tell"], rows.map(c => [dis(c), c[1], c[2]]), "lt-stack") : "";
    const S = [
      ["read", "Read a result", l.lt.length ? "<div data-reader></div>" : ""],
      ["norm", "Normal values", normals(l) + (l.nv ? para(l.nv) : "")],
      ["what", "What it measures", para(l.what) + (l.flow ? `<ol class="lt-flow">${l.flow.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span></li>`).join("")}</ol>` : "")],
      ["step", "Read it step by step", l.key ? ol(l.key) : ""],
      ["cause", "Why it goes up or down", cz(l.hi, l.hiT || "High") + cz(l.lo, l.loT || "Low")],
      ["pat", "In different diseases", (l.pat || []).map(p => `${p.h ? `<h3>${p.h}</h3>` : ""}${table(p.hd, p.rows, "lt-pat")}`).join("")],
      ["who", "Children, pregnancy and others", l.sp ? `<dl class="lr-g">${l.sp.map(x => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join("")}</dl>` : ""],
      ["crit", "Dangerous results", l.crit ? table(["Result", "Danger", "Do now"], l.crit, "lt-stack") : ""],
      ["pit", "When the number is wrong", l.pit ? `<dl class="lr-g">${l.pit.map(x => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join("")}</dl>` : ""],
      ["case", "Read these reports", l.cs && l.cs.length ? "<div data-cases></div>" : ""],
      ["bt", "In Bhutan", l.bt ? where(l.bt) : ""],
      ["guide", "What the guidelines say", ["bt", "sa", "int"].some(k => g[k]) ? `<dl class="lr-g">${[["bt", "Bhutan"], ["sa", "South Asia"], ["int", "International"]].filter(k => g[k[0]]).map(k => `<dt>${k[1]}</dt><dd>${g[k[0]]}</dd>`).join("")}</dl>` : ""],
      ["q", "Check yourself", l.q ? "<div data-quiz></div>" : ""],
      ["rel", "Read next", [(l.rel || []).filter(r => BY[r]).map(r => `<a class="lr-btn" href="${link(BY[r])}">${esc(BY[r].t)}</a>`).join(""), (l.ch || []).map(c => `<a class="lr-btn" href="#/d/${c[0]}">${esc(c[1])}</a>`).join("")].filter(Boolean).map(x => `<p class="lr-ch">${x}</p>`).join("")]
    ].filter(x => x[2]);
    v.innerHTML = `<div class="lr lr-theory lt"><nav class="lr-back"><a href="#/learn">Interactive learning</a><a href="#/learn/lab">Lab tests</a></nav><header class="lr-top"><h1>${esc(l.t)}</h1><p>${esc(l.see)}</p></header>
      <nav class="lr-toc" aria-label="On this page">${S.map(x => `<button type="button" data-go="${x[0]}">${x[1]}</button>`).join("")}</nav>${S.map(x => sec(x[0], x[1], x[2])).join("")}
      ${l.src ? `<details class="lr-src"><summary>Sources</summary>${li(l.src.map(s => s[1] ? `<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>` : esc(s[0])))}</details>` : ""}${nx ? `<a class="lr-cont" href="${link(nx)}"><small>Next</small><b>${esc(nx.t)}</b><span>${esc(nx.grp)}</span></a>` : ""}</div>`;
    v.querySelectorAll("[data-go]").forEach(b => b.onclick = () => v.querySelector("#lt-" + b.dataset.go).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "start" }));
    const rd = v.querySelector("[data-reader]"); if (rd) reader(rd, l); const cs = v.querySelector("[data-cases]"); if (cs) cases(cs, l);
    const qz = v.querySelector("[data-quiz]"); if (qz) LN.quiz(qz, l.q, r => { P[id].q = r; save(); });
  }

  /* ---------- the ten data files, loaded when they are needed ---------- */
  const got = {}, TP = document.getElementById("lazylearn"), URLS = {}; if (TP) TP.content.querySelectorAll("script[src]").forEach(x => { const m = x.getAttribute("src").match(/learn-tests-(\d+)\./); if (m) URLS[m[1]] = x.getAttribute("src"); });
  const file = n => got[n] || (got[n] = new Promise((ok, no) => { const s = document.createElement("script"); s.src = URLS[n]; s.onload = ok; s.onerror = () => { got[n] = null; no(); }; document.head.appendChild(s); }));
  function need(v, ns, then) {
    const at = location.hash, N = ns || [...new Set(L.lab.filter(l => l.stub).map(l => l.n))].concat(window.CDG_INTERP && !Object.keys(CDG_INTERP.mods).length ? 11 : []); if (!N.length) return then(); v.innerHTML = '<div class="lr"><p class="lr-hint">Loading…</p></div>';
    Promise.all(N.map(file)).then(() => { if (location.hash === at) then(); }, () => { if (location.hash === at) { v.innerHTML = '<div class="lr"><p>This part could not be loaded. Check the connection.</p><p><button type="button" class="lr-btn pri">Try again</button></p></div>'; v.querySelector("button").onclick = () => need(v, ns, then); } });
  }

  const GR = ["Start here", "Blood count", "Anaemia and iron", "Clotting and blood bank", "Liver and proteins", "Kidney and salts", "Sugar and fats", "Heart and muscle", "Inflammation and infection", "Thyroid and hormones", "Tropical infections", "Viruses, syphilis and tuberculosis", "Urine, stool and body fluids", "Immune tests", "Tumour markers", "Pancreas, vitamins and drugs"];
  const ORD = g => { const i = GR.indexOf(g); return i < 0 ? 99 : i; };

  /* ---------- the list: by body system, by bedside problem, as a study path, A to Z (27 Dec 2026) ---------- */
  const PROB = [["Fever", "lab-fever lab-cbc lab-malaria lab-dengue lab-scrub lab-lepto lab-typhoid lab-bcx lab-crp lab-pct lab-urine lab-brucella lab-kala lab-je lab-chik"],
    ["Pale or tired", "lab-hb lab-indices lab-retic lab-ferritin lab-iron lab-b12 lab-hbel lab-haemolysis lab-smear lab-tsh lab-marrow"],
    ["Bleeding or bruising", "lab-plt lab-smear lab-pt lab-aptt lab-fibrinogen lab-ddimer lab-crossmatch lab-lft"],
    ["Jaundice", "lab-lft lab-bili lab-bili-nb lab-alt lab-alp lab-albumin lab-pt lab-havhev lab-hbv lab-hcv lab-haemolysis lab-lepto lab-ammonia"],
    ["Swelling or kidney trouble", "lab-rft lab-creat lab-urea lab-urine lab-uprot lab-albumin lab-k lab-phos lab-bnp lab-comp"],
    ["Vomiting, diarrhoea, weakness", "lab-na lab-k lab-cl lab-mg lab-ca lab-glucose lab-urea lab-stool lab-osm lab-cortisol"],
    ["Chest pain or breathlessness", "lab-trop lab-bnp lab-ddimer lab-ck lab-ldh lab-lactate lab-resp lab-pleural"],
    ["Confused or fitting", "lab-glucose lab-na lab-ca lab-mg lab-ammonia lab-csf lab-ketone lab-poison lab-drugs lab-je"],
    ["Diabetes and weight", "lab-glucose lab-a1c lab-ketone lab-insulin lab-lipids lab-uprot lab-creat lab-tsh"],
    ["Long cough or weight loss", "lab-tb lab-mantoux lab-resp lab-hiv lab-esr lab-ada lab-pleural"],
    ["Joint pain or rash", "lab-uric lab-rf lab-ana lab-comp lab-aso lab-esr lab-crp lab-synovial lab-anca"],
    ["Pregnancy and newborn", "lab-hcg lab-crossmatch lab-hb lab-glucose lab-torch lab-syph lab-hiv lab-hbv lab-bili-nb lab-nbs lab-aps"],
    ["Tummy pain", "lab-amylase lab-lft lab-urine lab-hcg lab-hpylori lab-ascites lab-fob lab-coeliac lab-worms"]];
  const STAGE = [["1. Basics", "Read any report and the blood count", ["Start here", "Blood count", "Anaemia and iron"]], ["2. Everyday ward tests", "Kidney, salts, liver, sugar, clotting, infection", ["Kidney and salts", "Liver and proteins", "Sugar and fats", "Clotting and blood bank", "Inflammation and infection"]], ["3. Infections of Bhutan", "Fever, viruses, TB, body fluids", ["Tropical infections", "Viruses, syphilis and tuberculosis", "Urine, stool and body fluids"]], ["4. Special tests", "Heart, hormones, immune, tumour and others", ["Heart and muscle", "Thyroid and hormones", "Immune tests", "Tumour markers", "Pancreas, vitamins and drugs"]]];
  const HUE = ["#47566b", "#c0392b", "#d35400", "#a03d7c", "#2f7d57", "#1d6fa5", "#b7791f", "#c0392b", "#d35400", "#6d4bc3", "#0f766e", "#3b5bdb", "#b7791f", "#6d4bc3", "#a03d7c", "#47566b"];
  const hue = g => HUE[GR.indexOf(g)] || HUE[0];
  const VIEWS = [["sys", "By system"], ["prob", "By problem"], ["path", "Study path"], ["az", "A to Z"], ["star", "Saved"]];
  let view = "sys"; try { view = localStorage.getItem("cdg-lab-view") || "sys"; } catch (e) {}
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const DROP = '<path d="M12 3.5s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10.500 12 3.500 12 3.500z"/>', TUBE = '<path d="M8 3h8M9.500 3v14.500a2.500 2.500 0 0 0 5 0V3M9.500 11h5"/>', PULSE = '<path d="M2.500 12.500h4l2-6 3.600 12 2.600-9 1.500 3h5.300"/>', BUG = '<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.600 5.600l2.900 2.900M15.500 15.500l2.900 2.900M18.400 5.600l-2.900 2.900M8.500 15.500l-2.900 2.900"/>';
  const GI = { "Start here": '<path d="M5 4h11l3 3v13H5zM8.500 10h7M8.500 14h7"/>', "Blood count": '<circle cx="9" cy="9" r="5.500"/><circle cx="15.500" cy="15.500" r="5"/>', "Anaemia and iron": DROP, "Clotting and blood bank": '<path d="M12 3l8 3v6c0 4.500-3.400 7.600-8 9-4.600-1.400-8-4.500-8-9V6z"/>', "Liver and proteins": '<path d="M3 9c3-4 13-4.500 18-2 0 5-4 7-8 7-1 3-3 5-6 5-3-1-4-6-4-10z"/>', "Kidney and salts": '<path d="M14.500 4c4 0 5.500 3.500 5.500 8s-2 8-5.500 8c-3 0-3.500-2.500-2.500-4.500s1-5 0-7S11 4 14.500 4zM12 12H8c-2 0-3 1.500-3 3.500V21"/>', "Sugar and fats": '<path d="M12 3l7.800 4.500v9L12 21l-7.800-4.500v-9z"/>', "Heart and muscle": '<path d="M12 20S3.500 15 3.500 9.200A4.400 4.400 0 0 1 12 7a4.400 4.400 0 0 1 8.500 2.200C20.500 15 12 20 12 20z"/>', "Inflammation and infection": '<path d="M10 13.500V5a2 2 0 0 1 4 0v8.500a4 4 0 1 1-4 0z"/>', "Thyroid and hormones": '<path d="M12 9c-1-4-7-5-7.500 1S8 20 10.500 17c.600-.800.600-2 1.500-2s.900 1.200 1.500 2c2.500 3 6.500-1 6-7S13 5 12 9z"/>', "Tropical infections": BUG, "Viruses, syphilis and tuberculosis": BUG, "Urine, stool and body fluids": TUBE, "Immune tests": '<path d="M12 12v9M12 12L6 5M12 12l6-7M8.500 4L4 9M15.500 4L20 9"/>', "Tumour markers": '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3.500"/>', "Pancreas, vitamins and drugs": '<path d="M10.500 20.500a4.900 4.900 0 0 1-7-7l10-10a4.900 4.900 0 0 1 7 7zM8.500 8.500l7 7"/>', "1. Basics": DROP, "2. Everyday ward tests": TUBE, "3. Infections of Bhutan": BUG, "4. Special tests": PULSE };
  const short = t => t.split(/[:,(]/)[0].trim();
  const doneQ = l => !!(P[l.id] && P[l.id].q);
  const row = l => { const s = (P._star || []).includes(l.id); return `<div class="lt-item${doneQ(l) ? " done" : ""}" data-s="${esc([l.t, l.see, l.grp].concat(l.also || []).join(" ").toLowerCase())}" style="--tc:${hue(l.grp)}"><a href="${link(l)}"><b>${esc(l.t)}</b><small>${esc(l.see)}</small>${doneQ(l) ? `<span class="lr-ok">${P[l.id].q[0]}/${P[l.id].q[1]}</span>` : ""}</a><button type="button" data-star="${l.id}" aria-pressed="${s}" aria-label="Save ${esc(l.t)}">${s ? "★" : "☆"}</button></div>`; };
  const prog = ls => { const d = ls.filter(doneQ).length; return `<span class="lt-n">${d ? `${d} of ` : ""}${ls.length}</span><i class="lt-pg"><i style="width:${ls.length ? 100 * d / ls.length : 0}%"></i></i>`; };
  const box = (title, sub, ls, col, open) => ls.length ? `<details class="lt-box" style="--tc:${col}"${open ? " open" : ""}><summary><span class="lt-ic">${svg(GI[title] || PULSE)}</span><span class="lt-h"><b>${esc(title)}</b><small>${esc(sub || ls.map(l => short(l.t)).join(" · "))}</small></span>${prog(ls)}</summary><div class="lt-rows">${ls.map(row).join("")}</div></details>` : "";
  function list(v) {
    document.title = "Lab tests · Interactive learning";
    const all = L.lab.slice(), inG = g => all.filter(l => l.grp === g), groups = [...new Set(all.map(l => l.grp))].sort((a, b) => ORD(a) - ORD(b));
    const next = STAGE.flatMap(s => s[2].flatMap(inG)).find(l => !doneQ(l));
    v.innerHTML = `<div class="lr lt-hub lt-pro"><nav class="lr-back"><a href="#/learn">Interactive learning</a></nav><header class="lr-top"><h1>Bloods and lab</h1><p>Enter a result, see what it means, and why it happens. Adults and children.</p><p class="lt-stats"><span><b>${all.length}</b> test pages</span><span><b>${all.filter(doneQ).length}</b> studied</span></p></header>
      <div class="lt-find"><input type="search" placeholder="Find a test: ferritin, TSH, dengue" aria-label="Find a test" data-f><a class="lr-btn pri" href="#/learn/practice/lab">Practise reports</a></div>
      <div class="lt-tabs" role="group" aria-label="Arrange tests">${VIEWS.map(x => `<button type="button" data-view="${x[0]}">${x[1]}</button>`).join("")}</div>
      <div data-body></div><p class="lr-hint" data-none hidden>No test by that name. Try a shorter word.</p>
      ${window.CDG_INTERP ? `<div data-readers>${CDG_INTERP.cards()}</div>` : ""}</div>`;
    const body = v.querySelector("[data-body]"), find = v.querySelector("[data-f]"), readers = v.querySelector("[data-readers]");
    function draw() {
      const words = find.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      v.querySelectorAll("[data-view]").forEach(b => b.setAttribute("aria-pressed", !words.length && b.dataset.view === view));
      let h = "", n = 1;
      if (words.length) { const hit = all.filter(l => { const s = [l.t, l.see, l.grp].concat(l.also || []).join(" ").toLowerCase(); return words.every(w => s.includes(w)); }); n = hit.length; h = `<div class="lt-rows">${hit.map(row).join("")}</div>`; }
      else if (view === "prob") h = PROB.map((p, i) => box(p[0], "", p[1].split(" ").map(id => BY[id]).filter(Boolean), HUE[(i + 1) % HUE.length])).join("");
      else if (view === "path") h = (next ? `<a class="lr-cont" href="${link(next)}"><small>Study next</small><b>${esc(next.t)}</b><span>${esc(next.grp)}</span></a>` : "") + STAGE.map(s => { const ls = s[2].flatMap(inG); return box(s[0], s[1], ls, hue(s[2][0]), ls.includes(next)); }).join("") + '<p class="lr-hint">A test counts as studied when you finish its questions.</p>';
      else if (view === "az") h = `<div class="lt-rows">${all.slice().sort((a, b) => a.t.localeCompare(b.t)).map(row).join("")}</div>`;
      else if (view === "star") { const ls = (P._star || []).map(id => BY[id]).filter(Boolean); h = ls.length ? `<div class="lt-rows">${ls.map(row).join("")}</div>` : '<p class="lr-hint">Tap ☆ beside a test to keep it here.</p>'; }
      else h = groups.map(g => box(g, "", inG(g), hue(g))).join("");
      body.innerHTML = h; v.querySelector("[data-none]").hidden = n > 0; if (readers) readers.hidden = !!words.length;
    }
    find.oninput = draw;
    v.querySelector(".lt-tabs").onclick = e => { const b = e.target.closest("[data-view]"); if (!b) return; view = b.dataset.view; find.value = ""; try { localStorage.setItem("cdg-lab-view", view); } catch (x) {} draw(); };
    body.onclick = e => { const b = e.target.closest("[data-star]"); if (!b) return; const id = b.dataset.star, s = P._star || (P._star = []), i = s.indexOf(id); if (i < 0) s.push(id); else s.splice(i, 1); save(); if (view === "star") draw(); else body.querySelectorAll(`[data-star="${id}"]`).forEach(x => { x.textContent = i < 0 ? "★" : "☆"; x.setAttribute("aria-pressed", i < 0); }); };
    draw();
  }
  /* ---------- practice: reports, and results without end ---------- */
  const reports = () => L.lab.flatMap(l => (l.cs || []).map((c, i) => ({ id: `c:${l.id}:${i}`, l, c })));
  // a random person and a random result, answered from the ranges on the page
  function numQ() {
    const pool = L.lab.flatMap(l => l.lt.filter(q => !q.np && (q.r || []).some(r => r.lo != null && r.hi != null && !r.p)).map(q => [l, q])); const [l, q] = pool[Math.floor(Math.random() * pool.length)], rs = q.r.filter(r => r.lo != null && r.hi != null && !r.p && r.lo > 0), r = rs[Math.floor(Math.random() * rs.length)]; if (!r) return numQ();
    const t = Math.floor(Math.random() * 3), w = r.hi - r.lo, x = t === 0 ? r.lo * (.55 + Math.random() * .3) : t === 1 ? r.lo + w * (.15 + Math.random() * .7) : r.hi * (1.25 + Math.random() * .9), s = +x.toPrecision(3);
    const real = s < r.lo ? 0 : s > r.hi ? 2 : 1, N = ["Low", "Normal", "High"], c = (real === 0 ? l.lo : l.hi) || [];
    return { id: "", sec: "norm", l, h: "Low, normal or high?",  t: `${q.n} ${f(s)} ${q.u}, ${r.w}`, q: `<b>${q.n} ${f(s)} ${q.u}</b><br>${r.w}`, a: N.map((n, i) => [n, i === real]), w: `Normal is ${span(r)} ${q.u} (${r.src}).${real !== 1 && l.lt.length === 1 && c.length ? ` Think of: ${c.slice(0, 3).map(k => k[0].toLowerCase()).join(", ")}.` : ""}` };
  }
  window.CDG_TESTS = { page, list, need, slip, reports, numQ, reader, GR, best, band, span, Y, M };
})();
