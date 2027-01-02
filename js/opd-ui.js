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
  const STEPS = [["history", "History", "History"], ["approach", "Approach", "Approach"], ["ddx", "Differentials", "DDx"], ["exam", "Examination", "Exam"], ["ix", "Investigations", "Ix"], ["rx", "Treatment", "Rx"]];     // the last: on a phone
  const WORKED_LIST = true;      // the "Worked symptoms" button is for testers: false takes it off the screen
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

  const pill = ([k]) => `<button type="button" class="opd-pill" data-opd-open="${k}" aria-expanded="false" aria-controls="opd-w-${k}">${esc(SHORT[k])}</button>`;
  const fieldBlock = ([k, label]) => {
    const [hint, ph] = HINTS[k] || ["", ""];
    const quick = k === "allergy" ? `<button type="button" class="opd-mini" data-opd-nkda>No known drug allergy</button>` : "";
    return `<div class="opd-field" id="opd-w-${k}" data-opd-fwrap="${k}" hidden><div class="opd-flabel"><label for="opd-f-${k}">${esc(label)}</label>${hint ? `<small>${esc(hint)}</small>` : ""}${quick}</div>
      <textarea id="opd-f-${k}" rows="2" data-opd-field="${k}" placeholder="${esc(ph)}"></textarea></div>`;
  };

  const SAVED = "Saved on this device only. The consult clears itself 12 hours after the last edit.";
  const NOT_SAVED = "This device is not saving the consult (its storage is full or switched off). Copy the note before you leave this page.";

  const KID = [["ay", "Age", "years"], ["am", "and", "months"], ["wt", "Weight", "kg"]];

  const shell = () => `<div class="opd" data-opd-root>
  <header class="opd-top">
    <h1>OPD consult</h1>
    ${WORKED_LIST ? `<div class="opd-worked"><button type="button" class="opd-mini opd-drop" data-opd-worked aria-haspopup="menu" aria-expanded="false" aria-controls="opd-workedlist">Worked symptoms</button>
      <ul class="opd-float opd-workedlist" id="opd-workedlist" role="menu" aria-label="Symptoms worked on so far" data-opd-workedlist hidden></ul></div>` : ""}
    <span class="opd-grow"></span>
    <div class="opd-facwrap"><span class="opd-label" id="opd-fac-l">My facility</span>
      <div class="opd-seg opd-fac" role="group" aria-labelledby="opd-fac-l">${facButtons()}</div>
      <div class="opd-sizes" data-opd-sizes></div></div>
  </header>
  <div class="opd-ptbar"><div class="opd-seg opd-seg-sm opd-who" role="group" aria-label="Adult or child">${[["adult", "Adult"], ["child", "Child"]].map(([k, t]) => `<button type="button" data-opd-mode="${k}" aria-pressed="false">${t}</button>`).join("")}</div><span data-opd-patient></span>
    <span class="opd-kid" data-opd-kid hidden>${KID.map(([k, label, unit]) => `<label>${label}<span><input class="opd-in" type="number" inputmode="decimal" min="0" step="any" data-opd-pt="${k}"><i>${unit}</i></span></label>`).join("")}
      <span class="opd-kidsex" role="group" aria-label="Sex">${[["m", "Boy"], ["f", "Girl"]].map(([k, t]) => `<button type="button" class="opd-toggle" data-opd-ptsex="${k}" aria-pressed="false">${t}</button>`).join("")}</span></span>
    <span class="opd-preg" data-opd-pregwrap hidden><button type="button" class="opd-toggle" data-opd-preg aria-pressed="false">Pregnant</button><button type="button" class="opd-toggle" data-opd-bf aria-pressed="false">Breastfeeding</button></span>
    <span class="opd-grow"></span>
    <span class="opd-wtwarn" data-opd-wtwarn role="status" hidden></span>
    <button type="button" class="opd-mini" data-opd-edit-pt>Edit patient</button><button type="button" class="opd-mini" data-opd-new>New patient</button>
    <div class="opd-ptcheck" data-opd-pt-check role="status" hidden><span data-opd-pt-stale></span>
      <button type="button" class="opd-mini" data-opd-pt-ok>Same details</button></div></div>
  <nav class="opd-steps" aria-label="OPD steps">${STEPS.map(([id, t, short]) => `<button type="button" data-opd-step="${id}" aria-label="${t}"><i></i><span class="opd-l">${t}</span><span class="opd-s">${short}</span></button>`).join("")}</nav>
  <div class="opd-grid">
    <div class="opd-left">
      <section class="opd-sec" id="opd-history"><div class="opd-card"><h2>History</h2>
        <div class="opd-field"><label class="opd-fl" for="opd-cc">Chief complaints</label>
          <div class="opd-ccwrap"><textarea id="opd-cc" rows="1" data-opd-cc role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="opd-offer" autocomplete="off" spellcheck="false" placeholder="Type it your way: fever x5d cough 2w headache 2h"></textarea>
            <ul class="opd-float opd-offer" id="opd-offer" role="listbox" aria-label="Suggestions" data-opd-offers hidden></ul></div>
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
        <button type="button" class="opd-mini" data-opd-noteedit aria-pressed="false" title="Write in the note yourself">Edit</button>
        <button type="button" class="opd-main" data-opd-copy>Copy</button></div>
      <p class="opd-notebad" data-opd-notebad role="alert" hidden></p>
      <p class="opd-noteout" data-opd-noteout role="status" hidden></p>
      <div class="opd-notebody" id="opd-notebody">
        <div class="opd-sheet" data-opd-sheet role="region" aria-label="EMR note, laid out"></div>
        <textarea data-opd-note-text rows="3" hidden aria-label="EMR note: fills itself in, and you can edit it" placeholder="Fills in as you go. You can edit it."></textarea>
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

  // a box of the examination: as tall as its normal text from the start, so that pressing Normal moves nothing; under an open list it keeps its height
  function sizeExam(S, x) {
    const id = x.dataset.opdExam, held = S.held && S.list === id && S.held.id === id ? S.held.h : 0;
    x.classList.toggle("opd-oneline", held > 0 && held < 60);
    if (held) { x.style.height = held + "px"; x.style.overflowY = held < 60 ? "hidden" : "auto"; return; }
    const normal = (S.data.exam[id] || {}).normal, key = id + ":" + x.clientWidth;
    if (normal && x.offsetParent) {
      if (S.tall[key] == null && x !== document.activeElement) {
        const own = x.value;
        x.style.minHeight = "";
        S.tall[key] = Math.max(...["", normal].map(v => { x.value = v; grow(x); return x.offsetHeight; }));      // empty, with its grey hint, or filled
        x.value = own;
      }
      if (S.tall[key]) x.style.minHeight = S.tall[key] + "px";
    }
    grow(x);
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
    const kid = S.band !== "adult", raw = S.pt || {}, warn = OPD.weightCheck(pt);
    R.querySelectorAll("[data-opd-mode]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.opdMode === "child") === kid)));
    R.querySelector("[data-opd-kid]").hidden = !kid;
    const have = { ay: raw.ageM != null && raw.ageM >= 12 ? Math.floor(raw.ageM / 12) : null, am: raw.ageM == null ? null : raw.ageM % 12 || (raw.ageM < 12 ? raw.ageM : null), wt: raw.wt };
    R.querySelectorAll("[data-opd-pt]").forEach(x => { if (x !== document.activeElement) x.value = have[x.dataset.opdPt] ?? ""; });
    R.querySelectorAll("[data-opd-ptsex]").forEach(b => b.setAttribute("aria-pressed", String(raw.sex === b.dataset.opdPtsex)));
    R.querySelector("[data-opd-wtwarn]").hidden = !warn;
    R.querySelector("[data-opd-wtwarn]").textContent = warn;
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
    const el = S.root.querySelector("[data-opd-found]"), chip = html => `<p class="opd-unread">${html}</p>`, dot = `<i class="opd-vh"> · </i>`, when = f => (f.days == null ? Infinity : f.days);
    const one = f => `<li${f.days == null ? "" : " data-timed"}><b>${esc((f.status === "covered" ? "Covered under " : "") + f.title)}</b>${f.sites && f.sites.length ? `${dot}<span class="opd-at">${esc(siteNames(S.data.presentations[f.id], f.sites))}</span>` : ""}${f.days == null ? "" : `${dot}<span class="opd-when">${esc(V.says[f.id] || OPD.daysLabel(f.days))}</span>`}</li>`;
    // the most recent first, as in the note
    const parts = V.found.length ? [`<ol class="opd-onset">${[...V.found].sort((a, b) => (when(a) === when(b) ? 0 : when(a) - when(b))).map(one).join("")}</ol>`] : [];
    if (V.unwritten.length) parts.push(chip(esc(`Not written for ${S.band === "infant" ? "babies under 2 months" : "children"} yet: ` + V.unwritten.map(f => f.title).join(", "))));
    if (V.parsed.planned.length) parts.push(chip(esc("Not written yet: " + V.parsed.planned.join(", "))));
    if (!parts.length && String(S.consult.cc || "").trim().length > 2) parts.push(chip(`Not recognised · <a href="#/az">search Diseases A–Z</a>`));
    const html = parts.join("");
    if (S.found !== html) { S.found = html; el.innerHTML = html; }
    paintSites(S, V);
  }

  const siteNames = (p, ids) => [...new Set(p.sites.filter(s => ids.includes(s.id)).flatMap(s => s.label.toLowerCase().split(", ")))].join(", ");     // "after an injury" once, for two joints
  // one line of buttons, only while the complaint needs a site and none is written; sitesAsk: what the line is called
  function paintSites(S, V) {
    const el = S.root.querySelector("[data-opd-sites]"), f = V.found.find(x => x.sites && !x.sites.length && S.data.presentations[x.id].sites.some(s => (s.buttons || []).length)), on = f ? f.id : "";
    if (el.dataset.for === on) return;
    el.dataset.for = on;
    el.hidden = !f;
    if (!f) { el.innerHTML = ""; return; }
    const p = S.data.presentations[f.id], ask = p.sitesAsk || { label: "Where?", aria: "Where is the pain?" };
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
    if (isTyping(on)) {        // redrawn when the doctor leaves the box; but the doses follow the weight as it is typed
      S.waiting = true;
      if (on.matches('[data-opd-pt="wt"]')) {
        const t = document.createElement("template");
        t.innerHTML = html;
        t.content.querySelectorAll("[data-opd-opt]").forEach(o => { const d = sec.querySelector(`[data-opd-opt="${CSS.escape(o.dataset.opdOpt)}"] .opd-dose`); if (d) d.textContent = o.querySelector(".opd-dose").textContent; });
      }
      return;
    }
    const back = on && handleOf(on);
    sec.querySelectorAll("details[data-opd-fold]").forEach(d => { S.fold[d.dataset.opdFold] = d.open; });   // open rows stay open
    S.keys[name] = html;
    sec.innerHTML = html;
    sec.querySelectorAll("details[data-opd-fold]").forEach(d => { d.open = !!S.fold[d.dataset.opdFold]; });
    const again = back && sec.querySelector(back);
    const inList = again && again.closest("[data-opd-finds]");
    if (inList) inList.hidden = false;                  // a hidden list cannot take the focus back
    if (again) again.focus({ preventScroll: true });
  }

  const pageLink = (page, text) => (page ? `<a href="#/d/${esc(page)}">${esc(text)}</a>` : "");

  function viewOf(S) {
    const data = S.data, c = S.consult, child = S.band !== "adult";
    // what was found on examination counts as a clue too; the ready-made normal sentences do not
    const found1 = id => OPD.foundText(c.exam, id, data), lines = Object.keys(c.exam).filter(id => data.exam[id]), findings = lines.map(found1);
    const more = [c.hpi, ...lines.filter(id => ["abdomen", "repro"].includes(data.exam[id].system)).map(found1)].filter(Boolean).join("\n");
    const parsed = OPD.readComplaints(c.cc, more, data, S.pt, { pregnant: OPD.showPregnancyToggles(S.pt) && !!c.pregnant }), { lines: cc, says } = OPD.complaintLines(c.cc, more, data, S.pt);
    const found = parsed.found.filter(f => !data.presentations[f.id].unwritten), unwritten = parsed.found.filter(f => !found.includes(f));
    const text = [c.cc, ...CLUE_FIELDS.map(k => c[k]), ...findings].filter(Boolean).join("\n");
    const said = [c.cc, ...CLUE_FIELDS.map(k => c[k]), ...lines.map(id => OPD.ownWords(c.exam, id, data))].filter(Boolean).join("\n");
    const A = OPD.assemble(found, data, said, S.pt, { pregnant: OPD.showPregnancyToggles(S.pt) && !!c.pregnant, picked: OPD.pickedAll(c.exam, data) });
    const typed = Object.keys(c.exam).filter(id => String(c.exam[id] || "").trim());
    const any = !!String(c.cc || "").trim() || typed.length > 0 || Object.values(c.vitals).some(v => String(v || "").trim());
    // a differential that is ticked, or whose medicine is, stays on the left when the complaint no longer asks for it
    const asked = new Set([...Object.keys(c.dx), ...Object.keys(c.rx).map(k => k.slice(0, k.lastIndexOf(":")))].filter(id => data.ddx[id] && !A.ddx.some(d => d.id === id)));
    const extra = [...asked].map(id => ({ id, name: data.ddx[id].name, short: data.ddx[id].short || data.ddx[id].name, page: data.ddx[id].page || null, tag: "", clues: [], extra: true }));
    const split = OPD.splitDdx(A.ddx);
    return { parsed, cc, says, found, unwritten, A, text, child, any, ddx: [...A.ddx, ...extra], split: { top: [...split.top, ...extra], more: split.more }, exam: any ? OPD.examPlan(A, found, data, typed, S.pt, text) : [] };
  }

  const BRIEF = [["course", "Time course"], ["likely", "Likely"], ["miss", "Don't miss"], ["ask", "Ask"], ["look", "Look for"], ["do", "Do"], ["avoid", "Avoid"]];

  function approachHtml(S, V) {
    const data = S.data, lines = act => `<ul class="opd-lines opd-act" data-opd-act>${act.map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
    const always = V.found.length ? [] : OPD.always(V.text, data), first = always.length ? `<div class="opd-card opd-brief"><h2>Approach</h2>${lines(always)}</div>` : "";
    if (V.child && !V.found.length && V.unwritten.length) return `${first}<div class="opd-card opd-notice" data-opd-child-notice><p>${esc(V.unwritten.map(f => f.title).join(", "))}: not written for ${S.band === "infant" ? "babies under 2 months" : "children"} yet. Use the disease chapters for children: <a href="#/az">Diseases A–Z</a>.</p></div>`;
    if (!V.found.length) return `${first}<div class="opd-card opd-notice">${V.any ? "No approach is written for this yet; the examination and the note still work." : "Type a complaint to see the approach, the differentials, what to examine, the tests and the treatment."}</div>`;
    const b = OPD.buildBrief(V.A, V.found, data, { text: V.text, pt: S.pt, fac: S.fac.fac, size: S.fac.size, pregnant: OPD.showPregnancyToggles(S.pt) && !!S.consult.pregnant });
    const danger = t => { const i = t.indexOf(": "); return `<li><b>${esc(t.slice(0, i))}</b>: ${esc(t.slice(i + 2))}</li>`; };
    const rows = BRIEF.filter(([k]) => b[k].length).map(([k, label]) => {
      const body = k === "miss" ? `<ul class="opd-miss">${b.miss.map(danger).join("")}</ul>${b.more.length ? `<details class="opd-more" data-opd-fold="missmore"><summary>${b.more.length} more</summary><ul class="opd-miss">${b.more.map(danger).join("")}</ul></details>` : ""}`
        : (k === "do" && b.act.length ? lines(b.act) : "") + `<ul class="${k === "course" ? "opd-lines" : "opd-inl"}">${b[k].map(t => `<li>${esc(t)}</li>`).join("")}</ul>`;
      return `<div class="opd-brow" data-opd-brief="${k}"><dt>${label}</dt><dd>${body}</dd></div>`;
    }).join("");
    return `<div class="opd-card opd-brief"><h2>Approach</h2><dl>${rows}</dl>${fullApproach(S, V)}</div>`;
  }

  // Murtagh's longer approach: the same heading in two complaints becomes one block
  function fullApproach(S, V) {
    const byTitle = new Map(), many = V.found.length > 1;
    V.A.approach.filter(b => !/red flag/i.test(b.title)).forEach(b => { if (!byTitle.has(b.title)) byTitle.set(b.title, []); byTitle.get(b.title).push(b); });
    const also = V.found.map(f => S.data.presentations[f.id].alsoConsider).filter(Boolean);
    if (!byTitle.size && !also.length) return "";
    const list = pts => `<ul>${pts.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const blocks = [...byTitle].map(([title, bs]) => `<div class="opd-block" data-opd-approach-block><h3>${esc(title)}</h3>${
      bs.map(b => (many ? `<h4>${esc(b.presTitle)}</h4>` : "") + list(b.points)).join("")}</div>`).join("");
    return `<details class="opd-more" data-opd-fold="full"><summary>Full approach <small>${S.band === "adult" ? "Murtagh, adapted for Bhutan" : "For children: STG, IMNCI and WHO"}</small></summary>
      <div class="opd-blocks">${blocks}</div>${also.length ? `<p class="opd-also" data-opd-also>${also.map(esc).join(" ")}</p>` : ""}</details>`;
  }

  const SYS = Object.fromEntries(OPD.EXAM_SYSTEMS);
  function ddxRow(S, d) {
    const full = S.data.ddx[d.id] || {};
    const chips = d.clues.filter(c => c.state).map(c => `<span class="opd-clue" data-clue="${c.state}">${c.state === "yes" ? "✓" : "✗"} ${esc(c.text)}</span>`).join("");
    const F = S.data.findings, E = S.data.exam, by = new Map();
    (full.finds || []).filter(([f]) => F[f] && OPD.fitsPatient(F[f].who, S.pt)).forEach(([f]) => { const k = SYS[E[F[f].line].system]; by.set(k, [...(by.get(k) || []), F[f].text]); });
    const look = by.size ? [...by].map(([k, l]) => `<li>${esc(k)}: ${esc(l.join("; "))}</li>`).join("") : (full.look || []).map(x => `<li>${esc(SYS[x.sys] || "")}: ${esc(x.text)}</li>`).join("");
    return `<div class="opd-row" data-opd-ddx="${esc(d.id)}">
      <input type="checkbox" class="opd-tick" data-opd-dx="${esc(d.id)}" aria-label="Add ${esc(d.short)} to the note">
      <details data-opd-fold="ddx-${esc(d.id)}"><summary><b>${esc(d.short)}</b>${/miss/i.test(d.tag) ? ` <span class="opd-tag opd-tag-miss">${esc(d.tag)}</span>` : ""}${d.extra ? ` <span class="opd-tag">Ticked earlier</span>` : ""}</summary>
        <div class="opd-rowbody">${chips ? `<div class="opd-clues">${chips}</div>` : ""}
          ${(full.ask || []).length ? `<div><b class="opd-label">Ask</b><ul class="opd-ask">${full.ask.map(q => `<li>${esc(q)}</li>`).join("")}</ul></div>` : ""}
          ${look ? `<div><b class="opd-label">Look for</b><ul class="opd-ask">${look}</ul></div>` : ""}
          ${full.often ? `<p class="opd-small">The examination is often normal: ${esc(full.often)}</p>` : ""}
          ${pageLink(d.page, `Open the chapter: ${d.name}`)}</div></details></div>`;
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
    const vitals = `<div class="opd-vitals">${OPD.VITALS.map(([k]) => `<label class="opd-vital"><span>${OPD.vitalLabel(k)}</span><input class="opd-in" data-opd-vital="${k}" autocomplete="off" inputmode="none" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="opd-col-0" placeholder="${esc(VITAL_PH[k] || "")}"></label>`).join("")}<div class="opd-float opd-dial" data-opd-dial hidden></div></div>`;
    // the button fills in the normal finding and opens the list of what may be found instead, for the causes on the list
    const item = (l, f) => `<li><button type="button" role="menuitemcheckbox" aria-checked="false" data-opd-find="${esc(f.id)}"><span>${esc(f.text)}</span><small${f.miss ? ` class="opd-dm"` : ""}>${esc(f.names.slice(0, 3).join(", "))}${f.names.length > 3 ? ` +${f.names.length - 3}` : ""}</small></button></li>`;
    // while a list is open its order stays, so nothing moves under the finger when a pick changes the likely causes
    const held = l => {
      if (S.list !== l.id) return l;
      if (!S.order || S.order.id !== l.id) S.order = { id: l.id, at: new Map(l.finds.map((f, i) => [f.id, [i, f.near]])) };
      const at = f => S.order.at.get(f.id) || [999, false];
      return { ...l, finds: l.finds.map(f => ({ ...f, near: at(f)[1] })).sort((a, b) => at(a)[0] - at(b)[0]) };
    };
    const list = x => {
      const l = held(x), near = l.finds.filter(f => f.near), far = l.finds.filter(f => !f.near), first = near.length ? near : far, rest = near.length ? far : [];
      return `<ul class="opd-float opd-finds" role="menu" aria-label="${esc(l.note)}: findings" data-opd-finds="${esc(l.id)}" hidden>${l.normal ? `<li><button type="button" role="menuitemcheckbox" aria-checked="false" data-opd-setnormal="${esc(l.id)}"><span>Normal</span><small>${esc(l.normal)}</small></button></li>` : ""}${first.map(f => item(l, f)).join("")}${
        rest.length ? `<li class="opd-findsmore">Less likely causes</li>${rest.map(f => item(l, f)).join("")}` : ""}</ul>`;
    };
    const rows = V.exam.map(x => {
      const look = x.look.length ? `<ul class="opd-looklist">${x.look.map(l => `<li>${esc(l.text)} <small>${esc(l.names.join(", "))}</small></li>`).join("")}</ul>` : "";
      const lines = x.lines.map(l => `<div class="opd-exline"><label for="opd-x-${esc(l.id)}">${esc(l.label)}</label>
        <textarea class="opd-in" rows="1" id="opd-x-${esc(l.id)}" data-opd-exam="${esc(l.id)}" autocomplete="off" placeholder="${esc(l.placeholder || l.normal)}"></textarea>
        <button type="button" class="opd-mini${l.finds.length ? " opd-drop" : ""}" data-opd-normal="${esc(l.id)}" title="${esc(l.normal)}" aria-haspopup="menu" aria-expanded="false" aria-label="${esc(l.note)}: normal, or choose a finding">${l.normal ? "Normal" : "Findings"}</button>${list(l)}</div>`).join("");
      const all = x.lines.filter(l => l.core && l.normal).length > 1 ? `<div class="opd-allnormal"><button type="button" class="opd-mini" data-opd-allnormal="${esc(x.id)}">All normal</button></div>` : "";
      const hint = x.hint.slice(0, 4).join(", ") + (x.hint.length > 4 ? ` +${x.hint.length - 4}` : "");
      return row(x.id, x.label, hint, look + all + lines);
    }).join("");
    const often = OPD.oftenNormal(V.A, S.data);
    const quiet = often.length ? `<div class="opd-often"><b class="opd-label">A normal examination does not rule out</b><ul>${often.map(o => `<li><b${o.miss ? ` class="opd-dm"` : ""}>${esc(o.short)}</b>: ${esc(o.text)}</li>`).join("")}</ul></div>` : "";
    return `<div class="opd-card"><div class="opd-cardhead"><h2>Examination</h2><span class="opd-small">Open a system. Normal fills the box and lists what to look for</span></div><div class="opd-rows">${row("vitals", "Vitals", "T, P, BP, RR, SpO₂, CRT", vitals)}${rows}</div>${quiet}</div>`;
  }

  /* tests of the differentials shown, plus those of any other differential ticked and any test already ticked */
  function testList(S, V) {
    const c = S.consult, all = OPD.testRows(V.ddx, S.data, S.fac.fac, S.fac.size, Object.keys(c.ix), S.pt);
    const near = new Set(OPD.testRows(V.ddx.filter(d => V.split.top.includes(d) || c.dx[d.id]), S.data, S.fac.fac, S.fac.size, null, S.pt).map(r => r.id));
    return all.filter(r => near.has(r.id) || c.ix[r.id]);
  }

  function availText(r, S) {
    const { status, from } = r.avail;
    if (status === "yes") return "Done here";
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
    const data = S.data, pt = S.pt, c = S.consult, preg = OPD.showPregnancyToggles(pt);
    const ctx = S.ctx = { allergy: c.allergy, pregnant: preg && !!c.pregnant, breastfeeding: preg && !!c.breastfeeding,
      ageY: pt ? pt.ageY : null, ageM: pt ? pt.ageM : null, crcl: pt ? pt.crcl : null, child: V.child };
    const ids = V.ddx.map(d => d.id), mine = Object.keys(c.dx).filter(id => ids.includes(id));   // ticked first, as ticked
    return OPD.treatmentFor([...mine, ...ids.filter(id => !mine.includes(id))], data, S.o.formulary, S.fac.fac, ctx, pt);
  }

  // "#/drug/<id>" in the content names one of the app's clinical drug cards, opened through data-drug (app.js);
  // without that card, link the medicine's entry in the drug library (#/drug/<NEML key>)
  function drugLink(o, S) {
    const x = o.option, m = /^#\/drug\/([a-z0-9_-]+)$/.exec(x.link || "");
    if (m && S.o.cards[m[1]]) return `<a class="opd-dlink" href="#" data-drug="${esc(m[1])}">Drug card</a>`;
    if (o.drug) return `<a class="opd-dlink" href="#/drug/${esc(encodeURIComponent(o.drug.k))}">In the drug library</a>`;
    return x.link && !m ? `<a class="opd-dlink" href="${esc(x.link)}">Drug card</a>` : "";
  }

  function optionHtml(o, S, hidden) {
    const fac = S.fac.fac, x = o.option, role = x.role || "";
    const stock = o.avail.here ? `Stocked at ${fac}` : `Not at ${fac}${o.avail.from ? " · from " + o.avail.from : ""}`;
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
        ${o.f && /[a-z]/i.test(o.f.r || "") ? `<div class="opd-small">NEML: ${esc(o.f.r)}</div>` : ""}
        ${drugLink(o, S)}
      </div></div>`;
  }

  function rxRow(S, V, g) {
    const d = V.ddx.find(x => x.id === g.ddx), shown = g.options.filter(o => o.safety.status !== "hide"), hid = g.options.filter(o => o.safety.status === "hide");
    return `<details class="opd-row" data-opd-group="${esc(g.ddx)}" data-opd-fold="rx-${esc(g.ddx)}"><summary><b>${esc(d.short)}</b> <span class="opd-sum" data-opd-chosen="${esc(g.ddx)}"></span></summary><div class="opd-rowbody">
      ${g.verdict ? `<p class="opd-verdict" data-opd-verdict="${esc(g.ddx)}">${esc(g.verdict)}</p>` : ""}
      ${shown.map(o => optionHtml(o, S, false)).join("")}
      ${g.options.length ? "" : `<p class="opd-small">No medicine is listed for this here. ${pageLink(d.page, "Open the chapter")}</p>`}
      ${hid.length ? `<details class="opd-hidden" data-opd-fold="hid-${esc(g.ddx)}"><summary>Not suitable for this patient (${hid.length})</summary>${hid.map(o => optionHtml(o, S, true)).join("")}</details>` : ""}
    </div></details>`;
  }

  function rxHtml(S, V, T) {
    if (!T.groups.length) return "";
    const near = new Set(V.split.top.map(d => d.id));
    const top = T.groups.filter(g => near.has(g.ddx) || S.consult.dx[g.ddx]), more = T.groups.filter(g => !top.includes(g));
    const alerts = OPD.contextAlerts(S.consult, S.data.alerts);
    const kid = V.child ? `<div class="opd-wtbox"><label>Weight <span><input class="opd-in" type="number" inputmode="decimal" min="0" step="any" data-opd-pt="wt"><i>kg</i></span></label><span class="opd-small">${S.pt && S.pt.wt != null ? "The doses below are worked out for this weight." : "Enter the weight to work out the doses."}</span></div>` : "";
    return `<div class="opd-card"><h2>Treatment</h2>${kid}
      ${OPD.allergyUnread(S.consult.allergy, S.data, S.o.formulary) ? `<div class="opd-alert" data-opd-allergy-unread>No medicine was recognised in the allergy box, so nothing is held back for it. Check the medicines yourself.</div>` : ""}
      ${alerts.map(a => `<div class="opd-alert" data-opd-alert="${esc(a.id)}">${esc(a.text)}</div>`).join("")}
      <div class="opd-rows">${top.map(g => rxRow(S, V, g)).join("")}</div>
      ${more.length ? `<details class="opd-more" data-opd-fold="rxmore"><summary>More (${more.length})</summary><div class="opd-rows">${more.map(g => rxRow(S, V, g)).join("")}</div></details>` : ""}</div>`;
  }

  function refsHtml(S, V, T) {
    const data = S.data, ids = [];
    const add = list => (list || []).forEach(id => { if (data.sources[id] && !ids.includes(id)) ids.push(id); });
    V.found.forEach(f => add(data.presentations[f.id].sources));
    V.A.approach.forEach(b => add(b.sources));
    V.ddx.forEach(d => add((data.ddx[d.id] || {}).sources));
    testList(S, V).forEach(r => add(r.test.sources));
    T.groups.forEach(g => g.options.forEach(o => add(o.option.sources)));
    if (V.found.length) OPD.contextAlerts(S.consult, data.alerts).forEach(a => add(a.sources));
    const shown = OPD.always(V.text, data);
    Object.values(data.alerts || {}).filter(a => a.always && shown.includes(a.text)).forEach(a => add(a.sources));
    if (!ids.length) return "";
    return `<details class="opd-card opd-refs" data-opd-fold="refs"><summary>Sources</summary>
      <p class="opd-small">Medicines follow the NEML 2025 level lists${S.fac.fac === "THC" ? " (it has no THC level, so THC uses the PHC list)" : ""}; tests follow the MoH Health Service Standard 2019. Your own store or laboratory may differ.</p>
      <ol class="opd-reflist" data-opd-sources>${ids.map(id => { const s = data.sources[id];
        return `<li>${esc(s.cite)}${s.url ? ` <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.url)}</a>` : ""}</li>`; }).join("")}</ol></details>`;
  }

  /* ---------- lists that float over the page: nothing under them moves ---------- */
  // where a list has room: under its row, or above it; never behind the steps or the note's bar on a phone
  function room(S, row, want) {
    const r = row.getBoundingClientRect(), note = S.root.querySelector("[data-opd-note]"), bar = getComputedStyle(note).position === "fixed" ? note.getBoundingClientRect().height : 0;
    const vv = window.visualViewport, steps = S.root.querySelector(".opd-steps").getBoundingClientRect(), down = Math.min(window.innerHeight - bar, vv ? vv.offsetTop + vv.height : Infinity) - r.bottom - 12, up = r.top - Math.max(0, steps.bottom) - 12, over = down < Math.min(want, 230) && up > down;
    return { up: over, h: Math.max(150, Math.min(want, over ? up : down)) };
  }
  const place = (u, p) => { u.classList.toggle("opd-up", p.up); u.style.maxHeight = p.h + "px"; };

  /* ---------- a vital sign: one value to scroll up and down, or to type ----------
     The box itself becomes a wheel standing at the normal value. Turning it (finger, mouse wheel, drag, arrows) puts the figure
     in the box at once. A press on the figure, or Enter, takes it as it stands and goes on to the next empty box. The normal is
     grey until then and is not in the note. Typing replaces the wheel. A phone shows its keyboard only after "Type". */
  const VITAL_NAME = { T: "Temperature", P: "Pulse", BP: "Blood pressure", RR: "Respiratory rate", SpO2: "Oxygen saturation", CRT: "Capillary refill time" };
  const vitalBox = (S, k) => S.root.querySelector(`[data-opd-vital="${k}"]`), dialOf = S => S.root.querySelector("[data-opd-dial]");
  const colOf = (S, c) => dialOf(S).querySelector(`[data-opd-col="${c}"]`), clamp = (i, n) => Math.max(0, Math.min(n - 1, i));
  function openDial(S, k) {
    const box = vitalBox(S, k), parts = box && OPD.vitalParts(k, box.value, S.band);
    if (!box) return;
    if (S.dial) closeDial(S);
    if (!parts) { typeVital(S, k); return; }      // "88 regular": the words stay, to be changed by typing
    const at = OPD.vitalAnchor(k, S.pt, S.band).split("/");
    box.inputMode = "none";
    S.dial = { k, had: !!box.value.trim(), at: 0, turn: 0, cols: parts.map((v, i) => { const rows = OPD.vitalRows(k, i, S.band, v); return { rows, i: rows.indexOf(v || at[i]), taken: !!v }; }) };
    buildDial(S);
  }
  function closeDial(S) {
    if (!S.dial) return;
    settle(S);
    S.dial = null;
    const u = dialOf(S);
    if (u) { u.hidden = true; u.innerHTML = ""; }
    S.root.querySelectorAll("[data-opd-vital]").forEach(x => { x.setAttribute("aria-expanded", "false"); x.removeAttribute("aria-activedescendant"); });
  }
  function buildDial(S) {
    const u = dialOf(S), d = S.dial, box = vitalBox(S, d.k), cell = box.closest(".opd-vital"), unit = OPD.VITALS.find(x => x[0] === d.k)[1];
    u.innerHTML = `<div class="opd-dialname">${OPD.vitalLabel(d.k)}${unit ? ` <small>${unit}</small>` : ""}</div>
      <div class="opd-wheel">${d.cols.map((c, n) => `${n ? `<i aria-hidden="true">/</i>` : ""}<div class="opd-col" id="opd-col-${n}" data-opd-col="${n}" role="listbox" aria-label="${VITAL_NAME[d.k]}${d.cols[1] ? (n ? ", diastolic" : ", systolic") : ""}">${c.rows.map((v, i) => `<div role="option" id="opd-val-${n}-${i}" data-opd-at="${n}:${i}">${esc(v)}</div>`).join("")}</div>`).join("")}<span class="opd-dialmark"></span></div>
      <div class="opd-dialfoot"><button type="button" data-opd-typeit>Type</button><button type="button" data-opd-dialclear>Clear</button></div>`;
    u.hidden = false;
    u.style.setProperty("--row", box.offsetHeight + "px");
    u.style.left = cell.offsetLeft + "px";
    u.style.width = cell.offsetWidth + "px";
    const foot = u.querySelector(".opd-dialfoot"), vv = window.visualViewport, end = vv ? vv.offsetTop + vv.height : window.innerHeight;
    u.classList.toggle("opd-footup", box.getBoundingClientRect().bottom + box.offsetHeight + foot.offsetHeight > end);
    u.style.top = cell.offsetTop + box.offsetTop - (u.querySelector(".opd-wheel").offsetTop + box.offsetHeight) - 1 + "px";      // its middle row lies on the box
    d.cols.forEach((c, n) => { colOf(S, n).scrollTop = c.i * box.offsetHeight; });
    u.onwheel = e => {
      if (e.ctrlKey) return;
      e.preventDefault();
      const col = e.target.closest("[data-opd-col]"), n = col ? +col.dataset.opdCol : d.at, px = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 200 : 1), now = Date.now();
      let by = 0;
      if (Math.abs(px) >= 60) { by = Math.sign(px) * (now - (d.last || 0) < 70 ? 3 : 1); d.last = now; }      // one notch, one value; spun quickly, three
      else { d.turn += px; by = Math.trunc(d.turn / 30); d.turn -= by * 30; }
      if (by) turnTo(S, n, d.cols[n].i + by);
    };
    markDial(S);
  }
  function markDial(S) {
    const d = S.dial, box = vitalBox(S, d.k), whole = OPD.vitalNormal(d.k, S.pt, S.band), shown = d.cols.map(c => c.rows[c.i]).join("/");
    d.cols.forEach((c, n) => {
      const col = colOf(S, n), was = col.querySelector("[aria-selected]"), now = col.children[c.i];
      if (was && was !== now) was.removeAttribute("aria-selected");
      now.setAttribute("aria-selected", "true");
      col.toggleAttribute("data-taken", c.taken);
    });
    box.setAttribute("aria-expanded", "true");
    box.setAttribute("aria-activedescendant", `opd-val-${d.at}-${d.cols[d.at].i}`);
    dialOf(S).querySelector(".opd-dialmark").textContent = !whole ? "age?" : shown === whole ? "normal" : "";
    dialOf(S).querySelector("[data-opd-dialclear]").disabled = !box.value;
  }
  // the figure goes in the box at once; the note and the rest follow when the wheel stands still
  function putDial(S) {
    const d = S.dial, [a, b] = d.cols;
    if (b && a.taken && +b.rows[b.i] >= +a.rows[a.i] && d.hand !== 1) {      // the lower pressure came above the upper one: back under it, to be set
      const under = b.rows.findIndex(r => +r <= +a.rows[a.i] - 10);
      b.i = under < 0 ? b.rows.length - 1 : under; b.taken = false;
      colOf(S, 1).scrollTop = b.i * vitalBox(S, d.k).offsetHeight;
    }
    S.consult.vitals[d.k] = vitalBox(S, d.k).value = OPD.vitalText(d.k, d.cols.map(c => (c.taken ? c.rows[c.i] : "")));
    markDial(S);
    clearTimeout(d.wait);
    d.wait = setTimeout(() => settle(S), 160);
  }
  function settle(S) {
    const d = S.dial;
    if (!d || !d.wait) return;
    clearTimeout(d.wait);
    d.wait = 0;
    save(S);
    paint(S);
  }
  // still: the finger has moved the wheel already
  function turnTo(S, n, i, still) {
    const d = S.dial, c = d.cols[n];
    i = clamp(i, c.rows.length);
    d.at = n;
    if (!still) { d.hand = -1; colOf(S, n).scrollTo({ top: i * vitalBox(S, d.k).offsetHeight, behavior: still === false || matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" }); }
    if (i === c.i && c.taken) return;
    c.i = i; c.taken = true;
    putDial(S);
  }
  const nextVital = (S, k) => { const order = OPD.VITALS.map(x => x[0]); return order.slice(order.indexOf(k) + 1).find(x => !String(S.consult.vitals[x] || "").trim()); };
  function goOn(S, k, next) {
    closeDial(S);
    if (next) { S.typing = null; vitalBox(S, next).focus({ preventScroll: true }); openDial(S, next); }
  }
  // the value as it stands is right
  function takeVital(S) {
    const { k, had, cols } = S.dial;
    cols.forEach(c => { c.taken = true; });
    S.dial.hand = -1;
    putDial(S);
    if (cols.every(c => c.taken)) goOn(S, k, !had && nextVital(S, k));
  }
  function typeVital(S, k) {
    const box = vitalBox(S, k);
    closeDial(S);
    box.blur();
    box.inputMode = k === "BP" || k === "CRT" ? "text" : "decimal";
    S.typing = k;
    box.focus({ preventScroll: true });
  }
  function clearVital(S) {
    const k = S.dial.k;
    S.dial.cols.forEach(c => { c.taken = false; });
    S.dial.hand = -1;
    putDial(S);
    closeDial(S);
    openDial(S, k);
  }
  function dialKey(S, e) {
    const k = e.target.dataset.opdVital, d = S.dial, by = { ArrowUp: -1, ArrowDown: 1, PageUp: -10, PageDown: 10 }[e.key];
    if (!d) {
      if (e.key === "Enter") { const next = e.target.value.trim() && nextVital(S, k); if (next) goOn(S, k, next); else e.target.blur(); return true; }
      if (!by || !OPD.vitalParts(k, e.target.value, S.band)) return false;
      openDial(S, k);
      return true;
    }
    if (e.key === "Enter") { takeVital(S); return true; }
    if (by) { turnTo(S, d.at, d.cols[d.at].i + by); return true; }
    if (d.cols[1] && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { d.at = e.key === "ArrowRight" ? 1 : 0; markDial(S); return true; }
    if (e.key === "Backspace" || e.key === "Delete") { clearVital(S); return true; }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { closeDial(S); e.target.value = ""; }      // typing starts afresh
    return false;
  }
  // a finger turns the wheel by itself; the mouse may drag it
  function dialHand(S, e) {
    const d = S.dial, col = d && e.target.closest && e.target.closest("[data-opd-col]");
    if (!d) return;
    if (e.type === "pointerdown") {
      d.drag = null; d.moved = false;
      if (!col) return;
      const n = +col.dataset.opdCol;
      if (e.pointerType === "mouse") { if (e.button === 0) d.drag = { n, y: e.clientY, i: d.cols[n].i }; } else d.hand = n;
    } else if (e.type === "pointermove" && d.drag) {
      const by = e.clientY - d.drag.y;
      if (!d.moved && Math.abs(by) > 5) { d.moved = true; colOf(S, d.drag.n).setPointerCapture(e.pointerId); }
      if (d.moved) turnTo(S, d.drag.n, d.drag.i - Math.round(by / (vitalBox(S, d.k).offsetHeight / 2)), false);
    } else if (e.type === "pointerup") d.drag = null;
    else if (e.type === "scroll" && col && d.hand === +col.dataset.opdCol) turnTo(S, d.hand, Math.round(col.scrollTop / vitalBox(S, d.k).offsetHeight), true);
  }

  // the names and times offered while a complaint is typed
  function offer(S, off) {
    const box = S.root.querySelector("[data-opd-cc]"), u = S.root.querySelector("[data-opd-offers]");
    const got = off || document.activeElement !== box || box.selectionStart !== box.selectionEnd ? { items: [] } : OPD.suggest(box.value, box.selectionStart, S.data, S.pt);
    S.offer = got.items.length ? { ...got, at: got.sure ? 0 : -1 } : null;
    if (S.offer) {
      const typed = box.value.slice(got.from, got.to).trim().toLowerCase();
      u.innerHTML = got.items.map((x, i) => {
        const k = x.text.toLowerCase().startsWith(typed) ? typed.length : 0, p = x.id && S.data.presentations[x.id].title;
        return `<li role="option" id="opd-offer-${i}" data-opd-offer="${i}" aria-selected="false"><span>${k ? `<b>${esc(x.text.slice(0, k))}</b>` : ""}${esc(x.text.slice(k))}</span>${p && p.toLowerCase() !== x.text.toLowerCase() ? `<small>${esc(p)}</small>` : ""}</li>`;
      }).join("");
      place(u, { ...room(S, box, 300), up: false });
    }
    u.hidden = !S.offer;
    box.setAttribute("aria-expanded", String(!!S.offer));
    mark(S);
  }
  function mark(S) {
    const box = S.root.querySelector("[data-opd-cc]");
    S.root.querySelectorAll("[data-opd-offer]").forEach((x, i) => { const on = !!S.offer && S.offer.at === i; x.setAttribute("aria-selected", String(on)); if (on) x.scrollIntoView({ block: "nearest" }); });
    if (S.offer && S.offer.at >= 0) box.setAttribute("aria-activedescendant", "opd-offer-" + S.offer.at); else box.removeAttribute("aria-activedescendant");
  }
  function takeOffer(S, i) {
    const box = S.root.querySelector("[data-opd-cc]"), o = S.offer, x = o && o.items[i];
    if (!x) return;
    const rest = box.value.slice(o.to), before = box.value.slice(0, o.from), glue = /[\p{L}\p{N}]$/u.test(before) ? " " : "", t = before + glue + x.text + " ";
    box.value = S.consult.cc = t + rest.replace(/^ /, "");
    box.focus({ preventScroll: true });
    box.setSelectionRange(t.length, t.length);
    grow(box);
    save(S);
    paint(S);
    offer(S, true);
  }
  function onKey(S, e) {
    if (e.key === "Escape") {
      if (S.offer) offer(S, true);
      else if (S.dial) closeDial(S);
      else if (S.list) { const id = S.list; closeList(S); S.root.querySelector(`[data-opd-normal="${CSS.escape(id)}"]`)?.focus({ preventScroll: true }); }
      else if (S.worked) { worked(S, false); S.root.querySelector("[data-opd-worked]").focus(); }
      else return;
      e.preventDefault();
      return;
    }
    const menu = e.target.closest && e.target.closest('[role="menu"]');
    if (menu && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      const all = [...menu.querySelectorAll("button")], n = all.indexOf(e.target.closest("button"));
      all[(n + (e.key === "ArrowDown" ? 1 : all.length - 1)) % all.length].focus();
      e.preventDefault();
      return;
    }
    if (e.target.matches("[data-opd-vital]") && !e.isComposing) { if (dialKey(S, e)) e.preventDefault(); return; }
    if (!S.offer || !e.target.matches("[data-opd-cc]") || e.isComposing) return;
    const n = S.offer.items.length;
    if (e.key === "ArrowDown") S.offer.at = (S.offer.at + 1) % n;
    else if (e.key === "ArrowUp") S.offer.at = (S.offer.at <= 0 ? n : S.offer.at) - 1;
    else if ((e.key === "Enter" || (e.key === "Tab" && !e.shiftKey)) && S.offer.at >= 0) { e.preventDefault(); takeOffer(S, S.offer.at); return; }
    else return;
    e.preventDefault();
    mark(S);
  }
  // the symptoms worked on so far, for testers
  function worked(S, open) {
    const b = S.root.querySelector("[data-opd-worked]"), u = S.root.querySelector("[data-opd-workedlist]");
    if (!b) return;
    S.worked = open;
    if (open) { u.innerHTML = OPD.workedOn(S.data).map(x => `<li><button type="button" role="menuitem" data-opd-workedpick="${esc(x.text)}">${esc(x.title)}</button></li>`).join(""); place(u, { ...room(S, b, 520), up: false }); }
    u.hidden = !open;
    b.setAttribute("aria-expanded", String(open));
  }
  function closeList(S) { S.list = null; S.held = null; paint(S); }
  // the control just pressed stays under the finger when something above it grows or shrinks
  function steady(S, el, draw) {
    const again = handleOf(el), y = el.getBoundingClientRect().top;
    draw();
    const now = el.isConnected ? el : again && S.root.querySelector(again);
    if (!now || !now.getClientRects().length) return;
    const d = now.getBoundingClientRect().top - y;
    if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: "instant" });
  }
  // which part of the consult is on the screen: the dot on the steps line
  function spy(S) {
    const bar = S.root.querySelector(".opd-steps"), low = bar.getBoundingClientRect().bottom + 40, end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const secs = STEPS.map(([id]) => S.root.querySelector("#opd-" + id)), full = secs.map(x => x.childElementCount > 0 && !x.querySelector(".opd-notice"));
    let at = 0;
    secs.forEach((x, i) => { if (full[i] && (x.getBoundingClientRect().top <= low || (end && window.scrollY > 60 && x.getBoundingClientRect().top < window.innerHeight * 0.6))) at = i; });
    bar.style.setProperty("--at", at);
    bar.querySelectorAll("[data-opd-step]").forEach((b, i) => { b.dataset.state = i === at ? "here" : i < at ? "past" : full[i] ? "next" : "empty"; if (i === at) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
  }

  /* ---------- what the doctor typed and ticked goes back into the controls ---------- */
  function syncControls(S, V, T) {
    const R = S.root, c = S.consult, text = (sel, t) => { const el = R.querySelector(sel); if (el && el.textContent !== t) el.textContent = t; };
    [["dx", "Dx"], ["ix", "Test"], ["rx", "Tick"]].forEach(([k, d]) => R.querySelectorAll(`[data-opd-${d.toLowerCase()}]`).forEach(x => { x.checked = !!c[k][x.dataset["opd" + d]]; }));
    R.querySelectorAll("[data-opd-vital]").forEach(x => { if (x !== document.activeElement) x.value = c.vitals[x.dataset.opdVital] || ""; });
    R.querySelectorAll("[data-opd-exam]").forEach(x => { if (x !== document.activeElement) x.value = c.exam[x.dataset.opdExam] || ""; });
    R.querySelectorAll("#opd-exam textarea").forEach(x => sizeExam(S, x));
    R.querySelectorAll('#opd-rx [data-opd-pt="wt"]').forEach(x => { if (x !== document.activeElement) x.value = (S.pt && S.pt.wt) ?? ""; });
    R.querySelectorAll("[data-opd-finds]").forEach(u => {
      const id = u.dataset.opdFinds, on = S.list === id, has = on ? new Set(OPD.pickedIn(c.exam[id], id, S.data)) : new Set();
      u.hidden = !on;
      R.querySelector(`[data-opd-normal="${CSS.escape(id)}"]`).setAttribute("aria-expanded", String(on));
      if (!on) return;
      u.querySelectorAll("[data-opd-find]").forEach(b => b.setAttribute("aria-checked", String(has.has(b.dataset.opdFind))));
      u.querySelector("[data-opd-setnormal]")?.setAttribute("aria-checked", String(c.exam[id] === S.data.exam[id].normal));
      const box = u.closest(".opd-exline");
      if (!S.held || S.held.id !== id || !S.held.place) S.held = { ...S.held, id, h: S.held && S.held.id === id ? S.held.h : box.querySelector("textarea").offsetHeight, place: room(S, box, 340) };
      place(u, S.held.place);
    });
    const sum = (id, t) => { text(`[data-opd-sum="${id}"]`, t); const h = R.querySelector(`[data-opd-hint="${id}"]`); if (h) h.hidden = !!t; };
    sum("vitals", V.vitals);
    V.exam.forEach(x => sum(x.id, x.lines.map(l => String(c.exam[l.id] || "").trim()).filter(Boolean).join("; ")));
    T.groups.forEach(g => { const n = g.options.filter(o => c.rx[o.key] && o.safety.status !== "hide").length; text(`[data-opd-chosen="${CSS.escape(g.ddx)}"]`, n ? `✓ ${n} in the note` : ""); });
  }

  /* ---------- the note ---------- */
  function paintNote(S, V, T) {
    const c = S.consult, ta = S.root.querySelector("[data-opd-note-text]");
    const rx = T.groups.flatMap(g => g.options.filter(o => o.option.role !== "avoid").map(o => ({ key: o.key, short: V.ddx.find(d => d.id === g.ddx).short,
      formulation: o.option.formulation, dose: o.dose, ...(o.safety.status === "hide" ? { off: true, why: o.safety.why } : {}) }))).concat(OPD.otherAge(c, S.o.data, S.data));
    const next = OPD.noteBlocks(c, S.pt, { cc: V.cc, exam: V.exam.flatMap(x => x.lines), ddx: V.ddx, tests: S.data.tests, rx });
    const vit = next.find(b => b.k === "vitals");
    V.vitals = vit ? Object.values(vit.items).join(", ") : "";
    if (JSON.stringify(next) !== JSON.stringify(c.note.prev.map(({ held, was, ...b }) => b))) {
      const was = c.note.text, m = OPD.mergeNote(was, c.note.prev, next), same = m.text === OPD.noteText(m.prev);
      c.note = { text: m.text, prev: m.prev, kept: same ? [] : [...new Set([...(c.note.kept || []), ...m.kept])] };   // said until the doctor edits the note
      save(S);
      if (m.text !== was) S.noteLine = m.line;
    }
    if (ta.value !== c.note.text) ta.value = c.note.text;
    S.bad = OPD.unsuitable(S.data, S.o.formulary, S.ctx, c.note.prev);
    noteState(S);
    if (S.noteLine != null && ta !== document.activeElement && ta.scrollHeight > ta.clientHeight + 4)
      ta.scrollTop = (S.noteLine / Math.max(1, c.note.text.split("\n").length)) * ta.scrollHeight - ta.clientHeight / 2;
    if (S.noteLine != null && !S.noteEdit) followSheet(S, S.noteLine);
    S.noteLine = null;
  }

  /* The note is read laid out (js/opd-note.js) and written as text: Edit changes between the two. */
  function paintSheet(S) {
    const t = S.consult.note.text, el = S.root.querySelector("[data-opd-sheet]");
    if (S.sheetOf === t) return;                    // not drawn again: what is selected in it stays selected
    S.sheetOf = t;
    el.innerHTML = OPD.noteHtml(OPD.noteLayout(t, S.o.data), S.o.data) || `<p class="opd-sheetempty">Fills in as you go. Press Edit to write in it.</p>`;
  }
  // the part that has just changed comes into view
  function followSheet(S, line) {
    const box = S.root.querySelector(".opd-notebody"), at = [...box.querySelectorAll("[data-l]")].filter(x => +x.dataset.l <= line).pop();
    if (!at || box.scrollHeight <= box.clientHeight + 4) return;
    const b = box.getBoundingClientRect(), r = at.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - box.clientHeight / 3;
  }
  function editNote(S, on) {
    const b = S.root.querySelector("[data-opd-noteedit]"), ta = S.root.querySelector("[data-opd-note-text]");
    S.noteEdit = on;
    b.textContent = on ? "Done" : "Edit";
    b.setAttribute("aria-pressed", String(on));
    S.root.querySelector("[data-opd-sheet]").hidden = on;
    ta.hidden = !on;
    if (on) { grow(ta); ta.focus({ preventScroll: true }); }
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
    paintSheet(S);
  }

  function paint(S) {
    S.band = OPD.bandOf(S.pt, S.consult.mode);
    S.pt = OPD.withBand(S.pt, S.consult.mode);
    if (S.band === "adult" && S.pt && S.pt.band) S.pt = null;
    S.data = OPD.dataFor(S.o.data, S.band);
    if (!S.list) S.order = null;
    const V = viewOf(S), T = rxView(S, V), was = S.root.querySelector("[data-opd-finds]:not([hidden])"), top = was ? was.scrollTop : 0;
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
    const now = top && S.root.querySelector("[data-opd-finds]:not([hidden])");
    if (now && now.dataset.opdFinds === was.dataset.opdFinds) now.scrollTop = top;
    spy(S);
  }

  /* ---------- listening ---------- */
  const save = S => {
    const ok = OPD.saveConsult(S.o.store, S.consult, S.o.now()), foot = S.root && S.root.querySelector("[data-opd-foot]");
    if (foot) { foot.textContent = ok ? SAVED : NOT_SAVED; foot.dataset.bad = String(!ok); }
  };
  // the label of the app's Patient button follows what is typed here
  function ptLabel(S) {
    const l = document.getElementById("ptLbl"), b = document.getElementById("ptBtn"), t = S.pt && S.pt.wt != null ? OPD.patientLine({ ...S.pt, sex: null, band: null }).replace(", ", " · ") : "";
    if (l) l.textContent = t || "Patient";
    if (b) b.classList.toggle("on", !!t);
  }
  function setPatient(S, patch, part) {
    OPD.writePatient(S.o.store, patch);
    if (S.consult.ptPrev != null) S.consult.ptOwn = [...new Set([...(S.consult.ptOwn || []), part])];
    refreshPt(S);
    ptLabel(S);
  }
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
    if (t.matches("[data-opd-cc]")) { c.cc = t.value; S.picked = null; }
    else if (t.matches("[data-opd-field]")) c[t.dataset.opdField] = t.value;
    else if (t.matches("[data-opd-vital]")) { closeDial(S); c.vitals[t.dataset.opdVital] = t.value; }
    else if (t.matches("[data-opd-exam]")) c.exam[t.dataset.opdExam] = t.value;
    else if (t.matches("[data-opd-pt]")) {
      const k = t.dataset.opdPt, v = parseFloat(t.value), n = isFinite(v) && v >= 0 ? v : null;
      if (k === "wt") setPatient(S, { wt: n }, "weight");
      else {      // years and months are one age: 14 months is 1 year 2 months
        const box = x => parseFloat(S.root.querySelector(`[data-opd-kid] [data-opd-pt="${x}"]`).value), y = box("ay"), m = box("am");
        setPatient(S, { ay: isFinite(y) ? y : null, am: isFinite(m) ? m : null }, "age");
      }
    }
    else return;
    if (t.matches("[data-opd-exam]")) sizeExam(S, t); else if (t.matches("textarea")) grow(t);
    save(S);
    steady(S, t, () => paint(S));          // the box being typed in stays put when something above it grows
    if (t.matches("[data-opd-cc]")) offer(S);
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
      const mode = S.band === "adult" ? "adult" : "child";      // a children's clinic stays one
      S.consult = OPD.emptyConsult();
      S.consult.mode = mode;
      S.list = null; S.swap = null; S.held = null; S.picked = null; closeDial(S);
      S.root.querySelectorAll("details[data-opd-fold]").forEach(d => { d.open = false; });
      S.open = {}; S.fold = {};
      setNoteOpen(S, false);
      editNote(S, false);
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
      c.cc = box.value = OPD.addSite(c.cc, d.opdSite, S.data, S.pt);
      grow(box);
      save(S);
      box.focus({ preventScroll: true });          // the button just pressed is gone
      box.setSelectionRange(box.value.length, box.value.length);
    } else if (d.opdNormal) {
      const id = d.opdNormal, line = S.data.exam[id];
      if (!line) return;
      // an empty box is filled with the normal finding; what is there stays. The list opens, and closes on the next press
      const fill = !String(c.exam[id] || "").trim() && !!line.normal;
      if (fill) { c.exam = OPD.fillNormal(c.exam, [id], S.data); save(S); }
      const any = S.root.querySelector(`[data-opd-finds="${CSS.escape(id)}"] [data-opd-find]`);
      S.list = any && (fill || S.list !== id) ? id : null;
      S.held = S.list ? { id, h: S.root.querySelector(`[data-opd-exam="${CSS.escape(id)}"]`).offsetHeight } : null;
    } else if ("opdTypeit" in d) { typeVital(S, S.dial.k); return;
    } else if ("opdDialclear" in d) { clearVital(S); return;
    } else if (d.opdSetnormal) {
      c.exam = OPD.fillNormal(c.exam, [d.opdSetnormal], S.data);
      save(S);
    } else if (d.opdFind) {
      c.exam = OPD.pickInExam(c.exam, d.opdFind, S.data);
      save(S);
    } else if (d.opdAllnormal) {      // only the parts of the ordinary examination, and only the empty boxes
      const empty = Object.entries(S.data.exam).filter(([id, x]) => x.system === d.opdAllnormal && x.core && x.normal && S.root.querySelector(`[data-opd-exam="${CSS.escape(id)}"]`) && !String(c.exam[id] || "").trim()).map(([id]) => id);
      c.exam = OPD.fillNormal(c.exam, empty, S.data);
      save(S);
    } else if (d.opdMode) {
      if ((d.opdMode === "child") === (S.band !== "adult")) return;
      const raw = patientRaw(S), kept = S.swap;
      S.swap = { raw, band: S.band };
      c.mode = d.opdMode;
      // an age, weight or kidney value of the other kind of patient cannot stay; pressing back brings it back
      if (kept && kept.raw && (kept.band !== "adult") === (d.opdMode === "child")) try { S.o.store.setItem("cdg-patient", kept.raw); } catch (e) { /* not saved: the boxes stay empty */ }
      else if (S.pt && (S.pt.ageM != null || S.pt.wt != null)) OPD.writePatient(S.o.store, { ay: null, am: null, wt: null, ht: null, cr: null, crclM: null });
      save(S); refreshPt(S); ptLabel(S);
    } else if (d.opdPtsex) {
      setPatient(S, { sex: S.pt && S.pt.sex === d.opdPtsex ? null : d.opdPtsex }, "sex");
    } else if ("opdWorked" in d) {
      worked(S, !S.worked);
      if (S.worked) S.root.querySelector("[data-opd-workedlist] button")?.focus({ preventScroll: true });
      return;
    } else if (d.opdWorkedpick) {
      const box = S.root.querySelector("[data-opd-cc]");
      c.cc = box.value = OPD.pickComplaint(c.cc, S.picked, d.opdWorkedpick);
      S.picked = c.cc === d.opdWorkedpick ? c.cc : null;
      worked(S, false);
      S.root.querySelector("[data-opd-worked]").focus({ preventScroll: true });
      grow(box);
      save(S);
    } else if ("opdNkda" in d) {
      c.allergy = NKDA; S.root.querySelector('[data-opd-field="allergy"]').value = NKDA; save(S);
    } else if ("opdCopy" in d) {
      const laid = OPD.noteLayout(S.consult.note.text, S.o.data);
      OPD.copyNote({ plain: OPD.notePlain(laid, S.o.data), rich: OPD.noteRich(laid, S.o.data) }).then(ok => {
        b.textContent = ok ? "Copied" : "Copy failed: select the text";
        setTimeout(() => { b.textContent = "Copy"; }, 1500);
      });
      return;
    } else if ("opdRebuild" in d) {
      if (!S.o.confirm("Write the note again from the left side? What you changed in the note by hand will be lost.")) return;
      c.note = { text: "", prev: [], kept: [] };
    } else if ("opdNoteedit" in d) {
      editNote(S, !S.noteEdit);
      return;
    } else if ("opdNotetoggle" in d) {
      setNoteOpen(S, S.root.querySelector("[data-opd-note]").dataset.open !== "true");
      return;
    } else if (d.opdStep) {
      const sec = S.root.querySelector("#opd-" + d.opdStep);
      if (sec) (sec.childElementCount ? sec : S.root.querySelector("#opd-history")).scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    } else return;
    steady(S, b, () => paint(S));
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

  // a press anywhere else closes a list
  function onOutside(e) {
    const S = live, t = e.target;
    if (!S || !S.root.isConnected || !(t instanceof Element) || !t.isConnected) return;
    if (S.worked && !t.closest(".opd-worked")) worked(S, false);
    if (S.dial && !t.closest("[data-opd-dial],.opd-vital")) closeDial(S);
    if (S.list && !t.closest("[data-opd-finds],[data-opd-normal]")) (S.root.contains(t) ? steady(S, t, () => closeList(S)) : closeList(S));
  }

  OPD.render = (el, opts) => {
    const o = Object.assign({ store: window.localStorage, data: window.OPD_DATA, formulary: window.FORMULARY,
      now: () => Date.now(), confirm: m => window.confirm(m), cards: (window.GUIDE && window.GUIDE.drugs) || {} }, opts);
    const S = { o, consult: OPD.loadConsult(o.store, o.now()), fac: OPD.loadFacility(o.store), open: {}, fold: {}, keys: {}, tall: {} };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { S.tall = {}; });      // measured again in the right letters
    if (S.consult.ptPrev != null) save(S);
    refreshPt(S);
    S.band = "adult"; S.data = o.data;
    el.innerHTML = shell();
    S.root = el.querySelector("[data-opd-root]");
    drawInputs(S);
    paint(S);
    S.root.addEventListener("input", e => onInput(S, e));
    S.root.addEventListener("click", e => onClick(S, e));
    S.root.addEventListener("change", e => onChange(S, e));
    S.root.addEventListener("keydown", e => onKey(S, e));
    const cc = S.root.querySelector("[data-opd-cc]"), offers = S.root.querySelector("[data-opd-offers]");
    offers.addEventListener("pointerdown", e => e.preventDefault());                    // the box keeps the cursor, and the phone its keyboard
    offers.addEventListener("mousedown", e => e.preventDefault());
    offers.addEventListener("click", e => { const x = e.target.closest("[data-opd-offer]"); if (x) takeOffer(S, +x.dataset.opdOffer); });
    cc.addEventListener("blur", () => offer(S, true));
    // the vital signs: a press on a box, or Tab into it, makes it a wheel; the cursor stays in the box all the time
    const vital = e => (e.target.matches("[data-opd-vital]") ? e.target.dataset.opdVital : "");
    S.root.addEventListener("click", e => {
      const k = vital(e), at = S.dial && e.target.closest("[data-opd-at]");
      if (k && S.typing !== k && !(S.dial && S.dial.k === k)) openDial(S, k);
      if (!at || S.dial.moved) return;
      const [n, i] = at.dataset.opdAt.split(":").map(Number);
      if (i === S.dial.cols[n].i) takeVital(S); else turnTo(S, n, i);
    });
    S.root.addEventListener("keyup", e => { const k = e.key === "Tab" && vital(e); if (k && !(S.dial && S.dial.k === k)) openDial(S, k); });
    ["pointerdown", "mousedown"].forEach(t => S.root.addEventListener(t, e => { if (e.target.closest("[data-opd-dial]")) e.preventDefault(); }));
    ["pointerdown", "pointermove", "pointerup"].forEach(t => S.root.addEventListener(t, e => dialHand(S, e)));
    S.root.addEventListener("scroll", e => dialHand(S, e), true);
    S.root.addEventListener("focusout", e => {
      if (!vital(e)) return;
      S.typing = null; e.target.inputMode = "none";
      if (S.dial && e.relatedTarget && !e.relatedTarget.closest("[data-opd-dial]")) closeDial(S);
    });
    cc.addEventListener("click", () => offer(S));
    cc.addEventListener("keyup", e => { if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) offer(S); });
    S.root.addEventListener("toggle", e => { if (e.target.open) e.target.querySelectorAll("textarea").forEach(x => (x.dataset.opdExam ? sizeExam(S, x) : grow(x))); }, true);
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
      document.addEventListener("click", onOutside);
      document.addEventListener("keydown", e => { if (e.key === "Escape" && live && live.root.isConnected && !live.root.contains(e.target)) onKey(live, e); });
      let wait = 0;
      const look = () => { if (!wait) wait = requestAnimationFrame(() => { wait = 0; if (live && live.root.isConnected) spy(live); }); };
      window.addEventListener("scroll", look, { passive: true });
      window.addEventListener("resize", look, { passive: true });
      ["pointerup", "pointercancel", "dragend"].forEach(t => document.addEventListener(t, () => { if (live) live.release(); }, true));
    }
    return S.root;
  };
})();
