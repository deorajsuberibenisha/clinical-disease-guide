/* N-406 calculators: argcalc, mangcalc, cucalc, vitecalc, secalc */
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
    argcalc(el, U) {
      build(el, U, "Argyria", [["spo2", "SpO₂ on air (%)", "e.g. 97"], ["mon", "Months of discolouration", "e.g. 24"]], [["silver", "Colloidal silver / silver drops / silver work"], ["sun", "Worse on sun-exposed skin"], ["nail", "Blue lunulae"], ["drug", "Amiodarone or minocycline use"], ["local", "Localised patch at jewellery/needle site"], ["biopsy", "Biopsy shows silver granules"]], (v, g) => {
        const s = v("spo2"), m = v("mon"), L = [];
        if (!n(s) || s < 40 || s > 100 || !n(m) || m < 0 || m > 1200) return null;
        if (s < 92) { L.push("SpO₂ " + s + "%: true cyanosis/hypoxaemia — urgent cardiorespiratory work-up."); return L; }
        if (g("biopsy")) L.push("Argyria confirmed.");
        else if (g("local")) L.push("Localised argyria likely — remove source; biopsy if doubt.");
        else if (g("silver") && (g("sun") || g("nail"))) L.push("Generalised argyria likely — skin biopsy (EDX) to confirm.");
        else if (g("drug")) L.push("Drug-induced pigmentation possible (amiodarone/minocycline).");
        else L.push("Normal SpO₂ grey-blue skin: ask about silver, drugs; consider haemochromatosis/adrenal causes; methaemoglobin if saturation gap.");
        if (g("silver") || g("biopsy")) L.push("Stop silver; sun protection; laser referral (chelation ineffective); check kidneys and platelets.");
        if (m > 0) L.push("Duration " + m + " months: pigmentation usually permanent without laser.");
        return L;
      });
    },
    mangcalc(el, U) {
      build(el, U, "Manganese toxicity", [["mn", "Whole-blood manganese (µg/L; 0 if not done)", "e.g. 25"], ["yrs", "Years of exposure", "e.g. 5"]], [["occ", "Welding/mining/battery/ferro-alloy work"], ["eph", "Ephedrone (home-made methcathinone) use"], ["pn", "Long-term parenteral nutrition"], ["liver", "Cirrhosis / portosystemic shunt"], ["mri", "MRI T1 pallidal hyperintensity"], ["park", "Parkinsonism/dystonia/gait disorder"], ["ldopa", "Clear levodopa response"]], (v, g) => {
        const mn = v("mn"), y = v("yrs"), L = [];
        if (!n(mn) || mn < 0 || mn > 2000 || !n(y) || y < 0 || y > 80) return null;
        const exp = ["occ", "eph", "pn", "liver"].filter(k => g(k)).length;
        if (mn > 15) L.push("Blood Mn " + mn + " µg/L: above usual range (~4–15).");
        if (g("park") && (exp || mn > 15) && g("mri")) L.push("Manganism likely: remove exposure, correct iron, consider chelation (EDTA/PAS) early.");
        else if (g("park") && exp) L.push("Possible manganism: MRI brain, blood Mn.");
        else if (g("mri") && !g("park")) L.push("T1 pallidal signal without symptoms: reduce exposure, monitor.");
        else if (g("park")) L.push("Parkinsonism without exposure: consider Parkinson disease, drugs, Wilson.");
        else L.push("Select findings.");
        if (g("ldopa")) L.push("Good levodopa response favours Parkinson disease.");
        if (g("pn")) L.push("PN: reduce/stop manganese in trace elements.");
        if (y > 0 && g("occ")) L.push(y + " years exposure: notify occupational health.");
        return L;
      });
    },
    cucalc(el, U) {
      build(el, U, "Copper deficiency", [["cu", "Serum copper (µmol/L)", "e.g. 6"], ["zn", "Serum zinc (µmol/L)", "e.g. 14"], ["anc", "Neutrophils (×10⁹/L)", "e.g. 1.2"]], [["bypass", "Bariatric bypass/malabsorption"], ["zinc", "High zinc intake (supplements, denture cream)"], ["myelo", "Sensory ataxia/spastic gait"], ["b12low", "B12 low"], ["severe", "Severe deficit or poor oral absorption"]], (v, g) => {
        const c = v("cu"), z = v("zn"), a = v("anc"), L = [];
        if (!n(c) || c < 0.1 || c > 60 || !n(z) || z < 1 || z > 200 || !n(a) || a < 0 || a > 100) return null;
        if (c >= 11) { L.push("Copper " + c + " µmol/L: normal range — copper deficiency unlikely."); if (g("myelo") && !g("b12low")) L.push("Myelopathy: MRI spine, other causes."); return L; }
        L.push("Copper " + c + " µmol/L: low" + (c < 5 ? " (severe)." : "."));
        if (z > 20 || g("zinc")) L.push(z > 20 ? "High zinc (" + z + " µmol/L): stop zinc source." : "High zinc intake: stop zinc source.");
        if (a < 1.5) L.push("Neutropenia " + a + ": consistent; avoid MDS label until copper corrected.");
        L.push(g("severe") || c < 5 || g("bypass") ? "IV copper 2–4 mg/day × 6 days, then oral 2–8 mg/day." : "Oral elemental copper 8 mg/day, taper weekly to 2 mg/day.");
        if (g("myelo")) L.push("Myeloneuropathy: blood recovers in weeks; neurology may only stabilise — physiotherapy.");
        if (g("b12low")) L.push("Also treat B12 deficiency.");
        return L;
      });
    },
    vitecalc(el, U) {
      build(el, U, "Vitamin E deficiency", [["ve", "Serum α-tocopherol (µmol/L)", "e.g. 4"], ["kg", "Weight (kg)", "e.g. 30"], ["age", "Age (years)", "e.g. 12"]], [["ataxia", "Progressive ataxia/areflexia"], ["malab", "Cholestasis/CF/short bowel/steatorrhoea"], ["acanth", "Acanthocytes or very low lipids"], ["card", "Cardiomyopathy or diabetes"], ["ttpa", "TTPA variant confirmed"]], (v, g) => {
        const e = v("ve"), w = v("kg"), a = v("age"), L = [];
        if (!n(e) || e < 0 || e > 200 || !n(w) || w < 0.5 || w > 250 || !n(a) || a < 0 || a > 110) return null;
        if (e >= 12) { L.push("Vitamin E " + e + " µmol/L: normal."); if (g("card") && g("ataxia")) L.push("Ataxia with cardiomyopathy/diabetes: Friedreich ataxia testing."); return L; }
        L.push("Vitamin E " + e + " µmol/L: low" + (e < 5 ? " (severe)." : "."));
        if (g("acanth")) L.push("Acanthocytes/low lipids: abetalipoproteinaemia — 100–300 IU/kg/day, specialist.");
        else if (g("malab")) L.push("Malabsorption: TPGS vitamin E ~" + Math.round(20 * w) + " IU/day (15–25 IU/kg/day); treat cause.");
        else if (g("ttpa") || g("ataxia")) L.push("AVED (TTPA" + (g("ttpa") ? " confirmed" : " — test") + "): vitamin E " + (a < 18 ? Math.min(1500, Math.round(40 * w)) + " mg/day (40 mg/kg)" : "800–1500 mg/day") + ", lifelong.");
        L.push("Target high-normal level; recheck 6–12 monthly; eye review for retinopathy.");
        return L;
      });
    },
    secalc(el, U) {
      build(el, U, "Selenium status", [["se", "Plasma selenium (µmol/L)", "e.g. 0.5"], ["crp", "CRP (mg/L)", "e.g. 5"]], [["pn", "Long-term PN / malabsorption / bariatric"], ["card", "Dilated cardiomyopathy"], ["myo", "Myalgia/raised CK"], ["nail", "White nail beds"], ["tox", "Garlic breath, hair/nail loss on supplements"]], (v, g) => {
        const s = v("se"), c = v("crp"), L = [];
        if (!n(s) || s <= 0 || s > 20 || !n(c) || c < 0 || c > 600) return null;
        if (s > 2.5 || g("tox")) { L.push("High selenium/symptoms of excess: selenosis — stop supplements."); return L; }
        if (s >= 0.8) { L.push("Selenium " + s + " µmol/L: adequate."); return L; }
        if (c > 20) L.push("CRP " + c + ": plasma selenium falls in inflammation — interpret cautiously, recheck when CRP < 20.");
        else L.push("Selenium " + s + " µmol/L: low.");
        const f = ["pn", "card", "myo", "nail"].filter(k => g(k)).length;
        if (c <= 20 || f >= 2) L.push("Replace: oral selenium ~100 µg/day or add to PN; recheck in 3 months.");
        if (g("card")) L.push("Cardiomyopathy: heart failure treatment; selenium may not reverse established disease.");
        return L;
      });
    }
  });
})();
