/* Clinical Quest cases, set 296 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — zoonoses,
   preparedness and nutrition. A village anthrax cluster after a dead yak (doxycycline or ciprofloxacin 7–10 days,
   7-day prophylaxis for everyone who ate it, never incise the eschar, samples only to RCDC's BSL-3 lab, notify with
   livestock), a returning worker with fever from an Ebola area (isolate before examining, PPE with a trained observer,
   notify RCDC, test for malaria, 21-day contacts), a respiratory surge with steroids and antibiotics for everyone
   (SpO2 <90% = severe, dexamethasone 6 mg only if severe, no steroids for influenza, oseltamivir for severe), SAM
   deaths on the first nights (2-hourly F-75 day and night, warmth, ReSoMal not ORS, 15 mL/kg only for shock, no iron
   in week 1) and scrub typhus season (doxycycline on suspicion, look for the eschar, azithromycin in pregnancy, IV
   doxycycline + azithromycin when severe). Every finding, threshold and dose is taken from the named chapter. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Anthrax cluster ===================== */
  add({
    id: "hod-anthrax-dead-yak-pep-7d-bsl3", chapter: "anthrax", chapterTitle: "Anthrax — all ages",
    title: "A yak died and everyone ate it", teaser: "A herder comes in with a painless black ulcer on his forearm surrounded by swelling. A yak died suddenly in his village last week and its meat was shared among 15 people, including a 12 kg child. The lab wants to culture the swab in the hospital, and a surgeon offers to cut out the scab. You coordinate the response.", specialty: "Infectious diseases / Public health / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Trace the Dead Yak", diagnosis: "Cutaneous anthrax with a village exposure cluster",
    patient: "Herder, 45 (and 15 people who ate the meat)", setting: "District hospital and village",
    vitals: { Lesion: "black eschar, oedema", Fever: "none", Exposed: "15 including a 12 kg child", Lab: "BSL-2" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Exposed villagers can fall ill; lab staff risk infection; the animal source keeps exposing people." },
    objectives: [
      { t: "Treat the patient", stages: [3, 4] },
      { t: "Protect the exposed", stages: [5] },
      { t: "Lab safety and notification", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "eschar", t: "Incising the eschar or under-treating." },
      { id: "public", t: "Treating only the patient, or unsafe lab handling." }
    ],
    intro: "<p><b>A black eschar after a shared dead yak</b>; 15 people exposed.</p>",
    stages: [
      { type: "history", q: "History.", hint: "Each step takes about 1 minute.", items: [
        { t: "The animal and the exposure", a: "<b>Yak died suddenly; he skinned it; meat shared with 15 villagers who ate it cooked.</b>", k: "key", min: 1, why: "Sudden animal death with meat sharing is the classic anthrax story in Bhutan.", sec: "glance" },
        { t: "Fever, breathlessness, diarrhoea, headache", a: "<b>None.</b>", k: "key", min: 1, why: "Systemic features or meningitis change treatment to IV combination therapy.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lesion and extent of oedema", a: "<b>Painless 2 cm black eschar on the forearm with marked surrounding oedema; neck and chest clear.</b>", k: "key", min: 1, why: "Neck lesions with oedema spreading to the chest are systemic-category.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swab sent to RCDC (BSL-3) with notification", tier: 3, tat: 60, a: "<b>Sent under safe transport.</b>", k: "key", why: "Only RCDC has a BSL-3 laboratory; hospital labs are BSL-2.", sec: "glance" },
        { t: "Culture the swab in the hospital lab", tier: 2, tat: 60, a: "A technician is exposed.", k: "harm", harm: 10, why: "Testing in a BSL-2 lab risks laboratory-acquired infection.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Treat", q: "Treatment for his cutaneous anthrax without meningitis?", sec: "manage",
        teach: "Cutaneous anthrax without meningitis (CDC 2023): doxycycline 100 mg 12-hourly or ciprofloxacin 500 mg 12-hourly (first line); amoxicillin or penicillin only if penicillin-susceptible; 7–10 days. STG gives penicillin V or amoxicillin for 5 days, but up to 1 in 10 strains resist penicillin.",
        options: [
          { t: "Oral doxycycline 100 mg (or ciprofloxacin 500 mg) every 12 hours for 7–10 days", ok: true, why: "First-line drugs cover penicillin-resistant strains; 7–10 days prevents relapse.", ref: "CDC 2023; National zoonoses guideline 2025" },
          { t: "Penicillin V for 5 days", ok: false, harm: 15, pit: "eschar", why: "Up to 1 in 10 strains resist penicillin; 5 days risks relapse." },
          { t: "No antibiotic — it heals by itself", ok: false, harm: 20, pit: "eschar", why: "Untreated anthrax can become systemic." },
          { t: "Doxycycline 1,000 mg every 12 hours", ok: false, harm: 20, why: "That is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Eschar", q: "The surgeon offers to excise the eschar.", sec: "pearls",
        teach: "Incising or debriding the eschar spreads infection; it heals anyway with antibiotics and a dressing.",
        options: [
          { t: "Decline — antibiotics and a simple dressing; never incise or debride the eschar", ok: true, why: "Surgery spreads infection and is unnecessary.", ref: "anthrax chapter (pearls)" },
          { t: "Excise it to remove the bacteria", ok: false, harm: 20, pit: "eschar", why: "Incising spreads infection." },
          { t: "Drain the oedema with incisions", ok: false, harm: 20, pit: "eschar", why: "Incisions spread infection." },
          { t: "Apply a tourniquet above the lesion", ok: false, harm: 15, why: "Tourniquets do nothing for anthrax and harm the limb." }
        ] },
      { type: "choose", tag: "Exposed", q: "What about the 15 people who ate the meat, including a 12 kg child?", sec: "manage",
        teach: "Post-exposure prophylaxis: 7 days after skin or eating exposure (60 days if inhaled). Adults: doxycycline 100 mg 12-hourly or ciprofloxacin 500 mg 12-hourly. Children: ciprofloxacin 15 mg/kg 12-hourly (max 500 mg) — 12 kg child 180 mg 12-hourly for 7 days.",
        options: [
          { t: "7 days of prophylaxis for all 15: adults doxycycline 100 mg 12-hourly; the 12 kg child ciprofloxacin 180 mg 12-hourly", ok: true, why: "Everyone exposed is protected; 15 mg/kg × 12 kg = 180 mg.", ref: "CDC 2023; anthrax chapter" },
          { t: "Treat only the patient", ok: false, harm: 20, pit: "public", why: "Others ate the same meat and need prophylaxis." },
          { t: "60 days for everyone", ok: false, harm: 10, why: "60 days is for inhalational (aerosol) exposure; eating exposure needs 7 days." },
          { t: "Ciprofloxacin 1,800 mg for the child", ok: false, harm: 20, why: "That is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Lab", q: "The lab wants to culture the swab locally.", sec: "glance",
        teach: "Suspected samples must be handled under BSL-3 conditions: only RCDC has a BSL-3 laboratory; NRH and RRH labs are BSL-2.",
        options: [
          { t: "No — package safely and send to RCDC, the only BSL-3 lab", ok: true, why: "Local culture risks laboratory-acquired anthrax.", ref: "National zoonoses guideline 2025" },
          { t: "Culture locally for speed", ok: false, harm: 20, pit: "public", why: "A BSL-2 lab is unsafe for anthrax." },
          { t: "Don't test at all", ok: false, harm: 10, pit: "public", why: "Confirmation supports the public-health response." },
          { t: "Send by ordinary post", ok: false, harm: 15, pit: "public", why: "Specimens need safe, approved transport." }
        ] },
      { type: "choose", tag: "Notify", multi: true, q: "Public-health actions — select all.", sec: "glance",
        teach: "Anthrax is notifiable — tell the district health office and the livestock sector the same day. Trace the animal; protect everyone who ate or touched it. Systemic disease (bloody diarrhoea after a feast, neck lesion with chest oedema): admit, IV combination.",
        options: [
          { t: "Notify the district health office and the livestock sector the same day", ok: true, why: "One Health response traces the animal source.", ref: "anthrax chapter (Bhutan note)" },
          { t: "Trace everyone who ate or touched the yak", ok: true, why: "Treating only the patient leaves others at risk.", ref: "anthrax chapter (pearls)" },
          { t: "Warn villagers that anyone with fever, bloody diarrhoea or neck swelling must come at once for admission", ok: true, why: "Gastrointestinal or systemic anthrax needs IV combination therapy.", ref: "anthrax chapter (scenarios)" },
          { t: "Tell villagers to eat any remaining meat quickly", ok: false, harm: 20, pit: "public", why: "Remaining meat must be safely destroyed." }
        ] }
    ],
    debrief: `<ul><li>Cutaneous anthrax: <b>doxycycline 100 mg or ciprofloxacin 500 mg 12-hourly for 7–10 days</b> (penicillin only if susceptible).</li>
      <li><b>Never incise the eschar.</b></li>
      <li>PEP <b>7 days</b> after skin or eating exposure (60 if inhaled); child ciprofloxacin 15 mg/kg (12 kg → 180 mg).</li>
      <li>Samples only to <b>RCDC (BSL-3)</b>; notify DHO and livestock the same day; trace the animal.</li></ul>`
  });

  /* ===================== 2. VHF preparedness ===================== */
  add({
    id: "hod-vhf-uganda-worker-isolate-ppe-rcdc", chapter: "ebola-vhf", chapterTitle: "Ebola and viral haemorrhagic fever — preparedness and first response",
    title: "Fever 9 days after Uganda", teaser: "A 34-year-old engineer returned from an Ebola-affected area of Uganda 9 days ago and now has fever, vomiting and diarrhoea. He is sitting in the crowded emergency waiting room. Nobody knows where the PPE is kept or who has been trained to use it. You are the head of department on call.", specialty: "Infectious diseases / Emergency / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Isolate Before You Examine", diagnosis: "Suspected viral haemorrhagic fever (imported) — preparedness failure",
    patient: "Engineer, 34 (and a hospital)", setting: "Referral hospital emergency department",
    vitals: { Temp: "38.9 °C", Travel: "Uganda, 9 days ago", Symptoms: "vomiting, diarrhoea", PPE: "not located" }, start: 55, target: 42,
    decay: { grace: 37, every: 5, drop: 4, why: "Every minute in the waiting room exposes others; staff risk infection." },
    objectives: [
      { t: "Isolate and protect", stages: [3, 4] },
      { t: "Notify and test", stages: [5, 6] },
      { t: "Prepare the hospital", stages: [7] }
    ],
    pitfalls: [
      { id: "expose", t: "Examining or doing procedures before isolation and PPE." },
      { id: "malaria", t: "Forgetting malaria or delaying notification." }
    ],
    intro: "<p><b>Fever and diarrhoea 9 days after an Ebola area</b>, in a crowded waiting room.</p>",
    stages: [
      { type: "history", q: "Ask from a distance.", hint: "Each step takes about 1 minute.", items: [
        { t: "Travel, contacts, bats, funerals, timing", a: "<b>Worked near an outbreak district; visited a sick colleague who later died; left 9 days ago.</b>", k: "key", min: 1, why: "Travel and contact within 21 days define a suspected case.", sec: "glance" },
        { t: "Malaria prophylaxis and mosquito bites", a: "<b>No prophylaxis; many bites.</b>", k: "key", min: 1, why: "Malaria is commoner and treatable — always test.", sec: "pearls" }
      ] },
      { type: "exam", q: "Before examining.", hint: "Each step takes about 1 minute.", items: [
        { t: "Locate PPE and a trained observer", a: "<b>PPE found in stores; one nurse trained in donning and doffing.</b>", k: "key", min: 1, why: "Full PPE with a trained observer prevents staff infection.", sec: "manage" },
        { t: "Examine him in the waiting room now", a: "Staff and patients exposed.", k: "harm", harm: 15, min: 1, why: "Examining before isolating risks staff infection.", sec: "pearls" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Malaria RDT under PPE, and discuss Ebola PCR with public health", tier: 2, tat: 30, a: "<b>Malaria RDT negative; RT-PCR arranged with RCDC.</b>", k: "key", why: "Test for malaria too; Ebola testing is arranged with public health.", sec: "glance" }
      ] },
      { type: "choose", tag: "Isolate", q: "First action?", sec: "manage",
        teach: "Separate the patient in a single room with its own toilet or commode, door closed, minimum staff, a log of everyone entering. Full PPE with a trained observer; no invasive procedures unless essential.",
        options: [
          { t: "Move him to a single room with its own toilet, door closed, minimal staff and a log of everyone entering", ok: true, why: "Isolation stops exposure of patients and staff.", ref: "WHO; ebola-vhf chapter" },
          { t: "Examine him thoroughly in the waiting room first", ok: false, harm: 20, pit: "expose", why: "Isolate and protect before examining." },
          { t: "Send him home to rest", ok: false, harm: 25, pit: "expose", why: "A suspected case must be isolated." },
          { t: "Put him on the general medical ward", ok: false, harm: 20, pit: "expose", why: "That exposes other patients." }
        ] },
      { type: "choose", tag: "Procedures", q: "A junior wants to insert a central line and take many blood tests.", sec: "manage",
        teach: "No invasive procedures unless essential. Supportive care: oral or IV fluids, electrolytes, treat shock, analgesia, antiemetic.",
        options: [
          { t: "Only essential procedures, by trained staff in full PPE; oral or peripheral IV fluids and minimal sampling", ok: true, why: "Each procedure is an exposure risk.", ref: "WHO; ebola-vhf chapter" },
          { t: "Full set of non-urgent tests now", ok: false, harm: 15, pit: "expose", why: "Unnecessary sampling adds exposure." },
          { t: "Central line without PPE because it is quick", ok: false, harm: 25, pit: "expose", why: "Body-fluid exposure is how staff are infected." },
          { t: "Withhold all fluids", ok: false, harm: 20, why: "Supportive fluids are the main treatment." }
        ] },
      { type: "choose", tag: "Notify", q: "When do you notify RCDC?", sec: "glance",
        teach: "Notify RCDC at once; begin contact listing (follow contacts 21 days). Bhutan has had no cases — the job is recognition, isolation and notification.",
        options: [
          { t: "Immediately, and start listing contacts to follow for 21 days", ok: true, why: "Rapid notification triggers testing and public-health response.", ref: "STG 2024; WHO" },
          { t: "After the PCR result", ok: false, harm: 20, pit: "malaria", why: "Notification is on suspicion." },
          { t: "Only if he dies", ok: false, harm: 25, pit: "malaria", why: "Late notification allows spread." },
          { t: "Tell the media first", ok: false, harm: 15, why: "Notify the health authorities; communication is coordinated." }
        ] },
      { type: "choose", tag: "Treatment", q: "If Zaire Ebola is confirmed, what specific treatment exists?", sec: "manage",
        teach: "Intensive supportive care. Confirmed Zaire Ebola: mAb114 50 mg/kg or REGN-EB3 150 mg/kg single IV dose, via WHO (not available in Bhutan). Not remdesivir, not ZMapp.",
        options: [
          { t: "Intensive supportive care, with monoclonal antibodies (mAb114 or REGN-EB3) obtained through WHO", ok: true, why: "These reduce mortality; WHO supplies them in outbreaks.", ref: "WHO 2022 Ebola therapeutics" },
          { t: "Remdesivir", ok: false, harm: 15, why: "WHO does not recommend remdesivir for Ebola." },
          { t: "ZMapp", ok: false, harm: 15, why: "ZMapp is not recommended." },
          { t: "Nothing can be done", ok: false, harm: 15, why: "Supportive care and antibodies improve survival." }
        ] },
      { type: "choose", tag: "Prepare", multi: true, q: "Hospital preparedness — select all.", sec: "glance",
        teach: "Each hospital should know its isolation room, PPE stock, the person trained to put on and take off PPE, and the RCDC notification route. Unsafe removal of PPE causes self-contamination — use a trained observer.",
        options: [
          { t: "A designated isolation room and known PPE stock", ok: true, why: "Time was lost finding PPE today.", ref: "ebola-vhf chapter (Bhutan note)" },
          { t: "Several staff trained in PPE donning and doffing with a trained observer", ok: true, why: "Doffing errors cause self-contamination.", ref: "WHO" },
          { t: "Triage questions about travel and contacts at the front door", ok: true, why: "Early identification prevents waiting-room exposure.", ref: "ebola-vhf chapter" },
          { t: "Keep PPE locked away so it isn't wasted", ok: false, harm: 15, pit: "expose", why: "PPE must be accessible in an emergency." }
        ] }
    ],
    debrief: `<ul><li>Suspect VHF: fever or bleeding + travel/contact <b>within 21 days</b>.</li>
      <li><b>Isolate before examining</b>: single room, own toilet, minimal staff, log; full PPE with a trained observer.</li>
      <li><b>Notify RCDC immediately</b>; contacts 21 days; <b>always test for malaria</b>.</li>
      <li>Supportive care; confirmed Zaire Ebola: mAb114 or REGN-EB3 via WHO. Prepare rooms, PPE and trained staff.</li></ul>`
  });

  /* ===================== 3. Respiratory surge ===================== */
  add({
    id: "hod-resp-surge-dex-only-severe-no-flu-steroids", chapter: "covid-19", chapterTitle: "COVID-19 and influenza — all ages",
    title: "Dexamethasone and antibiotics for everyone", teaser: "Winter brings a surge of COVID-19 and influenza. Your audit finds dexamethasone given to most patients including those with normal oxygen, antibiotics for nearly all, hydrocortisone for influenza pneumonia, and healthy young adults given oseltamivir on request. Several wards have no pulse oximeter.", specialty: "Medicine / Leadership", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Steroids Only When Severe", diagnosis: "Inappropriate steroid, antiviral and antibiotic use in a respiratory surge",
    patient: "A hospital in a respiratory surge", setting: "Regional referral hospital",
    vitals: { "Steroids if SpO2 normal": "common", Antibiotics: "nearly all", "Steroids in influenza": "yes", Oximeters: "missing on wards" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Unneeded steroids and antibiotics harm patients; missed hypoxia kills." },
    objectives: [
      { t: "Classify severity", stages: [3] },
      { t: "Right treatment", stages: [4, 5, 6] },
      { t: "Ward standards", stages: [7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Steroids for non-severe COVID-19 or for influenza." },
      { id: "abx", t: "Antibiotics or antivirals without indication." }
    ],
    intro: "<p><b>A respiratory surge</b> with steroids and antibiotics for nearly everyone.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Who received dexamethasone?", a: "<b>Most COVID-19 admissions, including many with SpO₂ 96–98% on air.</b>", k: "key", min: 1, why: "Steroids harm non-severe COVID-19.", sec: "pearls" },
        { t: "Influenza management", a: "<b>Hydrocortisone for influenza pneumonia; oseltamivir for healthy adults asking for 'Tamiflu'.</b>", k: "key", min: 1, why: "WHO advises against steroids in influenza and against oseltamivir for non-severe illness.", sec: "manage" }
      ] },
      { type: "exam", q: "Walk the wards.", hint: "Each step takes about 1 minute.", items: [
        { t: "Oximetry", a: "<b>Two wards without pulse oximeters; SpO₂ not recorded for many patients.</b>", k: "key", min: 1, why: "Not checking SpO₂ misses silent hypoxia.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Bacterial co-infection evidence", tier: 2, tat: 60, a: "<b>Few positive cultures; CXR consolidation in a minority.</b>", k: "key", why: "Antibiotics are only for bacterial evidence.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Severity", q: "What defines severe illness?", sec: "glance",
        teach: "Severe = SpO₂ under 90% on air, signs of pneumonia, or severe respiratory distress (RR over 30 in adults). Critical = ARDS, sepsis, shock or need for ventilation.",
        options: [
          { t: "SpO₂ under 90% on air, signs of pneumonia or severe distress (adult RR over 30)", ok: true, why: "Severity guides steroids, antivirals and admission.", ref: "WHO 2024" },
          { t: "Any positive test", ok: false, harm: 15, pit: "steroid", why: "A positive test says nothing about severity." },
          { t: "Fever above 38 °C", ok: false, harm: 10, why: "Fever alone does not define severe illness." },
          { t: "Age over 40", ok: false, harm: 10, why: "Age is a risk factor, not a severity criterion." }
        ] },
      { type: "choose", tag: "COVID steroid", q: "Who gets dexamethasone for COVID-19?", sec: "manage",
        teach: "COVID-19: steroids only for severe or critical illness — dexamethasone 6 mg once daily oral or IV for up to 10 days. No corticosteroids for non-severe illness.",
        options: [
          { t: "Only severe or critical COVID-19: dexamethasone 6 mg daily for up to 10 days", ok: true, why: "Dexamethasone helps in severe disease but harms non-severe.", ref: "WHO 2024; RECOVERY" },
          { t: "Everyone admitted with COVID-19", ok: false, harm: 20, pit: "steroid", why: "Steroids harm patients with normal oxygen." },
          { t: "Dexamethasone 60 mg daily", ok: false, harm: 20, pit: "steroid", why: "That is tenfold the 6 mg dexamethasone dose." },
          { t: "Never — steroids don't help COVID-19", ok: false, harm: 15, why: "They reduce deaths in severe disease." }
        ] },
      { type: "choose", tag: "Influenza", q: "Hospitalised influenza with hypoxia — and an 18 kg child?", sec: "manage",
        teach: "Severe influenza: oseltamivir; no corticosteroids, macrolides (without bacterial infection) or plasma. Oseltamivir 5 days: ≥13 years 75 mg twice daily; 15.1–23 kg 45 mg twice daily. Non-severe low-risk: no oseltamivir (strong).",
        options: [
          { t: "Oseltamivir and supportive care, no steroids; for the 18 kg child, oseltamivir 45 mg twice daily for 5 days", ok: true, why: "Oseltamivir is for severe illness; steroids are not recommended in influenza.", ref: "WHO 2024 influenza guideline" },
          { t: "Hydrocortisone for influenza pneumonia", ok: false, harm: 20, pit: "steroid", why: "WHO advises against steroids in influenza." },
          { t: "Oseltamivir for every healthy adult who asks", ok: false, harm: 10, pit: "abx", why: "Not recommended for non-severe, low-risk influenza." },
          { t: "Oseltamivir 450 mg twice daily for the child", ok: false, harm: 20, why: "That is tenfold the 45 mg oseltamivir dose." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Antibiotic policy?", sec: "glance",
        teach: "No antibiotics for non-severe influenza with low probability of bacterial infection (strong WHO). Antibiotics 'just in case' cause resistance — only with bacterial evidence.",
        options: [
          { t: "Antibiotics only with evidence of bacterial infection", ok: true, why: "Routine antibiotics give no benefit and breed resistance.", ref: "WHO 2024" },
          { t: "Antibiotics for every respiratory admission", ok: false, harm: 15, pit: "abx", why: "This is the overuse found in the audit." },
          { t: "Azithromycin for everyone as an anti-inflammatory", ok: false, harm: 15, pit: "abx", why: "Macrolides are not recommended without bacterial infection." },
          { t: "No antibiotics even with clear bacterial pneumonia", ok: false, harm: 15, why: "Bacterial co-infection needs treatment." }
        ] },
      { type: "choose", tag: "Standards", multi: true, q: "Ward standards — select all.", sec: "glance",
        teach: "Oximetry every visit. Isolation, masks, cough and hand hygiene. WHO antivirals are not on the NEML 2025 — check pharmacy or programme stock. Report clusters of severe respiratory illness and suspected avian influenza.",
        options: [
          { t: "A pulse oximeter on every ward and SpO₂ at every review", ok: true, why: "Silent hypoxia is missed without oximetry.", ref: "covid-19 chapter (pearls)" },
          { t: "Isolation, masks, cough and hand hygiene", ok: true, why: "These limit hospital spread.", ref: "STG 2024" },
          { t: "Report clusters of severe respiratory illness and any suspected avian influenza", ok: true, why: "Surveillance detects new threats.", ref: "covid-19 chapter (Bhutan note)" },
          { t: "Promise antivirals to everyone", ok: false, harm: 10, pit: "abx", why: "Antivirals are not on the NEML and only some patients benefit." }
        ] }
    ],
    debrief: `<ul><li><b>Severe</b> = SpO₂ <90% on air, pneumonia signs, or adult RR >30.</li>
      <li>COVID-19: <b>dexamethasone 6 mg daily up to 10 days only if severe/critical</b>; none if non-severe.</li>
      <li>Influenza: <b>no steroids</b>; oseltamivir for severe (18 kg child 45 mg BD × 5 d); not for non-severe low risk.</li>
      <li>Antibiotics only with bacterial evidence; oximetry everywhere; report clusters.</li></ul>`
  });

  /* ===================== 4. SAM deaths ===================== */
  add({
    id: "hod-sam-night-deaths-f75-2hourly-resomal", chapter: "sam-child", chapterTitle: "Severe Acute Malnutrition — Children",
    title: "They died on the second night", teaser: "Three children with severe acute malnutrition died in your ward this year, all on the first or second night. Audit shows feeds given only during the day, children cold by morning, standard ORS and IV fluid boluses for dehydration, and iron syrup started on day 1. You must change the ward's practice.", specialty: "Paediatrics / Nutrition / Leadership", hue: 40, level: 3, diff: 5, band: 7,
    badge: "Warm, Fed, Every Two Hours", diagnosis: "Preventable SAM deaths (hypoglycaemia, hypothermia, fluid overload)",
    patient: "A paediatric ward's SAM care (e.g. a 6 kg child)", setting: "District hospital paediatric ward",
    vitals: { Deaths: "3, first nights", "Night feeds": "none", Fluids: "ORS and IV boluses", Iron: "day 1" }, start: 55, target: 42,
    decay: { grace: 37, every: 5, drop: 4, why: "Children with SAM die of hypoglycaemia, hypothermia and overload in the first days." },
    objectives: [
      { t: "The first nights", stages: [3, 4] },
      { t: "Fluids and infection", stages: [5, 6] },
      { t: "Micronutrients and follow-up", stages: [7] }
    ],
    pitfalls: [
      { id: "fluids", t: "Standard ORS or IV boluses causing overload." },
      { id: "night", t: "No night feeds or warmth." }
    ],
    intro: "<p><b>SAM deaths on the first nights</b>: no night feeds, cold children, ORS and IV boluses, early iron.</p>",
    stages: [
      { type: "history", q: "Review the deaths.", hint: "Each step takes about 1 minute.", items: [
        { t: "Feeding and temperature charts", a: "<b>Feeds 8 am to 8 pm only; temperatures 34–35 °C at dawn; glucose not checked at night.</b>", k: "key", min: 1, why: "Hypoglycaemia and hypothermia come at night.", sec: "pearls" },
        { t: "Fluids given", a: "<b>Standard ORS and 20 mL/kg IV boluses for dehydration; one child became breathless with a big liver.</b>", k: "key", min: 1, why: "Standard ORS and boluses cause sodium and fluid overload in SAM.", sec: "pearls" }
      ] },
      { type: "exam", q: "Walk the ward.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stock and environment", a: "<b>No ReSoMal or F-75; cold room at night; iron syrup on every chart.</b>", k: "key", min: 1, why: "Correct feeds, warmth and no early iron are standards.", sec: "manage" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Time of death", tier: 1, tat: 30, a: "<b>All three between midnight and 6 am on day 1–2.</b>", k: "key", why: "Night deaths point to hypoglycaemia and hypothermia.", sec: "glance" }
      ] },
      { type: "choose", tag: "Feeding", q: "How should a 6 kg child be fed in stabilisation?", sec: "manage",
        teach: "Feed 2-hourly day and night from the start. F-75 130 mL/kg/day (100 if severe oedema). 6 kg × 130 = 780 mL/day ≈ 65 mL every 2 hours (12 feeds).",
        options: [
          { t: "F-75 about 65 mL every 2 hours, day and night (130 mL/kg/day)", ok: true, why: "Frequent feeds prevent night-time hypoglycaemia.", ref: "WHO ten steps; sam-child chapter" },
          { t: "Three large meals a day", ok: false, harm: 20, pit: "night", why: "Long gaps cause hypoglycaemia." },
          { t: "F-100 high-calorie feeds from day 1", ok: false, harm: 20, why: "High-calorie feeds too early cause refeeding syndrome." },
          { t: "Daytime feeds only so the child can sleep", ok: false, harm: 20, pit: "night", why: "This is what caused the night deaths." }
        ] },
      { type: "choose", tag: "Warmth", q: "Preventing hypothermia and hypoglycaemia?", sec: "manage",
        teach: "Hypothermia: skin-to-skin, blankets, warm room. Hypoglycaemia: 50 mL of 10% dextrose or sucrose orally/NG; IV 5 mL/kg 10% dextrose if unconscious.",
        options: [
          { t: "Skin-to-skin with the mother, blankets, a warm room at night, and 50 mL 10% dextrose or sugar solution for low glucose", ok: true, why: "Warmth and glucose treat the two main night killers.", ref: "WHO ten steps" },
          { t: "Cold sponging to keep them comfortable", ok: false, harm: 20, pit: "night", why: "Cooling worsens hypothermia." },
          { t: "IV 50% dextrose 5 mL/kg", ok: false, harm: 20, why: "10% dextrose is used; 50% is too concentrated." },
          { t: "Check glucose weekly", ok: false, harm: 15, pit: "night", why: "Hypoglycaemia must be watched closely in the first days." }
        ] },
      { type: "choose", tag: "Fluids", q: "Dehydration and shock in SAM?", sec: "manage",
        teach: "ReSoMal (not standard ORS): 5 mL/kg every 30 minutes for 2 hours, then 5–10 mL/kg/hour up to 10 hours. IV only for shock: 15 mL/kg over 1 hour (6 kg = 90 mL); stop if breathing faster or liver bigger.",
        options: [
          { t: "ReSoMal orally for dehydration; IV only for shock — 15 mL/kg (90 mL for 6 kg) over 1 hour, watching breathing and liver", ok: true, why: "SAM children tolerate sodium and fluid poorly.", ref: "WHO ten steps" },
          { t: "Standard ORS freely", ok: false, harm: 20, pit: "fluids", why: "Standard ORS causes sodium overload and heart failure." },
          { t: "20 mL/kg IV boluses repeated", ok: false, harm: 25, pit: "fluids", why: "Rapid boluses cause fatal overload in SAM." },
          { t: "No fluids even in shock", ok: false, harm: 20, pit: "fluids", why: "Shock needs the cautious 15 mL/kg bolus." }
        ] },
      { type: "choose", tag: "Infection", q: "Antibiotics for a complicated case (6 kg)?", sec: "manage",
        teach: "Antibiotics for all. Complicated: ampicillin 50 mg/kg 6-hourly for 2 days, then amoxicillin 15 mg/kg 8-hourly for 5 days, plus gentamicin 7.5 mg/kg once daily for 7 days. 6 kg: ampicillin 300 mg, gentamicin 45 mg.",
        options: [
          { t: "Ampicillin 300 mg 6-hourly then amoxicillin, plus gentamicin 45 mg once daily for 7 days", ok: true, why: "SAM hides infection; every child gets antibiotics.", ref: "WHO ten steps" },
          { t: "Antibiotics only if febrile", ok: false, harm: 20, why: "Fever is often absent in SAM; all get antibiotics." },
          { t: "Gentamicin 450 mg", ok: false, harm: 25, why: "That is tenfold the 45 mg gentamicin dose." },
          { t: "No antibiotics until cultures return", ok: false, harm: 20, why: "Infection kills before cultures return." }
        ] },
      { type: "choose", tag: "Iron", multi: true, q: "Micronutrients and catch-up — select all.", sec: "manage",
        teach: "No iron in stabilisation (worsens infection) — iron only once gaining weight. Folic acid, zinc, copper; vitamin A only with eye signs, measles or no dose in the past month. Catch-up: F-100 or RUTF, aim >10 g/kg/day. Not gaining after 2 weeks: check feeding, TB, UTI, HIV.",
        options: [
          { t: "Stop iron until the child is gaining weight", ok: true, why: "Early iron worsens infection.", ref: "WHO ten steps" },
          { t: "F-100 or RUTF for catch-up growth, aiming for over 10 g/kg/day", ok: true, why: "Rehabilitation needs energy-dense feeds.", ref: "WHO ten steps" },
          { t: "If not gaining after 2 weeks, look for TB, UTI or HIV and check feeding", ok: true, why: "Hidden infection is the commonest cause of failure.", ref: "sam-child chapter" },
          { t: "Iron syrup from day 1 to fix anaemia fast", ok: false, harm: 15, why: "This is the error found in the audit." }
        ] }
    ],
    debrief: `<ul><li>Feed <b>F-75 2-hourly day and night</b> (130 mL/kg/day; 6 kg → ~65 mL); warmth; glucose.</li>
      <li><b>ReSoMal, not ORS</b>; IV only for shock: <b>15 mL/kg over 1 h</b>, watch breathing and liver.</li>
      <li>Antibiotics for all (complicated: ampicillin + gentamicin 7.5 mg/kg).</li>
      <li><b>No iron in week 1</b>; F-100/RUTF >10 g/kg/day; not gaining → TB, UTI, HIV.</li></ul>`
  });

  /* ===================== 5. Scrub season ===================== */
  add({
    id: "hod-scrub-season-protocol-doxy-eschar-azithro", chapter: "scrub-adult", chapterTitle: "Scrub Typhus & Rickettsial Fevers — Adults",
    title: "Fever on ceftriaxone in August", teaser: "In August, your medical ward has eight adults with prolonged fever on ceftriaxone, getting worse. Nobody has looked for an eschar, doctors wait for test results before treating, a pregnant woman was given doxycycline, and BHUs refer every fever without starting treatment. You write the season protocol.", specialty: "Medicine / Infectious diseases / Leadership", hue: 100, level: 3, diff: 5, band: 7,
    badge: "Doxycycline on Suspicion", diagnosis: "Missed and delayed scrub typhus treatment across a district",
    patient: "A district's acute fever pathway", setting: "District hospital and BHUs",
    vitals: { "Fevers on ceftriaxone": "8", "Eschar searched": "rarely", "Doxycycline in pregnancy": "1", "BHU treatment": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Delay is the main risk factor for complications; beta-lactams don't treat scrub typhus." },
    objectives: [
      { t: "Recognise", stages: [3] },
      { t: "Treat correctly", stages: [4, 5, 6] },
      { t: "The district protocol", stages: [7] }
    ],
    pitfalls: [
      { id: "betalac", t: "Beta-lactams only or waiting for tests." },
      { id: "preg", t: "Doxycycline in pregnancy or rifampicin without excluding TB." }
    ],
    intro: "<p><b>Monsoon fevers on ceftriaxone</b>, no eschar search, treatment delayed for tests.</p>",
    stages: [
      { type: "history", q: "Review the cases.", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposure and duration", a: "<b>Fever 6–10 days; farmers and cardamom pickers; all on ceftriaxone without improvement.</b>", k: "key", min: 1, why: "Fever not responding to beta-lactams in the monsoon suggests scrub typhus.", sec: "pearls" }
      ] },
      { type: "exam", q: "Examine with them.", hint: "Each step takes about 1 minute.", items: [
        { t: "Full skin examination", a: "<b>Eschars found in the armpit, groin and under the breast in 5 of 8.</b>", k: "key", min: 1, why: "Undress the patient and look — eschars hide in skin folds.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "RDTs for scrub typhus, dengue, malaria and leptospirosis", tier: 2, tat: 60, a: "<b>Scrub RDT positive in 6; one dengue co-infection.</b>", k: "key", why: "Test for co-infections common in the south.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Suspect", q: "When should staff suspect scrub typhus?", sec: "glance",
        teach: "Fever 5 days or more (any duration with an eschar), headache, myalgia, lymph nodes, rash; farming, cardamom, grass; June to November. Eschar present in only 10–86%.",
        options: [
          { t: "Fever of 5 days or more (or any fever with an eschar) in a farmer or cardamom picker, June to November — look for the eschar", ok: true, why: "These features identify likely scrub typhus.", ref: "National zoonoses guideline 2025" },
          { t: "Only when an eschar is found", ok: false, harm: 15, pit: "betalac", why: "Eschars are absent in many cases." },
          { t: "Only after ceftriaxone fails for 2 weeks", ok: false, harm: 20, pit: "betalac", why: "Delay causes complications." },
          { t: "Only in children", ok: false, harm: 10, why: "Adults are commonly affected." }
        ] },
      { type: "choose", tag: "Treat", q: "First-line treatment for mild to moderate disease?", sec: "manage",
        teach: "Doxycycline 100 mg twice daily for 7–10 days, at least 3 days after fever settles (STG 7 days); with water, upright, not at bedtime. Alternative: azithromycin 500 mg daily for 7 days. Treat clinically — waiting for tests is the main risk. Fever settles within ~48 h.",
        options: [
          { t: "Doxycycline 100 mg twice daily for 7–10 days, started on suspicion", ok: true, why: "Doxycycline cures scrub typhus; delay causes complications.", ref: "National zoonoses guideline 2025; STG §8.1.3" },
          { t: "Continue ceftriaxone", ok: false, harm: 20, pit: "betalac", why: "Beta-lactams don't treat scrub typhus." },
          { t: "Wait for ELISA confirmation", ok: false, harm: 20, pit: "betalac", why: "Waiting for tests is the main risk factor for complications." },
          { t: "Doxycycline 1,000 mg twice daily", ok: false, harm: 20, why: "That is tenfold the 100 mg doxycycline dose." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "The pregnant woman with scrub typhus?", sec: "manage",
        teach: "Pregnancy: azithromycin 500 mg once daily for 7 days (IV if severe); involve obstetrics (miscarriage, preterm birth). Doxycycline in pregnancy has fetal tooth and bone effects.",
        options: [
          { t: "Azithromycin 500 mg once daily for 7 days and involve obstetrics", ok: true, why: "Azithromycin is the safe choice in pregnancy.", ref: "National zoonoses guideline 2025" },
          { t: "Doxycycline as usual", ok: false, harm: 20, pit: "preg", why: "Doxycycline is avoided in pregnancy." },
          { t: "No treatment until delivery", ok: false, harm: 25, why: "Untreated scrub typhus risks miscarriage and maternal death." },
          { t: "Chloramphenicol as first choice", ok: false, harm: 15, why: "Chloramphenicol has marrow toxicity; azithromycin is first choice." }
        ] },
      { type: "choose", tag: "Severe", q: "Severe scrub typhus (hypoxia, AKI)?", sec: "manage",
        teach: "Severe: admit; IV doxycycline 200 mg twice daily on day 1, then 100–200 mg twice daily, plus IV azithromycin 500 mg once daily for 7–10 days (INTREST). If IV doxycycline is unavailable, oral doxycycline crushed via NG with IV azithromycin. Conservative fluids. Rifampicin only after excluding TB.",
        options: [
          { t: "IV doxycycline plus IV azithromycin (or crushed oral doxycycline by NG if IV unavailable), with organ support and conservative fluids", ok: true, why: "Combination therapy improved outcomes in severe disease (INTREST).", ref: "INTREST trial; National zoonoses guideline 2025" },
          { t: "Add more ceftriaxone", ok: false, harm: 20, pit: "betalac", why: "Beta-lactams do not treat scrub typhus." },
          { t: "Rifampicin alone without checking for TB", ok: false, harm: 15, pit: "preg", why: "Rifampicin monotherapy risks TB resistance." },
          { t: "Large IV fluid boluses for leaky lungs", ok: false, harm: 15, why: "Conservative fluids are advised." }
        ] },
      { type: "choose", tag: "Protocol", multi: true, q: "District season protocol — select all.", sec: "manage",
        teach: "BHU or PHC: fever over 5 days or eschar in season — doxycycline (listed to PHC) on suspicion; refer severe features. District hospital: RDT, CBC, LFT, RFT; IV doxycycline and azithromycin for severe. Test for co-infections. Separate doxycycline from antacids, iron, calcium by 2–3 hours.",
        options: [
          { t: "BHUs start doxycycline on suspicion and refer only severe cases", ok: true, why: "Early treatment at the BHU prevents complications.", ref: "National zoonoses guideline 2025" },
          { t: "Full skin examination for an eschar in every monsoon fever", ok: true, why: "Finding the eschar clinches the diagnosis.", ref: "scrub-adult chapter (pearls)" },
          { t: "Test for dengue, malaria and leptospirosis co-infection in the south", ok: true, why: "Overlapping exposures cause co-infections.", ref: "scrub-adult chapter (scenarios)" },
          { t: "BHUs refer every fever without treatment", ok: false, harm: 15, pit: "betalac", why: "Treatment delay is the main risk." }
        ] }
    ],
    debrief: `<ul><li>Suspect: <b>fever ≥5 days</b> (any with eschar), farming/cardamom/grass, June–November; <b>undress and look for the eschar</b>.</li>
      <li><b>Doxycycline 100 mg BD × 7–10 days on suspicion</b> (azithromycin 500 mg × 7 d alternative); fever settles in ~48 h.</li>
      <li>Pregnancy: <b>azithromycin</b>. Severe: <b>IV doxycycline + azithromycin</b> (INTREST); conservative fluids.</li>
      <li>BHUs treat on suspicion; test co-infections; no beta-lactams alone; no rifampicin without excluding TB.</li></ul>`
  });
})();
