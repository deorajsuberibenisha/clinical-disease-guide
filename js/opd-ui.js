/* Clinical Disease Guide — OPD consult screen. The logic is in js/opd-core.js; this file only draws and listens.
   Inputs are drawn once. Every edit saves the consult on this device and repaints the outputs (notes, chips,
   lists) in place, so the box being typed in never loses focus. Anything the doctor types reaches the page
   only through .value or .textContent, never as markup. */
(() => {
  const OPD = window.OPD;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const FAC_SUB = { PHC: "BHU", THC: "Thromde HC", DH: "District", RRH: "Regional", NRH: "National" };
  const SIZE_LABEL = { "10": "10 bed", "20": "20 bed", "40-60": "40–60 bed" };
  const HINTS = {
    hpi: ["onset, pattern, associated symptoms, negatives", "e.g. High-grade fever with chills for 5 days, worse in the evenings. No rash or cough."],
    pmh: ["", "e.g. Type 2 diabetes for 3 years"], psh: ["", "e.g. Appendicectomy 2015"],
    drug: ["current medicines", "e.g. Metformin 500 mg twice daily"],
    allergy: ["checked against every medicine suggested", "e.g. Penicillin (rash)"],
    obs: ["LMP, cycle, pregnancies", "e.g. LMP 12 days ago, regular cycles, G2P2"],
    fhx: ["", "e.g. Mother: diabetes"], social: ["occupation, smoking, alcohol, doma, travel", "e.g. Farmer, works in paddy fields; chews doma"]
  };
  const STEPS = [["history", "History"], ["approach", "Approach"], ["exam", "Examination"], ["ix", "Investigations"], ["rx", "Treatment"]];
  const NKDA = "No known drug allergies";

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

  const fieldBlock = ([k, label]) => {
    const [hint, ph] = HINTS[k] || ["", ""];
    const quick = k === "allergy" ? `<button type="button" class="opd-mini" data-opd-nkda>No known drug allergy</button>` : "";
    return `<div class="opd-field" data-opd-fwrap="${k}"><div class="opd-flabel"><label for="opd-f-${k}">${esc(label)}</label>${hint ? `<small>${esc(hint)}</small>` : ""}${quick}</div>
      <textarea id="opd-f-${k}" rows="2" data-opd-field="${k}" placeholder="${esc(ph)}"></textarea></div>`;
  };

  const outBox = (part, title, foot) => `<div class="opd-outhead"><h2>${title}</h2><button type="button" class="btn primary" data-opd-copy="${part}">Copy</button></div>
    <pre class="opd-pre" data-opd-out="${part}"></pre>${foot ? `<p class="opd-small">${foot}</p>` : ""}`;

  const shell = () => `<div class="opd" data-opd-root>
  <section class="opd-top">
    <div class="opd-intro"><div class="crumb"><a href="#/">Home</a> › OPD</div><h1>OPD consult</h1>
      <p>Type the history once. Get a copy-ready note, an approach with red flags, an examination template, tests, and the medicines your facility stocks.</p></div>
    <div class="opd-facwrap"><span class="opd-label" id="opd-fac-l">My facility</span>
      <div class="opd-seg" role="group" aria-labelledby="opd-fac-l">${facButtons()}</div>
      <div class="opd-sizes" data-opd-sizes></div>
      <small class="opd-small">Medicines follow the NEML 2025 level lists; tests follow the Health Service Standard 2019.</small></div>
  </section>
  <div class="opd-ptbar"><b>Patient</b><span data-opd-patient></span><small class="opd-small">from the Patient panel</small>
    <span class="opd-preg" data-opd-pregwrap hidden><button type="button" class="opd-toggle" data-opd-preg aria-pressed="false">Pregnant</button><button type="button" class="opd-toggle" data-opd-bf aria-pressed="false">Breastfeeding</button></span>
    <span class="opd-grow"></span>
    <button type="button" class="btn" data-opd-edit-pt>Edit patient</button><button type="button" class="btn primary" data-opd-new>New patient</button>
    <div class="opd-ptcheck" data-opd-pt-check role="status" hidden><span>These are the previous patient's details. Update them in the Patient panel, or confirm they are right for this patient. Until then they are left out of the note and the doses.</span>
      <button type="button" class="btn" data-opd-pt-ok>Same details</button></div></div>
  <nav class="opd-steps" aria-label="OPD steps">${STEPS.map(([id, t], i) => `<button type="button" data-opd-step="${id}">${i + 1} ${t}</button>`).join("")}</nav>
  <section class="opd-sec" id="opd-history"><div class="opd-cols">
    <div class="opd-card opd-main"><h2>History</h2>
      <div class="opd-field"><div class="opd-flabel"><span class="opd-fl">Chief complaints</span><small>each one is matched to a written presentation</small></div>
        <div class="opd-cclist" data-opd-cclist></div>
        <button type="button" class="opd-add" data-opd-add-cc>+ Add complaint</button></div>
      ${OPD.HISTORY_FIELDS.map(fieldBlock).join("")}
    </div>
    <aside class="opd-card opd-side">${outBox("history", "EMR note · History", "Only filled boxes appear. Clear a box and its line disappears.")}</aside>
  </div></section>
  <section class="opd-sec" id="opd-approach" data-opd-sec="approach"></section>
  <section class="opd-sec" id="opd-exam" data-opd-sec="exam"></section>
  <section class="opd-sec" id="opd-ix" data-opd-sec="ix"></section>
  <section class="opd-sec" id="opd-rx" data-opd-sec="rx"></section>
  <section class="opd-sec" id="opd-full"><div class="opd-card">${outBox("full", "Full EMR note", "History, examination, tests, impression and prescription, in that order. Empty parts are left out.")}</div></section>
  <section class="opd-sec" data-opd-sec="refs"></section>
  <p class="opd-foot">Saved on this device only. The consult clears itself 12 hours after the last edit.</p>
</div>`;

  /* ---------- inputs: drawn when the screen opens, on New patient, and when complaint rows change ---------- */
  function drawComplaints(S) {
    const list = S.root.querySelector("[data-opd-cclist]");
    const many = S.consult.cc.length > 1;
    list.innerHTML = S.consult.cc.map((x, i) => `<div class="opd-ccrow" data-opd-cc data-i="${i}">
      <input class="opd-in" data-cc="c" aria-label="Complaint ${i + 1}" placeholder="e.g. Fever" value="${esc(x.c)}">
      <input class="opd-in opd-dur" data-cc="d" aria-label="Duration of complaint ${i + 1}" placeholder="e.g. 5 days" value="${esc(x.d)}">
      <span class="opd-chip" data-opd-chip hidden></span>
      ${many ? `<button type="button" class="opd-x" data-opd-del-cc aria-label="Remove complaint ${i + 1}">×</button>` : ""}</div>`).join("");
  }

  function drawInputs(S) {
    drawComplaints(S);
    S.root.querySelectorAll("[data-opd-field]").forEach(t => { t.value = S.consult[t.dataset.opdField] || ""; });
  }

  /* ---------- outputs: repainted after every edit ---------- */
  function paintTop(S) {
    const R = S.root, { fac, size } = S.fac, pt = S.pt, c = S.consult;
    R.querySelectorAll("[data-opd-fac]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.opdFac === fac)));
    const sizes = R.querySelector("[data-opd-sizes]");
    if (fac !== "DH") sizes.innerHTML = "";
    else if (!sizes.childElementCount) {
      sizes.innerHTML = `<span class="opd-small" id="opd-size-l">Hospital size (for tests)</span><div class="opd-seg opd-seg-sm" role="group" aria-labelledby="opd-size-l">${
        OPD.DH_SIZES.map(z => `<button type="button" data-opd-size="${z}" aria-pressed="false">${SIZE_LABEL[z]}</button>`).join("")}</div>`;
    }
    sizes.querySelectorAll("[data-opd-size]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.opdSize === size)));
    let line = OPD.patientLine(pt, c);
    if (line && pt.crcl != null) line += ` · CrCl ${pt.crcl} mL/min`;
    if (S.ptStale) line = "Previous patient: " + OPD.patientLine(S.ptStale);
    R.querySelector("[data-opd-patient]").textContent = line || "Set patient";
    R.querySelector("[data-opd-pt-check]").hidden = !S.ptStale;
    const preg = OPD.showPregnancyToggles(pt);
    R.querySelector("[data-opd-pregwrap]").hidden = !preg;
    R.querySelector("[data-opd-preg]").setAttribute("aria-pressed", String(!!c.pregnant));
    R.querySelector("[data-opd-bf]").setAttribute("aria-pressed", String(!!c.breastfeeding));
    const obs = R.querySelector('[data-opd-fwrap="obs"]');
    if (obs) obs.hidden = !preg;
  }

  function paintComplaints(S) {
    S.root.querySelectorAll("[data-opd-cc]").forEach(row => {
      const x = S.consult.cc[+row.dataset.i] || {}, chip = row.querySelector("[data-opd-chip]");
      const m = String(x.c || "").trim() ? OPD.matchComplaint(x.c, S.o.data.presentations) : null;
      chip.hidden = !m;
      if (!m) { chip.textContent = ""; return; }
      chip.className = "opd-chip " + (m.status === "none" ? "opd-chip-no" : "opd-chip-ok");
      chip.innerHTML = m.status === "match" ? `${esc(m.title)} ✓`
        : m.status === "covered" ? `Covered under ${esc(m.title)}`
        : `Not written yet · <a href="#/az">search Diseases A–Z</a>`;
    });
  }

  /* ---------- part 2: approach, examination, investigations, treatment, full note ----------
     Each section is redrawn only when its markup changes. The markup never holds what the doctor typed or ticked:
     those values are put back into the controls after a redraw (syncControls), so typing never rebuilds its own box. */
  const ROLE_LABEL = { "first-line": "First-line", alternative: "Alternative", severe: "Severe or pre-referral", avoid: "Avoid" };
  const CLUE_FIELDS = ["hpi", "pmh", "psh", "drug", "obs", "fhx", "social"];

  function setSec(S, name, html) {
    S.keys = S.keys || {};
    if (S.keys[name] === html) return false;
    S.keys[name] = html;
    S.root.querySelector(`[data-opd-sec="${name}"]`).innerHTML = html;
    return true;
  }

  const pageLink = (page, text) => (page ? `<a href="#/d/${esc(page)}">${esc(text)}</a>` : "");

  function viewOf(S) {
    const data = S.o.data, ids = [];
    S.consult.cc.forEach(x => {
      if (!String(x.c || "").trim()) return;
      const m = OPD.matchComplaint(x.c, data.presentations);
      if (m.status !== "none" && !ids.includes(m.id)) ids.push(m.id);
    });
    const A = OPD.assemble(ids, data);
    const histText = [...S.consult.cc.map(x => `${x.c || ""} ${x.d || ""}`), ...CLUE_FIELDS.map(k => S.consult[k] || "")].join("\n");
    return { ids, A, histText, child: OPD.isChild(S.pt) };
  }

  function approachHtml(S, V) {
    const data = S.o.data, A = V.A;
    if (V.child) return `<div class="opd-card opd-notice" data-opd-child-notice>Child presentations are not written yet. Use the disease chapters for children: <a href="#/az">Diseases A–Z</a>.</div>`;
    if (!V.ids.length) {
      const titles = Object.values(data.presentations).map(p => esc(p.title)).join(", ");
      return `<div class="opd-card opd-notice">Type a chief complaint to see the approach. Written so far: ${titles || "none"}.</div>`;
    }
    const flags = A.redFlags.length ? `<div class="opd-card opd-flags"><div class="opd-outhead"><h2>Red flags: check these first</h2></div>
      <p class="opd-small">Tick any that are present.</p>
      <div class="opd-flaggrid">${A.redFlags.map(f => `<label class="opd-flag"><input type="checkbox" data-opd-flag="${esc(f.id)}">
        <span><b>${esc(f.text)}</b>${f.detail ? `<small>${esc(f.detail)}</small>` : ""}</span></label>`).join("")}</div>
      <div class="opd-banner" data-opd-banner role="alert" hidden></div></div>` : "";
    const many = V.ids.length > 1;
    const blocks = A.approach.length ? `<details class="opd-card opd-murtagh" data-opd-fold="murtagh"${S.fold.murtagh === false ? "" : " open"}><summary><h2>Diagnostic approach</h2><span class="opd-small">Murtagh's diagnostic strategy, adapted for Bhutan</span></summary>
      <div class="opd-blocks">${A.approach.map(b => `<div class="opd-block" data-opd-approach-block><h3>${esc(b.title)}${many ? ` <small>(${esc(b.presTitle)})</small>` : ""}</h3>
        <ul>${b.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div></details>` : "";
    const cards = A.ddx.map(d => {
      const full = data.ddx[d.id] || {};
      const chips = d.clues.map(c => [c, OPD.clueState(V.histText, c.keywords)]).filter(([, st]) => st)
        .map(([c, st]) => `<span class="opd-clue" data-clue="${st}">${st === "yes" ? "✓" : "✗"} ${esc(c.text)}</span>`).join("");
      const look = (full.exam || []).map(id => data.exam[id] && data.exam[id].label).filter(Boolean);
      const tagCls = /miss/i.test(d.tag) ? " opd-tag-miss" : "";
      return `<article class="opd-card opd-ddx" data-opd-ddx="${esc(d.id)}">
        <div class="opd-ddxtop"><h3>${esc(d.name)}</h3>${d.tag ? `<span class="opd-tag${tagCls}">${esc(d.tag)}</span>` : ""}</div>
        ${chips ? `<div class="opd-clues">${chips}</div>` : ""}
        ${(full.ask || []).length ? `<div><b class="opd-label">Ask</b><ul class="opd-ask">${full.ask.map(q => `<li>${esc(q)}</li>`).join("")}</ul></div>` : ""}
        ${look.length ? `<div><b class="opd-label">Look for on examination</b><p class="opd-look">${look.map(esc).join(" · ")}</p></div>` : ""}
        <div class="opd-ddxfoot">${pageLink(d.page, `Open the chapter: ${d.name} →`)}
          <label class="opd-imp">Impression <select data-opd-imp="${esc(d.id)}"><option value="">—</option><option value="working">Working diagnosis</option><option value="considering">Also considering</option></select></label></div>
      </article>`;
    }).join("");
    const also = V.ids.map(id => data.presentations[id] && data.presentations[id].alsoConsider).filter(Boolean);
    return `${flags}${blocks}
      <div class="opd-ddxhead"><h2>Differentials</h2><span class="opd-small">Ranked by how many of the complaints each explains</span></div>
      <div class="opd-ddxgrid">${cards}</div>
      ${also.length ? `<p class="opd-also" data-opd-also>${also.map(esc).join(" ")}</p>` : ""}`;
  }

  function paintBanner(S, V) {
    const b = S.root.querySelector("[data-opd-banner]");
    if (!b) return;
    const on = V.A.redFlags.filter(f => S.consult.flags[f.id]);
    b.hidden = !on.length;
    b.innerHTML = on.length ? `<b>Red flag present. Treat as an emergency now; the rest of the page still applies.</b><ul>${on.map(f =>
      `<li><b>${esc(f.text)}:</b> ${esc(f.action || "")} ${pageLink(f.page, "Open the chapter →")}</li>`).join("")}</ul>` : "";
  }

  function examHtml(S, V) {
    if (V.child) return "";
    const PH = { T: "°C", P: "/min", BP: "mmHg", RR: "/min", SpO2: "%", CRT: "e.g. 2 s", RBS: "e.g. 110 mg/dL" };
    const lines = V.A.exam.map(l => `<div class="opd-field opd-exline"><div class="opd-flabel"><label for="opd-x-${esc(l.id)}">${esc(l.label)}</label>
        <small>${l.why.length ? "For " + esc(l.why.join(", ")) : "Routine for this complaint"}</small>
        <button type="button" class="opd-mini" data-opd-normal="${esc(l.id)}" title="${esc(l.normal)}">Normal</button></div>
      <input class="opd-in" id="opd-x-${esc(l.id)}" data-opd-exam="${esc(l.id)}" placeholder="${esc(l.placeholder || l.normal)}"></div>`).join("");
    return `<div class="opd-cols"><div class="opd-card opd-main"><h2>Examination</h2>
      <div class="opd-vitals">${OPD.VITALS.map(([k]) => `<label class="opd-vital"><span>${k === "SpO2" ? "SpO₂" : k}</span><input class="opd-in" data-opd-vital="${k}" placeholder="${esc(PH[k] || "")}"></label>`).join("")}</div>
      ${lines || `<p class="opd-small">Examination lines appear once a complaint is matched.</p>`}
      <label class="opd-check"><input type="checkbox" data-opd-keep-blanks> Keep blank lines (___) in the note</label></div>
      <aside class="opd-card opd-side">${outBox("exam", "EMR note · Examination", "The Normal button fills in the usual normal finding; edit it to what you found.")}</aside></div>`;
  }

  function testRows(S, V) {
    const data = S.o.data, rows = new Map();
    V.A.ddx.forEach(d => ((data.ddx[d.id] || {}).tests || []).forEach(t => {
      if (!data.tests[t.test]) return;
      if (!rows.has(t.test)) rows.set(t.test, { id: t.test, test: data.tests[t.test], why: [], sup: [], ag: [] });
      const r = rows.get(t.test);
      r.why.push(d.name);
      if (t.supports) r.sup.push([d.name, t.supports]);
      if (t.against) r.ag.push([d.name, t.against]);
    }));
    return [...rows.values()];
  }

  function availText(test, S) {
    const { fac, size } = S.fac, a = OPD.testAvailability(test, fac, size);
    if (a.status === "yes") return ["yes", "✓ Done here"];
    if (a.status === "selected") return ["sel", `Selected ${OPD.levelLabel(OPD.testLevel(fac, size))} only: check locally`];
    if (a.status === "no") return ["no", a.from ? `Not here · from ${OPD.levelLabel(a.from)}` : "Not here"];
    return ["unk", "Not listed in HSS 2019"];
  }

  function ixHtml(S, V) {
    if (V.child || !V.ids.length) return "";
    const rows = testRows(S, V);
    if (!rows.length) return "";
    const list = (xs, many) => xs.map(([n, t]) => `<div>${many ? `<b>${esc(n)}:</b> ` : ""}${esc(t)}</div>`).join("");
    return `<div class="opd-card"><h2>Investigations</h2>
      <div class="opd-tablewrap"><table class="opd-table"><thead><tr><th scope="col">Order</th><th scope="col">Test</th><th scope="col">Why here</th><th scope="col">Supports</th><th scope="col">Argues against</th><th scope="col">At your facility</th></tr></thead>
      <tbody>${rows.map(r => { const [cls, txt] = availText(r.test, S), many = r.why.length > 1;
        return `<tr><td><input type="checkbox" data-opd-test="${esc(r.id)}" aria-label="Order ${esc(r.test.name)}"></td>
          <td><b>${esc(r.test.name)}</b>${r.test.note ? `<small class="opd-tnote">${esc(r.test.note)}</small>` : ""}</td>
          <td>${esc(r.why.join(", "))}</td><td>${list(r.sup, many)}</td><td>${list(r.ag, many)}</td>
          <td><span class="opd-avail opd-avail-${cls}" data-opd-avail="${esc(r.id)}" title="${esc(r.test.where || "")}">${esc(txt)}</span></td></tr>`; }).join("")}</tbody></table></div>
      <p class="opd-small">Availability per MoH Health Service Standard 2019. Your lab may differ.</p>
      ${outBox("ix", "EMR note · Investigations", "")}</div>`;
  }

  function rxView(S, V) {
    const data = S.o.data, pt = S.pt, c = S.consult, preg = OPD.showPregnancyToggles(pt);
    const ctx = { allergy: c.allergy, pregnant: preg && !!c.pregnant, breastfeeding: preg && !!c.breastfeeding,
      ageY: pt ? pt.ageY : null, crcl: pt ? pt.crcl : null };
    const rank = id => (c.imp[id] === "working" ? 0 : c.imp[id] === "considering" ? 1 : 2);
    const order = V.A.ddx.map((d, i) => [d.id, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(x => x[0]);
    return OPD.treatmentFor(order, data, S.o.formulary, S.fac.fac, ctx, pt);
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
    const tick = hidden || role === "avoid" ? "" : `<input type="checkbox" class="opd-tick" data-opd-tick="${esc(o.key)}" aria-label="Add ${esc(x.formulation)} to the prescription">`;
    return `<div class="opd-opt opd-role-${esc(role)}" data-opd-opt="${esc(o.key)}" data-status="${o.safety.status}">
      ${tick}<div class="opd-optbody">
        <div class="opd-opttop"><span class="opd-role">${ROLE_LABEL[role] || esc(role)}</span><b>${esc(x.formulation)}</b>
          <span class="opd-stock ${o.avail.here ? "opd-stock-ok" : "opd-stock-no"}" data-opd-stock>${esc(stock)}</span></div>
        <div class="opd-dose">${esc(o.dose)}</div>
        ${o.safety.reasons.length ? `<div class="${hidden ? "opd-why" : "opd-warn"}">${o.safety.reasons.map(esc).join("<br>")}</div>` : ""}
        ${o.safety.info.length ? `<div class="opd-small">${o.safety.info.map(esc).join(" ")}</div>` : ""}
        ${x.note ? `<div class="opd-onote">${esc(x.note)}</div>` : ""}
        ${o.f && o.f.r ? `<div class="opd-small">NEML: ${esc(o.f.r)}</div>` : ""}
        ${drugLink(o, S)}
      </div></div>`;
  }

  function rxHtml(S, V, T) {
    if (V.child || !V.ids.length) return "";
    const alerts = OPD.contextAlerts(S.consult, S.o.data.alerts);
    const groups = T.groups.map(g => {
      const shown = g.options.filter(o => o.safety.status !== "hide"), hid = g.options.filter(o => o.safety.status === "hide");
      return `<div class="opd-rxgroup" data-opd-group="${esc(g.ddx)}"><h3>${esc(g.name)}</h3>
        ${g.verdict ? `<p class="opd-verdict" data-opd-verdict="${esc(g.ddx)}">${esc(g.verdict)}</p>` : ""}
        ${shown.map(o => optionHtml(o, S, false)).join("")}
        ${hid.length ? `<details class="opd-hidden" data-opd-fold="hid-${esc(g.ddx)}"${S.fold["hid-" + g.ddx] ? " open" : ""}><summary>Not suitable for this patient (${hid.length})</summary>${hid.map(o => optionHtml(o, S, true)).join("")}</details>` : ""}
      </div>`;
    }).join("");
    return `<div class="opd-card"><h2>Treatment</h2>
      <p class="opd-small">Options for each differential, checked against this patient's allergies, pregnancy, age and kidney function, and against your facility's stock. The choice is yours.</p>
      ${S.fac.fac === "THC" ? `<p class="opd-small">THC uses the PHC medicines list (NEML 2025 has no THC level).</p>` : ""}
      ${alerts.map(a => `<div class="opd-alert" data-opd-alert="${esc(a.id)}">${esc(a.text)}</div>`).join("")}
      ${groups}
      ${outBox("rx", "EMR note · Prescription", "Tick the medicines you choose.")}</div>`;
  }

  function refsHtml(S, V, T) {
    const data = S.o.data, ids = [];
    const add = list => (list || []).forEach(id => { if (data.sources[id] && !ids.includes(id)) ids.push(id); });
    if (!V.child) {
      V.ids.forEach(id => add((data.presentations[id] || {}).sources));
      V.A.redFlags.forEach(f => add(f.sources));
      V.A.approach.forEach(b => add(b.sources));
      V.A.ddx.forEach(d => add((data.ddx[d.id] || {}).sources));
      testRows(S, V).forEach(r => add(r.test.sources));
      T.groups.forEach(g => g.options.forEach(o => add(o.option.sources)));
      OPD.contextAlerts(S.consult, data.alerts).forEach(a => add(a.sources));
    }
    if (!ids.length) return "";
    return `<div class="opd-card"><h2>Sources</h2><ol class="opd-reflist" data-opd-sources>${ids.map(id => { const s = data.sources[id];
      return `<li>${esc(s.cite)}${s.url ? ` <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url)}</a>` : ""}</li>`; }).join("")}</ol></div>`;
  }

  function syncControls(S) {
    const R = S.root, c = S.consult;
    R.querySelectorAll("[data-opd-flag]").forEach(x => { x.checked = !!c.flags[x.dataset.opdFlag]; });
    R.querySelectorAll("[data-opd-imp]").forEach(x => { x.value = c.imp[x.dataset.opdImp] || ""; });
    R.querySelectorAll("[data-opd-test]").forEach(x => { x.checked = !!c.ix[x.dataset.opdTest]; });
    R.querySelectorAll("[data-opd-tick]").forEach(x => { x.checked = !!c.rx[x.dataset.opdTick]; });
    R.querySelectorAll("[data-opd-vital]").forEach(x => { if (x !== document.activeElement) x.value = c.vitals[x.dataset.opdVital] || ""; });
    R.querySelectorAll("[data-opd-exam]").forEach(x => { if (x !== document.activeElement) x.value = c.exam[x.dataset.opdExam] || ""; });
    const kb = R.querySelector("[data-opd-keep-blanks]");
    if (kb) kb.checked = !!c.keepBlanks;
  }

  function paint(S) {
    paintTop(S);
    paintComplaints(S);
    const R = S.root, c = S.consult, V = viewOf(S), T = rxView(S, V);
    setSec(S, "approach", approachHtml(S, V));
    setSec(S, "exam", examHtml(S, V));
    setSec(S, "ix", ixHtml(S, V));
    setSec(S, "rx", rxHtml(S, V, T));
    setSec(S, "refs", refsHtml(S, V, T));
    syncControls(S);
    paintBanner(S, V);
    const out = (part, text) => { const el = R.querySelector(`[data-opd-out="${part}"]`); if (el) el.textContent = text; };
    const history = OPD.buildHistoryNote(c, S.pt);
    const exam = V.child ? "" : OPD.buildExamNote(c.vitals, c.exam, V.A.exam, c.keepBlanks);
    const ix = V.child ? "" : OPD.buildIxLine(testRows(S, V).map(r => r.id).filter(id => c.ix[id]), S.o.data.tests);
    const imp = V.child ? "" : OPD.buildImpression(c.imp, V.A.ddx);
    const rx = V.child ? "" : OPD.buildRxLines(T.groups.flatMap(g => g.options)
      .filter(o => c.rx[o.key] && o.safety.status !== "hide" && o.option.role !== "avoid")
      .map(o => ({ formulation: o.option.formulation, dose: o.dose })));
    out("history", history); out("exam", exam); out("ix", ix); out("rx", rx);
    out("full", OPD.buildFullNote([history, exam, ix, imp, rx]));
  }

  function onChange(S, e) {
    const t = e.target, c = S.consult, d = t.dataset;
    if (d.opdFlag) c.flags[d.opdFlag] = t.checked;
    else if (d.opdTest) c.ix[d.opdTest] = t.checked;
    else if (d.opdTick) c.rx[d.opdTick] = t.checked;
    else if (d.opdImp) { if (t.value) c.imp[d.opdImp] = t.value; else delete c.imp[d.opdImp]; }
    else if ("opdKeepBlanks" in d) c.keepBlanks = t.checked;
    else return;
    save(S);
    paint(S);
  }

  const save = S => OPD.saveConsult(S.o.store, S.consult, S.o.now());
  const patientRaw = S => { try { return S.o.store.getItem("cdg-patient"); } catch (e) { return null; } };
  function refreshPt(S) {
    const raw = patientRaw(S), c = S.consult;
    if (c.ptPrev != null && raw !== c.ptPrev) { delete c.ptPrev; save(S); }
    S.ptStale = c.ptPrev != null && raw ? OPD.readPatient(S.o.store) : null;
    S.pt = S.ptStale ? null : OPD.readPatient(S.o.store);
  }

  function onInput(S, e) {
    const t = e.target;
    if (t.matches("[data-opd-field]")) S.consult[t.dataset.opdField] = t.value;
    else if (t.matches("[data-cc]")) {
      const row = t.closest("[data-opd-cc]"), x = S.consult.cc[+row.dataset.i];
      if (!x) return;
      x[t.dataset.cc] = t.value;
    } else if (t.matches("[data-opd-vital]")) S.consult.vitals[t.dataset.opdVital] = t.value;
    else if (t.matches("[data-opd-exam]")) S.consult.exam[t.dataset.opdExam] = t.value;
    else return;
    save(S);
    paint(S);
  }

  function onClick(S, e) {
    const b = e.target.closest("button");
    if (!b || !S.root.contains(b)) return;
    const d = b.dataset, c = S.consult;
    if (d.opdFac) { S.fac = { fac: d.opdFac, size: d.opdFac === "DH" ? S.fac.size : null }; OPD.saveFacility(S.o.store, S.fac); }
    else if (d.opdSize) { S.fac = { fac: "DH", size: d.opdSize }; OPD.saveFacility(S.o.store, S.fac); }
    else if ("opdPreg" in d) { c.pregnant = !c.pregnant; save(S); }
    else if ("opdBf" in d) { c.breastfeeding = !c.breastfeeding; save(S); }
    else if ("opdPtOk" in d) { delete c.ptPrev; save(S); refreshPt(S); }
    else if ("opdEditPt" in d) { const p = document.getElementById("ptBtn"); if (p) p.click(); return; }
    else if ("opdNew" in d) {
      if (!S.o.confirm("Start a new patient? This clears the whole consult on this device.")) return;
      S.consult = OPD.emptyConsult();
      const raw = patientRaw(S);
      if (raw) S.consult.ptPrev = raw;
      save(S); refreshPt(S); drawInputs(S);
      const p = document.getElementById("ptBtn");
      if (p && raw) p.click();
    } else if ("opdAddCc" in d) {
      c.cc.push({ c: "", d: "" }); save(S); drawComplaints(S);
      const rows = S.root.querySelectorAll('[data-opd-cc] [data-cc="c"]');
      rows[rows.length - 1].focus();
    } else if ("opdDelCc" in d) {
      c.cc.splice(+b.closest("[data-opd-cc]").dataset.i, 1);
      if (!c.cc.length) c.cc.push({ c: "", d: "" });
      save(S); drawComplaints(S);
    } else if (d.opdNormal) {
      const line = S.o.data.exam[d.opdNormal];
      if (!line) return;
      c.exam[d.opdNormal] = line.normal || "";
      const inp = S.root.querySelector(`[data-opd-exam="${d.opdNormal}"]`);
      if (inp) inp.value = c.exam[d.opdNormal];
      save(S);
    } else if ("opdNkda" in d) {
      c.allergy = NKDA; S.root.querySelector('[data-opd-field="allergy"]').value = NKDA; save(S);
    } else if (d.opdCopy) {
      const out = S.root.querySelector(`[data-opd-out="${d.opdCopy}"]`);
      OPD.copyText(out ? out.textContent : "").then(ok => {
        b.textContent = ok ? "Copied" : "Copy failed: select the text";
        setTimeout(() => { b.textContent = "Copy"; }, 1500);
      });
      return;
    } else if (d.opdStep) {
      const sec = S.root.querySelector("#opd-" + d.opdStep);
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    } else return;
    paint(S);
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
    const S = { o, consult: OPD.loadConsult(o.store, o.now()), fac: OPD.loadFacility(o.store), fold: {} };
    if (S.consult.ptPrev != null) save(S);
    refreshPt(S);
    el.innerHTML = shell();
    S.root = el.querySelector("[data-opd-root]");
    // fold state of the collapsible cards survives redraws ("toggle" does not bubble: listen in the capture phase)
    S.root.addEventListener("toggle", e => { const d = e.target; if (d.dataset && d.dataset.opdFold) S.fold[d.dataset.opdFold] = d.open; }, true);
    drawInputs(S);
    paint(S);
    S.root.addEventListener("input", e => onInput(S, e));
    S.root.addEventListener("click", e => onClick(S, e));
    S.root.addEventListener("change", e => onChange(S, e));
    live = S;
    if (!ptListening) {
      ptListening = true;
      document.addEventListener("input", onPatientPanel);
      document.addEventListener("click", onPatientPanel);
    }
    return S.root;
  };
})();
