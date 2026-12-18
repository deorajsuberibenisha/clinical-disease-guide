/* Clinical Quest cases, set 230 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — rare blood disorders.
   Waldenström hyperviscosity, Langerhans cell histiocytosis in an infant, hypereosinophilic syndrome with Strongyloides risk,
   hereditary haemorrhagic telangiectasia, and DIC/warfarin coagulopathy. Every finding, threshold and dose is taken from the
   named chapter (js/pages/<chapter>.js) and its references (Merck for the rare chapters; Bhutan notes as labelled). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Waldenström ===================== */
  add({
    id: "wm-blurred-vision-igm-nosebleeds", chapter: "waldenstrom-macroglobulinaemia", chapterTitle: "Waldenström Macroglobulinaemia",
    title: "Blurred vision, headache, nosebleeds", teaser: "A 72-year-old man with an IgM paraprotein has blurred vision, headache, confusion and bleeding gums. His fundi show sausage-shaped veins. Thick blood is the emergency — and rituximab first would make it worse.", specialty: "Haematology", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Exchange First", diagnosis: "Waldenström macroglobulinaemia with hyperviscosity",
    patient: "Man, 72", setting: "Medical ward, JDWNRH",
    vitals: { HR: "96", BP: "150/88", Hb: "8.4 g/dL", GCS: "14" }, start: 50, target: 125,
    decay: { grace: 125, every: 4, drop: 4, why: "Hyperviscosity can cause stroke, blindness and coma." },
    objectives: [
      { t: "Recognise hyperviscosity", stages: [3] },
      { t: "Emergency treatment", stages: [4, 5] },
      { t: "Long-term plan", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "ritux-first", t: "Rituximab before plasma exchange." },
      { id: "transfuse-fast", t: "Rapid transfusion in hyperviscosity." }
    ],
    intro: "<p>A 72-year-old with a known <b>IgM paraprotein</b> has <b>blurred vision, headache, confusion</b> and <b>gum bleeding</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Eyes, head, bleeding", a: "<b>Vision blurred for a week; headache; confused today; gums and nose bleeding.</b>", k: "key", min: 1, why: "Classic hyperviscosity symptoms.", sec: "presentation" },
        { t: "Feet, infections", a: "Tingling feet; frequent chest infections.", k: "ok", min: 1, why: "IgM neuropathy and infections.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fundi, nodes, spleen", a: "<b>Dilated sausage-shaped retinal veins with haemorrhages; nodes; spleen 4 cm.</b>", k: "key", min: 1, why: "Fundal changes confirm hyperviscosity.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "SPEP/IgM, FBC, viscosity, marrow (MYD88)", tier: 3, tat: 120, a: "<b>IgM paraprotein very high; Hb 8.4; marrow lymphoplasmacytic, MYD88 mutation.</b>", k: "key", why: "IgM + lymphoplasmacytic marrow + MYD88 = WM.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "Older adult with IgM paraprotein, anaemia and lymphoplasmacytic marrow (MYD88) = Waldenström. MYD88 is not seen in myeloma. Hyperviscosity: blurred vision, headache, confusion, bleeding.",
        options: [
          { t: "Waldenström macroglobulinaemia with hyperviscosity syndrome", ok: true, why: "IgM, MYD88, and hyperviscosity symptoms.", ref: "Waldenström chapter [1] (Merck)" },
          { t: "Multiple myeloma", ok: false, harm: 15, why: "Myeloma is usually IgG/IgA; MYD88 is WM." },
          { t: "Stroke", ok: false, harm: 20, why: "Fundi and IgM point to hyperviscosity." },
          { t: "Hypertensive retinopathy", ok: false, harm: 15, why: "Sausage veins and bleeding suggest hyperviscosity." }
        ] },
      { type: "choose", tag: "Emergency", q: "Immediate treatment?", sec: "manage",
        teach: "Hyperviscosity: plasma exchange first — it lowers IgM quickly. Plasma exchange before rituximab when IgM is high.",
        options: [
          { t: "Urgent plasma exchange", ok: true, why: "Removes IgM rapidly and reverses symptoms.", ref: "Waldenström chapter [1] (Merck)" },
          { t: "Rituximab today", ok: false, harm: 30, pit: "ritux-first", why: "Rituximab can flare IgM; exchange first." },
          { t: "Aspirin for the headache", ok: false, harm: 20, why: "Aspirin worsens the bleeding." },
          { t: "Wait for haematology clinic", ok: false, harm: 30, why: "Hyperviscosity is an emergency." }
        ] },
      { type: "choose", tag: "Transfuse", q: "Hb 8.4. Transfuse now?", sec: "manage",
        teach: "Hyperviscosity: lower IgM first; local teams recognise and refer urgently. STANDARD (not in chapter): rapid red-cell transfusion before exchange adds viscosity.",
        options: [
          { t: "Prioritise plasma exchange; avoid rapid transfusion until viscosity falls", ok: true, why: "Red cells add to the thick blood.", ref: "Waldenström chapter [1]" },
          { t: "Transfuse 3 units quickly", ok: false, harm: 25, pit: "transfuse-fast", why: "Raises viscosity further." },
          { t: "IV iron only", ok: false, harm: 15, why: "The anaemia is not iron deficiency." },
          { t: "Erythropoietin now", ok: false, harm: 15, why: "Doesn't address the emergency." }
        ] },
      { type: "choose", tag: "Treat", q: "After exchange: definitive therapy?", sec: "drugs",
        teach: "Symptomatic: bendamustine + rituximab first-line; other options BTK inhibitors, proteasome inhibitors, immunomodulators. Specialist haematology only.",
        options: [
          { t: "Bendamustine + rituximab (specialist referral)", ok: true, why: "First-line chemo-immunotherapy.", ref: "Waldenström chapter [1] (Merck)" },
          { t: "No treatment ever", ok: false, harm: 25, why: "He is symptomatic and needs therapy." },
          { t: "Autologous transplant immediately", ok: false, harm: 15, why: "This is not the first-line option." },
          { t: "Steroids alone", ok: false, harm: 15, why: "Steroids alone are not standard therapy." }
        ] },
      { type: "choose", tag: "Watch", multi: true, scene: "<p>Another man, 70, has an <b>IgM paraprotein, no symptoms, normal Hb</b>.</p>", q: "Plan — select all.", sec: "manage",
        teach: "No symptoms: often no treatment for many years; monitor. Median survival 7–10 years. Teach warning symptoms.",
        options: [
          { t: "Monitor without treatment", ok: true, why: "Asymptomatic WM may not need therapy for years.", ref: "Waldenström chapter [1] (Merck)" },
          { t: "Teach hyperviscosity warning signs (vision, headache, bleeding)", ok: true, why: "Early recognition saves sight." },
          { t: "Periodic FBC and IgM", ok: true, why: "Regular tests detect progression." },
          { t: "Start bendamustine–rituximab now", ok: false, harm: 20, why: "Treat only when symptomatic." }
        ] }
    ],
    debrief: `<ul><li><b>IgM + lymphoplasmacytic marrow + MYD88</b> = Waldenström.</li>
      <li><b>Blurred vision, headache, bleeding</b> = hyperviscosity → <b>plasma exchange first</b>.</li>
      <li><b>No rituximab before exchange</b> when IgM is high; avoid rapid transfusion.</li>
      <li><b>Bendamustine + rituximab</b> when symptomatic; asymptomatic → monitor.</li></ul>`
  });

  /* ===================== 2. LCH ===================== */
  add({
    id: "lch-infant-rash-ear-thirst", chapter: "langerhans-cell-histiocytosis", chapterTitle: "Langerhans Cell Histiocytosis (LCH)",
    title: "The 'seborrhoeic dermatitis' that bleeds", teaser: "A 14-month-old has a scaly, purpuric scalp and groin rash that hasn't responded to three creams, a draining ear, a big liver and spleen, and now drinks and wets constantly. This is not eczema.", specialty: "Paediatric haematology", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Biopsy the Rash", diagnosis: "Multisystem LCH with risk-organ involvement and diabetes insipidus",
    patient: "Boy, 14 months", setting: "Paediatric ward, JDWNRH",
    vitals: { HR: "140", T: "37.9 °C", Hb: "7.9 g/dL", Platelets: "62 ×10⁹/L" }, start: 50, target: 8,
    decay: { grace: 8, every: 4, drop: 4, why: "Risk-organ LCH in infants can be fatal without chemotherapy." },
    objectives: [
      { t: "Suspect LCH", stages: [3] },
      { t: "Confirm and classify", stages: [4, 5] },
      { t: "Treat and support", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "eczema", t: "Calling it eczema." },
      { id: "no-ddavp", t: "Missing diabetes insipidus." }
    ],
    intro: "<p>A 14-month-old has a <b>purpuric scaly scalp/groin rash</b>, <b>ear discharge</b>, <b>hepatosplenomegaly</b> and <b>polyuria</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Rash course, ear, thirst", a: "<b>Rash 4 months, no response to three creams; ear discharging; drinking and wetting constantly.</b>", k: "key", min: 1, why: "Non-responding rash, ear discharge and DI are LCH clues.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, liver, spleen, skull", a: "<b>Scaly purpuric papules on scalp and groin; liver 4 cm, spleen 3 cm; soft skull swelling.</b>", k: "key", min: 1, why: "Risk organs (liver/spleen) and bone lesion.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Skin biopsy (CD1a, langerin), FBC, skull X-ray, urine/serum osmolality", tier: 3, tat: 1440, a: "<b>CD1a+, langerin+; Hb 7.9, platelets 62; punched-out skull lesion; dilute urine with high serum osmolality.</b>", k: "key", why: "Biopsy confirms; cytopenia = marrow involvement; DI.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "glance",
        teach: "Infant seborrhoeic/purpuric rash not responding, ear discharge, thirst/polyuria, punched-out skull lesion = think LCH; confirm by biopsy (CD1a, langerin).",
        options: [
          { t: "Langerhans cell histiocytosis", ok: true, why: "Non-responding purpuric rash, ear, DI, hepatosplenomegaly.", ref: "LCH chapter [1] (Merck); Bhutan note" },
          { t: "Seborrhoeic dermatitis — stronger steroid cream", ok: false, harm: 25, pit: "eczema", why: "Purpura and organomegaly are not eczema." },
          { t: "Chronic otitis media only", ok: false, harm: 20, why: "Misses multisystem disease." },
          { t: "Child abuse", ok: false, harm: 15, why: "Rash, DI and organomegaly fit LCH." }
        ] },
      { type: "choose", tag: "Classify", q: "Liver, spleen and marrow involved. Which form?", sec: "overview",
        teach: "Multisystem with risk organ (Letterer-Siwe): under 2 years; rash, ear discharge, nodes, liver/spleen, cytopenia. Risk organs: liver, spleen, marrow.",
        options: [
          { t: "Multisystem LCH with risk-organ involvement", ok: true, why: "Liver, spleen and marrow are risk organs.", ref: "LCH chapter [1] (Merck)" },
          { t: "Single-system eosinophilic granuloma", ok: false, harm: 20, why: "Multiple systems involved." },
          { t: "Congenital self-healing", ok: false, harm: 25, why: "That is the neonatal skin-only form." },
          { t: "Lung-only LCH", ok: false, harm: 15, why: "No lung disease described." }
        ] },
      { type: "choose", tag: "DI", q: "Dilute urine, high serum osmolality.", sec: "drugs",
        teach: "Diabetes insipidus in 5–50%; hormone replacement for ADH deficiency (desmopressin).",
        options: [
          { t: "ADH deficiency — desmopressin with fluid balance monitoring", ok: true, why: "Pituitary LCH causes diabetes insipidus.", ref: "LCH chapter [1] (Merck)" },
          { t: "Restrict fluids", ok: false, harm: 30, pit: "no-ddavp", why: "Dangerous dehydration and hypernatraemia." },
          { t: "Insulin", ok: false, harm: 25, why: "This is not diabetes mellitus." },
          { t: "Ignore — toddlers drink a lot", ok: false, harm: 25, pit: "no-ddavp", why: "Diabetes insipidus needs treatment." }
        ] },
      { type: "choose", tag: "Treat", q: "Definitive treatment?", sec: "manage",
        teach: "Chemotherapy for multisystem disease (specialist protocol); refractory: BRAF inhibitors ± MEK inhibitor; BRAF V600E ~⅔.",
        options: [
          { t: "Systemic chemotherapy (specialist protocol); BRAF inhibitor if refractory", ok: true, why: "Multisystem risk-organ disease needs chemotherapy.", ref: "LCH chapter [1] (Merck)" },
          { t: "Curettage of skull lesion only", ok: false, harm: 25, why: "Local treatment is for single bone." },
          { t: "Observe — it self-heals", ok: false, harm: 30, why: "Risk-organ disease can be fatal." },
          { t: "Radiotherapy to the liver", ok: false, harm: 25, why: "Liver radiotherapy is not the treatment." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "Supportive care — select all.", sec: "manage",
        teach: "Hygiene for ear, skin and dental lesions; transfusion for cytopenias; growth and endocrine follow-up (short stature up to 40%).",
        options: [
          { t: "Ear, skin and dental hygiene", ok: true, why: "Good hygiene reduces infection.", ref: "LCH chapter [1] (Merck)" },
          { t: "Transfuse for symptomatic cytopenias", ok: true, why: "Marrow involvement causes the cytopenias." },
          { t: "Long-term growth and pituitary follow-up", ok: true, why: "Short stature and hypopituitarism occur." },
          { t: "Stop desmopressin once chemo starts", ok: false, harm: 20, why: "LCH diabetes insipidus is usually permanent." }
        ] }
    ],
    debrief: `<ul><li><b>Infant purpuric 'seborrhoeic' rash + ear discharge + DI + organomegaly</b> → LCH.</li>
      <li><b>Biopsy:</b> CD1a, langerin. Liver/spleen/marrow = risk organs.</li>
      <li><b>Desmopressin</b> for DI; <b>chemotherapy</b> for multisystem disease.</li>
      <li><b>BRAF inhibitors</b> if refractory; long-term endocrine follow-up.</li></ul>`
  });

  /* ===================== 3. HES ===================== */
  add({
    id: "hes-eos-heart-strongyloides", chapter: "hypereosinophilic-syndrome", chapterTitle: "Hypereosinophilic Syndrome (HES)",
    title: "Eosinophils 9.0 and a failing heart", teaser: "A 38-year-old farmer from Samtse, 60 kg, has breathlessness, an itchy rash and numb feet. Eosinophils are 9.0 ×10⁹/L for the second time. Echo shows a ventricular thrombus. High-dose steroids are needed — but think of one worm first.", specialty: "Haematology", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Worms Before Steroids", diagnosis: "Hypereosinophilic syndrome with cardiac involvement",
    patient: "Man, 38, 60 kg", setting: "Medical ward, JDWNRH",
    vitals: { HR: "108", BP: "106/70", SpO2: "93%", Eos: "9.0 ×10⁹/L" }, start: 50, target: 125,
    decay: { grace: 125, every: 4, drop: 4, why: "Organ-threatening eosinophilic damage progresses daily." },
    objectives: [
      { t: "Diagnose HES", stages: [3] },
      { t: "Treat safely", stages: [4, 5] },
      { t: "Targeted therapy", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "strongy", t: "High-dose steroids without considering Strongyloides." },
      { id: "dose", t: "Steroid dose error." }
    ],
    intro: "<p>A 38-year-old farmer has <b>breathlessness, rash, numb feet</b>; eosinophils <b>9.0 ×10⁹/L</b> twice.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Symptoms, drugs, worms, travel", a: "<b>Breathless 2 weeks; itchy rash; numb feet; barefoot farming; no new drugs.</b>", k: "key", min: 1, why: "Organ symptoms; barefoot work = Strongyloides risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Heart, lungs, skin, nerves", a: "<b>Raised JVP, basal crackles; urticarial rash; reduced sensation in feet.</b>", k: "key", min: 1, why: "Heart failure, skin and neuropathy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Repeat eosinophils, echo, troponin", tier: 2, tat: 120, a: "<b>Eosinophils 9.0 (2 weeks apart); LV thrombus and endomyocardial thickening; troponin raised.</b>", k: "key", why: "Persistent eosinophilia with cardiac damage.", sec: "presentation" },
        { t: "Stool, Strongyloides serology, FIP1L1::PDGFRA", tier: 3, tat: 1440, a: "Stool negative; serology pending; fusion gene sent.", k: "ok", why: "Exclude worms; check clonal cause.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Interpretation?", sec: "glance",
        teach: "Eosinophils > 1.5 ×10⁹/L on two occasions ≥ 2 weeks apart, with organ damage and no secondary cause = HES. Heart: fibrosis, clots, failure.",
        options: [
          { t: "Hypereosinophilic syndrome with cardiac involvement", ok: true, why: "Persistent eosinophilia with organ damage.", ref: "HES chapter [1] (Merck)" },
          { t: "Allergic rash only", ok: false, harm: 20, why: "Cardiac thrombus means organ damage." },
          { t: "Viral myocarditis", ok: false, harm: 15, why: "Eosinophils 9.0 explain it." },
          { t: "Normal for a farmer", ok: false, harm: 25, why: "Organ damage is present on echo." }
        ] },
      { type: "choose", tag: "Worm", q: "Before high-dose steroid?", sec: "ddx",
        teach: "Strongyloides: consider before high-dose steroids — hyperinfection can be fatal. Exclude worm infection first.",
        options: [
          { t: "Address Strongyloides (test, and cover empirically given exposure) alongside steroids", ok: true, why: "Steroids can trigger fatal hyperinfection.", ref: "HES chapter [1] (Merck); Bhutan note" },
          { t: "High-dose steroid with no thought of worms", ok: false, harm: 30, pit: "strongy", why: "Risk of fatal hyperinfection." },
          { t: "Wait for serology before any steroid", ok: false, harm: 25, why: "Organ-threatening disease needs steroid now." },
          { t: "Albendazole only, no steroid", ok: false, harm: 25, why: "Organ damage needs urgent steroid." }
        ] },
      { type: "choose", tag: "Steroid", q: "Organ-threatening. 60 kg. Dose?", sec: "drugs",
        teach: "Emergency: prednisone 1 mg/kg up to methylprednisolone 1 g IV; repeat daily if eosinophils fall ≥ 50% in 24 h, otherwise change treatment. 60 kg → 60 mg.",
        options: [
          { t: "Prednisolone 60 mg (1 mg/kg) or IV methylprednisolone up to 1 g; check eosinophil fall at 24 h", ok: true, why: "1 mg/kg × 60 kg = 60 mg daily.", ref: "HES chapter [1] (Merck)" },
          { t: "Prednisolone 6 mg", ok: false, harm: 25, pit: "dose", why: "Tenfold under-dose: 60 mg." },
          { t: "Prednisolone 600 mg", ok: false, harm: 30, pit: "dose", why: "Tenfold over-dose: 60 mg." },
          { t: "Hydrocortisone cream", ok: false, harm: 25, why: "Systemic treatment needed." }
        ] },
      { type: "choose", tag: "Gene", q: "FIP1L1::PDGFRA positive.", sec: "drugs",
        teach: "FIP1L1::PDGFRA: low-dose imatinib. Clonal type: often men; anaemia, high tryptase and B12; endomyocardial fibrosis.",
        options: [
          { t: "Low-dose imatinib", ok: true, why: "PDGFRA fusion is imatinib-responsive.", ref: "HES chapter [1] (Merck)" },
          { t: "Steroids alone indefinitely", ok: false, harm: 20, why: "Imatinib targets the cause." },
          { t: "Mepolizumab first", ok: false, harm: 15, why: "Mepolizumab is for idiopathic HES." },
          { t: "No change", ok: false, harm: 20, why: "Targeted therapy available." }
        ] },
      { type: "choose", tag: "Organ", multi: true, q: "Organ care — select all.", sec: "manage",
        teach: "Treat organ damage such as heart failure; steroid-sparing options hydroxyurea, interferon alfa; mepolizumab for idiopathic HES.",
        options: [
          { t: "Treat heart failure", ok: true, why: "Organ damage needs its own treatment.", ref: "HES chapter [1] (Merck)" },
          { t: "Anticoagulate the LV thrombus (cardiology)", ok: true, why: "Clots cause stroke-like events." },
          { t: "Plan a steroid-sparing agent if PDGFRA negative", ok: true, why: "Hydroxyurea, interferon or mepolizumab." },
          { t: "Stop steroids abruptly once eosinophils fall", ok: false, harm: 20, why: "Continue 2 weeks, then taper." }
        ] }
    ],
    debrief: `<ul><li><b>Eosinophils &gt; 1.5 twice ≥ 2 weeks apart + organ damage</b> = HES.</li>
      <li><b>Strongyloides</b> before high-dose steroids.</li>
      <li><b>Prednisolone 1 mg/kg</b> (60 kg = 60 mg) or methylprednisolone ≤ 1 g; check 24 h fall.</li>
      <li><b>PDGFRA → imatinib;</b> treat heart failure and thrombus.</li></ul>`
  });

  /* ===================== 4. HHT ===================== */
  add({
    id: "hht-nosebleeds-lip-spots-stroke", chapter: "hht", chapterTitle: "Hereditary Haemorrhagic Telangiectasia (HHT)",
    title: "Nosebleeds, red spots, and a brain abscess", teaser: "A 34-year-old woman with lifelong nosebleeds, iron deficiency and red spots on her lips was admitted with a brain abscess. Her mother has the same spots. The abscess came through a hole in her lungs.", specialty: "Medicine", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Look at the Lips", diagnosis: "HHT with pulmonary AVM causing brain abscess",
    patient: "Woman, 34", setting: "Medical ward, JDWNRH",
    vitals: { HR: "98", BP: "116/72", SpO2: "91%", Hb: "8.0 g/dL" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated lung AVMs cause further strokes and abscesses." },
    objectives: [
      { t: "Diagnose HHT", stages: [3] },
      { t: "Find the AVMs", stages: [4, 5] },
      { t: "Treat bleeding and protect", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "no-filter", t: "No air filter on IV lines." },
      { id: "no-family", t: "Not screening relatives." }
    ],
    intro: "<p>A 34-year-old with <b>recurrent nosebleeds</b>, <b>lip telangiectases</b> and a <b>brain abscess</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nosebleeds, family, iron", a: "<b>Spontaneous nosebleeds since childhood; on iron for years; mother has the same red spots and nosebleeds.</b>", k: "key", min: 1, why: "Epistaxis + family history are Curaçao criteria.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lips, tongue, fingers, chest", a: "<b>Multiple telangiectases on lips, tongue and fingertips; SpO2 91%; bruit over right lower chest.</b>", k: "key", min: 1, why: "Telangiectases; hypoxia and bruit suggest lung AVM.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Contrast echo / CT chest, FBC, ferritin", tier: 3, tat: 120, a: "<b>Large right lower lobe pulmonary AVM; Hb 8.0, ferritin low.</b>", k: "key", why: "Lung AVM explains paradoxical abscess.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Curaçao criteria?", sec: "glance",
        teach: "Curaçao: epistaxis, telangiectases, visceral lesions, family history. ≥ 3 definite; 2 possible.",
        options: [
          { t: "Definite HHT — all 4 criteria", ok: true, why: "Epistaxis, telangiectases, lung AVM, mother.", ref: "HHT chapter [1] (Merck)" },
          { t: "Possible HHT only", ok: false, harm: 15, why: "≥ 3 Curaçao criteria = definite HHT." },
          { t: "Simple anterior epistaxis", ok: false, harm: 20, why: "Telangiectases and family history." },
          { t: "Bleeding disorder", ok: false, harm: 15, why: "Clotting tests don't explain the AVM." }
        ] },
      { type: "choose", tag: "Why abscess", q: "Why did she get a brain abscess?", sec: "patho",
        teach: "Lung AVM → paradoxical emboli → stroke, brain abscess. Screen and treat lung AVMs (embolisation).",
        options: [
          { t: "Paradoxical embolism through a pulmonary AVM — refer for embolisation", ok: true, why: "AVM bypasses the lung filter.", ref: "HHT chapter [1] (Merck)" },
          { t: "Dental infection only", ok: false, harm: 15, why: "The lung AVM is the route for emboli." },
          { t: "Coincidence", ok: false, harm: 20, why: "Lung AVMs cause abscesses." },
          { t: "Antibiotics alone, no AVM treatment", ok: false, harm: 25, why: "Recurrence unless embolised." }
        ] },
      { type: "choose", tag: "IV safety", q: "Inpatient IV cannula — precaution?", sec: "manage",
        teach: "Air filters on IV lines (lung AVM: air embolism reaches the brain).",
        options: [
          { t: "Air filter on every IV line", ok: true, why: "Prevents paradoxical air embolism.", ref: "HHT chapter [1] (Merck)" },
          { t: "No precautions", ok: false, harm: 25, pit: "no-filter", why: "Air can embolise to the brain." },
          { t: "Avoid IV access entirely", ok: false, harm: 15, why: "Use an air filter instead of avoiding IVs." },
          { t: "Only central lines need filters", ok: false, harm: 15, pit: "no-filter", why: "Filters are needed on all IV lines." }
        ] },
      { type: "choose", tag: "Bleeding", multi: true, q: "Nosebleeds and anaemia — select all.", sec: "drugs",
        teach: "Iron replacement; transfusion if needed; tranexamic acid; ENT treatment of nasal telangiectases; bevacizumab for severe bleeding.",
        options: [
          { t: "Iron replacement (transfuse if needed)", ok: true, why: "She has iron deficiency anaemia.", ref: "HHT chapter [1] (Merck)" },
          { t: "Tranexamic acid", ok: true, why: "Reduces bleeding; on NEML." },
          { t: "ENT treatment of nasal telangiectases", ok: true, why: "Local treatment reduces nosebleeds." },
          { t: "Aspirin", ok: false, harm: 20, why: "Aspirin worsens the bleeding." }
        ] },
      { type: "choose", tag: "Family", q: "Her 12-year-old son has occasional nosebleeds.", sec: "populations",
        teach: "Autosomal dominant; screen relatives for lung and brain AVMs.",
        options: [
          { t: "Assess and screen for lung AVM (autosomal dominant)", ok: true, why: "50% risk; AVMs can be silent.", ref: "HHT chapter [1] (Merck)" },
          { t: "Children don't need screening", ok: false, harm: 20, pit: "no-family", why: "Silent AVMs can cause stroke." },
          { t: "Only screen if he has a stroke", ok: false, harm: 25, pit: "no-family", why: "Screening prevents a first stroke." },
          { t: "Cauterise and reassure", ok: false, harm: 15, why: "He needs screening for AVMs." }
        ] }
    ],
    debrief: `<ul><li><b>Curaçao:</b> epistaxis, telangiectases, visceral AVM, family — ≥ 3 definite.</li>
      <li><b>Lung AVM</b> → paradoxical emboli (stroke, abscess) → embolisation.</li>
      <li><b>Air filters</b> on all IV lines.</li>
      <li><b>Iron, tranexamic acid, ENT;</b> screen relatives.</li></ul>`
  });

  /* ===================== 5. Bleeding / DIC ===================== */
  add({
    id: "dic-sepsis-warfarin-ooze", chapter: "bleeding-adult", chapterTitle: "Bleeding Disorders & Coagulopathy",
    title: "Oozing from every line", teaser: "A 64-year-old woman, 60 kg, on warfarin for AF, is in septic shock and oozing from cannula sites, gums and urine. Platelets 38, PT and aPTT long, fibrinogen 1.1. Separate the warfarin from the DIC and replace exactly what's missing.", specialty: "Critical care / haematology", hue: 355, level: 3, diff: 5, band: 6,
    badge: "Replace What's Missing", diagnosis: "DIC from sepsis with warfarin effect",
    patient: "Woman, 64, 60 kg", setting: "ICU, JDWNRH",
    vitals: { HR: "122", BP: "86/50", INR: "4.8", Platelets: "38 ×10⁹/L" }, start: 50, target: 65,
    decay: { grace: 65, every: 4, drop: 4, why: "Bleeding and organ failure worsen hourly." },
    objectives: [
      { t: "Read the pattern", stages: [3] },
      { t: "Replace correctly", stages: [4, 5, 6] },
      { t: "Treat the cause", stages: [7] }
    ],
    pitfalls: [
      { id: "dose", t: "Blood product or vitamin K dose error." },
      { id: "no-cause", t: "Products without treating the cause." }
    ],
    intro: "<p>A 64-year-old on <b>warfarin</b> in <b>septic shock</b> is oozing from lines, gums and urine.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drugs, trigger, bleeding history", a: "<b>Warfarin for AF; urosepsis 2 days; no lifelong bleeding.</b>", k: "key", min: 1, why: "Acquired: warfarin plus sepsis-triggered DIC.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding sites, skin", a: "<b>Oozing at cannula sites, gums; haematuria; purpura; cold peripheries.</b>", k: "key", min: 1, why: "Diffuse bleeding with shock.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, PT/INR, aPTT, fibrinogen, D-dimer", tier: 2, tat: 60, a: "<b>Platelets 38; INR 4.8; aPTT long; fibrinogen 1.1 g/L; D-dimer very high.</b>", k: "key", why: "Low platelets, long PT and aPTT = DIC pattern.", sec: "invest" }
      ] },
      { type: "choose", tag: "Pattern", q: "Interpretation?", sec: "ddx",
        teach: "Low platelets + long PT + long aPTT = DIC, liver failure, massive transfusion, envenoming. Warfarin alone: normal platelets, long PT.",
        options: [
          { t: "DIC from sepsis, compounded by warfarin", ok: true, why: "Low platelets, long PT/aPTT, low fibrinogen, high D-dimer.", ref: "Bleeding chapter [1]" },
          { t: "Warfarin over-anticoagulation only", ok: false, harm: 20, why: "Warfarin doesn't lower platelets or fibrinogen." },
          { t: "ITP", ok: false, harm: 20, why: "ITP has normal PT and aPTT." },
          { t: "Haemophilia", ok: false, harm: 20, why: "No lifelong history; platelets low." }
        ] },
      { type: "choose", tag: "Warfarin", q: "Reverse the warfarin?", sec: "drugs",
        teach: "Warfarin bleeding: stop, vitamin K 5–10 mg IV, FFP/PCC.",
        options: [
          { t: "Stop warfarin; vitamin K 5–10 mg IV", ok: true, why: "Chapter dose for warfarin bleeding.", ref: "Bleeding chapter" },
          { t: "Vitamin K 50–100 mg IV", ok: false, harm: 25, pit: "dose", why: "Tenfold error: the dose is 5–10 mg." },
          { t: "Vitamin K 0.5 mg", ok: false, harm: 20, pit: "dose", why: "Tenfold under-dose: 5–10 mg." },
          { t: "Continue warfarin for AF", ok: false, harm: 30, why: "She is actively bleeding now." }
        ] },
      { type: "choose", tag: "FFP", q: "FFP volume (60 kg)?", sec: "manage",
        teach: "DIC bleeding with long PT/aPTT: FFP 15 mL/kg. 60 kg → 900 mL.",
        options: [
          { t: "FFP 900 mL (15 mL/kg)", ok: true, why: "15 mL/kg × 60 kg = 900 mL.", ref: "Bleeding chapter" },
          { t: "FFP 90 mL", ok: false, harm: 25, pit: "dose", why: "Tenfold under-dose: 900 mL." },
          { t: "FFP 9 litres", ok: false, harm: 35, pit: "dose", why: "Tenfold over-dose; fluid overload." },
          { t: "No FFP — give heparin", ok: false, harm: 30, why: "She is actively bleeding now." }
        ] },
      { type: "choose", tag: "Platelets/cryo", multi: true, q: "Fibrinogen 1.1, platelets 38, bleeding — select all.", sec: "manage",
        teach: "Cryo if fibrinogen < 1.5; platelets if bleeding and < 50 (20 if not bleeding).",
        options: [
          { t: "Cryoprecipitate (fibrinogen < 1.5)", ok: true, why: "Fibrinogen 1.1 is below 1.5 g/L.", ref: "Bleeding chapter" },
          { t: "Platelet transfusion (bleeding and < 50)", ok: true, why: "Platelets 38 with bleeding." },
          { t: "Local pressure on oozing sites", ok: true, why: "Local pressure is basic haemostasis." },
          { t: "Withhold platelets until < 10", ok: false, harm: 20, why: "Bleeding threshold is 50." }
        ] },
      { type: "choose", tag: "Cause", q: "The single most important step?", sec: "manage",
        teach: "Resuscitate; treat the cause. DIC: treat cause.",
        options: [
          { t: "Treat the sepsis: antibiotics, source control, resuscitation", ok: true, why: "DIC won't stop until the trigger is treated.", ref: "Bleeding chapter" },
          { t: "Keep giving products only", ok: false, harm: 25, pit: "no-cause", why: "Products buy time; the cause must be treated." },
          { t: "Tranexamic acid as the main treatment", ok: false, harm: 20, why: "Not the treatment for sepsis DIC." },
          { t: "Recombinant factor VIIa", ok: false, harm: 15, why: "This is not the first-line option." }
        ] }
    ],
    debrief: `<ul><li><b>Low platelets + long PT + long aPTT</b> = DIC.</li>
      <li><b>Warfarin:</b> stop, vitamin K 5–10 mg IV, FFP/PCC.</li>
      <li><b>FFP 15 mL/kg</b> (60 kg = 900 mL); cryo if fibrinogen &lt; 1.5; platelets if bleeding and &lt; 50.</li>
      <li><b>Treat the cause.</b></li></ul>`
  });
})();
