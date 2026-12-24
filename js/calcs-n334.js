/* N-334 calculators: poemscalc, radneurocalc, eahcalc, gnathocalc, caurcalc. Sources on each page (POEMS reviews, radionecrosis Cochrane/cohorts, EAH 2015 consensus/WMS, CDC gnathostoma, CDC/UKHSA C. auris). */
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
    poemscalc(el, U) {
      build(el, U, "POEMS criteria tool (Dispenzieri)", [["vegf", "Serum VEGF (pg/mL; 0 if not done)", "e.g. 1500"]], [["pn", "Polyneuropathy (demyelinating)"], ["clone", "Monoclonal plasma cell disorder (usually lambda)"], ["bone", "Sclerotic/mixed bone lesion"], ["castle", "Castleman disease"], ["organ", "Organomegaly"], ["fluid", "Oedema/effusions/ascites"], ["endo", "Endocrinopathy"], ["skin", "Skin changes (hyperpigmentation, haemangioma, whitening nails)"], ["papill", "Papilloedema"], ["plt", "Thrombocytosis/polycythaemia"]], (v, g) => {
        const ve = v("vegf"), L = [];
        if (!n(ve) || ve < 0 || ve > 100000) return null;
        const major = [g("bone"), g("castle"), ve > 1000].filter(Boolean).length;
        const minor = ["organ", "fluid", "endo", "skin", "papill", "plt"].filter(g).length;
        if (!(g("pn") && g("clone"))) { L.push("Both mandatory criteria (polyneuropathy + monoclonal plasma cell disorder) needed — do immunofixation (not SPEP alone) in atypical CIDP."); return L; }
        L.push("Mandatory met; major " + major + ", minor " + minor + ".");
        L.push(major >= 1 && minor >= 1 ? "Meets POEMS criteria: CT/PET bones; " + (g("bone") ? "radiotherapy if lesions localised; " : "") + "ASCT or lenalidomide-dexamethasone if disseminated (specialist)." : "Not yet diagnostic: check VEGF, bone CT/PET, endocrine panel.");
        if (ve === 0) L.push("VEGF not done: measure (serum/plasma) — useful for diagnosis and monitoring.");
        return L;
      });
    },
    radneurocalc(el, U) {
      build(el, U, "Radiation nervous-system injury tool", [["months", "Months since radiotherapy ended", "e.g. 14"]], [["infield", "Lesion/deficit within RT field"], ["pain", "Severe pain (plexus)"], ["growth", "Rapid lesion growth / new distant lesions"], ["perf", "Low perfusion on MRI / low PET uptake"], ["cord", "Progressive cord syndrome"], ["steroidfail", "Symptoms despite steroids"]], (v, g) => {
        const m = v("months"), L = [];
        if (!n(m) || m < 0 || m > 600) return null;
        if (g("cord")) L.push("Cord syndrome: urgent MRI spine to exclude compression/metastasis before diagnosing radiation myelopathy.");
        if (g("pain")) L.push("Painful plexopathy favours tumour infiltration — MRI/PET of plexus.");
        const rn = (g("infield") ? 1 : 0) + (m >= 3 && m <= 60 ? 1 : 0) + (g("perf") ? 1 : 0) - (g("growth") ? 1 : 0);
        L.push(rn >= 2 ? "Pattern favours radiation injury (score " + rn + ")." : "Recurrence not excluded (score " + rn + "): MDT, advanced imaging ± biopsy.");
        if (rn >= 2) L.push(g("steroidfail") ? "Steroid-refractory radionecrosis: bevacizumab or pentoxifylline + vitamin E (specialist)." : "Symptomatic: dexamethasone with taper; seizure control.");
        return L;
      });
    },
    eahcalc(el, U) {
      build(el, U, "Exercise-associated hyponatraemia tool", [["na", "Sodium (mmol/L; 0 if unavailable)", "e.g. 128"], ["wt", "Weight change during event (kg; + gain)", "e.g. 1"]], [["enceph", "Confusion, seizure, vomiting, severe headache, coma"], ["pulm", "Breathlessness / frothy sputum"], ["hot", "Core temperature ≥ 40 °C"], ["drank", "Drank large volumes / beyond thirst"]], (v, g) => {
        const na = v("na"), w = v("wt"), L = [];
        if (!n(na) || (na !== 0 && (na < 90 || na > 180)) || !n(w) || w < -15 || w > 15) return null;
        if (g("hot")) L.push("Core ≥ 40 °C: treat exertional heat stroke (cold-water immersion) — can coexist.");
        const severe = g("enceph") || g("pulm");
        if (na === 0) { L.push(severe && (g("drank") || w > 0) ? "No sodium available but encephalopathy + overdrinking/weight gain: give 100 mL 3% saline IV empirically and transfer." : "Measure sodium (point-of-care) before giving fluids."); return L; }
        if (na >= 135) { L.push("Sodium normal: look for other causes (hypoglycaemia, heat, cardiac, head injury)."); return L; }
        if (severe) L.push("Severe EAH (Na " + na + "): 100 mL 3% saline IV bolus, repeat every 10 min up to 2 more if no improvement; transfer to hospital.");
        else L.push("Mild EAH (Na " + na + "): restrict fluids until urinating; oral hypertonic fluids/salty broth; observe. Do not give IV 0.9% saline or hypotonic fluid.");
        L.push("Future events: drink to thirst.");
        return L;
      });
    },
    gnathocalc(el, U) {
      build(el, U, "Gnathostomiasis tool", [["eos", "Eosinophils (×10⁹/L)", "e.g. 2.0"]], [["raw", "Raw/undercooked freshwater fish, frog, eel or poultry"], ["migr", "Migratory/intermittent subcutaneous swelling"], ["sero", "Gnathostoma serology positive"], ["cns", "Radicular pain, paralysis, meningitis or SAH"], ["eye", "Eye involvement"], ["preg", "Pregnant"]], (v, g) => {
        const e = v("eos"), L = [];
        if (!n(e) || e < 0 || e > 100) return null;
        const pts = [g("raw"), g("migr"), e >= 0.5, g("sero")].filter(Boolean).length;
        L.push(pts >= 3 ? "Probable gnathostomiasis (" + pts + "/4)." : "Possible (" + pts + "/4): consider angiostrongylus, strongyloides, sparganosis, other helminths.");
        if (g("cns") || g("eye")) { L.push("CNS/eye disease: urgent specialist; MRI/LP; steroids; anthelminthic use is debated (larval migration/inflammation risk)."); return L; }
        if (pts >= 3) L.push(g("preg") ? "Pregnant: discuss timing; surgical removal if accessible; defer albendazole if possible." : "Remove accessible worm; albendazole 400 mg twice daily × 21 days (or ivermectin; combination for relapse).");
        return L;
      });
    },
    caurcalc(el, U) {
      build(el, U, "Candida auris action tool", [["sites", "Number of positive sites", "e.g. 1"]], [["confirmed", "Species confirmed by MALDI-TOF/sequencing"], ["sterile", "Blood or sterile-site isolate"], ["sepsis", "Signs of sepsis"], ["line", "Central line in place"], ["ward", "Another case on same ward"]], (v, g) => {
        const s = v("sites"), L = [];
        if (!n(s) || s < 0 || s > 20) return null;
        if (!g("confirmed")) L.push("Confirm identification (MALDI-TOF/sequencing); biochemical methods misidentify C. auris.");
        L.push("Contact precautions in single room for whole stay; notify infection control and public health; chlorine/sporicidal cleaning.");
        if (g("sterile") || g("sepsis")) L.push("Invasive infection: start an echinocandin, send susceptibility testing; ophthalmology/echo for candidaemia" + (g("line") ? "; remove central line." : "."));
        else L.push("Colonisation only: no antifungal treatment; keep precautions.");
        if (g("ward")) L.push("Second case: outbreak response — screen contacts (axilla/groin), enhanced cleaning.");
        return L;
      });
    }
  });
})();
