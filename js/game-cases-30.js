/* Clinical Quest cases, set 30 (17 Dec 2026): District-hospital cases (band 3, diff 3) —
   preterm labour, peritonsillar abscess, neonatal seizures, open tibial fracture,
   rhabdomyolysis in a man found down after drinking.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Preterm labour ===================== */
  add({
    id: "preterm-31-weeks", chapter: "pretermlabour-preg", chapterTitle: "Preterm Labour & Preterm Rupture of Membranes",
    title: "Contractions at thirty-one weeks", teaser: "Regular painful contractions, cervix 2 cm, nine weeks early. Three things given to the mother save the baby.", specialty: "Obstetrics", hue: 330, level: 3, diff: 3, band: 3,
    badge: "Steroids, Magnesium, Transfer", diagnosis: "Preterm labour at 31 weeks with intact membranes",
    patient: "Woman, 22 years, 31 weeks pregnant", setting: "Samdrup Jongkhar district hospital",
    vitals: { BP: "116/72", Pulse: "92", Temp: "36.9 °C", FHR: "146" }, start: 50, target: 83,
    decay: { grace: 78, every: 10, drop: 5, why: "Labour advanced before steroids and transfer." },
    objectives: [
      { t: "Confirm preterm labour and look for a cause", stages: [3] },
      { t: "Give steroids and tocolysis correctly", stages: [4, 5] },
      { t: "Give magnesium for neuroprotection and transfer", stages: [6, 7] },
      { t: "Manage PPROM correctly", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "no-steroid", t: "Withholding antenatal steroids." },
      { id: "tocolysis-pprom", t: "Tocolysis with ruptured membranes or infection." },
      { id: "coamox-pprom", t: "Co-amoxiclav in PPROM." },
      { id: "late-transfer", t: "Delivering a very preterm baby without neonatal care." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 22-year-old at <b>31 weeks</b> has <b>regular painful contractions</b> for 3 hours.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Dates: early scan?", a: "<b>Scan at 10 weeks confirms 31 weeks.</b>", k: "key", why: "Steroid decisions depend on accurate dating.", sec: "presentation" },
        { t: "Leaking fluid, bleeding?", a: "No leaking; slight mucus show.", k: "key", why: "PPROM changes management.", sec: "presentation" },
        { t: "Urinary symptoms, fever?", a: "Burning for 3 days.", k: "key", why: "UTI and pyelonephritis trigger labour.", sec: "overview" },
        { t: "Previous preterm birth, twins?", a: "None.", k: "ok", why: "Risk factors.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Contractions", a: "<b>3 in 10 minutes, each 40 seconds.</b>", k: "key", why: "Regular painful contractions.", sec: "presentation" },
        { t: "Sterile speculum then cervix", a: "<b>No pooling; cervix 2 cm, effaced.</b>", k: "key", why: "Cervical change confirms labour; membranes intact.", sec: "presentation" },
        { t: "Temperature, uterine tenderness, fetal heart", a: "Afebrile, non-tender, FHR 146.", k: "key", why: "No chorioamnionitis.", sec: "presentation" },
        { t: "Loin tenderness", a: "None.", k: "ok", why: "Pyelonephritis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Urine microscopy and culture", tier: 2, tat: 60, a: "Nitrite positive.", k: "key", why: "Treat UTI as a trigger.", sec: "invest" },
        { t: "FBC", tier: 2, tat: 60, a: "Normal WBC.", k: "ok", why: "Infection screen.", sec: "invest" },
        { t: "Ultrasound: presentation, growth, liquor", tier: 2, tat: 30, a: "Cephalic, normal growth.", k: "ok", why: "Planning delivery.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Regular contractions with cervical change at 31 weeks, intact membranes. What?", sec: "overview",
        teach: "Preterm labour: uterine contractions with cervical change between 24 and 37 weeks. High likelihood of birth within 7 days (WHO): spontaneous preterm labour with intact membranes, or PPROM.",
        options: [
          { t: "Preterm labour with intact membranes — birth likely within 7 days", ok: true, why: "Contractions with cervical change before 37 weeks.", ref: "Bhutan Midwifery Standards; WHO 2022" },
          { t: "Braxton Hicks", ok: false, harm: 15, why: "Those are irregular, painless, without cervical change." },
          { t: "PPROM", ok: false, why: "No pooling on speculum, so membranes are intact." },
          { t: "False labour — send home", ok: false, harm: 20, why: "The cervix has changed: this is labour." }
        ] },
      { type: "choose", tag: "Steroids", q: "What steroid course?", sec: "manage", heal: 15,
        teach: "Dexamethasone 6 mg IM every 12 hours for 4 doses at 24–34 weeks when birth is likely within 7 days and no infection; start even if the course may not finish. Bhutan: cervix 4 cm or more → 12 mg IM × 2, 12 hours apart.",
        options: [
          { t: "Dexamethasone 6 mg IM every 12 hours × 4 doses", ok: true, why: "Matures fetal lungs; reduces death, RDS and IVH.", ref: "WHO 2022; Bhutan Midwifery Standards" },
          { t: "No steroid — she might not deliver", ok: false, harm: 20, pit: "no-steroid", why: "Start even if the course may not finish." },
          { t: "Dexamethasone 60 mg IM", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error: 6 mg per dose." },
          { t: "Oral prednisolone", ok: false, harm: 10, pit: "no-steroid", why: "Dexamethasone IM is the evidence-based drug." }
        ] },
      { type: "choose", tag: "Tocolysis", q: "Should you give tocolysis, and with what?", sec: "manage",
        teach: "Tocolysis only to complete steroids or allow transfer, intact membranes only: nifedipine 40 mg orally then 10–20 mg four times daily (cervix under 4 cm, Bhutan). NICE advises against betamimetics.",
        options: [
          { t: "Yes, briefly: nifedipine 40 mg then 10–20 mg QDS, to finish steroids and transfer", ok: true, why: "Buys time for steroids and safe transfer.", ref: "Bhutan Midwifery Standards; NICE NG25" },
          { t: "Tocolysis for weeks to reach term", ok: false, harm: 10, why: "Only to finish steroids or transfer." },
          { t: "Nifedipine 400 mg", ok: false, harm: 30, pit: "dose-error", why: "Tenfold: the loading dose is 40 mg." },
          { t: "IV salbutamol first line", ok: false, harm: 10, why: "NICE advises against betamimetics (pulmonary oedema)." }
        ] },
      { type: "choose", tag: "Magnesium", q: "Delivery seems likely within 24 hours. Magnesium sulfate?", sec: "manage",
        teach: "Fetal neuroprotection if birth expected within 24 h: offer at 24–29+6 weeks, consider at 30–33+6 — 4 g IV over 15 minutes then 1 g/hour until birth or 24 h; check pulse, BP, breathing and knee reflexes at least 4-hourly.",
        options: [
          { t: "Consider it at 31 weeks: 4 g IV over 15 minutes then 1 g/h, with reflex and breathing checks", ok: true, why: "Reduces cerebral palsy in very preterm babies.", ref: "NICE NG25" },
          { t: "Magnesium 40 g IV bolus", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Magnesium without monitoring", ok: false, harm: 15, why: "Check reflexes and breathing for toxicity." },
          { t: "Magnesium is only for eclampsia", ok: false, why: "It also protects the preterm brain." }
        ] },
      { type: "choose", tag: "Transfer", q: "Where should she deliver?", sec: "manage",
        teach: "Transfer the mother before birth to a hospital with neonatal care (JDWNRH or regional referral hospitals) — in-utero transfer is safer than transferring a preterm newborn.",
        options: [
          { t: "In-utero transfer now to a referral hospital with neonatal care, with a health worker", ok: true, why: "The uterus is the best transport incubator.", ref: "Bhutan Midwifery Standards" },
          { t: "Deliver here and transfer the baby later", ok: false, harm: 20, pit: "late-transfer", why: "Newborn transfer is riskier." },
          { t: "Send home to rest", ok: false, harm: 25, why: "She is in labour and needs care now." },
          { t: "Caesarean now to be safe", ok: false, harm: 15, why: "No fetal benefit in cephalic preterm labour." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do antenatal steroids help?", sec: "patho",
        teach: "Corticosteroids mature the fetal lungs (surfactant) and reduce death, RDS and intraventricular haemorrhage.",
        options: [
          { t: "They speed fetal lung maturation and reduce brain bleeds", ok: true, why: "Major cause of preterm death is RDS.", ref: "WHO 2022" },
          { t: "They stop contractions", ok: false, why: "Stopping contractions is tocolysis." },
          { t: "They prevent infection", ok: false, why: "Steroids do not prevent infection." },
          { t: "They make the baby grow faster", ok: false, why: "Lung maturation is the effect." }
        ] },
      { type: "choose", tag: "PPROM", scene: "<p><b>Another woman</b>, 30 weeks, has a gush of fluid; speculum shows pooling; no contractions, no fever.</p>", q: "Management?", sec: "manage",
        teach: "PPROM: no tocolysis; antibiotics (NICE erythromycin 250 mg QDS up to 10 days — never co-amoxiclav; Bhutan ampicillin 2 g IV then 1 g 6-hourly); steroids if under 34 weeks and no infection; under 34 weeks refer. Avoid repeated digital examinations.",
        options: [
          { t: "Erythromycin (or ampicillin), dexamethasone, no tocolysis, no digital exams, refer", ok: true, why: "Reduces infection and neonatal morbidity.", ref: "NICE NG25; Bhutan Midwifery Standards" },
          { t: "Co-amoxiclav", ok: false, harm: 15, pit: "coamox-pprom", why: "Linked with necrotising enterocolitis in babies." },
          { t: "Nifedipine to stop labour", ok: false, harm: 15, pit: "tocolysis-pprom", why: "No tocolysis once membranes rupture." },
          { t: "Daily vaginal examinations", ok: false, harm: 15, why: "Digital examinations introduce infection." }
        ] },
      { type: "choose", tag: "Infection", scene: "<p>Two days later: fever 38.6 °C, tender uterus, fetal tachycardia, foul liquor.</p>", q: "What now?", sec: "manage",
        teach: "PPROM with chorioamnionitis: IV ampicillin 2 g 6-hourly + GENTAMICIN 5 mg/kg once daily (WHO first choice; covers E. coli), + metronidazole 500 mg 8-hourly, above all for caesarean (Bhutan: ampicillin 1 g + metronidazole 8-hourly), until delivery; refer; induce (oxytocin or misoprostol by Bishop score). No steroids or tocolysis with infection.",
        options: [
          { t: "Chorioamnionitis: IV ampicillin + gentamicin + metronidazole and deliver (induce); no tocolysis", ok: true, why: "Infection is treated by antibiotics and delivery.", ref: "Bhutan Midwifery Standards; gentamicin WHO" },
          { t: "Tocolysis to buy time", ok: false, harm: 25, pit: "tocolysis-pprom", why: "Never give tocolysis with infection." },
          { t: "Oral amoxicillin and wait", ok: false, harm: 20, why: "Needs IV antibiotics and delivery." },
          { t: "Paracetamol only", ok: false, harm: 20, why: "Paracetamol alone misses sepsis." }
        ] }
    ],
    debrief: `<ul><li><b>Preterm labour:</b> contractions + cervical change 24–37 weeks; look for UTI.</li>
      <li><b>Dexamethasone 6 mg IM 12-hourly × 4</b> (24–34 weeks) — start even if incomplete.</li>
      <li><b>Tocolysis</b> (nifedipine) only to finish steroids or transfer, intact membranes only.</li>
      <li><b>Magnesium</b> 4 g then 1 g/h if birth within 24 h at 24–33+6 weeks. <b>Transfer in utero.</b></li>
      <li><b>PPROM:</b> erythromycin/ampicillin (not co-amoxiclav), steroids, no tocolysis; chorioamnionitis → IV antibiotics + deliver.</li></ul>`
  });

  /* ===================== 2. Peritonsillar abscess ===================== */
  add({
    id: "quinsy-mongar-student", chapter: "peritonsillar-abscess", chapterTitle: "Peritonsillar Abscess (Quinsy)",
    title: "Can't swallow his saliva", teaser: "A sore throat that was getting better is now much worse on one side. He drools, can barely open his mouth, and speaks with a hot potato voice.", specialty: "ENT", hue: 15, level: 3, diff: 3, band: 3,
    badge: "Drain the Pus", diagnosis: "Left peritonsillar abscess (quinsy)",
    patient: "Man, 26 years, 60 kg", setting: "Mongar regional referral / district hospital",
    vitals: { Temp: "38.6 °C", Pulse: "108", SpO2: "97%", RR: "18" }, start: 50, target: 38,
    objectives: [
      { t: "Check the airway first", stages: [3] },
      { t: "Recognise quinsy and its mimics", stages: [4] },
      { t: "Drain safely and give the right antibiotics", stages: [5, 6, 7] },
      { t: "Decide admission and follow-up", stages: [9] }
    ],
    pitfalls: [
      { id: "lie-flat", t: "Lying a patient with airway signs flat." },
      { id: "antibiotic-only", t: "Antibiotics without drainage." },
      { id: "macrolide", t: "Macrolides alone." },
      { id: "deep-needle", t: "Aspirating deep or low (carotid)." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 26-year-old student had a sore throat for 4 days and took amoxicillin from a friend. Today the pain is <b>much worse on the left</b>, he <b>cannot swallow his saliva</b>, and he can open his mouth only two fingers wide.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Breathing difficulty, can he lie flat?", a: "<b>Breathing comfortable; can lie flat.</b>", k: "key", why: "Airway danger signs first.", sec: "presentation" },
        { t: "Course of the sore throat", a: "<b>Improving, then much worse on the left for 2 days.</b>", k: "key", why: "Classic quinsy story.", sec: "glance" },
        { t: "Ear pain, voice", a: "Left ear pain; muffled voice.", k: "key", why: "Referred otalgia and hot-potato voice.", sec: "presentation" },
        { t: "Vaccinations (diphtheria), diabetes", a: "Fully vaccinated; no diabetes.", k: "ok", why: "Diphtheria mimic; admission criteria.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine (sitting up, good light).", items: [
        { t: "Airway: stridor, drooling, neck swelling", a: "<b>Drooling; no stridor; no neck swelling.</b>", k: "key", why: "Stridor or neck swelling → airway emergency.", sec: "presentation" },
        { t: "Mouth opening", a: "<b>Trismus — two fingers.</b>", k: "key", why: "Trismus suggests abscess.", sec: "overview" },
        { t: "Throat", a: "<b>Left soft palate bulging; uvula pushed to the right.</b>", k: "key", why: "Peritonsillar abscess signs.", sec: "presentation" },
        { t: "Membrane, neck stiffness", a: "No membrane; neck supple.", k: "ok", why: "Diphtheria, deep neck spread.", sec: "ddx" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "FBC, glucose, creatinine", tier: 2, tat: 60, a: "WBC 16; glucose normal.", k: "ok", why: "Infection, diabetes, dehydration.", sec: "invest" },
        { t: "Needle aspiration (diagnostic and therapeutic)", tier: 1, tat: 15, a: "<b>6 mL of pus.</b>", k: "key", why: "Pus confirms abscess.", sec: "invest" },
        { t: "CT neck", tier: 3, tat: 240, a: "Not needed now.", k: "low", why: "Only if trismus prevents exam, child, deep spread or no improvement." }
      ] },
      { type: "choose", tag: "Airway", q: "What do you check and do first?", sec: "presentation",
        teach: "Airway first: stridor, can't lie flat, can't swallow saliva, neck swelling — call senior/anaesthetist; keep upright; oxygen; do not lie down for examination.",
        options: [
          { t: "Airway danger signs, sit him upright, oxygen if needed, IV access", ok: true, why: "Deep neck infections can obstruct the airway.", ref: "Merck 2025; AFP 2017" },
          { t: "Lie him flat for a better look", ok: false, harm: 20, pit: "lie-flat", why: "Lying flat can obstruct the airway." },
          { t: "Send home with gargles", ok: false, harm: 25, why: "Cannot swallow saliva; needs drainage." },
          { t: "Lateral neck X-ray first", ok: false, harm: 10, why: "Clinical diagnosis; don't delay." }
        ] },
      { type: "choose", tag: "Diagnose", q: "Unilateral bulge, uvula deviated, trismus, hot-potato voice. What is it?", sec: "overview",
        teach: "Quinsy: discrete bulge above and lateral to the tonsil, uvula deviated, marked trismus → drain + antibiotics. Tonsillitis: both tonsils, no trismus, uvula central. Diphtheria: grey adherent membrane, bull neck. Epiglottitis: drooling, stridor, throat almost normal.",
        options: [
          { t: "Left peritonsillar abscess (quinsy)", ok: true, why: "Unilateral bulge with deviated uvula and trismus.", ref: "Merck 2025" },
          { t: "Simple tonsillitis", ok: false, harm: 15, pit: "antibiotic-only", why: "Uvula is central in tonsillitis." },
          { t: "Diphtheria", ok: false, why: "No grey membrane; vaccinated." },
          { t: "Epiglottitis", ok: false, why: "The bulge is visible; no stridor." }
        ] },
      { type: "choose", tag: "Drain", q: "How is it treated?", sec: "manage", heal: 15,
        teach: "Drainage is the treatment, not just antibiotics. Needle aspiration: sitting, good light and suction; local anaesthetic; 18-gauge needle at the point of maximum bulge at the upper pole; no more than 8 mm deep (carotid lies about 2 cm behind and lateral).",
        options: [
          { t: "Needle aspiration (or I&D) at the upper pole, no deeper than 8 mm, plus antibiotics", ok: true, why: "Removing pus is the cure.", ref: "AFP 2017; Merck 2025" },
          { t: "Antibiotics alone", ok: false, harm: 15, pit: "antibiotic-only", why: "Pus must be drained, not just treated." },
          { t: "Deep aspiration low in the tonsil fossa", ok: false, harm: 25, pit: "deep-needle", why: "The carotid artery lies close behind." },
          { t: "Aspirate a pulsatile swelling", ok: false, harm: 30, pit: "deep-needle", why: "Could be a carotid aneurysm." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which IV antibiotics?", sec: "drugs",
        teach: "IV: benzylpenicillin + metronidazole (benzylpenicillin 2.4 g, 4 MU, IV 4–6-hourly), or ceftriaxone + metronidazole; oral once swallowing: co-amoxiclav, or penicillin V + metronidazole; total 10–14 days. Never macrolides alone (anaerobes resist).",
        options: [
          { t: "Benzylpenicillin 2.4 g IV 4–6-hourly + metronidazole; then oral co-amoxiclav to 10–14 days", ok: true, why: "Covers streptococci and anaerobes.", ref: "AFP 2017; NEML 2025" },
          { t: "Azithromycin alone", ok: false, harm: 15, pit: "macrolide", why: "Anaerobes resist macrolides." },
          { t: "Benzylpenicillin 24 g IV", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Antibiotics for 3 days", ok: false, harm: 10, why: "The total course is 10–14 days." }
        ] },
      { type: "choose", tag: "Supportive", q: "He hasn't drunk for a day. What else?", sec: "manage",
        teach: "IV fluids if not drinking; paracetamol ± ibuprofen (or opioid). Strong analgesia lets him swallow.",
        options: [
          { t: "IV fluids and strong analgesia (paracetamol, ibuprofen, opioid if needed)", ok: true, why: "Dehydration and pain are the main problems after drainage.", ref: "Chapter" },
          { t: "Steroids alone", ok: false, harm: 10, why: "Drainage, antibiotics and fluids are the treatment." },
          { t: "Nil by mouth and no fluids", ok: false, harm: 15, why: "Withholding fluids dehydrates him further." },
          { t: "Antihistamines", ok: false, why: "Antihistamines have no role here." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does quinsy cause trismus and a deviated uvula?", sec: "patho",
        teach: "Infection spreads through the tonsil capsule into the loose peritonsillar space; pus pushes the tonsil and uvula across and irritates the pterygoid muscles (trismus).",
        options: [
          { t: "Pus outside the tonsil capsule pushes the uvula across and irritates the jaw muscles", ok: true, why: "Explains the signs and why drainage helps.", ref: "Chapter pathophysiology" },
          { t: "The jaw is dislocated", ok: false, why: "Muscle spasm from inflammation." },
          { t: "Tetanus", ok: false, why: "Local abscess causes the trismus." },
          { t: "Both tonsils swell equally", ok: false, why: "Quinsy is one-sided, not bilateral." }
        ] },
      { type: "choose", tag: "Admit?", q: "After drainage he feels better and can drink. Admit or home?", sec: "manage",
        teach: "Admit if airway concern, unable to drink, sepsis, diabetes or immunosuppression, child, or complications; otherwise many go home after drainage with oral antibiotics and review in 24–48 h. Interval tonsillectomy if recurrent tonsillitis (7/5/3) or a second quinsy.",
        options: [
          { t: "Home on oral co-amoxiclav to complete 10–14 days, review in 24–48 hours; tonsillectomy if a second quinsy", ok: true, why: "Drained, drinking, no risk factors.", ref: "Merck 2025; Bhutan STG §14.8" },
          { t: "Keep in hospital for 2 weeks", ok: false, why: "Not needed if drinking and well." },
          { t: "Immediate tonsillectomy for everyone", ok: false, harm: 10, why: "Interval tonsillectomy only if recurrent." },
          { t: "No follow-up", ok: false, harm: 10, why: "Arrange review in 24–48 hours." }
        ] }
    ],
    debrief: `<ul><li><b>Airway first:</b> stridor, can't lie flat, can't swallow saliva, neck swelling → senior/anaesthetist; keep upright.</li>
      <li><b>Quinsy:</b> worsening one-sided pain, trismus, hot-potato voice, bulge with deviated uvula.</li>
      <li><b>Drain</b> (aspirate upper pole, ≤8 mm deep) + benzylpenicillin + metronidazole → co-amoxiclav, 10–14 days.</li>
      <li><b>No macrolides alone;</b> never aspirate deep, low or pulsatile swellings.</li>
      <li><b>Home</b> if drinking and well; tonsillectomy if recurrent.</li></ul>`
  });

  /* ===================== 3. Neonatal seizures ===================== */
  add({
    id: "neoseizure-idm-day1", chapter: "neoseizure-child", chapterTitle: "Neonatal Seizures",
    title: "Lip smacking on day one", teaser: "A big baby of a diabetic mother, 12 hours old: lip smacking, eye deviation and a jerking arm. Fix the fixable in minutes.", specialty: "Neonatology", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Glucose Before Phenobarbital", diagnosis: "Neonatal seizures from hypoglycaemia (infant of a diabetic mother)",
    patient: "Baby boy, term, 4.2 kg, 12 hours old", setting: "District hospital newborn unit",
    vitals: { HR: "164", RR: "56", SpO2: "92%", Temp: "36.4 °C" }, start: 50, target: 80,
    decay: { grace: 75, every: 10, drop: 6, why: "Low glucose and seizures injured the brain while treatment waited." },
    objectives: [
      { t: "Recognise subtle seizures and mimics", stages: [3, 4] },
      { t: "Correct glucose and calcium first", stages: [5] },
      { t: "Give phenobarbital and escalate correctly", stages: [6, 7] },
      { t: "Treat the cause and stop drugs appropriately", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "no-glucose", t: "Treating seizures without checking glucose." },
      { id: "diazepam-neo", t: "Diazepam in the first 4 weeks." },
      { id: "dextrose-phenytoin", t: "Phenytoin in dextrose." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 4.2 kg term baby of a <b>mother with diabetes</b> is 12 hours old. The nurse sees <b>lip smacking, eye deviation and rhythmic jerking of the right arm</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Feeding since birth", a: "<b>Breastfed once; sleepy since.</b>", k: "key", why: "Poor feeding causes hypoglycaemia.", sec: "overview" },
        { t: "Mother's diabetes control, birth, resuscitation", a: "<b>Insulin-treated diabetes; normal birth; cried at once.</b>", k: "key", why: "Infant of a diabetic mother: low glucose and calcium.", sec: "overview" },
        { t: "Maternal fever, prolonged rupture of membranes", a: "None.", k: "ok", why: "Sepsis risk.", sec: "overview" },
        { t: "Family history of newborn seizures", a: "None.", k: "ok", why: "Neonatal epilepsy.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Hold the jerking arm gently", a: "<b>Jerks continue when held.</b>", k: "key", why: "Seizures continue; jitteriness stops.", sec: "ddx" },
        { t: "Breathing, SpO₂, temperature", a: "SpO₂ 92%; 36.4 °C.", k: "key", why: "Stabilise: oxygen, warmth.", sec: "manage" },
        { t: "Fontanelle, tone", a: "Flat; tone normal between episodes.", k: "ok", why: "Meningitis, HIE.", sec: "overview" },
        { t: "Size", a: "Large for gestational age.", k: "ok", why: "LGA risk of hypoglycaemia.", sec: "overview" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>28 mg/dL.</b>", k: "key", why: "Check glucose first in every seizure.", sec: "manage" },
        { t: "Calcium, magnesium, sodium", tier: 2, tat: 60, a: "Calcium normal; Mg normal.", k: "key", why: "Correctable causes.", sec: "manage" },
        { t: "Blood culture", tier: 2, tat: 1440, a: "Sent.", k: "ok", why: "Before antibiotics if sepsis suspected.", sec: "manage" }
      ] },
      { type: "choose", tag: "Seizure?", q: "Lip smacking, eye deviation, jerks that continue when the arm is held. Seizure or jitteriness?", sec: "ddx",
        teach: "Subtle seizures: blinking, eye deviation, lip smacking, cycling. Clonic jerks continue when held. Jitteriness: fast small oscillations started by stimulation, stop with gentle restraint, no eye movement or autonomic change.",
        options: [
          { t: "Seizures — jerks continue when held, with eye deviation and lip smacking", ok: true, why: "Newborn seizures are often subtle.", ref: "Bhutan IMNCI 2024; ILAE 2023" },
          { t: "Jitteriness", ok: false, harm: 15, why: "Jitteriness stops with gentle restraint." },
          { t: "Normal newborn movements", ok: false, harm: 20, why: "Repetitive stereotyped movements are not normal." },
          { t: "Benign sleep myoclonus", ok: false, why: "He is awake; eye deviation present." }
        ] },
      { type: "choose", tag: "Cause", q: "Which causes do you look for first?", sec: "overview",
        teach: "Newborn seizure is a sign: HIE, low glucose, low calcium, infection, bleeding, stroke. Infant of a diabetic mother and LGA → hypoglycaemia and hypocalcaemia.",
        options: [
          { t: "Low glucose and calcium (infant of a diabetic mother), then infection and HIE", ok: true, why: "Fix what can be fixed in minutes.", ref: "Bhutan IMNCI §6.11" },
          { t: "Epilepsy only", ok: false, why: "Only 10–15% are neonatal epilepsy." },
          { t: "Teething", ok: false, why: "Teething is not a cause in newborns." },
          { t: "No cause needed", ok: false, harm: 15, pit: "no-glucose", why: "The cause decides treatment." }
        ] },
      { type: "choose", tag: "Glucose", q: "Glucose 28 mg/dL, 4.2 kg. What now?", sec: "manage", heal: 15,
        teach: "Glucose under 45 mg/dL: 10% dextrose 2 mL/kg IV (4.2 kg → about 8 mL), then 10% dextrose infusion 60–80 mL/kg/day on day 1; recheck in 30 minutes.",
        options: [
          { t: "10% dextrose 8 mL (2 mL/kg) IV, then infusion 60–80 mL/kg/day; recheck in 30 minutes", ok: true, why: "Hypoglycaemic seizures stop when glucose is corrected.", ref: "Bhutan IMNCI 2024" },
          { t: "50% dextrose 8 mL", ok: false, harm: 25, why: "Too concentrated for a newborn." },
          { t: "10% dextrose 80 mL bolus", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Phenobarbital first, glucose later", ok: false, harm: 20, pit: "no-glucose", why: "Correct the low glucose first." }
        ] },
      { type: "choose", tag: "Still seizing", scene: "<p>Glucose is now 70 mg/dL, but the seizure continues beyond 3 minutes.</p>", q: "Which drug and dose?", sec: "manage",
        teach: "Phenobarbital 20 mg/kg IV over 20 minutes (4.2 kg → 84 mg). Do not give diazepam in the first 4 weeks (Bhutan IMNCI). Watch breathing for 1 hour after each load.",
        options: [
          { t: "Phenobarbital 84 mg (20 mg/kg) IV over 20 minutes, bag-mask ready", ok: true, why: "First-line for neonatal seizures.", ref: "WHO 2011; ILAE 2023; Bhutan IMNCI" },
          { t: "Diazepam IV", ok: false, harm: 20, pit: "diazepam-neo", why: "Avoided in the first 4 weeks." },
          { t: "Phenobarbital 840 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "No drug; it will stop", ok: false, harm: 15, why: "Treat seizures over 3 minutes." }
        ] },
      { type: "choose", tag: "Escalate", scene: "<p>After phenobarbital to a total of 40 mg/kg, seizures continue.</p>", q: "Next?", sec: "manage",
        teach: "Still seizing: phenytoin 20 mg/kg IV in saline (never dextrose) over 20–30 min with ECG, or levetiracetam 40 mg/kg IV over 15 min. Refractory → NICU.",
        options: [
          { t: "Phenytoin 20 mg/kg in saline with ECG, or levetiracetam 40 mg/kg; contact NICU", ok: true, why: "Second-line after phenobarbital.", ref: "ILAE 2023" },
          { t: "Phenytoin in 10% dextrose", ok: false, harm: 20, pit: "dextrose-phenytoin", why: "Phenytoin precipitates in dextrose." },
          { t: "Diazepam rectally", ok: false, harm: 20, pit: "diazepam-neo", why: "Not in newborns (Bhutan IMNCI)." },
          { t: "Phenobarbital 100 mg/kg more", ok: false, harm: 30, pit: "dose-error", why: "Maximum phenobarbital total is 40 mg/kg." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do newborn seizures look subtle rather than like adult convulsions?", sec: "patho",
        teach: "In the newborn brain excitatory circuits mature before inhibitory ones — seizures start easily but spread poorly: focal, fragmentary, subtle; many are electrographic only.",
        options: [
          { t: "Immature brain networks start seizures easily but spread them poorly", ok: true, why: "Explains subtle signs and EEG-only seizures.", ref: "ILAE 2023" },
          { t: "Babies feel less pain", ok: false, why: "Network maturity is the reason." },
          { t: "Newborns have no muscles", ok: false, why: "They do; the brain is immature." },
          { t: "They are always fake", ok: false, why: "Many are real and only seen on EEG." }
        ] },
      { type: "choose", tag: "Day 7", scene: "<p><b>Another baby</b>, day 7: fever, poor feeding, bulging fontanelle and seizures.</p>", q: "What must you do?", sec: "manage",
        teach: "Meningitis/sepsis is the most important cause after day 3: start antibiotics without waiting for the LP.",
        options: [
          { t: "Start IV antibiotics for meningitis now (don't wait for LP), plus seizure treatment", ok: true, why: "Delay in meningitis kills.", ref: "Bhutan IMNCI; neonatal sepsis page" },
          { t: "Phenobarbital only", ok: false, harm: 25, why: "Phenobarbital alone misses meningitis." },
          { t: "Wait for LP results", ok: false, harm: 20, why: "Start antibiotics first; LP can follow." },
          { t: "Cow's milk feeds", ok: false, harm: 10, why: "Avoid cow's or goat's milk." }
        ] },
      { type: "choose", tag: "Stop", q: "Our baby's glucose stays normal and seizures stopped after one load. Discharge on phenobarbital?", sec: "manage",
        teach: "After acute provoked seizures have stopped, stop the medicine before discharge (ILAE 2023); a single drug can be stopped without tapering (WHO). Maintenance only if seizures recur or epilepsy is suspected.",
        options: [
          { t: "No — stop phenobarbital before discharge; continue glucose monitoring and feeding plan", ok: true, why: "Provoked seizures don't need long-term drugs.", ref: "ILAE 2023; WHO 2011" },
          { t: "Phenobarbital for 1 year", ok: false, harm: 10, why: "Not needed for provoked seizures." },
          { t: "Add a second drug for safety", ok: false, harm: 10, why: "Use one drug, and only if needed." },
          { t: "Taper over 3 months", ok: false, why: "A single drug can stop without tapering." }
        ] }
    ],
    debrief: `<ul><li><b>Newborn seizures are subtle:</b> lip smacking, eye deviation, cycling; jerks continue when held.</li>
      <li><b>First:</b> airway, oxygen, warmth, glucose — under 45 mg/dL → 10% dextrose 2 mL/kg then infusion; check calcium.</li>
      <li><b>Phenobarbital 20 mg/kg</b> over 20 min (up to 40 mg/kg) → phenytoin 20 mg/kg in saline or levetiracetam 40 mg/kg.</li>
      <li><b>No diazepam</b> in the first 4 weeks. After day 3 think meningitis.</li>
      <li><b>Stop drugs before discharge</b> after provoked seizures.</li></ul>`
  });

  /* ===================== 4. Open tibial fracture ===================== */
  add({
    id: "open-tibia-trongsa", chapter: "fracture-adult", chapterTitle: "Fractures: First Management & Open Fractures",
    title: "Bone through the skin", teaser: "A man fell from a loading platform; his tibia is sticking out of a 4 cm wound. The first hour decides infection and the leg.", specialty: "Orthopaedics", hue: 35, level: 3, diff: 3, band: 3,
    badge: "Antibiotics Within the Hour", diagnosis: "Open (Gustilo II) tibial fracture",
    patient: "Man, 35 years, 70 kg", setting: "Trongsa district hospital",
    vitals: { BP: "128/80", Pulse: "104", RR: "20", SpO2: "98%" }, start: 50, target: 53,
    decay: { grace: 48, every: 10, drop: 5, why: "Delayed antibiotics and splinting raised infection and limb risk." },
    objectives: [
      { t: "Life first, then the limb", stages: [3] },
      { t: "First-hour open-fracture care", stages: [4, 5, 6] },
      { t: "Recognise limb-threatening complications", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "late-abx", t: "Antibiotics delayed beyond 1 hour." },
      { id: "close-wound", t: "Suturing the wound over an open fracture." },
      { id: "miss-compartment", t: "Missing compartment syndrome." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 35-year-old <b>fell from a loading platform</b>; his tibia <b>protrudes through a 4 cm wound</b>. He is in severe pain.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism, other injuries, head injury?", a: "<b>Fell 3 m onto his leg; no head injury; no other pain.</b>", k: "key", why: "Exclude life-threatening injuries first.", sec: "presentation" },
        { t: "Time of injury", a: "<b>40 minutes ago.</b>", k: "key", why: "Antibiotics within 1 hour.", sec: "manage" },
        { t: "Tetanus vaccination", a: "Not in 10 years.", k: "key", why: "Booster needed.", sec: "drugs" },
        { t: "Allergies", a: "None.", k: "ok", why: "Antibiotic choice.", sec: "drugs" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "ABCDE", a: "Airway clear, chest clear, pelvis stable, GCS 15.", k: "key", why: "Life first.", sec: "glance" },
        { t: "Wound", a: "<b>4 cm wound, bone visible, moderate contamination.</b>", k: "key", why: "Open fracture grade.", sec: "staging" },
        { t: "Foot pulses, capillary refill, sensation, toe movement", a: "<b>Pulses present; sensation normal.</b>", k: "key", why: "Neurovascular check before and after splinting.", sec: "presentation" },
        { t: "Calf tension", a: "Soft.", k: "ok", why: "Compartment syndrome baseline.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "X-ray, two views including knee and ankle", tier: 2, tat: 30, a: "Displaced mid-shaft tibial fracture.", k: "key", why: "Joint above and below.", sec: "invest" },
        { t: "Hb, group and save", tier: 2, tat: 60, a: "Hb 13.6.", k: "ok", why: "Blood loss baseline.", sec: "invest" }
      ] },
      { type: "choose", tag: "First", q: "What comes first?", sec: "glance",
        teach: "Life first: ABCDE; pelvic binder for unstable pelvis; traction splint for femur. Then the limb: pulses, CRT, sensation and movement before and after splinting.",
        options: [
          { t: "ABCDE primary survey, then the limb", ok: true, why: "Don't let a dramatic fracture distract from life threats.", ref: "ATLS; Bhutan STG 13.2" },
          { t: "Push the bone back in immediately", ok: false, harm: 15, why: "Assess first; reduce gross deformity only to restore circulation." },
          { t: "X-ray before anything", ok: false, harm: 10, why: "Primary survey and analgesia first." },
          { t: "Suture the wound", ok: false, harm: 20, pit: "close-wound", why: "Open fracture wounds are not closed." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic, and when?", sec: "drugs", heal: 15,
        teach: "Open fracture: cefazolin 2 g IV within 1 hour (8-hourly); ceftriaxone 2 g daily if no cefazolin; add gentamicin 5 mg/kg daily for grade III.",
        options: [
          { t: "Cefazolin 2 g IV now (within 1 hour of injury)", ok: true, why: "Early antibiotics greatly reduce deep infection.", ref: "EAST 2011; BOAST 2017" },
          { t: "Wait for the orthopaedic surgeon", ok: false, harm: 20, pit: "late-abx", why: "Antibiotics within 1 hour." },
          { t: "Cefazolin 20 g IV", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Oral amoxicillin tomorrow", ok: false, harm: 20, pit: "late-abx", why: "Give IV antibiotics within the hour." }
        ] },
      { type: "choose", tag: "Wound", q: "How do you manage the wound itself?", sec: "manage",
        teach: "Analgesia, photograph, remove gross debris, saline-soaked sterile dressing, tetanus toxoid 0.5 mL IM, long-leg splint; theatre debridement within 24 h (12 h for heavy contamination). Don't close.",
        options: [
          { t: "Photograph, remove gross debris, saline dressing, tetanus 0.5 mL IM, splint; refer for debridement within 24 h", ok: true, why: "Limits contamination and handling.", ref: "BOAST 2017; Bhutan STG 13.2" },
          { t: "Close the wound tightly", ok: false, harm: 20, pit: "close-wound", why: "Closing traps contamination in the bone." },
          { t: "Probe and explore repeatedly", ok: false, harm: 15, why: "Repeated handling adds infection." },
          { t: "Leave uncovered for the surgeon", ok: false, harm: 10, why: "Sterile saline dressing protects it." }
        ] },
      { type: "choose", tag: "Splint", q: "How do you splint and reassess?", sec: "manage",
        teach: "Realign gross deformity with traction (especially if circulation is compromised); splint including joints above and below; elevate; check pulses, CRT, sensation and movement before and after splinting.",
        options: [
          { t: "Long-leg splint including knee and ankle; recheck foot pulses and sensation after", ok: true, why: "Splinting reduces pain, bleeding and further injury.", ref: "Bhutan STG 13.2" },
          { t: "Splint only the shin", ok: false, harm: 10, why: "Include joints above and below." },
          { t: "Tight circular plaster at once", ok: false, harm: 20, pit: "miss-compartment", why: "Swelling inside a full cast causes compartment syndrome." },
          { t: "No recheck needed after splinting", ok: false, harm: 15, why: "Always recheck neurovascular status." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is an open fracture an emergency even if he is stable?", sec: "patho",
        teach: "Open fractures risk infection, osteomyelitis and non-union; contamination reaches bone, and every hour without antibiotics increases deep infection.",
        options: [
          { t: "Bacteria reach the bone, risking osteomyelitis and non-union", ok: true, why: "Explains 1-hour antibiotics and early debridement.", ref: "BOAST 2017" },
          { t: "The bone will bleed to death", ok: false, why: "Infection is the main threat here." },
          { t: "It isn't an emergency", ok: false, harm: 10, why: "Time-critical for infection." },
          { t: "Only cosmetic", ok: false, why: "Limb-threatening infection." }
        ] },
      { type: "choose", tag: "Compartment", scene: "<p><b>6 hours later</b>: pain out of proportion, worse when you stretch his toes; calf tense.</p>", q: "What is it and what now?", sec: "presentation",
        teach: "Compartment syndrome: pain out of proportion, pain on passive stretch, tense limb — remove casts/dressings, refer urgently for fasciotomy. Pulses may still be present.",
        options: [
          { t: "Compartment syndrome: split dressings and splint, urgent fasciotomy", ok: true, why: "Muscle dies within hours.", ref: "Chapter emergencies" },
          { t: "More morphine and wait", ok: false, harm: 25, pit: "miss-compartment", why: "Pain on passive stretch is the warning sign." },
          { t: "Pulses present, so it's fine", ok: false, harm: 25, pit: "miss-compartment", why: "Pulses persist until late." },
          { t: "Elevate high above the heart", ok: false, harm: 10, why: "Elevation does not relieve compartment pressure; release dressings." }
        ] },
      { type: "choose", tag: "Cold foot", scene: "<p><b>Another patient</b>: displaced ankle fracture-dislocation, foot cold and pale, no pulse.</p>", q: "What first?", sec: "presentation",
        teach: "Pulseless or cold limb — realign gently and splint, recheck, urgent referral.",
        options: [
          { t: "Gentle realignment with traction and splint now, recheck pulses, urgent referral", ok: true, why: "Restores circulation before tissue dies.", ref: "Chapter emergencies" },
          { t: "Wait for an X-ray first", ok: false, harm: 20, why: "The threatened limb comes first." },
          { t: "Send to orthopaedics tomorrow", ok: false, harm: 25, why: "Ischaemia is time-critical." },
          { t: "Apply heat packs", ok: false, harm: 15, why: "Heat does not restore blood flow." }
        ] }
    ],
    debrief: `<ul><li><b>Life first</b> (ABCDE), then the limb: pulses, CRT, sensation, movement before and after splinting.</li>
      <li><b>Open fracture:</b> cefazolin 2 g IV within 1 hour (+ gentamicin grade III), tetanus 0.5 mL, saline dressing, splint, debridement within 24 h.</li>
      <li><b>Don't close</b> the wound; splint joints above and below.</li>
      <li><b>Compartment syndrome:</b> pain on passive stretch, tense limb → split dressings, fasciotomy.</li>
      <li><b>Pulseless limb:</b> realign gently, splint, refer.</li></ul>`
  });

  /* ===================== 5. Rhabdomyolysis ===================== */
  add({
    id: "rhabdo-found-down", chapter: "rhabdomyolysis", chapterTitle: "Rhabdomyolysis",
    title: "Found down after a party", teaser: "A man found on the floor the morning after heavy drinking: sore, weak, and passing cola-coloured urine. The killer is potassium.", specialty: "Medicine", hue: 20, level: 3, diff: 3, band: 3,
    badge: "Fluids and Potassium", diagnosis: "Rhabdomyolysis from prolonged immobilisation with hyperkalaemia and AKI",
    patient: "Man, 42 years, 65 kg", setting: "District hospital emergency",
    vitals: { BP: "104/66", Pulse: "112", Temp: "37.2 °C", RR: "20" }, start: 50, target: 83,
    decay: { grace: 78, every: 10, drop: 6, why: "Fluids were delayed while kidneys and potassium worsened." },
    objectives: [
      { t: "Recognise rhabdomyolysis", stages: [3] },
      { t: "Treat hyperkalaemia first", stages: [4] },
      { t: "Give early generous fluids", stages: [5] },
      { t: "Find compartment syndrome and know when to refer for dialysis", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "miss-k", t: "Missing hyperkalaemia." },
      { id: "slow-fluids", t: "Slow or no IV fluids." },
      { id: "miss-compartment", t: "Missing compartment syndrome." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 42-year-old was <b>found on the floor</b> the morning after heavy drinking, lying on his left side for many hours. He is sore and weak, and his urine is <b>cola-coloured</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "How long on the floor?", a: "<b>About 12 hours.</b>", k: "key", why: "Prolonged immobilisation crushes muscle.", sec: "overview" },
        { t: "Seizures, head injury, drugs (statins)?", a: "No seizure seen; no statins.", k: "key", why: "Other causes.", sec: "overview" },
        { t: "Urine output", a: "<b>Very little since waking.</b>", k: "key", why: "AKI.", sec: "presentation" },
        { t: "Palpitations, weakness", a: "Generally weak.", k: "ok", why: "Hyperkalaemia.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pressure areas", a: "<b>Red pressure marks on left hip and arm.</b>", k: "key", why: "Long lie.", sec: "presentation" },
        { t: "Left forearm", a: "<b>Swollen, tense, pain on passive finger stretch.</b>", k: "key", why: "Compartment syndrome.", sec: "presentation" },
        { t: "GCS, head", a: "GCS 15; no head injury.", k: "ok", why: "Exclude head injury in intoxication.", sec: "overview" },
        { t: "Hydration", a: "Dry mucosa.", k: "ok", why: "Hypovolaemia from fluid shift.", sec: "patho" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "ECG", tier: 1, tat: 5, a: "<b>Peaked T waves.</b>", k: "key", why: "Hyperkalaemia kills.", sec: "invest" },
        { t: "CK, creatinine, potassium, calcium, phosphate", tier: 2, tat: 60, a: "<b>CK 48,000; creatinine 2.6; K 6.8; calcium low.</b>", k: "key", why: "Diagnosis and severity.", sec: "invest" },
        { t: "Urine dipstick and microscopy", tier: 1, tat: 10, a: "<b>Blood 3+; no red cells.</b>", k: "key", why: "Myoglobin, not blood.", sec: "invest" },
        { t: "Glucose, blood gas", tier: 1, tat: 10, a: "Glucose 5.2; metabolic acidosis.", k: "ok", why: "Acidosis and cause.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Long lie, cola urine, dipstick blood without red cells, CK 48,000. What?", sec: "glance",
        teach: "Rhabdomyolysis: CK over 5 × upper normal (often over 1,000); dipstick blood positive with no red cells on microscopy. The classic triad (myalgia, weakness, dark urine) is often incomplete. AKI 15–55%, more if CK over 15,000.",
        options: [
          { t: "Rhabdomyolysis with AKI and hyperkalaemia", ok: true, why: "Long lie, very high CK, myoglobinuria.", ref: "Merck rhabdomyolysis" },
          { t: "Glomerulonephritis", ok: false, why: "That has red cells on microscopy." },
          { t: "Haemolysis", ok: false, why: "CK is normal in haemolysis." },
          { t: "Just a hangover", ok: false, harm: 20, why: "CK 48,000 with AKI is no hangover." }
        ] },
      { type: "choose", tag: "Potassium", q: "K 6.8 with peaked T waves. What first?", sec: "manage", heal: 15,
        teach: "ABC; treat hyperkalaemia first — calcium gluconate (protects the heart), insulin soluble + dextrose, salbutamol.",
        options: [
          { t: "IV calcium gluconate, then insulin with dextrose and nebulised salbutamol", ok: true, why: "Calcium stabilises the heart; insulin shifts potassium.", ref: "Merck; potassium page" },
          { t: "Wait for a repeat potassium", ok: false, harm: 25, pit: "miss-k", why: "ECG changes need treatment now." },
          { t: "Insulin without dextrose", ok: false, harm: 20, why: "Insulin alone causes hypoglycaemia." },
          { t: "Potassium supplements", ok: false, harm: 30, pit: "miss-k", why: "Potassium is already dangerously high." }
        ] },
      { type: "choose", tag: "Fluids", q: "What fluids?", sec: "manage",
        teach: "IV fluids early — 0.9% saline or Ringer's lactate; adults often 1–2 L bolus then about 200–300 mL/h, aiming urine 1–2 mL/kg/h (~200 mL/h). Reduce in heart failure, elderly, anuria. Bicarbonate and mannitol not routine.",
        options: [
          { t: "Saline 1–2 L bolus then about 200–300 mL/h, targeting urine ~200 mL/h; catheter and fluid balance", ok: true, why: "Flushes myoglobin and restores volume.", ref: "Merck; chapter (expert practice)" },
          { t: "Restrict fluids because of AKI", ok: false, harm: 20, pit: "slow-fluids", why: "Early generous fluids protect kidneys." },
          { t: "Routine mannitol and bicarbonate", ok: false, harm: 5, why: "Mannitol and bicarbonate are not routine." },
          { t: "20 L in the first hour", ok: false, harm: 25, pit: "dose-error", why: "A tenfold overload of fluid." }
        ] },
      { type: "choose", tag: "Why?", q: "How does muscle breakdown damage the kidneys?", sec: "patho",
        teach: "Damaged muscle releases CK, myoglobin, K⁺, phosphate, urate; fluid shifts into muscle → hypovolaemia; myoglobin + low volume + acid urine → tubular toxicity and casts → AKI; hyperkalaemia, acidosis, low calcium.",
        options: [
          { t: "Myoglobin, with low blood volume and acid urine, poisons and blocks the kidney tubules", ok: true, why: "This explains early generous fluids.", ref: "Merck" },
          { t: "Alcohol directly damages kidneys", ok: false, why: "Myoglobin and hypovolaemia do." },
          { t: "Kidneys are crushed", ok: false, why: "Muscle breakdown products cause it." },
          { t: "Infection", ok: false, why: "There is no infection here." }
        ] },
      { type: "choose", tag: "Forearm", q: "His left forearm is tense with pain on passive stretch. What now?", sec: "manage",
        teach: "Compartment syndrome → urgent fasciotomy.",
        options: [
          { t: "Compartment syndrome: urgent surgical referral for fasciotomy", ok: true, why: "Saves the limb and limits further muscle breakdown.", ref: "Merck" },
          { t: "Elevate and observe", ok: false, harm: 20, pit: "miss-compartment", why: "Compartment syndrome needs fasciotomy." },
          { t: "Tight bandage", ok: false, harm: 20, pit: "miss-compartment", why: "Raises compartment pressure." },
          { t: "Analgesia only", ok: false, harm: 20, pit: "miss-compartment", why: "Analgesia alone lets muscle death continue." }
        ] },
      { type: "choose", tag: "Dialysis?", scene: "<p>After 12 hours: urine 10 mL/h despite fluids, K 7.1, worsening acidosis, crackles.</p>", q: "What now?", sec: "manage",
        teach: "AKI with oliguria, refractory hyperkalaemia, acidosis or overload → dialysis.",
        options: [
          { t: "Refer urgently for dialysis (refractory K, acidosis, overload, oliguria); stop fluids", ok: true, why: "Medical measures have failed.", ref: "Merck" },
          { t: "More fluid boluses", ok: false, harm: 25, why: "He is overloaded and anuric." },
          { t: "Furosemide alone and wait", ok: false, harm: 15, why: "Dialysis indications are present." },
          { t: "Potassium-containing fluids", ok: false, harm: 25, pit: "miss-k", why: "Potassium-containing fluid worsens hyperkalaemia." }
        ] }
    ],
    debrief: `<ul><li><b>Rhabdomyolysis:</b> CK over 5 × ULN; dipstick blood without red cells; the classic triad is often incomplete.</li>
      <li><b>Potassium kills:</b> ECG; calcium gluconate, insulin + dextrose, salbutamol.</li>
      <li><b>Early fluids:</b> saline 1–2 L then ~200–300 mL/h, urine ~200 mL/h; less in heart failure/anuria.</li>
      <li><b>Compartment syndrome</b> → fasciotomy.</li>
      <li><b>Dialysis</b> for oliguria with refractory K, acidosis or overload.</li></ul>`
  });
})();
