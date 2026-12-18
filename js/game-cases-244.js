/* Clinical Quest cases, set 244 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — infections 2.
   Lyme disease in a returned student (vs scrub typhus), cutaneous leishmaniasis on the face of a returning worker,
   a wild-boar trichinellosis cluster, cat-scratch node mistaken for TB, cryptosporidiosis in advanced HIV.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are
   labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Lyme disease ===================== */
  add({
    id: "lyme-student-europe-ring-facial-palsy", chapter: "lyme-disease", chapterTitle: "Lyme Disease",
    title: "An expanding ring after a forest holiday", teaser: "A 22-year-old Bhutanese student returns from a summer course in central Europe. Ten days after a tick bite in a forest, she has a 9 cm expanding red ring with central clearing on her thigh, and today her left face droops. Her ELISA was negative.", specialty: "Infectious disease", hue: 10, level: 3, diff: 5, band: 6,
    badge: "Treat the Rash", diagnosis: "Early disseminated Lyme disease with facial palsy",
    patient: "Woman, 22", setting: "Medical OPD, JDWNRH",
    vitals: { Temp: "37.8", HR: "88", "ECG PR": "180 ms", Weight: "54 kg" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated Borrelia spreads to heart, nerves and joints." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat by stage", stages: [5, 6] },
      { t: "Special groups", stages: [7] }
    ],
    pitfalls: [
      { id: "test", t: "Waiting for serology before treating erythema migrans." },
      { id: "dose", t: "Antibiotic dose error." }
    ],
    intro: "<p>A 22-year-old back from <b>European forests</b> with an <b>expanding ring with central clearing</b> and new <b>facial palsy</b>; ELISA negative.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Travel, tick, timing, symptoms", a: "<b>Tick removed after about 2 days attached in a German forest; ring appeared 10 days later; fever, aches, headache; left face drooped this morning; no palpitations.</b>", k: "key", min: 1, why: "Ixodes needs > 36 h attached; rash 3–32 days after bite; facial palsy = dissemination.", sec: "presentation" },
        { t: "Eschar, Bhutan exposure", a: "No black eschar; she has been back only 3 days and not in fields.", k: "ok", min: 1, why: "In Bhutan, fever and rash after a bite is more likely scrub typhus — look for an eschar.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Rash, other rings, face, neck, heart", a: "<b>9 cm expanding erythema with central clearing on the thigh plus two smaller rings; left LMN facial palsy; neck supple; pulse regular.</b>", k: "key", min: 1, why: "Multiple rings and facial palsy are early disseminated disease.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 15, a: "<b>PR 180 ms, no AV block.</b>", k: "key", why: "Carditis causes fluctuating AV block.", sec: "invest" }
      ] },
      { type: "choose", tag: "Serology", q: "The ELISA is negative. Meaning?", sec: "invest",
        teach: "Erythema migrans is diagnosed by eye — antibodies are often negative in the first weeks, so treat the rash, don't test it.",
        options: [
          { t: "Early antibodies are often negative — treat on the rash", ok: true, why: "Erythema migrans is a clinical diagnosis.", ref: "Lyme chapter (Merck)" },
          { t: "Negative test excludes Lyme", ok: false, harm: 25, pit: "test", why: "Early serology is often negative." },
          { t: "Repeat serology in 6 weeks before treating", ok: false, harm: 25, pit: "test", why: "Delay allows Borrelia to spread." },
          { t: "It's scrub typhus", ok: false, harm: 15, why: "No eschar; exposure was in a European forest." }
        ] },
      { type: "choose", tag: "Palsy", q: "Facial palsy, no meningitis, normal ECG. Treatment?", sec: "drugs",
        teach: "Erythema migrans: doxycycline 100 mg twice daily 10–14 days (or amoxicillin 500 mg three times daily or cefuroxime 500 mg twice daily 14 days). Meningitis: ceftriaxone 2 g IV daily 14–21 days (or oral doxycycline). Facial palsy is neurological Lyme. STANDARD (not in chapter): isolated facial palsy is treated with oral doxycycline for 14–21 days.",
        options: [
          { t: "Oral doxycycline 100 mg twice daily", ok: true, why: "Doxycycline treats early disseminated disease including palsy.", ref: "Lyme chapter (CDC; Merck)" },
          { t: "Doxycycline 1000 mg twice daily", ok: false, harm: 30, pit: "dose", why: "That is a tenfold overdose." },
          { t: "Steroids alone as for Bell palsy", ok: false, harm: 20, why: "Lyme palsy needs antibiotics." },
          { t: "No antibiotics — wait for serology", ok: false, harm: 25, pit: "test", why: "Treat on clinical grounds." }
        ] },
      { type: "choose", tag: "Carditis", multi: true, scene: "<p>A week later she feels faint; ECG shows <b>PR 320 ms</b> fluctuating to <b>complete heart block</b>.</p>", q: "Select all correct.", sec: "manage",
        teach: "Carditis: ceftriaxone 2 g daily; oral if mild (PR < 300 ms); temporary pacing for complete block. Cardiac ~8%; fluctuating AV block.",
        options: [
          { t: "Admit; IV ceftriaxone 2 g daily", ok: true, why: "PR over 300 ms and complete block need IV therapy.", ref: "Lyme chapter (Merck)" },
          { t: "Temporary pacing for complete block", ok: true, why: "Listed for complete block.", ref: "Lyme chapter (Merck)" },
          { t: "Cardiac monitoring", ok: true, why: "Block fluctuates. STANDARD (not in chapter)." },
          { t: "Permanent pacemaker immediately", ok: false, harm: 15, why: "Lyme block is usually reversible; temporary pacing first." }
        ] },
      { type: "choose", tag: "Arthritis", q: "Untreated, months later a swollen knee (swelling > pain). Treatment?", sec: "drugs",
        teach: "Arthritis: oral antibiotic 28 days. Persistent fatigue after treatment: more antibiotics do not help. Joints ~60% untreated.",
        options: [
          { t: "Oral antibiotic for 28 days", ok: true, why: "The chapter's arthritis course.", ref: "Lyme chapter (Merck)" },
          { t: "Antibiotics for 7 days", ok: false, harm: 15, why: "Lyme arthritis needs 28 days." },
          { t: "Months of antibiotics for later fatigue", ok: false, harm: 15, why: "More antibiotics don't help post-treatment fatigue." },
          { t: "Steroid injection without antibiotics", ok: false, harm: 20, why: "Infection must be treated." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>Her <b>6-year-old cousin, 20 kg</b>, on the same trip has a single erythema migrans.</p>", q: "Dose?", sec: "populations",
        teach: "Children: amoxicillin 50 mg/kg/day in 3 doses (max 500 mg/dose) × 14 days. 50 × 20 = 1000 mg/day ÷ 3 ≈ 333 mg. Doxycycline 4.4 mg/kg/day ÷ 2; Merck avoids < 8 y. Pregnancy: amoxicillin.",
        options: [
          { t: "Amoxicillin 50 mg/kg/day = 1000 mg/day in 3 doses (~333 mg each) × 14 days", ok: true, why: "Correct paediatric arithmetic, under the 500 mg cap.", ref: "Lyme chapter (CDC)" },
          { t: "Amoxicillin 1000 mg three times daily", ok: false, harm: 25, pit: "dose", why: "Three times the daily dose; exceeds the 500 mg cap." },
          { t: "Amoxicillin 33 mg three times daily", ok: false, harm: 15, pit: "dose", why: "That is a tenfold under-dose." },
          { t: "No treatment for children", ok: false, harm: 20, why: "Children with Lyme are treated too." }
        ] }
    ],
    debrief: `<ul><li><b>Erythema migrans is diagnosed by eye</b>; early serology often negative.</li>
      <li>Doxycycline 100 mg BID; child amoxicillin 50 mg/kg/day ÷ 3 (max 500/dose).</li>
      <li><b>Carditis:</b> PR &gt; 300 or block → IV ceftriaxone 2 g, temporary pacing.</li>
      <li>Arthritis 28 days. In Bhutan, bite + fever + rash → scrub typhus first.</li></ul>`
  });

  /* ===================== 2. Cutaneous leishmaniasis ===================== */
  add({
    id: "cl-gulf-worker-face-ulcer-antimony", chapter: "cutaneous-leishmaniasis", chapterTitle: "Cutaneous Leishmaniasis (incl. PKDL)",
    title: "A painless ulcer that won't heal", teaser: "A 34-year-old man returned from construction work in the Middle East with a painless ulcer on his cheek with a raised red rim, growing for 3 months despite two antibiotic courses. Not every ulcer is bacterial.", specialty: "Infectious disease", hue: 25, level: 3, diff: 5, band: 6,
    badge: "Smear the Rim", diagnosis: "Old World cutaneous leishmaniasis on the face",
    patient: "Man, 34, 60 kg", setting: "Dermatology clinic, JDWNRH",
    vitals: { Temp: "36.9", Weight: "60 kg", ECG: "normal QTc", Ulcer: "2.5 cm" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Facial lesions scar and disfigure while the label is wrong." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Decide and dose", stages: [5, 6] },
      { t: "Special groups", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "More antibiotics for a leishmanial ulcer." },
      { id: "dose", t: "Antimony or miltefosine dose error." }
    ],
    intro: "<p>A 34-year-old back from the <b>Middle East</b> with a <b>painless facial ulcer with raised rim</b> for 3 months.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Travel, sandflies, onset, pain, nose", a: "<b>Two years of outdoor night work in the Middle East; many insect bites; papule became a painless ulcer over months. No nasal blockage or bleeding.</b>", k: "key", min: 1, why: "Endemic area and sandfly exposure; nasal symptoms suggest mucosal disease.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ulcer, nodes, nose and mouth", a: "<b>2.5 cm ulcer with raised red indurated border on the left cheek; small local node; nasal and oral mucosa normal.</b>", k: "key", min: 1, why: "Classic ulcer; mucosa normal.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Slit-skin smear or biopsy from the rim, PCR", tier: 3, tat: 120, a: "<b>Amastigotes on smear from the rim; PCR: L. major/tropica group. TB culture negative.</b>", k: "key", why: "Smear, biopsy or PCR confirm.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "A painless ulcer with a raised red rim that won't heal for weeks, from an endemic area = CL until smear or biopsy says otherwise. Skin TB/atypical mycobacteria: biopsy, culture.",
        options: [
          { t: "Cutaneous leishmaniasis", ok: true, why: "Amastigotes on smear confirm it.", ref: "CL chapter (Merck)" },
          { t: "Bacterial ulcer — third antibiotic", ok: false, harm: 20, pit: "abx", why: "The smear shows Leishmania, not bacteria." },
          { t: "Skin TB", ok: false, harm: 10, why: "Culture negative and smear positive for Leishmania." },
          { t: "Basal cell carcinoma", ok: false, harm: 10, why: "The smear shows amastigotes, not BCC." }
        ] },
      { type: "choose", tag: "Treat?", q: "Does a facial lesion need treatment?", sec: "manage",
        teach: "Small, uncomplicated, healing lesions not from mucosal-risk species can be observed. Systemic for mucosal-risk species, many/large/disfiguring lesions, face/ears/joints, or weak immunity.",
        options: [
          { t: "Yes — face is an indication for systemic treatment", ok: true, why: "Facial lesions risk disfigurement.", ref: "CL chapter (Merck; CDC)" },
          { t: "Observe — all CL heals", ok: false, harm: 20, why: "Face is an indication to treat." },
          { t: "Surgical excision", ok: false, harm: 15, why: "Excision is not the listed approach." },
          { t: "Antibiotics", ok: false, harm: 20, pit: "abx", why: "Antibiotics don't treat Leishmania." }
        ] },
      { type: "choose", tag: "Dose", multi: true, q: "He weighs 60 kg. Which regimens are correct? Select all.", sec: "drugs",
        teach: "Pentavalent antimony 20 mg Sb/kg/day IV/IM × 20 days (cardiotoxic; not on NEML). Miltefosine ≥ 45 kg: 50 mg three times daily × 28 days (≥ 12 y; not in pregnancy; contraception 5 months). Liposomal amphotericin B 3 mg/kg/day IV × 6–10+ doses (NEML).",
        options: [
          { t: "Antimony 20 × 60 = 1,200 mg Sb daily × 20 days, with ECG monitoring", ok: true, why: "20 mg Sb/kg/day; cardiotoxic, so monitor ECG.", ref: "CL chapter (CDC; Merck)" },
          { t: "Miltefosine 50 mg three times daily × 28 days", ok: true, why: "This is the dose for 45 kg or more.", ref: "CL chapter (CDC)" },
          { t: "Liposomal amphotericin B 3 mg/kg = 180 mg daily (NEML)", ok: true, why: "3 mg/kg × 60 kg = 180 mg daily.", ref: "CL chapter (CDC)" },
          { t: "Antimony 12,000 mg Sb daily", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose — fatal cardiotoxicity." }
        ] },
      { type: "choose", tag: "Local", q: "His brother has one small healing lesion on the forearm, same exposure.", sec: "manage",
        teach: "Small, uncomplicated, healing lesions not from mucosal-risk species can be observed. Local: cryotherapy, heat therapy, topical paromomycin, intralesional antimony — no standard regimen.",
        options: [
          { t: "Observe or local therapy (cryotherapy, heat, intralesional)", ok: true, why: "Small healing non-facial lesions can be observed or treated locally.", ref: "CL chapter (Merck; CDC)" },
          { t: "Systemic antimony for 20 days", ok: false, harm: 15, why: "Cardiotoxic systemic therapy isn't needed here." },
          { t: "Amputate the forearm lesion widely", ok: false, harm: 20, why: "Wide excision is not indicated." },
          { t: "Antibiotics", ok: false, harm: 15, pit: "abx", why: "Antibiotics don't treat Leishmania." }
        ] },
      { type: "choose", tag: "Pregnancy", scene: "<p>His <b>pregnant wife</b> develops a facial lesion.</p>", q: "Choice?", sec: "populations",
        teach: "Pregnancy: liposomal amphotericin B; miltefosine contraindicated. PKDL after kala-azar: national programme. Prevention: nets, repellents, spraying.",
        options: [
          { t: "Liposomal amphotericin B; miltefosine is contraindicated", ok: true, why: "The chapter's pregnancy choice.", ref: "CL chapter (Merck; CDC)" },
          { t: "Miltefosine 28 days", ok: false, harm: 30, why: "Contraindicated in pregnancy." },
          { t: "Antimony is safest", ok: false, harm: 20, why: "Liposomal amphotericin is the listed option." },
          { t: "No treatment during pregnancy for a facial lesion", ok: false, harm: 10, why: "Liposomal amphotericin is an option." }
        ] }
    ],
    debrief: `<ul><li><b>Painless ulcer with raised rim</b> after endemic travel → smear/biopsy from the rim.</li>
      <li><b>Face</b>, large, many, mucosal-risk, immunosuppressed → systemic treatment.</li>
      <li>Antimony 20 mg Sb/kg/day × 20 (ECG); miltefosine ≥ 45 kg 50 mg TID × 28; LAmB 3 mg/kg/day.</li>
      <li><b>Pregnancy:</b> LAmB; no miltefosine.</li></ul>`
  });

  /* ===================== 3. Trichinellosis ===================== */
  add({
    id: "trich-wild-boar-cluster-eyelids", chapter: "trichinellosis", chapterTitle: "Trichinellosis (Trichinosis)",
    title: "Swollen eyelids after the wild-boar feast", teaser: "Ten days after a village feast of smoked wild-boar meat, a 40-year-old farmer has fever, swollen eyelids, severe muscle pain and eosinophils 4.2. Three neighbours who shared the meat are ill too. Smoking did not make it safe.", specialty: "Infectious disease", hue: 95, level: 3, diff: 5, band: 6,
    badge: "Ask About the Meat", diagnosis: "Trichinellosis outbreak from smoked wild boar",
    patient: "Man, 40", setting: "District hospital, Zhemgang",
    vitals: { Temp: "38.8", HR: "108", Eos: "4.2 ×10⁹/L", CK: "2400 U/L" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Heavy infection can involve heart and brain." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Public health", stages: [7] }
    ],
    pitfalls: [
      { id: "foodpoison", t: "Dismissing it as food poisoning." },
      { id: "severe", t: "Missing myocarditis." }
    ],
    intro: "<p>A 40-year-old with <b>fever, periorbital swelling, myalgia</b> and <b>eosinophilia</b> 10 days after <b>smoked wild boar</b>; neighbours ill.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Meat, timing, gut symptoms, others ill", a: "<b>Ate smoked wild boar at a feast 10 days ago; diarrhoea and cramps in week 1 ('food poisoning'); now fever, swollen eyes, aching muscles when chewing and breathing. Three neighbours similar.</b>", k: "key", min: 1, why: "Gut upset week 1, then eyelid swelling, myalgia and fever weeks 2–6; cluster.", sec: "presentation" },
        { t: "Chest pain, palpitations, confusion", a: "Mild palpitations; no chest pain or confusion.", k: "ok", min: 1, why: "Heavy infection causes myocarditis and encephalitis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Eyes, muscles, heart, neuro", a: "<b>Bilateral eyelid oedema, subconjunctival haemorrhages; tender calves and masseters; regular tachycardia; no focal signs.</b>", k: "key", min: 1, why: "Typical eye and muscle findings.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, CK, ECG, troponin", tier: 2, tat: 60, a: "<b>Eosinophils 4.2; CK 2400; ECG sinus tachycardia; troponin normal.</b>", k: "key", why: "Eosinophils and CK rise; check the heart.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Fever, swollen eyelids, muscle pain and eosinophilia 1–2 weeks after undercooked pork, wild boar or bear — especially if others who shared it are ill — = trichinellosis. Smoking and salting do not reliably kill larvae. Polymyositis has similar muscle symptoms.",
        options: [
          { t: "Trichinellosis from the wild boar", ok: true, why: "Classic triad with eosinophilia and a cluster.", ref: "Trichinellosis chapter (Merck; Sweidan 2026)" },
          { t: "Food poisoning", ok: false, harm: 20, pit: "foodpoison", why: "Week 1 gut upset was only the first stage." },
          { t: "Polymyositis", ok: false, harm: 10, why: "The meat, cluster and eosinophilia point to Trichinella." },
          { t: "Typhoid", ok: false, harm: 10, why: "Eyelid oedema and eosinophilia fit Trichinella." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "drugs",
        teach: "Albendazole or mebendazole to clear adult worms from the gut; analgesics for muscle pain. Albendazole on NEML (dose per monograph). STANDARD (not in chapter): adult albendazole 400 mg twice daily for 8–14 days.",
        options: [
          { t: "Albendazole (dose per monograph)", ok: true, why: "Albendazole clears the adult worms.", ref: "Trichinellosis chapter (Merck)" },
          { t: "Analgesia for muscle pain", ok: true, why: "Analgesia is listed supportive care.", ref: "Trichinellosis chapter (Merck)" },
          { t: "Monitor heart and neuro status", ok: true, why: "Heavy infection can cause myocarditis and encephalitis.", ref: "Trichinellosis chapter (Merck)" },
          { t: "Antibiotics for 'meat infection'", ok: false, harm: 15, why: "Trichinella is a nematode, not bacterial." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p>A neighbour develops <b>chest pain, arrhythmia and raised troponin</b>.</p>", q: "Add?", sec: "drugs",
        teach: "Severe allergic, heart or brain involvement: prednisone for 3–4 days, then taper over 10–14 days. Admit severe cases (34% hospitalised).",
        options: [
          { t: "Admit; corticosteroid (prednisolone) 3–4 days then taper over 10–14 days, with albendazole", ok: true, why: "Steroids for heart involvement per chapter.", ref: "Trichinellosis chapter (Merck)" },
          { t: "Steroids alone without albendazole", ok: false, harm: 15, why: "Give with the anthelmintic. STANDARD (not in chapter)." },
          { t: "Discharge with paracetamol", ok: false, harm: 30, pit: "severe", why: "Myocarditis needs admission." },
          { t: "Prednisolone for 6 months", ok: false, harm: 15, why: "Short course and taper over 10–14 days." }
        ] },
      { type: "choose", tag: "Course", q: "Counsel the patients on recovery.", sec: "manage",
        teach: "Most symptoms gone by the 3rd month. Larvae encyst in muscle.",
        options: [
          { t: "Most symptoms resolve by the third month", ok: true, why: "Matches the chapter's course.", ref: "Trichinellosis chapter (Merck)" },
          { t: "Muscle pain will be lifelong", ok: false, harm: 10, why: "Most improve by 3 months." },
          { t: "Recovery in 2 days", ok: false, harm: 10, why: "It takes weeks to months." },
          { t: "It spreads person to person", ok: false, harm: 10, why: "It spreads only through infected meat." }
        ] },
      { type: "choose", tag: "Public health", q: "Village response?", sec: "populations",
        teach: "Find and remove the meat source; public health investigation of clusters. Ask about pork and wild-animal meat, including dried or smoked — smoking and salting don't reliably kill larvae.",
        options: [
          { t: "Notify public health, find and remove remaining meat, advise thorough cooking", ok: true, why: "Cluster investigation and removing the source.", ref: "Trichinellosis chapter (Sweidan 2026; Bhutan note)" },
          { t: "Smoke the rest longer and serve it", ok: false, harm: 20, why: "Smoking does not reliably kill larvae." },
          { t: "Treat only those with symptoms; no notification", ok: false, harm: 15, why: "Clusters need public health investigation." },
          { t: "Freeze it briefly overnight", ok: false, harm: 15, why: "Wild-animal Trichinella can survive freezing. STANDARD (not in chapter)." }
        ] }
    ],
    debrief: `<ul><li><b>Eyelid swelling + myalgia + fever + eosinophilia</b> 1–2 weeks after pork/wild boar/bear; cluster.</li>
      <li>Smoked or salted meat is not safe.</li>
      <li>Albendazole + analgesia; <b>steroids</b> for heart/brain involvement.</li>
      <li>Notify; remove the meat source.</li></ul>`
  });

  /* ===================== 4. Cat-scratch disease ===================== */
  add({
    id: "csd-girl-kitten-axillary-node-not-tb", chapter: "cat-scratch-disease", chapterTitle: "Cat-Scratch Disease and Bartonella Infections",
    title: "One big node and a new kitten", teaser: "An 8-year-old girl, 20 kg, has a tender 3 cm node in her right armpit for 2 weeks. A colleague wants to start TB treatment. Nobody has asked about the kitten that sleeps on her bed or looked at the healed scratch on her hand.", specialty: "Paediatrics", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Ask About Kittens", diagnosis: "Typical cat-scratch disease (Bartonella henselae)",
    patient: "Girl, 8, 20 kg", setting: "Paediatric OPD, regional referral hospital",
    vitals: { Temp: "37.9", HR: "100", Node: "3 cm axillary", Weight: "20 kg" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Six months of unneeded TB drugs harm a child." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Atypical forms", stages: [7] }
    ],
    pitfalls: [
      { id: "tb", t: "Starting TB treatment without evidence." },
      { id: "dose", t: "Azithromycin dose error." }
    ],
    intro: "<p>An 8-year-old with a <b>tender axillary node</b> for 2 weeks and a <b>kitten</b> at home.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pets, scratches, fever, cough, TB contact", a: "<b>New kitten 6 weeks ago, scratched her right hand; a small bump appeared there days later. Mild fever and tiredness. No cough, weight loss or TB contact.</b>", k: "key", min: 1, why: "Kitten scratch → papule 3–10 days → tender node within 2 weeks.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Scratch site, node, other nodes, eyes, liver/spleen", a: "<b>Red crusted painless papule on the right hand; tender 3 cm right axillary node, not fluctuant; no other nodes; eyes normal; no hepatosplenomegaly.</b>", k: "key", min: 1, why: "Look for the papule; check eyes and abdomen for atypical forms.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Usually clinical; serology if unclear", tier: 2, tat: 60, a: "<b>Bartonella henselae serology positive; chest X-ray normal.</b>", k: "key", why: "Diagnosis is usually clinical; serology or node PCR if unclear.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "A child with one large node in the armpit, neck or groin and a kitten at home rarely needs a TB work-up first — ask about scratches and look for the papule. Node subsides in 2–5 months.",
        options: [
          { t: "Typical cat-scratch disease", ok: true, why: "Kitten scratch, papule and regional node.", ref: "CSD chapter (Merck; Bhutan note)" },
          { t: "TB lymphadenitis — start TB treatment", ok: false, harm: 25, pit: "tb", why: "No TB evidence; the kitten story explains it." },
          { t: "Lymphoma — urgent excision", ok: false, harm: 15, why: "Typical CSD; reassess if it doesn't settle." },
          { t: "Bacterial abscess — incise", ok: false, harm: 15, why: "Not fluctuant; CSD nodes settle." }
        ] },
      { type: "choose", tag: "Treat", q: "Azithromycin may shorten node swelling. 20 kg dose?", sec: "drugs",
        teach: "Typical CSD: reassure; local heat and analgesics. Azithromycin may shorten node swelling — child 10 mg/kg day 1 then 5 mg/kg days 2–5. 20 kg: 200 mg day 1, then 100 mg days 2–5. NEML azithromycin injection only — check oral supply.",
        options: [
          { t: "200 mg on day 1, then 100 mg on days 2–5, with heat and analgesia", ok: true, why: "10 × 20 = 200 mg; 5 × 20 = 100 mg.", ref: "CSD chapter (Merck; Puspitasari 2025)" },
          { t: "2,000 mg on day 1", ok: false, harm: 30, pit: "dose", why: "That is a tenfold overdose." },
          { t: "20 mg on day 1", ok: false, harm: 15, pit: "dose", why: "That is a tenfold under-dose." },
          { t: "Six months of rifampicin, isoniazid, pyrazinamide, ethambutol", ok: false, harm: 25, pit: "tb", why: "That is TB treatment without evidence." }
        ] },
      { type: "choose", tag: "Node", multi: true, q: "Two weeks later the node is fluctuant and very painful. Select all correct.", sec: "manage",
        teach: "Painful fluctuant node: needle aspiration usually relieves pain (Merck); CDC limits aspiration to severe pain or unclear diagnosis. Node subsides in 2–5 months.",
        options: [
          { t: "Needle aspiration for pain relief", ok: true, why: "Aspiration usually relieves pain.", ref: "CSD chapter (Merck)" },
          { t: "Expect resolution over 2–5 months", ok: true, why: "This is the usual course of the node.", ref: "CSD chapter (Merck)" },
          { t: "Reassure; usually full recovery", ok: true, why: "Most children recover fully.", ref: "CSD chapter" },
          { t: "Incision and open drainage as routine", ok: false, harm: 15, why: "STANDARD (not in chapter): incision risks a chronic sinus; aspirate instead." }
        ] },
      { type: "choose", tag: "Eye", scene: "<p>Another child with a kitten suddenly <b>loses vision in one eye</b>; fundus shows disc swelling with a <b>macular star</b>.</p>", q: "Think?", sec: "ddx",
        teach: "Atypical 11–12%: eye (Parinaud, neuroretinitis), brain, liver/spleen, endocarditis. Neuroretinitis with sudden one-eye vision loss. Systemic: azithromycin or doxycycline; combination for neuroretinitis (rifampicin).",
        options: [
          { t: "Bartonella neuroretinitis — combination antibiotics (e.g. with rifampicin)", ok: true, why: "Neuroretinitis is an atypical CSD form treated with combination.", ref: "CSD chapter (Merck)" },
          { t: "Optic neuritis from MS", ok: false, harm: 15, why: "Macular star with kitten exposure points to Bartonella." },
          { t: "Hypertensive retinopathy", ok: false, harm: 10, why: "BP normal in a child with kitten exposure." },
          { t: "Glasses", ok: false, harm: 15, why: "This is an infection, not refraction." }
        ] },
      { type: "choose", tag: "HIV", scene: "<p>A man with <b>advanced HIV</b> has <b>purple berry-like skin lumps</b> that bleed easily.</p>", q: "Treatment?", sec: "populations",
        teach: "Bacillary angiomatosis (B. henselae or quintana, immunocompromised): erythromycin or doxycycline for at least 3 months; add rifampin if severe.",
        options: [
          { t: "Doxycycline or erythromycin for at least 3 months", ok: true, why: "The chapter's bacillary angiomatosis regimen.", ref: "CSD chapter (Merck)" },
          { t: "Azithromycin for 5 days", ok: false, harm: 20, why: "Angiomatosis needs at least 3 months." },
          { t: "Treat as Kaposi sarcoma without biopsy", ok: false, harm: 15, why: "Bacillary angiomatosis is curable with antibiotics." },
          { t: "Excise each lump only", ok: false, harm: 15, why: "Systemic antibiotics are needed." }
        ] }
    ],
    debrief: `<ul><li><b>Kitten + papule + one tender regional node</b> = CSD; don't start TB treatment first.</li>
      <li>Heat, analgesia; azithromycin 10 mg/kg then 5 mg/kg × 4 (20 kg → 200 then 100 mg).</li>
      <li>Fluctuant: aspirate. Settles in 2–5 months.</li>
      <li>Neuroretinitis → combination; HIV angiomatosis → doxy/erythro ≥ 3 months.</li></ul>`
  });

  /* ===================== 5. Cryptosporidiosis ===================== */
  add({
    id: "crypto-hiv-cd4-60-watery-art", chapter: "cryptosporidiosis", chapterTitle: "Cryptosporidiosis",
    title: "Litres of watery diarrhoea in advanced HIV", teaser: "A 38-year-old man newly diagnosed with HIV (CD4 60) has 6 weeks of very high-volume watery diarrhoea and has lost 9 kg. Routine stool 'ova and parasites' was negative twice. Nitazoxanide isn't available. What will actually cure him?", specialty: "Infectious disease", hue: 120, level: 3, diff: 5, band: 6,
    badge: "ART Is the Cure", diagnosis: "Chronic cryptosporidiosis in advanced HIV",
    patient: "Man, 38", setting: "Medical ward, JDWNRH",
    vitals: { BP: "94/60", HR: "112", CD4: "60", "Stool output": "4 L/day" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Profuse diarrhoea causes dehydration and electrolyte collapse." },
    objectives: [
      { t: "Resuscitate and diagnose", stages: [3, 4] },
      { t: "Treat the cause", stages: [5, 6] },
      { t: "Prevent spread", stages: [7] }
    ],
    pitfalls: [
      { id: "noart", t: "Delaying ART while chasing anti-parasitic drugs." },
      { id: "ova", t: "Trusting a negative routine ova-and-parasites test." }
    ],
    intro: "<p>A 38-year-old with <b>HIV, CD4 60</b>, <b>6 weeks of 4 L/day watery diarrhoea</b>, <b>9 kg lost</b>; routine stool tests negative.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diarrhoea, blood, water source, ART", a: "<b>Watery, no blood, cramps, 10–15 stools a day; drinks untreated stream water; not yet on ART.</b>", k: "key", min: 1, why: "Chronic very high-volume watery diarrhoea in advanced HIV; untreated water.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration, nutrition, mouth", a: "<b>Dry, sunken eyes, BP 94/60; wasted; oral thrush.</b>", k: "key", min: 1, why: "Dehydration and wasting.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Specific stool test — modified acid-fast stain, antigen or PCR; electrolytes", tier: 2, tat: 60, a: "<b>Modified acid-fast stain: Cryptosporidium oocysts. K 2.8, creatinine 140.</b>", k: "key", why: "Routine ova and parasites misses it; ask for acid-fast stain, antigen or PCR.", sec: "invest" }
      ] },
      { type: "choose", tag: "Test", q: "Why were two stool tests negative?", sec: "invest",
        teach: "Routine 'ova and parasites' tests may miss Cryptosporidium — request acid-fast stain, antigen or PCR.",
        options: [
          { t: "Routine ova-and-parasites misses it — request acid-fast stain, antigen or PCR", ok: true, why: "A specific test is needed.", ref: "Cryptosporidiosis chapter (Merck)" },
          { t: "He doesn't have a parasite", ok: false, harm: 20, pit: "ova", why: "The acid-fast stain shows oocysts." },
          { t: "Only colonoscopy can find it", ok: false, harm: 10, why: "Stool tests can find it if requested." },
          { t: "It is IBS", ok: false, harm: 20, why: "Advanced HIV with chronic watery diarrhoea is not IBS." }
        ] },
      { type: "choose", tag: "Fluids", multi: true, q: "Today — select all.", sec: "manage",
        teach: "Rehydration — oral or parenteral; ORS. Nutrition support; hyperalimentation for severe immunocompromised. Strict stool precautions in hospital.",
        options: [
          { t: "IV rehydration and potassium replacement, then ORS", ok: true, why: "Rehydration is the first treatment.", ref: "Cryptosporidiosis chapter (Merck)" },
          { t: "Nutrition support", ok: true, why: "Listed for immunocompromised cases.", ref: "Cryptosporidiosis chapter (Merck)" },
          { t: "Strict stool precautions on the ward", ok: true, why: "Fewer than 100 oocysts infect.", ref: "Cryptosporidiosis chapter (Merck)" },
          { t: "Loperamide and fluid restriction", ok: false, harm: 25, why: "Fluid restriction worsens dehydration." }
        ] },
      { type: "choose", tag: "Cure", q: "Nitazoxanide isn't available. What treats the infection?", sec: "drugs",
        teach: "HIV: start or optimise ART — immune reconstitution is key; nitazoxanide may ease symptoms but does not reliably cure. Nitazoxanide not found on NEML.",
        options: [
          { t: "Start ART — immune reconstitution is key", ok: true, why: "ART is the effective treatment in HIV.", ref: "Cryptosporidiosis chapter (Merck)" },
          { t: "Wait for nitazoxanide before ART", ok: false, harm: 30, pit: "noart", why: "Nitazoxanide doesn't reliably cure; ART does." },
          { t: "Metronidazole for 6 weeks", ok: false, harm: 15, why: "Metronidazole doesn't treat Cryptosporidium. STANDARD (not in chapter)." },
          { t: "Antibiotics for 'bacterial diarrhoea'", ok: false, harm: 15, why: "Cryptosporidium is a protozoan." }
        ] },
      { type: "choose", tag: "Immunocompetent", scene: "<p>A <b>healthy 30-year-old trekker</b> has 10 days of watery diarrhoea from Cryptosporidium.</p>", q: "Plan?", sec: "manage",
        teach: "Immunocompetent: self-limited (2–3 weeks); nitazoxanide for severe or persistent infection. Rehydration.",
        options: [
          { t: "Rehydration; self-limited in 2–3 weeks; nitazoxanide only if severe or persistent", ok: true, why: "Immunocompetent infection clears in 2–3 weeks.", ref: "Cryptosporidiosis chapter (Merck)" },
          { t: "Start ART", ok: false, harm: 20, why: "He does not have HIV, so no ART." },
          { t: "Admit for parenteral nutrition", ok: false, harm: 10, why: "Not needed in an immunocompetent host." },
          { t: "Colectomy", ok: false, harm: 30, why: "Colectomy is grossly inappropriate." }
        ] },
      { type: "choose", tag: "Water", q: "Advice for the family?", sec: "populations",
        teach: "Oocysts are chlorine-resistant. Boiling water for 1 minute (3 minutes above 2000 m — much of Bhutan) is the most reliable way to kill them. Spread by water, food, people, calves.",
        options: [
          { t: "Boil drinking water 1 minute (3 minutes above 2000 m); handwashing; avoid calves' faeces", ok: true, why: "Oocysts resist chlorine; boiling kills them, longer at altitude.", ref: "Cryptosporidiosis chapter (Bhutan note)" },
          { t: "Chlorine tablets are enough", ok: false, harm: 15, why: "Oocysts are chlorine-resistant." },
          { t: "No precautions needed", ok: false, harm: 15, why: "It spreads through water, food, people and calves." },
          { t: "Antibiotic prophylaxis for the family", ok: false, harm: 10, why: "Prophylaxis is not a listed measure." }
        ] }
    ],
    debrief: `<ul><li>Routine ova and parasites misses Cryptosporidium — ask for <b>acid-fast stain, antigen or PCR</b>.</li>
      <li>Rehydrate; nutrition; stool precautions.</li>
      <li><b>HIV: start ART</b> — nitazoxanide doesn't reliably cure.</li>
      <li>Oocysts resist chlorine — <b>boil water 1 minute (3 above 2000 m)</b>.</li></ul>`
  });
})();
