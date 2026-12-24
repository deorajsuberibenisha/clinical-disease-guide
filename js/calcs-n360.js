/* N-360 calculators: onychocalc, follicalc, vasclesioncalc, pucalc, corynecalc. Sources on each page (HSE onychomycosis guideline, StatPearls/MSD folliculitis, PG/cherry angioma reviews, DermNet papular urticaria, erythrasma review). */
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
    onychocalc(el, U) {
      build(el, U, "Onychomycosis plan", [["pct", "Nail plate involved (%)", "e.g. 40"], ["nails", "Number of nails affected", "e.g. 2"]], [["conf", "Mycology confirmed (microscopy/culture/PCR)"], ["finger", "Fingernails (not toenails)"], ["matrix", "Matrix/lunula involved"], ["liver", "Liver disease or abnormal LFT"], ["dm", "Diabetes or peripheral vascular disease"], ["band", "Pigmented longitudinal band"]], (v, g) => {
        const p = v("pct"), k = v("nails"), L = [];
        if (!n(p) || p < 0 || p > 100 || !n(k) || k < 0 || k > 20) return null;
        if (g("band")) L.push("Pigmented band: exclude subungual melanoma — dermatology/biopsy.");
        if (!g("conf")) { L.push("Not confirmed: send clippings for microscopy and culture (or PCR) before oral treatment — many dystrophic nails are not fungal."); return L; }
        const topical = p < 50 && !g("matrix") && k <= 3;
        if (topical) L.push("Mild (< 50%, matrix spared, ≤ 3 nails): topical amorolfine 5% weekly for " + (g("finger") ? "6" : "9–12") + " months (or efinaconazole).");
        else if (g("liver")) L.push("Oral indicated but liver disease: avoid terbinafine; specialist — topical/itraconazole with caution.");
        else L.push("Oral terbinafine 250 mg daily for " + (g("finger") ? "6" : "12") + " weeks after baseline LFT; itraconazole pulses if unsuitable.");
        if (g("dm")) L.push("Diabetes/PVD: treatment worthwhile to reduce cellulitis/ulcer risk; foot care review.");
        L.push("Treat tinea pedis; nail clears slowly (9–12 months for toenails).");
        return L;
      });
    },
    follicalc(el, U) {
      build(el, U, "Folliculitis type", [["days", "Duration (days)", "e.g. 10"]], [["tub", "Hot tub/pool/hot spring 1–2 days before"], ["itch", "Very itchy uniform papules on trunk/shoulders"], ["abx", "Long-term antibiotic (e.g. for acne)"], ["hiv", "HIV or immunosuppressed"], ["boil", "Painful nodule or fluctuant boil"], ["recur", "Recurrent episodes"], ["shave", "Shaving area (beard/legs)"]], (v, g) => {
        const d = v("days"), L = [];
        if (!n(d) || d < 0 || d > 3650) return null;
        if (g("boil")) L.push("Furuncle: incision and drainage if fluctuant; oral anti-staphylococcal antibiotic if cellulitis/systemic.");
        if (g("tub")) L.push("Hot tub (Pseudomonas) folliculitis: self-limiting in days; disinfect water source.");
        if (g("itch")) L.push("Malassezia folliculitis likely: KOH; topical azole/selenium wash, oral fluconazole if extensive.");
        if (g("abx")) L.push("Gram-negative folliculitis possible: culture; stop antibiotic, specialist.");
        if (g("hiv")) L.push("Immunosuppressed: biopsy (eosinophilic folliculitis) — optimise ART; HIV test if status unknown.");
        if (g("shave")) L.push("Shaving: stop/change technique (pseudofolliculitis).");
        if (g("recur")) L.push("Recurrent: swab, check glucose; staphylococcal decolonisation (nasal mupirocin, antiseptic washes).");
        if (!g("tub") && !g("itch") && !g("abx") && !g("hiv")) L.push("Likely staphylococcal: topical mupirocin/clindamycin 7–10 days" + (d > 14 ? "; not settling — swab and review." : "."));
        return L;
      });
    },
    vasclesioncalc(el, U) {
      build(el, U, "Vascular skin lesion", [["age", "Age (years)", "e.g. 30"], ["n", "Number of similar lesions", "e.g. 1"]], [["fast", "Grew over days–weeks"], ["bleed", "Bleeds easily"], ["blanch", "Central dot with radiating vessels that blanch"], ["lip", "Blue compressible papule on lip/ear"], ["preg", "Pregnant"], ["hiv", "HIV/immunosuppressed or purple plaques"]], (v, g) => {
        const a = v("age"), k = v("n"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(k) || k < 1 || k > 500) return null;
        if (g("hiv")) L.push("Immunosuppressed/purple lesions: biopsy (Kaposi sarcoma, bacillary angiomatosis).");
        if (g("fast") || g("bleed")) L.push("Pyogenic granuloma likely: shave + curettage + cautery (or excision); send for histology to exclude amelanotic melanoma" + (g("preg") ? "; in pregnancy may regress postpartum." : "."));
        if (g("blanch")) L.push(k > 5 && a >= 16 && !g("preg") ? k + " spider naevi in adult: check LFT and for chronic liver disease." : "Spider naevus: common in children/pregnancy; reassure; laser if wanted.");
        if (g("lip")) L.push("Venous lake: benign; treat only if bothersome; biopsy if not compressible or changing.");
        if (L.length === 0) L.push(a >= 30 ? "Small red domed papules: cherry angiomas — benign, treat only if bleeding/cosmetic." : "Describe growth, bleeding and blanching to classify; biopsy if uncertain.");
        return L;
      });
    },
    pucalc(el, U) {
      build(el, U, "Itchy papules in child", [["age", "Age (years)", "e.g. 5"]], [["punct", "Grouped papules with central punctum on exposed skin"], ["fam", "Family members also itchy"], ["burrow", "Burrows or finger-web lesions"], ["pets", "Pets or bedbug/flea exposure"], ["crust", "Golden crusts or weeping"], ["fever", "Fever or vesicles in all stages"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 18) return null;
        if (g("fever")) L.push("Fever with vesicles in different stages: consider chickenpox.");
        if (g("burrow") || g("fam")) L.push("Burrows/family itch: scabies — treat whole household.");
        if (g("punct") && !g("burrow")) L.push("Papular urticaria likely: oral antihistamine, short mild-moderate topical steroid; child usually outgrows over months–years.");
        if (g("pets")) L.push("Treat pets for fleas, wash bedding, inspect for bedbugs; repellent (lowest effective concentration) and nets.");
        if (g("crust")) L.push("Secondary impetigo: topical mupirocin (oral antibiotic if extensive).");
        if (L.length === 0) L.push("Clinical review: distribution, burrows, family symptoms and exposures guide diagnosis.");
        return L;
      });
    },
    corynecalc(el, U) {
      build(el, U, "Fold/foot bacterial infection", [["wks", "Duration (weeks)", "e.g. 6"]], [["patch", "Brown-red patch in groin/axilla/toe web"], ["wood", "Coral-red on Wood's lamp"], ["af", "Failed antifungal cream"], ["pits", "Small craters on soles with foot odour"], ["hair", "Yellow beads on axillary hair"], ["ext", "Extensive or recurrent"]], (v, g) => {
        const w = v("wks"), L = [];
        if (!n(w) || w < 0 || w > 520) return null;
        if (g("patch") && (g("wood") || g("af"))) L.push("Erythrasma: topical erythromycin/clindamycin/fusidic acid/mupirocin 2 weeks" + (g("ext") ? "; extensive — clarithromycin 1 g single dose." : "."));
        else if (g("patch")) L.push("Fold patch: Wood's lamp (coral red = erythrasma); scrape for fungus/candida.");
        if (g("pits")) L.push("Pitted keratolysis: topical erythromycin/clindamycin + aluminium chloride for sweating; cotton socks, alternate shoes.");
        if (g("hair")) L.push("Trichomycosis: shave axillary hair, antibacterial wash/topical antibiotic, control sweating.");
        if (g("ext")) L.push("Recurrent: keep dry, weight management, treat hyperhidrosis; check glucose.");
        if (L.length === 0) L.push("Enter clinical features to classify.");
        return L;
      });
    }
  });
})();
