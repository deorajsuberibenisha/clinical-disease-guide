/* N-256 calculators: ctephcalc, pftcalc, dbcalc, asbestoscalc, bddcalc. Sources on each page (ESC/ERS 2022 PH, ERS/ATS 2022 PFT, DB reviews, ATS asbestos, NICE CG31). */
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
    ctephcalc(el, U) {
      build(el, U, "CTEPH assessment", [["months", "Months since PE (0 if no known PE)", "e.g. 4"], ["trv", "Peak TR velocity on echo (m/s)", "e.g. 3.2"], ["mpap", "mPAP on RHC (mmHg, optional)", "e.g. 35"], ["pvr", "PVR (Wood units, optional)", "e.g. 4"]], [["dysp", "Persistent/new breathlessness"], ["vq", "Mismatched perfusion defects on V/Q"], ["ctpa", "Chronic clot on CTPA/angiography (webs, bands)"], ["aps", "Antiphospholipid syndrome"], ["prox", "Proximal (surgically accessible) disease"], ["risk", "Recurrent/unprovoked PE, splenectomy, shunt or pacemaker infection"]], (v, g) => {
        const m = v("months"), t = v("trv"), mp = v("mpap"), pv = v("pvr"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(t) || t < 0.5 || t > 7 || (n(mp) && (mp < 5 || mp > 120)) || (n(pv) && (pv < 0 || pv > 40))) return null;
        const echo = t > 3.4 ? "high" : t > 2.8 ? "intermediate" : "low";
        L.push("Echo PH probability: " + echo + " (TRV " + t + " m/s).");
        if (m > 0 && m < 3) L.push("< 3 months after PE: continue therapeutic anticoagulation; reassess at 3 months (defects may resolve).");
        if (g("dysp") && !g("vq")) L.push("Next: V/Q scan (normal scan excludes CTEPH).");
        if (g("vq") && g("ctpa")) {
          const ph = n(mp) && mp > 20 && (!n(pv) || pv > 2);
          L.push(ph ? "CTEPH confirmed (mPAP " + mp + (n(pv) ? ", PVR " + pv : "") + ")." : n(mp) ? "Chronic thromboembolic disease WITHOUT resting PH (CTEPD)." : "Chronic clot present — right heart catheterisation to confirm PH.");
          L.push(g("prox") ? "Refer CTEPH centre: pulmonary endarterectomy (potentially curative)." : "Refer CTEPH centre: balloon pulmonary angioplasty ± riociguat if inoperable.");
        }
        if (g("risk")) L.push("Risk factors present — lower threshold to investigate.");
        L.push("Lifelong therapeutic anticoagulation" + (g("aps") ? " — WARFARIN (avoid DOAC in APS)." : " (DOAC or warfarin)."));
        return L;
      });
    },
    pftcalc(el, U) {
      build(el, U, "Lung function pattern (z-scores)", [["ratio", "FEV₁/FVC z-score", "e.g. -0.5"], ["tlc", "TLC z-score", "e.g. -2.4"], ["dlco", "DLCO z-score (Hb-corrected)", "e.g. -2.8"], ["kco", "KCO (% predicted)", "e.g. 115"]], [["supine", "VC falls > 20% supine"], ["obese", "BMI ≥ 35"]], (v, g) => {
        const r = v("ratio"), t = v("tlc"), d = v("dlco"), k = v("kco"), L = [];
        if (!n(r) || r < -10 || r > 6 || !n(t) || t < -10 || t > 8 || !n(d) || d < -10 || d > 8 || !n(k) || k < 10 || k > 250) return null;
        const LLN = -1.645, obs = r < LLN, res = t < LLN, dl = d < LLN;
        const sev = z => z >= -2.5 ? "mild" : z >= -4 ? "moderate" : "severe";
        L.push(obs && res ? "MIXED obstructive + restrictive defect." : obs ? "OBSTRUCTION (ratio z " + r + ")" + (t > 1.645 ? " with hyperinflation." : ".") : res ? "RESTRICTION (TLC z " + t + ", " + sev(t) + ")." : "No obstruction or restriction.");
        if (dl) {
          L.push("Gas transfer reduced (DLCO z " + d + ", " + sev(d) + ").");
          if (res && k < 80) L.push("Low volumes + low KCO: parenchymal disease (ILD) likely — HRCT.");
          else if (res) L.push("Low volumes with preserved/high KCO (" + k + "%): extraparenchymal restriction — chest wall, obesity, neuromuscular weakness, pleural disease.");
          else if (obs) L.push("Obstruction + low DLCO: emphysema likely.");
          else L.push("Isolated low DLCO with normal volumes: pulmonary vascular disease (PE/CTEPH/PAH), anaemia (check correction), early ILD — echo, V/Q, HRCT.");
        } else if (d > 1.645) L.push("High DLCO: asthma, obesity, polycythaemia, alveolar haemorrhage or shunt.");
        else if (obs) L.push("Obstruction with normal DLCO: favours asthma over emphysema.");
        if (g("supine")) L.push("Supine VC fall > 20%: diaphragm weakness — MIP/SNIP, consider NIV assessment.");
        if (g("obese") && res && !dl) L.push("Obesity may explain mild restriction with high KCO.");
        return L;
      });
    },
    dbcalc(el, U) {
      build(el, U, "Dysfunctional breathing", [["nij", "Nijmegen questionnaire score (0–64)", "e.g. 28"], ["bht", "Breath-hold time (s)", "e.g. 15"], ["spo2", "SpO₂ at rest (%)", "e.g. 98"]], [["sigh", "Frequent sighing / can't get a satisfying breath"], ["tingle", "Perioral/finger tingling, light-headedness"], ["normal", "Normal ECG, spirometry and chest X-ray"], ["acid", "Glucose high / ketones / low bicarbonate"], ["pe", "Pleuritic pain, tachycardia, leg swelling or PE risk"], ["asthma", "Has asthma"]], (v, g) => {
        const nj = v("nij"), b = v("bht"), s = v("spo2"), L = [];
        if (!n(nj) || nj < 0 || nj > 64 || !n(b) || b < 0 || b > 300 || !n(s) || s < 50 || s > 100) return null;
        if (g("acid")) { L.push("METABOLIC ACIDOSIS features: compensatory hyperventilation (DKA, sepsis, salicylate) — NOT dysfunctional breathing. VBG, glucose, ketones urgently."); return L; }
        if (s < 94) L.push("SpO₂ " + s + "%: hypoxaemia — organic cause until proven otherwise.");
        if (g("pe")) L.push("PE features: assess with Wells/D-dimer/CTPA before attributing to DB.");
        const feat = (nj > 23 ? 1 : 0) + (b < 20 ? 1 : 0) + (g("sigh") ? 1 : 0) + (g("tingle") ? 1 : 0);
        L.push("Nijmegen " + nj + (nj > 23 ? " (suggestive)" : " (not suggestive)") + "; breath-hold " + b + " s.");
        if (s >= 94 && !g("pe")) L.push(feat >= 3 && g("normal") ? "Dysfunctional breathing likely: explain, refer for breathing retraining (physiotherapy); treat anxiety/panic if present." : feat >= 2 ? "Possible DB — complete basic tests (ECG, spirometry, CXR) first." : "DB unlikely — continue investigating breathlessness.");
        if (g("asthma")) L.push("Asthma: confirm control objectively (spirometry/FeNO) before escalating inhalers.");
        L.push("Never use paper-bag rebreathing.");
        return L;
      });
    },
    asbestoscalc(el, U) {
      build(el, U, "Asbestos-related disease", [["years", "Years since first exposure", "e.g. 30"], ["pk", "Smoking pack-years", "e.g. 20"]], [["plaque", "Pleural plaques (calcified, discrete)"], ["eff", "Pleural effusion"], ["dpt", "Diffuse pleural thickening"], ["fib", "Lower-zone fibrosis on HRCT"], ["mass", "Lung mass/nodule or nodular pleural thickening"], ["pain", "Chest wall pain / weight loss"]], (v, g) => {
        const y = v("years"), p = v("pk"), L = [];
        if (!n(y) || y < 0 || y > 90 || !n(p) || p < 0 || p > 300) return null;
        if (g("mass") || (g("eff") && g("pain"))) L.push("MALIGNANCY concern: urgent CT, pleural biopsy/thoracoscopy — mesothelioma or lung cancer.");
        else if (g("eff")) L.push("Effusion: benign asbestos effusion is a diagnosis of exclusion — pleural fluid cytology and biopsy to exclude mesothelioma.");
        if (g("fib")) L.push("Asbestosis likely (fibrosis + significant exposure" + (y < 15 ? "; latency short — consider other ILD" : "") + "): full PFTs, MDT; supportive care; antifibrotic if progressive.");
        if (g("dpt")) L.push("Diffuse pleural thickening: may cause restriction — PFTs.");
        if (g("plaque") && !g("fib") && !g("eff") && !g("mass")) L.push("Pleural plaques only: marker of exposure, not premalignant — reassure.");
        if (p > 0) L.push("Smoker (" + p + " pack-years): asbestos and smoking multiply lung cancer risk — stop smoking; check lung cancer screening eligibility.");
        L.push("Document occupational history; advise on compensation schemes where available.");
        return L;
      });
    },
    bddcalc(el, U) {
      build(el, U, "Body dysmorphic disorder screen", [["hours", "Hours per day thinking about appearance", "e.g. 2"], ["age", "Age (years)", "e.g. 22"]], [["worry", "Very worried about how a body part looks"], ["pre", "Preoccupied — hard to stop thinking about it"], ["distress", "Causes marked distress"], ["impair", "Interferes with work, school or social life"], ["checks", "Checking, camouflaging, grooming, picking, reassurance seeking"], ["cosm", "Seeking cosmetic/dermatological treatment repeatedly"], ["muscle", "Feels not muscular enough / uses steroids"], ["sui", "Thoughts of suicide or self-harm"]], (v, g) => {
        const h = v("hours"), a = v("age"), L = [];
        if (!n(h) || h < 0 || h > 24 || !n(a) || a < 8 || a > 100) return null;
        if (g("sui")) L.push("SUICIDE RISK: full risk assessment now; safety plan; urgent mental health referral if high risk.");
        const pos = g("worry") && g("pre") && (g("distress") || g("impair") || h >= 1);
        L.push(pos ? "BDDQ-style screen POSITIVE (" + h + " h/day): likely body dysmorphic disorder — confirm with clinical interview." : "Screen negative — monitor if concerns persist.");
        if (pos && g("muscle")) L.push("Muscle dysmorphia subtype — ask about anabolic steroids and harm reduction.");
        if (pos) L.push("Treatment: BDD-specific CBT with exposure and response prevention; SSRI (fluoxetine/sertraline/escitalopram, often higher dose, ≥ 12 weeks) — combine if moderate–severe.");
        if (pos && g("cosm")) L.push("Advise against cosmetic procedures: rarely help and often worsen BDD.");
        if (a < 18) L.push("Under 18: involve family; CAMHS referral.");
        return L;
      });
    }
  });
})();
