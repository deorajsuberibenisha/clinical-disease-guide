/* Clinical Quest cases, set 68 (17 Dec 2026, session f75a768b): District MO paediatric cases (band 3) —
   childhood migraine, breath-holding spells, BRUE and safe sleep, leg pain red flags, Duchenne muscular dystrophy.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Childhood migraine ===================== */
  add({
    id: "migraine-skipped-lunch", chapter: "headache-child", chapterTitle: "Headache and migraine — children",
    title: "Headaches on school afternoons", teaser: "A 10-year-old gets throbbing headaches with nausea about three times a month, usually on afternoons she skipped lunch. Her mother wants a scan. Does she need one?", specialty: "Paediatrics", hue: 270, level: 3, diff: 2, band: 3,
    badge: "Meals, Sleep, Early Dose", diagnosis: "Migraine without aura (childhood)",
    patient: "Girl, 10, 30 kg", setting: "District hospital paediatric OPD, Gelephu",
    vitals: { BP: "102/64", HR: "84", Temp: "36.7 °C", Weight: "30 kg" }, start: 60, target: 145,
    objectives: [
      { t: "Diagnose migraine and decide on imaging", stages: [3] },
      { t: "Treat attacks with the right dose and lifestyle", stages: [4] },
      { t: "Recognise red flags and medication overuse", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Analgesic dose errors." },
      { id: "scan-all", t: "Scanning every headache." },
      { id: "aspirin", t: "Aspirin or opioids in children." }
    ],
    intro: "<p>A 10-year-old girl has <b>throbbing frontal headaches about three times a month</b>, with nausea and wanting to lie down — usually on school afternoons when she <b>skipped lunch</b>.</p>",
    stages: [
      { type: "history", q: "Ask (child and parent separately).", items: [
        { t: "Family history", a: "<b>Mother had migraines.</b>", k: "key", why: "Inherited tendency; no FHx is a scan trigger.", sec: "manage" },
        { t: "Triggers", a: "<b>Skipped lunch, late nights with phone.</b>", k: "key", why: "Skipped meals and irregular sleep.", sec: "patho" },
        { t: "Analgesic days per month", a: "About 3.", k: "ok", why: "Overuse check.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Fundi, fields, cranial nerves, gait", a: "<b>Normal.</b>", k: "key", why: "Abnormal neuro exam = MRI.", sec: "presentation" },
        { t: "Blood pressure (right cuff)", a: "102/64.", k: "key", why: "Exclude hypertension.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Headache diary 8 weeks", tier: 1, tat: 10080, a: "<b>Arranged.</b>", k: "key", why: "Diagnosis and follow-up.", sec: "presentation" },
        { t: "CT head", tier: 3, tat: 240, a: "Not indicated.", k: "harm", why: "No red flags; FHx present.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Throbbing, nausea, lie down, family history, normal exam.", sec: "presentation",
        teach: "Migraine and tension-type are the commonest primary headaches. Image (MRI) if abnormal neurological exam, mainly occipital headache, or migraine-type headache with no family history (STG); also thunderclap, fever, new deficit, altered consciousness, waking from sleep with vomiting.",
        options: [
          { t: "Migraine — no scan needed", ok: true, why: "Typical features, FHx, normal exam.", ref: "Bhutan STG 2024" },
          { t: "Brain tumour — CT today", ok: false, harm: 20, pit: "scan-all", why: "No red flags; normal exam." },
          { t: "Sinusitis — antibiotics", ok: false, harm: 15, why: "Episodic migraine pattern." },
          { t: "Attention-seeking", ok: false, harm: 15, why: "Real migraine with nausea." }
        ] },
      { type: "choose", tag: "Treat", q: "30 kg. Attack treatment?", sec: "manage", heal: 15,
        teach: "Rest in a dark room, fluids, snack. Paracetamol 15 mg/kg (30 kg → 450 mg; max 1 g) or ibuprofen 7.5–10 mg/kg (225–300 mg; max 400 mg), as early as possible; keep analgesic days low. Regular meals, 8–9 h sleep, diary, review 1–3 months. No aspirin under 16, no opioids.",
        options: [
          { t: "Paracetamol 450 mg (15 mg/kg) at first sign; regular meals, 8–9 h sleep, water, diary", ok: true, why: "Early correct dose plus trigger control.", ref: "Bhutan STG 2024" },
          { t: "Paracetamol 4,500 mg", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 15 mg/kg = 450 mg." },
          { t: "Aspirin", ok: false, harm: 20, pit: "aspirin", why: "No aspirin under 16 (Reye)." },
          { t: "Tramadol", ok: false, harm: 20, pit: "aspirin", why: "No opioids for childhood migraine." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do skipped meals matter?", sec: "patho",
        teach: "Inherited tendency; triggers (missed meals, poor sleep, dehydration, screens, stress) set off a brain-based attack with nausea and light sensitivity. STG: commonest triggers are skipped meals and irregular sleep.",
        options: [
          { t: "Triggers like hunger and poor sleep set off attacks in a susceptible brain", ok: true, why: "Explains lifestyle first.", ref: "Bhutan STG 2024" },
          { t: "Low sugar damages the brain", ok: false, why: "Hunger is a trigger, not damage." },
          { t: "Food allergy", ok: false, why: "Missed meals are the trigger." },
          { t: "Eye strain only", ok: false, why: "Migraine is a brain-based attack." }
        ] },
      { type: "choose", tag: "Other children", q: "Which is right?", sec: "scenarios",
        teach: "Morning headaches with vomiting and unsteady gait → urgent imaging. Daily headaches with daily paracetamol → medication overuse: stop for at least a month. Frequent migraine with asthma → avoid propranolol; lifestyle and CBT.",
        options: [
          { t: "Morning vomiting + unsteady gait → urgent imaging; daily paracetamol → stop (overuse)", ok: true, why: "Red flags and overuse handled correctly.", ref: "NICE CG150; Bhutan STG" },
          { t: "Propranolol for a child with asthma", ok: false, harm: 20, why: "Propranolol must be avoided in asthma." },
          { t: "More paracetamol for daily headache", ok: false, harm: 15, why: "Medication overuse headache." },
          { t: "Reassure the ataxic child", ok: false, harm: 30, why: "Red flags need urgent imaging." }
        ] }
    ],
    debrief: `<ul><li><b>Image only</b> for abnormal neuro exam, occipital headache, or no family history (+ red flags).</li>
      <li><b>Paracetamol 15 mg/kg</b> or ibuprofen 7.5–10 mg/kg early; no aspirin, no opioids.</li>
      <li><b>Meals, 8–9 h sleep, fluids, diary.</b></li>
      <li><b>Overuse:</b> stop analgesics; propranolol not in asthma.</li></ul>`
  });

  /* ===================== 2. Breath-holding spells ===================== */
  add({
    id: "breath-holding-tantrum", chapter: "breath-holding-spells", chapterTitle: "Breath-Holding Spells",
    title: "Blue and jerking after a tantrum", teaser: "An 18-month-old cried hard, went silent, turned blue, went limp and jerked twice. His mother is sure it's epilepsy. The trigger tells the story — and a cheap medicine helps.", specialty: "Paediatrics", hue: 190, level: 3, diff: 2, band: 3,
    badge: "Trigger, Cry, Blue, Recover", diagnosis: "Cyanotic breath-holding spells with iron deficiency",
    patient: "Boy, 18 months, 11 kg", setting: "District hospital paediatric OPD, Wangdue",
    vitals: { HR: "118", SpO2: "99%", Temp: "36.8 °C", Weight: "11 kg" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise a breath-holding spell", stages: [3] },
      { t: "Reassure and give iron correctly", stages: [4] },
      { t: "Know when to investigate", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Iron dose errors." },
      { id: "aed", t: "Starting anti-epileptics." },
      { id: "shake", t: "Shaking or mouth objects." }
    ],
    intro: "<p>An 18-month-old <b>cried hard when his toy was taken, went silent, turned blue, went limp and jerked twice</b>, then recovered in under a minute.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Sequence", a: "<b>Trigger → crying → silent → blue → limp → recovery.</b>", k: "key", why: "Always provoked; cyanotic spell.", sec: "glance" },
        { t: "Spells in sleep", a: "<b>Never.</b>", k: "key", why: "A spell in sleep isn't BHS.", sec: "scenarios" },
        { t: "Diet", a: "Mostly milk; little meat.", k: "ok", why: "Iron deficiency risk.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Development and neuro", a: "<b>Normal.</b>", k: "key", why: "Normal between spells.", sec: "presentation" },
        { t: "Pallor", a: "Mild.", k: "ok", why: "Iron deficiency.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Haemoglobin", tier: 1, tat: 30, a: "<b>Hb 9.8 g/dL, microcytic.</b>", k: "key", why: "Iron reduces spells.", sec: "manage" },
        { t: "EEG", tier: 3, tat: 4320, a: "Not needed.", k: "low", why: "Only if seizure features.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Provoked by crying, blue, limp, two jerks, quick recovery.", sec: "glance",
        teach: "Cyanotic (after crying/anger) and pallid (after pain/fright). Always a trigger, then crying, colour change, limpness or stiffening (brief jerks can occur). Not epilepsy; no brain damage; stops by 4 in over half.",
        options: [
          { t: "Cyanotic breath-holding spell", ok: true, why: "Trigger → cry → blue → limp → recovery.", ref: "Merck; Leung" },
          { t: "Epilepsy — start valproate", ok: false, harm: 25, pit: "aed", why: "No anti-epileptics for BHS." },
          { t: "Deliberate attention-seeking", ok: false, harm: 10, why: "Involuntary; he lost consciousness." },
          { t: "Febrile seizure", ok: false, harm: 10, why: "No fever; provoked by crying." }
        ] },
      { type: "choose", tag: "Treat", q: "11 kg, Hb 9.8. Plan?", sec: "manage", heal: 15,
        teach: "Reassure (cornerstone). During a spell: lay on the side, nothing in the mouth, don't shake. Don't reinforce. Elemental iron 3 mg/kg/day once daily for 12 weeks (11 kg → 33 mg; 73% stopped completely in one study).",
        options: [
          { t: "Reassure; side position, nothing in the mouth; elemental iron 33 mg (3 mg/kg) daily for 12 weeks", ok: true, why: "Iron reduces spells; teaches safe response.", ref: "Leung; Jain" },
          { t: "Iron 330 mg daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 3 mg/kg = 33 mg." },
          { t: "Shake him and put a spoon in his mouth", ok: false, harm: 25, pit: "shake", why: "Lay on the side; nothing in the mouth." },
          { t: "Give in to demands to prevent spells", ok: false, harm: 10, why: "Don't reinforce the behaviour." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does he turn blue?", sec: "patho",
        teach: "Upset → crying → forced breath out → no breath in → low oxygen → blue, limp or stiff, unconscious → breathing restarts automatically. Autonomic dysregulation; iron deficiency may worsen it.",
        options: [
          { t: "Crying ends with a forced breath out and a reflex pause; oxygen falls, then breathing restarts", ok: true, why: "Explains self-limiting spells.", ref: "Merck; Leung" },
          { t: "Seizure activity", ok: false, why: "It is a reflex breath pause." },
          { t: "Heart defect", ok: false, why: "Normal child between spells." },
          { t: "He chooses to hold his breath", ok: false, why: "The spell is involuntary, not chosen." }
        ] },
      { type: "choose", tag: "Investigate?", q: "Which needs tests?", sec: "scenarios",
        teach: "ECG for pallid, frequent or atypical spells. Spell during sleep or without trigger → not BHS: EEG and ECG. EEG only if seizure features.",
        options: [
          { t: "Pallid/frequent spells → ECG; spells in sleep without trigger → EEG and ECG", ok: true, why: "Finds cardiac or epileptic causes.", ref: "Leung" },
          { t: "EEG and MRI for every typical spell", ok: false, harm: 10, why: "Typical spells need no EEG." },
          { t: "Ignore spells in sleep", ok: false, harm: 25, why: "Spells in sleep are not BHS — investigate." },
          { t: "Pallid spells need nothing", ok: false, harm: 15, why: "Pallid spells need an ECG." }
        ] }
    ],
    debrief: `<ul><li><b>Always provoked:</b> trigger → cry → blue/pale → limp → recovery.</li>
      <li><b>Reassure;</b> side position, nothing in the mouth, no shaking.</li>
      <li><b>Iron 3 mg/kg/day</b> for 12 weeks; no anti-epileptics.</li>
      <li><b>ECG</b> for pallid/atypical; spells in sleep → EEG + ECG.</li></ul>`
  });

  /* ===================== 3. BRUE and safe sleep ===================== */
  add({
    id: "brue-blue-baby-bed", chapter: "brue-sids", chapterTitle: "Brief resolved unexplained event (BRUE) and sudden infant death (SIDS)",
    title: "She went blue and limp", teaser: "A 6-week-old went blue and limp for about two minutes; grandmother blew into her mouth. She's pink and feeding now. Is she safe to go home — and where does she sleep?", specialty: "Paediatrics", hue: 220, level: 3, diff: 3, band: 3,
    badge: "Back, Own Bed, No Smoke", diagnosis: "Higher-risk BRUE",
    patient: "Girl, 6 weeks, born 36 weeks", setting: "District hospital emergency, Haa",
    vitals: { HR: "148", RR: "40", SpO2: "98%", Temp: "36.9 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Apply BRUE lower-risk criteria", stages: [3] },
      { t: "Admit and investigate a higher-risk BRUE", stages: [4] },
      { t: "Teach safe sleep", stages: [6] }
    ],
    pitfalls: [
      { id: "send-home", t: "Discharging a higher-risk BRUE." },
      { id: "monitor", t: "Home monitors to prevent SIDS." },
      { id: "unsafe-sleep", t: "Unsafe sleep advice." }
    ],
    intro: "<p>A 6-week-old went <b>blue and limp for about 2 minutes</b>; grandmother gave mouth-to-mouth breaths. She is <b>pink and feeding</b> now.</p>",
    stages: [
      { type: "history", q: "Ask exactly what was seen.", items: [
        { t: "Colour, tone, duration", a: "<b>Blue lips, floppy, about 2 minutes.</b>", k: "key", why: "Central cyanosis; > 1 min.", sec: "presentation" },
        { t: "Relation to feeds", a: "<b>Asleep, not feeding.</b>", k: "key", why: "Unexplained.", sec: "presentation" },
        { t: "Sleep setting, smoke", a: "Sleeps in parents' bed under a heavy blanket; father smokes.", k: "key", why: "SIDS risks.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Full exam incl. skin, frenulum", a: "<b>Normal; no bruises.</b>", k: "key", why: "Abuse features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 2, tat: 30, a: "<b>Normal QTc.</b>", k: "key", why: "Long QT/arrhythmia.", sec: "manage" },
        { t: "Glucose", tier: 1, tat: 2, a: "4.8 mmol/L.", k: "ok", why: "Metabolic screen.", sec: "manage" }
      ] },
      { type: "choose", tag: "Classify", q: "6 weeks, 2 minutes, breaths given, now well.", sec: "glance",
        teach: "BRUE: < 1 year, < 1 min, resolved, unexplained. Lower-risk: age > 60 days, born ≥ 32 weeks and corrected ≥ 45 weeks, first event, < 1 min, no CPR by a trained provider, no worrying history or exam. Only 6–13% are lower-risk.",
        options: [
          { t: "Higher-risk BRUE — under 60 days and longer than 1 minute", ok: true, why: "Fails the lower-risk criteria.", ref: "Merck (AAP)" },
          { t: "Lower-risk — home", ok: false, harm: 30, pit: "send-home", why: "Age and duration make it higher-risk." },
          { t: "Normal infant breathing", ok: false, harm: 25, why: "Blue and limp is an event." },
          { t: "SIDS", ok: false, harm: 10, why: "She survived and is well." }
        ] },
      { type: "choose", tag: "Plan", q: "Plan?", sec: "manage", heal: 15,
        teach: "Higher-risk: admit for monitoring and targeted tests (infection incl. pertussis/RSV, reflux, seizures, arrhythmia, metabolic, abuse); CPR training for carers. Lower-risk: reassure, CPR teaching, follow-up 24 h. No home monitor.",
        options: [
          { t: "Admit for monitoring and targeted tests; CPR training for carers", ok: true, why: "Higher-risk BRUE needs observation.", ref: "Merck (AAP)" },
          { t: "Discharge with a home apnoea monitor", ok: false, harm: 25, pit: "monitor", why: "Monitors don't prevent SIDS." },
          { t: "Send home, review in a week", ok: false, harm: 30, pit: "send-home", why: "Admit higher-risk infants." },
          { t: "Start anti-epileptics now", ok: false, harm: 15, why: "Investigate the cause first." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is 1–4 months the danger window?", sec: "patho",
        teach: "Triple-risk model: vulnerable infant (brainstem serotonin defect, prematurity) + critical age 1–4 months (developing control of breathing and arousal) + outside stressor (prone sleep, soft bedding, smoke, overheating).",
        options: [
          { t: "Breathing and arousal control are still developing; stressors like prone sleep tip a vulnerable baby", ok: true, why: "This is the triple-risk model.", ref: "Merck" },
          { t: "Vaccines cause SIDS", ok: false, why: "Vaccination on schedule is protective." },
          { t: "Milk allergy", ok: false, why: "The triple-risk model explains SIDS." },
          { t: "Cold weather alone", ok: false, why: "Overheating, not cold, is the risk." }
        ] },
      { type: "choose", tag: "Safe sleep", q: "Discharge advice?", sec: "manage",
        teach: "Back for every sleep; firm, flat surface; room-share without bed-sharing (≥ 6 months); no pillows, quilts or loose blankets; avoid overheating; breastfeed; dummy at sleep; vaccinate; no smoking.",
        options: [
          { t: "On her back, own firm cot in parents' room, no heavy blankets, no smoke, breastfeed, vaccinate", ok: true, why: "This is AAP safe-sleep advice.", ref: "AAP 2022 via Merck" },
          { t: "Prone to stop choking", ok: false, harm: 25, pit: "unsafe-sleep", why: "Prone is the biggest risk." },
          { t: "Bed-share under a thick quilt for warmth", ok: false, harm: 25, pit: "unsafe-sleep", why: "Bed-sharing and soft bedding raise risk." },
          { t: "Smoking outside the room is fine indoors", ok: false, harm: 15, why: "No smoke around the baby." }
        ] }
    ],
    debrief: `<ul><li><b>Lower-risk BRUE:</b> &gt; 60 days, ≥ 32 wk, first, &lt; 1 min, no CPR, normal exam.</li>
      <li><b>Higher-risk:</b> admit, targeted tests, carer CPR.</li>
      <li><b>No home monitors</b> to prevent SIDS.</li>
      <li><b>Back, own flat bed in parents' room, no soft bedding, no smoke.</b></li></ul>`
  });

  /* ===================== 4. Leg pain ===================== */
  add({
    id: "leg-pain-one-shin-night", chapter: "leg-pain-child", chapterTitle: "Leg Pain in Children — Growing Pains and Osgood-Schlatter",
    title: "Growing pains — or not?", teaser: "An 8-year-old has had right shin pain at night for three weeks and now limps. Grandmother says it's growing pains. One leg, a limp and night pain say otherwise.", specialty: "Paediatrics", hue: 30, level: 3, diff: 3, band: 3,
    badge: "One Leg Is a Red Flag", diagnosis: "Unilateral leg pain with red flags (not growing pains)",
    patient: "Boy, 8, 24 kg", setting: "District hospital paediatric OPD, Mongar",
    vitals: { Temp: "37.6 °C", HR: "104", BP: "100/62", Weight: "24 kg" }, start: 55, target: 145,
    objectives: [
      { t: "Apply growing-pains criteria and red flags", stages: [3] },
      { t: "Investigate unilateral pain", stages: [4] },
      { t: "Manage true growing pains and Osgood-Schlatter", stages: [6] }
    ],
    pitfalls: [
      { id: "label", t: "Calling red-flag pain 'growing pains'." },
      { id: "steroid-inj", t: "Steroid injection for Osgood-Schlatter." },
      { id: "dose-error", t: "Analgesic dose errors." }
    ],
    intro: "<p>An 8-year-old has had <b>right shin pain at night for 3 weeks</b> and now <b>limps</b>. Grandmother says it's growing pains.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Which legs", a: "<b>Right shin only.</b>", k: "key", why: "One leg is a red flag.", sec: "glance" },
        { t: "Limp, morning pain", a: "<b>Limps; still sore in the morning.</b>", k: "key", why: "Growing pains are gone by morning.", sec: "glance" },
        { t: "Weight loss, sweats, bruising", a: "Some night sweats.", k: "ok", why: "Malignancy/infection flags.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Right shin", a: "<b>Tender over the tibia, warm.</b>", k: "key", why: "Focal bone signs.", sec: "glance" },
        { t: "Joints", a: "No effusion.", k: "ok", why: "Joint pain is a red flag.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray tibia", tier: 2, tat: 60, a: "<b>Pending.</b>", k: "key", why: "Tumour or infection.", sec: "scenarios" },
        { t: "FBC, CRP/ESR", tier: 2, tat: 120, a: "<b>Pending.</b>", k: "key", why: "Infection, leukaemia.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Decide", q: "One leg, limp, morning pain, focal tenderness.", sec: "glance",
        teach: "Growing pains: ages 3–12, both legs, thighs/calves/back of knees, late afternoon or night, gone by morning, normal exam, no limp. Red flags: one leg, joint pain, morning pain, limp, swelling, redness, fever, weight loss, night sweats, bruising.",
        options: [
          { t: "Not growing pains — red flags need investigation", ok: true, why: "One leg, limp, focal signs.", ref: "Evans 2008" },
          { t: "Growing pains — reassure", ok: false, harm: 30, pit: "label", why: "It fails the growing-pains criteria." },
          { t: "Osgood-Schlatter", ok: false, harm: 15, why: "That's a tibial tuberosity lump." },
          { t: "Flat feet", ok: false, harm: 15, why: "Focal tenderness and limp." }
        ] },
      { type: "choose", tag: "Plan", q: "Plan?", sec: "scenarios", heal: 15,
        teach: "Unilateral night pain with limp → X-ray and FBC (tumour, infection). Analgesia meanwhile: paracetamol 15 mg/kg (24 kg → 360 mg).",
        options: [
          { t: "X-ray and FBC/CRP today; paracetamol 360 mg (15 mg/kg); refer on findings", ok: true, why: "Excludes tumour and infection.", ref: "Evans 2008" },
          { t: "Paracetamol 3,600 mg", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 15 mg/kg = 360 mg." },
          { t: "Stretches and review in 3 months", ok: false, harm: 25, pit: "label", why: "Red flags need tests now." },
          { t: "Massage the shin", ok: false, harm: 15, pit: "label", why: "Red flags must be investigated first." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are growing pains not 'growth'?", sec: "patho",
        teach: "Cause unknown — not linked to growth spurts (peak age ~6 is not a fast-growth phase). Possible: lower pain threshold, muscle fatigue, hypermobility, flat feet.",
        options: [
          { t: "Peak age ~6 isn't a growth spurt; likely muscle fatigue or low pain threshold", ok: true, why: "The name 'growing pains' is misleading.", ref: "Uziel" },
          { t: "Bones grow too fast", ok: false, why: "Not linked to growth spurts." },
          { t: "Calcium deficiency", ok: false, why: "The cause is unknown but benign." },
          { t: "Early arthritis", ok: false, why: "Benign, with no joint signs." }
        ] },
      { type: "choose", tag: "Other children", q: "Which is right?", sec: "manage",
        teach: "Growing pains: explain, massage, twice-daily stretches, analgesia on bad nights. Osgood-Schlatter: reduce painful activity, ice, stretching; NSAIDs ease pain but don't shorten course; no steroid injection (fat atrophy, tendon rupture).",
        options: [
          { t: "Both calves at night, normal by morning → explain, stretches; footballer's tibial bump → activity change, ice, stretches", ok: true, why: "Matches each benign condition.", ref: "Evans; Corbi" },
          { t: "Steroid injection for Osgood-Schlatter", ok: false, harm: 25, pit: "steroid-inj", why: "Fat atrophy, tendon rupture." },
          { t: "X-ray every typical growing pain", ok: false, harm: 10, why: "No tests if criteria met." },
          { t: "Stop all sport permanently", ok: false, harm: 10, why: "Keep active within comfort." }
        ] }
    ],
    debrief: `<ul><li><b>Growing pains:</b> both legs, evening/night, gone by morning, normal exam.</li>
      <li><b>Red flags:</b> one leg, limp, morning/joint pain, fever, sweats, bruising → X-ray + FBC.</li>
      <li><b>Osgood-Schlatter:</b> activity change, ice, stretches; no steroid injection.</li>
      <li><b>Paracetamol 15 mg/kg</b> — check the decimal.</li></ul>`
  });

  /* ===================== 5. Duchenne ===================== */
  add({
    id: "duchenne-lazy-walker-alt", chapter: "neuromuscular-child", chapterTitle: "Duchenne Muscular Dystrophy and Spinal Muscular Atrophy",
    title: "The 'lazy walker' with high ALT", teaser: "A 4-year-old boy falls often, walks on his toes and climbs up his legs to stand. A blood test showed high ALT and a liver work-up is planned. Check one enzyme first.", specialty: "Paediatric neurology", hue: 320, level: 3, diff: 3, band: 3,
    badge: "CK Before Liver", diagnosis: "Duchenne muscular dystrophy",
    patient: "Boy, 4", setting: "District hospital paediatric OPD, Samdrup Jongkhar",
    vitals: { HR: "100", BP: "98/60", Temp: "36.6 °C", ALT: "210 U/L" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise DMD and check CK", stages: [3] },
      { t: "Plan steroids, surveillance and referral", stages: [4] },
      { t: "Recognise SMA in an infant", stages: [6] }
    ],
    pitfalls: [
      { id: "liver", t: "Liver work-up for muscle ALT." },
      { id: "steroid-stop", t: "Stopping steroids abruptly." },
      { id: "alt-day", t: "Alternate-day steroids." }
    ],
    intro: "<p>A 4-year-old boy <b>falls often, walks on his toes</b>, and <b>pushes on his thighs to stand up</b>. ALT was 210; a liver work-up is planned.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Motor milestones", a: "<b>Walked at 18 months; can't run or climb stairs well.</b>", k: "key", why: "Proximal weakness.", sec: "presentation" },
        { t: "Family", a: "Maternal uncle 'used a wheelchair'.", k: "ok", why: "X-linked inheritance.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Rising from the floor", a: "<b>Gowers sign.</b>", k: "key", why: "Proximal weakness.", sec: "glance" },
        { t: "Calves", a: "<b>Big, firm calves; waddling gait.</b>", k: "key", why: "Pseudohypertrophy.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CK", tier: 2, tat: 120, a: "<b>18,000 U/L (~100× normal).</b>", k: "key", why: "DMD CK up to 100×.", sec: "invest" },
        { t: "Liver ultrasound and hepatitis panel", tier: 2, tat: 240, a: "Not needed.", k: "harm", why: "ALT is from muscle.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Gowers sign, big calves, CK 100×, ALT high.", sec: "glance",
        teach: "Suspect DMD: boy 2–5, clumsiness, toe-walking, waddling, falls, stairs, Gowers sign, big firm calves. CK up to 100× normal; ALT/AST may come from muscle — check CK before a liver work-up. Confirm with dystrophin MLPA/sequencing.",
        options: [
          { t: "Duchenne muscular dystrophy — ALT is from muscle", ok: true, why: "Classic signs with CK 100×.", ref: "Merck" },
          { t: "Hepatitis — liver work-up", ok: false, harm: 20, pit: "liver", why: "Check CK first; ALT from muscle." },
          { t: "Lazy child", ok: false, harm: 20, why: "Gowers sign is real weakness." },
          { t: "SMA", ok: false, harm: 10, why: "SMA CK is normal or slightly up." }
        ] },
      { type: "choose", tag: "Plan", q: "Plan?", sec: "manage", heal: 15,
        teach: "Dystrophin gene MLPA (referral abroad). Multidisciplinary care, gentle exercise, stretching, night AFOs. Daily steroid (prednisolone or deflazacort) from > 4 when motor skills plateau — alternate-day doesn't work; delays wheelchair 1.4–2.5 years. Heart surveillance (cardiomyopathy usually silent; ACE inhibitor/beta-blocker). Genetic counselling.",
        options: [
          { t: "Dystrophin genetics; physio and night splints; daily steroid when motor skills plateau; heart and breathing checks; genetic counselling", ok: true, why: "This is evidence-based DMD care.", ref: "Merck" },
          { t: "Alternate-day prednisolone", ok: false, harm: 20, pit: "alt-day", why: "Alternate-day dosing doesn't work." },
          { t: "Intensive strength training", ok: false, harm: 15, why: "Gentle submaximal exercise only." },
          { t: "Skip heart checks — he has no symptoms", ok: false, harm: 20, why: "Cardiomyopathy is often silent." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do calves get big?", sec: "patho",
        teach: "Dystrophin anchors the muscle membrane; without it fibres tear and die and are replaced by fat and fibrous tissue (calf pseudohypertrophy). Heart muscle is affected too.",
        options: [
          { t: "Without dystrophin, fibres tear and are replaced by fat and scar", ok: true, why: "Pseudohypertrophy — big but weak.", ref: "Merck" },
          { t: "Strong muscles from toe-walking", ok: false, why: "Big but weak — fat and fibrosis." },
          { t: "Swelling from infection", ok: false, why: "It is caused by dystrophin loss." },
          { t: "Nerve damage", ok: false, why: "It's a muscle membrane disease." }
        ] },
      { type: "choose", tag: "Later", q: "Which is right?", sec: "scenarios",
        teach: "Boy on steroids gaining weight: diet and activity; never stop steroids abruptly. Floppy 3-month-old with poor suck and tongue fasciculations → SMA type 1: urgent SMN1 genetics, feeding and breathing plan.",
        options: [
          { t: "Don't stop steroids abruptly; floppy infant with tongue fasciculations → urgent SMA work-up and breathing plan", ok: true, why: "Avoids adrenal crisis; catches SMA.", ref: "Merck" },
          { t: "Stop steroids suddenly for weight gain", ok: false, harm: 25, pit: "steroid-stop", why: "Adrenal suppression risk." },
          { t: "Floppy infant — review in 3 months", ok: false, harm: 25, why: "SMA type 1 needs urgent care." },
          { t: "CK alone confirms SMA", ok: false, harm: 10, why: "SMA is confirmed by SMN1 genetic test." }
        ] }
    ],
    debrief: `<ul><li><b>Boy 2–5, falls, toe-walking, Gowers, big calves</b> → CK (up to 100×).</li>
      <li><b>High ALT in a boy:</b> check CK before liver tests.</li>
      <li><b>Daily steroids</b> when skills plateau; never alternate-day; never stop abruptly.</li>
      <li><b>Silent cardiomyopathy</b> — surveil; floppy infant + tongue fasciculations = SMA.</li></ul>`
  });
})();
