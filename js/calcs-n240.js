/* N-240 calculators: hcvcalc, psacalc, nipplecalc, scrotcalc, albcalc. Sources on each page: CDC HCV testing; AUA/SUO, GIRFT PSA; ACR nipple discharge; EAU/NICE scrotum (recalled); KDIGO/EASL albumin (recalled). */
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
    hcvcalc(el, U) {
      build(el, U, "Hepatitis C result interpretation", [["ast", "AST (U/L, optional)", "e.g. 80"], ["ast_uln", "AST upper limit (U/L)", "e.g. 40"], ["plt", "Platelets (×10⁹/L, optional)", "e.g. 120"], ["age", "Age (years)", "e.g. 45"], ["alt", "ALT (U/L, optional)", "e.g. 70"]], [["ab", "Anti-HCV reactive"], ["rna", "HCV RNA detected"], ["rnadone", "HCV RNA test done"], ["recent", "Exposure within 6 months / immunosuppressed / dialysis"], ["hbsag", "HBsAg positive"], ["amio", "On amiodarone"], ["treated", "Completed DAA ≥ 12 weeks ago"]], (v, g) => {
        const a = v("ast"), u = v("ast_uln"), p = v("plt"), ag = v("age"), al = v("alt"), L = [];
        if (!n(ag) || ag < 0 || ag > 110 || (n(a) && (a < 1 || a > 10000)) || (n(u) && (u < 5 || u > 200)) || (n(p) && (p < 1 || p > 2000)) || (n(al) && (al < 1 || al > 10000))) return null;
        if (!g("ab")) L.push(g("recent") ? "Antibody non-reactive but recent exposure/immunosuppression: test HCV RNA." : "Antibody non-reactive: no HCV infection.");
        else if (!g("rnadone")) L.push("Antibody reactive: INCOMPLETE — test HCV RNA (reflex on same sample).");
        else if (!g("rna")) L.push(g("treated") ? "RNA undetectable ≥ 12 weeks after treatment: CURED (SVR12). Antibody stays positive — use RNA for reinfection." : "Antibody reactive, RNA not detected: no current infection (cleared or false positive); retest RNA if ongoing risk.");
        else {
          L.push(g("treated") ? "RNA detected after treatment: relapse or reinfection — specialist." : "Current HCV infection: treat (sofosbuvir/velpatasvir 12 wk, or sofosbuvir + daclatasvir 12 wk, or glecaprevir/pibrentasvir 8 wk).");
          if (n(a) && n(u) && n(p)) {
            const apri = (a / u) * 100 / p; L.push("APRI " + apri.toFixed(2) + (apri > 2 ? " — cirrhosis likely: HCC ultrasound 6-monthly, varices screening." : apri > 1 ? " — significant fibrosis possible; elastography." : " — cirrhosis unlikely."));
            if (n(al) && ag > 0) { const fib4 = ag * a / (p * Math.sqrt(al)); L.push("FIB-4 " + fib4.toFixed(2) + (fib4 > 3.25 ? " — advanced fibrosis likely." : fib4 < 1.45 ? " — advanced fibrosis unlikely." : " — indeterminate.")); }
          }
          if (g("hbsag")) L.push("HBV co-infection: monitor/treat HBV — reactivation risk on DAA.");
          if (g("amio")) L.push("Amiodarone: avoid sofosbuvir (severe bradycardia) — specialist.");
        }
        return L;
      });
    },
    psacalc(el, U) {
      build(el, U, "Raised PSA", [["psa", "PSA (ng/mL)", "e.g. 6.2"], ["age", "Age (years)", "e.g. 64"], ["vol", "Prostate volume on MRI/US (mL, optional)", "e.g. 45"], ["pirads", "PI-RADS score (1–5, optional)", "e.g. 3"]], [["five", "On finasteride/dutasteride ≥ 6 months"], ["uti", "UTI/prostatitis, retention or catheter recently"], ["dre", "Abnormal DRE (hard/nodular)"], ["bone", "Bone pain / neurological symptoms"], ["frail", "Life expectancy < 10 years"]], (v, g) => {
        const p0 = v("psa"), a = v("age"), vol = v("vol"), pr = v("pirads"), L = [];
        if (!n(p0) || p0 < 0 || p0 > 10000 || !n(a) || a < 30 || a > 110 || (n(vol) && (vol < 5 || vol > 400)) || (n(pr) && (pr < 1 || pr > 5))) return null;
        const p = g("five") ? p0 * 2 : p0;
        if (g("five")) L.push("5-ARI: adjusted PSA ≈ " + p.toFixed(1) + " ng/mL.");
        const cut = a >= 70 ? 5 : 3;
        if (g("bone") && p > 20) { L.push("PSA " + p.toFixed(1) + " with bone/neuro symptoms: suspected metastatic cancer — urgent oncology/urology, MRI spine if neuro signs."); return L; }
        if (g("uti")) L.push("Possible confounder: treat UTI/prostatitis or wait after catheter/retention; repeat PSA in ~6 weeks.");
        const raised = p >= cut || g("dre");
        if (!raised) { L.push("PSA below " + cut + " (age-related threshold) and DRE normal: routine; discuss repeat interval."); return L; }
        if (g("frail") && !g("dre") && p < 20) L.push("Limited life expectancy: shared decision — investigation may not benefit.");
        L.push((g("dre") ? "Abnormal DRE" : "PSA " + p.toFixed(1) + " ≥ " + cut) + ": refer urology — pre-biopsy multiparametric MRI.");
        if (n(vol)) { const d = p / vol; L.push("PSA density " + d.toFixed(2) + " ng/mL/mL (" + (d >= 0.15 ? "high" : d >= 0.10 ? "intermediate" : "low") + ")."); if (n(pr)) { if (pr >= 4) L.push("PI-RADS " + pr + ": targeted + systematic biopsy."); else if (pr === 3) L.push(d >= 0.15 ? "PI-RADS 3 with high density: biopsy." : d >= 0.10 ? "PI-RADS 3, intermediate density: biopsy favoured — shared decision." : "PI-RADS 3, low density: surveillance option."); else L.push(d >= 0.15 ? "PI-RADS 1–2 but high density: consider biopsy." : "PI-RADS 1–2 with low density: PSA surveillance, biopsy may be avoided."); } }
        else if (n(pr)) L.push(pr >= 4 ? "PI-RADS " + pr + ": biopsy." : pr === 3 ? "PI-RADS 3: decide with PSA density." : "PI-RADS 1–2: surveillance if density low.");
        return L;
      });
    },
    nipplecalc(el, U) {
      build(el, U, "Nipple discharge", [["age", "Age (years)", "e.g. 48"]], [["male", "Male"], ["spont", "Spontaneous (not only on squeezing)"], ["uni", "Unilateral"], ["single", "Single duct"], ["blood", "Bloody or clear/serous"], ["milky", "Milky, bilateral, not breastfeeding"], ["mass", "Breast lump or skin/nipple change"], ["drug", "Antipsychotic, metoclopramide, domperidone, SSRI, opioid"], ["amen", "Amenorrhoea, headache or visual field loss"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 10 || a > 110) return null;
        const path = g("male") || g("spont") && (g("uni") || g("single")) || g("blood") || g("mass");
        if (g("milky") && !g("blood") && !g("mass") && !g("male")) {
          L.push("Galactorrhoea: pregnancy test, prolactin, TFT, renal function.");
          if (g("drug")) L.push("Drug-induced likely: review/switch causative drug.");
          if (g("amen")) L.push("Possible prolactinoma: prolactin, MRI pituitary, visual fields — endocrinology.");
        }
        if (path) {
          let im = g("male") ? (a >= 25 ? "mammography + ultrasound" : "ultrasound first") : a >= 40 ? "mammography/tomosynthesis + retroareolar ultrasound" : a >= 30 ? "mammography or ultrasound first" : "ultrasound first (mammography if suspicious/predisposed)";
          L.push("PATHOLOGICAL discharge: " + im + "; refer breast clinic (triple assessment).");
          if (g("mass")) L.push("Lump/skin change: urgent suspected-cancer referral.");
          L.push("If imaging negative and discharge persists: MRI/ductography or microdochectomy.");
        } else if (!g("milky")) L.push("Physiological pattern (bilateral, multi-duct, expressed): reassure, avoid squeezing; review if becomes spontaneous or bloody.");
        return L;
      });
    },
    scrotcalc(el, U) {
      build(el, U, "Scrotal swelling", [["age", "Age (years)", "e.g. 17"], ["hrs", "Hours since pain onset (0 if painless)", "e.g. 3"]], [["sudden", "Sudden severe pain"], ["high", "High-riding/horizontal testis, absent cremasteric reflex"], ["fever", "Fever, dysuria, gradual onset"], ["above", "Cannot get above the swelling / cough impulse"], ["trans", "Transilluminates"], ["separate", "Separate from testis (above/behind)"], ["intra", "Hard lump within the testis"], ["worms", "Bag of worms, reduces lying down"], ["right", "Right-sided or non-reducing varicocele"], ["necrosis", "Spreading redness, crepitus, systemic toxicity"]], (v, g) => {
        const a = v("age"), h = v("hrs"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(h) || h < 0 || h > 2000) return null;
        if (g("necrosis")) L.push("Possible Fournier gangrene: EMERGENCY — resuscitate, broad-spectrum antibiotics, surgical debridement.");
        if (g("sudden") || g("high")) { L.push("Suspected TESTICULAR TORSION: emergency scrotal exploration" + (h > 0 ? " (" + h + " h since onset" + (h <= 6 ? " — within salvage window)." : " — salvage falling, still explore).") : ".") + " Do not delay for ultrasound."); }
        else if (g("fever")) L.push("Epididymo-orchitis likely: urinalysis, STI NAAT" + (a < 35 ? " — ceftriaxone + doxycycline." : " — UTI organisms; quinolone/per local guide.") + " Ultrasound if doubt (torsion).");
        if (g("above")) L.push("Cannot get above: inguinoscrotal hernia — surgical review; urgent if irreducible/tender.");
        if (g("intra")) L.push("Intratesticular lump: suspected TESTICULAR CANCER — urgent ultrasound, AFP/β-hCG/LDH, urgent urology.");
        if (g("trans") && g("separate")) L.push("Epididymal cyst/spermatocele: benign — reassure; ultrasound if uncertain.");
        else if (g("trans")) L.push("Hydrocele: ultrasound to exclude underlying tumour" + (a < 40 ? " (essential in young men)." : "."));
        if (g("worms")) L.push("Varicocele" + (g("right") ? ": right-sided/non-reducing — imaging for renal/retroperitoneal mass." : ": usually benign; refer if pain or subfertility."));
        if (L.length === 0) L.push("Examine: get above it? transilluminates? separate from testis? — scrotal ultrasound if any doubt.");
        return L;
      });
    },
    albcalc(el, U) {
      build(el, U, "Low albumin", [["alb", "Albumin (g/L)", "e.g. 24"], ["pcr", "Urine PCR (mg/mmol, optional)", "e.g. 350"], ["crp", "CRP (mg/L, optional)", "e.g. 15"], ["ca", "Total calcium (mmol/L, optional)", "e.g. 2.05"]], [["liver", "Known liver disease / raised INR / ascites"], ["diarr", "Chronic diarrhoea"], ["intake", "Poor intake / weight loss"], ["burns", "Burns, large drains or paracentesis"], ["oed", "Oedema"]], (v, g) => {
        const a = v("alb"), p = v("pcr"), c = v("crp"), ca = v("ca"), L = [];
        if (!n(a) || a < 5 || a > 60 || (n(p) && (p < 0 || p > 5000)) || (n(c) && (c < 0 || c > 700)) || (n(ca) && (ca < 0.5 || ca > 5))) return null;
        if (a >= 35) { L.push("Albumin " + a + " g/L: normal."); return L; }
        L.push("Albumin " + a + " g/L: " + (a < 25 ? "severely low." : "low."));
        if (n(p) && p > 300) L.push("Nephrotic-range proteinuria (PCR " + p + "): nephrotic syndrome — renal referral, lipids, consider anticoagulation if albumin < 20–25 (membranous)."); else if (n(p) && p > 50) L.push("Significant proteinuria: renal assessment.");
        if (n(c) && c > 50) L.push("CRP " + c + ": inflammation/acute illness likely main driver — treat illness; albumin will recover.");
        if (g("liver")) L.push("Liver synthetic failure: cirrhosis work-up; IV albumin only for paracentesis > 5 L (8 g/L), SBP, HRS.");
        if (g("diarr")) L.push("Possible protein-losing enteropathy: stool alpha-1 antitrypsin.");
        if (g("intake")) L.push("Nutrition assessment (GLIM) — albumin itself is not a malnutrition marker; dietitian.");
        if (g("burns")) L.push("External losses: replace nutritionally; treat cause.");
        if (n(ca)) { const cc = ca + 0.02 * (40 - a); L.push("Adjusted calcium ≈ " + cc.toFixed(2) + " mmol/L — confirm with ionised calcium."); }
        L.push("Do not give IV albumin simply to correct the level.");
        return L;
      });
    }
  });
})();
