/* N-321 calculators: phylcalc, igmcalc, salivcalc, gctbcalc, hnpglcalc. Sources on each page (phyllodes reviews/NCCN, IGM consensus, Milan/ASCO salivary, GCTB reviews, PPGL genetics/SDHD consensus). */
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
    phylcalc(el, U) {
      build(el, U, "Phyllodes tool", [["size", "Lump size (cm)", "e.g. 4"], ["margin", "Excision margin (mm; 0 if not excised)", "e.g. 0"]], [["fast", "Rapid growth"], ["core", "Core biopsy done"], ["grade", "Borderline/malignant histology"], ["excised", "Already excised"]], (v, g) => {
        const s = v("size"), m = v("margin"), L = [];
        if (!n(s) || s <= 0 || s > 50 || !n(m) || m < 0 || m > 100) return null;
        if (!g("core") && (s >= 3 || g("fast"))) L.push("Fibroepithelial lump ≥ 3 cm or growing: core biopsy (not FNAC).");
        if (!g("excised")) L.push("Wide local excision aiming ≥ 1 cm margins; no axillary surgery.");
        else if (g("grade")) L.push(m < 10 ? "Borderline/malignant with close margin (" + m + " mm): re-excision and/or radiotherapy." : "Borderline/malignant, adequate margin: follow-up; CT chest if malignant.");
        else L.push(m === 0 ? "Benign, positive margin: re-excision or close observation." : "Benign excised: follow-up; RT not needed.");
        L.push("Follow-up exam + imaging 6-monthly for 2 years.");
        return L;
      });
    },
    igmcalc(el, U) {
      build(el, U, "IGM tool", [["size", "Mass size (cm)", "e.g. 4"]], [["biopsy", "Core biopsy: granulomatous lobular mastitis"], ["tbneg", "TB excluded (AFB/Xpert/culture)"], ["abscess", "Abscess"], ["coryne", "Corynebacterium / CNGM pattern"], ["preg", "Pregnant or lactating"], ["relapse", "Relapsed on steroids"], ["skin", "Sinuses/extensive skin involvement"]], (v, g) => {
        const s = v("size"), L = [];
        if (!n(s) || s <= 0 || s > 30) return null;
        if (!g("biopsy")) { L.push("Core biopsy first (exclude cancer, TB)."); return L; }
        if (!g("tbneg")) { L.push("Exclude TB before steroids (AFB, GeneXpert, culture)."); return L; }
        if (g("abscess")) L.push("Aspirate/drain abscess (US-guided).");
        if (g("coryne")) L.push("Corynebacterium: prolonged doxycycline/clarithromycin.");
        if (g("preg")) L.push("Pregnancy/lactation: observation preferred.");
        else if (g("relapse")) L.push("Steroid relapse: methotrexate (± low-dose prednisolone).");
        else if (g("skin") || s >= 5) L.push("Extensive disease: prednisolone taper or methotrexate-based therapy.");
        else L.push("Mild disease: observation ± topical/intralesional steroid.");
        L.push("Avoid early wide excision.");
        return L;
      });
    },
    salivcalc(el, U) {
      build(el, U, "Salivary tumour tool", [["age", "Age (years)", "e.g. 50"], ["size", "Size (cm)", "e.g. 2.5"]], [["sub", "Submandibular/minor gland"], ["palsy", "Facial nerve weakness"], ["pain", "Pain / rapid growth"], ["fixed", "Fixed / skin involvement"], ["nodes", "Neck nodes"], ["warthin", "Cytology: Warthin"], ["pa", "Cytology: pleomorphic adenoma"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(s) || s <= 0 || s > 20) return null;
        const red = ["palsy", "pain", "fixed", "nodes"].filter(k => g(k)).length;
        if (red) L.push("Red flags (" + red + "): suspect malignancy — MRI, FNA/core, head & neck MDT.");
        else L.push("No red flags: US + FNA/core (Milan reporting).");
        if (g("sub")) L.push("Submandibular/minor gland: higher malignancy rate.");
        if (g("pa") && !red) L.push("Pleomorphic adenoma: parotidectomy with facial nerve preservation (no enucleation).");
        if (g("warthin") && !red) L.push(a >= 75 ? "Warthin in older patient: observation acceptable." : "Warthin: excision or observation.");
        if (a < 18) L.push("Child: higher proportion malignant; specialist.");
        return L;
      });
    },
    gctbcalc(el, U) {
      build(el, U, "GCTB tool", [["age", "Age (years)", "e.g. 28"]], [["biopsy", "Biopsy-confirmed GCTB"], ["joint", "Joint surface preserved (Campanacci 1–2)"], ["fracture", "Pathological fracture"], ["axial", "Spine/sacrum/pelvis"], ["lung", "Lung metastases"], ["denos", "Denosumab already given"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 5 || a > 100) return null;
        if (!g("biopsy")) { L.push("Refer to bone sarcoma centre: MRI, CT chest, calcium/PTH, core biopsy before surgery."); return L; }
        if (a < 16) L.push("Skeletally immature: atypical — confirm diagnosis.");
        if (g("joint") && !g("fracture")) L.push("Extended curettage (burr + adjuvant + PMMA)" + (g("denos") ? " — prior denosumab raises recurrence; discuss." : "; avoid denosumab before curettage."));
        else L.push("Extensive destruction/fracture: en bloc resection/reconstruction vs denosumab (MDT).");
        if (g("axial")) L.push("Axial site: denosumab ± embolisation if resection would be morbid.");
        if (g("lung")) L.push("Lung metastases: observe; denosumab if growing.");
        L.push("Follow-up imaging (local + chest) ≥ 5 years.");
        return L;
      });
    },
    hnpglcalc(el, U) {
      build(el, U, "Head & neck paraganglioma tool", [["age", "Age (years)", "e.g. 45"], ["size", "Size (cm)", "e.g. 3"], ["growth", "Growth (mm/year)", "e.g. 1"]], [["meta", "Raised metanephrines/methoxytyramine"], ["fam", "Family history / multiple tumours"], ["cn", "Cranial nerve deficit"], ["shamblin3", "Encases carotid (Shamblin III)"]], (v, g) => {
        const a = v("age"), s = v("size"), gr = v("growth"), L = [];
        if (!n(a) || a < 1 || a > 100 || !n(s) || s <= 0 || s > 20 || !n(gr) || gr < 0 || gr > 100) return null;
        L.push("Do NOT biopsy; offer SDH/germline genetic testing.");
        if (g("meta")) L.push("Secretory: alpha-blockade before any intervention; image for other PPGL.");
        if (g("fam") || a < 40) L.push("Young/familial: likely hereditary — whole-body imaging; cascade testing.");
        const act = gr >= 2 || g("cn");
        if (!act && !g("meta")) L.push("Stable, asymptomatic: wait and scan (MRI 6–12 months).");
        else L.push(g("shamblin3") || a >= 70 ? "Growing/symptomatic, high surgical risk: radiotherapy considered." : "Growing/symptomatic: surgery at specialist centre (vascular backup) or radiotherapy.");
        return L;
      });
    }
  });
})();
