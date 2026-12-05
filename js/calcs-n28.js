/* New-disease batch N-28 calculators (4 Dec 2026, scheduled run). File: js/calcs-n28.js
   Calcs: added per page (see each method header). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  /* rlscheck: Merck PLMD/RLS (Jul 2026) — 4 core features, causes, ferritin <50, augmentation */
  rlscheck(el, U) {
    el.innerHTML = `<h4>Restless legs — check and plan</h4><div class="checks">${chk("urge", "Urge to move the legs, usually with unpleasant feelings")}${chk("rest", "Starts or worsens at rest (sitting/lying)")}${chk("move", "Relieved by moving or walking")}${chk("eve", "Worse in the evening or night")}${chk("drug", "Takes antidepressant, antipsychotic, metoclopramide or stimulant")}${chk("preg", "Pregnant")}${chk("ckd", "Kidney failure / dialysis")}${chk("da", "On a dopamine agonist and symptoms now start earlier or spread to arms")}${chk("kick", "Partner reports kicking in sleep")}</div><div class="row" style="margin-top:8px"><label>Ferritin (mcg/L)<input type="number" data-k="fer" placeholder="e.g. 18"></label><label>Hb (g/dL)<input type="number" step="0.1" data-k="hb" placeholder="e.g. 10.8"></label></div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const core = ["urge", "rest", "move", "eve"].filter(c).length, fer = n("fer"), hb = n("hb");
      L.push(core === 4 ? "<b>All 4 core features — clinical diagnosis of restless legs syndrome</b> (exclude cramps, neuropathy, akathisia)." : `${core}/4 core features — ${core >= 3 ? "probable RLS; confirm pattern" : "RLS less likely; consider other causes"}.`);
      if (c("da")) L.push("<b>Possible augmentation on dopamine agonist — do not increase dose; specialist switch to an alpha-2-delta ligand; check ferritin.</b>");
      if (c("drug")) L.push("Drug trigger possible — review antidepressant/antipsychotic/metoclopramide/stimulant.");
      if (fer > 0) L.push(fer < 50 ? `Ferritin ${fer} mcg/L (&lt;50): <b>oral iron (ferrous sulfate) + vitamin C 100–200 mg at bedtime</b>; find the cause of iron deficiency.` : `Ferritin ${fer} mcg/L — iron not indicated for RLS (Merck threshold 50).`);
      else L.push("Check ferritin, FBC, creatinine and liver tests.");
      if (hb > 0 && hb < 12) L.push(`Hb ${hb} g/dL — anaemia: investigate and treat.`);
      if (c("preg")) L.push("Pregnancy: check iron; usually improves after delivery; avoid unnecessary drugs.");
      if (c("ckd")) L.push("CKD/dialysis: correct anaemia/iron; renal-adjust gabapentinoids.");
      if (c("kick")) L.push("Kicking in sleep: periodic limb movements — sleep study if sleep remains unrefreshing.");
      if (core >= 3 && !(fer > 0 && fer < 50)) L.push("If still troublesome: alpha-2-delta ligand (gabapentin enacarbil, gabapentin or pregabalin); dopamine agonists only short-term.");
      L.push("All: sleep hygiene, regular exercise, stop smoking.");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* sweatcheck: Merck Hyperhidrosis (Jun 2026) Walling criteria (>=6 mo + >=4 of 7) and secondary red flags; HDSS named in Acta Derm Venereol 2026 review (descriptors common use) */
  sweatcheck(el, U) {
    el.innerHTML = `<h4>Primary or secondary hyperhidrosis?</h4><div class="checks">${chk("six", "Excess sweating for ≥6 months")}${chk("site", "Mainly armpits, palms, soles or face")}${chk("sym", "Both sides equally")}${chk("nonight", "No sweating at night")}${chk("week", "Episodes at least weekly")}${chk("young", "Started at age 25 or younger")}${chk("fam", "Family history")}${chk("imp", "Interferes with daily activities")}</div><h4 style="margin-top:10px">Red flags</h4><div class="checks">${chk("ns", "Night sweats / generalised sweating")}${chk("wt", "Fever, weight loss or cough")}${chk("thy", "Tremor, palpitations, heat intolerance")}${chk("dm", "Diabetes on insulin/sulfonylurea")}${chk("asym", "One side only")}${chk("drg", "New antidepressant, NSAID/aspirin or other drug")}</div><div class="row" style="margin-top:8px">${sel("hdss", "Severity (HDSS)", [["1", "1 — never noticeable, never interferes"], ["2", "2 — tolerable, sometimes interferes"], ["3", "3 — barely tolerable, often interferes"], ["4", "4 — intolerable, always interferes"]])}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), L = [];
      const w = ["site", "sym", "nonight", "week", "young", "fam", "imp"].filter(c).length, hd = Number(g("hdss").value);
      const red = ["ns", "wt", "thy", "dm", "asym", "drg"].filter(c);
      if (c("ns") || c("wt")) L.push("<b>Night sweats/systemic symptoms: look for TB, lymphoma/leukaemia, endocarditis, HIV — FBC, chest X-ray, sputum.</b>");
      if (c("thy")) L.push("Check TSH (hyperthyroidism).");
      if (c("dm")) L.push("Check for hypoglycaemia episodes.");
      if (c("asym")) L.push("Asymmetric sweating suggests a neurological cause — examine and investigate.");
      if (c("drg")) L.push("Review the drug as a cause.");
      if (c("six") && w >= 4 && !red.length) L.push(`Walling criteria met (≥6 months + ${w}/7) — <b>primary focal hyperhidrosis</b> (PPV ~99%); no tests needed.`);
      else if (!red.length) L.push(`Walling: ${c("six") ? "≥6 months" : "duration &lt;6 months"}, ${w}/7 features — ${w >= 4 && c("six") ? "primary" : "not enough for primary; consider secondary causes"}.`);
      L.push(`HDSS ${hd}: ${hd <= 2 ? "aluminium chloride 6–20% at night (wash off in the morning), nightly until controlled then 1–2×/week" : "aluminium chloride plus early next step — iontophoresis (palms/soles), botulinum toxin (armpits/palms) or oral anticholinergic; dermatology referral"}. Response = ≥2-point HDSS improvement.`);
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* hscheck: Merck HS (Sept 2026) Hurley I-III + stage treatment; Australasian 2025 modified Dessau (>=2 episodes in 6 months, typical sites), pregnancy */
  hscheck(el, U) {
    el.innerHTML = `<h4>Hidradenitis suppurativa — diagnose, stage, plan</h4><div class="row"><label>Episodes in last 6 months<input type="number" data-k="ep" placeholder="e.g. 3"></label>${sel("sex", "Sex", [["f", "Female"], ["m", "Male"]])}</div><div class="checks" style="margin-top:8px">${chk("site", "Lesions in armpits, groin, under breasts or buttocks")}${chk("typ", "Deep painful nodules/abscesses (not just pustules)")}${chk("tun", "Tunnels (sinus tracts) or scars")}${chk("diff", "Whole area involved with interconnected tunnels")}${chk("smk", "Smoker")}${chk("bmi", "BMI ≥30")}${chk("preg", "Pregnant or planning pregnancy")}${chk("ulc", "Non-healing ulcer in long-standing buttock/perianal disease")}${chk("fev", "Fever, spreading redness")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const ep = n("ep"), f = g("sex").value === "f";
      if (c("ulc")) L.push("<b>Biopsy the ulcer — squamous cell carcinoma risk in long-standing disease.</b>");
      if (c("fev")) L.push("<b>Fever/spreading redness: secondary infection or cellulitis — culture, systemic antibiotics, consider admission.</b>");
      const dx = c("site") && c("typ") && ep >= 2;
      L.push(dx ? "<b>Meets diagnostic pattern</b> (typical lesions, typical sites, ≥2 episodes in 6 months)." : "Diagnosis needs typical deep lesions in typical sites recurring ≥2 times in 6 months.");
      const st = c("diff") ? 3 : c("tun") ? 2 : 1;
      if (c("site") && c("typ")) {
        L.push(`Hurley stage <b>${["I", "II", "III"][st - 1]}</b>.`);
        if (st === 1) L.push("Topical clindamycin 1% twice daily + benzoyl peroxide wash; intralesional triamcinolone for a painful flare; 7–10-day oral tetracycline/doxycycline for flares; zinc gluconate 90 mg daily option.");
        if (st === 2) L.push(`Oral tetracycline/doxycycline for 2–3 months; if incomplete → clindamycin + rifampicin; ${f ? "consider combined pill or spironolactone; " : ""}punch debridement/deroofing of tunnels — incision and drainage alone does not control HS.`);
        if (st === 3) L.push("Refer to dermatology/surgery: biologic (adalimumab etc.), wide excision ± grafting; bridge with antibiotics.");
      }
      if (c("preg")) L.push("Pregnancy: avoid tetracyclines, spironolactone, combined pill, metformin; erythromycin or cephalosporins acceptable.");
      if (c("smk")) L.push("Stop smoking — improves response.");
      if (c("bmi")) L.push("Weight loss improves disease and treatment response (discuss supportively).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* tendcheck: Merck trigger finger/de Quervain (May 2024), lateral epicondylitis (Nov 2025); trigger injection review J Hand Surg Glob Online 2026 */
  tendcheck(el, U) {
    el.innerHTML = `<h4>Hand, wrist or elbow tendon pain</h4><div class="row">${sel("site", "Main problem", [["tf", "Finger clicks or locks"], ["dq", "Pain thumb side of wrist"], ["le", "Pain outer elbow"]])}<label>Steroid injections already given<input type="number" data-k="inj" placeholder="0"></label><label>Months of symptoms<input type="number" data-k="mo" placeholder="e.g. 4"></label></div><div class="checks" style="margin-top:8px">${chk("lock", "Finger stuck bent (cannot straighten)")}${chk("fink", "Finkelstein test painful")}${chk("res", "Pain on resisted wrist/middle-finger extension")}${chk("dm", "Diabetes")}${chk("tr", "Recent fall or injury")}${chk("sw", "Hot swollen joint or several joints")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const s = g("site").value, inj = n("inj") || 0, mo = n("mo") || 0;
      if (c("tr")) L.push("<b>After injury: exclude fracture (scaphoid/elbow) — examine and X-ray.</b>");
      if (c("sw")) L.push("<b>Hot swollen or several joints: consider septic arthritis, gout or RA — not simple tendinopathy.</b>");
      if (s === "tf") {
        L.push("Trigger finger (A1 pulley). No imaging needed.");
        if (inj === 0) L.push(c("lock") ? "Locked finger: steroid injection into flexor sheath now (triamcinolone 20 mg) with splint; surgical release if it stays locked." : "Splint, moist heat, NSAID; if not settling, flexor sheath steroid injection (triamcinolone 20 mg).");
        else if (inj === 1) L.push("One injection given: a second injection is reasonable after a partial response (~39% long-term relief); otherwise A1 pulley release.");
        else L.push("Two or more injections: a further injection rarely lasts — refer for A1 pulley release.");
        if (c("dm")) L.push("Diabetes: injection may work less well; check glucose after injection; look for carpal tunnel.");
      }
      if (s === "dq") {
        L.push(c("fink") ? "Finkelstein positive — <b>de Quervain tenosynovitis</b>." : "Do Finkelstein test (thumb in fist, ulnar deviate wrist).");
        L.push(inj === 0 ? "Thumb spica splint + steroid injection into the first-compartment sheath (60–80% improve); rest, NSAID if very mild." : "Failed injection/splint: surgical release of first extensor compartment.");
      }
      if (s === "le") {
        L.push(c("res") ? "Resisted extension painful — <b>lateral epicondylitis</b> (tennis elbow)." : "Test resisted wrist and middle-finger extension with the elbow straight.");
        L.push("Rest from painful gripping, ice, NSAID, extensor stretches, counterforce brace; then eccentric/concentric strengthening (physiotherapy). Steroid injection = short-term relief only.");
        if (mo >= 12) L.push(`${mo} months of failed conservative care: surgical opinion may be considered (results variable).`);
      }
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  ,
  /* kneecheck: Merck knee sprains/meniscal injuries (Sept 2026) Ottawa knee rules + red flags; Ottawa validation J Med Radiat Sci 2020 (sens 71%) */
  kneecheck(el, U) {
    el.innerHTML = `<h4>Acute knee injury — X-ray and red flags</h4><div class="row"><label>Age<input type="number" data-k="age" placeholder="e.g. 28"></label></div><div class="checks" style="margin-top:8px">${chk("pat", "Tenderness of the kneecap only (no other bony tenderness)")}${chk("fib", "Tenderness at the head of the fibula")}${chk("flex", "Cannot bend the knee to 90°")}${chk("wb", "Could not take 4 steps immediately AND now")}${chk("inst", "Gross instability or very large rapid swelling")}${chk("cool", "Foot cool/pale, weak pulse or numb/foot drop")}${chk("ext", "Cannot actively straighten the knee / do straight-leg raise")}${chk("lock", "Knee locked — cannot fully straighten passively")}${chk("give", "Giving way / pop with rapid swelling")}${chk("hot", "Hot swollen knee with fever, no injury")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, n = k => U.num(g(k)), out = U.$(".out", el), L = [];
      const age = n("age");
      if (c("cool") || c("inst")) L.push("<b>EMERGENCY: possible (reduced) knee dislocation — check pulses, ABI and CT angiography now; vascular and orthopaedic surgery.</b>");
      if (c("hot")) L.push("<b>Hot swollen knee with fever: septic arthritis until proved otherwise — aspirate before antibiotics.</b>");
      if (c("ext")) L.push("<b>Cannot actively extend: extensor mechanism injury (quadriceps/patellar tendon rupture, patella fracture) — X-ray and orthopaedic referral.</b>");
      const ott = [];
      if (age > 55) ott.push("age &gt;55"); if (c("pat")) ott.push("isolated patellar tenderness"); if (c("fib")) ott.push("fibular head tenderness"); if (c("flex")) ott.push("cannot flex 90°"); if (c("wb")) ott.push("cannot bear weight 4 steps");
      L.push(ott.length ? `Ottawa positive (${ott.join(", ")}) — <b>X-ray the knee</b> (AP, lateral, oblique).` : "Ottawa negative — X-ray not required by the rule; it is not perfect (sensitivity 71% in one audit), so X-ray if clinical concern persists.");
      if (c("lock")) L.push("Locked knee: likely displaced meniscal tear — orthopaedic referral.");
      if (c("give")) L.push("Pop + rapid swelling + giving way: likely ACL tear — Lachman test (re-examine at 2–3 days), orthopaedic referral.");
      if (!c("cool") && !c("inst") && !c("ext") && !c("hot")) L.push("PRICE (protect, rest, ice, compress, elevate), analgesia, crutches if needed, early range-of-motion exercise; re-examine at 2–3 days; MRI/referral if not improving after a few weeks. If X-ray normal but still cannot bear weight → CT (tibial plateau).");
      out.innerHTML = `<ul style="margin:0;padding-left:18px">${L.filter(Boolean).map(x => `<li>${x}</li>`).join("")}</ul>`;
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }

  });
})();
