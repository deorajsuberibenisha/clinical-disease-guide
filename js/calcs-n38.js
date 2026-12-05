/* New-disease batch N-38 calculators (5 Dec 2026). File: js/calcs-n38.js — peplan, plagioplan, colicplan, nappyplan, travelsick.
   peplan: ISSM 2014 definition + guideline update; EAU sexual and reproductive health guideline. plagioplan: Jung & Yun 2020
   (cranial vault asymmetry, CVAI) + APTA CMT guideline 2018 + Merck craniosynostosis. colicplan: Merck colic 2026 + Ellwood BMJ Open 2020.
   nappyplan: Bhutan STG 2024 §16.2.3 + Bonifaz Mycopathologia 2016. travelsick: Merck motion sickness 2026 + NEML 2025. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const num = (k, t, ph) => `<label>${t}<input type="number" inputmode="decimal" data-k="${k}" placeholder="${ph}"></label>`;
  const ul = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const wire = (el, go) => { el.addEventListener("input", go); el.addEventListener("change", go); go(); };
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  peplan(el, U) {
    el.innerHTML = `<h4>Premature ejaculation: type and treatment ladder (ISSM 2014; EAU)</h4><div class="row">${sel("on", "Onset", [["life", "Since first sexual experiences"], ["acq", "New, after previously normal"]])}${sel("lat", "Usual time from penetration to ejaculation", [["1", "About 1 minute or less"], ["3", "About 1–3 minutes"], ["4", "More than 3 minutes"]])}</div><div class="checks" style="margin-top:8px">${chk("ctl", "Cannot delay ejaculation on all or nearly all occasions")}${chk("dis", "Distress, frustration or avoidance of sex")}${chk("ed", "Difficulty getting or keeping erections")}${chk("pro", "Pelvic/perineal pain or urinary symptoms (prostatitis)")}${chk("thy", "Weight loss, tremor, palpitations (thyroid)")}${chk("tried", "Behavioural techniques and one drug already tried without success")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), on = g("on").value, lat = g("lat").value;
      const L = [];
      const crit = c("ctl") && c("dis");
      if (!crit) L.push("PE needs <b>both</b> poor control and negative consequences (ISSM). Without them: education and reassurance; review.");
      else if (on === "life" && lat === "1") L.push("<b>Lifelong PE</b> (ISSM criteria met).");
      else if (on === "acq" && lat !== "4") L.push("<b>Acquired PE</b> (ISSM criteria met).");
      else L.push("Latency longer than ISSM cut-offs — consider variable or subjective PE: education, behavioural techniques, couple counselling.");
      const causes = [c("ed") && "erectile dysfunction", c("pro") && "prostatitis (urine dip and culture)", c("thy") && "hyperthyroidism (TSH)"].filter(Boolean);
      if (causes.length) L.push("<b>Treat first</b> (EAU): " + causes.join(", ") + ".");
      if (crit) {
        L.push("Step 1: education, stop–start or squeeze techniques, involve partner.");
        L.push("Step 2: topical lidocaine (± prilocaine) before sex, OR daily SSRI — fluoxetine 20–40 mg (NEML), paroxetine or sertraline; OR dapoxetine 30–60 mg 1–2 h before sex where available.");
        if (c("tried")) L.push("Step 3: switch or combine (SSRI + topical; clomipramine daily or on demand); PDE5 inhibitor (EAU); tramadol only with caution; psychosexual or couple therapy; urology/sexual medicine referral.");
      }
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  plagioplan(el, U) {
    el.innerHTML = `<h4>Flat head: severity and plan (Jung & Yun 2020; APTA 2018)</h4><div class="row">${num("d1", "Longer cranial diagonal (mm)", "e.g. 140")}${num("d2", "Shorter cranial diagonal (mm)", "e.g. 130")}${num("age", "Age (months)", "e.g. 4")}</div><div class="checks" style="margin-top:8px">${chk("tort", "Head tilt or reduced neck rotation (torticollis)")}${chk("mass", "Lump in the sternocleidomastoid")}${chk("orb", "Asymmetric eyes/orbits, forehead flattening, or ridge over a suture")}${chk("worse", "Getting worse despite repositioning")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const v1 = g("d1").value, v2 = g("d2").value, va = g("age").value;
      const L = [];
      if (c("orb")) L.push("<b>Possible craniosynostosis</b> — skull imaging and neurosurgical/craniofacial referral (Merck).");
      if (v1 !== "" && v2 !== "") {
        const a = parseFloat(v1), b = parseFloat(v2);
        if (isNaN(a) || isNaN(b) || a < 80 || b < 80 || a > 250 || b > 250) { out.innerHTML = "<p style='margin:0'>Enter diagonals between 80 and 250 mm.</p>"; return; }
        const hi = Math.max(a, b), lo = Math.min(a, b), d = hi - lo, cvai = d / lo * 100;
        const sev = d > 12 ? "severe" : d >= 9 ? "mild–moderate" : "below the mild range";
        L.push(`Cranial vault asymmetry <b>${d.toFixed(1)} mm</b>, CVAI <b>${cvai.toFixed(1)}</b> → <b>${sev}</b> (graded by mm: 9–12 mm mild–moderate, > 12 mm severe). CVAI is shown for monitoring; Jung & Yun call CVAI > 3.5 severe, which is stricter than the mm grading.`);
        if (sev === "severe") L.push("Severe: repositioning + physiotherapy; helmet is most effective if started before 12 months and weak after 18 months (not available in Bhutan — specialist referral).");
      } else L.push("Enter both diagonals to grade severity (optional).");
      if (va !== "") {
        const m = parseFloat(va);
        if (isNaN(m) || m < 0 || m > 36) { out.innerHTML = "<p style='margin:0'>Enter age 0–36 months.</p>"; return; }
        if (m > 18) L.push("Over 18 months: little further correction from skull growth — focus on neck function; specialist review if marked.");
        else if (m >= 12) L.push("12–18 months: skull growth slowing — act now.");
      }
      if (c("tort") || c("mass")) L.push("<b>Torticollis</b>: physiotherapy now — neck stretching (PROM), active turning, symmetrical movement, positioning, parent teaching (APTA). Examine the hips." + (c("mass") ? " Ultrasound the neck lump if unsure." : ""));
      L.push("Everyone: back to sleep, alternate head side each sleep, toys/light on the non-preferred side, supervised tummy time when awake.");
      if (c("worse")) L.push("Worsening despite care → physician review (APTA) and specialist assessment.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  colicplan(el, U) {
    el.innerHTML = `<h4>Crying baby: colic or something else? (Merck 2026; Ellwood 2020)</h4><div class="row">${num("wk", "Age (weeks)", "e.g. 6")}${num("hr", "Crying hours per day", "e.g. 3")}${sel("feed", "Feeding", [["bf", "Breastfed"], ["ff", "Formula / mixed"]])}</div><div class="checks" style="margin-top:8px">${chk("vom", "Green, bloody or projectile vomiting")}${chk("stool", "Blood or mucus in stool")}${chk("temp", "Fever or low temperature")}${chk("resp", "Breathing difficulty")}${chk("leth", "Lethargy, weak cry, bulging fontanelle")}${chk("wt", "Poor weight gain")}${chk("bruise", "Bruising or injury")}${chk("allergy", "Eczema, frequent vomiting or family allergy (cow's milk?)")}${chk("parent", "Parent exhausted, depressed or 'can't cope'")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el);
      const wv = g("wk").value, hv = g("hr").value;
      if (wv === "") { out.innerHTML = "<p style='margin:0'>Enter the baby's age in weeks.</p>"; return; }
      const w = parseFloat(wv), h = hv === "" ? NaN : parseFloat(hv);
      if (isNaN(w) || w < 0 || w > 104) { out.innerHTML = "<p style='margin:0'>Enter age 0–104 weeks.</p>"; return; }
      if (hv !== "" && (isNaN(h) || h < 0 || h > 24)) { out.innerHTML = "<p style='margin:0'>Enter crying hours 0–24.</p>"; return; }
      const L = [];
      const red = ["vom", "stool", "temp", "resp", "leth", "wt"].filter(c);
      if (c("bruise")) L.push("<b>Bruising/injury → safeguarding</b>: full examination, skeletal survey, child protection (see child abuse page).");
      if (red.length) L.push(`<b>Red flag present (${red.length})</b> — not simple colic. Examine fully; urgent assessment: ${c("vom") ? "green vomit = surgical emergency; " : ""}${c("temp") || c("leth") ? "sepsis/meningitis work-up; " : ""}urine test; treat cause.`);
      else {
        if (w > 21) L.push("Older than about 5 months — colic unlikely (Rome IV < 5 months; Merck ends by 3–4 months). Look for another cause.");
        else if (!isNaN(h) && h >= 3) L.push("<b>Fits colic</b> if examination is normal (Wessel: ≥ 3 h/day, ≥ 3 days/week, > 3 weeks). Peak about 6 weeks; ends by 3–4 months.");
        else L.push("Crying within the normal range (up to ~3 h/day at 6 weeks, Merck). Reassure; check feeding and sleep.");
        L.push("Plan: reassure; hold, rock, swaddle, pacifier, white noise; lay in cot awake; no tests unless findings. Simethicone does not work.");
        if (g("feed").value === "bf") L.push("Breastfed: continue breastfeeding; L. reuteri probiotic may reduce crying (Ellwood).");
        else L.push("Formula-fed: check preparation and feed duration (teat with smaller holes if feeds < 15–20 min); avoid frequent formula changes.");
        if (c("allergy")) L.push("Allergy features: time-limited trial — mother excludes cow's milk, or hypoallergenic formula (Merck).");
      }
      if (c("parent")) L.push("<b>Support the parent</b>: rest, family help, screen for postnatal depression; safe to put the baby down and step away — <b>never shake</b>.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  nappyplan(el, U) {
    el.innerHTML = `<h4>Nappy rash helper (Bhutan STG §16.2.3; Bonifaz 2016)</h4><div class="checks">${chk("folds", "Skin folds involved")}${chk("sat", "Satellite spots (papules or pustules) beyond the edge")}${chk("abx", "Recent antibiotics")}${chk("days", "Present more than a few days despite good care")}${chk("thrush", "White patches in the mouth")}${chk("crust", "Honey crusts, blisters or pus")}${chk("fever", "Fever or unwell")}${chk("severe", "Very inflamed, raw or eroded")}${chk("else", "Rash elsewhere (scalp, face, around mouth) or diarrhoea")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const L = [];
      if (c("fever") || c("crust")) L.push("<b>Possible bacterial infection</b> — swab; treat per skin infection guidance; review same day if unwell or febrile.");
      const cand = c("folds") || c("sat") || c("thrush") || (c("abx") && c("days"));
      if (cand) L.push("<b>Candida likely</b> — miconazole 2% cream (NEML; STG) on the rash; continue a few days after clearing; barrier only after candida is treated (Bonifaz)." + (c("thrush") ? " Treat oral thrush (nystatin) and check mother's nipples if breastfeeding." : ""));
      else L.push("<b>Irritant nappy rash</b> (folds spared) — dry care and zinc/petroleum barrier at every change (STG).");
      if (c("severe")) L.push("Very inflamed: hydrocortisone 1% for a few days only. Never potent steroids under a nappy.");
      if (c("else")) L.push("Rash elsewhere or diarrhoea: consider seborrhoeic dermatitis, psoriasis, zinc deficiency, scabies — review diagnosis.");
      L.push("Everyone: change often day and night, warm water, pat dry, nappy-free time, no plastic pants, wash cloth napkins well.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  },

  travelsick(el, U) {
    el.innerHTML = `<h4>Motion sickness: travel plan (Merck 2026)</h4><div class="row">${sel("who", "Traveller", [["a", "Adult (not driving)"], ["d", "Driver"], ["c", "Child 2–12 years"], ["i", "Child under 2"], ["p", "Pregnant woman"], ["e", "Older adult (65+)"]])}${sel("st", "Now", [["pre", "Planning the journey"], ["vom", "Already vomiting"]])}</div><div class="checks" style="margin-top:8px">${chk("neuro", "Headache, weakness, speech or vision change, or first-ever episode in an older adult")}${chk("glau", "Angle-closure glaucoma or urinary retention")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, out = U.$(".out", el), who = g("who").value;
      if (c("neuro")) { out.innerHTML = ul(["<b>Not typical motion sickness</b> — urgent assessment for stroke or intracranial bleed (Merck)."]); return; }
      const L = ["Front seat, look at the horizon/road, no reading or phones, fresh air, light bland snacks, no alcohol, recline with head supported; stop for breaks."];
      if (g("st").value === "vom") L.push("Vomiting already: oral tablets work poorly — stop and rest; antiemetic by injection or suppository (promethazine IM in adults, ondansetron for severe vomiting); sips of fluid; IV fluids if prolonged.");
      if (who === "d") L.push("<b>Driver: no sedating medicines.</b> Driving itself reduces symptoms.");
      else if (who === "i") L.push("Under 2: motion sickness is rare; <b>no promethazine</b> (respiratory depression). Non-drug measures only.");
      else if (who === "c") L.push("Child 2–12: most susceptible. Promethazine weight-based about 1 h before (NEML; drug card). No scopolamine patch ≤ 12 years.");
      else if (who === "p") L.push("Pregnancy: treat as early-pregnancy nausea (Merck); non-drug measures first; check drug card before any medicine.");
      else if (who === "e") L.push("Older adult: lowest dose of a sedating antihistamine; avoid scopolamine (confusion, retention). New symptoms → exclude stroke.");
      else L.push("Adult: promethazine or cinnarizine (NEML) about 1 h before departure; scopolamine patch behind the ear 4 h before (lasts 72 h) where available.");
      if (c("glau")) L.push("Glaucoma/retention: avoid scopolamine and strongly anticholinergic drugs.");
      out.innerHTML = ul(L);
    };
    wire(el, go);
  }

  });
})();
