/* Clinical Quest cases, set 51 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   gestational diabetes, rheumatic mitral stenosis in pregnancy, typhoid in a schoolchild,
   appendicitis in pregnancy, infant of a diabetic mother.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Gestational diabetes ===================== */
  add({
    id: "gdm-ogtt-28wk", chapter: "dm-pregnancy", chapterTitle: "Diabetes in Pregnancy",
    title: "The 28-week sugar test", teaser: "A healthy-looking woman at 28 weeks has her glucose test back: fasting 112, two-hour 168. She feels fine. Her baby's size, birth and first hours depend on what you do next.", specialty: "Obstetrics", hue: 300, level: 3, diff: 3, band: 3,
    badge: "Diet First, Insulin if Needed", diagnosis: "Gestational diabetes mellitus",
    patient: "Woman, 31 years, G3P2, 28 weeks, 68 kg", setting: "District hospital ANC clinic, Punakha",
    vitals: { BP: "118/74", Pulse: "84", "Fundal height": "31 cm", Urine: "Glucose +" }, start: 60, target: 17,
    objectives: [
      { t: "Diagnose GDM by Bhutan STG criteria", stages: [3] },
      { t: "Start diet, walking and targets; add insulin when needed", stages: [4, 5] },
      { t: "Plan delivery and follow-up after birth", stages: [7] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Insulin dose errors." },
      { id: "glibenclamide", t: "Choosing glibenclamide." },
      { id: "no-postnatal", t: "No glucose test after delivery." }
    ],
    intro: "<p>A 31-year-old at <b>28 weeks</b> (68 kg) had a 75 g glucose tolerance test: <b>fasting 112 mg/dL, 2-hour 168 mg/dL</b>. Her last baby weighed 4.1 kg.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Previous baby's weight, family history", a: "<b>Last baby 4.1 kg; mother has diabetes.</b>", k: "key", why: "Risk factors for GDM.", sec: "overview" },
        { t: "Thirst, weight loss", a: "None.", k: "ok", why: "Overt diabetes.", sec: "glance" },
        { t: "Diet", a: "<b>Large portions of white rice, sweet tea.</b>", k: "key", why: "Target for nutrition therapy.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Fundal height", a: "<b>31 cm at 28 weeks.</b>", k: "key", why: "Large for dates.", sec: "manage" },
        { t: "BP, urine protein", a: "118/74; protein negative.", k: "ok", why: "Pre-eclampsia screen.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "75 g OGTT (done)", tier: 2, tat: 150, a: "<b>Fasting 112; 2-hour 168 mg/dL.</b>", k: "key", why: "Diagnostic test.", sec: "glance" },
        { t: "HbA1c", tier: 2, tat: 60, a: "5.9%.", k: "ok", why: "Excludes overt diabetes (≥ 6.5%).", sec: "glance" },
        { t: "Growth ultrasound", tier: 2, tat: 30, a: "Abdominal circumference 90th centile.", k: "ok", why: "Fetal growth.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fasting 112, 2-hour 168, HbA1c 5.9%.", sec: "glance",
        teach: "Bhutan STG: GDM if fasting 100–125 and/or 2-hour 140–199 mg/dL. WHO/IADPSG: fasting ≥ 92, 1-h ≥ 180 or 2-h ≥ 153. Overt diabetes: fasting ≥ 126, 2-h ≥ 200, random ≥ 200 or HbA1c ≥ 6.5% — manage as pre-existing.",
        options: [
          { t: "Gestational diabetes (by Bhutan STG and WHO criteria)", ok: true, why: "Both values fall in the GDM range.", ref: "Bhutan STG; WHO 2013" },
          { t: "Overt (pre-existing) diabetes", ok: false, why: "Fasting is under 126 and HbA1c under 6.5%." },
          { t: "Normal for pregnancy", ok: false, harm: 20, why: "Both values are above the cut-offs." },
          { t: "Repeat the test in 4 weeks before deciding", ok: false, harm: 15, why: "Delay lets the baby keep growing large." }
        ] },
      { type: "choose", tag: "Start", q: "First treatment?", sec: "manage", heal: 15,
        teach: "Medical nutrition therapy (3 moderate meals + 2–3 snacks; less sugar and white rice; more vegetables, pulses, protein; avoid fasting) and a 15–30 minute walk after meals; check fasting and post-meal glucose; review in 1–2 weeks. Targets (Bhutan): fasting < 105, 1-h < 155, 2-h < 126 mg/dL.",
        options: [
          { t: "Diet advice, walk after meals, home or clinic glucose checks against targets, review in 1–2 weeks", ok: true, why: "Many women reach targets with diet alone.", ref: "Bhutan STG; chapter" },
          { t: "Glibenclamide 5 mg", ok: false, harm: 20, pit: "glibenclamide", why: "More newborn hypoglycaemia and larger babies than insulin." },
          { t: "Stop eating rice completely and fast", ok: false, harm: 15, why: "Fasting causes ketosis; moderate meals are advised." },
          { t: "Nothing until 36 weeks", ok: false, harm: 20, why: "Treating GDM lowers harm to the baby." }
        ] },
      { type: "choose", tag: "Insulin", q: "Two weeks later: fasting 118 every morning, post-meal values on target.", sec: "manage",
        teach: "Targets not met → insulin (first line in Bhutan, ADA, ACOG): NPH at bedtime for high fasting glucose, start about 0.1–0.2 unit/kg (68 kg → about 7–14 units) or 4–6 units, and adjust; soluble insulin before meals only for high post-meal values. Metformin is an alternative.",
        options: [
          { t: "Start NPH insulin at bedtime, about 6 units, and titrate to fasting target", ok: true, why: "Bedtime NPH treats high fasting glucose.", ref: "Bhutan STG; ADA; chapter" },
          { t: "NPH 60 units at bedtime", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — start low and titrate." },
          { t: "Soluble insulin before every meal", ok: false, harm: 10, why: "Post-meal values are already on target." },
          { t: "More diet only for another month", ok: false, harm: 15, why: "Targets have failed; add medicine now." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does her high glucose make a big baby?", sec: "overview",
        teach: "Glucose crosses the placenta, but insulin does not; the fetus makes its own extra insulin, which acts as a growth hormone for fat and organs → macrosomia, shoulder dystocia, and newborn hypoglycaemia when the cord is cut.",
        options: [
          { t: "Glucose crosses the placenta and the baby makes extra insulin, which drives growth", ok: true, why: "Explains macrosomia and newborn low sugar.", ref: "Chapter" },
          { t: "Maternal insulin crosses the placenta", ok: false, why: "Glucose crosses; insulin largely does not." },
          { t: "She eats too much protein", ok: false, why: "Glucose drives fetal insulin." },
          { t: "Genetics only", ok: false, why: "Glucose control changes the outcome." }
        ] },
      { type: "choose", tag: "Birth and after", q: "Well controlled on insulin. Delivery and follow-up?", sec: "manage",
        teach: "Deliver at 38–39 weeks if well controlled; by 37 weeks if poorly controlled (Bhutan STG). Check the baby's glucose. After birth stop GDM treatment; OGTT at 6 weeks (and 6 months), then glucose every year — half develop type 2 diabetes within 10 years.",
        options: [
          { t: "Plan birth at 38–39 weeks, baby's glucose checks, stop insulin after birth, OGTT at 6 weeks then yearly", ok: true, why: "Protects baby and finds later diabetes.", ref: "Bhutan STG; chapter" },
          { t: "Continue insulin after birth", ok: false, harm: 15, why: "GDM treatment stops at delivery." },
          { t: "No follow-up — GDM resolves", ok: false, harm: 20, pit: "no-postnatal", why: "Half develop type 2 diabetes within 10 years." },
          { t: "Elective caesarean at 34 weeks", ok: false, harm: 20, why: "Preterm birth harms; 38–39 weeks if controlled." }
        ] }
    ],
    debrief: `<ul><li><b>Bhutan STG GDM:</b> fasting 100–125 and/or 2-h 140–199 mg/dL; overt if fasting ≥ 126, 2-h ≥ 200, HbA1c ≥ 6.5%.</li>
      <li><b>Diet + walk after meals</b> for 1–2 weeks; targets fasting &lt; 105, 1-h &lt; 155, 2-h &lt; 126.</li>
      <li><b>Insulin first line</b> (bedtime NPH for fasting); metformin alternative; no glibenclamide.</li>
      <li><b>Deliver 38–39 weeks</b> (by 37 if poor control); OGTT at 6 weeks, then yearly.</li></ul>`
  });

  /* ===================== 2. Rheumatic MS in pregnancy ===================== */
  add({
    id: "rhd-ms-pregnant-gelephu", chapter: "rhd-adult", chapterTitle: "Rheumatic Heart Disease — Adults",
    title: "Breathless at 26 weeks", teaser: "A young woman at 26 weeks is suddenly breathless with a racing, irregular pulse. There's a low rumble at the apex nobody heard before. Pregnancy has unmasked a tight mitral valve.", specialty: "Cardiology", hue: 350, level: 3, diff: 3, band: 3,
    badge: "Slow the Heart, Fill the Ventricle", diagnosis: "Decompensated rheumatic mitral stenosis with AF in pregnancy",
    patient: "Woman, 28 years, 26 weeks pregnant", setting: "District hospital, Gelephu",
    vitals: { Pulse: "130 irregular", BP: "108/70", RR: "30", SpO2: "90%" }, start: 40, target: 140,
    objectives: [
      { t: "Recognise mitral stenosis decompensating in pregnancy", stages: [3] },
      { t: "Rate control, diuretic and anticoagulation", stages: [4, 5] },
      { t: "Long-term secondary prophylaxis and the right anticoagulant", stages: [7] }
    ],
    pitfalls: [
      { id: "fluid-ms", t: "Fluid boluses in pulmonary oedema." },
      { id: "doac-ms", t: "A DOAC in rheumatic mitral stenosis." },
      { id: "no-prophylaxis", t: "No secondary penicillin prophylaxis." }
    ],
    intro: "<p>A 28-year-old at <b>26 weeks</b> becomes <b>breathless with palpitations</b> over a day. She can't lie flat. She had 'joint fever' as a child.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Childhood illness", a: "<b>Painful swollen joints at 10; no follow-up.</b>", k: "key", why: "Probable rheumatic fever.", sec: "overview" },
        { t: "Breathlessness before pregnancy", a: "Mild on hills.", k: "ok", why: "Undiagnosed RHD.", sec: "overview" },
        { t: "Haemoptysis", a: "Pink frothy sputum today.", k: "key", why: "Pulmonary oedema.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Heart", a: "<b>Irregular 130; loud S1, mid-diastolic rumble at apex.</b>", k: "key", why: "Mitral stenosis with AF.", sec: "glance" },
        { t: "Lungs", a: "<b>Bilateral basal crackles.</b>", k: "key", why: "Pulmonary oedema.", sec: "glance" },
        { t: "Fetal heart", a: "148.", k: "ok", why: "Fetal wellbeing.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 5, a: "<b>Atrial fibrillation, rate 130.</b>", k: "key", why: "AF shortens filling time.", sec: "glance" },
        { t: "Bedside echo (or urgent at referral)", tier: 3, tat: 120, a: "<b>Severe MS, valve area 1.0 cm²; large left atrium.</b>", k: "key", why: "Confirms severity.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Pregnant, AF 130, loud S1, mid-diastolic rumble, crackles.", sec: "glance",
        teach: "Adults with RHD present with breathlessness, AF, stroke, endocarditis or sudden decompensation in pregnancy. Mitral stenosis: loud S1, opening snap, mid-diastolic rumble; pregnancy raises volume and heart rate.",
        options: [
          { t: "Decompensated rheumatic mitral stenosis with AF in pregnancy", ok: true, why: "Classic murmur, AF and pulmonary oedema.", ref: "Chapter" },
          { t: "Normal breathlessness of pregnancy", ok: false, harm: 25, why: "Crackles, AF and a murmur are not normal." },
          { t: "Pneumonia", ok: false, harm: 15, why: "Murmur and AF explain it." },
          { t: "Peripartum cardiomyopathy", ok: false, why: "The diastolic rumble points to MS." }
        ] },
      { type: "choose", tag: "Treat", q: "First orders?", sec: "manage", heal: 15,
        teach: "Sit up, oxygen; slow the heart to lengthen diastole — beta-blocker (metoprolol); furosemide for congestion; therapeutic LMWH; urgent echo and joint obstetric–cardiology referral. Balloon valvotomy can be done in pregnancy.",
        options: [
          { t: "Sit up, oxygen, metoprolol to slow the rate, furosemide, therapeutic LMWH, urgent echo and referral", ok: true, why: "Longer diastole lets the left atrium empty.", ref: "Chapter" },
          { t: "IV fluid bolus for low BP", ok: false, harm: 25, pit: "fluid-ms", why: "She is already in pulmonary oedema; congestion is treated with furosemide." },
          { t: "Digoxin alone and observe", ok: false, harm: 15, why: "Beta-blocker is first; she is in pulmonary oedema." },
          { t: "Immediate caesarean", ok: false, harm: 20, why: "Stabilise the mother first." }
        ] },
      { type: "choose", tag: "Anticoagulate", q: "Long-term anticoagulant for MS with AF (after pregnancy)?", sec: "manage",
        teach: "Warfarin, target INR 2–3, for MS with AF (current or past), prior embolism or LA thrombus. No DOACs in rheumatic MS: in INVICTUS, rivaroxaban gave more strokes, embolism and deaths than warfarin. CHA₂DS₂-VA is not used to decide in moderate–severe MS.",
        options: [
          { t: "Warfarin with INR 2–3 (LMWH during pregnancy as planned by specialists)", ok: true, why: "Warfarin beats rivaroxaban in rheumatic MS.", ref: "INVICTUS; chapter" },
          { t: "Rivaroxaban", ok: false, harm: 25, pit: "doac-ms", why: "INVICTUS: more strokes and deaths than warfarin." },
          { t: "Aspirin", ok: false, harm: 20, why: "Not enough to prevent embolism." },
          { t: "None — CHA₂DS₂-VA score is low", ok: false, harm: 20, why: "Scores aren't used in moderate–severe MS." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does pregnancy tip mitral stenosis into failure?", sec: "patho",
        teach: "Pregnancy raises blood volume and heart rate; a fast rate (especially AF) shortens diastole, so the left atrium can't empty through the narrow valve → pressure backs up into the lungs.",
        options: [
          { t: "More volume and a faster heart leave too little time to fill through the narrow valve", ok: true, why: "Explains slowing the heart.", ref: "Chapter" },
          { t: "Pregnancy weakens the muscle", ok: false, why: "Filling time through the valve is the issue." },
          { t: "The baby compresses the heart", ok: false, why: "Haemodynamics, not compression." },
          { t: "Anaemia only", ok: false, why: "Volume and rate drive it." }
        ] },
      { type: "choose", tag: "Prevent", q: "Before discharge, what stops further valve damage?", sec: "manage",
        teach: "Benzathine penicillin 12 lakh units deep IM every 4 weeks; chronic carditis — until at least 40, lifelong may be better; continue after valve surgery. Oral penicillin V 250 mg BD if injections refused. Severe symptomatic MS → balloon valvotomy (referral).",
        options: [
          { t: "Benzathine penicillin 12 lakh units IM every 4 weeks long term, and refer for balloon valvotomy assessment", ok: true, why: "Prevents recurrent rheumatic fever; fixes the valve.", ref: "Chapter; WHO 2024 RF/RHD" },
          { t: "No prophylaxis — she's an adult", ok: false, harm: 20, pit: "no-prophylaxis", why: "Continue until at least 40 with carditis." },
          { t: "Penicillin only when she has a sore throat", ok: false, harm: 15, pit: "no-prophylaxis", why: "Regular prophylaxis is needed." },
          { t: "Benzathine penicillin 120 lakh units", ok: false, harm: 30, why: "A tenfold error — 12 lakh units." }
        ] }
    ],
    debrief: `<ul><li><b>RHD in adults</b> often first shows in pregnancy: AF, pulmonary oedema, mid-diastolic rumble.</li>
      <li><b>Slow the heart</b> (metoprolol), furosemide, anticoagulate; no fluid boluses.</li>
      <li><b>MS + AF:</b> warfarin INR 2–3 — no DOACs (INVICTUS).</li>
      <li><b>Benzathine penicillin</b> 12 lakh units every 4 weeks; refer severe MS for balloon valvotomy.</li></ul>`
  });

  /* ===================== 3. Typhoid in a schoolchild ===================== */
  add({
    id: "typhoid-boarding-school", chapter: "enteric-child", chapterTitle: "Enteric (Typhoid) Fever — Children",
    title: "Three girls from one dormitory", teaser: "A 9-year-old boarder has had fever for five days with headache and tummy pain. Two classmates are ill too. Malaria and dengue tests are negative. The Widal came back 'positive' — so what?", specialty: "Paediatrics", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Culture, Not Widal", diagnosis: "Enteric (typhoid) fever, school cluster",
    patient: "Girl, 9 years, 26 kg", setting: "District hospital, Samdrup Jongkhar",
    vitals: { Temp: "39.3 °C", HR: "108", RR: "22", BP: "98/62" }, start: 50, target: 40,
    objectives: [
      { t: "Suspect typhoid and test correctly", stages: [3] },
      { t: "Treat with a drug that works, dosed by weight", stages: [4] },
      { t: "Expect slow fever fall; act on the cluster", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "widal", t: "Relying on the Widal test." },
      { id: "dose-error", t: "Dose errors." },
      { id: "early-failure", t: "Calling treatment failure too early." }
    ],
    intro: "<p>A 9-year-old (26 kg) at a <b>boarding school</b> has had <b>fever for five days</b>, headache, abdominal pain and loose stools. <b>Two classmates</b> are ill too.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Water and food at school", a: "<b>Tank water; shared kitchen.</b>", k: "key", why: "Faecal contamination.", sec: "overview" },
        { t: "Others ill", a: "<b>Two classmates with fever.</b>", k: "key", why: "Cluster → notify.", sec: "manage" },
        { t: "Rash, bleeding, cough", a: "None.", k: "ok", why: "Other fevers.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "General", a: "<b>Alert; coated tongue.</b>", k: "key", why: "Uncomplicated so far.", sec: "glance" },
        { t: "Abdomen", a: "<b>Liver 2 cm; spleen tip; mild tenderness, no guarding.</b>", k: "key", why: "Typhoid signs; no perforation.", sec: "glance" },
        { t: "Hydration", a: "Drinking well.", k: "ok", why: "Oral treatment possible.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood culture", tier: 2, tat: 2880, a: "<b>Taken (best in week 1).</b>", k: "key", why: "The test that proves typhoid.", sec: "glance" },
        { t: "Malaria RDT, dengue NS1, scrub test", tier: 1, tat: 20, a: "Negative.", k: "key", why: "Endemic mimics.", sec: "glance" },
        { t: "Widal", tier: 2, tat: 60, a: "'Positive' 1:80.", k: "low", why: "Unreliable alone.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Five days' fever, abdominal pain, coated tongue, liver and spleen palpable, cluster in school.", sec: "glance",
        teach: "Suspect typhoid with fever ≥ 3 days without a focus, abdominal pain, vomiting, diarrhoea, coated tongue, enlarged liver or spleen, toxic or apathetic child. Test: blood culture; malaria, dengue and scrub tests where endemic. Not Widal alone.",
        options: [
          { t: "Probable enteric fever — blood culture taken; don't rely on the Widal", ok: true, why: "Clinical picture plus culture is the right approach.", ref: "WHO; chapter" },
          { t: "Typhoid confirmed by the Widal", ok: false, harm: 10, pit: "widal", why: "Widal alone is unreliable." },
          { t: "Viral fever — paracetamol only", ok: false, harm: 20, why: "Five days with organomegaly and a cluster." },
          { t: "Malaria despite a negative RDT", ok: false, why: "RDT negative; typhoid fits better." }
        ] },
      { type: "choose", tag: "Treat", q: "Alert, drinking well, 26 kg. Treatment?", sec: "manage", heal: 15,
        teach: "Uncomplicated: azithromycin 20 mg/kg once daily (max 1 g) for 7 days (26 kg → 520 mg), or cefixime 20 mg/kg/day in 2 doses for 14 days. Ciprofloxacin only for a sensitive isolate. Paracetamol 15 mg/kg; avoid NSAIDs. Review at 48–72 h.",
        options: [
          { t: "Azithromycin 520 mg once daily for 7 days, paracetamol 390 mg 6-hourly, fluids, review at 48–72 hours", ok: true, why: "Works in South Asia; dosed for 26 kg.", ref: "WHO AWaRe; chapter" },
          { t: "Azithromycin 5.2 g daily", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 20 mg/kg is 520 mg (max 1 g)." },
          { t: "Ciprofloxacin empirically", ok: false, harm: 15, why: "Only for a sensitive isolate — resistance is common." },
          { t: "Ibuprofen for fever", ok: false, harm: 10, why: "Avoid NSAIDs in typhoid fever." }
        ] },
      { type: "choose", tag: "Day 3", q: "Day 3 of azithromycin: still 38.6 °C but eating and more active.", sec: "manage",
        teach: "Fever falls slowly — allow 3–5 days before calling treatment failure. Worsening or no improvement by day 5 → admit, review culture, look for complications.",
        options: [
          { t: "Continue — fever falls slowly; reassess at day 5 or sooner if worse", ok: true, why: "Allow 3–5 days before calling failure.", ref: "Chapter" },
          { t: "Switch to a second antibiotic now", ok: false, harm: 15, pit: "early-failure", why: "Too early to call failure." },
          { t: "Add steroids", ok: false, harm: 15, why: "Only for encephalopathy or shock on advice." },
          { t: "Stop antibiotics — not working", ok: false, harm: 20, pit: "early-failure", why: "She is eating and improving." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does typhoid cluster in a boarding school?", sec: "patho",
        teach: "Salmonella Typhi spreads through water and food contaminated by faeces of a case or carrier; shared tanks and kitchens expose many children at once.",
        options: [
          { t: "Contaminated shared water or food — often from a carrier", ok: true, why: "Explains inspecting water and food handlers.", ref: "Chapter" },
          { t: "Spread by coughing", ok: false, why: "Typhoid spreads by the faecal–oral route." },
          { t: "Mosquitoes", ok: false, why: "Typhoid is not spread by mosquitoes." },
          { t: "Cold weather", ok: false, why: "The cause is water and food hygiene." }
        ] },
      { type: "choose", tag: "Cluster", q: "Public health action?", sec: "manage",
        teach: "School cluster: notify the DHO; water and kitchen inspection; screen food handlers. Prevention: safe water, handwashing, food hygiene; typhoid conjugate vaccine from 6 months (not yet in Bhutan's programme).",
        options: [
          { t: "Notify the DHO; inspect water and kitchen; screen food handlers; hygiene advice", ok: true, why: "This stops further cases at the school.", ref: "Chapter" },
          { t: "Give every pupil azithromycin", ok: false, harm: 15, why: "Find and fix the source instead." },
          { t: "Close the school without investigation", ok: false, harm: 10, why: "Inspection finds the source." },
          { t: "No action", ok: false, harm: 20, why: "More children will fall ill." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect typhoid:</b> fever ≥ 3 days without focus, abdominal pain, coated tongue, liver/spleen.</li>
      <li><b>Blood culture</b> (week 1); exclude malaria, dengue, scrub; <b>not Widal</b> alone.</li>
      <li><b>Uncomplicated:</b> azithromycin 20 mg/kg (max 1 g) × 7 days or cefixime 20 mg/kg/day × 14 days; severe: ceftriaxone 80 mg/kg IV.</li>
      <li><b>Fever falls slowly</b> — wait 3–5 days; notify school clusters.</li></ul>`
  });

  /* ===================== 4. Appendicitis in pregnancy ===================== */
  add({
    id: "appendix-pregnant-24wk", chapter: "abdominal-pain-pregnancy", chapterTitle: "Abdominal pain in pregnancy",
    title: "Not just round ligament pain", teaser: "A woman at 24 weeks has right-sided pain, fever and vomiting. Her family says it's the baby stretching. The appendix has moved up — and delay is more dangerous than surgery.", specialty: "Surgery", hue: 15, level: 3, diff: 3, band: 3,
    badge: "Don't Blame the Pregnancy", diagnosis: "Acute appendicitis in pregnancy",
    patient: "Woman, 26 years, 24 weeks pregnant", setting: "District hospital with a surgeon, Mongar",
    vitals: { Temp: "38.2 °C", Pulse: "112", BP: "112/70", RR: "20" }, start: 50, target: 49,
    objectives: [
      { t: "Consider non-obstetric causes", stages: [3] },
      { t: "Resuscitate safely in pregnancy", stages: [4] },
      { t: "Operate without delay", stages: [5] }
    ],
    pitfalls: [
      { id: "blame-pregnancy", t: "Attributing the pain to pregnancy." },
      { id: "delay-surgery", t: "Delaying surgery." },
      { id: "nsaid-late", t: "NSAIDs after 20 weeks." }
    ],
    intro: "<p>A 26-year-old at <b>24 weeks</b> has <b>right-sided abdominal pain</b> for a day, fever and vomiting.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain start and move", a: "<b>Started around the navel, now right side, higher than expected.</b>", k: "key", why: "Appendix rises in pregnancy.", sec: "glance" },
        { t: "Bleeding, contractions, fluid loss", a: "None.", k: "key", why: "Obstetric causes.", sec: "glance" },
        { t: "Urinary symptoms", a: "None.", k: "ok", why: "Pyelonephritis.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Tender right flank above the iliac crest; guarding.</b>", k: "key", why: "Atypical site in pregnancy.", sec: "glance" },
        { t: "Uterus", a: "Soft, non-tender; fundus at umbilicus.", k: "key", why: "Abruption unlikely.", sec: "glance" },
        { t: "Fetal heart", a: "150.", k: "ok", why: "Fetal wellbeing.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound", tier: 2, tat: 30, a: "<b>Non-compressible appendix, 9 mm, with fluid.</b>", k: "key", why: "Imaging of choice.", sec: "glance" },
        { t: "White count", tier: 2, tat: 60, a: "14,000.", k: "low", why: "Normally raised in pregnancy — not decisive.", sec: "glance" },
        { t: "Urine", tier: 1, tat: 5, a: "Clear.", k: "ok", why: "Pyelonephritis.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Right-sided pain higher than usual, fever, guarding, non-compressible appendix.", sec: "glance",
        teach: "Assuming abdominal symptoms are pregnancy-related is an error; the appendix rises in pregnancy, pain may be atypical, WBC is normally raised — use ultrasound (Merck). Early: ectopic. Late: abruption. Epigastric: HELLP. Scar: rupture.",
        options: [
          { t: "Acute appendicitis in pregnancy", ok: true, why: "Clinical signs and ultrasound agree.", ref: "Merck" },
          { t: "Round ligament pain", ok: false, harm: 25, pit: "blame-pregnancy", why: "Fever and guarding are not normal." },
          { t: "Preterm labour", ok: false, harm: 15, why: "Uterus soft, no contractions." },
          { t: "Leucocytosis proves infection", ok: false, why: "WBC is normally raised in pregnancy." }
        ] },
      { type: "choose", tag: "Resuscitate", q: "Before theatre?", sec: "manage", heal: 15,
        teach: "Resuscitate; left lateral tilt after 20 weeks; IV fluids; analgesia — paracetamol, morphine if severe; avoid ibuprofen after 20 weeks; antibiotics; fetal monitoring.",
        options: [
          { t: "Left lateral tilt, IV fluids, paracetamol ± morphine, antibiotics, fetal heart monitoring, inform obstetrics", ok: true, why: "Protects mother and baby before surgery.", ref: "Chapter" },
          { t: "Ibuprofen for pain", ok: false, harm: 15, pit: "nsaid-late", why: "Avoid NSAIDs after 20 weeks." },
          { t: "Lie her flat on her back", ok: false, harm: 15, why: "The uterus compresses the vena cava." },
          { t: "No analgesia to keep signs", ok: false, harm: 10, why: "Analgesia doesn't hide the diagnosis." }
        ] },
      { type: "choose", tag: "Operate", q: "Surgeon asks: operate now or wait until after delivery?", sec: "manage",
        teach: "Surgical emergencies in pregnancy: operate without delay — surgery is well tolerated; delay (perforation) is more dangerous to mother and fetus (Merck).",
        options: [
          { t: "Appendicectomy now", ok: true, why: "Perforation risks fetal loss and maternal sepsis.", ref: "Merck" },
          { t: "Antibiotics and wait until delivery", ok: false, harm: 25, pit: "delay-surgery", why: "Delay is more dangerous than surgery." },
          { t: "Caesarean first", ok: false, harm: 25, why: "No obstetric indication at 24 weeks." },
          { t: "Observe 48 hours", ok: false, harm: 20, pit: "delay-surgery", why: "Waiting risks perforation." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is appendicitis harder to diagnose in pregnancy?", sec: "patho",
        teach: "The enlarging uterus pushes the appendix upward; the stretched abdominal wall reduces guarding; WBC is normally raised; nausea is common.",
        options: [
          { t: "The uterus moves the appendix up and blunts signs; the white count is normally high", ok: true, why: "Explains using ultrasound early.", ref: "Merck" },
          { t: "It doesn't happen in pregnancy", ok: false, harm: 10, why: "It's a common non-obstetric emergency." },
          { t: "Pregnancy protects the appendix", ok: false, why: "Pregnancy gives no such protection." },
          { t: "Blood tests are invalid", ok: false, why: "Interpret them carefully." }
        ] },
      { type: "choose", tag: "Other", scene: "<p><b>Another woman</b> at 7 weeks: lower abdominal pain, fainted, pulse 120, BP 86/56.</p>", q: "Think first?", sec: "glance",
        teach: "Early pregnancy pain and faint = ruptured ectopic until proven otherwise: resuscitate, theatre. Late: abruption. Epigastric: HELLP. Scar pain: uterine rupture.",
        options: [
          { t: "Ruptured ectopic — resuscitate and theatre", ok: true, why: "Shock in early pregnancy.", ref: "Chapter" },
          { t: "Threatened miscarriage — rest", ok: false, harm: 25, why: "Shock points to a ruptured ectopic." },
          { t: "Appendicitis", ok: false, harm: 10, why: "Ectopic first at 7 weeks with shock." },
          { t: "Gastritis", ok: false, harm: 20, why: "She is shocked; gastritis doesn't fit." }
        ] }
    ],
    debrief: `<ul><li><b>Never assume</b> abdominal pain is pregnancy-related.</li>
      <li><b>Appendix rises;</b> WBC normally high — use ultrasound.</li>
      <li><b>Left tilt after 20 weeks;</b> paracetamol/morphine; avoid NSAIDs after 20 weeks.</li>
      <li><b>Operate without delay.</b> Early: ectopic; late: abruption; epigastric: HELLP; scar: rupture.</li></ul>`
  });

  /* ===================== 5. Infant of a diabetic mother ===================== */
  add({
    id: "idm-mongar-4kg", chapter: "idm-child", chapterTitle: "Infant of a Diabetic Mother",
    title: "Big baby, low sugar", teaser: "A 4.3 kg boy born to a mother with gestational diabetes is pink, active and breastfeeding. His 1-hour glucose is 34 mg/dL. Does he need a drip — or a feed?", specialty: "Neonatology", hue: 45, level: 3, diff: 3, band: 3,
    badge: "Feed, Recheck, Then Dextrose", diagnosis: "Asymptomatic hypoglycaemia in an infant of a diabetic mother",
    patient: "Baby boy, 1 hour, 38 weeks, 4.3 kg", setting: "District hospital, Mongar",
    vitals: { HR: "142", RR: "48", Temp: "36.8 °C", Glucose: "34 mg/dL" }, start: 50, target: 21,
    objectives: [
      { t: "Screen and interpret the first glucose", stages: [3] },
      { t: "Treat by the Bhutan chart", stages: [4, 5] },
      { t: "Examine for other IDM problems", stages: [7] }
    ],
    pitfalls: [
      { id: "separate", t: "Separating mother and baby unnecessarily." },
      { id: "dose-error", t: "Dextrose dose errors." },
      { id: "miss-injury", t: "Missing birth injury or malformation." }
    ],
    intro: "<p>A <b>4.3 kg</b> boy is born at 38 weeks to a mother with <b>gestational diabetes on metformin</b>. He was skin-to-skin and <b>breastfed at 40 minutes</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mother's control", a: "<b>Metformin; some high readings late in pregnancy.</b>", k: "key", why: "Poorer control, more risk.", sec: "overview" },
        { t: "Delivery", a: "<b>Difficult shoulders, freed with manoeuvres.</b>", k: "key", why: "Birth injury risk.", sec: "manage" },
        { t: "First feed", a: "At 40 minutes.", k: "ok", why: "Early feeding.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Behaviour", a: "<b>Pink, active, feeding well; not jittery.</b>", k: "key", why: "Asymptomatic.", sec: "glance" },
        { t: "Arms", a: "<b>Moves both arms; clavicles intact.</b>", k: "key", why: "Brachial plexus, clavicle.", sec: "glance" },
        { t: "Heart, spine, plethora", a: "No murmur; normal spine; mild plethora.", k: "ok", why: "Malformations, polycythaemia.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "1-hour pre-feed glucose", tier: 1, tat: 2, a: "<b>34 mg/dL.</b>", k: "key", why: "Bhutan schedule starts at 1 hour.", sec: "glance" },
        { t: "Haematocrit", tier: 2, tat: 30, a: "62%.", k: "ok", why: "Plethoric baby.", sec: "glance" }
      ] },
      { type: "choose", tag: "Interpret", q: "Glucose 34 mg/dL, well and feeding.", sec: "glance",
        teach: "Bhutan Chart 11: 25–45 mg/dL and no symptoms → breastfeed or give expressed breast milk now; recheck after 1 hour or before next feed. Under 25, or symptoms with under 45 → 10% dextrose 2 mL/kg IV, then infusion GIR 6 mg/kg/min.",
        options: [
          { t: "Asymptomatic low glucose: breastfeed now (or expressed milk by cup) and recheck in 1 hour", ok: true, why: "Well babies at 25–45 mg/dL are fed first.", ref: "Bhutan IMNCI 2024 Chart 11" },
          { t: "Admit to SNCU, separate from mother, IV dextrose", ok: false, harm: 15, pit: "separate", why: "Feed first; no routine separation." },
          { t: "Normal — no recheck", ok: false, harm: 20, why: "34 needs feeding and a recheck." },
          { t: "Formula top-up routinely", ok: false, harm: 5, why: "Expressed breast milk is preferred." }
        ] },
      { type: "choose", tag: "Worse", scene: "<p><b>Recheck at 2 hours</b>: glucose 22 mg/dL; now jittery.</p>", vitals: { Glucose: "22 mg/dL" }, q: "4.3 kg. Now?", sec: "manage", heal: 15,
        teach: "Under 25 mg/dL or symptomatic: 10% dextrose 2 mL/kg IV over 2–5 min (4.3 kg → 8.6 mL; NG if no IV), then infusion at GIR 6 mg/kg/min; recheck in 30 minutes; continue breastfeeding.",
        options: [
          { t: "10% dextrose 8.6 mL IV over 2–5 minutes, then infusion at GIR 6, recheck in 30 minutes, keep breastfeeding", ok: true, why: "Dose checked against 4.3 kg.", ref: "Bhutan IMNCI 2024 Chart 11" },
          { t: "86 mL 10% dextrose bolus", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 2 mL/kg is 8.6 mL." },
          { t: "Formula top-up only and recheck before the next feed", ok: false, harm: 25, why: "Under 25 with symptoms needs IV dextrose now." },
          { t: "Just feed again and recheck tomorrow", ok: false, harm: 25, why: "Symptomatic and under 25 needs IV dextrose." }
        ] },
      { type: "choose", tag: "Still low", q: "On GIR 6, glucose 38 and still jittery at 30 minutes.", sec: "manage",
        teach: "Still low or symptomatic: repeat bolus; GIR 8, then 10 mg/kg/min; refer for level III care if still under 45 mg/dL on GIR 10.",
        options: [
          { t: "Repeat the 2 mL/kg bolus and increase to GIR 8 (then 10); refer if still low on GIR 10", ok: true, why: "Stepwise escalation per chart.", ref: "Bhutan IMNCI 2024" },
          { t: "Stop the drip and feed only", ok: false, harm: 25, why: "He is still jittery and low." },
          { t: "Insulin", ok: false, harm: 35, why: "He already has too much insulin." },
          { t: "Wait 6 hours", ok: false, harm: 20, why: "His brain needs glucose now." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do IDM babies drop their sugar after birth?", sec: "patho",
        teach: "Bathed in maternal glucose, the fetus makes extra insulin; when the cord is cut the glucose stops but the insulin doesn't — hypoglycaemia in the first 24–48 hours.",
        options: [
          { t: "The baby's extra insulin keeps working after maternal glucose supply stops", ok: true, why: "Explains the 48-hour schedule.", ref: "Chapter" },
          { t: "Mother's metformin crosses", ok: false, why: "Fetal hyperinsulinism is the cause." },
          { t: "Poor feeding only", ok: false, why: "The cause is fetal hyperinsulinism." },
          { t: "Infection", ok: false, why: "He is well; the drop follows the cut cord, not infection." }
        ] },
      { type: "choose", tag: "Examine", q: "What else must you look for in an IDM?", sec: "manage",
        teach: "Examine for birth injury (brachial plexus, clavicle), breathing difficulty, murmur, plethora (haematocrit), jaundice, malformations (heart, spine, kidneys, bowel); calcium if jittery or unwell; vitamin K. Refer for respiratory distress, cardiomyopathy, major malformation.",
        options: [
          { t: "Birth injury, breathing, heart murmur, plethora, jaundice, malformations; calcium if jittery; vitamin K", ok: true, why: "IDMs have several linked problems.", ref: "Chapter" },
          { t: "Glucose only", ok: false, harm: 15, pit: "miss-injury", why: "Other IDM problems are common." },
          { t: "Discharge at 6 hours", ok: false, harm: 20, why: "Glucose checks run to 48 hours." },
          { t: "Skip vitamin K", ok: false, harm: 15, why: "Every newborn needs vitamin K." }
        ] }
    ],
    debrief: `<ul><li><b>IDM:</b> fetal hyperinsulinism → low glucose in the first 24–48 h.</li>
      <li><b>Bhutan schedule:</b> pre-feed checks at 1, 2, 3, 6, 12, 24, 36, 48 h; skin-to-skin, feed within 30–60 min.</li>
      <li><b>25–45 and well:</b> feed and recheck. <b>&lt; 25 or symptomatic:</b> 10% dextrose 2 mL/kg, then GIR 6 → 8 → 10; refer if failing.</li>
      <li><b>Look for</b> birth injury, breathing problems, polycythaemia, jaundice, malformations.</li></ul>`
  });
})();
