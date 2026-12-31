/* N-419 calculators: acccalc, vaccalc, pilcalc, iapucalc, melcalc */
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
    acccalc(el, U) {
      build(el, U, "Aplasia cutis congenita", [["cm", "Largest lesion diameter (cm)", "e.g. 1.5"], ["num", "Number of lesions", "e.g. 1"]], [["skull", "Palpable/visible skull defect"], ["dura", "Exposed dura/sinus or bleeding"], ["collar", "Hair collar sign or membranous lesion"], ["limb", "Limb defects/cutis marmorata"], ["drug", "Maternal carbimazole/methimazole"], ["inf", "Signs of infection"]], (v, g) => {
        const c = v("cm"), k = v("num"), L = [];
        if (!n(c) || c <= 0 || c > 30 || !n(k) || k < 1 || k > 50 || k !== Math.round(k)) return null;
        if (g("dura")) L.push("Exposed dura/sinus or bleeding: URGENT neurosurgery/plastics; pressure, keep moist, transfuse if needed.");
        if (c > 4 || g("skull")) L.push("Large defect (" + c + " cm" + (g("skull") ? ", skull defect" : "") + "): imaging (CT/MRI), early surgical opinion, moist dressings.");
        else L.push("Small defect: gentle cleaning, moist non-adherent dressing; heals in weeks with scar.");
        if (g("collar")) L.push("Hair collar/membranous: imaging for encephalocele/neural tube remnant.");
        if (g("limb")) L.push("Limb defects: consider Adams–Oliver — genetics, cardiac review.");
        if (g("drug")) L.push("Antithyroid drug exposure: document; check other embryopathy features.");
        if (k > 1) L.push("Multiple lesions: look for syndrome (trisomy 13, EB, fetus papyraceus).");
        if (g("inf")) L.push("Infection: swab, topical antibiotic; sepsis screen if unwell.");
        return L;
      });
    },
    vaccalc(el, U) {
      build(el, U, "VACTERL association", [["age", "Age (days)", "e.g. 1"]], [["v", "Vertebral anomaly"], ["a", "Anal atresia"], ["c", "Cardiac defect"], ["te", "Oesophageal atresia/TOF"], ["r", "Renal anomaly"], ["l", "Limb (radial/thumb) anomaly"], ["hyd", "Hydrocephalus/cytopenia/skin pigment"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 6000) return null;
        const k = ["v", "a", "c", "te", "r", "l"].filter(x => g(x)).length;
        L.push(k >= 3 ? k + " features: meets VACTERL association (if no other cause)." : k + " feature(s): screen for the rest; not yet VACTERL.");
        const need = [];
        if (!g("c")) need.push("echo");
        if (!g("r")) need.push("renal ultrasound");
        if (!g("v")) need.push(a <= 90 ? "spinal ultrasound" : "spinal MRI/X-ray");
        if (!g("l")) need.push("limb X-rays/exam");
        if (need.length) L.push("Screen: " + need.join(", ") + ".");
        if (g("te")) L.push("OA/TOF: Replogle tube, nil by mouth, surgery.");
        if (g("l") || g("hyd")) L.push("Radial/hydrocephalus/cytopenia: chromosome breakage test (Fanconi anaemia).");
        if (g("r")) L.push("Renal anomaly: VCUG, UTI prophylaxis if VUR.");
        return L;
      });
    },
    pilcalc(el, U) {
      build(el, U, "Intestinal lymphangiectasia", [["alb", "Serum albumin (g/L)", "e.g. 22"], ["lym", "Lymphocytes (×10⁹/L)", "e.g. 0.8"]], [["prot", "Significant proteinuria"], ["a1at", "Raised faecal alpha-1-antitrypsin"], ["scope", "Dilated lymphatics on biopsy"], ["heart", "Cardiac cause (raised JVP/Fontan)"], ["tet", "Tetany/low calcium"], ["refr", "Failed strict low-fat MCT diet"]], (v, g) => {
        const al = v("alb"), ly = v("lym"), L = [];
        if (!n(al) || al < 5 || al > 60 || !n(ly) || ly < 0 || ly > 50) return null;
        if (g("prot")) { L.push("Proteinuria: think nephrotic syndrome first."); return L; }
        if (g("heart")) L.push("Cardiac cause: secondary lymphangiectasia — treat heart (echo, cardiology).");
        if (al < 35 && ly < 1.5) L.push("Low albumin (" + al + ") + lymphopenia (" + ly + "): pattern of lymphatic protein loss.");
        if (!g("a1at")) L.push("Check faecal alpha-1-antitrypsin.");
        if (!g("scope")) L.push("Endoscopy with biopsy (capsule if non-diagnostic).");
        else L.push("Confirmed: strict low-fat, high-protein diet with MCT and fat-soluble vitamins.");
        if (g("tet")) L.push("Tetany: IV calcium, magnesium, vitamin D.");
        if (g("refr")) L.push("Refractory: octreotide; consider mTOR inhibitor; resection if segmental.");
        if (al < 20) L.push("Severe hypoalbuminaemia: albumin + diuretic if symptomatic.");
        return L;
      });
    },
    iapucalc(el, U) {
      build(el, U, "Infantile acropustulosis", [["mo", "Age (months)", "e.g. 9"], ["wk", "Weeks between crops", "e.g. 3"]], [["fam", "Household itch/burrows"], ["treated", "Family adequately treated for scabies"], ["oral", "Mouth ulcers/fever"], ["infect", "Honey crusts/spreading redness"], ["dapsone", "Considering dapsone"]], (v, g) => {
        const m = v("mo"), w = v("wk"), L = [];
        if (!n(m) || m < 0 || m > 120 || !n(w) || w < 0 || w > 52) return null;
        if (g("oral")) { L.push("Oral ulcers/fever: hand-foot-mouth disease more likely."); return L; }
        if (g("fam") || !g("treated")) L.push("Scabies possible: treat infant and all contacts (permethrin; sulphur in young infants), repeat in 7 days.");
        else L.push("Recurrent crops" + (w > 0 ? " every " + w + " weeks" : "") + " after scabies treated: infantile acropustulosis likely.");
        L.push("Flares: mid–high potency topical steroid 1–2 weeks; antihistamine for itch (cetirizine ≥ 6 months).");
        if (g("infect")) L.push("Secondary infection: topical/oral antibiotic.");
        if (g("dapsone")) L.push("Dapsone: specialist only; check G6PD first.");
        L.push(m >= 36 ? "Beyond 3 years: reconsider diagnosis." : "Expect resolution by about age 3.");
        return L;
      });
    },
    melcalc(el, U) {
      build(el, U, "Melorheostosis", [["pain", "Pain score (0–10)", "e.g. 6"], ["lld", "Leg length difference (cm)", "e.g. 1"]], [["atyp", "Atypical imaging/age > 50/cancer history"], ["contr", "Joint contracture"], ["nerve", "Numbness/weakness"], ["nsaid", "NSAID/physio failed"]], (v, g) => {
        const p = v("pain"), d = v("lld"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(d) || d < 0 || d > 30) return null;
        if (g("atyp")) L.push("Atypical features: biopsy/oncology review to exclude tumour/metastasis.");
        if (p === 0 && !g("contr") && !g("nerve")) L.push("Asymptomatic: reassure, no treatment.");
        else if (p > 0) L.push(g("nsaid") ? "Refractory pain: pain team, bisphosphonate trial (specialist), gabapentin if neuropathic." : "Pain: paracetamol/NSAID, physiotherapy.");
        if (g("contr")) L.push("Contracture: physio, orthoses; surgical release if function limited.");
        if (g("nerve")) L.push("Nerve symptoms: imaging for entrapment; decompression.");
        if (d >= 2) L.push("Leg length difference " + d + " cm: shoe raise; consider lengthening/epiphysiodesis.");
        return L;
      });
    }
  });
})();
