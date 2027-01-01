/* N-427 calculators: tiocalc, phocalc, cedcalc, xanthcalc, aprtcalc */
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
    tiocalc(el, U) {
      build(el, U, "Renal phosphate wasting", [["pho", "Serum phosphate (mmol/L)", "e.g. 0.5"], ["ca", "Serum calcium (mmol/L)", "e.g. 2.3"], ["alp", "Alkaline phosphatase (U/L)", "e.g. 260"]], [["wast", "Urinary phosphate high despite low serum phosphate"], ["pth", "PTH normal or only mildly raised"], ["child", "Symptoms began in childhood or family history"], ["fanc", "Glycosuria, aminoaciduria or acidosis"], ["drug", "Tenofovir, iron infusion or other phosphate-losing drug"], ["frac", "Fragility fractures or proximal weakness"]], (v, g) => {
        const p = v("pho"), c = v("ca"), a = v("alp"), L = [];
        if (!n(p) || p <= 0 || p > 3 || !n(c) || c < 1 || c > 4 || !n(a) || a < 10 || a > 3000) return null;
        if (p >= 0.8) { L.push("Serum phosphate " + p + " mmol/L is not low: look for another cause of the symptoms."); return L; }
        L.push("Hypophosphataemia (" + p + " mmol/L)" + (a > 130 ? " with a raised alkaline phosphatase (" + a + "): osteomalacia is likely." : "."));
        if (c < 2.1) L.push("Calcium also low (" + c + "): think vitamin D deficiency with secondary hyperparathyroidism.");
        if (g("drug")) L.push("Stop or review the phosphate-losing drug and recheck.");
        if (g("fanc")) L.push("Fanconi syndrome features: test urine glucose, amino acids and bicarbonate.");
        if (g("child")) L.push("Childhood onset or family history: test for X-linked hypophosphataemia and other hereditary causes.");
        if (g("wast") && g("pth") && !g("child") && !g("fanc")) L.push("Adult-onset renal phosphate wasting with normal PTH: measure FGF23 and arrange 68Ga-DOTATATE PET/CT for a tumour.");
        else if (g("wast")) L.push("Confirm renal wasting with TmP/GFR and measure FGF23.");
        if (g("frac")) L.push("Start oral phosphate in divided doses with calcitriol; monitor calcium, PTH and urinary calcium.");
        return L;
      });
    },
    phocalc(el, U) {
      build(el, U, "Hypertrophic osteoarthropathy", [["age", "Age at onset (years)", "e.g. 17"], ["yrs", "Duration of symptoms (years)", "e.g. 3"]], [["club", "Digital clubbing"], ["peri", "Painful swollen shins or forearms"], ["pachy", "Thickened, furrowed facial or scalp skin"], ["sweat", "Heavy palm and sole sweating"], ["cxr", "Chest imaging abnormal"], ["smoke", "Smoker or known lung, heart, liver or bowel disease"]], (v, g) => {
        const a = v("age"), y = v("yrs"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(y) || y < 0 || y > 90) return null;
        if (g("cxr") || (a > 40 && g("smoke"))) { L.push("Secondary hypertrophic osteoarthropathy must be excluded first: chest CT, and treat the underlying disease."); if (g("cxr")) return L; }
        const f = ["club", "peri", "pachy"].filter(x => g(x)).length;
        L.push(f === 3 ? "Complete triad (clubbing, periostosis, pachydermia): primary hypertrophic osteoarthropathy." : f === 2 ? "Incomplete form (" + f + " of 3 features): still consistent with primary disease." : "Too few features: reconsider the diagnosis.");
        if (a < 25) L.push("Onset at " + a + " years fits the primary form, which usually progresses for about 10 years then stabilises.");
        if (g("sweat")) L.push("Palmoplantar hyperhidrosis supports primary disease and can be treated in its own right.");
        if (f >= 2) L.push("Treat bone pain with an NSAID or COX-2 inhibitor plus gastric protection; add colchicine or a bisphosphonate if needed; test HPGD and SLCO2A1.");
        L.push("Watch for peptic ulcer, which is part of the disease and worsened by NSAIDs.");
        return L;
      });
    },
    cedcalc(el, U) {
      build(el, U, "Camurati–Engelmann disease", [["age", "Age (years)", "e.g. 12"], ["pain", "Limb pain score (0–10)", "e.g. 6"]], [["xray", "Symmetrical diaphyseal cortical thickening on X-ray"], ["gait", "Waddling, wide-based gait"], ["weak", "Proximal muscle weakness"], ["cran", "Headache, hearing or visual loss, facial weakness"], ["ster", "Already on corticosteroid"], ["fam", "Affected parent or sibling"]], (v, g) => {
        const a = v("age"), p = v("pain"), L = [];
        if (!n(a) || a < 1 || a > 90 || !n(p) || p < 0 || p > 10) return null;
        if (!g("xray")) { L.push("X-ray the femur, tibia and skull: diaphyseal cortical thickening sparing the metaphyses is diagnostic."); return L; }
        L.push("Radiographic picture fits Camurati–Engelmann disease" + (g("fam") ? " with a family history (autosomal dominant)." : "; TGFB1 testing finds a variant in over 90%."));
        if (g("cran")) L.push("Cranial symptoms: urgent skull base imaging, audiometry and visual fields; surgical decompression is occasionally needed.");
        if (g("gait") || g("weak")) L.push("Gait and proximal weakness: physiotherapy, and corticosteroids often help.");
        L.push(p >= 4 ? (g("ster") ? "Pain " + p + "/10 despite steroid: review the dose, add analgesia and warmth; consider specialist options." : "Pain " + p + "/10: trial low-dose alternate-day prednisolone, with analgesia.") : "Mild pain: analgesia, warmth and activity pacing.");
        if (a < 18) L.push("Monitor growth, bone density and adrenal function on steroids.");
        return L;
      });
    },
    xanthcalc(el, U) {
      build(el, U, "Xanthinuria", [["ua", "Serum uric acid (mmol/L)", "e.g. 0.02"], ["fl", "Daily fluid intake (litres)", "e.g. 1.5"]], [["stone", "Kidney stone seen on ultrasound but not X-ray"], ["xan", "High urinary xanthine/hypoxanthine"], ["allo", "Taking allopurinol or febuxostat"], ["fe", "High fractional excretion of urate"], ["mus", "Muscle pain or cramps"], ["fam", "Affected relative or consanguinity"]], (v, g) => {
        const u = v("ua"), f = v("fl"), L = [];
        if (!n(u) || u < 0 || u > 1 || !n(f) || f < 0 || f > 10) return null;
        if (u > 0.12) { L.push("Serum uric acid " + u + " mmol/L is not low: xanthinuria is unlikely."); return L; }
        if (g("allo")) { L.push("A xanthine oxidase inhibitor explains a low urate — stop or review it and retest before labelling xanthinuria."); return L; }
        L.push("Marked hypouricaemia (" + u + " mmol/L): measure urinary urate and xanthine.");
        L.push(g("fe") ? "High fractional urate excretion: renal hypouricaemia (URAT1) rather than xanthinuria — warn about exercise-induced kidney injury." : g("xan") ? "High urinary xanthine with low urate: hereditary xanthinuria — confirm with XDH/MOCOS testing." : "Awaiting urinary purine results.");
        if (g("stone")) L.push("Radiolucent stone visible only on ultrasound fits a xanthine stone; send any stone for analysis.");
        if (g("mus")) L.push("Muscle pain: consider xanthine crystal myopathy.");
        L.push(f < 2 ? "Fluid intake " + f + " L/day is low: increase to about 2–3 L/day in adults (weight-based in children)." : "Fluid intake adequate — keep it up.");
        L.push("Never give allopurinol or febuxostat; alkalinisation does not help.");
        if (g("fam")) L.push("Check serum urate in relatives.");
        return L;
      });
    },
    aprtcalc(el, U) {
      build(el, U, "APRT deficiency", [["egfr", "eGFR (mL/min/1.73m²)", "e.g. 70"], ["ph", "Urine pH", "e.g. 6.5"]], [["cryst", "Round brown crystals with a central Maltese cross"], ["radio", "Radiolucent stones"], ["urate", "Serum and urine urate normal"], ["tx", "Kidney transplant recipient"], ["allo", "Already on allopurinol or febuxostat"], ["infant", "Infant with reddish-brown nappy staining"]], (v, g) => {
        const e = v("egfr"), p = v("ph"), L = [];
        if (!n(e) || e < 1 || e > 200 || !n(p) || p < 4 || p > 9) return null;
        if (g("cryst")) L.push("Brown 2,8-dihydroxyadenine crystals seen: this is effectively diagnostic — confirm with red cell APRT activity or APRT gene testing.");
        if (g("radio") && g("urate") && p >= 6) L.push("Radiolucent stones with normal urate and a urine pH of " + p + ": not uric acid stones — think APRT deficiency.");
        else if (g("radio")) L.push("Radiolucent stones: send for infrared stone analysis and examine the urine.");
        if (g("infant")) L.push("Reddish-brown nappy staining in an infant: examine the urine for DHA crystals.");
        L.push(g("allo") ? "Continue the xanthine oxidase inhibitor lifelong, with the dose adjusted for kidney function." : "Start allopurinol (reduced dose in renal impairment) or febuxostat, with generous fluids.");
        if (g("tx")) L.push("Transplant recipient: treatment must never be stopped — crystals recur and destroy the graft; biopsy any unexplained graft dysfunction.");
        L.push(e < 60 ? "eGFR " + e + ": established CKD — nephrology follow-up, adjust dose." : "Monitor creatinine and urine microscopy 6–12-monthly.");
        L.push("Do not alkalinise the urine; DHA solubility barely changes with pH.");
        return L;
      });
    }
  });
})();
