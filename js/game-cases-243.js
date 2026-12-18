/* Clinical Quest cases, set 243 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — paediatric judgement 2.
   Noonan syndrome before circumcision, achondroplasia infant apnoea (foramen magnum), nutritional rickets with tetany,
   vesicoureteric reflux after febrile UTIs, myelomeningocele at a district hospital. Every finding, threshold and dose is
   taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Noonan syndrome ===================== */
  add({
    id: "noonan-boy-murmur-circumcision-bleed", chapter: "noonan-syndrome", chapterTitle: "Noonan Syndrome",
    title: "Webbed neck before an operation", teaser: "A 5-year-old boy is listed for orchidopexy and circumcision. He is short, with wide-set eyes, low-set ears, a webbed neck and a harsh murmur. He bruises easily and bled for hours after a tooth came out. Stop before the knife.", specialty: "Paediatrics", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Clotting Before Cutting", diagnosis: "Noonan syndrome with pulmonary stenosis and bleeding tendency",
    patient: "Boy, 5", setting: "Paediatric surgery pre-op, JDWNRH",
    vitals: { Height: "< 3rd centile", HR: "96", SpO2: "98%", Murmur: "ejection systolic, left upper sternal edge" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Unplanned surgery risks serious bleeding and cardiac events." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Make surgery safe", stages: [5, 6] },
      { t: "Long-term care", stages: [7] }
    ],
    pitfalls: [
      { id: "bleed", t: "Operating without clotting tests." },
      { id: "heart", t: "Ignoring the murmur." }
    ],
    intro: "<p>A 5-year-old with <b>Noonan-like features</b>, <b>murmur</b>, <b>easy bruising</b>, listed for <b>orchidopexy and circumcision</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding, growth, feeding, family", a: "<b>Bruises easily, nosebleeds, bled for hours after a tooth extraction. Normal size at birth, growth slowed. Poor feeding as an infant. Father is short with a 'heart murmur'.</b>", k: "key", min: 1, why: "Bleeding history, slowing growth and an affected parent (autosomal dominant).", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Face, neck, chest, heart, testes", a: "<b>Wide-set eyes, low-set ears, webbed neck, low hairline; pectus; harsh ejection murmur; both testes undescended.</b>", k: "key", min: 1, why: "Typical Noonan features with pulmonary stenosis murmur.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Echocardiogram, ECG, clotting screen, FBC", tier: 3, tat: 120, a: "<b>Echo: moderate pulmonary valve stenosis; no hypertrophic cardiomyopathy. Prolonged APTT; platelets normal.</b>", k: "key", why: "Echo and clotting tests are the most important baseline checks.", sec: "invest" },
        { t: "Genetic test", tier: 3, tat: 120, a: "PTPN11 variant (sent abroad).", k: "ok", why: "PTPN11 in about half; needs referral.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Typical facial features, webbed/short neck, short stature and pulmonary valve stenosis = Noonan; PTPN11 in about half; autosomal dominant; RASopathy.",
        options: [
          { t: "Noonan syndrome", ok: true, why: "Classic features with PS and an affected father.", ref: "Noonan chapter (MedlinePlus)" },
          { t: "Turner syndrome", ok: false, harm: 10, why: "Turner affects girls; he is male." },
          { t: "Constitutional short stature", ok: false, harm: 15, why: "Ignores the murmur, face and bleeding." },
          { t: "Haemophilia only", ok: false, harm: 10, why: "The dysmorphism and PS point to Noonan." }
        ] },
      { type: "choose", tag: "Pre-op", multi: true, q: "Before surgery — select all.", sec: "manage",
        teach: "Remember the bleeding risk before circumcision, tooth extraction or surgery. Bleeding: medicine to help clotting — haematologist. Heart: cardiologist. Undescended testes — surgical referral (fertility).",
        options: [
          { t: "Haematology review of the prolonged APTT; plan clotting support", ok: true, why: "Bleeding risk before surgery.", ref: "Noonan chapter (NHS; Bhutan note)" },
          { t: "Cardiology review of the pulmonary stenosis", ok: true, why: "The heart needs specialist assessment.", ref: "Noonan chapter (NHS)" },
          { t: "Inform anaesthesia of the cardiac and bleeding issues", ok: true, why: "STANDARD (not in chapter): safe anaesthesia planning." },
          { t: "Proceed today as listed", ok: false, harm: 30, pit: "bleed", why: "Uninvestigated bleeding risk before surgery." }
        ] },
      { type: "choose", tag: "Circumcision", q: "The family wants circumcision for custom. Advice?", sec: "manage",
        teach: "Remember the bleeding risk before circumcision. Orchidopexy is for fertility.",
        options: [
          { t: "Defer elective circumcision until clotting is managed; prioritise orchidopexy with haematology plan", ok: true, why: "Bleeding risk; orchidopexy has a medical reason.", ref: "Noonan chapter (Bhutan note; MedlinePlus)" },
          { t: "Circumcise at home by a traditional healer", ok: false, harm: 30, pit: "bleed", why: "Uncontrolled bleeding risk." },
          { t: "Circumcise and give aspirin for pain", ok: false, harm: 30, pit: "bleed", why: "Aspirin worsens bleeding. STANDARD (not in chapter)." },
          { t: "Never do any surgery", ok: false, harm: 15, why: "Undescended testes need surgery for fertility." }
        ] },
      { type: "choose", tag: "Growth", q: "Short stature. Option?", sec: "drugs",
        teach: "Short stature: growth hormone therapy — endocrinologist; genetic testing and growth hormone need referral.",
        options: [
          { t: "Endocrinology referral for growth hormone assessment", ok: true, why: "Growth hormone is the listed option.", ref: "Noonan chapter (NHS)" },
          { t: "Anabolic steroids", ok: false, harm: 20, why: "Not a listed or safe treatment." },
          { t: "High-calorie diet only", ok: false, harm: 10, why: "Short stature is genetic, not nutritional." },
          { t: "Nothing can help", ok: false, harm: 10, why: "Growth hormone is an option." }
        ] },
      { type: "choose", tag: "Watch", q: "What should parents watch for long term?", sec: "populations",
        teach: "About 8-fold higher risk of leukaemia and other cancers in children. Vision and hearing problems; learning needs in some. Regular check-ups.",
        options: [
          { t: "Higher childhood leukaemia risk — report pallor, bruising, fevers; regular vision, hearing, school checks", ok: true, why: "About 8-fold higher cancer risk; vision, hearing and learning needs.", ref: "Noonan chapter (MedlinePlus; NHS)" },
          { t: "No follow-up after surgery", ok: false, harm: 15, why: "Regular check-ups are needed." },
          { t: "Only height matters", ok: false, harm: 10, why: "Heart, blood, cancer and learning need follow-up." },
          { t: "Siblings cannot be affected", ok: false, harm: 10, why: "Autosomal dominant: 50% risk for children of an affected parent." }
        ] }
    ],
    debrief: `<ul><li><b>Wide-set eyes, low ears, webbed neck, short, PS</b> = Noonan (PTPN11 ~½, AD).</li>
      <li><b>Echo and clotting before surgery</b> — bleeding risk before circumcision, extraction.</li>
      <li>Cardiology, haematology, endocrine (growth hormone).</li>
      <li>~8-fold childhood leukaemia risk; vision, hearing, learning checks.</li></ul>`
  });

  /* ===================== 2. Achondroplasia ===================== */
  add({
    id: "achon-infant-apnoea-foramen-magnum", chapter: "achondroplasia", chapterTitle: "Achondroplasia",
    title: "Breathing pauses in a short-limbed baby", teaser: "A 5-month-old with short arms and legs, a large head and trident hands is brought for vaccines. The mother mentions he stops breathing for a few seconds in sleep and is floppy. Normal parents. In achondroplasia, the dangerous place is the skull base.", specialty: "Paediatrics", hue: 70, level: 3, diff: 5, band: 6,
    badge: "Skull Base", diagnosis: "Achondroplasia with suspected foramen magnum stenosis",
    patient: "Boy, 5 months", setting: "Paediatric OPD, JDWNRH",
    vitals: { "Head circumference": "> 97th centile", SpO2: "95% awake", Tone: "low", RR: "34" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Foramen magnum compression can cause sudden death in infancy." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Protect the infant", stages: [5, 6] },
      { t: "Family and growth", stages: [7] }
    ],
    pitfalls: [
      { id: "apnoea", t: "Dismissing apnoea in an achondroplasia infant." },
      { id: "chart", t: "Using standard growth charts." }
    ],
    intro: "<p>A 5-month-old with <b>short limbs, large head, trident hands</b>, and <b>sleep apnoea and hypotonia</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sleep, breathing, feeding, development, family", a: "<b>Pauses in breathing during sleep, snores, sweaty; floppy; feeding fine. Parents average height.</b>", k: "key", min: 1, why: "Breathing pauses are the most important local warning; ~80% are new mutations.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Limbs, head, hands, spine, tone, reflexes", a: "<b>Short upper arms and thighs, normal trunk; large head, prominent forehead; trident hands; hypotonia; brisk reflexes in legs.</b>", k: "key", min: 1, why: "Classic phenotype; brisk reflexes raise concern for cord compression.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Craniocervical MRI and sleep study", tier: 3, tat: 120, a: "<b>MRI: narrow foramen magnum with cord compression signal change. Sleep study: central apnoeas.</b>", k: "key", why: "Infancy: craniocervical MRI and sleep study.", sec: "invest" },
        { t: "FGFR3 testing", tier: 3, tat: 120, a: "FGFR3 pathogenic variant confirmed.", k: "ok", why: "Confirms achondroplasia.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis and the danger?", sec: "patho",
        teach: "Short limbs, normal trunk, large head, prominent forehead, trident hands = achondroplasia; FGFR3 dominant; ~80% new. Infant danger: foramen magnum stenosis → apnoea, hydrocephalus.",
        options: [
          { t: "Achondroplasia with foramen magnum stenosis causing apnoea", ok: true, why: "MRI and sleep study confirm the infant danger.", ref: "Achondroplasia chapter (MedlinePlus; consensus 2026)" },
          { t: "Normal infant snoring", ok: false, harm: 25, pit: "apnoea", why: "Central apnoeas with cord signal change are not normal." },
          { t: "Rickets", ok: false, harm: 10, why: "The phenotype is achondroplasia." },
          { t: "Hypochondroplasia", ok: false, harm: 10, why: "That is milder; FGFR3 achondroplasia variant confirmed." }
        ] },
      { type: "choose", tag: "Act", q: "Cord compression with central apnoea. Next?", sec: "manage",
        teach: "Infancy: craniocervical MRI and sleep study; neurosurgical decompression when indicated. Recognise breathing pauses — refer.",
        options: [
          { t: "Urgent neurosurgical referral for decompression", ok: true, why: "Decompression is indicated with compression and apnoea.", ref: "Achondroplasia chapter (consensus 2026)" },
          { t: "Reassure; he will grow out of it", ok: false, harm: 30, pit: "apnoea", why: "Compression can cause sudden death." },
          { t: "Start vosoritide and wait", ok: false, harm: 20, why: "Vosoritide improves growth; it doesn't decompress." },
          { t: "Sedate at night to stop waking", ok: false, harm: 30, pit: "apnoea", why: "Sedation worsens central apnoea." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "Ongoing care — select all.", sec: "manage",
        teach: "Multidisciplinary follow-up; growth every 3–6 months on achondroplasia charts. ENT for ear infections; nutrition and weight advice; physiotherapy. Recurrent ear infections; obesity. Normal intelligence.",
        options: [
          { t: "Growth every 3–6 months on achondroplasia-specific charts", ok: true, why: "Standard charts mislabel achondroplasia growth.", ref: "Achondroplasia chapter (consensus 2026)" },
          { t: "ENT care for ear infections", ok: true, why: "Recurrent ear infections are common.", ref: "Achondroplasia chapter (MedlinePlus)" },
          { t: "Weight and nutrition advice", ok: true, why: "Obesity is common in achondroplasia.", ref: "Achondroplasia chapter (consensus 2026)" },
          { t: "Plot on standard WHO charts and refer for 'failure to thrive'", ok: false, harm: 15, pit: "chart", why: "Use achondroplasia charts." }
        ] },
      { type: "choose", tag: "Vosoritide", q: "Parents ask about vosoritide.", sec: "drugs",
        teach: "Vosoritide, a C-type natriuretic peptide analogue, improves growth velocity and body proportions in eligible children; hydrate before injection (transient hypotension). Not on NEML 2025.",
        options: [
          { t: "Improves growth velocity in eligible children; not on NEML; hydrate before injection", ok: true, why: "This matches the chapter on vosoritide.", ref: "Achondroplasia chapter (consensus 2026)" },
          { t: "It treats foramen magnum stenosis", ok: false, harm: 15, why: "It improves growth, not compression." },
          { t: "It cures the condition", ok: false, harm: 10, why: "It improves growth velocity only." },
          { t: "Give it dry to avoid vomiting", ok: false, harm: 10, why: "Hydrate before injection — transient hypotension." }
        ] },
      { type: "choose", tag: "Family", q: "Parents are average height. Recurrence risk counselling?", sec: "populations",
        teach: "Autosomal dominant; ~80% new variants. Genetic counselling. Normal intelligence. Adult: spinal stenosis.",
        options: [
          { t: "Likely a new variant; genetic counselling; an affected person has a 50% chance per child", ok: true, why: "AD with ~80% new variants.", ref: "Achondroplasia chapter (MedlinePlus)" },
          { t: "Every future sibling will be affected", ok: false, harm: 10, why: "Most cases are new mutations." },
          { t: "He will have learning disability", ok: false, harm: 15, why: "Intelligence is normal in achondroplasia." },
          { t: "Caused by something the mother ate", ok: false, harm: 15, why: "It is an FGFR3 genetic variant." }
        ] }
    ],
    debrief: `<ul><li><b>Short limbs, large head, trident hands</b> = achondroplasia (FGFR3; ~80% new).</li>
      <li><b>Infant apnoea</b> → craniocervical MRI + sleep study → neurosurgical decompression.</li>
      <li>Achondroplasia growth charts; ENT; weight.</li>
      <li>Vosoritide improves growth (not on NEML). Normal intelligence.</li></ul>`
  });

  /* ===================== 3. Rickets ===================== */
  add({
    id: "rickets-gasa-toddler-tetany-vitd", chapter: "rickets-child", chapterTitle: "Rickets & Osteomalacia",
    title: "Bowed legs and a fit in Gasa", teaser: "A 20-month-old in Gasa, rarely taken outdoors in winter and exclusively breastfed without vitamin D, has bowed legs and wide wrists. Today he had a seizure with carpopedal spasm. Even in sunny Bhutan, rickets happens.", specialty: "Paediatrics", hue: 40, level: 3, diff: 5, band: 6,
    badge: "IV Calcium, Then D", diagnosis: "Nutritional rickets with hypocalcaemic tetany",
    patient: "Boy, 20 months, 10 kg", setting: "District hospital, Gasa",
    vitals: { Calcium: "1.6 mmol/L", ALP: "1100 U/L", Phosphate: "low", Weight: "10 kg" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Hypocalcaemia can cause further seizures and laryngospasm." },
    objectives: [
      { t: "Emergency first", stages: [3, 4] },
      { t: "Treat rickets", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "dose", t: "Calcium or vitamin D dose error." },
      { id: "vitdfirst", t: "Vitamin D alone while hypocalcaemic tetany continues." }
    ],
    intro: "<p>A 20-month-old, 10 kg, kept indoors in winter, with <b>bowed legs, wide wrists</b> and a <b>hypocalcaemic seizure</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sunlight, feeding, supplements, walking", a: "<b>Wrapped indoors all winter; exclusively breastfed; no vitamin D drops; walking late; mother also indoors.</b>", k: "key", min: 1, why: "Indoor, wrapped, exclusively breastfed without vitamin D are the Bhutan risks.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wrists, legs, chest, Chvostek/Trousseau", a: "<b>Wide wrists, bowed legs, rachitic rosary; carpopedal spasm.</b>", k: "key", min: 1, why: "Rickets signs with tetany.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Calcium, phosphate, ALP, creatinine, wrist X-ray", tier: 2, tat: 60, a: "<b>Calcium 1.6, phosphate low, ALP 1100, creatinine normal. X-ray: cupping and fraying.</b>", k: "key", why: "High ALP, low phosphate, cupping; normal creatinine excludes renal rickets.", sec: "invest" }
      ] },
      { type: "choose", tag: "Tetany", q: "Seizure with calcium 1.6. First?", sec: "drugs",
        teach: "Symptomatic hypocalcaemia: IV calcium gluconate first — 0.5 mL/kg of 10% IV for tetany. 10 kg → 5 mL 10% calcium gluconate.",
        options: [
          { t: "IV 10% calcium gluconate 0.5 mL/kg = 5 mL", ok: true, why: "IV calcium first for symptomatic hypocalcaemia; 0.5 × 10 = 5 mL.", ref: "Rickets chapter" },
          { t: "50 mL 10% calcium gluconate", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose — arrhythmia risk." },
          { t: "Oral vitamin D alone", ok: false, harm: 25, pit: "vitdfirst", why: "Vitamin D takes days; tetany needs IV calcium now." },
          { t: "Phenobarbital and no calcium", ok: false, harm: 25, why: "The seizure is from low calcium." }
        ] },
      { type: "choose", tag: "Type", q: "Which rickets?", sec: "ddx",
        teach: "Nutritional: vitamin D deficiency (25-OH D < 30 nmol/L) and/or low calcium. Hypophosphataemic: no response to vitamin D, family history. Renal: raised creatinine. Physiological bowing: under 2, symmetrical, normal labs.",
        options: [
          { t: "Nutritional rickets", ok: true, why: "Risk factors, high ALP, low phosphate, normal creatinine.", ref: "Rickets chapter [1]" },
          { t: "Physiological bowing", ok: false, harm: 15, why: "Labs are abnormal; it is not physiological." },
          { t: "Renal rickets", ok: false, harm: 10, why: "Creatinine is normal, so not renal." },
          { t: "Blount disease", ok: false, harm: 10, why: "Blount is asymmetrical with typical X-ray." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "After calcium, treatment — select all.", sec: "drugs",
        teach: "Vitamin D3 by age for 12 weeks (daily or single dose) with calcium: 3000–6000 IU daily (or 150,000 IU once) plus calcium 500 mg/day. High-dose cholecalciferol not on NEML — check supply. Maintenance after.",
        options: [
          { t: "Vitamin D3 3000–6000 IU daily for 12 weeks (or 150,000 IU once)", ok: true, why: "The chapter's dose for his age.", ref: "Rickets chapter" },
          { t: "Calcium 500 mg/day", ok: true, why: "Calcium is given with vitamin D.", ref: "Rickets chapter" },
          { t: "Maintenance vitamin D, diet and sunlight afterwards", ok: true, why: "Maintenance prevents recurrence.", ref: "Rickets chapter" },
          { t: "150,000 IU every day", ok: false, harm: 30, pit: "dose", why: "Toxic — 150,000 IU is a single stoss dose." }
        ] },
      { type: "choose", tag: "Follow", q: "At 12 weeks the wrists are healing but legs remain bowed.", sec: "manage",
        teach: "Severe deformity after healing: orthopaedics. Maintenance after treatment; diet, sunlight.",
        options: [
          { t: "Continue maintenance; orthopaedics only if severe deformity persists after healing", ok: true, why: "Many deformities remodel; refer severe ones.", ref: "Rickets chapter" },
          { t: "Immediate osteotomy", ok: false, harm: 20, why: "Refer only severe deformity after healing." },
          { t: "Stop all vitamin D", ok: false, harm: 15, why: "Maintenance vitamin D continues." },
          { t: "Leg braces at night forever", ok: false, harm: 10, why: "That is not the chapter plan." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention for the next baby and mother?", sec: "populations",
        teach: "Breastfed infants: 400 IU/day from birth to 12 months. Pregnant women: vitamin D 600 IU/day. Sunlight; calcium-rich foods.",
        options: [
          { t: "Infant vitamin D 400 IU/day from birth to 12 months; mother 600 IU/day in pregnancy; sunlight", ok: true, why: "The chapter's prevention doses.", ref: "Rickets chapter" },
          { t: "Infant 4,000 IU/day routinely", ok: false, harm: 20, why: "Tenfold above the 400 IU prevention dose." },
          { t: "Stop breastfeeding", ok: false, harm: 20, why: "Breastfeed and give vitamin D." },
          { t: "Keep the baby wrapped indoors", ok: false, harm: 15, why: "Sunlight prevents rickets." }
        ] }
    ],
    debrief: `<ul><li>Indoor, wrapped, exclusively breastfed without vitamin D → rickets even in Bhutan.</li>
      <li><b>Tetany:</b> IV 10% calcium gluconate 0.5 mL/kg first (10 kg → 5 mL).</li>
      <li><b>Vitamin D3 3000–6000 IU daily × 12 weeks</b> (or 150,000 IU once) + calcium 500 mg/day.</li>
      <li>Prevent: 400 IU/day infants; 600 IU/day pregnancy.</li></ul>`
  });

  /* ===================== 4. Vesicoureteric reflux ===================== */
  add({
    id: "vur-infant-second-febrile-uti-grade4", chapter: "vesicoureteric-reflux", chapterTitle: "Vesicoureteric Reflux (VUR)",
    title: "The second febrile UTI", teaser: "An 8-month-old girl has her second febrile UTI in three months. After the first, no imaging was done. Each extra febrile UTI sharply raises the chance of kidney scarring. Her older brother had 'kidney reflux'.", specialty: "Paediatric nephrology", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Image After the First", diagnosis: "Grade IV vesicoureteric reflux with recurrent febrile UTI",
    patient: "Girl, 8 months, 8 kg", setting: "Paediatric ward, JDWNRH",
    vitals: { Temp: "39.2", HR: "164", BP: "92/56", Weight: "8 kg" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Every further febrile UTI raises the risk of permanent scarring." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Prevent scarring", stages: [5, 6] },
      { t: "Long-term", stages: [7] }
    ],
    pitfalls: [
      { id: "noimage", t: "Not imaging after a febrile UTI." },
      { id: "noprophy", t: "No prophylaxis for grade III–V under 1 year." }
    ],
    intro: "<p>An 8-month-old with a <b>second febrile UTI</b>, no imaging after the first, and a <b>brother with reflux</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "UTI history, antenatal scan, stream, family", a: "<b>First febrile UTI 3 months ago, treated, no scan. Antenatal scan said 'kidney swelling'. Brother had reflux.</b>", k: "key", min: 1, why: "Antenatal hydronephrosis and siblings (26–50%) raise VUR likelihood.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration, abdomen, spine, BP", a: "<b>Febrile, irritable, mildly dry; no palpable bladder; spine normal; BP normal for age.</b>", k: "key", min: 1, why: "Look for bladder, spinal anomaly (neurogenic bladder) and hypertension.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine culture, renal ultrasound, then VCUG; DMSA for scars", tier: 3, tat: 120, a: "<b>E. coli UTI. Ultrasound: left hydroureteronephrosis. VCUG (after infection): grade IV left reflux. DMSA later: small upper-pole scar.</b>", k: "key", why: "Ultrasound, then VCUG; DMSA shows scars.", sec: "invest" }
      ] },
      { type: "choose", tag: "Lesson", q: "What does the evidence say about one vs two febrile UTIs?", sec: "glance",
        teach: "About a third of young children imaged after a febrile UTI have reflux. Each extra febrile UTI raises the chance of scarring — from 2.8% after one to 25.7% after two.",
        options: [
          { t: "Scarring rises from 2.8% after one to 25.7% after two febrile UTIs", ok: true, why: "Each febrile UTI sharply raises scarring risk.", ref: "VUR chapter (Hassan 2026)" },
          { t: "Recurrent UTIs don't change risk", ok: false, harm: 20, pit: "noimage", why: "Risk rises with each febrile UTI." },
          { t: "Reflux is rare after febrile UTI", ok: false, harm: 15, why: "About a third have reflux." },
          { t: "Girls never scar", ok: false, harm: 15, why: "Scarring occurs in both sexes." }
        ] },
      { type: "choose", tag: "Prophylaxis", q: "Grade IV, 8 months old. Plan?", sec: "manage",
        teach: "Continuous prophylaxis: severe VUR at any age, grades III–V under 1 year, recurrent febrile UTI, or bladder/bowel dysfunction — cotrimoxazole at bedtime or nitrofurantoin at dinnertime. Treat every febrile UTI promptly.",
        options: [
          { t: "Continuous antibiotic prophylaxis (cotrimoxazole at bedtime or nitrofurantoin)", ok: true, why: "Grade III–V under 1 year and recurrent febrile UTI.", ref: "VUR chapter (Merck)" },
          { t: "No prophylaxis; treat UTIs as they come", ok: false, harm: 25, pit: "noprophy", why: "Grade IV under 1 year needs prophylaxis." },
          { t: "Immediate reimplantation before any prophylaxis", ok: false, harm: 15, why: "Surgery is for breakthrough UTIs or scarring progression." },
          { t: "Cranberry juice only", ok: false, harm: 15, why: "That is not the chapter plan." }
        ] },
      { type: "choose", tag: "Dose", q: "Cotrimoxazole prophylaxis is ordered by weight from the drug card. Which is the dangerous error?", sec: "drugs",
        teach: "Cotrimoxazole: dose by weight — drug card. STANDARD (not in chapter): prophylaxis is a single low bedtime dose (about a quarter to half the treatment dose); a treatment dose given as 'prophylaxis', or a tenfold slip, risks toxicity.",
        options: [
          { t: "A tenfold slip — 10 times the drug-card dose written", ok: true, why: "Tenfold errors cause marrow suppression and rash. STANDARD (not in chapter)." },
          { t: "Single bedtime dose by weight", ok: false, harm: 10, why: "That is how prophylaxis is given." },
          { t: "Checking the drug card", ok: false, harm: 10, why: "The chapter directs dosing by drug card." },
          { t: "Reviewing at each visit as she grows", ok: false, harm: 10, why: "Weight-based doses need updating." }
        ] },
      { type: "choose", tag: "Surgery", multi: true, q: "When does she need surgery? Select all.", sec: "manage",
        teach: "Surgery: endoscopic bulking injection or ureteric reimplantation (success 95–98%) for recurrent infections, poor kidney growth, scarring. Monitor ultrasound yearly; blood pressure.",
        options: [
          { t: "Breakthrough febrile UTIs on prophylaxis", ok: true, why: "Recurrent infection is a surgical indication.", ref: "VUR chapter (Merck; Ali 2026)" },
          { t: "Poor kidney growth or new scarring", ok: true, why: "Listed surgical indications.", ref: "VUR chapter (Merck)" },
          { t: "Reimplantation success is 95–98%", ok: true, why: "The chapter's success rate.", ref: "VUR chapter (Ali 2026)" },
          { t: "Every reflux needs surgery now", ok: false, harm: 15, why: "Many resolve as the tunnel lengthens." }
        ] },
      { type: "choose", tag: "Long term", q: "Follow-up?", sec: "manage",
        teach: "Monitor: ultrasound yearly; blood pressure. Late: hypertension from scarring. Siblings 26–50%. Bladder and bowel dysfunction: treat constipation, timed voiding.",
        options: [
          { t: "Yearly ultrasound, blood pressure checks, treat constipation; consider screening siblings", ok: true, why: "Scarring causes hypertension; siblings are often affected.", ref: "VUR chapter (Merck)" },
          { t: "Discharge once the UTI settles", ok: false, harm: 20, why: "Scarring needs long-term BP and ultrasound monitoring." },
          { t: "Stop prophylaxis tomorrow", ok: false, harm: 20, pit: "noprophy", why: "Prophylaxis continues for now." },
          { t: "Restrict fluids", ok: false, harm: 15, why: "Fluids and timed voiding help." }
        ] }
    ],
    debrief: `<ul><li><b>Image after the first febrile UTI</b>: scarring 2.8% → 25.7% after two.</li>
      <li>Ultrasound → VCUG; DMSA for scars. Siblings 26–50%.</li>
      <li><b>Prophylaxis:</b> grades III–V &lt; 1 y, severe, recurrent febrile UTI — dose by drug card.</li>
      <li>Surgery (95–98%) for breakthrough UTIs or scarring; yearly ultrasound and BP.</li></ul>`
  });

  /* ===================== 5. Neural tube defects ===================== */
  add({
    id: "ntd-district-open-sac-ampicillin", chapter: "neural-tube-defects", chapterTitle: "Neural Tube Defects — Spina Bifida and Anencephaly",
    title: "An open sac at a district hospital", teaser: "A 3 kg baby is born at a district hospital with a 4 cm open lumbar sac leaking clear fluid. The legs move weakly; the head circumference is normal. The mother took no folic acid. The nearest neurosurgeon is hours away.", specialty: "Neonatology", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Moist, Prone, Warm", diagnosis: "Lumbar myelomeningocele",
    patient: "Newborn, 3 kg", setting: "District hospital labour room",
    vitals: { Temp: "36.2", HR: "148", RR: "48", "Head circ": "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "An open, leaking defect risks meningitis and cord damage within hours." },
    objectives: [
      { t: "First care", stages: [3, 4] },
      { t: "Refer and plan", stages: [5, 6] },
      { t: "Prevent next time", stages: [7] }
    ],
    pitfalls: [
      { id: "dry", t: "Dry gauze or lying the baby on the sac." },
      { id: "dose", t: "Antibiotic dose error." }
    ],
    intro: "<p>A 3 kg newborn with a <b>4 cm open leaking lumbar sac</b>, <b>weak leg movement</b>, normal head size.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pregnancy, folic acid, drugs, diabetes", a: "<b>No folic acid; no antenatal scan; no valproate or carbamazepine; no diabetes.</b>", k: "key", min: 1, why: "Folate deficiency, antiepileptics and diabetes are risks.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sac, legs, anal tone, bladder, head, feet, hips", a: "<b>Open lumbar sac leaking CSF; weak hip flexion only; patulous anus; dribbling urine; head circumference normal; bilateral clubfoot.</b>", k: "key", min: 1, why: "Check leg movement, anal tone, bladder, head size, feet and hips.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Head circumference daily; cranial ultrasound", tier: 2, tat: 60, a: "<b>Cranial ultrasound: mild ventricular dilatation.</b>", k: "key", why: "Hydrocephalus in about two-thirds.", sec: "invest" }
      ] },
      { type: "choose", tag: "First care", multi: true, q: "Immediate care — select all.", sec: "manage",
        teach: "At birth: sterile dressing (moist with warm normal saline, covered with plastic film), keep warm, nurse prone or on side, IV ampicillin + gentamicin, refer to neurosurgery. Breastfeed or give expressed milk.",
        options: [
          { t: "Sterile saline-moistened dressing covered with plastic film", ok: true, why: "Protects the exposed cord.", ref: "NTD chapter [1]" },
          { t: "Nurse prone or on the side; keep warm", ok: true, why: "Avoid pressure on the sac and hypothermia.", ref: "NTD chapter [1]" },
          { t: "Expressed breast milk", ok: true, why: "Breastfeed or give expressed milk.", ref: "NTD chapter" },
          { t: "Dry gauze and lie the baby on its back", ok: false, harm: 25, pit: "dry", why: "Dry gauze sticks; supine pressures the sac." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Baby 3 kg, day 1. Antibiotic doses?", sec: "drugs",
        teach: "Ampicillin 50 mg/kg/dose IV 12-hourly (< 7 days) or 8-hourly (> 7 days) + gentamicin 4 mg/kg/dose IV once daily. 3 kg: ampicillin 150 mg 12-hourly; gentamicin 12 mg once daily.",
        options: [
          { t: "Ampicillin 150 mg IV 12-hourly + gentamicin 12 mg IV once daily", ok: true, why: "50 × 3 = 150 mg; 4 × 3 = 12 mg.", ref: "NTD chapter [1] (IMNCI 2024)" },
          { t: "Gentamicin 120 mg once daily", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose — renal and ear toxicity." },
          { t: "Ampicillin 1500 mg 12-hourly", ok: false, harm: 25, pit: "dose", why: "That is a tenfold overdose." },
          { t: "Oral amoxicillin only", ok: false, harm: 20, why: "IV antibiotics for an open defect." }
        ] },
      { type: "choose", tag: "Refer", q: "Next step?", sec: "manage",
        teach: "Consult a paediatric surgeon or refer to a centre with a neurosurgeon; basic counselling. Specialist: surgical closure; VP shunt for hydrocephalus; multidisciplinary follow-up (neurosurgery, urology — CIC, orthopaedics, physiotherapy).",
        options: [
          { t: "Refer to a neurosurgical centre for closure; counsel the family", ok: true, why: "Closure and shunt need neurosurgery.", ref: "NTD chapter [1] [2]" },
          { t: "Close the sac at the district hospital", ok: false, harm: 25, why: "Closure is specialist neurosurgery." },
          { t: "Wait a month for the skin to grow over", ok: false, harm: 25, why: "An open defect risks meningitis." },
          { t: "Discharge home", ok: false, harm: 30, why: "Needs referral and antibiotics." }
        ] },
      { type: "choose", tag: "Later", q: "Long-term bladder plan?", sec: "manage",
        teach: "Multidisciplinary follow-up: urology (clean intermittent catheterisation for neurogenic bladder), orthopaedics, physiotherapy, psychology, social work.",
        options: [
          { t: "Urology follow-up with clean intermittent catheterisation for neurogenic bladder", ok: true, why: "CIC is the chapter's bladder plan.", ref: "NTD chapter [2]" },
          { t: "Permanent indwelling catheter from birth", ok: false, harm: 15, why: "Intermittent catheterisation is preferred." },
          { t: "No bladder follow-up", ok: false, harm: 20, why: "Neurogenic bladder damages kidneys." },
          { t: "Fluid restriction", ok: false, harm: 15, why: "Fluid restriction is not the plan." }
        ] },
      { type: "choose", tag: "Prevent", scene: "<p>The mother asks about her next pregnancy.</p>", q: "Folic acid advice?", sec: "populations",
        teach: "All women who could become pregnant: folic acid 0.4 mg daily from ≥ 3 months before conception through the first month (50–70% fewer NTDs). Previous NTD: 4 mg daily from 3 months before conception to 12 weeks. Folic acid 5 mg is on the NEML.",
        options: [
          { t: "Previous NTD: high-dose folic acid (4 mg; NEML 5 mg tablet) from 3 months before conception to 12 weeks", ok: true, why: "Previous NTD needs the high dose.", ref: "NTD chapter [1] [4]" },
          { t: "0.4 mg only once pregnant", ok: false, harm: 20, why: "Too low and too late after a previous NTD." },
          { t: "40 mg daily", ok: false, harm: 20, why: "Tenfold above the 4 mg dose." },
          { t: "Folic acid doesn't prevent NTDs", ok: false, harm: 20, why: "It gives 50–70% fewer NTDs." }
        ] }
    ],
    debrief: `<ul><li><b>Open sac:</b> sterile moist saline dressing + film, prone/side, warm, expressed milk.</li>
      <li><b>Ampicillin 50 mg/kg 12-hourly + gentamicin 4 mg/kg daily</b> (3 kg → 150 mg / 12 mg).</li>
      <li>Refer for closure; VP shunt if hydrocephalus; CIC for bladder.</li>
      <li><b>Prevent:</b> 0.4 mg folic acid for all; 4 mg after a previous NTD.</li></ul>`
  });
})();
