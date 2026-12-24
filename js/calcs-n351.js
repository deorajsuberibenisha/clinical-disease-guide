/* N-351 calculators: orthocalc, cexcalc, phacalc, agriefcalc, fanconicalc. Sources on each page (orthorexia reviews, compulsive exercise definition proposal, PHA1 case series, anticipatory grief reviews, Fanconi syndrome reviews). */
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
    orthocalc(el, U) {
      build(el, U, "Orthorexia tool", [["bmi", "BMI (kg/m²)", "e.g. 19.5"], ["hrs", "Hours per day thinking about/planning food", "e.g. 3"]], [["rules", "Rigid rules about food purity/quality"], ["dist", "Marked distress or guilt when rules broken"], ["imp", "Social, work or study impairment"], ["wt", "Fear of weight gain / shape concern"], ["def", "Nutritional deficiency or weight loss"]], (v, g) => {
        const b = v("bmi"), h = v("hrs"), L = [];
        if (!n(b) || b < 10 || b > 60 || !n(h) || h < 0 || h > 24) return null;
        if (b < 15) L.push("BMI " + b + ": high medical risk — urgent medical assessment, refeeding precautions.");
        if (g("wt") || b < 17.5) L.push("Shape/weight concern or low BMI: assess for anorexia nervosa first.");
        const c = [g("rules"), g("dist"), g("imp") || g("def")].filter(Boolean).length;
        if (c === 3) L.push("Features meet proposed orthorexia criteria (rules + distress + impairment/malnutrition): dietitian + CBT; screen OCD/anxiety.");
        else if (c >= 1 || h >= 3) L.push("Some orthorexic features: monitor; brief dietetic advice; motivational discussion.");
        else L.push("No significant features: healthy eating without disorder.");
        if (g("def")) L.push("Check bloods (FBC, B12, iron, vitamin D, electrolytes, phosphate).");
        return L;
      });
    },
    cexcalc(el, U) {
      build(el, U, "Compulsive exercise tool", [["hrs", "Exercise hours per week", "e.g. 12"], ["hr", "Resting heart rate (bpm)", "e.g. 55"]], [["inj", "Exercises through injury or illness"], ["guilt", "Guilt/agitation if a session is missed"], ["secret", "Secret or hidden exercise"], ["ed", "Eating restriction or weight concern"], ["amen", "Missed periods or stress fracture"]], (v, g) => {
        const h = v("hrs"), r = v("hr"), L = [];
        if (!n(h) || h < 0 || h > 100 || !n(r) || r < 20 || r > 200) return null;
        const c = [g("inj"), g("guilt"), g("secret")].filter(Boolean).length;
        if (r < 40 && g("ed")) L.push("HR " + r + " with eating restriction: medical instability — urgent review (ECG, admission criteria).");
        if (c >= 2) L.push("Compulsive exercise likely: MI + CBT; supervised graded exercise plan.");
        else if (c === 1 || h > 15) L.push("Possible compulsive pattern: explore motives; Compulsive Exercise Test.");
        else L.push("No compulsive features at this volume.");
        if (g("ed")) L.push("Screen for eating disorder (refer to ED service if positive).");
        if (g("amen")) L.push("RED-S features: energy availability, bone health, sports medicine.");
        return L;
      });
    },
    phacalc(el, U) {
      build(el, U, "PHA tool", [["na", "Serum sodium (mmol/L)", "e.g. 126"], ["k", "Serum potassium (mmol/L)", "e.g. 7.2"]], [["aldo", "Aldosterone and renin very high"], ["ohp", "17-OHP raised"], ["uti", "UTI or urinary tract obstruction"], ["ecg", "ECG changes (peaked T, arrhythmia)"], ["rash", "Systemic features (rash, recurrent chest infections)"]], (v, g) => {
        const na = v("na"), k = v("k"), L = [];
        if (!n(na) || na < 90 || na > 180 || !n(k) || k < 1 || k > 12) return null;
        if (k >= 6 && g("ecg")) L.push("K " + k + " with ECG changes: emergency — IV calcium, salbutamol, insulin-dextrose.");
        if (na < 130 || k > 6) L.push("Salt-wasting pattern (Na " + na + ", K " + k + "): IV 0.9% saline; take bloods before steroids.");
        else L.push("Na/K not in salt-wasting range.");
        if (g("ohp")) L.push("17-OHP raised: salt-wasting CAH — hydrocortisone + fludrocortisone.");
        else if (g("uti")) L.push("UTI/obstruction: secondary PHA likely — treat cause; resolves.");
        else if (g("aldo")) L.push("High aldosterone, normal 17-OHP: primary PHA1 — oral sodium; genetics" + (g("rash") ? "; systemic form likely (lifelong)." : "."));
        else L.push("Send renin, aldosterone, 17-OHP, cortisol, urine culture.");
        return L;
      });
    },
    agriefcalc(el, U) {
      build(el, U, "Anticipatory grief tool", [["phq", "Carer PHQ-9 score (0–27)", "e.g. 8"]], [["prep", "Carer feels unprepared for the death"], ["burden", "High care burden, no respite"], ["alone", "Little family/social support"], ["sui", "Carer has suicidal thoughts"], ["dem", "Patient has dementia"]], (v, g) => {
        const p = v("phq"), L = [];
        if (!n(p) || p < 0 || p > 27) return null;
        if (g("sui")) L.push("Carer suicidal thoughts: urgent mental health assessment.");
        if (p >= 15) L.push("PHQ-9 " + p + ": moderately severe/severe depression — treat; psychological support.");
        else if (p >= 10) L.push("PHQ-9 " + p + ": moderate depression — GP/psychology review.");
        else L.push("PHQ-9 " + p + ": no major depression.");
        if (g("prep")) L.push("Low preparedness: honest prognosis talk, what dying looks like, advance care plan.");
        if (g("burden") || g("alone")) L.push("Arrange practical help, respite and family/community support.");
        if (g("dem")) L.push("Dementia: acknowledge 'living loss'; dementia carer support.");
        L.push((g("prep") || p >= 10 || g("alone")) ? "Higher risk of prolonged grief: plan bereavement follow-up." : "Validate feelings; routine bereavement contact.");
        return L;
      });
    },
    fanconicalc(el, U) {
      build(el, U, "Fanconi tool", [["glu", "Blood glucose (mmol/L)", "e.g. 5.2"], ["po4", "Serum phosphate (mmol/L)", "e.g. 0.6"], ["hco3", "Serum bicarbonate (mmol/L)", "e.g. 17"]], [["gly", "Urine dipstick glucose positive"], ["k", "Hypokalaemia"], ["sglt", "Taking an SGLT2 inhibitor"], ["tdf", "Taking tenofovir disoproxil"], ["para", "Paraprotein / light chains"], ["child", "Child with growth failure/rickets"]], (v, g) => {
        const gl = v("glu"), p = v("po4"), h = v("hco3"), L = [];
        if (!n(gl) || gl < 1 || gl > 50 || !n(p) || p < 0.1 || p > 5 || !n(h) || h < 2 || h > 50) return null;
        const renGly = g("gly") && gl < 10 && !g("sglt");
        if (g("sglt") && g("gly")) L.push("SGLT2 inhibitor: glycosuria expected — not evidence of Fanconi alone.");
        const losses = [renGly, p < 0.8, h < 22, g("k")].filter(Boolean).length;
        if (losses >= 3) L.push("Multiple proximal losses: renal Fanconi syndrome likely — fractional phosphate excretion, urine PEP.");
        else if (losses >= 1) L.push("Partial pattern: check TmP/GFR, urine amino acids, gas; consider isolated tubulopathy.");
        else L.push("No proximal tubular loss pattern.");
        if (losses >= 1) {
          if (g("tdf")) L.push("Tenofovir disoproxil: specialist switch (e.g. TAF or other agent).");
          if (g("para")) L.push("Paraprotein: light chain proximal tubulopathy — haematology.");
          if (g("child")) L.push("Child: leukocyte cystine for cystinosis.");
          if (p < 0.8 || h < 22) L.push("Replace phosphate/bicarbonate (citrate), potassium; calcitriol.");
        }
        return L;
      });
    }
  });
})();
