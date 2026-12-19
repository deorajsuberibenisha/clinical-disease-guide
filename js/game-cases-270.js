/* Clinical Quest cases, set 270 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — joints and neck 1.
   A diabetic frozen shoulder (and a locked posterior dislocation after a seizure), an archery-ground knee twist
   (Ottawa rules and the reduced dislocation), cervical myelopathy behind "neck pain", a whiplash patient who wants a
   collar, and a hot olecranon bursa in a farmer. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Frozen shoulder ===================== */
  add({
    id: "shoulder-diabetic-bumthang-er-lost-vs-cuff", chapter: "shoulder-adult", chapterTitle: "Frozen Shoulder & Rotator Cuff Problems",
    title: "She can't reach behind her back", teaser: "A 52-year-old woman with diabetes in Bumthang has had 4 months of shoulder pain, now with stiffness. She can't reach behind her back or comb her hair. A neighbour told her it's a torn muscle needing surgery.", specialty: "Orthopaedics", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Passive ER Lost", diagnosis: "Adhesive capsulitis (frozen shoulder)",
    patient: "Woman, 52", setting: "Orthopaedic OPD, regional referral hospital",
    vitals: { "Passive ER": "20% of other side", "Painful arc": "none", Power: "pain-limited only", HbA1c: "9.1%" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated pain and poor glucose control slow recovery." },
    objectives: [
      { t: "Frozen vs cuff", stages: [3, 4] },
      { t: "Treat by stage", stages: [5, 6] },
      { t: "Don't miss", stages: [7] }
    ],
    pitfalls: [
      { id: "surgery", t: "Unnecessary surgery." },
      { id: "miss", t: "Missing dislocation or red flag." }
    ],
    intro: "<p>Months of pain then stiffness; <b>passive external rotation 20% of the other side</b>; diabetes.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, phases, trauma, night pain, diabetes control, seizures", a: "<b>Pain first, now stiffness; no injury; night pain; HbA1c 9.1%; no seizures or electric shock; no fever or weight loss.</b>", k: "key", min: 1, why: "Frozen shoulder: pain then stiffness; diabetes common.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Active and passive range, painful arc, cuff power, neck", a: "<b>Active and passive movement both reduced, external rotation most (20% of other side); no painful arc; cuff power normal when pain allows; neck normal.</b>", k: "key", min: 1, why: "Passive ER loss = frozen; painful arc with full passive range = cuff.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Shoulder X-ray; glucose/HbA1c", tier: 1, tat: 60, a: "<b>X-ray normal (no OA, dislocation or calcific tendinitis).</b>", k: "key", why: "X-ray excludes OA, dislocation, calcific tendinitis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Frozen shoulder or rotator cuff?", sec: "glance",
        teach: "Frozen: age 40–60, passive ER markedly reduced, no painful arc, no true weakness, X-ray normal. Cuff: over 35, painful arc 60–120°, weakness in tears, passive movement full.",
        options: [
          { t: "Frozen shoulder — passive external rotation lost, no painful arc", ok: true, why: "Passive ER loss defines it.", ref: "Shoulder chapter [1]" },
          { t: "Rotator cuff tear needing surgery", ok: false, harm: 20, pit: "surgery", why: "Cuff problems keep passive movement full." },
          { t: "Glenohumeral OA", ok: false, harm: 10, why: "The shoulder X-ray is normal." },
          { t: "Polymyalgia rheumatica", ok: false, harm: 10, why: "PMR is bilateral in older people with raised ESR." }
        ] },
      { type: "choose", tag: "Course", q: "Explain the natural history.", sec: "patho",
        teach: "Freezing (painful) 2–9 months; frozen (stiff) 4–12 months; thawing 5–24 months; recovery over 1–3 years. Diabetes: more frequent, bilateral, slower to recover.",
        options: [
          { t: "Painful, then stiff, then thawing — recovery over 1–3 years, slower with diabetes", ok: true, why: "The chapter's three phases.", ref: "Shoulder chapter" },
          { t: "It never improves without surgery", ok: false, harm: 20, pit: "surgery", why: "Most recover over 1–3 years." },
          { t: "It resolves in 2 weeks", ok: false, harm: 10, why: "Recovery takes 1–3 years." },
          { t: "Diabetes makes no difference", ok: false, harm: 10, why: "Diabetes slows recovery and makes it bilateral." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan now (freezing phase) — select all.", sec: "manage",
        teach: "Explain natural history; analgesia, short NSAID courses; physiotherapy/home exercises (pendulum, wall walking); intra-articular steroid injection. Refractory: hydrodilatation, manipulation, release.",
        options: [
          { t: "Explain the natural history; paracetamol 1 g QDS ± short ibuprofen 400 mg TDS", ok: true, why: "The chapter's analgesia and explanation.", ref: "Shoulder chapter" },
          { t: "Pendulum and wall-walking home exercises, physiotherapy", ok: true, why: "This is the listed exercise therapy.", ref: "Shoulder chapter" },
          { t: "Intra-articular steroid injection (check local supply)", ok: true, why: "Listed; preparations are not on NEML.", ref: "Shoulder chapter (Bhutan note)" },
          { t: "Immobilise in a sling for 6 weeks", ok: false, harm: 20, why: "Immobilisation worsens stiffness." }
        ] },
      { type: "choose", tag: "Dose", q: "Paracetamol dose?", sec: "drugs",
        teach: "Paracetamol 1 g QDS (maximum 4 g/day); ibuprofen 400 mg TDS short course.",
        options: [
          { t: "1 g four times daily (4 g/day maximum)", ok: true, why: "This is the chapter's paracetamol dose.", ref: "Shoulder chapter" },
          { t: "10 g four times daily", ok: false, harm: 30, why: "Tenfold overdose — liver failure." },
          { t: "1 g hourly", ok: false, harm: 30, why: "Far over the 4 g daily maximum." },
          { t: "100 mg four times daily", ok: false, harm: 10, why: "A tenth of the effective dose." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p>A <b>man after an epileptic seizure</b> has a painful shoulder held in internal rotation; he can't rotate it outwards at all.</p>", q: "Diagnosis?", sec: "ddx",
        teach: "Posterior dislocation: after seizure/electric shock, locked internal rotation. Refer locked dislocation.",
        options: [
          { t: "Posterior dislocation — X-ray (including axillary view) and refer", ok: true, why: "Seizure plus locked internal rotation is the classic clue.", ref: "Shoulder chapter (ddx)" },
          { t: "Frozen shoulder", ok: false, harm: 25, pit: "miss", why: "Acute after a seizure with locked rotation." },
          { t: "Rotator cuff tendinopathy — physiotherapy", ok: false, harm: 25, pit: "miss", why: "Misses a locked dislocation." },
          { t: "Steroid injection", ok: false, harm: 25, pit: "miss", why: "Dislocation needs reduction." }
        ] }
    ],
    debrief: `<ul><li>Frozen shoulder: <b>passive external rotation lost</b>, no painful arc, X-ray normal; diabetes common.</li>
      <li>Cuff: painful arc 60–120°, passive range full.</li>
      <li>Explain phases (1–3 years); analgesia, exercises, steroid injection.</li>
      <li><b>After seizure/shock with locked internal rotation → posterior dislocation.</b></li></ul>`
  });

  /* ===================== 2. Knee injury ===================== */
  add({
    id: "knee-archer-pop-swelling-ottawa-acl", chapter: "knee-pain-adult", chapterTitle: "Knee Pain and Knee Injuries — Adults",
    title: "A pop on the archery ground", teaser: "A 28-year-old twisted his planted leg while celebrating at an archery match, heard a pop, and the knee swelled within 2 hours. He walked 4 steps into the clinic. No bony tenderness. He wants an X-ray and MRI today.", specialty: "Orthopaedics / Sports medicine", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Pop and Swell", diagnosis: "ACL tear (haemarthrosis)",
    patient: "Man, 28", setting: "Emergency department, district hospital",
    vitals: { Swelling: "within 2 h", Steps: "4 unaided", "Bony tenderness": "none", Pulses: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed instability or vascular injury causes lasting harm." },
    objectives: [
      { t: "Danger and imaging", stages: [3, 4] },
      { t: "Diagnosis and treatment", stages: [5, 6] },
      { t: "The dislocated knee", stages: [7] }
    ],
    pitfalls: [
      { id: "xray", t: "Imaging by habit rather than rule." },
      { id: "vascular", t: "Missing vascular injury." }
    ],
    intro: "<p>Twist, <b>pop, swelling within 2 hours</b>; walks 4 steps; no bony tenderness.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mechanism, pop, timing of swelling, locking, giving way", a: "<b>Twisted on a planted foot; audible pop; swelled within 2 hours; feels unstable; no locking.</b>", k: "key", min: 1, why: "Twist + rapid swelling + pop + giving way = ACL.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pulses, peroneal nerve, straight-leg raise, effusion, Lachman, bony tenderness", a: "<b>Pulses and foot sensation normal; dorsiflexion intact; straight-leg raise possible; tense effusion; Lachman soft endpoint; no patellar or fibular-head tenderness; flexes to 90°.</b>", k: "key", min: 1, why: "Pulses and nerve first; Lachman at 20° most sensitive for ACL.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Apply Ottawa knee rules", tier: 1, tat: 5, a: "<b>Age < 55, no isolated patellar or fibular-head tenderness, flexes to 90°, walked 4 steps → no X-ray needed by the rule.</b>", k: "key", why: "Ottawa decides who needs an X-ray.", sec: "invest" }
      ] },
      { type: "choose", tag: "Ottawa", q: "X-ray?", sec: "invest",
        teach: "Ottawa: X-ray if age > 55, isolated patellar or fibular-head tenderness, cannot flex 90°, cannot take 4 steps. Sensitivity was only 71% in one audit — use judgement.",
        options: [
          { t: "Not by Ottawa rules — but use judgement given the audit's modest sensitivity", ok: true, why: "No Ottawa criterion is met.", ref: "Knee chapter [1][3]" },
          { t: "X-ray every injured knee", ok: false, harm: 10, pit: "xray", why: "The rule avoids unnecessary films." },
          { t: "Same-day MRI", ok: false, harm: 10, pit: "xray", why: "MRI is only at JDWNRH; careful re-examination first." },
          { t: "CT angiography", ok: false, harm: 15, why: "Pulses are normal and no gross instability." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Likely injury?", sec: "glance",
        teach: "ACL: twist + rapid swelling (hours), pop, giving way — the vascular ACL bleeds into the joint. Meniscus: joint-line pain, locking. MCL: valgus blow.",
        options: [
          { t: "ACL tear with haemarthrosis", ok: true, why: "Pop, rapid swelling and instability.", ref: "Knee chapter [1]" },
          { t: "Meniscal tear", ok: false, harm: 10, why: "Meniscal tears cause locking and joint-line pain." },
          { t: "MCL sprain", ok: false, harm: 10, why: "No valgus blow or medial tenderness." },
          { t: "Patellofemoral pain", ok: false, harm: 10, why: "That's gradual anterior pain on stairs." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "PRICE, analgesia, crutches, early range of motion; quadriceps rehab; suspected ACL tear in an active person → orthopaedic referral. If too painful, re-examine at 2–3 days.",
        options: [
          { t: "PRICE, crutches, early range-of-motion exercises", ok: true, why: "The chapter's acute care.", ref: "Knee chapter [1]" },
          { t: "Re-examine at 2–3 days when swelling settles", ok: true, why: "Listed re-examination timing.", ref: "Knee chapter [1]" },
          { t: "Orthopaedic referral — suspected ACL tear in an active person", ok: true, why: "This is the listed referral rule.", ref: "Knee chapter [1]" },
          { t: "Strict immobilisation in plaster for 6 weeks", ok: false, harm: 15, why: "Immobilisers are rarely needed; early movement." }
        ] },
      { type: "choose", tag: "Extensor", q: "Another patient can't straighten the knee actively after a fall.", sec: "ddx",
        teach: "Cannot straighten actively after fall → extensor mechanism rupture / patella fracture. Active straight-leg raise inability = extensor disruption.",
        options: [
          { t: "Extensor mechanism rupture or patella fracture — X-ray and refer", ok: true, why: "Lost active extension means extensor disruption.", ref: "Knee chapter [1]" },
          { t: "Simple sprain — PRICE", ok: false, harm: 20, why: "Misses an extensor rupture." },
          { t: "Meniscal tear", ok: false, harm: 15, why: "Locking differs from lost active extension." },
          { t: "Referred hip pain", ok: false, harm: 10, why: "Active extension is lost." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p>A man after a fall on an icy path has a <b>huge haemarthrosis and gross instability</b> in all directions; the knee now looks aligned.</p>", q: "Next?", sec: "populations",
        teach: "Big haemarthrosis or gross instability → possible reduced dislocation: pulses, ABI, CT angiography now — popliteal artery injury.",
        options: [
          { t: "Treat as a reduced dislocation — pulses, ABI, CT angiography now", ok: true, why: "Popliteal artery injury must be excluded.", ref: "Knee chapter [1]" },
          { t: "PRICE and review in a week", ok: false, harm: 30, pit: "vascular", why: "A missed arterial injury can cost the leg." },
          { t: "Aspirate and discharge", ok: false, harm: 25, pit: "vascular", why: "Misses the vascular danger." },
          { t: "Ottawa rules only", ok: false, harm: 20, pit: "vascular", why: "Instability needs vascular assessment." }
        ] }
    ],
    debrief: `<ul><li>Twist + pop + swelling in hours = ACL; locking = meniscus.</li>
      <li><b>Ottawa</b>: X-ray if &gt; 55, isolated patellar/fibular-head tenderness, can't flex 90°, can't walk 4 steps (modest sensitivity — use judgement).</li>
      <li>PRICE, early movement, re-examine at 2–3 days; active ACL tear → orthopaedics.</li>
      <li><b>Gross instability + big haemarthrosis → reduced dislocation: ABI/CT angiography.</b></li></ul>`
  });

  /* ===================== 3. Neck / myelopathy ===================== */
  add({
    id: "neck-62-clumsy-buttons-gait-myelopathy", chapter: "neckpain-adult", chapterTitle: "Neck Pain & Cervical Spondylosis",
    title: "Neck stiffness and dropping cups", teaser: "A 62-year-old retired teacher has years of neck stiffness. Over 6 months he has struggled with buttons, drops cups, and feels unsteady walking. A clinic gave him ibuprofen and neck exercises for spondylosis.", specialty: "Orthopaedics / Neurology", hue: 240, level: 3, diff: 5, band: 6,
    badge: "Clumsy Hands MRI", diagnosis: "Cervical spondylotic myelopathy",
    patient: "Man, 62", setting: "Medical OPD, JDWNRH",
    vitals: { Hands: "clumsy", Gait: "broad-based", Reflexes: "brisk, Hoffmann +", Bladder: "urgency" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Cord compression causes permanent loss if surgery is delayed." },
    objectives: [
      { t: "Classify", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "Radiculopathy", stages: [7] }
    ],
    pitfalls: [
      { id: "mech", t: "Treating myelopathy as mechanical pain." },
      { id: "dose", t: "Drug dose error." }
    ],
    intro: "<p>Neck stiffness with <b>clumsy hands, unsteady gait and brisk reflexes</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hand function, gait, bladder, red flags", a: "<b>Can't do buttons, drops cups; unsteady; new urinary urgency; no fever, weight loss, cancer or TB history.</b>", k: "key", min: 1, why: "Hand clumsiness, gait, bladder change = myelopathy; screen red flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Reflexes, tone, hands, gait, sensation", a: "<b>Brisk reflexes in arms and legs, positive Hoffmann, upgoing plantars; wasting of hand muscles; broad-based gait.</b>", k: "key", min: 1, why: "Hyperreflexia and gait disturbance = myelopathy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI cervical spine", tier: 3, tat: 240, a: "<b>Multilevel spondylosis with canal stenosis C4–C6 and cord signal change.</b>", k: "key", why: "MRI for myelopathy, progressive deficit, red flags.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Which neck syndrome?", sec: "glance",
        teach: "Mechanical: pain, stiffness. Radiculopathy: arm pain, paraesthesia, weakness, reflex loss (C5–C7). Myelopathy: hand clumsiness, gait disturbance, hyperreflexia, bladder change → urgent MRI.",
        options: [
          { t: "Cervical myelopathy", ok: true, why: "Clumsy hands, gait problems, brisk reflexes, bladder.", ref: "Neck chapter [1]" },
          { t: "Mechanical spondylosis", ok: false, harm: 25, pit: "mech", why: "Neurological signs rule this out." },
          { t: "C6 radiculopathy", ok: false, harm: 15, why: "Radiculopathy reduces reflexes in one root." },
          { t: "Carpal tunnel", ok: false, harm: 15, why: "Doesn't cause gait or reflex changes." }
        ] },
      { type: "choose", tag: "Urgency", q: "How fast?", sec: "invest",
        teach: "Myelopathy signs → urgent MRI. Surgery: progressive deficit, myelopathy, intractable radicular pain.",
        options: [
          { t: "Urgent MRI and spinal surgical referral", ok: true, why: "Myelopathy needs urgent imaging and surgery.", ref: "Neck chapter" },
          { t: "More neck exercises for 3 months", ok: false, harm: 25, pit: "mech", why: "Cord compression progresses." },
          { t: "Manipulation of the neck", ok: false, harm: 30, pit: "mech", why: "Dangerous with cord compression. STANDARD (not in chapter)." },
          { t: "Annual review", ok: false, harm: 25, pit: "mech", why: "Delay risks permanent loss." }
        ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Neck red flags — select all.", sec: "ddx",
        teach: "Fever, weight loss, cancer history, TB; myelopathy signs; trauma with high-risk features; severe night pain, new onset over 50; sudden severe neck pain with headache/neurology (dissection).",
        options: [
          { t: "Fever, weight loss, cancer or TB history", ok: true, why: "Suggests infection or tumour.", ref: "Neck chapter" },
          { t: "Sudden severe neck pain with headache or neurology (dissection)", ok: true, why: "A listed vascular red flag.", ref: "Neck chapter" },
          { t: "New onset over 50 with severe night pain", ok: true, why: "This is a listed neck red flag.", ref: "Neck chapter" },
          { t: "Stiffness after desk work", ok: false, harm: 10, why: "That's typical mechanical pain." }
        ] },
      { type: "choose", tag: "Surgery", q: "Surgery indications?", sec: "manage",
        teach: "Surgery: progressive deficit, myelopathy, intractable radicular pain.",
        options: [
          { t: "Progressive deficit, myelopathy or intractable radicular pain", ok: true, why: "The chapter's surgical indications.", ref: "Neck chapter" },
          { t: "Any neck pain lasting a week", ok: false, harm: 15, why: "Mechanical pain is managed conservatively." },
          { t: "Never", ok: false, harm: 20, pit: "mech", why: "Myelopathy needs decompression." },
          { t: "Only after age 80", ok: false, harm: 15, why: "Age isn't the surgical criterion." }
        ] },
      { type: "choose", tag: "Radicular", scene: "<p>A <b>48-year-old office worker</b> has neck pain into the right arm with thumb tingling, reduced C6 reflex, normal power.</p>", q: "Plan?", sec: "drugs",
        teach: "C6 radiculopathy: conservative 6–12 weeks; analgesia; neuropathic agents — amitriptyline 10–25 mg at night or gabapentin 300 mg up to TDS.",
        options: [
          { t: "Conservative 6–12 weeks; analgesia ± amitriptyline 10–25 mg at night", ok: true, why: "The chapter's radiculopathy plan and dose.", ref: "Neck chapter" },
          { t: "Amitriptyline 250 mg at night", ok: false, harm: 30, pit: "dose", why: "This is tenfold the 25 mg dose." },
          { t: "Urgent surgery", ok: false, harm: 15, why: "Power is normal; conservative care first." },
          { t: "Gabapentin 3,000 mg TDS", ok: false, harm: 30, pit: "dose", why: "This is tenfold the 300 mg dose." }
        ] }
    ],
    debrief: `<ul><li>Mechanical: reassure, stay active. Radiculopathy: dermatomal arm pain, reflex loss — conservative 6–12 weeks.</li>
      <li><b>Myelopathy</b>: clumsy hands, gait, hyperreflexia, bladder → <b>urgent MRI</b> and surgery.</li>
      <li>Red flags: fever, weight loss, cancer/TB, night pain &gt; 50, dissection.</li>
      <li>Amitriptyline 10–25 mg nocte; gabapentin 300 mg up to TDS.</li></ul>`
  });

  /* ===================== 4. Whiplash ===================== */
  add({
    id: "whiplash-taxi-rearend-collar-request", chapter: "whiplash-injury", chapterTitle: "Whiplash injury (neck sprain after a jolt)",
    title: "He wants a neck collar", teaser: "A 35-year-old taxi driver was rear-ended on the Thimphu–Paro highway yesterday. Today his neck is stiff and sore with a headache. He walked in, has no tingling or weakness, and asks for a soft collar and two weeks' bed rest.", specialty: "Emergency medicine", hue: 220, level: 3, diff: 5, band: 6,
    badge: "No Collar", diagnosis: "Whiplash-associated disorder (grade II)",
    patient: "Man, 35", setting: "Emergency department, JDWNRH",
    vitals: { Neuro: "normal", Range: "reduced", Midline: "no bony tenderness", Age: "35" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Rest and collars prolong disability." },
    objectives: [
      { t: "Exclude danger", stages: [3, 4] },
      { t: "Active management", stages: [5, 6] },
      { t: "Persistent symptoms", stages: [7] }
    ],
    pitfalls: [
      { id: "collar", t: "Collar and rest." },
      { id: "miss", t: "Missing fracture or cord injury." }
    ],
    intro: "<p>Rear-end crash, <b>delayed neck pain and stiffness</b>, no neurological symptoms.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mechanism, onset, neuro symptoms, head injury", a: "<b>Rear-ended at low speed; pain started hours later; headache; no tingling, weakness, LOC, amnesia or vomiting.</b>", k: "key", min: 1, why: "Onset can be delayed hours; screen for neuro and head injury.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Midline tenderness, range, neuro", a: "<b>Paraspinal tenderness, no midline bony tenderness; reduced range with point tenderness; neurological exam normal.</b>", k: "key", min: 1, why: "Midline tenderness and neuro signs change management.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Apply the Canadian C-spine rule", tier: 1, tat: 5, a: "<b>Low-risk features, no high-risk features → no imaging needed.</b>", k: "key", why: "The clinical rule decides who needs imaging; CT is only at referral centres.", sec: "invest" }
      ] },
      { type: "choose", tag: "Grade", q: "Grade?", sec: "glance",
        teach: "Grade I: pain, stiffness, tenderness only; II: plus reduced range and point tenderness; III: plus neuro signs; IV: fracture or dislocation (EXPERT OPINION).",
        options: [
          { t: "Grade II — pain plus reduced range and point tenderness", ok: true, why: "Matches grade II features.", ref: "Whiplash chapter (expert opinion)" },
          { t: "Grade III", ok: false, harm: 15, why: "There are no neurological signs." },
          { t: "Grade IV", ok: false, harm: 15, pit: "miss", why: "There are no fracture features." },
          { t: "Grade 0", ok: false, harm: 10, why: "He does have neck complaints." }
        ] },
      { type: "choose", tag: "Exclude", multi: true, q: "Must exclude — select all.", sec: "ddx",
        teach: "Cervical fracture/dislocation (high-risk mechanism, midline tenderness, age ≥ 65), cord/root injury (tingling, weakness), vertebral artery dissection (severe headache, neuro), head injury (LOC, amnesia, vomiting).",
        options: [
          { t: "Cervical fracture — midline tenderness, high-risk mechanism, age ≥ 65", ok: true, why: "This is a listed must-exclude condition.", ref: "Whiplash chapter" },
          { t: "Cord or root injury — tingling, weakness", ok: true, why: "This is listed by the NHS source.", ref: "Whiplash chapter (NHS)" },
          { t: "Vertebral artery dissection — severe headache, neuro signs", ok: true, why: "This is a listed must-exclude condition.", ref: "Whiplash chapter" },
          { t: "Appendicitis", ok: false, harm: 10, why: "Not related to the mechanism." }
        ] },
      { type: "choose", tag: "Collar", q: "His request for a collar and bed rest?", sec: "manage",
        teach: "Keep active; gentle neck movement exercises; no collar; no prolonged rest. Usually better within 2–3 months.",
        options: [
          { t: "No collar or bed rest — keep active with gentle neck exercises", ok: true, why: "The NHS advice in the chapter.", ref: "Whiplash chapter (NHS)" },
          { t: "Soft collar for 2 weeks", ok: false, harm: 20, pit: "collar", why: "Collars delay recovery from whiplash." },
          { t: "Two weeks' bed rest", ok: false, harm: 20, pit: "collar", why: "Prolonged rest worsens outcomes." },
          { t: "Rigid collar and CT", ok: false, harm: 15, pit: "collar", why: "He is low-risk by the C-spine rule." }
        ] },
      { type: "choose", tag: "Analgesia", q: "Analgesia?", sec: "drugs",
        teach: "Paracetamol or ibuprofen first line; short course codeine if needed (dependence risk); muscle relaxants limited role.",
        options: [
          { t: "Paracetamol or ibuprofen; short codeine course only if needed", ok: true, why: "The chapter's analgesic ladder.", ref: "Whiplash chapter (NHS)" },
          { t: "Long-term codeine", ok: false, harm: 20, why: "Dependence risk; short course only." },
          { t: "Muscle relaxants as main treatment", ok: false, harm: 10, why: "Muscle relaxants have only a limited role." },
          { t: "No analgesia", ok: false, harm: 10, why: "Analgesia allows movement." }
        ] },
      { type: "choose", tag: "Persistent", q: "Still bad at 3 months with low mood?", sec: "populations",
        teach: "Review if not better at 1 week or worsening; physiotherapy if not improving; pain specialist and psychological support for persistent symptoms. Usually better within 2–3 months.",
        options: [
          { t: "Physiotherapy, pain specialist and psychological support", ok: true, why: "The chapter's plan for persistent symptoms.", ref: "Whiplash chapter (NHS)" },
          { t: "Collar now", ok: false, harm: 15, pit: "collar", why: "Collars aren't recommended." },
          { t: "Tell him it's all in his head", ok: false, harm: 15, why: "Persistent symptoms deserve support." },
          { t: "Surgery", ok: false, harm: 20, why: "Not indicated without structural injury." }
        ] }
    ],
    debrief: `<ul><li>Whiplash: delayed neck pain after a jolt; usually better in 2–3 months.</li>
      <li>Use the <b>Canadian C-spine rule</b>; exclude fracture, cord/root injury, dissection, head injury.</li>
      <li><b>No collar, no bed rest</b>; keep active; paracetamol/ibuprofen.</li>
      <li>Review at 1 week; persistent → physio, pain and psychological support.</li></ul>`
  });

  /* ===================== 5. Septic bursitis ===================== */
  add({
    id: "bursa-olecranon-hot-graze-aspirate-cloxa", chapter: "bursitis", chapterTitle: "Bursitis (incl. Septic Bursitis)",
    title: "A hot swollen elbow after a graze", teaser: "A 45-year-old farmer has a tense, red, hot swelling over the point of his elbow for 3 days after grazing it on a stone wall. Temperature 38.1 °C. He can bend the elbow almost fully. A health worker wants to give an injection of steroid into it.", specialty: "Orthopaedics / Medicine", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Aspirate Before Antibiotic", diagnosis: "Septic olecranon bursitis (Staphylococcus aureus)",
    patient: "Man, 45", setting: "Emergency department, district hospital",
    vitals: { Temp: "38.1 °C", Skin: "red, graze", "Temp difference": "> 2.2 °C", "Elbow ROM": "near full" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated infection spreads; steroid into infection is dangerous." },
    objectives: [
      { t: "Septic or not", stages: [3, 4] },
      { t: "Treat infection", stages: [5, 6] },
      { t: "Aseptic bursitis", stages: [7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Steroid into an infected bursa." },
      { id: "abx", t: "Antibiotic before aspiration, wrong dose." }
    ],
    intro: "<p>A <b>tense, red, hot</b> olecranon bursa after a graze, with fever; elbow moves.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin break, fever, immunosuppression, gout, anticoagulants", a: "<b>Grazed 4 days ago; fever and malaise; no diabetes or steroids; no gout; no warfarin.</b>", k: "key", min: 1, why: "Skin break, fever, immunosuppression suggest sepsis; gout and warfarin are other causes.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bursa, skin, temperature, elbow movement", a: "<b>Tense tender bursa, red hot skin with cellulitis and a graze; > 2.2 °C warmer than the other side; elbow moves nearly fully, pain at end of flexion.</b>", k: "key", min: 1, why: "Temperature difference > 2.2 °C predicts infection; preserved movement = bursa, not joint.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Aspirate bursa: Gram stain, culture, crystals", tier: 2, tat: 60, a: "<b>Turbid fluid; Gram-positive cocci in clusters; no crystals; culture S. aureus.</b>", k: "key", why: "Aspirate and send fluid before the first antibiotic dose.", sec: "manage" }
      ] },
      { type: "choose", tag: "Septic?", q: "Septic or aseptic?", sec: "glance",
        teach: "Septic: tense, tender, red, hot, cellulitis, skin break, temperature difference > 2.2 °C; fever in many (absence doesn't exclude). Aseptic: fluctuant, often painless, small temperature difference.",
        options: [
          { t: "Septic bursitis", ok: true, why: "Skin break, heat, redness, fever and > 2.2 °C difference.", ref: "Bursitis chapter (AFP 2017)" },
          { t: "Aseptic bursitis", ok: false, harm: 20, pit: "steroid", why: "Too many septic features." },
          { t: "Septic arthritis of the elbow", ok: false, harm: 10, why: "Elbow movement is preserved — bursa ≠ joint." },
          { t: "Gout", ok: false, harm: 10, why: "No crystals; Gram-positive cocci." }
        ] },
      { type: "choose", tag: "Steroid?", q: "The health worker's steroid injection?", sec: "manage",
        teach: "Intrabursal triamcinolone only for deep bursa not settling after infection excluded.",
        options: [
          { t: "No — steroid only after infection is excluded, and for deep bursae", ok: true, why: "Steroid into infection is dangerous.", ref: "Bursitis chapter (Merck)" },
          { t: "Yes, triamcinolone now", ok: false, harm: 30, pit: "steroid", why: "Steroid would worsen the infection." },
          { t: "Steroid plus antibiotic together", ok: false, harm: 25, pit: "steroid", why: "Infection must be excluded first." },
          { t: "Oral prednisolone", ok: false, harm: 20, pit: "steroid", why: "Steroids are not for septic bursitis." }
        ] },
      { type: "choose", tag: "Antibiotic", multi: true, q: "Treatment — select all.", sec: "drugs",
        teach: "Anti-staphylococcal: cloxacillin 2 g IV 6-hourly or cefazolin 2 g IV 8-hourly; penicillin allergy: clindamycin or cotrimoxazole; MRSA: vancomycin; course 10–14 days; admit for IV if fever, systemic illness, immunosuppression; repeat aspiration if fluid reaccumulates.",
        options: [
          { t: "Admit — fever; cloxacillin 2 g IV 6-hourly", ok: true, why: "The chapter's dose and admission criteria.", ref: "Bursitis chapter (AFP 2017)" },
          { t: "Total course 10–14 days", ok: true, why: "The chapter's course length.", ref: "Bursitis chapter (AFP 2017)" },
          { t: "Repeat aspiration if fluid reaccumulates", ok: true, why: "This is a listed management step.", ref: "Bursitis chapter" },
          { t: "Cloxacillin 20 g IV 6-hourly", ok: false, harm: 30, pit: "abx", why: "This is tenfold the 2 g dose." }
        ] },
      { type: "choose", tag: "Allergy", q: "He says penicillin gave him a rash with lip swelling.", sec: "drugs",
        teach: "Penicillin allergy: clindamycin or cotrimoxazole; MRSA risk: vancomycin.",
        options: [
          { t: "Clindamycin (or cotrimoxazole) instead", ok: true, why: "The chapter's allergy alternatives.", ref: "Bursitis chapter" },
          { t: "Cloxacillin anyway", ok: false, harm: 30, pit: "abx", why: "Cloxacillin is a penicillin." },
          { t: "No antibiotic", ok: false, harm: 25, pit: "abx", why: "Septic bursitis needs treatment." },
          { t: "Amoxicillin", ok: false, harm: 30, pit: "abx", why: "Amoxicillin is also a penicillin." }
        ] },
      { type: "choose", tag: "Aseptic", scene: "<p>A <b>student</b> has a cool, painless, fluctuant olecranon swelling from leaning on desks.</p>", q: "Plan?", sec: "populations",
        teach: "Aseptic: avoid pressure (pads), ice, compression, NSAID for limited periods. Do not aspirate a cool, non-inflamed superficial bursa — risk of infection.",
        options: [
          { t: "Pad the elbow, stop leaning, ice, short ibuprofen — don't aspirate", ok: true, why: "Aspirating a cool superficial bursa risks infection.", ref: "Bursitis chapter (Merck; AFP)" },
          { t: "Aspirate it to drain it", ok: false, harm: 20, why: "Risks introducing infection." },
          { t: "IV cloxacillin", ok: false, harm: 15, why: "This bursa is not infected." },
          { t: "Immediate bursectomy", ok: false, harm: 15, why: "Only for persistent recurrent cases." }
        ] }
    ],
    debrief: `<ul><li>Septic: tense, red, hot, skin break, &gt; 2.2 °C warmer, fever (absence doesn't exclude).</li>
      <li><b>Aspirate before the first antibiotic</b>; cloxacillin 2 g IV 6-hourly or cefazolin 2 g 8-hourly, 10–14 days.</li>
      <li>Allergy: clindamycin/cotrimoxazole; MRSA: vancomycin; no steroid into infection.</li>
      <li>Cool superficial bursa: pad, avoid pressure, don't aspirate.</li></ul>`
  });
})();
