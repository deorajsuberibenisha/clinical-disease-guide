/* Clinical Quest cases, set 60 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   lead poisoning, arsenicosis, internal leech, outbreak reporting (NEWARS), fever in a young infant.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Lead poisoning ===================== */
  add({
    id: "lead-battery-recycler", chapter: "lead-poisoning", chapterTitle: "Lead Poisoning",
    title: "Colic and a dropped wrist", teaser: "A man who breaks up old car batteries for scrap has belly cramps, anaemia and can't lift his right wrist. Nothing you prescribe will help until one thing changes.", specialty: "Toxicology", hue: 220, level: 3, diff: 3, band: 3,
    badge: "Remove the Source", diagnosis: "Occupational lead poisoning with motor neuropathy",
    patient: "Man, 38, battery recycler, 60 kg", setting: "District hospital, Phuentsholing",
    vitals: { BP: "150/94", HR: "84", Temp: "36.9 °C", Hb: "9.8 g/dL" }, start: 50, target: 145,
    objectives: [
      { t: "Suspect lead from the job and the signs", stages: [3] },
      { t: "Remove the source and decide on chelation", stages: [4] },
      { t: "Protect the children at home", stages: [6] }
    ],
    pitfalls: [
      { id: "no-source", t: "Treating without removing the source." },
      { id: "dose-error", t: "Chelator dose errors." },
      { id: "ignore-kids", t: "Ignoring children at home." }
    ],
    intro: "<p>A 38-year-old who <b>breaks up old car batteries</b> has <b>crampy abdominal pain</b>, tiredness and cannot lift his <b>right wrist</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Work", a: "<b>Melts battery plates at home for 3 years; no mask.</b>", k: "key", why: "Battery recycling is a WHO-listed source.", sec: "glance" },
        { t: "Bowels", a: "<b>Constipated with colic.</b>", k: "key", why: "Lead colic.", sec: "presentation" },
        { t: "Children at home", a: "<b>Two, aged 2 and 5.</b>", k: "key", why: "Children absorb 4–5 times more lead.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Right hand", a: "<b>Wrist drop; sensation normal.</b>", k: "key", why: "Motor neuropathy.", sec: "presentation" },
        { t: "Abdomen", a: "Soft, no peritonism.", k: "ok", why: "Colic without surgical abdomen.", sec: "presentation" },
        { t: "Confusion", a: "None.", k: "ok", why: "Encephalopathy changes treatment.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC and film", tier: 2, tat: 60, a: "<b>Hb 9.8; basophilic stippling.</b>", k: "key", why: "Classic lead film.", sec: "invest" },
        { t: "Whole-blood lead (referral lab)", tier: 3, tat: 4320, a: "<b>82 µg/dL.</b>", k: "key", why: "Confirms and grades.", sec: "invest" },
        { t: "Creatinine", tier: 2, tat: 60, a: "Mildly raised.", k: "ok", why: "Lead damages kidneys.", sec: "patho" }
      ] },
      { type: "choose", tag: "Suspect", q: "Battery recycler with colic, anaemia, stippling and wrist drop.", sec: "glance",
        teach: "A worker with colic, anaemia and wrist drop needs a whole-blood lead level. Basophilic stippling on the film. No blood lead level is safe.",
        options: [
          { t: "Lead poisoning — order whole-blood lead", ok: true, why: "Job, colic, anaemia and wrist drop fit.", ref: "Merck; WHO" },
          { t: "Radial nerve palsy from sleeping on the arm", ok: false, harm: 15, why: "Colic and stippling point to lead." },
          { t: "Iron deficiency only", ok: false, harm: 15, why: "Stippling and neuropathy point to lead." },
          { t: "Irritable bowel", ok: false, harm: 20, why: "Colic with anaemia and wrist drop is lead." }
        ] },
      { type: "choose", tag: "Treat", q: "Lead 82 µg/dL, symptomatic, no encephalopathy. 60 kg.", sec: "manage", heal: 15,
        teach: "Remove the source — the most important step. Chelation (expert-supervised): adults with symptoms and > 70 µg/dL. No encephalopathy: succimer 10 mg/kg orally 8-hourly for 5 days, then 12-hourly for 14 days (60 kg → 600 mg). No chelator on Bhutan NEML 2025 — refer and source with a toxicologist.",
        options: [
          { t: "Stop all battery work now; refer for toxicologist-supervised succimer 600 mg (10 mg/kg) 8-hourly × 5 days then 12-hourly × 14 days", ok: true, why: "Source removal plus chelation for symptoms over 70.", ref: "Merck" },
          { t: "Chelate and let him keep working", ok: false, harm: 30, pit: "no-source", why: "Re-exposure defeats chelation." },
          { t: "Succimer 6,000 mg 8-hourly", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 10 mg/kg is 600 mg." },
          { t: "Iron tablets only", ok: false, harm: 20, pit: "no-source", why: "Doesn't remove lead or the source." }
        ] },
      { type: "choose", tag: "Why?", q: "Why anaemia and wrist drop?", sec: "patho",
        teach: "Lead is stored in blood, soft tissue and bone; it damages the brain and nerves (neuropathy, lower IQ), blood (anaemia, stippling), kidney and BP.",
        options: [
          { t: "Lead poisons red-cell production and motor nerves", ok: true, why: "Explains stippling and wrist drop.", ref: "WHO" },
          { t: "Bleeding from the gut", ok: false, why: "Lead blocks haem and damages nerves." },
          { t: "Vitamin B12 deficiency", ok: false, why: "Stippling and the job point to lead." },
          { t: "A stroke", ok: false, why: "Peripheral motor neuropathy." }
        ] },
      { type: "choose", tag: "Family", q: "His children (2 and 5) live where he melts plates.", sec: "glance",
        teach: "Young children absorb 4–5 times as much lead as adults and put objects in their mouths. Child action level ≥ 3.5 µg/dL; admit children > 70 µg/dL or with neurological symptoms; chelate children > 45 µg/dL.",
        options: [
          { t: "Test both children's blood lead; stop melting at home; clean the house; check development and Hb", ok: true, why: "Children are at higher risk from the same source.", ref: "WHO; Merck" },
          { t: "Children are fine if they look well", ok: false, harm: 25, pit: "ignore-kids", why: "Lead causes silent harm to the brain." },
          { t: "Chelate both without testing", ok: false, harm: 20, why: "Test first; chelation by level." },
          { t: "Only test if they have pica", ok: false, harm: 15, pit: "ignore-kids", why: "Exposure alone is enough to test." }
        ] }
    ],
    debrief: `<ul><li><b>No blood lead level is safe.</b> Colic, anaemia, stippling, wrist drop → blood lead.</li>
      <li><b>Remove the source</b> — the key step.</li>
      <li><b>Chelation:</b> adults symptomatic &gt; 70, children &gt; 45 or encephalopathy; succimer 10 mg/kg 8-hourly × 5 d then 12-hourly × 14 d.</li>
      <li><b>Test the children</b> — they absorb 4–5× more; no chelator on NEML (refer).</li></ul>`
  });

  /* ===================== 2. Arsenicosis ===================== */
  add({
    id: "arsenic-migrant-soles", chapter: "arsenic-poisoning", chapterTitle: "Arsenic poisoning (acute and chronic arsenicosis)",
    title: "Raindrop skin and thick soles", teaser: "A construction worker who grew up on the plains has spotty dark-and-pale skin and hard, thickened palms and soles. In Bhutan's spring-water hills arsenic isn't common — so you have to ask where he drank before.", specialty: "Toxicology", hue: 120, level: 3, diff: 3, band: 3,
    badge: "Ask Where They Drank", diagnosis: "Chronic arsenicosis",
    patient: "Man, 44, construction worker", setting: "District hospital, Samdrup Jongkhar",
    vitals: { BP: "132/84", HR: "76", Temp: "36.8 °C", Weight: "56 kg" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise chronic arsenicosis", stages: [3] },
      { t: "Stop exposure and screen for cancer", stages: [4] },
      { t: "Manage acute arsenic poisoning", stages: [6] }
    ],
    pitfalls: [
      { id: "eczema", t: "Calling it eczema." },
      { id: "no-cancer-check", t: "No skin cancer check." },
      { id: "charcoal", t: "Relying on charcoal." }
    ],
    intro: "<p>A 44-year-old worker who <b>grew up on the Bengal plains</b> has <b>spotty pigmentation</b> and <b>thick, hard palms and soles</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Water source before Bhutan", a: "<b>Tube well for 30 years.</b>", k: "key", why: "Groundwater is the main source.", sec: "glance" },
        { t: "Tonics or remedies", a: "None.", k: "ok", why: "Some remedies contain arsenic.", sec: "scenarios" },
        { t: "Numb feet", a: "Mild.", k: "ok", why: "Neuropathy.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin", a: "<b>Raindrop hyper- and hypopigmentation on the trunk.</b>", k: "key", why: "Classic chronic sign.", sec: "presentation" },
        { t: "Palms and soles", a: "<b>Hyperkeratosis; one ulcerated nodule on the sole.</b>", k: "key", why: "Check for skin cancer.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine arsenic (referral)", tier: 3, tat: 4320, a: "<b>Raised.</b>", k: "key", why: "Confirms exposure.", sec: "invest" },
        { t: "Biopsy of the ulcerated nodule", tier: 3, tat: 4320, a: "Arranged.", k: "key", why: "Skin cancer.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Tube-well water for 30 years, raindrop pigmentation, palmar keratoses.", sec: "glance",
        teach: "Long-term arsenic exposure first shows in the skin: pigmentation changes and hard palms and soles; later skin, bladder and lung cancer. WHO guideline: 10 µg/L in drinking water.",
        options: [
          { t: "Chronic arsenicosis", ok: true, why: "Exposure and classic skin signs.", ref: "WHO" },
          { t: "Eczema — steroid cream", ok: false, harm: 15, pit: "eczema", why: "Raindrop pigmentation and keratoses are arsenic." },
          { t: "Vitiligo", ok: false, harm: 10, why: "Mixed dark and pale spots with keratoses." },
          { t: "Fungal infection", ok: false, harm: 10, why: "Keratoses with pigmentation suggest arsenic." }
        ] },
      { type: "choose", tag: "Manage", q: "Plan?", sec: "manage", heal: 15,
        teach: "Chronic: stop exposure — arsenic-safe water (WHO); treat keratoses; skin cancer surveillance; nutrition. Biopsy suspicious lesions.",
        options: [
          { t: "Safe water only, treat keratoses, biopsy the ulcer, regular skin cancer checks, nutrition", ok: true, why: "Stops exposure and watches for cancer.", ref: "WHO" },
          { t: "Chelation for all chronic cases", ok: false, harm: 10, why: "Chronic care is stopping exposure." },
          { t: "Reassure — no follow-up", ok: false, harm: 25, pit: "no-cancer-check", why: "Skin, bladder and lung cancer risk." },
          { t: "Steroid cream for the ulcer", ok: false, harm: 20, pit: "no-cancer-check", why: "Biopsy — could be cancer." }
        ] },
      { type: "choose", tag: "Why?", q: "How does arsenic harm cells?", sec: "patho",
        teach: "Arsenic binds sulfhydryl groups and substitutes for phosphate, disrupting cellular respiration; it damages capillaries, myocardium (QT prolongation, torsades) and nerves.",
        options: [
          { t: "It binds sulfhydryl groups and replaces phosphate, disrupting cell energy", ok: true, why: "Explains multi-organ toxicity.", ref: "Chapter" },
          { t: "It causes allergy", ok: false, why: "Direct cellular toxicity." },
          { t: "It blocks iron absorption", ok: false, why: "Disrupts cellular respiration." },
          { t: "It is an infection", ok: false, why: "It is chemical toxicity, not infection." }
        ] },
      { type: "choose", tag: "Acute", scene: "<p><b>Another patient</b> swallowed an arsenic pesticide: vomiting, rice-water diarrhoea, BP 80/50, QTc 540 ms.</p>", q: "Now?", sec: "manage",
        teach: "Acute: resuscitation, aggressive IV fluids, cardiac monitoring; avoid QT-prolonging drugs; correct K⁺/Mg²⁺; chelation (dimercaprol IM or DMPS IV, then DMSA) via poison centre. Activated charcoal binds arsenic poorly.",
        options: [
          { t: "Aggressive IV fluids, cardiac monitor, correct K and Mg, avoid QT drugs, call poison centre for chelation", ok: true, why: "Shock and long QT kill first.", ref: "Chapter (expert opinion)" },
          { t: "Activated charcoal and discharge", ok: false, harm: 30, pit: "charcoal", why: "Charcoal binds arsenic poorly; he is shocked." },
          { t: "Ondansetron and haloperidol for vomiting", ok: false, harm: 25, why: "QT-prolonging drugs with QTc 540." },
          { t: "Fluid restriction", ok: false, harm: 30, why: "Capillary leak and GI losses need fluids." }
        ] }
    ],
    debrief: `<ul><li><b>Chronic arsenicosis:</b> raindrop pigmentation, palmar/plantar keratoses — ask about groundwater from the plains.</li>
      <li><b>Stop exposure;</b> safe water; biopsy suspicious lesions; cancer surveillance.</li>
      <li><b>Acute:</b> fluids, cardiac monitoring, correct K/Mg, avoid QT drugs, chelation via poison centre.</li>
      <li><b>Charcoal</b> binds arsenic poorly.</li></ul>`
  });

  /* ===================== 3. Internal leech ===================== */
  add({
    id: "leech-nose-herder", chapter: "leech-bites", chapterTitle: "Leech bites and internal leech infestation",
    title: "Two weeks of nosebleeds", teaser: "A yak herder has had right-sided nosebleeds for two weeks and says something moves in his nose. He drinks from streams. Pulling hard is the wrong instinct.", specialty: "ENT", hue: 140, level: 3, diff: 3, band: 3,
    badge: "Don't Tear the Leech", diagnosis: "Nasal leech infestation",
    patient: "Man, 32, yak herder", setting: "District hospital, Haa",
    vitals: { BP: "118/72", HR: "92", Hb: "10.1 g/dL", SpO2: "98%" }, start: 55, target: 145,
    objectives: [
      { t: "Suspect an internal leech", stages: [3] },
      { t: "Remove it whole", stages: [4] },
      { t: "Recognise the dangerous child presentation", stages: [6] }
    ],
    pitfalls: [
      { id: "tear", t: "Tearing the leech." },
      { id: "cautery", t: "Cauterising without looking." },
      { id: "airway", t: "Missing airway or shock." }
    ],
    intro: "<p>A 32-year-old yak herder has had <b>right-sided nosebleeds for 2 weeks</b> and feels <b>something moving</b> in his nose.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Water", a: "<b>Drinks from streams and springs on the pasture.</b>", k: "key", why: "Ask directly — the key clue.", sec: "presentation" },
        { t: "Hoarseness, haemoptysis", a: "None.", k: "key", why: "Laryngeal leech risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Anterior rhinoscopy", a: "<b>Dark moving mass high in the right nostril.</b>", k: "key", why: "Leech seen.", sec: "presentation" },
        { t: "Pallor", a: "Mild.", k: "ok", why: "Chronic blood loss.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb", tier: 1, tat: 10, a: "<b>10.1 g/dL.</b>", k: "key", why: "Anaemia from repeated feeding.", sec: "manage" },
        { t: "CT sinuses", tier: 3, tat: 1440, a: "Not needed.", k: "low", why: "Leech is visible.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Unilateral nosebleeds, something moving, stream water.", sec: "glance",
        teach: "Internal leeches: think of them in unexplained nosebleeds, blood-stained saliva, hoarseness, after drinking stream water. Bleeding lasts because of hirudin.",
        options: [
          { t: "Nasal leech", ok: true, why: "Stream water, movement and unilateral bleeding.", ref: "Case series 2026" },
          { t: "Simple epistaxis — cautery", ok: false, harm: 20, pit: "cautery", why: "Look first — a leech is present." },
          { t: "Nasal tumour", ok: false, harm: 10, why: "A moving mass is a leech." },
          { t: "Bleeding disorder", ok: false, harm: 10, why: "Hirudin causes local bleeding." }
        ] },
      { type: "choose", tag: "Remove", q: "How?", sec: "manage", heal: 15,
        teach: "Topical 10% lidocaine spray (or saline/hypertonic saline) so the leech releases, then grasp with forceps and remove whole under direct vision. Do not tear it — remaining parts keep bleeding. Pressure or packing afterwards; treat anaemia (ferrous).",
        options: [
          { t: "10% lidocaine spray, wait for release, remove whole with forceps under direct vision; pressure; iron", ok: true, why: "Whole removal stops bleeding.", ref: "Case series 2026" },
          { t: "Pull it out hard with fingers", ok: false, harm: 25, pit: "tear", why: "Tearing leaves parts that keep bleeding." },
          { t: "Pack and send home", ok: false, harm: 20, why: "The leech stays and keeps feeding." },
          { t: "Cut it in half", ok: false, harm: 25, pit: "tear", why: "Never leave parts behind." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does it keep bleeding?", sec: "patho",
        teach: "Leech saliva contains hirudin (thrombin inhibitor), calin (platelet inhibitor), vasodilators and anaesthetic; internally it feeds repeatedly for weeks.",
        options: [
          { t: "Leech saliva contains hirudin and platelet inhibitors", ok: true, why: "Explains prolonged bleeding.", ref: "Chapter" },
          { t: "He has haemophilia", ok: false, why: "Hirudin acts locally; clotting is normal." },
          { t: "Dry air", ok: false, why: "Leech saliva anticoagulants." },
          { t: "Hypertension", ok: false, why: "Hirudin in leech saliva is the cause." }
        ] },
      { type: "choose", tag: "Child", scene: "<p><b>A 7-year-old</b>: pale, HR 140, Hb 5 g/dL, blood-stained saliva, noisy breathing.</p>", q: "Now?", sec: "manage",
        teach: "Airway first if stridor; resuscitate if anaemic or shocked; look in the throat; general anaesthesia for laryngeal or pharyngeal leeches (ENT); transfusion if severe.",
        options: [
          { t: "Airway and oxygen, resuscitate, transfuse, urgent ENT removal under GA", ok: true, why: "Airway and anaemia threaten life.", ref: "Case series 2026" },
          { t: "Grab it with forceps in the clinic", ok: false, harm: 30, pit: "airway", why: "Laryngeal leeches need GA." },
          { t: "Oral iron and review in a week", ok: false, harm: 30, pit: "airway", why: "Hb 5 with noisy breathing is an emergency." },
          { t: "Salt water gargles", ok: false, harm: 20, why: "Airway first, then ENT removal." }
        ] }
    ],
    debrief: `<ul><li><b>Unexplained nosebleeds, blood-stained saliva, hoarseness</b> + stream water → internal leech.</li>
      <li><b>10% lidocaine spray,</b> remove whole with forceps; never tear.</li>
      <li><b>Hirudin</b> explains prolonged bleeding; treat anaemia.</li>
      <li><b>Child with stridor or Hb 5:</b> airway, resuscitate, ENT under GA.</li></ul>`
  });

  /* ===================== 4. Outbreak (NEWARS) ===================== */
  add({
    id: "outbreak-school-lunch", chapter: "outbreak-notifiable", chapterTitle: "Outbreaks and Notifiable Diseases (NEWARS)",
    title: "Fourteen students after lunch", teaser: "Fourteen boarding students arrive vomiting within hours of the same lunch. Treating them is half the job. The other half is a report, a list and a curve.", specialty: "Public health", hue: 160, level: 3, diff: 3, band: 3,
    badge: "Report, List, Curve", diagnosis: "Point-source food-borne outbreak",
    patient: "14 students, 12–16 years", setting: "District hospital, Lhuentse",
    vitals: { Cases: "14", Onset: "4–8 h after lunch", Deaths: "0", Severe: "1" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise an outbreak and its type", stages: [3] },
      { t: "Report and investigate", stages: [4] },
      { t: "Know which single cases are outbreaks", stages: [6] }
    ],
    pitfalls: [
      { id: "no-report", t: "Not reporting." },
      { id: "no-samples", t: "No samples." },
      { id: "single-case", t: "Waiting for more measles cases." }
    ],
    intro: "<p>Fourteen students at a boarding school arrive with <b>vomiting and diarrhoea 4–8 hours after the same lunch</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Food history", a: "<b>All ate the chicken curry; students who skipped lunch are well.</b>", k: "key", why: "Food-specific attack rate points to the source.", sec: "manage" },
        { t: "Onset times", a: "<b>4–8 hours after lunch.</b>", k: "key", why: "Plot the epi curve.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Hydration", a: "<b>One severely dehydrated; others mild.</b>", k: "key", why: "Treat patients first.", sec: "manage" },
        { t: "Fever", a: "Absent in most.", k: "ok", why: "Short incubation without fever suggests a toxin.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool samples to RCDC (cold chain)", tier: 3, tat: 2880, a: "<b>Sent with case form.</b>", k: "key", why: "Lab confirmation.", sec: "manage" },
        { t: "Leftover food sample", tier: 3, tat: 2880, a: "Kept and sent.", k: "ok", why: "Confirms source.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "14 cases, same meal, single sharp peak at 4–8 hours.", sec: "patho",
        teach: "An outbreak is more cases than expected in a place and time. Point source: steep rise, slower fall within one incubation period (e.g. wedding food). Continuous source: plateau. Propagated: successive peaks one incubation apart.",
        options: [
          { t: "Point-source food-borne outbreak", ok: true, why: "Single sharp peak after one meal.", ref: "WHO; NEWARS" },
          { t: "Propagated person-to-person outbreak", ok: false, harm: 10, why: "That shows successive peaks." },
          { t: "Continuous water source", ok: false, harm: 10, why: "A continuous source shows a plateau." },
          { t: "Coincidence — not an outbreak", ok: false, harm: 25, pit: "no-report", why: "14 linked cases is an outbreak." }
        ] },
      { type: "choose", tag: "Act", q: "After treating the students?", sec: "manage", heal: 15,
        teach: "Report immediately (NEWARS immediate or event platform); inform the district health officer; line list; samples to RCDC in cold chain with the case-based form; case investigation within 48 h; control measures as soon as the source is suspected.",
        options: [
          { t: "Event report via NEWARS, inform DHO, line list, stool and food to RCDC in cold chain, stop serving the suspect food", ok: true, why: "Reporting and samples find and stop the source.", ref: "NEWARS 2015" },
          { t: "Treat and discharge — no report", ok: false, harm: 30, pit: "no-report", why: "Every outbreak is reported." },
          { t: "Report but send no samples", ok: false, harm: 15, pit: "no-samples", why: "Lab confirmation guides control." },
          { t: "Report next month in the routine summary", ok: false, harm: 25, pit: "no-report", why: "Outbreaks need immediate reporting." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a point-source curve fall quickly?", sec: "patho",
        teach: "Everyone was exposed at one time, so cases cluster within one incubation period; no ongoing exposure or person-to-person spread.",
        options: [
          { t: "One exposure at one time — cases fall within one incubation period", ok: true, why: "Distinguishes it from spread.", ref: "Chapter" },
          { t: "Treatment stopped transmission", ok: false, why: "The shape reflects single exposure." },
          { t: "Students became immune", ok: false, why: "It reflects a single exposure, not immunity." },
          { t: "Reporting stopped", ok: false, why: "It reflects a single exposure, not reporting." }
        ] },
      { type: "choose", tag: "Single case", scene: "<p><b>Next week:</b> one child with fever, rash and cough has a lab-confirmed measles IgM.</p>", q: "Now?", sec: "glance",
        teach: "All vaccine-preventable diseases are immediately notifiable; a single laboratory-confirmed measles or rubella case is an outbreak. Report immediately; case investigation within 48 h; contact tracing (household, school, health facility); vaccination response.",
        options: [
          { t: "Treat as an outbreak: immediate NEWARS report, investigate within 48 h, trace household/school/facility contacts, vaccination response", ok: true, why: "One confirmed measles case is an outbreak.", ref: "NEWARS 2015" },
          { t: "Wait for a second case", ok: false, harm: 30, pit: "single-case", why: "One confirmed case is enough." },
          { t: "Report weekly", ok: false, harm: 20, pit: "single-case", why: "Measles is immediately notifiable." },
          { t: "No action if the child recovers", ok: false, harm: 30, why: "Contacts need tracing and vaccination." }
        ] }
    ],
    debrief: `<ul><li><b>Outbreak</b> = more cases than expected; report via <b>NEWARS</b> immediately.</li>
      <li><b>Point source:</b> one sharp peak within one incubation; continuous: plateau; propagated: successive peaks.</li>
      <li><b>Line list, samples to RCDC in cold chain,</b> investigate within 48 h.</li>
      <li><b>One confirmed measles/rubella case</b> = outbreak.</li></ul>`
  });

  /* ===================== 5. Fever in a young infant ===================== */
  add({
    id: "fever-6wk-infant", chapter: "fever-approach", chapterTitle: "Approach to fever — all ages",
    title: "38.2 °C at six weeks", teaser: "A 6-week-old has a temperature of 38.2 °C but is feeding well and looks fine. In an older child you'd send her home. At this age the rules are different.", specialty: "Paediatrics", hue: 15, level: 3, diff: 3, band: 3,
    badge: "Under 3 Months Is High Risk", diagnosis: "Fever in an infant under 3 months (high risk by age)",
    patient: "Baby girl, 6 weeks, 4.5 kg", setting: "District hospital emergency, Tsirang",
    vitals: { Temp: "38.2 °C", HR: "160", RR: "44", SpO2: "98%" }, start: 50, target: 145,
    objectives: [
      { t: "Treat fever under 3 months as high risk", stages: [3] },
      { t: "Investigate and give the right antibiotics", stages: [4] },
      { t: "Recognise neutropenic sepsis in an adult", stages: [6] }
    ],
    pitfalls: [
      { id: "send-home", t: "Sending home because she looks well." },
      { id: "no-listeria", t: "No Listeria cover under 3 months." },
      { id: "delay-abx", t: "Delaying antibiotics in neutropenia." }
    ],
    intro: "<p>A 6-week-old has a temperature of <b>38.2 °C</b>. She is <b>feeding well</b> and looks well.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Age", a: "<b>6 weeks.</b>", k: "key", why: "Under 3 months with ≥ 38 °C is high risk.", sec: "glance" },
        { t: "Feeding, activity", a: "Feeding well.", k: "ok", why: "Doesn't remove risk at this age.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Full exam", a: "<b>No focus; fontanelle flat; no rash.</b>", k: "key", why: "Fever without localising signs.", sec: "presentation" },
        { t: "Perfusion", a: "CRT 2 s.", k: "ok", why: "No shock.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, CRP, blood culture", tier: 2, tat: 60, a: "<b>WBC 17; CRP raised.</b>", k: "key", why: "Abnormal WBC lowers the bar for LP.", sec: "scenarios" },
        { t: "Urine (clean catch)", tier: 2, tat: 30, a: "No pyuria.", k: "key", why: "UTI is a common cause.", sec: "scenarios" },
        { t: "Lumbar puncture", tier: 2, tat: 60, a: "Done: clear CSF.", k: "ok", why: "Meningitis.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Risk", q: "6 weeks, 38.2 °C, feeding well.", sec: "glance",
        teach: "Under 3 months with ≥ 38 °C is high risk (NICE). FBC, culture, CRP, urine; LP if unwell or WBC abnormal; parenteral antibiotics if unwell or results abnormal.",
        options: [
          { t: "High risk by age — full assessment and investigations", ok: true, why: "Age alone makes her high risk.", ref: "NICE NG143" },
          { t: "Looks well — paracetamol and home", ok: false, harm: 30, pit: "send-home", why: "Under 3 months is high risk." },
          { t: "Viral — no tests", ok: false, harm: 25, pit: "send-home", why: "Serious infection can't be excluded clinically." },
          { t: "Review tomorrow if still hot", ok: false, harm: 25, pit: "send-home", why: "Investigate now, not tomorrow." }
        ] },
      { type: "choose", tag: "Treat", q: "WBC 17, CRP raised. Antibiotics?", sec: "manage", heal: 15,
        teach: "Parenteral third-generation cephalosporin (cefotaxime or ceftriaxone); add ampicillin/amoxicillin under 3 months for Listeria.",
        options: [
          { t: "IV cefotaxime plus ampicillin (Listeria cover); admit", ok: true, why: "Under 3 months needs Listeria cover.", ref: "NICE NG143" },
          { t: "Cefotaxime alone", ok: false, harm: 15, pit: "no-listeria", why: "Add ampicillin under 3 months." },
          { t: "Oral amoxicillin at home", ok: false, harm: 25, pit: "send-home", why: "Needs parenteral antibiotics and admission." },
          { t: "No antibiotics until cultures return", ok: false, harm: 25, why: "Abnormal results need treatment now." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is fever riskier at this age?", sec: "patho",
        teach: "Pyrogens trigger cytokines (IL-1, TNF-α, IL-6) and prostaglandin E2, which reset the hypothalamic set point. Very young infants may not even mount a fever, so a fever at this age is taken seriously; NICE classes every infant under 3 months with ≥ 38 °C as high risk.",
        options: [
          { t: "Young infants may not mount a fever, and looking well doesn't exclude serious infection, so a fever at this age counts as high risk", ok: true, why: "This is why the rule goes by age, not by appearance.", ref: "Chapter; NICE NG143" },
          { t: "Young babies always get high fevers", ok: false, why: "Risk, not height of fever." },
          { t: "Teething", ok: false, why: "Teething doesn't cause fever at 6 weeks." },
          { t: "Overwrapping is the only cause", ok: false, why: "Infection must be excluded." }
        ] },
      { type: "choose", tag: "Adult", scene: "<p><b>Next patient:</b> a 52-year-old on cancer chemotherapy, 38.4 °C, feels unwell.</p>", q: "Now?", sec: "manage",
        teach: "Neutropenic sepsis until proven otherwise: bloods, cultures and empirical IV piperacillin–tazobactam immediately.",
        options: [
          { t: "Neutropenic sepsis: cultures and IV piperacillin–tazobactam immediately, before the count returns", ok: true, why: "Delay kills in neutropenia.", ref: "NICE CG151" },
          { t: "Wait for the neutrophil count", ok: false, harm: 30, pit: "delay-abx", why: "Give antibiotics immediately; don't wait." },
          { t: "Paracetamol and review tomorrow", ok: false, harm: 35, pit: "delay-abx", why: "Neutropenic sepsis can kill in hours." },
          { t: "Oral amoxicillin", ok: false, harm: 25, why: "IV piperacillin–tazobactam." }
        ] }
    ],
    debrief: `<ul><li><b>Under 3 months with ≥ 38 °C</b> = high risk, even if well.</li>
      <li><b>FBC, CRP, culture, urine;</b> LP if unwell or WBC abnormal.</li>
      <li><b>Cefotaxime + ampicillin</b> (Listeria) under 3 months.</li>
      <li><b>Chemotherapy + fever</b> = neutropenic sepsis: IV piperacillin–tazobactam immediately.</li></ul>`
  });
})();
