/* Clinical Quest cases, set 89 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   infant HIV, cow's milk protein allergy, infantile haemangioma, undescended testis, hypospadias.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Infant HIV ===================== */
  add({
    id: "hiv-infant-thrush-7kg", chapter: "hiv-child", chapterTitle: "HIV in Infants & Children",
    title: "Thrush that won't go", teaser: "An 8-month-old, 7 kg, has stubborn thrush and poor weight gain. His mother was diagnosed with HIV late in pregnancy. An antibody test won't answer the question — a PCR will.", specialty: "Paediatrics", hue: 350, level: 3, diff: 3, band: 3,
    badge: "Tablets by Weight", diagnosis: "Infant HIV infection",
    patient: "Boy, 8 months, 7 kg", setting: "District hospital paediatric OPD, Samtse",
    vitals: { T: "37.2 °C", HR: "128", RR: "36", Weight: "7 kg" }, start: 50, target: 145,
    objectives: [
      { t: "Test correctly under 18 months", stages: [3] },
      { t: "Start ART by weight band", stages: [4] },
      { t: "Prophylaxis, TB screen and the mother", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "antibody", t: "Relying on an antibody test under 18 months." },
      { id: "dose-error", t: "Weight-band dose errors." }
    ],
    intro: "<p>An <b>8-month-old boy, 7 kg</b>, has <b>oral thrush</b> that keeps coming back and has <b>gained little weight</b> for 3 months. His mother was <b>diagnosed with HIV late in pregnancy</b> and missed follow-up.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mother's HIV and ART", a: "<b>Diagnosed late in pregnancy; stopped ART; breastfeeding.</b>", k: "key", why: "High maternal viral load and breastfeeding raise transmission risk.", sec: "overview" },
        { t: "Infant prophylaxis and testing", a: "<b>None given; never tested.</b>", k: "key", why: "Missed PMTCT steps.", sec: "manage" },
        { t: "Cough, TB contact", a: "Grandfather on TB treatment.", k: "ok", why: "TB is common with HIV; screen.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Growth", a: "<b>Weight dropping across centiles.</b>", k: "key", why: "Failure to thrive is a key feature.", sec: "presentation" },
        { t: "Mouth, nodes, parotids", a: "Thrush; generalised lymphadenopathy.", k: "ok", why: "Typical infant HIV features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HIV DNA/RNA PCR", tier: 3, tat: 2880, a: "<b>Positive.</b>", k: "key", why: "PCR is the test under 18 months.", sec: "invest" },
        { t: "HIV antibody test", tier: 1, tat: 20, a: "Positive.", k: "low", why: "Maternal antibody can persist to 18 months; it doesn't prove infection.", sec: "invest" },
        { t: "CD4 %, Hb, TB screen", tier: 2, tat: 1440, a: "Sent.", k: "ok", why: "Baseline and TB screening.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "How is infection confirmed at 8 months?", sec: "invest",
        teach: "Antibody tests are unreliable under 18 months (maternal antibody). Use HIV DNA/RNA PCR; antibody testing after 18 months and after weaning.",
        options: [
          { t: "Positive HIV PCR confirms infant infection", ok: true, why: "PCR detects the virus itself.", ref: "HIV-child chapter" },
          { t: "Positive antibody test is enough", ok: false, harm: 25, pit: "antibody", why: "Antibody may be the mother's." },
          { t: "Wait until 18 months to test", ok: false, harm: 35, why: "Untreated infants have high death rates in the first two years." },
          { t: "CD4 alone", ok: false, harm: 20, why: "CD4 doesn't diagnose HIV." }
        ] },
      { type: "choose", tag: "ART", q: "He weighs 7 kg. Start ART?", sec: "manage", heal: 15,
        teach: "Bhutan 2024: children over 4 weeks and 6 kg start pALD (ABC + 3TC + DTG paediatric dispersible FDC) once daily by weight: 6–9.9 kg 3 tablets; 10–13.9 kg 4; 14–19.9 kg 5; 20–24.9 kg 6.",
        options: [
          { t: "pALD 3 dispersible tablets once daily (6–9.9 kg band)", ok: true, why: "7 kg is in the 6–9.9 kg band → 3 tablets.", ref: "Bhutan 2024; HIV-child chapter" },
          { t: "pALD 30 tablets daily", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 3 tablets for 6–9.9 kg." },
          { t: "pALD 5 tablets daily", ok: false, harm: 25, pit: "dose-error", why: "5 tablets is the 14–19.9 kg band." },
          { t: "Delay ART until CD4 is low", ok: false, harm: 35, why: "Early ART changes survival in infants." }
        ] },
      { type: "choose", tag: "Prophylaxis", q: "Also start?", sec: "manage",
        teach: "Co-trimoxazole prophylaxis by weight band; TB screening; growth, development, immunisation and nutrition support.",
        options: [
          { t: "Co-trimoxazole prophylaxis by weight band, TB screen (grandfather has TB), nutrition support", ok: true, why: "Prevents PCP and catches TB.", ref: "HIV-child chapter" },
          { t: "Nothing else", ok: false, harm: 25, why: "PCP and TB kill infants with HIV." },
          { t: "Stop immunisations", ok: false, harm: 20, why: "Continue growth and immunisation care." },
          { t: "Antibiotics for 3 months", ok: false, harm: 15, why: "Prophylaxis is co-trimoxazole." }
        ] },
      { type: "choose", tag: "Mother", q: "And the mother?", sec: "manage",
        teach: "Treat the mother: restart maternal ART and link both to care. Continue breastfeeding with maternal ART.",
        options: [
          { t: "Restart her ART and link mother and baby to care; continue breastfeeding", ok: true, why: "Treating the mother protects her and the family.", ref: "HIV-child chapter" },
          { t: "Stop breastfeeding immediately and abandon follow-up", ok: false, harm: 20, why: "Breastfeeding continues with maternal ART." },
          { t: "Treat only the baby", ok: false, harm: 25, why: "The mother needs ART too." },
          { t: "Tell the village", ok: false, harm: 25, why: "Confidentiality is essential." }
        ] }
    ],
    debrief: `<ul><li><b>Under 18 months:</b> PCR, not antibody.</li>
      <li><b>pALD once daily by weight:</b> 6–9.9 kg → 3 tablets.</li>
      <li><b>Co-trimoxazole + TB screen + nutrition.</b></li>
      <li><b>Treat the mother.</b></li></ul>`
  });

  /* ===================== 2. Cow's milk protein allergy ===================== */
  add({
    id: "cmpa-first-formula-hives", chapter: "cows-milk-allergy", chapterTitle: "Cow's milk protein allergy (infants and children)",
    title: "The first bottle", teaser: "A 5-month-old breastfed baby had her first bottle of formula. Within 20 minutes: hives, swollen lips, vomiting and a cough. Timing tells you the type.", specialty: "Paediatrics", hue: 40, level: 3, diff: 3, band: 3,
    badge: "Timing Tells the Type", diagnosis: "IgE-mediated cow's milk protein allergy",
    patient: "Girl, 5 months, 6 kg", setting: "District hospital emergency, Punakha",
    vitals: { HR: "150", RR: "44", SpO2: "95%", T: "36.9 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Classify the reaction by timing", stages: [3] },
      { t: "Treat anaphylaxis with the right dose", stages: [4] },
      { t: "Plan feeding and recognise other types", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Adrenaline dose errors." },
      { id: "stop-bf", t: "Stopping breastfeeding." }
    ],
    intro: "<p>A <b>5-month-old</b>, exclusively breastfed, had her <b>first bottle of cow's milk formula</b>. Within <b>20 minutes</b> she developed <b>hives, swollen lips, vomiting and a cough with wheeze</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Timing", a: "<b>20 minutes after first formula.</b>", k: "key", why: "Minutes to 2 hours = IgE-mediated.", sec: "overview" },
        { t: "Eczema, family atopy", a: "Moderate eczema; father has asthma.", k: "ok", why: "Atopy is common; moderate–severe eczema predicts persistence.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway and breathing", a: "<b>Wheeze, lip swelling.</b>", k: "key", why: "Respiratory involvement = anaphylaxis.", sec: "presentation" },
        { t: "Skin", a: "Widespread urticaria.", k: "ok", why: "Skin features of IgE allergy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Weight", tier: 1, tat: 2, a: "<b>6 kg.</b>", k: "key", why: "Needed for the adrenaline dose.", sec: "drugs" },
        { t: "Skin prick / specific IgE", tier: 3, tat: 10080, a: "Later, with the story.", k: "low", why: "Supports the diagnosis later.", sec: "glance" }
      ] },
      { type: "choose", tag: "Type", q: "Which type?", sec: "overview",
        teach: "Minutes–2 h (hives, swelling, vomiting, wheeze) = IgE. 1–4 h repeated profuse vomiting = FPIES. Well baby with bloody mucus stools = proctocolitis.",
        options: [
          { t: "IgE-mediated cow's milk allergy with anaphylaxis", ok: true, why: "Minutes after milk with skin and respiratory signs.", ref: "Saxena & Tam 2026; Merck" },
          { t: "Lactose intolerance", ok: false, harm: 25, why: "Lactose intolerance gives frothy stools, no hives or wheeze." },
          { t: "FPIES", ok: false, harm: 15, why: "FPIES is delayed 1–4 h, without hives." },
          { t: "Colic", ok: false, harm: 30, why: "Colic doesn't cause hives and wheeze." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment now (6 kg)?", sec: "manage", heal: 15,
        teach: "IM adrenaline 0.01 mg/kg of 1 mg/mL (max 0.5 mg): 0.01 × 6 = 0.06 mg = 0.06 mL. Cetirizine is for mild hives, not anaphylaxis.",
        options: [
          { t: "IM adrenaline 0.06 mg (0.06 mL of 1 mg/mL) into the thigh", ok: true, why: "0.01 mg/kg × 6 kg = 0.06 mg.", ref: "Merck; anaphylaxis-child" },
          { t: "IM adrenaline 0.6 mL of 1 mg/mL", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 0.06 mL is the dose." },
          { t: "Cetirizine only", ok: false, harm: 35, why: "Antihistamines don't treat anaphylaxis." },
          { t: "IV adrenaline 1 mg/mL bolus", ok: false, harm: 40, why: "The chapter route for anaphylaxis is IM 0.01 mg/kg of 1 mg/mL, not an IV bolus." }
        ] },
      { type: "choose", tag: "Feeding", q: "Feeding plan?", sec: "manage",
        teach: "Continue breastfeeding; strict avoidance of cow's milk (usually goat/buffalo too). Formula-fed: extensively hydrolysed formula, amino-acid if it fails; soy acceptable. Mother: calcium 1 g and vitamin D if she eliminates dairy. Written action plan.",
        options: [
          { t: "Continue breastfeeding; avoid cow's/goat/buffalo milk; action plan; eHF or soy if formula needed", ok: true, why: "Safe nutrition without the allergen.", ref: "Saxena & Tam 2026" },
          { t: "Stop breastfeeding", ok: false, harm: 25, pit: "stop-bf", why: "Breastfeeding continues; only cow-milk products are avoided." },
          { t: "Switch to goat's milk", ok: false, harm: 30, why: "The chapter advises avoiding goat and buffalo milk too." },
          { t: "Reintroduce milk next week", ok: false, harm: 30, why: "IgE reintroduction is a supervised challenge later." }
        ] },
      { type: "choose", tag: "Other type", scene: "<p>Another baby, 3 weeks old, <b>breastfed, thriving</b>, has <b>blood and mucus streaks in stools</b>.</p>", q: "Likely?", sec: "overview",
        teach: "Well, thriving baby with blood/mucus stools = food-protein-induced proctocolitis — non-IgE; even in breastfed babies; maternal dairy elimination for convincing symptoms.",
        options: [
          { t: "Proctocolitis (non-IgE); consider maternal dairy elimination with calcium and vitamin D", ok: true, why: "Thriving with blood-streaked stools fits FPIAP.", ref: "Saxena & Tam 2026" },
          { t: "Intussusception — surgery", ok: false, harm: 20, why: "A thriving baby with streaks is not intussusception." },
          { t: "Stop breastfeeding", ok: false, harm: 25, pit: "stop-bf", why: "Continue breastfeeding; adjust the mother diet if needed." },
          { t: "IM adrenaline", ok: false, harm: 20, why: "Proctocolitis is not an IgE reaction; no adrenaline needed." }
        ] }
    ],
    debrief: `<ul><li><b>Minutes–2 h</b> = IgE; <b>1–4 h vomiting</b> = FPIES; <b>bloody stools in a well baby</b> = proctocolitis.</li>
      <li><b>Anaphylaxis:</b> IM adrenaline 0.01 mg/kg (6 kg → 0.06 mL of 1 mg/mL).</li>
      <li><b>Keep breastfeeding;</b> avoid cow/goat/buffalo milk.</li>
      <li>Calcium and vitamin D on a milk-free diet.</li></ul>`
  });

  /* ===================== 3. Infantile haemangioma ===================== */
  add({
    id: "haemangioma-eyelid-strawberry", chapter: "infantile-haemangioma", chapterTitle: "Infantile haemangioma and vascular birthmarks",
    title: "A strawberry on the eyelid", teaser: "A 6-week-old has a fast-growing red lump on her upper eyelid that is starting to close the eye. Most haemangiomas fade on their own — this one is an emergency.", specialty: "Paediatrics", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Eye = Emergency", diagnosis: "Periocular infantile haemangioma",
    patient: "Girl, 6 weeks, 4 kg", setting: "District hospital paediatric OPD, Wangdue",
    vitals: { HR: "142", RR: "40", T: "36.8 °C", Weight: "4 kg" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise a high-risk haemangioma", stages: [3] },
      { t: "Refer for propranolol with the right dose", stages: [4] },
      { t: "Reassure about low-risk lesions", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "wait-eye", t: "Waiting with an eye haemangioma." },
      { id: "dose-error", t: "Propranolol dose errors." }
    ],
    intro: "<p>A <b>6-week-old girl</b> has a <b>bright red raised lump on her right upper eyelid</b> that appeared at 2 weeks and is <b>growing fast</b>; it now <b>partly covers the eye</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "When it appeared and growth", a: "<b>Faint mark at 2 weeks; doubled in a month.</b>", k: "key", why: "Haemangiomas grow fast — 80% of final size by 3 months.", sec: "patho" },
        { t: "Noisy breathing, feeding", a: "Normal.", k: "ok", why: "Beard-area lesions can involve the airway.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Lesion", a: "<b>Lobulated 'strawberry' on the upper lid; eye half-closed.</b>", k: "key", why: "A periocular site is an emergency (amblyopia).", sec: "glance" },
        { t: "Other lesions", a: "One small one on the back.", k: "ok", why: "Count lesions.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests / baseline.", items: [
        { t: "HR, BP, heart sounds, glucose risk", tier: 1, tat: 10, a: "<b>Normal.</b>", k: "key", why: "Baseline before propranolol.", sec: "presentation" },
        { t: "Photograph and measure", tier: 1, tat: 5, a: "Done.", k: "ok", why: "Measure and photograph at each visit.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Risk", q: "Watch or treat?", sec: "manage",
        teach: "Treat early if periocular (emergency), beard/airway, large facial, ulcerated, or lumbosacral/perineal. Most small lesions: watch, photograph.",
        options: [
          { t: "High-risk periocular haemangioma — treat urgently", ok: true, why: "Covering the eye risks permanent visual loss.", ref: "Merck" },
          { t: "Reassure — all fade by 5 years", ok: false, harm: 35, pit: "wait-eye", why: "Eye lesions need treatment now." },
          { t: "Laser it in the clinic", ok: false, harm: 20, why: "Propranolol is first-line." },
          { t: "Surgery now", ok: false, harm: 20, why: "Surgery only for life-threatening lesions." }
        ] },
      { type: "choose", tag: "Treat", q: "Propranolol (paediatrician-started) — 4 kg?", sec: "manage", heal: 15,
        teach: "Oral propranolol 1 mg/kg/day in 2–3 divided doses, increase to 2–3 mg/kg/day; with feeds; ~6–12 months, taper. Monitor HR and BP for 2 h after first doses; stop during illness with poor feeding (hypoglycaemia). 1 × 4 = 4 mg/day to start.",
        options: [
          { t: "Refer to paediatrician; start 4 mg/day (1 mg/kg/day) in 2–3 doses with feeds, monitor HR/BP 2 h", ok: true, why: "1 mg/kg/day × 4 kg = 4 mg/day.", ref: "Merck; Bhutan note" },
          { t: "Propranolol 40 mg/day", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 4 mg/day to start." },
          { t: "Give on an empty stomach overnight", ok: false, harm: 25, why: "Give with feeds; hypoglycaemia risk." },
          { t: "Continue through vomiting illness", ok: false, harm: 25, why: "Stop during illness with poor feeding." }
        ] },
      { type: "choose", tag: "Back lesion", q: "The small one on her back?", sec: "manage",
        teach: "Uncomplicated: reassure; explain natural history (involute from 12–18 months, many gone by 3–5 years); serial photographs; monthly review in the growth phase. Small superficial: timolol 0.5% gel 1 drop twice daily.",
        options: [
          { t: "Reassure, photograph, review monthly in the growth phase", ok: true, why: "Most involute without treatment.", ref: "Merck" },
          { t: "Excise it", ok: false, harm: 20, why: "Surgery only for life-threatening lesions." },
          { t: "Steroid injection", ok: false, harm: 15, why: "Steroid injection is not first-line for haemangioma." },
          { t: "Ignore completely", ok: false, harm: 10, why: "Monitor monthly with photographs during the growth phase." }
        ] },
      { type: "choose", tag: "Look-alike", scene: "<p>Another baby has a <b>flat dark-red patch on one side of the forehead</b> from birth.</p>", q: "What is it?", sec: "overview",
        teach: "Port-wine stain: flat, dark red, present at birth, one side; persists and darkens; facial V1 → Sturge–Weber check.",
        options: [
          { t: "Port-wine stain — persists; check for Sturge–Weber with a forehead (V1) lesion", ok: true, why: "Flat, from birth, one-sided.", ref: "Haemangioma chapter" },
          { t: "Haemangioma — will fade", ok: false, harm: 20, why: "Port-wine stains persist." },
          { t: "Mongolian spot", ok: false, harm: 15, why: "Mongolian spots are blue-grey on the back." },
          { t: "Bruise from delivery", ok: false, harm: 15, why: "A persistent flat red patch is vascular." }
        ] }
    ],
    debrief: `<ul><li><b>80% of growth by 3 months;</b> involutes from 12–18 months.</li>
      <li><b>Eye = emergency;</b> beard, airway, large face, ulcer, lumbosacral also treat.</li>
      <li><b>Propranolol 1 mg/kg/day</b> (4 kg → 4 mg/day) with feeds; stop if not feeding.</li>
      <li>Port-wine stain persists — V1 → Sturge–Weber.</li></ul>`
  });

  /* ===================== 4. Undescended testis ===================== */
  add({
    id: "undescended-testis-7-months", chapter: "undescended-testis-child", chapterTitle: "Undescended Testis (Cryptorchidism) — Children",
    title: "Empty at the immunisation visit", teaser: "At his 7-month vaccine, a term boy's left scrotum is empty and flat. A small testis is in the groin and won't come down. And a 10-year-old with an empty scrotum now has sudden groin pain.", specialty: "Paediatric surgery", hue: 210, level: 3, diff: 2, band: 3,
    badge: "Refer by 6 Months", diagnosis: "Palpable left undescended testis",
    patient: "Boy, 7 months", setting: "District hospital immunisation clinic, Lhuentse",
    vitals: { T: "36.7 °C", HR: "120", RR: "30", Weight: "8 kg" }, start: 60, target: 145,
    objectives: [
      { t: "Tell undescended from retractile", stages: [3] },
      { t: "Refer at the right age", stages: [4] },
      { t: "Spot DSD and torsion", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "wait-puberty", t: "Waiting until puberty." },
      { id: "torsion-delay", t: "Delaying torsion surgery." }
    ],
    intro: "<p>At his <b>7-month immunisation</b>, a <b>term boy</b> has an <b>empty, flat left hemiscrotum</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Term or preterm; at birth", a: "<b>Term; noted empty at birth.</b>", k: "key", why: "Not descended by 6 months corrected → refer.", sec: "manage" },
        { t: "Groin swelling", a: "Bulge on crying.", k: "ok", why: "Hernia often coexists.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine (warm hands, frog-leg).", items: [
        { t: "Sweep from groin to scrotum", a: "<b>Small testis in the left groin; cannot be brought to the scrotum.</b>", k: "key", why: "Retractile testes come fully down and stay; this doesn't.", sec: "presentation" },
        { t: "Penis and right testis", a: "Normal penis; right testis in scrotum.", k: "ok", why: "Hypospadias or both impalpable suggests DSD.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical examination", tier: 1, tat: 5, a: "<b>Diagnosis is clinical.</b>", k: "key", why: "A palpable testis needs no imaging.", sec: "presentation" },
        { t: "Ultrasound", tier: 2, tat: 1440, a: "Not needed.", k: "low", why: "Surgeons decide by examination.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "ddx",
        teach: "Retractile: can be brought fully into the scrotum and stays without tension — no treatment, yearly review. Undescended: cannot be brought down.",
        options: [
          { t: "Palpable left undescended testis (± hernia)", ok: true, why: "Felt in the groin; won't stay in the scrotum.", ref: "Undescended testis chapter [1]" },
          { t: "Retractile testis — no action", ok: false, harm: 25, why: "Retractile testes come fully down and stay." },
          { t: "Hydrocele", ok: false, harm: 15, why: "Hydrocele transilluminates with the testis inside." },
          { t: "Absent testis — nothing to do", ok: false, harm: 25, why: "The testis is palpable in the groin, so it is not absent." }
        ] },
      { type: "choose", tag: "Refer", q: "When?", sec: "manage", heal: 15,
        teach: "Not descended by 6 months corrected → refer; surgery at 6–12 (to 18) months. Subfertility and ~2× cancer risk, lower if fixed early.",
        options: [
          { t: "Refer now for orchidopexy (± herniotomy) before 12–18 months", ok: true, why: "Early fixation protects fertility and lowers cancer risk.", ref: "Undescended testis chapter [1][2]" },
          { t: "Wait until puberty", ok: false, harm: 30, pit: "wait-puberty", why: "Surgery belongs at 6–12 (to 18) months, not at puberty." },
          { t: "Hormone injections", ok: false, harm: 15, why: "Surgery is the treatment." },
          { t: "Re-check at school entry", ok: false, harm: 25, pit: "wait-puberty", why: "School entry is far too late for orchidopexy." }
        ] },
      { type: "choose", tag: "DSD", scene: "<p>A newborn has <b>both testes impalpable and hypospadias</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Bilateral impalpable or with hypospadias/ambiguous genitalia: same-week endocrine/DSD review (CAH/DSD).",
        options: [
          { t: "Same-week endocrine/DSD review (CAH)", ok: true, why: "The chapter links this picture to CAH or a DSD.", ref: "Undescended testis chapter [1]" },
          { t: "Review at 6 months", ok: false, harm: 30, why: "The chapter asks for same-week endocrine/DSD review." },
          { t: "Circumcise and observe", ok: false, harm: 25, why: "Never circumcise with hypospadias." },
          { t: "Reassure", ok: false, harm: 30, why: "DSD/CAH must be excluded." }
        ] },
      { type: "choose", tag: "Torsion", scene: "<p>A <b>10-year-old with an empty right scrotum</b> (never treated) has <b>sudden severe right groin pain and vomiting</b>.</p>", q: "Now?", sec: "manage",
        teach: "Empty scrotum + groin pain = torsion of an undescended testis. Salvage 80–100% if fixed within 6–8 h, almost none after 12 h. Don't wait for ultrasound if clinically clear.",
        options: [
          { t: "Torsion of an undescended testis — emergency surgery now", ok: true, why: "Salvage depends on hours.", ref: "Undescended testis chapter [1][3]" },
          { t: "Ultrasound tomorrow", ok: false, harm: 35, pit: "torsion-delay", why: "Hours matter: salvage falls to almost none after 12 h." },
          { t: "Analgesia and observe", ok: false, harm: 35, pit: "torsion-delay", why: "Observation delays surgery and loses the testis." },
          { t: "Appendicitis — antibiotics", ok: false, harm: 25, why: "Empty scrotum + groin pain = torsion." }
        ] }
    ],
    debrief: `<ul><li><b>Retractile</b> comes down and stays; <b>undescended</b> doesn't.</li>
      <li><b>Refer by 6 months;</b> surgery at 6–12 (to 18) months.</li>
      <li><b>Both impalpable / hypospadias</b> → same-week DSD review.</li>
      <li><b>Empty scrotum + groin pain</b> = torsion — surgery within 6–8 h.</li></ul>`
  });

  /* ===================== 5. Hypospadias ===================== */
  add({
    id: "hypospadias-hooded-foreskin", chapter: "hypospadias", chapterTitle: "Hypospadias",
    title: "A hooded foreskin", teaser: "At the newborn check, the foreskin looks like a hood and the urine opening is under the tip. The grandparents plan a circumcision. Stop — the surgeon needs that foreskin.", specialty: "Paediatric surgery", hue: 280, level: 3, diff: 2, band: 3,
    badge: "Don't Circumcise", diagnosis: "Distal hypospadias",
    patient: "Boy, 2 days", setting: "District hospital postnatal ward, Bumthang",
    vitals: { T: "36.8 °C", HR: "138", RR: "44", Weight: "3.1 kg" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise hypospadias", stages: [3] },
      { t: "Protect the foreskin and refer", stages: [4] },
      { t: "Spot the DSD warning", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "circumcise", t: "Circumcision before repair." },
      { id: "assume-sex", t: "Assuming sex in proximal hypospadias with undescended testes." }
    ],
    intro: "<p>At the <b>newborn check</b>, a 2-day-old boy has a <b>hooded foreskin</b> and the <b>urine opening sits under the glans</b>. The family plan a traditional circumcision.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Family plans", a: "<b>Circumcision planned next week.</b>", k: "key", why: "Foreskin is used in the repair.", sec: "manage" },
        { t: "Urine stream", a: "Passes urine; stream goes down.", k: "ok", why: "Meatal position changes the stream.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Meatus and foreskin", a: "<b>Meatus at the coronal sulcus underside; dorsal hooded foreskin.</b>", k: "key", why: "Distal hypospadias.", sec: "presentation" },
        { t: "Testes", a: "<b>Both in the scrotum.</b>", k: "key", why: "Undescended testes with proximal hypospadias raise DSD concern.", sec: "presentation" },
        { t: "Chordee", a: "Slight downward bend.", k: "ok", why: "Chordee is common.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Genetic/endocrine tests", tier: 3, tat: 10080, a: "<b>Not needed for distal hypospadias with descended testes.</b>", k: "key", why: "Only for proximal or with undescended testes.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Urethra opens on the underside; distal (glans/coronal) commonest; dorsal hooded foreskin; chordee.",
        options: [
          { t: "Distal hypospadias", ok: true, why: "Coronal meatus with a hooded foreskin.", ref: "Merck; Alqadrie 2026" },
          { t: "Normal variant", ok: false, harm: 20, why: "An abnormal meatus is hypospadias." },
          { t: "Phimosis", ok: false, harm: 15, why: "Phimosis is a tight foreskin with a normal meatus." },
          { t: "DSD — urgent", ok: false, harm: 10, why: "Distal with descended testes is not a DSD concern." }
        ] },
      { type: "choose", tag: "Advice", q: "What do you tell the family?", sec: "manage", heal: 15,
        teach: "Do not circumcise before surgical review (foreskin used in repair). Refer to a paediatric surgeon/urologist in the first months; repair at about 6 months.",
        options: [
          { t: "No circumcision; refer to paediatric surgeon; repair around 6 months", ok: true, why: "Keeps the foreskin for the repair.", ref: "Merck; Bhutan note" },
          { t: "Circumcise as planned", ok: false, harm: 35, pit: "circumcise", why: "Foreskin is needed for the repair." },
          { t: "Repair at age 10", ok: false, harm: 20, why: "Repair is advised at around 6 months of age." },
          { t: "Nothing needed ever", ok: false, harm: 15, why: "Every hypospadias should be referred for surgical assessment." }
        ] },
      { type: "choose", tag: "DSD", scene: "<p>Another newborn has <b>proximal (penoscrotal) hypospadias, a small phallus and an undescended testis</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Proximal hypospadias with an undescended testis: genetic and endocrine testing before sex is assumed.",
        options: [
          { t: "Genetic and endocrine work-up before assigning sex", ok: true, why: "May be a difference of sex development.", ref: "Alqadrie 2026" },
          { t: "Register as a boy and refer at 6 months", ok: false, harm: 30, pit: "assume-sex", why: "Genetic and endocrine tests come before sex is assumed." },
          { t: "Circumcise", ok: false, harm: 30, pit: "circumcise", why: "Never circumcise before surgical review." },
          { t: "Reassure", ok: false, harm: 25, why: "This needs urgent work-up." }
        ] },
      { type: "choose", tag: "Outlook", q: "Parents ask about the future.", sec: "glance",
        teach: "Outlook: good function and appearance after repair.",
        options: [
          { t: "Good function and appearance are expected after repair", ok: true, why: "Accurate reassurance based on expected outcomes.", ref: "Merck" },
          { t: "He will be infertile", ok: false, harm: 15, why: "Not true for distal hypospadias." },
          { t: "Repair always fails", ok: false, harm: 15, why: "Outcomes after repair are good in function and appearance." },
          { t: "He will need a catheter for life", ok: false, harm: 15, why: "A lifelong catheter is not an expected outcome." }
        ] }
    ],
    debrief: `<ul><li><b>Hooded foreskin</b> → look for the meatus.</li>
      <li><b>No circumcision</b> — foreskin is used in repair.</li>
      <li><b>Repair about 6 months.</b></li>
      <li><b>Proximal + undescended testis</b> → genetic/endocrine work-up first.</li></ul>`
  });
})();
