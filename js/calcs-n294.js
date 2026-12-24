/* N-294 calculators: hcystcalc, urachcalc, udivcalc, sbscalc, spleencalc. Sources on each page (ECIL/BK reviews, paediatric urology recalled, urology texts recalled, EPA/MSD/NHS, StatPearls splenic abscess). */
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
    hcystcalc(el, U) {
      build(el, U, "Haemorrhagic cystitis grading tool", [["plt", "Platelets (×10⁹/L)", "e.g. 40"], ["hb", "Haemoglobin (g/L)", "e.g. 85"], ["cr", "Creatinine (µmol/L)", "e.g. 90"]], [["macro", "Visible haematuria"], ["clots", "Clots passed"], ["retention", "Clot retention/unable to void"], ["hsct", "After stem cell transplant"], ["bk", "BK virus PCR positive (urine/blood)"], ["cyclo", "Recent cyclophosphamide/ifosfamide"], ["rt", "Previous pelvic radiotherapy"]], (v, g) => {
        const p = v("plt"), hb = v("hb"), cr = v("cr"), L = [];
        if (!n(p) || p < 0 || p > 2000 || !n(hb) || hb < 20 || hb > 220 || !n(cr) || cr < 10 || cr > 2000) return null;
        const gr = g("retention") || cr > 150 ? "IV" : g("clots") ? "III" : g("macro") ? "II" : "I";
        L.push("Grade " + gr + " haemorrhagic cystitis.");
        if (gr === "III" || gr === "IV") L.push("Large-bore 3-way catheter + continuous bladder irrigation; urology for cystoscopic clot evacuation if persists.");
        L.push("Hyperhydration, analgesia, antispasmodic.");
        if (p < 50) L.push("Platelets " + p + ": transfuse to > 50.");
        if (hb < 80) L.push("Hb " + hb + ": transfuse red cells.");
        if (g("hsct") && g("bk")) L.push("BK-HC: reduce immunosuppression if possible; consider cidofovir (specialist).");
        else if (g("bk")) L.push("BK PCR alone is not diagnostic — up to 80% shed BKV without HC.");
        if (g("cyclo")) L.push("Ensure mesna + hyperhydration with further cyclophosphamide/ifosfamide.");
        if (g("rt")) L.push("Radiation cystitis: cystoscopy to exclude cancer; hyperbaric oxygen.");
        return L;
      });
    },
    urachcalc(el, U) {
      build(el, U, "Urachal anomaly tool", [["age", "Age (months)", "e.g. 18"], ["size", "Remnant size on ultrasound (mm; 0 if unknown)", "e.g. 10"]], [["urine", "Clear fluid/urine from umbilicus"], ["pus", "Purulent discharge/redness"], ["mass", "Lower midline mass"], ["gran", "Recurrent umbilical granulation tissue"], ["uti", "Urinary tract infection"], ["haem", "Haematuria/mucus in urine (adult)"], ["asym", "Asymptomatic incidental finding"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 1500 || !n(s) || s < 0 || s > 300) return null;
        if (g("urine")) L.push("Patent urachus likely: ultrasound ± sinogram; VCUG to exclude outlet obstruction (posterior urethral valves).");
        if (g("pus") || g("mass")) L.push("Infected urachal cyst/sinus: antibiotics (co-amoxiclav) ± drainage; interval excision with bladder cuff.");
        if (g("gran")) L.push("Recurrent granulation: ultrasound for remnant before further cautery.");
        if (g("uti")) L.push("UTI: urine culture; treat; assess remnant.");
        if (g("asym") && a < 12) L.push("Asymptomatic infant: may involute — observe with repeat ultrasound.");
        else if (g("asym")) L.push("Asymptomatic beyond infancy: discuss elective excision.");
        if (a >= 216 || g("haem")) L.push("Adult remnant: excise; haematuria/mucus/dome mass → cystoscopy for urachal adenocarcinoma.");
        if (!L.length) L.push("Tick features.");
        return L;
      });
    },
    udivcalc(el, U) {
      build(el, U, "Urethral diverticulum tool", [["age", "Age (years)", "e.g. 42"], ["utis", "UTIs in last 12 months", "e.g. 4"]], [["dysuria", "Dysuria"], ["dysp", "Dyspareunia"], ["dribble", "Post-void dribbling"], ["mass", "Tender anterior vaginal wall mass"], ["pus", "Pus expressed from meatus"], ["haem", "Haematuria"], ["solid", "Solid component on imaging"], ["preg", "Pregnant"]], (v, g) => {
        const a = v("age"), u = v("utis"), L = [];
        if (!n(a) || a < 10 || a > 100 || !n(u) || u < 0 || u > 50) return null;
        const ds = [g("dysuria"), g("dysp"), g("dribble")].filter(Boolean).length;
        L.push("3 Ds present: " + ds + "/3" + (u >= 3 ? "; recurrent UTI (" + u + "/year)." : "."));
        if (g("mass") || g("pus")) L.push("Examination findings strongly suggest diverticulum: MRI pelvis.");
        else if (ds >= 2 || u >= 3) L.push("Examine anterior vaginal wall; MRI if suspicion.");
        if (g("solid") || g("haem")) L.push("Solid component/haematuria: exclude carcinoma (cystoscopy, biopsy).");
        if (g("preg")) L.push("Pregnancy: defer surgery; aspirate if painful.");
        else if (g("mass")) L.push("Symptomatic: refer for transvaginal diverticulectomy (counsel SUI, fistula, ~10–20% recurrence).");
        return L;
      });
    },
    sbscalc(el, U) {
      build(el, U, "Building symptoms tool", [["affected", "Number of occupants affected", "e.g. 5"], ["total", "Total occupants", "e.g. 40"]], [["better", "Symptoms improve after leaving building"], ["headache", "Headache/fatigue"], ["mucosa", "Eye/nose/throat irritation, dry skin"], ["heater", "Fuel-burning heater/stove/generator nearby"], ["fever", "Fever, pneumonia or flu-like illness"], ["wheeze", "Wheeze/breathlessness"], ["damp", "Visible mould/damp/water damage"], ["refurb", "Recent refurbishment/new furniture"]], (v, g) => {
        const a = v("affected"), t = v("total"), L = [];
        if (!n(a) || a < 0 || a > 100000 || !n(t) || t < 1 || t > 100000 || a > t) return null;
        L.push("Attack rate " + Math.round(a / t * 100) + "% (" + a + "/" + t + ").");
        if (g("heater") && g("headache")) L.push("URGENT: exclude carbon monoxide — evacuate if suspected, CO-oximetry, CO alarm/meter.");
        if (g("fever")) L.push("Fever/pneumonia cluster: building-related illness (Legionella/Pontiac fever) — notify public health, test water systems.");
        if (g("wheeze") || g("damp")) L.push("Asthma/hypersensitivity pneumonitis risk: spirometry; remediate mould/damp.");
        if (g("better") && (g("headache") || g("mucosa")) && !g("fever")) L.push("Pattern fits sick building syndrome: assess ventilation, air conditioning maintenance, humidity, temperature.");
        if (g("refurb")) L.push("VOCs from refurbishment: increase ventilation, source control.");
        L.push("Involve occupational health and building engineers; symptomatic care (eye drops, saline, emollients).");
        return L;
      });
    },
    spleencalc(el, U) {
      build(el, U, "Splenic lesion tool", [["age", "Age (years)", "e.g. 55"], ["temp", "Temperature (°C)", "e.g. 38.6"]], [["luq", "Left upper quadrant pain"], ["wedge", "Wedge-shaped peripheral defect on CT"], ["collection", "Fluid collection on CT/US"], ["murmur", "New murmur/positive blood cultures"], ["af", "Atrial fibrillation"], ["haem", "Myelofibrosis/CML/lymphoma/sickle disease"], ["aps", "Prior clots/miscarriages (APS?)"], ["diab", "Diabetes (melioidosis risk)"], ["multi", "Multiloculated or failed drainage"]], (v, g) => {
        const a = v("age"), t = v("temp"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(t) || t < 30 || t > 43) return null;
        if (!g("wedge") && !g("collection")) L.push("Contrast CT abdomen (95–100% sensitive).");
        if (g("murmur") || (t >= 38 && g("wedge"))) L.push("Endocarditis likely: ≥ 3 blood cultures, echocardiogram; septic emboli — specialist advice before anticoagulation.");
        if (g("wedge") && !g("collection")) {
          L.push("Splenic infarction: analgesia; treat cause.");
          if (g("af") && !g("murmur")) L.push("AF embolism: anticoagulate.");
          if (g("haem")) L.push("Infiltrative haematological cause: haematology review.");
          if (g("aps")) L.push("Screen antiphospholipid antibodies.");
        }
        if (g("collection")) {
          L.push("Splenic abscess: IV antibiotics (e.g. ceftriaxone + metronidazole ± vancomycin) + percutaneous drainage if unilocular.");
          if (g("diab")) L.push("Diabetes in South/Southeast Asia: cover melioidosis (ceftazidime/meropenem), culture for Burkholderia.");
          if (g("multi")) L.push("Multiloculated/failed drainage: splenectomy + post-splenectomy vaccines.");
        }
        if (!g("luq") && !g("wedge") && !g("collection")) L.push("Tick findings.");
        return L;
      });
    }
  });
})();
