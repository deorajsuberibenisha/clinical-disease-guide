/* N-429 calculators: hedcalc, pachcalc, ppkcalc, plefcalc, dyskcalc */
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
    hedcalc(el, U) {
      build(el, U, "Hypohidrotic ectodermal dysplasia", [["age", "Age (years)", "e.g. 3"], ["teeth", "Number of erupted teeth", "e.g. 6"], ["temp", "Highest recorded temperature (°C)", "e.g. 39.5"]], [["sweat", "Little or no sweating"], ["hair", "Sparse, fine, fair hair"], ["fever", "Recurrent fevers with no infection found"], ["eye", "Dry, gritty eyes"], ["nose", "Nasal crusting or blockage"], ["plan", "Written cooling plan in place"]], (v, g) => {
        const a = v("age"), t = v("teeth"), c = v("temp"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(t) || t < 0 || t > 32 || !n(c) || c < 30 || c > 45) return null;
        const f = ["sweat", "hair", "fever"].filter(x => g(x)).length;
        L.push(f >= 2 ? "Features fit hypohidrotic ectodermal dysplasia: count sweat pores and arrange dental radiographs and a gene panel (EDA, EDAR, EDARADD, WNT10A)." : "Few features: consider other causes of recurrent fever and dry skin.");
        if (g("fever") && c >= 38.5) L.push("Temperature " + c + "°C with no source: cool actively first (light clothing, tepid sponging, fluids) before reaching for antibiotics.");
        if (a >= 2 && t < 20) L.push("Only " + t + " teeth at age " + a + ": refer for dentures now; implants become possible from about age 7 in the front of the lower jaw.");
        L.push(g("plan") ? "Cooling plan in place — review it each summer and with each school year." : "Write a cooling plan: cool clothing, water spray, wet cloths, shade, frequent drinks, no sport in heat, access to cool water at school.");
        if (g("eye")) L.push("Dry eyes: artificial tears, ophthalmology review.");
        if (g("nose")) L.push("Nasal crusting: saline spray and humidification; watch for chest infections.");
        L.push("X-linked in most: test the mother and counsel about a 50% risk for sons of carriers.");
        return L;
      });
    },
    pachcalc(el, U) {
      build(el, U, "Pachyonychia congenita", [["pain", "Plantar pain score (0–10)", "e.g. 8"], ["nails", "Number of thickened nails", "e.g. 12"]], [["fung", "Nail microscopy and culture negative"], ["oral", "White plaques on tongue or cheeks"], ["cyst", "Cysts on trunk or face"], ["sweat", "Heavy sweating of hands or feet"], ["mob", "Needs crutches or a wheelchair"], ["ret", "On an oral retinoid"]], (v, g) => {
        const p = v("pain"), k = v("nails"), L = [];
        if (!n(p) || p < 0 || p > 10 || !n(k) || k < 0 || k > 20) return null;
        L.push(g("fung") ? k + " thickened nails with negative fungal tests: arrange a keratin gene panel (KRT6A/6B/6C, KRT16, KRT17)." : "Send nail clippings for microscopy and culture first — onychomycosis is far commoner.");
        L.push(p >= 6 ? "Plantar pain " + p + "/10: podiatry for regular paring, urea-based keratolytic, cushioned insoles and orthotics, plus analgesia including a neuropathic agent." : "Pain " + p + "/10: paring, emollients and good footwear.");
        if (g("mob")) L.push("Mobility badly affected: occupational therapy, mobility aids, school or work adjustments.");
        if (g("oral")) L.push("Oral white plaques are leukokeratosis, not thrush — no antifungal needed.");
        if (g("sweat")) L.push("Treat hyperhidrosis (aluminium chloride, or botulinum toxin in specialist practice) — it worsens maceration and pain.");
        if (g("ret")) L.push("Oral retinoid thins callus but often increases pain: review whether it is helping.");
        if (g("cyst")) L.push("Cysts fit the diagnosis (steatocystoma multiplex); excise only if troublesome.");
        return L;
      });
    },
    ppkcalc(el, U) {
      build(el, U, "Palmoplantar keratoderma", [["age", "Age at onset (years)", "e.g. 3"]], [["diff", "Whole palm and sole involved (diffuse)"], ["focal", "Pressure points or linear streaks only"], ["trans", "Spreads onto the backs of hands or feet"], ["wool", "Woolly or tightly curled hair"], ["perio", "Early severe gum disease or tooth loss"], ["deaf", "Hearing loss"], ["fam", "Family history of oesophageal cancer"], ["fung", "Skin scrapings positive for fungus"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 90) return null;
        if (g("fung")) { L.push("Fungus found: treat tinea first and reassess."); return L; }
        if (a > 40) L.push("Onset after 40: think acquired causes — psoriasis, eczema, keratoderma climactericum, arsenic, or a paraneoplastic pattern (tripe palms, Bazex).");
        L.push(g("diff") ? "Diffuse pattern from age " + a + ": consider Unna–Thost or Vörner (biopsy separates them) — treat with soaking, paring and keratolytics." : g("focal") ? "Focal or striate pattern: consider striate keratoderma (DSG1, DSP) or punctate forms." : "Describe the pattern (diffuse, focal, striate, punctate) to narrow the differential.");
        if (g("trans")) L.push("Transgrediens spread: consider mal de Meleda (SLURP1), especially with consanguinity.");
        if (g("wool")) L.push("Woolly hair with keratoderma: do an ECG and echocardiogram now — Naxos/Carvajal arrhythmogenic cardiomyopathy.");
        if (g("perio")) L.push("Early periodontitis: Papillon–Lefèvre or Haim–Munk — urgent dental referral and CTSC testing.");
        if (g("deaf")) L.push("Hearing loss: consider Vohwinkel (GJB2) or KID syndrome — audiology and eye review.");
        if (g("fam")) L.push("Family history of oesophageal cancer: tylosis (RHBDF2) — arrange endoscopic surveillance.");
        L.push("Base treatment: soak and pare, urea 10–40% or salicylic acid, emollients, footwear and podiatry; acitretin for severe disease.");
        return L;
      });
    },
    plefcalc(el, U) {
      build(el, U, "Papillon–Lefèvre syndrome", [["age", "Age (years)", "e.g. 6"], ["lost", "Teeth already lost", "e.g. 8"], ["alp", "Alkaline phosphatase (U/L)", "e.g. 250"]], [["kerat", "Thick red palms and soles"], ["gum", "Severe gum inflammation or mobile teeth"], ["cons", "Parents related"], ["fever", "Fever or right upper quadrant pain"], ["dent", "Under regular dental care"]], (v, g) => {
        const a = v("age"), k = v("lost"), p = v("alp"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(k) || k < 0 || k > 32 || !n(p) || p < 5 || p > 3000) return null;
        if (p < 80) { L.push("Low alkaline phosphatase (" + p + "): think hypophosphatasia, in which teeth are shed with intact roots — different treatment."); return L; }
        if (g("kerat") && g("gum")) L.push("Keratoderma with severe periodontitis: Papillon–Lefèvre syndrome — panoramic radiograph and CTSC testing.");
        L.push(k > 0 ? k + " teeth lost by age " + a + ": intensive hygiene, scaling and chlorhexidine now to protect the remaining alveolar bone; plan dentures." : "No teeth lost yet: this is the window to preserve bone — start intensive dental care immediately.");
        L.push(g("dent") ? "Under dental care — aim for 3-monthly review with antibiotic cover around extractions (amoxicillin with metronidazole)." : "Refer to the dental team today; delay costs teeth.");
        if (g("fever")) L.push("Fever or right upper quadrant pain: liver ultrasound — pyogenic liver abscess is a recognised complication.");
        if (g("cons")) L.push("Consanguinity: examine and test siblings (autosomal recessive).");
        L.push("Skin: keratolytics (urea, salicylic acid) and an oral retinoid in severe cases.");
        return L;
      });
    },
    dyskcalc(el, U) {
      build(el, U, "Telomere biology disorder", [["age", "Age (years)", "e.g. 20"], ["hb", "Haemoglobin (g/L)", "e.g. 95"], ["plt", "Platelets (×10⁹/L)", "e.g. 70"]], [["triad", "Reticulate pigmentation, nail dystrophy or oral leukoplakia"], ["tel", "Telomere length below the first centile"], ["lung", "Breathlessness or pulmonary fibrosis"], ["fam", "Family history of marrow failure, fibrosis or early grey hair"], ["tx", "Transplant being planned"], ["white", "New white patch or ulcer in the mouth"]], (v, g) => {
        const a = v("age"), h = v("hb"), p = v("plt"), L = [];
        if (!n(a) || a < 0 || a > 95 || !n(h) || h < 10 || h > 250 || !n(p) || p < 1 || p > 1500) return null;
        if (g("triad") || g("fam")) L.push("Mucocutaneous features or a suggestive family history: measure telomere length by flow-FISH and send a telomere gene panel.");
        const cyto = h < 100 || p < 100;
        L.push(cyto ? "Cytopenia (Hb " + h + " g/L, platelets " + p + "): bone marrow aspirate and trephine with cytogenetics; watch for myelodysplasia." : "Counts acceptable today — repeat at least yearly.");
        if (g("tel")) L.push("Telomeres below the first centile: this strongly supports a telomere biology disorder.");
        if (cyto && g("tel")) L.push("Consider androgen therapy (danazol or oxandrolone) with liver and lipid monitoring, and start transplant planning.");
        if (g("tx")) L.push("Transplant: reduced-intensity conditioning only — avoid irradiation and alkylating agents; test any related donor for the family variant.");
        if (g("lung")) L.push("Respiratory symptoms: lung function and high-resolution CT; avoid smoking entirely.");
        if (g("white")) L.push("New oral white patch or ulcer: biopsy — squamous cell carcinoma risk is high.");
        L.push("Lifelong annual surveillance: blood counts, marrow, oral and ENT examination, lung, liver and bone density.");
        return L;
      });
    }
  });
})();
