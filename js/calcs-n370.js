/* N-370 calculators: sevastcalc, htxcalc, chylcalc, lymphcalc, seacalc. Sources on each page (GINA severe asthma, ATLS/trauma reviews, chylothorax reviews, MSD lymphangitis, SEA reviews). */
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
    sevastcalc(el, U) {
      build(el, U, "Severe asthma work-up", [["eos", "Blood eosinophils (cells/µL)", "e.g. 350"], ["feno", "FeNO (ppb; 0 if not done)", "e.g. 35"], ["ocs", "Oral steroid courses in past year", "e.g. 3"]], [["tech", "Inhaler technique and adherence checked and good"], ["high", "On high-dose ICS-LABA"], ["lama", "LAMA (tiotropium) added"], ["allergy", "Perennial allergen sensitisation"], ["polyp", "Nasal polyps"], ["maint", "On maintenance oral steroids"]], (v, g) => {
        const e = v("eos"), f = v("feno"), o = v("ocs"), L = [];
        if (!n(e) || e < 0 || e > 20000 || !n(f) || f < 0 || f > 400 || !n(o) || o < 0 || o > 50) return null;
        if (!g("tech")) { L.push("First: check inhaler technique, adherence, smoking, triggers, rhinitis, reflux, obesity — most 'severe' asthma is difficult-to-treat."); }
        if (!g("high")) L.push("Step up to high-dose ICS-LABA (MART with budesonide-formoterol)" + (g("tech") ? "." : " once basics fixed."));
        else if (!g("lama")) L.push("Add tiotropium (LAMA).");
        const t2 = e >= 150 || f >= 20 || g("allergy") || g("maint");
        L.push(t2 ? "Type 2 inflammation likely (eos " + e + ", FeNO " + f + ")." : "No type 2 markers: repeat eosinophils (off oral steroids) up to 3 times before calling non-type 2.");
        if (g("high") && (o >= 2 || g("maint"))) {
          if (e >= 300 || (g("maint") && e >= 150)) L.push("Meets common anti-IL5/IL5R thresholds — refer for biologic" + (g("polyp") ? " (anti-IL4R or anti-IL5 also help polyps)." : "."));
          else if (g("allergy")) L.push("Allergic phenotype: check total IgE (omalizumab range 30–1,500 IU/mL) — refer.");
          else if (t2) L.push("Type 2 but below anti-IL5 thresholds: consider anti-IL4R or anti-TSLP — specialist.");
          else L.push("Non-type 2: azithromycin trial (ECG, sputum for NTM) or anti-TSLP — specialist.");
        }
        if (o >= 2) L.push(o + " oral steroid courses: bone density, glucose, eye checks; aim to minimise.");
        return L;
      });
    },
    htxcalc(el, U) {
      build(el, U, "Haemothorax: drain output decision", [["init", "Initial drain output (mL)", "e.g. 800"], ["rate", "Ongoing output (mL/hour)", "e.g. 150"], ["hrs", "Hours of that rate", "e.g. 2"], ["sbp", "Systolic BP (mmHg)", "e.g. 100"]], [["trans", "Needs ongoing transfusion to stay stable"], ["ret", "Residual opacity on imaging after 48–72 h"], ["anti", "On anticoagulant/antiplatelet"]], (v, g) => {
        const i = v("init"), r = v("rate"), h = v("hrs"), s = v("sbp"), L = [];
        if (!n(i) || i < 0 || i > 6000 || !n(r) || r < 0 || r > 3000 || !n(h) || h < 0 || h > 72 || !n(s) || s < 0 || s > 300) return null;
        if (i >= 1500 || (r >= 200 && h >= 2) || g("trans") || s < 90) L.push("Thoracotomy indicated (" + [i >= 1500 ? "initial " + i + " mL" : "", r >= 200 && h >= 2 ? r + " mL/h × " + h + " h" : "", g("trans") ? "transfusion-dependent" : "", s < 90 ? "SBP " + s : ""].filter(Boolean).join(", ") + "): surgeon now; massive transfusion; tranexamic acid.");
        else L.push("Below thoracotomy thresholds: observe drain hourly, repeat Hb and imaging.");
        if (g("anti")) L.push("Reverse anticoagulation/antiplatelet effect where possible.");
        if (g("ret")) L.push("Retained haemothorax: CT; VATS within 3–7 days to prevent empyema and trapped lung.");
        return L;
      });
    },
    chylcalc(el, U) {
      build(el, U, "Chylothorax check", [["tg", "Pleural triglyceride (mg/dL)", "e.g. 250"], ["chol", "Pleural cholesterol (mg/dL)", "e.g. 90"], ["out", "Daily drain output (mL)", "e.g. 600"], ["days", "Days of conservative treatment", "e.g. 4"]], [["postop", "After chest/oesophageal surgery"], ["mass", "Lymphadenopathy or mediastinal mass"], ["nutr", "Falling albumin/weight or lymphopenia"]], (v, g) => {
        const t = v("tg"), c = v("chol"), o = v("out"), d = v("days"), L = [];
        if (!n(t) || t < 0 || t > 10000 || !n(c) || c < 0 || c > 2000 || !n(o) || o < 0 || o > 10000 || !n(d) || d < 0 || d > 365) return null;
        if (c >= 200 && t < 110) return ["Cholesterol " + c + ": pseudochylothorax (chronic effusion — TB, rheumatoid) — not a lymph leak."];
        if (t > 110 && c < 200) L.push("Chylothorax confirmed (TG " + t + ", cholesterol " + c + ").");
        else if (t >= 50) { L.push("Borderline TG " + t + ": lipoprotein electrophoresis for chylomicrons."); }
        else return ["TG " + t + " mg/dL: chylothorax unlikely — other effusion causes."];
        L.push("Drain, NBM with parenteral nutrition or low-fat MCT diet; consider octreotide.");
        if (g("mass") || !g("postop")) L.push("Non-surgical: CT chest/abdomen for lymphoma; consider TB, filariasis, LAM.");
        if ((o > 1000 && d >= 5) || d >= 14 || g("nutr")) L.push("Output " + o + " mL/day for " + d + " days" + (g("nutr") ? " with nutritional decline" : "") + ": refer for thoracic duct embolisation or ligation.");
        return L;
      });
    },
    lymphcalc(el, U) {
      build(el, U, "Lymphangitis treatment level", [["temp", "Temperature (°C)", "e.g. 38.4"], ["hr", "Heart rate", "e.g. 105"]], [["rig", "Rigors or looks unwell"], ["fast", "Streak spreading quickly (marked edge passed)"], ["imm", "Diabetes, immunosuppression or lymphoedema"], ["pain", "Pain out of proportion, dusky skin or crepitus"], ["nod", "Slow, nodular streak (thorn, soil, fish tank)"], ["mrsa", "MRSA risk"]], (v, g) => {
        const t = v("temp"), r = v("hr"), L = [];
        if (!n(t) || t < 30 || t > 44 || !n(r) || r < 20 || r > 250) return null;
        if (g("pain")) L.push("Possible necrotising fasciitis: urgent surgical review, IV broad-spectrum antibiotics.");
        if (g("nod")) { L.push("Nodular lymphangitis: biopsy and culture for sporotrichosis, Nocardia, mycobacteria — standard antibiotics often fail."); return L; }
        const sys = t >= 38 || r > 100 || g("rig") || g("fast") || g("imm");
        L.push(sys ? "Systemic features/high risk: IV " + (g("mrsa") ? "vancomycin" : "cloxacillin or cefazolin") + "; blood cultures; admit." : "Mild: oral " + (g("mrsa") ? "doxycycline or co-trimoxazole (MRSA)" : "cloxacillin/flucloxacillin or cefalexin") + " 5–7 days.");
        L.push("Mark the edge, elevate, analgesia, treat entry site (tinea, wound); review in 24–48 h.");
        return L;
      });
    },
    seacalc(el, U) {
      build(el, U, "Spinal epidural abscess urgency", [["crp", "CRP (mg/L)", "e.g. 120"], ["temp", "Temperature (°C)", "e.g. 37.9"]], [["pain", "Severe focal back pain/tenderness"], ["risk", "Risk factor (diabetes, injecting drugs, spinal procedure, dialysis, bacteraemia)"], ["rad", "Radicular pain"], ["weak", "Limb weakness or numbness"], ["blad", "Bladder/bowel dysfunction"], ["mri", "MRI confirms epidural abscess"]], (v, g) => {
        const c = v("crp"), t = v("temp"), L = [];
        if (!n(c) || c < 0 || c > 600 || !n(t) || t < 30 || t > 44) return null;
        const deficit = g("weak") || g("blad");
        if (!g("mri")) {
          if (g("pain") && (t >= 38 || c >= 50 || g("risk")) || deficit) L.push("Suspect epidural abscess: urgent gadolinium MRI of the WHOLE spine" + (deficit ? " — emergency (neurological deficit)." : " today.") + " Blood cultures ×2 now.");
          else L.push("Low suspicion: reassess; MRI if back pain with fever, CRP rise or risk factor.");
          if (deficit) L.push("Start IV vancomycin + ceftriaxone after cultures; alert neurosurgery.");
          return L;
        }
        L.push("Confirmed SEA: IV vancomycin (or cloxacillin) + ceftriaxone until culture result; 6–8 weeks total.");
        L.push(deficit ? "Neurological deficit: emergency surgical decompression." : "Neurologically intact: antibiotics ± CT-guided aspiration with neuro checks every 4–6 h; surgery at any deterioration" + (g("rad") ? " (radicular pain — higher failure risk)." : "."));
        L.push("Echocardiography if S. aureus; check for endocarditis and other foci.");
        return L;
      });
    }
  });
})();
