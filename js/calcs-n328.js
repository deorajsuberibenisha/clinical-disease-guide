/* N-328 calculators: oesmotcalc, zenkercalc, ringcalc, dieulcalc, tbmacalc. Sources on each page (Chicago v4.0, Zenker reviews, webs/rings reviews, GI vascular lesion reviews, TBM/EDAC reviews). */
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
    oesmotcalc(el, U) {
      build(el, U, "Oesophageal motility tool", [["age", "Age (years)", "e.g. 55"], ["wt", "Weight loss (kg, last 6 months)", "e.g. 0"]], [["cardiac", "Cardiac cause excluded"], ["ogd", "OGD with biopsies normal"], ["opioid", "Regular opioid use"], ["pain", "Chest pain predominant"], ["regurg", "Regurgitation of undigested food"], ["ssc", "Systemic sclerosis"], ["refract", "Failed PPI + relaxant/neuromodulator"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(w) || w < 0 || w > 100) return null;
        if (!g("cardiac") && g("pain")) { L.push("Chest pain: exclude cardiac cause first (ECG, troponin, risk assessment)."); }
        if (w >= 5 || (a >= 55 && !g("ogd"))) L.push("Alarm features: urgent OGD to exclude malignancy.");
        if (!g("ogd")) { L.push("OGD with oesophageal biopsies (exclude EoE, stricture, cancer)."); return L; }
        if (g("opioid")) L.push("Opioid-induced oesophageal dysfunction possible: reduce/stop opioids.");
        if (g("regurg")) L.push("Regurgitation: HRM to exclude achalasia (OGJ outflow disorder).");
        else L.push("High-resolution manometry (Chicago v4.0) to classify.");
        if (g("ssc")) L.push("Systemic sclerosis: ineffective/absent contractility likely — aggressive PPI, posture.");
        L.push(g("refract") ? "Refractory spastic disorder: consider botulinum injection or POEM (specialist)." : "Start PPI; add nifedipine/diltiazem or low-dose amitriptyline for spastic pain.");
        return L;
      });
    },
    zenkercalc(el, U) {
      build(el, U, "Pharyngeal pouch tool", [["age", "Age (years)", "e.g. 75"], ["size", "Pouch size on barium (cm)", "e.g. 3"], ["wt", "Weight loss (kg)", "e.g. 4"]], [["barium", "Pouch confirmed on barium swallow"], ["asp", "Aspiration pneumonia / chronic cough"], ["frail", "Frail / high anaesthetic risk"], ["recur", "Recurrence after previous treatment"]], (v, g) => {
        const a = v("age"), s = v("size"), w = v("wt"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(s) || s < 0 || s > 15 || !n(w) || w < 0 || w > 100) return null;
        if (!g("barium")) { L.push("Arrange barium swallow before endoscopy (perforation risk)."); return L; }
        const sympt = g("asp") || w >= 3 || s >= 2;
        if (!sympt) L.push("Small, minimally symptomatic pouch: observe; diet and posture advice.");
        else L.push("Symptomatic pouch: endoscopic cricopharyngeal myotomy — " + (g("recur") ? "Z-POEM/revision." : s < 3 ? "flexible septotomy or Z-POEM (rigid stapling less suitable for small pouches)." : "Z-POEM, flexible septotomy or rigid stapling.") + (g("frail") ? " Endoscopic preferred over open in frailty." : ""));
        if (g("asp")) L.push("Aspiration: CXR, treat pneumonia, SLT review.");
        if (w >= 3) L.push("Weight loss: dietitian.");
        return L;
      });
    },
    ringcalc(el, U) {
      build(el, U, "Ring/web tool", [["age", "Age (years)", "e.g. 55"], ["ferr", "Ferritin (µg/L)", "e.g. 30"], ["hb", "Haemoglobin (g/L)", "e.g. 130"]], [["impact", "Food bolus impaction now (cannot swallow saliva)"], ["lower", "Distal ring at OGD"], ["upper", "Upper oesophageal web"], ["eoe", "Biopsy shows eosinophils ≥ 15/hpf"], ["recur", "Recurrent after dilation"]], (v, g) => {
        const a = v("age"), f = v("ferr"), h = v("hb"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(f) || f < 0 || f > 5000 || !n(h) || h < 20 || h > 220) return null;
        if (g("impact")) { L.push("Complete bolus obstruction: urgent endoscopy (within hours)."); }
        if (g("eoe")) L.push("Eosinophilic oesophagitis: treat EoE (PPI, topical steroid, diet) before/alongside dilation.");
        if (g("lower")) L.push("Schatzki ring: dilation then long-term PPI" + (g("recur") ? "; repeat dilation." : "."));
        if (g("upper")) L.push("Upper web: " + (f < 30 ? "Plummer-Vinson pattern — iron replacement (often relieves dysphagia), dilation if persistent; " : "") + "endoscopic follow-up of symptoms (SCC risk).");
        if (f < 30) L.push("Iron deficiency (ferritin " + f + "): replace and investigate the cause" + (a >= 50 ? " (bidirectional endoscopy)." : "."));
        if (!L.length) L.push("No ring/web features entered: OGD with biopsies for dysphagia.");
        return L;
      });
    },
    dieulcalc(el, U) {
      build(el, U, "Dieulafoy tool", [["sbp", "Systolic BP (mmHg)", "e.g. 95"], ["hr", "Heart rate", "e.g. 115"], ["hb", "Haemoglobin (g/L)", "e.g. 80"]], [["ogdneg", "First OGD normal"], ["seen", "Pinpoint vessel/defect seen"], ["clipped", "Endoscopic combination therapy done"], ["rebleed", "Rebleeding after therapy"], ["anticoag", "On anticoagulant/antiplatelet"]], (v, g) => {
        const s = v("sbp"), hr = v("hr"), h = v("hb"), L = [];
        if (!n(s) || s < 30 || s > 250 || !n(hr) || hr < 20 || hr > 250 || !n(h) || h < 20 || h > 220) return null;
        const shock = s < 90 || hr > 120;
        L.push(shock ? "Shock: resuscitate, major haemorrhage protocol, IV PPI." : "Resuscitate; IV access, crossmatch.");
        if (h < 70) L.push("Transfuse (restrictive target 70–80 g/L; higher if cardiac disease).");
        if (g("anticoag")) L.push("Reverse/stop anticoagulant per protocol.");
        if (g("rebleed")) L.push("Rebleed: repeat endoscopic therapy once, or angiographic embolisation; surgical wedge resection if fails.");
        else if (g("seen") && !g("clipped")) L.push("Treat: adrenaline injection + clips or band ligation (combination better than single).");
        else if (g("ogdneg")) L.push("Normal first OGD with significant bleed: repeat OGD (inspect upper stomach) ± CT angiography.");
        return L;
      });
    },
    tbmacalc(el, U) {
      build(el, U, "Airway collapse tool", [["pct", "Expiratory airway narrowing on dynamic CT/bronchoscopy (%)", "e.g. 85"]], [["sympt", "Symptoms not explained by other lung disease"], ["copd", "COPD/asthma/GORD/obesity present"], ["cpap", "Failed CPAP + airway clearance"], ["stent", "Objective improvement on stent trial"], ["rp", "Relapsing polychondritis"]], (v, g) => {
        const p = v("pct"), L = [];
        if (!n(p) || p < 0 || p > 100) return null;
        const grade = p >= 91 ? "severe" : p >= 81 ? "moderate" : p >= 70 ? "mild" : p > 50 ? "borderline" : "normal";
        if (grade === "normal") { L.push("≤ 50%: within physiological range — look for another cause."); return L; }
        L.push("Collapse " + p + "% (" + grade + ")." + (g("sympt") ? "" : " Without matching symptoms this may be physiological."));
        if (g("copd")) L.push("Optimise comorbidities (COPD/asthma inhalers, PPI for GORD, weight loss).");
        if (g("rp")) L.push("Relapsing polychondritis: rheumatology, immunosuppression.");
        if (grade === "severe" && g("sympt") && g("cpap")) L.push(g("stent") ? "Stent trial improved: refer for tracheobronchoplasty (TBM vs EDAC technique)." : "Severe refractory: time-limited stent trial at airway centre.");
        else if (g("sympt")) L.push("Airway clearance, CPAP trial, treat infections.");
        return L;
      });
    }
  });
})();
