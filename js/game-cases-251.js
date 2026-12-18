/* Clinical Quest cases, set 251 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — paediatrics 3.
   Thalassaemia major given repeated iron, congenital hypothyroidism with prolonged jaundice, coma with raised ICP,
   a newborn with Down syndrome and a silent AVSD, tall stature with small testes (Klinefelter). Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Thalassaemia ===================== */
  add({
    id: "thal-major-toddler-iron-given-hplc", chapter: "thal-child", chapterTitle: "Thalassaemia & Haemoglobinopathies",
    title: "Months of iron, still pale", teaser: "A 14-month-old boy (9 kg) from Samtse has been given iron syrup for 4 months for 'anaemia'. He is pale with a large spleen. Hb 5.8, MCV 58, ferritin normal. Iron was never the answer.", specialty: "Paediatric haematology", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Not Iron", diagnosis: "Beta-thalassaemia major",
    patient: "Boy, 14 months, 9 kg", setting: "Paediatric ward, regional referral hospital",
    vitals: { Hb: "5.8", MCV: "58", Ferritin: "normal", Spleen: "4 cm" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Severe anaemia and growing marrow expansion while iron is wrongly given." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Transfuse and plan", stages: [5, 6] },
      { t: "Family and trait", stages: [7] }
    ],
    pitfalls: [
      { id: "iron", t: "More iron for microcytosis with normal ferritin." },
      { id: "dose", t: "Transfusion volume error." }
    ],
    intro: "<p>A 14-month-old with <b>Hb 5.8, MCV 58, normal ferritin</b>, a <b>large spleen</b>, after 4 months of iron.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, iron response, family, ethnicity, feeding", a: "<b>Pale since about 8 months; no improvement on iron; parents are cousins; an older cousin 'needs blood every month'; feeding fine.</b>", k: "key", min: 1, why: "Major presents 6–24 months; no iron response; family history.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pallor, jaundice, liver, spleen, facies, growth", a: "<b>Pale, mild jaundice, liver 3 cm, spleen 4 cm, early frontal bossing; weight on the 3rd centile.</b>", k: "key", min: 1, why: "Major: pallor, jaundice, hepatosplenomegaly, poor growth, thalassaemic facies.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Film, reticulocytes, Hb HPLC, extended red cell phenotype before transfusion", tier: 3, tat: 120, a: "<b>Film: target cells, nucleated red cells; HPLC: HbF 90%. Red cell phenotype done.</b>", k: "key", why: "HPLC confirms; extended red cell phenotype before first transfusion.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Thalassaemia trait is often mistaken for iron deficiency. Low MCV with normal ferritin; Mentzer (MCV/RBC) under 13. Beta-thal major: severe anaemia from 6–24 months, transfusion-dependent. Iron deficiency: low ferritin, Mentzer over 13.",
        options: [
          { t: "Beta-thalassaemia major", ok: true, why: "Severe anaemia, HbF 90%, normal ferritin.", ref: "Thalassaemia chapter [1]" },
          { t: "Iron deficiency — double the iron", ok: false, harm: 25, pit: "iron", why: "Ferritin is normal; iron overloads." },
          { t: "Anaemia of chronic disease", ok: false, harm: 10, why: "HPLC shows thalassaemia, not this." },
          { t: "Lead poisoning", ok: false, harm: 10, why: "HPLC confirms thalassaemia." }
        ] },
      { type: "choose", tag: "Transfuse", q: "9 kg. First transfusion volume?", sec: "drugs",
        teach: "Transfuse 15–20 mL/kg packed cells, start regular transfusion programme. 15–20 × 9 = 135–180 mL.",
        options: [
          { t: "Packed cells 135–180 mL (15–20 mL/kg)", ok: true, why: "15–20 mL/kg × 9 kg = 135–180 mL.", ref: "Thalassaemia chapter (typical patient)" },
          { t: "1,350–1,800 mL", ok: false, harm: 30, pit: "dose", why: "Tenfold — fatal circulatory overload." },
          { t: "13–18 mL", ok: false, harm: 15, pit: "dose", why: "Tenfold under-transfusion." },
          { t: "IV iron instead", ok: false, harm: 25, pit: "iron", why: "He is iron-loading, not deficient." }
        ] },
      { type: "choose", tag: "Programme", multi: true, q: "Long-term plan — select all.", sec: "manage",
        teach: "Regular transfusion (pre-Hb 9.5–10.5, post 13–14) every 2–5 weeks. Iron chelation from ferritin over 1000 µg/L (specialist; chelators not on NEML — JDWNRH special supply). Folic acid 5 mg daily (not on iron). Hepatitis B vaccine. Ferritin 3-monthly.",
        options: [
          { t: "Transfuse every 2–5 weeks to keep pre-transfusion Hb 9.5–10.5", ok: true, why: "This is the chapter's stated target.", ref: "Thalassaemia chapter" },
          { t: "Folic acid 5 mg daily; stop iron", ok: true, why: "Folic acid for all; no iron.", ref: "Thalassaemia chapter" },
          { t: "Hepatitis B vaccine; ferritin 3-monthly; chelation when over 1000", ok: true, why: "Transfusion safety and iron monitoring.", ref: "Thalassaemia chapter" },
          { t: "Continue iron syrup", ok: false, harm: 25, pit: "iron", why: "Iron syrup worsens iron overload." }
        ] },
      { type: "choose", tag: "Cure", q: "Parents ask about a cure.", sec: "manage",
        teach: "Stem cell transplant is curative (abroad). Splenectomy for hypersplenism (vaccinate first, penicillin prophylaxis).",
        options: [
          { t: "Stem cell transplant is curative (abroad)", ok: true, why: "The chapter's curative option.", ref: "Thalassaemia chapter" },
          { t: "Splenectomy cures it", ok: false, harm: 15, why: "Splenectomy only treats hypersplenism." },
          { t: "Iron cures it", ok: false, harm: 25, pit: "iron", why: "Extra iron harms a transfused child." },
          { t: "There is nothing to offer", ok: false, harm: 15, why: "Transfusion, chelation and transplant exist." }
        ] },
      { type: "choose", tag: "Family", scene: "<p>His <b>pregnant mother</b> has Hb 10.5, MCV 64, ferritin normal.</p>", q: "Advice?", sec: "populations",
        teach: "Thal trait: avoid unnecessary iron; partner testing; prenatal diagnosis if both carriers. Genetic counselling; carrier testing of family and partners.",
        options: [
          { t: "Likely trait — avoid unnecessary iron; partner already a carrier; offer prenatal diagnosis and counselling", ok: true, why: "The chapter's pregnancy advice.", ref: "Thalassaemia chapter" },
          { t: "High-dose iron for 9 months", ok: false, harm: 20, pit: "iron", why: "Avoid unnecessary iron in trait." },
          { t: "No counselling", ok: false, harm: 15, why: "Both parents carriers — 1 in 4 risk." },
          { t: "Terminate without testing", ok: false, harm: 25, why: "Offer prenatal diagnosis and counselling." }
        ] }
    ],
    debrief: `<ul><li><b>Low MCV + normal ferritin</b> = think thalassaemia; Mentzer &lt; 13; HPLC.</li>
      <li>Major: transfuse 15–20 mL/kg (9 kg → 135–180 mL); keep pre-Hb 9.5–10.5.</li>
      <li>Folic acid 5 mg, <b>no iron</b>; chelation &gt; 1000; hep B vaccine.</li>
      <li>Carrier testing; prenatal diagnosis if both carriers.</li></ul>`
  });

  /* ===================== 2. Congenital hypothyroidism ===================== */
  add({
    id: "chypo-3wk-jaundice-tongue-tsh-180", chapter: "thyroid-child", chapterTitle: "Thyroid Disease — Newborns, Children & Adolescents",
    title: "Still yellow at three weeks", teaser: "A 3-week-old girl (3.4 kg) is still jaundiced, feeds slowly, sleeps a lot and hasn't opened her bowels for three days. She has a large tongue and an umbilical hernia. Phototherapy was suggested. Her brain needs a different treatment, this week.", specialty: "Paediatric endocrinology", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Two-Week Window", diagnosis: "Congenital hypothyroidism",
    patient: "Girl, 3 weeks, 3.4 kg", setting: "Paediatric OPD, regional referral hospital",
    vitals: { TSH: "180 mU/L", "Free T4": "low", Bilirubin: "mostly unconjugated", Temp: "36.0" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated, the brain damage is permanent." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat and monitor", stages: [5, 6] },
      { t: "Graves in children", stages: [7] }
    ],
    pitfalls: [
      { id: "photo", t: "Phototherapy only for prolonged jaundice." },
      { id: "dose", t: "Thyroxine or carbimazole dose error." }
    ],
    intro: "<p>A 3-week-old with <b>prolonged jaundice</b>, <b>sleepiness, constipation, large tongue, umbilical hernia</b>; TSH 180.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Feeding, stools, sleep, cry, maternal thyroid drugs, screening", a: "<b>Slow feeds, sleepy, hoarse cry, stools every 3 days; mother on no thyroid drugs; no newborn screening done.</b>", k: "key", min: 1, why: "Newborn clues; maternal antithyroid drugs cause transient disease; universal screening not confirmed in Bhutan.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tongue, fontanelle, abdomen, tone, temperature", a: "<b>Large tongue, wide posterior fontanelle, umbilical hernia, cool, hypotonic.</b>", k: "key", min: 1, why: "Classic signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "TSH and free T4; thyroid ultrasound if available", tier: 2, tat: 60, a: "<b>TSH 180 mU/L, free T4 low; ultrasound: no thyroid in the neck (dysgenesis).</b>", k: "key", why: "Check TSH in prolonged jaundice; gland imaging guides later trial off treatment.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Congenital hypothyroidism (~1 in 2000–3000): dysgenesis, dyshormonogenesis, iodine deficiency, maternal antithyroid drugs. Baby usually looks normal at birth. Newborn clues: prolonged jaundice, poor feeding, constipation, sleepy, large tongue, umbilical hernia, wide fontanelle.",
        options: [
          { t: "Congenital hypothyroidism (thyroid dysgenesis)", ok: true, why: "High TSH, low T4, absent gland.", ref: "Thyroid child chapter" },
          { t: "Breast-milk jaundice — phototherapy", ok: false, harm: 25, pit: "photo", why: "Hypothyroid features and TSH 180." },
          { t: "Down syndrome", ok: false, harm: 10, why: "No trisomy features; TSH explains it." },
          { t: "Biliary atresia", ok: false, harm: 10, why: "Bilirubin mostly unconjugated." }
        ] },
      { type: "choose", tag: "Dose", q: "Thyroxine dose for 3.4 kg?", sec: "drugs",
        teach: "Thyroxine 10–15 µg/kg once daily, started as soon as diagnosed and within 2 weeks of birth: crush in breast milk or water from a spoon; not with soya formula or iron. 10–15 × 3.4 = 34–51 µg.",
        options: [
          { t: "About 34–51 µg once daily (10–15 µg/kg), crushed in breast milk, starting today", ok: true, why: "10–15 µg/kg × 3.4 kg = 34–51 µg.", ref: "Thyroid child chapter" },
          { t: "340–510 µg daily", ok: false, harm: 30, pit: "dose", why: "That is a tenfold overdose." },
          { t: "3–5 µg daily", ok: false, harm: 25, pit: "dose", why: "Tenfold under-dose — brain damage continues." },
          { t: "Mix in soya formula with iron drops", ok: false, harm: 15, why: "Soya and iron block absorption." }
        ] },
      { type: "choose", tag: "Monitor", multi: true, q: "Follow-up — select all.", sec: "manage",
        teach: "Check free T4 and TSH at 2 and 4 weeks, then every 1–3 months in the first year, every 2–4 months until 3 years; free T4 in the upper half of normal, TSH normal. Trial off at 3 years if a normal-sized gland was found. Developmental and hearing follow-up.",
        options: [
          { t: "TFTs at 2 and 4 weeks, then every 1–3 months in year 1", ok: true, why: "This is the chapter's monitoring schedule.", ref: "Thyroid child chapter" },
          { t: "Keep free T4 upper half of normal, TSH normal", ok: true, why: "This is the chapter's stated target.", ref: "Thyroid child chapter" },
          { t: "Developmental and hearing follow-up", ok: true, why: "This is listed in the chapter's plan.", ref: "Thyroid child chapter" },
          { t: "Trial off thyroxine at 3 years despite no gland", ok: false, harm: 20, why: "Trial off only if a normal-sized gland was found." }
        ] },
      { type: "choose", tag: "Screen", q: "Whom else should you screen yearly for acquired hypothyroidism?", sec: "populations",
        teach: "Screen children with Down syndrome, Turner syndrome and type 1 diabetes yearly. Acquired: growth failure is the key sign.",
        options: [
          { t: "Children with Down syndrome, Turner syndrome and type 1 diabetes", ok: true, why: "The chapter's yearly screening groups.", ref: "Thyroid child chapter" },
          { t: "All children every month", ok: false, harm: 10, why: "Screening should target high-risk groups." },
          { t: "Nobody", ok: false, harm: 15, why: "High-risk groups need yearly TSH." },
          { t: "Only obese children", ok: false, harm: 10, why: "Obesity is not a listed screening group." }
        ] },
      { type: "choose", tag: "Graves", scene: "<p>A <b>14-year-old girl, 40 kg</b>, has weight loss, tremor, falling grades and a goitre; TSH suppressed.</p>", q: "Treatment?", sec: "drugs",
        teach: "Graves: carbimazole 0.75 mg/kg/day (max 30 mg) until euthyroid, then reduce; courses 2 years or more; propranolol 0.25–0.5 mg/kg three times daily (avoid in asthma). No propylthiouracil in children: fatal liver failure. Agranulocytosis advice. 0.75 × 40 = 30 mg.",
        options: [
          { t: "Carbimazole 30 mg/day (0.75 mg/kg, the maximum); propranolol; agranulocytosis advice", ok: true, why: "0.75 mg/kg × 40 kg = 30 mg, the maximum.", ref: "Thyroid child chapter" },
          { t: "Propylthiouracil", ok: false, harm: 30, why: "No PTU in children — fatal liver failure." },
          { t: "Carbimazole 300 mg/day", ok: false, harm: 30, pit: "dose", why: "That is a tenfold overdose." },
          { t: "Propranolol despite asthma", ok: false, harm: 20, why: "Propranolol is avoided in asthma." }
        ] }
    ],
    debrief: `<ul><li><b>Prolonged jaundice + sleepy, constipated, large tongue, hernia</b> → TSH.</li>
      <li><b>Thyroxine 10–15 µg/kg within 2 weeks</b> (3.4 kg → 34–51 µg), crushed in breast milk.</li>
      <li>TFTs at 2 and 4 weeks; keep T4 upper-normal.</li>
      <li>Graves: carbimazole 0.75 mg/kg (max 30), <b>no PTU</b>.</li></ul>`
  });

  /* ===================== 3. Raised ICP ===================== */
  add({
    id: "icp-child-fever-seizure-gcs7-cushing", chapter: "icp-child", chapterTitle: "Coma & Raised Intracranial Pressure (Children)",
    title: "Fever, seizure, now unresponsive", teaser: "A 5-year-old (18 kg) with fever had a seizure and is now unresponsive: GCS 7, right pupil sluggish, BP 130/80, HR 60. The brain is being squeezed. Each minute counts — and so does each millilitre.", specialty: "Paediatric critical care", hue: 355, level: 3, diff: 5, band: 6,
    badge: "Cushing Means Act", diagnosis: "Coma with raised intracranial pressure (meningoencephalitis)",
    patient: "Boy, 5, 18 kg", setting: "Emergency department, regional referral hospital",
    vitals: { GCS: "7", BP: "130/80", HR: "60", Temp: "39.4" }, start: 55, target: 20,
    decay: { grace: 20, every: 5, drop: 3, why: "Herniation is imminent." },
    objectives: [
      { t: "Airway and glucose", stages: [3, 4] },
      { t: "Reduce ICP and treat cause", stages: [5, 6] },
      { t: "Neuroprotection", stages: [7] }
    ],
    pitfalls: [
      { id: "lp", t: "LP before CT with raised ICP." },
      { id: "dose", t: "Hypertonic saline or mannitol dose error." }
    ],
    intro: "<p>A 5-year-old with <b>fever, seizure, GCS 7</b>, a <b>sluggish right pupil</b>, <b>BP 130/80, HR 60</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fever, rash, seizure, travel, drugs, trauma", a: "<b>Fever 2 days, headache, vomiting, then a seizure; no rash; lives near the southern border; no drugs or injury.</b>", k: "key", min: 1, why: "Infection is a leading cause; malaria risk in the south.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "GCS, pupils, posture, breathing, neck, fundi", a: "<b>GCS 7; right pupil larger and sluggish; irregular breathing; neck stiff; no rash; no retinal haemorrhages.</b>", k: "key", min: 1, why: "Paediatric GCS, pupils, breathing pattern; BP high + HR low = Cushing.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, electrolytes, gas, FBC, cultures, malaria test", tier: 1, tat: 15, a: "<b>Glucose 5.8; Na 136; malaria RDT negative; cultures sent.</b>", k: "key", why: "Glucose in every child; malaria test; cultures.", sec: "invest" }
      ] },
      { type: "choose", tag: "Airway", q: "GCS 7. First?", sec: "manage",
        teach: "ABC + glucose. GCS 8 or less → intubate; glucose in every child. Ventilation to normocapnia (PaCO₂ 35–40), SpO₂ 94–98.",
        options: [
          { t: "Intubate (GCS ≤ 8), oxygen, ventilate to normal CO₂", ok: true, why: "GCS 8 or less means intubate.", ref: "ICP child chapter" },
          { t: "Recovery position and watch", ok: false, harm: 25, why: "GCS 7 with raised ICP needs intubation." },
          { t: "LP first", ok: false, harm: 30, pit: "lp", why: "CT before LP if raised ICP." },
          { t: "Sustained hyperventilation", ok: false, harm: 20, why: "Normocapnia; hyperventilation only briefly as a bridge." }
        ] },
      { type: "choose", tag: "Herniation", q: "Pupil change + Cushing. Osmotherapy for 18 kg?", sec: "drugs",
        teach: "Herniation: 3% saline 3–5 mL/kg or mannitol 0.5–1 g/kg; brief hyperventilation as bridge; neurosurgery. 3–5 × 18 = 54–90 mL; mannitol 9–18 g.",
        options: [
          { t: "3% saline 54–90 mL (3–5 mL/kg), or mannitol 9–18 g", ok: true, why: "Correct weight-based doses.", ref: "ICP child chapter" },
          { t: "3% saline 540–900 mL", ok: false, harm: 30, pit: "dose", why: "Tenfold — dangerous hypernatraemia." },
          { t: "3% saline 5–9 mL", ok: false, harm: 20, pit: "dose", why: "That is a tenfold under-dose." },
          { t: "Hypotonic dextrose bolus", ok: false, harm: 25, why: "Hypotonic fluid worsens brain swelling." }
        ] },
      { type: "choose", tag: "Cause", multi: true, q: "Treat the cause — select all (18 kg).", sec: "drugs",
        teach: "Treat cause: ceftriaxone + aciclovir until excluded, artesunate if malaria. Ceftriaxone 100 mg/kg (18 kg → 1.8 g); aciclovir 20 mg/kg 8-hourly (360 mg); levetiracetam 40–60 mg/kg for seizures. CT before LP if raised ICP.",
        options: [
          { t: "Ceftriaxone 1.8 g (100 mg/kg)", ok: true, why: "100 mg/kg × 18 kg = 1.8 g.", ref: "ICP child chapter" },
          { t: "Aciclovir 360 mg 8-hourly (20 mg/kg)", ok: true, why: "20 mg/kg × 18 kg = 360 mg.", ref: "ICP child chapter" },
          { t: "Urgent CT; defer LP", ok: true, why: "CT before LP with raised ICP.", ref: "ICP child chapter" },
          { t: "Ceftriaxone 18 g", ok: false, harm: 30, pit: "dose", why: "That is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Seizure", q: "Another seizure. Second-line drug dose for 18 kg?", sec: "drugs",
        teach: "Levetiracetam 40–60 mg/kg for seizures. 40–60 × 18 = 720–1080 mg. Seizure control is part of neuroprotection.",
        options: [
          { t: "Levetiracetam 720–1,080 mg (40–60 mg/kg)", ok: true, why: "40–60 mg/kg × 18 kg = 720–1,080 mg.", ref: "ICP child chapter" },
          { t: "Levetiracetam 7,200 mg", ok: false, harm: 30, pit: "dose", why: "That is a tenfold overdose." },
          { t: "No treatment — seizures are harmless", ok: false, harm: 25, why: "Ongoing seizures raise ICP." },
          { t: "Levetiracetam 72 mg", ok: false, harm: 20, pit: "dose", why: "That is a tenfold under-dose." }
        ] },
      { type: "choose", tag: "Protect", q: "Neuroprotection bundle?", sec: "manage",
        teach: "Head 30°, neck midline, normothermia, glucose 4–10, Na 140–150, SpO₂ 94–98, PaCO₂ 35–40, normal-high BP for age, isotonic fluids, seizure control. PICU at JDWNRH.",
        options: [
          { t: "Head 30°, neck midline, Na 140–150, glucose 4–10, normal CO₂, normothermia; PICU transfer", ok: true, why: "This is the chapter's neuroprotection bundle.", ref: "ICP child chapter; STG 7.1" },
          { t: "Head flat, hypotonic fluids, Na 130", ok: false, harm: 25, why: "Each of these raises ICP." },
          { t: "Let BP fall low", ok: false, harm: 25, why: "Keep normal-high BP for perfusion." },
          { t: "Tight neck collar tie", ok: false, harm: 15, why: "Neck midline, no venous obstruction." }
        ] }
    ],
    debrief: `<ul><li><b>GCS ≤ 8 → intubate; glucose in every child.</b></li>
      <li>Herniation signs (pupil, Cushing): <b>3% saline 3–5 mL/kg</b> (18 kg → 54–90 mL) or mannitol 0.5–1 g/kg.</li>
      <li>Ceftriaxone 100 mg/kg + aciclovir 20 mg/kg; <b>CT before LP</b>.</li>
      <li>Head 30°, Na 140–150, normocapnia, PICU.</li></ul>`
  });

  /* ===================== 4. Down syndrome newborn ===================== */
  add({
    id: "down-newborn-no-murmur-echo-avsd", chapter: "down-child", chapterTitle: "Down Syndrome (Trisomy 21)",
    title: "No murmur, but check the heart", teaser: "A newborn in Phuentsholing is floppy with upslanting eyes, a flat face and a single palmar crease. No murmur. The mother is alone; the father is working away. How you tell the news, and the tests you order, matter for decades.", specialty: "Neonatology", hue: 215, level: 3, diff: 5, band: 6,
    badge: "Silent AVSD", diagnosis: "Down syndrome with a silent AVSD",
    patient: "Newborn girl, day 1", setting: "Postnatal ward, district hospital",
    vitals: { Tone: "low", Murmur: "none", SpO2: "95%", Weight: "2.8 kg" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A silent AVSD needs surgery before pulmonary hypertension at 3–6 months." },
    objectives: [
      { t: "Tell and test", stages: [3, 4] },
      { t: "Heart and plan", stages: [5, 6] },
      { t: "Watch-outs", stages: [7] }
    ],
    pitfalls: [
      { id: "murmur", t: "Skipping echo because there's no murmur." },
      { id: "news", t: "Breaking news badly." }
    ],
    intro: "<p>A newborn with <b>hypotonia and typical features</b> of Down syndrome; <b>no murmur</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pregnancy, family, feeding, vomiting, stools", a: "<b>Mother 38; no antenatal screening; breastfeeding slowly; no bilious vomiting; meconium passed.</b>", k: "key", min: 1, why: "Feeding support for hypotonia; check for duodenal atresia and Hirschsprung.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Features, heart, abdomen, eyes (red reflex)", a: "<b>Upslanting fissures, epicanthic folds, flat profile, single palmar crease, sandal gap; no murmur; abdomen soft; red reflex present both eyes.</b>", k: "key", min: 1, why: "Typical features; cataract check; no murmur doesn't exclude AVSD.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Karyotype, echo, FBC, TSH, hearing screen", tier: 3, tat: 120, a: "<b>Karyotype: trisomy 21 (non-disjunction). Echo: complete AVSD. FBC normal; TSH normal; hearing screen refer on one side.</b>", k: "key", why: "Newborn: echo, FBC, TSH, hearing, eyes, karyotype.", sec: "invest" }
      ] },
      { type: "choose", tag: "News", q: "How do you tell the family?", sec: "manage",
        teach: "Delivery of news: together with both parents, private, positive balanced information, offer support contacts.",
        options: [
          { t: "Both parents together, in private, with balanced positive information and support contacts", ok: true, why: "This is the chapter's way to break news.", ref: "Down syndrome chapter" },
          { t: "Tell the mother alone on the open ward now", ok: false, harm: 20, pit: "news", why: "Both parents, private setting." },
          { t: "Don't tell until the karyotype returns months later", ok: false, harm: 15, why: "Share suspicion sensitively." },
          { t: "Give only negative outcomes", ok: false, harm: 20, pit: "news", why: "Balanced, positive information; most live into their 60s." }
        ] },
      { type: "choose", tag: "Echo", q: "No murmur — is echo still needed?", sec: "invest",
        teach: "Echo (AVSD can be silent). Heart defects ~50%: AVSD, VSD, ASD, PDA, tetralogy. Cardiac surgery for AVSD by 3–6 months (before pulmonary hypertension).",
        options: [
          { t: "Yes — AVSD can be silent", ok: true, why: "Echo every newborn with Down syndrome.", ref: "Down syndrome chapter" },
          { t: "No murmur means a normal heart", ok: false, harm: 25, pit: "murmur", why: "An AVSD can be completely silent." },
          { t: "Echo at school age", ok: false, harm: 25, pit: "murmur", why: "Surgery is needed by 3–6 months." },
          { t: "ECG only", ok: false, harm: 15, why: "An echo is needed to see the AVSD." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "First-year plan — select all.", sec: "manage",
        teach: "Cardiac surgery for AVSD by 3–6 months; furosemide 1 mg/kg for heart failure pre-surgery. Feeding support. Early intervention: physio, speech, OT. Grommets/hearing aids. Yearly TSH, Hb, hearing, eyes, growth on DS charts. Karyotype parents if translocation.",
        options: [
          { t: "Refer for AVSD repair by 3–6 months", ok: true, why: "Before pulmonary hypertension.", ref: "Down syndrome chapter" },
          { t: "Early intervention (physio, speech, OT) and feeding support", ok: true, why: "This is listed in the chapter's plan.", ref: "Down syndrome chapter" },
          { t: "Repeat hearing test; yearly TSH, Hb, eyes, growth on DS charts", ok: true, why: "This is the chapter's proactive screening.", ref: "Down syndrome chapter" },
          { t: "Parental karyotype for non-disjunction", ok: false, harm: 10, why: "Parental karyotype is for translocation." }
        ] },
      { type: "choose", tag: "Furosemide", q: "At 6 weeks she is breathless feeding (heart failure). Furosemide for 3.5 kg?", sec: "drugs",
        teach: "Furosemide 1 mg/kg for heart failure pre-surgery. 1 × 3.5 = 3.5 mg.",
        options: [
          { t: "Furosemide 3.5 mg (1 mg/kg)", ok: true, why: "1 mg/kg × 3.5 kg = 3.5 mg.", ref: "Down syndrome chapter" },
          { t: "Furosemide 35 mg", ok: false, harm: 30, why: "Tenfold overdose — dehydration, hypokalaemia." },
          { t: "Furosemide 0.35 mg", ok: false, harm: 15, why: "That is a tenfold under-dose." },
          { t: "Fluid-load to improve feeding", ok: false, harm: 25, why: "Fluid loading worsens heart failure." }
        ] },
      { type: "choose", tag: "Watch", scene: "<p>At age 3 she has <b>new bruising and pallor</b>; at 8 months another child with DS had <b>clusters of jerks</b>.</p>", q: "Action?", sec: "populations",
        teach: "Prompt EEG for spasms; FBC for unusual bruising/pallor (leukaemia). Watch: neck symptoms, sleep apnoea (up to 60%), infantile spasms, leukaemia. Atlanto-axial instability 1–2% symptomatic.",
        options: [
          { t: "Urgent FBC for leukaemia; prompt EEG for infantile spasms", ok: true, why: "The chapter's watch-outs.", ref: "Down syndrome chapter" },
          { t: "Bruising is normal in DS", ok: false, harm: 25, why: "Leukaemia risk is higher." },
          { t: "Jerks are just startle", ok: false, harm: 25, why: "Infantile spasms need prompt EEG." },
          { t: "Wait until the next yearly review", ok: false, harm: 20, why: "Both problems need prompt action." }
        ] }
    ],
    debrief: `<ul><li>Tell <b>both parents privately</b> with balanced information.</li>
      <li><b>Echo every newborn — AVSD can be silent</b>; repair by 3–6 months.</li>
      <li>Newborn: karyotype, FBC, TSH, hearing, eyes; yearly TSH, Hb, hearing, eyes.</li>
      <li>Bruising/pallor → FBC (leukaemia); jerks → EEG (spasms).</li></ul>`
  });

  /* ===================== 5. Tall stature ===================== */
  add({
    id: "tall-boy-small-testes-learning-klinefelter", chapter: "tall-stature", chapterTitle: "Tall stature in children",
    title: "The tallest boy in class", teaser: "A 14-year-old boy is above the 97th centile and still growing. His parents are average height. He struggles at school, has long legs, small firm testes and mild breast swelling. 'He'll be a basketball player', says his uncle.", specialty: "Paediatric endocrinology", hue: 100, level: 3, diff: 5, band: 6,
    badge: "Target Height", diagnosis: "Klinefelter syndrome (47,XXY)",
    patient: "Boy, 14", setting: "Paediatric endocrine clinic, JDWNRH",
    vitals: { Height: "> 97th centile", "Father": "168 cm", "Mother": "154 cm", Testes: "3 mL, firm" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Missed diagnosis delays support for learning, puberty and fertility counselling." },
    objectives: [
      { t: "Is it familial?", stages: [3, 4] },
      { t: "Find the cause", stages: [5, 6] },
      { t: "Other tall children", stages: [7] }
    ],
    pitfalls: [
      { id: "familial", t: "Calling it familial without target height." },
      { id: "marfan", t: "Missing Marfan's heart and eye risks." }
    ],
    intro: "<p>A 14-year-old boy <b>above the 97th centile</b> with <b>average parents</b>, learning difficulty, <b>small firm testes</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth record, puberty, school, vision, family heights", a: "<b>Tall since age 6, crossing upward gradually; little voice change; reading difficulty; no vision problems; parents measured 168 and 154 cm.</b>", k: "key", min: 1, why: "Previous heights, puberty, school performance, measured parental heights.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tanner stage, testes, arm span, segments, eyes, heart, thyroid", a: "<b>Tanner 2 pubic hair; testes 3 mL and firm; mild gynaecomastia; long legs (low upper:lower ratio); arm span normal; no lens dislocation or murmur; thyroid normal.</b>", k: "key", min: 1, why: "Testes volume, proportions, eyes and heart (Marfan).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Karyotype; LH, FSH, testosterone; bone age", tier: 3, tat: 120, a: "<b>Karyotype 47,XXY; high LH and FSH, low testosterone; bone age normal.</b>", k: "key", why: "Klinefelter is a listed genetic cause; bone age and hormones at JDWNRH.", sec: "invest" }
      ] },
      { type: "choose", tag: "Target", q: "Midparental (target) height?", sec: "patho",
        teach: "Midparental height: boys (father + mother + 13)/2 ± 8.5 cm. (168 + 154 + 13)/2 = 167.5 cm. A projected height > 10 cm from target suggests pathology.",
        options: [
          { t: "(168 + 154 + 13) ÷ 2 = 167.5 cm — he is heading well above it", ok: true, why: "Correct formula for boys.", ref: "Tall stature chapter (AAFP; expert opinion)" },
          { t: "(168 + 154 − 13) ÷ 2", ok: false, harm: 10, why: "Minus 13 is the formula for girls." },
          { t: "168 + 154 = 322 cm", ok: false, harm: 10, why: "That just adds the heights; average them with the sex correction." },
          { t: "Target height doesn't matter", ok: false, harm: 15, pit: "familial", why: "It separates familial from pathological." }
        ] },
      { type: "choose", tag: "Familial?", q: "Familial tall stature?", sec: "ddx",
        teach: "Familial: tall parents, normal velocity — reassure. Genetic: Klinefelter (47,XXY), Marfan, homocystinuria, Sotos, fragile X. Boys with learning difficulties: consider Klinefelter, fragile X.",
        options: [
          { t: "No — average parents, small firm testes, learning difficulty: Klinefelter", ok: true, why: "Matches the chapter's clue list.", ref: "Tall stature chapter" },
          { t: "Yes — reassure", ok: false, harm: 20, pit: "familial", why: "Parents are average height." },
          { t: "Obesity", ok: false, harm: 10, why: "Not obese; bone age normal." },
          { t: "Marfan syndrome", ok: false, harm: 10, why: "No lens dislocation or murmur; karyotype XXY." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Pathological: treat cause (specialist). Psychosocial support for very tall adolescents. STANDARD (not in chapter): Klinefelter care includes testosterone at puberty, learning support and fertility counselling.",
        options: [
          { t: "Paediatric endocrinology for puberty (testosterone) management", ok: true, why: "STANDARD (not in chapter): testosterone replacement in Klinefelter." },
          { t: "Learning support at school", ok: true, why: "Learning difficulties are part of the picture. STANDARD (not in chapter)." },
          { t: "Psychosocial support", ok: true, why: "Listed for very tall adolescents.", ref: "Tall stature chapter (expert opinion)" },
          { t: "Growth hormone to make him taller", ok: false, harm: 20, why: "He is already tall; no indication." }
        ] },
      { type: "choose", tag: "Marfan", scene: "<p>Another tall <b>12-year-old</b> has <b>long limbs, arm span > height, lens dislocation</b> and a <b>murmur</b>.</p>", q: "Referrals?", sec: "populations",
        teach: "Long limbs, lens dislocation, murmur → Marfan/homocystinuria. Marfan: cardiology, ophthalmology, genetics.",
        options: [
          { t: "Cardiology, ophthalmology and genetics", ok: true, why: "The chapter's Marfan pathway.", ref: "Tall stature chapter" },
          { t: "Reassure — familial", ok: false, harm: 25, pit: "marfan", why: "Lens dislocation and murmur are red flags." },
          { t: "Glasses only", ok: false, harm: 20, pit: "marfan", why: "Marfan carries aortic and heart risk." },
          { t: "Encourage competitive contact sport", ok: false, harm: 20, pit: "marfan", why: "Assess the heart first. STANDARD (not in chapter)." }
        ] },
      { type: "choose", tag: "Velocity", scene: "<p>A <b>6-year-old girl</b> is crossing centiles upward with breast development and pubic hair.</p>", q: "Think?", sec: "ddx",
        teach: "Crossing centiles upward: precocious puberty, hyperthyroidism, GH excess. Pathological: GnRH analogue for central precocious puberty (specialist). Obese children: tall early, normal adult height.",
        options: [
          { t: "Precocious puberty — bone age and endocrine referral", ok: true, why: "Accelerating velocity with early puberty.", ref: "Tall stature chapter (AAFP)" },
          { t: "Familial — reassure", ok: false, harm: 20, pit: "familial", why: "Crossing centiles is a red flag." },
          { t: "Normal at 6", ok: false, harm: 20, why: "Puberty at age 6 is early." },
          { t: "Diet restriction", ok: false, harm: 15, why: "Diet restriction doesn't treat the cause." }
        ] }
    ],
    debrief: `<ul><li>Tall = &gt; 97th centile; plot over time; <b>midparental height</b> (boys +13, girls −13, ÷ 2, ± 8.5 cm).</li>
      <li>&gt; 10 cm from target or crossing centiles upward → pathology.</li>
      <li>Boy, learning difficulty, small testes → <b>Klinefelter</b>; long limbs, lens, murmur → Marfan.</li>
      <li>Early puberty → endocrine referral.</li></ul>`
  });
})();
