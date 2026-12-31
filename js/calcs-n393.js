/* N-393 calculators: menkcalc, cdccalc, sloscalc, nipcalc, psitcalc */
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
    menkcalc(el, U) {
      build(el, U, "Menkes disease assessment", [["age", "Age (days, corrected)", "e.g. 20"], ["cu", "Serum copper (µmol/L)", "e.g. 4"]], [["male", "Boy"], ["hair", "Sparse, steely, kinky hair / pili torti"], ["tone", "Hypotonia or seizures"], ["ftt", "Failure to thrive"], ["sdh", "Subdural haematoma or metaphyseal spurs"], ["fam", "Affected brother or maternal relative"]], (v, g) => {
        const a = v("age"), c = v("cu"), L = [];
        if (!n(a) || a < 0 || a > 7000 || !n(c) || c < 0 || c > 60) return null;
        const lowCu = a <= 42 ? c < 3 : c < 11;
        const feat = ["hair", "tone", "ftt", "sdh"].filter(k => g(k)).length;
        if (c > 0) L.push("Copper " + c + " µmol/L: " + (lowCu ? "low for age" : "not clearly low for age") + (a <= 42 ? " (normally low in first weeks — use catecholamine ratios)." : "."));
        if ((g("male") || g("fam")) && (feat >= 2 || (lowCu && c > 0 && feat >= 1) || g("fam"))) {
          L.push("Menkes disease possible: caeruloplasmin, plasma DOPA:DHPG, hair microscopy, ATP7A gene test.");
          L.push(a <= 28 ? "Age " + a + " days: urgent referral — copper histidinate works best started by 28 days." : "Age " + a + " days: refer urgently; benefit smaller after 28 days.");
        } else if (feat) L.push("Features not typical for Menkes" + (g("male") ? "" : " (mainly affects boys)") + "; consider other causes.");
        else L.push("Select the features present.");
        if (g("sdh")) L.push("Subdural/metaphyseal changes: safeguarding assessment as well — Menkes can mimic abuse.");
        return L;
      });
    },
    cdccalc(el, U) {
      build(el, U, "Cri du chat checks", [["age", "Age (months)", "e.g. 3"], ["wt", "Weight centile (%)", "e.g. 5"]], [["cry", "High-pitched cat-like cry"], ["micro", "Microcephaly"], ["face", "Round face, wide-set eyes, small jaw"], ["feed", "Feeding difficulty"], ["conf", "5p deletion confirmed"], ["heart", "Murmur / heart defect"]], (v, g) => {
        const a = v("age"), w = v("wt"), L = [];
        if (!n(a) || a < 0 || a > 900 || !n(w) || w < 0 || w > 100) return null;
        const f = ["cry", "micro", "face"].filter(k => g(k)).length;
        if (g("conf")) L.push("Confirmed: parental karyotype (balanced translocation?), echo, hearing, eyes, MDT referral.");
        else if (f >= 2) L.push("Suggestive (" + f + "/3 key features): chromosomal microarray or karyotype + FISH 5p15.");
        else if (f === 1) L.push("One feature only: cri du chat less likely; examine fully, consider microarray if delay.");
        else L.push("Select the features present.");
        if (g("feed") || w < 2) L.push("Feeding support / dietitian" + (w < 2 ? " — weight below 2nd centile" : "") + "; swallow assessment.");
        if (g("heart")) L.push("Echocardiogram and cardiology review.");
        if (a < 36 && (g("conf") || f >= 2)) L.push("Early intervention: physio, OT, speech/sign from infancy.");
        return L;
      });
    },
    sloscalc(el, U) {
      build(el, U, "Smith–Lemli–Opitz", [["wt", "Weight (kg)", "e.g. 4"], ["dhc", "Plasma 7-DHC (× upper normal; 0 if not done)", "e.g. 0"]], [["synd", "2–3 toe syndactyly"], ["face", "Ptosis, upturned nose, small jaw"], ["micro", "Microcephaly"], ["poly", "Postaxial polydactyly"], ["gen", "Hypospadias / ambiguous genitalia"], ["cleft", "Cleft palate"], ["sick", "Collapse, low sodium or low glucose"]], (v, g) => {
        const w = v("wt"), d = v("dhc"), L = [];
        if (!n(w) || w < 0.5 || w > 150 || !n(d) || d < 0 || d > 1000) return null;
        const f = ["synd", "face", "micro", "poly", "gen", "cleft"].filter(k => g(k)).length;
        if (d > 1) L.push("7-DHC raised (" + d + "×): consistent with SLOS — confirm with DHCR7 testing, test siblings.");
        else if (d > 0) L.push("7-DHC not raised: SLOS unlikely.");
        else if (f >= 2 || (g("synd") && f >= 1)) L.push("Suggestive (" + f + " features): request plasma 7-DHC by GC-MS — routine cholesterol can look normal.");
        else L.push(f ? "Few features: consider other syndromes." : "Select the features present.");
        if (d > 1) L.push("Cholesterol supplement about " + Math.round(w * 20) + "–" + Math.round(w * 40) + " mg/day (20–40 mg/kg/day), dietitian-led.");
        if (g("sick")) L.push("Check cortisol — adrenal insufficiency; give stress-dose hydrocortisone if unwell.");
        return L;
      });
    },
    nipcalc(el, U) {
      build(el, U, "Niemann–Pick pointer", [["age", "Age (years)", "e.g. 8"], ["plt", "Platelets (×10⁹/L)", "e.g. 120"]], [["spleen", "Splenomegaly"], ["lung", "Interstitial lung disease / breathlessness"], ["cherry", "Cherry-red macula"], ["vsgp", "Vertical supranuclear gaze palsy"], ["cata", "Laughter-triggered collapse (cataplexy)"], ["ataxia", "Ataxia, dysarthria, dysphagia"], ["psych", "Psychosis or dementia"], ["chol", "Neonatal cholestasis"]], (v, g) => {
        const a = v("age"), p = v("plt"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(p) || p < 1 || p > 1500) return null;
        const neuroC = ["vsgp", "cata", "ataxia", "psych"].filter(k => g(k)).length;
        if (g("vsgp") || g("cata") || neuroC >= 2 || (g("chol") && g("spleen"))) L.push("NP-C pattern: oxysterols/lyso-SM-509 biomarkers + NPC1/NPC2 genes; miglustat referral; swallowing assessment.");
        if (g("spleen") && (g("lung") || g("cherry") || p < 100) && !g("vsgp")) L.push("ASMD (type " + (g("cherry") && a < 3 ? "A" : "B") + ") pattern: acid sphingomyelinase activity; olipudase alfa for non-CNS disease.");
        if (g("spleen") && !L.length) L.push("Splenomegaly alone: exclude haematological, infective and portal causes; consider ASM enzyme and Gaucher testing.");
        if (p < 50) L.push("Platelets " + p + ": bleeding precautions; avoid splenectomy without specialist advice.");
        if (!L.length) L.push(neuroC ? "Neurological feature without typical pattern: neurology review." : "Select the features present.");
        return L;
      });
    },
    psitcalc(el, U) {
      build(el, U, "Psittacosis treatment", [["age", "Age (years)", "e.g. 40"], ["wt", "Weight (kg)", "e.g. 60"], ["spo2", "SpO₂ (%)", "e.g. 95"], ["rr", "Respiratory rate (/min)", "e.g. 20"]], [["bird", "Bird contact in last 2–3 weeks"], ["preg", "Pregnant"], ["conf", "Confused"], ["head", "Severe headache / relative bradycardia"]], (v, g) => {
        const a = v("age"), w = v("wt"), s = v("spo2"), r = v("rr"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 1 || w > 250 || !n(s) || s < 50 || s > 100 || !n(r) || r < 5 || r > 80) return null;
        if (!g("bird")) L.push("No bird contact: psittacosis less likely — treat as community pneumonia; ask again about pigeons/poultry.");
        else L.push("Bird contact: send C. psittaci PCR / paired serology.");
        const severe = s < 92 || r >= 30 || g("conf");
        if (severe) L.push("Severe (SpO₂ " + s + "%, RR " + r + (g("conf") ? ", confused" : "") + "): admit, oxygen, IV therapy.");
        if (g("bird") || g("head")) {
          if (a < 8 || g("preg")) L.push("Azithromycin " + (a < 18 ? Math.min(500, Math.round(w * 10)) + " mg (10 mg/kg) day 1 then " + Math.min(250, Math.round(w * 5)) + " mg daily" : "500 mg daily") + "; specialist advice for duration.");
          else L.push("Doxycycline " + (a < 12 && w < 45 ? Math.round(w * 2.2) + " mg (2.2 mg/kg)" : "100 mg") + " twice daily" + (severe ? " IV" : " orally") + " for 10–14 days after fever settles.");
        }
        L.push("Review at 48–72 h; report to district health office.");
        return L;
      });
    }
  });
})();
