/* N-411 calculators: cpvtcalc, sqtcalc, ebscalc, hiracalc, fbscalc */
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
    cpvtcalc(el, U) {
      build(el, U, "CPVT", [["qtc", "Resting QTc (ms)", "e.g. 420"], ["hr", "Heart rate at onset of ectopy on exercise test (bpm)", "e.g. 120"], ["kg", "Weight (kg)", "e.g. 40"]], [["trig", "Syncope/arrest with exercise or emotion"], ["echo", "Normal echo/MRI"], ["bidir", "Bidirectional or polymorphic VT on exercise"], ["ryr2", "RYR2/CASQ2 variant"], ["onbb", "Arrhythmia despite full-dose beta-blocker"], ["arrest", "Previous cardiac arrest"]], (v, g) => {
        const q = v("qtc"), h = v("hr"), w = v("kg"), L = [];
        if (!n(q) || q < 250 || q > 700 || !n(h) || h < 0 || h > 250 || !n(w) || w < 2 || w > 200) return null;
        if (q >= 470) { L.push("QTc " + q + ": consider long QT syndrome."); }
        if (q < 340) { L.push("QTc " + q + ": consider short QT syndrome."); }
        const dx = g("bidir") || g("ryr2");
        if (dx && (g("echo") || g("ryr2"))) L.push("CPVT diagnosed" + (h > 0 ? " (ectopy from " + h + " bpm)" : "") + ".");
        else if (g("trig")) L.push("Exertional/emotional syncope: urgent echo and exercise test.");
        else L.push("Select findings.");
        if (dx) {
          L.push(g("onbb") ? "Breakthrough on beta-blocker: add flecainide; consider LCSD." : "Nadolol " + Math.round(w) + "–" + Math.round(2 * w) + " mg/day (1–2 mg/kg) or propranolol; strict adherence.");
          if (g("arrest")) L.push("Previous arrest: ICD plus maximal medical therapy (avoid shock-triggered storms).");
          L.push("Avoid strenuous/competitive sport; family genetic screening; AED access.");
        }
        return L;
      });
    },
    sqtcalc(el, U) {
      build(el, U, "Short QT (Gollob score)", [["qtc", "QTc (ms)", "e.g. 335"], ["jtp", "J-point to T-peak (ms; 0 if unknown)", "e.g. 110"]], [["arrest", "Cardiac arrest/polymorphic VT/VF"], ["sync", "Unexplained syncope"], ["af", "Atrial fibrillation"], ["fam1", "First/second-degree relative with SQTS"], ["famsd", "Relative with sudden death (autopsy negative)"], ["gene", "Pathogenic SQTS variant"], ["sec", "High calcium/potassium, digoxin or acidosis present"]], (v, g) => {
        const q = v("qtc"), j = v("jtp"), L = [];
        if (!n(q) || q < 200 || q > 700 || !n(j) || j < 0 || j > 500) return null;
        if (g("sec")) { L.push("Secondary cause present: correct and repeat ECG before diagnosing SQTS."); return L; }
        let s = q < 330 ? 3 : q < 350 ? 2 : q < 370 ? 1 : 0;
        if (j > 0 && j < 120) s += 1;
        s += g("arrest") ? 2 : (g("sync") ? 1 : 0); if (g("af")) s += 1;
        s += g("fam1") ? 2 : (g("famsd") ? 1 : 0); if (g("gene")) s += 2;
        if (q >= 370) { L.push("QTc " + q + ": not short."); return L; }
        L.push("Gollob score ≈ " + s + ": " + (s >= 4 ? "high probability SQTS." : s === 3 ? "intermediate probability." : "low probability."));
        if (s >= 3) L.push("Cardiology: genetic testing, family ECGs.");
        if (g("arrest")) L.push("Aborted sudden death: ICD.");
        else if (s >= 4) L.push("Consider quinidine or ICD after specialist risk assessment.");
        return L;
      });
    },
    ebscalc(el, U) {
      build(el, U, "Ebstein anomaly", [["disp", "Septal leaflet displacement (mm)", "e.g. 25"], ["bsa", "Body surface area (m²)", "e.g. 1.2"], ["spo2", "SpO₂ (%)", "e.g. 95"]], [["preex", "Pre-excitation/WPW on ECG"], ["asd", "ASD/PFO with right-to-left shunt"], ["symp", "Exercise intolerance/heart failure"], ["arr", "Symptomatic arrhythmia"], ["neonate", "Neonate with cyanosis/heart failure"], ["rvdil", "Progressive RV dilatation/dysfunction"]], (v, g) => {
        const d = v("disp"), b = v("bsa"), s = v("spo2"), L = [];
        if (!n(d) || d < 0 || d > 100 || !n(b) || b < 0.1 || b > 3 || !n(s) || s < 40 || s > 100) return null;
        const idx = Math.round(d / b * 10) / 10;
        L.push("Displacement index " + idx + " mm/m²: " + (idx >= 8 ? "consistent with Ebstein anomaly." : "below 8 mm/m² — Ebstein unlikely (consider TV dysplasia)."));
        if (idx < 8) return L;
        if (g("neonate")) { L.push("Neonate: prostaglandin, ventilation/iNO; consider Starnes/staged palliation."); return L; }
        if (g("preex")) L.push("Pre-excitation: EP study and ablation (before surgery).");
        if (s < 90 || g("asd")) L.push("Cyanosis/right-to-left shunt (SpO₂ " + s + "%): paradoxical embolism risk — surgical repair with ASD closure.");
        if (g("symp") || g("arr") || g("rvdil") || s < 90) L.push("Indication for cone reconstruction.");
        else L.push("Asymptomatic: surveillance (echo, Holter, exercise test).");
        return L;
      });
    },
    hiracalc(el, U) {
      build(el, U, "Hirayama disease", [["age", "Age at onset (years)", "e.g. 17"], ["yrs", "Years of progression", "e.g. 2"]], [["male", "Male"], ["uni", "Unilateral/asymmetric hand-forearm wasting"], ["oblique", "Brachioradialis spared"], ["cold", "Worse in cold / finger tremor"], ["sens", "Sensory loss"], ["umn", "Brisk reflexes/Babinski/bulbar signs"], ["mri", "Flexion MRI: forward dural shift"]], (v, g) => {
        const a = v("age"), y = v("yrs"), L = [];
        if (!n(a) || a < 5 || a > 80 || !n(y) || y < 0 || y > 60) return null;
        if (g("umn")) { L.push("Upper motor neuron/bulbar signs: not Hirayama — evaluate for ALS/myelopathy."); return L; }
        if (g("sens")) { L.push("Sensory loss: consider ulnar neuropathy, syringomyelia, radiculopathy."); return L; }
        const f = ["male", "uni", "oblique", "cold"].filter(k => g(k)).length + (a >= 10 && a <= 25 ? 1 : 0);
        if (g("mri")) L.push("Flexion MRI positive: Hirayama disease.");
        else L.push(f >= 3 ? "Features suggest Hirayama (" + f + "/5): flexion cervical MRI and EMG." : "Low suspicion: consider other causes (MMN, neuropathy).");
        if (g("mri") || f >= 3) L.push(y > 5 ? "Progression > 5 years: atypical — re-evaluate; consider surgery if dural shift confirmed." : "Cervical collar to prevent neck flexion; hand therapy; expect stabilisation.");
        return L;
      });
    },
    fbscalc(el, U) {
      build(el, U, "First bite syndrome", [["pain", "Pain score at first bite (0–10)", "e.g. 7"], ["mon", "Months since onset", "e.g. 3"]], [["surg", "Prior parapharyngeal/deep parotid/neck/skull-base surgery"], ["first", "Pain mainly first bite, eases with chewing"], ["swell", "Gland swelling with meals"], ["sweat", "Gustatory sweating/flushing"], ["horner", "Horner syndrome"], ["fail", "Failed neuropathic drugs"]], (v, g) => {
        const p = v("pain"), m = v("mon"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(m) || m < 0 || m > 600) return null;
        if (g("swell")) L.push("Meal-related swelling: consider sialolithiasis — ultrasound.");
        if (g("sweat")) L.push("Gustatory sweating: Frey syndrome (may coexist).");
        if (!g("first")) { if (!g("swell") && !g("sweat")) L.push("Select findings."); return L; }
        if (!g("surg")) { L.push("First-bite pain without surgery: MRI skull base/parapharyngeal space to exclude tumour."); return L; }
        L.push("First bite syndrome" + (g("horner") ? " with sympathetic injury (Horner)." : "."));
        if (p >= 7 || g("fail")) L.push("Severe/refractory: intraparotid botulinum toxin (repeat ~3–6 months).");
        else L.push("Reassure; start meals with bland food; trial gabapentin/carbamazepine/amitriptyline.");
        if (m > 0) L.push(m < 12 ? "Usually improves over months." : "Persistent > 1 year: botulinum and ENT review.");
        return L;
      });
    }
  });
})();
