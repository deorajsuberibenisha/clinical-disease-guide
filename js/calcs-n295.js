/* N-295 calculators: ejaccalc, ibmfcalc, ipfdcalc, rbdcalc, xgpcalc. Sources on each page (EAU recalled, FA reviews, GT/BSS reviews + UKHCDO, UKHCDO/WFH recalled, XGP reviews). */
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
    ejaccalc(el, U) {
      build(el, U, "Ejaculatory disorder tool", [["age", "Age (years)", "e.g. 55"], ["sperm", "Sperm per hpf in post-orgasm urine (0 if not done)", "e.g. 0"]], [["dry", "Orgasm with little/no ejaculate (dry)"], ["delay", "Marked delay/inability to ejaculate"], ["ssri", "On SSRI/SNRI/antipsychotic"], ["alpha", "On tamsulosin/silodosin"], ["turp", "Previous TURP/prostate/RPLND/pelvic surgery"], ["dm", "Diabetes/neuropathy"], ["sci", "Spinal cord injury/MS"], ["fert", "Wants to conceive"]], (v, g) => {
        const a = v("age"), s = v("sperm"), L = [];
        if (!n(a) || a < 12 || a > 100 || !n(s) || s < 0 || s > 10000) return null;
        if (g("dry")) L.push(s > 15 ? "Retrograde ejaculation confirmed (" + s + " sperm/hpf)." : s > 0 ? "Few sperm in urine — partial retrograde/anejaculation." : "Do post-orgasm urinalysis (> 10–15 sperm/hpf = retrograde).");
        if (g("ssri")) L.push("Drug cause likely: reduce/switch (bupropion, mirtazapine).");
        if (g("alpha")) L.push("Alpha-blocker: switch to alfuzosin or drug holiday.");
        if (g("turp")) L.push("Post-surgical: usually permanent — counselling; fertility via sperm retrieval.");
        if (g("dm") || g("sci")) L.push("Neurogenic: pseudoephedrine/imipramine trial (retrograde); vibratory stimulation/electroejaculation for anejaculation.");
        if (g("delay") && !g("ssri")) L.push("Delayed ejaculation: check testosterone, TSH; psychosexual therapy.");
        if (g("fert")) L.push("Fertility: semen analysis; alkalinised post-orgasm urine sperm retrieval for IUI/ICSI; urology/fertility referral.");
        if (!L.length) L.push("Tick features.");
        return L;
      });
    },
    ibmfcalc(el, U) {
      build(el, U, "Marrow failure syndrome tool", [["age", "Age (years)", "e.g. 6"], ["hb", "Haemoglobin (g/L)", "e.g. 80"], ["plt", "Platelets (×10⁹/L)", "e.g. 40"], ["anc", "Neutrophils (×10⁹/L)", "e.g. 0.9"], ["mcv", "MCV (fL)", "e.g. 104"]], [["thumb", "Thumb/radial ray anomaly"], ["cal", "Café-au-lait spots/short stature"], ["nails", "Nail dystrophy, reticular pigmentation, oral leukoplakia"], ["pancreas", "Steatorrhoea/pancreatic insufficiency"], ["redonly", "Isolated anaemia with low reticulocytes in infancy"], ["fhx", "Family history/consanguinity"], ["lung", "Pulmonary fibrosis/early greying"]], (v, g) => {
        const a = v("age"), hb = v("hb"), p = v("plt"), an = v("anc"), m = v("mcv"), L = [];
        if (!n(a) || a < 0 || a > 100 || !n(hb) || hb < 20 || hb > 220 || !n(p) || p < 0 || p > 2000 || !n(an) || an < 0 || an > 100 || !n(m) || m < 50 || m > 150) return null;
        const cyto = [hb < 100, p < 100, an < 1.5].filter(Boolean).length;
        L.push(cyto + " cytopenia(s)" + (cyto >= 2 ? " — marrow failure pattern" : "") + (m > 100 ? "; macrocytosis (suggests inherited failure)." : "."));
        if (g("thumb") || g("cal")) L.push("Fanconi anaemia possible: DEB chromosomal breakage test, then genetics; renal US, echo.");
        if (g("redonly") || (a < 2 && hb < 100 && p >= 100)) L.push("Diamond–Blackfan anaemia possible: reticulocytes, eADA, HbF, genetics.");
        if (g("nails") || g("lung")) L.push("Dyskeratosis congenita/telomere disorder: telomere length testing.");
        if (g("pancreas")) L.push("Shwachman–Diamond: faecal elastase, SBDS gene.");
        if (an < 0.5) L.push("Severe neutropenia: infection precautions; G-CSF if SCN.");
        if (cyto >= 2 && !g("thumb") && !g("nails") && !g("fhx")) L.push("Also consider acquired aplastic anaemia (most referrals) and leukaemia: marrow biopsy.");
        L.push("Irradiated, leucodepleted products; avoid family-donor transfusions if HSCT possible.");
        return L;
      });
    },
    ipfdcalc(el, U) {
      build(el, U, "Platelet disorder tool", [["plt", "Platelet count (×10⁹/L)", "e.g. 90"], ["mpv", "Mean platelet volume (fL)", "e.g. 14"], ["bat", "ISTH bleeding score", "e.g. 8"]], [["coagnorm", "PT/APTT normal"], ["giant", "Giant platelets on film"], ["noagg", "No aggregation to all agonists except ristocetin"], ["noristo", "Absent ristocetin aggregation"], ["albin", "Albinism"], ["nsaid", "Taking aspirin/NSAID"], ["itp", "Previously treated as ITP without response"], ["preg", "Pregnant/planning surgery"]], (v, g) => {
        const p = v("plt"), mv = v("mpv"), b = v("bat"), L = [];
        if (!n(p) || p < 0 || p > 2000 || !n(mv) || mv < 5 || mv > 30 || !n(b) || b < 0 || b > 60) return null;
        if (g("nsaid")) L.push("Stop aspirin/NSAIDs and retest after 10 days.");
        L.push("Bleeding score " + b + (b >= 4 ? " — abnormal (adult ≥ 4; child ≥ 3)." : "."));
        if (g("noagg") && p >= 150) L.push("Glanzmann thrombasthenia pattern: flow cytometry CD41/CD61; HLA type and antibody screen.");
        if ((g("giant") || mv > 13) && (g("noristo") || p < 150)) L.push("Bernard–Soulier/MYH9 pattern: flow cytometry CD42; avoid ITP treatments" + (g("itp") ? " (ITP non-response noted)." : "."));
        if (g("albin")) L.push("Hermansky–Pudlak: storage pool defect; screen lung/bowel.");
        if (!g("coagnorm")) L.push("Abnormal PT/APTT: look for coagulation factor deficiency/VWD.");
        L.push("Bleeding care: tranexamic acid, local measures; rFVIIa ± HLA-matched platelets for major bleeds (GT).");
        if (g("preg")) L.push("Plan with haemophilia centre; GT: anti-αIIbβ3 antibodies can affect fetus.");
        return L;
      });
    },
    rbdcalc(el, U) {
      build(el, U, "Rare factor deficiency tool", [["pt", "PT (seconds)", "e.g. 22"], ["ptn", "PT upper normal (s)", "e.g. 14"], ["aptt", "APTT (seconds)", "e.g. 32"], ["apttn", "APTT upper normal (s)", "e.g. 38"], ["fib", "Clauss fibrinogen (g/L)", "e.g. 2.5"]], [["umb", "Umbilical stump bleeding/neonatal ICH"], ["delayed", "Delayed wound bleeding/poor healing"], ["warf", "On warfarin/DOAC or liver disease"], ["vitk", "Possible vitamin K deficiency"], ["consang", "Consanguinity"], ["thromb", "Thrombosis history"]], (v, g) => {
        const pt = v("pt"), ptn = v("ptn"), ap = v("aptt"), apn = v("apttn"), f = v("fib"), L = [];
        if (!n(pt) || pt < 5 || pt > 200 || !n(ptn) || ptn < 8 || ptn > 30 || !n(ap) || ap < 10 || ap > 300 || !n(apn) || apn < 20 || apn > 60 || !n(f) || f < 0 || f > 15) return null;
        if (g("warf") || g("vitk")) L.push("Exclude anticoagulants, liver disease, vitamin K deficiency first (give vitamin K and repeat).");
        const ptp = pt > ptn, app = ap > apn;
        if (f < 1.5) L.push("Fibrinogen " + f + " g/L low: afibrinogenaemia/hypofibrinogenaemia or dysfibrinogenaemia (compare antigen)" + (g("thromb") ? "; thrombosis history suggests dysfibrinogenaemia." : "."));
        if (ptp && !app) L.push("Isolated prolonged PT: factor VII assay.");
        else if (!ptp && app) L.push("Isolated prolonged APTT: factors VIII, IX, XI (and contact factors); mixing study.");
        else if (ptp && app) L.push("PT + APTT prolonged: factors X, V, II, fibrinogen; combined V+VIII.");
        else L.push("PT/APTT normal" + (g("umb") || g("delayed") ? ": FACTOR XIII deficiency likely — specific FXIII assay; cryoprecipitate/FXIII concentrate." : ": consider FXIII, VWD, platelet function."));
        if (g("consang")) L.push("Consanguinity increases recessive disorder likelihood; family testing.");
        L.push("Bleeding: tranexamic acid; specific concentrate or FFP/cryoprecipitate.");
        return L;
      });
    },
    xgpcalc(el, U) {
      build(el, U, "XGP assessment tool", [["age", "Age (years)", "e.g. 52"], ["crp", "CRP (mg/L)", "e.g. 120"], ["hb", "Haemoglobin (g/L)", "e.g. 95"]], [["stag", "Staghorn/large renal stone"], ["uti", "Recurrent UTI"], ["nonfx", "Enlarged non-functioning kidney"], ["bear", "Bear paw sign on CT"], ["focal", "Focal mass rather than diffuse"], ["peri", "Perinephric extension/abscess"], ["fever", "Fever"], ["fist", "Skin sinus/fistula"], ["dm", "Diabetes"]], (v, g) => {
        const a = v("age"), c = v("crp"), hb = v("hb"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(c) || c < 0 || c > 600 || !n(hb) || hb < 20 || hb > 220) return null;
        const sc = [g("stag"), g("uti"), g("nonfx"), g("bear")].filter(Boolean).length;
        L.push("XGP features " + sc + "/4" + (sc >= 3 ? " — XGP likely." : sc >= 2 ? " — possible; contrast CT." : "."));
        if (g("focal")) L.push("Focal lesion: may mimic/coexist with RCC — biopsy; consider nephron-sparing surgery.");
        else if (sc >= 3) L.push("Diffuse XGP: culture-directed antibiotics, then nephrectomy (laparoscopic where feasible).");
        if (g("peri")) L.push("Perinephric abscess: percutaneous drainage/nephrostomy first.");
        if (g("fist")) L.push("Fistula: surgical excision with nephrectomy.");
        if (g("fever") && g("peri")) L.push("Fever + perinephric involvement: poor prognostic features.");
        if (hb < 100) L.push("Anaemia (Hb " + hb + "): optimise before surgery.");
        if (g("dm")) L.push("Optimise glucose control.");
        if (c > 100) L.push("CRP " + c + ": active infection — IV antibiotics.");
        return L;
      });
    }
  });
})();
