/* Clinical Quest cases, set 201 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   CIDP, transverse myelitis, optic neuritis, cluster headache, post-dural puncture headache.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. CIDP ===================== */
  add({
    id: "cidp-four-months-weaker", chapter: "cidp", chapterTitle: "Chronic inflammatory demyelinating polyradiculoneuropathy (CIDP)",
    title: "Four months of getting weaker", teaser: "A 48-year-old shopkeeper can no longer climb the stairs or button his shirt. It has crept up over four months, and his reflexes are gone. Not GBS — the clock says otherwise.", specialty: "Neurology", hue: 230, level: 3, diff: 3, band: 3,
    badge: "Count the Weeks", diagnosis: "Chronic inflammatory demyelinating polyradiculoneuropathy",
    patient: "Man, 48", setting: "District hospital medical OPD, Phuentsholing",
    vitals: { HR: "80", BP: "130/82", RR: "16", SpO2: "98%" }, start: 60, target: 145,
    objectives: [
      { t: "Separate CIDP from GBS by time", stages: [3] },
      { t: "Screen for mimics and confirm", stages: [4] },
      { t: "Choose practical treatment", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "gbs-label", t: "Calling a 4-month illness GBS." },
      { id: "no-screen", t: "Skipping the mimic screen." }
    ],
    intro: "<p>A 48-year-old shopkeeper has <b>4 months of slowly worsening weakness</b>: he cannot climb stairs or do up buttons, and his <b>feet feel numb</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Time course", a: "<b>Steadily worse over 4 months.</b>", k: "key", why: "Progression beyond 8 weeks defines CIDP rather than GBS.", sec: "glance" },
        { t: "Diabetes, HIV, family history", a: "No known diabetes; no family history; no high arches.", k: "ok", why: "Diabetes, HIV and hereditary neuropathy are mimics.", sec: "ddx" },
        { t: "Breathing, swallowing", a: "Normal.", k: "ok", why: "Autonomic and cranial involvement is less than in GBS.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Power", a: "<b>Proximal and distal weakness, both sides.</b>", k: "key", why: "Symmetric proximal plus distal weakness is typical of CIDP.", sec: "presentation" },
        { t: "Reflexes and sensation", a: "<b>Areflexia; glove-and-stocking sensory loss.</b>", k: "key", why: "Absent reflexes with sensory loss support CIDP.", sec: "presentation" },
        { t: "UMN signs, organomegaly", a: "None.", k: "ok", why: "UMN signs suggest MND; organomegaly suggests POEMS.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose/HbA1c, SPEP + immunofixation, HIV, hepatitis, TFT, B12", tier: 2, tat: 1440, a: "<b>All normal; no paraprotein.</b>", k: "key", why: "The mimic screen comes before labelling CIDP.", sec: "invest" },
        { t: "Nerve conduction studies", tier: 3, tat: 10080, a: "Demyelination at JDWNRH.", k: "ok", why: "NCS confirm demyelination.", sec: "invest" },
        { t: "CSF", tier: 3, tat: 1440, a: "Protein high, cells normal.", k: "ok", why: "Albuminocytological dissociation supports the diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "CIDP: symmetric proximal + distal weakness, sensory loss, areflexia; progressive or relapsing > 8 weeks. GBS reaches its nadir within weeks; 2–5% of GBS is reclassified as CIDP.",
        options: [
          { t: "CIDP — progressive over > 8 weeks", ok: true, why: "Four months of symmetric weakness with areflexia.", ref: "CIDP chapter [1]" },
          { t: "Guillain–Barré syndrome", ok: false, harm: 25, pit: "gbs-label", why: "GBS peaks within weeks; this has progressed for 4 months." },
          { t: "Motor neurone disease", ok: false, harm: 20, why: "MND has UMN signs and no sensory loss." },
          { t: "Age-related weakness", ok: false, harm: 25, why: "Areflexia with weakness at 48 is a disease, not age." }
        ] },
      { type: "choose", tag: "Mimics", q: "Why screen so widely?", sec: "glance",
        teach: "Up to 50% of referred 'CIDP' is misdiagnosed — check mimics: diabetes, paraprotein (anti-MAG, POEMS), HIV, hepatitis, thyroid, B12, hereditary neuropathy.",
        options: [
          { t: "Up to half of referred 'CIDP' is a mimic; the screen prevents wrong long-term treatment", ok: true, why: "Misdiagnosis exposes patients to needless immunotherapy.", ref: "CIDP chapter [2]" },
          { t: "Not needed — clinical picture is enough", ok: false, harm: 25, pit: "no-screen", why: "Misdiagnosis is common without the screen." },
          { t: "Only an MRI brain is needed", ok: false, harm: 20, why: "CIDP is a peripheral nerve disease; brain MRI doesn't help." },
          { t: "Start treatment and test only if it fails", ok: false, harm: 20, pit: "no-screen", why: "Screen first, then treat." }
        ] },
      { type: "choose", tag: "Treat", q: "Practical first treatment in Bhutan?", sec: "manage", heal: 15,
        teach: "IVIG, steroids or plasma exchange. IVIG is costly and limited — oral prednisolone daily or pulsed dexamethasone 4 days every 4 weeks are practical first choices. Long-term; physiotherapy and orthoses.",
        options: [
          { t: "Specialist-started steroids (daily prednisolone or pulsed dexamethasone 4 days every 4 weeks) + physiotherapy", ok: true, why: "Effective and available where IVIG is limited.", ref: "CIDP chapter [1]; Bhutan note" },
          { t: "No treatment — it will burn out", ok: false, harm: 30, why: "Untreated CIDP keeps progressing." },
          { t: "Antibiotics", ok: false, harm: 20, why: "CIDP is autoimmune, not infective." },
          { t: "Single 3-day steroid course and stop", ok: false, harm: 20, why: "Treatment is long term with maintenance." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Long-term care?", sec: "manage",
        teach: "Treatment is long term. Steroid-sparing agents (azathioprine, mycophenolate) where needed; rehabilitation with physiotherapy and orthoses.",
        options: [
          { t: "Regular neurology review, steroid-sparing drug if needed, physiotherapy", ok: true, why: "CIDP is chronic and relapsing.", ref: "CIDP chapter [1]" },
          { t: "Discharge after first response", ok: false, harm: 20, why: "Relapses are common and need monitoring." },
          { t: "Bed rest", ok: false, harm: 15, why: "Physiotherapy and orthoses help function." },
          { t: "High-dose steroids forever without review", ok: false, harm: 20, why: "Steroid-sparing agents limit long-term harm." }
        ] }
    ],
    debrief: `<ul><li><b>> 8 weeks</b> of symmetric proximal + distal weakness, areflexia = CIDP.</li>
      <li><b>Screen mimics:</b> glucose, paraprotein, HIV, hepatitis, TFT, B12.</li>
      <li><b>Steroids</b> are practical first line where IVIG is limited.</li>
      <li>Long-term care with physiotherapy.</li></ul>`
  });

  /* ===================== 2. Transverse myelitis ===================== */
  add({
    id: "transverse-myelitis-band-chest", chapter: "transverse-myelitis", chapterTitle: "Acute transverse myelitis",
    title: "A tight band round the chest", teaser: "A 24-year-old had a cold last week. Since yesterday his legs are weak, he feels a tight band around his chest, and he hasn't passed urine. First, rule out compression.", specialty: "Neurology", hue: 250, level: 3, diff: 3, band: 3,
    badge: "Find the Level", diagnosis: "Acute complete transverse myelitis (post-infectious)",
    patient: "Man, 24", setting: "District hospital emergency, Bumthang",
    vitals: { HR: "92", BP: "126/80", RR: "16", T: "37.4 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise a cord syndrome", stages: [3] },
      { t: "Exclude compression and refer", stages: [4] },
      { t: "Steroids and supportive care", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-mri", t: "Treating without excluding compression." },
      { id: "retention", t: "Transferring without a catheter." }
    ],
    intro: "<p>A 24-year-old had a <b>cold last week</b>. Since yesterday he has <b>tingling and weak legs</b>, a <b>tight band around his chest</b>, and has <b>not passed urine</b> for 12 hours.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Speed of onset", a: "<b>Over 24 hours, after a viral illness.</b>", k: "key", why: "Hours–days onset after infection suggests transverse myelitis.", sec: "presentation" },
        { t: "Back pain, fever, TB contact, cancer", a: "Mild back ache; no TB contact.", k: "ok", why: "These suggest compression (abscess, tumour, Pott).", sec: "ddx" },
        { t: "Vision problems, hiccups", a: "None.", k: "ok", why: "Optic neuritis or hiccups suggest NMOSD.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Sensory level", a: "<b>Sensory level at T6.</b>", k: "key", why: "A sensory level localises a spinal cord lesion; GBS has none.", sec: "ddx" },
        { t: "Legs", a: "<b>Flaccid, areflexic legs.</b>", k: "key", why: "Spinal shock gives flaccid areflexic limbs early, mimicking GBS.", sec: "presentation" },
        { t: "Bladder", a: "Palpable to umbilicus.", k: "ok", why: "Urinary retention is part of the syndrome.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI whole spine + brain", tier: 3, tat: 1440, a: "<b>Needs JDWNRH — urgent.</b>", k: "key", why: "MRI excludes compression; it is at JDWNRH only.", sec: "invest" },
        { t: "HIV, syphilis, TB screen", tier: 2, tat: 1440, a: "Sent.", k: "ok", why: "Exclude before steroids where possible.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "presentation",
        teach: "Weakness, sensory level, bladder/bowel failure over hours–days with a band around the chest = acute transverse myelitis. But compression must be excluded first.",
        options: [
          { t: "Acute transverse myelitis — compression must be excluded", ok: true, why: "Sensory level, retention and a band after a viral illness.", ref: "Transverse myelitis chapter [1][2]" },
          { t: "Guillain–Barré syndrome", ok: false, harm: 25, why: "GBS has no sensory level and is ascending." },
          { t: "Functional weakness", ok: false, harm: 35, why: "A sensory level and retention are objective cord signs." },
          { t: "Muscle strain", ok: false, harm: 30, why: "Strain doesn't cause retention or a sensory level." }
        ] },
      { type: "choose", tag: "Act", q: "First steps here?", sec: "glance", heal: 15,
        teach: "Urgent MRI whole spine — exclude compression. MRI is at JDWNRH only: refer early, catheterise the bladder before transfer.",
        options: [
          { t: "Catheterise; urgent referral to JDWNRH for MRI whole spine", ok: true, why: "Relieves retention and finds compression fast.", ref: "Transverse myelitis chapter; Bhutan note" },
          { t: "Transfer without a catheter", ok: false, harm: 25, pit: "retention", why: "The Bhutan note says catheterise the bladder before transfer." },
          { t: "Start steroids and keep here for a week", ok: false, harm: 30, pit: "no-mri", why: "Compression must be excluded by MRI first." },
          { t: "Lumbar puncture only", ok: false, harm: 20, pit: "no-mri", why: "MRI comes first to exclude compression." }
        ] },
      { type: "choose", tag: "Steroid", q: "MRI: no compression; T4–T8 inflammation. Treatment?", sec: "manage",
        teach: "IV methylprednisolone 1 g daily for 3–7 days, as early as possible. Plasma exchange for steroid-refractory, best within 15 days.",
        options: [
          { t: "IV methylprednisolone 1 g daily for 3–7 days; plasma exchange if not improving", ok: true, why: "Early high-dose steroid is first-line.", ref: "Transverse myelitis chapter [2]" },
          { t: "Methylprednisolone 10 g daily", ok: false, harm: 40, why: "Tenfold error: 1 g daily (2 × 500 mg vials)." },
          { t: "Oral prednisolone 5 mg daily", ok: false, harm: 25, why: "High-dose IV steroid is the recommended treatment." },
          { t: "No treatment", ok: false, harm: 30, why: "Early treatment is recommended." }
        ] },
      { type: "choose", tag: "Support", q: "Ward care?", sec: "manage",
        teach: "Bladder catheter, bowel care, VTE prophylaxis, pressure care, early rehabilitation. Outcome: ~1/3 recover, 1/3 moderate, 1/3 severe disability.",
        options: [
          { t: "Catheter, bowel care, VTE prophylaxis, turning for pressure areas, early rehab", ok: true, why: "Prevents complications of paralysis.", ref: "Transverse myelitis chapter" },
          { t: "Bed rest, no turning", ok: false, harm: 25, why: "Pressure sores form quickly in paralysed patients." },
          { t: "Promise full recovery", ok: false, harm: 15, why: "About a third keep severe disability." },
          { t: "No VTE prophylaxis", ok: false, harm: 20, why: "Paralysis raises clot risk." }
        ] }
    ],
    debrief: `<ul><li><b>Sensory level + retention + band</b> = cord.</li>
      <li><b>MRI whole spine first</b> — exclude compression; catheterise before transfer.</li>
      <li><b>IV methylprednisolone 1 g daily 3–7 days;</b> PLEX if not improving.</li>
      <li>Catheter, bowel, VTE, pressure care, rehab.</li></ul>`
  });

  /* ===================== 3. Optic neuritis ===================== */
  add({
    id: "optic-neuritis-washed-colours", chapter: "optic-neuritis", chapterTitle: "Optic Neuritis",
    title: "The colours have washed out", teaser: "A 27-year-old nurse's right eye has been dimming for four days and hurts when she looks sideways. Red looks pink. The disc looks normal — the patient sees nothing and the doctor sees nothing.", specialty: "Neuro-ophthalmology", hue: 210, level: 3, diff: 3, band: 3,
    badge: "Swing the Torch", diagnosis: "Acute demyelinating optic neuritis",
    patient: "Woman, 27", setting: "District hospital OPD, Paro",
    vitals: { VA: "6/36 right", HR: "76", BP: "116/72", T: "36.7 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise optic neuritis", stages: [3] },
      { t: "Avoid low-dose oral prednisolone", stages: [4] },
      { t: "Refer for MRI and antibodies", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "low-pred", t: "Low-dose oral prednisolone alone." },
      { id: "dose-error", t: "Methylprednisolone dose errors." }
    ],
    intro: "<p>A 27-year-old nurse has <b>falling vision in her right eye over 4 days</b>. It <b>hurts when she moves the eye</b>, and <b>colours look washed out</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain on eye movement", a: "<b>Yes.</b>", k: "key", why: "Pain on eye movement is typical of optic neuritis.", sec: "presentation" },
        { t: "Earlier tingling or weakness", a: "Numb leg for a week last year.", k: "ok", why: "Previous neurological episodes suggest MS.", sec: "overview" },
        { t: "Age, vascular risks", a: "27; none.", k: "ok", why: "Ischaemic optic neuropathy is older, painless, vascular.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Swinging torch", a: "<b>Right RAPD.</b>", k: "key", why: "RAPD shows optic nerve disease when the other eye is spared.", sec: "presentation" },
        { t: "Colour vision", a: "<b>Red desaturated.</b>", k: "key", why: "Colour loss out of proportion to acuity.", sec: "presentation" },
        { t: "Fundus", a: "Normal disc.", k: "ok", why: "Disc is normal in ~2/3 (retrobulbar).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Gadolinium MRI brain + orbits", tier: 3, tat: 2880, a: "<b>At JDWNRH.</b>", k: "key", why: "MRI shows MS risk and nerve enhancement.", sec: "glance" },
        { t: "AQP4, MOG antibodies", tier: 3, tat: 20160, a: "Sent abroad.", k: "ok", why: "NMOSD and MOGAD need different long-term drugs.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Young adult + vision falling over days in one eye + pain on moving the eye + washed-out colours + RAPD = optic neuritis. Mostly MS.",
        options: [
          { t: "Optic neuritis (likely demyelinating)", ok: true, why: "Pain on eye movement, colour loss and RAPD in a young woman.", ref: "Merck" },
          { t: "Refractive error — glasses", ok: false, harm: 25, why: "Glasses don't cause RAPD or pain." },
          { t: "Ischaemic optic neuropathy", ok: false, harm: 15, why: "That is older, painless, with vascular risks." },
          { t: "Malingering — normal fundus", ok: false, harm: 35, why: "The disc is normal in 2/3; RAPD is objective." }
        ] },
      { type: "choose", tag: "Steroid", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Methylprednisolone 1000 mg IV daily × 3 days (2 × 500 mg NEML vials), then 11-day oral taper — speeds recovery; final vision unchanged. Never low-dose oral prednisone alone (more recurrences).",
        options: [
          { t: "Methylprednisolone 1 g IV daily × 3 days (2 × 500 mg vials), then oral taper", ok: true, why: "Speeds recovery of vision.", ref: "EyeWiki; Merck" },
          { t: "Prednisolone 20 mg daily orally alone", ok: false, harm: 30, pit: "low-pred", why: "Low-dose oral alone gives no benefit and more recurrences." },
          { t: "Methylprednisolone 10 g IV", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 1 g daily." },
          { t: "Antibiotic eye drops", ok: false, harm: 20, why: "This is optic nerve inflammation." }
        ] },
      { type: "choose", tag: "Refer", q: "Why neurology and antibody tests?", sec: "manage",
        teach: "Neurology referral: MS risk counselling; NMOSD/MOGAD need different long-term drugs — some MS drugs harm them. Plasma exchange for NMOSD or severe cases not recovering.",
        options: [
          { t: "MS risk counselling; AQP4/MOG results change long-term drugs", ok: true, why: "Some MS drugs harm NMOSD/MOGAD.", ref: "Merck" },
          { t: "No referral needed", ok: false, harm: 20, why: "MS risk needs neurology follow-up." },
          { t: "Start any MS drug now", ok: false, harm: 25, why: "Wait for antibodies; wrong drugs harm NMOSD." },
          { t: "Only an eye clinic", ok: false, harm: 15, why: "Neurology manages MS/NMOSD risk." }
        ] },
      { type: "choose", tag: "Outlook", q: "She asks: will I see again?", sec: "glance",
        teach: "Typical recovery in 2–3 months; 94% see 20/40 or better at 5 years. NMOSD recovers worse.",
        options: [
          { t: "Most recover well over 2–3 months; 94% see 20/40 or better at 5 years", ok: true, why: "Accurate and hopeful, based on long-term outcome data.", ref: "EyeWiki" },
          { t: "She will go blind", ok: false, harm: 20, why: "Most recover well; 94% see 20/40 or better." },
          { t: "Steroids guarantee better final vision", ok: false, harm: 15, why: "Steroids speed recovery; final vision is unchanged." },
          { t: "Vision will be back tomorrow", ok: false, harm: 10, why: "Recovery takes weeks to months." }
        ] }
    ],
    debrief: `<ul><li><b>Pain on eye movement + colour loss + RAPD</b> = optic neuritis; disc normal in 2/3.</li>
      <li><b>IV methylprednisolone 1 g × 3 days</b>, then taper — never low-dose oral alone.</li>
      <li><b>MRI + AQP4/MOG;</b> neurology.</li>
      <li>94% see 20/40 or better at 5 years.</li></ul>`
  });

  /* ===================== 4. Cluster headache ===================== */
  add({
    id: "cluster-2am-pacing", chapter: "cluster-headache", chapterTitle: "Cluster headache",
    title: "2 a.m. every night", teaser: "A 32-year-old man paces the emergency room holding his right eye, which is red and streaming. It wakes him at 2 a.m. every night for three weeks. The cheapest treatment is on the wall.", specialty: "Neurology", hue: 15, level: 3, diff: 2, band: 3,
    badge: "Oxygen on the Wall", diagnosis: "Episodic cluster headache",
    patient: "Man, 32", setting: "District hospital emergency, Samdrup Jongkhar",
    vitals: { HR: "104", BP: "142/88", RR: "18", SpO2: "98%" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise cluster headache", stages: [3] },
      { t: "Abort the attack", stages: [4] },
      { t: "Bridge and prevent", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "low-o2", t: "Low-flow oxygen." },
      { id: "opioid", t: "Opioids instead of oxygen." }
    ],
    intro: "<p>A 32-year-old man is <b>pacing</b> the emergency room, pressing his <b>right eye</b>, which is <b>red and watering</b>. Attacks <b>wake him at 2 a.m. nightly</b> for 3 weeks and last about 45 minutes.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pattern", a: "<b>Same time nightly, 30–60 min, always right side.</b>", k: "key", why: "Fixed-time, unilateral, 30–60 min attacks are cluster headache.", sec: "glance" },
        { t: "Behaviour in attack", a: "<b>Paces, can't lie still.</b>", k: "key", why: "Restlessness separates cluster from migraine (lies still).", sec: "ddx" },
        { t: "Alcohol", a: "Beer sets it off during this bout.", k: "ok", why: "Alcohol triggers attacks only during bouts.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Right eye", a: "<b>Tearing, red eye, small pupil, drooping lid.</b>", k: "key", why: "Same-side autonomic features and Horner.", sec: "presentation" },
        { t: "Eye pressure, age", a: "Normal; 32.", k: "ok", why: "Angle closure and GCA are differentials.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 1, a: "<b>Diagnosis is clinical.</b>", k: "key", why: "Classic features need no test to treat.", sec: "invest" },
        { t: "MRI brain", tier: 3, tat: 10080, a: "Outpatient.", k: "ok", why: "Exclude pituitary or structural lesions.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Unilateral orbitotemporal attacks of 30–60 min, same time daily, restless, with same-side tearing, red eye, rhinorrhoea, ptosis = cluster headache. Mainly men 20–40.",
        options: [
          { t: "Episodic cluster headache", ok: true, why: "Fixed-time, unilateral, restless, autonomic features.", ref: "Cluster headache chapter [1]" },
          { t: "Migraine", ok: false, harm: 15, why: "Migraine sufferers lie still; attacks last longer." },
          { t: "Trigeminal neuralgia", ok: false, harm: 15, why: "Neuralgia lasts seconds and is triggered." },
          { t: "Conjunctivitis", ok: false, harm: 20, why: "The red eye comes with severe timed pain." }
        ] },
      { type: "choose", tag: "Abort", q: "Treat the attack now?", sec: "manage", heal: 15,
        teach: "100% oxygen via non-rebreather mask at 12–15 L/min — cheap, safe, available in every emergency room. Or sumatriptan injection.",
        options: [
          { t: "100% oxygen via non-rebreather at 12–15 L/min", ok: true, why: "First-line abortive, available everywhere.", ref: "Cluster headache chapter [1]; Bhutan note" },
          { t: "Nasal prongs 2 L/min", ok: false, harm: 20, pit: "low-o2", why: "Needs 100% oxygen at 12–15 L/min by non-rebreather." },
          { t: "IM pethidine", ok: false, harm: 25, pit: "opioid", why: "Opioids are not cluster treatment; oxygen is." },
          { t: "Oral paracetamol and wait", ok: false, harm: 15, why: "Oral analgesics are too slow for cluster attacks." }
        ] },
      { type: "choose", tag: "Bridge", q: "How to stop nightly attacks?", sec: "manage",
        teach: "Bridge: prednisolone (~60 mg daily) or greater occipital nerve block. Prevent: verapamil first choice; lithium, topiramate, valproate.",
        options: [
          { t: "Short prednisolone bridge (~60 mg daily) + start verapamil prevention", ok: true, why: "Bridge while verapamil takes effect.", ref: "Cluster headache chapter [1]" },
          { t: "Prednisolone 600 mg daily", ok: false, harm: 40, why: "Tenfold error: about 60 mg daily." },
          { t: "Daily opioids", ok: false, harm: 25, pit: "opioid", why: "Opioids are not a cluster preventive." },
          { t: "Nothing — it will pass", ok: false, harm: 15, why: "Bouts last 1–3 months; prevention helps." }
        ] },
      { type: "choose", tag: "Home", q: "Advice for the bout?", sec: "glance",
        teach: "Advise no alcohol during a bout. Oxygen at home if available.",
        options: [
          { t: "No alcohol during the bout; oxygen and triptan plan; follow-up", ok: true, why: "Alcohol triggers attacks during bouts.", ref: "Cluster headache chapter [1]" },
          { t: "Drink beer to sleep", ok: false, harm: 20, why: "Alcohol triggers attacks in a bout." },
          { t: "Stay in bed during attacks", ok: false, harm: 10, why: "Restlessness is part of it; treatment matters." },
          { t: "Only come back if it lasts a year", ok: false, harm: 15, why: "Prevention should start now." }
        ] }
    ],
    debrief: `<ul><li><b>Unilateral, 30–60 min, fixed time, restless + autonomic</b> = cluster.</li>
      <li><b>100% O₂ via non-rebreather 12–15 L/min.</b></li>
      <li><b>Bridge</b> prednisolone ~60 mg; <b>prevent</b> verapamil.</li>
      <li>No alcohol during a bout.</li></ul>`
  });

  /* ===================== 5. Post-dural puncture headache ===================== */
  add({
    id: "pdph-day2-caesarean", chapter: "post-dural-puncture-headache", chapterTitle: "Post-dural puncture headache (spinal headache)",
    title: "Better lying down", teaser: "Two days after a caesarean under spinal, a 31-year-old cannot sit up to feed her baby: the headache is crushing when she sits, gone when she lies. Then, on another ward, a day-6 mother has a constant headache and a fit.", specialty: "Obstetric anaesthesia", hue: 300, level: 3, diff: 2, band: 3,
    badge: "Postural Is Key", diagnosis: "Post-dural puncture headache",
    patient: "Woman, 31, day 2 after CS", setting: "District hospital postnatal ward, Wangdue",
    vitals: { HR: "84", BP: "118/76", T: "36.8 °C", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise PDPH", stages: [3] },
      { t: "Treat and refer when severe", stages: [4] },
      { t: "Spot the dangerous mimic", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-bp", t: "Not checking BP (pre-eclampsia)." },
      { id: "miss-cvt", t: "Calling a non-postural headache PDPH." }
    ],
    intro: "<p>A 31-year-old, <b>day 2 after caesarean under spinal anaesthesia</b>, has a <b>severe fronto-occipital headache</b> within minutes of <b>sitting up</b>; it <b>eases when she lies flat</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Posture", a: "<b>Worse within 15 min of sitting; better lying.</b>", k: "key", why: "Postural headache within 5 days of dural puncture is PDPH.", sec: "glance" },
        { t: "Spinal details", a: "Two attempts.", k: "ok", why: "Larger or repeated punctures raise risk.", sec: "overview" },
        { t: "Fever, seizures, visual change", a: "None.", k: "ok", why: "These suggest meningitis, CVT or eclampsia.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Blood pressure", a: "<b>118/76.</b>", k: "key", why: "Pre-eclampsia must be excluded with BP.", sec: "ddx" },
        { t: "Neck, neuro", a: "Mild neck stiffness; no focal signs.", k: "ok", why: "Neck stiffness occurs in PDPH; fever would suggest meningitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine protein", tier: 1, tat: 5, a: "<b>Negative.</b>", k: "key", why: "Supports excluding pre-eclampsia.", sec: "ddx" },
        { t: "CT head", tier: 3, tat: 240, a: "Not needed.", k: "low", why: "Imaging only for atypical features.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "PDPH starts within 5 days of dural puncture, worse within 15 min of sitting/standing, better lying; usually resolves within 2 weeks.",
        options: [
          { t: "Post-dural puncture headache", ok: true, why: "Postural headache on day 2 after spinal.", ref: "ICHD-3" },
          { t: "Migraine", ok: false, harm: 15, why: "Migraine isn't relieved by lying flat." },
          { t: "Pre-eclampsia", ok: false, harm: 15, why: "BP and urine protein are normal, against pre-eclampsia." },
          { t: "Meningitis", ok: false, harm: 15, why: "No fever; headache is postural." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Conservative: fluids, paracetamol, ibuprofen, caffeine. Epidural blood patch for severe/persistent — done by anaesthetists at referral hospitals. Day 2 after CS and cannot sit up → blood patch referral. She needs help caring for the baby while flat.",
        options: [
          { t: "Fluids, regular paracetamol ± ibuprofen, caffeine; help with the baby; anaesthetist review for blood patch as she can't sit up", ok: true, why: "Conservative care plus blood patch for severe cases.", ref: "PDPH chapter" },
          { t: "Tell her to sit up and push through", ok: false, harm: 25, why: "Upright posture worsens the leak headache." },
          { t: "Strong opioids", ok: false, harm: 15, why: "Conservative analgesia and blood patch are the plan." },
          { t: "Discharge without follow-up", ok: false, harm: 20, why: "Severe PDPH needs anaesthetic review." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>Another mother, <b>day 6</b> after spinal, has a <b>constant headache</b>, not changed by posture, and has a <b>seizure</b>.</p>", q: "Now?", sec: "scenarios",
        teach: "Not postural = look again. Day 6, constant headache, seizure → CVT/eclampsia — imaging. Check BP.",
        options: [
          { t: "Think cerebral venous thrombosis or eclampsia — check BP, urgent imaging", ok: true, why: "A non-postural headache with seizure is not PDPH.", ref: "PDPH chapter" },
          { t: "PDPH — blood patch", ok: false, harm: 35, pit: "miss-cvt", why: "Non-postural headache with seizure is CVT or eclampsia until proven otherwise." },
          { t: "Paracetamol and observe", ok: false, harm: 35, pit: "miss-cvt", why: "Seizure needs urgent evaluation." },
          { t: "Skip BP — she's postpartum", ok: false, harm: 30, pit: "miss-bp", why: "Eclampsia occurs postpartum." }
        ] },
      { type: "choose", tag: "Prevent", q: "How do anaesthetists reduce PDPH?", sec: "glance",
        teach: "Smaller (fine) needles reduce risk; large-needle accidental puncture → 50–80%.",
        options: [
          { t: "Use fine spinal needles", ok: true, why: "Smaller needles reduce the risk.", ref: "PDPH chapter" },
          { t: "Use the largest needle available", ok: false, harm: 20, why: "Large needles cause more PDPH." },
          { t: "Keep everyone flat 24 h", ok: false, harm: 10, why: "Needle size is the key modifiable factor." },
          { t: "Nothing can be done", ok: false, harm: 10, why: "Needle choice is a modifiable risk factor." }
        ] }
    ],
    debrief: `<ul><li><b>≤ 5 days, worse sitting, better lying</b> = PDPH.</li>
      <li><b>Check BP</b> — exclude pre-eclampsia.</li>
      <li><b>Conservative;</b> blood patch if severe.</li>
      <li><b>Not postural or seizure</b> → CVT / eclampsia.</li></ul>`
  });
})();
