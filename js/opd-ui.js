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
    <button type="button" class="btn" data-opd-edit-pt>Edit patient</button><button type="button" class="btn primary" data-opd-new>New patient</button></div>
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
    R.querySelector("[data-opd-patient]").textContent = line || "Set patient";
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

  function paint(S) {
    paintTop(S);
    paintComplaints(S);
    S.root.querySelector('[data-opd-out="history"]').textContent = OPD.buildHistoryNote(S.consult, S.pt);
  }

  const save = S => OPD.saveConsult(S.o.store, S.consult, S.o.now());

  function onInput(S, e) {
    const t = e.target;
    if (t.matches("[data-opd-field]")) S.consult[t.dataset.opdField] = t.value;
    else if (t.matches("[data-cc]")) {
      const row = t.closest("[data-opd-cc]"), x = S.consult.cc[+row.dataset.i];
      if (!x) return;
      x[t.dataset.cc] = t.value;
    } else return;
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
    else if ("opdEditPt" in d) { const p = document.getElementById("ptBtn"); if (p) p.click(); return; }
    else if ("opdNew" in d) {
      if (!S.o.confirm("Start a new patient? This clears the whole consult on this device.")) return;
      S.consult = OPD.emptyConsult(); save(S); drawInputs(S);
    } else if ("opdAddCc" in d) {
      c.cc.push({ c: "", d: "" }); save(S); drawComplaints(S);
      const rows = S.root.querySelectorAll('[data-opd-cc] [data-cc="c"]');
      rows[rows.length - 1].focus();
    } else if ("opdDelCc" in d) {
      c.cc.splice(+b.closest("[data-opd-cc]").dataset.i, 1);
      if (!c.cc.length) c.cc.push({ c: "", d: "" });
      save(S); drawComplaints(S);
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
    live.pt = OPD.readPatient(live.o.store);
    paint(live);
  }

  OPD.render = (el, opts) => {
    const o = Object.assign({ store: window.localStorage, data: window.OPD_DATA, formulary: window.FORMULARY,
      now: () => Date.now(), confirm: m => window.confirm(m) }, opts);
    const S = { o, consult: OPD.loadConsult(o.store, o.now()), fac: OPD.loadFacility(o.store), pt: OPD.readPatient(o.store) };
    el.innerHTML = shell();
    S.root = el.querySelector("[data-opd-root]");
    drawInputs(S);
    paint(S);
    S.root.addEventListener("input", e => onInput(S, e));
    S.root.addEventListener("click", e => onClick(S, e));
    live = S;
    if (!ptListening) {
      ptListening = true;
      document.addEventListener("input", onPatientPanel);
      document.addEventListener("click", onPatientPanel);
    }
    return S.root;
  };
})();
