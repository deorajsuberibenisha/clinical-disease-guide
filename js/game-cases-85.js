/* Clinical Quest cases, set 85 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   central retinal artery occlusion, vestibular neuritis vs stroke (HINTS), trigeminal neuralgia, BPH with acute retention, visible haematuria.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. CRAO ===================== */
  add({
    id: "crao-cherry-red-morning", chapter: "retinal-artery-occlusion", chapterTitle: "Retinal Artery Occlusion (CRAO and BRAO)",
    title: "The eye went dark over breakfast", teaser: "A 66-year-old man suddenly lost the vision in his right eye over breakfast. No pain. The retina is pale with a cherry-red spot. This is a stroke of the eye.", specialty: "Ophthalmology", hue: 210, level: 3, diff: 3, band: 3,
    badge: "An Eye Stroke Is a Stroke", diagnosis: "Central retinal artery occlusion (embolic, AF)",
    patient: "Man, 66", setting: "District hospital emergency, Paro",
    vitals: { BP: "168/96", HR: "96 irregular", RR: "16", T: "36.8 °C" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise CRAO", stages: [3] },
      { t: "Treat within hours and exclude GCA", stages: [4] },
      { t: "Start the stroke work-up", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Acetazolamide dose errors." },
      { id: "eye-only", t: "Treating it as an eye problem only." },
      { id: "miss-gca", t: "Missing giant cell arteritis." }
    ],
    intro: "<p>A 66-year-old man <b>suddenly lost vision in his right eye</b> over breakfast, <b>1 hour ago</b>. There is <b>no pain</b>. He can only see hand movements.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset and pain", a: "<b>Sudden, painless, one eye, 1 hour ago.</b>", k: "key", why: "Sudden painless near-blindness in one eye suggests CRAO; infarction begins in about 90 minutes.", sec: "presentation" },
        { t: "Headache, scalp tenderness, jaw claudication", a: "<b>None.</b>", k: "key", why: "GCA clues in anyone over 50.", sec: "presentation" },
        { t: "Floaters or curtain", a: "No.", k: "ok", why: "Floaters and a curtain suggest retinal detachment.", sec: "ddx" },
        { t: "Palpitations, previous TIA", a: "Irregular heartbeat for months.", k: "ok", why: "AF is a source of emboli.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pupils", a: "<b>Right RAPD.</b>", k: "key", why: "RAPD shows severe retinal or optic nerve loss.", sec: "presentation" },
        { t: "Fundus", a: "<b>Pale opaque retina, cherry-red fovea, narrow arteries.</b>", k: "key", why: "The classic CRAO picture.", sec: "presentation" },
        { t: "Pulse", a: "Irregularly irregular.", k: "ok", why: "Atrial fibrillation.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ESR, CRP, platelets", tier: 2, tat: 60, a: "<b>Normal.</b>", k: "key", why: "Over 50: check now for GCA.", sec: "manage" },
        { t: "ECG", tier: 1, tat: 10, a: "<b>Atrial fibrillation.</b>", k: "key", why: "ECG for AF in the stroke work-up.", sec: "manage" },
        { t: "Glucose", tier: 1, tat: 5, a: "6.4 mmol/L.", k: "ok", why: "Part of stroke/TIA assessment.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Sudden painless near-blindness in one eye + pale retina + cherry-red spot = CRAO. Causes: emboli (carotid, heart), thrombosis, GCA. Retinal vein occlusion shows haemorrhages; detachment shows floaters and a curtain.",
        options: [
          { t: "Central retinal artery occlusion, probably embolic from AF", ok: true, why: "Pale retina, cherry-red spot and RAPD in a man with AF.", ref: "Merck: Retinal artery occlusion" },
          { t: "Retinal vein occlusion", ok: false, harm: 10, why: "Vein occlusion shows haemorrhages and swollen veins." },
          { t: "Cataract — routine referral", ok: false, harm: 30, why: "Cataract is gradual; this is an emergency." },
          { t: "Migraine aura — rest", ok: false, harm: 30, why: "Persistent monocular loss with cherry-red spot is not migraine." }
        ] },
      { type: "choose", tag: "Treat", q: "He is within 24 hours. Treatment now?", sec: "manage", heal: 10,
        teach: "Within 24 hours: lower eye pressure — timolol 0.5% drops, acetazolamide 500 mg IV or orally (2 × 250 mg NEML tablets); intermittent pressure on the closed eye; paracentesis by a specialist. GCA suspected → high-dose steroids at once.",
        options: [
          { t: "Timolol 0.5% drops, acetazolamide 500 mg (2 × 250 mg), intermittent ocular massage; urgent eye referral", ok: true, why: "Lowering eye pressure may move the embolus; time matters.", ref: "Merck; Bhutan note" },
          { t: "Acetazolamide 5000 mg", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: 500 mg (two 250 mg tablets)." },
          { t: "Review in eye OPD next week", ok: false, harm: 30, why: "Retinal infarction begins in about 90 minutes." },
          { t: "Steroid eye drops", ok: false, harm: 15, why: "Steroid drops do not treat CRAO; systemic steroids are for GCA." }
        ] },
      { type: "choose", tag: "Stroke", q: "What else does he need?", sec: "manage",
        teach: "Treat CRAO as a stroke/TIA: blood pressure, glucose, ECG for AF, carotid scan and echo at the referral hospital, then secondary prevention. Stroke risk is highest in the first weeks.",
        options: [
          { t: "Stroke work-up: carotid Doppler and echo at referral hospital; secondary prevention including AF management", ok: true, why: "CRAO is an eye stroke; the next stroke may be in the brain.", ref: "Merck; Bhutan note" },
          { t: "Nothing more — it is only an eye problem", ok: false, harm: 30, pit: "eye-only", why: "Stroke risk is highest in the first weeks." },
          { t: "Glasses", ok: false, harm: 20, pit: "eye-only", why: "Glasses don't restore a dead retina or prevent stroke." },
          { t: "Stop all his medicines", ok: false, harm: 20, why: "He needs secondary prevention, not fewer medicines." }
        ] },
      { type: "choose", tag: "GCA", scene: "<p>Next month a <b>72-year-old woman</b> has the same picture, with <b>headache, scalp tenderness and pain on chewing</b>. ESR is 92.</p>", q: "What first?", sec: "manage",
        teach: "GCA suspected (≥ 55, headache, scalp tenderness, jaw claudication, high ESR): high-dose steroids at once to protect the other eye.",
        options: [
          { t: "High-dose steroids at once, then confirm GCA", ok: true, why: "Steroids protect the other eye from GCA.", ref: "Merck; PMR/GCA chapter" },
          { t: "Wait for a biopsy before steroids", ok: false, harm: 35, pit: "miss-gca", why: "Delay can blind the other eye." },
          { t: "Ocular massage only", ok: false, harm: 30, pit: "miss-gca", why: "Arteritis needs steroids." },
          { t: "Aspirin and discharge", ok: false, harm: 30, pit: "miss-gca", why: "GCA needs high-dose steroids now." }
        ] }
    ],
    debrief: `<ul><li><b>Sudden painless monocular loss + pale retina + cherry-red spot</b> = CRAO.</li>
      <li><b>Within 24 h:</b> timolol 0.5%, acetazolamide 500 mg, ocular massage.</li>
      <li><b>Over 50:</b> ESR/CRP now; GCA → high-dose steroids at once.</li>
      <li><b>Stroke work-up:</b> ECG, carotid, echo; risk highest in the first weeks.</li></ul>`
  });

  /* ===================== 2. Vestibular neuritis vs stroke ===================== */
  add({
    id: "vertigo-hints-weaver", chapter: "vestibular-neuritis", chapterTitle: "Vestibular Neuritis and Labyrinthitis",
    title: "The room won't stop spinning", teaser: "A 52-year-old weaver has had continuous vertigo and vomiting since yesterday, a week after a cold. Is it the nerve or the brainstem? Your bedside HINTS exam decides — not the CT.", specialty: "Neurology", hue: 170, level: 3, diff: 3, band: 3,
    badge: "HINTS Beats CT", diagnosis: "Vestibular neuritis (peripheral HINTS)",
    patient: "Woman, 52, weaver", setting: "District hospital emergency, Trashiyangtse",
    vitals: { HR: "88", BP: "132/84", RR: "16", T: "36.9 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Use HINTS to separate peripheral from central", stages: [3] },
      { t: "Treat symptoms briefly", stages: [4] },
      { t: "Recognise central signs and plan recovery", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "ct-ok", t: "Trusting a normal CT to exclude stroke." },
      { id: "long-suppress", t: "Vestibular suppressants for weeks." }
    ],
    intro: "<p>A 52-year-old weaver has had <b>continuous severe vertigo</b> with <b>vomiting since yesterday</b>. She had a cold a week ago. Her hearing is normal.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pattern", a: "<b>Continuous since yesterday; worse with head movement.</b>", k: "key", why: "A single continuous severe attack fits vestibular neuritis; Ménière's is recurrent 20 min–12 h.", sec: "presentation" },
        { t: "Hearing and tinnitus", a: "<b>Normal hearing, no tinnitus.</b>", k: "key", why: "Hearing loss would mean labyrinthitis.", sec: "presentation" },
        { t: "Double vision, weakness, slurred speech", a: "None.", k: "ok", why: "Other neurological signs suggest stroke.", sec: "ddx" },
        { t: "Recent illness", a: "Cold a week ago.", k: "ok", why: "Often follows a viral illness.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine (HINTS).", items: [
        { t: "Head impulse test", a: "<b>Corrective saccade turning to the left — abnormal.</b>", k: "key", why: "An abnormal head impulse is reassuring (peripheral).", sec: "presentation" },
        { t: "Nystagmus", a: "<b>Horizontal, beating right in all gaze directions.</b>", k: "key", why: "Unidirectional horizontal nystagmus is peripheral.", sec: "presentation" },
        { t: "Test of skew", a: "<b>No vertical skew.</b>", k: "key", why: "Skew suggests a central cause.", sec: "presentation" },
        { t: "Gait", a: "Unsteady but can walk unaided.", k: "ok", why: "Inability to walk suggests stroke.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 5, a: "<b>Normal.</b>", k: "key", why: "Basic check in any acute neurological presentation.", sec: "ddx" },
        { t: "CT head", tier: 3, tat: 240, a: "Not needed if HINTS peripheral.", k: "low", why: "CT does not reliably exclude a posterior circulation stroke.", sec: "glance" }
      ] },
      { type: "choose", tag: "HINTS", q: "Peripheral or central?", sec: "ddx",
        teach: "Continuous vertigo for days + horizontal nystagmus beating one way + an abnormal head-impulse test + no skew = peripheral (vestibular neuritis). A normal head impulse, direction-changing or vertical nystagmus, skew, or inability to walk means stroke until proven otherwise.",
        options: [
          { t: "Peripheral — vestibular neuritis: abnormal head impulse, one-way nystagmus, no skew", ok: true, why: "All three HINTS findings point to the nerve, not the brainstem.", ref: "Merck: Vestibular neuritis" },
          { t: "Stroke — because the head impulse is abnormal", ok: false, harm: 15, why: "An abnormal head impulse is the reassuring, peripheral finding." },
          { t: "Ménière disease", ok: false, harm: 10, why: "Ménière's gives recurrent attacks of 20 min–12 h with hearing loss." },
          { t: "BPPV — Epley and discharge", ok: false, harm: 15, why: "BPPV gives brief positional attacks, not continuous vertigo for a day." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Symptom relief for the first days only: promethazine or prochlorperazine every 6–8 h (or an antihistamine or benzodiazepine); IV fluids if vomiting persists; optional short steroid course; then stop suppressants and start vestibular rehabilitation.",
        options: [
          { t: "Promethazine for a few days, IV fluids if vomiting; stop early and start balance exercises", ok: true, why: "Short symptom relief then rehab lets the brain compensate.", ref: "Merck; Bhutan note" },
          { t: "Promethazine and diazepam for 2 months", ok: false, harm: 25, pit: "long-suppress", why: "Suppressants beyond several weeks delay recovery and increase falls." },
          { t: "Strict bed rest until fully better", ok: false, harm: 15, why: "Movement and rehab help the brain compensate." },
          { t: "IV antibiotics", ok: false, harm: 15, why: "It is viral or post-viral inflammation." }
        ] },
      { type: "choose", tag: "Central", scene: "<p>Another patient, 64 with hypertension: continuous vertigo, <b>normal head impulse</b>, <b>nystagmus changing direction</b> with gaze, <b>cannot stand</b>. CT head is normal.</p>", q: "Plan?", sec: "ddx",
        teach: "A normal head impulse, direction-changing nystagmus or skew, or inability to walk means posterior circulation stroke until proven otherwise. CT does not reliably exclude it — refer any central sign urgently.",
        options: [
          { t: "Central signs = posterior circulation stroke until proven otherwise — urgent referral despite normal CT", ok: true, why: "HINTS is more reliable than CT for posterior stroke.", ref: "Merck; Bhutan note" },
          { t: "CT normal — vestibular neuritis, promethazine and home", ok: false, harm: 40, pit: "ct-ok", why: "CT misses posterior strokes; central HINTS signs need urgent referral." },
          { t: "Epley manoeuvre", ok: false, harm: 25, why: "This is not BPPV; central signs need stroke care." },
          { t: "Admit and review in a week", ok: false, harm: 30, why: "Stroke needs urgent specialist assessment." }
        ] },
      { type: "choose", tag: "Recovery", q: "What do you tell the weaver about recovery?", sec: "presentation",
        teach: "The worst is over in 7–10 days; recovery takes days to weeks, with residual imbalance on fast head turns. Home balance exercises once vomiting settles. Hearing loss would mean labyrinthitis — audiology and ENT.",
        options: [
          { t: "Worst over in 7–10 days; balance exercises at home; come back for hearing loss or new neuro signs", ok: true, why: "Rehab speeds compensation; new signs need review.", ref: "Merck; Bhutan note" },
          { t: "It will last for life", ok: false, harm: 15, why: "Most recover over days to weeks." },
          { t: "Keep taking promethazine until perfectly steady", ok: false, harm: 20, pit: "long-suppress", why: "Long suppressants delay recovery." },
          { t: "Avoid all head movement for a month", ok: false, harm: 15, why: "Head movement exercises help recovery." }
        ] }
    ],
    debrief: `<ul><li><b>HINTS:</b> abnormal head impulse + one-way horizontal nystagmus + no skew = peripheral.</li>
      <li><b>Normal head impulse, direction-changing/vertical nystagmus, skew, can't walk</b> = stroke until proven otherwise.</li>
      <li><b>CT doesn't exclude</b> posterior stroke.</li>
      <li><b>Promethazine for a few days,</b> then stop; balance rehab.</li></ul>`
  });

  /* ===================== 3. Trigeminal neuralgia ===================== */
  add({
    id: "trigeminal-two-teeth-gone", chapter: "trigeminal-neuralgia", chapterTitle: "Trigeminal Neuralgia",
    title: "Two teeth pulled, pain still there", teaser: "A 62-year-old woman has electric shocks in her right cheek when she chews or brushes. Two teeth have already been extracted. Start carbamazepine low — and warn her about the rash.", specialty: "Neurology", hue: 290, level: 3, diff: 2, band: 3,
    badge: "Start Low, Watch the Skin", diagnosis: "Classical trigeminal neuralgia (maxillary division)",
    patient: "Woman, 62", setting: "District hospital OPD, Wangdue",
    vitals: { HR: "78", BP: "130/80", T: "36.7 °C", Pain: "10/10 in attacks" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise classical trigeminal neuralgia", stages: [3] },
      { t: "Start carbamazepine safely", stages: [4] },
      { t: "Know the red flags and next steps", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Carbamazepine dose errors." },
      { id: "no-warn", t: "No SJS/TEN warning." },
      { id: "teeth", t: "More dental extractions." }
    ],
    intro: "<p>A 62-year-old woman has had <b>3 months of 10–30-second electric shocks</b> in her <b>right cheek and upper gum</b> when she chews or brushes. <b>Two teeth</b> were pulled; the pain continues.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain character and triggers", a: "<b>Stabbing shocks, seconds long, many a day; chewing, brushing, wind.</b>", k: "key", why: "Brief shock-like pain with trigger zones is classical TN.", sec: "presentation" },
        { t: "Between attacks", a: "<b>Pain-free.</b>", k: "key", why: "Classical TN is pain-free between paroxysms.", sec: "presentation" },
        { t: "Eating and weight", a: "Eating less; lost 3 kg.", k: "ok", why: "Weight loss when eating triggers pain.", sec: "presentation" },
        { t: "Previous rash on face", a: "None.", k: "low", why: "Postherpetic neuralgia follows shingles.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Facial sensation and corneal reflex", a: "<b>Normal.</b>", k: "key", why: "Numbness or other deficits suggest secondary TN.", sec: "invest" },
        { t: "Teeth and mouth", a: "Healed extraction sockets; no caries.", k: "ok", why: "Excludes dental pain.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HLA-B*1502", tier: 3, tat: 10080, a: "<b>Not available locally.</b>", k: "key", why: "Asian ancestry carries SJS/TEN risk with carbamazepine; screen where possible.", sec: "glance" },
        { t: "MRI brain", tier: 3, tat: 10080, a: "Not needed now — exam normal, older age.", k: "low", why: "MRI for numbness, other deficits or young age.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Trigeminal neuralgia: brief, severe, stabbing one-sided facial pain in trigeminal territory, triggered by chewing, brushing, talking or touch; normal examination. Many patients first see a dentist — unnecessary extractions are common.",
        options: [
          { t: "Classical trigeminal neuralgia", ok: true, why: "Brief triggered shocks, pain-free between, normal sensation.", ref: "Trigeminal neuralgia chapter [1]" },
          { t: "Dental abscess — extract another tooth", ok: false, harm: 30, pit: "teeth", why: "Unnecessary extractions are common; the teeth are not the cause." },
          { t: "Sinusitis — antibiotics", ok: false, harm: 15, why: "No nasal discharge or fever; the pain is paroxysmal." },
          { t: "Migraine", ok: false, harm: 15, why: "Migraine is longer and throbbing." }
        ] },
      { type: "choose", tag: "Treat", q: "Start treatment?", sec: "manage", heal: 15,
        teach: "Carbamazepine first line: 100 mg twice daily on day 1, increase gradually to the lowest effective dose, max 1200 mg/day (FDA label). Warn: rash, fever, mouth ulcers, sore throat or bruising → stop and seek care (SJS/TEN, agranulocytosis).",
        options: [
          { t: "Carbamazepine 100 mg twice daily, titrate slowly; stop at once for rash, fever, mouth ulcers, sore throat or bruising", ok: true, why: "Low start with a clear SJS/TEN warning, as HLA testing is unavailable.", ref: "FDA label; Bhutan note" },
          { t: "Carbamazepine 1000 mg twice daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: start 100 mg twice daily; maximum 1200 mg/day." },
          { t: "Carbamazepine without any warning", ok: false, harm: 25, pit: "no-warn", why: "Asian ancestry raises SJS/TEN risk; she must know the warning signs." },
          { t: "Paracetamol and codeine", ok: false, harm: 15, why: "Simple analgesics don't control neuralgic shocks." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>Another patient, <b>34 years old</b>, has similar shocks <b>plus numbness of the chin</b>.</p>", q: "What is different?", sec: "ddx",
        teach: "Numbness, other deficits or young age suggest secondary TN (tumour, MS) → MRI.",
        options: [
          { t: "Young with numbness — secondary TN; MRI for tumour or MS", ok: true, why: "Sensory loss in a young patient points to a structural cause.", ref: "Trigeminal neuralgia chapter [1]" },
          { t: "Same as classical — carbamazepine only", ok: false, harm: 25, why: "Secondary causes need imaging." },
          { t: "Dental cause", ok: false, harm: 20, why: "Numbness points to a nerve lesion, not teeth." },
          { t: "Reassure", ok: false, harm: 25, why: "Numbness in a young patient is a red flag that needs MRI." }
        ] },
      { type: "choose", tag: "Next", scene: "<p>After 8 weeks the first patient still has attacks on 800 mg/day and feels dizzy.</p>", q: "Next step?", sec: "manage",
        teach: "If carbamazepine is ineffective or not tolerated: oxcarbazepine, lamotrigine (slow titration — rash risk), gabapentin, baclofen. Refer if not controlled: microvascular decompression usually relieves pain.",
        options: [
          { t: "Add or switch to an alternative (gabapentin, lamotrigine slowly, baclofen); refer for neurosurgical opinion", ok: true, why: "Alternatives and referral for decompression when drugs fail.", ref: "Trigeminal neuralgia chapter [1]" },
          { t: "Increase carbamazepine to 2400 mg/day", ok: false, harm: 30, why: "The maximum carbamazepine dose is 1200 mg a day." },
          { t: "Pull more teeth", ok: false, harm: 30, pit: "teeth", why: "Extractions don't help TN." },
          { t: "Stop all treatment", ok: false, harm: 20, why: "She needs alternative control." }
        ] }
    ],
    debrief: `<ul><li><b>Seconds-long triggered shocks,</b> pain-free between, normal exam.</li>
      <li><b>Carbamazepine 100 mg BD,</b> titrate; max 1200 mg/day.</li>
      <li><b>HLA-B*1502 risk</b> — warn: rash, fever, ulcers, sore throat, bruising → stop.</li>
      <li><b>Numbness or young</b> → MRI. Avoid unnecessary extractions.</li></ul>`
  });

  /* ===================== 4. BPH with acute retention ===================== */
  add({
    id: "bph-retention-cold-medicine", chapter: "bph-adult", chapterTitle: "Benign Prostatic Hyperplasia & Urinary Retention — Men",
    title: "Cold medicine and a full bladder", teaser: "A 72-year-old man with years of weak stream took a cold remedy from the shop and now cannot pass urine at all. Catheterise, then plan the trial without catheter.", specialty: "Urology", hue: 45, level: 3, diff: 2, band: 3,
    badge: "Catheter, Tamsulosin, Trial", diagnosis: "Acute urinary retention from BPH precipitated by a decongestant",
    patient: "Man, 72", setting: "District hospital emergency, Bumthang",
    vitals: { HR: "98", BP: "158/92", T: "36.8 °C", Pain: "9/10" }, start: 50, target: 145,
    objectives: [
      { t: "Relieve the retention", stages: [3] },
      { t: "Start tamsulosin and plan a trial without catheter", stages: [4] },
      { t: "Prevent recurrence and refer the right men", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Tamsulosin dose errors." },
      { id: "precipitant", t: "Missing the medicine that caused it." }
    ],
    intro: "<p>A 72-year-old man has <b>not passed urine for 12 hours</b> and has severe lower abdominal pain. For years he has had a <b>weak stream and nocturia</b>. Two days ago he bought a <b>cold remedy</b> from a shop.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Urinary symptoms before", a: "<b>Weak stream, hesitancy, up 3 times a night for years.</b>", k: "key", why: "Typical BPH-related LUTS.", sec: "presentation" },
        { t: "New medicines", a: "<b>Cold tablets with a decongestant and an antihistamine.</b>", k: "key", why: "Anticholinergics and decongestants precipitate retention.", sec: "populations" },
        { t: "Blood in urine, bone pain, weight loss", a: "None.", k: "ok", why: "Red flags for cancer.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Tender, dull suprapubic mass to near the umbilicus.</b>", k: "key", why: "A distended bladder confirms retention.", sec: "presentation" },
        { t: "DRE", a: "Smooth, enlarged, rubbery prostate.", k: "ok", why: "Hard nodules would suggest cancer.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Catheter volume", tier: 1, tat: 15, a: "<b>Drains 950 mL.</b>", k: "key", why: "Confirms and relieves retention.", sec: "manage" },
        { t: "Creatinine, urine dipstick", tier: 2, tat: 60, a: "Creatinine normal; dipstick clear.", k: "ok", why: "Raised creatinine or infection change the plan.", sec: "invest" },
        { t: "PSA", tier: 2, tat: 1440, a: "Deferred — retention raises it.", k: "low", why: "PSA only after counselling if it would change management.", sec: "invest" }
      ] },
      { type: "choose", tag: "Relieve", q: "First step?", sec: "manage", heal: 15,
        teach: "Acute retention: urethral catheter (suprapubic if impossible, by trained staff). Catheterise and refer acute retention (STG §6.8).",
        options: [
          { t: "Urethral catheter now (suprapubic only by trained staff if impossible)", ok: true, why: "Relieves the painful retention immediately.", ref: "Bhutan STG §6.8" },
          { t: "Furosemide to make him pass urine", ok: false, harm: 35, why: "A diuretic fills an obstructed bladder further." },
          { t: "Tamsulosin and wait for him to void", ok: false, harm: 25, why: "Painful acute retention needs a catheter now." },
          { t: "Send to Thimphu without a catheter", ok: false, harm: 30, why: "Catheterise first, then refer." }
        ] },
      { type: "choose", tag: "Plan", q: "After catheterisation?", sec: "manage",
        teach: "Start tamsulosin 0.4 mg once daily; trial without catheter after 2–3 days; refer. Stop the decongestant and antihistamine.",
        options: [
          { t: "Stop the cold remedy; tamsulosin 0.4 mg daily; trial without catheter after 2–3 days; refer", ok: true, why: "Tamsulosin improves the chance of voiding at the trial.", ref: "Bhutan STG §6.8; chapter" },
          { t: "Tamsulosin 4 mg daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: 0.4 mg once daily." },
          { t: "Continue the cold remedy", ok: false, harm: 25, pit: "precipitant", why: "Decongestants and anticholinergics caused the retention." },
          { t: "Remove the catheter after 1 hour", ok: false, harm: 20, why: "The trial without catheter is after 2–3 days on tamsulosin." }
        ] },
      { type: "choose", tag: "Outpatient", scene: "<p>Months later a <b>68-year-old</b> has nocturia ×3 and a weak stream: IPSS 18, smooth prostate, creatinine normal, <b>post-void residual 90 mL</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Moderate LUTS: tamsulosin 0.4 mg daily, less evening fluid and caffeine; add finasteride 5 mg for prostates over about 40 mL. Refer if residual over 250 mL (STG), retention, haematuria, raised creatinine, or hard nodular prostate.",
        options: [
          { t: "Tamsulosin 0.4 mg daily, less evening fluid and caffeine; review 4–6 weeks; refer only with red flags or residual > 250 mL", ok: true, why: "Residual 90 mL with normal creatinine is managed locally.", ref: "Bhutan STG §6.8; chapter" },
          { t: "Refer for TURP now", ok: false, harm: 15, why: "Surgery is for refractory symptoms, recurrent retention, stones or renal impairment." },
          { t: "Drink more water at night", ok: false, harm: 10, why: "Less fluid in the evening helps nocturia." },
          { t: "Antibiotics", ok: false, harm: 10, why: "Clear urine; this is not infection." }
        ] },
      { type: "choose", tag: "Refer", q: "Which man needs referral?", sec: "invest",
        teach: "Refer: residual over 250 mL (STG), retention, haematuria, raised creatinine, hard nodular prostate.",
        options: [
          { t: "A man with a hard, nodular prostate and residual 300 mL", ok: true, why: "Hard nodules suggest cancer and residual over 250 mL needs referral.", ref: "Bhutan STG §6.8" },
          { t: "A man with mild nocturia and residual 50 mL", ok: false, harm: 10, why: "Mild symptoms with a low residual are managed locally." },
          { t: "A man well controlled on tamsulosin", ok: false, harm: 10, why: "Controlled symptoms do not need referral." },
          { t: "Nobody — refer only when in retention", ok: false, harm: 20, why: "Red flags need referral before retention." }
        ] }
    ],
    debrief: `<ul><li><b>Acute retention:</b> catheter, tamsulosin 0.4 mg, trial without catheter at 2–3 days, refer.</li>
      <li><b>Avoid anticholinergics and decongestants</b> in older men.</li>
      <li><b>Moderate LUTS:</b> tamsulosin, less evening fluid; finasteride 5 mg for large prostates.</li>
      <li><b>Refer:</b> residual > 250 mL, retention, haematuria, raised creatinine, hard nodule.</li></ul>`
  });

  /* ===================== 5. Visible haematuria ===================== */
  add({
    id: "haematuria-doma-smoker", chapter: "haematuria-adult", chapterTitle: "Haematuria in adults (blood in urine)",
    title: "Painless red urine", teaser: "A 64-year-old man who smoked for 40 years and chews doma passed bright red urine without pain. A clinic gave him antibiotics. Painless visible haematuria in an older smoker needs the full work-up.", specialty: "Urology", hue: 5, level: 3, diff: 3, band: 3,
    badge: "Painless Blood Gets Scoped", diagnosis: "Painless visible haematuria — high risk for urothelial cancer",
    patient: "Man, 64, smoker", setting: "District hospital OPD, Mongar",
    vitals: { HR: "82", BP: "140/86", T: "36.6 °C", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Risk-stratify haematuria", stages: [3] },
      { t: "Order the right work-up", stages: [4] },
      { t: "Avoid common traps", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "uti-only", t: "Calling it UTI and stopping." },
      { id: "warfarin", t: "Blaming warfarin and not investigating." }
    ],
    intro: "<p>A 64-year-old man passed <b>bright red urine with small clots</b> three times last week, <b>without pain</b>. He has <b>smoked 40 pack-years</b> and chews doma. A clinic gave him antibiotics.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain", a: "<b>Painless.</b>", k: "key", why: "Painless visible haematuria is the cancer warning.", sec: "presentation" },
        { t: "Smoking and doma", a: "<b>40 pack-years; chews doma.</b>", k: "key", why: "Tobacco and doma are relevant risk histories.", sec: "presentation" },
        { t: "Fever, dysuria", a: "None.", k: "ok", why: "No features of UTI.", sec: "presentation" },
        { t: "Anticoagulants", a: "None.", k: "low", why: "Patients on anticoagulants are evaluated the same.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen and DRE", a: "No mass; prostate smooth.", k: "ok", why: "Looks for masses and prostate disease.", sec: "presentation" },
        { t: "BP and oedema", a: "<b>BP 140/86; no oedema.</b>", k: "key", why: "Hypertension and oedema with proteinuria suggest a glomerular source.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine microscopy and culture", tier: 2, tat: 1440, a: "<b>> 25 RBC/HPF; no casts; culture negative.</b>", k: "key", why: "No infection and no glomerular features.", sec: "invest" },
        { t: "Urine protein", tier: 1, tat: 5, a: "Negative.", k: "ok", why: "Protein and casts suggest a renal cause.", sec: "manage" },
        { t: "Ultrasound kidneys and bladder", tier: 2, tat: 120, a: "Kidneys normal; bladder not well seen.", k: "ok", why: "Widely available, but not enough alone in high risk.", sec: "manage" }
      ] },
      { type: "choose", tag: "Risk", q: "What is his risk tier?", sec: "overview",
        teach: "High risk (any): age ≥ 60; > 30 pack-years; > 25 RBC/HPF; past gross haematuria. Intermediate: men 40–59, 10–30 pack-years, 11–25 RBC/HPF. High → cystoscopy + CT urography.",
        options: [
          { t: "High risk: ≥ 60, > 30 pack-years, gross haematuria", ok: true, why: "He meets several high-risk criteria.", ref: "AUA 2025" },
          { t: "Low risk — repeat in a year", ok: false, harm: 30, why: "Age, smoking and visible blood make him high risk." },
          { t: "Intermediate — ultrasound only", ok: false, harm: 20, why: "High risk needs cystoscopy and CT urography." },
          { t: "No risk — it was the antibiotics' job", ok: false, harm: 30, pit: "uti-only", why: "Culture is negative; this is not UTI." }
        ] },
      { type: "choose", tag: "Work-up", q: "Plan?", sec: "manage", heal: 10,
        teach: "High risk → cystoscopy + CT urography (at JDWNRH and regional referral hospitals). Stop smoking. Glomerular features → nephrology. Clots with retention → three-way catheter and irrigation.",
        options: [
          { t: "Refer for cystoscopy and CT urography; stop smoking and doma", ok: true, why: "High-risk haematuria needs both tests to find urothelial cancer.", ref: "AUA 2025; Bhutan note" },
          { t: "Another course of antibiotics", ok: false, harm: 30, pit: "uti-only", why: "No infection; antibiotics delay cancer diagnosis." },
          { t: "Tranexamic acid and discharge", ok: false, harm: 25, why: "No drug treats haematuria itself; the cause must be found." },
          { t: "Ultrasound only; reassure if normal", ok: false, harm: 25, why: "Ultrasound alone misses bladder cancers in high-risk patients." }
        ] },
      { type: "choose", tag: "Warfarin", scene: "<p>Another man on <b>warfarin</b> (INR 2.6) has visible haematuria.</p>", q: "Does warfarin explain it?", sec: "populations",
        teach: "Patients on anticoagulants are evaluated the same way — warfarin often unmasks an underlying lesion.",
        options: [
          { t: "No — evaluate him the same way as anyone else", ok: true, why: "Anticoagulants unmask, rather than cause, most lesions.", ref: "AAFP" },
          { t: "Yes — stop warfarin and don't investigate", ok: false, harm: 30, pit: "warfarin", why: "Blaming warfarin misses cancer." },
          { t: "Reduce warfarin and recheck in 6 months", ok: false, harm: 25, pit: "warfarin", why: "He still needs the full work-up." },
          { t: "Vitamin K and discharge", ok: false, harm: 25, why: "INR is in range; the cause must be found." }
        ] },
      { type: "choose", tag: "Women", scene: "<p>A <b>63-year-old woman</b> has had 'UTI' with blood four times this year; cultures were never sent.</p>", q: "Plan?", sec: "populations",
        teach: "In women with recurrent 'UTI', bladder cancer can be missed. Treat UTI then repeat urinalysis; evaluate by risk tier.",
        options: [
          { t: "Culture, then repeat urinalysis after treatment; if blood persists, evaluate by risk (cystoscopy)", ok: true, why: "Recurrent 'UTI' with haematuria can hide bladder cancer.", ref: "AAFP; AUA 2025" },
          { t: "Long-term antibiotics without tests", ok: false, harm: 25, pit: "uti-only", why: "Bladder cancer can be missed." },
          { t: "Cranberry juice", ok: false, harm: 15, why: "She needs culture and evaluation." },
          { t: "Reassure — common in women", ok: false, harm: 25, why: "Persistent haematuria needs work-up." }
        ] }
    ],
    debrief: `<ul><li><b>Microhaematuria</b> ≥ 3 RBC/HPF; risk-stratify.</li>
      <li><b>High risk</b> (≥ 60, > 30 pack-years, > 25 RBC/HPF, gross) → cystoscopy + CT urography.</li>
      <li><b>Treat UTI then repeat</b> urinalysis.</li>
      <li><b>On warfarin — evaluate the same.</b></li>
      <li>Stop smoking and doma.</li></ul>`
  });
})();
