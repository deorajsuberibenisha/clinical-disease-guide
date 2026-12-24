/* N-365 calculators: mitstencalc, bavcalc, valvecalc, sechtncalc, ltotcalc. Sources on each page (ACC/AHA 2020 VHD, AATS/ACC aortopathy, AHA/ACC 2017 + CHEST INR, ESC 2024 hypertension, BTS home oxygen). */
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
    mitstencalc(el, U) {
      build(el, U, "Mitral stenosis grading", [["mva", "Mitral valve area (cm²)", "e.g. 1.2"], ["grad", "Mean gradient (mmHg)", "e.g. 9"], ["wilk", "Wilkins score (4–16)", "e.g. 7"]], [["sx", "Symptomatic (NYHA II–IV)"], ["af", "Atrial fibrillation"], ["mr", "Moderate or worse MR"], ["thromb", "LA thrombus"], ["preg", "Pregnant or planning pregnancy"]], (v, g) => {
        const a = v("mva"), m = v("grad"), w = v("wilk"), L = [];
        if (!n(a) || a <= 0 || a > 6 || !n(m) || m < 0 || m > 40 || !n(w) || w < 4 || w > 16) return null;
        const sev = a <= 1.0 ? "very severe" : a <= 1.5 ? "severe" : "progressive/mild";
        L.push("MVA " + a + " cm², gradient " + m + " mmHg: " + sev + " mitral stenosis.");
        if (g("af") || g("thromb")) L.push("Anticoagulate with warfarin (INR 2–3); DOACs not recommended in rheumatic MS.");
        if (a <= 1.5 && (g("sx") || g("preg"))) {
          const ok = w <= 8 && !g("mr") && !g("thromb");
          L.push(ok ? "Favourable for percutaneous balloon mitral commissurotomy (Wilkins " + w + ")." : "Unfavourable for PBMC (" + (g("thromb") ? "LA thrombus; " : "") + (g("mr") ? "≥ moderate MR; " : "") + (w > 8 ? "Wilkins " + w : "") + ") — surgical opinion.");
        } else if (a <= 1.5) L.push("Asymptomatic severe: heart team review; echo every 1–2 years; exercise test if unclear.");
        else L.push("Echo every 3–5 years; secondary penicillin prophylaxis.");
        return L;
      });
    },
    bavcalc(el, U) {
      build(el, U, "Bicuspid valve: aorta plan", [["ao", "Maximal aortic diameter (cm)", "e.g. 4.3"], ["grow", "Growth per year (cm)", "e.g. 0.2"]], [["fam", "Family history of dissection"], ["coarc", "Coarctation"], ["sevvalve", "Severe AS/AR needing surgery"], ["preg", "Planning pregnancy"]], (v, g) => {
        const d = v("ao"), gr = v("grow"), L = [];
        if (!n(d) || d < 1.5 || d > 9 || !n(gr) || gr < 0 || gr > 3) return null;
        if (d > 5.5) L.push("Aorta " + d + " cm: surgical replacement indicated.");
        else if (d >= 5.0 && (g("fam") || g("coarc") || gr >= 0.5)) L.push("Aorta " + d + " cm with risk factors/growth: surgery reasonable — refer.");
        else if (gr >= 0.5) L.push("Rapid growth ≥ 0.5 cm/year: surgical referral.");
        else if (g("sevvalve") && d >= 4.5) L.push("Valve surgery planned and aorta ≥ 4.5 cm: replace ascending aorta concurrently.");
        else L.push("Surveillance: " + (d >= 4.5 ? "imaging every 6–12 months." : d >= 4.0 ? "imaging yearly (lifelong)." : "echo every 3–5 years for valve and aorta."));
        if (g("preg")) L.push("Pregnancy: counselling; high risk if aorta > 5.0 cm.");
        L.push("Offer echocardiography to first-degree relatives.");
        return L;
      });
    },
    valvecalc(el, U) {
      build(el, U, "Prosthetic valve INR target", [["inr", "Current INR", "e.g. 2.4"], ["mo", "Months since implant", "e.g. 12"]], [["mech", "Mechanical valve (untick = tissue)"], ["mitral", "Mitral (or both) position"], ["risk", "AF, previous embolism, LV dysfunction or hypercoagulable"], ["onx", "On-X aortic valve"]], (v, g) => {
        const i = v("inr"), mo = v("mo"), L = [];
        if (!n(i) || i < 0.5 || i > 15 || !n(mo) || mo < 0 || mo > 600) return null;
        let lo, hi, t;
        if (!g("mech")) {
          if (mo < 3 || (mo < 6 && g("mitral")) || g("risk")) { lo = 2; hi = 3; t = "Tissue valve: VKA (target 2.5) " + (g("risk") ? "while AF/other indication persists." : "for first 3–6 months, then aspirin."); }
          else { L.push("Tissue valve beyond 3–6 months, no other indication: aspirin 75–100 mg; INR not needed."); return L; }
        } else if (g("mitral")) { lo = 2.5; hi = 3.5; t = "Mechanical mitral: target 3.0 (2.5–3.5)."; }
        else if (g("risk")) { lo = 2.5; hi = 3.5; t = "Mechanical aortic with risk factors: target 3.0."; }
        else if (g("onx") && mo >= 3) { lo = 1.5; hi = 2.0; t = "On-X aortic after 3 months: target 1.5–2.0 (with aspirin)."; }
        else { lo = 2; hi = 3; t = "Mechanical aortic, no risk factors: target 2.5 (2.0–3.0)."; }
        L.push(t);
        L.push("INR " + i + ": " + (i < lo ? "below range — adjust dose, recheck; urgent echo if new symptoms." : i > hi ? (i > 9 ? "very high — hold warfarin, oral vitamin K, check for bleeding." : "above range — reduce/omit dose, recheck.") : "in range."));
        if (g("mech")) L.push("Never use DOACs with mechanical valves.");
        return L;
      });
    },
    sechtncalc(el, U) {
      build(el, U, "Secondary hypertension screen", [["age", "Age at diagnosis (years)", "e.g. 32"], ["k", "Potassium (mmol/L)", "e.g. 3.4"], ["drugs", "Number of BP drugs at full dose", "e.g. 1"]], [["obese", "Obese / snoring"], ["parox", "Paroxysmal headache, sweats, palpitations"], ["cush", "Cushingoid features"], ["crrise", "Creatinine rise > 30% on ACEi/ARB or flash oedema"], ["nsaid", "NSAIDs, pill, steroids, decongestants"], ["leg", "Weak femoral pulses / arm-leg BP gap"]], (v, g) => {
        const a = v("age"), k = v("k"), d = v("drugs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(k) || k < 1.5 || k > 9 || !n(d) || d < 0 || d > 10) return null;
        const scr = a < 40 || d >= 3 || k < 3.5;
        L.push(scr ? "Screen for secondary hypertension (" + [a < 40 ? "age < 40" : "", d >= 3 ? "resistant" : "", k < 3.5 ? "low K" : ""].filter(Boolean).join(", ") + "): aldosterone/renin ratio, U&E, eGFR, urine ACR, TSH." : "Routine work-up; consider aldosterone/renin ratio (recommended for all confirmed hypertension).");
        if (g("obese")) L.push("Sleep study for OSA" + (a < 40 ? " (first step in obese young adults)." : "."));
        if (g("parox")) L.push("Plasma free metanephrines.");
        if (g("cush")) L.push("Overnight dexamethasone suppression test or late-night salivary cortisol.");
        if (g("crrise")) L.push("Renal artery imaging (Doppler/CTA/MRA).");
        if (g("nsaid")) L.push("Stop/replace BP-raising drugs and recheck.");
        if (g("leg")) L.push("Coarctation: echo/CT or MR aorta.");
        return L;
      });
    },
    ltotcalc(el, U) {
      build(el, U, "LTOT eligibility", [["pao2", "PaO2 when stable (kPa)", "e.g. 7.1"], ["hct", "Haematocrit (%)", "e.g. 50"], ["wks", "Weeks since last exacerbation", "e.g. 8"]], [["oed", "Peripheral oedema"], ["ph", "Pulmonary hypertension on echo"], ["smoke", "Current smoker (incl. household)"], ["co2", "Hypercapnic (PaCO2 > 6 kPa)"]], (v, g) => {
        const p = v("pao2"), h = v("hct"), w = v("wks"), L = [];
        if (!n(p) || p < 3 || p > 20 || !n(h) || h < 15 || h > 80 || !n(w) || w < 0 || w > 520) return null;
        if (w < 5) L.push("Within 5 weeks of exacerbation: repeat ABG when stable before deciding.");
        const mmhg = Math.round(p * 7.5);
        let elig = p <= 7.3 || (p <= 8 && (h >= 55 || g("oed") || g("ph")));
        L.push("PaO2 " + p + " kPa (" + mmhg + " mmHg): " + (elig ? "meets LTOT criteria — confirm with second ABG ≥ 3 weeks apart; ≥ 15 h/day, target SpO2 88–92%." : "does not meet LTOT criteria — no survival benefit; optimise treatment, pulmonary rehab."));
        if (elig && g("smoke")) L.push("Smoking: serious fire/burn risk — do not prescribe until stopped; cessation support.");
        if (elig && g("co2")) L.push("Hypercapnia: titrate with ABG; consider home NIV.");
        return L;
      });
    }
  });
})();
