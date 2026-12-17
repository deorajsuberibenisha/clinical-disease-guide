/* Clinical Quest cases, set 70 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   palliative cancer pain, night-time dental abscess drainage, necrotising gingivitis and noma, spondylodiscitis, cutaneous larva migrans.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Palliative care ===================== */
  add({
    id: "palliative-morphine-fear", chapter: "palliative-care", chapterTitle: "Palliative and end-of-life care",
    title: "'Morphine means I'm dying'", teaser: "A 64-year-old with advanced stomach cancer has 7/10 pain despite paracetamol and codeine, and refuses morphine because he thinks it means the end. His fear comes first, then the titration.", specialty: "Palliative care", hue: 260, level: 3, diff: 3, band: 3,
    badge: "Treat Total Pain", diagnosis: "Uncontrolled cancer pain (advanced gastric cancer)",
    patient: "Man, 64, advanced stomach cancer", setting: "District hospital medical ward, Mongar",
    vitals: { Pain: "7/10", HR: "96", RR: "18", BP: "112/70" }, start: 50, target: 145,
    objectives: [
      { t: "Assess total pain and address fears", stages: [3] },
      { t: "Start and titrate oral morphine safely", stages: [4] },
      { t: "Manage the last days", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Morphine dose errors." },
      { id: "no-laxative", t: "Morphine without a laxative." },
      { id: "fear", t: "Ignoring his fears." }
    ],
    intro: "<p>A 64-year-old with <b>advanced stomach cancer</b> has <b>abdominal pain 7/10</b> despite paracetamol and codeine, is <b>constipated</b>, and fears that <b>morphine means he will die soon</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain (PQRST)", a: "<b>Constant gnawing upper abdominal pain, 7/10.</b>", k: "key", why: "Visceral pain — ladder.", sec: "presentation" },
        { t: "Fears and what matters", a: "<b>Fears morphine hastens death; wants to be home for Losar.</b>", k: "key", why: "Total pain — psychological and spiritual.", sec: "patho" },
        { t: "Bowels", a: "No stool for 4 days.", k: "ok", why: "Constipation from codeine.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Epigastric mass, tender; no peritonism.</b>", k: "key", why: "Tumour pain.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Creatinine", tier: 2, tat: 60, a: "<b>Normal.</b>", k: "key", why: "Morphine safety.", sec: "manage" },
        { t: "CT staging", tier: 3, tat: 1440, a: "Not needed now.", k: "low", why: "Comfort is the goal, not staging.", sec: "manage" }
      ] },
      { type: "choose", tag: "Assess", q: "Step 2 failed; he fears morphine.", sec: "patho",
        teach: "Total pain: physical, psychological, social, spiritual — assess all four. WHO ladder: step 3 = strong opioid (morphine) + non-opioid ± adjuvant. Break news and discuss fears in person, privately, sitting down, with family (SPIKES).",
        options: [
          { t: "Total pain with failed step 2 — explain morphine is for comfort, then step 3", ok: true, why: "Address fears, then escalate.", ref: "Bhutan STG 2024; WHO ladder" },
          { t: "Double the codeine", ok: false, harm: 15, why: "Step 2 failed — move to step 3." },
          { t: "Start morphine without discussing his fear", ok: false, harm: 15, pit: "fear", why: "Fear is part of total pain." },
          { t: "Withhold opioids to avoid addiction", ok: false, harm: 25, why: "Strong opioids are right in cancer pain." }
        ] },
      { type: "choose", tag: "Start", q: "Morphine plan?", sec: "manage", heal: 15,
        teach: "Start 20–30 mg oral morphine a day (e.g. 5 mg every 4 hours) with 5 mg rescue doses; titrate daily. Always prescribe a regular laxative (senna + lactulose); metoclopramide for nausea.",
        options: [
          { t: "Oral morphine 5 mg 4-hourly + 5 mg rescue; regular senna and lactulose; review daily", ok: true, why: "Correct start with laxative.", ref: "Bhutan STG 2024" },
          { t: "Morphine 50 mg 4-hourly", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — start 5 mg 4-hourly." },
          { t: "Morphine without a laxative", ok: false, harm: 20, pit: "no-laxative", why: "Always prescribe a laxative." },
          { t: "Pethidine injections", ok: false, harm: 15, why: "Oral morphine is the strong opioid." }
        ] },
      { type: "choose", tag: "Titrate", q: "Next day he needed 4 rescue doses of 5 mg. New dose?", sec: "scenarios",
        teach: "Total 24 h = 30 mg regular + 20 mg rescue = 50 mg → about 8 mg every 4 hours (7.5 mg, or 10 mg if poorly controlled); rescue = one 4-hourly dose (1/6 rule).",
        options: [
          { t: "Total 50 mg/24 h → 7.5–10 mg 4-hourly; rescue = one 4-hourly dose", ok: true, why: "Correct titration arithmetic.", ref: "Bhutan STG 2024" },
          { t: "Keep 5 mg 4-hourly", ok: false, harm: 15, why: "Pain uncontrolled — titrate up." },
          { t: "Increase to 50 mg 4-hourly", ok: false, harm: 30, pit: "dose-error", why: "That's 300 mg/day, not 50." },
          { t: "Stop morphine — he needed rescues", ok: false, harm: 20, why: "Rescue use guides titration." }
        ] },
      { type: "choose", tag: "Last days", scene: "<p><b>Weeks later</b> he is dying, with noisy breathing and restlessness. Family is at the bedside.</p>", q: "Comfort plan?", sec: "manage",
        teach: "Death rattle: glycopyrrolate or hyoscine SC; restlessness: midazolam SC; delirium: haloperidol. Explain to the family; continue analgesia; involve them in care.",
        options: [
          { t: "Hyoscine or glycopyrrolate SC for rattle, midazolam SC for restlessness; continue analgesia; support family", ok: true, why: "Evidence-based last-days care.", ref: "Bhutan STG 2024" },
          { t: "Stop all medicines including analgesia", ok: false, harm: 25, why: "Continue comfort medicines." },
          { t: "Deep suction repeatedly", ok: false, harm: 15, why: "Anticholinergic plus positioning." },
          { t: "Transfer to referral ICU", ok: false, harm: 15, why: "Comfort, not ICU, is the goal." }
        ] }
    ],
    debrief: `<ul><li><b>Total pain</b> — physical, psychological, social, spiritual.</li>
      <li><b>Morphine 5 mg 4-hourly + 5 mg rescue;</b> always a laxative.</li>
      <li><b>Titrate:</b> add rescues to the total; divide by 6.</li>
      <li><b>Last days:</b> hyoscine/glycopyrrolate, midazolam, haloperidol SC.</li></ul>`
  });

  /* ===================== 2. Dental abscess drainage ===================== */
  add({
    id: "dental-abscess-night-block", chapter: "dental-emergency-procedures", chapterTitle: "Emergency Dental Procedures — Dental Blocks, Abscess Drainage, Extraction",
    title: "Night-time gum abscess", teaser: "At 11 pm a 40-year-old arrives with a fluctuant swelling beside a lower molar. No dentist until morning. You can drain it — if you calculate the lignocaine and know when not to try.", specialty: "Dental", hue: 15, level: 3, diff: 3, band: 3,
    badge: "Block Away From Pus", diagnosis: "Fluctuant dental (buccal) abscess",
    patient: "Man, 40, 60 kg", setting: "District hospital emergency, Zhemgang",
    vitals: { Temp: "37.6 °C", HR: "92", BP: "128/78", SpO2: "99%" }, start: 55, target: 145,
    objectives: [
      { t: "Decide who can be drained in the chair", stages: [3] },
      { t: "Calculate the anaesthetic and drain", stages: [4] },
      { t: "Recognise deep-space infection", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Lignocaine dose errors." },
      { id: "inject-pus", t: "Injecting into pus." },
      { id: "deep", t: "Draining a deep-space infection in the chair." }
    ],
    intro: "<p>At 11 pm a 40-year-old has a <b>fluctuant swelling in the gum beside a lower molar</b>. He is afebrile and his airway is fine.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Voice, swallowing, breathing", a: "<b>Normal.</b>", k: "key", why: "Muffled voice/stridor = ED, not chair.", sec: "glance" },
        { t: "Heart disease, diabetes", a: "None.", k: "ok", why: "Adrenaline limits; check glucose.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Swelling", a: "<b>Fluctuant buccal swelling next to the lower first molar; no skin involvement.</b>", k: "key", why: "Suitable for drainage.", sec: "presentation" },
        { t: "Floor of mouth, neck", a: "Soft, no swelling.", k: "key", why: "Excludes deep spread.", sec: "glance" }
      ] },
      { type: "tests", q: "Before you start.", items: [
        { t: "Weight", tier: 1, tat: 1, a: "<b>60 kg.</b>", k: "key", why: "Maximum anaesthetic dose.", sec: "invest" }
      ] },
      { type: "choose", tag: "Decide", q: "Fluctuant, afebrile, airway fine.", sec: "glance",
        teach: "Drain in the chair: fluctuant gum/vestibular swelling next to a painful tooth. Send to ED/OMFS: high fever, tachycardia, stridor, muffled voice, skin involvement, irradiated jaw, near tumour or fracture.",
        options: [
          { t: "Suitable for chairside drainage tonight", ok: true, why: "Localised, fluctuant, no danger signs.", ref: "Merck" },
          { t: "Antibiotics only — wait for the dentist", ok: false, harm: 10, why: "Fluctuant pus needs drainage." },
          { t: "Send to OMFS for general anaesthetic", ok: false, harm: 5, why: "There are no danger signs here." },
          { t: "Extract the tooth now without anaesthetic", ok: false, harm: 25, why: "Anaesthesia first; drain." }
        ] },
      { type: "choose", tag: "Dose & drain", q: "Lignocaine 2% with adrenaline, 60 kg.", sec: "manage", heal: 15,
        teach: "Max lignocaine with adrenaline 7 mg/kg (max 500 mg): 60 × 7 = 420 mg = 21 mL of 2% (20 mg/mL); plain 5 mg/kg (max 300 mg). Block away from pus (IANB), aspirate, incise 1–2 cm to bone, open haemostat, irrigate, drain; warm salt-water rinses, ibuprofen, amoxicillin; review in 1–2 days.",
        options: [
          { t: "Max 420 mg (21 mL of 2%); inferior alveolar block, aspirate, incise to bone, haemostat, irrigate; amoxicillin, review 1–2 days", ok: true, why: "Safe dose and correct technique.", ref: "Merck" },
          { t: "Max 420 mL of 2%", ok: false, harm: 35, pit: "dose-error", why: "mg confused with mL — toxic." },
          { t: "Inject anaesthetic straight into the abscess", ok: false, harm: 20, pit: "inject-pus", why: "Works poorly in pus; spreads bacteria." },
          { t: "Aspirate only, no incision", ok: false, harm: 10, why: "Pus needs incision and drainage." }
        ] },
      { type: "choose", tag: "Why?", q: "Why block away from the pus?", sec: "patho",
        teach: "Local anaesthetics work poorly in pus because the acidic environment keeps the drug ionised; a regional block away from infection works better and avoids spreading bacteria along the needle.",
        options: [
          { t: "Acidic pus keeps the anaesthetic ionised; a distant block works and doesn't spread infection", ok: true, why: "Explains nerve block choice.", ref: "Merck" },
          { t: "Pus dilutes the drug", ok: false, why: "Acidity ionises the drug." },
          { t: "It's less painful to inject pus", ok: false, why: "It works poorly and spreads bacteria." },
          { t: "No reason", ok: false, why: "It is acidity and spread of bacteria." }
        ] },
      { type: "choose", tag: "Next patient", scene: "<p><b>Swelling under the jaw, fever 39 °C, muffled voice.</b></p>", q: "Now?", sec: "scenarios",
        teach: "Do not drain in the chair — ED, airway, IV antibiotics, OMFS.",
        options: [
          { t: "Don't drain in the chair — secure airway, IV antibiotics, urgent OMFS/ENT", ok: true, why: "Deep-space infection threatens the airway.", ref: "Merck" },
          { t: "Drain it in the dental chair", ok: false, harm: 30, pit: "deep", why: "Muffled voice = deep space." },
          { t: "Oral amoxicillin and home", ok: false, harm: 30, pit: "deep", why: "The airway is at risk at home." },
          { t: "IANB and extract the tooth", ok: false, harm: 25, pit: "deep", why: "Airway first, not extraction." }
        ] }
    ],
    debrief: `<ul><li><b>Drain in the chair</b> only localised fluctuant abscess; fever/muffled voice/stridor → ED.</li>
      <li><b>Lignocaine with adrenaline 7 mg/kg</b> (max 500 mg); 2% = 20 mg/mL.</li>
      <li><b>Block away from pus;</b> incise to bone, haemostat, irrigate.</li>
      <li><b>Rinses, ibuprofen, amoxicillin;</b> review 1–2 days.</li></ul>`
  });

  /* ===================== 3. ANUG / noma ===================== */
  add({
    id: "anug-exam-week-smoker", chapter: "necrotising-gingivitis-noma", chapterTitle: "Necrotising Gingivitis (ANUG) and Noma",
    title: "Exam week, bleeding gums", teaser: "A 21-year-old student who smokes has suddenly painful, bleeding gums with grey ulcers and terrible breath, in the middle of exam week. No dentist for three days — and a malnourished child's cheek is swelling in the next bed.", specialty: "Dental", hue: 345, level: 3, diff: 2, band: 3,
    badge: "Punched-Out Papillae", diagnosis: "Acute necrotising ulcerative gingivitis (ANUG)",
    patient: "Student, 21, smoker", setting: "District hospital OPD, Trongsa",
    vitals: { Temp: "37.8 °C", HR: "90", BP: "118/74", Weight: "58 kg" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise ANUG", stages: [3] },
      { t: "Treat with debridement, rinses and correct antibiotic", stages: [4] },
      { t: "Catch noma early in a child", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Metronidazole dose errors." },
      { id: "late-noma", t: "Missing early noma." },
      { id: "smoke", t: "Ignoring smoking and stress." }
    ],
    intro: "<p>A 21-year-old student who smokes has <b>sudden painful bleeding gums</b>, <b>grey ulcers</b> and <b>foul breath</b> during exam week.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset and triggers", a: "<b>Sudden; exams, little sleep, smoking more.</b>", k: "key", why: "Stress, sleep loss, smoking.", sec: "glance" },
        { t: "HIV risk", a: "Never tested.", k: "ok", why: "Immunosuppression risk factor.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Gums", a: "<b>Punched-out ulcers of the interdental papillae with grey pseudomembrane.</b>", k: "key", why: "Pathognomonic.", sec: "presentation" },
        { t: "Nodes, breath", a: "Tender nodes; foul breath.", k: "ok", why: "Typical.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HIV test (consented)", tier: 2, tat: 30, a: "<b>Negative.</b>", k: "key", why: "Underlying immunosuppression.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Sudden painful bleeding gums, punched-out papillae, grey slough.", sec: "glance",
        teach: "ANUG: sudden painful bleeding gums, punched-out ulcers of papillae with grey pseudomembrane, foul breath, nodes, sometimes fever. Risks: smoking, stress, sleep loss, malnutrition, HIV.",
        options: [
          { t: "Acute necrotising ulcerative gingivitis", ok: true, why: "Pathognomonic punched-out papillae.", ref: "Merck" },
          { t: "Simple gingivitis — brush harder", ok: false, harm: 15, why: "Necrotic ulcers need treatment." },
          { t: "Herpetic stomatitis", ok: false, harm: 10, why: "Papillary necrosis, not vesicles." },
          { t: "Scurvy", ok: false, harm: 10, why: "Punched-out papillae, acute onset." }
        ] },
      { type: "choose", tag: "Treat", q: "No dentist for 3 days.", sec: "manage", heal: 15,
        teach: "Gentle debridement over days; warm saline hourly or chlorhexidine 0.12%/H2O2 1.5% twice daily; nutrition, fluids, rest; stop smoking. If debridement delayed: metronidazole 500 mg 8-hourly (or amoxicillin 500 mg 8-hourly) until 72 h after symptoms resolve.",
        options: [
          { t: "Chlorhexidine rinses, soft brushing, metronidazole 500 mg 8-hourly (debridement delayed), rest, stop smoking", ok: true, why: "Correct while awaiting debridement.", ref: "Merck" },
          { t: "Metronidazole 5,000 mg 8-hourly", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 500 mg." },
          { t: "Antibiotics only; keep smoking", ok: false, harm: 15, pit: "smoke", why: "Stop smoking; local care." },
          { t: "Steroid mouthwash", ok: false, harm: 15, why: "Debride and disinfect instead." }
        ] },
      { type: "choose", tag: "Why?", q: "Why now?", sec: "patho",
        teach: "Lowered host defence (malnutrition, measles, HIV, stress, sleep loss, smoking) and poor hygiene allow mixed anaerobic and spirochaete infection → gum necrosis.",
        options: [
          { t: "Stress, sleep loss and smoking lowered defences, letting anaerobes and spirochaetes invade", ok: true, why: "Explains supportive measures.", ref: "Merck" },
          { t: "Vitamin C deficiency", ok: false, why: "It is an anaerobic infection." },
          { t: "Allergy to toothpaste", ok: false, why: "It is infective necrosis." },
          { t: "Autoimmune disease", ok: false, why: "It is anaerobic and spirochaete infection." }
        ] },
      { type: "choose", tag: "Noma", scene: "<p><b>A malnourished 3-year-old</b> after measles has a gum ulcer and cheek swelling.</p>", q: "Now?", sec: "manage",
        teach: "Noma stage 2: antibiotics, mouthwash, nutrition rehabilitation (SAM protocol), treat measles/HIV. Early treatment heals without scarring; late → gangrene, surgery.",
        options: [
          { t: "Early noma — antibiotics, mouthwash, SAM nutrition rehabilitation; treat underlying infection", ok: true, why: "Early treatment prevents gangrene.", ref: "WHO noma; Merck" },
          { t: "Wait for black gangrene before acting", ok: false, harm: 30, pit: "late-noma", why: "Treat at the early stage." },
          { t: "Mouthwash only", ok: false, harm: 20, pit: "late-noma", why: "Needs antibiotics and nutrition." },
          { t: "Discharge with vitamins", ok: false, harm: 25, pit: "late-noma", why: "Noma kills without treatment." }
        ] }
    ],
    debrief: `<ul><li><b>ANUG:</b> punched-out papillae, grey slough, foul breath.</li>
      <li><b>Debride, rinses, rest, stop smoking;</b> metronidazole 500 mg 8-hourly if debridement delayed.</li>
      <li><b>Child + malnutrition/measles + gum ulcer + cheek swelling</b> = early noma.</li>
      <li><b>Early noma:</b> antibiotics, mouthwash, SAM care — heals without scarring.</li></ul>`
  });

  /* ===================== 4. Spondylodiscitis ===================== */
  add({
    id: "spondylodiscitis-uti-diabetic", chapter: "spondylodiscitis", chapterTitle: "Spondylodiscitis (vertebral osteomyelitis and discitis)",
    title: "Back pain worse at night", teaser: "A 65-year-old diabetic has three weeks of constant low back pain, worse at night, after a recent UTI. CRP is 120 and he has no fever. Cultures and biopsy come before antibiotics — unless his legs weaken.", specialty: "Infectious disease", hue: 160, level: 3, diff: 3, band: 3,
    badge: "Cultures Before Cefs", diagnosis: "Pyogenic spondylodiscitis (lumbar)",
    patient: "Man, 65, type 2 diabetes", setting: "District hospital medical ward, Samtse",
    vitals: { Temp: "37.4 °C", HR: "96", BP: "134/80", CRP: "120 mg/L" }, start: 55, target: 145,
    objectives: [
      { t: "Suspect spondylodiscitis", stages: [3] },
      { t: "Sample, then treat for 6 weeks", stages: [4] },
      { t: "Act on neurological deficit", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Ceftriaxone dose errors." },
      { id: "blind-abx", t: "Antibiotics before samples in stable patients." },
      { id: "miss-tb", t: "Forgetting TB." }
    ],
    intro: "<p>A 65-year-old diabetic has <b>3 weeks of constant low back pain, worse at night</b>, after a <b>recent UTI</b>. CRP 120.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain pattern", a: "<b>Constant, worse at night, not relieved by rest.</b>", k: "key", why: "Not mechanical.", sec: "presentation" },
        { t: "Recent infection", a: "<b>UTI 4 weeks ago.</b>", k: "key", why: "Bacteraemia source.", sec: "presentation" },
        { t: "Weight loss, TB contact", a: "None.", k: "ok", why: "TB clues.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Spine", a: "<b>Tender at L3–L4; paraspinal spasm.</b>", k: "key", why: "Spinal tenderness 78–97%.", sec: "presentation" },
        { t: "Legs, bladder", a: "<b>Normal power and sensation.</b>", k: "key", why: "Deficit = emergency.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood cultures × 2", tier: 2, tat: 2880, a: "<b>Taken.</b>", k: "key", why: "Before antibiotics.", sec: "manage" },
        { t: "MRI spine", tier: 3, tat: 1440, a: "<b>L3–L4 discitis with end-plate oedema.</b>", k: "key", why: "MRI; X-ray late.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Night pain, tenderness, CRP 120, recent UTI.", sec: "glance",
        teach: "Think spondylodiscitis in constant back pain worse at night, spinal tenderness, raised CRP/ESR, or after recent bacteraemia, urinary or skin infection. Fever in only about half. S. aureus ≥ 50%. In Bhutan always consider TB.",
        options: [
          { t: "Spondylodiscitis (consider TB too)", ok: true, why: "Classic pattern after a UTI.", ref: "Merck; Diagnostics 2026" },
          { t: "Mechanical back pain — NSAIDs", ok: false, harm: 25, why: "Night pain, CRP 120, tenderness." },
          { t: "No fever, so no infection", ok: false, harm: 20, why: "Fever occurs in only about half." },
          { t: "Kidney stone", ok: false, harm: 10, why: "Spinal tenderness and MRI findings." }
        ] },
      { type: "choose", tag: "Treat", q: "Stable, neurologically intact.", sec: "manage", heal: 15,
        teach: "Stable: blood cultures; hold antibiotics until biopsy (bacterial culture, AFB, Xpert Ultra, histology). Then ceftriaxone 2 g IV daily (STG 1 g 12-hourly) + cloxacillin 2 g IV 6-hourly; tailor; total ~6 weeks (IDSA 4–6).",
        options: [
          { t: "Cultures and biopsy (culture, AFB, Xpert) first; then ceftriaxone 2 g daily + cloxacillin 2 g 6-hourly; ~6 weeks", ok: true, why: "Sample first, then targeted long course.", ref: "Merck; IDSA" },
          { t: "Ceftriaxone 20 g daily", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 2 g daily." },
          { t: "Start antibiotics before any samples", ok: false, harm: 15, pit: "blind-abx", why: "He is stable — biopsy first." },
          { t: "5 days of oral antibiotics", ok: false, harm: 20, why: "It needs about 6 weeks of treatment." }
        ] },
      { type: "choose", tag: "Why?", q: "How did a UTI reach his spine?", sec: "patho",
        teach: "Bacteraemia (skin, urine, IV drugs, endocarditis, lines) seeds the vertebral end-plate → spreads to the disc and adjacent vertebra → outward to paravertebral/epidural space.",
        options: [
          { t: "Bacteraemia seeded the vertebral end-plate and spread to the disc", ok: true, why: "It is the haematogenous route.", ref: "Merck" },
          { t: "Direct spread through the skin", ok: false, why: "It is haematogenous seeding." },
          { t: "Muscle strain", ok: false, why: "It is infection via the blood." },
          { t: "Degeneration", ok: false, why: "It is infection carried in blood." }
        ] },
      { type: "choose", tag: "Deficit", scene: "<p><b>Day 3:</b> new leg weakness and urinary retention, fever 38.8 °C.</p>", q: "Now?", sec: "manage",
        teach: "Neurological deficit or sepsis: blood cultures, then immediate empirical antibiotics; urgent MRI and spinal surgery (decompression/drainage) — epidural abscess or cord compression.",
        options: [
          { t: "Immediate antibiotics; urgent MRI; spinal surgery referral for decompression", ok: true, why: "Cord compression is an emergency.", ref: "Merck" },
          { t: "Wait for biopsy results", ok: false, harm: 30, why: "Deficit needs immediate treatment." },
          { t: "Physiotherapy", ok: false, harm: 25, why: "He needs emergency decompression." },
          { t: "Start TB drugs only", ok: false, harm: 20, pit: "miss-tb", why: "Treat empirically and decompress." }
        ] }
    ],
    debrief: `<ul><li><b>Constant night back pain + tenderness + CRP</b> after infection → spondylodiscitis; fever in only half.</li>
      <li><b>Stable:</b> cultures and biopsy (culture, AFB, Xpert) before antibiotics.</li>
      <li><b>Ceftriaxone 2 g + cloxacillin 2 g 6-hourly,</b> ~6 weeks; think TB.</li>
      <li><b>Leg weakness</b> → immediate antibiotics, MRI, surgery.</li></ul>`
  });

  /* ===================== 5. Cutaneous larva migrans ===================== */
  add({
    id: "clm-barefoot-sole", chapter: "cutaneous-larva-migrans", chapterTitle: "Cutaneous Larva Migrans, Myiasis & Tungiasis",
    title: "The wandering line", teaser: "A 9-year-old who plays barefoot by the river has an intensely itchy red line winding across his sole. It moves a little each day. Grandmother wants to cut it out.", specialty: "Dermatology", hue: 70, level: 3, diff: 2, band: 3,
    badge: "Footwear and Albendazole", diagnosis: "Cutaneous larva migrans",
    patient: "Boy, 9", setting: "District hospital OPD, Sarpang",
    vitals: { Temp: "36.8 °C", HR: "88", Weight: "26 kg", BP: "102/64" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise cutaneous larva migrans", stages: [3] },
      { t: "Treat and prevent", stages: [4] },
      { t: "Manage myiasis and tungiasis", stages: [6] }
    ],
    pitfalls: [
      { id: "cut", t: "Cutting or burning the track." },
      { id: "larvae", t: "Leaving larvae behind." },
      { id: "tetanus", t: "Forgetting tetanus." }
    ],
    intro: "<p>A 9-year-old who <b>plays barefoot by the river</b> has an <b>intensely itchy, winding red line on his sole</b> that moves a little each day.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Exposure", a: "<b>Barefoot on warm sand and soil where dogs roam.</b>", k: "key", why: "Hookworm larvae in soil.", sec: "glance" },
        { t: "Movement", a: "<b>Track moves a few cm a day.</b>", k: "key", why: "Migrating larva.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Sole", a: "<b>Raised, serpiginous red track; scratch marks.</b>", k: "key", why: "Classic CLM.", sec: "glance" },
        { t: "Secondary infection", a: "No pus.", k: "ok", why: "Treat if infected.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 1, a: "<b>No tests needed.</b>", k: "key", why: "Diagnosis is clinical.", sec: "glance" },
        { t: "Skin biopsy", tier: 3, tat: 4320, a: "Not useful.", k: "low", why: "The track itself makes the diagnosis.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Itchy winding track moving daily on the sole.", sec: "glance",
        teach: "Cutaneous larva migrans: itchy, winding red track moving up to a few cm a day, usually on the feet; from hookworm larvae in contaminated soil or sand.",
        options: [
          { t: "Cutaneous larva migrans", ok: true, why: "Moving serpiginous track after soil contact.", ref: "Merck; WHO" },
          { t: "Fungal infection", ok: false, harm: 15, why: "Moving track, not ringworm." },
          { t: "Tungiasis", ok: false, harm: 15, why: "Tungiasis is a white lump with a black dot." },
          { t: "Scabies", ok: false, harm: 15, why: "Single long migrating track." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Treat even though self-limited (itch, infection). Oral albendazole or ivermectin (albendazole 400 mg on NEML; ivermectin not); topical thiabendazole 10–15% alternative; antihistamine for itch; footwear.",
        options: [
          { t: "Oral albendazole (NEML 400 mg, per formulary); antihistamine; wear shoes", ok: true, why: "Effective treatment and prevention.", ref: "Merck" },
          { t: "Cut out the track", ok: false, harm: 25, pit: "cut", why: "Not a treatment — scars; use albendazole." },
          { t: "Antibiotics only", ok: false, harm: 20, why: "Antibiotics don't kill the larva." },
          { t: "Steroid cream only", ok: false, harm: 20, why: "Steroid cream doesn't kill the larva." }
        ] },
      { type: "choose", tag: "Why?", q: "Why doesn't it go deeper?", sec: "patho",
        teach: "Dog and cat hookworm larvae from warm moist soil or sand enter bare skin and wander in the epidermis — producing the itchy track; scratching invites bacterial infection.",
        options: [
          { t: "Dog/cat hookworm larvae from soil wander in the epidermis, making the track", ok: true, why: "Explains the superficial track.", ref: "Merck" },
          { t: "It's a fungus spreading", ok: false, why: "It is a hookworm larva, not fungus." },
          { t: "A worm laying eggs", ok: false, why: "It is a wandering larva, not an adult." },
          { t: "An allergic rash", ok: false, why: "It is a living larva, not allergy." }
        ] },
      { type: "choose", tag: "Other patients", q: "Which is right?", sec: "scenarios",
        teach: "Myiasis (maggots in a wound): remove every larva, debride, antibiotics if infected, tetanus, nursing care. Tungiasis (white lumps with black dot on feet): sterile removal of the flea, antibiotics if infected. Check tetanus vaccination.",
        options: [
          { t: "Maggots in a sacral ulcer → remove all larvae, debride, antibiotics, tetanus; tungiasis → sterile flea removal", ok: true, why: "Complete removal and tetanus.", ref: "Merck; WHO" },
          { t: "Remove only the visible maggots", ok: false, harm: 25, pit: "larvae", why: "Every larva must be removed." },
          { t: "No tetanus check", ok: false, harm: 20, pit: "tetanus", why: "Always check tetanus vaccination." },
          { t: "Squeeze tungiasis lumps", ok: false, harm: 20, why: "Sterile removal of the whole flea." }
        ] }
    ],
    debrief: `<ul><li><b>Itchy winding track</b> moving daily on the feet = CLM.</li>
      <li><b>Albendazole or ivermectin;</b> antihistamine; footwear.</li>
      <li><b>Never cut or burn</b> the track.</li>
      <li><b>Myiasis/tungiasis:</b> remove every larva/flea; tetanus.</li></ul>`
  });
})();
