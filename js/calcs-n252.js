/* N-252 calculators: cgmcalc, t1dcalc, hba1ccalc, mohcalc, sfncalc. Sources on each page (TIR consensus 2019, ADA/EASD 2021, ADA SoC, ICHD-3, Besta/NICE CG173). */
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
    cgmcalc(el, U) {
      build(el, U, "CGM / AGP metrics", [["wear", "Sensor wear (% of 14 days)", "e.g. 85"], ["tir", "Time in range 3.9–10 (%)", "e.g. 62"], ["tbr1", "Time < 3.9 mmol/L (%, total)", "e.g. 5"], ["tbr2", "Time < 3.0 mmol/L (%)", "e.g. 1.5"], ["tar", "Time > 10 mmol/L (%, total)", "e.g. 33"], ["cv", "Coefficient of variation (%)", "e.g. 38"], ["mean", "Mean glucose (mmol/L)", "e.g. 9.2"]], [["older", "Older / high-risk (frail, hypoglycaemia unaware)"], ["noct", "Lows mainly overnight"], ["pp", "Highs mainly after meals"]], (v, g) => {
        const w = v("wear"), t = v("tir"), b1 = v("tbr1"), b2 = v("tbr2"), a = v("tar"), c = v("cv"), m = v("mean"), L = [];
        if (!n(w) || w < 0 || w > 100 || !n(t) || t < 0 || t > 100 || !n(b1) || b1 < 0 || b1 > 100 || !n(b2) || b2 < 0 || b2 > b1 || !n(a) || a < 0 || a > 100 || !n(c) || c < 0 || c > 100 || !n(m) || m < 2 || m > 30) return null;
        if (w < 70) L.push("Wear " + w + "% < 70%: data insufficient — interpret cautiously.");
        const gmi = 3.31 + 0.02392 * m * 18;
        L.push("GMI ≈ " + gmi.toFixed(1) + "% (" + Math.round((gmi - 2.15) * 10.929) + " mmol/mol).");
        const tt = g("older") ? 50 : 70, bt = g("older") ? 1 : 4;
        const hypo = b1 > bt || b2 > 1;
        L.push("TIR " + t + "% (target > " + tt + "%): " + (t > tt ? "met." : "below target."));
        L.push("TBR " + b1 + "% (target < " + bt + "%), < 3.0: " + b2 + "% (target < 1%): " + (hypo ? "TOO MUCH HYPOGLYCAEMIA — address FIRST." : "acceptable."));
        L.push("TAR " + a + "% (target < " + (g("older") ? 50 : 25) + "%); CV " + c + "% (" + (c <= 36 ? "stable" : "unstable — higher hypo risk") + ").");
        if (hypo) L.push(g("noct") ? "Nocturnal lows: reduce basal insulin (~10–20%), check bedtime snack/alcohol/exercise." : "Daytime lows: review bolus doses, insulin stacking, exercise, sulfonylureas.");
        else if (t <= tt) L.push(g("pp") ? "Post-meal highs: pre-bolus 15–20 min, review carb ratio." : "Overnight/fasting highs: titrate basal insulin.");
        return L;
      });
    },
    t1dcalc(el, U) {
      build(el, U, "Type 1 diabetes insulin start", [["wt", "Weight (kg)", "e.g. 60"], ["tdd", "Total daily dose factor (units/kg)", "e.g. 0.5"]], [["ketones", "Ketones ≥ 3 / DKA now"], ["lowrisk", "Frail, renal impairment or hypoglycaemia risk"], ["honey", "Honeymoon (recent diagnosis, low needs)"]], (v, g) => {
        const w = v("wt"), f = v("tdd"), L = [];
        if (!n(w) || w < 20 || w > 250 || !n(f) || f < 0.1 || f > 2) return null;
        if (g("ketones")) { L.push("DKA/ketones ≥ 3: DKA protocol (IV fluids, fixed-rate IV insulin 0.1 U/kg/h) before subcutaneous regimen."); return L; }
        let k = f; if (g("lowrisk") || g("honey")) k = Math.min(k, 0.3);
        const tdd = w * k, bas = tdd * 0.5, bol = tdd * 0.5 / 3;
        L.push("Total daily dose ≈ " + tdd.toFixed(0) + " units (" + k + " U/kg).");
        L.push("Basal ≈ " + bas.toFixed(0) + " units once daily (glargine/degludec) — or NPH split 2/3 morning, 1/3 bedtime.");
        L.push("Bolus ≈ " + bol.toFixed(0) + " units with each main meal (or carb ratio ≈ 1 unit per " + Math.round(500 / tdd) + " g).");
        L.push("Correction factor ≈ 1 unit lowers glucose by " + (100 / tdd).toFixed(1) + " mmol/L. Titrate every 3 days; CGM; teach hypo treatment and sick day rules.");
        return L;
      });
    },
    hba1ccalc(el, U) {
      build(el, U, "HbA1c interpretation", [["val", "HbA1c value", "e.g. 7.2"]], [["mmol", "Value is in mmol/mol (untick for %)"], ["anaemia", "Iron/B12/folate deficiency (untreated)"], ["haem", "Haemolysis, blood loss, recent transfusion, ESA, treated anaemia"], ["variant", "Haemoglobin variant / thalassaemia"], ["preg", "Pregnancy or < 2 months postpartum"], ["ckd", "CKD stage 4–5 / dialysis"], ["rapid", "Symptoms < 2 months / suspected type 1 / child"]], (v, g) => {
        const x = v("val"), L = [];
        if (!n(x) || x <= 0 || x > 200) return null;
        const pc = g("mmol") ? x / 10.929 + 2.15 : x;
        if (pc < 3 || pc > 20) { L.push("Value " + x + (g("mmol") ? " mmol/mol" : "%") + " is implausible — check the units tick-box (mmol/mol values are usually 20–150; % values 4–15)."); return L; }
        const mm = (pc - 2.15) * 10.929, eag = 1.59 * pc - 2.59;
        L.push("HbA1c " + pc.toFixed(1) + "% = " + mm.toFixed(0) + " mmol/mol; estimated average glucose ≈ " + eag.toFixed(1) + " mmol/L.");
        const unrel = g("haem") || g("variant") || g("preg") || g("ckd") || g("rapid");
        L.push(mm >= 48 ? "≥ 48 mmol/mol: diabetes range (repeat to confirm if asymptomatic)." : mm >= 42 ? "42–47 mmol/mol: prediabetes (non-diabetic hyperglycaemia)." : "< 42 mmol/mol: normal range.");
        if (g("anaemia")) L.push("Iron/B12/folate deficiency can FALSELY RAISE HbA1c — confirm with glucose; repeat after treatment.");
        if (g("haem")) L.push("Shortened red cell survival/young cells: HbA1c FALSELY LOW.");
        if (g("variant")) L.push("Hb variant/thalassaemia: check lab method interference; use glucose/fructosamine.");
        if (g("preg")) L.push("Pregnancy: do not use HbA1c for diagnosis — OGTT.");
        if (g("ckd")) L.push("Advanced CKD: HbA1c unreliable — glucose monitoring/CGM.");
        if (g("rapid")) L.push("Rapid onset/suspected type 1/child: use plasma glucose and ketones, not HbA1c.");
        if (unrel) L.push("Diagnosis should rest on plasma glucose (fasting/OGTT/random with symptoms).");
        return L;
      });
    },
    mohcalc(el, U) {
      build(el, U, "Medication-overuse headache (ICHD-3)", [["hd", "Headache days per month", "e.g. 20"], ["simple", "Days/month simple analgesic (paracetamol, NSAID, aspirin)", "e.g. 12"], ["trip", "Days/month triptan/ergot/opioid/combination", "e.g. 11"], ["months", "Duration of this pattern (months)", "e.g. 6"]], [["primary", "Pre-existing primary headache (migraine/TTH)"], ["opioid", "Opioid or barbiturate among overused drugs"], ["redflag", "Red flags (new > 50, focal signs, papilloedema, systemic)"]], (v, g) => {
        const h = v("hd"), s = v("simple"), t = v("trip"), mo = v("months"), L = [];
        if (!n(h) || h < 0 || h > 31 || !n(s) || s < 0 || s > 31 || !n(t) || t < 0 || t > 31 || !n(mo) || mo < 0 || mo > 600) return null;
        if (g("redflag")) L.push("RED FLAGS: exclude secondary headache (imaging, ESR, fundoscopy) first.");
        const over = t >= 10 || s >= 15 || (s + t >= 10 && s > 0 && t > 0);
        const met = h >= 15 && over && mo > 3 && g("primary");
        L.push(met ? "ICHD-3 criteria MET: medication-overuse headache." : "ICHD-3 MOH criteria not fully met (" + [h < 15 ? "headache < 15 d/mo" : "", !over ? "intake below thresholds" : "", mo <= 3 ? "≤ 3 months" : "", !g("primary") ? "no pre-existing headache disorder" : ""].filter(Boolean).join(", ") + ").");
        if (met) {
          L.push(g("opioid") ? "Withdraw opioid/barbiturate GRADUALLY with support." : "Stop overused drug abruptly (simple analgesics/triptans); expect 2–10 days of worse headache.");
          L.push("Start preventive now (amitriptyline, propranolol, topiramate, candesartan; botulinum toxin/CGRP mAb for chronic migraine). Then limit acute drugs to ≤ 2–3 days/week; diary; review at 2–3 months.");
        } else if (over) L.push("At-risk intake: limit acute treatment and consider prevention.");
        return L;
      });
    },
    sfncalc(el, U) {
      build(el, U, "Small fibre neuropathy", [["age", "Age (years)", "e.g. 48"], ["a1c", "HbA1c (mmol/mol, optional)", "e.g. 44"]], [["burn", "Burning/prickling pain, allodynia"], ["pin", "Reduced pinprick/temperature"], ["large", "Weakness, areflexia or loss of vibration/proprioception"], ["ncsnorm", "Nerve conduction normal"], ["auto", "Autonomic symptoms (dry eyes/mouth, sweating, orthostasis)"], ["sicca", "Sicca/arthralgia"], ["young", "Pain crises, angiokeratoma, proteinuria (young)"], ["patch", "Skin patches / thickened nerves"]], (v, g) => {
        const a = v("age"), h = v("a1c"), L = [];
        if (!n(a) || a < 1 || a > 110 || (n(h) && (h < 15 || h > 200))) return null;
        const sc = (g("burn") ? 1 : 0) + (g("pin") ? 1 : 0) + (g("ncsnorm") ? 1 : 0) + (g("auto") ? 1 : 0);
        if (g("large")) L.push("Large-fibre signs present: large-fibre or mixed neuropathy — NCS/EMG pathway (SFN may coexist).");
        L.push(sc >= 3 && !g("large") ? "Probable small fibre neuropathy (" + sc + "/4 features) — confirm with skin biopsy (IENFD)/QST if available." : sc >= 2 ? "Possible SFN — complete examination and NCS." : "SFN unlikely on these features.");
        if (n(h)) L.push(h >= 48 ? "HbA1c " + h + ": diabetes — likely cause." : h >= 42 ? "HbA1c " + h + ": prediabetes — consider OGTT; plausible cause." : "HbA1c normal — OGTT may still reveal IGT.");
        if (g("sicca")) L.push("Sicca: Sjögren — ANA, Ro/La.");
        if (g("young")) L.push("Consider Fabry disease — alpha-galactosidase/GLA genetics.");
        if (g("patch")) L.push("Consider leprosy — slit-skin smear, nerve examination.");
        L.push("Cause screen: B12, TFT, coeliac serology, HIV/HCV, SPEP + free light chains, lipids, alcohol/drug history. Pain: amitriptyline, duloxetine, gabapentinoid; avoid long-term opioids.");
        return L;
      });
    }
  });
})();
