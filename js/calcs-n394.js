/* N-394 calculators: caftcalc, ktxcalc, cblcalc, rbfcalc, merscalc */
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
    caftcalc(el, U) {
      build(el, U, "After cataract surgery", [["days", "Days since surgery", "e.g. 3"], ["va", "Vision now: lines lost vs first post-op check (0 = same)", "e.g. 0"]], [["pain", "Increasing pain"], ["red", "Increasing redness or discharge"], ["hypo", "Hypopyon (pus level)"], ["halo", "Haloes, nausea, headache"], ["flash", "Flashes, new floaters or curtain"], ["itch", "Itchy, red eyelids only"], ["blur", "Gradual blur or glare"]], (v, g) => {
        const d = v("days"), a = v("va"), L = [];
        if (!n(d) || d < 0 || d > 20000 || !n(a) || a < 0 || a > 12) return null;
        if (g("hypo") || (g("pain") && (a >= 2 || g("red")))) { L.push("Possible endophthalmitis" + (d <= 14 ? " (day " + d + ")" : "") + ": SAME-DAY ophthalmology — tap and intravitreal antibiotics. Do not just give drops."); return L; }
        if (g("flash")) L.push("Flashes/floaters/curtain: same-day retinal examination (retinal detachment).");
        if (g("halo") && d <= 7) L.push("Haloes, nausea early after surgery: check pressure today (raised IOP).");
        if (a >= 2 && d >= 21 && d <= 120) L.push("Vision fell " + a + " lines at week " + Math.round(d / 7) + ": suspect cystoid macular oedema — OCT, NSAID + steroid drops.");
        if (g("blur") && d > 90) L.push("Gradual blur months later: posterior capsule opacification likely — YAG laser referral.");
        if (g("itch") && !g("pain")) L.push("Itchy lids only: likely drop allergy — review drops with eye team.");
        if (!L.length) L.push(a >= 2 ? "Vision worse by " + a + " lines: ophthalmology review within 24 h." : "No warning signs: continue drops as prescribed; return if pain, redness or falling vision.");
        return L;
      });
    },
    ktxcalc(el, U) {
      build(el, U, "Corneal graft problem", [["mon", "Months since transplant", "e.g. 8"], ["stop", "Days since steroid drops reduced/stopped (0 = not changed)", "e.g. 0"]], [["r", "Redness"], ["s", "Sensitivity to light"], ["vi", "Visual loss"], ["p", "Pain"], ["inf", "White spot/ulcer on graft"], ["sut", "Loose or broken suture"], ["hsv", "History of herpes keratitis"], ["risk", "Vessels in host cornea or previous rejection"]], (v, g) => {
        const m = v("mon"), s = v("stop"), L = [];
        if (!n(m) || m < 0 || m > 600 || !n(s) || s < 0 || s > 3650) return null;
        const rsvp = ["r", "s", "vi", "p"].filter(k => g(k)).length;
        if (g("inf")) L.push("Graft infiltrate/ulcer: treat as infection first — same-day scrape and culture, intensive antibiotic drops; specialist decides steroids.");
        if (g("sut")) L.push("Loose/broken suture: same-day removal with antibiotic cover (infection and rejection risk).");
        if (rsvp >= 1 && !g("inf")) {
          L.push("RSVP " + rsvp + "/4: possible rejection — same-day ophthalmology; intensive steroid drops (e.g. prednisolone acetate 1% hourly) once infection excluded.");
          if (s > 0 && s <= 60) L.push("Drops reduced/stopped " + s + " days ago: common trigger of rejection.");
          if (g("risk") || m < 12) L.push("High-risk graft" + (m < 12 ? " (first year)" : "") + ": consider systemic steroid.");
        }
        if (g("hsv") && rsvp) L.push("HSV history: exclude dendritic ulcer; aciclovir cover with steroids.");
        if (!L.length) L.push("No warning signs: continue drops as prescribed; teach RSVP.");
        return L;
      });
    },
    cblcalc(el, U) {
      build(el, U, "Sudden bilateral visual loss", [["hrs", "Hours since onset", "e.g. 3"], ["sbp", "Systolic BP (mmHg)", "e.g. 150"], ["glu", "Glucose (mmol/L)", "e.g. 6"]], [["pup", "Pupils react normally and fundi normal"], ["preg", "Pregnant or within 6 weeks postpartum"], ["drug", "On ciclosporin/tacrolimus/chemotherapy"], ["arrest", "After cardiac arrest or hypoxia"], ["sz", "Seizure"], ["brain", "Vertigo, diplopia, ataxia or drowsiness"], ["deny", "Denies being blind"]], (v, g) => {
        const h = v("hrs"), b = v("sbp"), gl = v("glu"), L = [];
        if (!n(h) || h < 0 || h > 10000 || !n(b) || b < 50 || b > 300 || !n(gl) || gl < 0.5 || gl > 60) return null;
        if (gl < 3.5) { L.push("Glucose " + gl + ": treat hypoglycaemia now, then reassess vision."); }
        if (!g("pup")) L.push("Abnormal pupils or fundi: ocular/optic nerve cause — urgent ophthalmology as well.");
        else L.push("Normal pupils and fundi: cortical (occipital) cause likely — do not label functional; urgent CT/MRI.");
        if (g("brain") || (h <= 24 && !g("arrest") && !g("drug") && !g("preg"))) L.push(h <= 24 ? "Within " + h + " h: stroke team now — CT angiography for basilar occlusion (thrombolysis/thrombectomy)." : "Posterior circulation signs: stroke work-up.");
        if (g("preg") && b >= 140) L.push("Pregnant/postpartum with SBP " + b + ": eclampsia/PRES — magnesium sulfate, BP control, obstetrics.");
        else if (b >= 180 || g("drug")) L.push("SBP " + b + (g("drug") ? " / calcineurin or chemotherapy drug" : "") + ": PRES likely — controlled BP reduction, review drug, MRI.");
        if (g("arrest")) L.push("Post-hypoxic: MRI; prognosis guarded.");
        if (g("sz")) L.push("Seizure: EEG; occipital seizures can cause transient blindness.");
        if (g("deny")) L.push("Anton syndrome: supervise mobility, prevent falls.");
        return L;
      });
    },
    rbfcalc(el, U) {
      build(el, U, "Rat-bite fever treatment", [["age", "Age (years)", "e.g. 10"], ["wt", "Weight (kg)", "e.g. 30"], ["days", "Days since rat bite/contact", "e.g. 7"]], [["fever", "Fever"], ["rash", "Rash on hands/feet"], ["joint", "Joint pain or swelling"], ["murmur", "New murmur"], ["allergy", "Penicillin allergy (non-severe or severe)"], ["preg", "Pregnant"]], (v, g) => {
        const a = v("age"), w = v("wt"), d = v("days"), L = [];
        if (!n(a) || a < 0 || a > 110 || !n(w) || w < 2 || w > 250 || !n(d) || d < 0 || d > 120) return null;
        const child = a < 12 && w < 40;
        if (!g("fever")) { L.push("No fever: wound care, tetanus check; some give 3 days oral amoxicillin prophylaxis after a rat bite."); return L; }
        if (d > 30) L.push("Contact " + d + " days ago: rat-bite fever less likely (usually within 3 weeks); consider other causes.");
        L.push("Blood cultures (tell the lab: Streptobacillus), joint aspirate if swollen.");
        if (g("murmur")) L.push("New murmur: echo — endocarditis: high-dose penicillin + gentamicin 4 weeks.");
        if (g("allergy") && !g("preg")) L.push("Penicillin allergy: doxycycline " + (child ? Math.round(w * 2.2) + " mg (2.2 mg/kg)" : "100 mg") + " twice daily for 14 days.");
        else if (g("allergy")) L.push("Pregnant with penicillin allergy: specialist advice (ceftriaxone if allergy not severe).");
        else L.push("Benzylpenicillin IV " + (child ? Math.round(w * 50) + " mg (50 mg/kg) 6-hourly" : "1.2 g 4–6-hourly") + " for 5–7 days, then oral amoxicillin to complete 14 days.");
        if (g("joint")) L.push("Swollen joint: exclude septic arthritis — drainage if pus.");
        return L;
      });
    },
    merscalc(el, U) {
      build(el, U, "MERS screen", [["days", "Days since leaving Arabian Peninsula / exposure", "e.g. 5"], ["temp", "Temperature (°C)", "e.g. 38.5"]], [["resp", "Cough or breathlessness"], ["pneu", "Pneumonia on X-ray / ARDS"], ["camel", "Camel contact or raw camel milk"], ["hosp", "Visited a hospital there"], ["case", "Contact with a MERS case"]], (v, g) => {
        const d = v("days"), t = v("temp"), L = [];
        if (!n(d) || d < 0 || d > 365 || !n(t) || t < 33 || t > 43) return null;
        if (d > 14 && !g("case")) { L.push("Exposure " + d + " days ago (> 14 days): not at risk of MERS — usual care."); return L; }
        const fever = t >= 38, exp = g("camel") || g("hosp") || g("case");
        if ((fever || g("resp")) && (g("pneu") || exp)) L.push("Meets suspicion: isolate now (single room, N95/FFP, gown, gloves, eye protection); PCR on lower respiratory sample; notify public health immediately.");
        else if (fever && g("resp")) L.push("Febrile respiratory illness after travel without pneumonia/high-risk exposure: mask, test for COVID-19/influenza; consider MERS PCR per local policy.");
        else if (exp) L.push("High-risk exposure without symptoms: monitor temperature and symptoms to day 14; isolate and test if unwell.");
        else L.push("Low suspicion: usual care; advise return if fever or cough within 14 days.");
        return L;
      });
    }
  });
})();
