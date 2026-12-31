/* N-398 calculators: odscalc, thscalc, eaglecalc, pfbccalc, marbcalc */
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
    odscalc(el, U) {
      build(el, U, "Sodium correction safety", [["na0", "Starting sodium (mmol/L)", "e.g. 110"], ["nanow", "Current sodium (mmol/L)", "e.g. 116"], ["hrs", "Hours since correction started", "e.g. 12"], ["uo", "Urine output last hour (mL)", "e.g. 80"]], [["alcohol", "Alcohol use disorder"], ["malnut", "Malnutrition"], ["lowk", "Hypokalaemia"], ["liver", "Advanced liver disease"], ["chronic", "Hyponatraemia > 48 h or unknown duration"]], (v, g) => {
        const a = v("na0"), b = v("nanow"), h = v("hrs"), u = v("uo"), L = [];
        if (!n(a) || a < 90 || a > 160 || !n(b) || b < 90 || b > 180 || !n(h) || h < 0 || h > 96 || !n(u) || u < 0 || u > 3000) return null;
        const high = a <= 105 || (a < 120 && (g("alcohol") || g("malnut") || g("lowk") || g("liver")));
        const lim = high ? 8 : 10, rise = b - a;
        L.push((high ? "HIGH" : "Average") + " ODS risk: limit rise to < " + lim + " mmol/L in any 24 h" + (g("chronic") || a < 125 ? "." : " (acute hyponatraemia < 48 h carries less risk)."));
        if (h > 0 && h <= 24) {
          L.push("Rise so far " + rise + " mmol/L in " + h + " h; remaining allowance about " + Math.max(0, lim - rise) + " mmol/L until hour 24.");
          if (rise > lim) L.push("OVERCORRECTED: re-lower now — 5% dextrose or oral water ± desmopressin 2 µg IV; recheck Na hourly; target back below " + (a + lim) + ".");
          else if (rise >= lim - 2) L.push("Close to the limit: stop sodium-raising therapy; consider desmopressin; Na every 1–2 h.");
        } else if (h > 24) L.push("Beyond 24 h: keep total rise under " + (high ? 16 : 18) + " mmol/L at 48 h (current " + rise + ").");
        if (u > 100) L.push("Urine output " + u + " mL/h: possible water diuresis — sodium may rise fast; check every 1–2 h.");
        if (g("alcohol") || g("malnut")) L.push("Give thiamine.");
        return L;
      });
    },
    thscalc(el, U) {
      build(el, U, "Painful ophthalmoplegia", [["age", "Age (years)", "e.g. 50"], ["glu", "Glucose (mmol/L)", "e.g. 6"]], [["pupil", "Dilated pupil (III palsy with pupil involvement)"], ["fever", "Fever or facial/sinus infection"], ["prop", "Proptosis or chemosis"], ["vision", "Visual loss"], ["sudden", "Thunderclap headache / hormone failure"], ["mri", "MRI shows cavernous sinus enhancing tissue"], ["excl", "Aneurysm, infection and tumour excluded"], ["resp", "Pain improved within 72 h of steroid"]], (v, g) => {
        const a = v("age"), gl = v("glu"), L = [];
        if (!n(a) || a < 1 || a > 110 || !n(gl) || gl < 1 || gl > 60) return null;
        if (g("pupil")) L.push("Pupil-involving III palsy: URGENT CT/MR angiography — exclude aneurysm.");
        if (g("fever") || g("prop")) L.push("Fever/proptosis/chemosis: cavernous sinus thrombosis or orbital infection — urgent imaging, antibiotics.");
        if (g("sudden")) L.push("Thunderclap/hormone failure: pituitary apoplexy — urgent imaging, hydrocortisone.");
        if (g("vision")) L.push("Visual loss: orbital apex involvement — urgent ophthalmology.");
        if (gl >= 11) L.push("Glucose " + gl + ": diabetes — microvascular palsy possible; steroids will worsen control.");
        if (g("mri") && g("excl")) {
          if (g("resp")) L.push("Steroid response within 72 h: consistent with Tolosa–Hunt — taper over weeks, repeat MRI at 4–8 weeks.");
          else L.push("Tolosa–Hunt pattern: prednisolone ~1 mg/kg/day; review at 72 h — no response means re-investigate (biopsy, lymphoma).");
        } else if (g("mri")) L.push("Cavernous sinus lesion: complete exclusions (angiography, bloods, LP/biopsy as needed) before steroids.");
        if (!L.length) L.push("Contrast MRI of cavernous sinus/orbits + angiography; bloods (ESR, glucose, ACE, ANCA, syphilis, TB).");
        return L;
      });
    },
    eaglecalc(el, U) {
      build(el, U, "Eagle syndrome", [["len", "Styloid length on CT (mm; 0 if not done)", "e.g. 38"]], [["throat", "Unilateral throat pain / foreign body sensation"], ["palp", "Pain reproduced on tonsil fossa palpation"], ["tonsil", "Previous tonsillectomy"], ["vasc", "Dizziness, syncope or TIA with head turning"], ["horner", "Horner syndrome / carotid dissection"], ["mass", "Mass, ulcer, weight loss or smoking"]], (v, g) => {
        const l = v("len"), L = [];
        if (!n(l) || l < 0 || l > 120) return null;
        if (g("mass")) { L.push("Red flags for malignancy: endoscopy and imaging of oropharynx first."); return L; }
        if (g("vasc") || g("horner")) L.push("Vascular symptoms: urgent CT angiography — stylocarotid (vascular) Eagle; stroke/vascular team.");
        if (l === 0) L.push(g("palp") || g("throat") ? "Arrange CT neck with 3D reconstruction to measure the styloid." : "Select findings.");
        else if (l > 30) L.push("Styloid " + l + " mm (elongated)" + (g("palp") ? " with pain reproduced: Eagle syndrome likely" : ": may be incidental — correlate with symptoms") + (g("tonsil") ? " (classic type after tonsillectomy)." : "."));
        else L.push("Styloid " + l + " mm (not elongated): consider glossopharyngeal neuralgia, TMJ disorder, other causes.");
        if (l > 30 && g("palp") && !g("vasc")) L.push("Trial neuropathic analgesia/local injection; styloidectomy if persistent (~20% have ongoing symptoms after surgery).");
        return L;
      });
    },
    pfbccalc(el, U) {
      build(el, U, "Brain calcification work-up", [["age", "Age (years)", "e.g. 45"], ["ca", "Corrected calcium (mmol/L)", "e.g. 2.3"], ["po4", "Phosphate (mmol/L)", "e.g. 1.1"], ["pth", "PTH (pmol/L; 0 if not done)", "e.g. 4"]], [["sym", "Movement or psychiatric symptoms"], ["neck", "Previous thyroid/neck surgery"], ["fam", "Family history of similar"], ["ckd", "Chronic kidney disease"], ["cyst", "Scattered nodular calcifications (not symmetric)"]], (v, g) => {
        const a = v("age"), c = v("ca"), p = v("po4"), pt = v("pth"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(c) || c < 1 || c > 4 || !n(p) || p < 0.2 || p > 5 || !n(pt) || pt < 0 || pt > 300) return null;
        if (g("cyst")) L.push("Scattered nodular calcification: consider neurocysticercosis/TB granulomas.");
        if (c < 2.1) {
          L.push("Low calcium " + c + (p > 1.45 ? " with high phosphate" : "") + ": " + (pt === 0 ? "check PTH." : pt < 2 ? "low PTH — hypoparathyroidism" + (g("neck") ? " (post-surgical)." : ".") : "high PTH — pseudohypoparathyroidism or vitamin D deficiency/CKD."));
          L.push("Secondary (Fahr syndrome): treat calcium/vitamin D.");
        } else if (g("ckd") || p > 1.45) L.push("Phosphate/CKD abnormality: secondary calcification possible.");
        else if (!g("cyst")) {
          if (!g("sym") && !g("fam") && a < 65) L.push("Normal metabolic tests, no symptoms or family history: may be incidental; PFBC possible — review if symptoms develop.");
          else if (a >= 65 && !g("sym")) L.push("Normal metabolic tests, age " + a + ", no symptoms: likely incidental age-related calcification.");
          else L.push("Normal metabolic tests" + (g("fam") ? " with family history" : "") + ": primary familial brain calcification — genetic panel (SLC20A2, PDGFRB, PDGFB, XPR1, MYORG), symptomatic care.");
        }
        if (g("sym")) L.push("Symptomatic: neurology/psychiatry; use low-dose antipsychotics if needed.");
        return L;
      });
    },
    marbcalc(el, U) {
      build(el, U, "Marchiafava–Bignami", [["gcs", "GCS (3–15)", "e.g. 12"], ["na", "Sodium (mmol/L)", "e.g. 134"], ["glu", "Glucose (mmol/L)", "e.g. 5"]], [["alcohol", "Chronic heavy alcohol use / malnutrition"], ["cc", "MRI: corpus callosum T2/FLAIR lesion"], ["swell", "Callosal swelling / extensive lesion"], ["eyes", "Ophthalmoplegia or ataxia"], ["pyr", "Pyramidal signs"], ["pneu", "Pneumonia"], ["wd", "Withdrawal signs"]], (v, g) => {
        const s = v("gcs"), na = v("na"), gl = v("glu"), L = [];
        if (!n(s) || s < 3 || s > 15 || !n(na) || na < 100 || na > 180 || !n(gl) || gl < 0.5 || gl > 60) return null;
        if (g("alcohol")) L.push("Give IV thiamine now (e.g. 500 mg three times daily for 3–5 days) BEFORE glucose; B complex, folate, magnesium.");
        if (gl < 4) L.push("Glucose " + gl + ": treat hypoglycaemia (after/with thiamine).");
        if (na < 125) L.push("Sodium " + na + ": correct slowly (< 8 mmol/L/24 h) — high ODS risk.");
        if (g("cc")) {
          const typeA = s < 13 || g("swell");
          L.push("Callosal lesion: Marchiafava–Bignami disease, " + (typeA ? "type A (impaired consciousness/swelling) — poor prognosis, ICU-level care." : "type B — better prognosis."));
          const bad = ["pyr", "pneu"].filter(k => g(k)).length + (s < 13 ? 1 : 0);
          if (bad) L.push("Poor prognostic factors present: " + bad + ".");
        } else L.push(g("alcohol") ? "No MRI yet / no callosal lesion: treat as Wernicke; MRI if not improving." : "Select findings.");
        if (g("eyes")) L.push("Ophthalmoplegia/ataxia: co-existing Wernicke encephalopathy.");
        if (g("wd")) L.push("Alcohol withdrawal: benzodiazepine protocol.");
        return L;
      });
    }
  });
})();
