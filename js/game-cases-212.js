/* Clinical Quest cases, set 212 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   faltering growth / MAM, infantile spasms, haematuria in a child, SCFE, functional abdominal pain.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Faltering growth / MAM ===================== */
  add({
    id: "ftt-rice-water-and-tea", chapter: "ftt-child", chapterTitle: "Approach to Faltering Growth, Failure to Thrive & SAM",
    title: "Rice water and tea", teaser: "A 14-month-old girl in Trashiyangtse has fallen from the 50th to below the 3rd weight centile since 7 months. MUAC 118 mm, no oedema. She gets mostly rice water and tea. Measure, classify, then feed.", specialty: "Paediatrics", hue: 40, level: 3, diff: 2, band: 3,
    badge: "Measure, Classify, Feed", diagnosis: "Moderate acute malnutrition with dietary cause",
    patient: "Girl, 14 months", setting: "District hospital MCH clinic, Trashiyangtse",
    vitals: { T: "36.8 °C", HR: "128", RR: "30", SpO2: "98%" }, start: 55, target: 145,
    objectives: [
      { t: "Classify correctly", stages: [3] },
      { t: "Treat the cause", stages: [4] },
      { t: "Recognise SAM and organic red flags", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "misclass", t: "Misclassifying MAM and SAM." },
      { id: "miss-organic", t: "Missing organic red flags." }
    ],
    intro: "<p>A 14-month-old girl has <b>fallen from the 50th to below the 3rd weight centile</b> since 7 months. She has <b>frequent diarrhoea</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "24-hour diet", a: "<b>Breastfed; otherwise mostly rice water and tea.</b>", k: "key", why: "A 24-hour recall shows inadequate complementary feeding.", sec: "presentation" },
        { t: "Cough > 2 weeks, fever, sweating with feeds", a: "None.", k: "ok", why: "These suggest TB or heart disease.", sec: "presentation" },
        { t: "Mother's mood, home", a: "Mother tired; father works away.", k: "ok", why: "Social factors and maternal depression matter.", sec: "presentation" }
      ] },
      { type: "exam", q: "Measure and examine.", items: [
        { t: "MUAC, oedema", a: "<b>MUAC 118 mm; no oedema on either foot.</b>", k: "key", why: "MUAC 115–124 = MAM; oedema = SAM.", sec: "glance" },
        { t: "Length centile, murmur, organs", a: "Length 15th centile; no murmur, organomegaly or dysmorphism.", k: "ok", why: "Organic red flags include murmur and organomegaly.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb", tier: 1, tat: 30, a: "<b>Hb 9.6 g/dL.</b>", k: "key", why: "Check Hb in faltering growth.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Classify", q: "Classification?", sec: "overview",
        teach: "SAM: WHZ < −3, MUAC < 115 mm, or bilateral oedema. MAM: WHZ −3 to −2 or MUAC 115–124 mm.",
        options: [
          { t: "Moderate acute malnutrition with a dietary cause", ok: true, why: "MUAC 118 mm, no oedema, poor complementary food.", ref: "FTT chapter [1][2]" },
          { t: "Severe acute malnutrition", ok: false, harm: 15, pit: "misclass", why: "SAM needs MUAC < 115 or oedema." },
          { t: "Normal — small parents", ok: false, harm: 25, why: "Crossing two centile lines is faltering growth." },
          { t: "Stunting only", ok: false, harm: 15, why: "Length is 15th centile; she is wasted." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "MAM: energy- and nutrient-dense food (thick porridge with egg, oil, pulses, vegetables, 3–4 meals + snacks), treat diarrhoea with ORS/zinc, deworm, limit tea, review every 2 weeks.",
        options: [
          { t: "Thick porridge with egg, oil, pulses; 3–4 meals + snacks; stop tea; ORS/zinc; deworm; review 2-weekly", ok: true, why: "Treats the dietary cause and infections.", ref: "FTT chapter" },
          { t: "Admit for F-75 feeds", ok: false, harm: 20, pit: "misclass", why: "F-75 is for inpatient complicated SAM." },
          { t: "More rice water", ok: false, harm: 25, why: "Rice water is low in energy and protein." },
          { t: "Iron syrup only", ok: false, harm: 15, why: "Diet and infections must be treated." }
        ] },
      { type: "choose", tag: "SAM", scene: "<p>A <b>20-month-old</b> has <b>bilateral pitting oedema</b>, poor appetite and fever.</p>", q: "Plan?", sec: "manage",
        teach: "Complicated SAM (oedema, poor appetite, illness) → admit, WHO 10 steps (SAM chapter); amoxicillin 40–45 mg/kg 12-hourly × 5 days.",
        options: [
          { t: "Complicated SAM — admit and follow WHO 10 steps", ok: true, why: "Oedema with poor appetite and illness = complicated SAM.", ref: "FTT chapter" },
          { t: "Furosemide for the oedema", ok: false, harm: 30, why: "Oedema here means SAM, treated by the protocol." },
          { t: "Outpatient diet advice", ok: false, harm: 30, pit: "misclass", why: "Complicated SAM needs admission." },
          { t: "Iron in the acute phase", ok: false, harm: 20, why: "Iron is not given in acute SAM phase." }
        ] },
      { type: "choose", tag: "Red flags", scene: "<p>A <b>9-month-old</b> has faltered <b>since birth</b>, <b>sweats with feeds</b> and has a <b>loud murmur</b>.</p>", q: "Think?", sec: "presentation",
        teach: "Red flags for organic disease: faltering from birth, dysmorphism, regression, chronic diarrhoea, vomiting, polyuria, murmur, breathlessness, recurrent chest infections, hepatosplenomegaly.",
        options: [
          { t: "Organic cause likely (heart disease) — echo and paediatric referral", ok: true, why: "Faltering from birth plus murmur and sweating with feeds.", ref: "FTT chapter" },
          { t: "Dietary counselling only", ok: false, harm: 30, pit: "miss-organic", why: "Red flags point to heart disease." },
          { t: "Deworm and review in 6 months", ok: false, harm: 30, pit: "miss-organic", why: "Organic red flags need assessment now." },
          { t: "Reassure", ok: false, harm: 30, pit: "miss-organic", why: "Murmur + faltering from birth is not normal." }
        ] }
    ],
    debrief: `<ul><li><b>Measure:</b> weight, length, MUAC, oedema; plot on WHO charts.</li>
      <li><b>MAM:</b> MUAC 115–124; <b>SAM:</b> &lt; 115, WHZ &lt; −3 or oedema.</li>
      <li><b>MAM:</b> dense foods, stop tea, ORS/zinc, deworm, 2-weekly review.</li>
      <li><b>Organic red flags:</b> from birth, murmur, organomegaly, regression.</li></ul>`
  });

  /* ===================== 2. Infantile spasms ===================== */
  add({
    id: "infantile-spasms-stopped-smiling", chapter: "infspasm-child", chapterTitle: "Infantile Spasms (West Syndrome)",
    title: "Head nods and no more smiles", teaser: "A 6-month-old (7 kg) in Gelephu, born after a difficult delivery, has clusters of head nods with arm flexion on waking — and has stopped smiling. Not colic. Every week of delay costs development.", specialty: "Paediatric neurology", hue: 275, level: 3, diff: 3, band: 3,
    badge: "Every Week Counts", diagnosis: "Infantile spasms (West syndrome)",
    patient: "Boy, 6 months, 7 kg", setting: "District hospital paediatric OPD, Gelephu",
    vitals: { T: "36.8 °C", HR: "130", RR: "32", SpO2: "99%" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise infantile spasms", stages: [3] },
      { t: "Start treatment promptly", stages: [4] },
      { t: "Monitor and special groups", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "colic", t: "Calling spasms colic." },
      { id: "dose-error", t: "Prednisolone dose errors." }
    ],
    intro: "<p>A 6-month-old (7 kg), born after a <b>difficult delivery</b>, has <b>clusters of 10–20 head nods with arm flexion on waking</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Development", a: "<b>Has stopped smiling; less visually interested.</b>", k: "key", why: "Developmental regression is part of the triad.", sec: "presentation" },
        { t: "Pattern", a: "Clusters on waking; cries between.", k: "ok", why: "Clusters on waking are typical.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin (Wood's lamp), head", a: "<b>No ash-leaf macules; head circumference normal.</b>", k: "key", why: "Ash-leaf macules suggest tuberous sclerosis.", sec: "presentation" },
        { t: "Watch a video", a: "Symmetrical jack-knife spasms.", k: "ok", why: "Video the episodes.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "EEG", tier: 3, tat: 2880, a: "<b>Hypsarrhythmia.</b>", k: "key", why: "Chaotic high-voltage EEG confirms.", sec: "glance" },
        { t: "Glucose, calcium, magnesium", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Exclude metabolic causes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Triad: spasms in clusters + hypsarrhythmia on EEG + developmental arrest/regression. Parents often think the spasms are colic or startle.",
        options: [
          { t: "Infantile spasms (West syndrome), probably structural after birth injury", ok: true, why: "Clusters, regression and hypsarrhythmia.", ref: "Infantile spasms chapter [1][2]" },
          { t: "Colic", ok: false, harm: 30, pit: "colic", why: "Colic has crying without stereotyped clusters." },
          { t: "Benign myoclonus of infancy", ok: false, harm: 20, why: "That has normal EEG and development." },
          { t: "Reflux (Sandifer)", ok: false, harm: 15, why: "Sandifer is arching after feeds." }
        ] },
      { type: "choose", tag: "Treat", q: "First-line treatment?", sec: "manage", heal: 15,
        teach: "Prednisolone 40 mg/day × 2 weeks (60 mg if not responding at day 7), taper over 15 days (UKISS); or ACTH. ACTH and vigabatrin are not on NEML. Monitor BP, glucose, weight, infections; gastric protection.",
        options: [
          { t: "Prednisolone 40 mg/day for 2 weeks (60 mg if no response at day 7), then taper; monitor BP, glucose", ok: true, why: "High-dose prednisolone is effective first line and on NEML.", ref: "Infantile spasms chapter (UKISS); Bhutan note" },
          { t: "Prednisolone 400 mg/day", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 40 mg/day." },
          { t: "Gripe water", ok: false, harm: 30, pit: "colic", why: "These spasms are not colic; treat them." },
          { t: "Wait 3 months to see", ok: false, harm: 35, why: "Every week of delay worsens development." }
        ] },
      { type: "choose", tag: "2 weeks", q: "At 2 weeks: still spasms.", sec: "manage",
        teach: "Response: spasm-free + EEG at 2 weeks. No response: switch class; then ketogenic diet, topiramate, valproate; surgery for focal lesions.",
        options: [
          { t: "Refer to JDWNRH paediatric neurology to switch class (e.g. vigabatrin/ACTH) and repeat EEG", ok: true, why: "No response at 2 weeks → switch class.", ref: "Infantile spasms chapter" },
          { t: "Continue prednisolone 40 mg for 6 months", ok: false, harm: 25, why: "Switch class if no response at 2 weeks." },
          { t: "Stop all treatment", ok: false, harm: 30, why: "Spasms still need treatment." },
          { t: "Add paracetamol", ok: false, harm: 20, why: "Paracetamol doesn't treat spasms." }
        ] },
      { type: "choose", tag: "Down", scene: "<p>A <b>9-month-old with Down syndrome</b> has new clusters of spasms and is losing skills.</p>", q: "Your view?", sec: "populations",
        teach: "Spasms in Down syndrome respond well to early treatment — do not attribute regression to the syndrome. Vigabatrin first in TSC.",
        options: [
          { t: "Treat promptly — spasms in Down syndrome respond well; don't blame the syndrome", ok: true, why: "Early treatment works well in Down syndrome.", ref: "Infantile spasms chapter" },
          { t: "Regression is expected in Down syndrome", ok: false, harm: 30, why: "Don't attribute regression to the syndrome." },
          { t: "No EEG needed", ok: false, harm: 20, why: "EEG confirms and guides treatment." },
          { t: "Physiotherapy only", ok: false, harm: 25, why: "Spasms need antiepileptic treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Triad:</b> clusters + hypsarrhythmia + regression.</li>
      <li><b>Not colic</b> — video, urgent EEG.</li>
      <li><b>Prednisolone 40 mg/day × 2 weeks</b> (60 mg at day 7 if needed), taper.</li>
      <li><b>No response at 2 weeks</b> → switch; Down syndrome responds well.</li></ul>`
  });

  /* ===================== 3. Haematuria in a child ===================== */
  add({
    id: "haematuria-cola-urine-puffy", chapter: "haematuria-child", chapterTitle: "Blood in the urine in children",
    title: "Cola urine and puffy eyes", teaser: "An 8-year-old has cola-coloured urine and puffy eyes. BP 140/90. He had a sore throat two weeks ago. Brown urine, high BP — this is a nephrological emergency.", specialty: "Paediatric nephrology", hue: 0, level: 3, diff: 2, band: 3,
    badge: "Brown Means Glomerular", diagnosis: "Post-streptococcal glomerulonephritis",
    patient: "Boy, 8, 24 kg", setting: "District hospital paediatric ward, Samdrup Jongkhar",
    vitals: { BP: "140/90", HR: "96", T: "36.9 °C", RR: "22" }, start: 50, target: 145,
    objectives: [
      { t: "Glomerular or not?", stages: [3] },
      { t: "Admit and control fluid/BP", stages: [4] },
      { t: "Other haematuria patterns", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "uti-label", t: "Treating nephritic haematuria as UTI." },
      { id: "over-fluid", t: "Fluid loading in nephritis." }
    ],
    intro: "<p>An 8-year-old boy has <b>cola-coloured urine</b> and <b>puffy eyes</b> for 2 days.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Recent infections", a: "<b>Sore throat 2 weeks ago.</b>", k: "key", why: "PSGN follows sore throat or skin sores.", sec: "overview" },
        { t: "Dysuria, trauma, rash, joints", a: "None.", k: "ok", why: "These point to UTI, trauma or HSP.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "BP, oedema, urine output", a: "<b>BP 140/90; periorbital oedema; low urine output.</b>", k: "key", why: "Oedema, oliguria and hypertension = emergency.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine microscopy", tier: 2, tat: 60, a: "<b>RBC casts; protein 2+.</b>", k: "key", why: "Casts and proteinuria indicate glomerular bleeding.", sec: "patho" },
        { t: "Creatinine, C3, ASO", tier: 3, tat: 1440, a: "Creatinine mildly up; C3 low; ASO high.", k: "ok", why: "Nephritic work-up.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "scenarios",
        teach: "Glomerular clues: brown urine, RBC casts, proteinuria, high BP. 8-year-old, cola urine, puffy eyes, BP 140/90, sore throat 2 weeks ago = PSGN — admit.",
        options: [
          { t: "Post-streptococcal glomerulonephritis", ok: true, why: "Cola urine, casts, oedema, hypertension after sore throat.", ref: "Haematuria child chapter" },
          { t: "UTI", ok: false, harm: 25, pit: "uti-label", why: "No dysuria; casts and hypertension are glomerular." },
          { t: "IgA nephropathy", ok: false, harm: 15, why: "IgA bleeds with a cold, not 2 weeks after." },
          { t: "Kidney stone", ok: false, harm: 15, why: "Stones give red urine without casts." }
        ] },
      { type: "choose", tag: "Manage", q: "Management?", sec: "manage", heal: 15,
        teach: "Nephritic: fluid/salt restriction, furosemide, BP control, admit.",
        options: [
          { t: "Admit; fluid and salt restriction; furosemide; control BP; daily weight", ok: true, why: "Nephritis causes salt and water retention.", ref: "Haematuria child chapter" },
          { t: "IV fluid bolus", ok: false, harm: 35, pit: "over-fluid", why: "He is fluid overloaded; restrict fluid." },
          { t: "Outpatient antibiotics for UTI", ok: false, harm: 30, pit: "uti-label", why: "Nephritic haematuria is an emergency admission." },
          { t: "Encourage lots of water", ok: false, harm: 30, pit: "over-fluid", why: "Fluid restriction is needed." }
        ] },
      { type: "choose", tag: "School check", scene: "<p>A <b>10-year-old</b> at a school check has <b>dipstick 1+ blood</b>; BP normal, no protein, well.</p>", q: "Plan?", sec: "scenarios",
        teach: "Isolated microscopic haematuria often clears: dipstick 1+ blood at school check → repeat × 2. Persistent → nephrology.",
        options: [
          { t: "Repeat the urine twice; refer if persistent", ok: true, why: "Isolated microscopic haematuria often clears.", ref: "Haematuria child chapter" },
          { t: "Renal biopsy", ok: false, harm: 25, why: "Repeat first; most clear." },
          { t: "Antibiotics", ok: false, harm: 20, why: "There are no UTI features to treat." },
          { t: "Admit and restrict fluid", ok: false, harm: 20, why: "Normal BP, no protein: not nephritic." }
        ] },
      { type: "choose", tag: "Red urine", scene: "<p>A <b>child on TB treatment</b> has <b>orange-red urine</b>; dipstick negative for blood.</p>", q: "Cause?", sec: "ddx",
        teach: "Red urine without blood: beetroot, rifampicin — dipstick negative. Myoglobin/haemoglobin: dipstick positive, no RBC.",
        options: [
          { t: "Rifampicin discolouration — reassure; continue TB treatment", ok: true, why: "Rifampicin colours urine with a negative dipstick.", ref: "Haematuria child chapter" },
          { t: "Stop TB drugs", ok: false, harm: 35, why: "The colour is harmless; continue treatment." },
          { t: "Haemoglobinuria — admit", ok: false, harm: 20, why: "Haemoglobin would make the dipstick positive." },
          { t: "Glomerulonephritis", ok: false, harm: 20, why: "Dipstick is negative for blood." }
        ] }
    ],
    debrief: `<ul><li><b>Brown urine, casts, protein, high BP</b> = glomerular.</li>
      <li><b>PSGN:</b> admit, fluid/salt restriction, furosemide, BP control.</li>
      <li><b>Dipstick 1+ at school:</b> repeat × 2.</li>
      <li><b>Red urine, dipstick negative:</b> rifampicin, beetroot.</li></ul>`
  });

  /* ===================== 4. SCFE ===================== */
  add({
    id: "scfe-knee-pain-overweight-boy", chapter: "hip-child", chapterTitle: "Hip Problems in Children: DDH, Perthes, SCFE",
    title: "Knee pain, hip problem", teaser: "A 12-year-old overweight boy has five weeks of right knee pain and a limp. His knee is normal — but hip internal rotation hurts and the leg turns out when you flex it.", specialty: "Orthopaedics", hue: 15, level: 3, diff: 3, band: 3,
    badge: "Examine the Hip", diagnosis: "Slipped capital femoral epiphysis (SCFE)",
    patient: "Boy, 12, overweight", setting: "District hospital OPD, Gelephu",
    vitals: { T: "36.7 °C", HR: "84", BP: "118/72", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Find the hip behind knee pain", stages: [3] },
      { t: "Stop weight-bearing and refer", stages: [4] },
      { t: "DDH and fever with limp", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "knee-only", t: "Examining only the knee." },
      { id: "manipulate", t: "Manipulating a slipped epiphysis." }
    ],
    intro: "<p>A 12-year-old overweight boy has had <b>right knee pain and a limp for 5 weeks</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset, fever, trauma", a: "<b>Gradual; no fever or injury.</b>", k: "key", why: "Fever + limp = septic arthritis until proven otherwise.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Knee", a: "Normal.", k: "ok", why: "Knee pain in SCFE is referred from the hip.", sec: "presentation" },
        { t: "Hip", a: "<b>Internal rotation painful and limited; leg turns out on hip flexion.</b>", k: "key", why: "Obligatory external rotation suggests SCFE.", sec: "presentation" },
        { t: "Gait", a: "Trendelenburg gait.", k: "ok", why: "Typical of SCFE.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray both hips (AP + frog-leg)", tier: 2, tat: 60, a: "<b>Right femoral epiphysis slipped.</b>", k: "key", why: "X-ray both hips, AP and frog-leg.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "scenarios",
        teach: "SCFE: overweight adolescent; limp, thigh or knee pain (knee 26%), leg externally rotated; limited flexion, abduction and internal rotation.",
        options: [
          { t: "Slipped capital femoral epiphysis (right)", ok: true, why: "Overweight 12-year-old, knee pain, painful hip rotation, slip on X-ray.", ref: "Hip child chapter [4]" },
          { t: "Knee strain", ok: false, harm: 30, pit: "knee-only", why: "Knee pain may come from the hip." },
          { t: "Perthes", ok: false, harm: 15, why: "Perthes usually affects ages 5–10." },
          { t: "Growing pains", ok: false, harm: 30, pit: "knee-only", why: "A limp with hip signs is not growing pains." }
        ] },
      { type: "choose", tag: "Act", q: "Management?", sec: "manage", heal: 15,
        teach: "Non-weight-bearing immediately; urgent referral; in-situ screw fixation. Do not attempt manipulation. Watch the other hip (bilateral in up to 2/3).",
        options: [
          { t: "Crutches non-weight-bearing now; urgent orthopaedic referral for screw fixation; check other hip", ok: true, why: "Prevents further slip; risk of AVN.", ref: "Hip child chapter [4]" },
          { t: "Manipulate the hip back", ok: false, harm: 35, pit: "manipulate", why: "Do not attempt manipulation." },
          { t: "Physiotherapy and walk on it", ok: false, harm: 30, why: "Non-weight-bearing immediately." },
          { t: "Review in 3 months", ok: false, harm: 30, why: "SCFE needs urgent fixation." }
        ] },
      { type: "choose", tag: "Newborn", scene: "<p>A <b>breech-born baby girl</b>: Ortolani <b>clunk</b> on the left at the newborn check.</p>", q: "Plan?", sec: "manage",
        teach: "DDH: Barlow + Ortolani at birth; ultrasound if abnormal or at risk (breech, female, family history); unstable hip → orthopaedics; Pavlik harness under 6 months.",
        options: [
          { t: "Hip ultrasound and orthopaedic referral; Pavlik harness if confirmed", ok: true, why: "Unstable hip in a breech girl needs early harness.", ref: "Hip child chapter [1][2]; IMNCI" },
          { t: "Soft click — ignore", ok: false, harm: 25, why: "A clunk (Ortolani) is not a soft click." },
          { t: "Wait until she walks", ok: false, harm: 30, why: "Late DDH needs surgery; treat under 6 months." },
          { t: "Tight swaddling with legs straight", ok: false, harm: 25, why: "Hips must be flexed and abducted." }
        ] },
      { type: "choose", tag: "Fever", scene: "<p>A <b>5-year-old</b> has <b>fever 39 °C</b>, refuses to bear weight, high CRP.</p>", q: "Think?", sec: "ddx",
        teach: "Fever + limp = septic arthritis until proven otherwise — Kocher criteria (fever, refusal to bear weight, high ESR/WBC).",
        options: [
          { t: "Septic arthritis until proven otherwise — urgent aspiration/orthopaedics, IV antibiotics", ok: true, why: "Fever with refusal to weight-bear fits Kocher criteria.", ref: "Hip child chapter" },
          { t: "Transient synovitis — rest at home", ok: false, harm: 35, why: "Fever + limp is septic until proven otherwise." },
          { t: "Perthes", ok: false, harm: 25, why: "Fever + limp is septic until proven otherwise." },
          { t: "Ibuprofen and review next week", ok: false, harm: 35, why: "Fever with limp needs septic arthritis excluded today." }
        ] }
    ],
    debrief: `<ul><li><b>Knee pain in a child → examine the hip.</b></li>
      <li><b>SCFE:</b> overweight teen, external rotation — non-weight-bearing, urgent fixation, no manipulation.</li>
      <li><b>DDH:</b> Barlow/Ortolani; ultrasound; Pavlik &lt; 6 months.</li>
      <li><b>Fever + limp</b> = septic arthritis until proven otherwise.</li></ul>`
  });

  /* ===================== 5. Functional abdominal pain ===================== */
  add({
    id: "fap-school-morning-tummy", chapter: "functional-abdominal-pain-child", chapterTitle: "Recurrent abdominal pain in children (functional abdominal pain)",
    title: "Tummy ache on school mornings", teaser: "A 9-year-old has had pain around the navel most school mornings for four months. Growing well, no red flags. The pain is real — but the answer isn't another scan.", specialty: "Paediatrics", hue: 130, level: 3, diff: 2, band: 3,
    badge: "School-Morning Pain", diagnosis: "Functional abdominal pain (with constipation)",
    patient: "Girl, 9", setting: "District hospital paediatric OPD, Mongar",
    vitals: { T: "36.7 °C", HR: "88", BP: "104/66", RR: "18" }, start: 60, target: 145,
    objectives: [
      { t: "Screen red flags", stages: [3] },
      { t: "Explain and treat", stages: [4] },
      { t: "Avoid harm; spot worms", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "opioid", t: "Opioids for functional pain." },
      { id: "overtest", t: "Repeated tests and empirical drugs." }
    ],
    intro: "<p>A 9-year-old girl has <b>pain around the navel most school mornings for 4 months</b>. She has missed 12 days of school.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Red flags", a: "<b>No weight loss, fever, night waking, blood, vomiting or jaundice.</b>", k: "key", why: "Without red flags a functional disorder is likely.", sec: "glance" },
        { t: "Stools, school, home", a: "Hard stools every 3–4 days; teased at school.", k: "ok", why: "Constipation and stressors are common contributors.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Growth chart, abdomen, perianal", a: "<b>Growing on 50th centile; faecal loading left side; no mass; perianal normal.</b>", k: "key", why: "Normal growth and palpable faeces support functional pain with constipation.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool examination", tier: 2, tat: 1440, a: "<b>No ova or giardia.</b>", k: "key", why: "Worms and giardia are common in rural children.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "Functional (gut–brain) pain and constipation are the commonest causes. Pain around the umbilicus, often mornings/school days, normal growth.",
        options: [
          { t: "Functional abdominal pain with constipation", ok: true, why: "No red flags, normal growth, hard stools, school stress.", ref: "Functional abdominal pain chapter (Merck)" },
          { t: "Appendicitis", ok: false, harm: 20, why: "Four months of recurrent pain is not appendicitis." },
          { t: "She is pretending", ok: false, harm: 25, why: "The pain is real, not pretended." },
          { t: "Peptic ulcer — start omeprazole", ok: false, harm: 15, pit: "overtest", why: "Avoid empirical antacids." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Explain: the pain is real, from a sensitive gut–brain connection, not dangerous. Keep the child at school; school plan for attacks. Treat constipation (lactulose or PEG); regular meals, fibre, water. CBT/relaxation best evidence.",
        options: [
          { t: "Explain gut–brain pain; keep at school with a plan; lactulose for constipation; address teasing; relaxation", ok: true, why: "Function first and treating constipation reduce pain.", ref: "Functional abdominal pain chapter" },
          { t: "Keep her home until pain-free", ok: false, harm: 25, why: "Keep the child at school and normal activities." },
          { t: "Repeated ultrasounds to reassure", ok: false, harm: 20, pit: "overtest", why: "Avoid repeated tests without red flags." },
          { t: "Course of antibiotics", ok: false, harm: 20, pit: "overtest", why: "Avoid repeated empirical antibiotics." }
        ] },
      { type: "choose", tag: "Severe pain", q: "Her father asks for a strong painkiller like tramadol.", sec: "manage",
        teach: "Avoid opioids (narcotic bowel syndrome). Hyoscine short courses for cramps; low-dose amitriptyline only by specialists for severe disabling pain.",
        options: [
          { t: "No opioids — explain why; short antispasmodic course if cramps", ok: true, why: "Opioids cause narcotic bowel syndrome.", ref: "Functional abdominal pain chapter (Merck)" },
          { t: "Tramadol as needed", ok: false, harm: 35, pit: "opioid", why: "Avoid opioids in functional pain." },
          { t: "Codeine syrup", ok: false, harm: 35, pit: "opioid", why: "Avoid opioids in functional pain." },
          { t: "Start amitriptyline yourself at high dose", ok: false, harm: 25, why: "Amitriptyline is low-dose, by specialists only." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>Another child has <b>pain waking him at night, weight loss and blood in the stool</b>.</p>", q: "Plan?", sec: "glance",
        teach: "Red flags: weight loss or poor growth, fever, pain waking the child, blood in stool/vomit/urine, persistent vomiting, jaundice, oedema, mass → investigate.",
        options: [
          { t: "Red flags — investigate and refer to paediatrics", ok: true, why: "Night pain, weight loss and blood need a cause found.", ref: "Functional abdominal pain chapter" },
          { t: "Functional pain — reassure", ok: false, harm: 35, why: "Red flags exclude a functional label." },
          { t: "Lactulose only", ok: false, harm: 30, why: "Blood and weight loss need investigation." },
          { t: "Albendazole and discharge", ok: false, harm: 30, why: "Red flags need investigation." }
        ] }
    ],
    debrief: `<ul><li><b>Screen red flags:</b> growth, fever, night pain, blood, vomiting.</li>
      <li><b>No red flags:</b> functional — explain, school plan, treat constipation.</li>
      <li><b>Stool exam/deworm</b> in rural children.</li>
      <li><b>No opioids,</b> no repeated tests or empirical drugs.</li></ul>`
  });
})();
