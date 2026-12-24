/* N-359 calculators: theocalc, vapecalc, clonicalc, cqcalc, baclocalc. Sources on each page (EXTRIP theophylline, CDC EVALI, clonidine toxicity reviews, chloroquine poisoning reviews, baclofen toxicity/ITB withdrawal reports). */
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
    theocalc(el, U) {
      build(el, U, "Theophylline toxicity", [["lvl", "Theophylline level (mg/L)", "e.g. 45"], ["age", "Age (years; 0.3 = 4 months)", "e.g. 70"]], [["chronic", "Chronic toxicity (not acute overdose)"], ["seiz", "Seizures"], ["arr", "Life-threatening arrhythmia"], ["shock", "Shock/hypotension"], ["rising", "Level rising or deteriorating despite treatment"]], (v, g) => {
        const l = v("lvl"), a = v("age"), L = [];
        if (!n(l) || l < 0 || l > 500 || !n(a) || a < 0 || a > 110) return null;
        const extreme = a < 0.5 || a > 60;
        const thr = g("chronic") ? (extreme ? 50 : 60) : 100;
        const clin = g("seiz") || g("arr") || g("shock") || g("rising");
        if (l <= 20 && !clin) L.push("Level " + l + " mg/L: within/near therapeutic range — repeat in 2–4 h if overdose (late peak with SR).");
        else if (l < thr && !clin) L.push("Level " + l + " mg/L: toxic — MDAC (activated charcoal 2–4 hourly), antiemetics, K and glucose monitoring, levels every 2–4 h.");
        if (l >= thr || clin) L.push("EXTRIP criteria met (" + (l >= thr ? "level ≥ " + thr + " mg/L" : "clinical severity") + "): haemodialysis now; continue MDAC until improved or < 15 mg/L.");
        if (g("seiz")) L.push("Seizures: benzodiazepines → phenobarbital/propofol; avoid phenytoin.");
        if (g("arr")) L.push("Arrhythmia: correct K/Mg; esmolol for SVT if no bronchospasm; cardioversion if unstable.");
        return L;
      });
    },
    vapecalc(el, U) {
      build(el, U, "Vaping-related harm", [["sat", "SpO2 on air (%)", "e.g. 96"], ["age", "Age (years)", "e.g. 17"]], [["ingest", "Child swallowed e-liquid"], ["opac", "Bilateral opacities on imaging"], ["thc", "THC/cannabis cartridge use"], ["inf", "Positive infection test or focal consolidation"], ["dist", "Respiratory distress"]], (v, g) => {
        const s = v("sat"), a = v("age"), L = [];
        if (!n(s) || s < 50 || s > 100 || !n(a) || a < 0 || a > 100) return null;
        if (g("ingest")) { L.push("E-liquid ingestion: observe ≥ 6 h (vomiting, tachycardia, seizures, bradycardia); supportive care; poisons centre."); if (a >= 6) return L; }
        if (g("opac")) {
          L.push(g("inf") ? "Infection found: treat infection; EVALI may coexist." : "Bilateral opacities after vaping" + (g("thc") ? " (THC)" : "") + ": possible EVALI (diagnosis of exclusion).");
          if (s < 95 || g("dist")) L.push("SpO2 " + s + "%" + (g("dist") ? " / distress" : "") + ": admit; empirical antibiotics ± antiviral pending tests; consider corticosteroids.");
          else L.push("Mild: close outpatient review within 24–48 h; steroids only with careful follow-up.");
        } else if (!g("ingest")) L.push("No opacities: look for other causes; advise stopping vaping.");
        L.push("Strongly advise stopping vaping; offer cessation support" + (a < 18 ? " (adolescent: confidential counselling)." : "."));
        return L;
      });
    },
    clonicalc(el, U) {
      build(el, U, "Clonidine/imidazoline ingestion", [["dose", "Estimated dose (micrograms)", "e.g. 100"], ["wt", "Weight (kg)", "e.g. 12"], ["hrs", "Hours since ingestion", "e.g. 2"]], [["cns", "Drowsy or reduced GCS"], ["resp", "Slow/shallow breathing or apnoea"], ["brady", "Bradycardia or hypotension"], ["patch", "Patch or extended-release product"]], (v, g) => {
        const d = v("dose"), w = v("wt"), h = v("hrs"), L = [];
        if (!n(d) || d < 0 || d > 100000 || !n(w) || w < 1 || w > 200 || !n(h) || h < 0 || h > 72) return null;
        const mk = d / w;
        L.push("Dose " + mk.toFixed(1) + " mcg/kg.");
        if (g("resp")) L.push("Respiratory depression: airway support, bag-mask; naloxone trial; intubate if persistent apnoea.");
        if (g("brady")) L.push("Bradycardia/hypotension: atropine, fluid bolus, vasopressor if refractory.");
        if (g("cns") || g("resp") || g("brady")) L.push("Symptomatic: PICU/HDU admission and continuous monitoring.");
        else if (mk < 5 && !g("patch")) L.push(h >= 4 ? "< 5 mcg/kg and well after " + h + " h: discharge with advice is reasonable." : "< 5 mcg/kg: observe until 4–6 h post-ingestion; home if well.");
        else L.push("≥ 5 mcg/kg or patch/ER: observe with monitoring (≥ 12–24 h for patch/ER).");
        return L;
      });
    },
    cqcalc(el, U) {
      build(el, U, "Chloroquine/quinine overdose", [["gram", "Dose ingested (g)", "e.g. 3"], ["sbp", "Systolic BP (mmHg)", "e.g. 105"], ["qrs", "QRS duration (ms)", "e.g. 110"], ["k", "Potassium (mmol/L)", "e.g. 2.9"]], [["quin", "Quinine (not chloroquine/HCQ)"], ["child", "Child"], ["seiz", "Seizures or arrhythmia"]], (v, g) => {
        const gm = v("gram"), s = v("sbp"), q = v("qrs"), k = v("k"), L = [];
        if (!n(gm) || gm < 0 || gm > 100 || !n(s) || s < 20 || s > 250 || !n(q) || q < 40 || q > 300 || !n(k) || k < 1 || k > 9) return null;
        const sev = gm >= 4 || s <= 100 || q >= 100 || g("seiz");
        if (g("child")) L.push("Child: any ingestion is potentially lethal — admit with monitoring.");
        if (sev) L.push("Severe (" + [gm >= 4 ? "dose ≥ 4 g" : "", s <= 100 ? "SBP ≤ 100" : "", q >= 100 ? "QRS ≥ 100 ms" : "", g("seiz") ? "seizures/arrhythmia" : ""].filter(Boolean).join(", ") + "): early intubation, high-dose diazepam (~2 mg/kg), adrenaline infusion, ICU.");
        else L.push("No severe criteria yet: continuous ECG, repeat ECG/K hourly; deterioration can be sudden.");
        if (q >= 100) L.push("QRS widening: hypertonic saline preferred over bicarbonate (avoid worsening hypokalaemia).");
        if (k < 3) L.push("K " + k + ": cautious replacement — rebound hyperkalaemia as toxicity resolves.");
        if (g("quin")) L.push("Quinine: check glucose (hypoglycaemia), hearing, vision (sudden blindness).");
        L.push("Haemodialysis ineffective; contact poisons centre.");
        return L;
      });
    },
    baclocalc(el, U) {
      build(el, U, "Baclofen problem", [["egfr", "eGFR (mL/min/1.73m²)", "e.g. 25"], ["gcs", "GCS (3–15)", "e.g. 9"]], [["it", "Intrathecal pump patient"], ["itch", "Itch, rising spasticity, tingling"], ["fever", "Fever, confusion, rigidity"], ["stopped", "Oral baclofen stopped abruptly"]], (v, g) => {
        const e = v("egfr"), gc = v("gcs"), L = [];
        if (!n(e) || e < 0 || e > 200 || !n(gc) || gc < 3 || gc > 15) return null;
        const withdr = g("itch") || g("fever") || g("stopped");
        if (withdr) {
          if (g("it")) L.push("Possible ITB withdrawal: urgent pump/catheter check; restore intrathecal baclofen; oral baclofen + benzodiazepine only as bridge.");
          else if (g("stopped")) L.push("Oral withdrawal: restart baclofen at previous dose, then taper slowly.");
          if (g("fever")) L.push("Advanced withdrawal: ICU, cooling, CK, exclude sepsis/NMS/serotonin syndrome.");
        }
        if (gc < 13 && !withdr) {
          L.push("Toxicity with GCS " + gc + ": airway protection, supportive care, monitor for bradycardia/hypotension/seizures.");
          if (e < 30) L.push("eGFR " + e + ": baclofen accumulates — haemodialysis recommended for severe toxicity.");
        }
        if (!withdr && gc >= 13) L.push(e < 50 ? "eGFR " + e + ": reduce baclofen dose; monitor for drowsiness." : "No toxicity/withdrawal features: continue with monitoring.");
        L.push("Coma on baclofen can mimic brain death — exclude before brainstem testing.");
        return L;
      });
    }
  });
})();
