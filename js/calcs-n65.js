/* Calculators for batch N-65 (6 Dec 2026): piricheck, coccyxplan, pulledelbow, miliariaplan, bezoarplan.
   Rules from Merck Manual Professional (2025–2026) and MedlinePlus, as cited on each page. */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    piricheck(el, U) {
      el.innerHTML = `<h4>Buttock pain with sciatica: piriformis or spine?</h4><div class="checks">${chk("cauda", "Saddle numbness, bladder or bowel change")}${chk("weak", "Leg weakness or foot drop")}${chk("back", "Prominent low back pain")}${chk("slr", "Positive straight-leg raise")}${chk("sit", "Worse sitting on hard/narrow seats or running")}${chk("test", "Freiberg, Pace or Beatty manoeuvre reproduces pain")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("cauda")) L.push("<b>Cauda equina syndrome</b> — emergency MRI and surgical referral.");
        if (g("weak")) L.push("Neurological deficit: urgent imaging (MRI spine).");
        if (g("back") || g("slr")) L.push("Features favour <b>lumbar disc sciatica</b> — see low back pain page.");
        if (!L.length && (g("test") || g("sit"))) L.push("Fits <b>piriformis syndrome</b>: avoid provoking activity and prolonged sitting, piriformis stretches, NSAID; glucocorticoid injection for temporary relief if needed.");
        if (!L.length) L.push("Tick the features present.");
        out.innerHTML = ul(L);
      });
    },

    coccyxplan(el, U) {
      el.innerHTML = `<h4>Tailbone pain: plan</h4><div class="row">${sel("dur", "Duration", [["a", "< 2 weeks after minor fall"], ["b", "> 2 weeks, or major trauma"]])}</div><div class="checks">${chk("neuro", "Neurological symptoms")}${chk("const", "Weight loss, fever, fatigue or lymph nodes")}${chk("chronic", "Constant chronic pain without injury")}${chk("pus", "Pus, discharge or a pit in the natal cleft")}${chk("rect", "Rectal bleeding, mass or pain on defecation")}${chk("lat", "Pain off the midline")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("neuro") || g("const") || g("chronic")) L.push("<b>Red flags</b>: pelvic MRI; exclude tumour (chordoma, rectal cancer) and neurological causes.");
        if (g("pus")) L.push("Discharge/pit: think <b>pilonidal sinus</b> or abscess.");
        if (g("rect")) L.push("Rectal symptoms: rectal exam ± endoscopy (fissure, haemorrhoids, abscess, tumour).");
        if (g("lat")) L.push("Lateral pain suggests a non-coccyx source (piriformis, SI joint, ischial bursitis, pudendal nerve).");
        L.push(U.$("[data-k=dur]", el).value === "a" ? "No X-ray needed yet: cushion, paracetamol/ibuprofen, stool softener; review at 2 weeks." : "Lateral X-rays sitting and standing; if persistent: local anaesthetic + steroid injection, pelvic floor physiotherapy.");
        out.innerHTML = ul(L);
      });
    },

    pulledelbow(el, U) {
      el.innerHTML = `<h4>Pulled elbow: safe to reduce?</h4><div class="checks">${chk("tr", "Pulled, lifted or swung by the hand/wrist")}${chk("fall", "Fall on the arm instead of a pull")}${chk("def", "Deformity, marked swelling or bruising")}${chk("nv", "Cold hand, poor capillary refill or weak pulse")}${chk("fever", "Fever or red hot joint")}${chk("fail", "Two reduction attempts already failed")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (g("nv")) L.push("<b>Neurovascular compromise</b> — do not manipulate; urgent orthopaedic review.");
        if (g("fever")) L.push("<b>Infection?</b> Septic arthritis/osteomyelitis work-up.");
        if (g("def") || g("fall")) L.push("X-ray first — possible fracture (e.g. supracondylar).");
        if (g("fail")) L.push("Failed reduction: X-ray and review.");
        if (!L.length) L.push(g("tr") ? "<b>Reduce now</b>: hyperpronation (first choice) or supination-flexion; no sedation, no X-ray, no sling. Expect use of the arm within minutes." : "Typical history is a pull on the hand — confirm before reducing.");
        out.innerHTML = ul(L);
      });
    },

    miliariaplan(el, U) {
      el.innerHTML = `<h4>Heat rash: plan</h4><div class="row">${sel("age", "Patient", [["n", "Newborn / infant"], ["o", "Older child or adult"]])}</div><div class="checks">${chk("ill", "Fever, poor feeding, floppy or unwell")}${chk("itch", "Very itchy red papules")}${chk("wrap", "Heavily wrapped / near a heater")}${chk("bed", "Bedbound or febrile adult")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, n = U.$("[data-k=age]", el).value === "n", L = [];
        if (g("ill")) L.push("<b>Unwell</b>: assess for infection (sepsis, chickenpox, impetigo) — not simple miliaria.");
        L.push("Cool and dry: light loose cotton, fan or cooler room; avoid thick ointments, creams and powders.");
        if (g("wrap")) L.push("Remove extra layers; keep away from the heater.");
        if (g("bed")) L.push("Turn regularly; cool, breathable bedding.");
        if (g("itch") && !n) L.push("Itchy rubra: hydrocortisone 1% cream short course.");
        if (n) L.push("Newborns: crystallina/pustulosa settle in days once cool.");
        out.innerHTML = ul(L);
      });
    },

    bezoarplan(el, U) {
      el.innerHTML = `<h4>Bezoar: plan</h4><div class="row">${sel("type", "Type", [["p", "Phytobezoar (plant)"], ["t", "Trichobezoar (hair)"], ["m", "Pharmacobezoar (tablets)"], ["u", "Unknown"]])}</div><div class="checks">${chk("comp", "Vomiting with obstruction, bleeding or peritonitis")}${chk("big", "Large, with moderate–severe symptoms")}${chk("int", "In the small intestine")}${chk("gp", "Diabetes / gastroparesis or prior gastric surgery")}</div><div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      wire(el, () => {
        const g = k => U.$(`[data-k=${k}]`, el).checked, t = U.$("[data-k=type]", el).value, L = [];
        if (g("comp") || g("int")) L.push("<b>Surgery</b> (complication or intestinal bezoar).");
        else if (t === "t") L.push("Trichobezoar: endoscopic or surgical removal (cola does not dissolve hair); mental-health assessment for hair chewing.");
        else if (g("big")) L.push("Endoscopic fragmentation/removal.");
        else L.push("Try cola dissolution (oral or NG) ± metoclopramide or erythromycin; endoscopy if it fails.");
        if (t === "m") L.push("Stop the causative drug (sucralfate, aluminium hydroxide).");
        if (g("gp")) L.push("Treat gastroparesis; chew well; limit very fibrous foods.");
        out.innerHTML = ul(L);
      });
    }
  });
})();
