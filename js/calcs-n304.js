/* N-304 calculators: uedvtcalc, lvnccalc, ecdcalc, schnitzlercalc, rherncalc. Sources on each page (UEDVT reviews, ESC 2023, ECD Blood 2020, Strasbourg 2013, obturator hernia reviews). */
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
    uedvtcalc(el, U) {
      build(el, U, "UEDVT tool", [["age", "Age (years)", "e.g. 45"]], [["dvt", "DVT confirmed on duplex"], ["cath", "Central line/PICC/pacemaker in situ"], ["need", "Catheter still needed and functioning"], ["effort", "Young/active, overhead exertion, no catheter (effort thrombosis)"], ["cancer", "Active cancer"], ["bleed", "High bleeding risk"], ["early", "Symptoms < 14 days"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 12 || a > 110) return null;
        if (!g("dvt")) { L.push("Arrange compression duplex ultrasound (CT/MR venography if central)."); return L; }
        if (g("bleed")) L.push("High bleeding risk: remove catheter if possible; specialist decision on anticoagulation.");
        else L.push("Anticoagulate ≥ 3 months (LMWH/DOAC/warfarin)" + (g("cancer") ? " — cancer: LMWH or DOAC, continue while active." : "."));
        if (g("cath")) L.push(g("need") ? "Keep functioning catheter; anticoagulate while in place and ≥ 3 months total." : "Remove catheter (after a few days of anticoagulation per local practice); complete ≥ 3 months.");
        if (g("effort")) L.push("Paget–Schroetter: urgent vascular referral" + (g("early") ? " — consider catheter-directed thrombolysis (< 14 days)" : "") + "; first rib resection/decompression.");
        L.push("Elevation, compression for symptoms; review at 3 months.");
        return L;
      });
    },
    lvnccalc(el, U) {
      build(el, U, "LVNC risk tool", [["ef", "LVEF (%)", "e.g. 55"], ["ratio", "Non-compacted/compacted ratio", "e.g. 2.5"]], [["mri", "Ratio measured on MRI (diastole)"], ["lge", "Late gadolinium enhancement"], ["af", "Atrial fibrillation"], ["emb", "Prior embolism or LV thrombus"], ["vt", "Sustained VT/syncope"], ["fam", "Family history cardiomyopathy/sudden death"], ["athlete", "Athlete or pregnant"]], (v, g) => {
        const ef = v("ef"), r = v("ratio"), L = [];
        if (!n(ef) || ef < 5 || ef > 85 || !n(r) || r < 0 || r > 10) return null;
        const thr = g("mri") ? 2.3 : 2;
        L.push("Ratio " + r + (r > thr ? " meets " : " below ") + (g("mri") ? "MRI (Petersen > 2.3)" : "echo (Jenni > 2)") + " threshold.");
        const abn = ef < 50 || g("lge") || g("vt") || g("fam");
        if (!abn) L.push("Normal function, no risk markers: likely benign hypertrabeculation" + (g("athlete") ? " (athlete/pregnancy — often reversible)" : "") + "; no cardiomyopathy label.");
        else L.push("Cardiomyopathy phenotype: manage by LV function (HF therapy if EF " + ef + "% < 50), ECG/Holter, family screening, genetics.");
        if (g("af") || g("emb")) L.push("Anticoagulate (AF/embolism/thrombus).");
        else if (ef < 40) L.push("EF < 40%: discuss anticoagulation (some recommend).");
        if (ef <= 35 || g("vt")) L.push("ICD evaluation per standard criteria.");
        return L;
      });
    },
    ecdcalc(el, U) {
      build(el, U, "ECD suspicion tool", [["age", "Age (years)", "e.g. 55"]], [["bone", "Symmetric long-bone osteosclerosis / leg bone pain"], ["kidney", "Perinephric infiltration ('hairy kidney')"], ["aorta", "Periaortic sheathing"], ["ra", "Right atrial mass/pericardial effusion"], ["di", "Diabetes insipidus"], ["orbit", "Orbital mass/exophthalmos"], ["xan", "Xanthelasma"], ["biopsy", "Biopsy CD68+ CD1a− foamy histiocytes"], ["braf", "BRAF V600E positive"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 1 || a > 110) return null;
        const f = ["bone", "kidney", "aorta", "ra", "di", "orbit", "xan"].filter(k => g(k)).length;
        if (g("biopsy")) L.push("Histology consistent with ECD — stage: PET-CT, cardiac MRI, brain MRI, pituitary function.");
        else L.push(f >= 2 ? "Suspicion HIGH (" + f + " features): biopsy most accessible lesion (CD68/CD1a, BRAF)." : f === 1 ? "Possible ECD: further imaging (bone scan/PET-CT)." : "ECD unlikely.");
        if (g("braf")) L.push("BRAF V600E: BRAF inhibitor (vemurafenib/dabrafenib) — specialist.");
        else if (g("biopsy")) L.push("BRAF-negative: NGS for MAPK mutations; MEK inhibitor or interferon-α.");
        if (g("di")) L.push("DI: desmopressin.");
        if (g("ra")) L.push("Cardiac involvement: poorer prognosis — cardiology.");
        return L;
      });
    },
    schnitzlercalc(el, U) {
      build(el, U, "Strasbourg tool", [["crp", "CRP (mg/L)", "e.g. 40"], ["wbc", "WBC (×10⁹/L)", "e.g. 11"]], [["rash", "Chronic urticarial rash"], ["igm", "Monoclonal IgM"], ["igg", "Monoclonal IgG (instead)"], ["fever", "Recurrent unexplained fever"], ["bone", "Abnormal bone remodelling (pain/imaging)"], ["neut", "Neutrophilic dermal infiltrate on biopsy"]], (v, g) => {
        const c = v("crp"), w = v("wbc"), L = [];
        if (!n(c) || c < 0 || c > 500 || !n(w) || w < 0 || w > 200) return null;
        const minor = [g("fever"), g("bone"), g("neut"), w > 10, c > 30].filter(Boolean).length;
        L.push("Minor criteria: " + minor + "/5 (fever, bone, neutrophilic infiltrate, WBC > 10, CRP > 30).");
        if (!g("rash") || !(g("igm") || g("igg"))) { L.push("Obligate criteria not met (need urticarial rash + IgM/IgG paraprotein)."); return L; }
        if (g("igm")) L.push(minor >= 2 ? "DEFINITE Schnitzler syndrome (IgM + ≥ 2 minor)." : minor === 1 ? "Probable (IgM + 1 minor)." : "Not met.");
        else L.push(minor >= 3 ? "DEFINITE (IgG + ≥ 3 minor)." : minor === 2 ? "Probable (IgG + 2 minor)." : "Not met.");
        if (minor >= 1) L.push("Treatment: anakinra if QoL affected/persistent inflammation; monitor paraprotein for lymphoproliferation, urine protein for AA amyloid.");
        return L;
      });
    },
    rherncalc(el, U) {
      build(el, U, "Rare hernia tool", [["age", "Age (years)", "e.g. 82"], ["bmi", "BMI (kg/m²)", "e.g. 18"]], [["female", "Female"], ["sbo", "Small bowel obstruction"], ["noscar", "No previous abdominal surgery"], ["hr", "Medial thigh/knee pain on hip movement (Howship–Romberg)"], ["lateral", "Lump/pain lateral to rectus, lower abdomen"], ["flank", "Flank bulge (lumbar triangle/scar)"], ["peritonism", "Peritonism/sepsis"]], (v, g) => {
        const a = v("age"), b = v("bmi"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(b) || b < 10 || b > 80) return null;
        let s = 0; if (g("female")) s++; if (a >= 70) s++; if (b < 20) s++; if (g("sbo")) s++; if (g("noscar")) s++; if (g("hr")) s += 2;
        if (s >= 4) L.push("Obturator hernia likely (score " + s + "): CT abdomen/pelvis INCLUDING upper thighs now.");
        else if (g("sbo")) L.push("Obstruction: CT; consider occult hernias (score " + s + ").");
        if (g("lateral")) L.push("Possible Spigelian hernia: ultrasound/CT; repair (high incarceration risk).");
        if (g("flank")) L.push("Possible lumbar hernia: CT; mesh repair.");
        if (g("peritonism")) L.push("Peritonism: emergency surgery (resect non-viable bowel).");
        else if (g("sbo")) L.push("Urgent surgical repair — delay increases mortality (obturator 13–47%).");
        if (!L.length) L.push("Low suspicion of rare hernia.");
        return L;
      });
    }
  });
})();
