/* N-388 calculators: suicalc, wccalc, focalc, bccystcalc, mondcalc. Sources on each page (NICE NG123/QS77, writer's cramp toxin reviews, RCOG-based NHS cyst pathways, breast cyst BI-RADS reviews, Mondor disease reviews). */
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
    suicalc(el, U) {
      build(el, U, "Stress incontinence plan", [["bmi", "BMI (kg/m²)", "e.g. 31"], ["leaks", "Leaks per day (bladder diary)", "e.g. 3"], ["pfmt", "Months of supervised PFMT done", "e.g. 0"]], [["urge", "Urgency/urge leaks too (mixed)"], ["bulge", "Vaginal bulge (prolapse)"], ["atrophy", "Vaginal atrophy"], ["red", "Haematuria, recurrent UTI, pain or voiding difficulty"], ["cont", "Continuous leakage"], ["cough", "Chronic cough or constipation"]], (v, g) => {
        const b = v("bmi"), lk = v("leaks"), p = v("pfmt"), L = [];
        if (!n(b) || b < 12 || b > 80 || !n(lk) || lk < 0 || lk > 100 || !n(p) || p < 0 || p > 120) return null;
        if (g("cont")) { L.push("Continuous leakage: suspect fistula (e.g. after obstructed labour) — urgent urogynaecology."); return L; }
        if (g("red")) L.push("Red flags: urine culture, renal/bladder imaging, urology referral.");
        L.push("Urine dipstick to exclude infection; 3-day bladder diary; vaginal examination.");
        if (b >= 30) L.push("BMI " + b + ": weight loss of 5–10% reduces leakage.");
        if (g("cough")) L.push("Treat chronic cough and constipation.");
        if (g("atrophy")) L.push("Vaginal oestrogen for atrophy.");
        if (g("urge")) L.push("Mixed incontinence: also bladder training; treat the predominant symptom first.");
        if (g("bulge")) L.push("Prolapse: pessary or prolapse assessment.");
        L.push(p < 3 ? "Supervised pelvic floor muscle training for at least 3 months (≥ 8 contractions three times daily)." : "PFMT ≥ 3 months done: refer urogynaecology — devices, bulking agents, colposuspension or autologous sling; duloxetine if surgery not wanted.");
        return L;
      });
    },
    wccalc(el, U) {
      build(el, U, "Writer's cramp assessment", [["age", "Age (years)", "e.g. 38"]], [["write", "Symptoms start when writing"], ["other", "Other hand tasks also affected"], ["rest", "Tremor or slowness at rest/other limbs"], ["numb", "Numbness/tingling of fingers at night"], ["pain", "Joint pain/swelling"], ["weak", "Hand weakness after toxin"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 5 || a > 100) return null;
        if (g("rest")) L.push("Rest tremor/slowness elsewhere: assess for Parkinson disease (micrographia) before calling it dystonia.");
        if (g("numb")) L.push("Night paraesthesia: consider carpal tunnel — nerve conduction studies.");
        if (g("pain")) L.push("Joint pain/swelling: assess for arthritis.");
        if (g("write")) L.push((g("other") ? "Complex/dystonic writer's cramp" : "Simple writer's cramp") + ": thick pen, altered grip, keyboard; occupational therapy; EMG-guided botulinum toxin (about 3 in 4 improve).");
        if (a < 40 && g("write")) L.push("Onset under 40: check copper/caeruloplasmin (Wilson disease) and family history of dystonia.");
        if (g("weak")) L.push("Weakness after toxin: reduce dose or change muscles at next injection.");
        if (!L.length) L.push("No features of task-specific dystonia selected.");
        return L;
      });
    },
    focalc(el, U) {
      build(el, U, "Premenopausal ovarian cyst", [["size", "Cyst diameter (cm)", "e.g. 4"], ["age", "Age (years)", "e.g. 28"]], [["simple", "Simple (thin wall, anechoic, no solid parts)"], ["haem", "Haemorrhagic (lacy/reticular)"], ["solid", "Solid areas, papillae or thick septa"], ["preg", "Positive pregnancy test"], ["pain", "Sudden severe pain"], ["unstable", "Tachycardia/hypotension or falling Hb"], ["post", "Postmenopausal"]], (v, g) => {
        const s = v("size"), a = v("age"), L = [];
        if (!n(s) || s <= 0 || s > 40 || !n(a) || a < 8 || a > 100) return null;
        if (g("post") || a >= 55) { L.push("Postmenopausal: use RMI pathway (CA-125, ultrasound score) — gynaecology."); return L; }
        if (g("unstable")) { L.push("Haemodynamic compromise: resuscitate, urgent gynaecology — laparoscopy for haemoperitoneum/torsion."); return L; }
        if (g("preg")) L.push("Pregnant: exclude ectopic; corpus luteum cyst usually resolves by 16 weeks.");
        if (g("pain")) L.push("Sudden severe pain: consider torsion (urgent surgery) or rupture/haemorrhage (analgesia, observe if stable).");
        if (g("solid")) { L.push("Solid/complex features: refer gynaecology (IOTA/O-RADS assessment, MRI, tumour markers)."); return L; }
        if (g("haem")) L.push(s <= 5 ? "Haemorrhagic ≤ 5 cm: normal finding, no follow-up." : "Haemorrhagic > 5 cm: repeat ultrasound in 8–12 weeks.");
        else if (g("simple")) L.push(s <= 3 ? "Simple ≤ 3 cm: normal follicle." : s <= 5 ? "Simple 3–5 cm: reassure, no follow-up needed." : s <= 7 ? "Simple 5–7 cm: repeat ultrasound in 8–12 weeks; yearly if persistent." : "Simple > 7 cm: refer gynaecology (MRI or surgery).");
        else L.push("Characterise on transvaginal ultrasound.");
        return L;
      });
    },
    bccystcalc(el, U) {
      build(el, U, "Breast cyst management", [["age", "Age (years)", "e.g. 44"]], [["simple", "Simple cyst on ultrasound"], ["debris", "Complicated (internal debris)"], ["solid", "Solid component/thick wall"], ["sympt", "Painful or bothersome"], ["blood", "Bloody aspirate"], ["resid", "Lump remains after aspiration"], ["grow", "Enlarging on follow-up"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 10 || a > 110) return null;
        if (!g("simple") && !g("debris") && !g("solid")) L.push("Triple assessment: ultrasound" + (a >= 40 ? " and mammogram" : "") + ".");
        if (g("solid")) L.push("Complex cystic-solid mass (BI-RADS 4): core biopsy.");
        if (g("blood") || g("resid")) L.push("Bloody aspirate/residual mass: cytology and core biopsy.");
        if (g("simple") && !g("solid")) L.push(g("sympt") ? "Simple cyst, symptomatic: aspirate; review 4–6 weeks." : "Simple cyst (BI-RADS 2): reassure; no follow-up.");
        if (g("debris") && !g("solid")) L.push(g("sympt") || g("grow") ? "Complicated cyst, symptomatic/enlarging: aspirate (send if bloody)." : "Complicated cyst (BI-RADS 3): repeat exam and ultrasound in ~6 months.");
        return L;
      });
    },
    mondcalc(el, U) {
      build(el, U, "Mondor disease work-up", [["age", "Age (years)", "e.g. 38"], ["wk", "Weeks since cord appeared", "e.g. 2"]], [["cord", "Tender subcutaneous cord"], ["surg", "Recent breast surgery/biopsy"], ["mass", "Breast lump or skin change beyond cord"], ["recur", "Recurrent episodes"], ["male", "Male"]], (v, g) => {
        const a = v("age"), w = v("wk"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(w) || w < 0 || w > 520) return null;
        if (!g("cord")) { L.push("No cord: assess other causes of breast/chest wall pain."); return L; }
        L.push("Likely Mondor disease: confirm with ultrasound Doppler.");
        if (!g("male")) L.push(a >= 40 ? "Age ≥ 40: mammogram plus ultrasound to exclude cancer." : "Under 40: breast ultrasound to exclude underlying lesion.");
        if (g("mass")) L.push("Lump or suspicious skin change: triple assessment.");
        if (g("surg")) L.push("After surgery: common and benign.");
        L.push("NSAIDs (topical or oral), warm compresses, avoid tight bras.");
        if (w > 8) L.push("Persists > 8 weeks: specialist review.");
        if (g("recur")) L.push("Recurrent: consider thrombophilia screen.");
        return L;
      });
    }
  });
})();
