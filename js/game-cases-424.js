/* Clinical Quest cases, set 424 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — common paediatric
   problems (batch 4, set 4). Croup throats examined and children sent home soon after adrenaline, salbutamol and
   antibiotics for bronchiolitis, diarrhoea treated without zinc and with IV 5% dextrose, febrile neonates sent home,
   and nephrotic children dying of peritonitis. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); altitude saturations, the WHO zinc change and co-trimoxazole resistance are flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Croup ===================== */
  add({
    id: "hod-croup-dexamethasone-all-adrenaline-observe-3h-no-throat", chapter: "croup-child", chapterTitle: "Croup",
    title: "Sent home an hour after adrenaline", teaser: "A 2-year-old with croup got nebulised adrenaline in your ED, improved, and was sent home an hour later to a village 2 hours away; the stridor came back at night. Your audit finds dexamethasone given only to 'severe' cases, a junior examining a crying child's throat with a spatula, and adrenaline doses guessed.", specialty: "Paediatrics / Emergency / Leadership", hue: 200, level: 3, diff: 5, band: 7,
    badge: "One Dose Dexamethasone", diagnosis: "Croup care failures",
    patient: "A paediatric emergency service", setting: "Regional referral hospital",
    vitals: { "Dexamethasone for all": "no", "Early discharge after adrenaline": "1 rebound", "Throat examined": "yes", "Adrenaline dose": "guessed" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Rebound stridor after early discharge can obstruct the airway." },
    objectives: [
      { t: "Calm and steroid", stages: [3, 4] },
      { t: "Stridor at rest", stages: [5] },
      { t: "Observe and admit", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "dose", t: "Missing or wrong steroid or adrenaline doses." },
      { id: "obs", t: "Agitating the child or discharging too early." }
    ],
    intro: "<p><b>Rebound stridor</b> after discharge an hour after adrenaline.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The rebound", a: "<b>Adrenaline, improved, home after 1 hour; 2 hours from hospital; stridor returned.</b>", k: "key", min: 1, why: "Observe at least 3 hours after adrenaline.", sec: "pearls" },
        { t: "Steroid policy", a: "<b>Dexamethasone only for 'severe' croup.</b>", k: "key", min: 1, why: "One dose for every child shortens croup and prevents admissions.", sec: "glance" }
      ] },
      { type: "exam", q: "ED check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Throat exam", a: "<b>Junior used a spatula on a crying child.</b>", k: "key", min: 1, why: "Agitation can worsen obstruction — leave the throat.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Bhutan EM booklet", tier: 1, tat: 60, a: "<b>Adrenaline 0.5 mL/kg diluted in 3 mL saline, every 20 min up to 3 doses; observe 3 h; O₂ over 94%.</b>", k: "key", why: "A local standard exists.", sec: "glance" }
      ] },
      { type: "choose", tag: "Calm", q: "Barking cough and stridor when crying.", sec: "glance",
        teach: "Keep calm on the parent's lap; do not examine the throat. All children get dexamethasone.",
        options: [
          { t: "Keep the child on the parent's lap and don't examine the throat", ok: true, why: "Agitation worsens obstruction.", ref: "croup-child chapter" },
          { t: "Examine the throat with a spatula", ok: false, harm: 20, pit: "obs", why: "Agitation can cause obstruction." },
          { t: "Separate the child for examination", ok: false, harm: 10, pit: "obs", why: "Distress worsens stridor." },
          { t: "Lie the child flat", ok: false, harm: 10, pit: "obs", why: "Let the child sit comfortably." }
        ] },
      { type: "choose", tag: "Steroid", q: "A 12 kg child with mild croup.", sec: "glance",
        teach: "Dexamethasone 0.15 mg/kg oral once for all (0.6 mg/kg if severe), max 12 mg; prednisolone 1 mg/kg if none. 12 kg × 0.15 = 1.8 mg.",
        options: [
          { t: "Dexamethasone 1.8 mg orally once (0.15 mg/kg)", ok: true, why: "One dose for all shortens croup.", ref: "croup-child chapter" },
          { t: "No steroid for mild croup", ok: false, harm: 15, pit: "dose", why: "All children benefit from one dose." },
          { t: "Dexamethasone 18 mg", ok: false, harm: 25, pit: "dose", why: "That is tenfold and above the 12 mg maximum." },
          { t: "Antibiotics", ok: false, harm: 10, pit: "dose", why: "Croup is viral; antibiotics don't help." }
        ] },
      { type: "choose", tag: "Stridor", q: "Stridor at rest in a 10 kg child.", sec: "glance",
        teach: "Nebulised adrenaline 1:1000 0.5 mL/kg (max 5 mL) — 10 kg = 5 mL; repeat every 20 min up to 3 doses; oxygen to SpO₂ over 92–94%; dexamethasone 0.6 mg/kg if severe.",
        options: [
          { t: "Nebulised adrenaline 1:1000 5 mL (0.5 mL/kg), oxygen, and dexamethasone 0.6 mg/kg", ok: true, why: "Adrenaline buys time while the steroid works.", ref: "croup-child chapter" },
          { t: "Adrenaline 50 mL", ok: false, harm: 25, pit: "dose", why: "That is tenfold the 5 mL maximum." },
          { t: "Salbutamol nebuliser", ok: false, harm: 10, pit: "dose", why: "Croup is upper airway; adrenaline is the drug." },
          { t: "Sedate to calm", ok: false, harm: 25, pit: "obs", why: "Sedation hides obstruction." }
        ] },
      { type: "choose", tag: "Observe", q: "Better 1 hour after adrenaline.", sec: "pearls",
        teach: "Observe at least 3 hours after adrenaline (rebound stridor). Far from hospital at night: lower threshold for admission.",
        options: [
          { t: "Observe at least 3 hours; lower threshold to admit if far from hospital at night", ok: true, why: "Adrenaline wears off; stridor can rebound.", ref: "Bhutan EM booklet" },
          { t: "Discharge now — he's better", ok: false, harm: 20, pit: "obs", why: "Rebound stridor after early discharge." },
          { t: "Observe 30 minutes", ok: false, harm: 15, pit: "obs", why: "Too short; 3 hours needed." },
          { t: "Give a second dose to take home", ok: false, harm: 15, pit: "obs", why: "Adrenaline needs monitored setting." }
        ] },
      { type: "choose", tag: "Admit", multi: true, q: "Admit if — select all.", sec: "glance",
        teach: "Admit if stridor at rest persists, age under 12 months, adrenaline needed twice, or far from hospital.",
        options: [
          { t: "Stridor at rest persists", ok: true, why: "Ongoing obstruction risk.", ref: "Bhutan EM booklet" },
          { t: "Age under 12 months", ok: true, why: "Smaller airway, less reserve.", ref: "Bhutan EM booklet" },
          { t: "Needed adrenaline twice", ok: true, why: "Severe croup needs admission.", ref: "croup-child chapter" },
          { t: "Any barking cough", ok: false, harm: 5, pit: "obs", why: "Most children go home after a steroid." }
        ] }
    ],
    debrief: `<ul><li>Calm on parent's lap; <b>never examine the throat</b>.</li>
      <li><b>Dexamethasone 0.15 mg/kg once for all</b> (0.6 mg/kg severe; max 12 mg).</li>
      <li>Stridor at rest: <b>adrenaline 1:1000 0.5 mL/kg (max 5 mL)</b>, repeat every 20 min to 3.</li>
      <li>Observe 3 h after adrenaline; admit if persisting, under 12 months, twice adrenaline or far away.</li></ul>`
  });

  /* ===================== 2. Bronchiolitis ===================== */
  add({
    id: "hod-bronchiolitis-oxygen-feeds-no-salbutamol-steroid-abx", chapter: "bronchiolitis-child", chapterTitle: "Bronchiolitis — Infants",
    title: "A nebuliser for every wheezy baby", teaser: "In a busy winter, your paediatric ward gave almost every bronchiolitic infant salbutamol nebs, steroids and antibiotics. A 6-week-old had an apnoea unnoticed; babies were discharged before feeding recovered and came back dry; and a feeding-well infant with SpO₂ 91% in Thimphu was admitted for oxygen.", specialty: "Paediatrics / Leadership", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Oxygen Not Salbutamol", diagnosis: "Bronchiolitis care failures",
    patient: "A paediatric ward in winter", setting: "JDWNRH",
    vitals: { "Routine salbutamol": "most", "Routine antibiotics": "most", "Unnoticed apnoea": "1", "Readmissions": "many" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed apnoea and poor feeding cause deterioration." },
    objectives: [
      { t: "Recognise and admit", stages: [3, 4] },
      { t: "Supportive care", stages: [5, 6] },
      { t: "Discharge", stages: [7] }
    ],
    pitfalls: [
      { id: "drugs", t: "Routine salbutamol, steroids or antibiotics." },
      { id: "care", t: "Missing apnoea, feeding problems or altitude context." }
    ],
    intro: "<p><b>Nebulisers, steroids and antibiotics</b> for every bronchiolitic baby.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The apnoea", a: "<b>6-week-old; no apnoea monitoring.</b>", k: "key", min: 1, why: "Under 3 months is high risk; apnoea means admit.", sec: "glance" },
        { t: "Readmissions", a: "<b>Discharged before feeding recovered.</b>", k: "key", min: 1, why: "Discharge only when feeding recovers.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Prescribing", a: "<b>Salbutamol, steroids and antibiotics routine.</b>", k: "key", min: 1, why: "No effective drug treatment for routine bronchiolitis.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Oxygen threshold", tier: 1, tat: 60, a: "<b>JDWNRH/WHO SpO₂ under 90%; NICE 92%; altitude lowers normal saturations.</b>", k: "key", why: "Judge with work of breathing at altitude.", sec: "glance" }
      ] },
      { type: "choose", tag: "Admit", multi: true, q: "Admit if — select all.", sec: "glance",
        teach: "Admit: apnoea, SpO₂ under 90%, feeding under 50–75%, severe distress, RR over 70. High risk: under 3 months, born before 32 weeks, heart or lung disease, immunodeficiency.",
        options: [
          { t: "Any apnoea", ok: true, why: "Apnoea in infants can be fatal.", ref: "bronchiolitis-child chapter" },
          { t: "SpO₂ under 90% or RR over 70 with severe distress", ok: true, why: "Needs oxygen and monitoring.", ref: "JDWNRH handbook" },
          { t: "Feeding under 50–75% of normal", ok: true, why: "Poor feeding risks dehydration.", ref: "bronchiolitis-child chapter" },
          { t: "Any crackles on auscultation", ok: false, harm: 5, pit: "care", why: "Crackles are typical, not a criterion." }
        ] },
      { type: "choose", tag: "Altitude", q: "SpO₂ 91% at 2300 m, feeding well, mild distress.", sec: "scenarios",
        teach: "Observe and safety-net — altitude lowers normal saturations. Judge oxygen alongside work of breathing.",
        options: [
          { t: "Observe and safety-net, judging oxygen need with work of breathing and feeding", ok: true, why: "Altitude lowers normal saturations.", ref: "bronchiolitis-child chapter" },
          { t: "Admit for oxygen because SpO₂ is under 92%", ok: false, harm: 10, pit: "care", why: "Ignores altitude and good feeding." },
          { t: "Salbutamol nebuliser", ok: false, harm: 10, pit: "drugs", why: "No benefit in bronchiolitis." },
          { t: "Oral steroids", ok: false, harm: 10, pit: "drugs", why: "No benefit in bronchiolitis." }
        ] },
      { type: "choose", tag: "Supportive", multi: true, q: "Ward care — select all.", sec: "glance",
        teach: "Oxygen, nasal suction, small frequent or NG feeds; CPAP or high-flow for failing infants. Paracetamol 15 mg/kg for discomfort.",
        options: [
          { t: "Oxygen when needed and nasal suction", ok: true, why: "The core supportive care.", ref: "NICE NG9" },
          { t: "Small frequent or NG feeds", ok: true, why: "Keeps hydration and nutrition.", ref: "bronchiolitis-child chapter" },
          { t: "CPAP or high-flow for failing infants", ok: true, why: "Respiratory support avoids intubation.", ref: "bronchiolitis-child chapter" },
          { t: "Chest physiotherapy", ok: false, harm: 5, pit: "drugs", why: "No benefit in bronchiolitis." }
        ] },
      { type: "choose", tag: "Drugs", q: "Parents ask for a nebuliser.", sec: "scenarios",
        teach: "Not routinely: salbutamol, adrenaline, steroids, antibiotics, hypertonic saline, chest physiotherapy. Explain it doesn't help; offer suction and feeding support. Recurrent wheeze at 14 months: consider viral wheeze; salbutamol trial.",
        options: [
          { t: "Explain nebulisers don't help bronchiolitis and offer suction and feeding support", ok: true, why: "No benefit, side effects.", ref: "AAP 2014; NICE NG9" },
          { t: "Salbutamol to keep the parents happy", ok: false, harm: 10, pit: "drugs", why: "Tachycardia without benefit." },
          { t: "Antibiotics in case", ok: false, harm: 10, pit: "drugs", why: "Resistance and diarrhoea." },
          { t: "Paracetamol 150 mg/kg", ok: false, harm: 25, pit: "drugs", why: "That is tenfold the 15 mg/kg dose." }
        ] },
      { type: "choose", tag: "Discharge", q: "When to discharge?", sec: "pearls",
        teach: "Discharge when feeding recovers and saturations are stable; days 3–5 are worst. Watch the baby feed and sleep.",
        options: [
          { t: "When feeding has recovered and saturations are stable in air, remembering days 3–5 are the worst", ok: true, why: "Prevents readmission and dehydration.", ref: "bronchiolitis-child chapter" },
          { t: "On day 2 if the cough is better", ok: false, harm: 15, pit: "care", why: "Illness peaks on days 3–5." },
          { t: "Before feeding recovers", ok: false, harm: 15, pit: "care", why: "Readmission, dehydration." },
          { t: "Only after the cough stops", ok: false, harm: 5, pit: "care", why: "The cough can last for weeks." }
        ] }
    ],
    debrief: `<ul><li>Admit: apnoea, SpO₂ &lt;90% (altitude!), feeding &lt;50–75%, RR &gt;70; high risk under 3 months.</li>
      <li>Care: <b>oxygen, suction, feeds</b>; CPAP/high-flow if failing.</li>
      <li><b>No routine salbutamol, steroids, antibiotics</b>, saline or physio.</li>
      <li>Discharge when feeding recovers; days 3–5 worst.</li></ul>`
  });

  /* ===================== 3. Child gastroenteritis ===================== */
  add({
    id: "hod-ge-child-plan-abc-zinc-no-dextrose-cipro-dysentery", chapter: "ge-child", chapterTitle: "Diarrhoea & Gastroenteritis — Children",
    title: "Drips of 5% dextrose", teaser: "A 10 kg child with severe dehydration got IV 5% dextrose in your district hospital and had a convulsion. Your audit finds zinc given to few children, metronidazole for every bloody stool, antidiarrhoeal syrups dispensed, feeding stopped, and Plan C given to a child with severe malnutrition.", specialty: "Paediatrics / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "ORS and Zinc First", diagnosis: "Childhood diarrhoea care failures",
    patient: "A district hospital children's service", setting: "District hospital",
    vitals: { "IV 5% dextrose": "used", "Zinc given": "30%", "Metronidazole for blood": "routine", "Feeding stopped": "often" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Dehydration kills children with diarrhoea." },
    objectives: [
      { t: "Classify and rehydrate", stages: [3, 4] },
      { t: "Zinc and feeding", stages: [5] },
      { t: "Dysentery and complications", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "fluid", t: "Wrong fluid, plan or volume." },
      { id: "drug", t: "Wrong antibiotic, no zinc or antidiarrhoeals." }
    ],
    intro: "<p><b>IV 5% dextrose</b>, no zinc, and metronidazole for every bloody stool.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The convulsion", a: "<b>Severe dehydration; IV 5% dextrose; convulsed.</b>", k: "key", min: 1, why: "Use Ringer's lactate or normal saline, never 5% dextrose.", sec: "pearls" },
        { t: "Malnourished child", a: "<b>Severe acute malnutrition given Plan C.</b>", k: "key", min: 1, why: "Use the SAM protocol instead.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Prescribing", a: "<b>Zinc rarely; antidiarrhoeal syrups; feeding stopped.</b>", k: "key", min: 1, why: "Zinc and continued feeding for every child.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Rotavirus", tier: 1, tat: 60, a: "<b>About one in five under-5 diarrhoea admissions at JDWNRH.</b>", k: "key", why: "Most diarrhoea is viral.", sec: "glance" }
      ] },
      { type: "choose", tag: "Plan C", q: "10 kg child, lethargic, sunken eyes, skin pinch very slow.", sec: "glance",
        teach: "Severe dehydration: Plan C Ringer's lactate 100 mL/kg — 30 mL/kg fast then 70 mL/kg (infant 1 h + 5 h; child 30 min + 2½ h). 10 kg = 300 mL then 700 mL. Never IV 5% dextrose. SAM: use SAM protocol.",
        options: [
          { t: "Ringer's lactate 300 mL over 30 minutes then 700 mL over 2½ hours (100 mL/kg)", ok: true, why: "Correct Plan C volumes for a child.", ref: "WHO; IMNCI 2024" },
          { t: "IV 5% dextrose", ok: false, harm: 25, pit: "fluid", why: "Causes hyponatraemia and convulsions." },
          { t: "Ringer's lactate 3,000 mL fast", ok: false, harm: 25, pit: "fluid", why: "That is tenfold the 300 mL bolus." },
          { t: "Plan A at home", ok: false, harm: 20, pit: "fluid", why: "Severe dehydration needs IV fluid." }
        ] },
      { type: "choose", tag: "Plan B", q: "Some dehydration in a 10 kg child.", sec: "glance",
        teach: "Plan B: ORS 75 mL/kg over 4 hours in clinic, then reassess. Vomiting: 5 mL every 1–2 min; ondansetron 0.15 mg/kg once in hospital; NG ORS. Puffy eyelids: over-hydration — stop ORS.",
        options: [
          { t: "ORS 750 mL over 4 hours in clinic (75 mL/kg), small sips if vomiting, then reassess", ok: true, why: "Oral rehydration works for some dehydration.", ref: "WHO; IMNCI 2024" },
          { t: "IV fluids for all", ok: false, harm: 10, pit: "fluid", why: "ORS works for some dehydration." },
          { t: "ORS 7,500 mL over 4 hours", ok: false, harm: 25, pit: "fluid", why: "That is tenfold the 750 mL volume." },
          { t: "Stop ORS if vomiting once", ok: false, harm: 10, pit: "fluid", why: "Give small amounts often." }
        ] },
      { type: "choose", tag: "Zinc", multi: true, q: "Every child — select all.", sec: "glance",
        teach: "Zinc 10 mg (under 6 months) or 20 mg daily for 10–14 days (Bhutan; WHO 2024 suggests 5 mg — flag). Keep breastfeeding and feeding. No antidiarrhoeals, no probiotics (WHO 2024).",
        options: [
          { t: "Zinc 20 mg daily for 10–14 days (10 mg under 6 months)", ok: true, why: "Zinc shortens the diarrhoeal illness.", ref: "STG §12.4.1; IMNCI 2024" },
          { t: "Continue breastfeeding and feeding", ok: true, why: "Starving worsens malnutrition.", ref: "ge-child chapter" },
          { t: "Teach when to return", ok: true, why: "Catches deterioration early.", ref: "IMNCI 2024" },
          { t: "Antidiarrhoeal syrup or loperamide", ok: false, harm: 20, pit: "drug", why: "Antidiarrhoeals are harmful in children." }
        ] },
      { type: "choose", tag: "Dysentery", q: "Blood in stool, 10 kg child.", sec: "glance",
        teach: "Ciprofloxacin 15 mg/kg BD × 3 days (150 mg for 10 kg); co-trimoxazole at PHC (resistance high — flag); review in 2 days; ceftriaxone 50–80 mg/kg if severe. Metronidazole only for proven amoebiasis.",
        options: [
          { t: "Ciprofloxacin 150 mg twice daily for 3 days (15 mg/kg) and review in 2 days", ok: true, why: "First line for bloody diarrhoea.", ref: "WHO 2024; IMNCI 2024" },
          { t: "Metronidazole for every bloody stool", ok: false, harm: 15, pit: "drug", why: "Only for proven amoebiasis." },
          { t: "Ciprofloxacin 1,500 mg twice daily", ok: false, harm: 25, pit: "drug", why: "That is tenfold the 150 mg dose." },
          { t: "No antibiotic for blood", ok: false, harm: 15, pit: "drug", why: "Dysentery needs an antibiotic." }
        ] },
      { type: "choose", tag: "Complications", q: "Bloody diarrhoea, now pale with little urine.", sec: "scenarios",
        teach: "HUS: urea, creatinine, FBC, film; refer for possible dialysis; avoid antimotility agents. Convulsion: check glucose and sodium. Distended silent abdomen: surgeon.",
        options: [
          { t: "Suspect HUS — urea, creatinine, FBC and film, and refer for possible dialysis", ok: true, why: "HUS causes kidney failure.", ref: "ge-child chapter" },
          { t: "More ORS and home", ok: false, harm: 20, pit: "fluid", why: "More ORS at home misses HUS." },
          { t: "Loperamide", ok: false, harm: 20, pit: "drug", why: "Antimotility worsens HUS." },
          { t: "Iron for pallor", ok: false, harm: 10, pit: "drug", why: "Misses haemolysis and AKI." }
        ] }
    ],
    debrief: `<ul><li>Plan A/B/C: <b>Plan C Ringer's 100 mL/kg</b> (30 then 70); Plan B ORS 75 mL/kg over 4 h; <b>never 5% dextrose</b>; SAM protocol for malnutrition.</li>
      <li><b>Zinc 10–20 mg × 10–14 days</b> (WHO 5 mg — flagged); keep feeding; no antidiarrhoeals.</li>
      <li>Blood: ciprofloxacin 15 mg/kg BD × 3 d; metronidazole only for proven amoeba.</li>
      <li>Pale, oliguric after bloody diarrhoea → HUS.</li></ul>`
  });

  /* ===================== 4. Febrile young infant ===================== */
  add({
    id: "hod-febinfant-under-22d-full-workup-lp-amp-gent-psbi", chapter: "febinfant-child", chapterTitle: "Fever in Young Infants (Under 3 Months)",
    title: "A febrile neonate sent home", teaser: "A 2-week-old with fever of 38.4 °C 'looked well' in your ED and was sent home on paracetamol; she returned with meningitis. Your audit also finds bag urine used for cultures, LPs never attempted, health centres not giving pre-referral antibiotics, and gentamicin doses calculated wrongly.", specialty: "Paediatrics / Neonatology / Leadership", hue: 330, level: 3, diff: 5, band: 7,
    badge: "Every Febrile Infant Worked Up", diagnosis: "Febrile young infant care failures",
    patient: "A paediatric emergency pathway", setting: "Regional referral hospital",
    vitals: { "Neonate sent home": "1 meningitis", "Bag urine culture": "routine", "LP attempted": "rarely", "Pre-referral antibiotics": "inconsistent" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Young infants can't localise infection and deteriorate fast." },
    objectives: [
      { t: "Risk by age", stages: [3, 4] },
      { t: "Antibiotics", stages: [5, 6] },
      { t: "Health centres", stages: [7] }
    ],
    pitfalls: [
      { id: "work", t: "Incomplete work-up or discharge." },
      { id: "abx", t: "Wrong antibiotics or doses." }
    ],
    intro: "<p><b>A febrile 2-week-old sent home</b> who returned with meningitis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The neonate", a: "<b>14 days old, 38.4 °C, 'looked well'; home on paracetamol.</b>", k: "key", min: 1, why: "Under 22 days: full work-up including LP; admit; IV antibiotics.", sec: "glance" },
        { t: "Urine", a: "<b>Bag urine for culture.</b>", k: "key", min: 1, why: "Catheter or SPA — bag urine contaminates.", sec: "pearls" }
      ] },
      { type: "exam", q: "ED check.", hint: "Each step takes about 1 minute.", items: [
        { t: "LP", a: "<b>Rarely attempted; antibiotics withheld if LP fails.</b>", k: "key", min: 1, why: "LP unsuccessful: treat with meningitic doses; retry later.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Bacterial infection", tier: 1, tat: 60, a: "<b>About 1 in 10 febrile infants — mostly UTI.</b>", k: "key", why: "Young infants can't localise infection.", sec: "glance" }
      ] },
      { type: "choose", tag: "Age", q: "Work-up by age.", sec: "glance",
        teach: "Under 22 days: full work-up including LP; admit; IV antibiotics. 22–60 days: urine, blood culture, markers; LP by markers (AAP). Ill-appearing at any age: full work-up + antibiotics now. Remote family: admit.",
        options: [
          { t: "Under 22 days: full work-up with LP, admission and IV antibiotics; 22–60 days: urine, culture and markers with LP guided by markers; any ill infant: full work-up now", ok: true, why: "This matches the work-up to age risk.", ref: "AAP 2021" },
          { t: "Well-looking neonates can go home", ok: false, harm: 25, pit: "work", why: "Sending neonates home missed meningitis." },
          { t: "Paracetamol and review tomorrow", ok: false, harm: 20, pit: "work", why: "Infection progresses fast." },
          { t: "Urine only for all ages", ok: false, harm: 15, pit: "work", why: "Misses bacteraemia and meningitis." }
        ] },
      { type: "choose", tag: "Urine", multi: true, q: "Work-up standards — select all.", sec: "pearls",
        teach: "Catheter or SPA urine, not bag. LP unsuccessful: treat with meningitic doses; retry later. Family hours away: admit for observation.",
        options: [
          { t: "Catheter or suprapubic urine for culture", ok: true, why: "Bag urine is easily contaminated.", ref: "febinfant-child chapter" },
          { t: "If LP fails, give meningitic doses and retry later", ok: true, why: "Never delay antibiotics for an LP.", ref: "febinfant-child chapter" },
          { t: "Admit infants whose families live hours away", ok: true, why: "Remote families can't return quickly.", ref: "febinfant-child chapter" },
          { t: "Bag urine for culture", ok: false, harm: 10, pit: "work", why: "Contaminated bag samples mislead." }
        ] },
      { type: "choose", tag: "Neonate", q: "A 3 kg, 14-day-old: antibiotics.", sec: "glance",
        teach: "≤28 days: ampicillin 50 mg/kg 8–12-hourly + gentamicin 5 mg/kg daily (cefotaxime for meningitis). 3 kg: ampicillin 150 mg, gentamicin 15 mg.",
        options: [
          { t: "Ampicillin 150 mg (50 mg/kg) plus gentamicin 15 mg daily (5 mg/kg)", ok: true, why: "Covers GBS, E. coli and Listeria.", ref: "febinfant-child chapter" },
          { t: "Gentamicin 150 mg", ok: false, harm: 25, pit: "abx", why: "That is tenfold the 15 mg dose." },
          { t: "Oral amoxicillin at home", ok: false, harm: 20, pit: "abx", why: "Neonates need admission and IV." },
          { t: "Ceftriaxone alone in a jaundiced neonate", ok: false, harm: 10, pit: "abx", why: "Use ampicillin plus gentamicin under 28 days." }
        ] },
      { type: "choose", tag: "Older infant", q: "A 6-week-old, 4.5 kg, febrile.", sec: "glance",
        teach: "Over 28 days: ceftriaxone 50–100 mg/kg daily. Oral cefixime 8 mg/kg/day for UTI step-down. Aciclovir 20 mg/kg 8-hourly if HSV suspected.",
        options: [
          { t: "Ceftriaxone 50–100 mg/kg daily (about 225–450 mg) after cultures", ok: true, why: "Ceftriaxone is first line over 28 days.", ref: "febinfant-child chapter" },
          { t: "Ceftriaxone 4,500 mg", ok: false, harm: 25, pit: "abx", why: "That is far above 100 mg/kg." },
          { t: "Antibiotics before any cultures always", ok: false, harm: 5, pit: "work", why: "Cultures first unless very ill." },
          { t: "No antibiotics if CRP normal in an ill infant", ok: false, harm: 20, pit: "abx", why: "Ill-appearing needs treatment now." }
        ] },
      { type: "choose", tag: "PSBI", q: "Health centres.", sec: "glance",
        teach: "WHO PSBI at health centres: fever 37.5 °C+ with danger signs — pre-referral IM gentamicin + ampicillin/amoxicillin and refer. Procalcitonin limited; CRP widely available.",
        options: [
          { t: "Any young infant with fever 37.5 °C or more and danger signs gets pre-referral IM gentamicin plus ampicillin and referral", ok: true, why: "This is the WHO PSBI approach.", ref: "WHO PSBI" },
          { t: "Refer without antibiotics", ok: false, harm: 15, pit: "abx", why: "Delays treatment on the journey." },
          { t: "Treat at the health centre with paracetamol", ok: false, harm: 20, pit: "work", why: "Febrile infants with danger signs need referral." },
          { t: "Wait for CRP before referring", ok: false, harm: 15, pit: "work", why: "Waiting for CRP delays referral." }
        ] }
    ],
    debrief: `<ul><li>Under 22 days: <b>full work-up with LP, admit, IV antibiotics</b>; 22–60 days: urine, culture, markers; any ill infant: everything now.</li>
      <li>Catheter/SPA urine; LP fails → meningitic doses.</li>
      <li>≤28 d: <b>ampicillin 50 mg/kg + gentamicin 5 mg/kg</b>; >28 d: ceftriaxone 50–100 mg/kg.</li>
      <li>Health centres: PSBI pre-referral gentamicin + ampicillin.</li></ul>`
  });

  /* ===================== 5. Nephrotic syndrome ===================== */
  add({
    id: "hod-nephrotic-pred-60-m2-4-plus-4-peritonitis-ceftriaxone", chapter: "nephrotic-child", chapterTitle: "Nephrotic Syndrome — Children",
    title: "Peritonitis on prednisolone", teaser: "A 5-year-old with nephrotic syndrome had fever and abdominal pain called 'gastritis' and died of peritonitis. Your paediatric clinic also gives 12-week steroid courses, aggressive furosemide to oedematous children with cold hands, no relapse plans for families far away, and a chickenpox contact on steroids went unprotected.", specialty: "Paediatrics / Nephrology / Leadership", hue: 10, level: 3, diff: 5, band: 7,
    badge: "Dipstick Every Morning", diagnosis: "Nephrotic syndrome care failures",
    patient: "A paediatric nephrotic clinic", setting: "Regional referral hospital",
    vitals: { "Peritonitis death": "1", "12-week courses": "routine", "Aggressive diuretics": "yes", "Relapse plans": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Infection, not the kidney, kills nephrotic children." },
    objectives: [
      { t: "Diagnose and refer", stages: [3, 4] },
      { t: "Steroids", stages: [5] },
      { t: "Complications and home care", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "comp", t: "Missing infection, hypovolaemia or clots." },
      { id: "ster", t: "Wrong steroid dose, length or plan." }
    ],
    intro: "<p><b>A peritonitis death</b> called gastritis in a child on prednisolone.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The death", a: "<b>Fever, abdominal pain; 'gastritis'; no antibiotics.</b>", k: "key", min: 1, why: "Abdominal pain with fever: treat as peritonitis with ceftriaxone.", sec: "pearls" },
        { t: "Diuretics", a: "<b>Furosemide in a child with cold hands, abdominal pain.</b>", k: "key", min: 1, why: "Aggressive diuretics cause hypovolaemia and thrombosis.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Home care", a: "<b>No dipstick diaries or relapse plans for remote families.</b>", k: "key", min: 1, why: "Home dipstick diary and written relapse plan.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Cause", tier: 1, tat: 60, a: "<b>Most children have minimal change disease — steroid responsive, often relapsing.</b>", k: "key", why: "Shapes treatment and referral.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Oedema in a 4-year-old.", sec: "glance",
        teach: "Oedema + urine protein 3+ (UPCR over 200 mg/mmol) + albumin under 25 g/L. Refer: under 1 or over 12 years, haematuria, high BP, low C3, AKI, steroid resistance.",
        options: [
          { t: "Oedema, urine protein 3+ (UPCR over 200) and albumin under 25 g/L; refer atypical features", ok: true, why: "Defines nephrotic syndrome and flags atypical cases.", ref: "IPNA 2023" },
          { t: "Albumin under 250 g/L", ok: false, harm: 15, pit: "ster", why: "That is tenfold the 25 g/L cut-off." },
          { t: "Treat haematuria and hypertension cases locally", ok: false, harm: 15, pit: "ster", why: "Atypical features need referral." },
          { t: "Oedema alone is enough", ok: false, harm: 10, pit: "ster", why: "Needs proteinuria and low albumin." }
        ] },
      { type: "choose", tag: "Refer", multi: true, q: "Refer if — select all.", sec: "glance",
        teach: "Under 1 or over 12, haematuria, high BP, low C3, AKI, steroid resistance (no remission after 4 weeks, confirm by 6).",
        options: [
          { t: "Age under 1 or over 12 years", ok: true, why: "Minimal change is unlikely at these ages.", ref: "IPNA 2023" },
          { t: "Haematuria, high BP, low C3 or AKI", ok: true, why: "Suggests other glomerular disease.", ref: "nephrotic-child chapter" },
          { t: "No remission after 4 weeks of steroids", ok: true, why: "That defines steroid resistance.", ref: "IPNA 2023" },
          { t: "Typical 4-year-old responding to steroids", ok: false, harm: 5, pit: "ster", why: "Can be managed with standard care." }
        ] },
      { type: "choose", tag: "Steroid", q: "Initial prednisolone for a child with BSA 0.8 m².", sec: "glance",
        teach: "Prednisolone 60 mg/m²/day (max 60) × 4 weeks, then 40 mg/m² alternate days × 4 weeks (KDIGO/IPNA 4 + 4). 0.8 m² = 48 mg daily, then 32 mg alternate days. Older 12-week courses not needed.",
        options: [
          { t: "Prednisolone 48 mg daily for 4 weeks, then 32 mg on alternate days for 4 weeks", ok: true, why: "Matches KDIGO/IPNA 4 + 4 weeks.", ref: "KDIGO 2021; IPNA 2023" },
          { t: "480 mg daily", ok: false, harm: 25, pit: "ster", why: "That is tenfold and above the 60 mg maximum." },
          { t: "12-week course routinely", ok: false, harm: 10, pit: "ster", why: "No added benefit; more side effects." },
          { t: "Stop when oedema settles", ok: false, harm: 15, pit: "ster", why: "Complete the full course." }
        ] },
      { type: "choose", tag: "Danger", q: "Fever and abdominal pain; cold hands.", sec: "pearls",
        teach: "Fever with abdominal pain: peritonitis — ceftriaxone 50–100 mg/kg. Assess circulation before diuretics (hypovolaemia, thrombosis); albumin 20% 0.5–1 g/kg for severe oedema.",
        options: [
          { t: "Treat as peritonitis with ceftriaxone 50–100 mg/kg, assess circulation and avoid aggressive diuretics", ok: true, why: "Infection and hypovolaemia kill.", ref: "nephrotic-child chapter" },
          { t: "Call it gastritis", ok: false, harm: 25, pit: "comp", why: "This label caused peritonitis deaths." },
          { t: "Furosemide for oedema now", ok: false, harm: 20, pit: "comp", why: "Worsens hypovolaemia and clots." },
          { t: "Stop steroids and observe", ok: false, harm: 15, pit: "comp", why: "Treat the infection; don't just observe." }
        ] },
      { type: "choose", tag: "Home", q: "Family far from hospital; chickenpox contact.", sec: "scenarios",
        teach: "Home dipstick diary, written relapse plan, prednisolone supply. Chickenpox contact on steroids: varicella immunoglobulin or aciclovir prophylaxis.",
        options: [
          { t: "Home dipstick diary, written relapse plan with prednisolone supply; varicella immunoglobulin or aciclovir after chickenpox contact", ok: true, why: "Early relapse treatment and infection prevention.", ref: "nephrotic-child chapter" },
          { t: "Return only when swollen", ok: false, harm: 10, pit: "ster", why: "Dipstick catches relapse earlier." },
          { t: "Ignore chickenpox contact", ok: false, harm: 20, pit: "comp", why: "Varicella can be severe on steroids." },
          { t: "Stop steroids after chickenpox exposure abruptly", ok: false, harm: 15, pit: "comp", why: "Use prophylaxis instead of stopping." }
        ] }
    ],
    debrief: `<ul><li>Oedema + protein 3+ + albumin &lt;25 g/L; refer atypical (age, haematuria, BP, C3, AKI, resistance).</li>
      <li><b>Prednisolone 60 mg/m²/day × 4 weeks, then 40 mg/m² AD × 4 weeks</b> (max 60).</li>
      <li>Fever + abdominal pain → <b>ceftriaxone</b>; assess circulation before diuretics.</li>
      <li>Dipstick diary, relapse plan; varicella prophylaxis.</li></ul>`
  });
})();
