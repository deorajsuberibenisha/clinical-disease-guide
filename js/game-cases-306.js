/* Clinical Quest cases, set 306 (18 Dec 2026): CONSULTANT band 6, set 306 (session 37d0f154): schistosomiasis, toxocariasis, listeriosis, nocardiosis and actinomycosis, mastocytosis.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Schistosomiasis: the peacekeeper's red urine ===================== */
  add({
    id: "schisto-peacekeeper-haematuria", chapter: "schistosomiasis", chapterTitle: "Schistosomiasis (Bilharzia)",
    title: "Back from peacekeeping, red urine", teaser: "A 31-year-old soldier back from a peacekeeping tour in Africa has blood in his urine. He was given antibiotics twice. The consultant must take the travel history nobody took, time the tests and the drug correctly, find a drug that is not on the NEML and look for the long-term damage.", specialty: "Infectious Disease / Travel Medicine", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Ask Where They Swam", diagnosis: "Urinary schistosomiasis (S. haematobium) after freshwater exposure in Africa",
    patient: "Man, 31 years, soldier", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "36.9 °C", Pulse: "78", BP: "124/78", Urine: "visible blood" }, start: 75, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Eggs keep damaging the bladder and ureters while untreated." },
    objectives: [
      { t: "Link haematuria to freshwater exposure and test correctly", stages: [3, 4] },
      { t: "Treat with the right drug at the right time", stages: [5, 6] },
      { t: "Look for complications and follow up", stages: [7, 8] },
      { t: "Recognise Katayama fever, neuroschistosomiasis and special groups", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "uti-only", t: "Treating haematuria as UTI only." },
      { id: "no-travel", t: "Not asking about travel or work abroad." },
      { id: "too-early", t: "Testing or treating too soon after exposure." },
      { id: "steroid-skip", t: "Giving praziquantel alone in Katayama fever." }
    ],
    intro: "<p>A <b>31-year-old soldier</b> returned 4 months ago from a <b>peacekeeping tour in Africa</b>. For 6 weeks he has seen <b>blood at the end of his urine stream</b> and some burning. Two courses of antibiotics did not help; no urine culture was sent.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Freshwater contact abroad", a: "<b>Swam and washed in a lake and river near the camp</b> for months.", k: "key", min: 1, why: "Skin contact with contaminated fresh water is how schistosomiasis is caught.", sec: "glance" },
        { t: "Itchy rash or fever after swimming", a: "An itchy rash on his legs after the first swims; no fever.", k: "key", min: 1, why: "Swimmer's itch marks where cercariae entered.", sec: "presentation" },
        { t: "Smoking, stones, sexual history", a: "Non-smoker; no colic; no new partners.", k: "ok", min: 1, why: "Stones and cancer are differentials of haematuria.", sec: "ddx" },
        { t: "Bowel symptoms, neurological symptoms", a: "None.", k: "key", min: 1, why: "Intestinal and neurological forms change management.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, loins, spleen", a: "No masses; no splenomegaly.", k: "key", min: 1, why: "Splenomegaly suggests hepatosplenic disease.", sec: "presentation" },
        { t: "Legs and spine", a: "Normal power and sensation.", k: "ok", min: 1, why: "Weakness or retention would suggest neuroschistosomiasis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Urine microscopy for eggs (and culture)", tier: 2, tat: 60, a: "<b>Terminal-spined schistosome eggs</b>; culture negative.", k: "key", why: "Urine eggs diagnose S. haematobium.", sec: "invest" },
        { t: "Schistosome serology", tier: 3, tat: 120, a: "Positive.", k: "key", why: "Useful in travellers ≥6–12 weeks after exposure.", sec: "invest" },
        { t: "FBC", tier: 2, tat: 60, a: "Hb 128; eosinophils raised.", k: "ok", why: "Iron-deficiency anaemia can occur.", sec: "invest" },
        { t: "Ultrasound of kidneys and bladder", tier: 2, tat: 30, a: "<b>Mild bladder wall thickening; no hydronephrosis; no mass.</b>", k: "key", why: "Looks for hydronephrosis and bladder lesions.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Blood in the urine after freshwater contact in Africa = think schistosomiasis (S. haematobium: urinary and genital). Ask every patient with unexplained haematuria about work, study, peacekeeping or travel in endemic countries.",
        options: [
          { t: "Urinary schistosomiasis (S. haematobium)", ok: true, why: "Freshwater exposure in Africa plus eggs in urine confirm it.", ref: "Merck 2026" },
          { t: "Recurrent UTI: another antibiotic", ok: false, harm: 20, pit: "uti-only", why: "Culture is negative and eggs are present." },
          { t: "Bladder cancer", ok: false, harm: 10, why: "Eggs explain it now, though chronic infection raises cancer risk later." },
          { t: "Kidney stones", ok: false, harm: 10, why: "No colic and no stones on ultrasound." }
        ] },
      { type: "choose", tag: "History", q: "What did the two earlier doctors miss?", sec: "pearls",
        teach: "Not asking about travel or work abroad misses schistosomiasis. Treating haematuria as UTI only risks bladder damage and later cancer.",
        options: [
          { t: "The travel and freshwater history, and a urine culture", ok: true, why: "Two questions would have made the diagnosis months earlier.", ref: "Chapter" },
          { t: "Nothing: antibiotics were right", ok: false, harm: 25, pit: "no-travel", why: "Culture-negative haematuria after Africa needs a travel history." },
          { t: "A CT scan", ok: false, harm: 10, why: "History and urine microscopy were enough." },
          { t: "A cystoscopy first", ok: false, harm: 10, why: "Eggs in urine come first; cystoscopy is for masses." }
        ] },
      { type: "choose", tag: "Treatment", q: "What treatment? Praziquantel was not found on the NEML.", sec: "manage",
        teach: "Chronic infection: praziquantel for 1 day — 2 doses for S. haematobium and S. mansoni; 3 doses for S. japonicum and S. mekongi. Confirm supply through the referral hospital pharmacy; mg/kg per the national or WHO formulary.",
        options: [
          { t: "Praziquantel for 1 day in 2 doses, supply arranged through the referral pharmacy", ok: true, why: "Two doses on one day treat S. haematobium.", ref: "Merck 2026" },
          { t: "Albendazole 400 mg once", ok: false, harm: 15, why: "Albendazole does not treat schistosomiasis." },
          { t: "Praziquantel in 3 doses for 10 days", ok: false, harm: 10, why: "Treatment is one day; 3 doses are for S. japonicum." },
          { t: "No treatment: it will clear", ok: false, harm: 20, why: "Untreated infection causes fibrosis and cancer." }
        ] },
      { type: "choose", tag: "Timing", q: "A colleague who swam with him 2 weeks ago, now back, feels well and wants treatment today.", sec: "scenarios",
        teach: "Asymptomatic traveller: treat 6–8 weeks after the last freshwater exposure — praziquantel does not kill young worms; serology ≥6–12 weeks after exposure.",
        options: [
          { t: "Wait: serology and praziquantel 6–8 weeks or more after the last exposure", ok: true, why: "Praziquantel does not kill young worms, and early serology is falsely negative.", ref: "Merck 2026" },
          { t: "Praziquantel today", ok: false, harm: 20, pit: "too-early", why: "Young worms would survive early treatment." },
          { t: "Serology today", ok: false, harm: 10, pit: "too-early", why: "Serology is falsely negative before 6–12 weeks." },
          { t: "No follow-up", ok: false, harm: 15, why: "He may be infected and needs later testing." }
        ] },
      { type: "choose", tag: "Damage", q: "What long-term damage do you look for?", sec: "complications",
        teach: "Complications: bladder squamous cell carcinoma, hydronephrosis and kidney damage, portal hypertension, female genital schistosomiasis and infertility; iron-deficiency anaemia. Ultrasound follow-up; cystoscopy/biopsy for bladder masses.",
        options: [
          { t: "Hydronephrosis and bladder lesions (ultrasound; cystoscopy if a mass); squamous bladder cancer risk", ok: true, why: "Chronic egg damage causes these.", ref: "Merck 2026" },
          { t: "None after one treatment", ok: false, harm: 15, why: "Damage can persist and needs follow-up." },
          { t: "Only liver damage", ok: false, harm: 10, why: "S. haematobium mainly damages the urinary tract." },
          { t: "Colon cancer", ok: false, harm: 5, why: "Bladder cancer is the linked cancer." }
        ] },
      { type: "choose", tag: "Follow-up", q: "How do you confirm cure?", sec: "followup",
        teach: "Repeat urine or stool microscopy after treatment; retreat if viable eggs persist; ultrasound follow-up for bladder or kidney damage.",
        options: [
          { t: "Repeat urine microscopy; retreat if viable eggs persist; ultrasound follow-up", ok: true, why: "Persisting viable eggs mean treatment failure.", ref: "Merck 2026" },
          { t: "Repeat serology to show cure", ok: false, harm: 10, why: "Serology does not show activity." },
          { t: "No follow-up needed", ok: false, harm: 15, why: "Treatment can fail, so repeat microscopy is needed to confirm cure." },
          { t: "Monthly praziquantel for a year", ok: false, harm: 10, why: "Retreat only if viable eggs persist." }
        ] },
      { type: "choose", tag: "Katayama", q: "A student swam in an African lake 3 weeks ago; now fever, hives and cough.", sec: "manage",
        teach: "Acute (Katayama fever) 2–12 weeks after heavy exposure: low-dose prednisone for 5 days in adults, then praziquantel once symptoms settle, repeated 4–6 weeks later (praziquantel does not kill developing worms).",
        options: [
          { t: "Low-dose steroid for 5 days, then praziquantel, repeated 4–6 weeks later", ok: true, why: "Steroids control the reaction; the repeat dose kills worms that were immature.", ref: "Merck 2026" },
          { t: "Praziquantel alone today", ok: false, harm: 20, pit: "steroid-skip", why: "Young worms survive and the reaction is not controlled." },
          { t: "Antibiotics for pneumonia", ok: false, harm: 15, why: "Fever, hives and cough after lake swimming are Katayama fever, not pneumonia." },
          { t: "Malaria is impossible; skip testing", ok: false, harm: 20, why: "Fever after Africa needs malaria testing too." }
        ] },
      { type: "choose", tag: "Legs", q: "Another traveller develops leg weakness and urinary retention.", sec: "scenarios",
        teach: "Neuroschistosomiasis (transverse myelitis, seizures) is a medical emergency: emergency MRI and specialist care.",
        options: [
          { t: "Emergency MRI and specialist care", ok: true, why: "Spinal cord involvement is an emergency.", ref: "Merck 2026" },
          { t: "Praziquantel and discharge", ok: false, harm: 25, why: "Cord involvement needs emergency imaging and specialist care." },
          { t: "Catheter and review next week", ok: false, harm: 25, why: "Delay risks permanent paralysis." },
          { t: "Physiotherapy only", ok: false, harm: 20, why: "Spinal cord involvement is an emergency that physiotherapy cannot treat." }
        ] },
      { type: "choose", tag: "Pregnant", q: "A pregnant traveller (10 weeks) has eggs in her urine.", sec: "populations",
        teach: "Pregnancy: WHO recommends praziquantel after the first trimester; breastfeeding is not a contraindication. Children over 2 years: recommended; ≤2 years: clinical judgement.",
        options: [
          { t: "Treat after the first trimester", ok: true, why: "WHO recommends praziquantel after the first trimester.", ref: "Merck 2026" },
          { t: "Treat today at 10 weeks", ok: false, harm: 10, why: "Treatment is given after the first trimester." },
          { t: "Never treat in pregnancy", ok: false, harm: 15, why: "It is recommended after the first trimester." },
          { t: "Advise termination", ok: false, harm: 25, why: "Schistosomiasis does not warrant termination." }
        ] }
    ],
    debrief: "<ul><li>Haematuria or bloody diarrhoea + freshwater contact in Africa, Middle East or Asia → schistosomiasis. Ask the travel/work question.</li><li>Urine (or stool) eggs; serology ≥6–12 weeks after exposure.</li><li>Praziquantel for 1 day (2 doses haematobium/mansoni; 3 japonicum/mekongi) — not on NEML, arrange supply; treat 6–8 weeks after exposure.</li><li>Katayama: steroid 5 days → praziquantel, repeat 4–6 weeks later. Cord or seizures: emergency.</li><li>Follow with repeat urine microscopy and ultrasound; squamous bladder cancer risk. Pregnancy: after the first trimester.</li></ul>"
  });

  /* ===================== 2. Toxocariasis: the puppy, the soil and the white pupil ===================== */
  add({
    id: "toxocara-puppy-soil-toddler", chapter: "toxocariasis", chapterTitle: "Toxocariasis (Visceral and Ocular Larva Migrans)",
    title: "Wheezing toddler with a new puppy", teaser: "A 3-year-old who eats soil has fever, wheeze, a big liver and an eosinophil count through the roof. The family has a new puppy. Later an 8-year-old arrives with a white pupil — and the most important step there is not about worms at all.", specialty: "Paediatrics / Infectious Disease", hue: 90, level: 3, diff: 5, band: 6,
    badge: "Exclude Retinoblastoma First", diagnosis: "Visceral larva migrans (Toxocara canis)",
    patient: "Boy, 3 years, 13 kg", setting: "National referral hospital paediatrics, Thimphu (JDWNRH)",
    vitals: { Temp: "38.1 °C", RR: "36", SpO2: "95%", Pulse: "128" }, start: 70, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Migrating larvae keep inflaming his liver and lungs." },
    objectives: [
      { t: "Recognise visceral larva migrans and test correctly", stages: [3, 4] },
      { t: "Treat with the right course and stop re-exposure", stages: [5, 6] },
      { t: "Handle ocular disease safely", stages: [7, 8] },
      { t: "Avoid over- and under-treatment", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "stool-test", t: "Relying on stool tests." },
      { id: "single-dose", t: "A single dose of albendazole for VLM." },
      { id: "leukocoria-missed", t: "Calling a white pupil toxocariasis without an eye specialist." },
      { id: "treat-serology", t: "Treating positive serology alone in a well person." }
    ],
    intro: "<p>A <b>3-year-old boy</b> has had <b>fever, cough and wheeze for 3 weeks</b>, not helped by inhalers. His mother says he <b>eats soil</b> in the yard where their <b>new puppy</b> plays.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Soil eating and pets", a: "<b>Eats soil daily; new puppy, never dewormed.</b>", k: "key", min: 1, why: "Swallowing eggs from soil with dog faeces causes VLM; puppies are heavily infected.", sec: "overview" },
        { t: "Fever, cough, appetite", a: "<b>3 weeks of fever, wheeze, poor appetite.</b>", k: "key", min: 1, why: "Fever, wheeze and poor appetite are VLM features.", sec: "presentation" },
        { t: "Vision", a: "Plays normally; no squint.", k: "ok", min: 1, why: "Eye disease is usually in older children.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen", a: "<b>Liver 4 cm below the costal margin.</b>", k: "key", min: 1, why: "Hepatomegaly is typical of VLM.", sec: "presentation" },
        { t: "Chest", a: "Scattered wheeze.", k: "key", min: 1, why: "Larvae in the lungs cause wheeze.", sec: "presentation" },
        { t: "Red reflex", a: "Normal both eyes.", k: "ok", min: 1, why: "A white reflex would need urgent ophthalmology.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "FBC with differential", tier: 2, tat: 60, a: "<b>WBC 24; eosinophils 48%.</b>", k: "key", why: "Marked eosinophilia is typical.", sec: "invest" },
        { t: "Toxocara ELISA serology", tier: 3, tat: 120, a: "<b>Positive.</b>", k: "key", why: "ELISA is the recommended test.", sec: "invest" },
        { t: "Liver ultrasound", tier: 2, tat: 30, a: "Multiple 1–1.5 cm oval lesions.", k: "ok", why: "Typical liver lesions.", sec: "invest" },
        { t: "Stool microscopy for Toxocara eggs", tier: 1, tat: 60, a: "Negative.", k: "low", why: "Stool tests are useless: larvae do not mature in humans.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Visceral larva migrans: children 2–5 with geophagia — fever, wheeze, big liver, marked eosinophilia. Humans are accidental hosts; larvae wander without maturing.",
        options: [
          { t: "Visceral larva migrans (toxocariasis)", ok: true, why: "Soil eating, a puppy, wheeze, big liver, eosinophilia and positive serology.", ref: "Merck 2026" },
          { t: "Asthma", ok: false, harm: 15, why: "Eosinophilia plus hepatomegaly suggests VLM before an asthma label." },
          { t: "Ascariasis from stool", ok: false, harm: 10, pit: "stool-test", why: "Stool is negative; Toxocara larvae do not mature in humans." },
          { t: "Eosinophilic leukaemia", ok: false, harm: 10, why: "The exposure and serology explain it; a film can confirm." }
        ] },
      { type: "choose", tag: "Stool?", q: "A junior says the negative stool test rules out worms.", sec: "pearls",
        teach: "Stool tests are always negative in toxocariasis — larvae never become adult worms in humans. Use serology.",
        options: [
          { t: "No: stool is always negative in toxocariasis; serology is the test", ok: true, why: "Larvae never mature, so no eggs appear in stool.", ref: "Merck 2026" },
          { t: "Yes: no eggs, no worms", ok: false, harm: 20, pit: "stool-test", why: "Toxocara never produces eggs in humans." },
          { t: "Repeat stool three times", ok: false, harm: 10, pit: "stool-test", why: "Repeating a useless test adds nothing." },
          { t: "Only biopsy can diagnose it", ok: false, harm: 10, why: "Serology with the clinical picture is enough." }
        ] },
      { type: "choose", tag: "Treatment", q: "Moderate–severe VLM in a 13 kg child. What treatment?", sec: "drugs",
        teach: "Moderate–severe VLM: albendazole 400 mg twice daily for 5 days, adults and children (CDC) — on the NEML. Single-dose albendazole is too short. Severe inflammation: corticosteroids.",
        options: [
          { t: "Albendazole 400 mg twice daily for 5 days", ok: true, why: "This is the CDC regimen for children and adults.", ref: "CDC 2024" },
          { t: "Albendazole 400 mg once", ok: false, harm: 15, pit: "single-dose", why: "A single dose is too short for VLM." },
          { t: "Albendazole 4,000 mg twice daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Salbutamol only", ok: false, harm: 15, why: "The cause needs treating." }
        ] },
      { type: "choose", tag: "Stop exposure", multi: true, q: "How do you stop re-infection? Select all that apply.", sec: "manage",
        teach: "Stop further egg intake: deworm puppies and cats regularly (puppies are infected before birth and through milk), stop soil eating, hand hygiene after soil and pets.",
        options: [
          { t: "Deworm the puppy regularly", ok: true, why: "Puppies are infected before birth and shed many eggs.", ref: "Merck 2026" },
          { t: "Stop soil eating; supervise play", ok: true, why: "Soil eating swallows eggs." },
          { t: "Hand washing after soil and pets", ok: true, why: "Hand hygiene breaks the route." },
          { t: "Give the child monthly albendazole forever", ok: false, harm: 10, why: "Prevention is stopping exposure, not repeated drugs." }
        ] },
      { type: "choose", tag: "White pupil", q: "A different child, 8 years old, has a white pupil and poor vision in one eye; Toxocara serology is positive.", sec: "ddx",
        teach: "Any child with a white pupil (leukocoria) must be referred urgently to ophthalmology — retinoblastoma must be excluded before calling it toxocariasis. Mistaking it the other way can lead to unnecessary eye removal.",
        options: [
          { t: "Urgent ophthalmology to exclude retinoblastoma first", ok: true, why: "Retinoblastoma is life-threatening and can look identical.", ref: "Merck 2026" },
          { t: "Ocular toxocariasis: albendazole at home", ok: false, harm: 30, pit: "leukocoria-missed", why: "A cancer could be missed." },
          { t: "Glasses and review in 6 months", ok: false, harm: 30, pit: "leukocoria-missed", why: "Leukocoria needs urgent specialist assessment." },
          { t: "Steroid eye drops", ok: false, harm: 20, why: "The diagnosis, including retinoblastoma, must come before any eye treatment." }
        ] },
      { type: "choose", tag: "Ocular", q: "The ophthalmologist confirms an ocular Toxocara granuloma.", sec: "manage",
        teach: "Ocular larva migrans: ophthalmologist leads; local and oral steroids; antiparasitic for active disease; laser, cryotherapy or vitrectomy in selected cases. Almost all have some visual impairment.",
        options: [
          { t: "Ophthalmologist-led steroids ± albendazole for active disease, with regular eye review", ok: true, why: "Inflammation control protects vision.", ref: "CDC 2024" },
          { t: "Enucleation", ok: false, harm: 30, why: "Unnecessary eye removal is a known harm." },
          { t: "No follow-up", ok: false, harm: 20, why: "Eye disease needs regular review." },
          { t: "Albendazole once and discharge", ok: false, harm: 15, why: "Ocular disease needs specialist care." }
        ] },
      { type: "choose", tag: "Well adult", q: "A healthy adult dog-breeder has positive Toxocara serology on a screen; no symptoms, normal eosinophils.", sec: "scenarios",
        teach: "Healthy adult with positive serology only: may be past infection (about 19% of people have antibodies) — no treatment if well.",
        options: [
          { t: "No treatment: positive serology alone may be past infection", ok: true, why: "About 19% of people have antibodies.", ref: "Merck 2026" },
          { t: "Albendazole for 5 days", ok: false, harm: 10, pit: "treat-serology", why: "Treatment is for symptoms plus serology." },
          { t: "Liver biopsy", ok: false, harm: 15, why: "Not indicated in a well person." },
          { t: "Repeat serology monthly", ok: false, harm: 10, why: "It adds nothing in a well person." }
        ] },
      { type: "choose", tag: "Mild VLM", q: "Another child has mild symptoms, mild eosinophilia and positive serology.", sec: "conflicts",
        teach: "Asymptomatic or mild VLM: no anthelmintic needed; antihistamine for itch; stop exposure. VLM usually settles over 6–18 months.",
        options: [
          { t: "Observe and stop exposure; treat only if moderate–severe", ok: true, why: "Mild VLM settles on its own.", ref: "Merck 2026" },
          { t: "Albendazole for 28 days", ok: false, harm: 15, why: "Long courses risk pancytopenia and are not needed." },
          { t: "Admit for IV steroids", ok: false, harm: 15, why: "Mild disease does not need steroids." },
          { t: "Label as asthma", ok: false, harm: 10, why: "The cause is larva migrans." }
        ] }
    ],
    debrief: "<ul><li>Child 2–5, soil eating, puppy, fever, wheeze, big liver, marked eosinophilia → visceral larva migrans.</li><li>Toxocara ELISA serology; stool tests are useless.</li><li>Moderate–severe: albendazole 400 mg BD × 5 days (children too); single dose is too short; steroids for severe inflammation.</li><li>Stop exposure: deworm pets, stop soil eating, hand hygiene.</li><li>White pupil = urgent ophthalmology to exclude retinoblastoma first.</li><li>Mild VLM or positive serology in a well person: no treatment.</li></ul>"
  });

  /* ===================== 3. Listeriosis: the antibiotic gap in ceftriaxone ===================== */
  add({
    id: "listeria-elderly-meningitis-ceftriaxone", chapter: "listeriosis", chapterTitle: "Listeriosis",
    title: "Meningitis not settling on ceftriaxone", teaser: "A 72-year-old with meningitis is on ceftriaxone but getting drowsier, with new double vision. The CSF Gram stain shows 'diphtheroids'. Cephalosporins do not touch this organism. The consultant must fix the regimen, dose it by weight and carry the lesson to pregnant women and newborns.", specialty: "Infectious Disease", hue: 55, level: 3, diff: 5, band: 6,
    badge: "Add Ampicillin", diagnosis: "Listeria monocytogenes meningitis with rhombencephalitis",
    patient: "Man, 72 years, 60 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { GCS: "12", Temp: "38.9 °C", Pulse: "108", BP: "132/78" }, start: 55, target: 136,
    decay: { grace: 131, every: 10, drop: 3, why: "Untreated Listeria meningitis and brainstem infection progress quickly." },
    objectives: [
      { t: "Recognise the cephalosporin gap", stages: [3] },
      { t: "Dose and time ampicillin and gentamicin correctly", stages: [4, 5] },
      { t: "Protect pregnant women and newborns", stages: [6, 7, 8] },
      { t: "Avoid needless antibiotics and handle allergy", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "ceftriaxone-alone", t: "Ceftriaxone alone for meningitis in older, pregnant or immunosuppressed patients." },
      { id: "stool-listeria", t: "Stool culture for Listeria." },
      { id: "short-course", t: "Too short a course for Listeria meningitis." },
      { id: "ignore-fever-preg", t: "Ignoring fever in pregnancy." }
    ],
    intro: "<p>A <b>72-year-old man</b> was admitted 2 days ago with fever, headache and confusion and started on <b>ceftriaxone for meningitis</b>. He is <b>drowsier</b> (GCS 12) and now has <b>double vision and an unsteady arm</b>.</p>",
    stages: [
      { type: "history", q: "Take the history (from his family).", hint: "Each step takes about 1 minute.", items: [
        { t: "Food", a: "<b>Eats fresh soft cheese made from raw milk</b> from a neighbour.", k: "key", min: 1, why: "Unpasteurised soft cheese and raw milk carry Listeria.", sec: "glance" },
        { t: "Immune status and drugs", a: "Diabetes; no steroids; no HIV.", k: "key", min: 1, why: "Age over 50 and immunosuppression raise risk.", sec: "overview" },
        { t: "Diarrhoea", a: "Diarrhoea a week before.", k: "ok", min: 1, why: "Febrile gastroenteritis can precede invasive disease.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Cranial nerves and coordination", a: "<b>Sixth nerve palsy, arm ataxia.</b>", k: "key", min: 1, why: "Cranial nerve palsies and ataxia suggest rhombencephalitis.", sec: "presentation" },
        { t: "Neck and GCS", a: "Neck stiffness; GCS 12.", k: "key", min: 1, why: "Meningitis with falling consciousness.", sec: "presentation" }
      ] },
      { type: "tests", q: "Review and order tests.", items: [
        { t: "CSF Gram stain and culture", tier: 3, tat: 120, a: "<b>Gram-positive rods ('diphtheroids'); culture growing Listeria monocytogenes.</b>", k: "key", why: "Listeria may look like diphtheroids on Gram stain.", sec: "ddx" },
        { t: "Blood cultures (lab told Listeria is suspected)", tier: 2, tat: 120, a: "Positive for Listeria.", k: "key", why: "Blood culture is the key test.", sec: "invest" },
        { t: "Creatinine", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Gentamicin needs kidney monitoring.", sec: "manage" },
        { t: "MRI brain", tier: 3, tat: 120, a: "<b>Brainstem signal change.</b>", k: "key", why: "MRI shows rhombencephalitis.", sec: "invest" },
        { t: "Stool culture for Listeria", tier: 2, tat: 120, a: "—", k: "low", why: "Stool culture is not recommended.", sec: "invest" }
      ] },
      { type: "choose", tag: "Why worse", q: "Why is he worse on ceftriaxone?", sec: "glance",
        teach: "Cephalosporins do not work against Listeria. In a newborn, a pregnant woman, anyone over 50 or the immunosuppressed with meningitis, add ampicillin to the empirical regimen.",
        options: [
          { t: "Listeria is resistant to cephalosporins: ampicillin was missing", ok: true, why: "Ceftriaxone does not cover Listeria.", ref: "Merck 2026" },
          { t: "He needs a higher ceftriaxone dose", ok: false, harm: 25, pit: "ceftriaxone-alone", why: "No ceftriaxone dose treats Listeria." },
          { t: "Viral encephalitis: add acyclovir only", ok: false, harm: 20, why: "Cultures grow Listeria, so acyclovir alone misses the cause." },
          { t: "The Gram stain is a contaminant", ok: false, harm: 20, why: "Listeria may look like diphtheroids." }
        ] },
      { type: "choose", tag: "Regimen", q: "He weighs 60 kg. What regimen?", sec: "manage",
        teach: "Invasive disease: IV ampicillin + gentamicin. Adult doses (Merck): ampicillin 2–3 g every 4 h; gentamicin 2 mg/kg every 8 h (60 kg → 120 mg) — check kidney function.",
        options: [
          { t: "IV ampicillin 2 g every 4 h plus gentamicin 120 mg every 8 h (2 mg/kg), with kidney monitoring", ok: true, why: "2 mg/kg × 60 kg = 120 mg; ampicillin is the key drug.", ref: "Merck 2026" },
          { t: "Gentamicin 1,200 mg every 8 h", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Oral amoxicillin", ok: false, harm: 25, why: "Meningitis needs IV ampicillin." },
          { t: "Ampicillin 2 g once daily", ok: false, harm: 20, why: "It is given every 4 hours." }
        ] },
      { type: "choose", tag: "Duration", q: "How long?", sec: "manage",
        teach: "Meningitis: at least 21 days; bacteraemia 1–2 weeks after fever settles; endocarditis 6 weeks; invasive disease generally 14–21 days.",
        options: [
          { t: "At least 21 days for meningitis", ok: true, why: "Shorter courses risk relapse.", ref: "Merck 2026" },
          { t: "7 days", ok: false, harm: 20, pit: "short-course", why: "Too short for meningitis." },
          { t: "Until the fever settles", ok: false, harm: 20, pit: "short-course", why: "Meningitis needs at least 21 days." },
          { t: "6 months", ok: false, harm: 10, why: "Six months is far longer than the 21 days needed." }
        ] },
      { type: "choose", tag: "Pregnant fever", q: "A different patient: 30 weeks pregnant, fever 38.5 °C and aches after eating a recalled soft cheese.", sec: "scenarios",
        teach: "Pregnant, fever after recalled food: blood culture; IV ampicillin + gentamicin; stop if cultures are negative and she is well. Listeriosis in pregnancy causes fetal loss or newborn death in about 25%.",
        options: [
          { t: "Blood cultures and start IV ampicillin + gentamicin; stop if cultures are negative and she is well", ok: true, why: "Fetal loss is common; treat while waiting.", ref: "CDC 2025" },
          { t: "Paracetamol and home", ok: false, harm: 25, pit: "ignore-fever-preg", why: "Fever in pregnancy after high-risk food can mean listeriosis." },
          { t: "Ceftriaxone", ok: false, harm: 25, pit: "ceftriaxone-alone", why: "Cephalosporins do not cover Listeria." },
          { t: "Stool culture", ok: false, harm: 15, pit: "stool-listeria", why: "Blood culture is the test." }
        ] },
      { type: "choose", tag: "Well, exposed", q: "Another pregnant woman ate the recalled cheese but is completely well.", sec: "scenarios",
        teach: "Pregnant, ate recalled cheese, well: no test or treatment; return if symptoms within 2 months (incubation up to 2–3 months).",
        options: [
          { t: "No tests or antibiotics; return if symptoms appear within 2 months", ok: true, why: "Well exposed people are watched, not treated.", ref: "CDC 2025" },
          { t: "IV ampicillin for 2 weeks", ok: false, harm: 15, why: "Well exposed women are not treated." },
          { t: "Stool culture", ok: false, harm: 10, pit: "stool-listeria", why: "Stool culture is not recommended." },
          { t: "Reassure; no need to return", ok: false, harm: 15, why: "Symptoms in the next 2 months need prompt review." }
        ] },
      { type: "choose", tag: "Newborn", q: "A 4-day-old has sepsis; the mother had a febrile illness before delivery.", sec: "populations",
        teach: "Neonatal listeriosis (early onset ≤6 days from the mother): ampicillin + gentamicin, 14 days (21 for meningitis); doses per the neonatal formulary.",
        options: [
          { t: "Ampicillin + gentamicin (neonatal doses), 14 days or 21 if meningitis", ok: true, why: "Ampicillin covers Listeria in newborns.", ref: "Merck 2026" },
          { t: "Cefotaxime alone", ok: false, harm: 25, pit: "ceftriaxone-alone", why: "Cephalosporins miss Listeria." },
          { t: "Oral amoxicillin at home", ok: false, harm: 25, why: "Neonatal sepsis needs IV treatment." },
          { t: "Wait for cultures before any antibiotic", ok: false, harm: 25, why: "Neonatal sepsis is treated immediately." }
        ] },
      { type: "choose", tag: "Healthy diarrhoea", q: "A healthy 30-year-old has 2 days of febrile diarrhoea after deli meat.", sec: "manage",
        teach: "Febrile gastroenteritis in healthy people: no antibiotic; in the immunocompromised or ≥60, oral amoxicillin or co-trimoxazole.",
        options: [
          { t: "No antibiotic; fluids and review if worse", ok: true, why: "Listeria gastroenteritis settles in healthy people.", ref: "Merck 2026" },
          { t: "IV ampicillin for 21 days", ok: false, harm: 15, why: "Not needed for gastroenteritis in a healthy adult." },
          { t: "Ciprofloxacin for 7 days", ok: false, harm: 10, why: "No antibiotic is needed for Listeria gastroenteritis in a healthy adult." },
          { t: "Stool culture for Listeria", ok: false, harm: 10, pit: "stool-listeria", why: "Stool culture for Listeria is not recommended; it adds nothing here." }
        ] },
      { type: "choose", tag: "Allergy", q: "Another patient with Listeria meningitis has penicillin anaphylaxis.", sec: "manage",
        teach: "Penicillin allergy: co-trimoxazole. Do not use cephalosporins.",
        options: [
          { t: "Co-trimoxazole", ok: true, why: "It is the alternative for penicillin allergy.", ref: "Merck 2026" },
          { t: "Ceftriaxone", ok: false, harm: 25, pit: "ceftriaxone-alone", why: "Cephalosporins do not work." },
          { t: "Ampicillin anyway", ok: false, harm: 25, why: "Anaphylaxis makes ampicillin unsafe." },
          { t: "Gentamicin alone", ok: false, harm: 15, why: "Gentamicin is only an adjunct." }
        ] }
    ],
    debrief: "<ul><li>Cephalosporins never cover Listeria: add ampicillin for meningitis in newborns, pregnancy, over-50s and the immunosuppressed.</li><li>Gram stain may show 'diphtheroids'; blood and CSF culture, not stool.</li><li>Ampicillin 2–3 g IV every 4 h + gentamicin 2 mg/kg every 8 h (60 kg = 120 mg); meningitis ≥21 days.</li><li>Fever in pregnancy after high-risk food: blood culture and IV ampicillin; well exposed: watch 2 months.</li><li>Penicillin allergy: co-trimoxazole. Healthy gastroenteritis: no antibiotic.</li></ul>"
  });

  /* ===================== 4. Nocardia and Actinomyces: the 'TB' that is not TB ===================== */
  add({
    id: "nocardia-transplant-not-tb", chapter: "nocardiosis-actinomycosis", chapterTitle: "Nocardiosis and Actinomycosis",
    title: "The 'TB' that will not respond", teaser: "A 55-year-old kidney-transplant recipient has a cavitating lung lesion. AFB smears are negative, empirical TB treatment has failed, and today he had a seizure. The answer is in the lab — if someone tells the lab what to look for.", specialty: "Infectious Disease / Transplant", hue: 140, level: 3, diff: 5, band: 6,
    badge: "Tell the Lab", diagnosis: "Disseminated nocardiosis (lung and brain) in a transplant recipient",
    patient: "Man, 55 years, kidney transplant, 60 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "38.3 °C", Pulse: "104", SpO2: "93%", GCS: "14" }, start: 60, target: 137,
    decay: { grace: 132, every: 12, drop: 2, why: "Nocardia brain abscesses carry high mortality while untreated." },
    objectives: [
      { t: "Question a failing TB label and get the right lab tests", stages: [3, 4] },
      { t: "Image the brain and treat nocardiosis adequately", stages: [5, 6, 7] },
      { t: "Treat actinomycosis correctly and avoid needless cancer surgery", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "tb-again", t: "Continuing empirical TB treatment without new tests." },
      { id: "no-lab-call", t: "Not telling the lab to use special stains and prolonged culture." },
      { id: "no-brain-mri", t: "Not imaging the brain in nocardiosis." },
      { id: "short-course", t: "A short antibiotic course." },
      { id: "radical-surgery", t: "Radical surgery for a presumed cancer that is actinomycosis." }
    ],
    intro: "<p>A <b>55-year-old kidney-transplant recipient</b> on tacrolimus and prednisolone has had cough and fever for 6 weeks. CT showed a <b>cavitating left upper lobe lesion</b>. AFB smears were negative; <b>empirical TB treatment for 4 weeks</b> has not helped. Today he had a <b>seizure</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Immunosuppression", a: "<b>Tacrolimus and prednisolone</b> since transplant 3 years ago.", k: "key", min: 1, why: "About 60% of nocardiosis occurs in immunocompromised people.", sec: "overview" },
        { t: "Soil and gardening", a: "<b>Grows vegetables and digs every weekend.</b>", k: "key", min: 1, why: "Nocardia lives in soil and dust.", sec: "overview" },
        { t: "Neurological symptoms", a: "<b>Headache for a week; seizure today.</b>", k: "key", min: 1, why: "Brain abscess occurs in about 37% of nocardiosis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest", a: "Crackles left upper zone.", k: "key", min: 1, why: "Pulmonary disease.", sec: "presentation" },
        { t: "Neurology and skin", a: "Mild right arm weakness; a tender nodule on the forearm.", k: "key", min: 1, why: "Brain and skin spread occur in nocardiosis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Sputum/BAL: Gram, modified acid-fast stain, prolonged culture (lab told: hold ≥14 days)", tier: 3, tat: 120, a: "<b>Beaded branching gram-positive rods, weakly acid-fast; Nocardia grown on day 9.</b>", k: "key", why: "Nocardia needs special stains and prolonged culture.", sec: "invest" },
        { t: "MRI brain", tier: 3, tat: 120, a: "<b>Left frontal ring-enhancing abscess.</b>", k: "key", why: "Image the brain in pulmonary nocardiosis with neurological symptoms.", sec: "invest" },
        { t: "Susceptibility testing on the isolate", tier: 3, tat: 120, a: "Sensitive to co-trimoxazole and meropenem.", k: "key", why: "Every significant Nocardia isolate needs susceptibility testing.", sec: "invest" },
        { t: "FBC, potassium, creatinine", tier: 2, tat: 60, a: "Baseline normal.", k: "key", why: "Co-trimoxazole causes marrow suppression and hyperkalaemia.", sec: "followup" },
        { t: "Repeat AFB smear only", tier: 2, tat: 60, a: "Negative again.", k: "low", why: "AFB smears alone miss Nocardia.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Rethink", q: "TB treatment has failed and AFB smears are negative. What next?", sec: "scenarios",
        teach: "A 'TB' not responding with negative AFB: ask the lab for Gram and modified acid-fast stains and a prolonged culture. In Bhutan a chronic lung mass is usually tested for TB — branching bacteria are the mimic.",
        options: [
          { t: "Ask the lab for Gram and modified acid-fast stains and prolonged culture", ok: true, why: "Nocardia is missed unless the lab knows to look.", ref: "CDC 2025" },
          { t: "Continue TB treatment for 6 months", ok: false, harm: 25, pit: "tb-again", why: "Failure with negative smears needs a new diagnosis." },
          { t: "Add second-line TB drugs", ok: false, harm: 20, pit: "tb-again", why: "There is no evidence of TB at all." },
          { t: "Routine culture only", ok: false, harm: 20, pit: "no-lab-call", why: "Routine culture is discarded before Nocardia grows." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Beaded branching rods that are weakly acid-fast, lung cavity plus brain abscess in an immunosuppressed gardener = disseminated nocardiosis. Actinomyces is acid-fast negative.",
        options: [
          { t: "Disseminated nocardiosis (lung and brain)", ok: true, why: "Weakly acid-fast branching rods with lung and brain disease.", ref: "Merck 2025" },
          { t: "Actinomycosis", ok: false, harm: 15, why: "Actinomyces is acid-fast negative and anaerobic." },
          { t: "Tuberculoma", ok: false, harm: 15, why: "Cultures grow Nocardia, so this is not a tuberculoma." },
          { t: "Lung cancer with brain metastasis", ok: false, harm: 15, why: "Cultures prove infection." }
        ] },
      { type: "choose", tag: "Brain", q: "Why was the MRI essential?", sec: "pearls",
        teach: "Not imaging the brain in Nocardia misses abscesses (about 37%); CNS nocardiosis has mortality up to 80%. Drain brain abscesses not responding.",
        options: [
          { t: "Brain abscess occurs in about 37% and changes drugs, duration and drainage", ok: true, why: "CNS disease needs combination therapy and longer treatment.", ref: "Merck 2025" },
          { t: "It was not needed", ok: false, harm: 20, pit: "no-brain-mri", why: "Brain abscess would be missed." },
          { t: "Only for patients with fever", ok: false, harm: 15, pit: "no-brain-mri", why: "Neurological symptoms are the trigger." },
          { t: "CT is never useful", ok: false, harm: 5, why: "MRI is preferred, but imaging is what matters." }
        ] },
      { type: "choose", tag: "Treatment", q: "Which regimen?", sec: "manage",
        teach: "Nocardiosis: co-trimoxazole every 6–12 h by extent; add amikacin, imipenem or meropenem for immunocompromised, disseminated or CNS disease until susceptibilities are known; months of treatment (6–24 months by site). Co-trimoxazole is on the NEML; meropenem is not.",
        options: [
          { t: "Co-trimoxazole plus meropenem, adjusted to susceptibilities, for many months", ok: true, why: "Combination therapy covers CNS and disseminated disease in an immunosuppressed host.", ref: "Merck 2025" },
          { t: "Co-trimoxazole for 2 weeks", ok: false, harm: 20, pit: "short-course", why: "Nocardiosis relapses after short courses; it needs many months." },
          { t: "Penicillin G", ok: false, harm: 20, why: "Penicillin treats Actinomyces, not Nocardia." },
          { t: "Continue TB drugs and add co-trimoxazole later", ok: false, harm: 20, pit: "tb-again", why: "There is no TB; continuing TB drugs only delays the right treatment." }
        ] },
      { type: "choose", tag: "Monitoring", q: "What do you monitor on long co-trimoxazole?", sec: "followup",
        teach: "Monitor FBC, potassium and creatinine on long co-trimoxazole (rash, marrow suppression, hyperkalaemia); clinical review and repeat imaging guide duration. N. farcinica is often resistant, including to co-trimoxazole.",
        options: [
          { t: "FBC, potassium and creatinine, plus repeat imaging to guide duration", ok: true, why: "Co-trimoxazole causes marrow suppression and hyperkalaemia.", ref: "Merck 2025" },
          { t: "Nothing: co-trimoxazole is safe", ok: false, harm: 15, why: "Toxicity is common on long courses." },
          { t: "Stop when the fever goes", ok: false, harm: 20, pit: "short-course", why: "Imaging, not fever, guides duration." },
          { t: "Liver tests only", ok: false, harm: 10, why: "Blood count and potassium matter most." }
        ] },
      { type: "choose", tag: "Jaw lump", q: "A different patient has a hard, painless jaw lump with yellow-grain discharge after a tooth extraction.", sec: "manage",
        teach: "Cervicofacial actinomycosis: pus for granules; benzylpenicillin 18–24 million units/day IV for 2–6 weeks, then oral penicillin V or amoxicillin, usually 6–12 months in total; drain abscesses and excise sinus tracts.",
        options: [
          { t: "Benzylpenicillin 18–24 million units/day IV for 2–6 weeks, then amoxicillin for months; drain", ok: true, why: "Actinomycosis needs high-dose penicillin and a long course.", ref: "Valour 2014" },
          { t: "Amoxicillin for 5 days", ok: false, harm: 20, pit: "short-course", why: "Actinomycosis relapses after short courses; it needs months." },
          { t: "Benzylpenicillin 180–240 million units/day", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Excise as a tumour", ok: false, harm: 20, pit: "radical-surgery", why: "Actinomycosis is curable with antibiotics." }
        ] },
      { type: "choose", tag: "Pelvic mass", q: "A woman with an IUD for 8 years has a pelvic mass; the gynaecology team plans radical surgery for ovarian cancer.", sec: "scenarios",
        teach: "Pelvic mass in a woman with an IUD for years: actinomycosis possible — biopsy first, remove the IUD; avoid unnecessary radical surgery. Actinomycosis can mimic malignancy at any site.",
        options: [
          { t: "Consider actinomycosis: biopsy first, remove the IUD, and avoid radical surgery until proven", ok: true, why: "Actinomycosis mimics cancer and is cured by antibiotics.", ref: "Merck 2026" },
          { t: "Radical surgery as planned", ok: false, harm: 25, pit: "radical-surgery", why: "Unnecessary cancer surgery is a known harm." },
          { t: "Leave the IUD in", ok: false, harm: 15, why: "The IUD must be removed as part of treating pelvic actinomycosis." },
          { t: "Chemotherapy", ok: false, harm: 25, why: "There is no cancer diagnosis." }
        ] },
      { type: "choose", tag: "Stain", q: "Which stain separates Nocardia from Actinomyces?", sec: "invest",
        teach: "Modified acid-fast (Kinyoun) stain: Nocardia weakly positive; Actinomyces negative. Both are branching gram-positive filaments. Actinomyces needs anaerobic culture; Nocardia cultures held ≥14 days.",
        options: [
          { t: "Modified acid-fast stain: Nocardia weakly positive, Actinomyces negative", ok: true, why: "This stain separates the two.", ref: "Merck 2025" },
          { t: "Gram stain alone", ok: false, harm: 10, why: "Both are gram-positive branching rods." },
          { t: "India ink", ok: false, harm: 10, why: "India ink is for Cryptococcus." },
          { t: "Standard Ziehl–Neelsen only", ok: false, harm: 10, why: "The modified stain is needed for weakly acid-fast Nocardia." }
        ] }
    ],
    debrief: "<ul><li>'TB' not responding with negative AFB → Gram + modified acid-fast stains and prolonged culture; tell the lab (hold ≥14 days).</li><li>Nocardia: soil, immunosuppression, lung cavity; image the brain (abscess ~37%).</li><li>Co-trimoxazole ± meropenem/amikacin for CNS, disseminated or immunosuppressed disease; susceptibilities; months of treatment; monitor FBC, K, creatinine.</li><li>Actinomycosis: penicillin G 18–24 MU/day IV 2–6 weeks, then amoxicillin for months; drain sinuses.</li><li>IUD + pelvic mass: biopsy before radical surgery; remove the IUD.</li></ul>"
  });

  /* ===================== 5. Mastocytosis: recurrent anaphylaxis and flushing ===================== */
  add({
    id: "mastocytosis-wasp-anaphylaxis", chapter: "mastocytosis", chapterTitle: "Mastocytosis and Mast Cell Activation Syndrome",
    title: "Second anaphylaxis from one wasp", teaser: "A 38-year-old has collapsed twice after single wasp stings and flushes after every drink of ara. His baseline tryptase is high. The consultant must find the systemic disease behind the reactions, protect him with what Bhutan stocks, and avoid labelling everyone with flushing.", specialty: "Allergy / Haematology", hue: 345, level: 3, diff: 5, band: 6,
    badge: "Check the Tryptase", diagnosis: "Indolent systemic mastocytosis (KIT D816V) with sting anaphylaxis",
    patient: "Man, 38 years, 65 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "88", BP: "122/76", Temp: "36.8 °C", SpO2: "98%" }, start: 70, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Without a plan, the next sting or trigger could be fatal." },
    objectives: [
      { t: "Suspect systemic mastocytosis and confirm it", stages: [3, 4] },
      { t: "Protect against anaphylaxis and treat mediator symptoms", stages: [5, 6, 7] },
      { t: "Handle children, MCAS and aggressive disease correctly", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "no-adrenaline", t: "No adrenaline plan for 'just skin' or mild disease." },
      { id: "aspirin-child", t: "Aspirin for a child's flushing." },
      { id: "skin-biopsy-only", t: "Skin biopsy alone in an adult." },
      { id: "mcas-label", t: "Labelling MCAS without the criteria." }
    ],
    intro: "<p>A <b>38-year-old man</b> has <b>collapsed twice</b> within minutes of a <b>single wasp sting</b>. He <b>flushes after every drink of ara</b>, has epigastric pain and loose stools. He has small brown spots on his trunk.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Reactions", a: "<b>Two collapses after single stings</b>; treated with IM adrenaline both times.", k: "key", min: 1, why: "Severe sting anaphylaxis can signal systemic mastocytosis.", sec: "presentation" },
        { t: "Flushing and triggers", a: "<b>Flushing with alcohol, heat, ibuprofen.</b>", k: "key", min: 1, why: "Alcohol, heat and NSAIDs trigger mast cell release.", sec: "patho" },
        { t: "Gut and bones", a: "<b>Epigastric pain, loose stools, back pain.</b>", k: "key", min: 1, why: "Acid hypersecretion, diarrhoea and bone pain occur in systemic disease.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin", a: "<b>Brown macules that welt and redden when rubbed (Darier sign).</b>", k: "key", min: 1, why: "Darier sign identifies mastocytosis lesions.", sec: "presentation" },
        { t: "Liver and spleen", a: "Not enlarged.", k: "ok", min: 1, why: "Organomegaly suggests more advanced disease.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Baseline serum tryptase", tier: 3, tat: 120, a: "<b>34 ng/mL.</b>", k: "key", why: "Baseline tryptase >20 ng/mL is a minor criterion.", sec: "invest" },
        { t: "Bone marrow biopsy with KIT D816V (referral)", tier: 3, tat: 120, a: "<b>Multifocal dense mast-cell aggregates; CD25-positive; KIT D816V positive.</b>", k: "key", why: "Marrow confirms and classifies systemic disease.", sec: "invest" },
        { t: "FBC, liver tests, abdominal ultrasound, bone densitometry", tier: 3, tat: 120, a: "Normal counts; osteopenia.", k: "key", why: "Look for organ damage and osteoporosis.", sec: "invest" },
        { t: "Skin biopsy alone to finish the work-up", tier: 3, tat: 120, a: "Mastocytosis in skin.", k: "low", why: "Skin biopsy alone misses systemic disease in adults.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Major criterion plus three minor criteria. Diagnosis?", sec: "invest",
        teach: "WHO systemic mastocytosis: 1 major (multifocal dense aggregates >15 mast cells) + ≥1 minor, or ≥3 minor (atypical/spindle cells >25%, KIT 816 mutation, CD2/CD25 expression, baseline tryptase >20). No organ dysfunction = indolent systemic mastocytosis, with a good prognosis.",
        options: [
          { t: "Indolent systemic mastocytosis", ok: true, why: "Major plus minor criteria and no organ dysfunction.", ref: "Merck 2026" },
          { t: "Cutaneous mastocytosis only", ok: false, harm: 15, why: "The marrow is involved, so this is systemic, not skin-only, disease." },
          { t: "Chronic urticaria", ok: false, harm: 15, why: "Urticaria wheals are on normal skin and tryptase is not raised." },
          { t: "Mast cell leukaemia", ok: false, harm: 10, why: "That needs >20% marrow mast cells and organ failure." }
        ] },
      { type: "choose", tag: "Adult biopsy", q: "Why was a skin biopsy not enough?", sec: "pearls",
        teach: "Adults with skin lesions may have or develop systemic disease — tryptase and bone marrow; skin biopsy alone misses systemic disease.",
        options: [
          { t: "Adults often have systemic disease, which only tryptase and marrow can show", ok: true, why: "Systemic disease changes risk and treatment.", ref: "Merck 2026" },
          { t: "It was enough", ok: false, harm: 15, pit: "skin-biopsy-only", why: "Systemic disease would be missed." },
          { t: "Skin biopsies are never useful", ok: false, harm: 5, why: "They help, but are not enough in adults." },
          { t: "A CT replaces the marrow", ok: false, harm: 10, why: "The marrow defines systemic disease." }
        ] },
      { type: "choose", tag: "Anaphylaxis plan", q: "What protects him from the next sting?", sec: "manage",
        teach: "Everyone: adrenaline autoinjector (or an ampoule-and-syringe kit where autoinjectors are unavailable — adrenaline 1 mg/mL is on the NEML) with an anaphylaxis plan; avoid triggers including stings. Anaphylaxis: IM adrenaline, inhaled beta-agonist for wheeze, IV fluids for hypotension.",
        options: [
          { t: "Adrenaline kit he carries always, a written plan, and teaching him and his family to use it", ok: true, why: "Anaphylaxis can recur at any time.", ref: "Merck 2026" },
          { t: "Antihistamine tablets for the next sting", ok: false, harm: 25, pit: "no-adrenaline", why: "Only adrenaline treats anaphylaxis." },
          { t: "No plan: he knows to come to hospital", ok: false, harm: 25, pit: "no-adrenaline", why: "Delay to adrenaline can be fatal." },
          { t: "IV adrenaline at home", ok: false, harm: 25, why: "Adrenaline for anaphylaxis is given IM." }
        ] },
      { type: "choose", tag: "Daily", q: "What daily treatment for his flushing and stomach symptoms?", sec: "manage",
        teach: "Systemic mastocytosis: H1 + H2 blockers for all (cetirizine + famotidine, both on the NEML); mast-cell stabilisers (cromolyn, ketotifen — not on NEML); aspirin for flushing in adults only.",
        options: [
          { t: "Cetirizine (H1) plus famotidine (H2) daily", ok: true, why: "H1 + H2 blockade controls itch, flushing and acid.", ref: "Merck 2026" },
          { t: "Cetirizine alone", ok: false, harm: 10, why: "Systemic disease needs H1 and H2 blockers." },
          { t: "Daily prednisolone", ok: false, harm: 15, why: "Steroids are for aggressive disease." },
          { t: "Ibuprofen for the back pain", ok: false, harm: 20, why: "NSAIDs trigger mast cell release." }
        ] },
      { type: "choose", tag: "Triggers", multi: true, q: "Which triggers should he avoid? Select all that apply.", sec: "manage",
        teach: "Avoid friction, heat, exercise surges, alcohol, NSAIDs, opioids, insect stings and trigger foods.",
        options: [
          { t: "Alcohol (ara)", ok: true, why: "Alcohol triggers mast cell release.", ref: "Merck 2026" },
          { t: "NSAIDs and opioids", ok: true, why: "Both trigger degranulation." },
          { t: "Insect stings (protective clothing outdoors)", ok: true, why: "Stings caused his anaphylaxis." },
          { t: "All exercise forever", ok: false, harm: 10, why: "Only exercise surges are triggers; activity is not banned." }
        ] },
      { type: "choose", tag: "Toddler", q: "A different family: a toddler has brown spots that welt when rubbed; the parents want aspirin for his flushing.", sec: "populations",
        teach: "Children: mostly cutaneous, usually resolve; H1 antihistamine only; never aspirin in children (Reye syndrome). Adrenaline plan for all forms.",
        options: [
          { t: "Cutaneous mastocytosis: reassure, H1 antihistamine, trigger avoidance; no aspirin", ok: true, why: "Most childhood disease resolves; aspirin risks Reye syndrome.", ref: "Merck 2026" },
          { t: "Aspirin for flushing", ok: false, harm: 25, pit: "aspirin-child", why: "Aspirin is never given to children." },
          { t: "Bone marrow biopsy now", ok: false, harm: 15, why: "Children with skin-only disease rarely need marrow." },
          { t: "No adrenaline plan needed", ok: false, harm: 15, pit: "no-adrenaline", why: "Anaphylaxis can occur in any form." }
        ] },
      { type: "choose", tag: "MCAS", q: "Another patient was labelled MCAS elsewhere; tryptase never rises in attacks and nothing helps.", sec: "scenarios",
        teach: "MCAS needs all three criteria: typical symptoms, a documented mediator rise, and response to anti-mediator therapy. Many labelled patients do not meet them — reconsider the diagnosis.",
        options: [
          { t: "Does not meet MCAS criteria: reconsider the diagnosis", ok: true, why: "MCAS is often over-diagnosed.", ref: "Merck 2026" },
          { t: "Confirm MCAS and add more drugs", ok: false, harm: 15, pit: "mcas-label", why: "The criteria are not met." },
          { t: "Imatinib", ok: false, harm: 15, why: "Not indicated without clonal disease." },
          { t: "Stop all investigation", ok: false, harm: 10, why: "Another diagnosis should be sought." }
        ] },
      { type: "choose", tag: "Aggressive", q: "A different patient with systemic mastocytosis develops cytopenias and ascites.", sec: "scenarios",
        teach: "Aggressive disease (organ dysfunction): haematology for midostaurin or avapritinib; imatinib works only without the D816V mutation.",
        options: [
          { t: "Aggressive systemic mastocytosis: haematology for a kinase inhibitor (midostaurin or avapritinib)", ok: true, why: "Organ dysfunction needs disease-directed therapy.", ref: "Merck 2026" },
          { t: "Imatinib for everyone", ok: false, harm: 15, why: "Imatinib fails with the D816V mutation." },
          { t: "Antihistamines only", ok: false, harm: 20, why: "Organ damage needs specialist therapy." },
          { t: "Diuretics and discharge", ok: false, harm: 20, why: "The disease is driving the ascites." }
        ] }
    ],
    debrief: "<ul><li>Recurrent severe anaphylaxis (e.g. stings) or flushing with Darier-positive brown macules → baseline tryptase.</li><li>Adults: tryptase >20 and marrow (KIT D816V, CD25) — skin biopsy alone is not enough.</li><li>Everyone carries adrenaline (autoinjector or ampoule kit) with a plan.</li><li>H1 + H2 blockers (cetirizine + famotidine on NEML); avoid alcohol, NSAIDs, opioids, heat, stings.</li><li>Children: mostly skin-only, H1 only, never aspirin. MCAS needs all 3 criteria.</li><li>Aggressive disease: midostaurin/avapritinib; imatinib only without D816V.</li></ul>"
  });
})();
