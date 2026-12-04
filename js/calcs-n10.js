/* New-disease batch N-10 calculators (4 Dec 2026). File: js/calcs-n10.js
   utipreg: NICE NG109 Table 2 / NG111 Table 2 (pregnancy); NEML 2025 (cefalexin 250 mg caps, ceftriaxone 1 g).
   quinsyplan: Merck 2026 + Galioto AFP 2017; child doses from drug cards (benzylpenicillin 50,000 U/kg q6h, metronidazole 7.5 mg/kg q8h,
   ceftriaxone 50–80 mg/kg max 2 g, amoxiclav 30 mg/kg/dose tds).
   rhinitisstep: Merck 2026 ARIA classes; fluticasone furoate + cetirizine label doses.
   ctsplan: Merck CTS (2025), DISTRICTS 2025. varicoseplan: NICE CG168. */
(function () {
  const sel = (k, t, o) => `<label>${t}<select data-k="${k}">${o.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>`;
  const chk = (k, t) => `<label class="chk"><input type="checkbox" data-k="${k}">${t}</label>`;
  const list = L => `<ul style="margin:0;padding-left:18px">${L.map(x => `<li>${x}</li>`).join("")}</ul>`;
  const rnd = (v, s) => Math.round(v / s) * s;
  window.EXTRA_CALCS = Object.assign(window.EXTRA_CALCS || {}, {

  utipreg(el, U) {
    el.innerHTML = `<h4>UTI in pregnancy: drug, dose and course (NICE NG109/NG111, NEML 2025)</h4><div class="row">${sel("type", "Type", [["asb", "Asymptomatic bacteriuria (culture positive)"], ["cys", "Cystitis (no fever, no loin pain)"], ["pyelo", "Fever / loin pain / vomiting"]])}<label>Gestation (weeks)<input type="number" step="any" data-k="ga" placeholder="e.g. 24"></label>${sel("cult", "Culture result", [["none", "Not yet / not available"], ["nitro", "Nitrofurantoin sensitive"], ["cefx", "Nitrofurantoin resistant, cefalexin sensitive"], ["amox", "Amoxicillin sensitive"], ["res", "Resistant to all three"]])}</div><div class="checks" style="margin-top:8px">${chk("g6pd", "G6PD deficiency")}${chk("egfr", "eGFR under 45 / kidney disease")}${chk("sepsis", "Sepsis signs: pulse over 100, SBP under 90, RR 22+, confusion")}${chk("pen", "Penicillin anaphylaxis")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, type = g("type").value, ga = U.num(g("ga")), cult = g("cult").value, out = U.$(".out", el);
      const L = [];
      if (type === "pyelo" || c("sepsis")) {
        L.push(`<b>Pyelonephritis — admit</b>${c("sepsis") ? " (sepsis: start the sepsis bundle now)" : ""}. Blood and urine cultures before the first dose.`);
        L.push(c("pen") ? "Penicillin anaphylaxis: get specialist/microbiology advice — avoid cephalosporins if the reaction was severe." : "<b>Ceftriaxone 1–2 g IV once daily</b> (NEML 1 g vial). NICE uses IV cefuroxime 750 mg–1.5 g 8-hourly (not on NEML).");
        L.push("Paracetamol for fever; careful IV fluids (risk of pulmonary oedema); fetal heart and contractions monitoring.");
        L.push("Review IV at 48 h; when afebrile and eating step down to <b>cefalexin 500 mg (2 × 250 mg) two or three times daily</b> or by culture — <b>7–10 days in total</b>.");
        out.innerHTML = list(L); return;
      }
      const term = ga >= 36, noNitro = term || c("g6pd") || c("egfr");
      if (cult === "none" && type === "asb") { out.innerHTML = "<p style='margin:0'>Asymptomatic bacteriuria is diagnosed only by culture (over 10<sup>5</sup> CFU/mL). Enter the culture result.</p>"; return; }
      if (type === "cys" && cult === "none") L.push("Send a <b>midstream urine culture</b> now, then start treatment today (do not wait).");
      let drug;
      if (cult === "res") drug = "<b>Resistant to all first-line drugs</b>: discuss with microbiology/obstetrician; choose by sensitivity (fosfomycin if obtainable).";
      else if (cult === "amox") drug = "<b>Amoxicillin 500 mg three times daily for 7 days</b> (culture shows sensitivity).";
      else if (cult === "cefx" || (noNitro && cult !== "res")) drug = c("pen") ? "Nitrofurantoin unsuitable and penicillin anaphylaxis: specialist advice for an alternative by culture." : "<b>Cefalexin 500 mg (2 × 250 mg capsules) twice daily for 7 days</b>.";
      else drug = "<b>Nitrofurantoin 100 mg modified-release twice daily for 7 days</b> with food.";
      if (noNitro && cult !== "res" && cult !== "amox") L.push(`Nitrofurantoin not suitable (${[term ? "36 weeks or more — neonatal haemolysis" : "", c("g6pd") ? "G6PD deficiency" : "", c("egfr") ? "eGFR under 45" : ""].filter(Boolean).join("; ")}).`);
      L.push(drug);
      L.push("Paracetamol for pain; fluids. Review the culture at 48–72 h and switch if resistant.");
      L.push("<b>Repeat culture about 1 week after finishing</b> (test of cure). Return at once with fever, loin pain or contractions.");
      if (!(ga > 0)) L.push("Enter gestation to check nitrofurantoin timing.");
      out.innerHTML = list(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  quinsyplan(el, U) {
    el.innerHTML = `<h4>Sore throat: quinsy check and antibiotics (Merck 2026 / AFP 2017 / NEML)</h4><div class="row"><label>Age (years)<input type="number" step="any" data-k="age" placeholder="e.g. 26"></label><label>Weight (kg)<input type="number" step="any" data-k="wt" placeholder="e.g. 60"></label></div><div class="checks" style="margin-top:8px">${chk("air", "Stridor, can't lie flat or can't swallow saliva")}${chk("neck", "Neck swelling, stiff neck or torticollis")}${chk("one", "Severe one-sided sore throat")}${chk("tris", "Trismus (can't open mouth fully)")}${chk("uvula", "Uvula pushed to the other side / bulging soft palate")}${chk("voice", "Muffled 'hot potato' voice")}${chk("drink", "Unable to drink")}${chk("pen", "Penicillin anaphylaxis")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), wt = U.num(g("wt")), out = U.$(".out", el);
      const L = [];
      if (c("air")) L.push("<b>AIRWAY DANGER</b>: keep upright, oxygen, call anaesthetist/ENT; do not lie down for examination; urgent referral with escort.");
      if (c("neck")) L.push("<b>Possible deep neck (parapharyngeal/retropharyngeal) abscess</b>: CT neck, IV antibiotics, ENT drainage.");
      const signs = ["tris", "uvula", "voice"].filter(c).length;
      if (c("one") && signs >= 1) L.push(`<b>Likely peritonsillar abscess</b> (${signs} of 3 classic signs): <b>needle aspiration</b> at the upper pole, no deeper than 8 mm, or refer for ENT drainage. No pus → cellulitis.`);
      else if (!c("air") && !c("neck")) { out.innerHTML = "<p style='margin:0'>No features of quinsy ticked: manage as tonsillitis/sore throat (STG §14.8: amoxicillin if bacterial). Review in 2–3 days; suspect quinsy if one-sided pain, trismus or uvula deviation develop.</p>"; return; }
      const child = age > 0 && age < 12 && wt > 0 && wt < 40;
      if (c("pen")) L.push("Penicillin anaphylaxis: clindamycin (not on NEML — specialist supply) — avoid penicillins and amoxicillin–clavulanate.");
      else if (child) {
        L.push(`IV <b>benzylpenicillin ${rnd(wt * 50000, 50000).toLocaleString()} units</b> (50,000 U/kg) 6-hourly + <b>metronidazole ${Math.min(500, rnd(wt * 7.5, 5))} mg</b> (7.5 mg/kg) 8-hourly; or ceftriaxone ${Math.min(2000, rnd(wt * 50, 50))}–${Math.min(2000, rnd(wt * 80, 50))} mg once daily + metronidazole.`);
        L.push(`Oral step-down: amoxicillin–clavulanate <b>${rnd(wt * 30, 25)} mg</b> (amoxicillin component, 30 mg/kg) three times daily.`);
      } else {
        L.push("IV <b>benzylpenicillin 2.4 g 4–6-hourly + metronidazole 500 mg 8-hourly</b>, or ceftriaxone 1–2 g daily + metronidazole.");
        L.push("Oral step-down: <b>amoxicillin–clavulanate 625 mg three times daily</b>, or penicillin V + metronidazole 400 mg three times daily.");
      }
      L.push("<b>Total 10–14 days</b>. Avoid macrolides alone (Fusobacterium resistant).");
      L.push(c("drink") ? "Unable to drink: IV fluids and admit." : "Regular paracetamol ± ibuprofen; review in 24–48 h after drainage.");
      if (child) L.push("Child: drainage usually under general anaesthesia — refer to ENT.");
      out.innerHTML = list(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  rhinitisstep(el, U) {
    el.innerHTML = `<h4>Allergic rhinitis: classify and treat (Merck 2026 / labels / NEML)</h4><div class="row"><label>Age (years)<input type="number" step="any" data-k="age" placeholder="e.g. 9"></label>${sel("dur", "Symptoms", [["int", "Under 4 days a week OR under 4 weeks"], ["per", "4+ days a week AND 4+ weeks"]])}</div><div class="checks" style="margin-top:8px">${chk("sleep", "Disturbs sleep")}${chk("daily", "Limits daily activities, sport or leisure")}${chk("work", "Affects school or work")}${chk("trbl", "Troublesome symptoms")}${chk("block", "Blocked nose is the main problem")}${chk("asth", "Wheeze, night cough or known asthma")}${chk("red", "One-sided, bleeding, mass or facial swelling")}${chk("preg", "Pregnant")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const g = k => U.$(`[data-k=${k}]`, el), c = k => g(k).checked, age = U.num(g("age")), per = g("dur").value === "per", out = U.$(".out", el);
      if (c("red")) { out.innerHTML = "<p style='margin:0'><b>Red flag — not simple allergic rhinitis.</b> Examine the nose and refer to ENT (polyp, tumour, foreign body).</p>"; return; }
      if (!(age > 0)) { out.textContent = "Enter age."; return; }
      if (age < 2) { out.innerHTML = "<p style='margin:0'>Under 2 years: allergic rhinitis is uncommon — think of colds, adenoids, reflux; saline drops only; no fluticasone or cetirizine tablets.</p>"; return; }
      const mod = ["sleep", "daily", "work", "trbl"].some(c);
      const L = [`<b>${per ? "Persistent" : "Intermittent"}, ${mod ? "moderate–severe" : "mild"}</b> allergic rhinitis.`];
      L.push("Saline rinses; avoid triggers (bedding, dust, smoke, pets out of bedroom).");
      const cet = age >= 12 ? "10 mg once daily" : age >= 6 ? "5 mg twice daily (½ tablet)" : "2.5 mg twice daily (¼ tablet)";
      const flu = age >= 12 ? "2 sprays each nostril once daily for 1 week, then 1–2 sprays" : "1 spray each nostril once daily (adult supervises)";
      if (!per && !mod && !c("block")) L.push(`<b>Cetirizine ${cet}</b> when needed.`);
      else { L.push(`<b>Fluticasone furoate nasal spray ${flu}</b> — every day.`); if (!c("block") || mod) L.push(`Add <b>cetirizine ${cet}</b> for itch, sneezing or eye symptoms.`); }
      if (c("block") && mod) L.push(`Severe blockage at start: oxymetazoline 0.05% ${age >= 12 ? "2–3 drops each nostril up to twice daily" : "paediatric strength per label"} for <b>3–5 days only</b>.`);
      if (c("asth")) L.push("<b>Assess and treat asthma</b> (see asthma page).");
      if (c("preg")) L.push("Pregnancy: saline and steroid spray first; cetirizine acceptable; avoid oral decongestants in the first trimester.");
      const spray = per || mod || c("block");
      L.push(`Review in 2–4 weeks${spray ? "; check spray technique" : ""}; ENT/allergy if not controlled.`);
      out.innerHTML = list(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  ctsplan(el, U) {
    el.innerHTML = `<h4>Carpal tunnel: grade and next step (Merck 2025 / DISTRICTS 2025)</h4><div class="checks">${chk("med", "Tingling/numbness in thumb, index, middle fingers")}${chk("night", "Wakes at night, shakes hand for relief")}${chk("test", "Tinel, Phalen or compression test positive")}${chk("day", "Daytime symptoms or clumsiness")}${chk("const", "Constant numbness")}${chk("wast", "Thenar wasting or weak thumb abduction")}${chk("neck", "Neck pain, arm symptoms or reflex change")}${chk("feet", "Numb feet too")}${chk("preg", "Pregnant")}${chk("splint", "Night splint already tried 6–8 weeks")}${chk("inj", "Steroid injection already given")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const pts = ["med", "night", "test"].filter(c).length;
      if (pts < 2) { out.innerHTML = "<p style='margin:0'>Tick the features present. Two or more of: median-distribution symptoms, night waking, positive provocative test make carpal tunnel syndrome likely.</p>"; return; }
      const L = [];
      const sev = c("wast") || c("const") ? "severe" : c("day") ? "moderate" : "mild";
      L.push(`<b>Likely carpal tunnel syndrome — ${sev}</b>.`);
      if (c("neck")) L.push("Neck/arm features: examine for C6–C7 radiculopathy — may coexist.");
      if (c("feet")) L.push("Numb feet: polyneuropathy (diabetes, B12, alcohol) — nerve conduction study before surgery.");
      L.push("Check glucose/HbA1c and TSH once; RA tests if joints swollen.");
      if (sev === "severe") L.push("<b>Refer for carpal tunnel release soon</b> — wasting or constant numbness risks permanent loss. Night splint meanwhile.");
      else if (c("preg")) L.push("Pregnancy: neutral night splint; usually improves after delivery; steroid injection if severe.");
      else if (!c("splint")) L.push("<b>Neutral wrist splint at night for 6–8 weeks</b>, paracetamol/NSAID, ergonomic changes.");
      else if (!c("inj")) L.push("Splint failed: offer <b>surgery</b> (more recovery at 18 months: 61% vs 45%, DISTRICTS) or <b>steroid injection</b> (dexamethasone 6 mg = 1.5 mL of 4 mg/mL + 1.5 mL 1% lidocaine) — patient choice; surgery preferred for moderate.");
      else L.push("Symptoms after injection: <b>refer for surgery</b>.");
      out.innerHTML = list(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  },

  varicoseplan(el, U) {
    el.innerHTML = `<h4>Varicose veins: refer or not (NICE CG168)</h4><div class="checks">${chk("bleed", "Bleeding from a varicose vein")}${chk("sym", "Aching, heaviness, swelling, itch or cramps")}${chk("skin", "Skin changes: pigmentation, eczema, hard skin")}${chk("svt", "Hard, painful, red vein (superficial vein thrombosis)")}${chk("ulc", "Leg ulcer not healed in 2 weeks")}${chk("healed", "Healed venous ulcer")}${chk("dvt", "Whole-calf or leg swelling, possible DVT")}${chk("pulse", "Weak foot pulses or diabetes")}${chk("preg", "Pregnant")}</div><div class="out" aria-live="polite"></div>`;
    const go = () => {
      const c = k => U.$(`[data-k=${k}]`, el).checked, out = U.$(".out", el);
      const L = [];
      if (c("bleed")) L.push("<b>Bleeding</b>: lie flat, raise leg above heart, firm pressure 10 min, no tourniquet → <b>refer immediately</b>.");
      if (c("dvt")) L.push("<b>Possible DVT</b>: Wells score and duplex today (see VTE page).");
      if (c("preg")) L.push("Pregnancy: no intervention (except exceptional cases); compression hosiery for swelling; reassess after delivery.");
      const ref = ["sym", "skin", "svt", "ulc", "healed"].filter(c);
      if (ref.length && !c("preg")) L.push(`<b>Refer to the surgical/vascular service for duplex ultrasound</b> (${ref.length} NICE referral ${ref.length === 1 ? "criterion" : "criteria"}).`);
      if (c("svt")) L.push("Superficial vein thrombosis: NSAID, warm compress, keep walking; duplex if near the groin or extensive.");
      if (c("ulc")) L.push("Ulcer: dressing; compression bandaging only after checking arterial supply.");
      if (c("pulse")) L.push("<b>Check ankle–brachial index before any compression</b>.");
      if (!L.length) L.push("No referral criteria: reassure; weight, walking, leg elevation; return if symptoms, skin changes or bleeding.");
      else L.push("Advise: weight loss, activity, elevation; explain that new veins can develop after treatment.");
      out.innerHTML = list(L);
    };
    el.addEventListener("input", go); el.addEventListener("change", go); go();
  }
  });
})();
