/* Clinical Quest cases, set 33 (17 Dec 2026): Grade-1 BHU cases, fourth set (band 2, diff 2) —
   bukhari carbon monoxide, simple febrile seizure, adult food-poisoning diarrhoea,
   adult chickenpox, a bead in a toddler's nose.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Carbon monoxide from a bukhari ===================== */
  add({
    id: "co-bukhari-family", chapter: "carbon-monoxide", chapterTitle: "Carbon Monoxide Poisoning",
    title: "The whole family has a headache", teaser: "A winter morning: a mother and two children with headache and vomiting after a night with the charcoal brazier in a sealed room. The pulse oximeter says 99%.", specialty: "Emergency", hue: 0, level: 2, diff: 2, band: 2,
    badge: "Don't Trust the Oximeter", diagnosis: "Carbon monoxide poisoning from an indoor charcoal brazier",
    patient: "Woman, 34 years, and two children", setting: "Grade 1 BHU, winter",
    vitals: { Pulse: "112", BP: "118/76", SpO2: "99%", GCS: "14" }, start: 50, target: 23,
    objectives: [
      { t: "Suspect CO from the story, not the oximeter", stages: [3] },
      { t: "Give 100% oxygen and find the others", stages: [4, 5] },
      { t: "Know who needs referral and follow-up", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "trust-spo2", t: "Being reassured by a normal SpO₂." },
      { id: "send-home", t: "Sending the family back to the same room." },
      { id: "low-o2", t: "Low-flow oxygen by nasal prongs." }
    ],
    intro: "<p>A 34-year-old woman arrives at 7 am with her two children. All three have <b>headache and vomiting</b>; she is slow to answer. They slept in a small room with a <b>charcoal brazier</b>, windows sealed for the cold.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Heating overnight, windows?", a: "<b>Charcoal brazier in the bedroom; windows sealed.</b>", k: "key", why: "Classic CO source.", sec: "overview" },
        { t: "Others ill? Better outside?", a: "<b>Everyone in the room is ill; better in the fresh air.</b>", k: "key", why: "Several people from one heated room.", sec: "glance" },
        { t: "Fainting, chest pain, pregnancy?", a: "<b>She fainted in the night; she is 20 weeks pregnant.</b>", k: "key", why: "Severe features for referral.", sec: "glance" },
        { t: "Fever?", a: "No.", k: "ok", why: "Against viral illness.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Consciousness", a: "<b>GCS 14, slow and confused.</b>", k: "key", why: "Altered mentation = severe.", sec: "presentation" },
        { t: "SpO₂", a: "<b>99%.</b>", k: "key", why: "Falsely normal in CO poisoning.", sec: "invest" },
        { t: "Neurology, chest", a: "No focal signs; chest clear.", k: "ok", why: "Stroke and other causes.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests at the BHU.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>5.4 mmol/L.</b>", k: "key", why: "All with altered consciousness.", sec: "invest" },
        { t: "COHb by CO-oximetry", tier: 3, tat: 120, a: "At the hospital; may be low after oxygen.", k: "low", why: "Confirms but don't wait for it.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "Three people from one heated room with headache and vomiting; SpO₂ 99%. What?", sec: "glance",
        teach: "Suspect CO: several people from one heated room with 'flu', headache, vomiting, dizziness; worse at home, better outside. SpO₂ is falsely normal because the oximeter reads carboxyhaemoglobin as oxygenated haemoglobin.",
        options: [
          { t: "Carbon monoxide poisoning — the normal SpO₂ is false", ok: true, why: "The story is diagnostic; oximeters can't tell COHb from oxygen.", ref: "Bhutan STG §1.4.9; Merck" },
          { t: "Viral gastroenteritis — SpO₂ is fine", ok: false, harm: 20, pit: "trust-spo2", why: "No fever, all from one heated room." },
          { t: "Food poisoning", ok: false, harm: 15, why: "Confusion and fainting point to CO." },
          { t: "Migraine", ok: false, harm: 15, why: "Several people affected at once." }
        ] },
      { type: "choose", tag: "Oxygen", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Remove from the source; ABCDE; 100% oxygen by tight non-rebreather mask with reservoir at 15 L/min until symptoms resolve. COHb half-life is about 74 minutes on 100% oxygen. No other antidote exists.",
        options: [
          { t: "100% oxygen by non-rebreather mask at 15 L/min for all three", ok: true, why: "Oxygen is the antidote and speeds CO removal.", ref: "Bhutan STG; Merck; Weaver 2000" },
          { t: "Nasal prongs at 2 L/min", ok: false, harm: 15, pit: "low-o2", why: "Too little oxygen to displace CO." },
          { t: "Oxygen only if SpO₂ falls below 94%", ok: false, harm: 20, pit: "trust-spo2", why: "SpO₂ is falsely normal in CO poisoning." },
          { t: "Antiemetic and send home", ok: false, harm: 25, pit: "send-home", why: "She is confused and pregnant." }
        ] },
      { type: "choose", tag: "Others", q: "What about the rest of the household?", sec: "manage",
        teach: "Find the others: examine everyone in the house, including pets; tell the family not to return until the source is fixed. Rescuers should not stay in the room.",
        options: [
          { t: "Check everyone who slept in the house; nobody returns until the room is ventilated and the brazier removed", ok: true, why: "Others may be found unconscious.", ref: "Chapter management" },
          { t: "Only treat those who came", ok: false, harm: 15, why: "Others may still be in the room." },
          { t: "They can go home tonight", ok: false, harm: 20, pit: "send-home", why: "Re-exposure if the source remains." },
          { t: "Send a neighbour into the room to look", ok: false, harm: 10, why: "Rescuers should not stay in the room." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are the tissues starved of oxygen while the skin looks normal?", sec: "patho",
        teach: "CO binds haemoglobin far more tightly than oxygen; less oxygen carried, curve shifts left (less released); also binds myoglobin and cytochromes → brain and heart hypoxia; delayed neuropsychiatric damage days to weeks later.",
        options: [
          { t: "CO grips haemoglobin tightly so less oxygen is carried and released", ok: true, why: "Explains high-flow oxygen.", ref: "Merck" },
          { t: "CO blocks the airway", ok: false, why: "It is a blood and cellular poison." },
          { t: "CO lowers blood sugar", ok: false, why: "Haemoglobin binding is the mechanism." },
          { t: "It's only a smell", ok: false, why: "CO is odourless and toxic." }
        ] },
      { type: "choose", tag: "Refer", q: "Mother: fainted, confused, 20 weeks pregnant. Children now alert. Refer whom?", sec: "glance",
        teach: "Severe: unconscious at any time, confusion, chest pain/ECG ischaemia, COHb above 25%, pregnancy → hospital care and expert discussion about hyperbaric oxygen. A low level after oxygen in the ambulance does not exclude poisoning.",
        options: [
          { t: "Refer the mother urgently on 100% oxygen (fainting, confusion, pregnancy); keep the children on oxygen until symptoms resolve", ok: true, why: "Severe features and fetal risk.", ref: "Merck; chapter" },
          { t: "Refer nobody — oxygen fixed it", ok: false, harm: 20, why: "Pregnancy and loss of consciousness are severe." },
          { t: "Refer only if SpO₂ drops", ok: false, harm: 20, pit: "trust-spo2", why: "SpO₂ is meaningless here." },
          { t: "Stop oxygen during transfer", ok: false, harm: 15, why: "Continue oxygen until symptoms resolve." }
        ] },
      { type: "choose", tag: "Prevent", q: "Before they go home, what do you teach?", sec: "glance",
        teach: "Never burn charcoal in a closed room; vent heaters and generators outside; CO alarms. Warn about delayed memory or mood problems in the coming weeks.",
        options: [
          { t: "Never burn charcoal in a closed room; flue the bukhari outside; return if memory or mood change", ok: true, why: "Prevents the next poisoning; delayed damage can appear weeks later.", ref: "Chapter" },
          { t: "Keep windows sealed but use less charcoal", ok: false, harm: 15, pit: "send-home", why: "Any charcoal in a sealed room is dangerous." },
          { t: "Sleep with the brazier near the door", ok: false, harm: 15, why: "The brazier is still in a closed room." },
          { t: "No advice needed", ok: false, harm: 10, why: "Re-exposure is likely without it." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect CO</b> when several people from one heated room have headache and vomiting.</li>
      <li><b>SpO₂ is falsely normal</b> — trust the story.</li>
      <li><b>100% oxygen</b> by non-rebreather 15 L/min; find everyone else in the house.</li>
      <li><b>Severe</b> (fainting, confusion, chest pain, pregnancy, COHb &gt; 25%) → refer on oxygen.</li>
      <li><b>Prevent:</b> no charcoal in closed rooms; flue heaters outside; watch for delayed neuropsychiatric effects.</li></ul>`
  });

  /* ===================== 2. Simple febrile seizure ===================== */
  add({
    id: "febsz-bumthang", chapter: "febsz-child", chapterTitle: "Febrile Seizures",
    title: "He shook and went stiff", teaser: "An 18-month-old with a cold had a 2-minute generalised seizure. Now he is playing. Find the fever source, rule out meningitis, and calm the parents.", specialty: "Paediatrics", hue: 210, level: 2, diff: 2, band: 2,
    badge: "Time It, Don't Treat It", diagnosis: "Simple febrile seizure with otitis media",
    patient: "Boy, 18 months, 11 kg", setting: "Grade 1 BHU, Bumthang",
    vitals: { Temp: "39.1 °C", Pulse: "138", RR: "32", SpO2: "98%" }, start: 55, target: 23,
    objectives: [
      { t: "Classify the seizure and rule out meningitis", stages: [3, 4] },
      { t: "Know when and how to stop a seizure", stages: [5] },
      { t: "Treat the cause and counsel without prophylaxis", stages: [6, 8] }
    ],
    pitfalls: [
      { id: "miss-mening", t: "Missing meningitis." },
      { id: "prophylaxis", t: "Giving antiseizure prophylaxis." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>An 18-month-old (11 kg) with a cold had a <b>2-minute generalised seizure</b> at home. He is now <b>alert and playing</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Describe the seizure: how long, one side?", a: "<b>Whole body jerking, 2 minutes, once.</b>", k: "key", why: "Simple vs complex.", sec: "overview" },
        { t: "Back to normal?", a: "<b>Sleepy for 20 minutes, now playing.</b>", k: "key", why: "Full recovery within 1 hour.", sec: "presentation" },
        { t: "Vaccinations, antibiotics already?", a: "Fully vaccinated; no antibiotics.", k: "key", why: "Affects meningitis risk and LP decision.", sec: "glance" },
        { t: "Family history", a: "Father had febrile seizures.", k: "ok", why: "Genetic susceptibility.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Neck stiffness, fontanelle, rash", a: "<b>Neck supple; fontanelle flat; no rash.</b>", k: "key", why: "Meningitis signs.", sec: "presentation" },
        { t: "Ears, throat, chest", a: "<b>Red bulging right eardrum.</b>", k: "key", why: "Fever source.", sec: "presentation" },
        { t: "Neurology", a: "Normal, moves all limbs.", k: "ok", why: "No focal signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>5.8 mmol/L.</b>", k: "key", why: "Exclude hypoglycaemia.", sec: "invest" },
        { t: "EEG and CT head", tier: 3, tat: 1440, a: "Not indicated.", k: "harm", why: "No routine EEG or imaging in simple febrile seizures.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "Generalised, 2 minutes, once, full recovery. Which type?", sec: "overview",
        teach: "Simple: generalised, under 15 min, once in 24 h, full recovery. Complex: focal, over 15 min, or repeated in 24 h. Febrile status: over 30 min.",
        options: [
          { t: "Simple febrile seizure", ok: true, why: "Meets all simple criteria.", ref: "AAP 2011; NICE" },
          { t: "Complex febrile seizure", ok: false, why: "Not focal, long or repeated." },
          { t: "Epilepsy", ok: false, harm: 10, why: "Epilepsy is afebrile seizures." },
          { t: "Febrile status", ok: false, why: "That lasts over 30 minutes." }
        ] },
      { type: "choose", tag: "Meningitis?", q: "Does he need a lumbar puncture?", sec: "glance",
        teach: "LP if meningitis signs, under 12 months unimmunised, or pretreated with antibiotics. Think meningitis: neck stiffness, bulging fontanelle, petechial rash, not back to normal within 1 hour, complex seizure, under 6 months.",
        options: [
          { t: "No — alert, no meningeal signs, immunised, no prior antibiotics, clear source", ok: true, why: "None of the LP indications apply.", ref: "AAP 2011" },
          { t: "Yes, every febrile seizure", ok: false, harm: 5, why: "LP only with indications." },
          { t: "Give IV ceftriaxone and discharge", ok: false, harm: 10, pit: "miss-mening", why: "Antibiotics without indication can mask meningitis." },
          { t: "Skip examining the neck", ok: false, harm: 15, pit: "miss-mening", why: "Always look for meningitis signs." }
        ] },
      { type: "choose", tag: "Prolonged", scene: "<p><b>Another child</b>, 12 kg, has been fitting for 6 minutes in front of you; no IV.</p>", q: "What do you give?", sec: "manage",
        teach: "Seizure 5 min or more: buccal midazolam 0.3 mg/kg (max 10 mg) or rectal diazepam 0.5 mg/kg (max 10 mg); IV diazepam 0.3 mg/kg if access. 12 kg → midazolam 3.6 mg or rectal diazepam 6 mg.",
        options: [
          { t: "Buccal midazolam 3.6 mg (0.3 mg/kg) or rectal diazepam 6 mg (0.5 mg/kg)", ok: true, why: "Stops seizures lasting 5 minutes or more.", ref: "Bhutan STG 12.1.1; NICE" },
          { t: "Wait for 15 minutes", ok: false, harm: 20, why: "Treat any seizure lasting 5 minutes." },
          { t: "Rectal diazepam 60 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — max 10 mg." },
          { t: "Put a spoon in his mouth", ok: false, harm: 15, why: "Never put anything in the mouth." }
        ] },
      { type: "choose", tag: "Treat", q: "Our boy: what treatment?", sec: "manage", heal: 10,
        teach: "Treat the cause (otitis media); paracetamol 15 mg/kg or ibuprofen for distress only. No EEG, imaging or prophylaxis.",
        options: [
          { t: "Treat the otitis media; paracetamol 165 mg (15 mg/kg) for comfort", ok: true, why: "Treats the cause and distress.", ref: "Chapter typical patient" },
          { t: "Daily phenobarbital", ok: false, harm: 15, pit: "prophylaxis", why: "AAP and NICE advise against prophylaxis." },
          { t: "Paracetamol 1,650 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 15 mg/kg is 165 mg." },
          { t: "Cold bath to drop the fever fast", ok: false, harm: 10, why: "Causes distress; doesn't prevent seizures." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do toddlers seize with fever?", sec: "patho",
        teach: "Immature brain + rapid rise in temperature + genetic susceptibility → self-limiting seizure.",
        options: [
          { t: "An immature brain reacts to a rapid temperature rise, often with a family tendency", ok: true, why: "Explains why it is harmless and outgrown.", ref: "Chapter pathophysiology" },
          { t: "Fever damages the brain", ok: false, why: "Simple febrile seizures cause no brain damage." },
          { t: "It's always meningitis", ok: false, why: "Most have a simple viral or ear source." },
          { t: "Teething", ok: false, why: "Teething is not a cause of seizures." }
        ] },
      { type: "choose", tag: "Counsel", q: "The parents ask about prevention and the future.", sec: "glance",
        teach: "Recurrence about 30%; epilepsy risk only slightly raised. Paracetamol for comfort only — does not prevent recurrence. Teach first aid: recovery position, nothing in the mouth, time it; come if over 5 minutes. (STG suggests oral diazepam for 3 days in some cases; AAP and NICE advise against prophylaxis.)",
        options: [
          { t: "Harmless; ~30% recur; paracetamol doesn't prevent it; first aid — side position, time it, seek help at 5 minutes", ok: true, why: "Accurate reassurance and a plan.", ref: "AAP; NICE; chapter" },
          { t: "Give paracetamol round the clock to prevent seizures", ok: false, harm: 10, pit: "prophylaxis", why: "It doesn't prevent recurrence." },
          { t: "He will have epilepsy", ok: false, harm: 10, why: "Risk is only slightly raised." },
          { t: "Hold him down during the next one", ok: false, harm: 10, why: "Recovery position, don't restrain." }
        ] }
    ],
    debrief: `<ul><li><b>Simple:</b> generalised, &lt; 15 min, once in 24 h, full recovery. Complex: focal, long or repeated.</li>
      <li><b>LP</b> only for meningeal signs, &lt; 12 months unimmunised, or antibiotic-pretreated.</li>
      <li><b>Fitting 5 min+:</b> buccal midazolam 0.3 mg/kg or rectal diazepam 0.5 mg/kg (max 10 mg).</li>
      <li><b>Treat the source;</b> paracetamol for comfort only.</li>
      <li><b>No routine EEG, imaging or prophylaxis;</b> teach first aid; ~30% recur.</li></ul>`
  });

  /* ===================== 3. Adult food-poisoning diarrhoea ===================== */
  add({
    id: "ge-adult-wedding", chapter: "ge-adult", chapterTitle: "Diarrhoea & Gastroenteritis — Adults",
    title: "After the wedding feast", teaser: "Twelve guests vomiting and with watery diarrhoea the morning after a village wedding. Fluids for all — antibiotics for almost none.", specialty: "Primary care", hue: 160, level: 2, diff: 2, band: 2,
    badge: "Fluids First", diagnosis: "Acute watery diarrhoea (shared-meal food poisoning) with some dehydration",
    patient: "Man, 40 years, 60 kg", setting: "Grade 1 BHU",
    vitals: { Pulse: "108", BP: "104/70", Temp: "37.4 °C" }, start: 55, target: 26,
    objectives: [
      { t: "Assess hydration", stages: [3] },
      { t: "Rehydrate by plan", stages: [4] },
      { t: "Use antibiotics and loperamide correctly", stages: [5, 7] },
      { t: "Spot red flags", stages: [8] }
    ],
    pitfalls: [
      { id: "abx-watery", t: "Antibiotics for ordinary watery diarrhoea." },
      { id: "loperamide-blood", t: "Loperamide with blood or fever." },
      { id: "miss-surgical", t: "Missing a surgical or cardiac cause." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 40-year-old (60 kg) and 11 other guests developed <b>vomiting and watery diarrhoea</b> 6–10 hours after a village wedding feast.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Blood in stool, fever?", a: "<b>No blood; mild fever.</b>", k: "key", why: "Dysentery needs antibiotics.", sec: "glance" },
        { t: "How many stools, urine?", a: "<b>8 watery stools; little urine.</b>", k: "key", why: "Dehydration.", sec: "glance" },
        { t: "Abdominal pain pattern", a: "Crampy, generalised, relieved by stool.", k: "key", why: "Exclude surgical abdomen.", sec: "glance" },
        { t: "Medicines (diuretics, metformin)?", a: "None.", k: "ok", why: "Hold while dehydrated.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse, BP lying and standing, mucosa", a: "<b>Pulse 108, postural drop 15 mmHg, dry mouth.</b>", k: "key", why: "Some dehydration.", sec: "glance" },
        { t: "Abdomen", a: "Soft, mildly tender everywhere, no guarding.", k: "key", why: "No peritonism.", sec: "glance" },
        { t: "Mental state", a: "Alert.", k: "ok", why: "Confusion = severe.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "5.6 mmol/L.", k: "ok", why: "Screen.", sec: "invest" },
        { t: "Count the cases and notify", tier: 1, tat: 5, a: "<b>12 ill from one meal.</b>", k: "key", why: "Outbreak notification.", sec: "overview" },
        { t: "Stool culture for everyone", tier: 3, tat: 2880, a: "Not needed for each.", k: "low", why: "Only for dysentery, severe or prolonged cases.", sec: "invest" }
      ] },
      { type: "choose", tag: "Hydration", q: "Pulse 108, postural drop, dry mouth, alert, drinking. Hydration?", sec: "glance",
        teach: "Assess pulse, BP lying and standing, mucosa, urine. Some dehydration: Plan B. Severe (shock, confusion, can't drink): Plan C IV.",
        options: [
          { t: "Some dehydration (Plan B)", ok: true, why: "Tachycardia and postural drop, but alert and drinking.", ref: "WHO; Bhutan STG" },
          { t: "No dehydration", ok: false, harm: 10, why: "He has clear signs of dehydration." },
          { t: "Severe dehydration", ok: false, why: "Alert and drinking — not severe." },
          { t: "Can't tell without blood tests", ok: false, why: "Hydration is a bedside assessment." }
        ] },
      { type: "choose", tag: "Fluids", q: "Plan B for 60 kg?", sec: "manage", heal: 15,
        teach: "Plan B: ORS 75 mL/kg over 4 hours (60 kg → 4.5 L), then reassess; then 200–400 mL after each loose stool. Ondansetron 4–8 mg if vomiting stops oral rehydration.",
        options: [
          { t: "ORS 4.5 L (75 mL/kg) over 4 hours, then reassess; ondansetron if vomiting blocks drinking", ok: true, why: "ORS corrects some dehydration safely.", ref: "Chapter; WHO" },
          { t: "ORS 450 mL over 4 hours", ok: false, harm: 20, pit: "dose-error", why: "A tenfold error — 75 mL/kg is 4.5 L." },
          { t: "Soft drinks and fruit juice", ok: false, harm: 10, why: "Sugary drinks worsen diarrhoea." },
          { t: "Stop eating and drinking to rest the gut", ok: false, harm: 15, why: "There is no need to rest the gut." }
        ] },
      { type: "choose", tag: "Antibiotic?", q: "Should he get an antibiotic?", sec: "glance",
        teach: "Antibiotic only for dysentery (blood + fever), cholera with dehydration, severe illness, immunocompromise, elderly with fever. Not for ordinary watery diarrhoea.",
        options: [
          { t: "No — watery shared-meal diarrhoea settles with fluids", ok: true, why: "Antibiotics don't help and cause harm.", ref: "Chapter; IDSA 2017" },
          { t: "Ciprofloxacin for everyone", ok: false, harm: 15, pit: "abx-watery", why: "Not indicated for watery diarrhoea." },
          { t: "Metronidazole for everyone", ok: false, harm: 10, pit: "abx-watery", why: "Metronidazole is not indicated here." },
          { t: "Antibiotics to stop spread", ok: false, harm: 10, pit: "abx-watery", why: "Hand hygiene, not antibiotics, stops spread." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do symptoms start within hours of a shared meal?", sec: "overview",
        teach: "Onset 1–6 h suggests preformed toxins (S. aureus, Bacillus cereus in reheated rice); 12–48 h suggests norovirus. Many ill after one meal.",
        options: [
          { t: "Toxins already made in the food act within hours, before any infection grows", ok: true, why: "Explains why antibiotics don't help.", ref: "Chapter" },
          { t: "Allergy to wedding food", ok: false, why: "Many ill together = toxin or virus." },
          { t: "Always cholera", ok: false, why: "Cholera is profuse rice-water stools." },
          { t: "Alcohol alone", ok: false, why: "Toxins in food explain it." }
        ] },
      { type: "choose", tag: "Loperamide", q: "He asks for loperamide. Another guest has blood in her stool and fever.", sec: "manage",
        teach: "Loperamide 4 mg then 2 mg per loose stool (max 16 mg/day) for watery diarrhoea in adults without fever or blood. Never with blood or fever. Dysentery: ciprofloxacin 500 mg BD (STG 7 days; WHO/IDSA 3 days; stocked from district hospitals), azithromycin if pregnant or resistant.",
        options: [
          { t: "Loperamide is acceptable for him if no blood or fever; she needs dysentery treatment, not loperamide", ok: true, why: "Loperamide in dysentery can cause toxic megacolon.", ref: "Chapter; IDSA 2017" },
          { t: "Loperamide for both", ok: false, harm: 20, pit: "loperamide-blood", why: "Never with blood or fever." },
          { t: "Loperamide 40 mg", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 4 mg then 2 mg." },
          { t: "No treatment for her", ok: false, harm: 15, why: "Dysentery needs an antibiotic." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p><b>A 66-year-old guest</b> with 'diarrhoea' has constant right lower abdominal pain, guarding and no other guests' symptoms.</p>", q: "What do you think?", sec: "glance",
        teach: "Red flags: shock, confusion, AKI; severe pain or distension; over 7 days, weight loss, age over 65; recent antibiotics. Don't miss appendicitis, MI, sepsis behind 'gastroenteritis'.",
        options: [
          { t: "Possible appendicitis or another surgical abdomen — refer", ok: true, why: "Localised pain with guarding isn't gastroenteritis.", ref: "Chapter red flags" },
          { t: "Same food poisoning — ORS", ok: false, harm: 20, pit: "miss-surgical", why: "Guarding and localised pain are red flags." },
          { t: "Loperamide", ok: false, harm: 20, pit: "miss-surgical", why: "Masks a surgical problem." },
          { t: "Review next week", ok: false, harm: 20, pit: "miss-surgical", why: "Surgical abdomen needs urgent care." }
        ] }
    ],
    debrief: `<ul><li><b>Assess hydration:</b> pulse, BP lying/standing, mucosa, urine.</li>
      <li><b>Plan A</b> ORS 200–400 mL per stool; <b>Plan B</b> 75 mL/kg over 4 h; <b>Plan C</b> RL 30 mL/kg in 30 min then 70 mL/kg.</li>
      <li><b>No antibiotics</b> for watery diarrhoea; only dysentery, cholera with dehydration, severe, immunocompromised, elderly with fever.</li>
      <li><b>Loperamide</b> only without blood or fever.</li>
      <li><b>Red flags:</b> localised pain, guarding, shock, confusion, age &gt; 65, &gt; 7 days.</li></ul>`
  });

  /* ===================== 4. Adult chickenpox ===================== */
  add({
    id: "chickenpox-teacher", chapter: "chickenpox-child", chapterTitle: "Chickenpox & Shingles",
    title: "The teacher caught it too", teaser: "A 28-year-old teacher whose pupils have chickenpox has fever and a vesicular rash for 18 hours. In adults it is not mild.", specialty: "Primary care", hue: 0, level: 2, diff: 2, band: 2,
    badge: "Within 24 Hours", diagnosis: "Adult chickenpox",
    patient: "Man, 28 years", setting: "Grade 1 BHU, Trashiyangtse",
    vitals: { Temp: "38.4 °C", Pulse: "96", RR: "18", SpO2: "98%" }, start: 55, target: 23,
    objectives: [
      { t: "Recognise chickenpox and who is at risk", stages: [3] },
      { t: "Give aciclovir to adults early", stages: [4] },
      { t: "Spot complications and manage exposures", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "no-aciclovir", t: "No aciclovir for an adult within 24 h." },
      { id: "aspirin", t: "Aspirin in chickenpox." },
      { id: "miss-pneumonia", t: "Missing varicella pneumonia." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 28-year-old teacher has had <b>fever and an itchy vesicular rash</b> on the trunk for <b>18 hours</b>. Several of his pupils have chickenpox.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Rash timing and spread", a: "<b>Started on the trunk 18 hours ago, spreading.</b>", k: "key", why: "Aciclovir works within 24 h.", sec: "manage" },
        { t: "Cough, breathlessness, smoker?", a: "<b>No cough; smokes 10 a day.</b>", k: "key", why: "Smokers risk varicella pneumonia.", sec: "presentation" },
        { t: "Pregnant partner, newborn, immunocompromised at home?", a: "Wife is 12 weeks pregnant.", k: "key", why: "Exposure management.", sec: "manage" },
        { t: "Previous chickenpox", a: "Never had it.", k: "ok", why: "Primary infection.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Rash", a: "<b>Papules, vesicles and early crusts — different stages; mouth ulcers.</b>", k: "key", why: "Classic crops.", sec: "presentation" },
        { t: "Chest", a: "Clear; SpO₂ 98%.", k: "key", why: "Pneumonia check.", sec: "presentation" },
        { t: "Skin around lesions", a: "No spreading redness.", k: "ok", why: "Secondary infection.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 2, a: "<b>Typical crops at different stages.</b>", k: "key", why: "No test needed.", sec: "invest" },
        { t: "Chest X-ray", tier: 3, tat: 240, a: "Only if respiratory symptoms.", k: "low", why: "Not needed now.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Vesicles at different stages, trunk first, exposure to pupils with chickenpox.", sec: "presentation",
        teach: "Chickenpox: fever then itchy crops — papules → vesicles → pustules → crusts, different stages, trunk first, mucosa involved. Mild in most children; dangerous in adults, pregnancy, newborns, immunocompromised.",
        options: [
          { t: "Adult chickenpox — higher risk of complications than in children", ok: true, why: "Typical rash plus exposure; adults need treatment.", ref: "Bhutan STG 16.1.3" },
          { t: "Hand, foot and mouth disease", ok: false, why: "That affects hands, feet and mouth of young children." },
          { t: "Impetigo", ok: false, why: "No honey crusts; vesicles everywhere." },
          { t: "Insect bites", ok: false, why: "Fever and vesicles at different stages." }
        ] },
      { type: "choose", tag: "Aciclovir", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Adults/adolescents: aciclovir 800 mg five times daily for 7 days, started within 24 h; paracetamol, calamine, antihistamine, short nails; no aspirin.",
        options: [
          { t: "Aciclovir 800 mg five times daily for 7 days, paracetamol, calamine; no aspirin", ok: true, why: "Started within 24 h it shortens illness and cuts complications.", ref: "Bhutan STG 16.1.3" },
          { t: "Calamine only, as for a child", ok: false, harm: 15, pit: "no-aciclovir", why: "Adults within 24 h should get aciclovir." },
          { t: "Aciclovir 8,000 mg five times daily", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 800 mg." },
          { t: "Aspirin for fever", ok: false, harm: 20, pit: "aspirin", why: "Aspirin carries a risk of Reye syndrome." }
        ] },
      { type: "choose", tag: "Why?", q: "Why can chickenpox come back as shingles later?", sec: "patho",
        teach: "VZV primary infection → virus dormant in dorsal root ganglia → reactivation (age, immunosuppression) → shingles in a dermatome.",
        options: [
          { t: "The virus hides in nerve roots and can reactivate years later", ok: true, why: "Explains dermatomal shingles.", ref: "Chapter pathophysiology" },
          { t: "It's a new infection each time", ok: false, why: "Shingles is reactivation, not new infection." },
          { t: "Shingles comes from bacteria", ok: false, why: "Shingles is the same varicella virus." },
          { t: "It never recurs", ok: false, why: "It can reactivate as shingles." }
        ] },
      { type: "choose", tag: "Breathless", scene: "<p><b>Day 4</b>: he returns with cough and breathlessness; RR 28, SpO₂ 91%.</p>", vitals: { RR: "28", SpO2: "91%" }, q: "What now?", sec: "presentation",
        teach: "Varicella pneumonia (adults, smokers, pregnancy): oxygen, IV aciclovir 10 mg/kg 8-hourly; refer.",
        options: [
          { t: "Varicella pneumonia: oxygen and urgent referral for IV aciclovir 10 mg/kg 8-hourly", ok: true, why: "Can be fatal in adults and smokers.", ref: "Bhutan STG; chapter" },
          { t: "Cough syrup", ok: false, harm: 25, pit: "miss-pneumonia", why: "Hypoxia needs referral, not syrup." },
          { t: "Continue oral treatment at home", ok: false, harm: 20, pit: "miss-pneumonia", why: "SpO₂ 91% needs IV therapy." },
          { t: "Amoxicillin only", ok: false, harm: 15, pit: "miss-pneumonia", why: "Viral pneumonia needs aciclovir." }
        ] },
      { type: "choose", tag: "Wife", q: "His wife (12 weeks pregnant) has never had chickenpox. What?", sec: "manage",
        teach: "Exposure in pregnancy/immunocompromised/newborn: check immunity; VZIG if available, otherwise aciclovir days 7–14 after exposure. Pregnancy with chickenpox: oral aciclovir and refer.",
        options: [
          { t: "Refer her for immunity check and VZIG, or aciclovir days 7–14 after exposure", ok: true, why: "Chickenpox in pregnancy is dangerous for mother and fetus.", ref: "Chapter; RCOG" },
          { t: "Nothing until she gets a rash", ok: false, harm: 15, why: "Post-exposure protection works best early." },
          { t: "Give her the vaccine now", ok: false, harm: 15, why: "Live vaccine is contraindicated in pregnancy." },
          { t: "Aspirin as prophylaxis", ok: false, harm: 20, pit: "aspirin", why: "Aspirin has no role and is harmful." }
        ] },
      { type: "choose", tag: "Work", q: "When can he return to school?", sec: "overview",
        teach: "Infectious from 2 days before the rash until all lesions crust.",
        options: [
          { t: "When all lesions have crusted over", ok: true, why: "He is infectious until then.", ref: "Chapter" },
          { t: "Tomorrow if fever settles", ok: false, why: "Still infectious until crusted." },
          { t: "After 1 month", ok: false, why: "Crusting usually takes about a week." },
          { t: "When scars disappear", ok: false, why: "Crusting is the end of infectivity." }
        ] }
    ],
    debrief: `<ul><li><b>Children:</b> supportive — paracetamol, calamine, antihistamine; never aspirin.</li>
      <li><b>Adults/teens:</b> aciclovir 800 mg 5×/day × 7 days within 24 h.</li>
      <li><b>Pneumonia</b> (adults, smokers, pregnancy) → IV aciclovir 10 mg/kg 8-hourly.</li>
      <li><b>Exposed pregnant women:</b> immunity check, VZIG or aciclovir days 7–14.</li>
      <li><b>Infectious</b> until all lesions crust. Shingles = reactivation.</li></ul>`
  });

  /* ===================== 5. Bead in the nose ===================== */
  add({
    id: "nose-bead-paro", chapter: "ent-foreignbody", chapterTitle: "Foreign bodies in ear and nose; earwax",
    title: "A smelly nostril", teaser: "A 3-year-old has had a foul discharge from one nostril for 2 weeks. A torch shows a white bead. One good attempt — or make it worse.", specialty: "ENT", hue: 190, level: 2, diff: 2, band: 2,
    badge: "Mother's Kiss", diagnosis: "Nasal foreign body (bead)",
    patient: "Girl, 3 years", setting: "Grade 1 BHU, Paro",
    vitals: { Temp: "36.9 °C", Pulse: "104" }, start: 55, target: 23,
    objectives: [
      { t: "Suspect a foreign body from one-sided discharge", stages: [3] },
      { t: "Remove it safely", stages: [4, 5] },
      { t: "Recognise emergencies and know when to refer", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "forceps-round", t: "Forceps on a round object." },
      { id: "battery-delay", t: "Delaying button battery removal." },
      { id: "irrigate-seed", t: "Irrigating seeds or beans." },
      { id: "repeat-attempt", t: "Repeated attempts in a struggling child." }
    ],
    intro: "<p>A 3-year-old has had a <b>smelly discharge from the right nostril</b> for 2 weeks. Antibiotic drops haven't helped.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "One side or both?", a: "<b>Only the right side, foul and sometimes bloody.</b>", k: "key", why: "One-sided discharge suggests a foreign body.", sec: "presentation" },
        { t: "Plays with beads, batteries?", a: "<b>Plays with her sister's bead necklace.</b>", k: "key", why: "Likely object; exclude battery.", sec: "overview" },
        { t: "Breathing problems, choking episode?", a: "None.", k: "key", why: "Exclude inhalation.", sec: "invest" },
        { t: "Since birth?", a: "No.", k: "ok", why: "Choanal atresia is from birth.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine (good light).", items: [
        { t: "Right nostril with a torch", a: "<b>White round bead, foul mucus.</b>", k: "key", why: "Confirms the foreign body.", sec: "presentation" },
        { t: "Left nostril and both ears", a: "<b>Clear.</b>", k: "key", why: "Look for a second object.", sec: "presentation" },
        { t: "Chest", a: "Clear.", k: "ok", why: "Inhaled object.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Good light and nasal speculum", tier: 1, tat: 2, a: "<b>Bead seen clearly.</b>", k: "key", why: "Usually no tests needed.", sec: "invest" },
        { t: "X-ray", tier: 2, tat: 60, a: "Not needed.", k: "low", why: "Only if a battery or metal may have been swallowed or inhaled.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "Why was this missed for 2 weeks?", sec: "presentation",
        teach: "Chronic one-sided, foul or blood-stained nasal discharge in a child suggests a forgotten foreign body; always examine both nostrils and ears.",
        options: [
          { t: "One-sided foul discharge in a toddler is a foreign body until proven otherwise — look with a light", ok: true, why: "Prevents weeks of useless antibiotics.", ref: "Bhutan STG; chapter" },
          { t: "It was sinusitis", ok: false, why: "Sinusitis is usually bilateral." },
          { t: "Normal cold", ok: false, why: "Colds are bilateral and short." },
          { t: "Antibiotics needed longer", ok: false, harm: 10, why: "The object must come out." }
        ] },
      { type: "choose", tag: "First try", q: "She is cooperative with her mother. First method?", sec: "glance",
        teach: "Nose, cooperative child: 'mother's kiss' first — block the other nostril, mother seals her mouth over the child's and gives one short sharp puff; about 60% success, no reported harm.",
        options: [
          { t: "Mother's kiss: block the left nostril; mother gives one short, sharp puff into the mouth", ok: true, why: "Safe, often successful, no instruments.", ref: "Cochrane; chapter" },
          { t: "Forceps on the bead", ok: false, harm: 15, pit: "forceps-round", why: "Forceps push round objects deeper." },
          { t: "Flush with water", ok: false, harm: 15, pit: "irrigate-seed", why: "Risk of aspiration; beads don't flush out." },
          { t: "Push it back into the throat", ok: false, harm: 25, why: "Pushing it back risks inhalation." }
        ] },
      { type: "choose", tag: "Hook", q: "Mother's kiss fails. Next?", sec: "manage",
        teach: "Wrap the child so they can't move; good light; one attempt with a smooth blunt hook (straightened paper clip with a smooth bent end) passed behind the object, twist and pull. If not easy, refer — may need general anaesthetic.",
        options: [
          { t: "Wrap her, good light, one attempt with a blunt hook passed behind the bead; refer if it fails", ok: true, why: "A hook pulls round objects forward.", ref: "Bhutan STG" },
          { t: "Keep trying until it comes out", ok: false, harm: 20, pit: "repeat-attempt", why: "Repeated attempts cause bleeding and swelling." },
          { t: "Forceps grip", ok: false, harm: 15, pit: "forceps-round", why: "Round objects slip deeper." },
          { t: "Leave it and give antibiotics", ok: false, harm: 15, why: "The object must be removed." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a clumsy first attempt make things worse?", sec: "patho",
        teach: "Round object, frightened child, forceps → object pushed deeper; canal or septum bleeds and swells → further attempts fail → general anaesthetic.",
        options: [
          { t: "Pushing deeper causes bleeding and swelling, so the next attempt needs anaesthesia", ok: true, why: "Explains one good attempt.", ref: "Chapter" },
          { t: "Beads dissolve", ok: false, why: "Beads do not dissolve in the nose." },
          { t: "Children forget", ok: false, why: "Trauma from attempts is the problem." },
          { t: "It never matters", ok: false, why: "Failed attempts often lead to general anaesthesia." }
        ] },
      { type: "choose", tag: "Battery", scene: "<p><b>Another child</b> pushed a shiny button battery into her nose 1 hour ago.</p>", q: "What now?", sec: "staging",
        teach: "Button battery in the nose or ear is an emergency — chemical burns within hours (septal perforation); remove immediately; refer at once if you can't.",
        options: [
          { t: "Emergency: remove immediately or refer at once", ok: true, why: "Batteries burn through tissue within hours.", ref: "Chapter; STG" },
          { t: "Book an ENT appointment next week", ok: false, harm: 25, pit: "battery-delay", why: "Septal perforation within hours." },
          { t: "Saline drops and wait", ok: false, harm: 20, pit: "battery-delay", why: "Remove the battery now, not later." },
          { t: "Leave it; it will fall out", ok: false, harm: 25, pit: "battery-delay", why: "The battery causes an ongoing chemical burn." }
        ] },
      { type: "choose", tag: "Ear", scene: "<p><b>A 6-year-old</b> has a dried bean in his ear canal.</p>", q: "What should you avoid?", sec: "manage",
        teach: "Do not irrigate seeds, beans or vegetable matter — they swell. Live insect: drown with oil first. Use a blunt hook; refer if not easy or against the drum.",
        options: [
          { t: "Don't irrigate — beans swell; one hook attempt or refer", ok: true, why: "Water makes the bean swell and wedge.", ref: "Bhutan STG" },
          { t: "Syringe it out with water", ok: false, harm: 15, pit: "irrigate-seed", why: "Beans swell with water and wedge." },
          { t: "Forceps", ok: false, harm: 10, pit: "forceps-round", why: "Forceps push a round bean deeper." },
          { t: "Cotton bud to push it out", ok: false, harm: 15, why: "Pushes it toward the drum." }
        ] }
    ],
    debrief: `<ul><li><b>One-sided foul nasal discharge</b> in a child = foreign body until proven otherwise.</li>
      <li><b>Mother's kiss</b> first; then wrap, light, one hook attempt behind the object.</li>
      <li><b>No forceps</b> on round objects; <b>no irrigation</b> of seeds or beans.</li>
      <li><b>Button battery</b> = emergency removal.</li>
      <li><b>Refer</b> after a failed attempt, uncooperative child, deep object or bleeding.</li></ul>`
  });
})();
