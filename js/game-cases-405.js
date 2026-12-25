/* Clinical Quest cases, set 405 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — paediatric department
   (batch 2, set 5). A pneumonia ward with over-diagnosis, low-dose amoxicillin and no oximeters, an asthma clinic
   without spacers, an ED giving a third benzodiazepine and diazepam prophylaxis, a postnatal ward judging jaundice
   by eye, and meningitis care waiting for the LP. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); the STG's lower amoxicillin dose and its febrile-seizure prophylaxis are flagged, not
   silently replaced. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Child pneumonia ===================== */
  add({
    id: "hod-child-pneumonia-full-minute-spo2-amox-40", chapter: "pneumonia-child", chapterTitle: "Pneumonia — Children",
    title: "Counting while the child cries", teaser: "Your paediatric OPD prescribes antibiotics to 70% of children with cough. Breathing is counted for 15 seconds while children cry, only one ward has a pulse oximeter, a 6-week-old with fast breathing was sent home and returned in respiratory failure, and treatment failures are rising on amoxicillin 15 mg/kg three times a day.", specialty: "Paediatrics / Leadership", hue: 200, level: 3, diff: 5, band: 7,
    badge: "Count a Full Minute", diagnosis: "Child pneumonia classification and treatment failures",
    patient: "A paediatric department's pneumonia care", setting: "Regional referral hospital",
    vitals: { "Antibiotics for cough": "70%", Oximeters: "1 ward", "Young infant sent home": "1", "Amoxicillin dose": "15 mg/kg TDS" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Misclassification over-treats colds and misses hypoxic children." },
    objectives: [
      { t: "Classify at the bedside", stages: [3, 4] },
      { t: "Treat right", stages: [5, 6] },
      { t: "Non-responders", stages: [7] }
    ],
    pitfalls: [
      { id: "count", t: "Wrong counting or ignoring young-infant and hypoxia rules." },
      { id: "abx", t: "Antibiotics for colds or wrong dosing." }
    ],
    intro: "<p><b>A pneumonia service</b> that over-diagnoses, under-oxygenates and under-doses.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "How is breathing counted?", a: "<b>15 seconds × 4, usually while the child is crying in clothes.</b>", k: "key", min: 1, why: "Count a full minute when calm, chest undressed.", sec: "pearls" },
        { t: "The 6-week-old sent home", a: "<b>RR 64, no indrawing, 'non-severe pneumonia', amoxicillin at home; returned 18 hours later grunting.</b>", k: "key", min: 1, why: "Under 2 months, any fast breathing means admission.", sec: "pearls" }
      ] },
      { type: "exam", q: "Walk the wards.", hint: "Each step takes about 1 minute.", items: [
        { t: "Oxygen and oximetry", a: "<b>One oximeter; oxygen given by 'looking blue'.</b>", k: "key", min: 1, why: "Check saturation in every child; give oxygen below 90%.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Outcomes on current amoxicillin", tier: 1, tat: 60, a: "<b>Treatment failure 18% on amoxicillin 15 mg/kg 8-hourly.</b>", k: "key", why: "Low-dose amoxicillin fails as pneumococcal resistance rises.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Classify", q: "How is pneumonia classified?", sec: "glance",
        teach: "Cough or difficult breathing + fast breathing (≥60 under 2 months; ≥50 at 2–11 months; ≥40 at 1–5 years) or chest indrawing. Danger signs (unable to drink, vomiting everything, convulsions, lethargy, stridor in a calm child) or SpO₂ under 90% = severe: admit. No fast breathing/indrawing = no antibiotic.",
        options: [
          { t: "Count for a full minute when calm with the chest bare; use age cut-offs; danger signs or SpO₂ under 90% mean severe", ok: true, why: "Correct counting and oximetry give the right classification.", ref: "WHO IMCI; pneumonia-child chapter" },
          { t: "Count 15 seconds × 4 while the child cries", ok: false, harm: 15, pit: "count", why: "Over-diagnosis and unnecessary antibiotics." },
          { t: "Diagnose from the chest X-ray", ok: false, harm: 10, why: "Child pneumonia is diagnosed at the bedside." },
          { t: "Antibiotics for every cough", ok: false, harm: 15, pit: "abx", why: "Colds need no antibiotic." }
        ] },
      { type: "choose", tag: "Young infant", q: "A 6-week-old with RR 64 and no other signs?", sec: "pearls",
        teach: "Under 2 months: any fast breathing (≥60) = admit. Sending a young infant with fast breathing home leads to rapid deterioration.",
        options: [
          { t: "Admit — any fast breathing under 2 months is serious", ok: true, why: "Young infants deteriorate rapidly.", ref: "WHO IMCI" },
          { t: "Amoxicillin at home", ok: false, harm: 25, pit: "count", why: "This led to respiratory failure." },
          { t: "Review in 3 days", ok: false, harm: 20, pit: "count", why: "Too long for a young infant." },
          { t: "Cough syrup", ok: false, harm: 20, why: "Cough remedies with codeine or atropine are harmful." }
        ] },
      { type: "choose", tag: "Dose", q: "Non-severe pneumonia, 10 kg child. Amoxicillin?", sec: "glance",
        teach: "WHO: amoxicillin 40 mg/kg per dose twice daily; 10 kg = 400 mg BD. Give 5 days: always for chest indrawing, and for fast breathing in Bhutan IMNCI 2025 (WHO accepts 3 days for fast breathing alone where HIV is uncommon). Bhutan doses are lower: IMNCI 2025 25 mg/kg twice daily, STG 2024 15 mg/kg 8-hourly. Flag this to the programme.",
        options: [
          { t: "400 mg twice daily (40 mg/kg/dose) for 5 days, and flag the STG's lower dose to the programme", ok: true, why: "High-dose amoxicillin overcomes rising pneumococcal resistance; the discrepancy is raised, not hidden.", ref: "WHO 2014/2024; pneumonia-child chapter" },
          { t: "4,000 mg twice daily", ok: false, harm: 25, pit: "abx", why: "Tenfold the 400 mg dose for a 10 kg child." },
          { t: "40 mg twice daily", ok: false, harm: 20, pit: "abx", why: "One-tenth of the dose — treatment fails." },
          { t: "Quietly change the department's dose without telling the programme", ok: false, harm: 10, why: "Guideline inconsistencies must be flagged, not fixed silently." }
        ] },
      { type: "choose", tag: "Severe", multi: true, q: "Severe pneumonia ward standards — select all.", sec: "glance",
        teach: "Severe: ampicillin 50 mg/kg 6-hourly (or benzylpenicillin) + gentamicin 7.5 mg/kg once daily ≥5 days. Oxygen when SpO₂ under 90%; keep above 90% (ideally ≥92%). Oximeter for every child.",
        options: [
          { t: "Ampicillin 50 mg/kg 6-hourly + gentamicin 7.5 mg/kg once daily for at least 5 days", ok: true, why: "Covers the likely bacteria in severe pneumonia.", ref: "WHO; pneumonia-child chapter" },
          { t: "Pulse oximeter on every ward; oxygen below 90%, aiming at 92% or more", ok: true, why: "Hypoxaemia is the complication you can fix immediately.", ref: "WHO" },
          { t: "Undress the child to see indrawing", ok: true, why: "Indrawing is invisible through clothes.", ref: "pneumonia-child chapter (pearls)" },
          { t: "Oxygen only if the child looks blue", ok: false, harm: 20, pit: "count", why: "Cyanosis is late; oximetry finds hypoxaemia." }
        ] },
      { type: "choose", tag: "48 hours", q: "Not improving at 48 hours?", sec: "scenarios",
        teach: "Re-examine; reconsider diagnosis; think TB, HIV, staph, effusion/empyema, foreign body; CXR. In South Asia a pneumonia that does not settle is TB until proven otherwise — Xpert on sputum or gastric aspirate.",
        options: [
          { t: "Re-examine, X-ray, and think TB (Xpert), HIV, staphylococcus, empyema and foreign body", ok: true, why: "Non-response means the diagnosis or complication is different.", ref: "pneumonia-child chapter" },
          { t: "Add another antibiotic without reassessment", ok: false, harm: 15, why: "Misses TB, empyema or a foreign body." },
          { t: "Continue the same for 2 more weeks", ok: false, harm: 15, why: "Delays the real diagnosis." },
          { t: "Discharge as a viral illness", ok: false, harm: 20, why: "Non-response needs investigation." }
        ] }
    ],
    debrief: `<ul><li><b>Count a full minute</b>, calm, chest bare; ≥60 (<2 mo), ≥50 (2–11 mo), ≥40 (1–5 y).</li>
      <li><b>Under 2 months, fast breathing = admit.</b> Danger signs or SpO₂ <90% = severe.</li>
      <li>Amoxicillin <b>40 mg/kg/dose BD</b> (10 kg = 400 mg) × 5 days; <b>flag the STG's 15 mg/kg TDS</b>. Severe: ampicillin + gentamicin; oximeter on every ward.</li>
      <li>No response at 48 h: TB, HIV, staph, empyema, foreign body.</li></ul>`
  });

  /* ===================== 2. Child asthma ===================== */
  add({
    id: "hod-child-asthma-spacer-first-early-steroid", chapter: "asthma-child", chapterTitle: "Asthma — Children",
    title: "Inhalers straight into the mouth", teaser: "Your paediatric asthma admissions have doubled. Children are given MDIs without spacers, every attack goes on the nebuliser queue, wheezy toddlers get antibiotics, steroids are delayed until the third nebulisation, and a child with a silent chest was described as 'settling'. No family has a written action plan.", specialty: "Paediatrics / Leadership", hue: 180, level: 3, diff: 5, band: 7,
    badge: "The Spacer Is the Treatment", diagnosis: "Child asthma service failures",
    patient: "A child asthma service", setting: "District hospital",
    vitals: { Admissions: "doubled", "Spacers issued": "almost none", "Antibiotics for wheeze": "common", "Action plans": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Lost doses, delayed steroids and missed silent chests prolong attacks." },
    objectives: [
      { t: "Delivery and diagnosis", stages: [3, 4] },
      { t: "Acute attacks", stages: [5, 6] },
      { t: "Long-term control", stages: [7] }
    ],
    pitfalls: [
      { id: "spacer", t: "No spacer or nebuliser for everything." },
      { id: "delay", t: "Delayed steroids or misreading a silent chest." }
    ],
    intro: "<p><b>A child asthma service</b> with no spacers, nebuliser queues and delayed steroids.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 'settling' child", a: "<b>Quiet chest, drowsy, SpO₂ 86%; thought to be improving.</b>", k: "key", min: 1, why: "A silent chest in a tiring child is a warning, not relief.", sec: "pearls" },
        { t: "Home treatment", a: "<b>MDIs used straight into the mouth; no spacers stocked.</b>", k: "key", min: 1, why: "Without a spacer most of the dose is lost.", sec: "pearls" }
      ] },
      { type: "exam", q: "Watch the ED.", hint: "Each step takes about 1 minute.", items: [
        { t: "Attack management", a: "<b>Queue for two nebulisers; steroids after the third nebulisation; amoxicillin for many wheezy toddlers.</b>", k: "key", min: 1, why: "Spacer first; early steroids; no antibiotics for viral wheeze.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Readmissions", tier: 1, tat: 60, a: "<b>40% readmitted within 6 months; most never on a preventer.</b>", k: "key", why: "Preventers and action plans reduce readmissions.", sec: "glance" }
      ] },
      { type: "choose", tag: "Spacer", q: "How should inhaled drugs be delivered?", sec: "glance",
        teach: "Every child uses a spacer (with a mask under about 3–4 years). Nebulisers are for severe attacks or where no spacer is available. Spacer with 2–10 puffs is first line — no slower or worse than a nebuliser for most.",
        options: [
          { t: "Spacer for every child (with mask under 3–4 years); nebulisers only for severe attacks", ok: true, why: "The spacer is the treatment; nebulisers are slower and no better for most.", ref: "GINA; asthma-child chapter" },
          { t: "MDI straight into the mouth", ok: false, harm: 15, pit: "spacer", why: "Most of the dose is lost." },
          { t: "Nebuliser for every attack", ok: false, harm: 10, pit: "spacer", why: "Slower and no better than a spacer for most children." },
          { t: "Oral salbutamol syrup instead", ok: false, harm: 10, why: "Inhaled therapy works faster with fewer side effects." }
        ] },
      { type: "choose", tag: "Wheeze", q: "A wheezy 2-year-old with a cold?", sec: "glance",
        teach: "Not every wheezy toddler has asthma; viral wheeze needs a reliever, not antibiotics. Recurrent or severe: daily low-dose ICS (or montelukast). Wheeze with focal signs or fever: think pneumonia or foreign body.",
        options: [
          { t: "Reliever via spacer and mask; low-dose ICS if episodes are frequent or severe; no antibiotics unless focal signs", ok: true, why: "Viral wheeze needs a reliever, not antibiotics.", ref: "asthma-child chapter" },
          { t: "Amoxicillin for every wheeze", ok: false, harm: 15, why: "Pointless antibiotic exposure." },
          { t: "Label asthma and start lifelong preventer after one episode", ok: false, harm: 10, why: "Look for interval symptoms and atopy first." },
          { t: "Ignore focal signs and fever", ok: false, harm: 15, why: "May be pneumonia or a foreign body." }
        ] },
      { type: "choose", tag: "Attack", q: "Moderate attack in a 15 kg child?", sec: "glance",
        teach: "Salbutamol 2–10 puffs via spacer every 20 min (or 2.5 mg nebulised); prednisolone 1–2 mg/kg (max 40 mg) — 15 kg = 15–30 mg — early. STG: dexamethasone 0.6 mg/kg IM or prednisolone 1–2 mg/kg/day, then referral with escort. Not improving: ipratropium, check steroids, refer; magnesium in hospital.",
        options: [
          { t: "Salbutamol 2–10 puffs by spacer every 20 minutes and prednisolone 15–30 mg (1–2 mg/kg) at once", ok: true, why: "Early steroids shorten attacks and prevent admission.", ref: "STG 2024; GINA" },
          { t: "Prednisolone 150–300 mg", ok: false, harm: 25, pit: "delay", why: "Tenfold the 15–30 mg dose." },
          { t: "Steroids only after three nebulisers fail", ok: false, harm: 15, pit: "delay", why: "Delaying steroids prolongs the attack." },
          { t: "Antibiotics and observe", ok: false, harm: 15, why: "Asthma needs bronchodilators and steroids." }
        ] },
      { type: "choose", tag: "Danger", q: "Which signs mean life-threatening asthma?", sec: "glance",
        teach: "Red flags: talks in words, RR over 30, SpO₂ under 90%, accessory muscles, grunting, drowsy, silent chest. Silent chest in a tiring child is a warning — act immediately.",
        options: [
          { t: "Drowsiness, silent chest, SpO₂ under 90%, grunting or speaking only in words — act at once and refer", ok: true, why: "A quiet chest means too little air movement.", ref: "asthma-child chapter" },
          { t: "A quiet chest means the attack is settling", ok: false, harm: 25, pit: "delay", why: "This was the near-miss on the ward." },
          { t: "Drowsiness means the child is resting", ok: false, harm: 20, pit: "delay", why: "Drowsiness signals exhaustion and hypercapnia." },
          { t: "Only cyanosis matters", ok: false, harm: 15, pit: "delay", why: "Cyanosis is a late sign of severe asthma." }
        ] },
      { type: "choose", tag: "Control", multi: true, q: "Long-term control — select all.", sec: "glance",
        teach: "Preventer (6–11): low-dose ICS daily or ICS with reliever; step up by control. Show spacer use; check technique and growth every review; written action plan. Ask about passive smoke every visit.",
        options: [
          { t: "Written action plan for every family", ok: true, why: "Families act early when they know what to do.", ref: "asthma-child chapter" },
          { t: "Check technique, adherence and growth at every review before stepping up", ok: true, why: "Technique and growth show how well asthma and treatment are doing.", ref: "asthma-child chapter" },
          { t: "Ask and advise about passive smoke at every visit", ok: true, why: "Smoke exposure keeps asthma uncontrolled.", ref: "asthma-child chapter" },
          { t: "Step up drugs without checking technique", ok: false, harm: 10, pit: "spacer", why: "Poor technique is the usual cause of poor control." }
        ] }
    ],
    debrief: `<ul><li><b>Spacer for every child</b> (mask under 3–4 y); nebuliser only for severe attacks.</li>
      <li>Viral wheeze: reliever, no antibiotics; ICS if frequent/severe.</li>
      <li>Attack: salbutamol 2–10 puffs every 20 min + <b>prednisolone 1–2 mg/kg (max 40) early</b> (15 kg = 15–30 mg).</li>
      <li><b>Silent chest/drowsy = danger.</b> Action plan, technique, growth, passive smoke.</li></ul>`
  });

  /* ===================== 3. Seizures ===================== */
  add({
    id: "hod-child-seizure-two-benzos-glucose-rescue-plan", chapter: "epilepsy-child", chapterTitle: "Seizures, Epilepsy & Febrile Seizures — Children & Neonates",
    title: "The third benzodiazepine", teaser: "A 2-year-old given rectal diazepam at home, then two IV doses in your ED, stopped breathing and needed bag-mask ventilation. Your audit also finds glucose rarely checked in fitting children, diazepam prophylaxis for 3 days with every fever, tepid sponging, carbamazepine for absence seizures, and an infant with clusters of jerks waiting 3 months for referral.", specialty: "Paediatrics / Neurology / Leadership", hue: 270, level: 3, diff: 5, band: 7,
    badge: "Two Doses, Then Change Drug", diagnosis: "Paediatric seizure management failures",
    patient: "A paediatric seizure pathway", setting: "Regional referral hospital",
    vitals: { "Apnoea after 3rd benzo": "1", "Glucose checked": "rarely", "Diazepam prophylaxis": "routine", "Spasms referral": "3 months" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Over-sedation, missed hypoglycaemia and delayed referral harm children." },
    objectives: [
      { t: "Stop the seizure safely", stages: [3, 4] },
      { t: "Febrile seizures", stages: [5] },
      { t: "Drugs and red flags", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "benzo", t: "Third benzodiazepine or missed glucose." },
      { id: "proph", t: "Routine prophylaxis or wrong drug for seizure type." }
    ],
    intro: "<p><b>Apnoea after a third benzodiazepine</b>; glucose rarely checked; routine diazepam prophylaxis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The apnoea", a: "<b>Rectal diazepam at home, then two IV doses in the ED; nobody counted the home dose.</b>", k: "key", min: 1, why: "Count home doses: two benzodiazepines in total, then change drug.", sec: "pearls" },
        { t: "Glucose checks", a: "<b>Recorded in 20% of fitting children.</b>", k: "key", min: 1, why: "Missing hypoglycaemia causes brain injury.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check the ED.", hint: "Each step takes about 1 minute.", items: [
        { t: "Seizure protocol and drugs", a: "<b>No weight-based chart; no levetiracetam; phenytoin present.</b>", k: "key", min: 1, why: "A second-line drug must be ready when benzodiazepines fail.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Febrile seizure prescriptions", tier: 1, tat: 60, a: "<b>Most discharged with 3-day diazepam for future fevers.</b>", k: "key", why: "STG suggests it in some cases; AAP and NICE advise against routine prophylaxis.", sec: "glance" }
      ] },
      { type: "choose", tag: "Status", q: "A 12 kg child has been seizing 5 minutes. Protocol?", sec: "glance",
        teach: "Over 5 minutes: diazepam 0.5 mg/kg rectally (12 kg = 6 mg) or 0.3 mg/kg IV (3.6 mg), or midazolam 0.3 mg/kg buccal; repeat once. Still seizing (~20 min): levetiracetam 40 mg/kg IV over 5 min or phenytoin 20 mg/kg over 20 min. Two benzodiazepine doses in total, including home doses.",
        options: [
          { t: "Glucose, then diazepam 6 mg rectal (0.5 mg/kg) or 3.6 mg IV, one repeat counting home doses, then levetiracetam 40 mg/kg or phenytoin 20 mg/kg", ok: true, why: "A third benzodiazepine causes apnoea; second-line drugs stop the seizure.", ref: "STG §12.1.1; APLS" },
          { t: "A third diazepam dose", ok: false, harm: 25, pit: "benzo", why: "A third benzodiazepine caused the apnoea." },
          { t: "Diazepam 60 mg rectally", ok: false, harm: 25, pit: "benzo", why: "That is tenfold the 6 mg rectal dose." },
          { t: "Skip glucose", ok: false, harm: 20, pit: "benzo", why: "Hypoglycaemia is a treatable cause." }
        ] },
      { type: "choose", tag: "Check", multi: true, q: "Always check — select all.", sec: "glance",
        teach: "Glucose; temperature; neck, fontanelle, rash; consciousness after seizure. Not normal an hour after a febrile seizure → assess for meningitis. Neonates: glucose, calcium, magnesium; phenobarbital 20 mg/kg first.",
        options: [
          { t: "Glucose, temperature, neck, fontanelle and rash in every fitting child", ok: true, why: "Finds meningitis, hypoglycaemia and other serious causes.", ref: "epilepsy-child chapter" },
          { t: "Not back to normal an hour after a febrile seizure: assess for meningitis", ok: true, why: "Prolonged impairment suggests CNS infection.", ref: "epilepsy-child chapter (pearls)" },
          { t: "Neonates: glucose, calcium and magnesium; phenobarbital 20 mg/kg first", ok: true, why: "Neonatal seizures have different causes and drugs.", ref: "epilepsy-child chapter" },
          { t: "EEG and CT for every simple febrile seizure", ok: false, harm: 10, why: "Not needed for simple febrile seizures." }
        ] },
      { type: "choose", tag: "Febrile", q: "Simple febrile seizure — discharge plan?", sec: "glance",
        teach: "Simple febrile seizure: 6–60 months, fever, generalised, under 15 min, once in 24 h, full recovery — no EEG, scan or long-term medicine. STG suggests oral diazepam 0.3 mg/kg BD for 3 days in later fevers in some cases; AAP/NICE advise against routine prophylaxis (sedation, ataxia, masks meningitis). Offer a rescue plan. Tepid sponging doesn't prevent; paracetamol for comfort. Continue all vaccines.",
        options: [
          { t: "Reassure, a rescue plan for seizures over 5 minutes, paracetamol for comfort, continue vaccines — explain why routine prophylaxis is not advised and note the STG difference", ok: true, why: "Prophylaxis sedates and masks meningitis without changing outcome.", ref: "AAP; NICE; STG §12.1.1" },
          { t: "Routine 3-day diazepam with every fever", ok: false, harm: 15, pit: "proph", why: "Sedation, ataxia and masked meningitis; no outcome benefit." },
          { t: "Tepid sponging to prevent recurrence", ok: false, harm: 10, pit: "proph", why: "Causes shivering and prevents nothing." },
          { t: "Stop vaccines", ok: false, harm: 15, why: "Febrile seizures are not a contraindication." }
        ] },
      { type: "choose", tag: "Epilepsy", q: "Drug choice in childhood epilepsy?", sec: "glance",
        teach: "One drug, low and slow; valproate for generalised epilepsy in boys; levetiracetam or lamotrigine in girls who will reach childbearing age. Carbamazepine worsens absence or myoclonic seizures. Rifampicin lowers carbamazepine, phenytoin, valproate, lamotrigine.",
        options: [
          { t: "One drug, low and slow; valproate in boys with generalised epilepsy; levetiracetam or lamotrigine in girls; no carbamazepine for absence", ok: true, why: "Matches drug to seizure type and protects future pregnancies.", ref: "epilepsy-child chapter" },
          { t: "Carbamazepine for absence seizures", ok: false, harm: 20, pit: "proph", why: "Worsens absence and myoclonic seizures." },
          { t: "Valproate for all girls", ok: false, harm: 15, pit: "proph", why: "Teratogenic for girls who will reach childbearing age." },
          { t: "Two drugs from the start", ok: false, harm: 10, why: "Start with one drug, low and slow." }
        ] },
      { type: "choose", tag: "Spasms", q: "An infant with clusters of jerks.", sec: "pearls",
        teach: "Clusters of jerks in an infant are spasms until proven otherwise: refer urgently — within days. Delay causes developmental loss.",
        options: [
          { t: "Treat as infantile spasms and refer within days", ok: true, why: "Delay causes developmental loss.", ref: "epilepsy-child chapter (pearls)" },
          { t: "Routine referral in 3 months", ok: false, harm: 20, why: "This delay costs development." },
          { t: "Colic — reassure", ok: false, harm: 20, why: "Spasms are missed as colic." },
          { t: "Start carbamazepine and review in a year", ok: false, harm: 20, pit: "proph", why: "Wrong drug and dangerous delay." }
        ] }
    ],
    debrief: `<ul><li>Glucose first; diazepam 0.5 mg/kg PR / 0.3 mg/kg IV (12 kg = 6 / 3.6 mg); <b>two benzodiazepine doses in total</b> (count home doses), then levetiracetam 40 mg/kg or phenytoin 20 mg/kg.</li>
      <li>Check temperature, neck, fontanelle, rash; not normal at 1 h → meningitis.</li>
      <li>Simple febrile seizure: rescue plan, no routine prophylaxis (<b>STG differs — flagged</b>), no sponging, continue vaccines.</li>
      <li>No carbamazepine for absence; levetiracetam/lamotrigine in girls; <b>spasms → refer within days</b>.</li></ul>`
  });

  /* ===================== 4. Neonatal jaundice ===================== */
  add({
    id: "hod-neojaundice-measure-24h-hour-chart-pale-stools", chapter: "neojaundice-child", chapterTitle: "Neonatal Jaundice — Newborns",
    title: "Looks a bit yellow", teaser: "A baby discharged at 30 hours as 'mildly yellow' returned on day 4 arching with a high-pitched cry and bilirubin near exchange level. Your postnatal ward judges jaundice by eye, calls first-day jaundice 'physiological', tells mothers to put babies in sunlight, and a 6-week-old with pale stools was called breast-milk jaundice — biliary atresia was found at 90 days.", specialty: "Neonatology / Leadership", hue: 50, level: 3, diff: 5, band: 7,
    badge: "Measure, Don't Look", diagnosis: "Neonatal jaundice detection failures",
    patient: "A postnatal ward's jaundice care", setting: "Regional referral hospital",
    vitals: { "Encephalopathy": "1", "Bilirubin measured": "rarely", "Sunlight advice": "routine", "Biliary atresia": "found at 90 days" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Unmeasured bilirubin can enter the brain; late atresia surgery fails." },
    objectives: [
      { t: "Measure and plot", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Prolonged jaundice", stages: [7] }
    ],
    pitfalls: [
      { id: "look", t: "Judging by eye or calling early jaundice physiological." },
      { id: "atresia", t: "Missing conjugated jaundice." }
    ],
    intro: "<p><b>Bilirubin encephalopathy</b> after discharge on eye judgement; biliary atresia found at 90 days.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The encephalopathic baby", a: "<b>Yellow at 20 hours, called physiological; no bilirubin measured; mother O-positive, baby A-positive; discharged at 30 hours.</b>", k: "key", min: 1, why: "Jaundice in the first 24 hours is never physiological.", sec: "pearls" },
        { t: "The biliary atresia", a: "<b>Jaundiced at 6 weeks with pale stools; called breast-milk jaundice; no conjugated bilirubin.</b>", k: "key", min: 1, why: "Pale stools mean conjugated jaundice until proven otherwise.", sec: "pearls" }
      ] },
      { type: "exam", q: "Walk the postnatal ward.", hint: "Each step takes about 1 minute.", items: [
        { t: "How is jaundice assessed?", a: "<b>By eye at the window; no transcutaneous meter; no hour-specific chart.</b>", k: "key", min: 1, why: "Relying on how yellow the baby looks misses high bilirubin.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Readmissions for jaundice", tier: 1, tat: 60, a: "<b>Many readmissions on day 3–5; several needing intensive phototherapy.</b>", k: "key", why: "Shows bilirubin is rising after early discharge.", sec: "glance" }
      ] },
      { type: "choose", tag: "Measure", q: "Standard for assessing jaundice?", sec: "glance",
        teach: "Serum or transcutaneous bilirubin, plotted against age in hours on a gestation-specific chart (JDWNRH handbook follows AAP 2022). Never judge by eye. STG has no neonatal jaundice section.",
        options: [
          { t: "Measure serum or transcutaneous bilirubin and plot it by age in hours on a gestation-specific chart", ok: true, why: "Eye estimation misses dangerous levels.", ref: "AAP 2022; JDWNRH Paediatric handbook B4.2" },
          { t: "Judge by how yellow the baby looks", ok: false, harm: 20, pit: "look", why: "This missed the encephalopathic baby." },
          { t: "Plot against age in days", ok: false, harm: 10, pit: "look", why: "Thresholds change by the hour." },
          { t: "Measure only if the baby is yellow to the feet", ok: false, harm: 15, pit: "look", why: "Clinical spread is unreliable." }
        ] },
      { type: "choose", tag: "Abnormal", multi: true, q: "Always abnormal — select all.", sec: "glance",
        teach: "Jaundice in the first 24 hours; rapid rise (over 5 mg/dL, 85 µmol/L, a day); yellow palms and soles; jaundice beyond 14 days (21 if preterm); pale stools, dark urine. Rapid rise with O-positive mother: Coombs, early phototherapy (ABO haemolysis).",
        options: [
          { t: "Jaundice in the first 24 hours", ok: true, why: "Never physiological — think haemolysis.", ref: "neojaundice-child chapter" },
          { t: "A rise of more than 5 mg/dL (85 µmol/L) a day", ok: true, why: "A rapid rise suggests haemolysis.", ref: "neojaundice-child chapter" },
          { t: "Pale stools or dark urine, or jaundice past 14 days (21 if preterm)", ok: true, why: "Conjugated or prolonged jaundice needs investigation.", ref: "neojaundice-child chapter" },
          { t: "Jaundice on day 1 is physiological", ok: false, harm: 25, pit: "look", why: "Never call first-day jaundice physiological." }
        ] },
      { type: "choose", tag: "Treat", q: "Bilirubin above the phototherapy line on day 3?", sec: "glance",
        teach: "Phototherapy above threshold; keep breastfeeding (stopping causes dehydration and worse jaundice — feed more often). Near exchange: intensive phototherapy, IVIG for isoimmune disease, exchange transfusion. Sunlight is unreliable and risks burns or chilling.",
        options: [
          { t: "Phototherapy, with breastfeeding continued more often", ok: true, why: "Phototherapy prevents bilirubin entering the brain.", ref: "AAP 2022" },
          { t: "Sunlight at home", ok: false, harm: 20, pit: "look", why: "Unreliable, and risks burns or chilling." },
          { t: "Stop breastfeeding", ok: false, harm: 15, why: "Causes dehydration and worse jaundice." },
          { t: "Glucose water", ok: false, harm: 10, why: "Does not lower bilirubin; feed more often instead." }
        ] },
      { type: "choose", tag: "Emergency", q: "Lethargy, poor feeding, high-pitched cry and arching?", sec: "glance",
        teach: "Acute bilirubin encephalopathy — immediate exchange transfusion (national and regional referral hospitals), intensive phototherapy meanwhile.",
        options: [
          { t: "Acute bilirubin encephalopathy — intensive phototherapy at once and urgent exchange transfusion", ok: true, why: "Immediate exchange can limit brain damage.", ref: "neojaundice-child chapter" },
          { t: "Phototherapy and recheck tomorrow", ok: false, harm: 25, why: "Encephalopathy needs exchange now." },
          { t: "Treat as colic", ok: false, harm: 25, pit: "look", why: "These are signs of bilirubin in the brain." },
          { t: "Antibiotics only", ok: false, harm: 20, why: "Exchange transfusion is the treatment." }
        ] },
      { type: "choose", tag: "Prolonged", q: "Jaundice at 3 weeks or pale stools?", sec: "pearls",
        teach: "Conjugated bilirubin after 2 weeks and TSH; most is breast-milk jaundice, but exclude biliary atresia (surgery works best before 60 days) and hypothyroidism.",
        options: [
          { t: "Conjugated bilirubin and TSH; pale stools mean urgent referral — atresia surgery works best before 60 days", ok: true, why: "Late surgery leads to liver failure.", ref: "neojaundice-child chapter" },
          { t: "Breast-milk jaundice — no tests", ok: false, harm: 25, pit: "atresia", why: "This is how atresia was found at 90 days." },
          { t: "Stop breastfeeding to test", ok: false, harm: 10, why: "Test conjugated bilirubin instead." },
          { t: "Review at 3 months", ok: false, harm: 20, pit: "atresia", why: "Too late for atresia surgery." }
        ] }
    ],
    debrief: `<ul><li><b>Measure</b> (serum/TcB) and plot by <b>age in hours</b> — never by eye.</li>
      <li>Always abnormal: <b>first 24 h</b>, rise >5 mg/dL/day, palms/soles, >14 days (21 preterm), <b>pale stools</b>.</li>
      <li>Phototherapy + more breastfeeding; no sunlight. Encephalopathy → exchange now.</li>
      <li>Prolonged: conjugated bilirubin + TSH; <b>atresia surgery before 60 days</b>.</li></ul>`
  });

  /* ===================== 5. Meningitis ===================== */
  add({
    id: "hod-child-meningitis-abx-before-lp-dex-hearing", chapter: "meningitis-child", chapterTitle: "Meningitis & Encephalitis — Children & Neonates",
    title: "Waiting for the lumbar puncture", teaser: "In your paediatric ward, antibiotics for suspected meningitis waited a median of 4 hours for the LP. A floppy infant with no neck stiffness was discharged, dexamethasone was given to a neonate and to a child with cerebral malaria, fluids were restricted to two-thirds, ceftriaxone was given alongside a calcium infusion, and no survivor had a hearing test.", specialty: "Paediatrics / Infectious diseases / Leadership", hue: 20, level: 3, diff: 5, band: 7,
    badge: "Antibiotics Before the Needle", diagnosis: "Paediatric meningitis care failures",
    patient: "A paediatric ward's meningitis care", setting: "Regional referral hospital",
    vitals: { "Door-to-antibiotic": "4 h", "Missed infant": "1", "Fluid restriction": "routine", "Hearing tests": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each hour's delay increases death and deafness." },
    objectives: [
      { t: "Suspect and treat at once", stages: [3, 4] },
      { t: "Right drugs and fluids", stages: [5, 6] },
      { t: "Follow-up", stages: [7] }
    ],
    pitfalls: [
      { id: "delay", t: "Waiting for LP or missing infant meningitis." },
      { id: "drugs", t: "Wrong use of dexamethasone, ceftriaxone or fluids." }
    ],
    intro: "<p><b>Meningitis care</b> that waits for the LP, restricts fluids and never tests hearing.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The infant sent home", a: "<b>Feverish, floppy, irritable when handled, feeding poorly; soft neck; discharged as 'viral'.</b>", k: "key", min: 1, why: "No stiff neck does not mean no meningitis in a baby.", sec: "pearls" },
        { t: "Why did antibiotics wait?", a: "<b>Policy to do the LP first; LP delayed by busy staff.</b>", k: "key", min: 1, why: "Give the first dose before the LP if there will be any delay.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check charts.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug and fluid charts", a: "<b>Fluids at two-thirds; dexamethasone for a neonate; ceftriaxone with a calcium infusion in a newborn.</b>", k: "key", min: 1, why: "Full maintenance; no dexamethasone in neonates; ceftriaxone with calcium forms fatal precipitates.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Survivor follow-up", tier: 1, tat: 60, a: "<b>No hearing tests; two children later found deaf at school.</b>", k: "key", why: "Every survivor needs audiology within 4 weeks.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "When do you suspect meningitis in an infant?", sec: "glance",
        teach: "Infant: fever or low temperature, irritability, poor feeding, bulging fontanelle, seizures, high-pitched cry. Irritable when held and calmer left alone = meningism until proven otherwise. No stiff neck does not exclude it.",
        options: [
          { t: "Fever or low temperature with irritability when handled, poor feeding, bulging fontanelle, seizures or a high-pitched cry — even with a soft neck", ok: true, why: "Infant meningitis rarely looks like the textbook.", ref: "meningitis-child chapter" },
          { t: "Only if the neck is stiff", ok: false, harm: 25, pit: "delay", why: "This is how the infant was missed." },
          { t: "Only with a rash", ok: false, harm: 20, pit: "delay", why: "Most meningitis has no rash." },
          { t: "Only if over 2 years", ok: false, harm: 20, pit: "delay", why: "Infants are at highest risk." }
        ] },
      { type: "choose", tag: "First dose", q: "A 15 kg child with suspected meningitis; LP will take an hour.", sec: "glance",
        teach: "Give the first dose before the LP if there will be any delay. Ceftriaxone 100 mg/kg once daily (max 4 g) — 15 kg = 1.5 g. Dexamethasone over 3 months: 0.15 mg/kg (max 10 mg) 6-hourly for 4 days with the first dose — 2.25 mg. STG first-level: ampicillin 50 mg/kg 6-hourly + gentamicin 7.5 mg/kg daily, then refer.",
        options: [
          { t: "Ceftriaxone 1.5 g (100 mg/kg) and dexamethasone 2.25 mg (0.15 mg/kg) now, before the LP", ok: true, why: "Delay increases death and deafness.", ref: "WHO; NICE; meningitis-child chapter" },
          { t: "Wait for the LP before antibiotics", ok: false, harm: 25, pit: "delay", why: "Delay increases death and deafness." },
          { t: "Ceftriaxone 15 g", ok: false, harm: 25, pit: "drugs", why: "Tenfold the 1.5 g dose, and over the 4 g maximum." },
          { t: "LP in a child with shock or raised pressure first", ok: false, harm: 20, pit: "drugs", why: "Risks herniation or collapse." }
        ] },
      { type: "choose", tag: "Who not", multi: true, q: "Drug safety — select all.", sec: "pearls",
        teach: "Dexamethasone only over 3 months with bacterial meningitis — not in neonates or cerebral malaria. Ceftriaxone in a jaundiced newborn or with calcium infusions: kernicterus, fatal precipitates — cefotaxime. Under 3 months: cefotaxime + ampicillin (Listeria, GBS).",
        options: [
          { t: "No dexamethasone in neonates or suspected cerebral malaria", ok: true, why: "No benefit, and harm in cerebral malaria.", ref: "meningitis-child chapter" },
          { t: "Cefotaxime, not ceftriaxone, for jaundiced newborns or with calcium infusions", ok: true, why: "Ceftriaxone causes kernicterus and fatal calcium precipitates.", ref: "meningitis-child chapter" },
          { t: "Under 3 months: cefotaxime plus ampicillin", ok: true, why: "Covers Listeria and group B streptococcus.", ref: "meningitis-child chapter" },
          { t: "Dexamethasone for every child with fever and seizures", ok: false, harm: 20, pit: "drugs", why: "Only for bacterial meningitis over 3 months." }
        ] },
      { type: "choose", tag: "Fluids", q: "Fluid policy?", sec: "glance",
        teach: "Full maintenance — do not restrict routinely (lower brain perfusion). Correct shock first. Purpura and shock: shock first; defer LP. STG: notify DPHO/CMO when more than one similar case appears.",
        options: [
          { t: "Full maintenance fluids after correcting shock; no routine restriction", ok: true, why: "Restriction lowers brain perfusion.", ref: "meningitis-child chapter" },
          { t: "Two-thirds maintenance for all", ok: false, harm: 15, pit: "drugs", why: "Routine restriction harms brain perfusion." },
          { t: "No fluids until the LP is done", ok: false, harm: 20, pit: "delay", why: "Shock must be corrected first." },
          { t: "Ignore clusters of cases", ok: false, harm: 15, why: "Notify the DPHO when more than one similar case appears." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Discharge standard for survivors?", sec: "glance",
        teach: "Hearing test within 4 weeks; development and seizure follow-up (STG). Every survivor needs a hearing test.",
        options: [
          { t: "Audiology within 4 weeks for every survivor, with development and seizure follow-up", ok: true, why: "Early detection of deafness protects speech and schooling.", ref: "STG §12.1.2; NICE" },
          { t: "Hearing test only if parents notice a problem", ok: false, harm: 15, why: "Deafness was found only at school." },
          { t: "No follow-up after recovery", ok: false, harm: 15, why: "Misses deafness, seizures and delay." },
          { t: "Hearing test at 5 years", ok: false, harm: 15, why: "Too late for speech development." }
        ] }
    ],
    debrief: `<ul><li>Infants: fever/hypothermia, irritable when handled, poor feeding, bulging fontanelle — <b>no stiff neck needed</b>.</li>
      <li><b>First dose before the LP</b>: ceftriaxone 100 mg/kg (15 kg = 1.5 g) + dexamethasone 0.15 mg/kg (>3 months).</li>
      <li>No dexamethasone in neonates or cerebral malaria; <b>cefotaxime</b> in jaundiced newborns or with calcium; full maintenance fluids.</li>
      <li><b>Hearing test within 4 weeks</b> for every survivor.</li></ul>`
  });
})();
