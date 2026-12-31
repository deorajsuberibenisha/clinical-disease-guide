/* N-367 calculators: hdvcalc, hyspcalc, ariscatcalc, hellpcalc, cscalc. Sources on each page (EASL HDV 2023, MSD hypersplenism, ARISCAT, HELLP Tennessee/Mississippi, CDC 2021 congenital syphilis). */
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
    hdvcalc(el, U) {
      build(el, U, "Hepatitis D next step", [["alt", "ALT (U/L)", "e.g. 90"]], [["hbs", "HBsAg positive"], ["ab", "Anti-HDV positive"], ["rna", "HDV RNA detectable"], ["cirr", "Cirrhosis (clinical, scan or elastography)"], ["risk", "Ongoing risk (injecting drugs, partner with HDV, from high-prevalence area)"], ["preg", "Pregnant"]], (v, g) => {
        const a = v("alt"), L = [];
        if (!n(a) || a < 1 || a > 10000) return null;
        if (!g("hbs")) return ["HDV needs hepatitis B: if HBsAg is negative, HDV infection is not possible. Offer HBV vaccination if not immune."];
        if (!g("ab")) { L.push("Anti-HDV negative or not done: test anti-HDV now if never tested" + (g("risk") || a > 40 ? "; repeat yearly while risk or raised ALT (" + a + ") persists." : ".")); return L; }
        if (!g("rna")) { L.push("Anti-HDV positive, HDV RNA negative/not done: request HDV RNA; if negative, likely past infection — repeat RNA in 6–12 months."); return L; }
        L.push("Chronic hepatitis D: refer to hepatologist for bulevirtide or peginterferon assessment" + (g("preg") ? " (both avoided in pregnancy — tenofovir only if HBV criteria)." : "."));
        if (g("cirr")) L.push("Cirrhosis: ultrasound ± AFP every 6 months, variceal screening, add nucleos(t)ide analogue.");
        L.push("ALT " + a + (a > 40 ? ": active inflammation." : ": normal ALT does not exclude progression.") + " Test HIV, HCV; vaccinate against hepatitis A; no alcohol.");
        return L;
      });
    },
    hyspcalc(el, U) {
      build(el, U, "Hypersplenism assessment", [["hb", "Haemoglobin (g/dL)", "e.g. 10"], ["wbc", "White cells (×10⁹/L)", "e.g. 3"], ["plt", "Platelets (×10⁹/L)", "e.g. 70"]], [["film", "Abnormal film (blasts, leucoerythroblastic, dysplasia)"], ["bleed", "Active bleeding"], ["proc", "Procedure or surgery planned"], ["ph", "Portal hypertension / cirrhosis"], ["fev", "Fever or recent travel to malaria area"]], (v, g) => {
        const h = v("hb"), w = v("wbc"), p = v("plt"), L = [];
        if (!n(h) || h < 1 || h > 25 || !n(w) || w < 0 || w > 500 || !n(p) || p < 0 || p > 2000) return null;
        const low = [h < 12 ? "Hb " + h : "", w < 4 ? "WBC " + w : "", p < 150 ? "platelets " + p : ""].filter(Boolean);
        if (!low.length) return ["Counts normal: no hypersplenism. Investigate the big spleen itself."];
        L.push("Low: " + low.join(", ") + ".");
        if (g("film") || p < 30 || w < 1.5 || h < 7) L.push("Lower than usual for hypersplenism or abnormal film: bone marrow and haematology review — exclude leukaemia, lymphoma, myelofibrosis, aplasia.");
        else L.push("Pattern fits hypersplenism: treat the cause and monitor FBC every 3–6 months.");
        if (g("fev")) L.push("Test for malaria (and rK39 for kala-azar where relevant).");
        if (g("ph")) L.push("Portal hypertension: Doppler ultrasound, variceal screening; partial splenic embolisation only for severe cytopenia.");
        if (g("bleed") || g("proc")) L.push(p < 50 ? "Platelets " + p + " with bleeding/procedure: platelet transfusion (response may be poor because of pooling); correct INR." : "Platelets " + p + ": usually safe for most procedures.");
        return L;
      });
    },
    ariscatcalc(el, U) {
      build(el, U, "ARISCAT postoperative pulmonary risk", [["age", "Age (years)", "e.g. 65"], ["spo2", "Pre-op SpO2 on air (%)", "e.g. 95"], ["dur", "Expected surgery duration (hours)", "e.g. 2.5"]], [["inf", "Respiratory infection in the last month"], ["anae", "Pre-op Hb ≤ 10 g/dL"], ["ua", "Upper abdominal incision"], ["thor", "Intrathoracic incision"], ["emer", "Emergency surgery"]], (v, g) => {
        const a = v("age"), s = v("spo2"), d = v("dur"), L = [];
        if (!n(a) || a < 16 || a > 110 || !n(s) || s < 50 || s > 100 || !n(d) || d < 0 || d > 24) return null;
        let sc = (a > 80 ? 16 : a > 50 ? 3 : 0) + (s <= 90 ? 24 : s <= 95 ? 8 : 0) + (g("inf") ? 17 : 0) + (g("anae") ? 11 : 0) + (g("thor") ? 24 : g("ua") ? 15 : 0) + (d > 3 ? 23 : d >= 2 ? 16 : 0) + (g("emer") ? 8 : 0);
        const band = sc >= 45 ? "high" : sc >= 26 ? "intermediate" : "low";
        L.push("ARISCAT " + sc + ": " + band + " risk.");
        L.push("All patients: stop smoking, early mobilisation, analgesia that allows deep breathing, breathing exercises, oral hygiene.");
        if (sc >= 26) L.push("Intermediate/high: lung-protective ventilation (6–8 mL/kg + PEEP), avoid fluid overload, regional analgesia, chest physiotherapy.");
        if (sc >= 45) L.push("High: inspiratory muscle training before elective surgery, optimise COPD/heart failure, consider HDU, continuous SpO2.");
        if (g("inf")) L.push("Recent chest infection: consider delaying elective surgery 4–6 weeks.");
        return L;
      });
    },
    hellpcalc(el, U) {
      build(el, U, "HELLP check (Tennessee / Mississippi)", [["plt", "Platelets (×10⁹/L)", "e.g. 80"], ["ast", "AST (U/L)", "e.g. 120"], ["ldh", "LDH (U/L)", "e.g. 700"], ["ga", "Gestation (weeks; 0 if postpartum)", "e.g. 32"]], [["dic", "DIC / bleeding"], ["pain", "Severe RUQ pain or suspected liver haematoma"], ["fetal", "Fetal compromise"], ["bp", "BP ≥ 160/110"]], (v, g) => {
        const p = v("plt"), a = v("ast"), l = v("ldh"), w = v("ga"), L = [];
        if (!n(p) || p < 1 || p > 1500 || !n(a) || a < 0 || a > 20000 || !n(l) || l < 0 || l > 50000 || !n(w) || w < 0 || w > 44) return null;
        const crit = [p < 100, a >= 70, l > 600].filter(Boolean).length;
        L.push(crit === 3 ? "Tennessee criteria met: HELLP syndrome." : crit > 0 ? "Partial HELLP (" + crit + "/3 criteria): treat as severe pre-eclampsia, repeat labs 6–12-hourly." : "Tennessee criteria not met: repeat labs if symptoms persist.");
        if (p <= 150) L.push("Mississippi class " + (p <= 50 ? "I (highest risk)" : p <= 100 ? "II" : "III") + ".");
        if (crit > 0 || g("bp")) L.push("Magnesium sulfate; " + (g("bp") ? "treat BP ≥ 160/110 within 15–60 min (labetalol/nifedipine/hydralazine)." : "control BP."));
        if (w === 0) L.push("Postpartum: monitor labs for 48 h; most recover in 3–5 days.");
        else if (w >= 34 || g("dic") || g("pain") || g("fetal")) L.push("Deliver after maternal stabilisation" + (g("pain") ? "; image liver (USS/CT) and involve surgeons." : "."));
        else if (w >= 24) L.push("Stable at " + w + " weeks: corticosteroids for fetal lungs, then delivery within 48 h.");
        else L.push("Under 24 weeks: senior obstetric decision; maternal safety first.");
        if (p < 50) L.push("Platelets " + p + ": transfuse before caesarean or if bleeding; avoid regional anaesthesia.");
        else if (p < 80) L.push("Platelets " + p + ": regional anaesthesia usually avoided — anaesthetist decision.");
        return L;
      });
    },
    cscalc(el, U) {
      build(el, U, "Congenital syphilis scenario (CDC 2021)", [["rm", "Mother's RPR titre (e.g. 16 for 1:16)", "e.g. 16"], ["ri", "Infant RPR titre (0 if non-reactive)", "e.g. 4"]], [["exam", "Infant examination abnormal (rash, snuffles, hepatosplenomegaly, pseudoparalysis)"], ["pcr", "Positive PCR/darkfield of lesion or placenta"], ["adeq", "Mother adequately treated with penicillin during pregnancy"], ["d30", "Treatment completed ≥ 30 days before delivery"], ["before", "Mother adequately treated before pregnancy, titre low and stable"], ["fu", "Follow-up certain"]], (v, g) => {
        const m = v("rm"), i = v("ri"), L = [];
        if (!n(m) || m < 1 || m > 4096 || !n(i) || i < 0 || i > 4096) return null;
        const pen10 = "Aqueous penicillin G 50,000 units/kg IV every 12 h (days 1–7), then every 8 h — 10 days total (or procaine 50,000 units/kg IM daily × 10 days).";
        if (g("exam") || g("pcr") || i >= 4 * m) { L.push("Scenario 1 — proven/highly probable." + (i >= 4 * m ? " Infant titre ≥ 4× mother's." : "")); L.push("Full evaluation: CSF, FBC, long-bone X-rays, LFT, eye and hearing."); L.push(pen10); }
        else if (!g("adeq") && !g("before") || (g("adeq") && !g("d30"))) { L.push("Scenario 2 — possible (mother untreated, inadequately treated, or treated < 30 days before birth)."); L.push("Evaluate (CSF, FBC, X-rays). " + pen10); if (g("fu")) L.push("If full evaluation normal and follow-up certain: benzathine penicillin 50,000 units/kg IM once is an option."); }
        else if (g("adeq")) { L.push("Scenario 3 — less likely (adequate treatment ≥ 30 days before birth)."); L.push("Benzathine penicillin 50,000 units/kg IM once (or serology follow-up only if mother's titre fell ≥ 4-fold and follow-up certain)."); }
        else { L.push("Scenario 4 — unlikely (treated before pregnancy, low stable titre)."); L.push("No treatment needed; benzathine once if follow-up uncertain."); }
        L.push("Repeat infant RPR every 2–3 months until non-reactive; test for HIV; treat the mother's partner. Check doses with your senior/national formulary.");
        return L;
      });
    }
  });
})();
