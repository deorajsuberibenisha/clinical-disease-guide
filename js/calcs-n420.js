/* N-420 calculators: tarcalc, blcalc2, pancalc, preicalc, tnpcalc */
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
    tarcalc(el, U) {
      build(el, U, "Tarsal coalition", [["age", "Age (years)", "e.g. 13"], ["facet", "Talocalcaneal posterior facet involvement (%; 0 if calcaneonavicular)", "e.g. 30"]], [["rigid", "Arch fails to form on tiptoe"], ["sprain", "Recurrent ankle sprains"], ["cast", "Failed 4–6 week cast/orthoses"], ["oa", "Degenerative change on CT"], ["valgus", "Severe hindfoot valgus"]], (v, g) => {
        const a = v("age"), f = v("facet"), L = [];
        if (!n(a) || a < 1 || a > 80 || !n(f) || f < 0 || f > 100) return null;
        if (g("rigid") || g("sprain")) L.push("Suspect coalition: oblique + lateral X-rays, CT both feet.");
        if (!g("cast")) { L.push("First: activity modification, orthoses, NSAID, then below-knee walking cast 4–6 weeks."); return L; }
        if (g("oa")) L.push("Degenerative change: arthrodesis (subtalar/triple) rather than resection.");
        else if (f > 50) L.push("Large talocalcaneal coalition (" + f + "%): resection less reliable — consider realignment osteotomy/arthrodesis.");
        else L.push("Failed conservative care: coalition resection with fat/muscle interposition.");
        if (g("valgus")) L.push("Severe valgus: add calcaneal lengthening/realignment.");
        return L;
      });
    },
    blcalc2(el, U) {
      build(el, U, "Blount disease / bow legs", [["age", "Age (years)", "e.g. 2.5"], ["mda", "Metaphyseal-diaphyseal angle (degrees)", "e.g. 14"]], [["asym", "Asymmetric or unilateral"], ["thrust", "Lateral thrust when walking"], ["ricket", "Abnormal Ca/PO4/ALP or low vitamin D"], ["stage3", "Langenskiöld stage ≥ 3"], ["brace", "Failed bracing"], ["obese", "Obesity"]], (v, g) => {
        const a = v("age"), m = v("mda"), L = [];
        if (!n(a) || a < 0.5 || a > 20 || !n(m) || m < 0 || m > 60) return null;
        if (g("ricket")) L.push("Biochemical rickets: treat vitamin D/calcium first; re-evaluate.");
        if (m < 10 && !g("asym") && !g("thrust")) L.push("MDA " + m + "°: physiological bowing likely — reassure, review in 6 months.");
        else if (m <= 16 && !g("stage3")) L.push("MDA " + m + "°: indeterminate — repeat X-ray in 3–6 months.");
        else {
          L.push("MDA " + m + "°" + (g("stage3") ? ", stage ≥ 3" : "") + ": Blount disease likely — paediatric orthopaedics.");
          if (a < 3 && !g("stage3") && !g("brace")) L.push("Young, early stage: KAFO brace (up to 1 year).");
          else if (a < 14 && !g("stage3")) L.push("Guided growth (hemiepiphysiodesis).");
          else L.push("Advanced stage or near maturity: tibial osteotomy ± bar resection.");
        }
        if (g("obese")) L.push("Weight management.");
        return L;
      });
    },
    pancalc(el, U) {
      build(el, U, "Panner disease vs capitellar OCD", [["age", "Age (years)", "e.g. 8"]], [["whole", "Whole capitellum fragmented on X-ray"], ["focal", "Focal lesion/crater"], ["lock", "Locking/catching"], ["loose", "Loose body on imaging"], ["fever", "Fever/hot joint"]], (v, g) => {
        const a = v("age"), L = [];
        if (!n(a) || a < 1 || a > 60) return null;
        if (g("fever")) { L.push("Fever/hot joint: exclude septic arthritis urgently."); return L; }
        if (g("lock") || g("loose")) L.push("Mechanical symptoms/loose body: OCD likely — MRI, orthopaedic referral.");
        else if (a < 10 && (g("whole") || !g("focal"))) L.push("Age " + a + ": Panner disease likely — rest from throwing/arm loading, analgesia; heals over months.");
        else if (a >= 10 || g("focal")) L.push("Age ≥ 10 or focal lesion: capitellar OCD likely — MRI for stability, orthopaedics.");
        L.push("Review with X-ray every ~3 months until healed.");
        return L;
      });
    },
    preicalc(el, U) {
      build(el, U, "Preiser disease", [["stage", "Herbert–Lanzetta stage (1–4)", "e.g. 2"]], [["diffuse", "Diffuse necrosis on MRI (Kalainov 1)"], ["steroid", "On corticosteroids"], ["frac", "History of scaphoid fracture"], ["castfail", "Failed immobilisation"]], (v, g) => {
        const s = v("stage"), L = [];
        if (!n(s) || s < 1 || s > 4 || s !== Math.round(s)) return null;
        if (g("frac")) L.push("Prior fracture: post-traumatic AVN/non-union rather than Preiser — CT, hand surgery.");
        if (s === 1) L.push("Stage 1 (MRI change only): cast 6–12 weeks, NSAID, repeat MRI.");
        else if (s === 2) L.push(g("castfail") ? "Stage 2 failing: drilling or vascularised bone graft." : "Stage 2: immobilisation trial; consider revascularisation if not improving.");
        else if (s === 3) L.push("Stage 3 (fragmentation): vascularised graft or excision with partial fusion — hand surgery.");
        else L.push("Stage 4 (collapse/arthritis): proximal row carpectomy, four-corner fusion or wrist arthrodesis.");
        if (g("diffuse")) L.push("Diffuse necrosis: poorer prognosis — early specialist input.");
        if (g("steroid")) L.push("Review/taper steroids; screen other joints for osteonecrosis.");
        return L;
      });
    },
    tnpcalc(el, U) {
      build(el, U, "Tinea nigra / acral pigment", [["mm", "Lesion size (mm)", "e.g. 15"], ["age", "Age (years)", "e.g. 14"]], [["koh", "KOH shows pigmented hyphae"], ["scrape", "Pigment reduces on scraping"], ["prp", "Parallel ridge pattern on dermoscopy"], ["change", "Irregular/changing/bleeding"], ["hair", "Nodules on hair shafts"]], (v, g) => {
        const s = v("mm"), a = v("age"), L = [];
        if (!n(s) || s <= 0 || s > 300 || !n(a) || a < 0 || a > 110) return null;
        if (g("hair")) L.push("Hair-shaft nodules: piedra — cut/shave hair, azole shampoo/cream; KOH hair microscopy.");
        if (g("prp") || g("change")) { L.push("Melanoma warning features: urgent dermatology/biopsy."); return L; }
        if (g("koh")) L.push("KOH positive: tinea nigra — topical azole (e.g. clotrimazole) twice daily 2–4 weeks.");
        else if (g("scrape")) L.push("Pigment scrapes off: send KOH/culture; likely tinea nigra or staining.");
        else L.push("KOH negative/not done: do KOH; if negative, dermatology review" + (a >= 30 || s >= 6 ? " (adult or ≥ 6 mm — lower threshold to biopsy)." : "."));
        return L;
      });
    }
  });
})();
