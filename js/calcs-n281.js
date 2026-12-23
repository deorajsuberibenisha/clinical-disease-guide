/* N-281 calculators: oralhypocalc, colchcalc, ssricalc, hydrocarboncalc, nsaidcalc. Sources on each page (RCH/Austin SU guidance, Finkelstein 2010, NPIS/TOXBASE summaries). */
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
    oralhypocalc(el, U) {
      build(el, U, "Glucose-lowering drug overdose", [["age", "Age (years)", "e.g. 3"], ["glu", "Blood glucose (mmol/L)", "e.g. 4.2"], ["hrs", "Hours since ingestion/injection", "e.g. 2"]], [["su", "Sulfonylurea (gliclazide, glibenclamide, glimepiride, glipizide)"], ["mr", "Modified-release preparation"], ["ins", "Insulin injected"], ["met", "Metformin (large amount)"], ["recur", "Hypoglycaemia recurred after dextrose"], ["ckd", "Kidney impairment"], ["intent", "Intentional"]], (v, g) => {
        const a = v("age"), gl = v("glu"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(gl) || gl < 0.5 || gl > 40 || !n(h) || h < 0 || h > 240) return null;
        if (gl < 4) L.push("HYPOGLYCAEMIA (" + gl + " mmol/L): " + (a < 18 ? "10% dextrose 2 mL/kg IV" : "10% dextrose 150–200 mL IV (or oral glucose if alert)") + ", then feed/infusion; recheck in 15 min; glucagon IM if no IV access.");
        if (g("su")) {
          if (g("recur") || gl < 4) L.push("Sulfonylurea: start octreotide (adult 50–100 mcg SC 6-hourly or 50 mcg IV then 25 mcg/h; paediatric dose per local guideline) — reduces rebound.");
          L.push(a < 12 ? "Child with possible sulfonylurea exposure: admit and observe 24 h (single tablet can cause hypoglycaemia); hourly glucose." : "Observe with hourly glucose" + (g("mr") || g("ckd") ? " ≥ 24 h (MR/CKD prolong effect)" : " ≥ 12–24 h") + "; ≥ 12 h after octreotide/dextrose stopped before discharge.");
        }
        if (g("ins")) L.push("Insulin overdose: dextrose infusion titrated to glucose, monitor and replace potassium (and phosphate); duration depends on insulin type.");
        if (g("met")) L.push("Metformin: check lactate and VBG — risk of severe lactic acidosis; consider haemodialysis if severe.");
        if (h <= 1 && !g("ins")) L.push("Within 1 h of oral ingestion: consider activated charcoal if airway safe.");
        if (g("intent")) L.push("Intentional: psychiatric assessment before discharge.");
        if (!g("su") && !g("ins") && !g("met")) L.push("Tick the agent for specific advice.");
        return L;
      });
    },
    colchcalc(el, U) {
      build(el, U, "Colchicine toxicity calculator", [["mg", "Total colchicine ingested (mg)", "e.g. 15"], ["wt", "Weight (kg)", "e.g. 60"], ["hrs", "Hours since ingestion", "e.g. 2"]], [["gi", "Vomiting/diarrhoea"], ["shock", "Hypotension, lactic acidosis or arrhythmia"], ["chronic", "Chronic use with interacting drug or CKD"]], (v, g) => {
        const mg = v("mg"), w = v("wt"), h = v("hrs"), L = [];
        if (!n(mg) || mg < 0 || mg > 1000 || !n(w) || w < 2 || w > 250 || !n(h) || h < 0 || h > 500) return null;
        const d = mg / w;
        L.push("Dose " + d.toFixed(2) + " mg/kg → " + (d >= 0.8 ? "HIGH risk of death (≥ 0.8 mg/kg)." : d >= 0.5 ? "SEVERE toxicity likely (0.5–0.8 mg/kg)." : d >= 0.1 ? "Potentially toxic — no safe threshold; admit." : "Lower risk but no clear safe dose — observe and check bloods."));
        if (h <= 1) L.push("Within 1 h: activated charcoal (lavage only for very large ingestion with protected airway).");
        else if (h <= 6) L.push("Consider activated charcoal (± repeat doses) — enterohepatic circulation.");
        if (d >= 0.1 || g("gi") || g("shock")) L.push("Admit with critical care input; serial FBC, U&E, LFT, CK, lactate, coagulation, troponin, ECG for ≥ 72 h; poison centre.");
        if (g("shock")) L.push("Multi-organ phase: fluids, vasopressors/inotropes, ventilation, RRT for AKI (haemodialysis does not remove colchicine), G-CSF for neutropenia, antibiotics for fever.");
        if (g("chronic")) L.push("Chronic toxicity: stop colchicine and interacting drugs (clarithromycin, azoles, verapamil/diltiazem, ciclosporin); supportive care.");
        return L;
      });
    },
    ssricalc(el, U) {
      build(el, U, "Antidepressant overdose risk", [["mg", "Total dose ingested (mg)", "e.g. 1500"], ["qtc", "QTc (ms; 0 if no ECG)", "e.g. 440"], ["qrs", "QRS (ms; 0 if no ECG)", "e.g. 90"]], [["ven", "Venlafaxine"], ["cit", "Citalopram/escitalopram"], ["bup", "Bupropion"], ["mr", "Modified-release"], ["sero", "Clonus, hyperreflexia, agitation or hyperthermia"], ["seiz", "Seizure"], ["coing", "Co-ingested serotonergic drug (tramadol, MAOI, lithium, MDMA)"]], (v, g) => {
        const mg = v("mg"), qt = v("qtc"), qrs = v("qrs"), L = [];
        if (!n(mg) || mg < 0 || mg > 100000 || !n(qt) || qt < 0 || qt > 800 || !n(qrs) || qrs < 0 || qrs > 300) return null;
        if (qt === 0 && qrs === 0) L.push("Do an ECG now (QRS, QTc) and repeat.");
        if (g("ven")) L.push("Venlafaxine " + mg + " mg: " + (mg >= 1000 ? "HIGH seizure/cardiac risk — charcoal < 1 h, monitored bed 24 h." : "observe ≥ " + (g("mr") ? "12–24" : "6") + " h with ECG."));
        if (g("cit")) L.push("Citalopram/escitalopram " + mg + " mg: " + (mg >= 400 ? "QT risk — cardiac monitoring ≥ 12–24 h (delayed QT)." : "ECG at presentation and 6 h."));
        if (g("bup")) L.push("Bupropion: delayed seizures (up to 24 h with MR) — monitored observation; benzodiazepines for seizures.");
        if (qt >= 500) L.push("QTc " + qt + " ms (≥ 500): correct K/Mg, continuous monitoring; IV magnesium sulfate for torsades; avoid QT-prolonging drugs.");
        if (qrs >= 120) L.push("QRS " + qrs + " ms (≥ 120): sodium bicarbonate 1–2 mmol/kg IV.");
        if (g("seiz")) L.push("Seizure: lorazepam/diazepam.");
        if (g("sero") || (g("coing") && g("sero"))) L.push("Serotonin toxicity: stop serotonergic drugs, benzodiazepines, cooling, consider cyproheptadine; intubate/paralyse if T > 41 °C.");
        else if (g("coing")) L.push("Serotonergic co-ingestion: watch for clonus/hyperthermia.");
        if (!g("ven") && !g("cit") && !g("bup")) L.push("Other SSRI/mirtazapine: usually mild — observe ≥ 6 h, ECG.");
        L.push("Check paracetamol/salicylate levels; psychiatric assessment if intentional.");
        return L;
      });
    },
    hydrocarboncalc(el, U) {
      build(el, U, "Hydrocarbon ingestion tool", [["spo2", "SpO2 on air (%)", "e.g. 97"], ["rr", "Respiratory rate (/min)", "e.g. 30"], ["hrs", "Hours since ingestion", "e.g. 1"]], [["cough", "Coughing/choking at ingestion or since"], ["resp", "Grunting, recession, wheeze or crackles"], ["cns", "Drowsiness or seizure"], ["skin", "Skin contamination"], ["inhal", "Deliberate solvent inhalation"]], (v, g) => {
        const s = v("spo2"), rr = v("rr"), h = v("hrs"), L = [];
        if (!n(s) || s < 50 || s > 100 || !n(rr) || rr < 4 || rr > 100 || !n(h) || h < 0 || h > 168) return null;
        L.push("Do NOT induce vomiting, lavage or give charcoal.");
        if (g("skin")) L.push("Remove clothing, wash skin.");
        const sympt = s < 95 || g("resp") || g("cns") || rr > 40;
        const why = [s < 95 ? "SpO2 " + s + "%" : "", rr > 40 ? "RR " + rr : "", g("resp") ? "respiratory signs" : "", g("cns") ? "CNS signs" : ""].filter(Boolean).join(", ");
        if (sympt) L.push("SYMPTOMATIC (" + why + "): admit, oxygen to SpO2 ≥ 94%, chest X-ray, bronchodilator for wheeze; CPAP/ventilation if failing; no routine antibiotics/steroids.");
        else if (h < 6) L.push("Asymptomatic: observe until 6 h post-ingestion (" + (6 - h).toFixed(1) + " h more) with repeat exam and SpO2; consider CXR at 6 h" + (g("cough") ? " (cough at ingestion — higher aspiration risk)." : "."));
        else L.push("Asymptomatic at ≥ 6 h with normal SpO2: discharge with return advice and safe-storage counselling.");
        if (g("inhal")) L.push("Solvent inhalation: cardiac monitoring (arrhythmia), avoid catecholamines if possible; substance-use support.");
        return L;
      });
    },
    nsaidcalc(el, U) {
      build(el, U, "NSAID overdose calculator", [["mg", "Ibuprofen ingested (mg)", "e.g. 1200"], ["wt", "Weight (kg)", "e.g. 12"], ["hrs", "Hours since ingestion", "e.g. 0.5"]], [["mef", "Mefenamic acid (any significant amount)"], ["sympt", "Drowsiness, seizure, or reduced consciousness"], ["elder", "Elderly / CKD / ACE inhibitor or diuretic"], ["intent", "Intentional"]], (v, g) => {
        const mg = v("mg"), w = v("wt"), h = v("hrs"), L = [];
        if (!n(mg) || mg < 0 || mg > 200000 || !n(w) || w < 2 || w > 250 || !n(h) || h < 0 || h > 240) return null;
        const d = mg / w;
        L.push("Ibuprofen " + Math.round(d) + " mg/kg → " + (d > 400 ? "SERIOUS risk (> 400): admit; U&E, VBG, LFT, glucose, FBC; IV fluids; monitor urine output, consciousness, seizures, apnoea." : d >= 100 ? "GI toxicity possible (100–400): observe ≥ 4 h; treat symptoms." : "Unlikely toxic (< 100): no hospital treatment if asymptomatic."));
        if ((d >= 100 || g("mef")) && h <= 1) L.push("Within 1 h: activated charcoal if airway safe.");
        if (g("mef")) L.push("Mefenamic acid: seizure risk — observe, benzodiazepines for seizures.");
        if (g("sympt")) L.push("CNS features: airway support, benzodiazepines for seizures, check VBG for acidosis (bicarbonate if severe).");
        if (g("elder")) L.push("Renal risk: U&E, stop nephrotoxins, fluids; PPI for GI symptoms.");
        L.push("Check paracetamol and salicylate levels (co-ingestion)." + (g("intent") ? " Psychiatric assessment." : ""));
        return L;
      });
    }
  });
})();
