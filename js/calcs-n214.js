/* Calculators for batch N-214 (23 Dec 2026): ademcalc, pppdcalc, ropecalc, neoplatcalc, supcalc.
   Sources as named on each page: MOGAD reviews; Barany PPPD criteria; ESO 2024 PFO; neonatal platelet guidelines/PlaNeT-2; SCCM/ASHP 2024. */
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

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    ademcalc(el, U) {
      build(el, U, "ADEM / MOGAD helper", [["wt", "Weight (kg)", "e.g. 25"], ["age", "Age (years)", "e.g. 7"]],
        [["enceph", "Encephalopathy (altered consciousness/behaviour, not fever alone)"], ["poly", "Polyfocal neurological deficits"], ["mri", "MRI: large, poorly demarcated multifocal lesions ± deep grey matter"], ["inf", "Recent infection/vaccination (1–4 weeks)"], ["ocb", "CSF oligoclonal bands positive"], ["mog", "MOG-IgG positive (cell-based)"], ["aqp4", "AQP4-IgG positive"], ["hsvx", "HSV/bacterial infection not yet excluded"], ["refr", "No improvement after 5 days IVMP"]],
        (v, g) => {
          const w = v("wt"), a = v("age"), L = [];
          if ((!isNaN(w) && (w < 2 || w > 200)) || (!isNaN(a) && (a < 0 || a > 100))) return null;
          if (g("hsvx")) L.push("<b>Continue aciclovir + antibiotics until infection excluded.</b>");
          if (g("enceph") && g("poly") && g("mri")) L.push("<b>Clinical/MRI picture consistent with ADEM.</b>");
          else if (g("enceph") || g("poly")) L.push("Incomplete ADEM features — consider encephalitis, MS, NMOSD.");
          if (g("aqp4")) L.push("<b>AQP4-IgG: NMOSD pathway.</b>");
          else if (g("mog")) L.push("MOG-IgG positive: MOGAD (2023 criteria need supporting clinical/MRI feature).");
          if (g("ocb")) L.push("Oligoclonal bands: higher MS likelihood — follow-up MRI.");
          if (!isNaN(w)) {
            const mp = Math.min(30 * w, 1000);
            L.push(`IV methylprednisolone ${mp.toFixed(0)} mg daily for 3–5 days, then oral prednisolone ${Math.min(Math.round(w), 60)} mg/day tapering over 4–6 weeks.`);
            if (g("refr")) L.push(`<b>Steroid-refractory: IVIG ${(2 * w).toFixed(0)} g total over 2–5 days, or plasma exchange.</b>`);
          }
          if (!isNaN(a) && a >= 18 && g("mog")) L.push("Adults with MOGAD relapse more — discuss maintenance.");
          if (!L.length) L.push("Tick features or enter weight for dosing.");
          return L;
        });
    },

    pppdcalc(el, U) {
      build(el, U, "PPPD (Bárány 2017) criteria check", [["mon", "Months with symptoms", "e.g. 6"]],
        [["a", "Dizziness/unsteadiness/non-spinning vertigo on most days"], ["b1", "Worse when upright"], ["b2", "Worse with active/passive movement"], ["b3", "Worse with moving or complex visual stimuli"], ["c", "Started after vestibular, neurological, medical or psychological trigger"], ["d", "Causes significant distress or impairment"], ["e", "Not better explained by another disease"], ["bppv", "Positive Dix–Hallpike now"], ["red", "Red flags (new neuro signs, sudden deafness, severe headache)"]],
        (v, g) => {
          const m = v("mon"), L = [];
          if (!isNaN(m) && (m < 0 || m > 600)) return null;
          if (g("red")) { L.push("<b>Red flags: urgent neurological assessment/imaging.</b>"); }
          const dur = !isNaN(m) && m >= 3, b = (g("b1") ? 1 : 0) + (g("b2") ? 1 : 0) + (g("b3") ? 1 : 0);
          const met = g("a") && dur && b === 3 && g("c") && g("d") && g("e");
          const miss = [];
          if (!g("a")) miss.push("most-days symptoms"); if (!dur) miss.push("≥ 3 months"); if (b < 3) miss.push("all three exacerbators"); if (!g("c")) miss.push("trigger"); if (!g("d")) miss.push("distress/impairment"); if (!g("e")) miss.push("not better explained");
          L.push(met ? "<b>Meets Bárány criteria for PPPD.</b>" : "Criteria not fully met (missing: " + miss.join(", ") + ").");
          if (g("bppv")) L.push("Active BPPV: repositioning manoeuvre first (can coexist with PPPD).");
          if (met) L.push("Plan: explain, written information, vestibular rehabilitation (habituation), CBT, SSRI/SNRI low and slow; stop vestibular sedatives.");
          return L;
        });
    },

    ropecalc(el, U) {
      build(el, U, "RoPE score and PASCAL category", [["age", "Age (years)", "e.g. 38"]],
        [["htn", "Hypertension"], ["dm", "Diabetes"], ["strk", "Prior stroke/TIA"], ["smk", "Current smoker"], ["cort", "Cortical infarct on imaging"], ["shunt", "Large shunt"], ["asa", "Atrial septal aneurysm"], ["dvt", "DVT/PE present"]],
        (v, g) => {
          const a = v("age"), L = [];
          if (isNaN(a)) return ["Enter age to calculate RoPE."];
          if (a < 10 || a > 110) return null;
          let s = a < 30 ? 5 : a < 40 ? 4 : a < 50 ? 3 : a < 60 ? 2 : a < 70 ? 1 : 0;
          if (!g("htn")) s++; if (!g("dm")) s++; if (!g("strk")) s++; if (!g("smk")) s++; if (g("cort")) s++;
          const hi = s >= 7, anat = g("shunt") || g("asa");
          const cat = hi && anat ? "probable" : (hi || anat) ? "possible" : "unlikely";
          L.push(`RoPE score <b>${s}</b>/10 (${hi ? "high" : "low"}); high-risk anatomy: ${anat ? "yes" : "no"}.`);
          L.push(`PASCAL: <b>${cat}</b> PFO-related stroke.`);
          if (a >= 18 && a <= 60 && cat !== "unlikely") L.push("<b>ESO 2024: PFO closure + antiplatelet recommended</b>; DAPT then single antiplatelet after closure.");
          else if (cat === "unlikely") L.push("Closure not suggested; antiplatelet therapy; search for other causes.");
          else L.push("Outside 18–60: insufficient evidence — individualise with heart-brain team.");
          if (g("dvt")) L.push("DVT/PE: anticoagulate for VTE indication.");
          return L;
        });
    },

    neoplatcalc(el, U) {
      build(el, U, "Neonatal thrombocytopenia helper", [["plt", "Platelets (× 10⁹/L)", "e.g. 20"], ["ga", "Gestation (weeks)", "e.g. 39"], ["hrs", "Age (hours)", "e.g. 24"]],
        [["well", "Baby otherwise well"], ["bleed", "Active bleeding"], ["surg", "Procedure/surgery planned"], ["ich", "Intracranial haemorrhage"], ["mitp", "Mother has ITP/SLE"], ["pet", "Maternal pre-eclampsia / IUGR"], ["sick", "Septic / NEC signs"], ["nait", "Known/suspected NAIT"]],
        (v, g) => {
          const p = v("plt"), ga = v("ga"), h = v("hrs"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 1500)) || (!isNaN(ga) && (ga < 22 || ga > 44)) || (!isNaN(h) && (h < 0 || h > 2000))) return null;
          if (isNaN(p)) return ["Enter platelet count."];
          if (p >= 150) { L.push("Platelets normal."); return L; }
          L.push(p < 50 ? (p < 30 ? "Severe thrombocytopenia." : "Moderate thrombocytopenia.") : "Mild thrombocytopenia.");
          const early = !isNaN(h) && h < 72;
          if (g("sick")) L.push("<b>Sepsis/NEC: cultures, antibiotics, coagulation (DIC).</b>");
          if ((g("well") && p < 50 && (!isNaN(ga) && ga >= 37) && !g("mitp")) || g("nait")) L.push("<b>Suspect NAIT: parental HPA typing + maternal antibodies, cranial ultrasound; HPA-compatible platelets (random donor if unavailable) ± IVIG.</b>");
          if (g("mitp")) L.push("Maternal ITP: nadir day 2–5 — repeat counts; IVIG if &lt; 30 or bleeding.");
          if (g("pet") && early) L.push("Placental insufficiency pattern: usually mild, resolves by ~10 days.");
          if (!isNaN(h) && h >= 72 && !g("sick")) L.push("Late onset: actively exclude sepsis/NEC, thrombosis, drugs.");
          const thr = g("ich") ? 100 : (g("bleed") || g("surg")) ? 50 : g("nait") ? (!isNaN(ga) && ga < 37 ? 50 : 30) : 25;
          L.push(p < thr ? `<b>Transfuse platelets (threshold ${thr}).</b>` : `Above transfusion threshold (${thr}); monitor.`);
          return L;
        });
    },

    supcalc(el, U) {
      build(el, U, "Stress ulcer prophylaxis decision", [["plt", "Platelets (× 10⁹/L)", "e.g. 40"], ["inr", "INR", "e.g. 1.8"], ["vent", "Hours of invasive ventilation", "e.g. 60"]],
        [["shock", "Shock (vasopressors/lactate &gt; 2)"], ["cld", "Chronic liver disease"], ["neuro", "Brain/spinal cord injury or major burns"], ["enteral", "On enteral nutrition"], ["leaving", "Being transferred out of ICU"], ["other", "Other PPI indication (ulcer, GORD, DAPT etc.)"], ["cdi", "C. difficile infection"]],
        (v, g) => {
          const p = v("plt"), i = v("inr"), h = v("vent"), L = [];
          if ((!isNaN(p) && (p < 0 || p > 1500)) || (!isNaN(i) && (i < 0.5 || i > 15)) || (!isNaN(h) && (h < 0 || h > 5000))) return null;
          const coag = (!isNaN(p) && p < 50) || (!isNaN(i) && i > 1.5);
          const strong = coag || g("shock") || g("cld");
          const weak = g("neuro") || (!isNaN(h) && h > 48 && !g("enteral"));
          if (g("leaving") && !g("other")) { L.push("<b>Transferring out of ICU without other indication: STOP prophylaxis.</b>"); return L; }
          if (strong) L.push("<b>Indicated (" + [coag ? "coagulopathy" : "", g("shock") ? "shock" : "", g("cld") ? "chronic liver disease" : ""].filter(Boolean).join(", ") + "): PPI or H2RA (equally preferred).</b>");
          else if (weak) L.push("Weaker indication (neurocritical / prolonged ventilation): consider SUP; reassess daily.");
          else L.push(g("other") ? "No SUP indication, but continue for other indication." : "No risk factors: do not start SUP.");
          if (g("cdi")) L.push("C. difficile: avoid/stop acid suppression if possible.");
          if (!g("enteral")) L.push("Start enteral nutrition when feasible (protective).");
          return L;
        });
    }
  });
})();
