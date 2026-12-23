/* N-234 calculators: eoscalc, lymphcalc, alpcalc, globcalc, erycalc. Sources on each page: BSH eosinophilia 2017; lymphocytosis reviews/iwCLL; NHS ALP pathways; SPEP review; BSH PV/erythrocytosis 2018. */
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
    eoscalc(el, U) {
      build(el, U, "Eosinophilia work-up", [["eos", "Eosinophils (×10⁹/L)", "e.g. 1.8"], ["mo", "Duration (months)", "e.g. 2"]], [["endemic", "From/travelled to helminth-endemic area"], ["drug", "New drug in last 8 weeks"], ["atopy", "Asthma/eczema/rhinitis"], ["organ", "Organ involvement (heart, lung, nerve, skin ulcer, thrombosis)"], ["steroid", "Steroids/immunosuppression planned"], ["blasts", "Blasts/abnormal cells on film or splenomegaly"]], (v, g) => {
        const e = v("eos"), m = v("mo"), L = [];
        if (!n(e) || e < 0 || e > 200 || (n(m) && (m < 0 || m > 240))) return null;
        if (e <= 0.5) { L.push("Eosinophils " + e + ": not raised (≤ 0.5)."); return L; }
        L.push("Eosinophils " + e + ": " + (e > 1.5 ? "hypereosinophilia (> 1.5)." : "mild eosinophilia (0.5–1.5)."));
        if (g("organ") || g("blasts") || e >= 5) L.push("URGENT: same-day haematology; consider high-dose corticosteroids (with ivermectin cover); troponin, echo, CXR.");
        if (g("endemic")) L.push("Stool microscopy × 3 (concentrated) + Strongyloides serology (± schistosoma); empirical albendazole/ivermectin if tests unavailable.");
        if (g("steroid")) L.push("Give ivermectin 200 µg/kg before/with steroids to prevent Strongyloides hyperinfection.");
        if (g("drug")) L.push("Possible drug cause: stop if feasible; check for DRESS (fever, rash, LFT/renal involvement).");
        if (g("atopy") && e <= 1.5 && !g("organ")) L.push("Mild eosinophilia with atopy: likely allergic — no further tests if well.");
        if (e > 1.5 && n(m) && m >= 3 && !g("organ")) L.push("Persistent unexplained HE ≥ 3 months: haematology (marrow, FIP1L1-PDGFRA, T-cell clonality).");
        L.push("Baseline: FBC/film, U&E, LFT, CXR, IgE; ANCA if asthma + vasculitic features (EGPA).");
        return L;
      });
    },
    lymphcalc(el, U) {
      build(el, U, "Lymphocytosis assessment", [["lym", "Lymphocytes (×10⁹/L)", "e.g. 6.5"], ["age", "Age (years)", "e.g. 68"], ["mo", "Duration (months)", "e.g. 4"]], [["viral", "Recent viral illness / atypical lymphocytes"], ["smear", "Smear cells or monomorphic lymphocytes on film"], ["nodes", "Lymphadenopathy or splenomegaly"], ["cyto", "Anaemia or thrombocytopenia"], ["bsym", "B symptoms (fever, sweats, weight loss)"]], (v, g) => {
        const l = v("lym"), a = v("age"), m = v("mo"), L = [];
        if (!n(l) || l < 0 || l > 1000 || !n(a) || a < 16 || a > 110 || (n(m) && (m < 0 || m > 240))) return null;
        if (l <= 4) { L.push("Lymphocytes " + l + ": within adult range (≤ 4)."); return L; }
        const thr = a >= 75 ? 4.0 : 4.4;
        if (g("cyto") || g("bsym") || l > 30) L.push("URGENT haematology referral: flow cytometry, LDH, DAT, imaging.");
        if (g("viral") && !g("smear") && !g("nodes") && l < 15) L.push("Likely reactive: EBV/CMV/HIV serology as indicated; repeat FBC and film in 4–6 weeks.");
        else if (g("smear") || g("nodes") || (n(m) && m >= 3 && l >= thr)) L.push("Flow cytometry (peripheral blood): clonal B ≥ 5 = CLL; < 5 without nodes = MBL.");
        else L.push("Repeat FBC and film in 4–6 weeks; flow cytometry if persistent ≥ " + thr + " ×10⁹/L.");
        if (g("nodes")) L.push("Nodes/spleen: if clonal non-CLL phenotype → CT, marrow (lymphoma).");
        return L;
      });
    },
    alpcalc(el, U) {
      build(el, U, "Raised ALP: source and tests", [["alp", "ALP (U/L)", "e.g. 260"], ["uln", "ALP upper limit (U/L)", "e.g. 130"], ["ggt", "GGT (U/L)", "e.g. 25"], ["gguln", "GGT upper limit (U/L)", "e.g. 50"]], [["preg", "Pregnant (3rd trimester)"], ["young", "Age < 18 (growing)"], ["bone", "Bone pain / fracture"], ["ibd", "Inflammatory bowel disease"], ["drug", "Cholestatic drug (co-amoxiclav, flucloxacillin, oestrogen)"], ["cancer", "Known cancer / weight loss"]], (v, g) => {
        const a = v("alp"), u = v("uln"), gg = v("ggt"), gu = v("gguln"), L = [];
        if (!n(a) || !n(u) || a < 0 || u <= 0 || a > 10000 || u > 1000 || !n(gg) || !n(gu) || gg < 0 || gu <= 0 || gg > 10000 || gu > 1000) return null;
        const x = a / u;
        if (x <= 1) { L.push("ALP " + a + ": not raised."); return L; }
        L.push("ALP " + x.toFixed(1) + "× ULN.");
        if (g("young")) L.push("Growth can raise ALP up to 3–5× adult range — compare with age-specific range.");
        if (gg > gu) {
          L.push("GGT raised: liver (cholestatic) source — ultrasound (dilated ducts → MRCP/ERCP), AMA" + (x > 1.5 ? " (ALP > 1.5× ULN)" : "") + ".");
          if (g("ibd")) L.push("IBD: MRCP for PSC.");
          if (g("drug")) L.push("Review/stop cholestatic drug; recheck 4–6 weeks.");
          if (g("cancer")) L.push("Consider liver metastases: imaging.");
        } else {
          L.push(g("preg") ? "GGT normal in pregnancy: placental ALP (physiological)." : "GGT normal: likely bone source — calcium, phosphate, 25-OH vitamin D, PTH, renal function, TSH.");
          if (g("bone") || x > 3) L.push("Bone pain or very high ALP: X-ray/isotope bone scan (Paget, metastases); PSA in men.");
        }
        if (x < 1.5 && !g("cancer") && !g("bone")) L.push("Mild and asymptomatic: repeat in 1–3 months.");
        return L;
      });
    },
    globcalc(el, U) {
      build(el, U, "Globulin interpretation", [["tp", "Total protein (g/L)", "e.g. 92"], ["alb", "Albumin (g/L)", "e.g. 36"]], [["band", "SPEP shows a narrow monoclonal band"], ["crab", "Hypercalcaemia, renal impairment, anaemia or bone pain"], ["visc", "Visual change, bleeding, neuro symptoms (hyperviscosity)"], ["inf", "Chronic infection risk (HIV, hepatitis, TB)"], ["recur", "Recurrent infections"]], (v, g) => {
        const t = v("tp"), a = v("alb"), L = [];
        if (!n(t) || !n(a) || t < 20 || t > 200 || a < 5 || a > 70 || a >= t) return null;
        const gl = t - a;
        L.push("Globulin " + gl + " g/L (normal ~20–35).");
        if (gl > 35 || t > 80) {
          if (g("band")) L.push("Monoclonal band: immunofixation + serum free light chains; FBC, calcium, creatinine, skeletal imaging.");
          else L.push("Raised globulin: request SPEP (polyclonal → infection, liver, autoimmune; monoclonal → IFE/FLC).");
          if (g("inf")) L.push("Screen HIV, hepatitis B/C, TB (common polyclonal causes).");
          if (a > 50) L.push("Albumin also high: consider dehydration (relative rise).");
        } else if (gl < 20) {
          L.push("Low globulin: check immunoglobulins (IgG/A/M), SPEP — CLL, myeloma immunoparesis, nephrotic/protein loss, rituximab, CVID.");
          if (g("recur")) L.push("Recurrent infections + low globulin: immunology referral (immunoglobulin replacement may be needed).");
        } else L.push("Globulin within range.");
        if (g("band") && g("crab")) L.push("Paraprotein + CRAB: URGENT myeloma pathway (haematology).");
        if (g("visc")) L.push("Hyperviscosity symptoms: urgent haematology (plasma exchange).");
        return L;
      });
    },
    erycalc(el, U) {
      build(el, U, "Erythrocytosis pathway", [["hct", "Haematocrit (e.g. 0.54)", "e.g. 0.54"], ["spo2", "SpO₂ at rest (%)", "e.g. 96"]], [["female", "Female"], ["jak2", "JAK2 V617F positive"], ["lowepo", "Serum EPO low"], ["smoke", "Smoker"], ["alt", "Lives above 2500 m"], ["osa", "Snoring/OSA/obesity or COPD"], ["testo", "Testosterone/anabolic steroids"], ["dehyd", "Dehydrated / on diuretics"], ["thromb", "Previous thrombosis or age > 60"], ["cyan", "Cyanotic congenital heart disease"]], (v, g) => {
        const h = v("hct"), s = v("spo2"), L = [];
        if (!n(h) || h < 0.2 || h > 0.85 || (n(s) && (s < 50 || s > 100))) return null;
        const thr = g("female") ? 0.48 : 0.52;
        if (h <= thr) { L.push("Hct " + h + " ≤ " + thr + ": below BSH investigation threshold."); return L; }
        L.push("Hct " + h + " > " + thr + ": erythrocytosis — confirm on repeat.");
        if (g("dehyd")) L.push("Dehydration/diuretics: rehydrate and repeat (relative erythrocytosis).");
        if (g("jak2")) {
          L.push("JAK2+: polycythaemia vera — venesect to Hct < 0.45, aspirin 75–100 mg, CV risk control.");
          if (g("thromb")) L.push("High-risk PV (age > 60 or thrombosis): cytoreduction (hydroxycarbamide).");
        } else {
          if (g("lowepo")) L.push("JAK2 V617F negative with low EPO: JAK2 exon 12, haematology referral.");
          const causes = [];
          if (g("smoke")) causes.push("smoking (check COHb; stop)");
          if (g("alt")) causes.push("high altitude");
          if (g("osa")) causes.push("OSA/COPD (sleep study, CPAP)");
          if (n(s) && s < 92) causes.push("hypoxaemia (SpO₂ " + s + "%)");
          if (g("testo")) causes.push("testosterone (reduce/stop)");
          if (g("cyan")) causes.push("cyanotic heart disease");
          L.push(causes.length ? "Likely secondary: " + causes.join(", ") + "." : "No obvious cause: JAK2, EPO, abdominal ultrasound (renal/hepatic tumour), ferritin.");
          if (g("cyan")) L.push("Cyanotic CHD: venesect only for hyperviscosity symptoms (Hct > 0.65); avoid iron deficiency.");
          else if (h > 0.56) L.push("Hct > 0.56 in secondary erythrocytosis: consider venesection (individualised).");
        }
        return L;
      });
    }
  });
})();
