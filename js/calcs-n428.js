/* N-428 calculators: xpcalc, wscalc, nscalc, ktscalc, proscalc */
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
    xpcalc(el, U) {
      build(el, U, "Xeroderma pigmentosum care", [["age", "Age (years)", "e.g. 8"], ["cancers", "Skin cancers so far", "e.g. 2"], ["vitd", "Vitamin D level (nmol/L)", "e.g. 30"]], [["burn", "Severe blistering sunburn on minimal exposure"], ["freck", "Freckling on sun-exposed skin before age 2"], ["eye", "Photophobia or eye surface changes"], ["neuro", "Hearing loss, ataxia or developmental regression"], ["prot", "Full UV protection already in place"], ["smoke", "Smoker or exposed to smoke"]], (v, g) => {
        const a = v("age"), c = v("cancers"), d = v("vitd"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(c) || c < 0 || c > 500 || !n(d) || d < 0 || d > 400) return null;
        if (g("burn") || g("freck")) L.push("Early sun sensitivity or freckling before age 2: confirm with DNA repair testing or a gene panel.");
        L.push(c > 0 ? c + " skin cancer(s) by age " + a + ": examine skin and eyes every 3 months and excise any new lesion promptly." : "No cancers yet: 6-monthly skin and eye examination, moving to 3-monthly once any lesion appears.");
        L.push(g("prot") ? "Protection in place — keep checking clothing, face shield, window film and school arrangements." : "Start full protection now: UV-protective clothing, wide-brim hat, face shield, sunglasses, UV window film, high-factor broad-spectrum sunscreen.");
        if (d < 50) L.push("Vitamin D " + d + " nmol/L is low, as expected with sun avoidance: supplement with cholecalciferol.");
        if (g("eye")) L.push("Ocular involvement: ophthalmology review for corneal and lid disease.");
        if (g("neuro")) L.push("Neurological features: audiometry, neurology review, developmental support.");
        if (g("smoke")) L.push("Stop smoking and avoid smoke — internal cancer risk is higher.");
        L.push("Offer genetic counselling and testing for siblings.");
        return L;
      });
    },
    wscalc(el, U) {
      build(el, U, "Waardenburg syndrome", [["w", "W index (if measured; 0 if not)", "e.g. 2.1"]], [["deaf", "Congenital sensorineural hearing loss"], ["iris", "Heterochromia or brilliant blue irides"], ["hair", "White forelock or early greying"], ["canth", "Widely spaced inner canthi (dystopia canthorum)"], ["rel", "Affected first-degree relative"], ["bowel", "Constipation, delayed meconium or Hirschsprung disease"], ["limb", "Upper limb contracture or hypoplasia"]], (v, g) => {
        const w = v("w"), L = [];
        if (!n(w) || w < 0 || w > 5) return null;
        const maj = ["deaf", "iris", "hair", "canth", "rel"].filter(x => g(x)).length;
        L.push(maj >= 2 ? "Meets the clinical criteria (" + maj + " major features)." : maj === 1 ? "One major feature: look for minor features (broad nasal root, synophrys, depigmented patches)." : "Criteria not met.");
        if (w > 1.95) L.push("W index " + w + " is above 1.95, supporting dystopia canthorum.");
        if (g("bowel")) L.push("Bowel involvement: type 4 (Waardenburg–Shah) — assess for Hirschsprung disease with contrast enema or rectal biopsy, urgently if enterocolitis is possible.");
        else if (g("limb")) L.push("Limb involvement: type 3 (Klein–Waardenburg).");
        else L.push(g("canth") || w > 1.95 ? "Dystopia canthorum present: type 1 (PAX3)." : "No dystopia canthorum: type 2 (often MITF) — hearing loss is commoner in this type.");
        if (g("deaf")) L.push("Arrange full audiometry, hearing aids early and cochlear implant assessment for severe or profound loss, with speech therapy.");
        else L.push("Even without obvious deafness, arrange formal audiometry — screening alone can miss mild loss.");
        L.push("Genetic counselling: 50% risk for each child in the dominant forms.");
        return L;
      });
    },
    nscalc(el, U) {
      build(el, U, "Naevus sebaceus", [["age", "Age (years)", "e.g. 4"], ["mm", "Lesion size (mm)", "e.g. 30"]], [["typ", "Yellow-orange hairless plaque on scalp or face"], ["nod", "New nodule, ulceration or bleeding"], ["lin", "Linear or extensive, following Blaschko lines"], ["cent", "Centrofacial"], ["seiz", "Seizures or developmental delay"], ["cosm", "Family want it removed for appearance"]], (v, g) => {
        const a = v("age"), s = v("mm"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(s) || s < 1 || s > 500) return null;
        if (g("nod")) { L.push("Nodule, ulceration or bleeding: excision biopsy — trichoblastoma is commonest but basal cell carcinoma must be excluded."); return L; }
        if (g("typ")) L.push("Typical naevus sebaceus (" + s + " mm at age " + a + "): benign, modern series show basal cell carcinoma in under 1%, so routine prophylactic excision is not needed.");
        L.push(a < 10 ? "Reassure, photograph and review yearly; expect thickening at puberty." : "Post-pubertal: examine for nodules at each review.");
        if (g("lin") || g("cent") || g("seiz")) L.push("Extensive, linear or centrofacial lesion: assess development, eyes and skeleton, check phosphate (FGF23-mediated rickets) and consider brain imaging — epidermal naevus syndrome.");
        if (g("cosm")) L.push("Cosmetic removal: full-thickness excision, often staged for large scalp lesions; avoid laser or shave, which recur and hide later change.");
        L.push("Hair will not regrow within the lesion.");
        return L;
      });
    },
    ktscalc(el, U) {
      build(el, U, "Klippel–Trénaunay syndrome", [["diff", "Leg length difference (cm)", "e.g. 2"], ["dd", "D-dimer (mg/L FEU)", "e.g. 1.8"], ["fib", "Fibrinogen (g/L)", "e.g. 1.8"]], [["stain", "Capillary malformation on the limb"], ["veins", "Varicose or anomalous veins"], ["over", "Soft tissue or bone overgrowth"], ["deep", "Deep veins absent or hypoplastic on duplex"], ["ves", "Leaking or bleeding lymphatic vesicles"], ["surg", "Surgery planned"]], (v, g) => {
        const d = v("diff"), dd = v("dd"), f = v("fib"), L = [];
        if (!n(d) || d < 0 || d > 30 || !n(dd) || dd < 0 || dd > 100 || !n(f) || f <= 0 || f > 12) return null;
        const tri = ["stain", "veins", "over"].filter(x => g(x)).length;
        L.push(tri === 3 ? "Complete triad: Klippel–Trénaunay syndrome." : "Incomplete triad (" + tri + " of 3): confirm with duplex and MRI, and exclude fast-flow Parkes Weber syndrome.");
        L.push(d >= 2 ? "Leg length difference " + d + " cm: shoe raise now and orthopaedic review for possible epiphysiodesis." : "Leg length difference " + d + " cm: measure yearly through growth.");
        if (dd > 0.5 && f < 2) L.push("Raised D-dimer with low fibrinogen: localised intravascular coagulopathy — discuss low molecular weight heparin, especially before any procedure.");
        else if (dd > 0.5) L.push("Raised D-dimer (" + dd + "): check fibrinogen and assess for thrombosis.");
        L.push(g("deep") ? "Deep veins absent or hypoplastic: do NOT strip or ablate the superficial/marginal veins, and fit compression cautiously with specialist advice." : "Fit graduated compression garments, elevate the limb and keep the skin well cared for.");
        if (g("ves")) L.push("Lymphatic vesicles: sclerotherapy or laser; treat bleeding and infection promptly.");
        if (g("surg")) L.push("Before surgery: tourniquet to reduce bleeding, anticoagulation plan, and consider an inferior vena cava filter in selected cases.");
        return L;
      });
    },
    proscalc(el, U) {
      build(el, U, "PIK3CA-related overgrowth", [["age", "Age (years)", "e.g. 5"], ["regions", "Number of body regions affected", "e.g. 2"]], [["asym", "Asymmetric overgrowth from birth"], ["fat", "Truncal lipomatous masses"], ["vasc", "Vascular malformation"], ["macro", "Macrocephaly with cutis marmorata"], ["dig", "Macrodactyly"], ["blood", "Blood genetic test already negative"], ["scol", "Scoliosis or spinal anomaly"]], (v, g) => {
        const a = v("age"), r = v("regions"), L = [];
        if (!n(a) || a < 0 || a > 90 || !n(r) || r < 0 || r > 20) return null;
        if (!g("asym")) L.push("Without asymmetric congenital overgrowth, consider other overgrowth syndromes (Beckwith–Wiedemann, Proteus, neurofibromatosis type 1).");
        if (g("blood")) L.push("A negative blood test is expected: the variant is mosaic — sequence DNA from affected tissue deeply.");
        else L.push("Arrange deep sequencing of affected tissue, not blood.");
        if (g("fat") && g("vasc")) L.push("Truncal fatty masses with vascular malformation and skeletal change: CLOVES phenotype — consider abdominal ultrasound tumour screening in early childhood.");
        if (g("macro")) L.push("Macrocephaly with cutis marmorata: MCAP phenotype — brain MRI, watch for hydrocephalus and cerebellar tonsillar herniation, monitor development and seizures.");
        if (g("dig")) L.push("Macrodactyly: orthopaedic and hand surgery planning, function first.");
        if (g("scol")) L.push("Spinal involvement: scoliosis surveillance and orthopaedic review.");
        L.push(r >= 2 ? "Multiple regions (" + r + "): multidisciplinary care; consider sirolimus, or alpelisib where available (from about age 2)." : "Localised disease: targeted surgery and sclerotherapy may be enough.");
        L.push("Not inherited — recurrence risk for siblings is low; offer counselling.");
        return L;
      });
    }
  });
})();
