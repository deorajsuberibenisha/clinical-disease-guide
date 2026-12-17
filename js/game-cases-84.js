/* Clinical Quest cases, set 84 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   strongyloides hyperinfection, rubella in pregnancy, chikungunya, foodborne botulism, cannula phlebitis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Strongyloides hyperinfection ===================== */
  add({
    id: "strongyloides-steroid-farmer", chapter: "strongyloidiasis", chapterTitle: "Strongyloidiasis",
    title: "The worm that waited for the steroids", teaser: "A 58-year-old rice farmer on weeks of prednisolone for his lungs now has fever, diarrhoea, haemoptysis and E. coli in his blood. A lifelong worm has woken up.", specialty: "Infectious disease", hue: 110, level: 3, diff: 3, band: 3,
    badge: "Screen Before Steroids", diagnosis: "Strongyloides hyperinfection syndrome with gram-negative sepsis",
    patient: "Man, 58, rice farmer, 50 kg", setting: "District hospital medical ward, Sarpang",
    vitals: { T: "38.9 °C", HR: "122", BP: "92/58", RR: "28", SpO2: "90%" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise hyperinfection after steroids", stages: [3] },
      { t: "Treat the worm and the sepsis together", stages: [4] },
      { t: "Prevent it next time", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "more-steroid", t: "Increasing steroids for the wheeze." },
      { id: "dose-error", t: "Ivermectin dose errors." },
      { id: "no-eos", t: "Excluding it because eosinophils are normal." }
    ],
    intro: "<p>A 58-year-old <b>rice farmer</b> has been on <b>prednisolone for 6 weeks</b> for a lung condition. Now he has <b>fever, severe diarrhoea, cough with blood</b> and is breathless. His blood culture grows <b>E. coli</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Steroids and other immunosuppressants", a: "<b>Prednisolone 40 mg daily for 6 weeks.</b>", k: "key", why: "Steroids trigger hyperinfection, with mortality approaching 90%.", sec: "patho" },
        { t: "Soil exposure", a: "<b>Barefoot in paddy fields all his life.</b>", k: "key", why: "Larvae in soil penetrate bare skin; infection lasts decades by autoinfection.", sec: "overview" },
        { t: "Itchy moving rash", a: "Years of itchy wavy lines on his buttocks.", k: "ok", why: "Larva currens on the buttocks and thighs is a clue.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest", a: "<b>Wheeze and crackles both sides.</b>", k: "key", why: "Larvae migrating through the lungs cause cough, wheeze and haemoptysis.", sec: "presentation" },
        { t: "Abdomen", a: "Distended, quiet bowel sounds.", k: "ok", why: "Ileus occurs in hyperinfection.", sec: "presentation" },
        { t: "Neck", a: "No stiffness.", k: "ok", why: "Gram-negative meningitis can complicate hyperinfection.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool microscopy", tier: 2, tat: 60, a: "<b>Many Strongyloides larvae.</b>", k: "key", why: "Huge numbers of larvae in hyperinfection; in chronic infection one stool is only ~25% sensitive.", sec: "invest" },
        { t: "Sputum microscopy", tier: 2, tat: 60, a: "<b>Larvae seen.</b>", k: "key", why: "Larvae in sputum mean hyperinfection.", sec: "invest" },
        { t: "FBC", tier: 2, tat: 60, a: "WBC 16,000; eosinophils normal.", k: "ok", why: "Eosinophilia is often absent in hyperinfection.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "What is happening?", sec: "patho",
        teach: "Strongyloides can multiply inside the body (autoinfection). Steroids, HTLV-1, transplant or cancer cause hyperinfection: larvae flood the gut and lungs and carry gut bacteria into the blood, causing gram-negative sepsis and meningitis. Eosinophilia is often absent.",
        options: [
          { t: "Strongyloides hyperinfection triggered by steroids, with gram-negative sepsis", ok: true, why: "Steroids, soil exposure, larvae in stool and sputum, and E. coli sepsis fit hyperinfection.", ref: "CDC; Merck: Strongyloidiasis" },
          { t: "Steroid-responsive asthma flare — increase prednisolone", ok: false, harm: 40, pit: "more-steroid", why: "More steroid fuels the hyperinfection and can be fatal." },
          { t: "Not strongyloides — eosinophils are normal", ok: false, harm: 30, pit: "no-eos", why: "Eosinophilia is often absent in hyperinfection." },
          { t: "Simple E. coli urinary sepsis", ok: false, harm: 20, why: "Larvae in stool and sputum show the source is the worm." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment? (50 kg)", sec: "manage", heal: 15,
        teach: "Hyperinfection: ivermectin 200 µg/kg daily until stool and sputum are negative for 2 weeks; reduce immunosuppression if possible; treat gram-negative sepsis. 200 µg × 50 kg = 10,000 µg = 10 mg daily. Ivermectin is not on the NEML — procure specially; albendazole is a less effective alternative.",
        options: [
          { t: "Ivermectin 200 µg/kg = 10 mg daily until stool and sputum negative for 2 weeks; taper steroids; IV antibiotics for gram-negative sepsis", ok: true, why: "Treats the worm, removes the trigger and covers the bacteria the larvae carried.", ref: "CDC; Merck" },
          { t: "Ivermectin 100 mg daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: 200 µg/kg × 50 kg = 10 mg." },
          { t: "Single dose of albendazole 400 mg", ok: false, harm: 30, why: "A single dose is far too little for hyperinfection; albendazole is also less effective." },
          { t: "Antibiotics only", ok: false, harm: 35, why: "Without ivermectin the larvae keep seeding bacteria." }
        ] },
      { type: "choose", tag: "Follow-up", q: "He survives. When can treatment stop?", sec: "manage",
        teach: "Continue ivermectin until stool and sputum are negative for 2 weeks; repeat stool 2–4 weeks after treatment.",
        options: [
          { t: "When stool and sputum have been negative for 2 weeks; repeat stool 2–4 weeks after", ok: true, why: "Larvae can persist; treatment continues until clearance is proven.", ref: "Merck; CDC" },
          { t: "After 2 days, as for chronic infection", ok: false, harm: 25, why: "The 1–2 day course is for chronic infection, not hyperinfection." },
          { t: "When the fever settles", ok: false, harm: 20, why: "Fever settling does not prove larval clearance." },
          { t: "Never stop — lifelong ivermectin", ok: false, harm: 10, why: "Treatment stops once clearance is shown." }
        ] },
      { type: "choose", tag: "Prevent", q: "What should have happened before his steroids?", sec: "manage",
        teach: "Before long or high-dose prednisolone or dexamethasone in someone with soil exposure or unexplained eosinophilia, test stools or give empirical treatment (Bhutan note). Chronic infection: ivermectin 200 µg/kg daily for 1–2 days, or albendazole 400 mg twice daily for 7 days.",
        options: [
          { t: "Screen stools (or treat empirically) before long steroids in anyone with soil exposure", ok: true, why: "Treating chronic infection before steroids prevents hyperinfection.", ref: "Merck; Bhutan note in chapter" },
          { t: "Nothing — the risk is too rare", ok: false, harm: 25, why: "Hyperinfection after steroids kills; screening is simple." },
          { t: "Give steroids with antibiotics", ok: false, harm: 20, why: "Antibiotics do not kill the worm." },
          { t: "Avoid all steroids in farmers for life", ok: false, harm: 15, why: "Screen or treat first; steroids can then be given." }
        ] }
    ],
    debrief: `<ul><li><b>Autoinfection</b> — infection lasts for life unless treated.</li>
      <li><b>Steroids → hyperinfection:</b> larvae in sputum, gram-negative sepsis; eosinophils often normal.</li>
      <li><b>Ivermectin 200 µg/kg</b> (50 kg → 10 mg) daily until negative 2 weeks; treat sepsis; cut steroids.</li>
      <li><b>Screen or treat before steroids</b> in anyone with soil exposure.</li></ul>`
  });

  /* ===================== 2. Rubella in pregnancy ===================== */
  add({
    id: "rubella-rash-10-weeks", chapter: "rubella", chapterTitle: "Rubella (German Measles) and Congenital Rubella Syndrome",
    title: "A pink rash at 10 weeks", teaser: "A 24-year-old teacher at 10 weeks of pregnancy has a fine pink rash, swollen nodes behind her ears and aching fingers. Act the same day.", specialty: "Obstetrics", hue: 330, level: 3, diff: 3, band: 3,
    badge: "Same-Day Rubella", diagnosis: "Rubella in early pregnancy",
    patient: "Woman, 24, teacher, 10 weeks pregnant", setting: "District hospital OPD, Dagana",
    vitals: { T: "37.8 °C", HR: "92", BP: "110/70", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise rubella and the fetal risk", stages: [3] },
      { t: "Test, refer and isolate correctly", stages: [4] },
      { t: "Prevent CRS with MMR at the right time", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "mmr-preg", t: "Giving MMR in pregnancy." },
      { id: "reassure", t: "Reassuring without testing." }
    ],
    intro: "<p>A 24-year-old <b>schoolteacher</b> who is <b>10 weeks pregnant</b> has a <b>fine pink rash</b> that started on her face. Several pupils had a rash last month.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Rash pattern and fever", a: "<b>Low fever, fine pink rash face → body, 2 days.</b>", k: "key", why: "Typical rubella rash lasting about 3 days.", sec: "presentation" },
        { t: "Joint pain", a: "Aching fingers and wrists.", k: "ok", why: "Arthralgia affects up to 70% of adult women.", sec: "presentation" },
        { t: "Vaccine record", a: "<b>Not known — no MMR card.</b>", k: "key", why: "Immunity decides the risk.", sec: "manage" },
        { t: "Contacts", a: "Pupils with rash 3 weeks ago.", k: "ok", why: "Incubation averages 17 days (12–23).", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Lymph nodes", a: "<b>Post-auricular and suboccipital nodes.</b>", k: "key", why: "Nodes behind the ears are typical (STG).", sec: "presentation" },
        { t: "Palate", a: "Petechiae on the soft palate.", k: "ok", why: "Forchheimer spots (STG).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Rubella IgM serology", tier: 3, tat: 2880, a: "<b>Positive.</b>", k: "key", why: "Diagnosis by IgM serology and throat-swab RT-PCR (STG).", sec: "manage" },
        { t: "Throat swab RT-PCR", tier: 3, tat: 2880, a: "Positive.", k: "ok", why: "Confirms rubella virus.", sec: "manage" },
        { t: "Platelets", tier: 2, tat: 60, a: "Normal.", k: "low", why: "Thrombocytopenia is rare.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Risk", q: "What is the risk to her baby?", sec: "overview",
        teach: "Rubella in early pregnancy passes to the fetus in up to 90% (WHO); the first 12 weeks carry the highest risk. Congenital rubella syndrome: cataract, glaucoma, deafness, heart defects.",
        options: [
          { t: "High — up to 90% passes to the fetus early; first 12 weeks carry the highest risk of CRS", ok: true, why: "At 10 weeks the risk of congenital rubella syndrome is highest.", ref: "WHO; CDC; Bhutan STG §8.5.5" },
          { t: "None — rubella is a mild childhood illness", ok: false, harm: 30, pit: "reassure", why: "Mild in her, but devastating for the fetus in early pregnancy." },
          { t: "Only a risk after 30 weeks", ok: false, harm: 25, why: "The risk is highest in the first 12 weeks." },
          { t: "Give immune globulin and the risk disappears", ok: false, harm: 20, why: "Immune globulin after exposure is not routinely recommended." }
        ] },
      { type: "choose", tag: "Act", q: "What do you do today?", sec: "manage", heal: 10,
        teach: "Pregnant woman with rash or exposure: check immunity and test; refer to obstetrics for counselling. Supportive care with paracetamol. Isolate for 7 days after rash onset, away from school, work and pregnant women. Notify suspected rubella.",
        options: [
          { t: "Confirm with IgM/RT-PCR, refer to obstetrics for counselling, paracetamol, isolate 7 days after rash, notify", ok: true, why: "Same-day testing, counselling, isolation and notification are all required.", ref: "CDC; Bhutan STG §8.5.5" },
          { t: "Send her back to teach tomorrow", ok: false, harm: 25, why: "She is infectious until 7 days after rash onset." },
          { t: "Give MMR now to protect the baby", ok: false, harm: 35, pit: "mmr-preg", why: "MMR is live and not given in pregnancy." },
          { t: "Ibuprofen for her joints and no tests", ok: false, harm: 20, why: "She needs testing and counselling, and ibuprofen is avoided in late pregnancy." }
        ] },
      { type: "choose", tag: "Baby", scene: "<p>Months later another mother brings a <b>newborn with cataracts</b> who fails the hearing screen.</p>", q: "What do you think and do?", sec: "manage",
        teach: "A baby with cataracts and deafness: test for CRS; eye, hearing and heart assessment; isolate — infants shed virus for months; notify.",
        options: [
          { t: "Suspect CRS: test, eye/hearing/heart assessment, isolate from pregnant women, notify", ok: true, why: "CRS babies shed virus for months and need full assessment.", ref: "Merck; Bhutan note" },
          { t: "Glasses and review at 1 year", ok: false, harm: 25, why: "CRS needs full assessment and isolation now." },
          { t: "Let pregnant nurses care for the baby", ok: false, harm: 30, why: "The baby sheds virus and can infect them." },
          { t: "No need to report one case", ok: false, harm: 15, why: "Every case matters for elimination." }
        ] },
      { type: "choose", tag: "Prevent", q: "A colleague at 30 weeks has no MMR record. MMR now?", sec: "drugs",
        teach: "MMR is live — not in pregnancy or immunodeficiency; avoid pregnancy for 4 weeks after. Give non-immune women MMR before pregnancy or postpartum. One dose 93–97% protection, two doses ~100%.",
        options: [
          { t: "Not in pregnancy — give MMR postpartum and avoid pregnancy for 4 weeks after", ok: true, why: "MMR is a live vaccine; postpartum vaccination protects future pregnancies.", ref: "CDC; Merck" },
          { t: "MMR today at 30 weeks", ok: false, harm: 30, pit: "mmr-preg", why: "Live vaccines are not given in pregnancy." },
          { t: "Never vaccinate adults", ok: false, harm: 15, why: "Non-immune women should be vaccinated before or after pregnancy." },
          { t: "Vaccinate and advise pregnancy next week", ok: false, harm: 15, why: "Avoid pregnancy for 4 weeks after MMR." }
        ] }
    ],
    debrief: `<ul><li><b>Fine pink rash face → body, post-auricular nodes,</b> arthralgia in women.</li>
      <li><b>Up to 90% fetal infection early;</b> first 12 weeks highest risk.</li>
      <li><b>Test (IgM, RT-PCR), counsel, isolate 7 days after rash, notify.</b></li>
      <li><b>MMR</b> is live — not in pregnancy; give postpartum.</li></ul>`
  });

  /* ===================== 3. Chikungunya ===================== */
  add({
    id: "chikungunya-bent-wrists", chapter: "chikungunya", chapterTitle: "Chikungunya",
    title: "Too sore to get out of bed", teaser: "A 45-year-old woman from Phuentsholing has 2 days of high fever and wrists and ankles so painful she cannot stand. Treat as possible dengue first.", specialty: "Infectious disease", hue: 55, level: 3, diff: 3, band: 3,
    badge: "Dengue First, Joints Later", diagnosis: "Acute chikungunya, later post-acute inflammatory arthritis",
    patient: "Woman, 45, 60 kg", setting: "District hospital OPD, Phuentsholing",
    vitals: { T: "39.4 °C", HR: "104", BP: "118/74", RR: "18" }, start: 55, target: 145,
    objectives: [
      { t: "Suspect chikungunya and exclude dengue", stages: [3] },
      { t: "Treat the acute phase safely", stages: [4] },
      { t: "Manage persisting arthritis and prevention", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "nsaid-early", t: "NSAIDs before dengue is excluded." },
      { id: "dose-error", t: "Prednisolone dose errors." },
      { id: "abrupt", t: "Stopping steroids abruptly." }
    ],
    intro: "<p>A 45-year-old woman has had <b>high fever for 2 days</b> and such <b>painful wrists and ankles</b> that she cannot get out of bed. She has a rash. Several neighbours are ill.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Joint pattern", a: "<b>Symmetric pain in hands, wrists, ankles; can't walk.</b>", k: "key", why: "Intense symmetric polyarthralgia is the hallmark.", sec: "presentation" },
        { t: "Bleeding, vomiting, abdominal pain", a: "<b>None.</b>", k: "key", why: "Dengue warning signs must be looked for.", sec: "ddx" },
        { t: "Mosquitoes", a: "Day-biting mosquitoes around water drums.", k: "ok", why: "Aedes spreads both chikungunya and dengue.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Joints", a: "<b>Swollen tender wrists and ankles.</b>", k: "key", why: "Joint swelling and tenosynovitis occur.", sec: "presentation" },
        { t: "Skin and eschar", a: "Maculopapular rash; no eschar.", k: "ok", why: "An eschar would suggest scrub typhus.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, haematocrit", tier: 2, tat: 60, a: "<b>Platelets normal; haematocrit normal.</b>", k: "key", why: "Dengue causes leucopenia, low platelets and rising haematocrit.", sec: "invest" },
        { t: "Dengue NS1", tier: 2, tat: 60, a: "Negative.", k: "ok", why: "Dengue must be excluded.", sec: "invest" },
        { t: "Chikungunya RT-PCR", tier: 3, tat: 1440, a: "<b>Positive.</b>", k: "key", why: "RT-PCR in the first week confirms it.", sec: "invest" },
        { t: "Malaria RDT, scrub typhus test", tier: 2, tat: 60, a: "Negative.", k: "ok", why: "Test for malaria and scrub typhus too.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Abrupt fever with severe symmetric joint pain, rash and myalgia 4–8 days after a bite suggests chikungunya. It looks like dengue early, so test for dengue, malaria and scrub typhus too.",
        options: [
          { t: "Acute chikungunya (RT-PCR positive), dengue excluded", ok: true, why: "Severe symmetric arthralgia with fever and a positive RT-PCR, dengue negative.", ref: "Chikungunya chapter [1]" },
          { t: "Rheumatoid arthritis", ok: false, harm: 15, why: "Abrupt fever with acute arthritis is infection; RA is chronic." },
          { t: "Dengue — admit for fluids", ok: false, harm: 10, why: "Platelets, haematocrit and NS1 are normal." },
          { t: "Rheumatic fever — start penicillin", ok: false, harm: 15, why: "No preceding throat infection; RT-PCR is positive." }
        ] },
      { type: "choose", tag: "Acute", q: "Acute treatment (day 2)?", sec: "manage", heal: 10,
        teach: "Acute phase (≤ 14 days): paracetamol, fluids, rest; avoid NSAIDs and aspirin until dengue is excluded; no antiviral exists. Admit newborns, elderly with comorbidities and anyone with warning signs. Avoid mosquito bites in the first week to protect others.",
        options: [
          { t: "Paracetamol, fluids, rest; no NSAIDs or aspirin in the first days; sleep under a net", ok: true, why: "Safe treatment while dengue cannot be fully excluded in week 1.", ref: "Chikungunya chapter [1]" },
          { t: "Ibuprofen regularly from day 1", ok: false, harm: 25, pit: "nsaid-early", why: "NSAIDs are avoided until dengue is excluded because of bleeding risk." },
          { t: "Aspirin for the joints", ok: false, harm: 30, pit: "nsaid-early", why: "Aspirin is dangerous if this turns out to be dengue." },
          { t: "Antiviral tablets", ok: false, harm: 10, why: "No antiviral exists for chikungunya." }
        ] },
      { type: "choose", tag: "Week 4", scene: "<p>At <b>4 weeks</b> her fever is long gone but her <b>wrists are swollen and stiff</b> with tenosynovitis.</p>", q: "Post-acute inflammatory arthritis — treatment for 60 kg?", sec: "manage",
        teach: "Post-acute (15–90 days) inflammatory arthritis or tenosynovitis: prednisolone 0.5 mg/kg/day (max 40 mg) for 4 weeks, then reduce by a quarter weekly (8 weeks total); never stop abruptly. 0.5 × 60 = 30 mg.",
        options: [
          { t: "Prednisolone 0.5 mg/kg = 30 mg daily for 4 weeks, then reduce by a quarter weekly; physiotherapy", ok: true, why: "The correct post-acute steroid dose and taper.", ref: "Chikungunya chapter [2]" },
          { t: "Prednisolone 300 mg daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: 0.5 mg/kg × 60 kg = 30 mg (max 40 mg)." },
          { t: "Prednisolone 30 mg for 2 weeks then stop suddenly", ok: false, harm: 25, pit: "abrupt", why: "Never stop abruptly; taper over 4 weeks." },
          { t: "Methotrexate now", ok: false, harm: 15, why: "Methotrexate is for chronic (> 3 months) moderate–severe disease." }
        ] },
      { type: "choose", tag: "Prevent", q: "What do you tell her family and neighbours?", sec: "manage",
        teach: "Remove standing water, use repellents, long sleeves and bed nets for day sleepers. The same day-biting Aedes mosquitoes spread dengue in the southern districts.",
        options: [
          { t: "Empty standing water, repellents, long sleeves, nets for day sleepers", ok: true, why: "Controls the Aedes mosquitoes that spread chikungunya and dengue.", ref: "Chikungunya chapter [1]" },
          { t: "Spray only at night", ok: false, harm: 15, why: "Aedes mosquitoes bite in the daytime, so night spraying misses them." },
          { t: "Antibiotics for the family", ok: false, harm: 15, why: "It is a virus spread by mosquitoes." },
          { t: "Nothing — it isn't contagious", ok: false, harm: 15, why: "Mosquitoes spread it from person to person." }
        ] }
    ],
    debrief: `<ul><li><b>Abrupt fever + severe symmetric arthralgia;</b> looks like dengue early.</li>
      <li><b>Test</b> RT-PCR, dengue, malaria, scrub typhus.</li>
      <li><b>Acute:</b> paracetamol, fluids, rest — no NSAIDs/aspirin until dengue excluded.</li>
      <li><b>Post-acute arthritis:</b> prednisolone 0.5 mg/kg (max 40; 60 kg → 30 mg) × 4 weeks, taper.</li>
      <li>Empty water, nets for day sleepers.</li></ul>`
  });

  /* ===================== 4. Foodborne botulism ===================== */
  add({
    id: "botulism-fermented-meat", chapter: "botulism", chapterTitle: "Botulism (foodborne, wound and infant)",
    title: "Three in a family, all seeing double", teaser: "A 40-year-old man has double vision, droopy eyelids and cannot swallow, a day after a family meal of meat sealed in a jar. His wife has dry mouth too. He is alert — and his breathing is about to fail.", specialty: "Neurology", hue: 260, level: 3, diff: 3, band: 3,
    badge: "Antitoxin on Suspicion", diagnosis: "Foodborne botulism",
    patient: "Man, 40", setting: "District hospital emergency, Trongsa",
    vitals: { HR: "68", BP: "122/80", RR: "22", T: "36.8 °C", SpO2: "95%" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise the descending pattern of botulism", stages: [3] },
      { t: "Protect the airway and get antitoxin", stages: [4] },
      { t: "Avoid harmful drugs and trace the food", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "wait-test", t: "Waiting for the toxin assay." },
      { id: "aminoglycoside", t: "Giving an aminoglycoside." },
      { id: "looks-ok", t: "Trusting that he doesn't look distressed." }
    ],
    intro: "<p>A 40-year-old man has <b>double vision, droopy eyelids, slurred speech and difficulty swallowing</b>. Yesterday the family ate <b>meat stored sealed in a jar</b>. His <b>wife has a dry mouth</b> and blurred vision.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Food and timing", a: "<b>Home-preserved meat sealed in a jar, eaten 24 hours ago; vomiting first.</b>", k: "key", why: "Foodborne onset 18–36 h, with GI symptoms first; others who shared food.", sec: "presentation" },
        { t: "Numbness or tingling", a: "<b>None.</b>", k: "key", why: "No sensory loss, unlike GBS.", sec: "ddx" },
        { t: "Weakness pattern", a: "Started with eyes, now arms feel weak.", k: "ok", why: "Descending weakness from cranial nerves down.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Cranial nerves and pupils", a: "<b>Bilateral ptosis, ophthalmoplegia, sluggish pupils, weak gag.</b>", k: "key", why: "Symmetric cranial palsies with poor pupil reflexes.", sec: "presentation" },
        { t: "Limbs", a: "Symmetric weak arms; sensation normal; alert; afebrile.", k: "ok", why: "Descending flaccid weakness, alert, afebrile.", sec: "presentation" },
        { t: "Vital capacity (serial)", a: "<b>Falling on repeat checks.</b>", k: "key", why: "Respiratory failure kills; patients cannot look distressed.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Toxin assay: serum, stool, food", tier: 3, tat: 10080, a: "<b>Sent to a reference laboratory with the suspect food.</b>", k: "key", why: "Confirms later; never delays antitoxin.", sec: "invest" },
        { t: "Blood glucose, electrolytes", tier: 1, tat: 15, a: "Normal.", k: "low", why: "Excludes metabolic causes of weakness.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "ddx",
        teach: "Botulism: symmetric cranial palsies then descending flaccid weakness, no sensory loss, alert and afebrile. GBS/Miller Fisher ascends with sensory symptoms and areflexia; myasthenia is fatigable with pupils spared.",
        options: [
          { t: "Foodborne botulism: descending cranial-first weakness, sluggish pupils, shared meal", ok: true, why: "The pattern and the family cluster after preserved food fit botulism.", ref: "Botulism chapter [1]" },
          { t: "Guillain–Barré syndrome", ok: false, harm: 15, why: "GBS ascends with sensory symptoms; this descends with no sensory loss." },
          { t: "Myasthenia gravis", ok: false, harm: 15, why: "Myasthenia spares the pupils and does not cluster in families after a meal." },
          { t: "Anxiety", ok: false, harm: 35, pit: "looks-ok", why: "He looks calm because his muscles are weak; respiratory failure is near." }
        ] },
      { type: "choose", tag: "Act", q: "What now?", sec: "manage", heal: 15,
        teach: "Admit with ICU-level monitoring; intubate for falling vital capacity. Give heptavalent equine antitoxin as soon as botulism is suspected (best within 72 h) — no skin test needed; have the anaphylaxis kit ready. In Bhutan antitoxin is not stocked: call JDWNRH and the MoH surveillance unit immediately.",
        options: [
          { t: "Monitor vital capacity, intubate if falling; call JDWNRH and MoH now for antitoxin; anaphylaxis kit ready", ok: true, why: "Airway protection and early antitoxin save lives.", ref: "Botulism chapter [1]; Bhutan note" },
          { t: "Wait for the toxin assay before antitoxin", ok: false, harm: 35, pit: "wait-test", why: "Antitoxin is given on clinical suspicion; the assay takes days." },
          { t: "Send him home and review if worse", ok: false, harm: 40, pit: "looks-ok", why: "Falling vital capacity means he may stop breathing at home." },
          { t: "Skin test before antitoxin and wait 24 h", ok: false, harm: 20, why: "No skin test is needed; delay reduces benefit." }
        ] },
      { type: "choose", tag: "Drugs", q: "A colleague suggests gentamicin 'to kill the bacteria'.", sec: "drugs",
        teach: "Avoid aminoglycosides — they act as neuromuscular blockers and aggravate botulism. Antibiotics (penicillin or metronidazole) are for wound botulism only, with debridement; infants get no antibiotics.",
        options: [
          { t: "No — aminoglycosides worsen neuromuscular block; antibiotics are only for wound botulism", ok: true, why: "Gentamicin can precipitate respiratory arrest in botulism.", ref: "Botulism chapter [1][3]" },
          { t: "Yes — gentamicin IV now", ok: false, harm: 35, pit: "aminoglycoside", why: "Aminoglycosides aggravate botulism." },
          { t: "Gentamicin plus metronidazole", ok: false, harm: 30, pit: "aminoglycoside", why: "Aminoglycosides must be avoided." },
          { t: "Antibiotics instead of antitoxin", ok: false, harm: 30, why: "Foodborne botulism is toxin disease; antitoxin is the treatment." }
        ] },
      { type: "choose", tag: "Public health", q: "What else must happen today?", sec: "manage",
        teach: "Notify public health; trace the food and everyone who shared it; keep the suspect food for testing. Home-preserved foods sealed without air are plausible sources. No honey for infants under 12 months.",
        options: [
          { t: "Notify, keep the jar for testing, find everyone who ate the meat (his wife needs assessment)", ok: true, why: "Others who shared the food may be developing botulism.", ref: "Botulism chapter [1]; Bhutan note" },
          { t: "Throw away the jar", ok: false, harm: 20, why: "Keep the suspect food for testing." },
          { t: "Treat only him", ok: false, harm: 30, why: "His wife already has symptoms; everyone who ate must be checked." },
          { t: "Boil the leftovers and let the family eat them", ok: false, harm: 25, why: "Spores survive boiling; the food must be kept for testing, not eaten." }
        ] }
    ],
    debrief: `<ul><li><b>Symmetric cranial palsies → descending weakness;</b> alert, afebrile, no sensory loss.</li>
      <li><b>Vital capacity</b> — they can't look distressed; intubate if falling.</li>
      <li><b>Antitoxin on suspicion</b>, no skin test; call JDWNRH/MoH in Bhutan.</li>
      <li><b>Avoid aminoglycosides.</b></li>
      <li>Notify, keep the food, trace everyone who ate.</li></ul>`
  });

  /* ===================== 5. Cannula phlebitis ===================== */
  add({
    id: "cannula-just-in-case", chapter: "iv-cannula-phlebitis", chapterTitle: "IV cannula care and phlebitis",
    title: "The 'just in case' cannula", teaser: "A 70-year-old on the medical ward has a fever on day 5. His cannula, unused for two days, sits in a red, hard, painful vein. Score it and act.", specialty: "Infection control", hue: 190, level: 3, diff: 2, band: 3,
    badge: "Score Every Shift", diagnosis: "Infective thrombophlebitis (VIP 5) from an unused cannula",
    patient: "Man, 70", setting: "District hospital medical ward, Pemagatshel",
    vitals: { T: "38.4 °C", HR: "102", BP: "128/76", RR: "18" }, start: 55, target: 145,
    objectives: [
      { t: "Score the cannula site with VIP", stages: [3] },
      { t: "Remove, culture and treat", stages: [4] },
      { t: "Prevent phlebitis on the ward", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "leave", t: "Leaving an unused cannula 'just in case'." },
      { id: "no-culture", t: "No cultures with fever." }
    ],
    intro: "<p>A 70-year-old admitted with pneumonia was improving on oral antibiotics. On <b>day 5</b> he has a <b>new fever</b>. His forearm cannula has <b>not been used for 2 days</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Cannula pain", a: "<b>Painful arm for a day.</b>", k: "key", why: "Pain is the first sign of phlebitis.", sec: "presentation" },
        { t: "What went through it", a: "IV potassium on day 1.", k: "ok", why: "Potassium is an irritant drug causing chemical phlebitis.", sec: "drugs" },
        { t: "Cough and sputum", a: "Improving.", k: "ok", why: "The pneumonia is not the new fever source.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine the site.", items: [
        { t: "Cannula site", a: "<b>Redness, swelling and a hard cord along the vein; pus at the site.</b>", k: "key", why: "Cord, pus and fever mean advanced thrombophlebitis.", sec: "presentation" },
        { t: "Whole arm", a: "No whole-limb swelling.", k: "ok", why: "Whole-limb swelling suggests arm DVT.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood cultures", tier: 2, tat: 2880, a: "<b>Sent before antibiotics.</b>", k: "key", why: "Fever with phlebitis needs cultures.", sec: "glance" },
        { t: "Swab of pus", tier: 2, tat: 2880, a: "Sent.", k: "ok", why: "Identifies the organism.", sec: "manage" }
      ] },
      { type: "choose", tag: "Score", q: "What is his VIP score?", sec: "glance",
        teach: "VIP score: 0 healthy; 1 possible — observe; 2 early — resite; 3 medium; 4 advanced/thrombophlebitis; 5 with fever. VIP ≥ 2 → remove and resite; 3–5 → treat phlebitis/thrombophlebitis.",
        options: [
          { t: "VIP 5: thrombophlebitis with fever", ok: true, why: "Pain, redness, swelling, a cord, pus and fever make VIP 5.", ref: "VIP score" },
          { t: "VIP 1 — observe", ok: false, harm: 25, pit: "leave", why: "A cord, pus and fever are far beyond possible phlebitis." },
          { t: "VIP 2 — flush and keep using", ok: false, harm: 25, pit: "leave", why: "VIP ≥ 2 means remove; this is VIP 5." },
          { t: "Normal site — fever is from pneumonia", ok: false, harm: 20, why: "The site is clearly infected." }
        ] },
      { type: "choose", tag: "Act", q: "What now?", sec: "manage", heal: 15,
        teach: "Remove at VIP ≥ 2. With fever, take cultures. Infection: cloxacillin (expert opinion). Warm compress and NSAID for chemical phlebitis. Resite only if a cannula is still needed.",
        options: [
          { t: "Remove the cannula now, culture blood and pus, start cloxacillin; resite only if still needed", ok: true, why: "Removing the source and treating the infection.", ref: "VIP; IV cannula chapter (expert opinion)" },
          { t: "Leave it in and add antibiotics through it", ok: false, harm: 35, pit: "leave", why: "An infected cannula must be removed." },
          { t: "Antibiotics without cultures", ok: false, harm: 15, pit: "no-culture", why: "Fever with phlebitis needs cultures first." },
          { t: "Warm compress only", ok: false, harm: 25, why: "Warm compress is for chemical phlebitis; this is infected with fever." }
        ] },
      { type: "choose", tag: "Insert", q: "He needs a new cannula. How should it go in?", sec: "overview",
        teach: "Insert with chlorhexidine 2% in 70% alcohol and a transparent dressing (NICE). Irritant drugs (potassium, calcium, vancomycin, erythromycin, amiodarone, hypertonic glucose) — dilute and use a large vein.",
        options: [
          { t: "Chlorhexidine 2% in 70% alcohol, let dry, transparent dressing; dilute irritants into a large vein", ok: true, why: "These steps reduce infection and chemical phlebitis.", ref: "NICE" },
          { t: "Wipe with water and cover with cotton and tape", ok: false, harm: 20, why: "Chlorhexidine-alcohol prep and a transparent dressing are recommended." },
          { t: "Put it in the same inflamed vein", ok: false, harm: 25, why: "Use a fresh site away from the phlebitis." },
          { t: "Give undiluted potassium through a small hand vein", ok: false, harm: 30, why: "Irritant drugs must be diluted and given into a large vein." }
        ] },
      { type: "choose", tag: "Ward", q: "How do you stop this on your ward?", sec: "manage",
        teach: "Score every cannula with VIP every shift; remove when not in use; remove at VIP ≥ 2. Cannulas are often left in 'just in case' — introduce a daily VIP check on the nursing chart.",
        options: [
          { t: "VIP score every shift on the nursing chart; remove unused cannulas", ok: true, why: "Regular scoring and removing unused cannulas prevent phlebitis.", ref: "VIP; Bhutan note" },
          { t: "Change every cannula daily regardless", ok: false, harm: 10, why: "Routine and clinically indicated replacement give similar results; score and remove when needed." },
          { t: "Keep all cannulas in until discharge", ok: false, harm: 25, pit: "leave", why: "Unused cannulas cause infection." },
          { t: "Prophylactic antibiotics for all cannulas", ok: false, harm: 15, why: "Scoring and removal, not antibiotics, prevent phlebitis." }
        ] }
    ],
    debrief: `<ul><li><b>VIP every shift:</b> ≥ 2 remove; 3–5 treat; 5 = with fever.</li>
      <li><b>Not used → remove.</b></li>
      <li><b>Fever → cultures;</b> infected → cloxacillin.</li>
      <li><b>Insert</b> with CHG-alcohol and a transparent dressing; dilute irritants.</li></ul>`
  });
})();
