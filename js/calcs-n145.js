/* Calculators for batch N-145 (22 Dec 2026): refluxstep, nldoplan, ophneo, kocher, hypernat.
   Sources as named on each page: NICE NG1 (stepped care, red flags, no PPI for isolated regurgitation, &gt; 150 mL/kg/day overfeeding);
   PEDIG/Olmsted CNLDO data (probing 9–15 months); CDC 2021 neonatal gonococcal (ceftriaxone 25–50 mg/kg max 250 mg), chlamydia
   (azithromycin 20 mg/kg × 3 d / erythromycin 12.5 mg/kg 6-hourly × 14 d); Kocher 1999 (probabilities recalled); RCH hypernatraemia
   (≤ 0.5 mmol/L/h, 48 h; neonatal maintenance volumes recalled). */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  const f1 = x => (Math.round(x * 10) / 10).toString();

  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

    refluxstep(el, U) {
      el.innerHTML = `<h4>Infant reflux: stepped care (NICE NG1)</h4>
<div class="row">${sel("feed", "Feeding", [["bf", "Breastfed"], ["ff", "Formula-fed"], ["mix", "Mixed"]])}${num("wt", "Weight (kg)", "e.g. 4.5")}${num("vol", "Formula per day (mL)", "e.g. 750")}${num("age", "Age (months)", "e.g. 2")}${sel("step", "Steps already tried (formula)", [["0", "None"], ["1", "Smaller, more frequent feeds"], ["2", "Thickened formula"], ["3", "Alginate trial"]])}</div>
<div class="checks">${chk("bile", "Bile-stained vomit")}${chk("proj", "Projectile vomiting")}${chk("blood", "Blood in vomit or melaena")}${chk("unwell", "Fever / unwell / bulging fontanelle")}${chk("falt", "Faltering growth")}${chk("dist", "Marked distress with feeds / feed refusal")}${chk("cmpa", "Eczema, blood/mucus in stool, atopic family")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const w = parseFloat(v("wt")), vol = parseFloat(v("vol")), a = parseFloat(v("age")), st = parseInt(v("step"), 10), ff = v("feed") !== "bf", L = [];
        if ((!isNaN(w) && (w < 1 || w > 15)) || (!isNaN(vol) && (vol < 0 || vol > 2500)) || (!isNaN(a) && (a < 0 || a > 24))) { out.innerHTML = ul(["Check values."]); return; }
        if (g("bile")) L.push("<b>Bile-stained vomit</b>: surgical emergency (malrotation/volvulus) — urgent surgical referral.");
        if (g("proj")) L.push("Projectile vomiting: pyloric stenosis — ultrasound, electrolytes, gas.");
        if (g("blood")) L.push("Blood: assess for oesophagitis/bleeding — paediatric referral.");
        if (g("unwell")) L.push("Unwell/fever/fontanelle: not reflux — sepsis, UTI, meningitis, raised ICP assessment.");
        if (!isNaN(a) && (a > 12)) L.push("Regurgitation persisting after 1 year: refer.");
        if (L.length) { out.innerHTML = ul(L); return; }
        if (ff && !isNaN(w) && !isNaN(vol)) {
          const pk = vol / w;
          L.push(`Formula intake ${Math.round(pk)} mL/kg/day${pk > 150 ? " — <b>overfeeding</b>: reduce towards ~150 mL/kg/day" : ""}.`);
        }
        if (!g("dist") && !g("falt")) L.push("Happy spitter: <b>reassure</b>; resolves in 90% before 1 year; back to sleep.");
        else {
          if (!ff) L.push("Breastfed with distress: breastfeeding assessment (position, attachment); then alginate trial 1–2 weeks.");
          else L.push(["Next: smaller, more frequent feeds.", "Next: trial of thickened formula.", "Next: stop thickener; alginate trial 1–2 weeks.", "Steps failed: consider 4-week PPI/H2RA trial (overt regurgitation with distress, feeding difficulty or faltering growth) or specialist referral."][st] || "");
          if (g("falt")) L.push("Faltering growth: weigh, urine culture, paediatric review.");
        }
        if (g("cmpa")) L.push("Consider cow's milk protein allergy: 2–4 week milk-free trial (maternal diet if breastfed / extensively hydrolysed formula).");
        L.push("No PPI/H2RA for regurgitation alone.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    nldoplan(el, U) {
      el.innerHTML = `<h4>Blocked tear duct: plan</h4>
<div class="row">${num("age", "Age (months)", "e.g. 10")}${sel("side", "Side", [["1", "One eye"], ["2", "Both eyes"]])}</div>
<div class="checks">${chk("cloud", "Cloudy/large cornea, photophobia")}${chk("lump", "Swelling over sac at inner corner")}${chk("red", "Red, tender swelling / fever")}${chk("pus", "Purulent discharge")}${chk("redeye", "Red conjunctiva, first 4 weeks")}${chk("probed", "Probing already done, still watering")}${chk("down", "Down syndrome / craniofacial anomaly")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => U.$(`[data-k=${k}]`, el).value, g = k => U.$(`[data-k=${k}]`, el).checked;
        const a = parseFloat(v("age")), L = [];
        if (!isNaN(a) && (a < 0 || a > 120)) { out.innerHTML = ul(["Check values."]); return; }
        if (g("cloud")) L.push("<b>Possible congenital glaucoma</b>: same-day ophthalmology.");
        if (g("red")) L.push("<b>Acute dacryocystitis</b>: urgent — systemic antibiotics (IV in neonates), ophthalmology.");
        else if (g("lump")) L.push("<b>Dacryocystocele</b>: urgent ophthalmology/ENT (nasal obstruction, infection risk).");
        if (g("redeye")) L.push("Red eye in first 4 weeks: consider <b>neonatal conjunctivitis</b> — swab, Gram stain.");
        if (L.length) { out.innerHTML = ul(L); return; }
        if (g("probed")) L.push("Failed probing: refer for repeat probing, intubation or balloon dacryoplasty.");
        else if (isNaN(a)) L.push("Enter age.");
        else if (a < 9) L.push("Under 9 months: lacrimal sac massage several times daily, clean with boiled cooled water; most resolve.");
        else if (a < 12) L.push("9–12 months: continue massage; refer for probing if still daily symptoms (best window 9–15 months).");
        else if (a < 15) L.push("12–15 months: <b>refer for probing now</b>.");
        else L.push("≥ 15 months: refer for probing — success lower than at 12–14 months; may need intubation.");
        if (g("pus")) L.push("Purulent discharge: topical antibiotic course.");
        if (v("side") === "2" || g("down")) L.push("Bilateral disease or Down syndrome: lower probing success — specialist plan.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    ophneo(el, U) {
      el.innerHTML = `<h4>Neonatal conjunctivitis</h4>
<div class="row">${num("day", "Day of life at onset", "e.g. 3")}${num("wt", "Weight (kg)", "e.g. 3.1")}</div>
<div class="checks">${chk("pus", "Copious pus, marked lid swelling")}${chk("gram", "Gram-negative intracellular diplococci")}${chk("chl", "Chlamydia NAAT positive")}${chk("ves", "Vesicles / corneal clouding")}${chk("unwell", "Systemically unwell / fever")}${chk("cough", "Cough or fast breathing")}${chk("ca", "Needs IV calcium / jaundiced preterm")}${chk("proph", "Prophylaxis given in last 24 h, mild redness")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const d = v("day"), w = v("wt"), L = [];
        if ((!isNaN(d) && (d < 0 || d > 60)) || (!isNaN(w) && (w < 0.4 || w > 7))) { out.innerHTML = ul(["Check values."]); return; }
        const gc = g("gram") || (g("pus") && !isNaN(d) && d >= 2 && d <= 5);
        if (g("proph") && !isNaN(d) && d <= 1 && !g("pus")) L.push("Likely <b>chemical conjunctivitis</b>: observe, settles in 48 h.");
        if (gc) {
          let dose = "25–50 mg/kg (max 250 mg)";
          if (!isNaN(w)) dose = `${Math.min(250, Math.round(w * 25))}–${Math.min(250, Math.round(w * 50))} mg`;
          L.push(`<b>Gonococcal</b> (suspected): admit; ${g("ca") ? "<b>cefotaxime 100 mg/kg</b> single dose (IV calcium/jaundiced preterm)" + (!isNaN(w) ? ` = ${Math.round(w * 100)} mg` : "") : `<b>ceftriaxone ${dose}</b> IV/IM single dose`}; hourly saline irrigation; ophthalmology; test/treat parents.`);
        }
        if (g("chl") || (!gc && !isNaN(d) && d >= 5 && d <= 14 && !g("ves"))) {
          const az = !isNaN(w) ? ` = ${Math.round(w * 20)} mg` : "", er = !isNaN(w) ? ` = ${f1(w * 12.5)} mg` : "";
          L.push(`<b>Chlamydial</b>${g("chl") ? "" : " likely (send NAAT)"}: azithromycin 20 mg/kg once daily × 3 days${az}, or erythromycin 12.5 mg/kg 6-hourly × 14 days${er}; may need second course; treat parents.`);
        }
        if (g("ves")) L.push("<b>HSV</b> possible: PCR, IV aciclovir, urgent ophthalmology.");
        if (g("unwell")) L.push("Unwell: blood culture, consider LP — disseminated infection/sepsis.");
        if (g("cough")) L.push("Cough/tachypnoea: chlamydial pneumonia — chest X-ray, systemic macrolide.");
        if (!L.length) L.push(isNaN(d) ? "Enter day of onset." : "Mild non-specific: swab (Gram, culture, NAAT); clean; topical antibiotic; review in 24–48 h.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    kocher(el, U) {
      el.innerHTML = `<h4>Kocher criteria (septic arthritis vs transient synovitis)</h4>
<div class="row">${num("t", "Highest temperature (°C)", "e.g. 38.9")}${num("esr", "ESR (mm/h)", "e.g. 45")}${num("wbc", "WBC (×10⁹/L)", "e.g. 13")}${num("crp", "CRP (mg/L)", "e.g. 25")}${num("age", "Age (years)", "e.g. 4")}${num("dur", "Duration (days)", "e.g. 2")}</div>
<div class="checks">${chk("nwb", "Cannot bear weight")}${chk("night", "Night pain, pallor, bruising or weight loss")}${chk("nai", "Concerns about injury pattern / history")}${chk("knee", "Adolescent, hip/knee pain, reduced internal rotation")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const t = v("t"), e = v("esr"), w = v("wbc"), c = v("crp"), a = v("age"), du = v("dur"), L = [];
        if ((!isNaN(t) && (t < 34 || t > 43)) || (!isNaN(e) && (e < 0 || e > 150)) || (!isNaN(w) && (w < 0 || w > 100)) || (!isNaN(c) && (c < 0 || c > 500)) || (!isNaN(a) && (a < 0 || a > 18)) || (!isNaN(du) && (du < 0 || du > 365))) { out.innerHTML = ul(["Check values."]); return; }
        let n = 0; const got = [];
        if (t > 38.5) { n++; got.push("fever"); } if (g("nwb")) { n++; got.push("non-weight-bearing"); } if (e > 40) { n++; got.push("ESR &gt; 40"); } if (w > 12) { n++; got.push("WBC &gt; 12"); }
        const p = ["&lt; 0.2%", "~3%", "~40%", "~93%", "~99.6%"][n];
        L.push(`Kocher <b>${n}/4</b>${got.length ? " (" + got.join(", ") + ")" : ""}: septic arthritis probability ${p} (original 1999 cohort; lower in validation studies).`);
        if (c > 20) L.push("CRP &gt; 20 mg/L: adds to septic arthritis risk.");
        if (n >= 2 || (n >= 1 && c > 20)) L.push("<b>Urgent</b>: hip ultrasound and ultrasound-guided aspiration, blood culture, orthopaedics; IV antibiotics after samples.");
        else if (n === 1) L.push("Intermediate: ultrasound, repeat bloods, observe closely; senior review.");
        else L.push("Low risk: likely transient synovitis — NSAID, review in 24–48 h; return if fever or worse.");
        if (g("knee") || (!isNaN(a) && a >= 10 && !(n >= 2))) L.push("Age ≥ 10 / reduced internal rotation: X-ray both hips AP + frog-leg lateral for <b>SUFE</b>.");
        if (!isNaN(a) && a >= 4 && a <= 10 && !isNaN(du) && du > 14) L.push("Age 4–10 with limp &gt; 2 weeks: X-ray for Perthes.");
        if (g("night")) L.push("Night pain/pallor/bruising: FBC + film, X-ray — exclude leukaemia/tumour.");
        if (g("nai")) L.push("Safeguarding concern: senior review, skeletal survey per protocol.");
        if (!isNaN(du) && du > 42) L.push("Limp &gt; 6 weeks: chronic — investigate (JIA, Perthes, TB, tumour).");
        else if (!isNaN(du) && du > 7) L.push("Limp &gt; 7 days: orthopaedic consultation.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    },

    hypernat(el, U) {
      el.innerHTML = `<h4>Neonatal hypernatraemic dehydration: 48-hour plan</h4>
<div class="row">${num("bw", "Birth weight (g)", "e.g. 3200")}${num("cw", "Current weight (g)", "e.g. 2750")}${num("na", "Serum sodium (mmol/L)", "e.g. 158")}${num("day", "Age (days)", "e.g. 5")}</div>
<div class="checks">${chk("shock", "Shocked (poor perfusion, CRT &gt; 3 s, hypotension)")}${chk("seiz", "Seizures / encephalopathy")}${chk("ent", "Tolerating enteral (NG) feeds")}</div>
<div class="out" aria-live="polite"></div>`;
      const out = U.$(".out", el);
      const go = () => {
        const v = k => parseFloat(U.$(`[data-k=${k}]`, el).value), g = k => U.$(`[data-k=${k}]`, el).checked;
        const bw = v("bw"), cw = v("cw"), na = v("na"), d = v("day"), L = [];
        if ((!isNaN(bw) && (bw < 500 || bw > 6000)) || (!isNaN(cw) && (cw < 400 || cw > 7000)) || (!isNaN(na) && (na < 110 || na > 200)) || (!isNaN(d) && (d < 0 || d > 42))) { out.innerHTML = ul(["Check values."]); return; }
        if (isNaN(bw) || isNaN(cw)) { out.innerHTML = ul(["Enter birth and current weight."]); return; }
        const lossPct = (bw - cw) / bw * 100, kg = bw / 1000;
        L.push(`Weight loss <b>${f1(lossPct)}%</b> (${Math.round(bw - cw)} g)${lossPct > 10 ? " — excessive (&gt; 10%)" : ""}.`);
        if (g("shock")) L.push(`<b>Shock</b>: 0.9% sodium chloride 10 mL/kg = ${Math.round(kg * 10)} mL bolus, reassess, repeat if needed.`);
        if (!isNaN(na)) {
          if (na <= 145) L.push("Sodium normal: supervised feeding, lactation support, daily weight.");
          else {
            const def = Math.max(0, bw - cw);
            const mPerKg = isNaN(d) ? 150 : d <= 1 ? 60 : d === 2 ? 80 : d === 3 ? 100 : d === 4 ? 120 : 150;
            const maint48 = mPerKg * kg * 2, tot = def + maint48;
            L.push(`Sodium ${na} mmol/L${na >= 160 ? " — <b>severe</b>" : na >= 150 ? " — moderate" : " — mild"}.`);
            if (na < 150 && !g("shock") && !g("seiz")) L.push("Mild and well: supervised breastfeeding with top-ups (expressed milk/formula), recheck sodium in 12–24 h.");
            else {
              L.push(`48-h volume ≈ deficit ${Math.round(def)} mL + maintenance ${Math.round(maint48)} mL (${mPerKg} mL/kg/day, recalled) = <b>${Math.round(tot)} mL</b> ≈ <b>${f1(tot / 48)} mL/h</b> (subtract any boluses).`);
              L.push(g("ent") ? "Give enterally (NG expressed milk/formula) if tolerated; IV 0.9% NaCl + glucose if not." : "IV 0.9% sodium chloride with 5–10% glucose (RCH).");
              const hrs = (na - 145) / 0.5;
              L.push(`Target fall ≤ 0.5 mmol/L/h (≤ 12/day): normal sodium no sooner than <b>${Math.round(hrs)} h</b>${hrs > 48 ? " — correction will take longer than 48 h" : ""}. U&amp;E every 4 h; slow fluids if falling faster.`);
            }
          }
        }
        if (g("seiz")) L.push("Seizures: treat; check glucose, calcium and whether sodium fell too fast (cerebral oedema); cranial imaging.");
        out.innerHTML = ul(L);
      };
      wire(el, go);
    }
  });
})();
