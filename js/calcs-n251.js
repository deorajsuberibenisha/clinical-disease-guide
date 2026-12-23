/* N-251 calculators: h2fpefcalc, sscalc, cardmasscalc, lpacalc, corpulcalc. Sources on each page (ESC 2023 HF, ESC 2021 pacing, cardio-oncology, EAS 2022 Lp(a), ESC/ERS 2022 PH, NICE NG115). */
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
    h2fpefcalc(el, U) {
      build(el, U, "H₂FPEF score", [["age", "Age (years)", "e.g. 72"], ["bmi", "BMI (kg/m²)", "e.g. 33"], ["ee", "E/e′ ratio", "e.g. 12"], ["pasp", "PA systolic pressure on echo (mmHg)", "e.g. 40"], ["ef", "LVEF (%)", "e.g. 58"], ["bnp", "NT-proBNP (pg/mL, optional)", "e.g. 450"]], [["af", "Atrial fibrillation (paroxysmal or persistent)"], ["htn2", "≥ 2 antihypertensive medicines"], ["amy", "Amyloid red flags (carpal tunnel, low voltage, thick walls, older man)"]], (v, g) => {
        const a = v("age"), b = v("bmi"), e = v("ee"), p = v("pasp"), ef = v("ef"), nb = v("bnp"), L = [];
        if (!n(a) || a < 18 || a > 110 || !n(b) || b < 12 || b > 80 || !n(e) || e < 1 || e > 50 || !n(p) || p < 10 || p > 150 || !n(ef) || ef < 5 || ef > 85 || (n(nb) && (nb < 0 || nb > 100000))) return null;
        if (ef < 50) { L.push("LVEF " + ef + "%: not HFpEF (" + (ef <= 40 ? "HFrEF" : "HFmrEF") + ") — follow that pathway."); return L; }
        const s = (b > 30 ? 2 : 0) + (g("htn2") ? 1 : 0) + (g("af") ? 3 : 0) + (p > 35 ? 1 : 0) + (a > 60 ? 1 : 0) + (e > 9 ? 1 : 0);
        L.push("H₂FPEF score " + s + "/9: " + (s >= 6 ? "HFpEF highly likely (> 90%)." : s >= 2 ? "intermediate — consider NT-proBNP, stress echo or invasive haemodynamics." : "HFpEF unlikely — consider other causes of breathlessness."));
        if (n(nb)) L.push(nb >= 125 ? "NT-proBNP " + nb + " supports HF (lower values occur in obesity)." : "NT-proBNP " + nb + " < 125: HF less likely" + (b > 30 ? " (but obesity lowers NP)." : "."));
        if (g("amy")) L.push("Amyloid red flags: technetium (DPD/PYP) scan + serum/urine free light chains.");
        if (s >= 2) L.push("If HFpEF: SGLT2 inhibitor (Class I), diuretic for congestion, treat BP, AF, obesity, diabetes, iron deficiency, OSA; consider MRA/finerenone.");
        return L;
      });
    },
    sscalc(el, U) {
      build(el, U, "Sinus node dysfunction", [["age", "Age (years)", "e.g. 76"], ["hr", "Resting/minimum HR (bpm)", "e.g. 42"], ["pause", "Longest pause (s, optional)", "e.g. 4"]], [["sympt", "Dizziness/syncope/fatigue"], ["corr", "Symptoms documented with bradycardia/pause"], ["tb", "Tachy-brady (AF with pauses)"], ["drug", "On beta-blocker, rate-limiting CCB, digoxin, amiodarone, donepezil"], ["tft", "Hypothyroid or K > 5.5"], ["sleep", "Only during sleep / athlete"], ["unstable", "Hypotension, shock, heart failure now"]], (v, g) => {
        const a = v("age"), h = v("hr"), p = v("pause"), L = [];
        if (!n(a) || a < 10 || a > 110 || !n(h) || h < 10 || h > 200 || (n(p) && (p < 0 || p > 60))) return null;
        if (g("unstable")) { L.push("UNSTABLE bradycardia: atropine 500 µg IV (repeat to 3 mg); adrenaline/isoprenaline infusion; transcutaneous pacing."); return L; }
        if (g("drug")) L.push("Review/stop rate-slowing drugs before deciding on pacing.");
        if (g("tft")) L.push("Correct hypothyroidism/hyperkalaemia.");
        if (g("sleep") && !g("sympt")) { L.push("Asymptomatic nocturnal/athletic bradycardia: no treatment."); return L; }
        const sig = n(p) && (p >= 6 || (p >= 3 && g("sympt")));
        if (g("tb")) L.push("Tachy-brady: pacemaker if symptomatic pauses or rate control needed; anticoagulate per CHA₂DS₂-VA; ablation an option in selected.");
        if ((g("sympt") && g("corr")) || sig) L.push("Symptomatic SND with correlation" + (n(p) ? " (pause " + p + " s)" : "") + ": permanent pacemaker (dual-chamber, minimise ventricular pacing).");
        else if (g("sympt")) L.push("Symptoms without documented correlation: ambulatory monitoring (Holter/event/ILR), exercise test for chronotropic incompetence.");
        else L.push("Asymptomatic: observe; no pacing.");
        return L;
      });
    },
    cardmasscalc(el, U) {
      build(el, U, "Cardiac mass", [["size", "Size (cm)", "e.g. 2.5"]], [["la", "Left atrium, attached to interatrial septum"], ["la_af", "LA appendage, AF"], ["lv", "LV apex after anterior MI / LV dysfunction"], ["valve", "On a valve leaflet"], ["fever", "Fever, positive blood cultures"], ["emb", "Embolic event"], ["mobile", "Mobile"], ["ra", "Right atrium with pericardial effusion"], ["cancer", "Known malignancy"], ["child", "Child / tuberous sclerosis"], ["cmrthr", "CMR: no enhancement (thrombus pattern)"]], (v, g) => {
        const s = v("size"), L = [];
        if (!n(s) || s < 0.1 || s > 15) return null;
        if (g("fever") && g("valve")) L.push("Valvular mass with fever/bacteraemia: VEGETATION — endocarditis pathway (cultures, TOE, antibiotics).");
        if (g("lv") || g("la_af") || g("cmrthr")) L.push("THROMBUS likely: anticoagulate (warfarin or DOAC per context); repeat imaging at 3 months.");
        if (g("la") && !g("cmrthr")) L.push("Left atrial mass on septal stalk: MYXOMA likely — urgent cardiac surgery (embolism/obstruction risk); do not rely on anticoagulation.");
        if (g("valve") && !g("fever")) L.push("Valve mass without infection: papillary fibroelastoma likely — surgery if mobile, ≥ 1 cm, left-sided or embolic" + ((g("mobile") || s >= 1 || g("emb")) ? " (criteria met)." : "."));
        if (g("ra") || g("cancer")) L.push(g("cancer") ? "Known cancer: METASTASIS most likely — CMR/PET, oncology; drain effusion if tamponade." : "RA mass with effusion: consider angiosarcoma — CMR, CT, PET, biopsy.");
        if (g("child")) L.push("Child: rhabdomyoma (tuberous sclerosis) — often regresses; observe unless obstruction/arrhythmia.");
        if (!L.length) L.push("Indeterminate: TOE and cardiac MRI to characterise; exclude normal variants.");
        return L;
      });
    },
    lpacalc(el, U) {
      build(el, U, "Lipoprotein(a)", [["lpa", "Lp(a) value", "e.g. 150"]], [["nmol", "Units are nmol/L (untick for mg/dL)"], ["ascvd", "Established ASCVD"], ["prem", "Premature ASCVD (personal or family)"], ["fh", "Familial hypercholesterolaemia"]], (v, g) => {
        const x = v("lpa"), L = [];
        if (!n(x) || x < 0 || x > 2000) return null;
        const mg = g("nmol") ? x / 2.4 : x, nm = g("nmol") ? x : x * 2.4;
        L.push("Lp(a) ≈ " + mg.toFixed(0) + " mg/dL ≈ " + nm.toFixed(0) + " nmol/L (conversion approximate).");
        if (mg > 180) L.push("Very high (> 180 mg/dL / > 430 nmol/L): risk similar to heterozygous FH.");
        else if (mg > 50) L.push("High (> 50 mg/dL / > 125 nmol/L): increased ASCVD and aortic stenosis risk — reclassify risk upward.");
        else if (mg >= 30) L.push("Grey zone (30–50 mg/dL): modest; consider with other risk factors.");
        else { L.push("< 30 mg/dL (< 75 nmol/L): no added risk; no need to repeat."); return L; }
        L.push(g("ascvd") || g("fh") ? "Intensive LDL-C lowering: high-intensity statin + ezetimibe ± PCSK9 inhibitor (also lowers Lp(a) 20–30%)." : "Use to reclassify risk: start/intensify statin if borderline/intermediate risk; control BP, smoking, diabetes.");
        L.push("Cascade test first-degree relatives" + (g("prem") ? " (premature ASCVD present)." : ".") + " Niacin not recommended; specific Lp(a) agents are in trials.");
        return L;
      });
    },
    corpulcalc(el, U) {
      build(el, U, "Cor pulmonale / LTOT", [["pao2", "PaO₂ on air, stable (kPa)", "e.g. 7.8"], ["paco2", "PaCO₂ (kPa)", "e.g. 6.4"], ["ph", "pH", "e.g. 7.38"], ["hct", "Haematocrit (L/L, optional)", "e.g. 0.56"]], [["oedema", "Peripheral oedema / RV failure"], ["phtn", "Pulmonary hypertension on echo"], ["smoke", "Current smoker"], ["obese", "Obesity (BMI ≥ 30) with daytime sleepiness"], ["alt", "Lives at high altitude (> 2500 m)"]], (v, g) => {
        const o = v("pao2"), c = v("paco2"), ph = v("ph"), h = v("hct"), L = [];
        if (!n(o) || o < 2 || o > 20 || !n(c) || c < 2 || c > 20 || !n(ph) || ph < 6.8 || ph > 7.7 || (n(h) && (h < 0.2 || h > 0.8))) return null;
        const cp = g("oedema") || g("phtn") || (n(h) && h >= 0.55);
        if (o <= 7.3 || (o <= 8.0 && cp)) L.push("LTOT indicated (PaO₂ " + o + " kPa" + (o > 7.3 ? " with cor pulmonale/polycythaemia" : "") + "): ≥ 15 h/day" + (g("smoke") ? " — must stop smoking first (fire risk)." : "."));
        else L.push("PaO₂ " + o + " kPa: LTOT not indicated now; reassess when stable.");
        if (c > 6 && ph < 7.35) L.push("Acidotic hypercapnia: acute NIV.");
        else if (c > 6.5 || g("obese")) L.push("Chronic hypercapnia" + (g("obese") ? "/possible OHS" : "") + ": consider home NIV; sleep study.");
        if (n(h) && h > 0.56) L.push("Haematocrit " + h + ": secondary polycythaemia — venesect if symptomatic/very high.");
        if (g("oedema")) L.push("RV failure: gentle diuresis (RV is preload-dependent); echo; treat lung disease.");
        if (g("alt")) L.push("High-altitude resident: consider chronic mountain sickness — descent improves it.");
        L.push("Pulmonary vasodilators generally not recommended in group 3 PH — refer severe PH to a specialist centre.");
        return L;
      });
    }
  });
})();
