/* N-232 calculators: npcalc2, pctcalc, uratecalc, mcvcalc, anccalc. Sources on each page: ESC/NICE/HFA natriuretic peptides; PCT stewardship trials; ACR/Japan hyperuricaemia; AFP macrocytosis; neutropenia reviews/ASH. */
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
    npcalc2(el, U) {
      build(el, U, "NT-proBNP interpretation", [["nt", "NT-proBNP (pg/mL)", "e.g. 1200"], ["age", "Age (years)", "e.g. 68"], ["bmi", "BMI (kg/m²)", "e.g. 27"]], [["acute", "Acute breathlessness (ED)"], ["af", "Atrial fibrillation"], ["ckd", "eGFR < 30"], ["arni", "On sacubitril/valsartan (BNP unreliable — NT-proBNP fine)"]], (v, g) => {
        const x = v("nt"), a = v("age"), b = v("bmi"), L = [];
        if (!n(x) || x < 0 || x > 100000 || !n(a) || a < 18 || a > 110 || (n(b) && (b < 12 || b > 80))) return null;
        let f = 1; if (n(b)) { if (b >= 40) f = 0.6; else if (b >= 35) f = 0.7; else if (b >= 30) f = 0.75; }
        if (f < 1) L.push("Obesity: thresholds lowered by " + Math.round((1 - f) * 100) + "% (HFA).");
        if (g("acute")) {
          const out = 300 * f, rin = (a < 50 ? 450 : a <= 75 ? 900 : 1800) * f;
          if (x < out) L.push("NT-proBNP " + x + " < " + Math.round(out) + ": acute HF unlikely — seek other causes.");
          else if (x >= rin) L.push("NT-proBNP " + x + " ≥ age rule-in " + Math.round(rin) + ": acute HF likely — echo, treat.");
          else L.push("Grey zone (" + Math.round(out) + "–" + Math.round(rin) + "): clinical judgement, echo.");
        } else {
          const esc = 125 * f;
          if (x < esc) L.push("NT-proBNP " + x + " < " + Math.round(esc) + " (ESC): chronic HF unlikely.");
          else if (x < 400 * f) L.push("Above ESC threshold, below NICE 400: echo per ESC; NICE would not refer — judgement.");
          else if (x <= 2000) L.push("NT-proBNP " + x + " (400–2000): echo + specialist within 6 weeks (NICE).");
          else L.push("NT-proBNP " + x + " > 2000: echo + specialist within 2 weeks (NICE).");
        }
        if (g("af")) L.push("AF raises NT-proBNP without HF — interpret with caution.");
        if (g("ckd")) L.push("Severe CKD raises levels (reduced clearance).");
        if (g("arni")) L.push("On ARNI: NT-proBNP remains valid; BNP rises with sacubitril.");
        return L;
      });
    },
    pctcalc(el, U) {
      build(el, U, "Procalcitonin and antibiotics", [["pct", "Current PCT (ng/mL)", "e.g. 0.4"], ["peak", "Peak PCT (ng/mL) if known", "e.g. 4"]], [["lrti", "Lower respiratory tract infection (not ICU)"], ["sepsis", "Sepsis / ICU"], ["stable", "Clinically stable/improving"], ["start", "Deciding whether to START antibiotics"], ["confound", "Recent surgery, trauma, burns, cardiogenic shock"]], (v, g) => {
        const p = v("pct"), pk = v("peak"), L = [];
        if (!n(p) || p < 0 || p > 1000 || (n(pk) && (pk < 0 || pk > 1000))) return null;
        L.push("PCT " + p + " ng/mL: " + (p < 0.1 ? "bacterial infection very unlikely." : p < 0.25 ? "unlikely." : p < 0.5 ? "possible." : p < 2 ? "likely." : "high — sepsis/bacteraemia risk."));
        if (g("start") && (g("sepsis") || p >= 0.5)) L.push("Suspected sepsis or high PCT: do not withhold antibiotics — start now.");
        else if (g("start") && g("lrti") && p < 0.25) L.push("LRTI, PCT < 0.25 and not severely ill: antibiotics discouraged (confirmed CAP: treat regardless — IDSA).");
        if (!g("start")) {
          const thr = g("sepsis") ? 0.5 : 0.25; const drop = n(pk) && pk > 0 ? (pk - p) / pk * 100 : NaN;
          if (n(drop)) L.push("Fall from peak: " + drop.toFixed(0) + "%.");
          if (g("stable") && (p < thr || drop >= 80)) L.push("Stable and PCT < " + thr + (n(drop) && drop >= 80 ? " or ≥ 80% fall" : "") + ": consider stopping antibiotics.");
          else L.push("Continue antibiotics; repeat PCT in 24–48 h.");
        }
        if (g("confound")) L.push("Non-infective rise likely (surgery/trauma/shock) — interpret trends, not single values.");
        return L;
      });
    },
    uratecalc(el, U) {
      build(el, U, "Asymptomatic hyperuricaemia", [["ua", "Serum urate (mg/dL)", "e.g. 8.5"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 70"]], [["gout", "Previous gout attack or tophi"], ["stone", "Urate kidney stones"], ["tls", "Starting chemotherapy (tumour lysis risk)"], ["diur", "On thiazide/loop diuretic"], ["alc", "Alcohol/sugary drinks/obesity"], ["htn", "Hypertension"]], (v, g) => {
        const u = v("ua"), e = v("egfr"), L = [];
        if (!n(u) || u < 0.5 || u > 30 || (n(e) && (e < 2 || e > 200))) return null;
        const um = Math.round(u * 59.48);
        if (u <= 6.8) { L.push("Urate " + u + " mg/dL (" + um + " µmol/L): below saturation."); return L; }
        L.push("Urate " + u + " mg/dL (" + um + " µmol/L): hyperuricaemia.");
        if (g("gout")) { L.push("Previous gout: not asymptomatic — see gout management (ULT treat-to-target < 6)."); return L; }
        if (g("tls")) L.push("Tumour lysis risk: allopurinol or rasburicase prophylaxis per oncology.");
        if (g("stone")) L.push("Urate stones: treat (hydration, urine alkalinisation, allopurinol).");
        if (!g("tls") && !g("stone")) L.push("No urate-lowering drug recommended (ACR/EULAR/KDIGO)" + (u >= 9 ? "; Japanese guideline would consider ULT at ≥ 9 with complications." : "."));
        if (g("diur")) L.push("Review diuretic (consider alternative if possible).");
        if (g("htn")) L.push("Hypertension: losartan is mildly uricosuric.");
        if (g("alc")) L.push("Lifestyle: reduce alcohol (beer/spirits), sugary drinks; weight loss.");
        if (n(e) && e < 60) L.push("CKD: allopurinol does not slow progression (CKD-FIX) — no ULT for urate alone.");
        L.push("Assess cardiovascular risk (BP, glucose, lipids).");
        return L;
      });
    },
    mcvcalc(el, U) {
      build(el, U, "Macrocytosis: likely cause", [["mcv", "MCV (fL)", "e.g. 112"], ["hb", "Haemoglobin (g/L)", "e.g. 95"], ["b12", "Vitamin B12 (pg/mL) if known", "e.g. 180"]], [["alc", "Alcohol excess / raised GGT"], ["liver", "Liver disease"], ["thy", "Hypothyroid / raised TSH"], ["drug", "Hydroxyurea, methotrexate, azathioprine, NRTI, anticonvulsant"], ["metf", "Metformin / PPI / vegan diet"], ["neuro", "Neuropathy, ataxia, cognitive change"], ["retic", "High reticulocytes / haemolysis"], ["cyto", "Low WBC or platelets"]], (v, g) => {
        const m = v("mcv"), h = v("hb"), b = v("b12"), L = [];
        if (!n(m) || m < 60 || m > 160 || (n(h) && (h < 20 || h > 220)) || (n(b) && (b < 10 || b > 5000))) return null;
        if (m <= 100) { L.push("MCV " + m + ": not macrocytic."); return L; }
        L.push("MCV " + m + (m > 115 ? ": marked — megaloblastic or drug cause likely." : ": mild — alcohol, liver, thyroid more likely."));
        const c = []; if (g("alc")) c.push("alcohol"); if (g("liver")) c.push("liver disease"); if (g("thy")) c.push("hypothyroidism"); if (g("drug")) c.push("drug effect"); if (g("retic")) c.push("reticulocytosis/haemolysis");
        if (c.length) L.push("Possible: " + c.join(", ") + ".");
        if (n(b)) L.push(b < 200 ? "B12 " + b + ": deficient — IM hydroxocobalamin; check IF antibodies." : b <= 400 ? "B12 " + b + ": borderline — check methylmalonic acid/homocysteine." : "B12 " + b + ": adequate.");
        if (g("metf") && (!n(b) || b <= 400)) L.push("Metformin/PPI/vegan: B12 deficiency risk.");
        if (g("neuro")) L.push("Neurological features: treat B12 urgently (hydroxocobalamin alternate days until improvement); never folate alone.");
        if (g("cyto")) L.push("Other cytopenias: blood film; marrow for MDS if unexplained.");
        L.push("Tests: film, reticulocytes, B12, red-cell folate, LFTs/GGT, TSH.");
        return L;
      });
    },
    anccalc(el, U) {
      build(el, U, "Neutropenia assessment", [["anc", "ANC (×10⁹/L)", "e.g. 0.9"], ["temp", "Temperature (°C)", "e.g. 37.0"]], [["dn", "African/Middle Eastern ancestry, stable, well (possible DANC)"], ["drug", "On clozapine, carbimazole/PTU, sulfasalazine, cotrimoxazole, chemo"], ["viral", "Recent viral illness"], ["cyto", "Low Hb or platelets / abnormal film"], ["spleen", "Splenomegaly / lymphadenopathy"], ["ulcer", "Recurrent infections / mouth ulcers"]], (v, g) => {
        const a = v("anc"), t = v("temp"), L = [];
        if (!n(a) || a < 0 || a > 50 || (n(t) && (t < 30 || t > 43))) return null;
        if (a >= 1.5) { L.push("ANC " + a + ": not neutropenic (adult)."); return L; }
        const sev = a < 0.5 ? "severe" : a < 1.0 ? "moderate" : "mild";
        L.push("ANC " + a + ": " + sev + " neutropenia.");
        if (n(t) && t >= 38 && a < 1.0) { L.push("FEVER with neutropenia: febrile neutropenia pathway — cultures and IV broad-spectrum antibiotics within 1 hour."); }
        if (g("drug")) L.push("Possible drug-induced: stop the drug (clozapine — follow monitoring scheme); " + (a < 0.5 ? "admit, consider G-CSF." : "repeat FBC in 1–2 days."));
        if (g("cyto") || g("spleen")) L.push("Other cytopenias/organomegaly: urgent haematology — marrow.");
        else if (g("dn") && a >= 0.5 && !g("ulcer")) L.push("Pattern fits Duffy-null associated neutrophil count — no further work-up if stable and other causes excluded.");
        if (g("viral")) L.push("Post-viral: repeat FBC in 2–4 weeks.");
        if (g("ulcer") || a < 0.5) L.push("Recurrent infections or severe: haematology referral; check cyclic pattern.");
        L.push("Check film, B12/folate, HIV, hepatitis, ANA; safety-net for fever.");
        return L;
      });
    }
  });
})();
