/* N-413 calculators: cnocalc, hppcalc, tgctcalc, kiencalc, synccalc */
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
    cnocalc(el, U) {
      build(el, U, "CNO/CRMO", [["les", "Number of bone lesions (MRI)", "e.g. 3"], ["crp", "CRP (mg/L)", "e.g. 8"], ["mo", "Months of symptoms", "e.g. 6"]], [["fever", "Fever > 38 °C"], ["cult", "Positive blood/bone culture"], ["red", "Cytopenia, high LDH, night sweats, weight loss"], ["skin", "Psoriasis/palmoplantar pustulosis/IBD"], ["spine", "Vertebral lesion"], ["nsaid", "Failed ≥ 3 months NSAIDs"]], (v, g) => {
        const l = v("les"), c = v("crp"), m = v("mo"), L = [];
        if (!n(l) || l < 0 || l > 50 || !n(c) || c < 0 || c > 500 || !n(m) || m < 0 || m > 240) return null;
        if (g("cult")) { L.push("Positive culture: bacterial osteomyelitis — treat infection."); return L; }
        if (g("red")) { L.push("Red flags: exclude leukaemia/malignancy (film, marrow, biopsy) before diagnosing CNO."); return L; }
        if (l === 0) { L.push("No lesions: whole-body MRI needed."); return L; }
        const typical = (l >= 2 || c < 30) && !g("fever");
        L.push(typical ? "Consistent with CNO (" + l + " lesion" + (l > 1 ? "s" : "") + ", CRP " + c + ")." : "Atypical (unifocal with high CRP or fever): biopsy with culture.");
        if (!typical) return L;
        if (g("skin")) L.push("Associated psoriasis/PPP/IBD supports diagnosis.");
        if (g("spine")) L.push("Vertebral lesion: IV bisphosphonate (pamidronate/zoledronate).");
        else if (g("nsaid")) L.push("NSAID-refractory: methotrexate/sulfasalazine or TNF inhibitor.");
        else L.push("NSAID (e.g. naproxen/ibuprofen) 4–12 weeks, reassess.");
        if (m > 0) L.push("Follow-up MRI at 6–12 months.");
        return L;
      });
    },
    hppcalc(el, U) {
      build(el, U, "Hypophosphatasia", [["alp", "ALP (U/L)", "e.g. 25"], ["lln", "Lower limit of normal for age/sex (U/L)", "e.g. 40"], ["plp", "PLP (× upper limit of normal; 0 if unknown)", "e.g. 3"]], [["teeth", "Early tooth loss (child < 5 y, roots intact)"], ["frac", "Metatarsal stress/femoral pseudofractures"], ["seiz", "Infant seizures"], ["drug", "On bisphosphonate/recent malnutrition/hypothyroid"], ["b6", "Taking vitamin B6 supplements"], ["gene", "ALPL pathogenic variant"]], (v, g) => {
        const a = v("alp"), l = v("lln"), p = v("plp"), L = [];
        if (!n(a) || a < 0 || a > 5000 || !n(l) || l < 5 || l > 500 || !n(p) || p < 0 || p > 100) return null;
        if (a >= l) { L.push("ALP " + a + " ≥ LLN " + l + ": hypophosphatasia unlikely."); return L; }
        L.push("ALP " + a + " below LLN (" + Math.round(a / l * 100) + "% of LLN).");
        if (g("drug")) L.push("Exclude secondary low ALP (drugs, malnutrition, zinc/magnesium deficiency, hypothyroidism); repeat.");
        if (g("b6")) L.push("Stop B6 supplements 1 week before PLP.");
        const sym = ["teeth", "frac", "seiz"].filter(k => g(k)).length;
        if (g("gene") || (p > 1 && !g("b6") && sym > 0)) L.push("Hypophosphatasia likely/confirmed.");
        else if (p > 1 || sym > 0) L.push("Possible HPP: PLP, urine PEA, ALPL genetics.");
        else L.push("Isolated low ALP: repeat; consider PLP.");
        L.push("Avoid bisphosphonates, denosumab, excess vitamin D.");
        if (g("seiz")) L.push("Infant seizures: pyridoxine; assess for asfotase alfa.");
        return L;
      });
    },
    tgctcalc(el, U) {
      build(el, U, "Tenosynovial giant cell tumour", [["size", "Lesion size (cm)", "e.g. 3"], ["rec", "Number of prior recurrences", "e.g. 0"]], [["diffuse", "Diffuse type (PVNS)"], ["hand", "Finger/hand location"], ["blood", "Haemarthrosis/brown effusion"], ["bloom", "MRI haemosiderin blooming"], ["oa", "Advanced secondary arthritis"], ["unres", "Unresectable or surgery would cause major morbidity"]], (v, g) => {
        const s = v("size"), r = v("rec"), L = [];
        if (!n(s) || s < 0 || s > 50 || !n(r) || r < 0 || r > 20) return null;
        if (!g("bloom") && !g("blood") && !g("hand")) { L.push("Select findings (MRI blooming supports TGCT)."); return L; }
        if (!g("bloom")) L.push("MRI with gradient echo to confirm.");
        if (!g("diffuse")) { L.push("Localised TGCT" + (g("hand") ? " (hand)" : "") + ": marginal excision; recurrence low."); return L; }
        L.push("Diffuse TGCT (PVNS)" + (s > 0 ? ", " + s + " cm" : "") + ".");
        if (g("oa")) L.push("Advanced arthritis: synovectomy with arthroplasty.");
        else if (g("unres") || r >= 2) L.push("Unresectable/multiply recurrent: CSF1R inhibitor (pexidartinib/vimseltinib — LFT monitoring); MDT.");
        else L.push("Complete synovectomy (arthroscopic/open)" + (r >= 1 ? " ± adjuvant radiotherapy" : "") + ".");
        L.push("MRI surveillance yearly (recurrence 20–50%).");
        return L;
      });
    },
    kiencalc(el, U) {
      build(el, U, "Kienböck disease", [["age", "Age (years)", "e.g. 30"], ["stage", "Lichtman stage (1, 2, 3.1 for IIIA, 3.2 for IIIB, 4)", "e.g. 2"], ["uv", "Ulnar variance (mm, negative if short ulna)", "e.g. -2"]], [["manual", "Manual worker/high demand"], ["mri", "MRI confirms lunate necrosis"]], (v, g) => {
        const a = v("age"), s = v("stage"), u = v("uv"), L = [];
        if (!n(a) || a < 5 || a > 100 || !n(s) || ![1, 2, 3.1, 3.2, 4].includes(s) || !n(u) || u < -10 || u > 10) return null;
        const lab = { 1: "I", 2: "II", 3.1: "IIIA", 3.2: "IIIB", 4: "IV" }[s];
        L.push("Lichtman stage " + lab + "; ulnar variance " + u + " mm.");
        if (s === 1 && !g("mri")) L.push("Stage I needs MRI to confirm.");
        if (a < 16) { L.push("Child/adolescent: immobilisation; good remodelling."); return L; }
        if (s === 1) L.push("Immobilise ~3 months, NSAIDs; repeat imaging.");
        else if (s <= 3.1) L.push(u < 0 ? "Radial shortening osteotomy (~" + Math.min(3, Math.abs(u)) + " mm to neutral)." : "Capitate shortening osteotomy or vascularised bone graft.");
        else if (s === 3.2) L.push("Carpal collapse: STT/scaphocapitate fusion or proximal row carpectomy (radial shortening still possible).");
        else L.push("Pancarpal arthritis: proximal row carpectomy, wrist fusion or denervation.");
        if (a > 60 && !g("manual")) L.push("Older low-demand: conservative care reasonable.");
        return L;
      });
    },
    synccalc(el, U) {
      build(el, U, "Synovial chondromatosis", [["lb", "Number of loose bodies", "e.g. 12"], ["rec", "Prior recurrences", "e.g. 0"]], [["syn", "Active synovitis on MRI"], ["calc", "Uniform calcified bodies"], ["oa", "Advanced osteoarthritis"], ["hip", "Hip joint"], ["dest", "Bone destruction/rapid growth/rest pain"]], (v, g) => {
        const b = v("lb"), r = v("rec"), L = [];
        if (!n(b) || b < 0 || b > 500 || !n(r) || r < 0 || r > 20) return null;
        if (g("dest")) { L.push("Aggressive features: MRI/CT and biopsy to exclude chondrosarcoma."); return L; }
        const ph = b === 0 ? (g("syn") ? "I" : null) : (g("syn") ? "II" : "III");
        if (!ph) { L.push("No loose bodies or synovitis: reconsider diagnosis."); return L; }
        L.push("Milgram phase " + ph + (b > 0 ? " (" + b + " loose bodies)" : "") + ".");
        if (b > 0 && b < 5 && !g("calc")) L.push("Few variable bodies: consider secondary loose bodies (OA/OCD).");
        L.push(g("hip") ? "Hip: open/surgical-dislocation synovectomy and removal." : "Arthroscopic loose-body removal plus synovectomy.");
        if (g("oa")) L.push("Advanced OA: consider arthroplasty.");
        if (r >= 1) L.push("Recurrence: histology review; consider more complete synovectomy.");
        return L;
      });
    }
  });
})();
