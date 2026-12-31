/* N-372 calculators: hbvrcalc, liscalc, iahcalc, gcwcalc, hnscalc. Sources on each page (AGA HBVr 2025, LIS reviews, IAH reviews, ESE/ES 2024, AASK/APOL1 reviews). */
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
    hbvrcalc(el, U) {
      build(el, U, "HBV reactivation risk before immunosuppression", [["dna", "HBV DNA (IU/mL; 0 if undetectable/not done)", "e.g. 0"]], [["hbsag", "HBsAg positive"], ["core", "Anti-HBc positive"], ["ritux", "Anti-CD20 (rituximab/obinutuzumab) or stem-cell transplant"], ["anthra", "Anthracycline, anti-TNF, anti-IL-6 or high-dose steroid (≥ 20 mg pred ≥ 4 weeks)"], ["mod", "Other biologic, tyrosine kinase inhibitor, moderate-dose steroid"], ["low", "Methotrexate, azathioprine or low-dose/short steroid only"]], (v, g) => {
        const d = v("dna"), L = [];
        if (!n(d) || d < 0 || d > 1e12) return null;
        if (!g("hbsag") && !g("core")) { L.push("HBsAg and anti-HBc negative: no reactivation risk — vaccinate if anti-HBs negative."); return L; }
        let tier;
        if (g("hbsag")) tier = (g("ritux") || g("anthra")) ? "high" : (g("mod") ? "high" : (g("low") ? "moderate" : "moderate"));
        else tier = g("ritux") ? "high" : (g("anthra") || g("mod")) ? "moderate" : "low";
        L.push((g("hbsag") ? "HBsAg positive" : "HBsAg negative / anti-HBc positive") + ": " + tier + " risk of reactivation.");
        if (g("hbsag") && d > 2000) L.push("HBV DNA " + d + " IU/mL: treat as chronic hepatitis B (long-term antiviral) — hepatology.");
        if (tier === "high") L.push("Start entecavir 0.5 mg or tenofovir daily before/with first dose; continue ≥ 6 months after (≥ 12 months after anti-CD20).");
        else if (tier === "moderate") L.push("Prophylaxis preferred (entecavir/tenofovir), or monitor ALT + HBV DNA every 1–3 months with rapid treatment.");
        else L.push("Monitor ALT (± HBV DNA) every 1–3 months; treat promptly if DNA rises.");
        return L;
      });
    },
    liscalc(el, U) {
      build(el, U, "Locked-in vs coma bedside check", [["gcs", "GCS (as scored)", "e.g. 4"], ["hrs", "Hours since onset", "e.g. 3"]], [["vert", "Looks up or down on command"], ["blink", "Blinks on command (e.g. twice = yes)"], ["horiz", "Horizontal eye movements present"], ["quad", "Quadriplegia, no speech"], ["breath", "Breathing difficulty or poor cough"], ["na", "Recent rapid correction of low sodium"]], (v, g) => {
        const s = v("gcs"), h = v("hrs"), L = [];
        if (!n(s) || s < 3 || s > 15 || !n(h) || h < 0 || h > 100000) return null;
        const aware = g("vert") || g("blink");
        if (aware && g("quad")) {
          L.push("Follows eye commands with quadriplegia: locked-in syndrome likely — GCS " + s + " underestimates awareness.");
          L.push("Set a yes/no code (look up = yes); speak to the patient directly; explain everything.");
          if (h <= 24) L.push("Within 24 h: urgent CT angiography — basilar occlusion; thrombolysis/thrombectomy per stroke protocol.");
          if (g("na")) L.push("Consider osmotic demyelination (central pontine myelinolysis) — MRI.");
          if (g("horiz")) L.push("Horizontal movements preserved: incomplete form — better prognosis.");
        } else if (aware) L.push("Responds with eyes but not quadriplegic: incomplete/other brainstem syndrome — neurological review.");
        else L.push("No eye responses to command: assess as coma (or total locked-in) — EEG, MRI, repeat testing.");
        if (g("breath")) L.push("Airway risk: ICU review, aspiration precautions, consider tracheostomy.");
        L.push("Eye lubrication, pressure care, DVT prophylaxis, swallow assessment, mood screening.");
        return L;
      });
    },
    iahcalc(el, U) {
      build(el, U, "Hypoglycaemia awareness (Gold score)", [["gold", "Gold score: 'Do you know when your hypos are starting?' 1 = always … 7 = never", "e.g. 5"], ["sev", "Severe hypos (needed help) in past year", "e.g. 1"]], [["cgm", "Has CGM/flash monitor"], ["sulf", "On a sulfonylurea"], ["drive", "Drives"], ["alc", "Regular alcohol"], ["night", "Night-time hypos"]], (v, g) => {
        const s = v("gold"), k = v("sev"), L = [];
        if (!n(s) || s < 1 || s > 7 || !Number.isInteger(s) || !n(k) || k < 0 || k > 365) return null;
        if (s >= 4) {
          L.push("Gold " + s + ": impaired awareness of hypoglycaemia.");
          L.push("Strict avoidance of all glucose < 4 mmol/L for 2–3 weeks: raise targets, reduce insulin, more checks (bedtime, before driving).");
          L.push(g("cgm") ? "Turn on CGM low-glucose alerts (e.g. 4.5–5 mmol/L)." : "Offer CGM with alarms if available.");
          if (g("sulf")) L.push("Stop/replace the sulfonylurea.");
        } else L.push("Gold " + s + ": awareness intact — review yearly.");
        if (k >= 1) L.push(k + " severe hypo(s): review insulin regimen, structured education, glucagon kit for family.");
        if (g("night")) L.push("Night hypos: reduce basal/evening insulin; bedtime snack if NPH.");
        if (g("alc")) L.push("Alcohol: eat carbohydrate, check before bed, avoid binge drinking.");
        if (g("drive") && (s >= 4 || k >= 1)) L.push("Driving: check glucose before and every 2 h; do not drive until awareness restored (follow local licensing rules).");
        return L;
      });
    },
    gcwcalc(el, U) {
      build(el, U, "Steroid taper and adrenal risk", [["dose", "Current prednisolone dose (mg/day)", "e.g. 15"], ["wks", "Total duration (weeks)", "e.g. 12"], ["cort", "8–9 am cortisol before dose (nmol/L; 0 if not done)", "e.g. 0"]], [["ctrl", "Underlying disease controlled"], ["unwell", "Vomiting, hypotension or collapse now"], ["wd", "Aches, fatigue, low mood during taper"], ["ill", "Intercurrent illness or surgery planned"]], (v, g) => {
        const d = v("dose"), w = v("wks"), c = v("cort"), L = [];
        if (!n(d) || d < 0 || d > 200 || !n(w) || w < 0 || w > 2600 || !n(c) || c < 0 || c > 3000) return null;
        if (g("unwell")) L.push("Possible adrenal crisis: hydrocortisone 100 mg IV/IM now, IV fluids, check glucose/U&E.");
        const risk = w >= 4 && d > 5 || w >= 12;
        L.push(risk ? "Adrenal suppression possible (≥ 3–4 weeks above ~5 mg prednisolone): taper, do not stop abruptly." : "Short course (< 3–4 weeks): can usually stop without taper.");
        if (risk && !g("ctrl")) L.push("Taper only once the disease is controlled.");
        else if (risk) {
          if (d > 20) L.push("Reduce by 5–10 mg every 1–2 weeks to 20 mg, then 2.5–5 mg every 1–2 weeks to 5 mg.");
          else if (d > 5) L.push("Reduce by 2.5 mg every 1–2 weeks to 5 mg.");
          else L.push("At physiological dose: reduce by 1 mg every 2–4 weeks (or switch to hydrocortisone 15–20 mg/day).");
        }
        if (c > 0) L.push(c >= 350 ? "Cortisol " + c + ": adrenal recovery likely — can stop." : c >= 150 ? "Cortisol " + c + ": partial recovery — continue slow taper, repeat or Synacthen." : "Cortisol " + c + ": adrenal insufficiency likely — continue physiological replacement; endocrinology.");
        if (g("wd")) L.push("Withdrawal syndrome: return to last tolerated dose and slow the taper.");
        if (g("ill") || risk) L.push("Sick-day rules: double dose with fever/illness; IM hydrocortisone if vomiting; stress dose for surgery; steroid card.");
        return L;
      });
    },
    hnscalc(el, U) {
      build(el, U, "Hypertensive kidney disease check", [["egfr", "eGFR (mL/min/1.73m²)", "e.g. 45"], ["acr", "Urine ACR (mg/g)", "e.g. 20"], ["sbp", "Systolic BP (mmHg)", "e.g. 150"]], [["blood", "Haematuria or red cell casts"], ["asym", "Kidney size asymmetry on ultrasound"], ["dm", "Diabetes"], ["fast", "eGFR fall > 5 per year or sudden rise in creatinine"], ["papill", "Papilloedema/retinal haemorrhages or BP > 180/120 with symptoms"]], (v, g) => {
        const e = v("egfr"), a = v("acr"), s = v("sbp"), L = [];
        if (!n(e) || e < 1 || e > 200 || !n(a) || a < 0 || a > 50000 || !n(s) || s < 60 || s > 300) return null;
        if (g("papill")) L.push("Malignant/emergency hypertension: admit, controlled BP lowering, check for TMA.");
        const stage = e >= 90 ? "G1" : e >= 60 ? "G2" : e >= 45 ? "G3a" : e >= 30 ? "G3b" : e >= 15 ? "G4" : "G5";
        const ast = a < 30 ? "A1" : a <= 300 ? "A2" : "A3";
        L.push("CKD " + stage + ast + " (eGFR " + e + ", ACR " + a + ").");
        if (g("blood") || a > 300 || g("asym") || g("fast")) L.push("Atypical for hypertensive nephrosclerosis (" + [g("blood") ? "haematuria" : "", a > 300 ? "heavy albuminuria" : "", g("asym") ? "asymmetry" : "", g("fast") ? "rapid decline" : ""].filter(Boolean).join(", ") + "): nephrology — GN, renovascular disease, biopsy.");
        if (g("dm")) L.push("Diabetes: diabetic kidney disease more likely.");
        L.push("BP " + s + ": target systolic < 120 if tolerated (KDIGO) or < 130/80" + (s >= 130 ? " — intensify treatment." : " — at target."));
        if (a >= 30) L.push("Albuminuria: ACE inhibitor or ARB to maximum tolerated dose (check K and creatinine in 1–2 weeks).");
        if (e >= 20) L.push("Add SGLT2 inhibitor (e.g. dapagliflozin 10 mg)."); 
        L.push("Statin; salt < 5 g/day; avoid NSAIDs." + (e < 30 ? " eGFR < 30: refer to nephrology." : ""));
        return L;
      });
    }
  });
})();
