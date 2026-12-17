/* Clinical Quest cases, set 44 (17 Dec 2026): district hospital cases (band 3) —
   IgA vasculitis, hyponatraemic seizure on IV fluids, convulsive status in a child,
   alcohol intoxication in the cold, strangulated femoral hernia.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. IgA vasculitis ===================== */
  add({
    id: "hsp-punakha", chapter: "hsp-child", chapterTitle: "IgA Vasculitis (Henoch–Schönlein Purpura)",
    title: "Purple spots on the legs", teaser: "A well-looking 6-year-old has a raised purple rash on both legs and buttocks after a cold, swollen ankles and tummy ache. Purpura in a well child is one thing — in a sick child, quite another.", specialty: "Paediatrics", hue: 290, level: 3, diff: 3, band: 3,
    badge: "Well Child, Palpable Purpura", diagnosis: "IgA vasculitis (Henoch–Schönlein purpura)",
    patient: "Girl, 6 years, 20 kg", setting: "District hospital, Punakha",
    vitals: { Temp: "37.2 °C", HR: "100", BP: "102/64" }, start: 55, target: 80,
    objectives: [
      { t: "Diagnose and exclude meningococcal sepsis", stages: [3] },
      { t: "Treat pain and gut symptoms", stages: [4] },
      { t: "Follow the kidneys and spot intussusception", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "miss-meningo", t: "Missing meningococcal sepsis." },
      { id: "nsaid-kidney", t: "NSAIDs with kidney involvement." },
      { id: "no-followup", t: "No urine and BP follow-up." }
    ],
    intro: "<p>A 6-year-old (20 kg) has a <b>raised purple rash on both legs and buttocks</b> a week after a cold, with <b>swollen ankles</b> and colicky tummy ache. She looks well.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Fever, drowsiness, spreading rash?", a: "<b>No fever; alert; rash stable.</b>", k: "key", why: "Sick febrile purpura = meningococcal sepsis.", sec: "glance" },
        { t: "Recent infection", a: "Cold last week.", k: "key", why: "Typical trigger.", sec: "overview" },
        { t: "Blood in stool, severe colic", a: "Mild colic; no blood.", k: "ok", why: "Intussusception risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Rash", a: "<b>Symmetric palpable purpura, legs and buttocks.</b>", k: "key", why: "Classic distribution.", sec: "glance" },
        { t: "Joints", a: "Swollen tender ankles.", k: "key", why: "Arthritis in 75%.", sec: "presentation" },
        { t: "Abdomen", a: "Soft; no mass.", k: "ok", why: "Intussusception.", sec: "presentation" },
        { t: "BP", a: "102/64.", k: "ok", why: "Kidney follow-up.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC (platelets)", tier: 2, tat: 60, a: "<b>Platelets normal.</b>", k: "key", why: "Purpura with normal platelets = vasculitis.", sec: "glance" },
        { t: "Urine dipstick", tier: 1, tat: 5, a: "<b>Blood 1+, protein trace.</b>", k: "key", why: "Nephritis in 30–50%.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Well child, palpable purpura on legs and buttocks, normal platelets, arthritis.", sec: "glance",
        teach: "IgA vasculitis: commonest childhood vasculitis; symmetric palpable purpura (legs, buttocks), normal platelets, arthritis, colic, nephritis; after URTI, age 4–6. A sick febrile child with purpura has meningococcal sepsis until proven otherwise.",
        options: [
          { t: "IgA vasculitis (HSP)", ok: true, why: "Well child, typical rash, normal platelets.", ref: "Bhutan STG 12.6" },
          { t: "ITP", ok: false, why: "Platelets are normal; purpura is palpable." },
          { t: "Meningococcal sepsis", ok: false, harm: 10, why: "She is afebrile and well — but stay alert." },
          { t: "Leukaemia", ok: false, why: "Normal blood count and well child." }
        ] },
      { type: "choose", tag: "Treat", q: "Management of rash, ankles and mild colic?", sec: "manage", heal: 15,
        teach: "Rest, hydration, analgesia: paracetamol 15 mg/kg (avoid NSAIDs if kidney involved — she has haematuria). Prednisolone 1 mg/kg/day for 1–2 weeks (STG) for severe abdominal or joint pain.",
        options: [
          { t: "Rest, fluids, paracetamol 300 mg (15 mg/kg); avoid ibuprofen as urine shows blood", ok: true, why: "Analgesia without kidney risk.", ref: "Bhutan STG 12.6; chapter" },
          { t: "Ibuprofen regularly", ok: false, harm: 15, pit: "nsaid-kidney", why: "Avoid NSAIDs with kidney involvement." },
          { t: "Paracetamol 3,000 mg", ok: false, harm: 30, why: "A tenfold error — 15 mg/kg is 300 mg." },
          { t: "IV antibiotics", ok: false, harm: 10, why: "Not an infection in a well child." }
        ] },
      { type: "choose", tag: "Follow-up", q: "How long to follow her kidneys?", sec: "manage",
        teach: "Urine dipstick and BP for 6 months; refer nephritis (heavy proteinuria, hypertension, rising creatinine) to paediatric nephrology.",
        options: [
          { t: "Urine dipstick and BP for 6 months; refer if proteinuria, hypertension or rising creatinine", ok: true, why: "Nephritis can appear late.", ref: "Bhutan STG 12.6" },
          { t: "No follow-up once rash goes", ok: false, harm: 20, pit: "no-followup", why: "Kidney disease can appear later." },
          { t: "Biopsy now", ok: false, harm: 10, why: "Only for significant nephritis." },
          { t: "One urine test at a year", ok: false, harm: 10, pit: "no-followup", why: "Monitor urine and BP over 6 months." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does one disease hit skin, joints, gut and kidneys?", sec: "patho",
        teach: "Abnormal IgA1 immune complexes deposit in small vessels of skin, gut, joints and glomeruli.",
        options: [
          { t: "IgA immune complexes lodge in small vessels in all these organs", ok: true, why: "Explains the multi-system picture.", ref: "Chapter" },
          { t: "Bacteria spread through the blood", ok: false, why: "It's immune-complex vasculitis." },
          { t: "Low platelets", ok: false, why: "Platelets are normal, so not ITP." },
          { t: "Allergy to food", ok: false, why: "IgA vasculitis mechanism." }
        ] },
      { type: "choose", tag: "Gut", scene: "<p><b>Day 3</b>: severe colic, red-currant stool, mass in the right abdomen.</p>", q: "What now?", sec: "glance",
        teach: "Severe colic, red-currant stool, mass: intussusception — ultrasound, surgery. Severe gut pain alone: prednisolone 1 mg/kg/day.",
        options: [
          { t: "Suspect intussusception: NPO, IV fluids, ultrasound and urgent surgical referral", ok: true, why: "A known HSP complication.", ref: "Chapter" },
          { t: "Prednisolone and observe", ok: false, harm: 25, why: "A mass and red-currant stool need ultrasound now." },
          { t: "Laxative", ok: false, harm: 25, why: "Dangerous in obstruction." },
          { t: "Reassure — part of HSP", ok: false, harm: 25, why: "Intussusception must be excluded." }
        ] }
    ],
    debrief: `<ul><li><b>IgA vasculitis:</b> well child, palpable purpura on legs/buttocks, normal platelets, arthritis, colic, nephritis.</li>
      <li><b>Sick febrile child with purpura</b> = meningococcal sepsis until proven otherwise.</li>
      <li><b>Treat:</b> analgesia (no NSAID if kidney involved); prednisolone 1 mg/kg/day 1–2 weeks for severe pain.</li>
      <li><b>Urine and BP for 6 months;</b> watch for intussusception.</li></ul>`
  });

  /* ===================== 2. Hyponatraemic seizure ===================== */
  add({
    id: "hyponatraemia-child-ivf", chapter: "hyponatraemia-child", chapterTitle: "Low sodium in children",
    title: "Seizure on the drip", teaser: "A 4-year-old with pneumonia has been on a dextrose drip for two days. Now he's vomiting, drowsy — and seizing. The bag tells the story.", specialty: "Paediatrics", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Isotonic, Always", diagnosis: "Acute hyponatraemia from hypotonic IV fluid with raised ADH",
    patient: "Boy, 4 years, 16 kg", setting: "District hospital",
    vitals: { HR: "130", RR: "32", SpO2: "94%", Temp: "38.0 °C" }, start: 45, target: 38,
    objectives: [
      { t: "Find the cause of the seizure", stages: [3] },
      { t: "Treat the seizure and low sodium", stages: [4] },
      { t: "Prescribe safe fluids", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "hypotonic", t: "Continuing hypotonic fluids." },
      { id: "dose-error", t: "Dose errors." },
      { id: "fast-correct", t: "Correcting chronic low sodium too fast." }
    ],
    intro: "<p>A 4-year-old (16 kg) with <b>pneumonia</b> has been on <b>0.18% saline with dextrose</b> at full maintenance for 2 days. He is vomiting, drowsy, and now has a generalised seizure.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Fluid type and volume", a: "<b>0.18% saline/4% dextrose at full maintenance.</b>", k: "key", why: "Hypotonic fluid with ADH excess.", sec: "glance" },
        { t: "Headache, vomiting before seizure", a: "Yes, since this morning.", k: "key", why: "Hyponatraemic encephalopathy.", sec: "glance" },
        { t: "Urine output", a: "Low, concentrated.", k: "ok", why: "ADH effect.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Seizure", a: "<b>Generalised tonic-clonic, 4 minutes so far.</b>", k: "key", why: "Severe symptoms.", sec: "glance" },
        { t: "Neck, fontanelle", a: "No neck stiffness.", k: "ok", why: "Meningitis.", sec: "glance" },
        { t: "Weight", a: "Up 0.6 kg since admission.", k: "ok", why: "Water retention.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sodium", tier: 2, tat: 20, a: "<b>Na 121 mmol/L (138 on admission).</b>", k: "key", why: "Acute hyponatraemia.", sec: "glance" },
        { t: "Glucose", tier: 1, tat: 2, a: "6.4 mmol/L.", k: "key", why: "Exclude hypoglycaemia.", sec: "glance" }
      ] },
      { type: "choose", tag: "Cause", q: "Why did his sodium fall from 138 to 121?", sec: "glance",
        teach: "Excess ADH (pneumonia, meningitis, post-op, pain) + hypotonic IV fluid → water retention → hyponatraemia. 0.18% saline should not be used for maintenance in children.",
        options: [
          { t: "Hypotonic fluid at full maintenance with ADH raised by pneumonia", ok: true, why: "Classic iatrogenic hyponatraemia.", ref: "NICE NG29; chapter" },
          { t: "Salt-losing kidneys", ok: false, why: "The fluid and ADH explain it." },
          { t: "Epilepsy", ok: false, harm: 15, why: "Sodium 121 explains the seizure." },
          { t: "Dehydration", ok: false, why: "He has gained weight, not lost it." }
        ] },
      { type: "choose", tag: "Treat", q: "Seizing with Na 121, 16 kg. What now?", sec: "manage", heal: 15,
        teach: "Severe symptoms: 3% saline 2 mL/kg (16 kg → 32 mL) for seizures (expert); stop hypotonic fluid; benzodiazepine per seizure protocol; recheck sodium.",
        options: [
          { t: "Stop the hypotonic fluid, give 32 mL of 3% saline (2 mL/kg), benzodiazepine per seizure protocol, recheck sodium", ok: true, why: "Raising sodium a little stops the seizure.", ref: "Chapter; NICE NG29" },
          { t: "320 mL of 3% saline", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 2 mL/kg is 32 mL." },
          { t: "Increase the 0.18% saline drip", ok: false, harm: 30, pit: "hypotonic", why: "More water lowers sodium further." },
          { t: "Phenytoin alone", ok: false, harm: 20, why: "The sodium must be corrected." }
        ] },
      { type: "choose", tag: "Fluids", q: "After the seizure stops, what maintenance fluid?", sec: "manage",
        teach: "Isotonic (0.9% saline ± 5% glucose); restrict to 50–80% maintenance when ADH likely raised; daily sodium (NICE NG29).",
        options: [
          { t: "0.9% saline with 5% glucose at 50–80% of maintenance; daily sodium", ok: true, why: "Isotonic, restricted fluid prevents recurrence.", ref: "NICE NG29" },
          { t: "Back to 0.18% saline", ok: false, harm: 25, pit: "hypotonic", why: "Hypotonic fluids caused this." },
          { t: "Full maintenance plus extra", ok: false, harm: 20, why: "ADH is high — restrict the volume." },
          { t: "Plain 5% dextrose", ok: false, harm: 25, pit: "hypotonic", why: "Free water worsens hyponatraemia." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does low sodium cause seizures?", sec: "patho",
        teach: "Low plasma sodium → water moves into brain cells → cerebral oedema → headache, vomiting, seizures, coma, apnoea.",
        options: [
          { t: "Water moves into brain cells, causing cerebral oedema", ok: true, why: "Explains urgency with symptoms.", ref: "NICE; chapter" },
          { t: "Sodium is toxic to neurons", ok: false, why: "Low sodium causes swelling." },
          { t: "Fever only", ok: false, why: "Sodium 121 is the driver." },
          { t: "Low glucose", ok: false, why: "His glucose is normal here." }
        ] },
      { type: "choose", tag: "Chronic", scene: "<p><b>Another child</b> with chronic diarrhoea has Na 118 developed over a week; alert, no seizure.</p>", q: "How fast to correct?", sec: "manage",
        teach: "Chronic hyponatraemia: correct ≤ 8–10 mmol/L in 24 h (expert) to avoid osmotic demyelination; isotonic fluids, treat losses.",
        options: [
          { t: "Slowly — no more than 8–10 mmol/L in 24 hours", ok: true, why: "Rapid correction can damage the brain.", ref: "Chapter" },
          { t: "Normalise within 6 hours", ok: false, harm: 25, pit: "fast-correct", why: "Too fast for chronic low sodium." },
          { t: "3% saline boluses repeatedly", ok: false, harm: 25, pit: "fast-correct", why: "Only for severe symptoms." },
          { t: "Ignore it", ok: false, harm: 20, why: "A sodium of 118 needs treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Never 0.18% saline</b> for maintenance; use isotonic (0.9% ± 5% glucose).</li>
      <li><b>ADH high</b> (pneumonia, meningitis, post-op, pain) → restrict to 50–80% maintenance.</li>
      <li><b>Seizure with low Na:</b> 3% saline 2 mL/kg; stop hypotonic fluid.</li>
      <li><b>Chronic:</b> correct ≤ 8–10 mmol/L per 24 h; check Na daily.</li></ul>`
  });

  /* ===================== 3. Convulsive status in a child ===================== */
  add({
    id: "status-child-district", chapter: "epilepsy-child", chapterTitle: "Seizures, Epilepsy & Febrile Seizures — Children & Neonates",
    title: "Still fitting at twenty minutes", teaser: "A 3-year-old has been seizing since before arrival. You've given one dose of diazepam. The clock decides each next step — and every dose depends on 14 kg.", specialty: "Paediatrics", hue: 260, level: 3, diff: 3, band: 3,
    badge: "Time It, Dose It", diagnosis: "Convulsive status epilepticus",
    patient: "Boy, 3 years, 14 kg", setting: "District hospital",
    vitals: { HR: "150", SpO2: "90%", Temp: "38.9 °C", Glucose: "5.2 mmol/L" }, start: 40, target: 21,
    objectives: [
      { t: "Airway, glucose, first benzodiazepine", stages: [3] },
      { t: "Second line at 20 minutes", stages: [4, 5] },
      { t: "Treat the cause and know neonatal rules", stages: [7] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dose errors." },
      { id: "third-benzo", t: "More than two benzodiazepine doses." },
      { id: "delay-abx", t: "Delaying antibiotics for possible meningitis." }
    ],
    intro: "<p>A 3-year-old (14 kg) with fever has been <b>seizing for 10 minutes</b> before arrival. A nurse gave rectal diazepam 7 mg on arrival 5 minutes ago; he is still seizing.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Seizure start time", a: "<b>15 minutes ago in total.</b>", k: "key", why: "Time drives the protocol.", sec: "manage" },
        { t: "Drugs given", a: "<b>Rectal diazepam 7 mg (0.5 mg/kg) 5 minutes ago.</b>", k: "key", why: "Count benzodiazepine doses.", sec: "manage" },
        { t: "Illness, rash, known epilepsy", a: "Fever 2 days; no rash; no epilepsy.", k: "ok", why: "Cause.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway, SpO₂", a: "<b>Secretions; SpO₂ 90%.</b>", k: "key", why: "Suction and oxygen to > 92%.", sec: "manage" },
        { t: "Neck, fontanelle, rash", a: "Unable to assess neck; no rash.", k: "key", why: "Meningitis.", sec: "glance" },
        { t: "Ears, chest", a: "Red eardrum.", k: "ok", why: "Fever source.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>5.2 mmol/L.</b>", k: "key", why: "Treat < 3 mmol/L.", sec: "manage" },
        { t: "Malaria test, blood culture", tier: 2, tat: 30, a: "RDT negative; culture taken.", k: "ok", why: "Treat the cause.", sec: "manage" }
      ] },
      { type: "choose", tag: "Now", q: "Still seizing 5 minutes after the first diazepam. Next?", sec: "manage",
        teach: "Recovery position, suction, oxygen SpO₂ > 92%; glucose; at 5 min diazepam 0.5 mg/kg PR or 0.3 mg/kg IV (max 10 mg) or midazolam 0.3 mg/kg buccal; repeat once after 5–10 min.",
        options: [
          { t: "Suction, oxygen, second benzodiazepine: diazepam 4.2 mg IV (0.3 mg/kg) or midazolam 4.2 mg buccal", ok: true, why: "One repeat dose is allowed.", ref: "Bhutan STG §12.1.1" },
          { t: "Diazepam 42 mg IV", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 0.3 mg/kg is 4.2 mg." },
          { t: "Wait another 15 minutes", ok: false, harm: 20, why: "Longer seizures harder to stop." },
          { t: "Something between the teeth", ok: false, harm: 15, why: "Never put anything in the mouth." }
        ] },
      { type: "choose", tag: "20 min", q: "Two benzodiazepines given; still seizing at 20 minutes.", sec: "manage", heal: 15,
        teach: "Second line: levetiracetam 40 mg/kg IV (max 3 g) over 5 min (14 kg → 560 mg), or phenytoin 20 mg/kg (280 mg) over at least 20 min with ECG. Not a third benzodiazepine.",
        options: [
          { t: "Levetiracetam 560 mg IV over 5 minutes (or phenytoin 280 mg over 20 minutes with ECG)", ok: true, why: "Second-line after two benzodiazepines.", ref: "Chapter; ESETT" },
          { t: "Third dose of diazepam", ok: false, harm: 20, pit: "third-benzo", why: "Respiratory depression; move to second line." },
          { t: "Phenytoin 2,800 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 20 mg/kg is 280 mg." },
          { t: "Phenytoin as a fast push", ok: false, harm: 25, why: "Give over at least 20 minutes with ECG." }
        ] },
      { type: "choose", tag: "40 min", q: "Still seizing at 40 minutes after levetiracetam.", sec: "manage",
        teach: "40 minutes: the other second-line drug or phenobarbital 20 mg/kg; call PICU/anaesthesia; RSI if still seizing.",
        options: [
          { t: "Phenytoin (or phenobarbital 20 mg/kg), call anaesthesia/PICU, prepare intubation", ok: true, why: "Refractory status needs escalation.", ref: "Chapter" },
          { t: "Repeat levetiracetam and wait", ok: false, harm: 20, why: "Move to the other second-line agent." },
          { t: "More diazepam", ok: false, harm: 20, pit: "third-benzo", why: "No more benzodiazepine after two doses." },
          { t: "Transfer without airway plan", ok: false, harm: 20, why: "Secure the airway and care first." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do seizures get harder to stop the longer they last?", sec: "patho",
        teach: "Prolonged seizures: GABA receptors internalise (benzodiazepines lose effect) and excitatory receptors increase — so treat early and escalate on time.",
        options: [
          { t: "GABA receptors are lost from the cell surface, so benzodiazepines work less", ok: true, why: "Explains timed escalation.", ref: "Chapter" },
          { t: "The brain runs out of glucose", ok: false, why: "Receptor changes explain resistance." },
          { t: "Fever rises", ok: false, why: "Receptor changes are key." },
          { t: "They don't", ok: false, harm: 10, why: "Resistance increases with time." }
        ] },
      { type: "choose", tag: "Cause", q: "Fever with status at 3 years. What else must you give?", sec: "manage",
        teach: "Treat the cause: antibiotics if meningitis possible (do not delay for LP), antimalarials, calcium or magnesium, pyridoxine for isoniazid poisoning.",
        options: [
          { t: "IV ceftriaxone for possible meningitis without waiting for LP", ok: true, why: "Status with fever may be meningitis.", ref: "Chapter" },
          { t: "LP now during the seizure", ok: false, harm: 20, pit: "delay-abx", why: "LP unsafe; don't delay antibiotics." },
          { t: "Antibiotics only if CSF positive", ok: false, harm: 25, pit: "delay-abx", why: "Delay kills in meningitis." },
          { t: "Paracetamol only", ok: false, harm: 20, pit: "delay-abx", why: "Treat possible meningitis." }
        ] }
    ],
    debrief: `<ul><li><b>Time it;</b> airway, O₂ &gt; 92%, glucose.</li>
      <li><b>5 min:</b> diazepam 0.5 mg/kg PR or 0.3 mg/kg IV (max 10 mg), or buccal midazolam 0.3 mg/kg; repeat once.</li>
      <li><b>20 min:</b> levetiracetam 40 mg/kg over 5 min or phenytoin 20 mg/kg over 20 min — no third benzodiazepine.</li>
      <li><b>40 min:</b> other agent or phenobarbital 20 mg/kg; PICU/RSI.</li>
      <li><b>Treat the cause:</b> antibiotics without waiting for LP.</li></ul>`
  });

  /* ===================== 4. Alcohol intoxication ===================== */
  add({
    id: "ara-roadside-cold", chapter: "alcohol-intoxication", chapterTitle: "Acute alcohol intoxication",
    title: "Found by the road in winter", teaser: "Police bring a man found by the road after a night of ara. He smells of alcohol and won't wake properly. 'Just drunk' is the most dangerous diagnosis in the department.", specialty: "Emergency", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Not Just Drunk", diagnosis: "Alcohol intoxication with hypoglycaemia and hypothermia",
    patient: "Man, 45 years", setting: "District hospital",
    vitals: { Temp: "34.6 °C", Pulse: "58", BP: "100/62", GCS: "9" }, start: 45, target: 22,
    objectives: [
      { t: "Protect airway and check glucose", stages: [3] },
      { t: "Thiamine, glucose, warming", stages: [4] },
      { t: "Don't miss head injury or methanol", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "just-drunk", t: "Attributing reduced consciousness to alcohol alone." },
      { id: "no-thiamine", t: "Glucose without thiamine in a heavy drinker." },
      { id: "back-lying", t: "Leaving him on his back." }
    ],
    intro: "<p>Police bring a 45-year-old <b>found by the road at dawn</b> after a night drinking ara. It's winter. He smells of alcohol; GCS 9.</p>",
    stages: [
      { type: "history", q: "Ask police/family.", items: [
        { t: "What and how much", a: "<b>Home ara; heavy daily drinker.</b>", k: "key", why: "Thiamine need; hypoglycaemia.", sec: "glance" },
        { t: "Fall or head injury?", a: "<b>Found near a slope.</b>", k: "key", why: "Head injury hides behind alcohol.", sec: "glance" },
        { t: "Visual complaints, unknown spirit?", a: "Usual ara.", k: "ok", why: "Methanol.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway", a: "<b>Snoring; vomit in mouth.</b>", k: "key", why: "Lying on his back risks aspiration.", sec: "manage" },
        { t: "Head and scalp", a: "<b>Boggy swelling behind the right ear.</b>", k: "key", why: "Possible head injury.", sec: "glance" },
        { t: "Pupils", a: "Equal, reactive.", k: "ok", why: "Neuro baseline.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>2.4 mmol/L.</b>", k: "key", why: "Hypoglycaemia.", sec: "glance" },
        { t: "Core temperature", tier: 1, tat: 2, a: "<b>34.6 °C.</b>", k: "key", why: "Hypothermia.", sec: "glance" }
      ] },
      { type: "choose", tag: "Airway", q: "Snoring, vomit in the mouth, GCS 9. First?", sec: "manage",
        teach: "Lateral position; airway; intubate for apnoea. Recovery position protects from aspiration.",
        options: [
          { t: "Suction and turn him on his side (spinal care given the fall), oxygen", ok: true, why: "Protects the airway from vomit.", ref: "Merck" },
          { t: "Leave him on his back to sleep it off", ok: false, harm: 25, pit: "back-lying", why: "Lying on his back risks aspiration." },
          { t: "Make him vomit more", ok: false, harm: 20, why: "Induced vomiting risks aspiration." },
          { t: "Cold shower to wake him", ok: false, harm: 20, why: "He's already hypothermic." }
        ] },
      { type: "choose", tag: "Glucose", q: "Glucose 2.4, temperature 34.6. Next?", sec: "manage", heal: 15,
        teach: "Dextrose for hypoglycaemia; thiamine promptly (before/with glucose in heavy drinkers); IV fluids; warming.",
        options: [
          { t: "IV thiamine with IV dextrose, warm fluids and active warming", ok: true, why: "Corrects hypoglycaemia and protects against Wernicke's.", ref: "Merck" },
          { t: "Dextrose without thiamine", ok: false, harm: 15, pit: "no-thiamine", why: "Give thiamine in heavy drinkers." },
          { t: "Coffee", ok: false, harm: 15, why: "Doesn't treat hypoglycaemia." },
          { t: "Wait until he sobers", ok: false, harm: 25, pit: "just-drunk", why: "Hypoglycaemia damages the brain." }
        ] },
      { type: "choose", tag: "Head", q: "Scalp swelling after a fall; GCS stays 9 after glucose.", sec: "glance",
        teach: "Don't attribute reduced consciousness after injury to alcohol; CT if doubt.",
        options: [
          { t: "CT head — don't blame alcohol for reduced consciousness after a fall", ok: true, why: "Subdural haematoma hides behind intoxication.", ref: "Merck; chapter" },
          { t: "He's just drunk — recheck tomorrow", ok: false, harm: 30, pit: "just-drunk", why: "Head injury can be fatal." },
          { t: "Discharge to police", ok: false, harm: 30, pit: "just-drunk", why: "Discharge is unsafe with GCS 9." },
          { t: "Sedate him", ok: false, harm: 25, why: "Sedation masks deterioration." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do heavy drinkers become hypoglycaemic?", sec: "patho",
        teach: "Alcohol suppresses liver gluconeogenesis; poor nutrition depletes glycogen; cold increases use.",
        options: [
          { t: "Alcohol blocks the liver from making glucose, and glycogen stores are low", ok: true, why: "Explains checking glucose in every drunk patient.", ref: "Merck" },
          { t: "Alcohol is pure sugar", ok: false, why: "It suppresses glucose production." },
          { t: "Insulin excess", ok: false, why: "It's suppression of liver output." },
          { t: "Cold alone", ok: false, why: "Liver suppression is main." }
        ] },
      { type: "choose", tag: "Methanol", scene: "<p><b>Two villagers</b> who drank an unknown 'spirit' have blurred vision and deep, fast breathing.</p>", q: "Think of?", sec: "glance",
        teach: "Unknown spirit with visual loss or deep breathing suggests methanol (see poisoning).",
        options: [
          { t: "Methanol poisoning — urgent referral, look for others who drank it", ok: true, why: "Visual loss and acidosis are classic.", ref: "Chapter" },
          { t: "Ordinary hangover", ok: false, harm: 25, why: "Visual loss isn't a hangover." },
          { t: "Send home with fluids", ok: false, harm: 30, why: "Methanol blinds and kills." },
          { t: "Antacids", ok: false, harm: 20, why: "Antacids miss methanol poisoning." }
        ] }
    ],
    debrief: `<ul><li><b>Recovery position,</b> airway; intubate for apnoea.</li>
      <li><b>Glucose</b> in every intoxicated patient; <b>thiamine</b> with glucose in heavy drinkers.</li>
      <li><b>Warm</b> — winter roadside means hypothermia.</li>
      <li><b>Never blame alcohol</b> for low GCS after a fall — CT.</li>
      <li><b>Unknown spirit + visual loss/deep breathing</b> = methanol.</li></ul>`
  });

  /* ===================== 5. Strangulated femoral hernia ===================== */
  add({
    id: "femoral-hernia-trashigang", chapter: "hernia-adult", chapterTitle: "Inguinal & Other Hernias",
    title: "A small tender lump", teaser: "A 70-year-old woman has vomited all day with a swollen belly. She has a small, tender lump below the groin crease that she never mentioned. Look for it — every time.", specialty: "Surgery", hue: 25, level: 3, diff: 3, band: 3,
    badge: "Check the Groins", diagnosis: "Strangulated femoral hernia with small bowel obstruction",
    patient: "Woman, 70 years, 50 kg", setting: "District hospital, Trashigang",
    vitals: { Pulse: "112", BP: "108/70", Temp: "37.9 °C", RR: "22" }, start: 45, target: 80,
    objectives: [
      { t: "Find the cause of obstruction", stages: [3] },
      { t: "Resuscitate and operate", stages: [4] },
      { t: "Know hernia types and the infant rule", stages: [6] }
    ],
    pitfalls: [
      { id: "miss-groin", t: "Not examining the groins." },
      { id: "force-reduce", t: "Forcing reduction of a strangulated hernia." },
      { id: "delay-repair", t: "Delaying repair of femoral or infant hernias." }
    ],
    intro: "<p>A 70-year-old woman (50 kg) has had <b>vomiting and abdominal distension for a day</b>. She has no previous surgery.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Lumps in the groin?", a: "<b>A small lump she 'didn't think mattered'.</b>", k: "key", why: "Hernia is a common cause of obstruction.", sec: "glance" },
        { t: "Stool, flatus", a: "None since yesterday.", k: "key", why: "Complete obstruction.", sec: "glance" },
        { t: "Pain type", a: "Constant in the lump, colicky abdomen.", k: "ok", why: "Strangulation.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Groins", a: "<b>Small, tense, tender lump below and lateral to the pubic tubercle.</b>", k: "key", why: "Femoral hernia.", sec: "overview" },
        { t: "Abdomen", a: "Distended, tympanitic, no peritonism.", k: "key", why: "Obstruction.", sec: "glance" },
        { t: "Skin over lump", a: "Red.", k: "ok", why: "Strangulation.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Abdominal X-ray", tier: 2, tat: 30, a: "<b>Dilated small bowel loops.</b>", k: "key", why: "Small bowel obstruction.", sec: "glance" },
        { t: "Electrolytes, lactate", tier: 2, tat: 60, a: "K 3.2; lactate 3.1.", k: "key", why: "Strangulation.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Obstruction, no previous surgery, tense tender lump below the inguinal ligament.", sec: "overview",
        teach: "Femoral hernia: below/lateral to the pubic tubercle; women; strangulates. Strangulation risk highest in femoral hernias in women and inguinal hernias in infants.",
        options: [
          { t: "Strangulated femoral hernia causing small bowel obstruction", ok: true, why: "Site, tenderness and obstruction.", ref: "Chapter" },
          { t: "Lymph node", ok: false, harm: 20, pit: "miss-groin", why: "With obstruction, assume hernia." },
          { t: "Gastroenteritis", ok: false, harm: 25, pit: "miss-groin", why: "No flatus and a groin lump." },
          { t: "Inguinal hernia, reducible", ok: false, why: "Below the ligament, tense, tender." }
        ] },
      { type: "choose", tag: "Act", q: "Management (50 kg)?", sec: "manage", heal: 15,
        teach: "Strangulated: NPO, NG, IV fluids, analgesia, antibiotics (ceftriaxone 2 g + metronidazole), emergency repair ± bowel resection. Don't forcefully reduce a strangulated hernia.",
        options: [
          { t: "NPO, NG tube, IV fluids, potassium, analgesia, ceftriaxone + metronidazole, emergency surgery", ok: true, why: "Dead bowel must be repaired or resected.", ref: "Chapter" },
          { t: "Push the lump back hard", ok: false, harm: 25, pit: "force-reduce", why: "May reduce dead bowel into the abdomen." },
          { t: "Elective repair next month", ok: false, harm: 30, pit: "delay-repair", why: "Strangulation is an emergency." },
          { t: "Laxatives", ok: false, harm: 25, why: "Dangerous in obstruction." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do femoral hernias strangulate so often?", sec: "patho",
        teach: "The femoral canal has a narrow, rigid neck (ligaments and bone), trapping bowel and cutting its blood supply.",
        options: [
          { t: "The narrow, rigid femoral canal traps bowel and cuts off its blood supply", ok: true, why: "So femoral hernias are repaired early.", ref: "Chapter" },
          { t: "They are larger", ok: false, why: "Narrow necks strangulate." },
          { t: "Infection", ok: false, why: "It's mechanical trapping of bowel." },
          { t: "Women have weaker bowel", ok: false, why: "The canal anatomy explains it." }
        ] },
      { type: "choose", tag: "Types", scene: "<p><b>A 3-month-old preterm boy</b> has an intermittent groin swelling that reduces easily.</p>", q: "Plan?", sec: "manage",
        teach: "Child: herniotomy soon after diagnosis; preterm infants have very high incarceration risk — repair before discharge or soon after (JDWNRH/regional). Adult men with minimal symptoms: watchful waiting is OK.",
        options: [
          { t: "Refer for herniotomy soon — infants have high incarceration risk", ok: true, why: "Early repair prevents strangulation.", ref: "Chapter" },
          { t: "Wait until age 5", ok: false, harm: 20, pit: "delay-repair", why: "That's for umbilical, not inguinal." },
          { t: "Truss", ok: false, harm: 15, why: "A truss is not used for infants." },
          { t: "Observe only", ok: false, harm: 20, pit: "delay-repair", why: "Incarceration risk is high." }
        ] }
    ],
    debrief: `<ul><li><b>Always examine the groins</b> in bowel obstruction.</li>
      <li><b>Femoral hernia:</b> below/lateral to pubic tubercle; women; strangulates — repair early.</li>
      <li><b>Strangulated:</b> NPO, NG, fluids, antibiotics, emergency repair; no forced reduction.</li>
      <li><b>Infants</b> (especially preterm): herniotomy soon.</li></ul>`
  });
})();
