/* Calculators for batch N-189 (23 Dec 2026): mncalc, mcdcalc, fsgscheck, dkdcalc, ckdanaemiacalc.
   Sources as named on each page: KDIGO 2021 glomerular diseases; KDIGO 2022 diabetes in CKD + ADA consensus;
   KDIGO 2026 anaemia in CKD. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    mncalc(el, U) {
      build(el, U, "Membranous nephropathy risk (KDIGO 2021 style)", [["egfr", "eGFR (mL/min/1.73m²)", "e.g. 75"], ["prot", "Proteinuria (g/day)", "e.g. 6"], ["alb", "Serum albumin (g/L)", "e.g. 22"], ["pla2r", "Anti-PLA2R (RU/mL)", "e.g. 120"]],
        [["fall", "eGFR falling (not due to other cause)"], ["sec", "Secondary cause not yet excluded (HBV, SLE, cancer, drugs)"], ["bleed", "High bleeding risk"]],
        (v, g) => {
          const e = v("egfr"), p = v("prot"), a = v("alb"), r = v("pla2r"), L = [];
          if ((!isNaN(e) && (e < 2 || e > 200)) || (!isNaN(p) && (p < 0 || p > 40)) || (!isNaN(a) && (a < 5 || a > 60)) || (!isNaN(r) && (r < 0 || r > 5000))) return null;
          if (isNaN(e) && isNaN(p)) return ["Enter eGFR and proteinuria."];
          if (g("sec")) L.push("Exclude secondary causes first (HBV, SLE, malignancy, drugs).");
          let risk = "low";
          if (g("fall") || (!isNaN(e) && e < 60 && !isNaN(p) && p > 8)) risk = "very high";
          else if ((!isNaN(a) && a < 25) || (!isNaN(r) && r > 50) || (!isNaN(e) && e < 60) || (!isNaN(p) && p > 8)) risk = "high";
          else if (!isNaN(p) && p > 3.5) risk = "moderate";
          L.push(`Estimated risk of progression: <b>${risk}</b>.`);
          L.push(risk === "low" ? "Supportive care (ACEi/ARB, diuretic, statin); observe ~6 months." : risk === "moderate" ? "Rituximab or CNI ± rituximab; or observe briefly if proteinuria falling." : risk === "high" ? "Rituximab or cyclophosphamide + steroids (or CNI + rituximab)." : "Cyclophosphamide + steroids; nephrology urgently.");
          if (!isNaN(a) && a < 25) L.push(g("bleed") ? "Albumin &lt; 25 g/L: VTE risk high — weigh anticoagulation vs bleeding risk." : "Albumin &lt; 25 g/L: <b>consider prophylactic anticoagulation</b>.");
          if (!isNaN(r) && r > 0) L.push("Repeat anti-PLA2R every 3–6 months (falls precede remission).");
          return L;
        });
    },

    mcdcalc(el, U) {
      build(el, U, "Minimal change disease steroid helper", [["wt", "Weight (kg)", "e.g. 70"], ["wk", "Weeks on full-dose steroid", "e.g. 6"], ["rel", "Relapses in last 12 months", "e.g. 1"]],
        [["rem", "Complete remission achieved (uPCR &lt; 0.3 g/g)"], ["dep", "Relapse during taper or within 2 weeks of stopping"], ["ci", "Steroid contraindication (diabetes, obesity, psychosis, osteoporosis)"]],
        (v, g) => {
          const w = v("wt"), k = v("wk"), r = v("rel"), L = [];
          if ((!isNaN(w) && (w < 20 || w > 250)) || (!isNaN(k) && (k < 0 || k > 52)) || (!isNaN(r) && (r < 0 || r > 20 || r % 1))) return null;
          if (!isNaN(w)) L.push(`Prednisolone ${Math.min(80, Math.round(w))} mg/day (1 mg/kg, max 80 mg)${g("ci") ? " — <b>steroid contraindication: consider tacrolimus/ciclosporin or rituximab</b>" : ""}.`);
          if (!isNaN(k)) {
            if (g("rem")) L.push("Remission: continue full dose ~2 weeks, then taper to complete ~24 weeks total.");
            else if (k >= 16) L.push("<b>No remission after 16 weeks: steroid-resistant</b> — rebiopsy (FSGS?), genetic testing, CNI.");
            else L.push(`Week ${k}: continue full dose (adults may take up to 16 weeks).`);
          }
          if ((!isNaN(r) && r >= 2) || g("dep")) L.push("Frequently relapsing/steroid-dependent: rituximab, CNI, cyclophosphamide or MMF.");
          else if (!isNaN(r) && r === 1) L.push("Infrequent relapse: repeat shorter steroid course.");
          if (!L.length) L.push("Enter values.");
          L.push("Screen TB, HBV, strongyloides; bone and gastric protection.");
          return L;
        });
    },

    fsgscheck(el, U) {
      build(el, U, "FSGS type helper", [["alb", "Serum albumin (g/L)", "e.g. 24"], ["prot", "Proteinuria (g/day)", "e.g. 7"], ["bmi", "BMI (kg/m²)", "e.g. 27"]],
        [["diffuse", "EM: diffuse foot-process effacement"], ["family", "Family history / young onset / syndromic"], ["hiv", "HIV, parvovirus or drug exposure"], ["reduced", "Reduced nephron mass / reflux / sickle cell"], ["sr", "Steroid-resistant after 16 weeks"]],
        (v, g) => {
          const a = v("alb"), p = v("prot"), b = v("bmi"), L = [];
          if ((!isNaN(a) && (a < 5 || a > 60)) || (!isNaN(p) && (p < 0 || p > 40)) || (!isNaN(b) && (b < 10 || b > 80))) return null;
          const nephrotic = !isNaN(a) && a < 30 && !isNaN(p) && p >= 3.5;
          if (g("hiv")) L.push("Viral/drug-associated FSGS: treat cause (ART for HIV; stop drug).");
          if (g("family")) L.push("Possible genetic FSGS: genetic testing; avoid futile immunosuppression.");
          if (nephrotic && g("diffuse") && !g("family")) L.push("<b>Primary FSGS likely</b>: prednisolone 1 mg/kg up to 16 weeks; CNI if contraindicated.");
          else if ((!isNaN(a) && a >= 30) || g("reduced") || (!isNaN(b) && b >= 30)) L.push("<b>Maladaptive FSGS likely</b> (no hypoalbuminaemia/obesity/reduced mass): RASi, SGLT2i, weight loss — no immunosuppression.");
          else if (!isNaN(a)) L.push("Indeterminate: review EM, clinical course; specialist.");
          if (g("sr")) L.push("Steroid-resistant: calcineurin inhibitor (tacrolimus/ciclosporin) ≥ 6 months; genetic testing.");
          L.push("All: ACEi/ARB max dose, BP control, statin, salt restriction.");
          return L;
        });
    },

    dkdcalc(el, U) {
      build(el, U, "Diabetic kidney disease helper (KDIGO 2022)", [["egfr", "eGFR (mL/min/1.73m²)", "e.g. 48"], ["acr", "uACR (mg/mmol)", "e.g. 35"], ["k", "Potassium (mmol/L)", "e.g. 4.6"]],
        [["t2", "Type 2 diabetes"], ["rasi", "On max tolerated ACEi/ARB"], ["sglt", "On SGLT2 inhibitor"], ["met", "On metformin"], ["preg", "Pregnant / planning"]],
        (v, g) => {
          const e = v("egfr"), a = v("acr"), k = v("k"), L = [];
          if ((!isNaN(e) && (e < 2 || e > 200)) || (!isNaN(a) && (a < 0 || a > 2000)) || (!isNaN(k) && (k < 1.5 || k > 9))) return null;
          if (isNaN(e) && isNaN(a)) return ["Enter eGFR and/or uACR."];
          if (!isNaN(e)) { const G = e >= 90 ? "G1" : e >= 60 ? "G2" : e >= 45 ? "G3a" : e >= 30 ? "G3b" : e >= 15 ? "G4" : "G5"; L.push(`eGFR category ${G}${!isNaN(a) ? ", albuminuria " + (a < 3 ? "A1" : a <= 30 ? "A2" : "A3") : ""}.`); }
          if (g("preg")) { L.push("<b>Pregnancy: stop ACEi/ARB, SGLT2i, finerenone</b>; specialist care."); return L; }
          if (!g("rasi") && !isNaN(a) && a >= 3) L.push("Start ACEi/ARB, titrate to max; recheck K⁺/creatinine 2–4 weeks.");
          if (g("t2") && !g("sglt")) L.push(!isNaN(e) && e < 20 ? "eGFR &lt; 20: do not start SGLT2i (continue if already on)." : "Start SGLT2 inhibitor (eGFR ≥ 20).");
          if (g("met") && !isNaN(e)) L.push(e < 30 ? "<b>Stop metformin (eGFR &lt; 30).</b>" : e < 45 ? "Metformin: reduce to max 1000 mg/day." : "Metformin dose OK.");
          if (g("t2") && g("rasi") && !isNaN(a) && a >= 3 && (isNaN(e) || e >= 25)) L.push(!isNaN(k) && k > 4.8 ? `K⁺ ${k}: finerenone not advised until potassium normal.` : "Persistent albuminuria on RASi: consider finerenone.");
          if (!isNaN(k) && k >= 5.5) L.push(`K⁺ ${k}: hyperkalaemia — review diet, diuretics, RASi dose.`);
          if ((!isNaN(e) && e < 30) || (!isNaN(a) && a > 70)) L.push("Refer to nephrology.");
          L.push("Statin; BP &lt; 130/80; individualised HbA1c; stop smoking.");
          return L;
        });
    },

    ckdanaemiacalc(el, U) {
      build(el, U, "Anaemia of CKD helper", [["hb", "Haemoglobin (g/L)", "e.g. 92"], ["fer", "Ferritin (µg/L)", "e.g. 120"], ["tsat", "TSAT (%)", "e.g. 18"]],
        [["hd", "On haemodialysis"], ["esa", "On ESA"], ["other", "B12/folate, blood loss not yet assessed"], ["ca", "Active malignancy or recent stroke"]],
        (v, g) => {
          const h = v("hb"), f = v("fer"), t = v("tsat"), L = [];
          if ((!isNaN(h) && (h < 30 || h > 200)) || (!isNaN(f) && (f < 0 || f > 5000)) || (!isNaN(t) && (t < 0 || t > 100))) return null;
          if (isNaN(h)) return ["Enter haemoglobin."];
          if (g("other")) L.push("Check B12, folate, reticulocytes, occult blood loss first.");
          const ironDef = (!isNaN(f) && f < (g("hd") ? 200 : 100)) || (!isNaN(t) && t < 20);
          const ironRoom = (isNaN(f) || f <= 500) && (isNaN(t) || t <= 30);
          if (ironDef) L.push(`Iron deficiency: ${g("hd") ? "IV iron (proactive dosing)" : "oral iron 1–3 months; IV if ineffective"}.`);
          else if (ironRoom && h < 110 && (!isNaN(f) || !isNaN(t))) L.push("Iron trial reasonable (ferritin ≤ 500, TSAT ≤ 30%).");
          if (g("esa")) L.push(h > 130 ? "<b>Hb &gt; 130: hold/reduce ESA.</b>" : h > 115 ? "Hb above ~115: consider reducing ESA dose." : h < 100 ? "Hb below target: check iron, inflammation, adherence; adjust ESA." : "Hb in target range (~100–115 g/L).");
          else if (h < 100 && !ironDef) L.push(g("ca") ? "ESA caution with malignancy/stroke — specialist decision." : "Consider ESA (target ~100–115 g/L, avoid &gt; 130).");
          if (h < 70) L.push("Severe anaemia: transfuse if symptomatic (minimise in transplant candidates).");
          return L;
        });
    }
  });
})();
