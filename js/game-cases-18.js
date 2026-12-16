/* Clinical Quest cases, set 18 (17 Dec 2026): Student-year (band 1) OPD cases, fourth set —
   iron-deficiency anaemia in an older man, hookworm anaemia in a child, adult asthma, depression with suicidal thoughts.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Iron-deficiency anaemia in an older man ===================== */
  add({
    id: "anaemia-uphill", chapter: "anaemia-adult", chapterTitle: "Anaemia — Adults",
    title: "Breathless walking uphill", teaser: "A 58-year-old in Thimphu is tired and breathless on the hill home. His Hb would be 'nearly normal' in Delhi.", specialty: "Medicine", hue: 0, level: 1, diff: 1, band: 1,
    badge: "Find the Cause", diagnosis: "Iron-deficiency anaemia in an older man (gut cause until proved otherwise)",
    patient: "Man, 58 years, retired teacher", setting: "Thimphu OPD (2,300 m)",
    vitals: { BP: "128/76", Pulse: "96" }, start: 60, target: 80,
    objectives: [
      { t: "Define anaemia with the altitude adjustment and classify it by MCV", stages: [2, 3] },
      { t: "Treat iron deficiency correctly: once-daily or alternate-day iron, the right way", stages: [4, 5] },
      { t: "Find the cause: stop the NSAID and investigate the gut", stages: [6] },
      { t: "Know when to transfuse and how to handle large-cell anaemia", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "no-cause", t: "Giving iron to an older man without investigating the gut." },
      { id: "sea-level", t: "Using the sea-level Hb cutoff in Thimphu." },
      { id: "iron-tds", t: "Iron three times daily with tea: more side effects, less absorbed." },
      { id: "folate-first", t: "Folic acid before B12 is checked or replaced." },
      { id: "transfuse-stable", t: "Transfusing stable iron-deficiency anaemia that will respond to iron." }
    ],
    intro: "<p>A 58-year-old man in Thimphu feels <b>tired and breathless walking uphill</b> for 3 months. His Hb is <b>10.6 g/dL</b>.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "Painkillers?", a: "<b>Diclofenac most days for knee pain.</b>", k: "key", why: "NSAIDs cause gastrointestinal bleeding, a common cause of iron deficiency.", sec: "overview" },
        { t: "Black stools, change in bowel habit, weight loss, indigestion?", a: "<b>Some indigestion; no black stools; weight steady.</b>", k: "key", why: "These point to an ulcer or gut cancer.", sec: "presentation" },
        { t: "Diet, tea with meals, worms?", a: "Mostly rice; lots of suja with meals.", k: "key", why: "Tea with meals blocks iron absorption.", sec: "manage" },
        { t: "Chest pain or breathlessness at rest?", a: "No.", k: "key", why: "Danger signs that change urgency and transfusion decisions.", sec: "presentation" },
        { t: "Numbness, unsteady walking?", a: "No.", k: "ok", why: "Neurological symptoms suggest B12 deficiency.", sec: "presentation" },
        { t: "Favourite archery club", a: "—", k: "low", why: "Not relevant to the anaemia." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "CBC with MCV and platelets", tier: 1, tat: 30, a: "<b>Hb 10.6 g/dL, MCV 71 fL</b>, white cells and platelets normal.", k: "key", why: "Classify by MCV; normal other cell lines exclude marrow failure.", sec: "invest" },
        { t: "Ferritin", tier: 2, tat: 60, a: "<b>6 µg/L.</b>", k: "key", why: "Ferritin under 30 µg/L means iron deficiency.", sec: "invest" },
        { t: "Peripheral blood film", tier: 2, tat: 60, a: "Microcytic, hypochromic cells with pencil cells.", k: "ok", why: "Supports iron deficiency.", sec: "invest" },
        { t: "Stool for ova", tier: 1, tat: 30, a: "No ova.", k: "ok", why: "Hookworm is a cause of iron deficiency.", sec: "invest" },
        { t: "Bone marrow biopsy", tier: 3, tat: 2880, a: "—", k: "low", why: "Not needed when ferritin shows iron deficiency." }
      ] },
      { type: "choose", tag: "Is he anaemic?", q: "He lives at 2,300 m. Is Hb 10.6 g/dL anaemia?", sec: "glance",
        teach: "WHO 2024: anaemia is Hb below 130 g/L in men (120 in women) at sea level; add 14 g/L for 2,000–2,499 m (Thimphu, Paro). So a man in Thimphu is anaemic below about 14.4 g/dL.",
        options: [
          { t: "Yes, clearly: the Thimphu cutoff for men is about 14.4 g/dL", ok: true, why: "130 + 14 g/L for altitude: 10.6 is well below it.", ref: "WHO 2024 Hb cutoffs" },
          { t: "Only mild: 10.6 is close to normal", ok: false, harm: 10, pit: "sea-level", why: "At altitude the cutoff is higher, so this is a substantial deficit." },
          { t: "No: the normal range starts at 10", ok: false, harm: 10, pit: "sea-level", why: "The male cutoff is 13 g/dL at sea level, higher at altitude." },
          { t: "Altitude makes Hb lower, so ignore it", ok: false, pit: "sea-level", why: "Altitude raises the normal Hb, so the cutoff goes up, not down." }
        ] },
      { type: "choose", tag: "Classify", q: "MCV 71, ferritin 6. What kind of anaemia?", sec: "ddx",
        teach: "Small cells (MCV under 80): iron deficiency (ferritin low), thalassaemia trait (ferritin normal), anaemia of inflammation. Ferritin under 30 µg/L is diagnostic of iron deficiency.",
        options: [
          { t: "Iron-deficiency anaemia", ok: true, why: "Low MCV with ferritin under 30 µg/L.", ref: "BSG 2021; WHO 2024" },
          { t: "Thalassaemia trait", ok: false, why: "Thalassaemia trait has a low MCV with normal ferritin." },
          { t: "B12 deficiency", ok: false, why: "B12 deficiency gives large cells (MCV over 100)." },
          { t: "Aplastic anaemia", ok: false, why: "White cells and platelets are normal." }
        ] },
      { type: "choose", tag: "Iron", q: "How should he take iron?", sec: "manage", heal: 15,
        teach: "Ferrous sulphate 200 mg (65 mg elemental iron) one tablet once daily, or on alternate days if side effects; empty stomach or with orange juice; not with tea, milk, calcium or antacids. Expect Hb to rise about 20 g/L in 3–4 weeks; continue 3 months after Hb is normal.",
        options: [
          { t: "One tablet once daily (or alternate days), with orange juice, not with tea; 3 months after Hb normalises", ok: true, why: "Once-daily or alternate-day dosing is absorbed as well with fewer side effects.", ref: "Stoffel 2017; BSG 2021" },
          { t: "Three tablets a day with suja", ok: false, harm: 10, pit: "iron-tds", why: "Tea blocks absorption, and frequent doses raise hepcidin and side effects." },
          { t: "Stop iron as soon as Hb is normal", ok: false, why: "Continue 3 months after Hb normalises to refill the stores." },
          { t: "IV iron for everyone first", ok: false, why: "IV iron is for failure, intolerance, malabsorption or urgent need." }
        ] },
      { type: "choose", tag: "Why once a day?", q: "Why is iron once daily or on alternate days as good as three times daily?", sec: "patho",
        teach: "Hepcidin, the liver's iron hormone, rises after each dose and blocks absorption for about 24–48 hours. Inflammation also raises hepcidin, so oral iron works poorly in infection and chronic disease.",
        options: [
          { t: "Each dose raises hepcidin, which blocks absorption for 24–48 hours, so extra doses are wasted and cause side effects", ok: true, why: "The basis of once-daily or alternate-day iron.", ref: "Chapter pathophysiology; Stoffel 2017" },
          { t: "The body can only store a little iron", ok: false, why: "The limit is absorption, controlled by hepcidin." },
          { t: "Iron is toxic above one tablet", ok: false, why: "The point is absorption and tolerance, not toxicity." },
          { t: "It is not: three times daily is always better", ok: false, pit: "iron-tds", why: "Evidence shows once-daily or alternate-day dosing is as good with fewer side effects." }
        ] },
      { type: "choose", tag: "The cause", q: "What else must happen?", sec: "manage",
        teach: "Iron deficiency always has a cause. Stop NSAIDs; men and post-menopausal women with iron deficiency need gut investigation (endoscopy ± colonoscopy), and coeliac and H. pylori testing.",
        options: [
          { t: "Stop diclofenac and refer for endoscopy and colonoscopy", ok: true, why: "In an older man, iron deficiency is a gut cause — possibly cancer — until proved otherwise.", ref: "BSG 2021" },
          { t: "Iron only; recheck in a year", ok: false, harm: 20, pit: "no-cause", why: "This could miss a bleeding ulcer or bowel cancer." },
          { t: "Add a second NSAID for the knees", ok: false, harm: 15, why: "NSAIDs are a likely source of the bleeding." },
          { t: "Blame the rice diet and stop there", ok: false, harm: 15, pit: "no-cause", why: "Diet rarely explains iron deficiency in an adult man." }
        ] },
      { type: "choose", tag: "Transfuse?", scene: "<p><b>A different patient</b>: a 45-year-old woman with heavy periods, Hb 7.8 g/dL, MCV 68, walking and talking comfortably, no chest pain.</p>", q: "Does she need blood?", sec: "manage",
        teach: "Restrictive transfusion: below 70 g/L (STG minimum 7 g/dL), below 80 g/L with heart disease, or with active bleeding or severe symptoms. Stable iron deficiency responds to iron.",
        options: [
          { t: "No transfusion: oral iron, treat the heavy periods (tranexamic acid, gynaecology), recheck Hb in 3–4 weeks", ok: true, why: "She is stable and above 70 g/L; iron will correct it.", ref: "AABB 2023; Bhutan STG §4.3" },
          { t: "Transfuse 2 units today", ok: false, harm: 10, pit: "transfuse-stable", why: "Transfusion carries risks and is not needed for stable iron deficiency." },
          { t: "Nothing: periods are normal", ok: false, harm: 10, why: "Heavy menstrual loss needs treatment as the cause." },
          { t: "Folic acid only", ok: false, harm: 5, why: "She lacks iron, not folate." }
        ] },
      { type: "choose", tag: "Large cells", scene: "<p><b>A strict vegetarian, 62</b>, has Hb 9.0 g/dL, MCV 112 and tingling feet.</p>", q: "What is right?", sec: "manage",
        teach: "Large cells with neurological symptoms suggest B12 deficiency: check B12 and folate and give B12 (hydroxocobalamin 1 mg IM, or 1 mg oral daily). Folic acid only after B12 is checked or replaced; folate alone can worsen B12 neuropathy.",
        options: [
          { t: "Check B12 and folate and start B12 first; folic acid only after B12", ok: true, why: "Treat B12 urgently to prevent irreversible neuropathy.", ref: "Devalia 2014 (BSH)" },
          { t: "Folic acid 5 mg alone", ok: false, harm: 20, pit: "folate-first", why: "Folate without B12 can worsen nerve damage." },
          { t: "Iron tablets", ok: false, harm: 5, why: "Large cells are not iron deficiency." },
          { t: "Transfuse now", ok: false, harm: 10, pit: "transfuse-stable", why: "She is stable and will respond to B12." }
        ] }
    ],
    debrief: `<ul><li><b>Cutoff:</b> Hb below 13 (men) / 12 (women) g/dL at sea level; <b>+1.4 g/dL in Thimphu/Paro</b>.</li>
      <li><b>Classify by MCV:</b> small → ferritin (under 30 = iron deficiency); large → B12, folate, alcohol, thyroid.</li>
      <li><b>Iron:</b> one tablet once daily or alternate days, not with tea; continue 3 months after normal Hb.</li>
      <li><b>Find the cause:</b> stop NSAIDs; men and post-menopausal women need endoscopy ± colonoscopy.</li>
      <li><b>Transfuse</b> below 7 g/dL (8 with heart disease) or if bleeding/symptomatic. <b>B12 before folate.</b></li></ul>`
  });

  /* ===================== 2. Hookworm anaemia in a child ===================== */
  add({
    id: "hookworm-zhemgang", chapter: "worms-child", chapterTitle: "Worm Infestations",
    title: "Pale and barefoot", teaser: "A village 7-year-old is pale and falling behind at school. She walks to school barefoot.", specialty: "Paediatrics", hue: 90, level: 1, diff: 1, band: 1,
    badge: "Shoes On", diagnosis: "Hookworm infestation with iron-deficiency anaemia",
    patient: "Girl, 7 years, 20 kg", setting: "BHU, Zhemgang",
    vitals: { Pulse: "108", Weight: "20 kg" }, start: 60, target: 45,
    objectives: [
      { t: "Recognise hookworm anaemia", stages: [2] },
      { t: "Deworm and replace iron at the right doses", stages: [3, 4] },
      { t: "Prevent reinfection in the family and village", stages: [5] },
      { t: "Recognise pinworm, worm obstruction and neurocysticercosis", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "worm-only", t: "Deworming without replacing iron in an anaemic child." },
      { id: "dose-error", t: "A tenfold dose error for a child." },
      { id: "obstruction-worm", t: "Giving an anthelmintic during roundworm obstruction before it settles." },
      { id: "miss-ncc", t: "Missing neurocysticercosis as the cause of a new seizure." }
    ],
    intro: "<p>A 7-year-old girl (20 kg) from a village in Zhemgang is <b>pale and tired</b>, and her teacher says she falls asleep in class.</p>",
    stages: [
      { type: "history", q: "Ask her and her mother.", items: [
        { t: "Shoes? Toilet at home?", a: "<b>Walks barefoot; the family uses the field.</b>", k: "key", why: "Hookworm larvae enter through bare feet from soil contaminated by open defecation.", sec: "patho" },
        { t: "Worms in stool, tummy pain, appetite?", a: "Poor appetite, vague tummy pain.", k: "key", why: "Common soil-transmitted worm symptoms.", sec: "presentation" },
        { t: "Fits, severe headache?", a: "None.", k: "key", why: "New seizures suggest neurocysticercosis.", sec: "presentation" },
        { t: "Fever, malaria exposure?", a: "No fever.", k: "ok", why: "Malaria is a differential cause of anaemia.", sec: "ddx" },
        { t: "Dewormed at school this year?", a: "Missed the school deworming day.", k: "ok", why: "School deworming is part of the school health programme.", sec: "glance" },
        { t: "Her best subject", a: "Dzongkha.", k: "low", why: "Not relevant to the diagnosis." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Haemoglobin", tier: 1, tat: 15, a: "<b>8.2 g/dL.</b>", k: "key", why: "Measures the anaemia.", sec: "invest" },
        { t: "Stool microscopy", tier: 1, tat: 30, a: "<b>Hookworm eggs.</b>", k: "key", why: "Confirms the infestation, though mass treatment does not need it.", sec: "invest" },
        { t: "Malaria rapid test", tier: 1, tat: 15, a: "Negative.", k: "ok", why: "Excludes a common cause of anaemia in endemic areas.", sec: "ddx" },
        { t: "CT head", tier: 3, tat: 120, a: "—", k: "low", why: "Only for seizures or raised pressure suggesting neurocysticercosis." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Pale, barefoot, Hb 8.2, hookworm eggs. What is it?", sec: "presentation",
        teach: "Hookworm larvae enter through bare skin, attach in the gut and suck blood, causing iron-deficiency anaemia and poor growth.",
        options: [
          { t: "Hookworm infestation with iron-deficiency anaemia", ok: true, why: "Typical exposure, anaemia and eggs in the stool.", ref: "Bhutan STG 2024 §8.4; WHO" },
          { t: "Thalassaemia", ok: false, why: "Hookworm eggs and barefoot exposure explain the anaemia." },
          { t: "Leukaemia", ok: false, why: "No bruising, infections or bone pain; a clear cause is found." },
          { t: "Normal for a village child", ok: false, harm: 10, why: "Hb 8.2 is significant anaemia that affects growth and learning." }
        ] },
      { type: "choose", tag: "Deworm", q: "Which anthelmintic and dose?", sec: "manage", heal: 10,
        teach: "Albendazole 400 mg once for roundworm and hookworm (200 mg at 12–23 months). Whipworm needs 3 days.",
        options: [
          { t: "Albendazole 400 mg as a single dose", ok: true, why: "First-line single dose for hookworm from age 2.", ref: "Bhutan STG 2024 §8.4; WHO" },
          { t: "Albendazole 4 g", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the single 400 mg dose: dangerous for a child." },
          { t: "Albendazole 200 mg", ok: false, harm: 5, why: "200 mg is the dose for 12–23 months." },
          { t: "Niclosamide", ok: false, why: "Niclosamide is for tapeworm." }
        ] },
      { type: "choose", tag: "Iron", q: "She weighs 20 kg. What about the anaemia?", sec: "manage", heal: 10,
        teach: "Hookworm: albendazole plus iron and folic acid. Iron 3 mg/kg elemental iron daily for 3 months: 3 × 20 = 60 mg.",
        options: [
          { t: "Iron 60 mg elemental daily (3 mg/kg) with folic acid for 3 months", ok: true, why: "Deworming stops the loss; iron refills the stores.", ref: "Bhutan STG 2024 §8.4" },
          { t: "No iron: deworming is enough", ok: false, harm: 10, pit: "worm-only", why: "Her iron stores are empty and need replacing." },
          { t: "Iron 600 mg elemental daily", ok: false, harm: 25, pit: "dose-error", why: "Tenfold: 3 mg/kg × 20 kg is 60 mg." },
          { t: "Blood transfusion", ok: false, harm: 10, why: "She is stable; iron will correct it." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Which measures stop reinfection? Select all.", sec: "glance",
        teach: "Prevention: toilets, shoes, hand washing, cooking meat thoroughly, family deworming and school deworming.",
        options: [
          { t: "Wear shoes or slippers outdoors", ok: true, why: "Blocks larvae entering through the feet.", ref: "WHO; Bhutan STG 2024 §8.4" },
          { t: "Use a toilet, not the field", ok: true, why: "Stops eggs contaminating the soil." },
          { t: "Deworm the whole family and keep school deworming", ok: true, why: "Reduces the worm pool around her." },
          { t: "Wash hands before eating", ok: true, why: "Stops swallowing roundworm and whipworm eggs." },
          { t: "Daily albendazole for a year", ok: false, harm: 5, why: "Single doses at intervals, not daily treatment." }
        ] },
      { type: "choose", tag: "Night itch", scene: "<p><b>A 5-year-old</b> scratches his bottom at night; his sister does too.</p>", q: "What do you give?", sec: "manage",
        teach: "Pinworm: albendazole, repeated at 2 weeks, and treat the household.",
        options: [
          { t: "Albendazole now and again in 2 weeks, for the whole household", ok: true, why: "The repeat kills worms hatched since the first dose; family members re-infect each other.", ref: "Chapter management" },
          { t: "A single dose for him only", ok: false, why: "Pinworm needs a repeat and household treatment." },
          { t: "Steroid cream", ok: false, why: "Itch is from the worms; steroid does nothing for them." },
          { t: "Antibiotics", ok: false, why: "Pinworm is a worm, not a bacterium." }
        ] },
      { type: "choose", tag: "Obstruction", scene: "<p><b>A 6-year-old</b> vomits worms, has colicky pain, a distended abdomen and a palpable mass.</p>", q: "What is right?", sec: "manage",
        teach: "Roundworm obstruction: NG suction, IV fluids, (hypertonic saline enema in some units); anthelmintic only after the obstruction settles; surgery if it does not resolve.",
        options: [
          { t: "Admit: nil by mouth, NG suction, IV fluids, surgical review; anthelmintic only after the obstruction settles", ok: true, why: "Killing worms during obstruction can worsen the bolus.", ref: "Chapter management" },
          { t: "Albendazole now and send home", ok: false, harm: 20, pit: "obstruction-worm", why: "Obstruction needs admission, and the anthelmintic waits." },
          { t: "Laxatives at home", ok: false, harm: 20, why: "Laxatives can worsen an obstructed bowel." },
          { t: "Reassure: worms pass on their own", ok: false, harm: 20, why: "Obstruction can cause volvulus or perforation." }
        ] },
      { type: "choose", tag: "Seizure", scene: "<p><b>A 12-year-old</b> from a pig-rearing village has a first seizure and headaches.</p>", q: "Which worm must you think of?", sec: "presentation",
        teach: "Tapeworm cysts in the brain (neurocysticercosis) are an important cause of new seizures: CT, antiepileptic, and albendazole plus steroids by a specialist.",
        options: [
          { t: "Neurocysticercosis: CT head, antiepileptic, specialist albendazole with steroids", ok: true, why: "Pork tapeworm eggs can form brain cysts that cause seizures.", ref: "Bhutan STG 2024 §8.4" },
          { t: "Pinworm", ok: false, harm: 10, pit: "miss-ncc", why: "Pinworm causes anal itch, not seizures." },
          { t: "Epilepsy: start treatment, no imaging", ok: false, harm: 10, pit: "miss-ncc", why: "A first seizure in this setting needs a CT for cysts." },
          { t: "Albendazole at home and no follow-up", ok: false, harm: 15, pit: "miss-ncc", why: "Treating brain cysts without steroids and monitoring can worsen swelling." }
        ] }
    ],
    debrief: `<ul><li><b>Hookworm</b> enters through bare feet → iron-deficiency anaemia, poor growth.</li>
      <li><b>Albendazole 400 mg once</b> (200 mg at 12–23 months); whipworm 3 days; pinworm repeat at 2 weeks + household.</li>
      <li><b>Iron</b> 3 mg/kg elemental daily + folic acid for 3 months if anaemic.</li>
      <li><b>Prevent:</b> shoes, toilets, hand washing, cooked meat, school deworming.</li>
      <li><b>Obstruction:</b> drip and suck, anthelmintic later. <b>New seizure:</b> think neurocysticercosis.</li></ul>`
  });

  /* ===================== 3. Adult asthma ===================== */
  add({
    id: "asthma-night-cough", chapter: "asthma-adult", chapterTitle: "Asthma — Adults",
    title: "Waking at night for the blue inhaler", teaser: "A 24-year-old has wheezed since childhood and now wakes twice a week reaching for salbutamol.", specialty: "Medicine", hue: 210, level: 1, diff: 1, band: 1,
    badge: "No SABA Alone", diagnosis: "Asthma, partly controlled on salbutamol alone",
    patient: "Man, 24 years, student", setting: "District hospital OPD, Trongsa",
    vitals: { SpO2: "98%", RR: "16", PEF: "390 L/min" }, start: 60, target: 48,
    objectives: [
      { t: "Diagnose asthma and confirm variable obstruction", stages: [2] },
      { t: "Treat the inflammation: never salbutamol alone", stages: [3, 4] },
      { t: "Check technique and give an action plan before stepping up", stages: [5] },
      { t: "Assess and treat an acute attack safely", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "saba-only", t: "Salbutamol-only treatment: it increases severe attacks." },
      { id: "sedate", t: "Sedating an asthmatic: this is how asthma kills." },
      { id: "beta-blocker", t: "Giving a beta-blocker (even eye drops) to someone with asthma." },
      { id: "routine-cxr", t: "Routine chest X-ray or antibiotics in asthma." }
    ],
    intro: "<p>A 24-year-old has had <b>episodic wheeze and night cough since childhood</b>, worse with dust and cold air. He now <b>wakes twice a week</b> needing his salbutamol inhaler.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How often does he use salbutamol, and does it help?", a: "<b>Most days; it helps within minutes.</b>", k: "key", why: "Reliever use over twice a week signals poor control.", sec: "staging" },
        { t: "Night waking, activity limitation?", a: "<b>Twice a week at night; stops football.</b>", k: "key", why: "Night waking and activity limitation are control criteria.", sec: "staging" },
        { t: "Triggers, smoke at home, pets?", a: "Dust, cold air, wood stove smoke.", k: "key", why: "Trigger avoidance is part of management.", sec: "overview" },
        { t: "Previous severe attacks or admissions?", a: "One admission at 15.", k: "key", why: "Past severe attacks are a risk factor for death.", sec: "complications" },
        { t: "Eczema, hay fever?", a: "Hay fever in spring.", k: "ok", why: "Atopy supports asthma.", sec: "overview" },
        { t: "Favourite football club", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Peak flow before and after salbutamol", tier: 1, tat: 15, a: "<b>390 → 470 L/min (20% rise).</b>", k: "key", why: "Variable, reversible airflow obstruction supports asthma.", sec: "invest" },
        { t: "Spirometry with reversibility", tier: 2, tat: 30, a: "FEV₁/FVC 0.68, FEV₁ up 15% and 320 mL after salbutamol.", k: "key", why: "At least 12% and 200 mL improvement confirms reversibility.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 60, a: "—", k: "low", why: "Not routine in asthma; usually normal." },
        { t: "Sputum culture", tier: 2, tat: 2880, a: "—", k: "low", why: "Not part of asthma diagnosis." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Recurrent trigger-related wheeze, night symptoms, reversible obstruction. What is it?", sec: "invest",
        teach: "Asthma: recurrent wheeze, cough, breathlessness, chest tightness, worse at night or with triggers, with variable airflow obstruction (FEV₁ up at least 12% and 200 mL after bronchodilator).",
        options: [
          { t: "Asthma, partly controlled", ok: true, why: "Typical story plus reversibility; night waking and frequent reliever use show poor control.", ref: "GINA 2026" },
          { t: "COPD", ok: false, why: "Young, non-smoker, childhood onset, full reversibility." },
          { t: "Heart failure", ok: false, why: "No orthopnoea, crackles or oedema; reversible wheeze." },
          { t: "Chest infection: antibiotics", ok: false, harm: 10, pit: "routine-cxr", why: "Years of trigger-related wheeze is asthma, not infection." }
        ] },
      { type: "choose", tag: "Treat", q: "What treatment does GINA 2026 recommend for him?", sec: "manage", heal: 15,
        teach: "Never SABA-only. GINA Track 1: low-dose budesonide–formoterol as needed (Steps 1–2), maintenance plus reliever (SMART) from Step 3. Where unavailable: daily inhaled corticosteroid plus salbutamol as needed.",
        options: [
          { t: "Low-dose budesonide–formoterol as maintenance and reliever (or daily inhaled steroid plus salbutamol if unavailable)", ok: true, why: "Treats the inflammation, cutting severe attacks compared with salbutamol alone.", ref: "GINA 2026" },
          { t: "Continue salbutamol alone, more often", ok: false, harm: 20, pit: "saba-only", why: "SABA-only treatment increases severe attacks and deaths." },
          { t: "Oral prednisolone daily", ok: false, harm: 15, why: "Long-term oral steroids cause serious side effects; inhaled steroids are the basis." },
          { t: "Antibiotics and cough syrup", ok: false, harm: 10, pit: "routine-cxr", why: "Neither treats the airway inflammation of asthma." }
        ] },
      { type: "choose", tag: "Why steroid?", q: "Why does an inhaled steroid matter more than salbutamol?", sec: "patho",
        teach: "Bronchodilators relax the muscle, but only anti-inflammatory drugs (inhaled corticosteroids) treat the disease. Untreated inflammation causes attacks and, over years, remodelling and fixed obstruction.",
        options: [
          { t: "Salbutamol only relaxes the muscle; the inhaled steroid treats the airway inflammation that drives attacks and remodelling", ok: true, why: "That is why no one uses a bronchodilator alone.", ref: "Chapter pathophysiology; GINA" },
          { t: "Steroids open the airway faster", ok: false, why: "Salbutamol acts faster; steroids treat inflammation over days to weeks." },
          { t: "Salbutamol damages the lungs", ok: false, why: "The problem is untreated inflammation, not salbutamol itself." },
          { t: "Steroids cure asthma permanently", ok: false, why: "They control it; it is not cured." }
        ] },
      { type: "choose", tag: "Every visit", multi: true, q: "What else at every visit? Select all.", sec: "glance",
        teach: "Check inhaler technique and adherence before stepping up (the commonest cause of 'uncontrolled' asthma); give every patient a written action plan; review control; reduce smoke and triggers; avoid beta-blockers.",
        options: [
          { t: "Check inhaler technique, with a spacer if needed", ok: true, why: "Poor technique is the commonest cause of poor control.", ref: "GINA 2026" },
          { t: "Written asthma action plan", ok: true, why: "No action plan is a risk factor for death." },
          { t: "Reduce smoke exposure at home", ok: true, why: "Smoke, including biomass smoke, is a trigger." },
          { t: "Propranolol for his exam nerves", ok: false, harm: 15, pit: "beta-blocker", why: "Beta-blockers, even eye drops, can trigger severe bronchospasm." }
        ] },
      { type: "choose", tag: "Attack", scene: "<p><b>Months later</b> he comes in breathless after a cold: talks in short sentences, RR 26, pulse 112, SpO₂ 93%, PEF 60% of best.</p>", vitals: { SpO2: "93%", RR: "26", Pulse: "112" }, q: "How severe, and what treatment?", sec: "presentation",
        teach: "Mild/moderate: talks in sentences, pulse 100–120, SpO₂ 90–95%, PEF over 50%. Treat with salbutamol 4–10 puffs via spacer every 20 min for an hour, prednisolone 40–50 mg, oxygen if SpO₂ under 90%, review after 1 hour.",
        options: [
          { t: "Moderate attack: salbutamol 4–10 puffs via spacer every 20 minutes for an hour, prednisolone 40–50 mg, review at 1 hour", ok: true, why: "Matches the moderate features; early steroid speeds recovery.", ref: "GINA 2026" },
          { t: "Antibiotics and home", ok: false, harm: 15, pit: "routine-cxr", why: "Flares are usually viral; he needs bronchodilator and steroid." },
          { t: "Diazepam to calm his breathing", ok: false, harm: 25, pit: "sedate", why: "Sedation in an asthma attack can cause respiratory arrest." },
          { t: "Life-threatening: intubate now", ok: false, harm: 10, why: "He talks in sentences with SpO₂ 93%: moderate, not life-threatening." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p><b>A different patient</b> is drowsy, with a quiet chest on listening, SpO₂ 86% and a slowing pulse.</p>", q: "What does this mean?", sec: "presentation",
        teach: "Life-threatening (any one): drowsy or confused, silent chest, cyanosis, bradycardia, hypotension, exhaustion. Oxygen, repeated salbutamol plus ipratropium, IV magnesium 2 g, steroid, ICU; prepare for ventilation.",
        options: [
          { t: "Life-threatening asthma: oxygen, back-to-back salbutamol and ipratropium, IV magnesium 2 g, steroid, call ICU", ok: true, why: "Silent chest, drowsiness and bradycardia are pre-arrest signs.", ref: "GINA 2026; BTS/SIGN" },
          { t: "A quiet chest means he is improving", ok: false, harm: 25, why: "A silent chest means too little airflow to wheeze — near arrest." },
          { t: "Sedate to help him sleep", ok: false, harm: 30, pit: "sedate", why: "Sedation here can stop his breathing." },
          { t: "Routine IV aminophylline first", ok: false, harm: 10, why: "No benefit over standard care and more side effects." }
        ] },
      { type: "choose", tag: "Discharge", q: "The moderate attack settled. What at discharge?", sec: "manage",
        teach: "Prednisolone 40–50 mg daily for 5–7 days (no taper), continue or step up the ICS–formoterol, check technique, update the action plan, review within days.",
        options: [
          { t: "Prednisolone 40–50 mg daily for 5–7 days, continue his steroid inhaler, check technique, action plan, review soon", ok: true, why: "Completes attack treatment and prevents the next one.", ref: "GINA 2026" },
          { t: "Salbutamol only from now on", ok: false, harm: 20, pit: "saba-only", why: "After an attack he needs more anti-inflammatory treatment, not less." },
          { t: "Prednisolone for 3 months", ok: false, harm: 15, why: "A short 5–7 day course is enough." },
          { t: "Stop all inhalers", ok: false, harm: 20, why: "This invites another severe attack." }
        ] }
    ],
    debrief: `<ul><li><b>Diagnose:</b> recurrent trigger-related wheeze, night symptoms, reversible obstruction (≥12% and 200 mL).</li>
      <li><b>Never SABA alone:</b> budesonide–formoterol as needed or SMART; else daily ICS + salbutamol.</li>
      <li><b>Every visit:</b> technique, adherence, action plan, triggers; no beta-blockers.</li>
      <li><b>Attack:</b> salbutamol 4–10 puffs via spacer q20 min, prednisolone 40–50 mg; severe → ipratropium, O₂ to 93–95%; life-threatening → IV magnesium, ICU.</li>
      <li><b>Never sedate.</b> No routine antibiotics, CXR or aminophylline.</li></ul>`
  });

  /* ===================== 4. Depression with suicidal thoughts ===================== */
  add({
    id: "depression-weaver", chapter: "depression-adult", chapterTitle: "Depression and Suicide Risk",
    title: "She stopped weaving", teaser: "A young mother has come three times with headaches and tiredness. All her tests were normal.", specialty: "Psychiatry", hue: 240, level: 1, diff: 1, band: 1,
    badge: "Ask Directly", diagnosis: "Moderate depressive episode with passive suicidal thoughts",
    patient: "Woman, 34 years, mother of two", setting: "District hospital OPD, Punakha",
    vitals: { BP: "112/70", Pulse: "78" }, start: 60, target: 20,
    objectives: [
      { t: "Find depression behind physical complaints and grade it", stages: [2] },
      { t: "Ask directly about suicide and make a safety plan", stages: [3, 4] },
      { t: "Start fluoxetine with support and set realistic expectations", stages: [5, 6] },
      { t: "Recognise bipolar risk and high suicide risk", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "no-suicide-q", t: "Not asking about suicide for fear of 'planting the idea'." },
      { id: "amitriptyline-risk", t: "A month's supply of amitriptyline to someone with suicidal thoughts." },
      { id: "stop-early", t: "Stopping the antidepressant as soon as she feels better." },
      { id: "bipolar-ssri", t: "An antidepressant alone in someone with past mania." }
    ],
    intro: "<p>A 34-year-old mother of two has come <b>three times in two months with headaches and tiredness</b>; all tests were normal. Today she looks flat and avoids eye contact.</p>",
    stages: [
      { type: "history", q: "Ask gently, in private.", items: [
        { t: "In the last 2 weeks, have you felt down or hopeless? Lost interest or pleasure?", a: "<b>Yes to both: she cries most days and has stopped weaving.</b>", k: "key", why: "Either 'yes' to the two questions leads to the PHQ-9.", sec: "glance" },
        { t: "Sleep, appetite, energy, concentration, guilt?", a: "<b>Cannot sleep, eats little, feels useless.</b>", k: "key", why: "Core symptoms for the diagnosis and severity.", sec: "overview" },
        { t: "What is happening in her life?", a: "<b>Her husband went to work abroad 4 months ago.</b>", k: "key", why: "Social stress and isolation are common roads into depression.", sec: "patho" },
        { t: "Ever felt unusually high, needing little sleep, for days?", a: "Never.", k: "key", why: "Past mania means bipolar disorder: an antidepressant alone can trigger mania.", sec: "ddx" },
        { t: "Alcohol?", a: "None.", k: "ok", why: "Alcohol worsens depression and suicide risk.", sec: "ddx" },
        { t: "Her favourite weaving pattern", a: "—", k: "low", why: "Kind, but it does not assess her mood or risk." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "PHQ-9", tier: 1, tat: 5, a: "<b>Score 16.</b>", k: "key", why: "PHQ-9 10–19 indicates moderate depression.", sec: "staging" },
        { t: "Haemoglobin and TSH", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Anaemia and hypothyroidism can mimic depression.", sec: "invest" },
        { t: "CT head", tier: 3, tat: 120, a: "—", k: "low", why: "No test diagnoses depression; imaging is not indicated." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Low mood and lost interest for months, poor sleep and appetite, worthlessness, PHQ-9 16, struggling at home. What is it?", sec: "overview",
        teach: "Depressive episode: at least 2 weeks of low mood or loss of interest plus other symptoms with impaired functioning. PHQ-9: 5–9 mild, 10–19 moderate, 20–27 severe.",
        options: [
          { t: "Moderate depressive episode", ok: true, why: "Core symptoms for months, clear difficulty at home, PHQ-9 16.", ref: "ICD-11; PHQ-9" },
          { t: "Tension headache only: more painkillers", ok: false, harm: 10, why: "Repeated physical complaints with normal tests often hide depression." },
          { t: "Normal sadness: she will adjust", ok: false, harm: 10, why: "Months of symptoms with loss of function are a treatable illness." },
          { t: "Psychosis", ok: false, why: "No hallucinations or delusions." }
        ] },
      { type: "choose", tag: "Ask", q: "Should you ask about suicide?", sec: "presentation",
        teach: "Asking directly about suicide does not plant the idea; it saves lives. Ask about thoughts, plan, means, past attempts, and protective factors — every depressed patient, every visit.",
        options: [
          { t: "Yes, calmly and directly: thoughts, plan, means (pesticide, rope, tablets), past attempts, and what keeps her going", ok: true, why: "Risk can only be managed once it is known.", ref: "Bhutan STG 2024 §10.2.4; C-SSRS" },
          { t: "No: asking may give her the idea", ok: false, harm: 20, pit: "no-suicide-q", why: "This myth costs lives; asking does not increase risk." },
          { t: "Only ask her husband", ok: false, harm: 10, why: "Ask her directly, in private." },
          { t: "Only if she brings it up", ok: false, harm: 15, pit: "no-suicide-q", why: "Most people do not volunteer suicidal thoughts." }
        ] },
      { type: "choose", tag: "Risk", scene: "<p>She says her children would be better off without her, but she has <b>no plan</b>, has never tried, and her children keep her going.</p>", q: "How do you manage this level of risk?", sec: "presentation",
        teach: "Passing thoughts, no plan, good supports: low to moderate risk. Make a safety plan together (warning signs, coping steps, people to call, 112), ask family to lock away pesticides, rope and medicines, review within days to a week.",
        options: [
          { t: "Safety plan together, family to lock away pesticides and medicines, early review", ok: true, why: "Means restriction and a plan reduce risk while treatment works.", ref: "Bhutan STG 2024 §10.2.4" },
          { t: "Admit her by force today", ok: false, harm: 10, why: "She has no plan and good protective factors; that is not high risk." },
          { t: "Nothing: she has no plan", ok: false, harm: 15, why: "Passive thoughts still need a safety plan and follow-up." },
          { t: "Tell her not to think like that", ok: false, harm: 10, why: "Dismissing her feelings closes the conversation." }
        ] },
      { type: "choose", tag: "Treat", q: "What treatment for moderate depression?", sec: "manage", heal: 15,
        teach: "Psychoeducation, behavioural activation, problem-solving and family support for everyone; for moderate–severe, fluoxetine 20 mg each morning after food, review at 2–4 weeks. Amitriptyline is dangerous in overdose: avoid when suicide risk is present.",
        options: [
          { t: "Fluoxetine 20 mg each morning plus psychoeducation, small daily activities, problem-solving; review in 2–4 weeks", ok: true, why: "First choice, safe in overdose, with psychological support.", ref: "Bhutan STG 2024 §10.2.4; Cipriani 2018" },
          { t: "Amitriptyline 75 mg at night, one month's supply", ok: false, harm: 20, pit: "amitriptyline-risk", why: "Amitriptyline is toxic in overdose; she has suicidal thoughts." },
          { t: "Diazepam to help her sleep", ok: false, harm: 10, why: "Benzodiazepines do not treat depression and add dependence and overdose risk." },
          { t: "Vitamins and reassurance", ok: false, harm: 10, why: "Moderate depression needs real treatment." }
        ] },
      { type: "choose", tag: "Expectations", q: "What should she expect from fluoxetine?", sec: "manage",
        teach: "Side effects may come before benefit; improvement starts at 2–4 weeks, full effect at 6–8 weeks. Continue at least 6 months after recovery (2 years or more after 2–3 episodes); taper over 4 weeks.",
        options: [
          { t: "Benefit from 2–4 weeks, full effect by 6–8 weeks; continue at least 6 months after she feels well, then taper", ok: true, why: "Realistic expectations prevent early stopping and relapse.", ref: "Bhutan STG 2024; NICE NG222" },
          { t: "She will feel better tomorrow", ok: false, why: "Antidepressants take weeks to work." },
          { t: "Stop as soon as she feels better", ok: false, harm: 10, pit: "stop-early", why: "Stopping early greatly increases relapse." },
          { t: "Take it only on bad days", ok: false, harm: 5, why: "It works only when taken daily." }
        ] },
      { type: "choose", tag: "Past high", scene: "<p><b>A 28-year-old man</b> with depression says that last year he did not sleep for a week, spent all his savings and felt he was chosen by the gods.</p>", q: "What changes?", sec: "ddx",
        teach: "Past mania or hypomania means bipolar disorder: an antidepressant alone can trigger mania. Refer (STG).",
        options: [
          { t: "Possible bipolar disorder: do not start an antidepressant alone; refer to psychiatry", ok: true, why: "Antidepressant monotherapy can flip bipolar depression into mania.", ref: "Bhutan STG 2024 §10.2.4" },
          { t: "Start fluoxetine as usual", ok: false, harm: 15, pit: "bipolar-ssri", why: "Risk of switching into mania." },
          { t: "It was just a good week", ok: false, harm: 10, pit: "bipolar-ssri", why: "No sleep, overspending and grandiosity describe mania." },
          { t: "Amitriptyline instead", ok: false, harm: 15, pit: "bipolar-ssri", why: "Any antidepressant alone carries the same risk." }
        ] },
      { type: "choose", tag: "High risk", scene: "<p><b>A 45-year-old farmer</b> with depression has bought pesticide, written a note and says he plans to drink it tonight.</p>", q: "What now?", sec: "presentation",
        teach: "High risk (current plan, means available, preparations): do not leave alone; remove means; involve family; emergency referral with escort (112, nearest hospital with a psychiatrist or MO).",
        options: [
          { t: "Stay with him, remove the pesticide with family, emergency referral with an escort", ok: true, why: "A plan, means and preparations mean high immediate risk.", ref: "Bhutan STG 2024 §10.2.4" },
          { t: "Prescribe fluoxetine and review next week", ok: false, harm: 30, why: "Fluoxetine takes weeks; he may act tonight." },
          { t: "Send him home with his family", ok: false, harm: 25, why: "High risk means escorted emergency referral, never home alone." },
          { t: "Ask him to promise not to do it", ok: false, harm: 20, why: "A promise is not a safety measure." }
        ] }
    ],
    debrief: `<ul><li><b>Two questions</b> (low mood, lost interest) → PHQ-9 (10–19 moderate, 20+ severe).</li>
      <li><b>Ask about suicide directly</b> every visit: thoughts, plan, means, past attempts, protective factors.</li>
      <li><b>Everyone:</b> psychoeducation, activity, problem-solving, safety plan, lock away pesticides and medicines.</li>
      <li><b>Moderate–severe:</b> fluoxetine 20 mg mornings; benefit at 2–4 weeks; continue 6 months after recovery. Avoid amitriptyline when suicide risk is present.</li>
      <li><b>Past mania</b> → refer, no antidepressant alone. <b>Plan + means</b> → never alone, escorted emergency referral.</li></ul>`
  });
})();
