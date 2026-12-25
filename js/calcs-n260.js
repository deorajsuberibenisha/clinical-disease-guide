/* N-260 calculators: aviancalc, inhalantcalc, disastercalc, havscalc, eccalc. Sources on each page (WHO/UKHSA avian influenza, toxicology, Sphere 2018, EU vibration directive, FSRH EC). */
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
    aviancalc(el, U) {
      build(el, U, "Avian influenza exposure", [["days", "Days since last exposure", "e.g. 3"], ["wt", "Weight (kg)", "e.g. 60"], ["crcl", "Creatinine clearance (mL/min)", "e.g. 90"]], [["bird", "Contact with sick/dead poultry, wild birds or infected mammals (or raw milk)"], ["case", "Unprotected contact with confirmed/probable human case"], ["ongoing", "Exposure is continuing (e.g. same household)"], ["sym", "Fever / respiratory symptoms"], ["conj", "Conjunctivitis"], ["sev", "Pneumonia, hypoxia or ICU-level illness"]], (v, g) => {
        const d = v("days"), w = v("wt"), cr = v("crcl"), L = [];
        if (!n(d) || d < 0 || d > 60 || !n(w) || w < 2 || w > 250 || !n(cr) || cr < 0 || cr > 250) return null;
        const exp = (g("bird") || g("case")) && d <= 10;
        if (!exp) { L.push((g("bird") || g("case")) ? "Exposure > 10 days ago: outside incubation window — routine assessment." : "No qualifying exposure: avian influenza unlikely; routine influenza pathway."); return L; }
        const child = w <= 40;
        const adult = cr > 60 ? "75 mg twice daily" : cr > 30 ? "30 mg twice daily" : cr > 10 ? "30 mg ONCE daily" : "";
        const kid = (w <= 15 ? "30 mg" : w <= 23 ? "45 mg" : "60 mg") + " twice daily (age 1 year or over)" + (w <= 12 ? "; under 1 year, born at term and at least 14 days old: 3 mg/kg = " + Math.round(w * 3) + " mg twice daily" : "") + (cr <= 60 ? "; kidney impairment: reduce, ask a specialist" : "");
        const dose = child ? kid : adult;
        if (g("sym") || g("conj") || g("sev")) {
          L.push("POSSIBLE CASE: isolate (airborne + contact + eye protection), notify public health NOW, NP/throat" + (g("conj") ? " + conjunctival" : "") + " swabs for influenza A PCR with H5 subtyping.");
          L.push(!dose ? "Oseltamivir: creatinine clearance 10 or less — give only with dialysis; call the kidney specialist now for the dose." : "Start oseltamivir now: " + dose + ", " + (g("sev") ? "~10 days (severe) — ICU care, lung-protective ventilation; avoid high-dose steroids." : "5 days."));
        } else {
          L.push("Exposed, well: monitor temperature/symptoms daily until day 10 after exposure.");
          L.push(!dose ? "Post-exposure prophylaxis: creatinine clearance 10 or less — oseltamivir only with dialysis; ask the kidney specialist." : "Post-exposure prophylaxis" + (g("case") ? "" : " (consider, by degree of exposure)") + ": oseltamivir " + dose + " (treatment dose) for " + (g("ongoing") ? "10 days, because exposure continues." : "5 days from the last exposure; 10 days if exposure continues.") + " Start ideally within 48 hours of the first exposure.");
        }
        if (cr <= 60 && !child && dose) L.push("Kidney impairment: oseltamivir dose adjusted (CrCl " + cr + ").");
        return L;
      });
    },
    inhalantcalc(el, U) {
      build(el, U, "Inhalant misuse assessment", [["age", "Age (years)", "e.g. 15"], ["k", "Potassium (mmol/L; 0 if not done)", "e.g. 3.8"]], [["butane", "Butane/aerosol sprayed into mouth"], ["bag", "Bagging (plastic bag)"], ["collapse", "Collapse, palpitations or arrhythmia"], ["nitrous", "Regular nitrous oxide use"], ["numb", "Numbness, weakness or unsteady gait"], ["glue", "Long-term glue/toluene use"], ["sh", "Self-harm thoughts or safeguarding concern"]], (v, g) => {
        const a = v("age"), k = v("k"), L = [];
        if (!n(a) || a < 5 || a > 90 || !n(k) || k < 0 || k > 9) return null;
        if (g("collapse")) L.push("ARRHYTHMIA RISK: ECG monitoring, calm environment, avoid adrenaline unless arrest; VF → ALS.");
        if (g("butane")) L.push("Butane into mouth: highest risk of sudden death, laryngeal cold injury — strong harm-reduction advice.");
        if (g("bag")) L.push("Bagging: asphyxia risk — never use bags, never alone.");
        if (k > 0 && k < 3.5) L.push("Hypokalaemia " + k + ": check blood gas for normal anion gap acidosis (toluene dRTA); replace potassium" + (k < 2.5 ? " IV with monitoring." : "."));
        if (g("nitrous") || (g("numb") && g("nitrous"))) L.push("Nitrous oxide: check B12, homocysteine, MMA" + (g("numb") ? "; neurological signs → urgent IM hydroxocobalamin, MRI spine (SCDC)." : "."));
        if (g("glue") && g("numb")) L.push("Glue (n-hexane/toluene): peripheral neuropathy/cerebellar damage — nerve conduction, neurology.");
        if (a < 18 || g("sh")) L.push((a < 18 ? "Under 18: " : "") + "HEADSSS assessment, safeguarding, family/school involvement, CAMHS/substance service.");
        L.push("Offer brief intervention / motivational interviewing; treat comorbid mental illness.");
        return L;
      });
    },
    disastercalc(el, U) {
      build(el, U, "Displaced population needs (Sphere)", [["pop", "Number of displaced people", "e.g. 1200"], ["days", "Days to plan for", "e.g. 7"], ["u5", "Children under 5 (% of population)", "e.g. 12"]], [["flood", "Flood setting"], ["cold", "Cold season / high altitude"]], (v, g) => {
        const p = v("pop"), d = v("days"), u = v("u5"), L = [];
        if (!n(p) || p < 1 || p > 1e7 || p % 1 !== 0 || !n(d) || d < 1 || d > 365 || !n(u) || u < 0 || u > 50) return null;
        const water = p * 15 * d, lat = Math.ceil(p / 20), kids = Math.round(p * u / 100), measles = Math.round(p * 0.25);
        L.push("Water: " + (p * 15).toLocaleString() + " L/day (15 L/person) = " + water.toLocaleString() + " L over " + d + " days; chlorinate (free residual chlorine 0.2–0.5 mg/L).");
        L.push("Latrines: ≥ " + lat + " (1 per 20 people), ≥ 50 m from water sources; soap ≥ 250 g/person/month.");
        L.push("Children < 5: ~" + kids + " — MUAC screening, vitamin A; measles vaccination 6 months–15 years (~" + measles + " doses, estimate 25% of population).");
        L.push("Surveillance: weekly reporting of diarrhoea, bloody diarrhoea, fever, ARI, measles, AFP; investigate clusters.");
        if (g("flood")) L.push("Flood: leptospirosis risk (doxycycline per local policy), drowning, snakebite, contaminated wells.");
        if (g("cold")) L.push("Cold: blankets/shelter, hypothermia risk; CO poisoning from indoor stoves/generators.");
        L.push("Continuity: NCD kits (insulin, antihypertensives), MISP reproductive health, psychological first aid.");
        return L;
      });
    },
    havscalc(el, U) {
      build(el, U, "Hand-arm vibration exposure A(8)", [["a1", "Tool 1 vibration magnitude (m/s²)", "e.g. 8"], ["t1", "Tool 1 trigger time (hours/day)", "e.g. 2"], ["a2", "Tool 2 vibration magnitude (m/s²; 0 if none)", "e.g. 4"], ["t2", "Tool 2 trigger time (hours/day)", "e.g. 1"], ["stage", "Stockholm vascular stage (0–4)", "e.g. 1"]], [["numb", "Persistent numbness/tingling"], ["smoke", "Smoker"]], (v, g) => {
        const a1 = v("a1"), t1 = v("t1"), a2 = v("a2"), t2 = v("t2"), s = v("stage"), L = [];
        if (!n(a1) || a1 < 0 || a1 > 100 || !n(t1) || t1 < 0 || t1 > 16 || !n(a2) || a2 < 0 || a2 > 100 || !n(t2) || t2 < 0 || t2 > 16 || !n(s) || s < 0 || s > 4 || s % 1 !== 0) return null;
        const p1 = a1 * Math.sqrt(t1 / 8), p2 = a2 * Math.sqrt(t2 / 8), A8 = Math.sqrt(p1 * p1 + p2 * p2);
        L.push("Daily exposure A(8) = " + A8.toFixed(1) + " m/s² — " + (A8 > 5 ? "ABOVE LIMIT VALUE (5): reduce immediately." : A8 > 2.5 ? "above action value (2.5): control programme + health surveillance." : "below action value."));
        if (A8 > 2.5 && a1 > 0) L.push("Max tool-1 time to stay ≤ 2.5: " + (8 * Math.pow(2.5 / a1, 2)).toFixed(1) + " h/day (if used alone).");
        const desc = ["no attacks", "mild: occasional attacks of fingertips", "moderate: attacks of distal/middle phalanges", "severe: frequent attacks, most phalanges", "very severe: with trophic skin changes"][s];
        L.push("Stockholm vascular stage " + s + "V — " + desc + ".");
        if (s >= 2 || g("numb")) L.push("Stage ≥ 2 or sensorineural symptoms: occupational health referral, consider restriction from vibration; exclude CTS and connective tissue disease.");
        if (g("smoke")) L.push("Stop smoking — worsens vasospasm.");
        return L;
      });
    },
    eccalc(el, U) {
      build(el, U, "Emergency contraception options", [["hrs", "Hours since first UPSI this cycle", "e.g. 48"], ["wt", "Weight (kg)", "e.g. 65"], ["bmi", "BMI (kg/m²)", "e.g. 24"]], [["iud", "Copper IUD acceptable and available"], ["enz", "Taking enzyme-inducing drug (rifampicin, carbamazepine, efavirenz, St John's wort)"], ["prog", "Took progestogen (pill/LNG) in last 7 days"], ["bf", "Breastfeeding"], ["u16", "Under 16 / safeguarding concern"]], (v, g) => {
        const h = v("hrs"), w = v("wt"), b = v("bmi"), L = [];
        if (!n(h) || h < 0 || h > 720 || !n(w) || w < 25 || w > 250 || !n(b) || b < 12 || b > 80) return null;
        const heavy = w > 70 || b > 26;
        if (h <= 120) L.push((g("iud") ? "1st choice: COPPER IUD (most effective; within 5 days)." : "Copper IUD is most effective — offer/refer if possible (up to 5 days, or ≤ 5 days after earliest ovulation)."));
        else L.push("> 120 h: oral EC not licensed; Cu-IUD only if ≤ 5 days after earliest expected ovulation; pregnancy test.");
        if (h <= 120 && !g("enz") && !g("prog")) L.push("Ulipristal 30 mg (≤ 120 h)" + (b > 30 || w > 85 ? " — may be less effective at this weight; prefer Cu-IUD." : ".") + " Wait 5 days before starting hormonal contraception; condoms meanwhile." + (g("bf") ? " Breastfeeding: express and discard for 1 week." : ""));
        if (g("prog") && h <= 120) L.push("Progestogen in last 7 days: UPA may be less effective — prefer Cu-IUD or LNG.");
        if (h <= 96) L.push("Levonorgestrel " + (heavy || g("enz") ? "3 mg (double dose: " + (g("enz") ? "enzyme inducer" : "BMI > 26 / weight > 70 kg") + ")" : "1.5 mg") + (h > 72 ? " — beyond 72 h, off-label and less effective." : " (≤ 72 h).") + " Can quick-start hormonal contraception.");
        if (g("enz")) L.push("Enzyme inducer: avoid UPA; Cu-IUD or LNG 3 mg.");
        L.push("Pregnancy test 3 weeks after UPSI; STI testing; assess HIV PEP if high risk within 72 h; repeat dose if vomiting within 3 h.");
        if (g("u16")) L.push("Safeguarding assessment (under 13: always refer).");
        return L;
      });
    }
  });
})();
