/* Clinical Quest cases, set 64 (17 Dec 2026, session f75a768b): District MO zoonoses and tropical infections (band 3) —
   brucellosis, melioidosis, kala-azar, cutaneous anthrax, hydatid liver cyst.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Brucellosis ===================== */
  add({
    id: "brucella-cattle-bumthang", chapter: "brucellosis", chapterTitle: "Brucellosis — all ages",
    title: "Five weeks of fever and sweats", teaser: "A cattle owner has had fever on and off for five weeks, drenching sweats and low back pain. Malaria, dengue, typhoid and scrub tests are negative, and two antibiotic courses failed. Ask about the milk.", specialty: "Infectious disease", hue: 40, level: 3, diff: 3, band: 3,
    badge: "Ask About Raw Milk", diagnosis: "Brucellosis (possible early spondylitis)",
    patient: "Man, 42, cattle owner, 70 kg", setting: "District hospital, Bumthang",
    vitals: { Temp: "38.8 °C", HR: "96", BP: "122/78", Weight: "−5 kg" }, start: 50, target: 145,
    objectives: [
      { t: "Suspect brucellosis from exposure and fever pattern", stages: [3] },
      { t: "Two-drug long treatment", stages: [4] },
      { t: "Protect the lab and treat exposure", stages: [6] }
    ],
    pitfalls: [
      { id: "short-course", t: "Short single-drug course." },
      { id: "dose-error", t: "Dose errors." },
      { id: "lab-risk", t: "Not warning the lab." }
    ],
    intro: "<p>A 42-year-old cattle owner has had <b>fever on and off for 5 weeks</b>, <b>drenching sweats</b> and <b>low back pain</b> radiating to the leg. Malaria, dengue, typhoid and scrub typhus tests were negative.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Animal and dairy exposure", a: "<b>Drinks raw milk; helped a cow that aborted last month.</b>", k: "key", why: "Raw dairy and birthing fluids.", sec: "glance" },
        { t: "Sweat", a: "<b>Night sweats with a musty smell.</b>", k: "key", why: "Mouldy-odour sweats.", sec: "glance" },
        { t: "Previous antibiotics", a: "Two short courses, no change.", k: "ok", why: "Fever not responding.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Spleen and liver", a: "<b>Spleen tip palpable.</b>", k: "key", why: "Reticuloendothelial spread.", sec: "glance" },
        { t: "Lumbar spine", a: "<b>Tender at L4–5; leg power normal.</b>", k: "key", why: "Possible spondylitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood cultures ×2–3 (lab warned)", tier: 2, tat: 4320, a: "<b>Sent with a biohazard warning.</b>", k: "key", why: "Infectious aerosol risk in the lab.", sec: "glance" },
        { t: "Serum to RCDC (SAT/ELISA)", tier: 3, tat: 4320, a: "<b>SAT 1:320.</b>", k: "key", why: "≥ 1:160 with compatible illness is diagnostic.", sec: "glance" },
        { t: "MRI spine (referral)", tier: 3, tat: 4320, a: "Arranged.", k: "ok", why: "Spondylitis changes duration.", sec: "manage" }
      ] },
      { type: "choose", tag: "Suspect", q: "Undulating fever, sweats, back pain, raw milk, SAT 1:320.", sec: "glance",
        teach: "Brucellosis: fever (spiking or undulating) with sweats (mouldy odour), joint or back pain, weight loss, enlarged liver or spleen, plus animal or raw-dairy exposure. Often presents as fever of unknown origin. SAT ≥ 1:160 with compatible illness is usually diagnostic.",
        options: [
          { t: "Brucellosis", ok: true, why: "Exposure, fever pattern and SAT 1:320.", ref: "Bhutan zoonoses guideline" },
          { t: "Another course of amoxicillin", ok: false, harm: 20, pit: "short-course", why: "Needs intracellular drugs together." },
          { t: "Mechanical back pain", ok: false, harm: 20, why: "Fever, sweats and serology." },
          { t: "TB only", ok: false, harm: 15, why: "Exposure and SAT point to brucellosis." }
        ] },
      { type: "choose", tag: "Treat", q: "70 kg, no focal complication confirmed yet. Regimen?", sec: "manage", heal: 15,
        teach: "Adults: doxycycline 100 mg twice daily for 6 weeks plus gentamicin 5 mg/kg daily for 7–10 days (70 kg → 350 mg), or plus rifampicin 600–900 mg daily for 6 weeks. Spondylitis, neurobrucellosis, endocarditis: triple therapy ≥ 12 weeks, specialist.",
        options: [
          { t: "Doxycycline 100 mg twice daily × 6 weeks + gentamicin 350 mg (5 mg/kg) daily × 7–10 days; MRI spine", ok: true, why: "Two intracellular-active drugs, long enough.", ref: "Bhutan zoonoses guideline" },
          { t: "Doxycycline alone for 10 days", ok: false, harm: 25, pit: "short-course", why: "Relapse — needs two drugs for 6 weeks." },
          { t: "Gentamicin 3,500 mg daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 5 mg/kg is 350 mg." },
          { t: "Ceftriaxone for 5 days", ok: false, harm: 20, why: "Doesn't reach intracellular Brucella well." }
        ] },
      { type: "choose", tag: "Why?", q: "Why so long and with two drugs?", sec: "patho",
        teach: "Brucella is taken up by macrophages and survives inside cells; it spreads to liver, spleen, marrow and nodes. Drugs that work in the acidic intracellular space (doxycycline, rifampicin), together and for a long time, prevent relapse.",
        options: [
          { t: "It hides inside macrophages, so relapse follows short courses", ok: true, why: "Explains combination and duration.", ref: "Chapter" },
          { t: "It's a virus", ok: false, why: "It's an intracellular bacterium." },
          { t: "It's resistant to all antibiotics", ok: false, why: "It is intracellular survival, not resistance." },
          { t: "It spreads person to person", ok: false, why: "It rarely spreads person to person." }
        ] },
      { type: "choose", tag: "Lab", q: "A lab technician opened his culture bottle on the open bench; it grew Brucella.", sec: "scenarios",
        teach: "High-risk lab exposure: doxycycline 100 mg twice daily + rifampicin 600 mg daily for 21 days; fever checks and serology at 0, 6, 12, 18, 24 weeks. Warn labs before sending cultures.",
        options: [
          { t: "Prophylaxis: doxycycline 100 mg twice daily + rifampicin 600 mg daily for 21 days; serology and fever checks to 24 weeks", ok: true, why: "Prevents lab-acquired infection.", ref: "Bhutan zoonoses guideline" },
          { t: "No action unless he gets fever", ok: false, harm: 25, pit: "lab-risk", why: "High-risk exposure needs prophylaxis." },
          { t: "Single dose of doxycycline", ok: false, harm: 20, why: "Prophylaxis is 21 days of two drugs." },
          { t: "Keep sending cultures without warning", ok: false, harm: 20, pit: "lab-risk", why: "Warn the lab — aerosol risk." }
        ] }
    ],
    debrief: `<ul><li><b>Fever + sweats + back/joint pain + raw milk or animals</b> → brucellosis.</li>
      <li><b>Warn the lab;</b> SAT ≥ 1:160 with compatible illness.</li>
      <li><b>Doxycycline 6 weeks + gentamicin 5 mg/kg 7–10 days</b> (or + rifampicin).</li>
      <li><b>Focal disease:</b> triple therapy ≥ 12 weeks; lab exposure → 21-day prophylaxis.</li></ul>`
  });

  /* ===================== 2. Melioidosis ===================== */
  add({
    id: "melioidosis-diabetic-farmer", chapter: "melioidosis", chapterTitle: "Melioidosis",
    title: "Pneumonia that ceftriaxone can't touch", teaser: "A diabetic rice farmer has pneumonia and shock in the monsoon and is getting worse on ceftriaxone. The lab calls his culture 'Pseudomonas, gentamicin resistant'. Ask them to look again.", specialty: "Infectious disease", hue: 100, level: 3, diff: 4, band: 3,
    badge: "Soil, Sugar, Monsoon", diagnosis: "Melioidosis pneumonia with septic shock",
    patient: "Man, 55, diabetic farmer, 60 kg", setting: "District hospital, Sarpang",
    vitals: { Temp: "39.4 °C", HR: "124", BP: "84/52", SpO2: "88%" }, start: 30, target: 145,
    objectives: [
      { t: "Suspect melioidosis", stages: [3] },
      { t: "Choose intensive-phase antibiotics", stages: [4] },
      { t: "Complete eradication therapy", stages: [6] }
    ],
    pitfalls: [
      { id: "ceftriaxone", t: "Continuing ceftriaxone." },
      { id: "dose-error", t: "Dose errors." },
      { id: "stop-early", t: "Stopping oral therapy early." }
    ],
    intro: "<p>A 55-year-old <b>diabetic rice farmer</b> has <b>pneumonia and shock in the monsoon</b>, worse after 2 days of ceftriaxone.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Work", a: "<b>Transplanting rice in flooded fields.</b>", k: "key", why: "Soil and water exposure.", sec: "glance" },
        { t: "Diabetes control", a: "<b>Poor; HbA1c 11%.</b>", k: "key", why: "Main risk factor.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest", a: "<b>Right upper zone consolidation.</b>", k: "key", why: "Pneumonia — the commonest form.", sec: "presentation" },
        { t: "Abdomen", a: "Spleen tender.", k: "ok", why: "Abscesses.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood culture (labelled 'suspect melioidosis')", tier: 2, tat: 2880, a: "<b>'Pseudomonas sp., gentamicin resistant' → re-identified as B. pseudomallei.</b>", k: "key", why: "Often dismissed as Pseudomonas.", sec: "glance" },
        { t: "Abdominal ultrasound", tier: 2, tat: 60, a: "<b>Small splenic abscesses.</b>", k: "key", why: "Look for deep collections.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Suspect", q: "Diabetic farmer, monsoon, shock, not responding to ceftriaxone.", sec: "glance",
        teach: "Melioidosis: soil/water exposure; diabetes (69% of cases in Manipal), monsoon. Looks like pneumonia, sepsis, liver/spleen/prostate abscesses, 'TB that isn't TB'. Warn the lab — often dismissed as Pseudomonas.",
        options: [
          { t: "Melioidosis — ask the lab to exclude B. pseudomallei", ok: true, why: "Risk factors and treatment failure fit.", ref: "Dance; CDC" },
          { t: "Continue ceftriaxone another week", ok: false, harm: 30, pit: "ceftriaxone", why: "Not reliable for melioidosis." },
          { t: "Contaminant — ignore", ok: false, harm: 30, why: "Gentamicin-resistant 'Pseudomonas' is a clue." },
          { t: "Start TB treatment only", ok: false, harm: 20, why: "Culture shows B. pseudomallei." }
        ] },
      { type: "choose", tag: "Treat", q: "Septic shock, 60 kg. Intensive phase?", sec: "manage", heal: 15,
        teach: "Meropenem 25 mg/kg (up to 1 g) IV every 8 hours for ICU patients (60 kg → 1 g, capped); or ceftazidime 50 mg/kg (up to 2 g) IV 8-hourly. At least 10–14 days; > 4 weeks for septic shock or deep abscesses. Drain abscesses; control glucose.",
        options: [
          { t: "Meropenem 1 g IV 8-hourly; ICU care; glucose control; at least 4 weeks given shock and abscesses", ok: true, why: "Correct drug, dose and duration.", ref: "Dance; CDC" },
          { t: "Meropenem 10 g IV 8-hourly", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — max 1 g 8-hourly." },
          { t: "Gentamicin alone", ok: false, harm: 30, why: "B. pseudomallei is resistant." },
          { t: "Oral co-trimoxazole alone now", ok: false, harm: 25, why: "IV intensive phase first." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is diabetes such a strong risk?", sec: "patho",
        teach: "B. pseudomallei survives inside cells; diabetes impairs neutrophils. Acute: pneumonia, bacteraemia, shock; subacute/chronic: abscesses.",
        options: [
          { t: "Diabetes impairs neutrophils against an intracellular soil bacterium", ok: true, why: "Explains risk and relapse.", ref: "Chapter" },
          { t: "Sugar feeds the bacteria directly", ok: false, why: "The cause is neutrophil dysfunction." },
          { t: "Insulin injections carry the bacteria", ok: false, why: "Infection comes from soil exposure." },
          { t: "Diabetes is unrelated", ok: false, why: "Most cases are in people with diabetes." }
        ] },
      { type: "choose", tag: "Eradication", q: "After 4 weeks IV he feels well and wants to stop at 4 weeks of tablets.", sec: "manage",
        teach: "Eradication: co-trimoxazole by weight (8/40 mg/kg, max 320/1600 mg 12-hourly) with folic acid for at least 12 weeks; longer for bone, CNS or deep disease. Relapse risk falls with each extra 4 weeks.",
        options: [
          { t: "Continue co-trimoxazole with folic acid for at least 12 weeks; explain relapse risk", ok: true, why: "A full course prevents relapse.", ref: "Dance; CDC" },
          { t: "Stop at 4 weeks — he's well", ok: false, harm: 25, pit: "stop-early", why: "Relapse risk — ≥ 12 weeks." },
          { t: "Stop all antibiotics after IV", ok: false, harm: 30, pit: "stop-early", why: "Oral eradication is essential." },
          { t: "Switch to amoxicillin alone", ok: false, harm: 20, why: "Co-trimoxazole (or co-amoxiclav)." }
        ] }
    ],
    debrief: `<ul><li><b>Diabetic + soil/water + monsoon + pneumonia/abscess</b> → melioidosis.</li>
      <li><b>Warn the lab</b> — often called Pseudomonas or contaminant.</li>
      <li><b>IV ceftazidime or meropenem</b> ≥ 10–14 days (longer in shock/abscess).</li>
      <li><b>Co-trimoxazole + folic acid ≥ 12 weeks.</b></li></ul>`
  });

  /* ===================== 3. Kala-azar ===================== */
  add({
    id: "kala-azar-spleen-umbilicus", chapter: "kala-azar", chapterTitle: "Kala-azar (visceral leishmaniasis) — all ages",
    title: "A spleen down to the navel", teaser: "A 16-year-old has had fever for two months; his spleen reaches the umbilicus and all his blood counts are low. Malaria is negative. Bhutan has seen only a few dozen cases in thirty years — this could be one.", specialty: "Infectious disease", hue: 20, level: 3, diff: 3, band: 3,
    badge: "One Infusion Cures", diagnosis: "Visceral leishmaniasis (kala-azar)",
    patient: "Boy, 16, 40 kg", setting: "District hospital, Samdrup Jongkhar",
    vitals: { Temp: "38.5 °C", HR: "108", Hb: "7 g/dL", Weight: "40 kg" }, start: 45, target: 145,
    objectives: [
      { t: "Suspect kala-azar and test rK39", stages: [3] },
      { t: "Treat with single-dose liposomal amphotericin", stages: [4] },
      { t: "Notify and follow up", stages: [6] }
    ],
    pitfalls: [
      { id: "malaria-only", t: "Stopping at a negative malaria test." },
      { id: "dose-error", t: "Dose errors." },
      { id: "miltefosine-preg", t: "Miltefosine in pregnancy." }
    ],
    intro: "<p>A 16-year-old has had <b>fever on and off for 2 months</b>, has <b>lost weight</b>, and his <b>abdomen is swollen</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Fever duration", a: "<b>Two months.</b>", k: "key", why: "Fever > 2 weeks.", sec: "glance" },
        { t: "Skin", a: "<b>Getting darker.</b>", k: "key", why: "'Black fever'.", sec: "presentation" },
        { t: "Travel", a: "Works seasonally near the Indian border.", k: "ok", why: "Endemic areas.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Spleen", a: "<b>Reaches the umbilicus.</b>", k: "key", why: "Marked splenomegaly.", sec: "presentation" },
        { t: "Pallor, wasting", a: "Marked.", k: "ok", why: "It is marrow replacement by parasites.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC", tier: 2, tat: 60, a: "<b>Hb 7, WBC 2,300, platelets 70,000.</b>", k: "key", why: "Pancytopenia.", sec: "glance" },
        { t: "rK39 rapid test", tier: 1, tat: 20, a: "<b>Positive.</b>", k: "key", why: "Available at all hospital levels.", sec: "glance" },
        { t: "HIV test", tier: 1, tat: 20, a: "Negative.", k: "key", why: "Co-infection changes treatment.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Suspect", q: "Fever 2 months, huge spleen, pancytopenia, malaria negative, rK39 positive.", sec: "glance",
        teach: "Think of kala-azar whenever fever has lasted > 2 weeks with a large spleen and pancytopenia, and malaria is negative. rK39 rapid test; LD bodies in marrow/spleen; ELISA/PCR at RCDC.",
        options: [
          { t: "Visceral leishmaniasis (kala-azar)", ok: true, why: "Classic triad and positive rK39.", ref: "Bhutan 2023 leishmaniasis guideline; WHO" },
          { t: "Malaria negative — so just antibiotics", ok: false, harm: 25, pit: "malaria-only", why: "Prolonged fever + huge spleen needs rK39." },
          { t: "Leukaemia only", ok: false, harm: 15, why: "rK39 positive — kala-azar." },
          { t: "Typhoid", ok: false, harm: 15, why: "Two months with massive spleen." }
        ] },
      { type: "choose", tag: "Treat", q: "40 kg, not pregnant. Treatment?", sec: "manage", heal: 15,
        teach: "Liposomal amphotericin B single dose 10 mg/kg IV (40 kg → 400 mg) — first option in the Indian subcontinent where a cold chain exists; infuse over about 2 hours; watch infusion reactions, low potassium, creatinine. Supportive: nutrition, transfusion for severe anaemia, treat infections.",
        options: [
          { t: "Liposomal amphotericin B 400 mg (10 mg/kg) single IV infusion; monitor K and creatinine; nutrition; transfuse if needed", ok: true, why: "One infusion cures most patients.", ref: "WHO" },
          { t: "Liposomal amphotericin B 4,000 mg", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 10 mg/kg is 400 mg." },
          { t: "Splenectomy", ok: false, harm: 25, why: "Drug treatment cures; no surgery needed." },
          { t: "Antimalarials anyway", ok: false, harm: 20, pit: "malaria-only", why: "rK39 positive; malaria negative." }
        ] },
      { type: "choose", tag: "Why?", q: "Why pancytopenia?", sec: "patho",
        teach: "Sandfly bite → parasites taken up by macrophages → amastigotes multiply in spleen, liver and marrow → huge spleen, marrow replacement → anaemia, neutropenia, low platelets.",
        options: [
          { t: "Parasites fill the marrow and a huge spleen traps cells", ok: true, why: "Explains anaemia, infection and bleeding.", ref: "Chapter" },
          { t: "Vitamin deficiency", ok: false, why: "It is parasite infiltration of marrow." },
          { t: "Autoimmune", ok: false, why: "It is macrophage infection by parasites." },
          { t: "Bleeding", ok: false, why: "It is marrow replacement by parasites." }
        ] },
      { type: "choose", tag: "After", q: "Which is right next?", sec: "manage",
        teach: "Notifiable; part of the regional elimination programme; spray and bed nets for the household. Follow at 6 and 12 months for relapse and PKDL. Pregnant woman: liposomal amphotericin — not miltefosine.",
        options: [
          { t: "Notify; household nets and spraying; follow-up at 6 and 12 months for relapse and PKDL", ok: true, why: "Elimination programme and relapse watch.", ref: "Bhutan 2023 leishmaniasis guideline" },
          { t: "No follow-up after cure", ok: false, harm: 15, why: "Relapse and PKDL can occur." },
          { t: "Use miltefosine for a pregnant contact with VL", ok: false, harm: 30, pit: "miltefosine-preg", why: "Liposomal amphotericin in pregnancy." },
          { t: "Don't notify — rare disease", ok: false, harm: 20, why: "Kala-azar is notifiable in Bhutan." }
        ] }
    ],
    debrief: `<ul><li><b>Fever &gt; 2 weeks + big spleen + pancytopenia,</b> malaria negative → rK39.</li>
      <li><b>Liposomal amphotericin B 10 mg/kg single dose.</b></li>
      <li><b>Test HIV;</b> pregnancy → LAmB, not miltefosine.</li>
      <li><b>Notify,</b> household nets/spray; follow at 6 and 12 months (PKDL).</li></ul>`
  });

  /* ===================== 4. Cutaneous anthrax ===================== */
  add({
    id: "anthrax-dead-cow-tsirang", chapter: "anthrax", chapterTitle: "Anthrax — all ages",
    title: "A painless black ulcer", teaser: "A woman skinned a cow that died suddenly five days ago and shared the meat. Now she has a painless black ulcer on her forearm with swelling to the elbow. Fifteen neighbours ate that meat.", specialty: "Infectious disease", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Black Eschar, Big Oedema", diagnosis: "Cutaneous anthrax",
    patient: "Woman, 38, farmer, 55 kg", setting: "District hospital, Tsirang",
    vitals: { Temp: "37.9 °C", HR: "92", BP: "118/74", SpO2: "98%" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise cutaneous anthrax", stages: [3] },
      { t: "Oral treatment, no surgery", stages: [4] },
      { t: "Prophylaxis for the exposed and notification", stages: [6] }
    ],
    pitfalls: [
      { id: "debride", t: "Incising or debriding the eschar." },
      { id: "no-pep", t: "No prophylaxis for contacts." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 38-year-old <b>skinned a cow that died suddenly</b> five days ago and shared the meat. She has a <b>painless black ulcer on her forearm</b> with swelling up to the elbow.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Animal", a: "<b>Cow died suddenly; she skinned it.</b>", k: "key", why: "Classic exposure.", sec: "glance" },
        { t: "Who ate the meat", a: "<b>About 15 neighbours.</b>", k: "key", why: "Need prophylaxis.", sec: "scenarios" },
        { t: "Pain", a: "Painless; itchy at first.", k: "ok", why: "Painless eschar.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Lesion", a: "<b>Depressed black eschar, extensive non-pitting oedema, no pus.</b>", k: "key", why: "Eschar with oedema is highly suggestive.", sec: "presentation" },
        { t: "Neck, chest, meningism", a: "Normal.", k: "key", why: "No systemic or meningeal disease.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swab under the eschar edge (Gram stain, culture)", tier: 2, tat: 2880, a: "<b>Gram-positive rods.</b>", k: "key", why: "Supports diagnosis.", sec: "invest" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Sent.", k: "ok", why: "Systemic spread.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Painless black eschar with big oedema after a sudden-death cow.", sec: "glance",
        teach: "Itchy papule → vesicle → painless ulcer with black eschar and marked surrounding oedema on face, neck, arms or hands. No pus or gas unless secondary infection.",
        options: [
          { t: "Cutaneous anthrax", ok: true, why: "Exposure, painless eschar and oedema.", ref: "CDC 2023; Bhutan STG" },
          { t: "Spider bite", ok: false, harm: 15, why: "Exposure and eschar with oedema = anthrax." },
          { t: "Bacterial cellulitis — incise", ok: false, harm: 25, pit: "debride", why: "Never incise; there is no pus." },
          { t: "Burn", ok: false, harm: 10, why: "History is an animal exposure." }
        ] },
      { type: "choose", tag: "Treat", q: "55 kg, no systemic or meningeal signs.", sec: "manage", heal: 15,
        teach: "Cutaneous without meningitis: oral doxycycline 100 mg 12-hourly or ciprofloxacin 500 mg 12-hourly for 7–10 days (amoxicillin if penicillin-sensitive; STG gives penicillin V or amoxicillin). The lesion keeps evolving for days because of toxin — don't prolong antibiotics or rush to surgery. Neck eschar with chest oedema → admit, IV combination, airway watch.",
        options: [
          { t: "Oral doxycycline 100 mg 12-hourly for 7–10 days; dressing only; no surgery", ok: true, why: "Simple oral treatment cures most.", ref: "CDC 2023" },
          { t: "Excise the eschar", ok: false, harm: 25, pit: "debride", why: "Toxin damage — no surgery." },
          { t: "Doxycycline 1,000 mg 12-hourly", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — the dose is 100 mg." },
          { t: "Extend to 6 weeks because the eschar still looks bad", ok: false, harm: 10, why: "Lesion evolves despite effective treatment." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the eschar keep worsening for days after antibiotics?", sec: "patho",
        teach: "Spores germinate; the capsule blocks phagocytosis; lethal toxin and oedema toxin are made. Antibiotics kill bacteria quickly, but toxin damage evolves for days and heals over weeks.",
        options: [
          { t: "Toxins already released keep damaging tissue after bacteria die", ok: true, why: "Explains why not to prolong antibiotics.", ref: "Chapter" },
          { t: "Antibiotic resistance", ok: false, why: "Toxin damage, not resistance." },
          { t: "Secondary fungal infection", ok: false, why: "It is a toxin effect, not failure." },
          { t: "Wrong diagnosis", ok: false, why: "This is the expected course of the lesion." }
        ] },
      { type: "choose", tag: "Contacts", q: "15 neighbours ate the meat; a 12 kg child among them is well.", sec: "scenarios",
        teach: "Post-exposure prophylaxis: 7 days after skin or eating exposure (60 days after inhaled spores). Child 12 kg: ciprofloxacin 180 mg (15 mg/kg) 12-hourly for 7 days. Notify. GI anthrax (bloody diarrhoea, fever) → admit, IV combination.",
        options: [
          { t: "7 days' prophylaxis for all 15 (child: ciprofloxacin 180 mg 12-hourly); notify; watch for GI symptoms", ok: true, why: "Prevents disease after eating exposure.", ref: "CDC 2023" },
          { t: "No action unless they get sick", ok: false, harm: 25, pit: "no-pep", why: "Exposed people need prophylaxis." },
          { t: "Child ciprofloxacin 1,800 mg", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 15 mg/kg is 180 mg." },
          { t: "60 days for everyone", ok: false, harm: 10, why: "60 days is for inhaled spores." }
        ] }
    ],
    debrief: `<ul><li><b>Sudden-death animal + painless black eschar + big oedema</b> = cutaneous anthrax.</li>
      <li><b>Oral doxycycline or ciprofloxacin 7–10 days;</b> no surgery.</li>
      <li><b>Neck/face with oedema, GI or systemic:</b> admit, IV combination.</li>
      <li><b>Contacts:</b> 7 days' prophylaxis (60 days if inhaled); notify.</li></ul>`
  });

  /* ===================== 5. Hydatid cyst ===================== */
  add({
    id: "hydatid-liver-dogs", chapter: "hydatid", chapterTitle: "Hydatid disease (cystic echinococcosis) — all ages",
    title: "A cyst with a double wall", teaser: "A cattle farmer who keeps two dogs has had dull right upper abdominal pain for months. Ultrasound shows a 4 cm cyst with a double wall. Size and stage decide everything.", specialty: "Surgery", hue: 70, level: 3, diff: 3, band: 3,
    badge: "Stage Before You Cut", diagnosis: "Hydatid liver cyst (WHO CE1, 4 cm)",
    patient: "Man, 42, cattle farmer, 64 kg", setting: "District hospital, Bumthang",
    vitals: { Temp: "36.8 °C", HR: "76", BP: "124/80", Weight: "64 kg" }, start: 55, target: 145,
    objectives: [
      { t: "Diagnose and stage with ultrasound", stages: [3] },
      { t: "Treat by stage with albendazole", stages: [4] },
      { t: "Recognise rupture with anaphylaxis", stages: [6] }
    ],
    pitfalls: [
      { id: "aspirate", t: "Blind aspiration or surgery for every cyst." },
      { id: "breaks", t: "Monthly breaks in albendazole." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 42-year-old cattle farmer who <b>keeps two dogs</b> has had <b>dull right upper abdominal pain for months</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Dogs", a: "<b>Two dogs fed offal at home slaughter.</b>", k: "key", why: "Dog–livestock cycle.", sec: "glance" },
        { t: "Jaundice, fever", a: "None.", k: "ok", why: "Complications.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Liver", a: "Mildly enlarged, non-tender.", k: "ok", why: "Mass effect.", sec: "presentation" },
        { t: "Urticaria, BP", a: "<b>No rash; BP normal.</b>", k: "key", why: "Rupture can cause anaphylaxis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound", tier: 2, tat: 30, a: "<b>4 cm unilocular cyst with double wall — CE1.</b>", k: "key", why: "First-line test; gives WHO stage.", sec: "glance" },
        { t: "Serology", tier: 3, tat: 4320, a: "Positive.", k: "ok", why: "Supports only.", sec: "glance" },
        { t: "LFT", tier: 2, tat: 120, a: "<b>Normal.</b>", k: "key", why: "Baseline before albendazole.", sec: "manage" }
      ] },
      { type: "choose", tag: "Stage", q: "4 cm CE1 cyst, double wall, positive serology.", sec: "glance",
        teach: "Ultrasound is first-line (sensitivity 90–95%) and gives the WHO stage; serology only supports. Active small (CE1/CE3a < 5 cm): albendazole alone. Larger or multivesicular: PAIR or surgery with albendazole cover. Inactive (CE4/CE5): watch with ultrasound every 6 months for ≥ 10 years.",
        options: [
          { t: "Active small hydatid cyst (CE1 < 5 cm) — albendazole alone", ok: true, why: "Stage and size decide treatment.", ref: "WHO-IWGE; Bhutan zoonoses guideline" },
          { t: "Aspirate it in the ward", ok: false, harm: 30, pit: "aspirate", why: "Risk of spillage and anaphylaxis." },
          { t: "Simple liver cyst — ignore", ok: false, harm: 20, why: "Double wall and serology = hydatid." },
          { t: "Surgery for all cysts", ok: false, harm: 15, pit: "aspirate", why: "Small CE1 responds to albendazole." }
        ] },
      { type: "choose", tag: "Treat", q: "64 kg. Albendazole?", sec: "manage", heal: 15,
        teach: "Albendazole 10–15 mg/kg/day in two doses, up to 400 mg twice daily (60 kg+: 400 mg twice daily), with a fatty meal, continuously without monthly breaks for at least 3–6 months; ultrasound at 3–6 months; monitor LFT.",
        options: [
          { t: "Albendazole 400 mg twice daily with a fatty meal, continuously, 3–6 months; LFT and ultrasound follow-up", ok: true, why: "Correct dose and continuous course.", ref: "WHO-IWGE" },
          { t: "Albendazole 4,000 mg twice daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 400 mg twice daily." },
          { t: "Monthly courses with breaks", ok: false, harm: 15, pit: "breaks", why: "Give continuously without breaks." },
          { t: "Single 400 mg dose like deworming", ok: false, harm: 25, why: "Months of treatment needed." }
        ] },
      { type: "choose", tag: "Why?", q: "How did he get it?", sec: "patho",
        teach: "Eggs from dog faeces are swallowed → embryo crosses the gut wall → portal blood; the liver filters most, some reach the lung; cyst grows slowly over years.",
        options: [
          { t: "Swallowed dog tapeworm eggs; the embryo lodged in the liver", ok: true, why: "Explains prevention: deworm dogs, no offal.", ref: "Chapter" },
          { t: "Eating undercooked beef", ok: false, why: "Eggs come from dog faeces." },
          { t: "Mosquito bite", ok: false, why: "The source is dog tapeworm eggs." },
          { t: "Contaminated blood", ok: false, why: "It comes from swallowed eggs." }
        ] },
      { type: "choose", tag: "Emergency", scene: "<p><b>Another cyst carrier</b>: sudden RUQ pain after a fall, urticaria, BP 80/40.</p>", q: "Now?", sec: "scenarios",
        teach: "Rupture with anaphylaxis: resuscitate (adrenaline IM, fluids), then surgery.",
        options: [
          { t: "Anaphylaxis from rupture: IM adrenaline, fluids, airway; then urgent surgery", ok: true, why: "Resuscitate first, then surgery.", ref: "WHO-IWGE" },
          { t: "Antihistamine and observe", ok: false, harm: 30, why: "Anaphylactic shock needs adrenaline." },
          { t: "Start albendazole and discharge", ok: false, harm: 35, why: "Rupture with shock is an emergency." },
          { t: "Aspirate the cyst now", ok: false, harm: 30, pit: "aspirate", why: "Resuscitate; surgery after." }
        ] }
    ],
    debrief: `<ul><li><b>Ultrasound stages</b> the cyst; serology only supports.</li>
      <li><b>CE1/CE3a &lt; 5 cm:</b> albendazole alone; larger: PAIR/surgery with cover; CE4/5: watch.</li>
      <li><b>Albendazole 400 mg BD</b> (10–15 mg/kg/day) with fat, continuous 3–6 months.</li>
      <li><b>Rupture:</b> anaphylaxis → adrenaline, fluids, then surgery.</li></ul>`
  });
})();
