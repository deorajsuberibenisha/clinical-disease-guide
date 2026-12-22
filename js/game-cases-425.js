/* Clinical Quest cases, set 425 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — neurology services
   (batch 4, set 5). CT for every headache but a missed thunderclap, codeine and ergotamine for migraine, levodopa
   stopped on admission and haloperidol for agitation, GBS patients watched on SpO₂ alone, meningitis antibiotics
   waiting for CT, and facial palsies sent home without steroids or eye care. Every finding, threshold and dose is
   taken from the named chapter (js/pages/<chapter>.js); ergotamine on the NEML, absent triptans and IVIg, and the
   STG's gentamicin for meningitis are flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Headache ===================== */
  add({
    id: "hod-headache-thunderclap-ottawa-ct-nsaid-antiemetic-moh", chapter: "headache-adult", chapterTitle: "Headache and migraine — adults",
    title: "CT for everyone, except the one who needed it", teaser: "Your OPD orders CT for most headaches 'to reassure', yet a woman whose headache peaked in seconds while lifting a gas cylinder was sent home with paracetamol — she had a subarachnoid haemorrhage. Migraine patients get codeine and ergotamine; one man takes paracetamol–codeine daily; a young woman was started on topiramate with no contraception.", specialty: "Neurology / Leadership", hue: 270, level: 3, diff: 5, band: 7,
    badge: "Thunderclap Means Scan", diagnosis: "Headache service failures",
    patient: "A medical OPD headache service", setting: "Regional referral hospital",
    vitals: { "CT to reassure": "routine", "Missed SAH": "1", "Codeine for migraine": "common", "Daily analgesic users": "many" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "A missed thunderclap headache can rebleed and kill." },
    objectives: [
      { t: "Red flags", stages: [3, 4] },
      { t: "Treat migraine", stages: [5, 6] },
      { t: "Overuse", stages: [7] }
    ],
    pitfalls: [
      { id: "flag", t: "Missing red flags or scanning without them." },
      { id: "drug", t: "Codeine, ergots, overuse or unsafe prevention." }
    ],
    intro: "<p><b>CT for every headache</b>, yet a thunderclap SAH sent home.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The SAH", a: "<b>Peaked in seconds while lifting; GCS 15; sent home.</b>", k: "key", min: 1, why: "Thunderclap onset with exertion: Ottawa SAH rule positive — urgent CT.", sec: "scenarios" },
        { t: "Daily codeine", a: "<b>Paracetamol–codeine every day for months; daily headache.</b>", k: "key", min: 1, why: "Medication overuse: stop, prevention, review at 4–8 weeks.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Prescribing check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Migraine drugs", a: "<b>Codeine and ergotamine–caffeine; treatment delayed until severe.</b>", k: "key", min: 1, why: "NSAID plus anti-emetic taken early.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>No triptan; ergotamine + caffeine listed; propranolol and amitriptyline listed.</b>", k: "key", why: "Shapes local first-line treatment.", sec: "glance" }
      ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Red flags — select all.", sec: "glance",
        teach: "Thunderclap onset, fever, new neurological deficit, confusion, recent head injury, cough/exertion trigger, postural, jaw claudication, red painful eye. Ask exactly how fast it peaked.",
        options: [
          { t: "Thunderclap onset or onset with exertion", ok: true, why: "Possible subarachnoid haemorrhage.", ref: "NICE CG150; Ottawa SAH rule" },
          { t: "Fever, confusion or new neurological deficit", ok: true, why: "Meningitis, encephalitis or mass.", ref: "headache-adult chapter" },
          { t: "Jaw claudication or a red painful eye", ok: true, why: "Giant cell arteritis or glaucoma.", ref: "headache-adult chapter" },
          { t: "Recurrent headache with typical aura for years", ok: false, harm: 5, pit: "flag", why: "Typical migraine is not a red flag." }
        ] },
      { type: "choose", tag: "Imaging", q: "CT policy.", sec: "pearls",
        teach: "Ordering CT to reassure gives incidental findings, cost, no benefit — make a positive clinical diagnosis. Red flags (thunderclap, Ottawa rule positive): urgent CT.",
        options: [
          { t: "CT only for red flags such as thunderclap onset; positive clinical diagnosis otherwise", ok: true, why: "Avoids incidental findings and missed SAH.", ref: "headache-adult chapter" },
          { t: "CT for every headache to reassure", ok: false, harm: 10, pit: "flag", why: "Incidental findings, cost, no benefit." },
          { t: "No CT if GCS is 15", ok: false, harm: 20, pit: "flag", why: "SAH can present with GCS 15." },
          { t: "CT next month for thunderclap", ok: false, harm: 25, pit: "flag", why: "Thunderclap SAH needs urgent CT." }
        ] },
      { type: "choose", tag: "Attack", q: "Migraine attack treatment in Bhutan.", sec: "glance",
        teach: "Take early: NSAID (ibuprofen 400 mg per STG) or aspirin 900 mg or paracetamol, plus anti-emetic (metoclopramide 10 mg); add triptan if obtainable (not on NEML). Avoid ergots and codeine — ergotamine is on NEML; flag.",
        options: [
          { t: "Early aspirin 900 mg or an NSAID with metoclopramide 10 mg, avoiding codeine and ergotamine (flag ergot on the NEML)", ok: true, why: "Works best taken early; avoids overuse and dependence.", ref: "NICE CG150; STG" },
          { t: "Codeine", ok: false, harm: 15, pit: "drug", why: "Overuse headache and dependence." },
          { t: "Aspirin 9,000 mg", ok: false, harm: 25, pit: "drug", why: "That is tenfold the 900 mg dose." },
          { t: "Wait until the pain is severe", ok: false, harm: 10, pit: "drug", why: "Drugs work less well late." }
        ] },
      { type: "choose", tag: "Prevention", q: "Prevention for a young woman.", sec: "glance",
        teach: "Propranolol or amitriptyline (both NEML); topiramate (not NEML) teratogenic — pregnancy prevention needed. Ask about mood: both propranolol and amitriptyline toxic in overdose — small supplies. Migraine with aura and smoking: no combined pill.",
        options: [
          { t: "Propranolol or amitriptyline, asking about mood and giving small supplies; no topiramate without contraception", ok: true, why: "Safe, available prevention.", ref: "NICE CG150; headache-adult chapter" },
          { t: "Topiramate without contraception", ok: false, harm: 20, pit: "drug", why: "Topiramate is teratogenic." },
          { t: "Large amitriptyline supply in low mood", ok: false, harm: 20, pit: "drug", why: "Amitriptyline is dangerous in overdose." },
          { t: "Combined pill for a smoker with aura", ok: false, harm: 20, pit: "drug", why: "Stroke risk; offer progestogen-only." }
        ] },
      { type: "choose", tag: "Overuse", q: "Daily headache with daily paracetamol–codeine.", sec: "scenarios",
        teach: "Simple analgesics on ≥15 days/month or opioids/triptans/ergots/combinations on ≥10 days for 3 months = medication overuse. Stop abruptly, prevention, review at 4–8 weeks.",
        options: [
          { t: "Medication overuse headache — stop the codeine combination, start prevention, review at 4–8 weeks", ok: true, why: "Overuse perpetuates daily headache.", ref: "NICE CG150" },
          { t: "Increase the codeine", ok: false, harm: 20, pit: "drug", why: "Worsens overuse and dependence." },
          { t: "CT brain", ok: false, harm: 10, pit: "flag", why: "No red flags; diagnosis is clinical." },
          { t: "Add ergotamine daily", ok: false, harm: 20, pit: "drug", why: "Ergots cause overuse too." }
        ] }
    ],
    debrief: `<ul><li>Red flags (thunderclap, exertion, fever, deficit, jaw claudication, red eye) → urgent imaging; <b>no CT to reassure</b>.</li>
      <li>Attack: <b>early aspirin 900 mg/NSAID + metoclopramide</b>; no codeine; avoid ergot (on NEML — flagged).</li>
      <li>Prevention: propranolol or amitriptyline (small supplies); topiramate only with contraception.</li>
      <li>Overuse: ≥15 days simple / ≥10 days opioid → stop, prevent, review 4–8 weeks.</li></ul>`
  });

  /* ===================== 2. Parkinson's ===================== */
  add({
    id: "hod-parkinsons-levodopa-on-time-no-haloperidol-ng-nms", chapter: "parkinsons-adult", chapterTitle: "Parkinson's Disease — Adults",
    title: "Nil by mouth, no levodopa", teaser: "A man with Parkinson's disease was kept nil by mouth after surgery and his levodopa stopped; two days later he was rigid, febrile and confused. On your medical ward, agitated Parkinson's patients get haloperidol, metoclopramide is given for nausea, and a 75-year-old on trihexyphenidyl is falling and retaining urine.", specialty: "Neurology / Geriatrics / Leadership", hue: 260, level: 3, diff: 5, band: 7,
    badge: "Levodopa On Time", diagnosis: "Parkinson's inpatient care failures",
    patient: "A medical and surgical inpatient service", setting: "Regional referral hospital",
    vitals: { "Levodopa stopped": "1 NMS-like", "Haloperidol for agitation": "routine", "Metoclopramide": "routine", "Trihexyphenidyl in elderly": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed levodopa causes akinesia and NMS-like crises." },
    objectives: [
      { t: "Diagnose and treat", stages: [3, 4] },
      { t: "In hospital", stages: [5, 6] },
      { t: "Crisis", stages: [7] }
    ],
    pitfalls: [
      { id: "drug", t: "Dopamine-blocking or anticholinergic harm." },
      { id: "stop", t: "Stopping or delaying levodopa." }
    ],
    intro: "<p><b>Levodopa stopped after surgery</b>, haloperidol for agitation.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The crisis", a: "<b>Nil by mouth; levodopa stopped; rigid, febrile, confused.</b>", k: "key", min: 1, why: "Never stop suddenly; give by NG tube.", sec: "scenarios" },
        { t: "Agitation", a: "<b>Haloperidol given; patient became immobile.</b>", k: "key", min: 1, why: "Haloperidol severely worsens PD — quetiapine or benzodiazepine.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drug chart", a: "<b>Metoclopramide for nausea; trihexyphenidyl in a 75-year-old.</b>", k: "key", min: 1, why: "Both cause harm in PD.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>Levodopa/carbidopa 250/25, trihexyphenidyl 2 mg, quetiapine; no agonists or MAO-B.</b>", k: "key", why: "Shapes what can be given.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "New tremor in a 62-year-old.", sec: "glance",
        teach: "Bradykinesia with rest tremor and/or rigidity, usually one-sided — clinical diagnosis. Exclude drug-induced (haloperidol, chlorpromazine, metoclopramide, prochlorperazine, flunarizine) and essential tremor. Image only if atypical.",
        options: [
          { t: "Look for bradykinesia, check for causative drugs such as metoclopramide or flunarizine, and image only if atypical", ok: true, why: "Clinical diagnosis; drug causes are reversible.", ref: "NICE NG71" },
          { t: "CT for diagnosis", ok: false, harm: 5, pit: "drug", why: "No structural imaging needed for PD." },
          { t: "Any tremor is Parkinson's", ok: false, harm: 10, pit: "drug", why: "Essential tremor gets wrong drugs." },
          { t: "Ignore the metoclopramide history", ok: false, harm: 15, pit: "drug", why: "Drug-induced parkinsonism missed." }
        ] },
      { type: "choose", tag: "Treat", q: "Symptoms affect daily life.", sec: "glance",
        teach: "Levodopa/carbidopa when quality of life affected; start low, increase every 4–7 days. Early levodopa does not shorten benefit. Trihexyphenidyl only for young patients with tremor and no cognitive problems.",
        options: [
          { t: "Levodopa/carbidopa started low and increased every 4–7 days", ok: true, why: "Greatly improves daily life.", ref: "NICE NG71" },
          { t: "Delay levodopa to 'save it'", ok: false, harm: 15, pit: "stop", why: "Delay causes unnecessary disability." },
          { t: "Trihexyphenidyl in a 75-year-old", ok: false, harm: 15, pit: "drug", why: "Confusion, retention, falls." },
          { t: "Full dose on day one", ok: false, harm: 10, pit: "drug", why: "Start low and titrate every 4–7 days." }
        ] },
      { type: "choose", tag: "Admission", multi: true, q: "Hospital standard — select all.", sec: "pearls",
        teach: "Give doses on time; never stop on admission; NG levodopa if nil by mouth. Avoid haloperidol, chlorpromazine, metoclopramide, olanzapine — use domperidone for nausea.",
        options: [
          { t: "Levodopa doses on time, by NG tube if nil by mouth", ok: true, why: "Prevents akinesia and NMS.", ref: "NICE NG71" },
          { t: "Domperidone, not metoclopramide, for nausea", ok: true, why: "Metoclopramide worsens PD.", ref: "parkinsons-adult chapter" },
          { t: "Flag dopamine blockers as contraindicated on the drug chart", ok: true, why: "Prevents haloperidol and metoclopramide errors.", ref: "parkinsons-adult chapter" },
          { t: "Stop levodopa while nil by mouth", ok: false, harm: 25, pit: "stop", why: "Akinesia and NMS-like syndrome." }
        ] },
      { type: "choose", tag: "Agitation", q: "Agitated, hallucinating patient on the ward.", sec: "scenarios",
        teach: "Treat infection/dehydration; benzodiazepine (STG for delirium) or low-dose quetiapine; never haloperidol.",
        options: [
          { t: "Look for infection or dehydration, then low-dose quetiapine or a benzodiazepine — never haloperidol", ok: true, why: "Haloperidol severely worsens PD.", ref: "NICE NG71; STG palliative" },
          { t: "Haloperidol", ok: false, harm: 25, pit: "drug", why: "Haloperidol severely worsens PD." },
          { t: "Olanzapine", ok: false, harm: 20, pit: "drug", why: "Olanzapine worsens parkinsonism." },
          { t: "Stop levodopa to stop hallucinations", ok: false, harm: 20, pit: "stop", why: "Stopping risks akinesia and NMS." }
        ] },
      { type: "choose", tag: "Crisis", q: "Fever, rigidity, confusion after missed levodopa.", sec: "scenarios",
        teach: "Possible NMS-like syndrome — restart levodopa, cool, fluids, CK, urgent referral. Village supply: plan with BHU; family taught never to stop suddenly.",
        options: [
          { t: "Restart levodopa (by NG if needed), cool, fluids, check CK and refer urgently; plan reliable supply with the BHU", ok: true, why: "Treats the withdrawal crisis.", ref: "parkinsons-adult chapter" },
          { t: "Haloperidol for confusion", ok: false, harm: 25, pit: "drug", why: "Haloperidol worsens the crisis." },
          { t: "Keep levodopa stopped", ok: false, harm: 25, pit: "stop", why: "Levodopa withdrawal is the cause." },
          { t: "Antibiotics only", ok: false, harm: 15, pit: "stop", why: "Misses the withdrawal syndrome." }
        ] }
    ],
    debrief: `<ul><li>Clinical diagnosis (bradykinesia); exclude drug-induced; image only if atypical.</li>
      <li><b>Levodopa/carbidopa</b> when life affected, titrate every 4–7 days; no trihexyphenidyl in older patients.</li>
      <li>In hospital: <b>doses on time, NG if NBM</b>; no haloperidol, metoclopramide, olanzapine; domperidone, quetiapine or benzodiazepine.</li>
      <li>Missed doses + fever + rigidity → restart levodopa, cool, CK, refer.</li></ul>`
  });

  /* ===================== 3. GBS ===================== */
  add({
    id: "hod-gbs-single-breath-count-vc-icu-ivig-plex-no-steroid", chapter: "gbs-adult", chapterTitle: "Guillain–Barré Syndrome",
    title: "SpO₂ 98% until he stopped breathing", teaser: "A man with rising leg weakness after diarrhoea was watched in your district hospital on pulse oximetry: SpO₂ 98% until he arrested. Your review also finds steroids given for GBS, transfer delayed for a lumbar puncture, a 'GBS' patient with a sensory level who had cord compression, and a child with floppy legs never reported as AFP.", specialty: "Neurology / ICU / Leadership", hue: 250, level: 3, diff: 5, band: 7,
    badge: "Count the Vital Capacity", diagnosis: "GBS care failures",
    patient: "A district-to-referral GBS pathway", setting: "District hospital and JDWNRH",
    vitals: { "Monitored by SpO₂ only": "1 arrest", "Steroids given": "yes", "Transfer delayed for LP": "yes", "AFP unreported": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Respiratory failure in GBS comes suddenly and late on oximetry." },
    objectives: [
      { t: "Recognise", stages: [3] },
      { t: "Breathing and transfer", stages: [4, 5] },
      { t: "Treat and report", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "breath", t: "Relying on SpO₂ or delaying transfer." },
      { id: "tx", t: "Steroids, missed cord lesion or AFP." }
    ],
    intro: "<p><b>A GBS arrest</b> with SpO₂ 98% on the monitor.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The arrest", a: "<b>Rising weakness; SpO₂ monitored; no breath count or VC.</b>", k: "key", min: 1, why: "SpO₂ falls late in neuromuscular failure.", sec: "pearls" },
        { t: "The cord", a: "<b>'GBS' with a sensory level; no MRI.</b>", k: "key", min: 1, why: "Sensory level means a cord lesion — MRI.", sec: "pearls" }
      ] },
      { type: "exam", q: "Pathway check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Transfer", a: "<b>Delayed waiting for LP and raised CSF protein.</b>", k: "key", min: 1, why: "CSF protein often normal in week 1; treat clinically.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Availability", tier: 1, tat: 60, a: "<b>IVIg not on NEML; plasma exchange via referral blood bank; ICU at JDWNRH.</b>", k: "key", why: "Refer early before breathing fails.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Bilateral leg weakness 2 weeks after diarrhoea.", sec: "glance",
        teach: "Bilateral, rapidly progressive weakness (legs first) with reduced or absent reflexes; tingling, back pain; facial or swallowing weakness. Sensory level → MRI for cord. Child under 15 with acute flaccid weakness: AFP report with 2 stools.",
        options: [
          { t: "Suspect GBS with areflexic ascending weakness; a sensory level means cord imaging instead", ok: true, why: "Distinguishes GBS from cord compression.", ref: "Leonhard 2019" },
          { t: "Wait for raised CSF protein to diagnose", ok: false, harm: 15, pit: "breath", why: "CSF protein is often normal in week 1." },
          { t: "Ignore a sensory level", ok: false, harm: 20, pit: "tx", why: "Missed cord lesion causes paralysis." },
          { t: "Call it hysteria if reflexes are absent", ok: false, harm: 20, pit: "breath", why: "Areflexia supports GBS, not hysteria." }
        ] },
      { type: "choose", tag: "Breathing", multi: true, q: "Monitoring — select all.", sec: "glance",
        teach: "Count to 15 in one breath; VC under 15–20 mL/kg or under 1 L, or breathless talking → ICU. Calculate EGRIS. SpO₂ falls late. About 1 in 5 need ventilation in the first week.",
        options: [
          { t: "Single-breath count and vital capacity several times a day", ok: true, why: "Detects failure before SpO₂ falls.", ref: "Leonhard 2019" },
          { t: "ICU if VC under 15–20 mL/kg or under 1 litre", ok: true, why: "Impending respiratory failure.", ref: "gbs-adult chapter" },
          { t: "Calculate EGRIS for ventilation risk", ok: true, why: "Predicts need for ventilation.", ref: "gbs-adult chapter" },
          { t: "SpO₂ alone", ok: false, harm: 25, pit: "breath", why: "Falls late in neuromuscular failure." }
        ] },
      { type: "choose", tag: "Transfer", q: "District hospital; count to 15 failing.", sec: "scenarios",
        teach: "Arrange transfer to ICU now with airway support; do not wait for LP.",
        options: [
          { t: "Transfer to ICU now with airway support, without waiting for an LP", ok: true, why: "Breathing failure is imminent.", ref: "gbs-adult chapter" },
          { t: "Do the LP first", ok: false, harm: 20, pit: "breath", why: "Delays life-saving transfer." },
          { t: "Observe overnight", ok: false, harm: 25, pit: "breath", why: "He may arrest during the night." },
          { t: "Transfer without airway support", ok: false, harm: 15, pit: "breath", why: "Breathing can fail en route." }
        ] },
      { type: "choose", tag: "Treat", q: "70 kg man, can't walk 10 m, day 5.", sec: "glance",
        teach: "IVIg 0.4 g/kg daily for 5 days (within 2 weeks) — 28 g daily — or plasma exchange 200–250 mL/kg in 5 sessions (within 4 weeks); whichever is fastest. No steroids (oral harmful). Enoxaparin prophylaxis.",
        options: [
          { t: "IVIg 28 g daily for 5 days (0.4 g/kg) or plasma exchange — whichever the referral hospital gives fastest; no steroids", ok: true, why: "Equal efficacy; steroids don't help.", ref: "Leonhard 2019" },
          { t: "IVIg 280 g daily", ok: false, harm: 25, pit: "tx", why: "That is tenfold the 28 g dose." },
          { t: "High-dose steroids", ok: false, harm: 15, pit: "tx", why: "No benefit; oral steroids harmful." },
          { t: "No treatment since IVIg isn't on NEML", ok: false, harm: 20, pit: "tx", why: "Plasma exchange is an alternative." }
        ] },
      { type: "choose", tag: "AFP", q: "A 9-year-old with sudden floppy legs.", sec: "scenarios",
        teach: "Any child under 15 with acute flaccid weakness: report AFP the same day with 2 stool samples, plus GBS work-up.",
        options: [
          { t: "Report as AFP the same day with 2 stool samples, plus GBS work-up", ok: true, why: "Polio surveillance requires every case.", ref: "WHO AFP surveillance" },
          { t: "Treat as GBS only, no report", ok: false, harm: 15, pit: "tx", why: "Polio AFP surveillance is missed." },
          { t: "One stool sample next week", ok: false, harm: 10, pit: "tx", why: "Two samples promptly needed." },
          { t: "Report only if polio confirmed", ok: false, harm: 15, pit: "tx", why: "Every AFP case must be reported." }
        ] }
    ],
    debrief: `<ul><li>Areflexic ascending weakness after infection; sensory level → MRI; child &lt;15 → <b>AFP report + 2 stools</b>.</li>
      <li><b>Single-breath count and VC</b>, not SpO₂; VC &lt;15–20 mL/kg or &lt;1 L → ICU; EGRIS.</li>
      <li>Transfer early, don't wait for LP.</li>
      <li>IVIg 0.4 g/kg × 5 d or plasma exchange (IVIg not on NEML — flagged); <b>no steroids</b>.</li></ul>`
  });

  /* ===================== 4. Meningitis ===================== */
  add({
    id: "hod-meningitis-cultures-dex-ceftriaxone-1h-no-ct-delay", chapter: "meningitis-adult", chapterTitle: "Meningitis & Encephalitis — Adults",
    title: "Waiting for the CT", teaser: "A 22-year-old monk with fever, headache and neck stiffness waited 5 hours for a CT before antibiotics and died of meningococcal disease; his monastery was never given prophylaxis. Your audit also finds gentamicin added to ceftriaxone, no ampicillin for a 68-year-old, dexamethasone given a day late, and no hearing tests at discharge.", specialty: "Infectious diseases / Neurology / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Treat Before the Scan", diagnosis: "Meningitis care failures",
    patient: "An emergency and medical service", setting: "Regional referral hospital",
    vitals: { "Antibiotics after CT": "5 h", Death: "1", "Contacts given prophylaxis": "none", "Hearing tests": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every hour of antibiotic delay raises death." },
    objectives: [
      { t: "First hour", stages: [3, 4] },
      { t: "Cover and investigate", stages: [5, 6] },
      { t: "Public health and follow-up", stages: [7] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying antibiotics or dexamethasone." },
      { id: "cover", t: "Wrong cover or missed follow-up." }
    ],
    intro: "<p><b>Five hours waiting for CT</b> before meningitis antibiotics.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The death", a: "<b>Fever, neck stiffness, GCS 15, no focal signs; CT first; antibiotics after 5 h.</b>", k: "key", min: 1, why: "Blood cultures and treat; never delay for CT.", sec: "pearls" },
        { t: "The monastery", a: "<b>Not notified; no prophylaxis.</b>", k: "key", min: 1, why: "Notify and give ciprofloxacin 500 mg once to close contacts.", sec: "glance" }
      ] },
      { type: "exam", q: "Chart audit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Regimen", a: "<b>Ceftriaxone + gentamicin; dexamethasone the next day.</b>", k: "key", min: 1, why: "Dexamethasone must go with or before the first antibiotic.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Local causes", tier: 1, tat: 60, a: "<b>STG: serology for dengue, scrub typhus, malaria; GeneXpert on CSF.</b>", k: "key", why: "Think of scrub typhus and TB.", sec: "glance" }
      ] },
      { type: "choose", tag: "First hour", q: "Suspected bacterial meningitis, GCS 15, no focal signs.", sec: "glance",
        teach: "Blood cultures → dexamethasone 10 mg IV → ceftriaxone 2 g IV 12-hourly within the first hour; LP and scan can follow. Dexamethasone 10 mg 6-hourly for 4 days.",
        options: [
          { t: "Blood cultures, then dexamethasone 10 mg IV and ceftriaxone 2 g IV within the hour, before any scan", ok: true, why: "Every hour of delay raises mortality.", ref: "ESCMID 2016; STG §7.4" },
          { t: "CT first, then antibiotics", ok: false, harm: 25, pit: "delay", why: "Antibiotic delay for CT kills." },
          { t: "Dexamethasone 100 mg", ok: false, harm: 25, pit: "delay", why: "That is tenfold the 10 mg dose." },
          { t: "Dexamethasone the next day", ok: false, harm: 15, pit: "delay", why: "Must go with the first antibiotic." }
        ] },
      { type: "choose", tag: "CT", multi: true, q: "CT before LP only if — select all.", sec: "glance",
        teach: "Immunocompromised, known CNS disease, new seizure, papilloedema, low or falling GCS, focal deficit. Never delay antibiotics for CT.",
        options: [
          { t: "New seizure or focal neurological deficit", ok: true, why: "Risk of mass or herniation.", ref: "IDSA; UK 2016" },
          { t: "Papilloedema or low or falling GCS", ok: true, why: "Raised intracranial pressure risk.", ref: "meningitis-adult chapter" },
          { t: "Immunocompromise or known CNS disease", ok: true, why: "Higher risk of mass lesions.", ref: "meningitis-adult chapter" },
          { t: "Every patient with fever and headache", ok: false, harm: 10, pit: "delay", why: "Routine CT delays LP and treatment." }
        ] },
      { type: "choose", tag: "Cover", q: "A 68-year-old with meningitis.", sec: "glance",
        teach: "Add ampicillin 2 g 4-hourly if over 50 or immunosuppressed (Listeria). No gentamicin (poor CSF penetration; kidney/ear toxicity) — STG lists it; flag. Encephalitis features: aciclovir 10 mg/kg 8-hourly; scrub typhus: doxycycline.",
        options: [
          { t: "Ceftriaxone 2 g 12-hourly plus ampicillin 2 g 4-hourly for Listeria, no gentamicin (flag the STG)", ok: true, why: "Cephalosporins miss Listeria; gentamicin penetrates CSF poorly.", ref: "ESCMID 2016" },
          { t: "Add gentamicin as the STG lists", ok: false, harm: 10, pit: "cover", why: "Poor CSF penetration; toxicity." },
          { t: "Ceftriaxone alone at 68", ok: false, harm: 15, pit: "cover", why: "Ceftriaxone alone misses Listeria." },
          { t: "Ampicillin 20 g 4-hourly", ok: false, harm: 25, pit: "cover", why: "That is tenfold the 2 g dose." }
        ] },
      { type: "choose", tag: "Encephalitis", q: "Confused, behaviour change, eschar on the groin.", sec: "pearls",
        teach: "Encephalitis: add aciclovir 10 mg/kg 8-hourly (HSV mortality about 70% untreated); eschar → scrub typhus: doxycycline 100 mg BD. Lymphocytic CSF with low glucose: TB until proven otherwise.",
        options: [
          { t: "Add aciclovir for possible HSV and doxycycline 100 mg twice daily for scrub typhus", ok: true, why: "Both are treatable killers.", ref: "meningitis-adult chapter" },
          { t: "Ignore the eschar", ok: false, harm: 20, pit: "cover", why: "Ignoring it misses scrub typhus." },
          { t: "Wait for HSV PCR before aciclovir", ok: false, harm: 20, pit: "delay", why: "Untreated mortality about 70%." },
          { t: "Doxycycline 1,000 mg twice daily", ok: false, harm: 25, pit: "cover", why: "That is tenfold the 100 mg dose." }
        ] },
      { type: "choose", tag: "After", q: "Contacts and discharge.", sec: "pearls",
        teach: "Notify DPHO/CMO; ciprofloxacin 500 mg once for close contacts (rifampicin 600 mg 12-hourly × 2 days alternative). Audiology before discharge.",
        options: [
          { t: "Notify, give close contacts ciprofloxacin 500 mg once, and test hearing before discharge", ok: true, why: "Prevents outbreaks and missed deafness.", ref: "meningitis-adult chapter" },
          { t: "No notification", ok: false, harm: 20, pit: "cover", why: "Outbreaks in monasteries and hostels." },
          { t: "Ciprofloxacin 5,000 mg for contacts", ok: false, harm: 25, pit: "cover", why: "That is tenfold the 500 mg dose." },
          { t: "Skip hearing tests", ok: false, harm: 10, pit: "cover", why: "Lost window for implants." }
        ] }
    ],
    debrief: `<ul><li><b>First hour: blood cultures → dexamethasone 10 mg → ceftriaxone 2 g</b>; LP and scan later.</li>
      <li>CT first only for seizure, focal signs, papilloedema, low GCS, immunocompromise.</li>
      <li>Ampicillin 2 g 4-hourly if over 50; <b>no gentamicin</b> (STG — flagged); aciclovir for encephalitis; doxycycline for eschar.</li>
      <li>Notify; ciprofloxacin 500 mg once for contacts; hearing test before discharge.</li></ul>`
  });

  /* ===================== 5. Bell's palsy ===================== */
  add({
    id: "hod-bells-pred-50-10d-72h-eye-tape-forehead-stroke", chapter: "bells-palsy-adult", chapterTitle: "Bell's palsy",
    title: "A droop sent home with vitamins", teaser: "Patients with sudden facial weakness in your OPD get vitamin B and are sent home; few get prednisolone. A woman with a 'Bell's palsy' whose forehead wrinkled normally and who slurred her speech was having a stroke. Another developed a corneal ulcer; a man with ear vesicles and vertigo was never examined with an otoscope.", specialty: "Neurology / ENT / Leadership", hue: 280, level: 3, diff: 5, band: 7,
    badge: "Prednisolone Within 72 Hours", diagnosis: "Facial palsy care failures",
    patient: "A medical OPD", setting: "Regional referral hospital",
    vitals: { "Steroid within 72 h": "rare", "Stroke called Bell's": "1", "Corneal ulcer": "1", "Ramsay Hunt missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "The steroid window is 72 hours; strokes need immediate care." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Follow up", stages: [7] }
    ],
    pitfalls: [
      { id: "diag", t: "Missing stroke or Ramsay Hunt." },
      { id: "tx", t: "No steroid, wrong dose or no eye care." }
    ],
    intro: "<p><b>Facial palsies sent home with vitamins</b> — and a stroke missed.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The stroke", a: "<b>Forehead wrinkled normally; slurred speech; called Bell's palsy.</b>", k: "key", min: 1, why: "Forehead sparing means upper motor neuron — stroke pathway.", sec: "scenarios" },
        { t: "The ulcer", a: "<b>Eye couldn't close; no drops or taping.</b>", k: "key", min: 1, why: "Drops by day, ointment and tape at night.", sec: "pearls" }
      ] },
      { type: "exam", q: "OPD check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ear", a: "<b>No otoscopy; vesicles missed.</b>", k: "key", min: 1, why: "Otoscopy every time — Ramsay Hunt.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>Prednisolone 5 and 20 mg, aciclovir 400 mg, CMC 1% drops; STG dose line unreadable.</b>", k: "key", why: "Dose follows AAO-HNSF and trials.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Sudden right facial weakness.", sec: "glance",
        teach: "Bell's: whole half of face including forehead, worst within 72 h, no other signs. Forehead spared + slurred speech: upper motor neuron — stroke pathway now. Check forehead and limbs.",
        options: [
          { t: "Check the forehead and limbs: whole-face weakness including forehead is Bell's; forehead sparing or other signs means stroke pathway", ok: true, why: "Separates Bell's from stroke.", ref: "AAO-HNSF 2013" },
          { t: "All facial droops are Bell's", ok: false, harm: 25, pit: "diag", why: "Labelling every droop misses stroke." },
          { t: "CT for every Bell's palsy", ok: false, harm: 5, pit: "diag", why: "Clinical diagnosis; no routine imaging." },
          { t: "Forehead sparing is typical of Bell's", ok: false, harm: 20, pit: "diag", why: "Forehead sparing suggests stroke." }
        ] },
      { type: "choose", tag: "Ear", q: "Painful ear with vesicles, facial palsy and vertigo.", sec: "scenarios",
        teach: "Ramsay Hunt: aciclovir + prednisolone, ENT referral. Otoscopy every time.",
        options: [
          { t: "Ramsay Hunt syndrome — aciclovir plus prednisolone and ENT referral", ok: true, why: "Zoster needs an antiviral.", ref: "bells-palsy-adult chapter" },
          { t: "Treat as Bell's without antiviral", ok: false, harm: 15, pit: "diag", why: "Ramsay Hunt needs aciclovir." },
          { t: "Antibiotic ear drops alone", ok: false, harm: 15, pit: "diag", why: "Ear drops alone miss zoster." },
          { t: "No otoscopy needed", ok: false, harm: 10, pit: "diag", why: "Vesicles and otitis missed." }
        ] },
      { type: "choose", tag: "Steroid", q: "Bell's palsy, onset yesterday, age 40.", sec: "glance",
        teach: "Prednisolone 50 mg daily for 10 days, or 60 mg daily for 5 days then reduce by 10 mg/day — within 72 h, age 16+. Antiviral alone: no benefit. Check glucose in diabetes.",
        options: [
          { t: "Prednisolone 50 mg daily for 10 days, started within 72 hours", ok: true, why: "Faster and more complete recovery.", ref: "AAO-HNSF 2013; Sullivan 2007" },
          { t: "Prednisolone 500 mg daily", ok: false, harm: 25, pit: "tx", why: "That is tenfold the 50 mg dose." },
          { t: "Aciclovir alone", ok: false, harm: 15, pit: "tx", why: "No benefit; steroid delayed." },
          { t: "Vitamin B only", ok: false, harm: 15, pit: "tx", why: "Vitamin B has no proven benefit." }
        ] },
      { type: "choose", tag: "Eye", multi: true, q: "Eye and safety — select all.", sec: "glance",
        teach: "Lubricant drops by day, ophthalmic ointment and taping the lid shut at night (1 kg paraffin jar is skin-grade). Check glucose before steroids in diabetes.",
        options: [
          { t: "Lubricant drops by day", ok: true, why: "Drops prevent corneal drying.", ref: "bells-palsy-adult chapter" },
          { t: "Eye ointment and taping the lid at night", ok: true, why: "Closing the lid prevents corneal ulcer.", ref: "bells-palsy-adult chapter" },
          { t: "Check glucose before steroids in diabetes", ok: true, why: "Checking prevents steroid hyperglycaemia.", ref: "bells-palsy-adult chapter" },
          { t: "Skin-grade paraffin from the jar in the eye", ok: false, harm: 10, pit: "tx", why: "Use an ophthalmic preparation." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Still asymmetric at 3 months; another presents day 4.", sec: "scenarios",
        teach: "Refer at 3 months if incomplete (ENT/facial nerve; consider MRI). Over 72 h: steroid benefit uncertain; still protect the eye. Review at 1–2 weeks (eye) and 1–2 months.",
        options: [
          { t: "Refer the 3-month case to ENT and consider MRI; for day 4, protect the eye and discuss steroid", ok: true, why: "Incomplete recovery needs specialist review.", ref: "AAO-HNSF 2013" },
          { t: "Reassure the 3-month case", ok: false, harm: 15, pit: "diag", why: "May be a tumour or other cause." },
          { t: "Full steroid as if within 72 hours without discussion", ok: false, harm: 5, pit: "tx", why: "Benefit is uncertain after 72 hours." },
          { t: "No eye care after 72 hours", ok: false, harm: 15, pit: "tx", why: "The eye still needs protection." }
        ] }
    ],
    debrief: `<ul><li>Bell's = whole face incl. forehead; <b>forehead sparing → stroke pathway</b>; otoscopy every time (Ramsay Hunt → aciclovir + steroid).</li>
      <li><b>Prednisolone 50 mg × 10 days within 72 h</b> (age 16+); no antiviral alone; glucose in diabetes.</li>
      <li>Eye: drops by day, ophthalmic ointment and tape at night.</li>
      <li>Refer if incomplete at 3 months.</li></ul>`
  });
})();
