/* N-246 calculators: hypoxcalc, bloatcalc, wheezecalc, cyanocalc, wtgaincalc. Sources on each page (BTS 2017 oxygen, AGA/ACG/NICE NG12, GINA/BTS, NICE obesity). */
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
    hypoxcalc(el, U) {
      build(el, U, "Hypoxaemia and A–a gradient", [["pao2", "PaO₂ (kPa)", "e.g. 7.5"], ["paco2", "PaCO₂ (kPa)", "e.g. 4.8"], ["fio2", "FiO₂ (%)", "e.g. 21"], ["age", "Age (years)", "e.g. 60"], ["ph", "pH (optional)", "e.g. 7.40"], ["patm", "Barometric pressure (kPa; sea level 101.3, Thimphu ~77)", "e.g. 101.3"]], [["copd", "At risk of hypercapnic failure (COPD, OHS, neuromuscular)"], ["noresp", "SpO₂ not improving on high-flow oxygen"]], (v, g) => {
        const o = v("pao2"), c = v("paco2"), f = v("fio2"), a = v("age"), ph = v("ph");
        let p = v("patm"); if (!n(p)) p = 101.3;
        const L = [];
        if (!n(o) || o < 1 || o > 80 || !n(c) || c < 1 || c > 25 || !n(f) || f < 21 || f > 100 || !n(a) || a < 16 || a > 110 || p < 40 || p > 110 || (n(ph) && (ph < 6.6 || ph > 7.8))) return null;
        const PA = (f / 100) * (p - 6.3) - c / 0.8, aa = PA - o, norm = (a / 4 + 4) * 0.133;
        const type2 = c > 6.0;
        L.push(o < 8 ? (type2 ? "TYPE 2 respiratory failure (PaO₂ < 8, PaCO₂ > 6 kPa)." : "TYPE 1 respiratory failure (PaO₂ < 8 kPa, PaCO₂ normal/low).") : type2 ? "Hypercapnia (PaCO₂ > 6) without severe hypoxaemia." : "PaO₂ ≥ 8 kPa: no respiratory failure on these values.");
        L.push("A–a gradient " + aa.toFixed(1) + " kPa (approx. upper normal for age " + norm.toFixed(1) + ").");
        if (aa <= norm + 0.5 && o < 10.5) L.push("Normal A–a gradient: hypoventilation (opioids, sedatives, neuromuscular, OHS) or low inspired O₂ (altitude).");
        else if (aa > norm + 0.5) L.push("Raised A–a gradient: lung disease — V/Q mismatch (pneumonia, COPD, PE), shunt or diffusion limitation.");
        if (g("noresp")) L.push("Poor response to oxygen: shunt (ARDS, oedema, atelectasis, intracardiac/AVM) — CPAP/HFNO, ICU review.");
        if (n(ph) && type2 && ph < 7.35) L.push("Acidotic hypercapnia (pH " + ph + "): consider NIV" + (g("copd") ? " (COPD: pH < 7.35, PaCO₂ > 6.5 after optimal therapy)." : "; senior review."));
        L.push(g("copd") ? "Target SpO₂ 88–92% (adjust to 94–98% if PaCO₂ normal and no history of hypercapnic failure)." : "Target SpO₂ 94–98%.");
        if (f >= 40 && o < 8) L.push("FiO₂ ≥ 40% with PaO₂ < 8: critical care review.");
        return L;
      });
    },
    bloatcalc(el, U) {
      build(el, U, "Bloating", [["age", "Age (years)", "e.g. 54"], ["mo", "Duration (months)", "e.g. 3"]], [["female", "Female"], ["wtloss", "Weight loss"], ["bleed", "GI bleeding or iron-deficiency anaemia"], ["fh", "Family history colorectal/ovarian cancer"], ["vomit", "Persistent vomiting"], ["mass", "Mass, ascites or objective distension"], ["pain", "Recurrent pain related to defecation/bowel change"], ["const", "Constipation"], ["diarr", "Chronic diarrhoea"], ["dairy", "Worse after dairy"], ["travel", "Endemic area / water-borne exposure"], ["dm", "Diabetes with early satiety"], ["surg", "Previous GI surgery / PPI / dysmotility"]], (v, g) => {
        const a = v("age"), m = v("mo"), L = [];
        if (!n(a) || a < 12 || a > 110 || !n(m) || m < 0 || m > 600) return null;
        const red = [];
        if (g("wtloss")) red.push("weight loss"); if (g("bleed")) red.push("bleeding/anaemia"); if (g("vomit")) red.push("vomiting"); if (g("mass")) red.push("mass/ascites"); if (g("fh")) red.push("family history"); if (a >= 50 && m < 12) red.push("new symptoms ≥ 50");
        if (g("female") && (a >= 50 || g("mass")) && m >= 0.5) L.push("Persistent bloating in a woman" + (a >= 50 ? " ≥ 50" : "") + ": CA-125 and pelvic ultrasound (NICE NG12 — ovarian cancer).");
        if (red.length) L.push("Red flags (" + red.join(", ") + "): investigate — FBC, CRP, coeliac serology, imaging, endoscopy/colonoscopy as indicated.");
        L.push("Baseline: FBC, CRP, coeliac serology (tTG-IgA)" + (g("female") ? ", CA-125 if ≥ 50 or persistent" : "") + ".");
        if (g("const")) L.push("Treat constipation first (osmotic laxative; avoid insoluble fibre).");
        if (g("pain")) L.push("Pain with bowel change: IBS likely if no red flags — low-FODMAP diet, antispasmodic/peppermint oil, low-dose tricyclic.");
        if (g("diarr")) L.push("Chronic diarrhoea: stool tests, coeliac serology, consider colonoscopy/faecal calprotectin.");
        if (g("dairy")) L.push("Lactose intolerance: 2–4 week dairy exclusion trial.");
        if (g("travel")) L.push("Giardiasis possible: stool antigen/microscopy or empirical metronidazole/tinidazole.");
        if (g("dm")) L.push("Gastroparesis possible: glycaemic control, small meals, gastric emptying study.");
        if (g("surg")) L.push("SIBO risk: breath test or empirical rifaximin.");
        if (!red.length && !g("pain") && m >= 3) L.push("Functional bloating (Rome IV) if tests normal: reassurance, diet, exercise, biofeedback if distension.");
        return L;
      });
    },
    wheezecalc(el, U) {
      build(el, U, "Wheeze", [["spo2", "SpO₂ (%)", "e.g. 93"], ["pef", "PEF % predicted/best", "e.g. 45"], ["rr", "Respiratory rate (/min)", "e.g. 26"], ["hr", "Heart rate (/min)", "e.g. 112"]], [["silent", "Silent chest, exhaustion, confusion or poor effort"], ["sent", "Cannot complete sentences"], ["smoker", "Smoker / biomass exposure, age > 40"], ["atopy", "Episodic, triggers, atopy, variability"], ["cardiac", "Crackles, raised JVP, orthopnoea, oedema"], ["urtic", "Urticaria, angioedema, hypotension after exposure"], ["focal", "Fixed monophonic/localised wheeze"], ["insp", "Inspiratory noise / stridor"], ["bb", "On beta-blocker or NSAID/aspirin trigger"]], (v, g) => {
        const s = v("spo2"), p = v("pef"), r = v("rr"), h = v("hr"), L = [];
        if (!n(s) || s < 40 || s > 100 || !n(r) || r < 4 || r > 70 || !n(h) || h < 20 || h > 250 || (n(p) && (p < 5 || p > 150))) return null;
        if (g("urtic")) L.push("ANAPHYLAXIS: IM adrenaline 0.5 mg now, oxygen, fluids, repeat after 5 min if needed.");
        let sev = "";
        if (s < 92 || g("silent") || (n(p) && p < 33)) sev = "LIFE-THREATENING";
        else if ((n(p) && p < 50) || r >= 25 || h >= 110 || g("sent")) sev = "ACUTE SEVERE";
        else if (n(p) && p <= 75) sev = "moderate";
        if (sev) L.push(sev + " (if asthma): oxygen to 94–98%, nebulised salbutamol + ipratropium, prednisolone 40–50 mg" + (sev === "LIFE-THREATENING" ? ", IV magnesium, ABG, senior/ICU now." : sev === "ACUTE SEVERE" ? ", consider IV magnesium; admit if poor response." : "."));
        if (g("cardiac")) L.push("Cardiac asthma likely: BNP, CXR, echo — diuretic and nitrate rather than repeated bronchodilators.");
        if (g("smoker")) L.push("COPD possible: post-bronchodilator FEV₁/FVC < 0.7; target 88–92% if hypercapnia risk; antibiotics if purulent exacerbation.");
        if (g("atopy")) L.push("Asthma likely: confirm with spirometry reversibility (≥ 12% and 200 mL), FeNO or PEF variability; ICS-containing therapy.");
        if (g("focal")) L.push("Fixed/localised wheeze: CXR then CT ± bronchoscopy (tumour, foreign body).");
        if (g("insp")) L.push("Inspiratory noise: upper airway (ILO, tracheal stenosis, goitre, laryngeal tumour) — flow-volume loop, ENT/laryngoscopy.");
        if (g("bb")) L.push("Drug trigger: stop non-selective beta-blocker; consider aspirin-exacerbated respiratory disease.");
        if (!L.length) L.push("Mild; seek the cause and confirm diagnosis objectively.");
        return L;
      });
    },
    cyanocalc(el, U) {
      build(el, U, "Cyanosis", [["spo2", "SpO₂ on air (%)", "e.g. 86"], ["pao2", "PaO₂ (kPa, optional)", "e.g. 12"], ["hb", "Haemoglobin (g/L, optional)", "e.g. 140"], ["methb", "MetHb (% on co-oximetry, optional)", "e.g. 25"]], [["central", "Tongue/lips blue (central)"], ["cold", "Cold peripheries, normal tongue"], ["noresp", "No improvement with 100% oxygen"], ["drug", "Dapsone, nitrates, benzocaine/prilocaine, primaquine"], ["g6pd", "Known G6PD deficiency"], ["club", "Clubbing"], ["shock", "Hypotension / low output"], ["raynaud", "Episodic white-blue-red digits with cold"]], (v, g) => {
        const s = v("spo2"), o = v("pao2"), h = v("hb"), m = v("methb"), L = [];
        if (!n(s) || s < 30 || s > 100 || (n(o) && (o < 1 || o > 80)) || (n(h) && (h < 20 || h > 250)) || (n(m) && (m < 0 || m > 100))) return null;
        if (g("cold") && !g("central")) { L.push("Peripheral cyanosis: reduced flow — warm, assess perfusion" + (g("shock") ? "; shock — treat cause, fluids/inotropes." : g("raynaud") ? "; Raynaud phenomenon." : "; exclude arterial/venous obstruction.")); return L; }
        const gap = n(o) && o >= 10 && s < 90;
        if ((n(m) && m >= 10) || gap || (g("drug") && g("noresp"))) {
          L.push("Methaemoglobinaemia " + (n(m) ? m + "%" : "likely (saturation gap)") + ": stop oxidising drug.");
          if (!n(m) || m >= 20) L.push(g("g6pd") ? "G6PD deficiency: AVOID methylene blue — ascorbic acid, exchange transfusion, ICU." : "Methylene blue 1–2 mg/kg IV over 5 min if MetHb > 20–30% or symptomatic.");
        } else if (g("noresp")) L.push("No response to 100% O₂: right-to-left shunt — echo with bubble study, CT for pulmonary AVM.");
        else if (s < 94) L.push("Arterial desaturation: ABG, CXR — lung disease or hypoventilation; oxygen to target.");
        if (g("club")) L.push("Clubbing + cyanosis: chronic cause — congenital heart disease (Eisenmenger), ILD, bronchiectasis, AVM.");
        if (n(h) && h < 90) L.push("Anaemia: cyanosis may be absent despite significant hypoxia — rely on SpO₂/ABG.");
        if (n(h) && h > 180) L.push("Polycythaemia: cyanosis appears with milder desaturation.");
        if (!L.length) L.push("Confirm central vs peripheral; check SpO₂ and ABG with co-oximetry.");
        return L;
      });
    },
    wtgaincalc(el, U) {
      build(el, U, "Weight gain", [["wt", "Weight (kg)", "e.g. 78"], ["ht", "Height (cm)", "e.g. 162"], ["gain", "Weight gained (kg)", "e.g. 6"], ["wk", "Over how many weeks", "e.g. 12"], ["waist", "Waist (cm, optional)", "e.g. 92"]], [["male", "Male"], ["asian", "Asian ethnicity"], ["oedema", "Oedema / orthopnoea / ascites"], ["drug", "Antipsychotic, insulin, sulfonylurea, steroid, DMPA, valproate"], ["cush", "Purple striae, proximal myopathy, easy bruising, new hypertension"], ["thy", "Cold intolerance, constipation, dry skin"], ["pcos", "Irregular periods, hirsutism"], ["snore", "Snoring, daytime sleepiness"], ["mood", "Low mood or binge eating"], ["comorb", "Diabetes, hypertension or OSA"]], (v, g) => {
        const w = v("wt"), ht = v("ht"), gn = v("gain"), wk = v("wk"), ws = v("waist"), L = [];
        if (!n(w) || w < 25 || w > 350 || !n(ht) || ht < 120 || ht > 230 || !n(gn) || gn < 0 || gn > 150 || !n(wk) || wk < 0.1 || wk > 1000 || (n(ws) && (ws < 40 || ws > 250))) return null;
        const b = w / Math.pow(ht / 100, 2), as = g("asian");
        const cat = as ? (b >= 27.5 ? "obese" : b >= 23 ? "overweight" : b < 18.5 ? "underweight" : "healthy") : (b >= 30 ? "obese" : b >= 25 ? "overweight" : b < 18.5 ? "underweight" : "healthy");
        L.push("BMI " + b.toFixed(1) + " — " + cat + (as ? " (Asian cut-offs)." : "."));
        if (n(ws)) { const lim = g("male") ? (as ? 90 : 94) : 80; if (ws >= lim) L.push("Waist " + ws + " cm: central obesity (≥ " + lim + ")."); }
        const rate = gn / wk;
        if (g("oedema") || rate > 1) L.push("Rapid gain" + (g("oedema") ? " with oedema" : "") + " (" + rate.toFixed(1) + " kg/week): likely FLUID — check heart (BNP), kidney (urine protein, U&E), liver (LFT, albumin), drugs (amlodipine, NSAIDs, glitazones).");
        if (g("drug")) L.push("Drug-related gain: review/switch; metformin may offset antipsychotic weight gain.");
        if (g("cush")) L.push("Cushing features: overnight 1 mg dexamethasone suppression test or late-night salivary cortisol; ask about steroid/traditional remedies.");
        if (g("thy")) L.push("Check TSH/free T4 (hypothyroidism — modest gain).");
        if (g("pcos")) L.push("PCOS: testosterone, SHBG, pelvic ultrasound; metabolic screen.");
        if (g("snore")) L.push("Possible OSA: STOP-BANG, sleep study.");
        if (g("mood")) L.push("Depression/binge-eating disorder: screen and refer.");
        L.push("Baseline: TFT, HbA1c, lipids, LFT.");
        const thr = as ? 27.5 : 30, thr2 = as ? 25 : 27;
        if (b >= thr || (b >= thr2 && g("comorb"))) L.push("Meets BMI criteria for pharmacotherapy (e.g. GLP-1 receptor agonist) alongside lifestyle support" + (b >= (as ? 37.5 : 40) || (b >= (as ? 32.5 : 35) && g("comorb")) ? "; consider bariatric surgery referral." : "."));
        return L;
      });
    }
  });
})();
