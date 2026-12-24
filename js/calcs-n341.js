/* N-341 calculators: nailpsocalc, brittlecalc, pincercalc, ynscalc, nlpcalc. Sources on each page (JAAD/GRAPPA nail psoriasis, brittle nail reviews, pincer nail reviews, YNS Orphanet review, nail LP consensus). */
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
    nailpsocalc(el, U) {
      build(el, U, "Nail psoriasis treatment tier tool", [["nails", "Number of nails affected", "e.g. 2"]], [["matrix", "Matrix signs (pitting, leukonychia, crumbling)"], ["bed", "Bed signs (onycholysis, oil drop, hyperkeratosis)"], ["joint", "Joint pain/swelling, dactylitis, enthesitis"], ["skin", "Moderate–severe skin psoriasis"], ["fungus", "Fungal clipping positive or not done"]], (v, g) => {
        const k = v("nails"), L = [];
        if (!n(k) || k < 0 || k > 20) return null;
        if (k === 0) { L.push("No nails affected: monitor; screen for PsA symptoms."); return L; }
        if (g("fungus")) L.push("Confirm/treat onychomycosis (clipping PAS/culture) before or alongside psoriasis treatment.");
        if (g("joint") || g("skin") || k > 3) L.push("Systemic therapy indicated (" + [k > 3 ? k + " nails" : "", g("joint") ? "PsA features" : "", g("skin") ? "skin disease" : ""].filter(Boolean).join(", ") + "): methotrexate/ciclosporin/acitretin or biologic; rheumatology if joints.");
        else {
          if (g("matrix")) L.push("Few-nail matrix disease: intralesional triamcinolone.");
          if (g("bed")) L.push("Few-nail bed disease: topical steroid ± calcipotriol (under occlusion), 4–6 months.");
          if (!g("matrix") && !g("bed")) L.push("Few-nail disease: topical steroid ± calcipotriol; nail care.");
        }
        L.push("Keep nails short, avoid trauma; review with NAPSI in 3–6 months.");
        return L;
      });
    },
    brittlecalc(el, U) {
      build(el, U, "Brittle nail tool", [["wash", "Hand washes / wet tasks per day", "e.g. 10"]], [["fatigue", "Fatigue, pallor, heavy periods"], ["cold", "Cold intolerance, weight gain"], ["pits", "Pits, onycholysis, psoriasis"], ["ptery", "Thinning, ridging, pterygium"], ["thick", "Thick yellow crumbly nails"], ["biotin", "Taking biotin"]], (v, g) => {
        const w = v("wash"), L = [];
        if (!n(w) || w < 0 || w > 200) return null;
        if (g("ptery")) L.push("Thinning/ridging/pterygium: possible nail lichen planus — urgent dermatology.");
        if (g("pits")) L.push("Psoriatic features: see nail psoriasis.");
        if (g("thick")) L.push("Thick yellow nails: clipping for fungus.");
        if (g("fatigue")) L.push("Check FBC and ferritin.");
        if (g("cold")) L.push("Check TSH.");
        if (g("biotin")) L.push("Biotin: weak evidence; stop 2–3 days before thyroid/troponin tests (assay interference).");
        L.push(w >= 8 ? "High wet exposure (" + w + "/day): gloves (cotton under rubber), moisturise after each wash." : "Moisturise nails/cuticles daily; keep short; avoid acetone.");
        return L;
      });
    },
    pincercalc(el, U) {
      build(el, U, "Pincer nail plan tool", [["pain", "Pain score (0–10)", "e.g. 5"]], [["dm", "Diabetes"], ["pulses", "Weak/absent foot pulses"], ["fungus", "Thick, discoloured (possible fungus)"], ["lump", "Hard lump under nail"], ["infect", "Redness, pus at nail fold"], ["bb", "Taking beta-blocker"], ["failed", "Brace/thinning already failed"]], (v, g) => {
        const p = v("pain"), L = [];
        if (!n(p) || p < 0 || p > 10) return null;
        if (g("infect")) L.push("Paronychia: antibiotics; drain if pus.");
        if (g("lump")) L.push("Lump under nail: X-ray for subungual exostosis.");
        if (g("fungus")) L.push("Clipping for onychomycosis; treat if positive.");
        if (g("bb")) L.push("Beta-blocker may contribute: discuss alternative if appropriate.");
        if (g("dm") || g("pulses")) L.push("Diabetes/poor pulses: podiatry and ABPI before any surgery.");
        L.push(g("failed") && p >= 4 && !g("pulses") ? "Refer for partial matrixectomy/nail-bed reconstruction." : "Podiatry: thinning, brace, urea; roomy shoes.");
        return L;
      });
    },
    ynscalc(el, U) {
      build(el, U, "Yellow nail syndrome criteria tool", [["age", "Age (years)", "e.g. 55"]], [["nails", "Yellow, thick, slow-growing, overcurved nails"], ["lymph", "Lymphoedema"], ["eff", "Pleural effusion"], ["bronch", "Bronchiectasis / chronic cough"], ["sinus", "Chronic sinusitis"], ["fungus", "Fungal test positive"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 0 || a > 120) return null;
        if (!g("nails")) { L.push("Characteristic nail changes required for YNS."); return L; }
        const other = [g("lymph"), g("eff"), g("bronch")].filter(Boolean).length;
        L.push(other >= 1 ? "Meets YNS (nails + " + other + " of lymphoedema/lung features)" + (g("sinus") ? "; sinusitis supports." : ".") : "Nails only: not yet YNS — consider onychomycosis, psoriasis; watch for other features.");
        if (g("fungus")) L.push("Treat fungus; may coexist.");
        if (g("eff")) L.push("Pleural tap: protein/LDH, triglycerides, cytology, TB tests.");
        if (other >= 1 && a >= 50) L.push("Screen for associated malignancy.");
        if (other >= 1) L.push("Compression for lymphoedema; airway clearance; vitamin E trial for nails.");
        return L;
      });
    },
    nlpcalc(el, U) {
      build(el, U, "Nail lichen planus urgency tool", [["nails", "Number of nails affected", "e.g. 3"], ["age", "Age (years)", "e.g. 50"]], [["thin", "Thinning, longitudinal ridging, splitting"], ["ptery", "Dorsal pterygium / nail loss"], ["trachy", "Rough sandpaper nails (trachyonychia)"], ["oral", "Oral/skin/genital lichen planus"], ["biopsy", "Biopsy-confirmed"]], (v, g) => {
        const k = v("nails"), a = v("age"), L = [];
        if (!n(k) || k < 0 || k > 20 || !n(a) || a < 0 || a > 120) return null;
        if (g("trachy") && a < 16 && !g("ptery")) { L.push("Childhood trachyonychia: often resolves — observe; dermatology if progressive."); return L; }
        if (!g("thin") && !g("ptery")) { L.push("Features not typical of nail LP."); return L; }
        L.push(g("ptery") ? "Pterygium/scarring present: urgent dermatology — prevent further loss." : "Probable nail LP" + (g("oral") ? " (LP elsewhere supports)" : "") + ": " + (g("biopsy") ? "confirmed." : "nail matrix biopsy."));
        L.push(k > 3 ? "Many nails (" + k + "): IM triamcinolone; oral retinoid second line." : "Few nails: intralesional triamcinolone monthly.");
        L.push("Check hepatitis C.");
        return L;
      });
    }
  });
})();
