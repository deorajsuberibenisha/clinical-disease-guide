/* N-261 calculators: ctgcalc, matcollapsecalc, rtcalc, dmardcalc, ataxiacalc. Sources on each page (NICE NG229, RCOG GTG56/RCUK, NICE NG10, BSR 2017, paediatric neurology). */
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
    ctgcalc(el, U) {
      build(el, U, "Intrapartum CTG features", [["bl", "Baseline FHR (bpm)", "e.g. 140"], ["var", "Variability (bpm)", "e.g. 10"], ["varmin", "Minutes with abnormal variability", "e.g. 0"], ["ctx", "Contractions per 10 min", "e.g. 4"]], [["late", "Late decelerations"], ["varconc", "Variable decelerations with concerning features (> 60 s, no return, reduced variability within)"], ["prolong", "Prolonged deceleration > 3 min"], ["sinus", "Sinusoidal pattern"], ["risk", "Clinical risk (fever, meconium, bleeding, oxytocin)"]], (v, g) => {
        const bl = v("bl"), vr = v("var"), vm = v("varmin"), cx = v("ctx"), L = [];
        if (!n(bl) || bl < 50 || bl > 220 || !n(vr) || vr < 0 || vr > 60 || !n(vm) || vm < 0 || vm > 600 || !n(cx) || cx < 0 || cx > 15) return null;
        let red = 0, amber = 0;
        if (bl < 100 || bl > 180) { red++; L.push("Baseline " + bl + ": RED (< 100 or > 180)."); } else if (bl < 110 || bl > 160) { amber++; L.push("Baseline " + bl + ": amber (100–109 / 161–180)."); } else L.push("Baseline " + bl + ": reassuring.");
        if (g("sinus") || (vr < 5 && vm > 50) || (vr > 25 && vm > 10)) { red++; L.push("Variability: RED (" + (g("sinus") ? "sinusoidal" : vr < 5 ? "< 5 for > 50 min" : "> 25 for > 10 min") + ")."); }
        else if (vr < 5 || vr > 25) { amber++; L.push("Variability " + vr + ": amber."); } else L.push("Variability " + vr + ": reassuring.");
        if (g("late")) { red++; L.push("Late decelerations: concerning/RED."); }
        if (g("varconc")) { amber++; L.push("Variable decelerations with concerning features: amber (red if > 30 min)."); }
        if (cx > 5) L.push("Tachysystole (" + cx + "/10 min): stop/reduce oxytocin, consider tocolysis.");
        if (g("prolong")) L.push("PROLONGED DECELERATION: urgent help; if no recovery by 9 min, expedite birth (aim within 15 min); neonatal team.");
        L.push(red >= 1 || amber >= 2 ? "Overall: PATHOLOGICAL/abnormal pattern — urgent obstetric review, correct reversible causes, consider expediting birth." : amber === 1 ? "Overall: one non-reassuring feature — conservative measures, escalate, continuous monitoring." : "Overall: reassuring features — continue, hourly review.");
        if (g("risk")) L.push("Clinical risk factors present: lower threshold for escalation.");
        return L;
      });
    },
    matcollapsecalc(el, U) {
      build(el, U, "Maternal collapse timing", [["ga", "Gestation (weeks; 0 if postpartum)", "e.g. 32"], ["min", "Minutes since cardiac arrest", "e.g. 2"]], [["arrest", "Cardiac arrest (no pulse/breathing)"], ["bleed", "Bleeding / hypovolaemia"], ["mag", "On magnesium sulfate"], ["la", "Recent local anaesthetic/epidural"], ["sob", "Sudden hypoxia/DIC at delivery"]], (v, g) => {
        const ga = v("ga"), m = v("min"), L = [];
        if (!n(ga) || ga < 0 || ga > 44 || !n(m) || m < 0 || m > 120) return null;
        const big = ga >= 20;
        L.push("Call maternal arrest team (obstetric, anaesthetic, neonatal)." + (big ? " Manual LEFT uterine displacement now." : ""));
        if (g("arrest")) {
          L.push("ALS: CPR 30:2, early airway by expert, IV access above diaphragm, adrenaline 1 mg every 3–5 min, standard defibrillation.");
          if (big) L.push(m < 4 ? "Prepare perimortem caesarean NOW — start at 4 min if no ROSC (" + (4 - m).toFixed(0) + " min left), deliver by 5 min, at the site of arrest." : "≥ 4 min without ROSC: PERFORM RESUSCITATIVE HYSTEROTOMY NOW (delivery by 5 min).");
          else L.push(ga > 0 ? "< 20 weeks: hysterotomy not indicated — standard ALS." : "Postpartum: standard ALS; consider PPH, PE, sepsis, cardiomyopathy.");
        } else L.push("Not in arrest: ABCDE, oxygen, fluids, find cause.");
        if (g("bleed")) L.push("Haemorrhage: major haemorrhage protocol, O-negative blood, tranexamic acid 1 g IV, check for PPH/abruption/rupture.");
        if (g("mag")) L.push("Magnesium toxicity possible: stop infusion, 10% calcium gluconate 10 mL IV.");
        if (g("la")) L.push("Local anaesthetic toxicity: 20% lipid emulsion 1.5 mL/kg bolus then infusion.");
        if (g("sob")) L.push("Suspected amniotic fluid embolism: supportive, blood products for DIC, ICU.");
        return L;
      });
    },
    rtcalc(el, U) {
      build(el, U, "Rapid tranquillisation (NICE NG10)", [["age", "Age (years)", "e.g. 34"], ["glu", "Capillary glucose (mmol/L)", "e.g. 6.2"], ["spo2", "SpO₂ (%)", "e.g. 97"]], [["oral", "Accepts oral medication"], ["ecg", "Normal ECG available (QTc normal)"], ["cardiac", "Cardiovascular disease / prolonged QT"], ["naive", "Antipsychotic-naive"], ["frail", "Older / frail / low body weight"], ["intox", "Alcohol/sedative intoxication"]], (v, g) => {
        const a = v("age"), gl = v("glu"), s = v("spo2"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(gl) || gl < 0.5 || gl > 50 || !n(s) || s < 50 || s > 100) return null;
        if (gl < 4) L.push("HYPOGLYCAEMIA " + gl + ": treat with glucose first — likely cause of agitation.");
        if (s < 92) L.push("Hypoxia " + s + "%: oxygen, find cause; sedation dangerous.");
        L.push("De-escalate first; look for medical causes (delirium, head injury, withdrawal, sepsis).");
        const half = g("frail") || a >= 65;
        if (g("oral")) L.push("Oral: lorazepam " + (half ? "0.5–1" : "1–2") + " mg, or promethazine 25–50 mg; antipsychotic (olanzapine/haloperidol) if known psychosis.");
        else {
          const noHalo = a < 18 || !g("ecg") || g("cardiac") || g("naive");
          if (noHalo) L.push("IM LORAZEPAM " + (half ? "0.5–1" : "1–2") + " mg (" + (a < 18 ? "under 18" : !g("ecg") ? "no ECG" : g("cardiac") ? "cardiovascular disease/QT" : "antipsychotic-naive") + "); flumazenil available.");
          else L.push("IM lorazepam " + (half ? "0.5–1" : "1–2") + " mg OR IM haloperidol " + (half ? "2.5" : "5") + " mg + IM promethazine " + (half ? "25" : "50") + " mg (normal ECG).");
          if (g("intox")) L.push("Intoxicated: benzodiazepines add respiratory depression — lower dose, close monitoring.");
        }
        L.push("Monitor pulse, BP, RR, SpO₂, temperature, consciousness every 15 min for 1 h; review at 30–60 min; avoid prone restraint.");
        return L;
      });
    },
    dmardcalc(el, U) {
      build(el, U, "DMARD blood monitoring (BSR)", [["wbc", "WBC (× 10⁹/L)", "e.g. 6.2"], ["neut", "Neutrophils (× 10⁹/L)", "e.g. 3.8"], ["lymph", "Lymphocytes (× 10⁹/L)", "e.g. 1.5"], ["plt", "Platelets (× 10⁹/L)", "e.g. 250"], ["alt", "ALT (U/L)", "e.g. 30"], ["mcv", "MCV (fL)", "e.g. 92"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 85"], ["months", "Months on stable dose", "e.g. 4"]], [["mtx", "On methotrexate"], ["ctx", "Co-trimoxazole/trimethoprim prescribed"], ["sx", "Sore throat, fever, ulcers, bruising or cough"]], (v, g) => {
        const w = v("wbc"), ne = v("neut"), ly = v("lymph"), p = v("plt"), al = v("alt"), mc = v("mcv"), e = v("egfr"), mo = v("months"), L = [];
        if (!n(w) || w < 0 || w > 100 || !n(ne) || ne < 0 || ne > 80 || !n(ly) || ly < 0 || ly > 50 || !n(p) || p < 0 || p > 2000 || !n(al) || al < 0 || al > 5000 || !n(mc) || mc < 50 || mc > 140 || !n(e) || e < 0 || e > 200 || !n(mo) || mo < 0 || mo > 600) return null;
        const f = [];
        if (w < 3.5) f.push("WBC " + w + " < 3.5");
        if (ne < 1.6) f.push("neutrophils " + ne + " < 1.6");
        if (ly < 0.5) f.push("lymphocytes " + ly + " < 0.5");
        if (p < 140) f.push("platelets " + p + " < 140");
        if (al > 100) f.push("ALT " + al + " > 100");
        L.push(f.length ? "ACTION: " + f.join("; ") + " — withhold DMARD, repeat, discuss with specialist." : "No action thresholds crossed.");
        if (mc > 105) L.push("MCV " + mc + " > 105: check B12/folate, TFT; review.");
        if (e < 60) L.push("eGFR " + e + ": review dose" + (g("mtx") ? (e < 30 ? " — avoid methotrexate." : " — reduce methotrexate.") : "."));
        if (g("mtx") && g("ctx")) L.push("DANGER: methotrexate + co-trimoxazole/trimethoprim → pancytopenia. Stop the antibiotic.");
        if (g("sx")) L.push("Symptoms: urgent FBC; withhold until result; consider pneumonitis if cough/breathless (methotrexate).");
        L.push("Next bloods: " + (mo < 1.5 ? "every 2 weeks" : mo < 4.5 ? "monthly" : "every 12 weeks") + " (recheck 2 weeks after any dose change).");
        return L;
      });
    },
    ataxiacalc(el, U) {
      build(el, U, "Acute ataxia in a child", [["age", "Age (years)", "e.g. 3"], ["days", "Duration (days)", "e.g. 2"]], [["viral", "Viral illness/varicella in past 3 weeks"], ["drowsy", "Drowsy / reduced consciousness"], ["head", "Headache, vomiting or papilloedema"], ["focal", "Focal signs / cranial nerve palsy"], ["prog", "Progressive worsening"], ["drug", "Access to medicines/alcohol"], ["areflex", "Areflexia or ophthalmoplegia"], ["eyes", "Dancing eyes / myoclonus"], ["fever", "Fever / neck stiffness"], ["trauma", "Head or neck trauma"]], (v, g) => {
        const a = v("age"), d = v("days"), L = [];
        if (!n(a) || a < 0 || a > 18 || !n(d) || d < 0 || d > 365) return null;
        const red = g("drowsy") || g("head") || g("focal") || g("prog") || g("trauma") || a < 1 || d > 21;
        if (red) L.push("RED FLAGS: urgent neuroimaging (MRI preferred; CT if unstable) — exclude tumour, haemorrhage, stroke/dissection, hydrocephalus.");
        if (g("fever")) L.push("Fever/meningism: CNS infection — cultures, LP when safe, IV antibiotics + aciclovir.");
        if (g("drug") || g("drowsy")) L.push("Possible ingestion: toxicology screen, drug levels (antiseizure drugs, benzodiazepines, alcohol), glucose.");
        if (g("areflex")) L.push("Areflexia/ophthalmoplegia: Miller Fisher/GBS — LP (protein), nerve conduction, monitor respiration.");
        if (g("eyes")) L.push("Opsoclonus–myoclonus: urine VMA/HVA, chest/abdominal imaging for neuroblastoma.");
        if (!red && g("viral") && !g("fever") && !g("drowsy") && !g("areflex") && !g("eyes")) L.push("Typical acute post-infectious cerebellar ataxia: observe, no imaging needed; expect recovery over weeks; review if not improving by 2–3 weeks.");
        if (!L.length) L.push("No clear cause: glucose, tox screen, careful neuro exam; low threshold for MRI; review within 24–48 h.");
        return L;
      });
    }
  });
})();
