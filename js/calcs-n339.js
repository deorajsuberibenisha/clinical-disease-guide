/* N-339 calculators: halocalc, sebhypcalc, ppplcalc, carpcalc, ppigcalc. Sources on each page (DermNet/PCDS halo naevus, SH review, StatPearls PPP, CRP reviews, PP systematic review). */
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
    halocalc(el, U) {
      build(el, U, "Halo naevus risk tool", [["age", "Age (years)", "e.g. 14"]], [["multi", "Multiple halo naevi"], ["vit", "Vitiligo (personal or family)"], ["asym", "Central lesion irregular, asymmetric, multicolour"], ["offc", "Halo irregular or off-centre"], ["new", "New lesion (not a known mole)"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        const flags = [g("asym") ? "atypical central lesion" : "", g("offc") ? "irregular halo" : "", a >= 40 && g("new") ? "new lesion age ≥ 40" : "", a >= 40 && !g("multi") ? "solitary in adult" : ""].filter(Boolean);
        if (flags.length) L.push("Melanoma concern (" + flags.join(", ") + "): dermoscopy and excision biopsy.");
        else L.push("Typical halo naevus: reassure — central mole may fade over years; sunscreen on pale halo.");
        if (g("vit") || g("multi")) L.push("Examine for vitiligo; counsel about association.");
        return L;
      });
    },
    sebhypcalc(el, U) {
      build(el, U, "Sebaceous lesion tool", [["age", "Age (years)", "e.g. 55"], ["count", "Number of lesions", "e.g. 6"]], [["umbil", "Yellow, central dimple/pore"], ["pearly", "Pearly, telangiectasia, ulceration or bleeding"], ["immuno", "Transplant / ciclosporin"], ["adenoma", "Biopsy showed sebaceous adenoma/sebaceoma/carcinoma"], ["crc", "Personal/family colorectal or endometrial cancer"]], (v, g) => {
        const a = v("age"), c = v("count"), L = [];
        if (!n(a) || a < 0 || a > 120 || !n(c) || c < 0 || c > 500) return null;
        if (g("pearly")) L.push("Pearly/ulcerated: biopsy to exclude basal cell carcinoma.");
        if (g("adenoma") && (a < 50 || c > 1 || g("crc"))) L.push("Sebaceous neoplasm with risk features: assess for Muir-Torre (Lynch) — MMR immunohistochemistry, colonoscopy, genetics.");
        if (g("umbil") && !g("pearly")) L.push("Typical sebaceous hyperplasia (" + c + "): benign — reassure; electrodesiccation/laser/low-dose isotretinoin if cosmetic concern.");
        if (g("immuno")) L.push("Transplant patient: common ciclosporin effect; continue yearly skin cancer checks.");
        if (!L.length) L.push("Not typical: dermoscopy ± biopsy.");
        return L;
      });
    },
    ppplcalc(el, U) {
      build(el, U, "Penile papules tool", [["age", "Age (years)", "e.g. 22"]], [["rows", "Uniform 1–2 mm papules in rows around corona"], ["scatter", "Irregular, scattered, cauliflower or on shaft"], ["umbil", "Umbilicated pearly papules"], ["risk", "New sexual partner / unprotected sex"], ["distress", "Persistent distress / repeated checking"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("scatter")) L.push("Scattered/irregular: genital warts likely — treat and offer STI screen.");
        if (g("umbil")) L.push("Umbilicated: molluscum contagiosum.");
        if (g("rows") && !g("scatter") && !g("umbil")) L.push("Pearly penile papules: normal variant, not an STI — reassure; avoid wart treatments.");
        if (g("risk")) L.push("Offer STI testing based on sexual risk.");
        if (g("distress")) L.push("Persistent distress: consider body dysmorphic disorder/health anxiety; laser referral only after counselling.");
        if (!L.length) L.push("Describe pattern: examine with dermoscopy.");
        return L;
      });
    },
    carpcalc(el, U) {
      build(el, U, "CARP criteria tool", [["age", "Age (years)", "e.g. 19"]], [["retic", "Scaly brown macules/patches, reticulated peripherally"], ["site", "Upper trunk and neck"], ["koh", "KOH/fungal test negative"], ["antif", "No response to antifungals"], ["minoc", "Good response to minocycline/doxycycline"], ["alcohol", "Wipes off with alcohol swab"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (g("alcohol")) { L.push("Removed by alcohol: terra firma-forme dermatosis — washing/alcohol swabs."); return L; }
        const pts = ["retic", "site", "koh", "antif", "minoc"].filter(g).length;
        L.push("Davis-style criteria " + pts + "/5: " + (pts >= 4 ? "CARP confirmed/likely." : pts >= 2 ? "possible CARP — check KOH and trial tetracycline." : "unlikely."));
        if (pts >= 2) L.push((a < 12 ? "Under 12: azithromycin instead of tetracycline." : "Minocycline 100 mg daily or doxycycline for ~6 weeks.") + " Relapse ~20%; check HbA1c/weight.");
        return L;
      });
    },
    ppigcalc(el, U) {
      build(el, U, "Prurigo pigmentosa tool", [["ket", "Blood ketones (mmol/L; 0 if not tested)", "e.g. 1.2"], ["glu", "Blood glucose (mmol/L; 0 if not tested)", "e.g. 5.5"]], [["diet", "Ketogenic/low-carb diet or fasting"], ["t1", "Type 1 diabetes"], ["bari", "Recent bariatric surgery"], ["vomit", "Vomiting, abdominal pain, breathless"], ["preg", "Pregnant"]], (v, g) => {
        const k = v("ket"), gl = v("glu"), L = [];
        if (!n(k) || k < 0 || k > 15 || !n(gl) || gl < 0 || gl > 60) return null;
        if ((g("t1") || gl >= 11) && (k >= 3 || g("vomit"))) { L.push("Possible DKA: check venous gas now — emergency management."); return L; }
        if (k === 0) L.push("Test blood or urine ketones and glucose.");
        const ketosis = k >= 0.6 || g("diet") || g("bari");
        L.push(ketosis ? "Ketosis-associated prurigo pigmentosa likely: add carbohydrate to stop ketosis." : "No ketosis trigger identified: biopsy to confirm; consider CARP or other.");
        L.push(g("preg") ? "Pregnant: avoid tetracyclines — dermatology for alternatives." : "Doxycycline 100 mg twice daily or minocycline 4–8 weeks; dapsone second line (G6PD).");
        return L;
      });
    }
  });
})();
