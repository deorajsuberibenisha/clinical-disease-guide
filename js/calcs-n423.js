/* N-423 calculators: milcalc, tcalcalc, imfcalc, nsmcalc, rccalc */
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
    milcalc(el, U) {
      build(el, U, "Milwaukee shoulder — aspirate", [["wcc", "Synovial WCC (cells/mm³)", "e.g. 800"], ["age", "Age (years)", "e.g. 78"]], [["blood", "Blood-stained fluid"], ["gram", "Organisms on Gram stain/culture"], ["cppd", "Positively birefringent rhomboid crystals"], ["msu", "Negatively birefringent needles"], ["xr", "High-riding humeral head/destruction on X-ray"], ["fever", "Fever"]], (v, g) => {
        const w = v("wcc"), a = v("age"), L = [];
        if (!n(w) || w < 0 || w > 300000 || !n(a) || a < 0 || a > 110) return null;
        if (g("gram") || w >= 50000 || g("fever")) { L.push("Possible septic arthritis: IV antibiotics, orthopaedics — no steroid injection."); return L; }
        if (g("msu")) L.push("Urate crystals: gout.");
        if (g("cppd")) L.push("CPPD crystals present (may coexist).");
        if (w < 2000 && (g("blood") || g("xr"))) L.push("Non-inflammatory" + (g("blood") ? " blood-stained" : "") + " effusion" + (g("xr") ? " with cuff arthropathy" : "") + ": fits Milwaukee shoulder — Alizarin Red if available.");
        else if (w >= 2000) L.push("Inflammatory fluid (" + w + "): consider CPPD, RA, gout, infection.");
        L.push("Treat: aspiration + intra-articular steroid (after infection excluded), analgesia, physio; arthroplasty if end-stage.");
        return L;
      });
    },
    tcalcalc(el, U) {
      build(el, U, "Tumoral calcinosis", [["po4", "Serum phosphate (mmol/L)", "e.g. 2.1"], ["egfr", "eGFR (mL/min/1.73m²)", "e.g. 95"]], [["ca", "Raised calcium"], ["pth", "Raised PTH"], ["vitd", "High vitamin D intake"], ["fam", "Family history/consanguinity"], ["ulcer", "Ulcerated/draining mass"]], (v, g) => {
        const p = v("po4"), e = v("egfr"), L = [];
        if (!n(p) || p < 0.2 || p > 6 || !n(e) || e < 1 || e > 200) return null;
        if (e < 30) L.push("Advanced CKD: secondary (uraemic) calcinosis — dialysis adequacy, binders, PTH control.");
        else if (p > 1.5) L.push("High phosphate (" + p + ") with eGFR " + e + ": familial FGF23-related tumoral calcinosis likely" + (g("fam") ? " (family history)" : "") + " — genetics, endocrinology.");
        else L.push("Normal phosphate: consider dystrophic calcification (CTD, trauma) or other causes.");
        if (g("pth")) L.push("Raised PTH: hyperparathyroidism work-up.");
        if (g("vitd")) L.push("Stop excess vitamin D.");
        if (g("ca") && !g("pth")) L.push("Hypercalcaemia: check vitamin D, milk-alkali, malignancy.");
        L.push("Low-phosphate diet ± binders; surgery only with complete excision for disabling masses.");
        if (g("ulcer")) L.push("Ulcer: wound care, treat infection.");
        return L;
      });
    },
    imfcalc(el, U) {
      build(el, U, "Infantile myofibromatosis", [["num", "Number of lesions", "e.g. 3"], ["mo", "Age (months)", "e.g. 2"]], [["visc", "Visceral involvement (lung, heart, gut, CNS)"], ["bone", "Lytic bone lesions"], ["func", "Lesion threatening airway/vision/function"], ["fam", "Family history"]], (v, g) => {
        const k = v("num"), m = v("mo"), L = [];
        if (!n(k) || k < 1 || k > 500 || k !== Math.round(k) || !n(m) || m < 0 || m > 240) return null;
        const form = g("visc") ? "Disseminated (visceral) form" : k > 1 || g("bone") ? "Multicentric form without viscera" : "Solitary form";
        L.push(form + ".");
        L.push("Stage: whole-body MRI/skeletal survey, echo, abdominal ultrasound; biopsy to confirm.");
        if (g("visc")) L.push("Visceral disease: paediatric oncology — low-dose chemotherapy or PDGFRB-targeted therapy.");
        else if (g("func")) L.push("Function-threatening lesion: excision or systemic therapy.");
        else L.push("Watchful waiting — regression expected; review 3-monthly.");
        if (g("fam")) L.push("Familial: genetic counselling, PDGFRB testing.");
        return L;
      });
    },
    nsmcalc(el, U) {
      build(el, U, "Necrotising sialometaplasia", [["wk", "Weeks since ulcer appeared", "e.g. 3"]], [["bx", "Biopsy confirms necrotising sialometaplasia"], ["risk", "Smoker/doma chewer"], ["dm", "Diabetes/immunosuppression with black eschar"], ["trig", "Recent dental injection/denture trauma/vomiting/intubation"]], (v, g) => {
        const w = v("wk"), L = [];
        if (!n(w) || w < 0 || w > 520) return null;
        if (g("dm")) { L.push("Black eschar in diabetic/immunosuppressed: URGENT — exclude invasive fungal infection (mucormycosis)."); return L; }
        if (!g("bx")) L.push("Adequate incisional biopsy needed" + (g("risk") ? " — risk factors for oral cancer present" : "") + ".");
        else if (w > 12) L.push("Not healed after 12 weeks: re-biopsy to exclude carcinoma.");
        else L.push("Confirmed NSM: reassure, rinses, analgesia; expect healing ~5 weeks (up to 12).");
        if (g("trig")) L.push("Trigger identified: remove/avoid (adjust denture, treat vomiting).");
        return L;
      });
    },
    rccalc(el, U) {
      build(el, U, "Rathke cleft cyst", [["mm", "Cyst diameter (mm)", "e.g. 8"]], [["vf", "Visual field defect"], ["hypo", "Hypopituitarism (new/progressive)"], ["di", "Diabetes insipidus"], ["grow", "Growth on follow-up MRI"], ["head", "Severe headache attributable"], ["sudden", "Sudden headache/visual loss"]], (v, g) => {
        const s = v("mm"), L = [];
        if (!n(s) || s <= 0 || s > 80) return null;
        if (g("sudden")) { L.push("Sudden headache/visual loss: urgent MRI — apoplexy; steroids, neurosurgery."); return L; }
        L.push("Check prolactin, cortisol, TFTs, gonadal axis, IGF-1, sodium/osmolality; visual fields.");
        if (g("vf") || g("hypo") || g("grow") || (g("head") && s >= 10)) L.push("Indication for transsphenoidal drainage — neurosurgery.");
        else L.push(s >= 10 ? "Asymptomatic ≥ 10 mm: MRI at 6 months then yearly if stable." : "Small asymptomatic cyst: MRI at 12 months, then less often.");
        if (g("hypo")) L.push("Replace hormones — glucocorticoid before thyroxine.");
        if (g("di")) L.push("DI: desmopressin, sodium monitoring.");
        return L;
      });
    }
  });
})();
