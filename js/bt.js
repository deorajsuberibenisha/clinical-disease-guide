/* Clinical Disease Guide: Bhutan guidelines (route #/bt)
   #/bt = library, #/bt/<guideline> = its contents, #/bt/<guideline>/<topic> = one topic, #/bt/diff = every difference in one list.
   #/bt/search = the same as #/bt, with the search box ready. This section has its own search.
   A guideline can also be a full chapter (CDG_BT.chapter): same layout as the disease chapters, drawn by page() in js/app.js, with drug cards, calculators and links.
   Data: js/bt-lib.js (library, STG contents, references), js/bt-*.js (topics, CDG_BT.add). Styles: css/bt.css.
   Topics are our own summary; each one names the section and page of the original. */
(function () {
  "use strict";
  const T = [], byKey = {};
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const h = s => String(s == null ? "" : s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");   // topic text: **bold** and plain HTML entities only
  const add = (g, list) => list.forEach(t => { t.g = g; const k = g + "/" + t.id; if (!byKey[k]) T.push(t); byKey[k] = t; });
  /* ---------- a guideline written as one full chapter ----------
     {g, title, subtitle, pdf, related, updated, review, evidenceTo, keywords, old: {earlier topic id: section id}, cmp: [as in topics], sections: [{id, title, html}]}
     html may hold <!--cmp-->, replaced by the comparison cards. GUIDE.byId makes it known to page() and leaves it out of the disease lists. */
  const CH = {};
  // topics written in the short format can fill a chapter: p.topics = [...]; a section {id, title, top: topic id, pre, post} is drawn from it, and its comparisons join p.cmp
  const topHtml = (p, t, s) => `<div class="btg bt-in">${t.pg ? `<p><a class="pg" href="${(p.src && p.src[t.c]) || p.pdf}#page=${t.pdf}" target="_blank" rel="noopener">original, ${t.c ? "chapter " + esc(t.c) + ", " : ""}${pgs(t.pg)}</a></p>` : ""}<div class="bt-line">${t.one.map(x => `<p>${h(x)}</p>`).join("")}</div>${s.pre || ""}${t.b.map(x => BL[x[0]](x)).join("")}${s.post || ""}${t.flag ? `<div class="bt-warn"><h3>Unclear or possibly wrong in the original</h3>${ul(t.flag)}</div>` : ""}</div>`;
  const chapter = p => { if (p.topics) { const by = Object.fromEntries(p.topics.map(t => [t.id, t]));
      p.cmp = p.topics.flatMap(t => t.cmp || []).concat(p.cmp || []);
      p.sections.forEach(s => { if (s.top) { s.title = s.title || by[s.top].t; s.id = s.id || s.top; s.html = topHtml(p, by[s.top], s); } }); }
    p.id = "bt-" + p.g; p.hash = "#/bt/" + p.g; p.specs = []; p.age = p.age || "Adults and children"; CH[p.g] = p;
    p.sections.forEach(s => { s.html = s.html.replace("<!--cmp-->", () => `<div class="btg bt-in">${filters("bt-cl", p.cmp)}<div id="bt-cl">${p.cmp.map(c => cmpCard(c)).join("")}</div></div>`); });
    (GUIDE.byId = GUIDE.byId || {})[p.id] = p; };
  const isCh = hash => { const m = /^#\/bt\/([^/]+)/.exec(hash || ""); return !!(m && CH[m[1]]); };
  const secOf = (g, id) => { const p = CH[g]; return !p || p.sections.some(s => s.id === id) ? id : (p.old || {})[id] || id; };   // links to the earlier short topics still work
  const CHT = () => Object.values(CH).map(p => ({ g: p.g, id: "compare", t: book(p.g).s, cmp: p.cmp }));
  const wire = view => { wireFilters(view); slide(view); remember(); };
  // the last guidelines opened on this device, for the list on the start page
  const RK = "cdg-bt-recent", recent = () => { try { return JSON.parse(localStorage.getItem(RK) || "[]").filter(g => CH[g]); } catch (_) { return []; } };
  const remember = () => { const m = /^#\/bt\/([^/]+)/.exec(location.hash), g = m && m[1]; if (g && CH[g]) try { localStorage.setItem(RK, JSON.stringify([g].concat(recent().filter(x => x !== g)).slice(0, 5))); } catch (_) {} };
  // quick tools of the start page: [name, what for, guideline, section id or calculator id]
  const TOOLS = [["Medicines together", "Interactions, kidney, liver, pregnancy", "nemf", "check"], ["Is it supplied here?", "Medicines by level, 2025", "neml", "search"], ["What is in front of me?", "Emergency by problem", "emb", "glance"], ["Call 112", "Ambulance and helicopter", "emb", "move"],
    ["Dengue fluid", "Drip rate by weight", "dengue", "=denguefluid"], ["Malaria tablets", "Dose by weight", "malaria", "=malariadose"], ["Rabies", "Vaccine dates, RIG dose", "rabies", "=rabiespep"], ["Snakebite", "Antivenom plan", "snake", "=snakeplan"],
    ["Sepsis score", "NEWS2", "sepsis", "=news2"], ["Drip for pressure", "Noradrenaline and others", "sepsis", "=vasoinf"], ["Burn fluid", "First 24 hours", "stg1", "=burnfluid"], ["TB tablets", "By weight", "tb", "=tbwband"]];
  const toolAt = ([, , g, k]) => { const p = CH[g], x = p && (k[0] === "=" ? p.sections.find(s => s.html && s.html.includes(`data-calc="${k.slice(1)}"`)) : p.sections.find(s => s.id === k)); return x ? `#/bt/${g}/${x.id}` : ""; };
  // a table wider than the screen says so: a hidden column can hold a dose
  const slide = v => { const f = () => v.querySelectorAll(".bt-tw").forEach(x => x.previousElementSibling.classList.toggle("on", x.scrollWidth > x.clientWidth + 2)); f(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(f); };
  const pgs = p => (/[–,]/.test(p) ? "pages " : "page ") + esc(p);
  const LIB = () => window.CDG_BTL, stgCh = id => { const m = /^stg(\d+)$/.exec(id || ""); return m && LIB().stg.find(c => c[0] === +m[1]); },
    // each chapter of the Standard Treatment Guidelines is its own page: stg3 = chapter 3
    book = id => { const c = stgCh(id), b = LIB().books.find(x => x.id === (c ? "stg" : id)); return c ? { ...b, id, s: "STG 2024, chapter " + c[0], t: "Standard Treatment Guidelines, chapter " + c[0] + ": " + c[1], k: "stg " + c[1] } : b; };
  const VERD = { same: ["Same", "bt-v-s"], adds: ["International adds", "bt-v-a"], diff: ["Differs", "bt-v-d"] };
  const pdfAt = (b, t) => b.url ? b.url + (t && t.pdf ? "#page=" + t.pdf : "") : "";
  const ofBook = id => T.filter(t => t.g === id);
  const cnt = (n, a, b) => n + " " + (n === 1 ? a : b);
  const crumb = a => `<nav class="bt-crumb" aria-label="Where you are">${a.map(([t, u]) => u ? `<a href="${u}">${esc(t)}</a>` : `<span>${esc(t)}</span>`).join('<i aria-hidden="true">/</i>')}</nav>`;
  const refLinks = ks => (ks || []).map(k => { const r = LIB().refs[k]; return r ? `<a href="${r[1]}" target="_blank" rel="noopener">${esc(r[0])}</a>` : ""; }).filter(Boolean).join(", ");

  window.addEventListener("resize", () => { const v = document.querySelector(".btg"); if (v) slide(v); });

  /* ---------- parts of a topic ---------- */
  const ul = a => `<ul>${a.map(x => `<li>${h(x)}</li>`).join("")}</ul>`;
  const outline = (g, pdf) => { const c = stgCh(g), nx = c && LIB().stg.find(x => x[0] === c[0] + 1), o = c ? ((window.CDG_BTO || {}).stg || []).filter(x => x[0] >= c[2] + 23 && (!nx || x[0] < nx[2] + 23)) : (window.CDG_BTO || {})[g]; return o ? `<h3 id="pdf-outline">Outline of the original PDF</h3><p>Tap a heading to open the PDF there. If your phone opens page 1 instead, go to the page number shown.</p><ul class="pdfol">${o.map(([n, t, l]) => `<li class="l${l}"><a href="${pdf}#page=${n}" target="_blank" rel="noopener"><span>${esc(t)}</span><b>${n}</b></a></li>`).join("")}</ul><h3>References</h3>` : ""; };
  const DRUG = [["enoxaparin", "enoxaparin"], ["oxytocin", "oxytocin"], ["hydrochlorothiazide", "hydrochlorothiazide"], ["losartan", "losartan"], ["metformin", "metformin"], ["amlodipine", "amlodipine"], ["enalapril", "enalapril"], ["adrenaline", "adrenaline_im"], ["artemether ?[+] ?lumefantrine|coartem", "artemether_lumefantrine"], ["heat-stable carbetocin|carbetocin", "carbetocin"], ["methylergometrine|ergometrine", "methylergometrine"], ["tranexamic acid", "tranexamic_acid"], ["calcium gluconate", "calcium_gluconate"], ["vitamin k", "vitamin_k"], ["piperacillin-tazobactam", "piptazo"], ["co-amoxiclav", "coamoxiclav"], ["hydrocortisone", "hydrocortisone_iv"], ["fresh frozen plasma|cryoprecipitate|red cells|platelets", "blood_products"]].concat("meropenem vancomycin cefazolin ceftriaxone cloxacillin azithromycin doxycycline ciprofloxacin linezolid vasopressin dobutamine noradrenaline dopamine thiamine furosemide benzylpenicillin cefotaxime oxytocin misoprostol carboprost ampicillin gentamicin metronidazole pethidine amoxicillin diazepam paracetamol chloroquine primaquine artesunate quinine".split(" ").map(x => [x, x])).map(([r, k]) => [new RegExp("\\b(" + r + ")\\b", "i"), k]);
  const drug = s => { const x = h(s), m = DRUG.find(([r]) => r.test(x)); return m && typeof dr === "function" ? x.replace(m[0], w => dr(m[1], w)) : x; };
  const BL = {
    s: b => `<h3>${h(b[1])}</h3>${ul(b[2])}`,
    p: b => `<h3>${h(b[1])}</h3><p>${h(b[2])}</p>`,
    do: b => `<h3>${h(b[1])}</h3><ol class="bt-steps">${b[2].map(x => `<li><div>${h(x)}</div></li>`).join("")}</ol>`,
    red: b => `<div class="bt-red"><h3>${h(b[1])}</h3>${ul(b[2])}</div>`,
    ref: b => `<div class="bt-go"><h3>${h(b[1] || "Refer")}</h3>${ul(b[2])}</div>`,
    dose: b => `<h3>${h(b[1])}</h3><div class="bt-doses">${b[2].map(d => `<div class="bt-dose"><b class="bt-drug">${drug(d[0])}</b><dl>${d[1].map(x => `<div><dt>${h(x[0])}</dt><dd>${h(x[1])}</dd></div>`).join("")}</dl>${d[2] ? `<p>${h(d[2])}</p>` : ""}</div>`).join("")}</div>`,
    tb: b => `<h3>${h(b[1])}</h3><p class="bt-slide">Slide the table sideways: more columns.</p><div class="bt-tw"><table><thead><tr>${b[2].map(x => `<th scope="col">${h(x)}</th>`).join("")}</tr></thead><tbody>${b[3].map(r => `<tr>${r.map((x, i) => i ? `<td>${h(x)}</td>` : `<th scope="row">${/drug|medicine/i.test(b[2][0]) ? drug(x) : h(x)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`
  };
  const cmpCard = (c, where) => { const v = VERD[c[4]] || VERD.diff;
    return `<article class="bt-cmp" data-v="${c[4]}"><header><h4>${h(c[0])}</h4><span class="bt-v ${v[1]}">${v[0]}</span></header>${where || ""}
      <div class="bt-two"><div class="bt-side bt-b"><b>Bhutan</b><p>${h(c[1])}</p></div><div class="bt-side bt-i"><b>International</b><p>${h(c[2])}</p>${c[5] ? `<small>${refLinks(c[5])}</small>` : ""}</div></div>
      <p class="bt-you"><b>For you</b> ${h(c[3])}</p></article>`; };
  const filters = (id, list) => { const n = k => list.filter(c => c[4] === k).length;
    return `<div class="bt-filt" role="group" aria-label="Show" data-for="${id}">${[["", "All", list.length], ["diff", "Differs", n("diff")], ["adds", "International adds", n("adds")], ["same", "Same", n("same")]].filter(x => x[2]).map(([k, t, m], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${t} <em>${m}</em></button>`).join("")}</div>`; };
  const wireFilters = view => view.querySelectorAll(".bt-filt").forEach(f => f.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return;
    f.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    document.getElementById(f.dataset.for).querySelectorAll(".bt-cmp").forEach(c => { c.hidden = !!b.dataset.k && c.dataset.v !== b.dataset.k; }); }));

  /* ---------- the search of this section: every written topic in full, every guideline, every section of the STG ---------- */
  let IDX = null;
  const flat = x => Array.isArray(x) ? x.map(flat).join(" ") : x && typeof x === "object" ? Object.values(x).map(flat).join(" ") : String(x == null ? "" : x);
  const plain = s => flat(s).replace(/<br>/g, ", ").replace(/<[^>]*>|\*\*/g, "").replace(/\s+/g, " ").trim();
  const index = () => IDX || (IDX = [].concat(
    T.map(t => { const b = book(t.g); return { k: "Topic", t: plain(t.t), s: b.s + (t.pg && /^\d/.test(t.pg) ? ", " + (/[–,]/.test(t.pg) ? "pages " : "page ") + t.pg : ""), u: "#/bt/" + t.g + "/" + t.id, x: plain([t.one, t.b.map(z => z.slice(1)), (t.cmp || []).map(c => c.slice(0, 4)), t.flag || []]), w: 3, a: plain([t.h, b.s, b.k]) }; }),
    Object.values(CH).flatMap(p => p.sections.filter(s => !/^(refs|qc|images)$/.test(s.id)).map(s => { const b = book(p.g); return { k: "Chapter", t: plain(s.title), s: b.s, u: p.hash + "/" + s.id, x: plain(s.html.replace(/<\/(p|li|td|th|h3|h4|div|summary)>/g, " ")), w: 3, a: plain([b.s, b.k]) }; })),
    LIB().books.map(b => ({ k: ofBook(b.id).length || CH[b.id] ? "Guideline" : "Original PDF", t: b.t, s: b.ed || "", u: "#/bt/" + b.id, x: plain([b.d]), w: 2, a: plain([b.s, b.k]) })),
    LIB().stg.flatMap(c => CH["stg" + c[0]] || T.some(t => t.g === "stg" && t.ch === c[0]) ? [] : c[3].map(x => ({ k: "Original PDF", t: x[1], s: "STG 2024, " + (x[0] ? "section " + x[0] + ", " : "") + "page " + x[2], u: book("stg").url + "#page=" + (x[2] + 23), out: 1, x: "", w: 1, a: c[1] })))
  ).map(e => { e.tl = e.t.toLowerCase(); e.al = e.a.toLowerCase(); e.xl = e.x.toLowerCase(); return e; }));
  const find = q => { const ws = q.toLowerCase().split(/\s+/).filter(Boolean); if (!ws.length) return [];
    const st = (hay, w) => hay.startsWith(w) || hay.includes(" " + w) || hay.includes("(" + w);
    return index().map(e => { let n = 0; for (const w of ws) { const v = st(e.tl, w) ? 12 : st(e.al, w) ? 6 : e.tl.includes(w) ? 4 : w.length > 2 && e.xl.includes(w) ? Math.min(4, 1 + e.xl.split(w).length / 4) : 0; if (!v) return null; n += v; } return [n + e.w, e]; })
      .filter(Boolean).sort((a, b) => b[0] - a[0]).map(x => x[1]); };
  const mark = (s, ws) => esc(s).replace(new RegExp("(" + ws.map(w => esc(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "gi"), "<mark>$1</mark>");
  const snip = (e, ws) => { const p = ws.map(w => e.xl.indexOf(w)).filter(i => i >= 0).sort((a, b) => a - b)[0]; if (p == null) return ""; const a = p < 50 ? 0 : e.x.indexOf(" ", p - 45) + 1;
    return (a ? "… " : "") + mark(e.x.slice(a, a + 130), ws) + (e.x.length > a + 130 ? " …" : ""); };
  const finder = (ph) => `<div class="bt-search no-print"><label class="bt-find"><span>Search the Bhutan guidelines</span><input type="search" id="btq" autocomplete="off" placeholder="${ph}"></label><div id="btr" class="bt-res" aria-live="polite" hidden></div></div>`;
  const wireFinder = view => { const box = view.querySelector("#btq"), out = view.querySelector("#btr"), rest = view.querySelector("#btrest");
    const run = () => { const q = box.value.trim(), ws = q.toLowerCase().split(/\s+/).filter(Boolean); rest.hidden = !!q; out.hidden = !q; if (!q) { out.innerHTML = ""; return; }
      const l = find(q);
      out.innerHTML = l.length ? `<p class="bt-n0">${l.length > 40 ? "First 40 of " + l.length : cnt(l.length, "result", "results")}</p><div class="bt-tl">${l.slice(0, 40).map(e => { const m = snip(e, ws); return `<a href="${e.u}"${e.out ? ' target="_blank" rel="noopener"' : ""}><b>${mark(e.t, ws)}</b><small>${esc([e.k, e.s].filter(Boolean).join(", "))}</small>${m ? `<span class="bt-sn">${m}</span>` : ""}</a>`; }).join("")}</div>`
        : `<p class="bt-n0">Nothing in the Bhutan guidelines matches. Try another word, or one word only.</p>`; };
    box.addEventListener("input", run); return box; };
  const toSearch = `<a class="bt-sl no-print" href="#/bt/search"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg>Search the Bhutan guidelines</a>`;

  /* ---------- screens ---------- */
  function topic(view, t) {
    const b = book(t.g), all = ofBook(t.g), i = all.indexOf(t), one = b.one;
    document.title = t.t + " · Bhutan guidelines";
    const jumps = [["bt-care", "What to do"], t.cmp && ["bt-comp", "Compare"], t.flag && ["bt-flag", "Check the source"], ["bt-src", "Sources"]].filter(Boolean);
    view.innerHTML = `<div class="wrap btg"><header class="bt-head">${crumb([["Bhutan guidelines", "#/bt"], one ? null : [b.s, "#/bt/" + b.id]].filter(Boolean))}
      <h1>${h(t.t)}</h1><p class="bt-sub">${esc(b.s)}${t.n ? ", section " + esc(t.n) : ""}${t.pg ? ", " + pgs(t.pg) : ""}</p>${toSearch}</header>
      <div class="bt-line">${t.one.map(x => `<p>${h(x)}</p>`).join("")}</div>
      <div class="bt-jump no-print">${jumps.map(([k, x]) => `<button type="button" data-j="${k}">${x}</button>`).join("")}</div>
      <section id="bt-care" class="bt-sec"><h2>${esc(t.h || "What the Bhutan guideline says")}</h2>${t.b.map(x => BL[x[0]](x)).join("")}</section>
      ${t.cmp ? `<section id="bt-comp" class="bt-sec"><h2>Compared with international guidelines</h2>${t.cmp.length > 2 ? filters("bt-cl", t.cmp) : ""}<div id="bt-cl">${t.cmp.map(c => cmpCard(c)).join("")}</div></section>` : ""}
      ${t.flag ? `<section id="bt-flag" class="bt-sec"><h2>Unclear or possibly wrong in the original</h2><div class="bt-warn">${ul(t.flag)}</div></section>` : ""}
      <section id="bt-src" class="bt-sec"><h2>Sources and more</h2>
        <p><b>Original:</b> ${esc(b.t)}${b.ed ? " (" + esc(b.ed) + ")" : ""}${t.n ? ", section " + esc(t.n) : ""}${t.pg ? ", " + pgs(t.pg) : ""}. Ministry of Health, Bhutan.${b.url ? ` <a href="${pdfAt(b, t)}" target="_blank" rel="noopener">Open the original PDF</a>` : ""}</p>
        ${t.cmp ? `<ul class="bt-refs">${[...new Set(t.cmp.flatMap(c => c[5] || []))].map(k => LIB().refs[k]).filter(Boolean).map(r => `<li>${esc(r[2] || r[0])} <a href="${r[1]}" target="_blank" rel="noopener">Open</a></li>`).join("")}</ul>` : ""}
        <p class="bt-note">This is a summary in our own words, checked against the original on ${esc(t.on || LIB().on)}. If the two differ, follow the original.</p></section>
      ${one ? "" : `<nav class="bt-pn no-print" aria-label="Other topics">${all[i - 1] ? `<a href="#/bt/${t.g}/${all[i - 1].id}"><small>Before</small><b>${h(all[i - 1].t)}</b></a>` : "<span></span>"}${all[i + 1] ? `<a class="nx" href="#/bt/${t.g}/${all[i + 1].id}"><small>Next</small><b>${h(all[i + 1].t)}</b></a>` : ""}</nav>`}</div>`;
    slide(view);
    view.querySelector(".bt-jump").addEventListener("click", e => { const x = e.target.closest("[data-j]"); if (x) document.getElementById(x.dataset.j).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); });
    wireFilters(view);
  }
  function stg(view, b) {
    document.title = b.s + " · Bhutan guidelines";
    const done = ofBook("stg");
    view.innerHTML = `<div class="wrap btg"><header class="bt-head">${crumb([["Bhutan guidelines", "#/bt"]])}<h1>${esc(b.t)}</h1><p class="bt-sub">${esc(b.ed)}, ${b.pages} pages. ${cnt(LIB().stg.filter(c => CH["stg" + c[0]]).length, "full chapter", "full chapters")} written here, each on one page with flowcharts, comparison, questions and answers.</p>${toSearch}</header>
      <div class="bt-chs">${LIB().stg.map(c => { const mine = done.filter(t => t.ch === c[0]);
        const full = CH["stg" + c[0]];
        return `<details class="bt-ch"${mine.length || full ? " open" : ""}><summary><span class="bt-n">${c[0]}</span><b>${esc(c[1])}</b><em>${full ? "Full chapter" : mine.length ? cnt(mine.length, "topic", "topics") : "Original only"}</em></summary>
        ${full ? `<div class="bt-tl"><a href="${full.hash}"><b>Open the whole chapter on one page</b><small>Flowcharts, comparison, questions and answers</small></a>${full.sections.filter(s => s.top).map(s => `<a href="${full.hash}/${s.id}"><b>${h(s.title)}</b></a>`).join("")}</div>` : mine.length ? `<div class="bt-tl">${mine.map(t => `<a href="#/bt/stg/${t.id}"><b>${h(t.t)}</b><small>${esc(t.n)}, ${pgs(t.pg)}</small></a>`).join("")}</div>` : `<div class="bt-tl bt-out">${c[3].map(x => `<a href="${b.url}#page=${x[2] + 23}" target="_blank" rel="noopener"><b>${esc(x[1])}</b><small>${x[0] ? esc(x[0]) + ", " : ""}page ${x[2]} of the original</small></a>`).join("")}</div>`}</details>`; }).join("")}</div></div>`;
  }
  function stub(view, b) {
    const list = ofBook(b.id);
    document.title = b.s + " · Bhutan guidelines";
    view.innerHTML = `<div class="wrap btg"><header class="bt-head">${crumb([["Bhutan guidelines", "#/bt"]])}<h1>${esc(b.t)}</h1><p class="bt-sub">${esc([b.ed, b.pages && b.pages + (b.pages === 1 ? " page" : " pages")].filter(Boolean).join(", "))}</p>${toSearch}</header>
      ${b.old ? `<div class="bt-warn"><p>${h(b.old)}</p></div>` : ""}<p class="bt-lead">${h(b.d)}</p>
      ${list.length ? `<div class="bt-tl">${list.map(t => `<a href="#/bt/${b.id}/${t.id}"><b>${h(t.t)}</b><small>${pgs(t.pg)}</small></a>`).join("")}</div>` : `<div class="bt-soon"><h2>Our summary is not written yet</h2><p>Use the original for now.</p></div>`}
      ${b.url ? `<p><a class="bt-btn" href="${b.url}" target="_blank" rel="noopener">Open the original PDF</a></p>` : ""}</div>`;
  }
  function diff(view) {
    document.title = "Where Bhutan differs · Bhutan guidelines";
    const all = T.concat(CHT()).flatMap(t => (t.cmp || []).map(c => [c, t]));
    view.innerHTML = `<div class="wrap btg"><header class="bt-head">${crumb([["Bhutan guidelines", "#/bt"]])}<h1>Bhutan and international guidance, side by side</h1><p class="bt-sub">Every comparison written so far, in one list.</p></header>
      <label class="bt-find"><span>Find a topic or drug</span><input type="search" id="btq" autocomplete="off" placeholder="For example adrenaline, burns, losartan"></label>
      ${filters("bt-all", all.map(x => x[0]))}<div id="bt-all">${all.map(([c, t]) => cmpCard(c, `<a class="bt-from" href="#/bt/${t.g}/${t.id}">${h(t.t)}</a>`)).join("")}</div><p class="bt-none" hidden>Nothing matches. Try another word.</p></div>`;
    const cards = [...view.querySelectorAll(".bt-cmp")], box = view.querySelector("#btq"), f = view.querySelector(".bt-filt");
    const txt = cards.map(c => c.textContent.toLowerCase());
    const run = () => { const q = box.value.trim().toLowerCase(), k = f.querySelector('[aria-pressed="true"]').dataset.k; let n = 0;
      cards.forEach((c, i) => { const ok = (!k || c.dataset.v === k) && (!q || q.split(/\s+/).every(w => txt[i].includes(w))); c.hidden = !ok; n += ok; }); view.querySelector(".bt-none").hidden = !!n; };
    box.addEventListener("input", run);
    f.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; f.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b))); run(); });
  }
  function home(view, focus) {
    document.title = "Bhutan guidelines · Clinical Disease Guide";
    const L = LIB(), nd = T.concat(CHT()).reduce((n, t) => n + (t.cmp || []).filter(c => c[4] === "diff").length, 0), S = book("stg");
    const card = b => { const full = !!CH[b.id], n = ofBook(b.id).length, u = b.one && n ? `#/bt/${b.id}/${ofBook(b.id)[0].id}` : "#/bt/" + b.id;
      return `<a class="bt-bk${b.old ? " bt-oldb" : ""}" href="${u}"><b>${esc(b.s)}</b><small>${esc([b.ed, b.pages && b.pages + (b.pages === 1 ? " page" : " pages")].filter(Boolean).join(", "))}</small><span class="bt-tag ${n || full ? "bt-ok" : ""}">${b.old ? "Older edition" : full ? "Full chapter" : n ? "Summary ready" : "Original only"}</span></a>`; };
    view.innerHTML = `<div class="wrap btg"><header class="bt-head bt-hero"><h1>Bhutan guidelines</h1><p class="bt-sub">What the Ministry of Health tells you to do, in clear steps, and where international guidance agrees or differs.</p></header>
      ${finder("For example dengue fluids, ceftriaxone, TB")}<div id="btrest">
      <a class="bt-main" href="#/bt/stg"><span><b>${esc(S.t)}</b><small>${esc(S.ed)}, ${S.pages} pages, all ${L.stg.length} chapters written here in full.</small></span></a>
      <a class="bt-main bt-main2" href="#/bt/diff"><span><b>Where Bhutan differs</b><small>${cnt(nd, "difference", "differences")} from international guidance, in one list</small></span></a>
      ${recent().length ? `<section class="bt-cat"><h2>Opened last</h2><div class="bt-rec">${recent().map(g => `<a href="#/bt/${g}">${esc(book(g).s)}</a>`).join("")}</div></section>` : ""}
      <section class="bt-cat"><h2>Quick tools</h2><div class="bt-tools">${TOOLS.map(x => [x, toolAt(x)]).filter(x => x[1]).map(([x, u]) => `<a href="${u}"><b>${x[0]}</b><small>${x[1]}</small></a>`).join("")}</div></section>
      ${L.cats.map(([k, t]) => `<section class="bt-cat"><h2>${t}</h2><div class="bt-bks">${L.books.filter(b => b.c === k && b !== S).map(card).join("")}</div></section>`).join("")}
      <p class="bt-note">Summaries are written in our own words from the Ministry of Health documents. If a summary and the original differ, follow the original.</p></div></div>`;
    const box = wireFinder(view); if (focus) box.focus();
  }
  function render(view, g, id) {
    if (g === "diff") return diff(view);
    if (g === "search") return home(view, true);
    const b = g && book(g);
    if (!b) return home(view);
    const t = id && byKey[g + "/" + id]; if (t) return topic(view, t);
    const om = g === "stg" && /^(\d+)-/.exec(id || ""), oc = om && CH["stg" + om[1]];   // links to the earlier one-topic pages of chapters 1 and 2
    if (oc) return location.replace(oc.hash + "/" + ((oc.old || {})[id] || "glance"));
    if (g === "stg") return stg(view, b);
    const l = ofBook(g); return b.one && l.length ? topic(view, l[0]) : stub(view, b);
  }
  // short helpers for a chapter file: P(page, to) links to the printed page in the PDF; ref([...]) is the references section, the original first
  const kit = (pdf, off) => ({ PDF: pdf, P: (n, to) => `<a class="pg" href="${pdf}#page=${n + off}" target="_blank" rel="noopener">original, page ${n}${to ? "–" + to : ""}</a>`,
    L: a => `<ul>${a.map(x => `<li>${x}</li>`).join("")}</ul>`, O: a => `<ol>${a.map(x => `<li>${x}</li>`).join("")}</ol>`, ...F,
    refs: (g, keys, more) => { const b = book(g); return { id: "refs", title: "References and original PDF", html: `<p><a class="btn primary" href="${pdf}" target="_blank" rel="noopener">Open the original guideline (PDF)</a></p>${outline(g, pdf)}<ol><li id="ref-1">Ministry of Health, Bhutan. ${esc(b.t)}. ${esc(b.ed)}. ${b.pages} pages. <a href="${pdf}" target="_blank" rel="noopener">PDF in this app, with outline</a>. <a href="${b.url}" target="_blank" rel="noopener">Ministry website</a></li>${keys.map((k, i) => { const r = LIB().refs[k]; return `<li id="ref-${i + 2}">${esc(r[2] || r[0])} <a href="${r[1]}" target="_blank" rel="noopener">Open</a></li>`; }).join("")}${(more || []).map(x => `<li>${x}</li>`).join("")}</ol><p class="foot">This is a summary in our own words. If it differs from the original, follow the original, except for the errors marked in each section.</p>` }; } });
  window.CDG_BT = { kit, add, chapter, isCh, secOf, wire, render, topics: T, chapters: CH, find };
})();
