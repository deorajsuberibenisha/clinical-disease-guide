/* N-384 calculators: picacalc, noecalc, tohcalc, cakutcalc, pgcalc. Sources on each page (pica reviews, NOE guideline, TOH reviews, solitary kidney review, PG reviews). */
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
    picacalc(el, U) {
      build(el, U, "Pica work-up", [["age", "Age (years)", "e.g. 5"], ["hb", "Haemoglobin (g/dL)", "e.g. 9.5"], ["fer", "Ferritin (µg/L; 0 if not done)", "e.g. 8"]], [["preg", "Pregnant"], ["soil", "Eats soil, clay or paint"], ["ice", "Eats ice"], ["id", "Intellectual disability or autism"], ["obst", "Vomiting, abdominal pain or distension"]], (v, g) => {
        const a = v("age"), h = v("hb"), f = v("fer"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(h) || h < 2 || h > 22 || !n(f) || f < 0 || f > 5000) return null;
        if (a < 2) { L.push("Under 2 years: mouthing is normal — pica not diagnosed; still check for anaemia and lead if eating paint/soil."); }
        const anaem = g("preg") ? h < 11 : a < 5 ? h < 11 : a < 12 ? h < 11.5 : h < 12;
        if (f === 0) L.push("Check ferritin (iron deficiency is the commonest treatable cause).");
        else if (f < 30) L.push("Ferritin " + f + ": iron deficiency — oral iron, continue 3 months after Hb normal" + (g("ice") ? "; ice craving usually resolves with iron." : "."));
        if (anaem) L.push("Hb " + h + " g/dL: anaemia — treat and recheck Hb in 2–4 weeks.");
        if (g("soil")) L.push("Soil/clay/paint: blood lead level, stool for worms (deworm with albendazole), potassium.");
        if (g("obst")) L.push("Abdominal symptoms: abdominal X-ray/ultrasound for bezoar or obstruction — surgical review.");
        if (g("id")) L.push("Intellectual disability/autism: behavioural therapy, supervision, safe substitutes.");
        if (g("preg")) L.push("Pregnancy: counsel about clay (lead, parasites, binds iron); antenatal iron.");
        L.push("Reduce access to the substance; review cravings at follow-up.");
        return L;
      });
    },
    noecalc(el, U) {
      build(el, U, "Necrotising otitis externa check", [["age", "Age (years)", "e.g. 72"], ["crp", "CRP (mg/L)", "e.g. 45"], ["wk", "Weeks of symptoms despite drops", "e.g. 3"]], [["dm", "Diabetes"], ["immuno", "Immunocompromised"], ["night", "Severe or night pain"], ["gran", "Granulation tissue in canal floor"], ["ct", "CT/MRI shows bone erosion or skull base oedema"], ["cn", "Facial or lower cranial nerve palsy"], ["cipr", "Pseudomonas resistant to ciprofloxacin"]], (v, g) => {
        const a = v("age"), c = v("crp"), w = v("wk"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(c) || c < 0 || c > 500 || !n(w) || w < 0 || w > 104) return null;
        let s = 0; if (g("dm") || g("immuno")) s++; if (a >= 70) s++; if (g("night")) s++; if (g("gran")) s++; if (w >= 2) s++; if (c > 10) s++;
        if (g("ct")) L.push("Imaging consistent with NOE: treat as necrotising otitis externa.");
        else L.push(s >= 4 ? "NOE likely — CT temporal bone (± MRI), culture, biopsy granulation; ENT referral." : s >= 2 ? "Possible NOE — swab, CRP, ENT review; low threshold for CT." : "Simple otitis externa more likely — aural toilet, drops, review in 1–2 weeks.");
        if (g("ct") || s >= 4) {
          L.push(g("cipr") ? "Cipro-resistant: IV anti-pseudomonal therapy throughout per microbiology." : "IV ceftazidime + oral ciprofloxacin 3 weeks, then ciprofloxacin alone 3 weeks (minimum 6 weeks).");
          if (g("cn")) L.push("Cranial nerve palsy: complicated NOE — longer IV therapy, MRI/MRV for venous sinus thrombosis.");
          L.push("Glucose control; weekly CRP; follow up 1 year for relapse.");
        }
        return L;
      });
    },
    tohcalc(el, U) {
      build(el, U, "Transient osteoporosis of hip", [["age", "Age (years)", "e.g. 31"], ["ga", "Weeks of pregnancy (0 if not pregnant)", "e.g. 34"]], [["mri", "MRI shows femoral head/neck marrow oedema"], ["fever", "Fever or raised CRP"], ["crescent", "MRI crescent/band sign (AVN)"], ["frac", "Fracture line on imaging"], ["wb", "Unable to bear weight"]], (v, g) => {
        const a = v("age"), ga = v("ga"), L = [];
        if (!n(a) || a < 10 || a > 100 || !n(ga) || ga < 0 || ga > 42) return null;
        if (g("fever")) L.push("Fever/raised CRP: exclude septic arthritis — urgent aspiration.");
        if (g("frac")) { L.push("Fracture: urgent orthopaedic surgery referral."); return L; }
        if (g("crescent")) { L.push("Features of avascular necrosis — orthopaedic management (see osteonecrosis)."); return L; }
        if (!g("mri")) L.push("Arrange MRI hip (safe in pregnancy) to confirm and exclude AVN/stress fracture.");
        else {
          L.push("Transient osteoporosis: protected weight-bearing with crutches, physiotherapy, paracetamol.");
          L.push("Check vitamin D and calcium; supplement if low.");
          if (ga > 0) L.push("Pregnant (" + ga + " weeks): avoid NSAIDs/bisphosphonates; discuss delivery mode with obstetrician (fracture risk).");
          else L.push("Not pregnant: consider bone density; specialist may consider bisphosphonate to speed recovery.");
          L.push("Expect recovery over 6–12 months; re-image if pain suddenly worsens.");
        }
        if (g("wb")) L.push("Unable to bear weight: X-ray/MRI today to exclude fracture.");
        return L;
      });
    },
    cakutcalc(el, U) {
      build(el, U, "Kidney anomaly follow-up", [["age", "Age (years)", "e.g. 8"], ["sbp", "Systolic BP (mmHg)", "e.g. 105"], ["acr", "Urine ACR (mg/mmol; 0 if normal/not done)", "e.g. 1"]], [["single", "Solitary functioning kidney (agenesis/MCDK/nephrectomy)"], ["horse", "Horseshoe kidney"], ["pelvic", "Ectopic/pelvic kidney"], ["duplex", "Duplex kidney"], ["hydro", "Hydronephrosis"], ["uti", "Febrile UTIs"], ["dribble", "Continuous dribbling (girl)"], ["nohyp", "No compensatory growth of single kidney"]], (v, g) => {
        const a = v("age"), sb = v("sbp"), ac = v("acr"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(sb) || sb < 50 || sb > 260 || !n(ac) || ac < 0 || ac > 1000) return null;
        const lim = a < 13 ? (a < 6 ? 110 : 120) : 130;
        if (sb >= lim) L.push("SBP " + sb + ": above normal for age (≈ " + lim + ") — repeat, ABPM; treat (ACE inhibitor) if confirmed.");
        if (ac >= 3) L.push("ACR " + ac + " mg/mmol: albuminuria — eGFR, nephrology, ACE inhibitor.");
        if (g("single")) L.push("Single kidney: yearly BP and ACR lifelong; eGFR every 1–2 years" + (g("nohyp") ? "; absent compensatory growth = higher risk — nephrology." : "."));
        if (g("hydro") || g("uti")) L.push("Hydronephrosis/UTI: renal ultrasound, MAG3 for drainage, MCUG if reflux suspected; urology.");
        if (g("horse")) L.push("Horseshoe: watch for stones, PUJ obstruction, infection.");
        if (g("pelvic")) L.push("Pelvic kidney: check for reflux/obstruction if symptoms.");
        if (g("duplex")) L.push("Duplex: upper pole ureterocele/obstruction, lower pole reflux — image if UTI or hydronephrosis.");
        if (g("dribble")) L.push("Continuous dribbling: suspect ectopic ureter — MR urography, paediatric urology.");
        L.push("Avoid NSAIDs and nephrotoxins; prompt UTI treatment; healthy weight, low salt.");
        return L;
      });
    },
    pgcalc(el, U) {
      build(el, U, "Pemphigoid gestationis plan", [["ga", "Gestation at onset (weeks; 0 if postpartum)", "e.g. 26"], ["wt", "Weight (kg)", "e.g. 60"]], [["umb", "Started around umbilicus"], ["blist", "Tense blisters"], ["wide", "Widespread (> 10% body)"], ["conf", "DIF or BP180 positive"], ["striae", "Started in striae, no blisters"], ["deliv", "Delivery within 2 weeks"]], (v, g) => {
        const ga = v("ga"), w = v("wt"), L = [];
        if (!n(ga) || ga < 0 || ga > 42 || !n(w) || w < 30 || w > 200) return null;
        if (g("striae") && !g("umb") && !g("blist")) { L.push("Pattern suggests polymorphic eruption of pregnancy — emollients, topical steroid; reassure."); return L; }
        if (!g("conf")) L.push("Confirm: skin biopsy for histology + perilesional DIF, BP180 ELISA.");
        if (g("blist") || g("wide")) L.push("Oral prednisolone 0.5 mg/kg/day ≈ " + Math.round(w * 0.5 / 5) * 5 + " mg daily, taper when controlled; plus potent topical steroid.");
        else L.push("Mild: potent topical steroid, emollients, chlorphenamine for itch.");
        if (ga > 0 && ga < 28 && g("blist")) L.push("Early onset with blisters: higher risk of preterm birth/SGA — serial growth scans.");
        else if (ga > 0) L.push("Fetal growth monitoring.");
        if (g("deliv")) L.push("Flare common at delivery — plan steroid increase; check neonatal skin and glucose.");
        L.push("Counsel: likely recurrence in future pregnancies; avoid combined oral contraceptive.");
        return L;
      });
    }
  });
})();
