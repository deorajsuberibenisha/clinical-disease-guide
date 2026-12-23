/* Calculators for batch N-208 (23 Dec 2026): hypocalc, dpncalc, malkcalc, caakicalc, tg18calc.
   Sources as named on each page: JBDS hypoglycaemia; ADA/AAFP neuropathy; Merck/MSD metabolic alkalosis;
   ACR-NKF 2020 contrast consensus; Tokyo Guidelines 2018 cholangitis. */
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

    hypocalc(el, U) {
      build(el, U, "Hypoglycaemia treatment", [["bg", "Blood glucose (mmol/L; mg/dL ÷ 18)", "e.g. 2.8"], ["n", "Number of treatment cycles already given", "e.g. 0"]],
        [["swallow", "Conscious and able to swallow safely"], ["iv", "IV access available"], ["su", "On sulfonylurea (gliclazide, glibenclamide, glipizide)"], ["alc", "Alcohol / malnutrition / liver disease"], ["t1", "Type 1 diabetes / on insulin"], ["nodm", "No diabetes (unexplained hypoglycaemia)"]],
        (v, g) => {
          const b = v("bg"), n = v("n"), L = [];
          if ((!isNaN(b) && (b < 0.3 || b > 40)) || (!isNaN(n) && (n < 0 || n > 10 || n % 1))) return null;
          if (isNaN(b)) { L.push("Enter blood glucose."); return L; }
          if (b >= 4) { L.push("Glucose ≥ 4.0: not hypoglycaemic now — give long-acting carbohydrate (e.g. 2 biscuits, bread) if recently treated; review cause."); }
          else {
            L.push(b < 3 ? "<b>Level 2 hypoglycaemia (&lt; 3.0 mmol/L).</b>" : "Level 1 hypoglycaemia (3.0–3.9 mmol/L).");
            if (g("swallow")) L.push(!isNaN(n) && n >= 3 ? "<b>3 oral cycles failed: IV 10% glucose 200 mL over 15 min (or glucagon 1 mg IM).</b>" : "Give 15–20 g quick-acting carbohydrate (150–200 mL juice or 4–5 glucose tablets); recheck in 10–15 min.");
            else L.push(g("iv") ? "<b>Unconscious/unable to swallow: IV 10% glucose 200 mL (or 20% 100 mL) over 15 min; recheck 10 min.</b>" : "<b>No IV: glucagon 1 mg IM (may take 15 min); get IV access.</b>");
            if (!g("swallow") && !g("iv") && (g("su") || g("alc"))) L.push("Glucagon may be ineffective here (sulfonylurea/alcohol/malnutrition/liver) — IV glucose is priority.");
            L.push("Once ≥ 4.0: long-acting carbohydrate or next meal.");
          }
          if (g("su")) L.push("<b>Sulfonylurea: admit, 10% glucose infusion, monitor ≥ 24 h; octreotide if recurrent.</b>");
          if (g("alc")) L.push("Give thiamine.");
          if (g("t1")) L.push("Do not omit next insulin dose in type 1 — review and adjust.");
          if (g("nodm")) L.push("No diabetes: take glucose, insulin, C-peptide, β-hydroxybutyrate, SU screen, cortisol during episode (Whipple triad).");
          return L;
        });
    },

    dpncalc(el, U) {
      build(el, U, "Diabetic neuropathy screen", [["sites", "Monofilament: sites NOT felt (of 10)", "e.g. 2"], ["yrs", "Years since diabetes diagnosis", "e.g. 8"], ["egfr", "eGFR (mL/min/1.73 m²)", "e.g. 70"]],
        [["vib", "Vibration (128 Hz) reduced/absent"], ["pin", "Pinprick/temperature reduced"], ["pain", "Burning/shooting pain"], ["ulcer", "Previous ulcer / amputation"], ["pad", "Absent foot pulses / PAD"], ["met", "On metformin (B12 not checked)"], ["auto", "Postural dizziness / gastroparesis / ED"], ["elderly", "Age ≥ 65 / falls"]],
        (v, g) => {
          const s = v("sites"), y = v("yrs"), e = v("egfr"), L = [];
          if ((!isNaN(s) && (s < 0 || s > 10 || s % 1)) || (!isNaN(y) && (y < 0 || y > 90)) || (!isNaN(e) && (e < 1 || e > 200))) return null;
          const lops = !isNaN(s) && s >= 1;
          const dpn = lops || g("vib") || g("pin");
          L.push(dpn ? "<b>Signs of peripheral neuropathy" + (lops ? " with loss of protective sensation" : "") + ".</b>" : "No neuropathy signs on these tests — rescreen annually.");
          if (g("ulcer")) L.push("<b>High foot risk: podiatry/foot protection team, review every 1–3 months.</b>");
          else if (lops && g("pad")) L.push("<b>LOPS + PAD: high risk — podiatry, vascular assessment.</b>");
          else if (lops || g("pad")) L.push("Moderate/increased risk: foot education, footwear, review 3–6 monthly.");
          if (g("met")) L.push("Check vitamin B12 (metformin).");
          if (dpn) L.push("Also exclude: B12, TSH, alcohol, CKD, paraprotein if atypical.");
          if (g("pain")) {
            L.push("Painful DPN first line: pregabalin or gabapentin, duloxetine, or amitriptyline; avoid opioids.");
            if (g("elderly")) L.push("Older/falls: avoid or minimise amitriptyline; start low, go slow.");
            if (!isNaN(e) && e < 60) L.push(`eGFR ${e}: reduce gabapentin/pregabalin dose${e < 30 ? "; avoid duloxetine" : ""}.`);
          }
          if (g("auto")) L.push("Autonomic neuropathy features: lying/standing BP, treat specifically.");
          if (!isNaN(y) && y >= 5) L.push("Long duration: also check retinopathy and kidney screening.");
          return L;
        });
    },

    malkcalc(el, U) {
      build(el, U, "Metabolic alkalosis classifier", [["ph", "pH", "e.g. 7.52"], ["hco3", "HCO₃ (mmol/L)", "e.g. 38"], ["pco2", "PaCO₂ (mmHg; kPa × 7.5)", "e.g. 50"], ["ucl", "Urine chloride (mmol/L)", "e.g. 10"], ["k", "Serum K⁺ (mmol/L)", "e.g. 2.9"]],
        [["htn", "Hypertension"], ["overload", "Volume overload (oedema, HF)"], ["diur", "Currently on loop/thiazide diuretic"], ["posthyp", "Recently ventilated / chronic CO₂ retainer"]],
        (v, g) => {
          const ph = v("ph"), h = v("hco3"), c = v("pco2"), u = v("ucl"), k = v("k"), L = [];
          if ((!isNaN(ph) && (ph < 6.8 || ph > 7.9)) || (!isNaN(h) && (h < 2 || h > 70)) || (!isNaN(c) && (c < 8 || c > 150)) || (!isNaN(u) && (u < 0 || u > 400)) || (!isNaN(k) && (k < 1 || k > 9))) return null;
          if (isNaN(h)) { L.push("Enter HCO₃ (and pH)."); return L; }
          if (h <= 28) { L.push("HCO₃ not raised: not metabolic alkalosis."); return L; }
          if (!isNaN(ph) && ph < 7.38) L.push("High HCO₃ with low pH: compensation for respiratory acidosis, not primary metabolic alkalosis.");
          else L.push(!isNaN(ph) && ph > 7.6 ? "<b>Severe alkalaemia (pH &gt; 7.6): ICU, ECG monitoring.</b>" : "Metabolic alkalosis.");
          if (!isNaN(c)) { const exp = 40 + 0.7 * (h - 24); L.push(`Expected PaCO₂ ≈ ${exp.toFixed(0)} ± 5 mmHg; measured ${c}: ${c > exp + 5 ? "additional respiratory acidosis" : c < exp - 5 ? "additional respiratory alkalosis" : "appropriate compensation"}.`); }
          if (!isNaN(u)) {
            if (u < 20) L.push("<b>Urine Cl &lt; 20: chloride-responsive (vomiting, NG suction, prior diuretics, post-hypercapnia) — IV 0.9% saline + KCl.</b>");
            else L.push(g("htn") ? "Urine Cl &gt; 20 + hypertension: mineralocorticoid excess — renin/aldosterone, spironolactone." : g("diur") ? "Urine Cl &gt; 20, on diuretics: diuretic effect — reduce dose, KCl, K-sparing diuretic." : "Urine Cl &gt; 20, normotensive, no diuretics: consider Bartter/Gitelman, covert diuretics, severe hypokalaemia.");
          }
          if (!isNaN(k) && k < 3.5) L.push(`K⁺ ${k}: replace KCl${k < 2.5 ? " urgently (IV, monitored)" : ""}; check Mg²⁺.`);
          if (g("overload") || g("posthyp")) L.push("Overload or post-hypercapnic: acetazolamide 250–375 mg once/twice daily (watch K⁺).");
          return L;
        });
    },

    caakicalc(el, U) {
      build(el, U, "Contrast-associated AKI risk", [["egfr", "eGFR (mL/min/1.73 m²)", "e.g. 38"]],
        [["aki", "Current AKI / unstable creatinine"], ["dial", "On dialysis"], ["ia", "Intra-arterial first-pass contrast (e.g. renal/cardiac)"], ["hyp", "Hypovolaemia / sepsis / hypotension"], ["hf", "Heart failure (fluid caution)"], ["met", "On metformin"], ["emerg", "Emergency study (stroke, trauma, PE)"]],
        (v, g) => {
          const e = v("egfr"), L = [];
          if (!isNaN(e) && (e < 1 || e > 200)) return null;
          if (g("emerg")) L.push("<b>Emergency imaging: do not delay for creatinine or prophylaxis.</b>");
          if (g("dial")) { L.push("On dialysis: no prophylaxis needed; no urgent dialysis required after contrast unless volume issues."); return L; }
          if (isNaN(e) && !g("aki")) { L.push("Enter eGFR."); return L; }
          if (!isNaN(e)) L.push(`Approximate CA-AKI rate (any cause): ${e >= 60 ? "~5%" : e >= 45 ? "~10%" : e >= 30 ? "~15%" : "~30%"}.`);
          const high = g("aki") || (!isNaN(e) && e < 30);
          if (high) L.push("<b>eGFR &lt; 30 or AKI: IV isotonic saline prophylaxis (unless contraindicated), lowest contrast dose, recheck creatinine 48–72 h.</b>");
          else if (!isNaN(e) && e < 45 && (g("ia") || g("hyp"))) L.push("eGFR 30–44 with high-risk features: prophylaxis may be considered (clinician discretion).");
          else L.push("eGFR ≥ 30 without AKI: prophylaxis not needed (ACR–NKF).");
          if (g("hf") && high) L.push("Heart failure: smaller fluid volume, monitor.");
          if (g("met")) L.push(high ? "Metformin: hold after contrast; restart after 48 h if renal function stable." : "Metformin: continue.");
          L.push("N-acetylcysteine and bicarbonate add no benefit.");
          return L;
        });
    },

    tg18calc(el, U) {
      build(el, U, "Tokyo Guidelines 2018: acute cholangitis", [["temp", "Temperature (°C)", "e.g. 38.8"], ["wbc", "WBC (×10⁹/L)", "e.g. 14"], ["bili", "Bilirubin (µmol/L; mg/dL × 17.1)", "e.g. 70"], ["age", "Age (years)", "e.g. 78"], ["alb", "Albumin (g/L)", "e.g. 28"]],
        [["crp", "CRP raised"], ["lft", "Abnormal ALP/GGT/ALT"], ["dil", "Biliary dilatation on imaging"], ["cause", "Stone/stricture/stent on imaging"], ["cv", "Hypotension needing vasopressor"], ["cns", "Confusion"], ["resp", "PaO₂/FiO₂ &lt; 300"], ["renal", "Oliguria / creatinine &gt; 177 µmol/L"], ["inr", "INR &gt; 1.5"], ["plt", "Platelets &lt; 100"]],
        (v, g) => {
          const t = v("temp"), w = v("wbc"), b = v("bili"), a = v("age"), al = v("alb"), L = [];
          if ((!isNaN(t) && (t < 30 || t > 44)) || (!isNaN(w) && (w < 0 || w > 200)) || (!isNaN(b) && (b < 0 || b > 1500)) || (!isNaN(a) && (a < 0 || a > 120)) || (!isNaN(al) && (al < 5 || al > 60))) return null;
          const A = (!isNaN(t) && t > 38) || (!isNaN(w) && (w < 4 || w > 10)) || g("crp");
          const B = (!isNaN(b) && b >= 34) || g("lft");
          const C = g("dil") || g("cause");
          L.push(A && B && C ? "<b>Definite acute cholangitis (A + B + C).</b>" : A && (B || C) ? "Suspected acute cholangitis (A + B or C) — image the biliary tree." : "TG18 criteria not met.");
          const organ = ["cv", "cns", "resp", "renal", "inr", "plt"].filter(g).length;
          const m = [(!isNaN(w) && (w > 12 || w < 4)), (!isNaN(t) && t >= 39), (!isNaN(a) && a >= 75), (!isNaN(b) && b >= 85), (!isNaN(al) && al < 25)].filter(Boolean).length;
          if (A && (B || C)) {
            if (organ) L.push("<b>Grade III (severe): organ support, antibiotics, emergent biliary drainage once stabilised.</b>");
            else if (m >= 2) L.push(`<b>Grade II (moderate; ${m} criteria): early drainage within 48 h.</b>`);
            else L.push("Grade I (mild): antibiotics; drain if no response in 24 h.");
            L.push("All grades: blood cultures, IV fluids, antibiotics (e.g. piperacillin–tazobactam or ceftriaxone + metronidazole per local guide).");
          }
          return L;
        });
    }
  });
})();
