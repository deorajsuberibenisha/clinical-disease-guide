/* Calculators for batch N-139 (22 Dec 2026): pltwork, protwork, wbcwork, crpwork, shortstat.
   Sources as named on each page: AAFP 2022 thrombocytopenia (citrate repeat; urgent if bleeding, &lt; 10, haemolysis); KDIGO albuminuria
   categories via BMJ Best Practice (A1 &lt; 30, A2 30–300, A3 &gt; 300 mg/g; ×0.113 → mg/mmol); AAFP 2015 leukocytosis (&gt; 11; &gt; 100 leukaemia/MPN)
   + AMBOSS red flags; BMJ/BNSSG raised inflammatory markers; AAFP 2015/2025 short stature (−2 SD; ~5 cm/yr; midparental height = mean of parents
   ± 6.5 cm, target range ± 8.5 cm — conventional formula, marked). Marked: thresholds (expert). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    pltwork(el, U) {
      el.innerHTML = `<h4>Low platelets work-up</h4>
<div class="row">${num("plt", "Platelets (× 10⁹/L)", "e.g. 45")}</div>
<div class="checks">${chk("bleed", "Active major bleeding")}${chk("schist", "Schistocytes / haemolysis on film")}${chk("fever", "Fever")}${chk("hep", "Heparin in last 5–14 days")}${chk("preg", "Pregnant")}${chk("cyto", "Low Hb or WBC too / blasts")}${chk("liver", "Liver disease / splenomegaly")}${chk("drug", "New drug (quinine, valproate, linezolid, co-trimoxazole…)")}${chk("citr", "Confirmed on citrate tube/film (not clumping)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const p = parseFloat(U.$("[data-k=plt]", el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (isNaN(p)) { out.innerHTML = ul(["Enter platelet count."]); return; }
        if (p < 0 || p > 2000) { out.innerHTML = ul(["Check value."]); return; }
        if (p >= 150) { out.innerHTML = ul(["Platelets ≥ 150: not thrombocytopenia."]); return; }
        if (!g("citr")) L.push("First repeat in a citrate tube and check the film for clumping (pseudothrombocytopenia).");
        if (g("bleed") || p < 10 || g("schist")) L.push("<b>Urgent</b>: major bleeding, &lt; 10 × 10⁹/L or haemolysis — admit today (AAFP 2022).");
        if (g("schist")) L.push("Schistocytes: TTP/HUS/DIC — avoid platelet transfusion unless life-threatening bleeding; urgent haematology.");
        if (g("hep")) L.push("Heparin exposure: calculate 4T score — HIT; stop heparin, use non-heparin anticoagulant.");
        if (g("fever")) L.push("Fever: dengue NS1/IgM, scrub typhus, malaria test, blood cultures (sepsis/DIC).");
        if (g("preg")) L.push("Pregnancy: gestational (mild) vs pre-eclampsia/HELLP — BP, urine protein, LFT.");
        if (g("cyto")) L.push("Other cell lines low/blasts: leukaemia or marrow failure — haematology.");
        if (g("liver")) L.push("Hypersplenism likely.");
        if (g("drug")) L.push("Stop the suspect drug; count should recover in 1–2 weeks.");
        L.push(p < 30 ? "Count &lt; 30: avoid NSAIDs/IM injections; bleeding precautions." : p < 100 ? "Count 30–100: look for cause; usually no spontaneous bleeding." : "Count 100–149: mild — repeat in 3–6 months if isolated and well (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    protwork(el, U) {
      el.innerHTML = `<h4>Albuminuria category</h4>
<div class="row">${num("acr", "Urine ACR", "e.g. 45")}${sel("u", "Unit", [["mgg", "mg/g"], ["mgmmol", "mg/mmol"]])}${num("egfr", "eGFR (mL/min/1.73 m²)", "e.g. 70")}</div>
<div class="checks">${chk("rep", "Persistent on ≥ 2 of 3 tests over 3 months")}${chk("haem", "Haematuria")}${chk("dm", "Diabetes")}${chk("oed", "Oedema / low albumin")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        let a = parseFloat(v("acr")); const e = parseFloat(v("egfr")), L = [];
        if (isNaN(a)) { out.innerHTML = ul(["Enter ACR."]); return; }
        if (a < 0 || a > 30000 || (!isNaN(e) && (e < 1 || e > 200))) { out.innerHTML = ul(["Check values."]); return; }
        const mgg = v("u") === "mgg" ? a : a / 0.113;
        const cat = mgg < 30 ? "A1" : mgg <= 300 ? "A2" : "A3";
        const G = isNaN(e) ? "" : e >= 90 ? "G1" : e >= 60 ? "G2" : e >= 45 ? "G3a" : e >= 30 ? "G3b" : e >= 15 ? "G4" : "G5";
        L.push(`ACR ≈ <b>${Math.round(mgg)} mg/g</b> (${(mgg * 0.113).toFixed(1)} mg/mmol): category <b>${cat}</b>${G ? ", eGFR " + G : ""}.`);
        if (!g("rep") && cat !== "A1") L.push("Repeat (early-morning) within 3 months to confirm persistence; exclude UTI, fever, exercise.");
        if (cat !== "A1" && g("rep")) L.push("Persistent albuminuria = CKD — BP target, ACEi/ARB" + (g("dm") ? ", SGLT2 inhibitor" : "") + ", statin per risk (see ckd-adult).");
        if (mgg >= 2200 || g("oed")) L.push("Possible nephrotic range (≥ 3.5 g/day ≈ PCR ≥ 3,500 mg/g): urgent nephrology.");
        if (cat === "A3" || g("haem") || (!isNaN(e) && e < 30)) L.push("Refer to nephrology (A3, haematuria with proteinuria, or eGFR &lt; 30) (expert/teaching).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    wbcwork(el, U) {
      el.innerHTML = `<h4>Raised white cell count</h4>
<div class="row">${num("wbc", "WBC (× 10⁹/L)", "e.g. 18")}${sel("cell", "Main cell raised", [["n", "Neutrophils"], ["l", "Lymphocytes"], ["e", "Eosinophils"], ["m", "Monocytes"], ["u", "Unknown"]])}</div>
<div class="checks">${chk("blast", "Blasts / monomorphic cells on film")}${chk("cyto", "Anaemia or low platelets")}${chk("node", "Lymph nodes, spleen or liver enlarged")}${chk("const", "Weight loss, sweats, fever without focus")}${chk("inf", "Clear infection")}${chk("ster", "On steroids / recent stress, surgery, smoking")}${chk("sept", "Sepsis signs (hypotension, confusion)")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const w = parseFloat(U.$("[data-k=wbc]", el).value), c = U.$("[data-k=cell]", el).value, g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        if (isNaN(w)) { out.innerHTML = ul(["Enter WBC."]); return; }
        if (w < 0 || w > 1000) { out.innerHTML = ul(["Check value."]); return; }
        if (w <= 11) { out.innerHTML = ul(["WBC ≤ 11 × 10⁹/L: not leukocytosis (non-pregnant adult)."]); return; }
        if (g("sept")) L.push("<b>Sepsis</b>: treat now (see sepsis-adult).");
        const red = g("blast") || g("cyto") || g("node") || g("const") || w > 30;
        if (w > 100) L.push("<b>WBC &gt; 100</b>: almost always leukaemia/MPN — same-day haematology; hydrate; watch leukostasis (AAFP 2015).");
        else if (red) L.push("<b>Red flags</b>: urgent haematology referral with film (AMBOSS; WBC &gt; 30 threshold expert).");
        else L.push("No red flags: likely reactive — treat cause, repeat FBC + film in 4–6 weeks.");
        if (g("inf")) L.push("Infection explains it if the count falls with treatment.");
        if (g("ster")) L.push("Steroids/stress/smoking raise neutrophils without disease.");
        if (c === "l") L.push("Lymphocytosis: viral (EBV, CMV), pertussis; older adult persistent > 5 → film/flow for CLL.");
        if (c === "e") L.push("Eosinophilia: stool ova, Strongyloides serology; empirical ivermectin/albendazole before steroids (see hypereosinophilic-syndrome).");
        if (c === "m") L.push("Monocytosis: TB, endocarditis; persistent → CMML.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    crpwork(el, U) {
      el.innerHTML = `<h4>Raised CRP / ESR</h4>
<div class="row">${num("crp", "CRP (mg/L)", "e.g. 25")}${num("esr", "ESR (mm/h)", "e.g. 60")}${num("age", "Age", "e.g. 68")}${sel("sex", "Sex", [["m", "Male"], ["f", "Female"]])}</div>
<div class="checks">${chk("gca", "New headache, jaw claudication, scalp tenderness, visual loss")}${chk("pmr", "Shoulder/hip girdle stiffness &gt; 45 min")}${chk("bone", "Bone pain, anaemia, high calcium, renal impairment")}${chk("const", "Weight loss, night sweats, fever")}${chk("cough", "Cough &gt; 2 weeks")}${chk("joint", "Swollen joints")}${chk("focus", "Obvious infection")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked, L = [];
        const crp = n("crp"), esr = n("esr"), age = n("age"), f = U.$("[data-k=sex]", el).value === "f";
        if ((!isNaN(crp) && (crp < 0 || crp > 600)) || (!isNaN(esr) && (esr < 0 || esr > 160)) || (!isNaN(age) && (age < 16 || age > 110))) { out.innerHTML = ul(["Check values (adult tool)."]); return; }
        if (!isNaN(esr) && !isNaN(age)) { const lim = f ? (age + 10) / 2 : age / 2; L.push(`ESR upper limit (rule of thumb) ≈ ${Math.round(lim)} mm/h — ESR ${esr > lim ? "<b>raised</b>" : "within this limit"}.`); }
        if (g("gca")) L.push("<b>Possible GCA</b>: start prednisolone today (visual symptoms → urgent ophthalmology); temporal artery ultrasound/biopsy.");
        if (g("pmr")) L.push("PMR pattern: see pmr-gca-adult; exclude GCA symptoms.");
        if (g("bone")) L.push("Myeloma possible: serum protein electrophoresis + immunoglobulins + free light chains (not ESR alone).");
        if (g("const") || g("cough")) L.push("Constitutional/cough: CXR, sputum GeneXpert for TB, consider lymphoma (nodes, spleen).");
        if (g("joint")) L.push("Inflammatory arthritis: RF, anti-CCP; refer even if CRP normal.");
        if (g("focus")) L.push("Treat the infection; recheck when well.");
        if (L.length <= 1) L.push("Unexplained, well, mild rise: repeat with FBC, LFT, U&amp;E, urine dipstick in 4–6 weeks (expert).");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    shortstat(el, U) {
      el.innerHTML = `<h4>Midparental height and growth velocity</h4>
<div class="row">${sel("sex", "Child", [["m", "Boy"], ["f", "Girl"]])}${num("mh", "Mother height (cm)", "e.g. 152")}${num("fh", "Father height (cm)", "e.g. 165")}</div>
<div class="row">${num("h1", "Height earlier (cm)", "e.g. 110")}${num("h2", "Height now (cm)", "e.g. 113")}${num("mo", "Months between", "e.g. 12")}${num("sds", "Height SDS now (from chart)", "e.g. -2.3")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const n = k => parseFloat(U.$(`[data-k=${k}]`, el).value), boy = U.$("[data-k=sex]", el).value === "m", L = [];
        const mh = n("mh"), fh = n("fh"), h1 = n("h1"), h2 = n("h2"), mo = n("mo"), sds = n("sds");
        const bad = [mh, fh].some(x => !isNaN(x) && (x < 120 || x > 210)) || [h1, h2].some(x => !isNaN(x) && (x < 40 || x > 200)) || (!isNaN(mo) && (mo < 3 || mo > 36)) || (!isNaN(sds) && (sds < -8 || sds > 8));
        if (bad) { out.innerHTML = ul(["Check values."]); return; }
        if (!isNaN(mh) && !isNaN(fh)) { const t = (mh + fh) / 2 + (boy ? 6.5 : -6.5); L.push(`Midparental target ≈ <b>${t.toFixed(1)} cm</b> (range ${(t - 8.5).toFixed(0)}–${(t + 8.5).toFixed(0)} cm; conventional formula).`); }
        if (!isNaN(h1) && !isNaN(h2) && !isNaN(mo)) { if (h2 < h1) { out.innerHTML = ul(["Height now must be ≥ earlier height."]); return; } const v = (h2 - h1) * 12 / mo; L.push(`Growth velocity <b>${v.toFixed(1)} cm/year</b>${mo < 6 ? " (interval &lt; 6 months — unreliable)" : ""}.`); if (v < 4) L.push("Velocity below ~4–5 cm/year (age 5–puberty): investigate (AAFP 2015; cut-off expert)."); }
        if (!isNaN(sds)) L.push(sds < -3 ? "<b>Height &lt; −3 SD</b>: severe — investigate and refer." : sds < -2 ? "Height &lt; −2 SD: short stature — bloods, bone age; karyotype in girls." : "Height ≥ −2 SD: not short stature by definition.");
        if (!L.length) L.push("Enter parents' heights and/or two measurements.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }

  });
})();
