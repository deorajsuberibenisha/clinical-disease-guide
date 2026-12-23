/* N-231 calculators: ddimcalc, thrombocalc, ferricalc, ckcalc, lactcalc. Sources on each page: ADJUST-PE/YEARS/PEGeD; BSH/AAFP thrombocytosis; EASL haemochromatosis; CCJM/EFNS hyperCKemia; ACSQHC lactate. */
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
    ddimcalc(el, U) {
      build(el, U, "D-dimer threshold and decision", [["age", "Age (years)", "e.g. 72"], ["dd", "D-dimer (ng/mL FEU)", "e.g. 650"], ["wells", "Wells score for PE", "e.g. 2"]], [["yd", "YEARS: clinical signs of DVT"], ["yh", "YEARS: haemoptysis"], ["yp", "YEARS: PE is the most likely diagnosis"], ["preg", "Pregnant"], ["ddu", "Lab reports in DDU (not FEU)"]], (v, g) => {
        const a = v("age"), d0 = v("dd"), w = v("wells"), L = [];
        if (!n(a) || a < 12 || a > 110 || !n(d0) || d0 < 0 || d0 > 100000 || (n(w) && (w < 0 || w > 12.5))) return null;
        const d = g("ddu") ? d0 * 2 : d0; if (g("ddu")) L.push("DDU converted ×2 ≈ " + d + " ng/mL FEU (check your assay).");
        if (n(w) && w > 4) { L.push("Wells " + w + ": PE likely — do not rely on D-dimer; CTPA (start anticoagulation if delay)."); return L; }
        const yc = (g("yd") ? 1 : 0) + (g("yh") ? 1 : 0) + (g("yp") ? 1 : 0);
        const ageT = a >= 50 ? a * 10 : 500, yT = yc === 0 ? 1000 : 500;
        L.push("Thresholds: standard 500; age-adjusted " + ageT + "; YEARS (" + yc + " item" + (yc === 1 ? "" : "s") + ") " + yT + (g("preg") ? " (pregnancy-adapted YEARS)" : "") + ".");
        const thr = g("preg") ? yT : Math.max(ageT, yc === 0 ? 1000 : ageT);
        if (d < thr) L.push("D-dimer " + d + " < " + thr + ": PE excluded in non-high probability — no imaging; safety-net advice.");
        else L.push("D-dimer " + d + " ≥ " + thr + ": imaging needed (CTPA or V/Q; compression ultrasound if DVT signs).");
        if (d >= ageT && d < 1000 && yc === 0 && !g("preg")) L.push("Caution: below YEARS 1000 but above age-adjusted cut-off — some cohorts show higher VTE risk here; use clinical judgement.");
        return L;
      });
    },
    thrombocalc(el, U) {
      build(el, U, "High platelets: likely cause", [["plt", "Platelets (×10⁹/L)", "e.g. 620"], ["ferr", "Ferritin (µg/L) if known", "e.g. 10"], ["crp", "CRP (mg/L) if known", "e.g. 4"], ["wk", "Duration (weeks)", "e.g. 8"]], [["infl", "Current infection/inflammation/surgery"], ["splen", "Splenectomy/hyposplenism"], ["ca", "Weight loss, smoker, GI symptoms (cancer risk)"], ["thromb", "Thrombosis or bleeding"], ["spleen", "Splenomegaly or abnormal Hb/WBC"], ["jak", "JAK2/CALR/MPL positive"]], (v, g) => {
        const p = v("plt"), f = v("ferr"), c = v("crp"), w = v("wk"), L = [];
        if (!n(p) || p < 50 || p > 5000 || (n(f) && (f < 0 || f > 100000)) || (n(c) && (c < 0 || c > 600)) || (n(w) && (w < 0 || w > 520))) return null;
        if (p < 450) { L.push("Platelets " + p + ": not thrombocytosis."); return L; }
        const r = []; if (n(f) && f < 30) r.push("iron deficiency"); if ((n(c) && c > 10) || g("infl")) r.push("infection/inflammation"); if (g("splen")) r.push("hyposplenism");
        L.push("Platelets " + p + (p >= 1000 ? " — extreme." : "."));
        if (g("jak")) { L.push("Driver mutation positive: myeloproliferative neoplasm — haematology referral."); return L; }
        if (r.length) L.push("Likely reactive (" + r.join(", ") + "): treat cause and repeat FBC in 6–8 weeks.");
        else L.push("No reactive cause found: blood film; JAK2 V617F, then CALR/MPL; BCR-ABL.");
        if (g("ca")) L.push("Cancer risk features: investigate (CXR, GI/gynae assessment as indicated).");
        if (p >= 1000 || g("thromb") || g("spleen") || (!r.length && n(w) && w >= 6 && p >= 600)) L.push("Refer to haematology" + (p >= 1000 ? "; check von Willebrand factor before aspirin (acquired VWD)." : "."));
        return L;
      });
    },
    ferricalc(el, U) {
      build(el, U, "High ferritin: interpretation", [["ferr", "Ferritin (µg/L)", "e.g. 900"], ["tsat", "Transferrin saturation (%)", "e.g. 30"], ["alt", "ALT (U/L) if known", "e.g. 60"]], [["alc", "Alcohol > 14 units/week"], ["met", "Obesity / diabetes / fatty liver"], ["infl", "Infection/inflammation (CRP raised)"], ["trans", "Regular transfusions / thalassaemia"], ["fever", "Fever, cytopenias, splenomegaly"]], (v, g) => {
        const f = v("ferr"), t = v("tsat"), a = v("alt"), L = [];
        if (!n(f) || f < 0 || f > 200000 || (n(t) && (t < 0 || t > 100)) || (n(a) && (a < 0 || a > 10000))) return null;
        const hiF = f > 300;
        if (!hiF) { L.push("Ferritin " + f + ": not markedly raised."); return L; }
        if (f > 10000 || (f > 3000 && g("fever"))) L.push("Very high ferritin with fever/cytopenias: consider HLH, adult-onset Still's, severe infection — urgent assessment.");
        if (!n(t)) { L.push("Check fasting transferrin saturation next."); return L; }
        if (t >= 45) {
          L.push("TSAT " + t + "% (≥ 45%): possible iron overload.");
          L.push(g("trans") ? "Transfusional overload: liver/cardiac MRI, chelation per haematology." : "HFE genotype (C282Y/H63D); liver MRI if genotype non-diagnostic; refer hepatology/haematology.");
        } else {
          const c = []; if (g("alc")) c.push("alcohol"); if (g("met")) c.push("metabolic/MASLD"); if (g("infl")) c.push("inflammation");
          L.push("TSAT " + t + "% (normal): iron overload unlikely — " + (c.length ? "likely " + c.join(", ") + "." : "look for alcohol, MASLD, inflammation, CKD, malignancy."));
          L.push("Treat cause (alcohol reduction, weight loss); repeat in 3–6 months; do not venesect.");
        }
        if (f > 1000) L.push("Ferritin > 1000: assess liver fibrosis (FIB-4/elastography).");
        if (n(a) && a > 40) L.push("Raised ALT: liver disease work-up.");
        return L;
      });
    },
    ckcalc(el, U) {
      build(el, U, "Raised CK interpretation", [["ck", "CK (U/L)", "e.g. 900"], ["uln", "Upper limit of normal (U/L)", "e.g. 200"]], [["ex", "Strenuous exercise, injection, fall or seizure in last week"], ["statin", "On statin/fibrate"], ["weak", "Muscle weakness or pain"], ["urine", "Dark urine / AKI"], ["fam", "Family history of myopathy / young age"], ["thy", "Hypothyroid symptoms or high TSH"]], (v, g) => {
        const c = v("ck"), u = v("uln"), L = [];
        if (!n(c) || c < 0 || c > 1000000 || !n(u) || u < 20 || u > 2000) return null;
        const x = c / u; L.push("CK " + c + " = " + x.toFixed(1) + "× ULN.");
        if (x <= 1.5) { L.push("≤ 1.5× ULN: not significant hyperCKemia (consider ethnicity/sex-adjusted range)."); return L; }
        if (g("urine") || x >= 25 || (x >= 5 && g("weak") && c >= 5000)) L.push("Possible rhabdomyolysis: urinalysis for myoglobin, creatinine, K; IV fluids, monitor urine output.");
        if (g("statin")) L.push(x > 10 || g("weak") ? "Statin with CK > 10× ULN or weakness: stop statin; if CK persists, test anti-HMGCR." : "Statin, CK < 10× ULN, no weakness: may continue with monitoring; review dose.");
        if (g("ex")) L.push("Recent exertion/injury: repeat CK after 7 days without strenuous exercise.");
        if (g("thy")) L.push("Check TSH — hypothyroid myopathy is treatable.");
        L.push("Also check K, phosphate, creatinine, TSH.");
        if (g("weak") || x >= 3 || g("fam")) L.push("Persistent or symptomatic: EMG, myositis antibodies, MRI, genetic testing; biopsy if ≥ 3× ULN, myopathic EMG or age < 25 (EFNS).");
        return L;
      });
    },
    lactcalc(el, U) {
      build(el, U, "Lactate interpretation", [["lac", "Lactate (mmol/L)", "e.g. 3.2"], ["map", "MAP (mmHg)", "e.g. 62"], ["prev", "Previous lactate (mmol/L) if repeat", "e.g. 4.5"]], [["sep", "Suspected infection/sepsis"], ["vaso", "Needs vasopressors after fluids"], ["drug", "On adrenaline/salbutamol/metformin"], ["liver", "Liver failure"], ["abd", "Severe abdominal pain out of proportion"]], (v, g) => {
        const l = v("lac"), m = v("map"), p = v("prev"), L = [];
        if (!n(l) || l < 0 || l > 40 || (n(m) && (m < 10 || m > 200)) || (n(p) && (p < 0 || p > 40))) return null;
        L.push("Lactate " + l + " mmol/L: " + (l < 2 ? "normal (does not exclude sepsis)." : l < 4 ? "raised — clinician review, prompt treatment." : "≥ 4 — medical emergency."));
        if (g("sep") && l >= 4) L.push("Sepsis with lactate ≥ 4: 30 mL/kg crystalloid within 3 h, antibiotics within 1 h, cultures.");
        if (g("vaso") && l > 2) L.push("Vasopressors + lactate > 2: septic shock (Sepsis-3) — target MAP ≥ 65, ICU.");
        else if (n(m) && m < 65 && l > 2) L.push("MAP " + m + " with raised lactate: hypoperfusion — fluids, consider vasopressor.");
        if (n(p)) { const ch = (p - l) / p * 100; L.push("Change from " + p + ": " + (ch >= 0 ? "↓ " : "↑ ") + Math.abs(ch).toFixed(0) + "% — " + (ch >= 10 ? "improving." : "not clearing: reassess source control, perfusion, ischaemia.")); }
        else if (l >= 2) L.push("Re-measure within 2–4 h.");
        if (g("drug")) L.push("Type B contribution possible (β2-agonists/adrenaline, metformin).");
        if (g("liver")) L.push("Liver failure reduces clearance — interpret with caution.");
        if (g("abd")) L.push("Consider mesenteric ischaemia — CT angiography.");
        return L;
      });
    }
  });
})();
