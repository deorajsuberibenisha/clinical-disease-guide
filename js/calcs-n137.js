/* Calculators for batch N-137 (16 Dec 2026): sarcochk, muststyle, lowvision, catplan, crfplan.
   Sources as named on each page: EWGSOP2 2019 (PubMed 30312372) and AWGS 2019 via search (low strength key; grip < 27 kg men / < 16 kg women
   (EWGSOP2), < 28 / < 18 kg (AWGS 2019); gait speed ≤ 0.8 m/s (EWGSOP2), < 1.0 m/s 6-m walk, SPPB ≤ 9, 5-time chair stand ≥ 12 s (AWGS); muscle
   mass confirms; performance grades severity). Merck Prevention of frailty (exercise, healthy diet, adequate protein with exercise; features
   weakness, slowness, weight loss, sarcopenia, falls). Merck Protein-energy undernutrition (common in institutionalised older people; BMI < 21
   in older adults may increase mortality; weight loss; albumin influenced by inflammation; refeeding syndrome; oral supplements ≥ 1 h before
   meals; hip fracture and pressure ulcer risk). WHO visual impairment categories via search (better-eye presenting acuity: moderate < 6/18 to
   6/60, severe < 6/60 to 3/60, blindness < 3/60; low vision = moderate + severe; uncorrected refractive error and cataract leading causes).
   Cancer-associated VTE guidelines via search (ASCO 2023 adds apixaban; LMWH, edoxaban, rivaroxaban ≥ 6 months (ASCO 2020); ESC — avoid
   rivaroxaban in GI cancer; ASH — LMWH for unresected luminal GI/GU cancer; ITAC — LMWH if CrCl ≥ 30; ISTH/ASCO — prophylaxis in ambulatory
   high-risk (Khorana ≥ 2) with low bleeding risk). ASCO–SIO 2024 cancer-related fatigue via search (exercise, CBT, mindfulness, tai chi/qigong
   during treatment; after treatment exercise, CBT, mindfulness; end of life CBT and corticosteroids; supplements not supported; advises against
   psychostimulants/antidepressants for fatigue). Marked: MUST-style scoring, Khorana items, dose details, low vision aids (expert). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    sarcochk(el, U) {
      el.innerHTML = `<h4>Sarcopenia check (AWGS 2019 / EWGSOP2)</h4>
<div class="row">${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}${num("grip", "Grip strength (kg, best hand)", "e.g. 24")}${num("gait", "Usual gait speed (m/s, 4–6 m walk)", "e.g. 0.9")}${num("chair", "5 chair stands (seconds)", "e.g. 14")}${num("calf", "Calf circumference (cm)", "e.g. 31")}</div>
<div class="checks">${chk("falls", "Falls")}${chk("wl", "Weight loss / poor appetite")}${chk("ill", "Recent illness / hospital stay")}${chk("ckd", "Kidney disease (protein advice)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], m = U.$("[data-k=sex]", el).value === "m";
        const grip = v("grip"), gait = v("gait"), chair = v("chair"), calf = v("calf");
        if (!isNaN(grip) && !(grip > 0 && grip <= 80)) { out.innerHTML = ul(["Check grip (kg)."]); return; }
        const lowS = !isNaN(grip) && grip < (m ? 28 : 18), lowSe = !isNaN(grip) && grip < (m ? 27 : 16);
        const lowP = (!isNaN(gait) && gait < 1.0) || (!isNaN(chair) && chair >= 12);
        const lowM = !isNaN(calf) && calf < (m ? 34 : 33);
        if (!isNaN(grip)) L.push(`Grip ${grip} kg: ${lowS ? "<b>low strength</b>" : "normal"} (AWGS < ${m ? 28 : 18} kg${lowSe ? "; also below EWGSOP2 < " + (m ? 27 : 16) : ""}).`);
        if (lowP) L.push("Low physical performance (gait < 1.0 m/s or 5 chair stands ≥ 12 s) (AWGS 2019).");
        if (lowM) L.push(`Calf circumference ${calf} cm — low muscle mass screen (< ${m ? 34 : 33} cm; expert/AWGS case-finding).`);
        if (lowS && lowP) L.push("<b>Probable/severe sarcopenia</b> — confirm muscle mass if available (DXA/BIA); look for causes (EWGSOP2/AWGS).");
        else if (lowS || lowP) L.push("<b>Possible sarcopenia</b> (AWGS) — start lifestyle intervention; reassess (expert).");
        else if (!isNaN(grip)) L.push("No sarcopenia by these measures.");
        if (lowS || lowP || g("falls")) L.push(`Treatment: <b>progressive resistance exercise</b> 2–3 times/week + protein ~1–1.2 g/kg/day${g("ckd") ? " (lower protein if advanced CKD — dietitian)" : ""} with exercise; vitamin D if deficient (Merck frailty: exercise, protein; doses expert).`);
        if (g("wl")) L.push("Weight loss: nutrition screening (see malnutrition-older).");
        if (g("falls")) L.push("Falls: balance training, home safety, medication review (expert; see older-people-health).");
        if (g("ill")) L.push("After illness: early mobilisation and rehabilitation to prevent muscle loss (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    muststyle(el, U) {
      el.innerHTML = `<h4>Malnutrition risk in an older adult (MUST-style)</h4>
<div class="row">${num("wt", "Weight now (kg)", "e.g. 42")}${num("ht", "Height (cm)", "e.g. 155")}${num("prev", "Weight 3–6 months ago (kg)", "e.g. 47")}</div>
<div class="checks">${chk("acute", "Acutely ill, no intake for > 5 days (likely)")}${chk("dent", "Poor teeth/dentures, swallowing problems")}${chk("mood", "Low mood, dementia, lives alone")}${chk("poor", "Cannot afford / cook food")}${chk("refeed", "Very little intake for 10 days, alcohol, low K/PO₄/Mg")}${chk("pres", "Pressure ulcers / recent fracture")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], wt = v("wt"), ht = v("ht"), prev = v("prev");
        if (isNaN(wt) || isNaN(ht)) { out.innerHTML = ul(["Enter weight and height."]); return; }
        if (!(wt >= 15 && wt <= 250) || !(ht >= 100 && ht <= 210)) { out.innerHTML = ul(["Check weight and height."]); return; }
        const bmi = wt / Math.pow(ht / 100, 2); let s = 0;
        s += bmi < 18.5 ? 2 : bmi < 20 ? 1 : 0;
        let loss = NaN; if (prev > 0) { loss = (prev - wt) / prev * 100; s += loss > 10 ? 2 : loss >= 5 ? 1 : 0; }
        if (g("acute")) s += 2;
        L.push(`BMI ${bmi.toFixed(1)}${!isNaN(loss) ? `; weight loss ${loss.toFixed(0)}%` : ""} → score <b>${s}</b>: ${s >= 2 ? "<b>high risk</b>" : s === 1 ? "medium risk" : "low risk"} (MUST-style scoring — expert). BMI < 21 in older adults may increase mortality (Merck).`);
        if (s >= 2) L.push("High risk: dietitian/nutrition plan, food fortification, oral nutritional supplements given ≥ 1 h before meals (Merck), treat causes, weigh weekly (expert).");
        else if (s === 1) L.push("Medium risk: food diary 3 days, encourage energy/protein-dense foods, review monthly (expert).");
        if (g("dent")) L.push("Dental/swallowing problems — dental review, soft diet, speech and swallow assessment (expert).");
        if (g("mood")) L.push("Depression/dementia/isolation — screen and support; meals with others (expert).");
        if (g("poor")) L.push("Food insecurity — social support, community meal programmes (expert/local).");
        if (g("refeed")) L.push("<b>Refeeding risk</b>: start slowly, check K, PO₄, Mg daily, give thiamine (Merck: refeeding syndrome; protocol expert).");
        if (g("pres")) L.push("Malnutrition raises pressure ulcer and hip fracture risk (Merck) — protein and energy matter for healing.");
        L.push("Albumin reflects inflammation more than nutrition (Merck) — do not use alone.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    lowvision(el, U) {
      el.innerHTML = `<h4>Visual impairment category and next steps</h4>
<div class="row">${sel("va", "Presenting acuity in the BETTER eye (with own glasses)", [["n", "6/12 or better"], ["mild", "Worse than 6/12 to 6/18 (mild)"], ["mod", "Worse than 6/18 to 6/60 (moderate)"], ["sev", "Worse than 6/60 to 3/60 (severe)"], ["blind", "Worse than 3/60 (blind)"]])}${sel("ph", "Pinhole improves?", [["unk", "Not tested"], ["yes", "Yes"], ["no", "No"]])}</div>
<div class="checks">${chk("cat", "White pupil / cataract")}${chk("dm", "Diabetes")}${chk("glauc", "Raised pressure / cupped discs / family glaucoma")}${chk("amd", "Central blur, distortion (older)")}${chk("falls", "Falls")}${chk("mood", "Low mood, isolation")}${chk("child", "Child")}${chk("sudden", "Sudden loss")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], va = v("va"), ph = v("ph");
        if (g("sudden")) L.push("<b>Sudden vision loss — same-day eye assessment</b> (see sudden-vision-loss) (expert).");
        const cat = { n: "no impairment", mild: "mild impairment", mod: "<b>moderate impairment (low vision)</b>", sev: "<b>severe impairment (low vision)</b>", blind: "<b>blindness</b>" }[va];
        L.push(`WHO category: ${cat} (WHO: moderate < 6/18–6/60, severe < 6/60–3/60, blind < 3/60; low vision = moderate + severe).`);
        if (ph === "yes") L.push("Pinhole improves — <b>uncorrected refractive error</b>: glasses (the commonest cause of visual impairment worldwide) (WHO summaries; see refractive-error).");
        if (g("cat")) L.push("Cataract — surgery restores sight (leading cause of blindness historically) (WHO summaries; see cataract).");
        if (g("dm")) L.push("Diabetes — retinal screening, laser/injections (see diabetic-retinopathy).");
        if (g("glauc")) L.push("Glaucoma — pressure-lowering drops; prevents further loss (see glaucoma).");
        if (g("amd")) L.push("Macular degeneration — Amsler grid; specialist (see macular-degeneration).");
        if (["mod", "sev", "blind"].includes(va) && ph !== "yes") L.push("Remaining impairment after treatment: <b>low vision rehabilitation</b> — magnifiers, strong reading glasses, good task lighting, large print, high contrast, mobility training, phone accessibility features (expert).");
        if (g("falls")) L.push("Falls: home lighting, remove hazards, contrast tape on steps (expert).");
        if (g("mood")) L.push("Visual loss and depression often co-exist — screen and support (expert).");
        if (g("child")) L.push("Child: refer to paediatric ophthalmology; school support (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    catplan(el, U) {
      el.innerHTML = `<h4>Cancer-associated VTE: treatment and prophylaxis</h4>
<div class="row">${sel("st", "Question", [["tx", "Treat a confirmed DVT/PE"], ["pro", "Prophylaxis during chemotherapy"]])}${num("wt", "Weight (kg)", "e.g. 55")}${num("crcl", "Creatinine clearance (mL/min)", "e.g. 70")}${num("plt", "Platelets (×10⁹/L)", "e.g. 150")}</div>
<div class="checks">${chk("gi", "Unresected luminal GI or GU cancer / recent GI bleed")}${chk("int", "Interacting drugs (some chemotherapy, azoles, rifampicin)")}${chk("vomit", "Vomiting / poor absorption")}${chk("panc", "Pancreatic or stomach cancer (very high risk)")}${chk("kh2", "Khorana score ≥ 2")}${chk("bleed", "High bleeding risk")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [], st = v("st"), wt = parseFloat(v("wt")), crcl = parseFloat(v("crcl")), plt = parseFloat(v("plt"));
        if (!isNaN(plt) && plt < 50) L.push(`<b>Platelets ${plt}</b> — full-dose anticoagulation is risky; specialist (reduced dose/transfusion support) (expert).`);
        if (st === "tx") {
          const lmwh = g("gi") || g("int") || g("vomit") || crcl < 30;
          if (crcl < 30) L.push("CrCl < 30: avoid DOACs; LMWH with dose adjustment or unfractionated heparin (ITAC: LMWH when CrCl ≥ 30; expert).");
          L.push(lmwh ? `<b>LMWH preferred</b> (${[g("gi") && "luminal GI/GU cancer", g("int") && "drug interactions", g("vomit") && "poor absorption"].filter(Boolean).join(", ") || "renal"}) — enoxaparin 1 mg/kg twice daily${wt > 0 ? ` (≈ ${Math.round(wt)} mg)` : ""} (ASH/ESC via summary; dose expert).` : "Options: <b>apixaban</b> 10 mg BD × 7 days then 5 mg BD (ASCO 2023; Bhutan 2.5 mg tablets: 4, then 2, each dose), edoxaban or rivaroxaban, or LMWH (ASCO; doses expert).");
          L.push("Duration: <b>at least 6 months</b>, continue while cancer active or on treatment (ASCO; ESC).");
          L.push("Warfarin is less effective in cancer — avoid if alternatives (expert).");
        } else {
          if ((g("kh2") || g("panc")) && !g("bleed")) L.push("High-risk ambulatory patient (Khorana ≥ 2 / pancreatic cancer) with low bleeding risk: consider prophylactic <b>apixaban 2.5 mg BD</b>, rivaroxaban or LMWH (ISTH/ASCO/ITAC via summary; dose expert).");
          else L.push("Routine prophylaxis not recommended for all ambulatory patients; reassess risk with each new treatment (expert).");
          if (g("bleed") || g("gi")) L.push("High bleeding risk (e.g. gastro-oesophageal tumours): caution with DOACs (ISTH).");
          L.push("Hospitalised cancer patients: standard LMWH prophylaxis unless contraindicated (expert).");
        }
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    crfplan(el, U) {
      el.innerHTML = `<h4>Cancer-related fatigue</h4>
<div class="row">${num("sc", "Fatigue score (0–10)", "e.g. 7")}${sel("ph", "Phase", [["tx", "During cancer treatment"], ["post", "After treatment (survivor)"], ["eol", "Advanced disease / end of life"]])}${num("hb", "Haemoglobin (g/L)", "e.g. 95")}</div>
<div class="checks">${chk("pain", "Uncontrolled pain")}${chk("mood", "Low mood / anxiety")}${chk("sleep", "Poor sleep")}${chk("thy", "Neck radiotherapy / thyroid symptoms")}${chk("drugs", "Sedating drugs (opioids, antihistamines)")}${chk("nutr", "Poor intake / weight loss")}${chk("supp", "Taking supplements (ginseng etc.)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [], sc = v("sc"), hb = v("hb"), ph = U.$("[data-k=ph]", el).value;
        if (!isNaN(sc) && !(sc >= 0 && sc <= 10)) { out.innerHTML = ul(["Check score (0–10)."]); return; }
        if (!isNaN(sc)) L.push(`Score ${sc}: ${sc >= 7 ? "<b>severe</b>" : sc >= 4 ? "<b>moderate</b>" : "mild"} — screen at every visit (screening still relevant per ASCO 2024; bands expert).`);
        const treat = [g("pain") && "pain", g("mood") && "depression/anxiety", g("sleep") && "sleep problems", (hb < 100) && `anaemia (Hb ${hb})`, g("thy") && "hypothyroidism (TSH)", g("drugs") && "sedating drugs", g("nutr") && "nutrition"].filter(Boolean);
        if (treat.length) L.push(`Treat contributing causes: ${treat.join(", ")} (expert).`);
        L.push(ph === "eol" ? "End of life: <b>CBT</b> and <b>corticosteroids</b> (e.g. dexamethasone 4 mg daily, short trial) help (ASCO–SIO 2024; dose expert)." : `${ph === "tx" ? "During treatment" : "After treatment"}: <b>exercise</b> (walking, resistance), <b>CBT</b>, <b>mindfulness</b>${ph === "tx" ? ", tai chi/qigong" : "; yoga, acupressure may also help"} (ASCO–SIO 2024).`);
        L.push("ASCO 2024 advises against psychostimulants or antidepressants solely for fatigue (ASCO–SIO via summary).");
        if (g("supp")) L.push("Dietary supplements (e.g. ginseng) are not supported (ASCO–SIO 2024).");
        L.push("Energy conservation: plan activities, rest periods, prioritise (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
