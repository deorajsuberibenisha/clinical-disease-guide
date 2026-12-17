/* Clinical Quest cases, set 41 (17 Dec 2026): district hospital cases (band 3) —
   shoulder dystocia, orbital cellulitis in a child, exertional heatstroke,
   high-voltage electrical injury, near-hanging.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Shoulder dystocia ===================== */
  add({
    id: "shoulder-dystocia-district", chapter: "intrapartum-emergencies", chapterTitle: "Obstetric emergencies in labour (shoulder dystocia, cord prolapse, inversion, rupture, AFE)",
    title: "The turtle sign", teaser: "The head is born — then pulls back tight against the perineum. The shoulders are stuck. Every second counts, and the instinctive pull is the wrong move.", specialty: "Obstetrics", hue: 330, level: 3, diff: 3, band: 3,
    badge: "Legs Back, Press Above", diagnosis: "Shoulder dystocia",
    patient: "Woman, 31 years, gestational diabetes, 40 weeks", setting: "District hospital labour room",
    vitals: { "Head-to-body": "0:30 min", Pulse: "104", BP: "128/80" }, start: 40, target: 18,
    objectives: [
      { t: "Recognise and call", stages: [3] },
      { t: "Do the right first manoeuvres", stages: [4, 5] },
      { t: "Handle cord prolapse and inversion", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "fundal-pressure", t: "Fundal pressure or strong traction." },
      { id: "cord-handle", t: "Handling the cord or waiting with a prolapse." },
      { id: "oxytocin-inversion", t: "Continuing oxytocin or pulling the placenta in inversion." }
    ],
    intro: "<p>A 31-year-old with <b>gestational diabetes</b> at 40 weeks has just delivered the baby's head. It <b>retracts against the perineum</b>; the next push doesn't deliver the shoulders.</p>",
    stages: [
      { type: "history", q: "Quick facts.", items: [
        { t: "Risk factors", a: "<b>Diabetes; estimated big baby.</b>", k: "key", why: "Macrosomia and diabetes.", sec: "overview" },
        { t: "Time of head delivery", a: "<b>Noted: 30 seconds ago.</b>", k: "key", why: "Note times.", sec: "manage" },
        { t: "Previous dystocia", a: "No.", k: "ok", why: "Risk factor.", sec: "overview" }
      ] },
      { type: "exam", q: "Look.", items: [
        { t: "Head", a: "<b>Turtle sign — retracted against the perineum.</b>", k: "key", why: "Classic sign.", sec: "overview" },
        { t: "Bladder", a: "Empty.", k: "ok", why: "Space.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "None — act", tier: 1, tat: 1, a: "<b>Clinical emergency.</b>", k: "key", why: "No time for tests.", sec: "manage" },
        { t: "Ultrasound", tier: 2, tat: 15, a: "Wastes minutes.", k: "harm", why: "Delays delivery.", sec: "manage" }
      ] },
      { type: "choose", tag: "Call", q: "What first?", sec: "manage",
        teach: "Call for help; announce 'shoulder dystocia'; note time of head delivery; stop pushing; no fundal pressure; no strong traction.",
        options: [
          { t: "Call for help, announce 'shoulder dystocia', note the time, stop pushing", ok: true, why: "Team and timing save the baby.", ref: "Merck" },
          { t: "Strong traction on the head", ok: false, harm: 25, pit: "fundal-pressure", why: "Causes brachial plexus injury." },
          { t: "Fundal pressure", ok: false, harm: 25, pit: "fundal-pressure", why: "Impacts the shoulder further." },
          { t: "Wait for the next contraction", ok: false, harm: 20, why: "Every minute of delay matters." }
        ] },
      { type: "choose", tag: "Manoeuvre", q: "First manoeuvres?", sec: "manage", heal: 15,
        teach: "McRoberts (thighs flexed hard onto the abdomen) + suprapubic pressure; episiotomy if needed for access.",
        options: [
          { t: "McRoberts (legs flexed back) plus suprapubic pressure", ok: true, why: "Frees most shoulder dystocias.", ref: "Merck" },
          { t: "Fundal pressure with McRoberts", ok: false, harm: 25, pit: "fundal-pressure", why: "Never apply fundal pressure." },
          { t: "Pull harder downwards", ok: false, harm: 25, pit: "fundal-pressure", why: "This causes brachial plexus injury." },
          { t: "Caesarean now", ok: false, harm: 15, why: "Manoeuvres first; Zavanelli is a last resort." }
        ] },
      { type: "choose", tag: "Next", q: "Still stuck after McRoberts and suprapubic pressure.", sec: "manage",
        teach: "Deliver posterior arm, or rotate (Rubin, Woods screw); posterior axillary traction; all-fours (Gaskin); clavicle fracture; Zavanelli + caesarean.",
        options: [
          { t: "Deliver the posterior arm or rotational manoeuvres; all-fours if needed", ok: true, why: "Next-line internal manoeuvres.", ref: "Merck" },
          { t: "Keep pulling", ok: false, harm: 25, pit: "fundal-pressure", why: "Strong traction injures the baby." },
          { t: "Give up and wait", ok: false, harm: 25, why: "The baby becomes hypoxic." },
          { t: "Push on the fundus", ok: false, harm: 25, pit: "fundal-pressure", why: "Never apply fundal pressure." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does McRoberts work?", sec: "patho",
        teach: "Anterior shoulder stuck behind the symphysis; flexing the hips flattens the sacrum and rotates the pelvis, freeing the shoulder; suprapubic pressure adducts it.",
        options: [
          { t: "It rotates the pelvis and flattens the sacrum, freeing the anterior shoulder behind the symphysis", ok: true, why: "Mechanics guide the manoeuvre.", ref: "Merck" },
          { t: "It speeds contractions", ok: false, why: "Mechanical, not hormonal." },
          { t: "It relaxes the baby", ok: false, why: "It changes pelvic geometry." },
          { t: "It doesn't work", ok: false, why: "It resolves many cases on its own." }
        ] },
      { type: "choose", tag: "Cord", scene: "<p><b>Another woman</b>: membranes rupture with a high head; a loop of cord is in the vagina; FHR 80.</p>", q: "What now?", sec: "manage",
        teach: "Cord prolapse: call for help; category 1 caesarean; lift the presenting part off the cord and keep it off (or fill bladder 500 mL); knee–chest or head-down left lateral; terbutaline 0.25 mg; minimal cord handling.",
        options: [
          { t: "Lift the presenting part off the cord, knee–chest position, fill the bladder, terbutaline, category 1 caesarean", ok: true, why: "Relieves cord compression until delivery.", ref: "Merck" },
          { t: "Push the cord back up", ok: false, harm: 25, pit: "cord-handle", why: "Handling the cord causes spasm." },
          { t: "Wait for full dilatation", ok: false, harm: 30, pit: "cord-handle", why: "The baby will die while waiting." },
          { t: "Oxytocin to speed labour", ok: false, harm: 25, why: "Oxytocin worsens cord compression." }
        ] },
      { type: "choose", tag: "Inversion", scene: "<p><b>After a birth</b>, cord traction brings a red mass to the introitus; she collapses.</p>", q: "What now?", sec: "manage",
        teach: "Uterine inversion: call help + anaesthetist; IV lines, fluids, blood; stop oxytocin; leave the placenta attached; push the uterus back.",
        options: [
          { t: "Stop oxytocin, leave the placenta attached, push the uterus back immediately, resuscitate", ok: true, why: "Quick replacement before the ring tightens.", ref: "Merck" },
          { t: "Pull the placenta off first", ok: false, harm: 25, pit: "oxytocin-inversion", why: "This causes massive bleeding." },
          { t: "Increase oxytocin", ok: false, harm: 25, pit: "oxytocin-inversion", why: "Stop oxytocin until replaced." },
          { t: "Pack and wait", ok: false, harm: 20, why: "Replace the uterus at once." }
        ] }
    ],
    debrief: `<ul><li><b>Shoulder dystocia:</b> call, announce, note time; McRoberts + suprapubic pressure; then posterior arm/rotation/all-fours. No fundal pressure, no strong traction.</li>
      <li><b>Cord prolapse:</b> lift presenting part off cord, knee–chest, fill bladder, terbutaline, category 1 caesarean.</li>
      <li><b>Inversion:</b> stop oxytocin, leave placenta, replace uterus, resuscitate.</li></ul>`
  });

  /* ===================== 2. Orbital cellulitis ===================== */
  add({
    id: "orbital-cellulitis-child", chapter: "orbital-cellulitis", chapterTitle: "Preseptal and Orbital Cellulitis",
    title: "The swollen eye after a cold", teaser: "A 7-year-old's eyelids are swollen shut after a week of a blocked nose. Can he move his eye? Four questions decide between oral tablets and the CT scanner.", specialty: "Ophthalmology", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Four Questions", diagnosis: "Orbital cellulitis from ethmoid sinusitis",
    patient: "Boy, 7 years, 22 kg", setting: "District hospital",
    vitals: { Temp: "38.9 °C", HR: "122", BP: "100/64" }, start: 50, target: 21,
    objectives: [
      { t: "Tell preseptal from orbital", stages: [3] },
      { t: "Admit, IV antibiotics at meningitis dose, image", stages: [4] },
      { t: "Know when surgery is needed", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "oral-orbital", t: "Oral antibiotics for orbital cellulitis." },
      { id: "dose-error", t: "Dose errors." },
      { id: "miss-surgery", t: "Missing surgical indications." }
    ],
    intro: "<p>A 7-year-old (22 kg) had a <b>blocked nose for a week</b>; now his <b>left eyelids are swollen</b> and red, with fever.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Vision", a: "<b>Blurred left eye.</b>", k: "key", why: "Reduced vision = orbital.", sec: "glance" },
        { t: "Pain moving the eye", a: "<b>Yes.</b>", k: "key", why: "Orbital sign.", sec: "glance" },
        { t: "Insect bite, stye, injury", a: "None.", k: "ok", why: "Preseptal causes.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Eye movements", a: "<b>Limited and painful.</b>", k: "key", why: "Orbital.", sec: "glance" },
        { t: "Proptosis, chemosis", a: "<b>Eye pushed forward; swollen conjunctiva.</b>", k: "key", why: "Orbital.", sec: "glance" },
        { t: "Visual acuity", a: "6/18 left.", k: "key", why: "Baseline; vision threat.", sec: "manage" },
        { t: "Neck stiffness, consciousness", a: "Normal.", k: "ok", why: "Intracranial spread.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT orbits and sinuses", tier: 3, tat: 240, a: "<b>Ethmoid sinusitis; small medial subperiosteal collection.</b>", k: "key", why: "Confirms orbital, finds abscess.", sec: "glance" },
        { t: "Blood culture, FBC", tier: 2, tat: 60, a: "WBC 18.", k: "ok", why: "Baseline.", sec: "manage" }
      ] },
      { type: "choose", tag: "Which?", q: "Reduced vision, painful limited movement, proptosis, chemosis.", sec: "glance",
        teach: "Four questions: normal vision? full painless movement? proptosis? normal white of eye? Any 'no' = orbital until CT proves otherwise. Ethmoid sinusitis ~90%.",
        options: [
          { t: "Orbital cellulitis", ok: true, why: "All four questions answer 'no'.", ref: "Merck; EyeWiki" },
          { t: "Preseptal cellulitis", ok: false, harm: 20, pit: "oral-orbital", why: "Vision and movement are affected." },
          { t: "Allergic swelling", ok: false, harm: 15, why: "Fever, proptosis and pain mean infection." },
          { t: "Conjunctivitis", ok: false, harm: 15, why: "Proptosis and limited movement." }
        ] },
      { type: "choose", tag: "Treat", q: "22 kg. Treatment?", sec: "manage", heal: 15,
        teach: "Admit; IV ceftriaxone at meningitis dose — child 100 mg/kg/day (22 kg → 2.2 g/day, e.g. 1.1 g 12-hourly; adult 2 g 12-hourly); add metronidazole if dental/anaerobic; vancomycin for trauma/MRSA. Switch to oral after 48 h of clear improvement.",
        options: [
          { t: "Admit; IV ceftriaxone 100 mg/kg/day (about 2.2 g/day in divided doses); eye and ENT review", ok: true, why: "Meningitis-dose cover for orbital infection.", ref: "Merck; Bhutan STG meningitis doses" },
          { t: "Oral co-amoxiclav at home", ok: false, harm: 25, pit: "oral-orbital", why: "Orbital cellulitis needs IV and admission." },
          { t: "Ceftriaxone 22 g/day", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 2.2 g/day." },
          { t: "Steroid eye drops", ok: false, harm: 15, why: "Steroid drops are not treatment." }
        ] },
      { type: "choose", tag: "Why?", q: "How does sinusitis reach the orbit?", sec: "patho",
        teach: "Ethmoid sinus separated from the orbit by the thin lamina papyracea and valveless veins → infection spreads behind the septum.",
        options: [
          { t: "Through the paper-thin wall and valveless veins between ethmoid sinus and orbit", ok: true, why: "Explains ethmoid source in ~90%.", ref: "EyeWiki; chapter" },
          { t: "From the tear duct", ok: false, why: "It spreads from the ethmoid sinus." },
          { t: "Through the blood only", ok: false, why: "Spread is direct, not only blood-borne." },
          { t: "From the skin", ok: false, why: "Skin-origin infection is preseptal." }
        ] },
      { type: "choose", tag: "Watch", q: "What do you monitor every few hours?", sec: "manage",
        teach: "Vision, pupils, eye movements, consciousness; surgery for falling vision, abscess, foreign body, intracranial spread, or no improvement in 48 h. Children < 9 with small medial abscess may be observed.",
        options: [
          { t: "Visual acuity, pupils, eye movement and consciousness", ok: true, why: "Falling vision means urgent surgery.", ref: "Merck; EyeWiki" },
          { t: "Temperature only", ok: false, harm: 15, pit: "miss-surgery", why: "Vision must be watched closely." },
          { t: "Nothing until day 3", ok: false, harm: 20, pit: "miss-surgery", why: "Vision can be lost in hours." },
          { t: "Weight", ok: false, why: "Vision and neuro checks are what matter." }
        ] },
      { type: "choose", tag: "Surgery", scene: "<p><b>At 24 hours</b> his vision falls to 6/60 with a sluggish pupil.</p>", q: "What now?", sec: "manage",
        teach: "Surgery (ENT/eye): falling vision, abscess, foreign body, intracranial spread, or no improvement in 48 h. MRI if cavernous sinus suspected.",
        options: [
          { t: "Urgent ENT/eye surgical drainage — transfer now", ok: true, why: "Optic nerve compression causes blindness.", ref: "Merck; EyeWiki" },
          { t: "Continue IV antibiotics and wait 48 h", ok: false, harm: 30, pit: "miss-surgery", why: "Falling vision needs surgery now." },
          { t: "Change to oral", ok: false, harm: 30, pit: "miss-surgery", why: "He's getting worse, not better." },
          { t: "Eye patch", ok: false, harm: 25, pit: "miss-surgery", why: "This is a threat to his vision." }
        ] }
    ],
    debrief: `<ul><li><b>Four questions:</b> vision, movement, proptosis, white of eye — any 'no' = orbital.</li>
      <li><b>Orbital:</b> admit, IV ceftriaxone at meningitis dose (child 100 mg/kg/day; adult 2 g 12-hourly), CT.</li>
      <li><b>Ethmoid sinusitis</b> is the source in ~90%.</li>
      <li><b>Surgery:</b> falling vision, abscess, intracranial spread, no improvement at 48 h.</li></ul>`
  });

  /* ===================== 3. Heatstroke ===================== */
  add({
    id: "heatstroke-recruit", chapter: "heat-illness", chapterTitle: "Heat Illness & Heatstroke",
    title: "Collapsed on the midday run", teaser: "A recruit in Gelephu collapses during a run, confused and aggressive. Rectal temperature 41.5 °C. Cool first — transport second.", specialty: "Emergency", hue: 15, level: 3, diff: 3, band: 3,
    badge: "Cool First", diagnosis: "Exertional heatstroke",
    patient: "Man, 24 years", setting: "District hospital, Gelephu",
    vitals: { "Rectal temp": "41.5 °C", Pulse: "142", BP: "98/56", RR: "32" }, start: 40, target: 110,
    objectives: [
      { t: "Recognise heatstroke", stages: [3] },
      { t: "Cool rapidly and support", stages: [4] },
      { t: "Avoid harms and watch complications", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "antipyretic", t: "Paracetamol or dantrolene." },
      { id: "slow-cool", t: "Slow cooling or transport before cooling." },
      { id: "overshoot", t: "Overshooting below 39 °C." }
    ],
    intro: "<p>A 24-year-old army recruit <b>collapsed at midday during a run</b> in Gelephu. He is <b>confused and aggressive</b>.</p>",
    stages: [
      { type: "history", q: "Ask companions.", items: [
        { t: "Activity and heat", a: "<b>10 km run in summer midday heat.</b>", k: "key", why: "Exertional heatstroke.", sec: "overview" },
        { t: "Seizure, vomiting", a: "Jerking briefly.", k: "key", why: "CNS dysfunction.", sec: "presentation" },
        { t: "Fever before the run", a: "No.", k: "ok", why: "Malaria, meningitis, sepsis.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Rectal temperature", a: "<b>41.5 °C.</b>", k: "key", why: "Core > 40 °C.", sec: "glance" },
        { t: "Mental state", a: "<b>Confused, aggressive, ataxic.</b>", k: "key", why: "Brain dysfunction.", sec: "presentation" },
        { t: "Skin", a: "Hot, still sweaty.", k: "ok", why: "Sweating may persist.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests (after cooling starts).", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>3.4 mmol/L.</b>", k: "key", why: "Treat hypoglycaemia.", sec: "manage" },
        { t: "CK, creatinine, potassium, clotting", tier: 2, tat: 90, a: "CK 6,800; K 5.6.", k: "key", why: "Rhabdomyolysis, AKI, DIC.", sec: "manage" },
        { t: "Malaria RDT", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "Consider in the south.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Core 41.5 °C, confused, after exertion in heat.", sec: "glance",
        teach: "Heatstroke = core temperature > 40 °C with brain dysfunction; exertional (young, active) or classic (elderly, heat waves). Heat exhaustion: < 40 °C, normal mental state.",
        options: [
          { t: "Exertional heatstroke", ok: true, why: "Core > 40 °C with CNS dysfunction after exertion.", ref: "Merck" },
          { t: "Heat exhaustion", ok: false, harm: 20, why: "Confusion makes it heatstroke." },
          { t: "Drunk", ok: false, harm: 20, why: "A core temperature of 41.5 isn't drink." },
          { t: "Epilepsy", ok: false, why: "Heat and hyperthermia explain it." }
        ] },
      { type: "choose", tag: "Cool", q: "What now?", sec: "manage", heal: 20,
        teach: "Cool immediately: cold/ice-water immersion (best); otherwise strip, spray tepid water and fan; ice packs as adjuncts. Target < 39 °C within 30 min; stop at ~39 °C. Oxygen, isotonic saline, treat hypoglycaemia; benzodiazepine for shivering.",
        options: [
          { t: "Cold-water immersion (or strip, spray and fan) now, oxygen, IV saline, glucose; stop cooling at 39 °C", ok: true, why: "Minutes of hyperthermia decide survival.", ref: "Merck" },
          { t: "Ambulance to referral hospital first", ok: false, harm: 25, pit: "slow-cool", why: "Cool first, transport second." },
          { t: "Paracetamol IV", ok: false, harm: 20, pit: "antipyretic", why: "Antipyretics don't work in heatstroke." },
          { t: "Ice packs alone under a blanket", ok: false, harm: 20, pit: "slow-cool", why: "Too slow; blanket traps heat." }
        ] },
      { type: "choose", tag: "Stop", q: "Temperature now 38.8 °C. Continue cooling?", sec: "manage",
        teach: "Stop cooling at about 39 °C to avoid overshoot hypothermia.",
        options: [
          { t: "Stop active cooling at about 39 °C; keep monitoring", ok: true, why: "Prevents overshoot hypothermia.", ref: "Merck" },
          { t: "Continue to 36 °C", ok: false, harm: 15, pit: "overshoot", why: "This risks overshoot hypothermia." },
          { t: "Dantrolene", ok: false, harm: 15, pit: "antipyretic", why: "Dantrolene has no role here." },
          { t: "Warm him up", ok: false, harm: 20, why: "He's still hot, not cold." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do organs fail in heatstroke?", sec: "patho",
        teach: "Heat gain exceeds loss; core > 40 °C → cytokine storm, gut leak → brain, muscle (rhabdomyolysis), liver, kidney, lung, heart failure; DIC.",
        options: [
          { t: "Extreme heat triggers a cytokine storm and gut leak, damaging brain, muscle, liver, kidney and clotting", ok: true, why: "Explains checking CK, creatinine, clotting.", ref: "Merck" },
          { t: "Dehydration only", ok: false, why: "Heat injury is systemic, not just fluid." },
          { t: "Infection", ok: false, why: "Heat itself causes the damage." },
          { t: "Low salt only", ok: false, why: "This is systemic heat injury." }
        ] },
      { type: "choose", tag: "Kidney", q: "CK 6,800, K 5.6, dark urine. Next?", sec: "manage",
        teach: "Manage rhabdomyolysis/AKI, liver failure and DIC; isotonic saline guided by perfusion; treat hyperkalaemia; refer.",
        options: [
          { t: "Rhabdomyolysis: IV saline to good urine output, treat hyperkalaemia, ECG, refer for monitoring", ok: true, why: "Prevents AKI and arrhythmia.", ref: "Merck; chapter" },
          { t: "Fluid restrict", ok: false, harm: 20, why: "Fluid restriction worsens AKI." },
          { t: "Potassium supplement", ok: false, harm: 25, why: "He's already hyperkalaemic." },
          { t: "Home tomorrow", ok: false, harm: 20, why: "Organ failure can follow." }
        ] }
    ],
    debrief: `<ul><li><b>Heatstroke:</b> core &gt; 40 °C + brain dysfunction; sweating may persist.</li>
      <li><b>Cool first:</b> cold-water immersion or spray + fan; target &lt; 39 °C in 30 min; stop at 39 °C.</li>
      <li><b>No antipyretics, no dantrolene.</b></li>
      <li><b>Check:</b> glucose, K, CK, creatinine, clotting — rhabdo, AKI, DIC.</li>
      <li><b>In the south:</b> consider malaria, meningitis, sepsis.</li></ul>`
  });

  /* ===================== 4. High-voltage injury ===================== */
  add({
    id: "electrical-lineman", chapter: "electrical-injury", chapterTitle: "Electrical & Lightning Injury",
    title: "Small burns, big injury", teaser: "A lineman touched an 11 kV line. He has small burns on one hand and a foot — and a forearm that's getting tight. The skin lies about what's underneath.", specialty: "Emergency", hue: 50, level: 3, diff: 3, band: 3,
    badge: "Urine, Not Formulas", diagnosis: "High-voltage electrical injury with rhabdomyolysis",
    patient: "Man, 32 years, 70 kg", setting: "District hospital",
    vitals: { Pulse: "112", BP: "124/78", SpO2: "98%", GCS: "15" }, start: 45, target: 80,
    objectives: [
      { t: "Scene safety and arrest care", stages: [3] },
      { t: "Fluids by urine output, watch compartments", stages: [4, 5] },
      { t: "Lightning and discharge rules", stages: [7] }
    ],
    pitfalls: [
      { id: "burn-formula", t: "Fluids by burn-area formula." },
      { id: "miss-compartment", t: "Missing compartment syndrome." },
      { id: "unsafe-scene", t: "Touching a victim on a live line." }
    ],
    intro: "<p>A 32-year-old lineman (70 kg) touched an <b>11 kV line</b>, was thrown 2 m, and is brought in. Small burns on his right hand and left foot; his <b>right forearm is swelling</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Voltage, contact path", a: "<b>11 kV; hand-to-foot.</b>", k: "key", why: "High voltage, crossing the heart.", sec: "overview" },
        { t: "Collapse, thrown, fall", a: "<b>Thrown 2 m; brief unconsciousness.</b>", k: "key", why: "Spine and head injury.", sec: "manage" },
        { t: "Tetanus vaccine", a: "Unknown.", k: "ok", why: "Prophylaxis for all.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Burns", a: "Small entry and exit wounds.", k: "key", why: "Surface underestimates depth.", sec: "glance" },
        { t: "Right forearm", a: "<b>Tense, painful on passive finger stretch.</b>", k: "key", why: "Compartment syndrome.", sec: "manage" },
        { t: "Spine", a: "Neck pain; collar applied.", k: "ok", why: "Fall injury.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG and monitoring", tier: 1, tat: 5, a: "<b>Sinus tachycardia; ectopics.</b>", k: "key", why: "Arrhythmia risk.", sec: "glance" },
        { t: "Urine colour, CK", tier: 2, tat: 60, a: "<b>Dark urine; CK 12,000.</b>", k: "key", why: "Rhabdomyolysis.", sec: "manage" }
      ] },
      { type: "choose", tag: "Scene", q: "At the scene, before touching him, what must happen? And if he arrests?", sec: "manage",
        teach: "Turn the power off first; don't approach a power line until switched off. CPR and defibrillation for VF.",
        options: [
          { t: "Power switched off first; then CPR and defibrillation for VF if needed", ok: true, why: "Rescuer safety, then resuscitation.", ref: "Merck" },
          { t: "Pull him off with bare hands", ok: false, harm: 25, pit: "unsafe-scene", why: "Rescuer gets electrocuted." },
          { t: "Use a wet stick", ok: false, harm: 20, pit: "unsafe-scene", why: "Water conducts electricity." },
          { t: "Wait for him to let go", ok: false, harm: 20, why: "Tetany prevents letting go." }
        ] },
      { type: "choose", tag: "Fluids", q: "Dark urine, CK 12,000. Fluid plan for 70 kg?", sec: "manage", heal: 15,
        teach: "Fluids titrated to urine 0.5–1 mL/kg/h (higher if myoglobinuria) — not burn-area formulas. 70 kg → at least 35–70 mL/h, aiming higher with myoglobin.",
        options: [
          { t: "IV crystalloid titrated to urine at least 0.5–1 mL/kg/h (35–70 mL/h), higher for myoglobinuria; catheter", ok: true, why: "Clears myoglobin, protects kidneys.", ref: "Merck" },
          { t: "Parkland formula by burn area", ok: false, harm: 20, pit: "burn-formula", why: "Surface burns underestimate injury." },
          { t: "Maintenance fluid only", ok: false, harm: 20, why: "Myoglobinuria needs more." },
          { t: "Fluid restriction", ok: false, harm: 25, why: "Restriction causes AKI with myoglobin." }
        ] },
      { type: "choose", tag: "Forearm", q: "Tense forearm, pain on passive stretch.", sec: "manage",
        teach: "Watch limbs; surgical decompression and debridement of dead muscle by surgeons; refer significant electrical burns to a burn unit.",
        options: [
          { t: "Compartment syndrome — urgent surgical decompression (fasciotomy)", ok: true, why: "Muscle dies within hours.", ref: "Merck" },
          { t: "Elevate and wait", ok: false, harm: 25, pit: "miss-compartment", why: "Delay causes muscle necrosis." },
          { t: "Tight bandage", ok: false, harm: 25, pit: "miss-compartment", why: "A tight bandage worsens pressure." },
          { t: "More analgesia only", ok: false, harm: 20, pit: "miss-compartment", why: "Analgesia alone masks the emergency." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are the skin burns small but the injury large?", sec: "patho",
        teach: "Current generates heat along its path; muscle, nerves and vessels underneath badly injured while the surface burn is small.",
        options: [
          { t: "Current heats deep tissues along its path while skin shows only entry and exit marks", ok: true, why: "Explains fluids by urine, not burn area.", ref: "Merck" },
          { t: "Skin is resistant to burns", ok: false, why: "The injury is deep heat damage." },
          { t: "Burns appear later", ok: false, why: "Deep injury is the issue." },
          { t: "It's just bruising", ok: false, why: "The real injury is muscle necrosis." }
        ] },
      { type: "choose", tag: "Lightning", scene: "<p><b>Lightning strikes</b> a group of farmers: one is talking, one is apparently dead.</p>", q: "Who first?", sec: "manage",
        teach: "Lightning mass casualty: treat the apparently dead first — they often recover with CPR or AED (reverse triage). Asystole or VF at the strike; feathered skin marks; temporary paralysis; ruptured eardrums.",
        options: [
          { t: "The apparently dead first — CPR/AED (reverse triage)", ok: true, why: "Lightning arrest often responds.", ref: "Merck; chapter" },
          { t: "The talking one first", ok: false, harm: 25, why: "Reverse triage in lightning." },
          { t: "Leave the dead one", ok: false, harm: 30, why: "Lightning arrest is often recoverable." },
          { t: "Wait for police", ok: false, harm: 25, why: "Start CPR now; don't wait." }
        ] }
    ],
    debrief: `<ul><li><b>Safety:</b> power off before touching.</li>
      <li><b>High voltage:</b> small burns hide deep muscle injury — rhabdomyolysis, compartments.</li>
      <li><b>Fluids by urine output</b> 0.5–1 mL/kg/h (more if myoglobinuria), not burn formulas.</li>
      <li><b>Compartment syndrome</b> → fasciotomy; tetanus cover; burn unit.</li>
      <li><b>Lightning:</b> reverse triage — treat the apparently dead first.</li></ul>`
  });

  /* ===================== 5. Near-hanging ===================== */
  add({
    id: "near-hanging-youth", chapter: "near-hanging", chapterTitle: "Near-hanging and strangulation",
    title: "Cut down in time", teaser: "A young man was cut down by his brother after hanging himself. He's breathing, hoarse and confused. The airway can close with little warning — and he needs more than a collar.", specialty: "Emergency", hue: 260, level: 3, diff: 3, band: 3,
    badge: "Admit for 24 Hours", diagnosis: "Incomplete hanging with laryngeal injury",
    patient: "Man, 22 years", setting: "District hospital",
    vitals: { GCS: "13", RR: "24", SpO2: "92%", Pulse: "110" }, start: 40, target: 22,
    objectives: [
      { t: "Protect spine and airway", stages: [3, 4] },
      { t: "Image and admit", stages: [5] },
      { t: "Suicide care", stages: [7] }
    ],
    pitfalls: [
      { id: "late-airway", t: "Delaying intubation with stridor or low GCS." },
      { id: "early-discharge", t: "Discharging before 24 hours." },
      { id: "skip-psych", t: "No psychiatric assessment." }
    ],
    intro: "<p>A 22-year-old was <b>cut down by his brother</b> after hanging from a beam with his feet touching the floor. He is <b>hoarse, confused</b> and breathing fast.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Drop or feet on ground?", a: "<b>Feet touching the floor (incomplete).</b>", k: "key", why: "Hypoxic injury; fracture less likely than with a drop.", sec: "overview" },
        { t: "Time hanging", a: "About 2 minutes.", k: "key", why: "Hypoxic brain injury.", sec: "overview" },
        { t: "Alcohol, tablets", a: "Alcohol.", k: "ok", why: "Co-ingestion.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Voice, stridor", a: "<b>Hoarse; soft stridor developing.</b>", k: "key", why: "Laryngeal injury.", sec: "manage" },
        { t: "Neck", a: "Ligature mark; tenderness; subcutaneous emphysema absent.", k: "key", why: "Laryngeal/vascular injury.", sec: "overview" },
        { t: "Chest", a: "Crackles at bases.", k: "ok", why: "Pulmonary oedema.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "SpO₂, glucose", tier: 1, tat: 2, a: "<b>92%; glucose 5.9.</b>", k: "key", why: "Hypoxia.", sec: "manage" },
        { t: "CT brain, C-spine, CT angiography neck (referral)", tier: 3, tat: 240, a: "Needed.", k: "key", why: "Standard imaging.", sec: "glance" }
      ] },
      { type: "choose", tag: "Spine", q: "First?", sec: "manage",
        teach: "Spinal precautions (collar); high-flow oxygen; airway can deteriorate with little warning.",
        options: [
          { t: "Collar, high-flow oxygen, call for airway help", ok: true, why: "Protects spine; supports oxygenation.", ref: "emDocs" },
          { t: "Sit him up and walk to X-ray", ok: false, harm: 20, why: "Walking risks spine and airway." },
          { t: "Remove collar to examine", ok: false, harm: 15, why: "Keep spinal precautions in place." },
          { t: "Wait for psychiatry", ok: false, harm: 20, why: "Medical stabilisation first." }
        ] },
      { type: "choose", tag: "Airway", q: "Stridor is worsening; GCS 13. Plan?", sec: "manage", heal: 15,
        teach: "Early intubation if stridor, progressing voice change, or GCS ≤ 8; judicious fluids (ARDS, cerebral oedema); pulmonary oedema: CPAP/PEEP.",
        options: [
          { t: "Early intubation by the most experienced person, before the airway closes", ok: true, why: "Laryngeal oedema progresses rapidly.", ref: "emDocs" },
          { t: "Observe until SpO₂ falls below 85%", ok: false, harm: 30, pit: "late-airway", why: "By then intubation may be impossible." },
          { t: "Furosemide for crackles", ok: false, harm: 15, why: "Oedema is non-cardiogenic." },
          { t: "Large fluid boluses", ok: false, harm: 15, why: "Judicious fluids — ARDS risk." }
        ] },
      { type: "choose", tag: "Admit", q: "After stabilisation?", sec: "manage",
        teach: "CT brain, CT C-spine, CT angiography, chest X-ray; admit all survivors ≥ 24 h — delayed pulmonary oedema and neurological deterioration; refer to a hospital with CT.",
        options: [
          { t: "Refer for CT brain, C-spine and neck angiography; admit at least 24 hours", ok: true, why: "Delayed oedema and vascular injury.", ref: "emDocs" },
          { t: "Home once talking", ok: false, harm: 25, pit: "early-discharge", why: "Admit all survivors for at least 24 h." },
          { t: "No imaging needed", ok: false, harm: 20, why: "Vascular and spinal injury." },
          { t: "Discharge to family in 4 hours", ok: false, harm: 25, pit: "early-discharge", why: "Deterioration can be delayed." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does incomplete hanging injure the brain?", sec: "patho",
        teach: "Incomplete hanging: venous congestion and arterial occlusion → hypoxic brain injury; laryngeal injury and carotid dissection possible.",
        options: [
          { t: "Neck compression blocks venous drainage and arterial flow, starving the brain of oxygen", ok: true, why: "Explains neuro monitoring.", ref: "emDocs" },
          { t: "Spinal cord cut", ok: false, why: "Cord transection needs a long drop." },
          { t: "Alcohol only", ok: false, why: "Compression causes hypoxia." },
          { t: "Fright", ok: false, why: "It is hypoxic brain injury." }
        ] },
      { type: "choose", tag: "Mind", q: "He recovers. Before discharge?", sec: "glance",
        teach: "Psychiatric assessment before discharge; hanging is the most common suicide method in Bhutan; family support; means restriction.",
        options: [
          { t: "Psychiatric assessment, safety plan with family, follow-up", ok: true, why: "High risk of repeat attempt.", ref: "Chapter" },
          { t: "Discharge with advice to cheer up", ok: false, harm: 25, pit: "skip-psych", why: "He needs psychiatric care." },
          { t: "Police report only", ok: false, harm: 15, pit: "skip-psych", why: "He needs care, not just a report." },
          { t: "Nothing", ok: false, harm: 25, pit: "skip-psych", why: "His suicide risk remains high." }
        ] }
    ],
    debrief: `<ul><li><b>Collar, O₂;</b> airway can close suddenly — intubate early with stridor, voice change or GCS ≤ 8.</li>
      <li><b>Image:</b> CT brain, C-spine, CT angiography neck, chest X-ray.</li>
      <li><b>Admit ≥ 24 h</b> — delayed pulmonary oedema, neuro decline.</li>
      <li><b>Judicious fluids;</b> no routine furosemide.</li>
      <li><b>Psychiatric assessment</b> before discharge.</li></ul>`
  });
})();
