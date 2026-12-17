/* Clinical Quest cases, set 58 (17 Dec 2026, session f75a768b): District MO paediatric cases (band 3) —
   paediatric arrest and post-ROSC care, SJS in a child, hydrocephalus and shunt failure, neonatal TB, newborn local infections.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Paediatric arrest after drowning ===================== */
  add({
    id: "arrest-toddler-channel", chapter: "postarrest-child", chapterTitle: "Cardiac Arrest, Choking & Post-Arrest Care — Children",
    title: "Pulled from the irrigation channel", teaser: "A 2-year-old is carried in, limp and not breathing, after falling into a paddy irrigation channel. His heart rate is 40. In children the heart stops because the lungs stopped first.", specialty: "Emergency", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Breaths Before Everything", diagnosis: "Hypoxic bradycardic arrest after drowning",
    patient: "Boy, 2 years, 12 kg", setting: "District hospital emergency, Punakha",
    vitals: { HR: "40", RR: "0", SpO2: "unrecordable", Temp: "35.2 °C" }, start: 25, target: 145,
    objectives: [
      { t: "Start with rescue breaths and treat HR < 60 as arrest", stages: [3] },
      { t: "CPR ratio and adrenaline by weight", stages: [4] },
      { t: "Post-ROSC targets", stages: [6] }
    ],
    pitfalls: [
      { id: "compress-first", t: "Compressions without breaths." },
      { id: "dose-error", t: "Adrenaline dose errors." },
      { id: "hyperoxia", t: "Chasing 100% oxygen after ROSC." }
    ],
    intro: "<p>A 2-year-old (12 kg) was pulled from a <b>paddy irrigation channel</b> after a few minutes. He is <b>limp and not breathing</b>; a brachial pulse is felt at about <b>40/min</b>.</p>",
    stages: [
      { type: "history", q: "Ask (while starting).", items: [
        { t: "Time under water", a: "<b>About 3–4 minutes.</b>", k: "key", why: "Hypoxic mechanism.", sec: "patho" },
        { t: "Fall or dive injury", a: "Slipped in; no fall from height.", k: "ok", why: "Spinal precautions only if injury likely.", sec: "manage" }
      ] },
      { type: "exam", q: "Assess.", items: [
        { t: "Breathing", a: "<b>None.</b>", k: "key", why: "Respiratory arrest.", sec: "glance" },
        { t: "Pulse", a: "<b>Brachial ~40, poor perfusion.</b>", k: "key", why: "HR < 60 with poor perfusion = start CPR.", sec: "patho" },
        { t: "Temperature", a: "35.2 °C.", k: "ok", why: "Mild hypothermia.", sec: "manage" }
      ] },
      { type: "tests", q: "Monitor.", items: [
        { t: "ECG monitor", tier: 1, tat: 1, a: "<b>Sinus bradycardia 40.</b>", k: "key", why: "Non-shockable.", sec: "manage" },
        { t: "Glucose", tier: 1, tat: 2, a: "4.2 mmol/L.", k: "ok", why: "Treat low glucose.", sec: "manage" }
      ] },
      { type: "choose", tag: "Start", q: "Not breathing, HR 40, poor perfusion.", sec: "glance",
        teach: "Unresponsive and not breathing normally: 5 rescue breaths (ERC), then CPR. A slow heart rate in a hypoxic child signals impending arrest; oxygen and ventilation usually fix it. If HR stays under 60 with poor perfusion despite good ventilation, start compressions.",
        options: [
          { t: "Open airway, 5 rescue breaths with bag-mask and oxygen; if HR stays < 60 with poor perfusion, start compressions", ok: true, why: "The arrest is hypoxic — ventilation first.", ref: "ERC 2025; AHA 2025" },
          { t: "Compressions only — breaths can wait", ok: false, harm: 30, pit: "compress-first", why: "Children arrest from hypoxia; breaths come first." },
          { t: "Atropine and observe", ok: false, harm: 25, why: "Ventilation fixes hypoxic bradycardia." },
          { t: "HR 40 means he has a pulse — no CPR needed", ok: false, harm: 30, why: "HR < 60 with poor perfusion is treated as arrest." }
        ] },
      { type: "choose", tag: "CPR", q: "HR still 40 after good ventilation. 12 kg.", sec: "manage", heal: 20,
        teach: "CPR 15:2 (two trained rescuers), 100–120/min, one third of chest depth (~5 cm child). Non-shockable: adrenaline 10 µg/kg IV/IO = 0.1 mL/kg of 0.1 mg/mL (12 kg → 120 µg = 1.2 mL), max 1 mg, every 3–5 min. IO if IV not quick.",
        options: [
          { t: "CPR 15:2 at 100–120/min; IO access; adrenaline 120 µg (1.2 mL of 0.1 mg/mL) every 3–5 min", ok: true, why: "Correct ratio and weight-based dose.", ref: "ERC 2025" },
          { t: "Adrenaline 1.2 mg (12 mL of 0.1 mg/mL)", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 10 µg/kg is 120 µg." },
          { t: "Shock 4 J/kg", ok: false, harm: 20, why: "Bradycardia is non-shockable." },
          { t: "CPR 30:2 with two rescuers", ok: false, harm: 10, why: "15:2 for two trained rescuers in children." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do children arrest this way?", sec: "patho",
        teach: "Respiratory failure or shock → hypoxia, acidosis, low output → bradycardia → asystole or PEA. VF is less common, so oxygen and ventilation matter as much as compressions.",
        options: [
          { t: "Hypoxia slows the heart until it stops — usually not VF", ok: true, why: "Explains breaths first and few shocks.", ref: "ERC 2025" },
          { t: "Children's hearts are weak", ok: false, why: "Hypoxia drives the arrest." },
          { t: "Always VF", ok: false, why: "VF is less common in children." },
          { t: "Cold water causes VF", ok: false, why: "The usual path is hypoxic bradycardia." }
        ] },
      { type: "choose", tag: "ROSC", q: "ROSC after 6 minutes. Targets?", sec: "manage",
        teach: "After ROSC: SpO₂ 94–98%, normal CO₂, normal BP for age, normal glucose, no fever; no early prognosis; transfer to PICU.",
        options: [
          { t: "SpO₂ 94–98%, normal CO₂, normal BP and glucose, avoid fever, no early prognosis, transfer to PICU", ok: true, why: "Protects the brain after arrest.", ref: "ERC 2025; AHA 2025" },
          { t: "Keep SpO₂ at 100% on high oxygen", ok: false, harm: 15, pit: "hyperoxia", why: "Target 94–98%; avoid hyperoxia." },
          { t: "Hyperventilate to low CO₂", ok: false, harm: 15, why: "Aim for a normal CO₂ after ROSC." },
          { t: "Tell the family the outlook is hopeless", ok: false, harm: 15, why: "No prognosis is given this early." }
        ] }
    ],
    debrief: `<ul><li><b>Children arrest from hypoxia:</b> 5 rescue breaths first; HR &lt; 60 with poor perfusion → CPR.</li>
      <li><b>15:2</b> (two rescuers), 100–120/min, one third chest depth.</li>
      <li><b>Adrenaline 10 µg/kg</b> (0.1 mL/kg of 0.1 mg/mL), max 1 mg, every 3–5 min.</li>
      <li><b>Post-ROSC:</b> SpO₂ 94–98%, normal CO₂, BP, glucose; no fever; no early prognosis.</li></ul>`
  });

  /* ===================== 2. SJS in a child ===================== */
  add({
    id: "sjs-carbamazepine-boy", chapter: "sjs-child", chapterTitle: "Stevens–Johnson Syndrome & TEN — Children",
    title: "Three weeks after the new tablet", teaser: "A 9-year-old with epilepsy started carbamazepine three weeks ago. Now he has red eyes, mouth ulcers and dusky blisters peeling from his chest. His seizures still need treating — but not with that family of drugs.", specialty: "Paediatrics", hue: 10, level: 3, diff: 3, band: 3,
    badge: "Stop It, Save the Eyes", diagnosis: "Stevens–Johnson syndrome from carbamazepine",
    patient: "Boy, 9 years, 28 kg", setting: "District hospital paediatric ward, Mongar",
    vitals: { Temp: "38.9 °C", HR: "126", BP: "98/60", "Skin detached": "8%" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise SJS and classify by detached skin", stages: [3] },
      { t: "Stop the drug, refer early, supportive care", stages: [4] },
      { t: "Choose a safe antiepileptic", stages: [6] }
    ],
    pitfalls: [
      { id: "continue-drug", t: "Continuing the culprit." },
      { id: "aromatic", t: "Switching to another aromatic antiepileptic." },
      { id: "no-eyes", t: "No daily eye care." }
    ],
    intro: "<p>A 9-year-old (28 kg) with epilepsy <b>started carbamazepine 3 weeks ago</b>. Now: fever, <b>red eyes</b>, painful <b>mouth ulcers</b> and <b>dusky blistering spots</b> on his chest and back.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Drugs in the last 8 weeks", a: "<b>Carbamazepine started 3 weeks ago; nothing else.</b>", k: "key", why: "Timing fits a drug trigger.", sec: "glance" },
        { t: "Cough", a: "None.", k: "key", why: "Mycoplasma is a trigger in children.", sec: "glance" },
        { t: "Eating and passing urine", a: "Can't eat; passing urine.", k: "ok", why: "Mouth and genital involvement.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin", a: "<b>Dusky targets and blisters; ~8% detached; Nikolsky positive.</b>", k: "key", why: "< 10% = SJS.", sec: "glance" },
        { t: "Mucosa", a: "<b>Eyes, mouth and genitals inflamed.</b>", k: "key", why: "Two or more mucosal sites.", sec: "glance" },
        { t: "Chest", a: "Clear.", k: "ok", why: "Airway involvement.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, electrolytes, glucose", tier: 2, tat: 60, a: "<b>Mild hyponatraemia.</b>", k: "key", why: "Fluid losses.", sec: "manage" },
        { t: "Skin and blood cultures", tier: 2, tat: 2880, a: "Sent.", k: "ok", why: "Treat infection when found.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "New carbamazepine, two mucosal sites, 8% skin detached.", sec: "glance",
        teach: "Fever, sore eyes and mouth, then painful dusky spots and blisters with two or more inflamed mucosal sites. % detached: < 10% SJS, 10–30% overlap, > 30% TEN (STG). SCORTEN is not validated in children.",
        options: [
          { t: "Stevens–Johnson syndrome (< 10% detachment) from carbamazepine", ok: true, why: "Drug, timing and mucosal disease fit.", ref: "Bhutan STG; BAD 2019" },
          { t: "Chickenpox", ok: false, harm: 15, why: "Mucosal involvement and detachment point to SJS." },
          { t: "Toxic epidermal necrolysis", ok: false, harm: 5, why: "TEN means over 30% skin detachment." },
          { t: "Mild drug rash — continue the drug", ok: false, harm: 30, pit: "continue-drug", why: "Mucosal disease and blisters are SJS." }
        ] },
      { type: "choose", tag: "Manage", q: "First steps?", sec: "manage", heal: 15,
        teach: "Stop suspect drugs; refer early to a specialist unit (PICU, burns or dermatology) with daily ophthalmology. Warm room, barrier nursing; leave detached skin in place; non-adherent dressings; mupirocin perioral and genital; eye saline and lubricants; fluids by weight guided by urine output; paracetamol and opioids by weight; avoid NSAIDs.",
        options: [
          { t: "Stop carbamazepine; warm barrier nursing; dressings; eye care and ophthalmology; fluids by urine output; analgesia; refer early", ok: true, why: "Supportive care is the treatment.", ref: "Bhutan STG; BAD 2019" },
          { t: "Continue carbamazepine to avoid seizures", ok: false, harm: 35, pit: "continue-drug", why: "The culprit drug must stop now." },
          { t: "Ibuprofen for pain", ok: false, harm: 15, why: "Avoid NSAIDs in SJS; use paracetamol and opioids." },
          { t: "Leave the eyes for later", ok: false, harm: 25, pit: "no-eyes", why: "Daily eye care prevents scarring." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the skin peel off?", sec: "patho",
        teach: "Drug or infection antigens trigger cytotoxic T cells and NK cells to destroy keratinocytes, so the epidermis separates from the dermis; mucous membranes are involved.",
        options: [
          { t: "Immune cells kill skin cells, so the epidermis separates", ok: true, why: "Explains burns-type care.", ref: "Chapter" },
          { t: "A burn from the drug", ok: false, why: "It is immune-mediated, not a burn." },
          { t: "Bacterial toxin", ok: false, why: "Drug-triggered T-cell injury." },
          { t: "Dehydration", ok: false, why: "It is immune-mediated, not fluid loss." }
        ] },
      { type: "choose", tag: "Seizures", q: "He still needs seizure control.", sec: "manage",
        teach: "Replace essential drugs with unrelated classes: after an aromatic antiepileptic reaction avoid carbamazepine, phenytoin, phenobarbital and lamotrigine.",
        options: [
          { t: "An unrelated (non-aromatic) antiepileptic — not phenytoin, phenobarbital or lamotrigine", ok: true, why: "Avoids cross-reactivity with carbamazepine.", ref: "Chapter" },
          { t: "Phenytoin", ok: false, harm: 30, pit: "aromatic", why: "Phenytoin is aromatic and cross-reacts." },
          { t: "Phenobarbital", ok: false, harm: 30, pit: "aromatic", why: "Phenobarbital is aromatic and cross-reacts." },
          { t: "Lamotrigine", ok: false, harm: 30, pit: "aromatic", why: "Avoid lamotrigine after an aromatic antiepileptic reaction." }
        ] }
    ],
    debrief: `<ul><li><b>SJS/TEN:</b> fever, two+ mucosal sites, dusky blisters; &lt; 10% SJS, &gt; 30% TEN.</li>
      <li><b>Stop the drug;</b> refer early; daily ophthalmology.</li>
      <li><b>Supportive care:</b> warmth, dressings, fluids by urine output, analgesia; no NSAIDs.</li>
      <li><b>After aromatic antiepileptic reaction:</b> avoid carbamazepine, phenytoin, phenobarbital, lamotrigine.</li></ul>`
  });

  /* ===================== 3. Hydrocephalus and shunt failure ===================== */
  add({
    id: "shunt-block-girl", chapter: "hydrocephalus-child", chapterTitle: "Hydrocephalus in Children (and Shunt Problems)",
    title: "Headache with a shunt", teaser: "A 6-year-old with a VP shunt has had headache and vomiting since morning; now she's drowsy and can't look up. The family pumped the shunt bulb and say it 'works fine'.", specialty: "Paediatrics", hue: 270, level: 3, diff: 3, band: 3,
    badge: "Shunt + Headache = Emergency", diagnosis: "VP shunt malfunction with raised intracranial pressure",
    patient: "Girl, 6 years, 19 kg, VP shunt since infancy", setting: "District hospital emergency, Wangdue",
    vitals: { HR: "62", BP: "128/84", RR: "18", GCS: "12" }, start: 35, target: 145,
    objectives: [
      { t: "Recognise shunt malfunction", stages: [3] },
      { t: "Stabilise and arrange emergency neurosurgery", stages: [4] },
      { t: "Recognise infant hydrocephalus", stages: [6] }
    ],
    pitfalls: [
      { id: "trust-pump", t: "Trusting the pumped bulb." },
      { id: "gastro", t: "Calling it gastroenteritis." },
      { id: "delay", t: "Delaying transfer." }
    ],
    intro: "<p>A 6-year-old with a <b>VP shunt</b> has had <b>headache and vomiting</b> since morning. Now she is <b>drowsy</b> and cannot look upward. Her parents pumped the bulb and say it works.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Shunt history", a: "<b>Placed in infancy; revised once for blockage.</b>", k: "key", why: "Malfunction recurs.", sec: "manage" },
        { t: "Fever", a: "No.", k: "key", why: "Infection vs blockage.", sec: "manage" },
        { t: "Diarrhoea", a: "None.", k: "ok", why: "Gastro mimic.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Eyes", a: "<b>Upward-gaze palsy.</b>", k: "key", why: "Raised pressure sign.", sec: "manage" },
        { t: "Pulse and BP", a: "<b>HR 62, BP 128/84.</b>", k: "key", why: "Bradycardia with hypertension = raised ICP.", sec: "manage" },
        { t: "Shunt tract", a: "No redness.", k: "ok", why: "Infection sign absent.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Shunt series + CT (referral)", tier: 3, tat: 240, a: "<b>Enlarged ventricles.</b>", k: "key", why: "Confirms malfunction.", sec: "invest" },
        { t: "Glucose", tier: 1, tat: 2, a: "5.4 mmol/L.", k: "ok", why: "Drowsy child.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Shunt, headache, vomiting, drowsy, upward-gaze palsy.", sec: "glance",
        teach: "Headache, vomiting, drowsiness, upward-gaze palsy or seizures in a child with a shunt = possible blockage — emergency neurosurgery. Pumping the bulb is not a reliable test.",
        options: [
          { t: "Shunt malfunction with raised ICP — emergency", ok: true, why: "These are classic shunt-blockage features.", ref: "Merck" },
          { t: "Shunt works — the bulb pumps fine", ok: false, harm: 30, pit: "trust-pump", why: "Pumping is not a reliable test." },
          { t: "Gastroenteritis — ORS", ok: false, harm: 30, pit: "gastro", why: "Vomiting with drowsiness in a shunted child is the shunt." },
          { t: "Migraine", ok: false, harm: 25, why: "Gaze palsy and drowsiness are red flags." }
        ] },
      { type: "choose", tag: "Act", q: "Now?", sec: "manage", heal: 15,
        teach: "Sudden rise in pressure is an emergency: ABC, keep head up, urgent neurosurgery (JDWNRH). Infection: fever, redness along the tubing — antibiotics; shunt usually removed.",
        options: [
          { t: "ABC, head up, oxygen, urgent transfer to neurosurgery with escort", ok: true, why: "Blocked shunts need neurosurgical revision.", ref: "Merck" },
          { t: "Observe overnight", ok: false, harm: 30, pit: "delay", why: "Deterioration can be sudden." },
          { t: "Lumbar puncture", ok: false, harm: 30, why: "Raised ICP — neurosurgery decides." },
          { t: "Antibiotics and wait", ok: false, harm: 20, why: "No fever; blockage needs surgery." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do the ventricles enlarge when a shunt blocks?", sec: "patho",
        teach: "CSF is made continuously by the choroid plexus; if the shunt blocks (usually at the ventricular end), CSF accumulates and pressure rises — quickly when the skull is closed.",
        options: [
          { t: "CSF keeps being made but can't drain, so pressure rises fast in a closed skull", ok: true, why: "Explains urgency in older children.", ref: "Merck" },
          { t: "CSF stops being made", ok: false, why: "CSF production continues regardless." },
          { t: "Infection always", ok: false, why: "Blockage is commoner; there is no fever." },
          { t: "The brain swells from vomiting", ok: false, why: "It is CSF accumulation, not swelling." }
        ] },
      { type: "choose", tag: "Infant", scene: "<p><b>A 4-month-old</b>: head circumference crossing two centiles upward, bulging fontanelle, splayed sutures, sun-setting eyes.</p>", q: "Next?", sec: "invest",
        teach: "Plot head circumference serially; cranial ultrasound while the fontanelle is open; CT or MRI in older infants. Progressive hydrocephalus → VP shunt or ETV (refer). Papilloedema is late — its absence doesn't exclude.",
        options: [
          { t: "Cranial ultrasound through the fontanelle and refer for neurosurgery", ok: true, why: "Progressive hydrocephalus needs a shunt or ETV.", ref: "Merck" },
          { t: "Reassure — big heads run in families", ok: false, harm: 25, why: "Crossing centiles with a bulging fontanelle is not familial." },
          { t: "No papilloedema — so no hydrocephalus", ok: false, harm: 20, why: "Papilloedema is a late sign." },
          { t: "Repeat in 6 months", ok: false, harm: 20, why: "Progressive signs need imaging now." }
        ] }
    ],
    debrief: `<ul><li><b>Shunt + headache, vomiting, drowsiness, upward gaze palsy</b> → blockage: emergency neurosurgery.</li>
      <li><b>Pumping the bulb</b> is not a test; fever/redness along tubing → infection.</li>
      <li><b>Infant:</b> head crossing centiles, bulging fontanelle → cranial ultrasound, refer.</li>
      <li><b>Papilloedema</b> is late — absence doesn't exclude.</li></ul>`
  });

  /* ===================== 4. Neonatal TB ===================== */
  add({
    id: "neonatal-tb-pemagatshel", chapter: "congtb-child", chapterTitle: "Congenital & Neonatal Tuberculosis",
    title: "Sepsis that won't respond", teaser: "A 3-week-old has fever, a big liver and spleen and fast breathing despite a week of ampicillin and gentamicin. His mother started coughing after delivery — and her sputum is Xpert positive today.", specialty: "Neonatology", hue: 60, level: 3, diff: 3, band: 3,
    badge: "Ask About Mother's Cough", diagnosis: "Probable perinatal tuberculosis",
    patient: "Baby boy, 3 weeks, 3 kg", setting: "District hospital, Pemagatshel",
    vitals: { Temp: "38.4 °C", HR: "170", RR: "64", SpO2: "92%" }, start: 40, target: 145,
    objectives: [
      { t: "Suspect neonatal TB when sepsis doesn't respond", stages: [3] },
      { t: "Take samples, then dose HRZE by weight", stages: [4] },
      { t: "Plan for mother and an exposed well twin", stages: [6] }
    ],
    pitfalls: [
      { id: "more-antibiotics", t: "Escalating antibiotics only." },
      { id: "dose-error", t: "TB drug dose errors." },
      { id: "stop-bf", t: "Stopping breastfeeding." }
    ],
    intro: "<p>A 3-week-old (3 kg) has <b>fever, poor feeding, a big liver and spleen and fast breathing</b> despite <b>7 days of ampicillin and gentamicin</b>. His mother developed a <b>cough and fever after delivery</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mother's health", a: "<b>Cough and fever since delivery; sputum Xpert positive today.</b>", k: "key", why: "The key clue.", sec: "presentation" },
        { t: "Mother's HIV", a: "Negative.", k: "ok", why: "HIV changes care.", sec: "populations" },
        { t: "BCG given", a: "<b>Yes, at birth.</b>", k: "key", why: "BCG at birth doesn't exclude TB.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Liver 4 cm, spleen 2 cm.</b>", k: "key", why: "Hepatosplenomegaly.", sec: "presentation" },
        { t: "Chest", a: "Crackles both sides.", k: "ok", why: "Pulmonary involvement.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Gastric aspirates ×3 for Xpert", tier: 2, tat: 240, a: "<b>Taken.</b>", k: "key", why: "Best infant sample.", sec: "invest" },
        { t: "CXR", tier: 2, tat: 30, a: "<b>Miliary pattern.</b>", k: "key", why: "Disseminated disease.", sec: "invest" },
        { t: "Lumbar puncture", tier: 2, tat: 60, a: "CSF sent for Xpert.", k: "key", why: "TB meningitis changes duration.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "Sepsis not responding, hepatosplenomegaly, miliary CXR, mother Xpert positive.", sec: "glance",
        teach: "Congenital/neonatal TB is often mistaken for sepsis that doesn't respond to antibiotics: onset week 2–3, hepatosplenomegaly, respiratory distress; mother with TB or unexplained fever.",
        options: [
          { t: "Probable perinatal TB — start treatment once samples are taken", ok: true, why: "Clinical picture plus infectious mother.", ref: "WHO; chapter" },
          { t: "Resistant sepsis — switch to meropenem only", ok: false, harm: 25, pit: "more-antibiotics", why: "TB is the cause; antibiotics won't fix it." },
          { t: "BCG was given, so not TB", ok: false, harm: 25, why: "BCG at birth doesn't exclude TB." },
          { t: "Wait for culture in 6 weeks", ok: false, harm: 25, why: "Treat once samples are taken." }
        ] },
      { type: "choose", tag: "Treat", q: "3 kg. Doses?", sec: "manage", heal: 15,
        teach: "H 10, R 15, Z 35, E 20 mg/kg daily (child FDCs by weight band) for 2 months, then HR for 4 months; TB meningitis or disseminated — longer (specialist). 3 kg → H 30 mg, R 45 mg, Z 105 mg, E 60 mg. Pyridoxine for mother and baby.",
        options: [
          { t: "HRZE: H 30, R 45, Z 105, E 60 mg daily (child FDC by weight band); pyridoxine; specialist input", ok: true, why: "Weight-based intensive phase.", ref: "WHO; NTCP" },
          { t: "Isoniazid 300 mg daily", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 10 mg/kg is 30 mg." },
          { t: "Isoniazid alone", ok: false, harm: 25, why: "Disease needs four drugs." },
          { t: "Adult FDC tablet halved", ok: false, harm: 20, why: "Use child FDCs by weight band." }
        ] },
      { type: "choose", tag: "Why?", q: "How did the baby get TB?", sec: "patho",
        teach: "Congenital: haematogenous via the umbilical vein (liver primary complex) or aspiration of infected amniotic fluid. Postnatal: airborne from an infectious carer — commoner.",
        options: [
          { t: "Most likely airborne from his infectious mother after birth (or in utero via the cord)", ok: true, why: "Explains screening every newborn of a mother with TB.", ref: "Chapter" },
          { t: "From BCG vaccine", ok: false, why: "BCG doesn't cause disseminated TB here." },
          { t: "From breast milk", ok: false, why: "The main route is airborne spread." },
          { t: "Hospital water", ok: false, why: "It is airborne from a carer." }
        ] },
      { type: "choose", tag: "Family", q: "Mother breastfeeding? And his well twin sister?", sec: "manage",
        teach: "Mother: treat; continue breastfeeding; mask until non-infectious; pyridoxine for both. Exposed well infant: exclude disease, TPT (6H or 3HR), BCG after TPT; review at 1, 3, 6 months. Register with the NTCP.",
        options: [
          { t: "Mother treated, keeps breastfeeding with a mask; twin: exclude TB, preventive therapy, BCG after TPT, review 1–3–6 months", ok: true, why: "This plan protects both babies.", ref: "WHO; NTCP" },
          { t: "Stop breastfeeding", ok: false, harm: 20, pit: "stop-bf", why: "Continue breastfeeding with a mask." },
          { t: "Twin needs nothing — she's well", ok: false, harm: 25, why: "Exposed infants need TPT." },
          { t: "Separate mother and babies for 6 months", ok: false, harm: 20, why: "Mask and treatment are enough." }
        ] }
    ],
    debrief: `<ul><li><b>Sepsis not responding</b> + hepatosplenomegaly + mother with cough → think TB.</li>
      <li><b>Samples:</b> gastric aspirates/NPA, CSF, CXR; then start <b>H10 R15 Z35 E20 mg/kg</b> × 2 months, HR × 4.</li>
      <li><b>Mother:</b> treat, breastfeed with a mask; pyridoxine both.</li>
      <li><b>Exposed well infant:</b> exclude disease, TPT, BCG after.</li></ul>`
  });

  /* ===================== 5. Newborn local infections ===================== */
  add({
    id: "cord-pus-mustard-oil", chapter: "neolocal-child", chapterTitle: "Newborn Cord, Skin, Eye & Mouth Infections",
    title: "Mustard oil on the cord", teaser: "A 6-day-old's cord stump smells and has a little pus — his grandmother has been putting mustard oil on it. He's feeding well. Is this a 5-day syrup or a referral?", specialty: "Neonatology", hue: 90, level: 3, diff: 3, band: 3,
    badge: "Classify, Then Treat", diagnosis: "Local bacterial infection of the umbilicus",
    patient: "Baby boy, 6 days, 3.2 kg", setting: "District hospital OPD, Dagana",
    vitals: { Temp: "37.0 °C", HR: "140", RR: "44", Feeding: "Well" }, start: 55, target: 145,
    objectives: [
      { t: "Classify local vs serious infection (IMNCI)", stages: [3] },
      { t: "Treat by weight and teach cord care", stages: [4] },
      { t: "Treat neonatal conjunctivitis correctly", stages: [6] }
    ],
    pitfalls: [
      { id: "miss-psbi", t: "Missing serious infection." },
      { id: "dose-error", t: "Dose errors." },
      { id: "cord-substances", t: "Applying substances to the cord." }
    ],
    intro: "<p>A 6-day-old (3.2 kg) has a <b>smelly cord stump with a little pus</b>. His grandmother applied <b>mustard oil</b>. He feeds well.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Feeding, activity", a: "<b>Feeding well, active.</b>", k: "key", why: "No danger signs.", sec: "presentation" },
        { t: "What was applied", a: "<b>Mustard oil daily.</b>", k: "key", why: "Nothing should go on the stump.", sec: "manage" },
        { t: "Fits, breathing difficulty", a: "None.", k: "ok", why: "Danger signs.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Cord", a: "<b>Pus and redness only at the base; no spread to the abdomen.</b>", k: "key", why: "Local infection.", sec: "presentation" },
        { t: "Skin", a: "No pustules.", k: "ok", why: "> 10 pustules is serious.", sec: "presentation" },
        { t: "Temperature", a: "<b>37.0 °C.</b>", k: "key", why: "No fever.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Weight", tier: 1, tat: 2, a: "<b>3.2 kg.</b>", k: "key", why: "Dose by weight.", sec: "manage" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Not needed.", k: "low", why: "Local infection in a well baby.", sec: "manage" }
      ] },
      { type: "choose", tag: "Classify", q: "Pus and redness at the base of the stump only; well baby.", sec: "glance",
        teach: "IMNCI 2025: red or pus-draining umbilicus, ≤ 10 pustules or ear discharge = local bacterial infection. Redness spreading onto the abdomen, > 10 pustules or any danger sign = serious infection (PSBI): first-dose ampicillin + gentamicin and refer.",
        options: [
          { t: "Local bacterial infection of the umbilicus", ok: true, why: "Redness limited to the base; no danger signs.", ref: "Bhutan IMNCI 2025" },
          { t: "Serious bacterial infection — refer", ok: false, harm: 5, why: "No spread or danger signs." },
          { t: "Normal cord", ok: false, harm: 20, pit: "miss-psbi", why: "Pus on the cord needs treatment." },
          { t: "Omphalitis needing surgery", ok: false, harm: 15, why: "This is a simple local infection." }
        ] },
      { type: "choose", tag: "Treat", q: "3.2 kg. Treatment?", sec: "manage", heal: 15,
        teach: "Amoxicillin 25 mg/kg twice daily for 5 days (syrup 125 mg/5 mL: 3.5 mL for 3–4 kg = 87.5 mg); wash off pus with soap and water, dry, nitrofurazone three times daily; keep cord dry and exposed, nothing on the stump; follow up in 2 days.",
        options: [
          { t: "Amoxicillin 125 mg/5 mL, 3.5 mL twice daily for 5 days + NFT; clean, dry, nothing on the cord; review in 2 days", ok: true, why: "IMNCI weight-band dose and cord care.", ref: "Bhutan IMNCI 2025" },
          { t: "Amoxicillin 35 mL twice daily", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 3.5 mL." },
          { t: "Keep using mustard oil with the syrup", ok: false, harm: 15, pit: "cord-substances", why: "Nothing should go on the stump." },
          { t: "Cover the cord tightly with a nappy", ok: false, harm: 10, why: "Keep the cord dry and exposed." }
        ] },
      { type: "choose", tag: "Why?", q: "Why can a smelly cord become dangerous?", sec: "patho",
        teach: "The umbilical vessels lead straight to the portal and systemic circulations, so a cord infection can become sepsis quickly.",
        options: [
          { t: "The cord vessels lead straight into the circulation — sepsis can follow fast", ok: true, why: "This explains the 2-day review.", ref: "Chapter" },
          { t: "Smell is harmless", ok: false, harm: 10, why: "A smelly cord can become sepsis." },
          { t: "Only if the baby is preterm", ok: false, why: "It applies to any baby, term or preterm." },
          { t: "Mustard oil heals it", ok: false, why: "Substances introduce bacteria." }
        ] },
      { type: "choose", tag: "Another baby", scene: "<p><b>A 3-day-old term baby</b> (3 kg, not jaundiced) has thick pus from both eyes.</p>", q: "Treatment?", sec: "manage",
        teach: "Pus from the eyes in the first 28 days: ceftriaxone 25–50 mg/kg IM once (STG max 125 mg; avoid if jaundiced or preterm — cefotaxime instead) + azithromycin 20 mg/kg once daily for 3 days; irrigate eyes; gonococcal → admit; treat mother and partner; test for syphilis and HIV.",
        options: [
          { t: "Ceftriaxone 75–125 mg IM once + azithromycin 60 mg daily × 3 days; saline irrigation; treat both parents", ok: true, why: "Covers gonococcus and chlamydia.", ref: "Bhutan IMNCI 2025; STG" },
          { t: "Chloramphenicol drops only", ok: false, harm: 25, why: "Gonococcus can perforate the cornea; systemic treatment." },
          { t: "Ceftriaxone 1 g IM", ok: false, harm: 30, pit: "dose-error", why: "The STG maximum is 125 mg — 1 g is eightfold." },
          { t: "Treat the baby, not the parents", ok: false, harm: 15, why: "Parents need treatment too." }
        ] }
    ],
    debrief: `<ul><li><b>Local infection:</b> red/pus cord, ≤ 10 pustules, ear discharge → amoxicillin 25 mg/kg BD × 5 days + NFT; review in 2 days.</li>
      <li><b>Serious (PSBI):</b> spreading redness, &gt; 10 pustules, danger signs → IM ampicillin + gentamicin, refer.</li>
      <li><b>Nothing on the cord;</b> keep dry and exposed.</li>
      <li><b>Neonatal conjunctivitis:</b> ceftriaxone IM once (max 125 mg) + azithromycin 20 mg/kg × 3 days; treat parents.</li></ul>`
  });
})();
