/* N-366 calculators: clozcalc, ghbcalc, hallucalc, n2ocalc, scracalc. Sources on each page (FDA clozapine label/REMS, Austin GHB and SCRA guidelines, MSD hallucinogens, ABN N2O guidance). */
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
    clozcalc(el, U) {
      build(el, U, "Clozapine monitoring check", [["anc", "ANC / neutrophils (×10⁹/L)", "e.g. 2.5"], ["wk", "Weeks since starting", "e.g. 3"], ["hrs", "Hours since last dose", "e.g. 12"]], [["ben", "Benign ethnic neutropenia (documented)"], ["fever", "Fever, chest pain or tachycardia > 120"], ["trop", "Troponin raised or CRP > 100"], ["bowel", "No bowel opening ≥ 3 days / abdominal pain"], ["smoke", "Recently stopped smoking"]], (v, g) => {
        const a = v("anc"), w = v("wk"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 50 || !n(w) || w < 0 || w > 2000 || !n(h) || h < 0 || h > 2000) return null;
        const lo = g("ben") ? 1.0 : 1.5, crit = g("ben") ? 0.5 : 1.0;
        if (a < crit - 0.5) L.push("ANC " + a + ": severe neutropenia — stop clozapine, daily FBC, haematology, treat any fever as neutropenic sepsis.");
        else if (a < crit) L.push("ANC " + a + ": moderate neutropenia — interrupt clozapine, daily FBC; specialist advice.");
        else if (a < lo) L.push("ANC " + a + ": mild neutropenia — continue with FBC three times weekly until recovered.");
        else L.push("ANC " + a + ": normal range" + (g("ben") ? " (BEN thresholds)." : "."));
        L.push("Monitoring: " + (w < 18 ? "weekly FBC (week " + w + " of 18)" : w < 52 ? "FBC every 2 weeks" : "FBC monthly") + (w <= 4 ? "; troponin + CRP weekly (myocarditis window)." : "."));
        if (g("fever") || g("trop")) L.push("Possible myocarditis: urgent troponin, CRP, ECG, echo; stop clozapine if confirmed.");
        if (g("bowel")) L.push("Constipation risk: review today — laxatives; examine for ileus; surgical review if pain/vomiting.");
        if (g("smoke")) L.push("Stopping smoking can raise clozapine levels ~50%: check level, reduce dose if toxic.");
        if (h > 48) L.push("> 48 h missed: re-titrate from 12.5 mg; do not restart at previous dose.");
        return L;
      });
    },
    ghbcalc(el, U) {
      build(el, U, "GHB: intoxication or withdrawal", [["gcs", "GCS", "e.g. 8"], ["hr", "Heart rate", "e.g. 55"], ["hrs", "Hours since last use", "e.g. 2"]], [["daily", "Regular daily/round-the-clock user"], ["coing", "Alcohol or other sedatives taken too"], ["agit", "Agitation, tremor, hallucinations"], ["vomit", "Vomiting with reduced consciousness"]], (v, g) => {
        const c = v("gcs"), r = v("hr"), h = v("hrs"), L = [];
        if (!n(c) || c < 3 || c > 15 || !n(r) || r < 10 || r > 250 || !n(h) || h < 0 || h > 500) return null;
        if (c <= 8) L.push("GCS " + c + ": airway at risk — recovery position, suction, continuous monitoring; intubate if airway cannot be maintained" + (g("vomit") ? " (vomiting — high aspiration risk)." : "."));
        else if (c < 15) L.push("GCS " + c + ": observe closely; expect abrupt awakening within hours.");
        else L.push("GCS 15: observe" + (h < 6 ? " until ≥ 6 h from use." : "."));
        if (r < 50) L.push("Bradycardia " + r + ": atropine if hypotensive.");
        if (g("coing")) L.push("Co-ingestion: longer, deeper coma; consider other antidotes (naloxone for opioids).");
        if (g("daily") && (g("agit") || h >= 1)) L.push("Dependent user: withdrawal may start 1–6 h after last dose — early diazepam loading + baclofen; ICU if delirium; avoid antipsychotics.");
        L.push("No flumazenil.");
        return L;
      });
    },
    hallucalc(el, U) {
      build(el, U, "Hallucinogen/dissociative assessment", [["temp", "Temperature (°C)", "e.g. 37.4"], ["hr", "Heart rate", "e.g. 110"]], [["agit", "Severe agitation/distress"], ["seiz", "Seizure"], ["nbome", "Blotter 'LSD' with stimulant features (possible NBOMe)"], ["keta", "Regular ketamine use"], ["lut", "Urinary frequency, pain or haematuria"]], (v, g) => {
        const t = v("temp"), r = v("hr"), L = [];
        if (!n(t) || t < 30 || t > 44 || !n(r) || r < 20 || r > 250) return null;
        if (t >= 39 || g("seiz") || r >= 140) L.push("High-risk features (" + [t >= 39 ? "T " + t : "", r >= 140 ? "HR " + r : "", g("seiz") ? "seizure" : ""].filter(Boolean).join(", ") + "): resus area, IV benzodiazepines, active cooling, CK, U&E, ECG.");
        else L.push("Vitals acceptable: quiet low-stimulus room, reassurance, observe until lucid.");
        if (g("agit")) L.push("Agitation: diazepam/lorazepam; avoid physical restraint where possible.");
        if (g("nbome")) L.push("Possible NBOMe: higher risk of seizures, hyperthermia — admit and monitor.");
        if (g("keta") || g("lut")) L.push("Ketamine uropathy screen: urinalysis, U&E, renal ultrasound; stop ketamine; urology if symptoms persist.");
        return L;
      });
    },
    n2ocalc(el, U) {
      build(el, U, "Nitrous oxide harm assessment", [["cyl", "Cylinders/canisters per week (large ~ 600 g = 75 small)", "e.g. 2"], ["b12", "Serum B12 (ng/L)", "e.g. 300"]], [["para", "Paraesthesia/numbness"], ["atax", "Unsteady gait / falls"], ["weak", "Leg weakness"], ["mma", "Raised MMA or homocysteine"], ["clot", "Leg swelling / chest pain / breathlessness"]], (v, g) => {
        const c = v("cyl"), b = v("b12"), L = [];
        if (!n(c) || c < 0 || c > 1000 || !n(b) || b < 0 || b > 5000) return null;
        const neuro = g("para") || g("atax") || g("weak");
        if (neuro || g("mma")) L.push("Likely functional B12 deficiency" + (b >= 200 ? " despite normal serum B12 (" + b + ")" : "") + ": stop N2O, hydroxocobalamin 1 mg IM promptly (specialist regimen), MRI spine, neurology.");
        else L.push("No neurological features: advise stopping; check B12, MMA, homocysteine" + (c >= 1 ? " given heavy use." : "."));
        if (g("weak")) L.push("Weakness: urgent assessment — myelopathy; physiotherapy/rehab.");
        if (g("clot")) L.push("Possible VTE (hyperhomocysteinaemia): Doppler/CTPA.");
        L.push("Offer substance-use support; give folate only after B12 started.");
        return L;
      });
    },
    scracalc(el, U) {
      build(el, U, "Synthetic cannabinoid disposition", [["temp", "Temperature (°C)", "e.g. 37.8"], ["hr", "Heart rate", "e.g. 120"], ["cr", "Creatinine rise from baseline (%)", "e.g. 10"]], [["seiz", "Seizure"], ["agit", "Severe agitation"], ["cp", "Chest pain / ECG changes"], ["ck", "CK > 1000"], ["neuro", "Focal neurology"]], (v, g) => {
        const t = v("temp"), r = v("hr"), c = v("cr"), L = [];
        if (!n(t) || t < 30 || t > 44 || !n(r) || r < 20 || r > 250 || !n(c) || c < -50 || c > 2000) return null;
        const admit = t >= 38.5 || r >= 120 || c >= 50 || g("seiz") || g("cp") || g("ck") || g("neuro");
        if (g("agit") || g("seiz")) L.push("Sedation: diazepam 5 mg IV, repeat every 5 min as needed; droperidol if refractory agitation.");
        if (g("neuro")) L.push("Focal neurology: CT/CT angiography — stroke.");
        if (g("cp")) L.push("Chest pain: serial ECG, troponin — MI.");
        L.push(admit ? "Admit for monitoring (renal, cardiac, rhabdomyolysis); IV fluids; ICU if ongoing seizures or airway risk." : "Observe 4–6 h; discharge if vitals normal and creatinine stable; recheck U&E if any rise.");
        return L;
      });
    }
  });
})();
