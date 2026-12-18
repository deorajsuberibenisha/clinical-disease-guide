/* Clinical Quest cases, set 305 (18 Dec 2026): CONSULTANT band 6, set 305 (session 37d0f154): somatic symptom disorder, cystic fibrosis, coeliac disease, prion disease, mpox.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Somatic symptom disorder: the sixth doctor ===================== */
  add({
    id: "somatic-burning-sixth-doctor", chapter: "somatic-symptom-adult", chapterTitle: "Somatic symptom disorder — adults",
    title: "You are the sixth doctor", teaser: "A 45-year-old woman has burned all over and ached for two years. Five doctors, a healer and three normal ultrasounds later, she wants a CT. The consultant's skill is to examine once, test wisely, stop the cycle of tests — and still notice when something new appears.", specialty: "Psychiatry / Medicine", hue: 35, level: 3, diff: 5, band: 6,
    badge: "Examine, Then Reassure", diagnosis: "Somatic symptom disorder with depressive symptoms",
    patient: "Woman, 45 years", setting: "Regional referral hospital OPD, Gelephu (from Samtse)",
    vitals: { Pulse: "84", BP: "122/78", Temp: "36.7 °C", Weight: "stable" }, start: 70, target: 75,
    decay: { grace: 70, every: 15, drop: 2, why: "Each unnecessary test and dismissive visit deepens her fear and distress." },
    objectives: [
      { t: "Assess fully once and make a positive diagnosis", stages: [3, 4] },
      { t: "Explain, avoid repeat tests and set up scheduled care", stages: [5, 6] },
      { t: "Use medicines and referral as the STG advises", stages: [7, 8] },
      { t: "Stay alert to new disease and suicide risk", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "all-in-head", t: "Telling her 'it's all in your head'." },
      { id: "repeat-tests", t: "Repeating normal tests without new features." },
      { id: "reassure-early", t: "Reassuring before a full history and examination." },
      { id: "miss-new", t: "Ignoring new signs because of the label." }
    ],
    intro: "<p>A <b>45-year-old woman</b> has had a <b>burning sensation all over her body</b>, headaches and aches for <b>2 years</b>. She has seen <b>five doctors and a traditional healer</b> and had <b>three normal ultrasounds</b>. She says something has been missed and asks for a CT.</p>",
    stages: [
      { type: "history", q: "Take a full history (with her sister).", hint: "Each step takes about 1 minute.", items: [
        { t: "Symptoms, duration and impact", a: "<b>2 years</b> of burning, headaches and aches; stopped weaving; checks her body daily.", k: "key", min: 1, why: "Distress, worry and time consumed over 6 months define the disorder.", sec: "staging" },
        { t: "Life stresses", a: "<b>Husband works abroad; son failed his exams.</b>", k: "key", min: 1, why: "Stress drives the stress–body cycle.", sec: "patho" },
        { t: "Mood, sleep, thoughts of self-harm", a: "<b>Low mood, poor sleep</b>; no plans of self-harm.", k: "key", min: 1, why: "Depression often coexists and changes treatment.", sec: "ddx" },
        { t: "Red flags: weight loss, fever, night sweats, bleeding", a: "None.", k: "key", min: 1, why: "New or objective features point to physical disease.", sec: "ddx" },
        { t: "Traditional treatment", a: "Rituals and a healer; she feels ashamed to say so.", k: "ok", min: 1, why: "Ask respectfully; do not dismiss traditional care.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine her fully.", hint: "Each step takes about 1 minute.", items: [
        { t: "Full physical and neurological examination", a: "<b>Normal.</b>", k: "key", min: 1, why: "Reassurance is credible only after a thorough examination.", sec: "manage" },
        { t: "PHQ-9", a: "<b>Score 14.</b>", k: "key", min: 1, why: "Screens for depression.", sec: "invest" }
      ] },
      { type: "tests", q: "Order the tests needed — once.", items: [
        { t: "CBC, glucose, thyroid, kidney and liver function, urine", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Reasonable basics exclude a medical cause once.", sec: "invest" },
        { t: "CT brain, chest and abdomen", tier: 3, tat: 120, a: "Would add radiation and incidental findings.", k: "harm", why: "Repeated testing without new signs reinforces fear and causes harm.", sec: "pearls" },
        { t: "Fourth abdominal ultrasound", tier: 2, tat: 30, a: "Normal again.", k: "low", why: "Tests are not repeated unless symptoms change.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "staging",
        teach: "Somatic symptom disorder: one or more distressing symptoms for over 6 months plus disproportionate thoughts, high health anxiety or excessive time on them. The symptoms are real and not feigned. It can coexist with depression.",
        options: [
          { t: "Somatic symptom disorder with depressive symptoms", ok: true, why: "Two years of distressing symptoms with excessive worry and time, normal assessment, PHQ-9 14.", ref: "Merck 2026" },
          { t: "Malingering", ok: false, harm: 20, why: "The symptoms are not produced on purpose." },
          { t: "Undiagnosed cancer: keep scanning", ok: false, harm: 20, pit: "repeat-tests", why: "No red flags and normal examination and tests." },
          { t: "Nothing wrong: discharge", ok: false, harm: 20, pit: "all-in-head", why: "She has a real disorder causing major distress." }
        ] },
      { type: "choose", tag: "Explain", q: "How do you explain this to her?", sec: "manage",
        teach: "Take the symptoms seriously and say so; explain the stress–body cycle (stress → physical symptoms → worry → more stress); recovery is slow. Reassurance comes after the full history and examination, not before.",
        options: [
          { t: "'Your symptoms are real; stress and sensitised nerves keep them going, and we can work on this together'", ok: true, why: "Validation plus a clear mechanism builds trust.", ref: "Bhutan STG 2024" },
          { t: "'It is all in your head'", ok: false, harm: 25, pit: "all-in-head", why: "She feels dismissed and goes elsewhere." },
          { t: "'There is nothing wrong with you'", ok: false, harm: 20, pit: "all-in-head", why: "Denying her symptoms ends the therapeutic relationship." },
          { t: "Reassure at the start, before examining", ok: false, harm: 15, pit: "reassure-early", why: "Reassurance before examination is not credible." }
        ] },
      { type: "choose", tag: "The CT", q: "She still asks for a CT.", sec: "scenarios",
        teach: "Frequent attender demanding a CT with a normal examination: explain, agree a plan and regular visits; no CT without red flags. Negative tests rarely reassure and repeated testing suggests the doctor is uncertain.",
        options: [
          { t: "Explain why a CT would not help now and agree a plan with regular visits", ok: true, why: "Protecting her from unnecessary tests is part of treatment.", ref: "Merck 2026" },
          { t: "Order the CT to keep her happy", ok: false, harm: 20, pit: "repeat-tests", why: "It reinforces fear and risks incidental findings." },
          { t: "Refuse and discharge her", ok: false, harm: 20, why: "She needs follow-up, not abandonment." },
          { t: "Refer to five more specialists", ok: false, harm: 15, pit: "repeat-tests", why: "Fragmented care drives more testing." }
        ] },
      { type: "choose", tag: "Structure", multi: true, q: "What care structure do you set up? Select all that apply.", sec: "manage",
        teach: "One coordinating clinician; regular scheduled visits (not symptom-driven); psychoeducation, relaxation, psychological first aid; gradual return to activity; CBT where available (first line internationally).",
        options: [
          { t: "One coordinating doctor with regular 4-weekly appointments", ok: true, why: "Scheduled visits break the cycle of symptom-driven visits.", ref: "Merck 2026" },
          { t: "Relaxation teaching and psychoeducation", ok: true, why: "They reduce the stress–body cycle.", ref: "Bhutan STG 2024" },
          { t: "CBT if a counsellor is available", ok: true, why: "CBT is first line with lasting benefit." },
          { t: "See her only when symptoms flare", ok: false, harm: 15, why: "Symptom-driven visits reward symptoms." }
        ] },
      { type: "choose", tag: "Medicine", q: "With significant distress and PHQ-9 14, which medicine does the Bhutan STG offer?", sec: "drugs",
        teach: "STG: amitriptyline 12.5–100 mg at night, increase by 25 mg a week, review at 4 weeks; or fluoxetine 20 mg each morning after food, up to 40 mg after 2 weeks, review at 4 weeks. Antidepressants help most when depression coexists. Avoid opioids and benzodiazepines for chronic symptoms.",
        options: [
          { t: "Amitriptyline 12.5 mg at night (or fluoxetine 20 mg each morning), review at 4 weeks", ok: true, why: "STG options; depression coexists.", ref: "Bhutan STG 2024" },
          { t: "Amitriptyline 125 mg at night from day 1", ok: false, harm: 25, why: "This is ten times the starting dose." },
          { t: "Diazepam for the burning", ok: false, harm: 15, why: "Benzodiazepines risk dependence in chronic symptoms." },
          { t: "Tramadol for the aches", ok: false, harm: 15, why: "Opioids risk dependence in chronic symptoms." }
        ] },
      { type: "choose", tag: "Second review", q: "At the second 4-weekly review she is no better.", sec: "followup",
        teach: "Refer: no improvement after the second review, or coexisting mental or physical illness (STG).",
        options: [
          { t: "Refer to psychiatry (STG: no improvement after the second review)", ok: true, why: "Specialist help is indicated now.", ref: "Bhutan STG 2024" },
          { t: "Repeat all tests", ok: false, harm: 15, pit: "repeat-tests", why: "Nothing new has appeared." },
          { t: "Stop all care", ok: false, harm: 20, why: "Stopping care abandons her; she still needs support and referral." },
          { t: "Increase to many medicines at once", ok: false, harm: 15, why: "Referral is the next step." }
        ] },
      { type: "choose", tag: "New signs", q: "A year later she has lost 6 kg and her Hb is 92 g/L.", sec: "ddx",
        teach: "Known somatic symptom disorder with new weight loss and anaemia: investigate — new disease is possible. Re-examine when things change.",
        options: [
          { t: "Investigate properly: new objective findings need a work-up", ok: true, why: "The label does not protect against new disease.", ref: "Merck 2026" },
          { t: "It is her somatic disorder", ok: false, harm: 25, pit: "miss-new", why: "Weight loss and anaemia are objective signs." },
          { t: "Increase amitriptyline", ok: false, harm: 20, pit: "miss-new", why: "New signs need investigation." },
          { t: "Tell her to stop worrying", ok: false, harm: 20, pit: "miss-new", why: "New disease must be excluded." }
        ] },
      { type: "choose", tag: "Suicide", q: "Another patient with somatic symptoms says, 'I would be better off dead.'", sec: "populations",
        teach: "Suicidal statements: take them seriously and assess risk. Some patients become depressed, angry or threaten suicide.",
        options: [
          { t: "Take it seriously: assess suicide risk today", ok: true, why: "Suicidal statements are never dismissed as attention-seeking.", ref: "Merck 2026" },
          { t: "Ignore it: she is dramatic", ok: false, harm: 25, why: "Suicide risk must be assessed." },
          { t: "Prescribe a month of amitriptyline", ok: false, harm: 20, why: "Large tricyclic supplies are dangerous in overdose; assess risk first." },
          { t: "Discharge to the healer", ok: false, harm: 20, why: "Risk assessment comes first." }
        ] }
    ],
    debrief: "<ul><li>The symptoms are real; the disorder is the distress, worry and time they consume (>6 months).</li><li>Full history, examination and necessary tests ONCE; then no repeats unless symptoms change.</li><li>Validate, explain the stress–body cycle, then reassure; one coordinating doctor and scheduled visits; CBT where available.</li><li>STG: amitriptyline 12.5 mg at night (up 25 mg/week) or fluoxetine 20 mg; review at 4 weeks; avoid opioids and benzodiazepines.</li><li>Refer if no better after the second review. New weight loss or anaemia = investigate. Suicidal statements = assess.</li></ul>"
  });

  /* ===================== 2. Cystic fibrosis: the toddler with four 'pneumonias' ===================== */
  add({
    id: "cf-toddler-salty-kisses", chapter: "cystic-fibrosis", chapterTitle: "Cystic Fibrosis",
    title: "Four pneumonias and greasy stools", teaser: "A 3-year-old has had four courses of antibiotics for pneumonia, greasy bulky stools and poor growth. His mother says his kisses taste salty. Cystic fibrosis is rare in South Asia and the sweat test is not done in Bhutan — the consultant must still make the diagnosis and organise care that mostly lives outside the NEML.", specialty: "Paediatric Respiratory Medicine", hue: 195, level: 3, diff: 5, band: 6,
    badge: "Ask About the Stools", diagnosis: "Cystic fibrosis with pancreatic insufficiency and chronic lung infection",
    patient: "Boy, 3 years, 11 kg", setting: "National referral hospital paediatrics, Thimphu (JDWNRH)",
    vitals: { RR: "34", SpO2: "95%", Pulse: "124", Weight: "11 kg (<3rd centile)" }, start: 70, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "Each month undiagnosed adds lung damage and lost growth." },
    objectives: [
      { t: "Recognise CF and arrange diagnosis despite local limits", stages: [3, 4, 5] },
      { t: "Start nutrition and airway care correctly", stages: [6, 7] },
      { t: "Plan specialist therapies and handle complications", stages: [8, 9, 10] },
      { t: "Avoid diagnostic and dosing traps", stages: [11] }
    ],
    pitfalls: [
      { id: "pneumonia-only", t: "Treating repeated 'pneumonia' without asking about stools and growth." },
      { id: "enzyme-overdose", t: "Very high pancreatic enzyme doses." },
      { id: "early-sweat", t: "Sweat testing in the first 48 hours of life." },
      { id: "oral-cfrd", t: "Oral agents instead of insulin for CF-related diabetes." }
    ],
    intro: "<p>A <b>3-year-old boy</b> has been treated for <b>pneumonia four times</b>. He has a <b>chronic wet cough</b>, <b>bulky greasy offensive stools</b> and is the <b>smallest child in his playgroup</b> despite a big appetite. His mother says <b>his skin tastes salty</b> when she kisses him.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stools and appetite", a: "<b>Bulky, greasy, offensive stools; eats a lot but does not grow.</b>", k: "key", min: 1, why: "Failure to thrive despite good appetite with steatorrhoea suggests pancreatic insufficiency.", sec: "presentation" },
        { t: "Newborn period", a: "<b>Abdomen swelled and no stool for 2 days after birth</b>; needed surgery.", k: "key", min: 1, why: "Meconium ileus occurs in about 20% of newborns with CF.", sec: "overview" },
        { t: "Salty skin and heat", a: "<b>Salty taste; floppy and dry in last summer's heat.</b>", k: "key", min: 1, why: "Salt loss in sweat causes hyponatraemic dehydration in heat.", sec: "presentation" },
        { t: "TB contacts", a: "None.", k: "ok", min: 1, why: "TB and foreign body are differentials.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth chart", a: "<b>Weight and height below the 3rd centile.</b>", k: "key", min: 1, why: "Failure to thrive.", sec: "presentation" },
        { t: "Chest and fingers", a: "<b>Coarse crackles both bases; early clubbing.</b>", k: "key", min: 1, why: "Signs of chronic lung disease.", sec: "presentation" },
        { t: "Nose and rectum", a: "Nasal polyp on the left.", k: "ok", min: 1, why: "Nasal polyps in a child suggest CF.", sec: "glance" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Bronchial wall thickening, early bronchiectasis.</b>", k: "key", why: "Chronic airway damage.", sec: "invest" },
        { t: "Faecal elastase (referral lab)", tier: 3, tat: 120, a: "<b>Very low.</b>", k: "key", why: "Confirms pancreatic insufficiency.", sec: "invest" },
        { t: "Sputum or cough-swab culture", tier: 2, tat: 120, a: "<b>Staphylococcus aureus.</b>", k: "key", why: "S. aureus is typical early; cultures guide antibiotics.", sec: "invest" },
        { t: "Electrolytes", tier: 2, tat: 60, a: "Sodium normal today.", k: "ok", why: "Salt loss can cause hyponatraemia.", sec: "overview" },
        { t: "Coeliac serology and immunoglobulins", tier: 3, tat: 120, a: "Normal.", k: "ok", why: "Coeliac disease and immunodeficiency are differentials.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Suspect", q: "What is the likely diagnosis?", sec: "glance",
        teach: "Meconium ileus, chronic wet cough, recurrent pneumonia, steatorrhoea, failure to thrive, salty skin and nasal polyps in a child = cystic fibrosis. It is rare in South Asians but under-diagnosed.",
        options: [
          { t: "Cystic fibrosis", ok: true, why: "Meconium ileus, steatorrhoea, chest disease, salty skin and polyps fit CF.", ref: "Merck 2025" },
          { t: "Recurrent pneumonia: another antibiotic course", ok: false, harm: 20, pit: "pneumonia-only", why: "The stools, growth and salty skin point to CF." },
          { t: "Asthma", ok: false, harm: 15, why: "Asthma does not cause steatorrhoea or salty skin." },
          { t: "Malnutrition from poor diet", ok: false, harm: 15, why: "He eats a lot; this is malabsorption." }
        ] },
      { type: "choose", tag: "Confirm", q: "Sweat testing and CFTR genetics are not available in Bhutan.", sec: "scenarios",
        teach: "No sweat test locally: faecal elastase, chest X-ray, refer for sweat test and genetics abroad; start enzymes and vitamins on specialist advice. Sweat chloride ≥60 mmol/L twice (or once with two CF variants) confirms; 30–59 intermediate.",
        options: [
          { t: "Refer for sweat test and CFTR genotyping abroad; start enzymes and vitamins on specialist advice meanwhile", ok: true, why: "Diagnosis needs confirmation, but care should not wait.", ref: "Merck 2025" },
          { t: "Without a sweat test, CF cannot be considered", ok: false, harm: 20, why: "The clinical picture justifies referral and initial care." },
          { t: "Start CFTR modulators without genotype", ok: false, harm: 20, why: "Genotype decides modulator eligibility." },
          { t: "Treat as TB", ok: false, harm: 20, why: "There is no TB contact or evidence, and the picture fits CF." }
        ] },
      { type: "choose", tag: "Sweat result", q: "Abroad, his sweat chloride is 72 mmol/L, and on repeat 78.", sec: "invest",
        teach: "Sweat chloride: ≤29 unlikely; 30–59 intermediate (repeat + genetics); ≥60 consistent with CF, confirmed by a second test or two CF-causing variants. Not before 48 h of life.",
        options: [
          { t: "CF confirmed (≥60 on two tests)", ok: true, why: "Two results ≥60 mmol/L confirm CF.", ref: "Merck 2025" },
          { t: "Intermediate: repeat again", ok: false, harm: 10, why: "Intermediate results are 30–59 mmol/L; his are above 60." },
          { t: "Normal", ok: false, harm: 20, why: "A normal sweat chloride is 29 mmol/L or less." },
          { t: "Uninterpretable after infancy", ok: false, harm: 10, why: "The test is valid after 48 hours of life." }
        ] },
      { type: "choose", tag: "Nutrition", q: "What nutrition plan?", sec: "manage",
        teach: "Pancreatic enzymes with every meal and snack (avoid very high doses — fibrosing colonopathy); 30–50% extra calories; double-dose multivitamin plus vitamins A, D, E, K; salt supplements in infancy and hot weather. Enzymes are not on the NEML.",
        options: [
          { t: "Enzymes with every meal and snack (supply arranged), extra calories, vitamins A, D, E, K, salt in hot weather", ok: true, why: "This corrects malabsorption and supports growth.", ref: "Merck 2025" },
          { t: "Low-fat diet to reduce greasy stools", ok: false, harm: 20, why: "He needs 30–50% extra calories; enzymes fix the fat loss." },
          { t: "Very high enzyme doses to be safe", ok: false, harm: 20, pit: "enzyme-overdose", why: "Very high doses cause fibrosing colonopathy." },
          { t: "Enzymes only once a day", ok: false, harm: 15, why: "Enzymes are needed with every meal and snack." }
        ] },
      { type: "choose", tag: "Airways", q: "What daily lung care?", sec: "manage",
        teach: "Airway clearance once or twice daily plus exercise; mucolytics (dornase alfa or 7% hypertonic saline) — give a bronchodilator (salbutamol) first; antibiotics by the last culture for exacerbations.",
        options: [
          { t: "Daily airway clearance and exercise; salbutamol before 7% hypertonic saline (or dornase alfa)", ok: true, why: "Clearing mucus is the daily core; bronchodilator first prevents bronchospasm.", ref: "Merck 2025" },
          { t: "Hypertonic saline without a bronchodilator", ok: false, harm: 15, why: "A bronchodilator is given first." },
          { t: "Antibiotics only when very ill", ok: false, harm: 15, why: "Early antibiotics treat exacerbations." },
          { t: "Rest; avoid exercise", ok: false, harm: 15, why: "Regular exercise helps clear mucus and is part of daily care." }
        ] },
      { type: "choose", tag: "Modulator", q: "Genotype: F508del on both alleles. The family asks about new medicines.", sec: "manage",
        teach: "CFTR modulators (elexacaftor/tezacaftor/ivacaftor from age 2 with at least one F508del) work for about 90% and have transformed survival — specialist prescribing and monitoring; not on the NEML.",
        options: [
          { t: "He is eligible for elexacaftor/tezacaftor/ivacaftor through a specialist CF centre", ok: true, why: "F508del makes him eligible from age 2.", ref: "Merck 2025" },
          { t: "No medicine changes CF", ok: false, harm: 15, why: "Modulators have transformed outcomes." },
          { t: "Give modulators without monitoring", ok: false, harm: 15, why: "Specialist monitoring is required." },
          { t: "Wait until adulthood", ok: false, harm: 10, why: "Elexacaftor/tezacaftor/ivacaftor can start from age 2." }
        ] },
      { type: "choose", tag: "Heat", q: "In a summer heat wave he becomes lethargic.", sec: "scenarios",
        teach: "Heat wave, lethargic child with CF: hyponatraemic dehydration — check sodium, IV fluids; salt supplements in hot weather prevent it.",
        options: [
          { t: "Suspect hyponatraemic dehydration: check sodium, IV fluids", ok: true, why: "Salt loss in sweat is high in CF.", ref: "Merck 2025" },
          { t: "Plain water only", ok: false, harm: 20, why: "Water without salt worsens hyponatraemia." },
          { t: "Antibiotics for sepsis without checking sodium", ok: false, harm: 15, why: "Salt loss is the likely cause." },
          { t: "Rest at home", ok: false, harm: 20, why: "Lethargy needs assessment now." }
        ] },
      { type: "choose", tag: "Teen diabetes", q: "At 15 his glucose is high on an OGTT.", sec: "manage",
        teach: "CF-related diabetes (~20% of adolescents): insulin, not oral agents. Adolescents: adherence falls — screen for diabetes and mental health.",
        options: [
          { t: "Insulin for CF-related diabetes, with adherence and mental-health support", ok: true, why: "CFRD is treated with insulin.", ref: "Merck 2025" },
          { t: "Metformin", ok: false, harm: 20, pit: "oral-cfrd", why: "Oral agents are not used for CFRD." },
          { t: "Low-calorie diet", ok: false, harm: 20, why: "He still needs extra calories." },
          { t: "Ignore it", ok: false, harm: 20, why: "Diabetes worsens lung function and survival." }
        ] },
      { type: "choose", tag: "Newborn", q: "A newborn sibling is due. When can a sweat test be done?", sec: "pearls",
        teach: "Sweat test not before 48 hours of life; ideally at 2–4 weeks. Newborn screening uses IRT, then DNA and sweat test where available.",
        options: [
          { t: "After 48 hours, ideally at 2–4 weeks", ok: true, why: "Earlier results are unreliable.", ref: "Merck 2025" },
          { t: "On day 1", ok: false, harm: 15, pit: "early-sweat", why: "Sweat tests in the first 48 hours are unreliable." },
          { t: "Only if symptoms appear at 3 years", ok: false, harm: 15, why: "Early diagnosis protects lungs and growth." },
          { t: "Never: siblings are not at risk", ok: false, harm: 20, why: "CF is autosomal recessive; siblings have a 1 in 4 risk." }
        ] }
    ],
    debrief: "<ul><li>Repeated 'pneumonia' + greasy stools + poor growth + salty skin (± meconium ileus, polyps) = think CF, even in South Asia.</li><li>No sweat test locally: faecal elastase, CXR, refer abroad for sweat chloride (≥60 twice) and CFTR genetics.</li><li>Enzymes with every meal (not very high doses), extra calories, ADEK vitamins, salt in heat.</li><li>Daily airway clearance; salbutamol before hypertonic saline; culture-guided antibiotics.</li><li>Modulators (F508del, from age 2) via specialist; CFRD → insulin; sweat test after 48 h of life.</li></ul>"
  });

  /* ===================== 3. Coeliac disease: test before the diet ===================== */
  add({
    id: "coeliac-short-girl-noodles", chapter: "coeliac-malabsorption", chapterTitle: "Coeliac Disease & Malabsorption",
    title: "Shortest in her class, iron not working", teaser: "A 9-year-old is the shortest in her class and her iron deficiency has not responded to iron. She eats bread and puta noodles every day. Her aunt has already put her on a 'wheat-free diet'. The consultant must get the test right before the diet ruins it.", specialty: "Paediatric Gastroenterology", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Test Before the Diet", diagnosis: "Coeliac disease presenting with short stature and refractory iron deficiency",
    patient: "Girl, 9 years", setting: "National referral hospital paediatrics, Thimphu (JDWNRH)",
    vitals: { Pulse: "96", Temp: "36.8 °C", Height: "<3rd centile", Hb: "89 g/L" }, start: 70, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Ongoing gluten keeps damaging her gut and stunting her growth." },
    objectives: [
      { t: "Exclude common local causes and test for coeliac correctly", stages: [3, 4, 5] },
      { t: "Confirm before starting a lifelong diet, then teach it well", stages: [6, 7] },
      { t: "Manage non-response and screen those at risk", stages: [8, 9] },
      { t: "Recognise giardia in a different patient", stages: [10] }
    ],
    pitfalls: [
      { id: "diet-first", t: "Starting a gluten-free diet before testing." },
      { id: "no-total-iga", t: "Not checking total IgA." },
      { id: "iron-again", t: "Repeating iron without asking why it failed." },
      { id: "skip-giardia", t: "Ignoring giardia and worms." }
    ],
    intro: "<p>A <b>9-year-old girl</b> is the <b>shortest in her class</b>, has <b>bloating</b> and <b>iron-deficiency anaemia</b> that has not responded to 3 months of iron. She eats <b>bread and puta noodles daily</b>. Her aunt read online about gluten and wants to stop wheat today.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bowel habit and diet", a: "<b>Bloating, loose pale stools; eats bread and puta noodles daily.</b>", k: "key", min: 1, why: "She must still be eating gluten for tests to be valid.", sec: "invest" },
        { t: "Growth and puberty", a: "<b>Falling height centile</b> over 3 years.", k: "key", min: 1, why: "Faltering growth is a coeliac clue.", sec: "presentation" },
        { t: "Family and autoimmune history", a: "Mother has thyroid disease.", k: "ok", min: 1, why: "Autoimmune thyroid disease raises the risk.", sec: "populations" },
        { t: "Travel, water, worms", a: "No travel; town water; dewormed 6 months ago.", k: "key", min: 1, why: "Giardia and worms are common local causes.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth chart and nutrition", a: "<b>Height below the 3rd centile</b>; thin; distended abdomen.", k: "key", min: 1, why: "Malabsorption causes faltering growth.", sec: "presentation" },
        { t: "Mouth and skin", a: "Mouth ulcers; no rash.", k: "ok", min: 1, why: "Mouth ulcers and dermatitis herpetiformis are coeliac clues.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Stool microscopy for ova, cysts (giardia), parasites", tier: 1, tat: 60, a: "Negative.", k: "key", why: "Treatable local causes come first.", sec: "invest" },
        { t: "FBC, ferritin, folate, B12, calcium, albumin", tier: 2, tat: 60, a: "<b>Hb 89, ferritin low, folate low</b>; B12 normal.", k: "key", why: "Low folate suggests proximal mucosal disease such as coeliac.", sec: "invest" },
        { t: "Total IgA and IgA tTG (while eating gluten)", tier: 3, tat: 120, a: "<b>Total IgA normal; tTG strongly positive.</b>", k: "key", why: "Total IgA excludes IgA deficiency, which gives false negatives.", sec: "invest" },
        { t: "HIV test", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "HIV enteropathy is a differential.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Iron failed", q: "Why did 3 months of iron fail?", sec: "pearls",
        teach: "Repeated iron without asking why misses coeliac disease. Iron deficiency may be the only sign of mild malabsorption; test unexplained iron deficiency.",
        options: [
          { t: "Malabsorption — test for the cause instead of giving more iron", ok: true, why: "Coeliac disease impairs iron absorption.", ref: "NICE NG20" },
          { t: "She needs a higher iron dose", ok: false, harm: 15, pit: "iron-again", why: "More iron without a cause misses the disease." },
          { t: "She is not taking it", ok: false, harm: 10, why: "Possible, but malabsorption must be tested." },
          { t: "Transfuse and stop", ok: false, harm: 15, why: "A transfusion does not treat the malabsorption causing the anaemia." }
        ] },
      { type: "choose", tag: "Aunt", q: "Her aunt wants to stop wheat today, before the results.", sec: "scenarios",
        teach: "Starting a gluten-free diet before testing causes false-negative tests. Tests need gluten in more than one meal daily for 6 weeks.",
        options: [
          { t: "Keep eating gluten until testing and confirmation are complete", ok: true, why: "A diet now would make the tests falsely negative.", ref: "NICE NG20" },
          { t: "Start the gluten-free diet today", ok: false, harm: 20, pit: "diet-first", why: "It causes false-negative tests." },
          { t: "Stop all grains, including rice", ok: false, harm: 15, why: "Rice is gluten-free; and testing comes first." },
          { t: "Test after 2 weeks gluten-free", ok: false, harm: 15, pit: "diet-first", why: "Tests need gluten for 6 weeks." }
        ] },
      { type: "choose", tag: "Total IgA", q: "Why was total IgA measured with tTG?", sec: "invest",
        teach: "Always measure total IgA: IgA deficiency gives false-negative IgA tTG. If IgA deficient, use IgG tTG, DGP or EMA.",
        options: [
          { t: "IgA deficiency would make IgA tTG falsely negative", ok: true, why: "Total IgA validates the result.", ref: "NICE NG20" },
          { t: "It diagnoses coeliac by itself", ok: false, harm: 10, why: "It only validates the IgA test." },
          { t: "It was unnecessary", ok: false, harm: 15, pit: "no-total-iga", why: "Without it a negative result could be false." },
          { t: "It measures gluten intake", ok: false, harm: 10, why: "Total IgA does not measure gluten intake; it validates the tTG." }
        ] },
      { type: "choose", tag: "Confirm", q: "tTG is strongly positive. What next?", sec: "invest",
        teach: "Positive serology → referral: adults need duodenal biopsy; children go through paediatric gastroenterology. Do not start the diet before confirmation.",
        options: [
          { t: "Paediatric gastroenterology referral for confirmation, still eating gluten", ok: true, why: "Confirmation precedes a lifelong diet.", ref: "NICE NG20" },
          { t: "Start the diet now: serology is enough", ok: false, harm: 15, pit: "diet-first", why: "Confirmation comes first." },
          { t: "Repeat tTG in a year", ok: false, harm: 15, why: "She needs confirmation now." },
          { t: "Treat as giardia", ok: false, harm: 15, why: "Stools are negative and tTG is strongly positive." }
        ] },
      { type: "choose", tag: "Diet", q: "Coeliac disease is confirmed. What does the dietitian teach?", sec: "glance",
        teach: "Lifelong strict gluten-free diet: rice, buckwheat (bjo/khule), maize and potatoes are naturally gluten-free; wheat flour (puta, momo wrappers, bread, biscuits) and barley contain gluten. Labels, cross-contamination, eating out; correct deficiencies.",
        options: [
          { t: "Rice, buckwheat, maize and potatoes are safe; no wheat (puta, momos, bread) or barley — lifelong", ok: true, why: "These local foods let her eat well without gluten.", ref: "Chapter" },
          { t: "Buckwheat puta is fine only if mixed with wheat", ok: false, harm: 15, why: "Wheat flour contains gluten." },
          { t: "Gluten-free for 6 months, then normal diet", ok: false, harm: 20, why: "The gluten-free diet is lifelong; stopping it lets damage return." },
          { t: "Avoid rice", ok: false, harm: 15, why: "Rice is naturally gluten-free and a safe staple." }
        ] },
      { type: "choose", tag: "Still unwell", q: "A year later she still has symptoms and high titres.", sec: "manage",
        teach: "Persistent symptoms: check the diagnosis, hidden gluten (soy sauce, wheat-thickened soups), lactose intolerance, SIBO, IBS, microscopic colitis; persistently high titres after 12 months → specialist re-biopsy.",
        options: [
          { t: "Look for hidden gluten (soy sauce, thickened soups) and other causes; specialist review", ok: true, why: "Hidden gluten is the commonest reason.", ref: "NICE NG20" },
          { t: "The diet does not work: stop it", ok: false, harm: 20, why: "The diet works when gluten is truly absent." },
          { t: "More iron", ok: false, harm: 10, pit: "iron-again", why: "The cause of non-response must be found." },
          { t: "Prednisolone long term", ok: false, harm: 15, why: "Steroids are only for refractory coeliac while awaiting specialists." }
        ] },
      { type: "choose", tag: "Who else?", multi: true, q: "Who should also be offered testing? Select all that apply.", sec: "populations",
        teach: "Screen first-degree relatives; test people with type 1 diabetes, autoimmune thyroid disease, Down and Turner syndromes; coeliac can cause subfertility and recurrent miscarriage. Do not test infants before gluten is introduced.",
        options: [
          { t: "Her siblings and parents (first-degree relatives)", ok: true, why: "Relatives have a raised risk.", ref: "NICE NG20" },
          { t: "Children with type 1 diabetes or autoimmune thyroid disease", ok: true, why: "These groups have a higher prevalence." },
          { t: "Children with Down syndrome", ok: true, why: "Coeliac is more common in Down syndrome." },
          { t: "A 3-month-old not yet eating gluten", ok: false, harm: 10, why: "Do not test before gluten is introduced." }
        ] },
      { type: "choose", tag: "Trekker", q: "A different patient: greasy diarrhoea and bloating after a trek, drinking stream water.", sec: "scenarios",
        teach: "Recurrent diarrhoea after a trek with greasy stools: giardia likely — stool test and metronidazole (or tinidazole). Treat giardia and worms first when the history fits.",
        options: [
          { t: "Stool microscopy for giardia and treat (metronidazole or tinidazole)", ok: true, why: "Giardia is common and treatable.", ref: "Chapter" },
          { t: "Coeliac serology only", ok: false, harm: 15, pit: "skip-giardia", why: "The history points to giardia first." },
          { t: "Gluten-free diet", ok: false, harm: 15, pit: "diet-first", why: "No coeliac evidence, and diet before testing spoils tests." },
          { t: "Loperamide and wait", ok: false, harm: 10, why: "The treatable cause is missed." }
        ] }
    ],
    debrief: "<ul><li>Iron deficiency not responding, faltering growth, bloating → test for malabsorption; exclude giardia and worms.</li><li>Total IgA + IgA tTG while eating gluten (>1 meal daily for 6 weeks). Never start the diet before testing and confirmation.</li><li>Positive serology → specialist confirmation (adults: biopsy).</li><li>Lifelong gluten-free diet: rice, buckwheat, maize, potatoes safe; no wheat (puta, momos, bread) or barley.</li><li>Non-response: hidden gluten (soy sauce, thickened soups), lactose, SIBO.</li><li>Test relatives, T1DM, thyroid disease, Down syndrome.</li></ul>"
  });

  /* ===================== 4. Rapidly progressive dementia: CJD or a treatable mimic? ===================== */
  add({
    id: "cjd-jerks-when-door-bangs", chapter: "prion-disease", chapterTitle: "Prion Disease (Creutzfeldt-Jakob Disease)",
    title: "He jumps when the door bangs", teaser: "A 70-year-old has lost his memory over eight weeks and jerks whenever a door bangs. CJD is incurable — but several mimics are treatable, and a brain biopsy could contaminate the instruments for the next patient. The consultant must test smartly, protect others and plan with the family.", specialty: "Neurology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Exclude the Mimics", diagnosis: "Probable sporadic Creutzfeldt-Jakob disease",
    patient: "Man, 70 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { GCS: "13", Pulse: "82", BP: "136/80", Temp: "36.9 °C" }, start: 65, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "Every week the disease progresses — and a treatable mimic could be missed." },
    objectives: [
      { t: "Recognise rapidly progressive dementia and exclude treatable mimics", stages: [3, 4] },
      { t: "Interpret the tests correctly", stages: [5] },
      { t: "Protect staff and future patients", stages: [6, 7] },
      { t: "Plan care honestly and catch steroid-responsive mimics", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "skip-mimics", t: "Labelling CJD without excluding treatable mimics." },
      { id: "eeg-normal", t: "Taking a normal EEG as excluding CJD." },
      { id: "routine-sterile", t: "Routine sterilisation of instruments used on CNS tissue." },
      { id: "late-planning", t: "Leaving advance planning too late." }
    ],
    intro: "<p>A <b>70-year-old retired teacher</b> has become <b>forgetful and confused over 8 weeks</b>. He now <b>stumbles when walking</b> and his limbs <b>jerk when a door bangs</b>. His family says he was well 3 months ago.</p>",
    stages: [
      { type: "history", q: "Take the history (from his family).", hint: "Each step takes about 1 minute.", items: [
        { t: "Speed of decline", a: "<b>Well 3 months ago; now cannot dress himself.</b>", k: "key", min: 1, why: "Dementia progressing over weeks is rapidly progressive dementia.", sec: "glance" },
        { t: "Medicines", a: "<b>No lithium, no bismuth</b>; amlodipine only.", k: "key", min: 1, why: "Lithium and bismuth toxicity are mimics.", sec: "ddx" },
        { t: "Fever, seizures, infection", a: "No fever; no infection.", k: "key", min: 1, why: "Encephalitis is a treatable mimic.", sec: "ddx" },
        { t: "Family history, past surgery, transplants", a: "No family dementia; no neurosurgery or transplants.", k: "ok", min: 1, why: "Familial and iatrogenic forms.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Cognition and myoclonus", a: "<b>Disoriented; startle myoclonus to a clap.</b>", k: "key", min: 1, why: "Startle myoclonus with rapid dementia suggests CJD.", sec: "presentation" },
        { t: "Gait and coordination", a: "<b>Ataxic gait.</b>", k: "key", min: 1, why: "Cerebellar signs occur in about a quarter at onset.", sec: "presentation" },
        { t: "Vision", a: "Cannot recognise objects shown to him.", k: "ok", min: 1, why: "Visual agnosia is common in sporadic CJD.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "MRI brain with diffusion-weighted imaging", tier: 3, tat: 120, a: "<b>Cortical ribbon and basal ganglia hyperintensity on DWI.</b>", k: "key", why: "DWI MRI is the best non-invasive test.", sec: "invest" },
        { t: "CSF: cells, protein, and RT-QuIC (reference lab abroad)", tier: 3, tat: 120, a: "Cells and protein normal; <b>RT-QuIC positive</b>.", k: "key", why: "RT-QuIC is about 90% sensitive and 99% specific.", sec: "invest" },
        { t: "Thyroid antibodies, sodium, glucose, lithium history", tier: 2, tat: 60, a: "Normal; antibodies negative.", k: "key", why: "Hashimoto encephalopathy is steroid-responsive.", sec: "ddx" },
        { t: "EEG", tier: 3, tat: 60, a: "No periodic complexes.", k: "ok", why: "EEG is positive in only about 65% and often late.", sec: "conflicts" },
        { t: "CSF 14-3-3 as the deciding test", tier: 3, tat: 120, a: "Raised.", k: "low", why: "14-3-3 is supportive only, not specific.", sec: "conflicts" }
      ] },
      { type: "choose", tag: "Mimics", q: "Before calling this CJD, which mimics must be excluded?", sec: "ddx",
        teach: "Exclude CNS vasculitis, autoimmune (Hashimoto) encephalopathy, encephalitis, intravascular lymphoma, rapid Alzheimer or Lewy body disease, lithium or bismuth toxicity — several are treatable.",
        options: [
          { t: "Autoimmune (Hashimoto) encephalopathy, encephalitis, vasculitis, drug toxicity (lithium/bismuth)", ok: true, why: "These are treatable and must not be missed.", ref: "Merck 2026" },
          { t: "None: myoclonus proves CJD", ok: false, harm: 25, pit: "skip-mimics", why: "Treatable mimics can look similar." },
          { t: "Only Alzheimer disease", ok: false, harm: 15, why: "The treatable mimics matter most." },
          { t: "Only stroke", ok: false, harm: 15, why: "The course is progressive over weeks." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "DWI cortical ribbon and positive RT-QuIC; mimics negative. Diagnosis?", sec: "invest",
        teach: "DWI cortical ribbon/basal ganglia hyperintensity or positive RT-QuIC with rapid dementia and mimics excluded = probable CJD. Sporadic CJD is ~85%, usually over 40.",
        options: [
          { t: "Probable sporadic CJD", ok: true, why: "Typical MRI, positive RT-QuIC and mimics excluded.", ref: "Merck 2026" },
          { t: "Variant CJD", ok: false, harm: 10, why: "vCJD affects young adults with psychiatric onset." },
          { t: "Delirium", ok: false, harm: 15, why: "No acute medical cause, and imaging fits CJD." },
          { t: "Undiagnosable without brain biopsy", ok: false, harm: 15, why: "MRI and RT-QuIC are enough." }
        ] },
      { type: "choose", tag: "EEG", q: "A colleague says the normal EEG rules CJD out.", sec: "pearls",
        teach: "EEG shows periodic sharp waves in only about 65%, often late and transient — a normal EEG does not exclude CJD.",
        options: [
          { t: "No: EEG is positive in only about 65%, often late", ok: true, why: "A normal EEG gives false reassurance.", ref: "Merck 2026" },
          { t: "Yes: a normal EEG excludes CJD", ok: false, harm: 20, pit: "eeg-normal", why: "EEG misses about a third of CJD cases, so a normal EEG cannot exclude it." },
          { t: "Repeat EEG daily until positive before deciding", ok: false, harm: 10, why: "MRI and RT-QuIC already decide." },
          { t: "EEG is the gold standard", ok: false, harm: 10, why: "RT-QuIC and DWI MRI are more accurate." }
        ] },
      { type: "choose", tag: "Biopsy?", q: "A surgeon offers a brain biopsy.", sec: "scenarios",
        teach: "Brain biopsy only if another treatable diagnosis is being considered; prion precautions for instruments.",
        options: [
          { t: "No biopsy: no treatable alternative remains, and instruments could transmit prions", ok: true, why: "Biopsy adds risk without benefit here.", ref: "Merck 2026" },
          { t: "Biopsy everyone to be certain", ok: false, harm: 20, why: "Biopsy is only for a likely treatable alternative." },
          { t: "Biopsy, then routine sterilisation of the instruments", ok: false, harm: 25, pit: "routine-sterile", why: "Routine sterilisation does not inactivate prions." },
          { t: "Biopsy only after death", ok: false, harm: 5, why: "Autopsy is a separate, consented decision." }
        ] },
      { type: "choose", tag: "Instruments", q: "He needs a lumbar drain later. How are instruments that touch CNS tissue handled?", sec: "manage",
        teach: "Materials touching CNS tissue: steam autoclave 132 °C for 1 hour, or immerse in 1 N sodium hydroxide or 10% sodium hypochlorite for 1 hour; formalin does not work. Inform infection control before any neurosurgical or eye procedure.",
        options: [
          { t: "Inform infection control; 132 °C autoclave for 1 h or 1 N NaOH / 10% hypochlorite for 1 h", ok: true, why: "Prions resist ordinary sterilisation.", ref: "Merck 2026" },
          { t: "Routine autoclave cycle", ok: false, harm: 25, pit: "routine-sterile", why: "Standard sterilisation does not inactivate prions." },
          { t: "Formalin soak", ok: false, harm: 25, pit: "routine-sterile", why: "Formalin does not work against prions." },
          { t: "Alcohol wipe", ok: false, harm: 30, pit: "routine-sterile", why: "Alcohol does nothing against prions." }
        ] },
      { type: "choose", tag: "Family", q: "His daughter asks whether the family can catch it.", sec: "scenarios",
        teach: "Prion diseases are not spread by casual contact. Genetic counselling only if familial (PRNP mutation).",
        options: [
          { t: "No: not spread by casual contact; normal care at home is safe", ok: true, why: "Reassurance is accurate and lets the family care for him.", ref: "Merck 2026" },
          { t: "Yes: keep him isolated", ok: false, harm: 20, why: "Casual contact does not spread prions." },
          { t: "All relatives need gene testing", ok: false, harm: 10, why: "Only familial forms need genetic counselling." },
          { t: "Burn his clothes", ok: false, harm: 15, why: "Burning clothes is not necessary; prions do not spread by casual contact." }
        ] },
      { type: "choose", tag: "Planning", q: "What does care look like now?", sec: "manage",
        teach: "No treatment alters prion disease. Break the diagnosis honestly; encourage advance directives soon after diagnosis; hospice/palliative care; symptom control (levetiracetam for myoclonus/seizures); notify public health per local rules. Death usually within 6 months in sporadic CJD.",
        options: [
          { t: "Honest explanation, advance directives now, palliative care, symptom control", ok: true, why: "Death usually follows within months; planning early respects his wishes.", ref: "Merck 2026" },
          { t: "Steroids and antivirals 'just in case'", ok: false, harm: 15, why: "No treatment alters prion disease." },
          { t: "Plan later when he is worse", ok: false, harm: 20, pit: "late-planning", why: "He will soon lose capacity." },
          { t: "Hide the diagnosis from the family", ok: false, harm: 15, why: "Honest communication allows planning." }
        ] },
      { type: "choose", tag: "Steroid-responsive", q: "A different patient with rapid dementia has very high thyroid antibodies.", sec: "scenarios",
        teach: "Rapid dementia with high thyroid antibodies: trial of steroids — Hashimoto encephalopathy responds.",
        options: [
          { t: "Trial of glucocorticoids: Hashimoto encephalopathy responds", ok: true, why: "Hashimoto encephalopathy is a treatable mimic that responds to steroids.", ref: "Merck 2026" },
          { t: "Call it CJD and start palliative care", ok: false, harm: 25, pit: "skip-mimics", why: "A treatable cause would be missed." },
          { t: "Thyroxine only", ok: false, harm: 10, why: "The encephalopathy responds to steroids." },
          { t: "Brain biopsy first", ok: false, harm: 10, why: "A steroid trial comes first." }
        ] }
    ],
    debrief: "<ul><li>Dementia over weeks + myoclonus/ataxia → think CJD, but first exclude Hashimoto encephalopathy, encephalitis, vasculitis, lithium/bismuth.</li><li>DWI MRI (cortical ribbon/basal ganglia) and CSF RT-QuIC (~90%/99%) decide; EEG positive in only ~65%; 14-3-3 is non-specific.</li><li>Biopsy only if a treatable alternative is likely.</li><li>Prion precautions: 132 °C × 1 h or NaOH/hypochlorite × 1 h; formalin fails; inform infection control.</li><li>Not spread by casual contact. Advance directives early; palliative care; death usually within 6 months.</li></ul>"
  });

  /* ===================== 5. Mpox: a perianal ulcer, public health and isolation ===================== */
  add({
    id: "mpox-perianal-returning-worker", chapter: "mpox", chapterTitle: "Mpox (Monkeypox)",
    title: "A painful perianal ulcer after travel", teaser: "A 27-year-old who returned from working abroad two weeks ago has fever, painful perianal ulcers, a few deep pustules and swollen groin nodes. The clinical diagnosis is only the start: isolation, notification, co-infection testing, HIV, pain control and contacts all fall to the consultant.", specialty: "Infectious Disease / Public Health", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Swab the Lesion", diagnosis: "Mpox with proctitis, newly diagnosed HIV",
    patient: "Man, 27 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "38.4 °C", Pulse: "102", BP: "124/78", SpO2: "98%" }, start: 65, target: 136,
    decay: { grace: 131, every: 12, drop: 2, why: "Uncontrolled pain, dehydration and onward spread grow each day." },
    objectives: [
      { t: "Suspect mpox, isolate and test the right sample", stages: [3, 4, 5] },
      { t: "Find co-infections and manage HIV", stages: [6, 7] },
      { t: "Control symptoms and reserve antivirals appropriately", stages: [8, 9] },
      { t: "End isolation correctly and protect contacts and children", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "blood-pcr", t: "Testing blood instead of lesion material." },
      { id: "early-release", t: "Ending isolation when the fever settles." },
      { id: "no-hiv", t: "Not testing for HIV and syphilis." },
      { id: "chickenpox-label", t: "Calling it chickenpox without checking lymph nodes." }
    ],
    intro: "<p>A <b>27-year-old man</b> returned <b>2 weeks ago</b> from working abroad. For 5 days he has had <b>fever and back pain</b>, then <b>very painful perianal ulcers</b>, <b>rectal pain with bleeding</b> and a <b>few deep pustules</b> on his hands. His groin nodes are swollen.</p>",
    stages: [
      { type: "history", q: "Take the history (in a single room, with PPE).", hint: "Each step takes about 1 minute.", items: [
        { t: "Prodrome and rash order", a: "<b>Fever, headache, back pain, then lesions</b>.", k: "key", min: 1, why: "A febrile prodrome with lymphadenopathy, then deep lesions, fits mpox.", sec: "presentation" },
        { t: "Sexual and close contacts", a: "<b>New male partner abroad 10 days before illness</b>; lives with his sister and her 4-year-old.", k: "key", min: 1, why: "Close skin-to-skin or sexual contact spreads mpox; household contacts need monitoring.", sec: "overview" },
        { t: "HIV and previous tests", a: "<b>Never tested for HIV.</b>", k: "key", min: 1, why: "HIV changes severity and management.", sec: "invest" },
        { t: "Eye symptoms", a: "None.", k: "ok", min: 1, why: "Eye involvement can cause sight loss.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin and perianal area", a: "<b>Firm, deep, umbilicated pustules on hands, same stage</b>; perianal ulcers.", k: "key", min: 1, why: "Deep lesions at the same stage, often genital or perianal, suggest mpox.", sec: "presentation" },
        { t: "Lymph nodes", a: "<b>Tender inguinal nodes.</b>", k: "key", min: 1, why: "Lymphadenopathy separates mpox from chickenpox.", sec: "pearls" },
        { t: "Mouth and eyes", a: "Two oral ulcers; eyes clear.", k: "ok", min: 1, why: "Oral lesions cause dehydration.", sec: "manage" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Lesion swab PCR (two lesions; triple-packed, lab warned)", tier: 3, tat: 120, a: "<b>Mpox PCR positive.</b>", k: "key", why: "PCR on lesion material is the diagnostic sample.", sec: "invest" },
        { t: "HIV test", tier: 1, tat: 20, a: "<b>Positive.</b>", k: "key", why: "Every patient is tested for HIV.", sec: "invest" },
        { t: "Syphilis serology; HSV, VZV, gonorrhoea and chlamydia swabs", tier: 2, tat: 120, a: "Syphilis negative; gonorrhoea rectal positive.", k: "key", why: "Co-infection is common.", sec: "invest" },
        { t: "CD4, FBC, kidney and liver tests", tier: 3, tat: 120, a: "CD4 380; others normal.", k: "ok", why: "Severity and HIV staging.", sec: "invest" },
        { t: "Blood mpox PCR as the diagnostic test", tier: 3, tat: 120, a: "Negative.", k: "low", why: "Blood PCR is not recommended; swab lesions.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "ddx",
        teach: "Fever, back pain, lymphadenopathy, then deep same-stage umbilicated lesions — often genital or perianal with proctitis — = mpox. Chickenpox lesions are superficial, at different stages, with little lymphadenopathy.",
        options: [
          { t: "Mpox with proctitis", ok: true, why: "The prodrome, nodes, deep same-stage lesions and PCR confirm it.", ref: "Merck 2026" },
          { t: "Chickenpox", ok: false, harm: 20, pit: "chickenpox-label", why: "Chickenpox lesions are superficial and at different stages, without big nodes." },
          { t: "Genital herpes only", ok: false, harm: 15, why: "Deep pustules on the hands and PCR point to mpox." },
          { t: "Primary syphilis", ok: false, harm: 15, why: "Chancres are painless; serology is negative." }
        ] },
      { type: "choose", tag: "Isolate", q: "What happens right now?", sec: "manage",
        teach: "Isolation until all crusts fall off and new skin forms: separate room and bathroom, cover lesions, mask near others, no shared linen. Health workers: gloves, gown, eye protection and a respirator (N95/FFP2). Report any suspected case to the district health officer and national surveillance at once.",
        options: [
          { t: "Single room, PPE with N95 for staff, and immediate notification to the DHO and surveillance unit", ok: true, why: "Isolation and notification stop spread.", ref: "WHO 2024" },
          { t: "Outpatient review next week, no notification", ok: false, harm: 25, why: "Mpox must be notified and isolated." },
          { t: "Surgical mask only for staff", ok: false, harm: 15, why: "A respirator and eye protection are advised." },
          { t: "Shake out his bedding to check for lesions", ok: false, harm: 15, why: "Shaking linen spreads infectious particles." }
        ] },
      { type: "choose", tag: "Sample", q: "A junior sent blood for mpox PCR. Is that right?", sec: "invest",
        teach: "PCR on lesion material: vigorous swab of the lesion surface or exudate, the roof of a vesicle or a crust; two lesions if possible. Blood PCR is not recommended routinely.",
        options: [
          { t: "No: swab lesion material (two lesions if possible)", ok: true, why: "Lesion material gives the diagnosis; blood often misses it.", ref: "WHO 2024" },
          { t: "Yes: blood is the best sample", ok: false, harm: 20, pit: "blood-pcr", why: "Blood PCR gives false negatives." },
          { t: "Throat swab only", ok: false, harm: 10, why: "Lesion swabs, not throat swabs, give the most reliable PCR." },
          { t: "Serology", ok: false, harm: 10, why: "PCR on lesion material, not serology, makes the diagnosis." }
        ] },
      { type: "choose", tag: "Co-infection", q: "Why test for HIV, syphilis and other STIs in every case?", sec: "invest",
        teach: "Offer HIV test to every patient; syphilis serology; swabs for herpes/VZV and gonorrhoea/chlamydia with genital or rectal lesions — co-infection is common.",
        options: [
          { t: "Co-infections are common and change treatment — he has HIV and rectal gonorrhoea", ok: true, why: "Testing found two treatable infections.", ref: "WHO 2024" },
          { t: "Only if he asks", ok: false, harm: 20, pit: "no-hiv", why: "Every mpox patient is offered HIV and STI testing, not only those who ask." },
          { t: "Not needed once mpox is confirmed", ok: false, harm: 20, pit: "no-hiv", why: "Co-infections would be missed." },
          { t: "Only syphilis", ok: false, harm: 15, pit: "no-hiv", why: "HIV and other STIs matter too." }
        ] },
      { type: "choose", tag: "HIV", q: "He is newly diagnosed with HIV (CD4 380). When does ART start?", sec: "manage",
        teach: "HIV: continue ART; start ART promptly (within 7 days) if newly diagnosed. Uncontrolled HIV raises the risk of severe mpox.",
        options: [
          { t: "Start ART promptly, within 7 days", ok: true, why: "Prompt ART is advised in mpox with new HIV.", ref: "WHO 2024" },
          { t: "Wait until mpox heals", ok: false, harm: 20, why: "ART is started within 7 days." },
          { t: "Only if CD4 falls below 200", ok: false, harm: 20, why: "ART is started regardless of CD4." },
          { t: "Never: he will not adhere", ok: false, harm: 25, why: "ART is essential; adherence is supported, not used as a reason to withhold it." }
        ] },
      { type: "choose", tag: "Pain", q: "His proctitis pain is severe.", sec: "manage",
        teach: "Proctitis: sitz baths, stool softeners and topical lidocaine; paracetamol and ibuprofen; opioids for severe pain. Oral lesions: salt-water rinses and lidocaine gel. Fluids and nutrition.",
        options: [
          { t: "Sitz baths, stool softener, topical lidocaine, simple analgesia — opioids for severe pain", ok: true, why: "Proctitis pain is severe and needs layered treatment.", ref: "Merck 2026" },
          { t: "Paracetamol only", ok: false, harm: 15, why: "Severe proctitis needs more." },
          { t: "Withhold opioids", ok: false, harm: 15, why: "Opioids are appropriate for severe pain." },
          { t: "Antibiotics for the pain", ok: false, harm: 10, why: "Antibiotics treat superinfection or gonorrhoea, not mpox pain." }
        ] },
      { type: "choose", tag: "Antiviral?", q: "Should he get tecovirimat (not on the NEML)?", sec: "conflicts",
        teach: "Tecovirimat is for severe disease or high-risk groups; randomised trials have not shown faster healing in mild disease. Admit: unable to eat or drink, extensive lesions, eye involvement, severe proctitis, breathlessness, confusion, sepsis or high-risk groups.",
        options: [
          { t: "Only if severe or high risk; his disease is moderate and CD4 is 380 — supportive care and ART", ok: true, why: "Benefit in mild disease is unproven.", ref: "Merck 2026" },
          { t: "Tecovirimat for every case", ok: false, harm: 10, why: "Not shown to speed healing in mild disease." },
          { t: "Acyclovir", ok: false, harm: 15, why: "Acyclovir does not treat mpox." },
          { t: "Steroids", ok: false, harm: 15, why: "Steroids are not mpox treatment." }
        ] },
      { type: "choose", tag: "Back to work", q: "His fever settled on day 6. He wants to return to work.", sec: "scenarios",
        teach: "Infectious until all crusts have fallen off and a fresh layer of skin has formed. No sex while lesions persist; condoms for 12 weeks after recovery.",
        options: [
          { t: "Not until every crust has fallen off and new skin has formed", ok: true, why: "He is infectious until then.", ref: "WHO 2024" },
          { t: "Yes: the fever has gone", ok: false, harm: 20, pit: "early-release", why: "He remains infectious while lesions persist." },
          { t: "After 21 days regardless", ok: false, harm: 10, why: "Release depends on healed skin, not a fixed day count." },
          { t: "Yes, with a mask", ok: false, harm: 15, pit: "early-release", why: "Skin contact still spreads it." }
        ] },
      { type: "choose", tag: "Contacts", q: "What about his sister, her 4-year-old and his partner?", sec: "manage",
        teach: "Contacts: monitor temperature and skin for 21 days; no need to isolate if well. MVA-BN post-exposure vaccine ideally within 4 days of exposure, up to 14 days if no symptoms (not on NEML). Children have higher risk of severe disease.",
        options: [
          { t: "21-day monitoring; post-exposure vaccine within 4 days (up to 14) if obtainable; extra care for the child", ok: true, why: "Monitoring and early vaccination protect contacts.", ref: "Merck 2026" },
          { t: "Isolate all well contacts for 21 days", ok: false, harm: 10, why: "Well contacts monitor, not isolate." },
          { t: "Nothing for contacts", ok: false, harm: 20, why: "Contacts need monitoring." },
          { t: "Vaccinate only after symptoms appear", ok: false, harm: 15, why: "Post-exposure vaccine works before symptoms." }
        ] },
      { type: "choose", tag: "Child", q: "Ten days later the 4-year-old has vesicles at one stage and large neck nodes.", sec: "scenarios",
        teach: "Child with vesicles at one stage and big neck nodes: think mpox before chickenpox; swab for both. Children risk severe disease and dehydration.",
        options: [
          { t: "Think mpox: swab for mpox and VZV, watch hydration, assess severity", ok: true, why: "Same-stage lesions with big nodes after household exposure suggest mpox.", ref: "Merck 2026" },
          { t: "Chickenpox: calamine and home", ok: false, harm: 20, pit: "chickenpox-label", why: "Lymphadenopathy and same-stage lesions point to mpox." },
          { t: "Impetigo: antibiotics only", ok: false, harm: 15, why: "No honey crusts; exposure history fits mpox." },
          { t: "No test needed", ok: false, harm: 15, why: "Testing guides care and contacts." }
        ] }
    ],
    debrief: "<ul><li>Fever, back pain, big nodes, then deep same-stage umbilicated lesions (often genital/perianal) → mpox.</li><li>Isolate, PPE with N95, notify the DHO and surveillance; PCR on lesion swabs, not blood.</li><li>Test every patient for HIV, syphilis and other STIs; start ART within 7 days if new HIV.</li><li>Pain: sitz baths, stool softener, lidocaine, opioids if severe. Tecovirimat only for severe/high-risk disease.</li><li>Infectious until all crusts fall off; condoms 12 weeks.</li><li>Contacts: 21-day monitoring; MVA-BN ≤4 days (≤14). Child with same-stage vesicles and nodes: think mpox.</li></ul>"
  });
})();
