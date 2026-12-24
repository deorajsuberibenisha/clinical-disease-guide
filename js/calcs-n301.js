/* N-301 calculators: kfdcalc, rddcalc, mmpcalc, vflcalc, mddscalc. Sources on each page (KFD reviews, RDD consensus 2018, EADV S3 MMP 2021, AAO-HNS hoarseness recalled, Bárány MdDS 2020). */
(function () {
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const build = (el, U, title, nums, checks, fn) => {
    el.innerHTML = `<h4>${title}</h4>${nums.length ? `<div class="row">${nums.map(a => num(...a)).join("")}</div>` : ""}<div class="checks">${checks.map(a => chk(...a)).join("")}</div><div class="out" aria-live="polite"></div>`;
    const out = U.$(".out", el), v = k => { const i = U.$(`[data-k=${k}]`, el); return i ? parseFloat(i.value) : NaN; }, g = k => U.$(`[data-k=${k}]`, el).checked;
    const go = () => { const r = fn(v, g); out.innerHTML = ul(r === null ? ["Check values."] : r); };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  };
  const n = x => !isNaN(x);
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {
    kfdcalc(el, U) {
      build(el, U, "Kikuchi assessment tool", [["age", "Age (years)", "e.g. 25"], ["wbc", "WBC (×10⁹/L)", "e.g. 3.2"], ["weeks", "Weeks of lymphadenopathy", "e.g. 3"]], [["tender", "Tender cervical nodes"], ["fever", "Fever"], ["ana", "ANA/dsDNA positive"], ["tb", "TB risk/contact, GeneXpert positive"], ["bsymp", "Weight loss > 10%, drenching sweats, hard/fixed nodes"], ["biopsy", "Biopsy: necrotising histiocytic lymphadenitis, no neutrophils"], ["cyto", "Bi/pancytopenia, ferritin very high"]], (v, g) => {
        const a = v("age"), w = v("wbc"), wk = v("weeks"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(w) || w < 0 || w > 200 || !n(wk) || wk < 0 || wk > 500) return null;
        if (g("biopsy")) L.push("Kikuchi–Fujimoto disease confirmed: NSAIDs/antipyretics; steroids if severe; HCQ if recurrent.");
        else if (wk >= 4 || g("bsymp")) L.push("Persistent/atypical nodes: EXCISION biopsy (histology + TB culture/GeneXpert).");
        else if (g("tender") && g("fever") && a < 40) L.push("Kikuchi possible" + (w < 4 ? " (leucopenia " + w + " supports)" : "") + "; also EBV, HIV, toxoplasma, TB tests.");
        if (g("bsymp")) L.push("B symptoms/hard nodes: lymphoma must be excluded.");
        if (g("tb")) L.push("TB features: treat TB; avoid steroids until excluded.");
        if (g("ana")) L.push("ANA positive: assess for SLE (complement, dsDNA, urine).");
        if (g("cyto")) L.push("Cytopenias/high ferritin: consider HLH — urgent haematology.");
        if (!L.length) L.push("Tick findings.");
        return L;
      });
    },
    rddcalc(el, U) {
      build(el, U, "Rosai–Dorfman tool", [["age", "Age (years)", "e.g. 18"], ["sites", "Number of involved sites", "e.g. 1"]], [["ihc", "Biopsy: S100+/CD68+/CD1a− histiocytes with emperipolesis"], ["airway", "Airway compression"], ["cns", "CNS/dural involvement"], ["orbit", "Orbital/vision-threatening disease"], ["kidney", "Renal/organ dysfunction"], ["symp", "Symptomatic/disfiguring nodal or skin disease"], ["mapk", "MAPK mutation (KRAS/MAP2K1) found"]], (v, g) => {
        const a = v("age"), s = v("sites"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(s) || s < 0 || s > 50) return null;
        if (!g("ihc")) { L.push("Diagnosis needs biopsy with IHC (S100, CD68, CD1a); exclude lymphoma/TB."); return L; }
        const threat = g("airway") || g("cns") || g("orbit") || g("kidney");
        if (threat) L.push("Organ-threatening RDD: urgent treatment — steroids, surgery/radiotherapy as appropriate; refer histiocytosis centre.");
        if (s <= 1 && !threat) L.push(g("symp") ? "Symptomatic unifocal disease: surgical resection." : "Uncomplicated unifocal disease: observe (spontaneous remission common).");
        if (s > 1 && !threat) L.push("Multifocal disease: systemic therapy — steroids, sirolimus, methotrexate/6-MP, cladribine.");
        if (g("mapk")) L.push("MAPK mutation: consider MEK inhibitor for refractory disease.");
        L.push("PET-CT staging and immunoglobulin/autoimmune screen.");
        return L;
      });
    },
    mmpcalc(el, U) {
      build(el, U, "MMP severity tool", [["age", "Age (years)", "e.g. 68"]], [["oral", "Oral involvement (gingivitis/erosions)"], ["skin", "Skin lesions"], ["eye", "Ocular involvement (conjunctivitis, symblepharon)"], ["larynx", "Laryngeal (hoarseness, stridor)"], ["oes", "Oesophageal (dysphagia)"], ["genital", "Genital"], ["rapid", "Rapid progression"], ["dif", "DIF positive (linear IgG/IgA/C3)"], ["lam", "Anti-laminin 332 positive"], ["g6pd", "G6PD deficient"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 1 || a > 110) return null;
        if (!g("dif")) L.push("Confirm: perilesional mucosal DIF (repeat/skin biopsy if negative) + serology.");
        const high = g("eye") || g("larynx") || g("oes") || g("genital") || g("rapid");
        if (high) L.push("HIGH-RISK MMP: oral prednisolone + dapsone" + (g("rapid") || g("eye") ? " or cyclophosphamide; rituximab/IVIG if refractory." : "; escalate if progressive."));
        else if (g("oral") || g("skin")) L.push("Low-risk MMP: topical corticosteroids ± dapsone, methotrexate or doxycycline.");
        if (g("g6pd")) L.push("G6PD deficiency: avoid dapsone.");
        else L.push("Check G6PD before dapsone.");
        if (g("eye")) L.push("Ophthalmology urgently; review every 3 months.");
        if (g("larynx")) L.push("ENT airway assessment.");
        if (g("lam")) L.push("Anti-laminin 332: screen for malignancy.");
        return L;
      });
    },
    vflcalc(el, U) {
      build(el, U, "Voice lesion tool", [["age", "Age (years)", "e.g. 35"], ["weeks", "Weeks of hoarseness", "e.g. 6"], ["pack", "Smoking (pack-years)", "e.g. 0"]], [["stridor", "Stridor/breathing difficulty"], ["haemopt", "Haemoptysis/dysphagia/neck mass/weight loss"], ["surgery", "Recent neck/chest surgery or intubation"], ["voice", "Professional voice user/voice overuse"], ["nodules", "Scope: bilateral nodules"], ["polyp", "Scope: polyp/cyst/Reinke oedema"], ["therapy", "Completed 3 months voice therapy"]], (v, g) => {
        const a = v("age"), w = v("weeks"), p = v("pack"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 0 || w > 1000 || !n(p) || p < 0 || p > 200) return null;
        const red = g("stridor") || g("haemopt") || g("surgery") || p >= 10;
        if (g("stridor")) L.push("STRIDOR: emergency airway assessment.");
        if (red) L.push("Red flags present: urgent laryngoscopy (cancer/paralysis).");
        else if (w >= 4) L.push("Hoarse ≥ 4 weeks: laryngoscopy ± stroboscopy.");
        else L.push("< 4 weeks, no red flags: vocal hygiene, hydration, review.");
        if (g("nodules")) L.push(g("therapy") ? "Nodules persisting after therapy: consider phonomicrosurgery." : "Nodules: voice therapy first line.");
        if (g("polyp")) L.push("Polyp/cyst/Reinke oedema: voice therapy + smoking cessation; phonomicrosurgery if persistent.");
        if (p > 0) L.push("Stop smoking (" + p + " pack-years).");
        L.push("Avoid routine antibiotics, steroids, empirical PPI.");
        return L;
      });
    },
    mddscalc(el, U) {
      build(el, U, "MdDS criteria tool", [["onset", "Hours after end of travel that symptoms began", "e.g. 6"], ["dur", "Duration so far (days)", "e.g. 14"]], [["rock", "Non-spinning rocking/swaying most of the day"], ["passive", "Preceded by passive motion (boat, plane, car)"], ["relief", "Improves during renewed passive motion"], ["exam", "Neurological examination normal"], ["focal", "New ataxia, diplopia, weakness, hearing loss"], ["migraine", "Migraine history"], ["mood", "Anxiety/low mood"]], (v, g) => {
        const o = v("onset"), d = v("dur"), L = [];
        if (!n(o) || o < 0 || o > 1000 || !n(d) || d < 0 || d > 10000) return null;
        if (g("focal") || !g("exam")) L.push("Focal/abnormal signs: MRI brain — not MdDS until excluded.");
        const met = g("rock") && g("passive") && o <= 48 && g("relief") && d > 2 && g("exam") && !g("focal");
        if (met) L.push("Bárány MdDS criteria met — " + (d < 30 ? "transient/in evolution (< 1 month)." : "persistent (> 1 month)."));
        else if (d <= 2) L.push("≤ 48 h: normal land-sickness; reassure.");
        else L.push("Criteria not fully met — consider PPPD, vestibular migraine, BPPV.");
        if (met) L.push("Reassure; vestibular/optokinetic readaptation; consider SSRI or short-term clonazepam.");
        if (g("migraine")) L.push("Migraine history: consider migraine preventive (amitriptyline, verapamil).");
        if (g("mood")) L.push("Address anxiety/low mood.");
        return L;
      });
    }
  });
})();
