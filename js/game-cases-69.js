/* Clinical Quest cases, set 69 (17 Dec 2026, session f75a768b): District MO medicine cases (band 3) —
   antiphospholipid syndrome, hereditary angioedema, scurvy (and pellagra), MASLD with FIB-4, drug-induced constipation.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Antiphospholipid syndrome ===================== */
  add({
    id: "aps-dvt-miscarriages", chapter: "antiphospholipid-syndrome", chapterTitle: "Antiphospholipid Syndrome (APS)",
    title: "A clot and two miscarriages", teaser: "A 30-year-old woman has a swollen left calf, and she has had two early miscarriages. A DOAC would be the easy choice — and a DOAC is exactly what her antibodies rule out.", specialty: "Haematology", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Warfarin, Not DOAC", diagnosis: "Antiphospholipid syndrome (triple-positive) with DVT",
    patient: "Woman, 30, two early miscarriages", setting: "District hospital medical ward, Punakha",
    vitals: { HR: "92", BP: "122/76", SpO2: "98%", Temp: "37.0 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Diagnose APS correctly", stages: [3] },
      { t: "Anticoagulate with the right drug", stages: [4] },
      { t: "Manage APS in pregnancy", stages: [6] }
    ],
    pitfalls: [
      { id: "doac", t: "DOAC in triple-positive APS." },
      { id: "warfarin-preg", t: "Warfarin in pregnancy." },
      { id: "dose-error", t: "Aspirin dose errors." }
    ],
    intro: "<p>A 30-year-old woman has a <b>swollen, tender left calf</b>. She has had <b>two early miscarriages</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pregnancy history", a: "<b>Two miscarriages before 10 weeks.</b>", k: "key", why: "Obstetric APS clue.", sec: "glance" },
        { t: "Pill, smoking, immobility", a: "On no pill; non-smoker.", k: "ok", why: "Other clot risks.", sec: "manage" },
        { t: "Joint pain, rash", a: "None.", k: "ok", why: "SLE association.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Left leg", a: "<b>Calf 3 cm larger, pitting.</b>", k: "key", why: "DVT.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Doppler ultrasound", tier: 2, tat: 60, a: "<b>Popliteal DVT.</b>", k: "key", why: "Confirms clot.", sec: "presentation" },
        { t: "LA, anticardiolipin, anti-β2GPI (repeat at 12 weeks)", tier: 3, tat: 4320, a: "<b>All three positive, again at 12 weeks.</b>", k: "key", why: "Persistent triple-positive.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "DVT, miscarriages, all three antibodies positive twice 12 weeks apart.", sec: "glance",
        teach: "APS = clinical event (venous or arterial clot, pregnancy loss, early severe pre-eclampsia) + lupus anticoagulant, anticardiolipin or anti-β2GPI positive twice ≥ 12 weeks apart.",
        options: [
          { t: "Triple-positive antiphospholipid syndrome", ok: true, why: "Clot plus persistent antibodies.", ref: "Merck; EULAR review" },
          { t: "Provoked DVT — 3 months only", ok: false, harm: 20, why: "APS needs long-term anticoagulation." },
          { t: "One positive test is enough", ok: false, harm: 10, why: "Must be positive twice ≥ 12 weeks apart." },
          { t: "Cellulitis", ok: false, harm: 15, why: "The Doppler scan shows a DVT." }
        ] },
      { type: "choose", tag: "Treat", q: "Anticoagulation?", sec: "manage", heal: 15,
        teach: "After a venous clot: heparin or enoxaparin overlapped with warfarin, INR 2–3, usually indefinitely. Do not use DOACs after an arterial clot or if triple-positive (TRAPS).",
        options: [
          { t: "Enoxaparin overlapped with warfarin, target INR 2–3, long term", ok: true, why: "Standard for APS venous clot.", ref: "Merck; TRAPS" },
          { t: "Rivaroxaban", ok: false, harm: 30, pit: "doac", why: "DOACs fail in triple-positive APS." },
          { t: "Aspirin 750 mg daily alone", ok: false, harm: 30, pit: "dose-error", why: "Tenfold of 75 mg and not anticoagulation." },
          { t: "Stop after 6 weeks", ok: false, harm: 20, why: "APS anticoagulation is usually indefinite." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do the antibodies cause clots and miscarriage?", sec: "patho",
        teach: "Persistent antiphospholipid antibodies activate endothelium, platelets and complement → pro-thrombotic state in veins, arteries and placenta → DVT, stroke, pregnancy loss, pre-eclampsia.",
        options: [
          { t: "They activate endothelium, platelets and complement, causing clots including in the placenta", ok: true, why: "Explains both clinical arms.", ref: "Merck" },
          { t: "They thin the blood", ok: false, why: "APS is a pro-thrombotic state." },
          { t: "Infection of the placenta", ok: false, why: "It is autoimmune thrombosis." },
          { t: "Low platelets cause clots", ok: false, why: "Antibody-driven activation." }
        ] },
      { type: "choose", tag: "Pregnant", scene: "<p><b>Eight months later</b> she is 6 weeks pregnant, still on warfarin.</p>", q: "Now?", sec: "manage",
        teach: "Warfarin is not used in pregnancy — switch to heparin urgently; heparin (UFH or LMWH) plus low-dose aspirin; continue heparin 6 weeks postpartum; watch for pre-eclampsia and growth restriction.",
        options: [
          { t: "Switch urgently to LMWH plus aspirin 75 mg; heparin until 6 weeks postpartum; obstetric referral", ok: true, why: "Safe anticoagulation in pregnancy.", ref: "Merck; Bhutan STG 2024" },
          { t: "Continue warfarin", ok: false, harm: 30, pit: "warfarin-preg", why: "Warfarin isn't used in pregnancy." },
          { t: "Stop all anticoagulation", ok: false, harm: 30, why: "High clot and pregnancy-loss risk." },
          { t: "Switch to rivaroxaban", ok: false, harm: 25, pit: "doac", why: "Not for triple-positive APS or pregnancy." }
        ] }
    ],
    debrief: `<ul><li><b>APS:</b> clot or pregnancy event + antibodies positive twice ≥ 12 weeks apart.</li>
      <li><b>Venous clot:</b> warfarin INR 2–3, long term.</li>
      <li><b>No DOAC</b> if triple-positive or arterial clot (TRAPS).</li>
      <li><b>Pregnancy:</b> heparin + aspirin; heparin 6 weeks postpartum; no warfarin.</li></ul>`
  });

  /* ===================== 2. Hereditary angioedema ===================== */
  add({
    id: "hae-no-hives-throat", chapter: "hereditary-angioedema", chapterTitle: "Hereditary Angioedema and Bradykinin Angioedema",
    title: "Adrenaline didn't work", teaser: "A 22-year-old's lips and throat are swelling — no hives, no itch — and adrenaline hasn't helped. Her mother had 'swelling attacks' and abdominal pain. This swelling runs on bradykinin, not histamine.", specialty: "Immunology", hue: 280, level: 3, diff: 3, band: 3,
    badge: "No Hives, Think Bradykinin", diagnosis: "Hereditary angioedema attack",
    patient: "Woman, 22, on combined pill", setting: "District hospital emergency, Trashigang",
    vitals: { HR: "108", BP: "118/74", SpO2: "97%", RR: "22" }, start: 45, target: 145,
    objectives: [
      { t: "Tell bradykinin from histamine angioedema", stages: [3] },
      { t: "Secure the airway and give specific treatment", stages: [4] },
      { t: "Prevent attacks", stages: [6] }
    ],
    pitfalls: [
      { id: "airway", t: "Delaying airway help." },
      { id: "txa", t: "Tranexamic acid for attacks." },
      { id: "trigger", t: "Continuing oestrogen or ACE inhibitors." }
    ],
    intro: "<p>A 22-year-old has <b>swelling of her lips and throat</b> — <b>no hives, no itch</b>. IM adrenaline <b>didn't help</b>. Her mother had swelling attacks.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Previous episodes", a: "<b>Hand swellings lasting 2–3 days; abdominal attacks.</b>", k: "key", why: "Bradykinin pattern.", sec: "glance" },
        { t: "Family history", a: "<b>Mother had the same.</b>", k: "key", why: "HAE is inherited.", sec: "glance" },
        { t: "Medicines", a: "Combined oestrogen pill.", k: "key", why: "Oestrogen triggers HAE attacks.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway", a: "<b>Hoarse voice, tongue swelling.</b>", k: "key", why: "Throat attack — airway first.", sec: "manage" },
        { t: "Skin", a: "No hives.", k: "ok", why: "No urticaria = bradykinin.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests (don't delay treatment).", items: [
        { t: "C4 and C1-INH level/function", tier: 3, tat: 4320, a: "<b>C4 low; C1-INH low.</b>", k: "key", why: "Confirms HAE.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "No hives, adrenaline failed, family history, attacks lasting days.", sec: "glance",
        teach: "Mast-cell angioedema: hives, itch, responds to antihistamine and adrenaline. Bradykinin angioedema: no hives or itch, lasts 1–3 days, abdominal attacks, family history, doesn't respond to anaphylaxis treatment.",
        options: [
          { t: "Bradykinin (hereditary) angioedema", ok: true, why: "No hives, no adrenaline response, family history.", ref: "WAO/EAACI; Merck" },
          { t: "Anaphylaxis — more adrenaline only", ok: false, harm: 20, why: "Adrenaline doesn't work for HAE." },
          { t: "Allergic urticaria", ok: false, harm: 15, why: "There are no hives or itch." },
          { t: "Anxiety", ok: false, harm: 25, pit: "airway", why: "Throat swelling can suffocate." }
        ] },
      { type: "choose", tag: "Treat", q: "Icatibant and C1-INH aren't on NEML.", sec: "manage", heal: 15,
        teach: "Airway first: senior help, early intubation or surgical airway if progressing. Treat throat attacks early with IV C1-INH or icatibant; if unavailable, solvent-detergent plasma, else FFP. No tranexamic acid or androgens for attacks.",
        options: [
          { t: "Senior airway help now; fresh frozen plasma (no C1-INH/icatibant); prepare for intubation", ok: true, why: "Airway plus available specific therapy.", ref: "WAO; Merck" },
          { t: "Tranexamic acid IV", ok: false, harm: 25, pit: "txa", why: "Tranexamic acid is not for attacks." },
          { t: "Antihistamine and observe in the waiting room", ok: false, harm: 30, pit: "airway", why: "The airway can close quickly." },
          { t: "Danazol now for the attack", ok: false, harm: 20, why: "Androgens aren't attack treatment." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do ACE inhibitors and C1-INH deficiency both cause it?", sec: "patho",
        teach: "Low or faulty C1-INH → uncontrolled kallikrein → excess bradykinin → B2 receptor → leaky vessels. ACE breaks down bradykinin, so ACE inhibitors provoke attacks; icatibant blocks B2.",
        options: [
          { t: "Both leave too much bradykinin acting on B2 receptors", ok: true, why: "Explains icatibant and ACE-inhibitor risk.", ref: "WAO/EAACI" },
          { t: "Both release histamine", ok: false, why: "Bradykinin, not histamine." },
          { t: "Both are allergies", ok: false, why: "HAE is not an IgE-mediated allergy." },
          { t: "Both lower platelets", ok: false, why: "It is excess bradykinin in both." }
        ] },
      { type: "choose", tag: "Prevent", q: "Recovered. Next?", sec: "manage",
        teach: "Avoid ACE inhibitors and oestrogen pills in HAE. Before dental or airway procedures: C1-INH ~1 h before, or FFP/danazol if unavailable. Long-term: C1-INH, lanadelumab or berotralstat; danazol second line (not children).",
        options: [
          { t: "Stop the oestrogen pill; never ACE inhibitors; prophylaxis before dental work; specialist referral; family testing", ok: true, why: "Removes triggers and plans prevention.", ref: "WAO; Merck" },
          { t: "Continue the pill", ok: false, harm: 20, pit: "trigger", why: "Oestrogen triggers attacks." },
          { t: "Start enalapril for BP later", ok: false, harm: 25, pit: "trigger", why: "ACE inhibitors provoke attacks." },
          { t: "Tooth extraction with no prophylaxis", ok: false, harm: 20, why: "Procedures trigger throat attacks." }
        ] }
    ],
    debrief: `<ul><li><b>No hives + no adrenaline response</b> → bradykinin angioedema.</li>
      <li><b>Airway first;</b> C1-INH or icatibant, else plasma/FFP.</li>
      <li><b>No tranexamic acid or androgens</b> for attacks.</li>
      <li><b>Avoid oestrogen and ACE inhibitors;</b> prophylaxis before procedures.</li></ul>`
  });

  /* ===================== 3. Scurvy ===================== */
  add({
    id: "scurvy-gums-alone", chapter: "scurvy-pellagra", chapterTitle: "Scurvy and Pellagra (Vitamin C and Niacin Deficiency)",
    title: "Bleeding gums, normal clotting", teaser: "A 74-year-old man living alone has swollen purple gums and bruised legs. His clotting tests are normal. He's eaten rice and tea for months — the fix is four small tablets.", specialty: "Medicine", hue: 40, level: 3, diff: 2, band: 3,
    badge: "Look at the Hairs", diagnosis: "Scurvy (vitamin C deficiency)",
    patient: "Man, 74, lives alone", setting: "District hospital medical OPD, Chhukha",
    vitals: { BP: "118/70", HR: "88", Temp: "36.7 °C", Weight: "48 kg" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise scurvy", stages: [3] },
      { t: "Treat with vitamin C and diet", stages: [4] },
      { t: "Recognise pellagra", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Vitamin C dose errors." },
      { id: "dvt", t: "Mislabelling leg swelling." },
      { id: "no-thiamine", t: "Forgetting thiamine in drinkers." }
    ],
    intro: "<p>A 74-year-old man living alone has <b>swollen, bleeding gums</b> and <b>bruises on his legs</b>. He eats mostly rice and tea.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Diet", a: "<b>No fruit or vegetables for months.</b>", k: "key", why: "Vitamin C deficiency.", sec: "glance" },
        { t: "Alcohol", a: "Occasional ara.", k: "ok", why: "Risk factor.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Gums", a: "<b>Swollen, purple, spongy, bleeding.</b>", k: "key", why: "Classic scurvy.", sec: "presentation" },
        { t: "Skin", a: "<b>Perifollicular haemorrhages, coiled hairs, leg bruises.</b>", k: "key", why: "Pathognomonic signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clotting and platelets", tier: 2, tat: 60, a: "<b>Normal.</b>", k: "key", why: "Bleeding is capillary fragility.", sec: "scenarios" },
        { t: "Hb", tier: 1, tat: 30, a: "10.8 g/dL.", k: "ok", why: "Anaemia common.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Purple gums, perifollicular bleeds, coiled hairs, normal clotting.", sec: "glance",
        teach: "Scurvy: swollen purple bleeding gums, perifollicular haemorrhages, coiled hairs, leg bruising, poor healing, joint bleeds. Risks: poor diet, alcohol, malabsorption. Clotting is normal.",
        options: [
          { t: "Scurvy", ok: true, why: "Classic gum and follicular signs.", ref: "Merck" },
          { t: "Leukaemia — urgent referral only", ok: false, harm: 10, why: "Normal counts; classic scurvy signs." },
          { t: "Warfarin overdose", ok: false, harm: 15, why: "Her clotting tests are normal." },
          { t: "Gingivitis — mouthwash only", ok: false, harm: 15, why: "This is a systemic deficiency." }
        ] },
      { type: "choose", tag: "Treat", q: "Vitamin C 250 mg tablets (NEML).", sec: "manage", heal: 15,
        teach: "Adults: ascorbic acid 500–1000 mg orally once daily for 1–2 weeks (2–4 × 250 mg tablets), then a diet with fruit and vegetables (five servings > 200 mg/day). Function returns within days. Dental review.",
        options: [
          { t: "Vitamin C 1,000 mg (4 × 250 mg) daily for 1–2 weeks; fruit and vegetables; dental review", ok: true, why: "Correct vitamin C dose and diet.", ref: "Merck" },
          { t: "Vitamin C 10,000 mg daily", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 500–1000 mg." },
          { t: "Vitamin K injection", ok: false, harm: 15, why: "Clotting is normal; needs vitamin C." },
          { t: "Platelet transfusion", ok: false, harm: 20, why: "His platelets are normal." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do gums and skin bleed?", sec: "patho",
        teach: "Vitamin C is needed for collagen formation; without it capillaries are fragile (haemorrhage), osteoid and dentine form poorly, wounds don't heal.",
        options: [
          { t: "Without vitamin C, collagen is weak and capillaries break", ok: true, why: "Explains bleeding with normal clotting.", ref: "Merck" },
          { t: "Low platelets", ok: false, why: "Collagen defect; platelets normal." },
          { t: "Clotting factor loss", ok: false, why: "His clotting tests are normal." },
          { t: "Infection of the gums", ok: false, why: "It is a defect of collagen." }
        ] },
      { type: "choose", tag: "Next patient", scene: "<p><b>A drinker</b> with a dark scaly rash on sun-exposed hands and neck, diarrhoea and confusion.</p>", q: "Treat?", sec: "manage",
        teach: "Pellagra: symmetrical dark scaly rash on sun-exposed skin (glove, Casal necklace), sore tongue, diarrhoea, confusion. Nicotinamide 250–500 mg daily plus B vitamins; thiamine for confusion in a drinker; sun protection; treat alcohol.",
        options: [
          { t: "Pellagra — nicotinamide 250–500 mg daily, B complex, thiamine, sun protection, alcohol support", ok: true, why: "Niacin plus thiamine for a confused drinker.", ref: "Merck" },
          { t: "Sunburn cream only", ok: false, harm: 20, why: "Systemic niacin deficiency." },
          { t: "Antipsychotic for confusion only", ok: false, harm: 20, why: "Treat the niacin deficiency." },
          { t: "Skip thiamine", ok: false, harm: 25, pit: "no-thiamine", why: "Confused drinker needs thiamine." }
        ] }
    ],
    debrief: `<ul><li><b>Scurvy:</b> purple gums, perifollicular bleeds, coiled hairs, normal clotting.</li>
      <li><b>Vitamin C 500–1000 mg daily</b> 1–2 weeks (2–4 × 250 mg) + fruit and vegetables.</li>
      <li><b>Pellagra:</b> sun-exposed rash, diarrhoea, confusion → nicotinamide + B vitamins.</li>
      <li><b>Thiamine</b> for a confused drinker.</li></ul>`
  });

  /* ===================== 4. MASLD ===================== */
  add({
    id: "masld-fib4-office", chapter: "masld-adult", chapterTitle: "Fatty Liver (MASLD) — Adults",
    title: "'Fatty liver' on the scan", teaser: "A 48-year-old office worker with diabetes has 'fatty liver' on ultrasound and an ALT of 52. He wants a liver tonic. One calculation sorts his risk — then the work is diet, walking and a statin.", specialty: "Gastroenterology", hue: 90, level: 3, diff: 3, band: 3,
    badge: "Calculate FIB-4", diagnosis: "MASLD, low fibrosis risk",
    patient: "Man, 48, type 2 diabetes, BMI 28", setting: "District hospital NCD clinic, Thimphu",
    vitals: { BP: "138/86", BMI: "28", Waist: "98 cm", HbA1c: "7.9%" }, start: 55, target: 145,
    objectives: [
      { t: "Diagnose MASLD and calculate FIB-4", stages: [3] },
      { t: "Lifestyle and metabolic treatment", stages: [4] },
      { t: "Avoid ineffective treatments; refer high risk", stages: [6] }
    ],
    pitfalls: [
      { id: "tonic", t: "Liver tonics/UDCA for MASH." },
      { id: "stop-statin", t: "Withholding statins." },
      { id: "fib4", t: "FIB-4 errors." }
    ],
    intro: "<p>A 48-year-old with <b>type 2 diabetes</b>, BMI 28 and waist 98 cm has <b>'fatty liver'</b> on ultrasound. ALT 52, AST 40, platelets 210.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Alcohol (g/week)", a: "<b>About 4 beers a week.</b>", k: "key", why: "Below MetALD range.", sec: "presentation" },
        { t: "Medicines", a: "Metformin only.", k: "ok", why: "Steroids, amiodarone, methotrexate cause fat.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Metabolic signs", a: "<b>Waist 98 cm; BP 138/86; acanthosis.</b>", k: "key", why: "Cardiometabolic criteria.", sec: "presentation" },
        { t: "Chronic liver disease signs", a: "None.", k: "ok", why: "Spider naevi, splenomegaly, ascites.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HBsAg, anti-HCV", tier: 2, tat: 120, a: "<b>Negative.</b>", k: "key", why: "Exclude viral hepatitis.", sec: "scenarios" },
        { t: "Lipids", tier: 2, tat: 120, a: "LDL 3.8, TG 2.4.", k: "ok", why: "Treat lipids.", sec: "manage" }
      ] },
      { type: "choose", tag: "FIB-4", q: "FIB-4 = age × AST ÷ (platelets × √ALT) = 48 × 40 ÷ (210 × √52).", sec: "glance",
        teach: "MASLD = steatosis + any 1 of 5 cardiometabolic criteria. FIB-4 for everyone: < 1.3 low risk (primary care); ≥ 1.3 → elastography or referral; > 2.67 → refer. 48 × 40 = 1920; 210 × 7.2 = 1514; 1920 ÷ 1514 ≈ 1.27.",
        options: [
          { t: "MASLD; FIB-4 ≈ 1.27 — low risk, manage in primary care", ok: true, why: "Correct arithmetic and threshold.", ref: "AASLD 2023" },
          { t: "FIB-4 ≈ 12.7 — refer urgently", ok: false, harm: 15, pit: "fib4", why: "A tenfold error — FIB-4 is 1.27." },
          { t: "Alcohol-related liver disease", ok: false, harm: 10, why: "Intake below MetALD range." },
          { t: "Normal — just reassure", ok: false, harm: 15, why: "Treat metabolic risk, not just reassure." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Weight loss: 3–5% improves fat; > 10% for MASH/fibrosis (aim 7–10%). Mediterranean-type diet — in Bhutan smaller rice portions, fewer sweet drinks; 150 min activity/week; cut alcohol; atorvastatin is safe (CV risk); optimise diabetes and BP; repeat FIB-4 in 1–2 years.",
        options: [
          { t: "7–10% weight loss, smaller rice portions, 150 min/week activity, atorvastatin, diabetes and BP care, less alcohol; FIB-4 in 1–2 years", ok: true, why: "Core lifestyle and risk treatment.", ref: "AASLD 2023" },
          { t: "Avoid statins — liver enzymes are up", ok: false, harm: 20, pit: "stop-statin", why: "Statins are safe in MASLD." },
          { t: "Liver tonic (silymarin) and UDCA", ok: false, harm: 15, pit: "tonic", why: "They don't improve liver histology." },
          { t: "Repeat ultrasound monthly", ok: false, harm: 10, why: "Track FIB-4 and risk factors." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does fat injure the liver?", sec: "patho",
        teach: "Insulin resistance, visceral fat, excess calories and fructose (and PNPLA3, common in Asians) → steatosis → lipotoxicity → inflammation (MASH) → fibrosis → cirrhosis. CVD and non-liver cancers kill more than liver disease.",
        options: [
          { t: "Insulin resistance loads the liver with fat; lipotoxicity drives inflammation and fibrosis", ok: true, why: "Explains weight loss as treatment.", ref: "AASLD 2023" },
          { t: "Viral infection", ok: false, why: "MASLD is a metabolic disease." },
          { t: "Fatty foods directly coat the liver", ok: false, why: "Insulin resistance drives fat." },
          { t: "Metformin damage", ok: false, why: "Metformin doesn't cause MASLD." }
        ] },
      { type: "choose", tag: "Other patients", q: "Which is right?", sec: "manage",
        teach: "FIB-4 > 2.67, stiffness > 12 kPa or ALT raised > 6 months → refer. FIB-4 1.3–2.67 without FibroScan → refer for elastography. Pioglitazone or semaglutide improve MASH in diabetes; metformin doesn't treat MASH.",
        options: [
          { t: "FIB-4 2.9 → refer to hepatology; FIB-4 1.8 → elastography/referral", ok: true, why: "This matches the FIB-4 pathway.", ref: "AASLD 2023" },
          { t: "FIB-4 2.9 — lifestyle only, no referral", ok: false, harm: 20, why: "FIB-4 > 2.67 needs referral." },
          { t: "Metformin to treat MASH itself", ok: false, harm: 10, why: "It doesn't improve histology." },
          { t: "Continue alcohol with F3 fibrosis", ok: false, harm: 20, why: "Stop alcohol with ≥ F2 fibrosis." }
        ] }
    ],
    debrief: `<ul><li><b>MASLD:</b> steatosis + 1 cardiometabolic criterion.</li>
      <li><b>FIB-4 = age × AST ÷ (platelets × √ALT):</b> &lt; 1.3 low; &gt; 2.67 refer.</li>
      <li><b>Weight loss 7–10%, activity, statin, diabetes care.</b></li>
      <li><b>No UDCA/silymarin/metformin</b> for MASH itself.</li></ul>`
  });

  /* ===================== 5. Constipation ===================== */
  add({
    id: "constipation-tramadol-calcium", chapter: "constipation-adult", chapterTitle: "Constipation — Adults",
    title: "Since the knee tablets", teaser: "A 68-year-old woman has been constipated for three weeks since starting tramadol for her knees and calcium for her bones. No bleeding, no weight loss. Check the drug chart first.", specialty: "Medicine", hue: 25, level: 3, diff: 2, band: 3,
    badge: "Check the Drug Chart", diagnosis: "Drug-induced constipation (tramadol, calcium)",
    patient: "Aum Dema, 68", setting: "District hospital OPD, Paro",
    vitals: { BP: "132/80", HR: "78", Temp: "36.6 °C", Weight: "56 kg" }, start: 60, target: 145,
    objectives: [
      { t: "Exclude red flags and find the cause", stages: [3] },
      { t: "Stepwise laxatives with correct doses", stages: [4] },
      { t: "Recognise impaction and cancer flags", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Laxative dose errors." },
      { id: "miss-red", t: "Missing red flags." },
      { id: "fibre-opioid", t: "Fibre alone for opioid constipation." }
    ],
    intro: "<p>Aum Dema, 68, has been <b>constipated for 3 weeks since starting tramadol</b> for knee pain and <b>calcium</b> for her bones. Small hard stools every 4–5 days.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Red flags", a: "<b>No weight loss, no blood.</b>", k: "key", why: "Excludes cancer flags.", sec: "glance" },
        { t: "Medicines", a: "<b>Tramadol, calcium.</b>", k: "key", why: "Both constipate.", sec: "glance" },
        { t: "Diet", a: "Little fibre, little water.", k: "ok", why: "Lifestyle cause.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen and rectal exam", a: "<b>Soft, non-distended; soft stool in rectum.</b>", k: "key", why: "No impaction or mass.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb", tier: 1, tat: 30, a: "<b>Normal.</b>", k: "key", why: "Anaemia is a red flag.", sec: "glance" },
        { t: "TSH, calcium", tier: 2, tat: 240, a: "Normal.", k: "ok", why: "Metabolic causes.", sec: "manage" }
      ] },
      { type: "choose", tag: "Cause", q: "New constipation with tramadol and calcium, no red flags.", sec: "glance",
        teach: "Red flags: weight loss, blood, anaemia, new constipation after 50, severe pain, vomiting, distension. Check drugs: opioids, iron, calcium, antacids, anticholinergics, verapamil, amitriptyline, ondansetron.",
        options: [
          { t: "Drug-induced constipation (tramadol, calcium)", ok: true, why: "Timing and drugs; no flags.", ref: "Merck" },
          { t: "Colorectal cancer — colonoscopy first", ok: false, harm: 10, why: "Clear drug cause, no flags, Hb normal." },
          { t: "Irritable bowel syndrome", ok: false, harm: 10, why: "There is a clear drug cause." },
          { t: "Bowel obstruction", ok: false, harm: 15, why: "Soft abdomen, no vomiting." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Switch tramadol to paracetamol where possible; review calcium; fibre 15–20 g/day, water; lactulose 15 mL twice daily plus senna 15 mg at night; review in 2 weeks. With any regular opioid: stimulant ± osmotic, not fibre alone.",
        options: [
          { t: "Paracetamol instead of tramadol; review calcium; fibre and water; lactulose 15 mL BD + senna 15 mg at night", ok: true, why: "Removes cause and treats stepwise.", ref: "Merck; AGA–ACG 2023" },
          { t: "Senna 150 mg at night", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 7.5–15 mg." },
          { t: "Keep tramadol; bran only", ok: false, harm: 15, pit: "fibre-opioid", why: "Not fibre alone with opioids." },
          { t: "Daily enemas long term", ok: false, harm: 15, why: "Use an oral laxative plan." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do opioids and calcium constipate?", sec: "patho",
        teach: "Slow colonic transit (low fibre, drugs, hypothyroidism) → more water absorbed → hard small stools → straining, incomplete emptying.",
        options: [
          { t: "They slow transit, so the colon absorbs more water and stools harden", ok: true, why: "Explains osmotic + stimulant use.", ref: "Merck" },
          { t: "They block the anus", ok: false, why: "They slow colonic transit." },
          { t: "They cause colitis", ok: false, why: "It is slow colonic transit." },
          { t: "They reduce appetite only", ok: false, why: "It is slow colonic transit too." }
        ] },
      { type: "choose", tag: "Other patients", q: "Which is right?", sec: "scenarios",
        teach: "'Diarrhoea' in a bed-bound elderly man → rectal exam: impaction with overflow → disimpact (enemas, manual) then regular laxatives. New constipation in a 60-year-old with anaemia → colonoscopy.",
        options: [
          { t: "Bed-bound 'diarrhoea' → rectal exam for impaction; 60-year-old with anaemia → colonoscopy", ok: true, why: "Overflow and cancer recognised.", ref: "Merck" },
          { t: "Loperamide for the bed-bound man's 'diarrhoea'", ok: false, harm: 25, why: "It is overflow from impaction." },
          { t: "Laxatives for the anaemic 60-year-old", ok: false, harm: 25, pit: "miss-red", why: "Anaemia needs colonoscopy." },
          { t: "Skip the rectal exam", ok: false, harm: 15, why: "The rectal exam finds impaction." }
        ] }
    ],
    debrief: `<ul><li><b>Red flags:</b> weight loss, blood, anaemia, new after 50 → investigate.</li>
      <li><b>Check drugs</b> (opioids, iron, calcium, anticholinergics).</li>
      <li><b>Steps:</b> fibre/fluid → lactulose 15–30 mL → senna 7.5–15 mg.</li>
      <li><b>Opioid = stimulant laxative,</b> not fibre alone; overflow 'diarrhoea' = impaction.</li></ul>`
  });
})();
