/* Clinical Quest cases, set 282 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — legs, feet and rehabilitation.
   A 20-month-old with bow legs (normal vs rickets vs Blount), a 7-year-old with flexible flat feet whose parents want
   insoles (and a 12-year-old with a rigid painful one), a breast-cancer survivor on tamoxifen with fatigue and low
   mood (no fluoxetine — CYP2D6), a COPD patient 10 days after discharge (refer within 3 weeks; oxygen if SpO2 ≤ 88%),
   and day 2 after hip hemiarthroplasty with a pillow under the knee. Every finding, threshold and dose is taken from
   the named chapter (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Gait variants ===================== */
  add({
    id: "bowlegs-20m-normal-vs-rickets-blount", chapter: "gait-variants-child", chapterTitle: "In-toeing, bow legs, knock knees and toe walking",
    title: "Her legs are bowed", teaser: "A 20-month-old girl's grandmother is worried about her bowed legs and wants special shoes. She walked at 12 months, plays well, and the bowing is symmetrical. A second child, 2½ years, was wrapped indoors all winter, has wide wrists, and his bowing is getting worse.", specialty: "Paediatrics / Orthopaedics", hue: 70, level: 3, diff: 5, band: 6,
    badge: "Bowed Then Straight", diagnosis: "Physiological genu varum (second child: rickets)",
    patient: "Girl, 20 months (and boy, 2½)", setting: "Paediatric OPD, district hospital",
    vitals: { Bowing: "symmetrical", Pain: "none", Height: "normal", Wrists: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Unneeded braces are bought; a child with rickets is missed." },
    objectives: [
      { t: "Normal or not", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Pathological causes", stages: [7] }
    ],
    pitfalls: [
      { id: "brace", t: "Braces/special shoes for variants." },
      { id: "miss", t: "Missing a pathological cause." }
    ],
    intro: "<p><b>Symmetrical bow legs</b> at 20 months, painless, normal development.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Milestones, pain, progression, diet, sunlight, family", a: "<b>Walked at 12 months; no pain; bowing not worsening; breastfed and eats family food; outdoors daily; no family bone disease.</b>", k: "key", min: 1, why: "Late walking, pain, progression, rickets risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Gait, intercondylar distance, height, rickets signs, hips, neurology", a: "<b>Symmetrical bowing, intercondylar distance small; normal height; no wide wrists or rosary; hips and neurology normal.</b>", k: "key", min: 1, why: "Asymmetry, short stature, rickets signs are red flags.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray needed?", tier: 1, tat: 10, a: "<b>No — normal variant; photographs to track.</b>", k: "key", why: "Explain natural history; photographs to track.", sec: "manage" }
      ] },
      { type: "choose", tag: "Normal?", q: "Is this normal?", sec: "glance",
        teach: "Legs bowed at birth, straight by about 2; often knock-kneed 3–7, then straight. Red flags: asymmetry, pain, worsening.",
        options: [
          { t: "Yes — physiological bow legs, straight by about 2", ok: true, why: "Symmetrical painless bowing under 2 is normal.", ref: "Gait variants chapter (Merck)" },
          { t: "Rickets", ok: false, harm: 10, why: "No wide wrists, rosary or worsening." },
          { t: "Blount disease", ok: false, harm: 10, why: "Blount is progressive, often overweight, with X-ray beaking." },
          { t: "Cerebral palsy", ok: false, harm: 10, why: "Normal neurology and milestones." }
        ] },
      { type: "choose", tag: "Why", q: "Why are babies' legs bowed?", sec: "patho",
        teach: "Fetal position moulds femur and tibia → torsion and varus at birth → remodelling with growth and walking → adult alignment by ~8–10 years.",
        options: [
          { t: "Fetal position moulds the bones, which remodel with growth and walking", ok: true, why: "The chapter's development sequence.", ref: "Gait variants chapter (Merck)" },
          { t: "Walking too early", ok: false, harm: 10, why: "The bowing comes from fetal moulding." },
          { t: "Carrying on the back", ok: false, harm: 10, why: "That is not the mechanism involved." },
          { t: "Calcium deficiency in every child", ok: false, harm: 10, why: "Physiological bowing isn't deficiency." }
        ] },
      { type: "choose", tag: "Shoes", multi: true, q: "Advice — select all.", sec: "manage",
        teach: "Explain natural history; photographs to track; no special shoes, insoles or braces for normal variants; encourage normal play; W-sitting need not be banned.",
        options: [
          { t: "Explain the natural history and reassure", ok: true, why: "Variants resolve with growth.", ref: "Gait variants chapter" },
          { t: "Take photographs to track", ok: true, why: "The chapter suggests photographs.", ref: "Gait variants chapter (expert opinion)" },
          { t: "Encourage normal play", ok: true, why: "Normal activity is encouraged.", ref: "Gait variants chapter (expert opinion)" },
          { t: "Buy corrective shoes and night braces", ok: false, harm: 20, pit: "brace", why: "No special shoes or braces for variants." }
        ] },
      { type: "choose", tag: "Toe walking", scene: "<p>A <b>4-year-old</b> still walks on tiptoe with tight calves.</p>", q: "Plan?", sec: "ddx",
        teach: "Idiopathic toe walking often resolves by 3; after 3 check neurology; calf stretches, physiotherapy; refer if tight or neurological.",
        options: [
          { t: "Check neurology; calf stretches and physiotherapy; refer as calves are tight", ok: true, why: "After 3 with tight calves needs assessment and referral.", ref: "Gait variants chapter (expert opinion)" },
          { t: "Reassure — always normal", ok: false, harm: 15, pit: "miss", why: "After 3, check neurology." },
          { t: "Braces at once", ok: false, harm: 15, pit: "brace", why: "Stretching and physio first." },
          { t: "Ignore tight calves", ok: false, harm: 15, pit: "miss", why: "Tight calves need referral." }
        ] },
      { type: "choose", tag: "Second child", q: "The wrapped-indoors boy with wide wrists and worsening bowing?", sec: "populations",
        teach: "Rickets: wide wrists, rosary, bow legs worsening; low sunlight (heavily wrapped infants) and poor diet in Bhutan; vitamin D and calcium only for rickets. Blount: progressive, overweight — orthopaedic referral.",
        options: [
          { t: "Suspect rickets — investigate and treat with vitamin D and calcium", ok: true, why: "Worsening bowing with wide wrists and no sunlight.", ref: "Gait variants chapter (Bhutan note)" },
          { t: "Normal — straightens by 2", ok: false, harm: 25, pit: "miss", why: "Worsening bowing with rickets signs is pathological." },
          { t: "Special shoes", ok: false, harm: 20, pit: "brace", why: "The rickets itself must be treated." },
          { t: "Surgery now", ok: false, harm: 20, why: "Treat rickets medically first." }
        ] }
    ],
    debrief: `<ul><li>Bowed at birth → <b>straight by ~2</b> → knock-kneed 3–7 → straight; tibial torsion resolves ~5.</li>
      <li>Red flags: <b>asymmetry, pain, worsening, short stature, rickets signs</b>.</li>
      <li>Explain, photograph, normal play; <b>no special shoes, insoles or braces</b>.</li>
      <li>Toe walking after 3: neurology, stretches, refer if tight; rickets → vitamin D + calcium; Blount → orthopaedics.</li></ul>`
  });

  /* ===================== 2. Flat feet ===================== */
  add({
    id: "flatfeet-7y-tiptoe-arch-no-insoles", chapter: "flat-feet", chapterTitle: "Flat Feet (Pes Planus)",
    title: "Flat feet and a request for insoles", teaser: "A 7-year-old boy's parents notice his feet look flat and his ankles roll in. He runs and plays football without pain. They want special shoes and insoles. A 12-year-old girl has a painful, stiff flat foot on one side only.", specialty: "Paediatrics / Orthopaedics", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Arch on Tiptoe", diagnosis: "Painless flexible flat feet (second child: rigid flat foot — tarsal coalition suspected)",
    patient: "Boy, 7 (and girl, 12)", setting: "Paediatric OPD, district hospital",
    vitals: { Arch: "returns on tiptoe", Pain: "none", Achilles: "15° dorsiflexion", Neuro: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Unneeded orthoses are bought; a rigid foot is missed." },
    objectives: [
      { t: "Flexible or rigid", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Refer when", stages: [7] }
    ],
    pitfalls: [
      { id: "insole", t: "Insoles for painless flexible feet." },
      { id: "miss", t: "Missing rigid flat foot." }
    ],
    intro: "<p>Flat feet in a <b>painless, active</b> 7-year-old; parents want insoles.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, activity, shoe wear, family, laxity", a: "<b>No pain; plays football; shoes wear evenly; father has flat feet; no joint hypermobility syndromes known.</b>", k: "key", min: 1, why: "Most are painless; family history; laxity.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Arch standing vs tiptoe, heel, subtalar movement, Achilles", a: "<b>Arch flat standing, returns on tiptoe; heel inverts on tiptoe; subtalar joint mobile; ankle dorsiflexion 15° with knee straight.</b>", k: "key", min: 1, why: "Arch on tiptoe = flexible; dorsiflexion < 10° = tight Achilles.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray?", tier: 1, tat: 10, a: "<b>Not needed for painless flexible flat feet.</b>", k: "key", why: "X-ray is for rigid feet.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Type?", sec: "glance",
        teach: "Flexible: arch normal off weight-bearing and on tiptoe; usually painless — normal; 37–60% of children 2–6. Rigid: arch stays flat on tiptoe; often painful, one foot; X-ray and referral.",
        options: [
          { t: "Flexible (physiological) flat feet", ok: true, why: "Arch returns on tiptoe and he's painless.", ref: "Flat feet chapter (Halabchi)" },
          { t: "Rigid flat foot", ok: false, harm: 15, why: "Rigid feet stay flat on tiptoe." },
          { t: "Tarsal coalition", ok: false, harm: 10, why: "Coalition causes a rigid, painful foot." },
          { t: "Congenital vertical talus", ok: false, harm: 10, why: "That's a rigid foot from infancy." }
        ] },
      { type: "choose", tag: "Arch", q: "Why do young children have flat feet?", sec: "patho",
        teach: "Infant fat pad fills arch; lax ligaments; fat pad resolves 2–5 years; arch forms through the first 10 years. 37–60% at 2–6; 4–19% at 8–13; ~3% adults.",
        options: [
          { t: "The arch forms gradually through the first 10 years", ok: true, why: "The chapter's arch development.", ref: "Flat feet chapter (Halabchi)" },
          { t: "Weak bones", ok: false, harm: 10, why: "It's normal arch development." },
          { t: "Walking barefoot", ok: false, harm: 10, why: "Shoe wearing before 6 is a risk, not barefoot walking." },
          { t: "A permanent deformity in all", ok: false, harm: 10, why: "Most children develop an arch." }
        ] },
      { type: "choose", tag: "Insoles", multi: true, q: "Advice — select all.", sec: "manage",
        teach: "Painless flexible: reassure — common, arch usually develops, doesn't limit sport; no orthoses or special shoes; manage obesity. Barefoot walking.",
        options: [
          { t: "Reassure: common, arch usually develops, sport is fine", ok: true, why: "The chapter's reassurance.", ref: "Flat feet chapter (Halabchi; Dars)" },
          { t: "No insoles or special shoes", ok: true, why: "Not needed for painless flexible feet.", ref: "Flat feet chapter" },
          { t: "Barefoot play is fine", ok: true, why: "The chapter mentions barefoot walking.", ref: "Flat feet chapter (Halabchi)" },
          { t: "Custom orthoses for years", ok: false, harm: 20, pit: "insole", why: "Not needed for painless flexible feet." }
        ] },
      { type: "choose", tag: "Painful", scene: "<p>A <b>10-year-old</b> with flexible flat feet aches after long walks.</p>", q: "Plan?", sec: "drugs",
        teach: "Painful flexible: activity modification, supportive shoes, stretching (Achilles if tight) and strengthening, orthoses may help (uncertain evidence), short ibuprofen course for more severe pain (dose by weight), weight management.",
        options: [
          { t: "Activity changes, supportive shoes, stretching and strengthening; orthoses may help; short ibuprofen if severe", ok: true, why: "The chapter's painful-flexible plan.", ref: "Flat feet chapter (Halabchi; Dars)" },
          { t: "Surgery", ok: false, harm: 20, why: "Only after failed non-surgical care." },
          { t: "Long-term NSAIDs", ok: false, harm: 15, why: "Only a short NSAID course is advised." },
          { t: "Stop all sport permanently", ok: false, harm: 10, why: "Modify activity during painful periods." }
        ] },
      { type: "choose", tag: "Rigid", q: "The 12-year-old with a painful stiff one-sided flat foot?", sec: "populations",
        teach: "Refer: rigid, one-sided, painful despite treatment, tight Achilles, neurological signs. Rigid causes: tarsal coalition, vertical talus, accessory navicular, peroneal spastic flat foot. X-ray and orthopaedic referral.",
        options: [
          { t: "Rigid flat foot — X-ray and orthopaedic referral (tarsal coalition likely)", ok: true, why: "One-sided, painful, stiff = refer.", ref: "Flat feet chapter (Halabchi)" },
          { t: "Insoles and reassure", ok: false, harm: 20, pit: "miss", why: "Rigid feet need X-ray and referral." },
          { t: "Normal flat foot", ok: false, harm: 20, pit: "miss", why: "Rigid, painful, unilateral is a red flag." },
          { t: "Ignore unless both feet", ok: false, harm: 20, pit: "miss", why: "A one-sided flat foot is a red flag." }
        ] }
    ],
    debrief: `<ul><li>Flat feet: 37–60% at 2–6; <b>arch forms through the first 10 years</b>.</li>
      <li><b>Flexible</b>: arch returns on tiptoe, painless — reassure, <b>no insoles</b>.</li>
      <li>Painful flexible: activity change, shoes, stretching, orthoses may help, short ibuprofen.</li>
      <li><b>Rigid, one-sided, painful, tight Achilles, neuro signs → X-ray and refer</b>.</li></ul>`
  });

  /* ===================== 3. Cancer survivorship ===================== */
  add({
    id: "survivor-tamoxifen-fatigue-no-fluoxetine", chapter: "cancer-survivorship", chapterTitle: "Life after cancer treatment (survivorship care)",
    title: "Tired and low after breast cancer", teaser: "A 48-year-old woman finished chemotherapy and radiotherapy for breast cancer at JDWNRH a year ago and now takes tamoxifen. She is exhausted, low, fears recurrence, and has tingling feet. She asks her district doctor for an antidepressant.", specialty: "Medicine / Oncology", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Not With Tamoxifen", diagnosis: "Survivorship late effects: fatigue, depression, neuropathy",
    patient: "Woman, 48", setting: "Medical OPD, district hospital",
    vitals: { Weight: "stable", Breast: "no new lump", Bones: "no pain", PHQ9: "14" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated late effects and a drug interaction harm her." },
    objectives: [
      { t: "Survivorship care", stages: [3, 4] },
      { t: "Treat late effects", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "cyp", t: "Fluoxetine with tamoxifen." },
      { id: "miss", t: "Missing recurrence or red flags." }
    ],
    intro: "<p>Fatigue, low mood, fear of recurrence and neuropathy, <b>on tamoxifen</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Recurrence symptoms, fatigue, mood, neuropathy, breathlessness, work, care plan", a: "<b>No lump, bone pain or weight loss; fatigue; low mood and fear of recurrence; tingling feet since chemotherapy; no breathlessness or oedema; off work; has an oncology care plan.</b>", k: "key", min: 1, why: "Surveillance, late effects, mood, function; ask for the care plan.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Breasts, nodes, chest, heart, oedema, feet", a: "<b>No lumps or nodes; chest clear; no oedema; reduced sensation in feet.</b>", k: "key", min: 1, why: "Examine for recurrence and cardiotoxicity.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "PHQ-9; tests per oncology plan", tier: 2, tat: 240, a: "<b>PHQ-9 14 (moderate); plan tests normal.</b>", k: "key", why: "Screen mood; tests per the oncology plan.", sec: "invest" }
      ] },
      { type: "choose", tag: "Parts", multi: true, q: "Survivorship care parts — select all.", sec: "glance",
        teach: "Four parts: surveillance for recurrence and new cancers; managing late effects; health promotion; coordination between oncology and primary care.",
        options: [
          { t: "Surveillance for recurrence and new cancers", ok: true, why: "This is part 1 of survivorship care.", ref: "Survivorship chapter (ASCO)" },
          { t: "Managing late physical and psychological effects", ok: true, why: "This is part 2 of survivorship care.", ref: "Survivorship chapter" },
          { t: "Health promotion and coordination with oncology", ok: true, why: "These are parts 3 and 4 of survivorship care.", ref: "Survivorship chapter" },
          { t: "Stopping all follow-up after treatment", ok: false, harm: 15, pit: "miss", why: "Follow-up continues after treatment." }
        ] },
      { type: "choose", tag: "Late effects", q: "Why do late effects occur?", sec: "patho",
        teach: "Chemotherapy and radiotherapy injure heart, nerves, gonads, thyroid, bone and cause second cancers.",
        options: [
          { t: "Chemotherapy and radiotherapy injure nerves, heart, bone and other organs", ok: true, why: "The chapter's explanation.", ref: "Survivorship chapter (expert opinion)" },
          { t: "The cancer is always back", ok: false, harm: 10, why: "There are no signs of recurrence." },
          { t: "Imaginary symptoms", ok: false, harm: 15, why: "Late effects of treatment are real." },
          { t: "Only old age", ok: false, harm: 10, why: "Treatment causes late effects." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treat her late effects — select all.", sec: "manage",
        teach: "Exercise for fatigue; treat pain; gabapentin or amitriptyline for neuropathy; depression: fluoxetine — not with tamoxifen (CYP2D6); weight, no tobacco; vaccinations, screening.",
        options: [
          { t: "Graded exercise for fatigue", ok: true, why: "Exercise helps cancer fatigue.", ref: "Survivorship chapter (expert opinion)" },
          { t: "Gabapentin or amitriptyline for neuropathy", ok: true, why: "Listed neuropathy treatments.", ref: "Survivorship chapter (expert opinion)" },
          { t: "Psychological support for fear of recurrence and low mood", ok: true, why: "Mood screening and support are part of care.", ref: "Survivorship chapter" },
          { t: "Rest in bed for fatigue", ok: false, harm: 10, why: "Exercise, not rest, helps." }
        ] },
      { type: "choose", tag: "Antidepressant", q: "Antidepressant choice?", sec: "drugs",
        teach: "Fluoxetine — avoid with tamoxifen (CYP2D6 inhibition reduces tamoxifen activation). STANDARD (not in chapter): sertraline or escitalopram are weaker CYP2D6 inhibitors — discuss with oncology.",
        options: [
          { t: "Avoid fluoxetine with tamoxifen; choose with oncology (STANDARD: a weak CYP2D6 inhibitor)", ok: true, why: "Fluoxetine blocks tamoxifen activation (CYP2D6)." },
          { t: "Fluoxetine 20 mg", ok: false, harm: 30, pit: "cyp", why: "Interacts with tamoxifen via CYP2D6." },
          { t: "Stop tamoxifen to allow fluoxetine", ok: false, harm: 30, pit: "cyp", why: "Never stop cancer therapy for this." },
          { t: "No treatment for her depression", ok: false, harm: 15, why: "Moderate depression needs treatment." }
        ] },
      { type: "choose", tag: "Red flags", q: "Which needs urgent action?", sec: "ddx",
        teach: "New lump, bone pain, weight loss → recurrence; breathlessness, oedema → cardiotoxicity; back pain + weakness → cord compression.",
        options: [
          { t: "Back pain with leg weakness — possible cord compression", ok: true, why: "Cord compression is an oncology emergency.", ref: "Survivorship chapter" },
          { t: "Mild tiredness after work", ok: false, harm: 10, why: "This is common and not urgent." },
          { t: "Stable tingling feet", ok: false, harm: 10, why: "This is her known, stable neuropathy." },
          { t: "Worry before a check-up", ok: false, harm: 10, why: "Common fear of recurrence." }
        ] }
    ],
    debrief: `<ul><li>Survivorship: <b>surveillance, late effects, health promotion, coordination</b> (ask for the care plan).</li>
      <li>Late effects: fatigue (exercise), neuropathy (gabapentin/amitriptyline), mood, sexual, cardiac, bone.</li>
      <li><b>Fluoxetine not with tamoxifen (CYP2D6)</b>; calcium + vitamin D on aromatase inhibitors.</li>
      <li>Red flags: new lump/bone pain/weight loss, breathlessness/oedema, <b>back pain + weakness</b>.</li></ul>`
  });

  /* ===================== 4. Pulmonary rehab ===================== */
  add({
    id: "pulmrehab-copd-10d-postdischarge-6mwt", chapter: "pulmonary-rehab", chapterTitle: "Pulmonary Rehabilitation",
    title: "Home from hospital, breathless on the stairs", teaser: "A 66-year-old ex-smoker with COPD was discharged after an exacerbation 10 days ago. He can walk only 150 m in 6 minutes and avoids going outside. His inhaler technique is poor. He says exercise will make him worse.", specialty: "Respiratory / Rehabilitation", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Within 3 Weeks", diagnosis: "COPD after exacerbation — refer for pulmonary rehabilitation",
    patient: "Man, 66", setting: "Medical OPD, regional referral hospital",
    vitals: { "6MWD": "150 m", "SpO2 rest": "93%", "SpO2 walking": "86%", Angina: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Inactivity deepens deconditioning and readmission risk." },
    objectives: [
      { t: "Refer and assess", stages: [3, 4] },
      { t: "Programme", stages: [5, 6] },
      { t: "Oxygen and checks", stages: [7] }
    ],
    pitfalls: [
      { id: "late", t: "Delay or no referral." },
      { id: "wrong", t: "Wrong prescription." }
    ],
    intro: "<p>COPD, <b>10 days after discharge</b>, 6-minute walk 150 m, avoids activity.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Breathlessness, activity, inhaler use, angina, mood, nutrition", a: "<b>Breathless on daily activities; avoids going out; poor inhaler technique; no chest pain; low mood; lost weight.</b>", k: "key", min: 1, why: "Breathless on daily activities despite inhalers or recent exacerbation; contraindications; mood; nutrition.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest, heart, oedema, muscle bulk", a: "<b>Hyperinflated chest; no oedema or murmurs; thin thighs.</b>", k: "key", min: 1, why: "Exclude heart failure; muscle deconditioning.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "6-minute walk with SpO2", tier: 1, tat: 30, a: "<b>150 m; SpO2 falls from 93% to 86%.</b>", k: "key", why: "6MWD and SpO2 during walking.", sec: "invest" }
      ] },
      { type: "choose", tag: "Refer", q: "When to refer?", sec: "glance",
        teach: "Refer within 3 weeks of discharge after a COPD exacerbation. About 36 sessions, 2–3/week, over 8–12 weeks.",
        options: [
          { t: "Now — within 3 weeks of discharge", ok: true, why: "The chapter's referral window.", ref: "Pulmonary rehab chapter [1]" },
          { t: "After 6 months when stable", ok: false, harm: 20, pit: "late", why: "Referral should be within 3 weeks." },
          { t: "Never — exercise worsens COPD", ok: false, harm: 25, pit: "late", why: "Rehab reduces breathlessness." },
          { t: "Only if he asks", ok: false, harm: 15, pit: "late", why: "Clinicians should refer proactively." }
        ] },
      { type: "choose", tag: "Spiral", q: "Why will exercise help?", sec: "patho",
        teach: "Breathless → avoid activity → muscle deconditioning → more breathless at lower effort; training improves muscle efficiency, lowers O2 demand → less dyspnoea.",
        options: [
          { t: "Training breaks the deconditioning spiral and lowers oxygen demand", ok: true, why: "The chapter's breathlessness spiral.", ref: "Pulmonary rehab chapter" },
          { t: "It cures COPD", ok: false, harm: 10, why: "It improves function, not lung damage." },
          { t: "It grows new alveoli", ok: false, harm: 10, why: "Muscle efficiency is the mechanism." },
          { t: "It won't — rest is better", ok: false, harm: 20, pit: "late", why: "Rest deepens deconditioning." }
        ] },
      { type: "choose", tag: "Programme", multi: true, q: "Programme components — select all.", sec: "manage",
        teach: "Endurance (walking/cycling; interval training e.g. 30 s hard/2 min easy if very breathless) + arm and leg strength; inspiratory muscle training; education (inhaler technique, action plans, energy conservation); nutrition and psychosocial; ~36 sessions over 8–12 weeks.",
        options: [
          { t: "Endurance walking/cycling, with interval training as he is very breathless", ok: true, why: "Listed endurance training.", ref: "Pulmonary rehab chapter [1]" },
          { t: "Arm and leg strength training", ok: true, why: "Listed strength training.", ref: "Pulmonary rehab chapter [1]" },
          { t: "Education: inhaler technique, action plan, energy conservation; nutrition and mood support", ok: true, why: "Listed education and psychosocial parts.", ref: "Pulmonary rehab chapter [1][3]" },
          { t: "A single session", ok: false, harm: 15, pit: "wrong", why: "About 36 sessions over 8–12 weeks." }
        ] },
      { type: "choose", tag: "Oxygen", q: "SpO2 drops to 86% on walking. What during exercise?", sec: "drugs",
        teach: "Oxygen during exercise if exertional SpO2 ≤ 88%; optimise inhalers before and during the programme.",
        options: [
          { t: "Oxygen during exercise (SpO2 ≤ 88%) and optimise inhalers", ok: true, why: "The chapter's exertional oxygen rule.", ref: "Pulmonary rehab chapter [2]" },
          { t: "Stop exercise permanently", ok: false, harm: 20, pit: "wrong", why: "He should exercise with oxygen instead." },
          { t: "No oxygen — 86% is fine", ok: false, harm: 20, pit: "wrong", why: "≤ 88% needs exercise oxygen." },
          { t: "High-flow oxygen at rest all day", ok: false, harm: 15, pit: "wrong", why: "The need here is during exercise." }
        ] },
      { type: "choose", tag: "Who else", scene: "<p>A <b>45-year-old with post-TB lung disease</b> is breathless; another patient has <b>untreated angina</b>.</p>", q: "Advice?", sec: "populations",
        teach: "Post-TB lung disease: likely to benefit like other chronic lung disease (NOT IN SOURCE). Relative contraindications: untreated angina, LV dysfunction — other components still possible. Also bronchiectasis, ILD, PH, post-COVID.",
        options: [
          { t: "Post-TB: refer (likely benefit); angina: treat first, education components still possible", ok: true, why: "The chapter's referral and contraindication guidance.", ref: "Pulmonary rehab chapter [1]" },
          { t: "Rehab is only for COPD", ok: false, harm: 15, why: "Many chronic lung diseases benefit." },
          { t: "Exercise the angina patient hard", ok: false, harm: 25, why: "Untreated angina is a relative contraindication." },
          { t: "Exclude both from all care", ok: false, harm: 15, why: "Other components remain possible." }
        ] }
    ],
    debrief: `<ul><li>Pulmonary rehab reduces breathlessness, improves exercise tolerance; <b>refer within 3 weeks after a COPD exacerbation</b>.</li>
      <li>~36 sessions, 2–3/week, 8–12 weeks: endurance (intervals), strength, IMT, education, nutrition, psychosocial.</li>
      <li>6MWD and SpO2 at start; <b>oxygen during exercise if SpO2 ≤ 88%</b>; optimise inhalers.</li>
      <li>Untreated angina/LV dysfunction: relative contraindications; other lung diseases benefit too.</li></ul>`
  });

  /* ===================== 5. Fracture rehab ===================== */
  add({
    id: "hiprehab-74-day2-pillow-isometrics", chapter: "fracture-rehab", chapterTitle: "Rehabilitation After Fractures and Hip Surgery",
    title: "Day 2 after a hip operation", teaser: "A 74-year-old woman is day 2 after hemiarthroplasty for a hip fracture. She lies still with a pillow under her operated knee, afraid to move. Her home has steep stairs and floor seating. On day 6 she becomes suddenly breathless with chest pain.", specialty: "Orthopaedics / Rehabilitation", hue: 20, level: 3, diff: 5, band: 6,
    badge: "No Pillow Under the Knee", diagnosis: "Early rehabilitation after hip hemiarthroplasty (day 6: suspected pulmonary embolism)",
    patient: "Woman, 74", setting: "Orthopaedic ward, JDWNRH",
    vitals: { Day: "2", Pain: "controlled", Calf: "soft", "Weight-bearing": "as tolerated (surgeon)" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Immobility causes stiffness, clots, pneumonia and delirium." },
    objectives: [
      { t: "Early rehab", stages: [3, 4] },
      { t: "Progress and home", stages: [5, 6] },
      { t: "Complications", stages: [7] }
    ],
    pitfalls: [
      { id: "immobile", t: "Keeping her immobile." },
      { id: "miss", t: "Missing a complication." }
    ],
    intro: "<p>Day 2 after hemiarthroplasty, <b>pillow under the knee</b>, afraid to move.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fixation, weight-bearing order, pain, pre-injury mobility, home, carers", a: "<b>Hemiarthroplasty; surgeon's order: weight-bearing as tolerated; pain controlled on paracetamol; walked independently before; home with steep stairs and floor seating; daughter cares.</b>", k: "key", min: 1, why: "Fixation, weight-bearing order, pre-injury mobility, home layout, carers.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wound, range of motion, swelling, calves", a: "<b>Clean wound; stiff from lying still; soft non-tender calves.</b>", k: "key", min: 1, why: "Range of motion, swelling, calf tenderness.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Monitoring: pain, wound, ROM, walking distance", tier: 1, tat: 10, a: "<b>Baseline recorded.</b>", k: "key", why: "Monitor pain, wound, swelling, ROM, walking distance.", sec: "invest" }
      ] },
      { type: "choose", tag: "Day 2", multi: true, q: "Today's rehab — select all.", sec: "manage",
        teach: "Start as soon as possible; isometrics of the extended limb; strengthen the unaffected side; no pillow under the knee; daily trunk and quadriceps exercises; analgesia to allow exercise.",
        options: [
          { t: "Remove the pillow from under the knee", ok: true, why: "A pillow under the knee causes flexion contracture.", ref: "Fracture rehab chapter [1]" },
          { t: "Quadriceps and gluteal isometrics of the straight leg; ankle pumps", ok: true, why: "These are the day-1 isometric exercises.", ref: "Fracture rehab chapter [1]" },
          { t: "Strengthen the other leg; regular paracetamol to allow exercise", ok: true, why: "These are the listed day-1 measures.", ref: "Fracture rehab chapter [1]" },
          { t: "Strict bed rest for a week", ok: false, harm: 25, pit: "immobile", why: "Immobility causes clots and stiffness." }
        ] },
      { type: "choose", tag: "Why early", q: "Why start now?", sec: "patho",
        teach: "Pain + immobilisation → muscle atrophy, joint stiffness, contracture; clots, pneumonia, pressure injury, delirium; early safe movement prevents most.",
        options: [
          { t: "Early movement prevents atrophy, contractures, clots, pneumonia and delirium", ok: true, why: "This is the chapter's rationale.", ref: "Fracture rehab chapter [1]" },
          { t: "To discharge faster only", ok: false, harm: 10, why: "It prevents complications." },
          { t: "It doesn't matter when", ok: false, harm: 15, pit: "immobile", why: "The timing of early rehab matters." },
          { t: "To test the implant", ok: false, harm: 10, why: "Testing the implant is not the reason." }
        ] },
      { type: "choose", tag: "Progress", q: "Expected progress after hip replacement?", sec: "glance",
        teach: "Days 1–2 isometrics/partial WB as tolerated; days 3–5 partial WB; days 6–8 full WB with aids; ~day 11 stairs. Fixation progresses more slowly. Weight-bearing as set by surgeon — write it on the referral.",
        options: [
          { t: "Partial → full weight-bearing with aids by days 6–8; stairs around day 11", ok: true, why: "The chapter's replacement timeline.", ref: "Fracture rehab chapter [1]" },
          { t: "Stairs on day 1", ok: false, harm: 15, why: "Stair practice starts around day 11." },
          { t: "No weight-bearing for 3 months", ok: false, harm: 20, pit: "immobile", why: "Replacement allows early weight-bearing." },
          { t: "Ignore the surgeon's order", ok: false, harm: 15, why: "Weight-bearing as set by the surgeon." }
        ] },
      { type: "choose", tag: "Home", q: "Her home with steep stairs and floor seating?", sec: "populations",
        teach: "Avoid heavy lifting, stooping, reaching, jumping, long sitting on low chairs; use chair arms; legs uncrossed; OT: high stool, cushion on car seat, reachers, long shoe horn; teach stair technique (Bhutan note); falls and osteoporosis.",
        options: [
          { t: "Teach stair technique, avoid low floor seating, a high stool, reachers and long shoe horn; falls and osteoporosis plan", ok: true, why: "The chapter's home advice and fracture prevention.", ref: "Fracture rehab chapter [1] (Bhutan note)" },
          { t: "Sit cross-legged on the floor", ok: false, harm: 20, why: "Avoid low seating and crossed legs." },
          { t: "Stay upstairs for months", ok: false, harm: 10, why: "Teach safe stair use instead." },
          { t: "No bone-health plan", ok: false, harm: 15, why: "Prevent the next fracture." }
        ] },
      { type: "choose", tag: "Day 6", q: "Day 6: sudden breathlessness and chest pain.", sec: "ddx",
        teach: "Sudden breathlessness, chest pain → pulmonary embolism (PE after hip/pelvic fracture). Thromboprophylaxis per VTE. Severe pain under cast → compartment syndrome.",
        options: [
          { t: "Suspect pulmonary embolism — urgent assessment", ok: true, why: "PE is a recognised risk after hip fracture.", ref: "Fracture rehab chapter [2]" },
          { t: "Anxiety — reassure", ok: false, harm: 30, pit: "miss", why: "Sudden breathlessness after hip surgery is PE until proven otherwise." },
          { t: "Muscle strain from exercise", ok: false, harm: 25, pit: "miss", why: "Pulmonary embolism must not be missed." },
          { t: "Increase exercise", ok: false, harm: 25, pit: "miss", why: "Urgent assessment comes first." }
        ] }
    ],
    debrief: `<ul><li>Start rehab at once: <b>no pillow under the knee</b>, isometrics, strengthen the other side, analgesia.</li>
      <li>Replacement: full WB with aids by days 6–8, stairs ~day 11; fixation slower; WB as the surgeon writes.</li>
      <li>Home: stair technique, avoid low seating, OT aids; falls and osteoporosis plan.</li>
      <li><b>Sudden breathlessness/chest pain = PE</b>; thromboprophylaxis per VTE.</li></ul>`
  });
})();
