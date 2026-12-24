/* N-286 calculators: leprxcalc, ptldcalc, tbdmcalc, attaecalc, vittoxcalc. Sources on each page (WHO/MSF leprosy reactions, PTLD clinical standards 2021, WHO TB-diabetes framework, WHO ATT adverse-effect guidance, vitamin upper limits). */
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
    leprxcalc(el, U) {
      build(el, U, "Leprosy reaction tool", [["wt", "Weight (kg)", "e.g. 50"], ["mo", "Months since starting MDT (0 if not started)", "e.g. 4"]], [["inflam", "Existing lesions red, swollen, tender"], ["nodules", "Crops of painful red nodules + fever"], ["nervepain", "Nerve pain/tenderness"], ["nfi", "New sensory loss or weakness (< 6 months)"], ["face", "Lesion on face or over major nerve"], ["eye", "Red painful eye"], ["recur", "Recurrent/chronic ENL despite steroids"], ["preg", "Pregnant/could become pregnant"]], (v, g) => {
        const w = v("wt"), m = v("mo"), L = [];
        if (!n(w) || w < 5 || w > 200 || !n(m) || m < 0 || m > 240) return null;
        const t2 = g("nodules"), t1 = g("inflam") || (!t2 && (g("nervepain") || g("nfi")));
        const severe = g("nervepain") || g("nfi") || g("face") || g("eye") || t2;
        if (!t1 && !t2) { L.push("No reaction features ticked — routine VMT/ST and review."); return L; }
        L.push((t2 ? "TYPE 2 reaction (ENL)" : "TYPE 1 (reversal) reaction") + (severe ? " — SEVERE" : " — mild") + ". Continue MDT" + (m === 0 ? " (start MDT)." : "."));
        if (severe) { const d = Math.min(Math.round(w * 1), 60), d2 = Math.round(w * 0.5); L.push("Prednisolone " + d2 + "–" + d + " mg/day (0.5–1 mg/kg, max 1 mg/kg), slow taper over ~12" + (t2 ? "" : "–20") + " weeks; rest/splint affected nerve; monthly VMT/ST."); }
        else L.push("Mild: NSAID/aspirin, rest; review weekly for neuritis.");
        if (t2 && g("recur")) L.push("Recurrent ENL: add clofazimine 100 mg three times daily up to 12 weeks then taper (4–6 weeks to work)" + (g("preg") ? "; thalidomide CONTRAINDICATED (teratogenic)." : "; thalidomide only under strict programme control."));
        if (g("eye")) L.push("Red painful eye: urgent ophthalmology (iritis).");
        if (severe) L.push("Before long steroids: screen glucose, BP, TB symptoms; ivermectin if strongyloides risk.");
        return L;
      });
    },
    ptldcalc(el, U) {
      build(el, U, "PTLD assessment tool", [["fev1", "FEV1 % predicted", "e.g. 55"], ["ratio", "FEV1/FVC ratio (%)", "e.g. 62"], ["fvc", "FVC % predicted", "e.g. 70"], ["walk", "6-minute walk distance (m)", "e.g. 350"], ["spo2", "Resting SpO2 (%)", "e.g. 94"]], [["sput", "Daily productive cough"], ["haem", "Haemoptysis"], ["cav", "Cavity on imaging"], ["newsx", "New fever/weight loss/night sweats"], ["smoke", "Current smoker"]], (v, g) => {
        const f1 = v("fev1"), r = v("ratio"), fv = v("fvc"), w = v("walk"), s = v("spo2"), L = [];
        if (!n(f1) || f1 < 5 || f1 > 150 || !n(r) || r < 20 || r > 100 || !n(fv) || fv < 5 || fv > 150 || !n(w) || w < 0 || w > 900 || !n(s) || s < 50 || s > 100) return null;
        const pat = r < 70 ? (fv < 80 ? "mixed obstructive/restrictive" : "obstructive") : (fv < 80 ? "restrictive pattern (confirm with volumes)" : "normal spirometry");
        const sev = Math.min(f1, fv) >= 80 ? "not detected/mild" : Math.min(f1, fv) >= 50 ? "moderate" : "severe";
        L.push("Spirometry: " + pat + "; impairment " + sev + ". 6MWD " + w + " m" + (w < 350 ? " (reduced — rehabilitation)." : "."));
        if (g("newsx")) L.push("New constitutional symptoms: exclude TB recurrence — sputum CULTURE (Xpert may stay positive), CXR.");
        if (g("cav") || g("haem")) L.push("Cavity/haemoptysis: Aspergillus IgG + CT for chronic pulmonary aspergillosis; tranexamic acid; embolisation if major bleeding.");
        if (r < 70) L.push("Obstruction: bronchodilators (LAMA/LABA); ICS only if asthma-like/eosinophilic.");
        if (g("sput")) L.push("Productive cough: assess for bronchiectasis (CT), airway clearance physiotherapy.");
        if (s <= 88) L.push("SpO2 " + s + "%: assess for long-term oxygen (ABG) and pulmonary hypertension.");
        if (sev !== "not detected/mild" || w < 350) L.push("Refer to pulmonary rehabilitation.");
        if (g("smoke")) L.push("Smoking cessation support.");
        L.push("Vaccinate: influenza, pneumococcal, COVID-19.");
        return L;
      });
    },
    tbdmcalc(el, U) {
      build(el, U, "TB–diabetes co-management tool", [["a1c", "HbA1c (%)", "e.g. 9.5"], ["bmi", "BMI (kg/m²)", "e.g. 18"], ["egfr", "eGFR (mL/min/1.73 m²)", "e.g. 70"]], [["su", "On sulfonylurea/DPP-4 inhibitor/pioglitazone"], ["ill", "Very ill/ketosis/vomiting"], ["neuro", "Existing neuropathy"], ["sp2", "Sputum still positive at 2 months"], ["newtb", "TB newly diagnosed (HbA1c at start)"]], (v, g) => {
        const a = v("a1c"), b = v("bmi"), e = v("egfr"), L = [];
        if (!n(a) || a < 3 || a > 20 || !n(b) || b < 8 || b > 70 || !n(e) || e < 1 || e > 150) return null;
        L.push(a >= 6.5 ? "HbA1c " + a + "%: diabetes range" + (g("newtb") ? " — repeat after 3 months of TB treatment (stress hyperglycaemia may be transient)." : ".") : a >= 5.7 ? "HbA1c " + a + "%: prediabetes — recheck at 3 months." : "HbA1c " + a + "%: normal.");
        if (a >= 6.5) {
          if (a >= 10 || g("ill") || b < 18.5) L.push("Start INSULIN (severe hyperglycaemia, illness or underweight).");
          else L.push("Metformin first line" + (e < 30 ? " — CONTRAINDICATED at eGFR < 30: use insulin." : e < 45 ? " — reduce dose (eGFR < 45)." : "."));
          if (g("su")) L.push("Rifampicin lowers sulfonylurea/DPP-4/pioglitazone levels — switch to metformin/insulin or monitor closely.");
        }
        L.push("Standard TB regimen + pyridoxine" + (g("neuro") ? " (existing neuropathy — 25–50 mg/day, monitor)." : " 10–25 mg/day."));
        if (e < 30) L.push("eGFR < 30: ethambutol and pyrazinamide three times weekly dosing.");
        if (g("sp2")) L.push("Sputum positive at 2 months: check adherence, culture + DST, consider treatment extension.");
        return L;
      });
    },
    attaecalc(el, U) {
      build(el, U, "ATT adverse effect checker", [["mo", "Month of treatment", "e.g. 2"], ["qtc", "QTcF (ms; 0 if not done)", "e.g. 440"]], [["nausea", "Nausea/abdominal pain"], ["joint", "Joint pain"], ["burn", "Burning/numb feet"], ["orange", "Orange urine/tears"], ["itch", "Itch without rash"], ["rash", "Skin rash"], ["mucosa", "Mucosal involvement/blisters/fever with rash"], ["jaund", "Jaundice/vomiting"], ["vision", "Blurred vision/colour change"], ["bleed", "Bruising/petechiae/dark urine/oliguria"], ["psych", "Confusion/psychosis/seizure"], ["second", "On bedaquiline/fluoroquinolone/clofazimine/linezolid"]], (v, g) => {
        const m = v("mo"), q = v("qtc"), L = [];
        if (!n(m) || m < 0 || m > 36 || !n(q) || q < 0 || q > 800) return null;
        const major = [];
        if (g("mucosa")) major.push("SEVERE RASH (SJS/TEN/DRESS?): stop ALL drugs, admit; NEVER rechallenge culprit.");
        else if (g("rash")) major.push("Rash: stop all drugs; when resolved rechallenge one at a time (H → R → Z/E) to identify culprit.");
        if (g("jaund")) major.push("Jaundice: stop H, R, Z; LFTs — see ATT hepatotoxicity.");
        if (g("vision")) major.push("Visual change: STOP ethambutol permanently; ophthalmology.");
        if (g("bleed")) major.push("Thrombocytopenia/haemolysis/AKI: STOP rifampicin permanently; urgent FBC, creatinine.");
        if (g("psych")) major.push("Psychosis/seizure: stop isoniazid (or cycloserine); pyridoxine; anticonvulsant.");
        if (q >= 500) major.push("QTcF " + q + " ms: stop QT-prolonging drugs, correct K/Mg, specialist.");
        major.forEach(x => L.push("MAJOR — " + x));
        if (g("nausea") && !g("jaund")) L.push("Nausea: take with food/at bedtime; check LFTs if persistent.");
        if (g("joint")) L.push("Arthralgia (pyrazinamide): NSAID/aspirin; check urate if gouty.");
        if (g("burn")) L.push("Neuropathy (isoniazid): pyridoxine 50–100 mg/day" + (g("second") ? "; review linezolid dose." : "."));
        if (g("orange")) L.push("Orange secretions: harmless (rifampicin) — reassure.");
        if (g("itch") && !g("rash")) L.push("Itch: antihistamine, emollient; continue.");
        if (g("second") && q > 450 && q < 500) L.push("QTcF " + q + " ms: monitor ECG closely, check electrolytes.");
        if (!L.length) { L.push(q > 0 ? "QTcF " + q + " ms — no adverse effects ticked; continue routine monitoring." : "No adverse effects ticked; continue monthly review."); return L; }
        if (!major.length) L.push("Minor effects only: CONTINUE ATT.");
        return L;
      });
    },
    vittoxcalc(el, U) {
      build(el, U, "Vitamin toxicity checker", [["d", "25(OH)D (nmol/L; 0 if not done)", "e.g. 400"], ["ca", "Corrected calcium (mmol/L; 0 if not done)", "e.g. 2.9"], ["b6", "Vitamin B6 dose (mg/day; 0 if none)", "e.g. 200"], ["a", "Vitamin A dose (IU/day; 0 if none)", "e.g. 30000"]], [["preg", "Pregnant/planning pregnancy"], ["headache", "Headache/visual blurring"], ["numb", "Numb feet/unsteady"], ["niacin", "High-dose niacin"], ["vitc", "Vitamin C ≥ 1 g/day with stones or G6PD deficiency"]], (v, g) => {
        const d = v("d"), ca = v("ca"), b6 = v("b6"), a = v("a"), L = [];
        if (!n(d) || d < 0 || d > 3000 || !n(ca) || ca < 0 || ca > 6 || !n(b6) || b6 < 0 || b6 > 5000 || !n(a) || a < 0 || a > 1000000) return null;
        if (d >= 375 || (d >= 250 && ca > 2.6)) L.push("VITAMIN D TOXICITY likely (25(OH)D " + d + " nmol/L" + (ca > 2.6 ? ", Ca " + ca : "") + "): stop vitamin D and calcium; " + (ca >= 3 ? "IV saline, bisphosphonate, consider steroids; " : "") + "monitor calcium for months.");
        else if (ca > 2.6) L.push("Hypercalcaemia " + ca + " without very high 25(OH)D: check PTH (hyperparathyroidism, malignancy, granulomatous disease).");
        if (b6 >= 100) L.push("B6 " + b6 + " mg/day: risk of sensory neuropathy" + (g("numb") ? " — symptoms present: stop B6, recovery over months." : " — reduce dose."));
        else if (g("numb") && b6 > 25) L.push("Neuropathy with B6 " + b6 + " mg/day: consider B6 toxicity; check level.");
        if (a > 10000 && g("preg")) L.push("PREGNANCY: vitamin A > 10,000 IU/day is teratogenic — stop now; avoid retinoids and liver.");
        if (a >= 25000) L.push("Vitamin A " + a + " IU/day: chronic toxicity risk" + (g("headache") ? " — headache/vision: assess for raised ICP (fundoscopy)." : "; check LFTs.") );
        if (g("niacin")) L.push("Niacin: check LFTs, glucose, urate; flushing — aspirin pre-dose.");
        if (g("vitc")) L.push("High-dose vitamin C: stop (oxalate stones/haemolysis risk).");
        if (!L.length) L.push("No toxicity pattern identified from entries.");
        return L;
      });
    }
  });
})();
