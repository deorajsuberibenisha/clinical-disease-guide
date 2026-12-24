/* Clinical Disease Guide — OPD consult screen. The logic is in js/opd-core.js; this file only draws and listens.
   Left: history, one approach, differentials, examination, investigations, treatment. Right: the one EMR note,
   which follows the left side and can be edited by hand (OPD.mergeNote keeps those edits).
   Each section is redrawn only when its markup changes. The markup never holds what the doctor typed, ticked or
   opened: values, ticks and open rows are put back after a redraw (syncControls), and a section is never redrawn
   while the doctor is typing in it. Anything typed reaches the page only through .value or .textContent. */
(() => {
  const OPD = window.OPD;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const FAC_SUB = { PHC: "BHU", THC: "Thromde HC", DH: "District", RRH: "Regional", NRH: "National" };
  const SIZE_LABEL = { "10": "10", "20": "20", "40-60": "40–60" };
  const SHORT = { hpi: "HPI", pmh: "Past medical", psh: "Past surgical", drug: "Drugs", allergy: "Allergies", obs: "Menstrual and obstetric", fhx: "Family", social: "Social" };
  const HINTS = {
    hpi: ["onset, pattern, associated symptoms, negatives", "e.g. High-grade fever with chills, worse in the evenings. No rash or cough."],
    pmh: ["", "e.g. Type 2 diabetes for 3 years"], psh: ["", "e.g. Appendicectomy 2015"],
    drug: ["current medicines", "e.g. Metformin 500 mg twice daily"],
    allergy: ["checked against every medicine suggested", "e.g. Penicillin (rash)"],
    obs: ["LMP, cycle, pregnancies", "e.g. LMP 12 days ago, regular cycles, G2P2"],
    fhx: ["", "e.g. Mother: diabetes"], social: ["occupation, smoking, alcohol, doma, travel", "e.g. Farmer, works in paddy fields; chews doma"]
  };
  const STEPS = [["history", "History"], ["approach", "Approach"], ["ddx", "Differentials"], ["exam", "Examination"], ["ix", "Investigations"], ["rx", "Treatment"]];
  const NKDA = "No known drug allergies";

  const ANCHORS = !!(window.CSS && CSS.supports && CSS.supports("overflow-anchor", "auto"));
  let live = null;          // the screen mounted last: the Patient panel listener acts on it
  let ptListening = false;  // that listener is attached once per page load

  OPD.copyText = async (text, env) => {
    const nav = (env && env.nav) || window.navigator, doc = (env && env.doc) || document;
    try { if (nav && nav.clipboard && nav.clipboard.writeText) { await nav.clipboard.writeText(text); return true; } } catch (e) { /* fall back */ }
    try {
      const t = doc.createElement("textarea");
      t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.top = "0"; t.style.opacity = "0";
      doc.body.appendChild(t); t.select();
      const ok = doc.execCommand("copy");
      t.remove();
      return !!ok;
    } catch (e) { return false; }
  };

  /* ---------- the frame: drawn once per visit ---------- */
  const facButtons = () => OPD.FACILITIES.map(([c, label]) =>
    `<button type="button" data-opd-fac="${c}" aria-pressed="false" title="${esc(label)}"><b>${c}</b><small>${FAC_SUB[c] || ""}</small></button>`).join("");

  const pill = ([k]) => `<button type="button" class="opd-pill" data-opd-open="${k}" aria-expanded="false" aria-controls="opd-w-${k}">${esc(SHORT[k])}</button>`;
  const fieldBlock = ([k, label]) => {
    const [hint, ph] = HINTS[k] || ["", ""];
    const quick = k === "allergy" ? `<button type="button" class="opd-mini" data-opd-nkda>No known drug allergy</button>` : "";
    return `<div class="opd-field" id="opd-w-${k}" data-opd-fwrap="${k}" hidden><div class="opd-flabel"><label for="opd-f-${k}">${esc(label)}</label>${hint ? `<small>${esc(hint)}</small>` : ""}${quick}</div>
      <textarea id="opd-f-${k}" rows="2" data-opd-field="${k}" placeholder="${esc(ph)}"></textarea></div>`;
  };

  const SAVED = "Saved on this device only. The consult clears itself 12 hours after the last edit.";
  const NOT_SAVED = "This device is not saving the consult (its storage is full or switched off). Copy the note before you leave this page.";

  const shell = () => `<div class="opd" data-opd-root>
  <section class="opd-top">
    <div class="opd-intro"><div class="crumb"><a href="#/">Home</a> › OPD</div><h1>OPD consult</h1></div>
    <div class="opd-facwrap"><span class="opd-label" id="opd-fac-l">My facility</span>
      <div class="opd-seg" role="group" aria-labelledby="opd-fac-l">${facButtons()}</div>
      <div class="opd-sizes" data-opd-sizes></div></div>
  </section>
  <div class="opd-ptbar"><b>Patient</b><span data-opd-patient></span>
    <span class="opd-preg" data-opd-pregwrap hidden><button type="button" class="opd-toggle" data-opd-preg aria-pressed="false">Pregnant</button><button type="button" class="opd-toggle" data-opd-bf aria-pressed="false">Breastfeeding</button></span>
    <span class="opd-grow"></span>
    <button type="button" class="btn" data-opd-edit-pt>Edit patient</button><button type="button" class="btn primary" data-opd-new>New patient</button>
    <div class="opd-ptcheck" data-opd-pt-check role="status" hidden><span data-opd-pt-stale></span>
      <button type="button" class="btn" data-opd-pt-ok>Same details</button></div></div>
  <nav class="opd-steps" aria-label="OPD steps">${STEPS.map(([id, t]) => `<button type="button" data-opd-step="${id}">${t}</button>`).join("")}</nav>
  <div class="opd-grid">
    <div class="opd-left">
      <section class="opd-sec" id="opd-history"><div class="opd-card"><h2>History</h2>
        <div class="opd-field"><label class="opd-fl" for="opd-cc">Chief complaints</label>
          <textarea id="opd-cc" rows="1" data-opd-cc placeholder="Type it your way, e.g. fever x5d cough 2 days"></textarea>
          <div class="opd-found" data-opd-found aria-live="polite"></div>
          <div class="opd-sites" data-opd-sites role="group" hidden></div></div>
        <div class="opd-pills" role="group" aria-label="More history">${OPD.HISTORY_FIELDS.map(pill).join("")}</div>
        ${OPD.HISTORY_FIELDS.map(fieldBlock).join("")}
      </div></section>
      ${["approach", "ddx", "exam", "ix", "rx", "refs"].map(id => `<section class="opd-sec" id="opd-${id}" data-opd-sec="${id}"></section>`).join("\n      ")}
    </div>
    <aside class="opd-note" data-opd-note data-open="false" aria-label="EMR note">
      <div class="opd-notehead"><h2>EMR note</h2>
        <button type="button" class="opd-notetoggle" data-opd-notetoggle aria-expanded="false" aria-controls="opd-notebody"><b>EMR note</b> <small data-opd-notelines></small></button>
        <button type="button" class="opd-mini" data-opd-rebuild hidden title="Write the note again from the left side">Rebuild</button>
        <button type="button" class="btn primary" data-opd-copy>Copy</button></div>
      <p class="opd-notebad" data-opd-notebad role="alert" hidden></p>
      <p class="opd-noteout" data-opd-noteout role="status" hidden></p>
      <div class="opd-notebody" id="opd-notebody">
        <textarea data-opd-note-text rows="3" aria-label="EMR note: fills itself in, and you can edit it" placeholder="Fills in as you go. You can edit it."></textarea>
        <p class="opd-missed" data-opd-missed role="status" hidden></p>
      </div>
    </aside>
  </div>
  <p class="opd-foot" data-opd-foot>${SAVED}</p>
</div>`;

  // a box as tall as its text; the note stops at the window's height (css) and scrolls inside
  function grow(t) {
    if (!t.offsetParent && t.offsetHeight === 0) return;
    const y = t.scrollTop;
    t.style.overflowY = "hidden";                  // measured without a scroll bar taking up width
    t.style.height = "auto";
    t.style.height = t.scrollHeight + t.offsetHeight - t.clientHeight + "px";
    if (t.scrollHeight > t.clientHeight + 2) t.style.overflowY = "auto";
    t.scrollTop = y;
  }

  function drawInputs(S) {
    const cc = S.root.querySelector("[data-opd-cc]");
    cc.value = S.consult.cc || "";
    grow(cc);
    S.root.querySelectorAll("[data-opd-field]").forEach(t => { t.value = S.consult[t.dataset.opdField] || ""; });
  }

  /* ---------- top bar, detected complaints, history buttons ---------- */
  function paintTop(S) {
    const R = S.root, { fac, size } = S.fac, pt = S.pt, c = S.consult;
    R.querySelectorAll("[data-opd-fac]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.opdFac === fac)));
    const sizes = R.querySelector("[data-opd-sizes]");
    if (fac !== "DH") sizes.innerHTML = "";
    else if (!sizes.childElementCount) {
      sizes.innerHTML = `<span class="opd-small" id="opd-size-l">Beds</span><div class="opd-seg opd-seg-sm" role="group" aria-labelledby="opd-size-l">${
        OPD.DH_SIZES.map(z => `<button type="button" data-opd-size="${z}" aria-pressed="false">${SIZE_LABEL[z]}</button>`).join("")}</div>`;
    }
    sizes.querySelectorAll("[data-opd-size]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.opdSize === size)));
    let line = OPD.patientLine(pt, c);
    if (pt && line && pt.crcl != null) line += ` · CrCl ${pt.crcl} mL/min`;
    if (S.ptStale) line += (line ? " · previous patient: " : "Previous patient: ") + (OPD.patientLine(S.ptStale) || S.stale.join(", "));
    R.querySelector("[data-opd-patient]").textContent = line || "Set patient";
    R.querySelector("[data-opd-pt-check]").hidden = !S.ptStale;
    if (S.ptStale) R.querySelector("[data-opd-pt-stale]").textContent = (pt ? `Still the previous patient's: ${S.stale.join(", ")}. Change this` : "These are the previous patient's details. Update them") +
      " in the Patient panel, or confirm it is right for this patient. Until then it is left out of the note and the doses.";
    const preg = OPD.showPregnancyToggles(pt);
    R.querySelector("[data-opd-pregwrap]").hidden = !preg;
    R.querySelector("[data-opd-preg]").setAttribute("aria-pressed", String(!!c.pregnant));
    R.querySelector("[data-opd-bf]").setAttribute("aria-pressed", String(!!c.breastfeeding));
    OPD.HISTORY_FIELDS.forEach(([k]) => {
      const b = R.querySelector(`[data-opd-open="${k}"]`), w = R.querySelector(`[data-opd-fwrap="${k}"]`), show = k !== "obs" || preg;
      b.hidden = !show;
      b.dataset.filled = String(!!String(c[k] || "").trim());
      b.setAttribute("aria-expanded", String(!!S.open[k]));
      w.hidden = !show || !S.open[k];
    });
  }

  function paintFound(S, V) {
    const el = S.root.querySelector("[data-opd-found]"), chip = (cls, html) => `<span class="opd-chip opd-chip-${cls}">${html}</span>`;
    const parts = V.parsed.found.map(f => chip("ok", esc((f.status === "covered" ? "Covered under " : "") + f.title + (f.sites && f.sites.length ? " · " + siteNames(S.o.data.presentations[f.id], f.sites) : "") + (f.days != null ? " · " + OPD.daysLabel(f.days) : ""))));
    if (V.parsed.planned.length) parts.push(chip("no", esc("Not written yet: " + V.parsed.planned.join(", "))));
    if (!parts.length && String(S.consult.cc || "").trim().length > 2) parts.push(chip("no", `Not recognised · <a href="#/az">search Diseases A–Z</a>`));
    const html = parts.join("");
    if (S.found !== html) { S.found = html; el.innerHTML = html; }
    paintSites(S, V);
  }

  const siteNames = (p, ids) => [...new Set(p.sites.filter(s => ids.includes(s.id)).flatMap(s => s.label.toLowerCase().split(", ")))].join(", ");     // "after an injury" once, for two joints
  // one line of buttons, only while the complaint needs a site and none is written; sitesAsk: what the line is called
  function paintSites(S, V) {
    const el = S.root.querySelector("[data-opd-sites]"), f = V.found.find(x => x.sites && !x.sites.length), on = f ? f.id : "";
    if (el.dataset.for === on) return;
    el.dataset.for = on;
    el.hidden = !f;
    if (!f) { el.innerHTML = ""; return; }
    const p = S.o.data.presentations[f.id], ask = p.sitesAsk || { label: "Where?", aria: "Where is the pain?" };
    el.setAttribute("aria-label", ask.aria);
    el.innerHTML = `<b class="opd-label">${esc(ask.label)}</b>${p.sites.flatMap(s => s.buttons || []).map(b =>
      `<button type="button" class="opd-toggle" data-opd-site="${esc(b.text)}">${esc(b.label)}</button>`).join("")}`;
  }

  /* ---------- sections ---------- */
  const ROLE_LABEL = { "first-line": "First-line", alternative: "Alternative", severe: "Severe or pre-referral", avoid: "Avoid" };
  const CLUE_FIELDS = ["hpi", "pmh", "psh", "drug", "obs", "fhx", "social"];
  const isTyping = el => !!el && el.matches("textarea, input:not([type=checkbox])");

  // how to find the same control again after its section is redrawn
  function handleOf(el) {
    const fold = el.matches("summary") && el.parentElement.dataset.opdFold;
    if (fold) return `[data-opd-fold="${CSS.escape(fold)}"]>summary`;
    const a = [...el.attributes].find(x => x.name.startsWith("data-opd-"));
    return a ? `[${a.name}="${CSS.escape(a.value)}"]` : null;
  }

  function setSec(S, name, html) {
    if (S.keys[name] === html) return;
    const sec = S.root.querySelector(`[data-opd-sec="${name}"]`), on = sec.contains(document.activeElement) ? document.activeElement : null;
    if (isTyping(on)) { S.waiting = true; return; }        // redrawn when the doctor leaves the box
    const back = on && handleOf(on);
    sec.querySelectorAll("details[data-opd-fold]").forEach(d => { S.fold[d.dataset.opdFold] = d.open; });   // open rows stay open
    S.keys[name] = html;
    sec.innerHTML = html;
    sec.querySelectorAll("details[data-opd-fold]").forEach(d => { d.open = !!S.fold[d.dataset.opdFold]; });
    const again = back && sec.querySelector(back);
    if (again) again.focus({ preventScroll: true });
  }

  const pageLink = (page, text) => (page ? `<a href="#/d/${esc(page)}">${esc(text)}</a>` : "");

  function viewOf(S) {
    const data = S.o.data, c = S.consult, child = OPD.isChild(S.pt);
    // what was found on examination counts as a clue too; the ready-made normal sentences do not
    const found1 = id => OPD.findingText(c.exam[id], data.exam[id].normal), lines = Object.keys(c.exam).filter(id => data.exam[id]), findings = lines.map(found1);
    const parsed = OPD.readComplaints(c.cc, [c.hpi, ...lines.filter(id => data.exam[id].system === "abdomen").map(found1)].filter(Boolean).join("\n"), data, S.pt), found = child ? [] : parsed.found;
    const text = [c.cc, ...CLUE_FIELDS.map(k => c[k]), ...findings].filter(Boolean).join("\n");
    const A = OPD.assemble(found, data, text, S.pt, { pregnant: OPD.showPregnancyToggles(S.pt) && !!c.pregnant });
    const typed = Object.keys(c.exam).filter(id => String(c.exam[id] || "").trim());
    const any = !!String(c.cc || "").trim() || typed.length > 0 || Object.values(c.vitals).some(v => String(v || "").trim());
    // a differential that is ticked, or whose medicine is, stays on the left when the complaint no longer asks for it
    const asked = new Set([...Object.keys(c.dx), ...Object.keys(c.rx).map(k => k.slice(0, k.lastIndexOf(":")))].filter(id => data.ddx[id] && !A.ddx.some(d => d.id === id)));
    const extra = [...asked].map(id => ({ id, name: data.ddx[id].name, short: data.ddx[id].short || data.ddx[id].name, page: data.ddx[id].page || null, tag: "", clues: [], extra: true }));
    const split = OPD.splitDdx(A.ddx);
    return { parsed, found, A, text, child, any, ddx: [...A.ddx, ...extra], split: { top: [...split.top, ...extra], more: split.more }, exam: any ? OPD.examPlan(A, found, data, typed, S.pt, text) : [] };
  }

  const BRIEF = [["course", "Time course"], ["likely", "Likely"], ["miss", "Don't miss"], ["ask", "Ask"], ["look", "Look for"], ["do", "Do"], ["avoid", "Avoid"]];

  function approachHtml(S, V) {
    const data = S.o.data, written = Object.values(data.presentations).map(p => esc(p.title)).join(", ") || "none";
    if (V.child) return `<div class="opd-card opd-notice" data-opd-child-notice>Child presentations are not written yet. Use the disease chapters for children: <a href="#/az">Diseases A–Z</a>.</div>`;
    if (!V.found.length) return `<div class="opd-card opd-notice">${V.any ? "No approach is written for this yet; the examination and the note still work." : "Type a complaint to see the approach."} Written so far: ${written}.</div>`;
    const b = OPD.buildBrief(V.A, V.found, data, { text: V.text, pt: S.pt, fac: S.fac.fac, size: S.fac.size, pregnant: OPD.showPregnancyToggles(S.pt) && !!S.consult.pregnant });
    const danger = t => { const i = t.indexOf(": "); return `<li><b>${esc(t.slice(0, i))}</b>: ${esc(t.slice(i + 2))}</li>`; };
    const rows = BRIEF.filter(([k]) => b[k].length).map(([k, label]) => {
      const body = k === "miss" ? `<ul class="opd-miss">${b.miss.map(danger).join("")}</ul>${b.more.length ? `<details class="opd-more" data-opd-fold="missmore"><summary>${b.more.length} more</summary><ul class="opd-miss">${b.more.map(danger).join("")}</ul></details>` : ""}`
        : (k === "do" && b.act.length ? `<ul class="opd-lines opd-act" data-opd-act>${b.act.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : "") + `<ul class="${k === "course" ? "opd-lines" : "opd-inl"}">${b[k].map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
      return `<div class="opd-brow" data-opd-brief="${k}"><dt>${label}</dt><dd>${body}</dd></div>`;
    }).join("");
    return `<div class="opd-card opd-brief"><h2>Approach</h2><dl>${rows}</dl>${fullApproach(S, V)}</div>`;
  }

  // Murtagh's longer approach: the same heading in two complaints becomes one block
  function fullApproach(S, V) {
    const byTitle = new Map(), many = V.found.length > 1;
    V.A.approach.filter(b => !/red flag/i.test(b.title)).forEach(b => { if (!byTitle.has(b.title)) byTitle.set(b.title, []); byTitle.get(b.title).push(b); });
    const also = V.found.map(f => S.o.data.presentations[f.id].alsoConsider).filter(Boolean);
    if (!byTitle.size && !also.length) return "";
    const list = pts => `<ul>${pts.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const blocks = [...byTitle].map(([title, bs]) => `<div class="opd-block" data-opd-approach-block><h3>${esc(title)}</h3>${
      bs.map(b => (many ? `<h4>${esc(b.presTitle)}</h4>` : "") + list(b.points)).join("")}</div>`).join("");
    return `<details class="opd-more" data-opd-fold="full"><summary>Full approach <small>Murtagh, adapted for Bhutan</small></summary>
      <div class="opd-blocks">${blocks}</div>${also.length ? `<p class="opd-also" data-opd-also>${also.map(esc).join(" ")}</p>` : ""}</details>`;
  }

  const SYS = Object.fromEntries(OPD.EXAM_SYSTEMS);
  function ddxRow(S, d) {
    const full = S.o.data.ddx[d.id] || {};
    const chips = d.clues.filter(c => c.state).map(c => `<span class="opd-clue" data-clue="${c.state}">${c.state === "yes" ? "✓" : "✗"} ${esc(c.text)}</span>`).join("");
    const look = (full.look || []).map(x => `<li>${esc(SYS[x.sys] || "")}: ${esc(x.text)}</li>`).join("");
    return `<div class="opd-row" data-opd-ddx="${esc(d.id)}">
      <input type="checkbox" class="opd-tick" data-opd-dx="${esc(d.id)}" aria-label="Add ${esc(d.short)} to the note">
      <details data-opd-fold="ddx-${esc(d.id)}"><summary><b>${esc(d.short)}</b>${/miss/i.test(d.tag) ? ` <span class="opd-tag opd-tag-miss">${esc(d.tag)}</span>` : ""}${d.extra ? ` <span class="opd-tag">Ticked earlier</span>` : ""}</summary>
        <div class="opd-rowbody">${chips ? `<div class="opd-clues">${chips}</div>` : ""}
          ${(full.ask || []).length ? `<div><b class="opd-label">Ask</b><ul class="opd-ask">${full.ask.map(q => `<li>${esc(q)}</li>`).join("")}</ul></div>` : ""}
          ${look ? `<div><b class="opd-label">Look for</b><ul class="opd-ask">${look}</ul></div>` : ""}
          ${pageLink(d.page, `Open the chapter: ${d.name} →`)}</div></details></div>`;
  }

  function ddxHtml(S, V) {
    if (!V.ddx.length) return "";
    const { top, more } = V.split;
    return `<div class="opd-card"><div class="opd-cardhead"><h2>Differentials</h2><span class="opd-small">Tick to add to the note</span></div>
      <div class="opd-rows opd-rows2">${top.map(d => ddxRow(S, d)).join("")}</div>
      ${more.length ? `<details class="opd-more" data-opd-fold="ddxmore"><summary>More differentials (${more.length})</summary><div class="opd-rows opd-rows2">${more.map(d => ddxRow(S, d)).join("")}</div></details>` : ""}</div>`;
  }

  const VITAL_PH = { T: "°C", P: "/min", BP: "mmHg", RR: "/min", SpO2: "%", CRT: "e.g. 2 s" };
  function examHtml(S, V) {
    if (!V.exam.length) return "";
    const row = (id, label, hint, body) => `<details class="opd-row" data-opd-sys="${id}" data-opd-fold="ex-${id}"><summary><b>${esc(label)}</b> <span class="opd-sum" data-opd-sum="${id}"></span><span class="opd-hint" data-opd-hint="${id}">${esc(hint)}</span></summary><div class="opd-rowbody">${body}</div></details>`;
    const vitals = `<div class="opd-vitals">${OPD.VITALS.map(([k]) => `<label class="opd-vital"><span>${OPD.vitalLabel(k)}</span><input class="opd-in" data-opd-vital="${k}" autocomplete="off" placeholder="${esc(VITAL_PH[k] || "")}"></label>`).join("")}</div>`;
    const rows = V.exam.map(x => {
      const look = x.look.length ? `<ul class="opd-looklist">${x.look.map(l => `<li>${esc(l.text)} <small>${esc(l.names.join(", "))}</small></li>`).join("")}</ul>` : "";
      const lines = x.lines.map(l => `<div class="opd-exline"><label for="opd-x-${esc(l.id)}">${esc(l.label)}</label>
        <input class="opd-in" id="opd-x-${esc(l.id)}" data-opd-exam="${esc(l.id)}" autocomplete="off" placeholder="${esc(l.placeholder || l.normal)}">
        <button type="button" class="opd-mini" data-opd-normal="${esc(l.id)}" title="${esc(l.normal)}" aria-label="${esc(l.label)}: normal">Normal</button></div>`).join("");
      return row(x.id, x.label, x.hint.slice(0, 3).join(", "), look + lines);
    }).join("");
    return `<div class="opd-card"><div class="opd-cardhead"><h2>Examination</h2><span class="opd-small">Open a row to see what to look for</span></div><div class="opd-rows">${row("vitals", "Vitals", "T, P, BP, RR, SpO₂, CRT", vitals)}${rows}</div></div>`;
  }

  /* tests of the differentials shown, plus those of any other differential ticked and any test already ticked */
  function testList(S, V) {
    const c = S.consult, all = OPD.testRows(V.ddx, S.o.data, S.fac.fac, S.fac.size, Object.keys(c.ix), S.pt);
    const near = new Set(OPD.testRows(V.ddx.filter(d => V.split.top.includes(d) || c.dx[d.id]), S.o.data, S.fac.fac, S.fac.size, null, S.pt).map(r => r.id));
    return all.filter(r => near.has(r.id) || c.ix[r.id]);
  }

  function availText(r, S) {
    const { status, from } = r.avail;
    if (status === "yes") return "✓ Done here";
    if (status === "selected") return "Some hospitals: check";
    if (status === "no") return from ? `From ${OPD.levelLabel(from)}` : "Not here";
    return "Check locally";
  }

  function ixHtml(S, V) {
    const rows = testList(S, V);
    if (!rows.length) return "";
    return `<div class="opd-card"><h2>Investigations</h2>
      <table class="opd-table"><thead><tr><th scope="col">Order</th><th scope="col">Test</th><th scope="col">For differential</th><th scope="col">At your facility</th></tr></thead>
      <tbody>${rows.map(r => { const name = r.test.short || r.test.name, more = r.names.length - 3;
        return `<tr><td><input type="checkbox" id="opd-t-${esc(r.id)}" data-opd-test="${esc(r.id)}" aria-label="Order ${esc(name)}"></td>
          <td><label for="opd-t-${esc(r.id)}" title="${esc(r.test.name)}">${esc(name)}</label></td>
          <td title="${esc(r.names.join(", "))}">${esc(r.names.slice(0, 3).join(", "))}${more > 0 ? ` <small>+${more}</small>` : ""}</td>
          <td><span class="opd-avail opd-avail-${r.avail.status}" data-opd-avail="${esc(r.id)}" data-status="${r.avail.status}" title="${esc(r.test.where || "")}">${esc(availText(r, S))}</span></td></tr>`; }).join("")}</tbody></table></div>`;
  }

  function rxView(S, V) {
    const data = S.o.data, pt = S.pt, c = S.consult, preg = OPD.showPregnancyToggles(pt);
    const ctx = S.ctx = { allergy: c.allergy, pregnant: preg && !!c.pregnant, breastfeeding: preg && !!c.breastfeeding,
      ageY: pt ? pt.ageY : null, crcl: pt ? pt.crcl : null, child: V.child };
    const ids = V.ddx.map(d => d.id), mine = Object.keys(c.dx).filter(id => ids.includes(id));   // ticked first, as ticked
    return OPD.treatmentFor([...mine, ...ids.filter(id => !mine.includes(id))], data, S.o.formulary, S.fac.fac, ctx, pt);
  }

  // "#/drug/<id>" in the content names one of the app's clinical drug cards, opened through data-drug (app.js);
  // without that card, link the medicine's entry in the drug library (#/drug/<NEML key>)
  function drugLink(o, S) {
    const x = o.option, m = /^#\/drug\/([a-z0-9_-]+)$/.exec(x.link || "");
    if (m && S.o.cards[m[1]]) return `<a class="opd-dlink" href="#" data-drug="${esc(m[1])}">Drug card →</a>`;
    if (o.drug) return `<a class="opd-dlink" href="#/drug/${esc(encodeURIComponent(o.drug.k))}">In the drug library →</a>`;
    return x.link && !m ? `<a class="opd-dlink" href="${esc(x.link)}">Drug card →</a>` : "";
  }

  function optionHtml(o, S, hidden) {
    const fac = S.fac.fac, x = o.option, role = x.role || "";
    const stock = o.avail.here ? `✓ Stocked at ${fac}` : `Not at ${fac}${o.avail.from ? " · from " + o.avail.from : ""}`;
    // one that no longer suits the patient can only be taken off
    const tick = role === "avoid" || (hidden && !S.consult.rx[o.key]) ? "" : `<input type="checkbox" class="opd-tick" data-opd-tick="${esc(o.key)}" aria-label="Add ${esc(OPD.shortFormulation(x.formulation))} to the note">`;
    return `<div class="opd-opt opd-role-${esc(role)}" data-opd-opt="${esc(o.key)}" data-status="${o.safety.status}">
      ${tick}<div class="opd-optbody">
        <div class="opd-opttop"><span class="opd-role">${ROLE_LABEL[role] || esc(role)}</span><b>${esc(OPD.shortFormulation(x.formulation))}</b>
          <span class="opd-stock ${o.avail.here ? "opd-stock-ok" : "opd-stock-no"}" data-opd-stock>${esc(stock)}</span></div>
        <div class="opd-dose">${esc(o.dose)}</div>
        ${o.safety.reasons.length ? `<div class="${hidden ? "opd-why" : "opd-warn"}">${o.safety.reasons.map(esc).join("<br>")}</div>` : ""}
        ${o.safety.info.length ? `<div class="opd-small">${o.safety.info.map(esc).join(" ")}</div>` : ""}
        ${x.note ? `<div class="opd-onote">${esc(x.note)}</div>` : ""}
        ${o.f && o.f.r ? `<div class="opd-small">NEML: ${esc(o.f.r)}</div>` : ""}
        ${drugLink(o, S)}
      </div></div>`;
  }

  function rxRow(S, V, g) {
    const d = V.ddx.find(x => x.id === g.ddx), shown = g.options.filter(o => o.safety.status !== "hide"), hid = g.options.filter(o => o.safety.status === "hide");
    return `<details class="opd-row" data-opd-group="${esc(g.ddx)}" data-opd-fold="rx-${esc(g.ddx)}"><summary><b>${esc(d.short)}</b> <span class="opd-sum" data-opd-chosen="${esc(g.ddx)}"></span></summary><div class="opd-rowbody">
      ${g.verdict ? `<p class="opd-verdict" data-opd-verdict="${esc(g.ddx)}">${esc(g.verdict)}</p>` : ""}
      ${shown.map(o => optionHtml(o, S, false)).join("")}
      ${g.options.length ? "" : `<p class="opd-small">No medicine is listed for this here. ${pageLink(d.page, "Open the chapter →")}</p>`}
      ${hid.length ? `<details class="opd-hidden" data-opd-fold="hid-${esc(g.ddx)}"><summary>Not suitable for this patient (${hid.length})</summary>${hid.map(o => optionHtml(o, S, true)).join("")}</details>` : ""}
    </div></details>`;
  }

  function rxHtml(S, V, T) {
    if (!T.groups.length) return "";
    const near = new Set(V.split.top.map(d => d.id));
    const top = T.groups.filter(g => near.has(g.ddx) || S.consult.dx[g.ddx]), more = T.groups.filter(g => !top.includes(g));
    const alerts = OPD.contextAlerts(S.consult, S.o.data.alerts);
    return `<div class="opd-card"><h2>Treatment</h2>
      ${OPD.allergyUnread(S.consult.allergy, S.o.data, S.o.formulary) ? `<div class="opd-alert" data-opd-allergy-unread>No medicine was recognised in the allergy box, so nothing is held back for it. Check the medicines yourself.</div>` : ""}
      ${alerts.map(a => `<div class="opd-alert" data-opd-alert="${esc(a.id)}">${esc(a.text)}</div>`).join("")}
      <div class="opd-rows">${top.map(g => rxRow(S, V, g)).join("")}</div>
      ${more.length ? `<details class="opd-more" data-opd-fold="rxmore"><summary>More (${more.length})</summary><div class="opd-rows">${more.map(g => rxRow(S, V, g)).join("")}</div></details>` : ""}</div>`;
  }

  function refsHtml(S, V, T) {
    const data = S.o.data, ids = [];
    const add = list => (list || []).forEach(id => { if (data.sources[id] && !ids.includes(id)) ids.push(id); });
    V.found.forEach(f => add(data.presentations[f.id].sources));
    V.A.approach.forEach(b => add(b.sources));
    V.ddx.forEach(d => add((data.ddx[d.id] || {}).sources));
    testList(S, V).forEach(r => add(r.test.sources));
    T.groups.forEach(g => g.options.forEach(o => add(o.option.sources)));
    if (V.found.length) OPD.contextAlerts(S.consult, data.alerts).forEach(a => add(a.sources));
    if (!ids.length) return "";
    return `<details class="opd-card opd-refs" data-opd-fold="refs"><summary>Sources</summary>
      <p class="opd-small">Medicines follow the NEML 2025 level lists${S.fac.fac === "THC" ? " (it has no THC level, so THC uses the PHC list)" : ""}; tests follow the MoH Health Service Standard 2019. Your own store or laboratory may differ.</p>
      <ol class="opd-reflist" data-opd-sources>${ids.map(id => { const s = data.sources[id];
        return `<li>${esc(s.cite)}${s.url ? ` <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url)}</a>` : ""}</li>`; }).join("")}</ol></details>`;
  }

  /* ---------- what the doctor typed and ticked goes back into the controls ---------- */
  function syncControls(S, V, T) {
    const R = S.root, c = S.consult, text = (sel, t) => { const el = R.querySelector(sel); if (el && el.textContent !== t) el.textContent = t; };
    [["dx", "Dx"], ["ix", "Test"], ["rx", "Tick"]].forEach(([k, d]) => R.querySelectorAll(`[data-opd-${d.toLowerCase()}]`).forEach(x => { x.checked = !!c[k][x.dataset["opd" + d]]; }));
    R.querySelectorAll("[data-opd-vital]").forEach(x => { if (x !== document.activeElement) x.value = c.vitals[x.dataset.opdVital] || ""; });
    R.querySelectorAll("[data-opd-exam]").forEach(x => { if (x !== document.activeElement) x.value = c.exam[x.dataset.opdExam] || ""; });
    const sum = (id, t) => { text(`[data-opd-sum="${id}"]`, t); const h = R.querySelector(`[data-opd-hint="${id}"]`); if (h) h.hidden = !!t; };
    sum("vitals", V.vitals);
    V.exam.forEach(x => sum(x.id, x.lines.map(l => String(c.exam[l.id] || "").trim()).filter(Boolean).join("; ")));
    T.groups.forEach(g => { const n = g.options.filter(o => c.rx[o.key] && o.safety.status !== "hide").length; text(`[data-opd-chosen="${CSS.escape(g.ddx)}"]`, n ? `✓ ${n} in the note` : ""); });
  }

  /* ---------- the note ---------- */
  function paintNote(S, V, T) {
    const c = S.consult, ta = S.root.querySelector("[data-opd-note-text]");
    const rx = T.groups.flatMap(g => g.options.filter(o => o.option.role !== "avoid").map(o => ({ key: o.key, short: V.ddx.find(d => d.id === g.ddx).short,
      formulation: o.option.formulation, dose: o.dose, ...(o.safety.status === "hide" ? { off: true, why: o.safety.why } : {}) })));
    const next = OPD.noteBlocks(c, S.pt, { exam: V.exam.flatMap(x => x.lines), ddx: V.ddx, tests: S.o.data.tests, rx });
    const vit = next.find(b => b.k === "vitals");
    V.vitals = vit ? Object.values(vit.items).join(", ") : "";
    if (JSON.stringify(next) !== JSON.stringify(c.note.prev.map(({ held, was, ...b }) => b))) {
      const was = c.note.text, m = OPD.mergeNote(was, c.note.prev, next), same = m.text === OPD.noteText(m.prev);
      c.note = { text: m.text, prev: m.prev, kept: same ? [] : [...new Set([...(c.note.kept || []), ...m.kept])] };   // said until the doctor edits the note
      save(S);
      if (m.text !== was) S.noteLine = m.line;
    }
    if (ta.value !== c.note.text) ta.value = c.note.text;
    S.bad = OPD.unsuitable(S.o.data, S.o.formulary, S.ctx, c.note.prev);
    noteState(S);
    if (S.noteLine != null && ta !== document.activeElement && ta.scrollHeight > ta.clientHeight + 4)
      ta.scrollTop = (S.noteLine / Math.max(1, c.note.text.split("\n").length)) * ta.scrollHeight - ta.clientHeight / 2;
    S.noteLine = null;
  }

  function noteState(S) {
    const R = S.root, n = S.consult.note, lines = n.text.split("\n").filter(l => l.trim()).length;
    R.querySelector("[data-opd-rebuild]").hidden = n.text === OPD.noteText(n.prev);
    const say = (sel, t) => { const el = R.querySelector(sel); el.hidden = !t; if (el.textContent !== t) el.textContent = t; };
    const why = x => String(x.why || "").replace(/\.$/, ""), named = x => why(x).toLowerCase().startsWith(x.name.split(" ")[0].toLowerCase());
    const list = a => a.map(x => (!why(x) ? x.name : named(x) ? why(x) : `${x.name} (${why(x)})`)).join("; "), kept = n.kept || [];
    const bad = OPD.noteWarnings(n.text, n.prev, S.bad), out = n.prev.filter(b => b.s === "rx" && b.off && b.was === "out");
    say("[data-opd-notebad]", bad.length ? `Not suitable for this patient, but still in the note: ${list(bad)}. Change that line, or check the patient's details.` : "");
    say("[data-opd-noteout]", out.length ? `Taken out of the note: ${list(out)}.` : "");
    say("[data-opd-missed]", kept.length ? `Changed on the left, but your own wording was kept in the note: ${kept.join(", ")}. Check it, or press Rebuild.` : "");
    R.querySelector("[data-opd-notelines]").textContent = (lines ? `${lines} line${lines === 1 ? "" : "s"}` : "empty") + (kept.length ? " · check the wording" : "");
    grow(R.querySelector("[data-opd-note-text]"));
  }

  function paint(S) {
    const V = viewOf(S), T = rxView(S, V);
    S.waiting = false;
    paintTop(S);
    paintFound(S, V);
    setSec(S, "approach", approachHtml(S, V));
    setSec(S, "ddx", ddxHtml(S, V));
    setSec(S, "exam", examHtml(S, V));
    setSec(S, "ix", ixHtml(S, V));
    setSec(S, "rx", rxHtml(S, V, T));
    setSec(S, "refs", refsHtml(S, V, T));
    paintNote(S, V, T);
    syncControls(S, V, T);
  }

  /* ---------- listening ---------- */
  const save = S => {
    const ok = OPD.saveConsult(S.o.store, S.consult, S.o.now()), foot = S.root && S.root.querySelector("[data-opd-foot]");
    if (foot) { foot.textContent = ok ? SAVED : NOT_SAVED; foot.dataset.bad = String(!ok); }
  };
  const patientRaw = S => { try { return S.o.store.getItem("cdg-patient"); } catch (e) { return null; } };
  function refreshPt(S) {
    const raw = patientRaw(S), c = S.consult;
    S.ptStale = null; S.stale = [];
    if (c.ptPrev != null) {
      const x = raw ? OPD.splitPatient(raw, c.ptPrev, c.ptOwn) : { stale: [] };
      if (x.stale.length) {
        if (String(c.ptOwn || "") !== String(x.own)) { c.ptOwn = x.own; save(S); }
        S.ptStale = x.old; S.stale = x.stale; S.pt = x.pt;
        return;
      }
      delete c.ptPrev; delete c.ptOwn;
      save(S);
    }
    S.pt = OPD.readPatient(S.o.store);
  }

  function onChange(S, e) {
    const t = e.target, d = t.dataset;
    const [part, id] = d.opdDx ? ["dx", d.opdDx] : d.opdTest ? ["ix", d.opdTest] : d.opdTick ? ["rx", d.opdTick] : [];
    if (!part) return;
    if (t.checked) S.consult[part][id] = true; else delete S.consult[part][id];
    save(S);
    paint(S);
  }

  function onInput(S, e) {
    const t = e.target, c = S.consult;
    if (t.matches("[data-opd-note-text]")) {
      c.note.text = t.value;
      c.note.kept = [];
      save(S);
      noteState(S);
      return;
    }
    if (t.matches("[data-opd-cc]")) c.cc = t.value;
    else if (t.matches("[data-opd-field]")) c[t.dataset.opdField] = t.value;
    else if (t.matches("[data-opd-vital]")) c.vitals[t.dataset.opdVital] = t.value;
    else if (t.matches("[data-opd-exam]")) c.exam[t.dataset.opdExam] = t.value;
    else return;
    if (t.matches("textarea")) grow(t);
    save(S);
    const y = t.getBoundingClientRect().top;
    paint(S);
    // the box being typed in stays put when a card above it grows; other browsers than Safari do this themselves
    if (!ANCHORS) window.scrollBy({ top: t.getBoundingClientRect().top - y, behavior: "instant" });
  }

  function onClick(S, e) {
    const b = e.target.closest("button");
    if (!b || !S.root.contains(b)) return;
    const d = b.dataset, c = S.consult;
    if (d.opdFac) { S.fac = { fac: d.opdFac, size: d.opdFac === "DH" ? S.fac.size : null }; OPD.saveFacility(S.o.store, S.fac); }
    else if (d.opdSize) { S.fac = { fac: "DH", size: d.opdSize }; OPD.saveFacility(S.o.store, S.fac); }
    else if ("opdPreg" in d) { c.pregnant = !c.pregnant; save(S); }
    else if ("opdBf" in d) { c.breastfeeding = !c.breastfeeding; save(S); }
    else if ("opdPtOk" in d) { delete c.ptPrev; delete c.ptOwn; save(S); refreshPt(S); }
    else if ("opdEditPt" in d) { const p = document.getElementById("ptBtn"); if (p) p.click(); return; }
    else if ("opdNew" in d) {
      if (!S.o.confirm("Start a new patient? This clears the whole consult and the note on this device.")) return;
      S.consult = OPD.emptyConsult();
      S.root.querySelectorAll("details[data-opd-fold]").forEach(d => { d.open = false; });
      S.open = {}; S.fold = {};
      setNoteOpen(S, false);
      const raw = patientRaw(S);
      if (raw) S.consult.ptPrev = raw;
      save(S); refreshPt(S); drawInputs(S); paint(S);
      const p = document.getElementById("ptBtn");
      if (p && raw) p.click();
      return;
    } else if (d.opdOpen) {
      const k = d.opdOpen;
      S.open[k] = !S.open[k];
      paintTop(S);
      if (S.open[k]) { const f = S.root.querySelector(`[data-opd-field="${k}"]`); grow(f); f.focus(); }
      return;
    } else if (d.opdSite) {
      const box = S.root.querySelector("[data-opd-cc]");
      c.cc = box.value = OPD.addSite(c.cc, d.opdSite, S.o.data, S.pt);
      grow(box);
      save(S);
      box.focus({ preventScroll: true });          // the button just pressed is gone
      box.setSelectionRange(box.value.length, box.value.length);
    } else if (d.opdNormal) {
      const line = S.o.data.exam[d.opdNormal];
      if (!line) return;
      c.exam[d.opdNormal] = line.normal || "";
      save(S);
    } else if ("opdNkda" in d) {
      c.allergy = NKDA; S.root.querySelector('[data-opd-field="allergy"]').value = NKDA; save(S);
    } else if ("opdCopy" in d) {
      OPD.copyText(S.root.querySelector("[data-opd-note-text]").value).then(ok => {
        b.textContent = ok ? "Copied" : "Copy failed: select the text";
        setTimeout(() => { b.textContent = "Copy"; }, 1500);
      });
      return;
    } else if ("opdRebuild" in d) {
      if (!S.o.confirm("Write the note again from the left side? What you changed in the note by hand will be lost.")) return;
      c.note = { text: "", prev: [], kept: [] };
    } else if ("opdNotetoggle" in d) {
      setNoteOpen(S, S.root.querySelector("[data-opd-note]").dataset.open !== "true");
      return;
    } else if (d.opdStep) {
      const sec = S.root.querySelector("#opd-" + d.opdStep);
      if (sec) (sec.childElementCount ? sec : S.root.querySelector("#opd-history")).scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    } else return;
    paint(S);
  }

  // under 900 px the note is a bar at the bottom of the window; this opens and closes it
  function setNoteOpen(S, open) {
    const n = S.root.querySelector("[data-opd-note]");
    n.dataset.open = String(open);
    n.querySelector("[data-opd-notetoggle]").setAttribute("aria-expanded", String(open));
    if (open) grow(n.querySelector("[data-opd-note-text]"));
  }

  /* ---------- the Patient panel lives outside the screen: listen at document level, once ---------- */
  function onPatientPanel(e) {
    if (!live || !document.contains(live.root)) return;
    if (!(e.target instanceof Element) || !e.target.closest("#ptWrap")) return;
    refreshPt(live);
    paint(live);
  }

  OPD.render = (el, opts) => {
    const o = Object.assign({ store: window.localStorage, data: window.OPD_DATA, formulary: window.FORMULARY,
      now: () => Date.now(), confirm: m => window.confirm(m), cards: (window.GUIDE && window.GUIDE.drugs) || {} }, opts);
    const S = { o, consult: OPD.loadConsult(o.store, o.now()), fac: OPD.loadFacility(o.store), open: {}, fold: {}, keys: {} };
    if (S.consult.ptPrev != null) save(S);
    refreshPt(S);
    el.innerHTML = shell();
    S.root = el.querySelector("[data-opd-root]");
    drawInputs(S);
    paint(S);
    S.root.addEventListener("input", e => onInput(S, e));
    S.root.addEventListener("click", e => onClick(S, e));
    S.root.addEventListener("change", e => onChange(S, e));
    // redrawing between pressing and letting go would swallow the click that ended the typing
    const later = () => { if (S.waiting) setTimeout(() => { if (S.waiting && !S.pressing && S.root.isConnected) paint(S); }, 0); };
    S.root.addEventListener("focusout", later);
    S.root.addEventListener("pointerdown", () => { S.pressing = true; });
    S.release = () => { S.pressing = false; later(); };
    live = S;
    if (!ptListening) {
      ptListening = true;
      document.addEventListener("input", onPatientPanel);
      document.addEventListener("click", onPatientPanel);
      ["pointerup", "pointercancel", "dragend"].forEach(t => document.addEventListener(t, () => { if (live) live.release(); }, true));
    }
    return S.root;
  };
})();
