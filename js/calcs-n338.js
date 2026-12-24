/* N-338 calculators: beckercalc, pmhcalc, lppcalc, dpnigracalc, lstriatuscalc. Sources on each page (Becker naevus reviews, PMH reviews, LPP studies, DPN AAFP/JDD, lichen striatus reviews). */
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
    beckercalc(el, U) {
      build(el, U, "Becker naevus assessment tool", [["age", "Age (years)", "e.g. 16"], ["size", "Largest diameter (cm)", "e.g. 12"]], [["hair", "Increased hair in patch"], ["breast", "Smaller breast/nipple on same side"], ["skel", "Scoliosis, pectus, limb or muscle asymmetry"], ["congen", "Present at birth with raised/variegated surface"], ["laser", "Wants cosmetic treatment"]], (v, g) => {
        const a = v("age"), s = v("size"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(s) || s <= 0 || s > 100) return null;
        if (g("congen")) L.push("Raised/variegated congenital lesion: consider congenital melanocytic naevus — dermatology review.");
        if (g("breast") || g("skel")) L.push("Becker naevus syndrome features: refer (breast/orthopaedic as needed); spironolactone for breast hypoplasia is specialist-only.");
        else L.push("Becker naevus (" + s + " cm): benign, no malignant risk — reassure.");
        if (g("laser")) L.push(g("hair") ? "Laser hair removal works best; pigment laser (Er:YAG/QS) variable and can worsen." : "Camouflage; pigment laser results unpredictable.");
        return L;
      });
    },
    pmhcalc(el, U) {
      build(el, U, "Trunk hypopigmentation tool", [["age", "Age (years)", "e.g. 20"]], [["scale", "Fine scale on scratching"], ["koh", "KOH scraping positive"], ["numb", "Reduced sensation"], ["red", "Red follicular fluorescence (Wood's lamp)"], ["depig", "Chalk-white depigmentation, periorificial/acral"], ["face", "Mainly face in child with eczema"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 110) return null;
        if (g("numb")) { L.push("Sensory loss: leprosy work-up."); return L; }
        if (g("koh") || g("scale")) { L.push("Tinea versicolor: topical azole/selenium sulfide."); return L; }
        if (g("depig")) { L.push("Depigmented: vitiligo pathway."); return L; }
        if (g("face")) { L.push("Pityriasis alba likely: emollients."); return L; }
        L.push("Progressive macular hypomelanosis " + (g("red") ? "likely (red fluorescence)" : "possible") + ": benzoyl peroxide 5% + clindamycin 1% with sun/NB-UVB for 8–12 weeks; relapse common.");
        return L;
      });
    },
    lppcalc(el, U) {
      build(el, U, "Lichen planus pigmentosus tool", [["months", "Duration (months)", "e.g. 10"]], [["oil", "Mustard/amla oil use"], ["dye", "Hair dye (PPD)"], ["hcv", "Hepatitis C risk or positive"], ["ffa", "Frontal hairline recession / eyebrow loss"], ["trunk", "Mainly trunk, face spared"], ["cheek", "Symmetrical brown cheeks, worse with sun/pregnancy"]], (v, g) => {
        const m = v("months"), L = [];
        if (!n(m) || m < 0 || m > 600) return null;
        if (g("cheek")) L.push("Melasma pattern: consider melasma (hydroquinone/triple cream works there, not in LPP).");
        if (g("trunk")) L.push("Trunk-predominant: consider erythema dyschromicum perstans.");
        const trig = [g("oil") ? "oils" : "", g("dye") ? "hair dye" : ""].filter(Boolean);
        if (trig.length) L.push("Stop suspected triggers: " + trig.join(", ") + (g("dye") ? "; patch test" : "") + ".");
        if (g("hcv")) L.push("Test/treat hepatitis C.");
        if (g("ffa")) L.push("Frontal fibrosing alopecia association: dermatology for scarring alopecia.");
        L.push("Strict photoprotection; topical tacrolimus 0.1%; review 3–6 months (slow response).");
        return L;
      });
    },
    dpnigracalc(el, U) {
      build(el, U, "Dermatosis papulosa nigra tool", [["count", "Approximate number of papules", "e.g. 20"], ["age", "Age (years)", "e.g. 45"]], [["sudden", "Sudden eruption over weeks"], ["systemic", "Weight loss / abdominal symptoms"], ["atyp", "One lesion growing, bleeding or irregular"], ["keloid", "Keloid tendency"], ["remove", "Wants removal"]], (v, g) => {
        const c = v("count"), a = v("age"), L = [];
        if (!n(c) || c < 0 || c > 1000 || !n(a) || a < 0 || a > 120) return null;
        if (g("sudden") && (g("systemic") || a >= 50)) L.push("Sudden eruption: consider Leser-Trélat sign — screen for internal malignancy (esp. GI).");
        if (g("atyp")) L.push("Atypical lesion: dermoscopy/biopsy.");
        L.push("Dermatosis papulosa nigra (~" + c + " lesions): benign, treatment optional.");
        if (g("remove")) L.push(g("keloid") ? "Keloid-prone: avoid or treat very superficially; test patch first." : "Light electrodesiccation, curettage, snip excision or laser; warn about pigment change; test a few lesions first.");
        return L;
      });
    },
    lstriatuscalc(el, U) {
      build(el, U, "Linear rash tool (child)", [["age", "Age (years)", "e.g. 6"], ["months", "Duration (months)", "e.g. 2"]], [["blaschko", "Linear band along Blaschko line (one limb/trunk)"], ["birth", "Present since birth/infancy"], ["warty", "Warty, persistently itchy"], ["violac", "Violaceous flat-topped papules"], ["nail", "Nail ridging/splitting on that digit"], ["itch", "Itchy"]], (v, g) => {
        const a = v("age"), m = v("months"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(m) || m < 0 || m > 600) return null;
        if (g("birth") || g("warty")) { L.push("Congenital/warty/persistent itch: consider ILVEN or epidermal naevus — dermatology."); return L; }
        if (g("violac")) { L.push("Violaceous papules: linear lichen planus — check mouth/nails; biopsy."); return L; }
        if (!g("blaschko")) { L.push("Not linear: reconsider diagnosis (eczema, psoriasis, warts)."); return L; }
        L.push("Typical lichen striatus: self-limiting — usually clears within 12 months" + (m > 12 ? " (now " + m + " months — review diagnosis)" : "") + ".");
        if (g("itch")) L.push("Itch: mild topical steroid or tacrolimus.");
        if (g("nail")) L.push("Nail involvement may take up to ~30 months to settle.");
        L.push("Warn: pale streak may persist for months.");
        return L;
      });
    }
  });
})();
