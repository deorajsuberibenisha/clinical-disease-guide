/* Clinical Quest cases, set 209 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   knee osteoarthritis, carpal tunnel syndrome, acute bronchitis, chronic insomnia, irritable bowel syndrome.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Knee osteoarthritis ===================== */
  add({
    id: "knee-oa-haa-stairs", chapter: "oa-adult", chapterTitle: "Osteoarthritis — Adults",
    title: "Knee pain on the stairs", teaser: "A 62-year-old woman from Haa has two years of right knee pain on stairs, ten minutes of morning stiffness, crepitus and bony swelling. No X-ray needed — exercise is the medicine.", specialty: "Musculoskeletal", hue: 30, level: 3, diff: 1, band: 3,
    badge: "Exercise Is the Medicine", diagnosis: "Knee osteoarthritis",
    patient: "Woman, 62, 74 kg", setting: "District hospital OPD, Haa",
    vitals: { BP: "138/84", HR: "76", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Diagnose OA clinically", stages: [3] },
      { t: "Core treatment first", stages: [4] },
      { t: "Safe drugs and red flags", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "nsaid-risk", t: "Long-term NSAIDs without precautions." },
      { id: "opioid", t: "Long-term opioids for OA." }
    ],
    intro: "<p>A 62-year-old woman has <b>right knee pain on stairs for 2 years</b>. She herds cattle on steep paths.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain pattern, stiffness", a: "<b>Pain with use, eased by rest; morning stiffness 10 minutes.</b>", k: "key", why: "Activity pain and stiffness under 30 minutes fit OA.", sec: "overview" },
        { t: "Hot swelling, fever, night pain, weight loss", a: "None.", k: "ok", why: "These make you think again: septic, gout, tumour.", sec: "presentation" },
        { t: "Kidneys, stomach, heart", a: "No ulcer, CKD or heart failure.", k: "ok", why: "These decide NSAID safety.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Knee", a: "<b>Crepitus, bony enlargement, no warmth or effusion.</b>", k: "key", why: "Crepitus and bony swelling are OA signs.", sec: "presentation" },
        { t: "Hip", a: "Full painless range.", k: "ok", why: "Hip OA can refer pain to the knee.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Decide on X-ray", tier: 1, tat: 5, a: "<b>Not needed — typical clinical picture.</b>", k: "key", why: "OA is a clinical diagnosis; X-ray only for atypical features or surgery.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "Age 45+, activity-related pain, morning stiffness under 30 minutes = OA. X-ray not needed.",
        options: [
          { t: "Knee osteoarthritis (clinical diagnosis)", ok: true, why: "Age, activity pain, short stiffness, crepitus and bony swelling.", ref: "OA chapter; STG §13.10" },
          { t: "Rheumatoid arthritis", ok: false, harm: 15, why: "RA has symmetrical small joints and stiffness over 30 minutes." },
          { t: "Septic arthritis", ok: false, harm: 15, why: "There is no fever or hot joint to suggest sepsis." },
          { t: "Gout", ok: false, harm: 15, why: "Gout is an acute hot joint." }
        ] },
      { type: "choose", tag: "Core", q: "First treatment?", sec: "manage", heal: 15,
        teach: "Core: daily quadriceps and hip strengthening, walking, weight loss 5–10% if overweight, education, walking stick in the opposite hand, supportive footwear.",
        options: [
          { t: "Daily quadriceps exercises, 5–10% weight loss, stick in the left hand, education", ok: true, why: "Exercise breaks the pain–weakness cycle.", ref: "OA chapter" },
          { t: "Complete rest of the knee", ok: false, harm: 20, why: "Rest weakens muscles and worsens pain." },
          { t: "Stick in the right hand", ok: false, harm: 10, why: "The stick goes in the opposite hand to the bad knee." },
          { t: "Refer for knee replacement now", ok: false, harm: 15, why: "Replacement is for severe pain despite core treatment." }
        ] },
      { type: "choose", tag: "Flare", q: "Painful flare. Medicine?", sec: "manage",
        teach: "Topical NSAID first; oral ibuprofen 400 mg up to three times daily for flares (PPI if over 65; avoid in CKD, heart failure); avoid long-term opioids. Intra-articular triamcinolone 40 mg for flares, not more than every 3 months.",
        options: [
          { t: "Topical diclofenac gel; short course ibuprofen 400 mg TDS if needed", ok: true, why: "Topical first; oral NSAID only for flares.", ref: "OA chapter" },
          { t: "Ibuprofen 4 g three times daily", ok: false, harm: 40, why: "Tenfold error: the dose is 400 mg TDS." },
          { t: "Tramadol daily for years", ok: false, harm: 25, pit: "opioid", why: "Avoid long-term opioids in OA." },
          { t: "Steroid injection every month", ok: false, harm: 20, why: "Not more than every 3 months." }
        ] },
      { type: "choose", tag: "Older", scene: "<p>Her <b>78-year-old neighbour with CKD</b> wants the same tablets.</p>", q: "Advice?", sec: "populations",
        teach: "Older adults: prefer topical NSAIDs; check kidney function and BP with oral NSAIDs; avoid oral NSAIDs in CKD; fall prevention.",
        options: [
          { t: "Topical NSAID, exercise, fall prevention; no oral NSAID with CKD", ok: true, why: "Oral NSAIDs are avoided in CKD.", ref: "OA chapter" },
          { t: "Oral ibuprofen 400 mg TDS long term", ok: false, harm: 30, pit: "nsaid-risk", why: "Avoid oral NSAIDs in CKD." },
          { t: "Diclofenac tablets without checks", ok: false, harm: 30, pit: "nsaid-risk", why: "Check kidney and BP; avoid in CKD." },
          { t: "Codeine long term", ok: false, harm: 20, pit: "opioid", why: "The chapter says avoid long-term opioids in OA." }
        ] }
    ],
    debrief: `<ul><li><b>OA is clinical:</b> age 45+, activity pain, stiffness &lt; 30 min.</li>
      <li><b>Exercise, weight loss, stick in opposite hand.</b></li>
      <li><b>Topical NSAID first;</b> ibuprofen 400 mg TDS for flares.</li>
      <li><b>No long-term opioids;</b> no oral NSAIDs in CKD.</li></ul>`
  });

  /* ===================== 2. Carpal tunnel syndrome ===================== */
  add({
    id: "carpal-tunnel-weaver-night", chapter: "carpal-tunnel-adult", chapterTitle: "Carpal Tunnel Syndrome",
    title: "The weaver's night tingling", teaser: "A 48-year-old weaver wakes every night with burning in her thumb and first two fingers and shakes her hand for relief. Phalen positive. Look for a cause — and check the thenar muscles.", specialty: "Musculoskeletal", hue: 260, level: 3, diff: 2, band: 3,
    badge: "Shake the Hand", diagnosis: "Carpal tunnel syndrome",
    patient: "Woman, 48, weaver", setting: "District hospital OPD, Lhuentse",
    vitals: { BP: "128/78", HR: "74", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise and grade CTS", stages: [3] },
      { t: "Conservative treatment and cause", stages: [4] },
      { t: "Injection or surgery", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-wasting", t: "Missing thenar wasting." },
      { id: "dose-error", t: "Injection dose errors." }
    ],
    intro: "<p>A 48-year-old weaver <b>wakes every night with burning and tingling in her right thumb and first two fingers</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Relief", a: "<b>Shakes her hand to get relief (flick sign).</b>", k: "key", why: "Night waking relieved by shaking is typical CTS.", sec: "presentation" },
        { t: "Neck pain, feet", a: "None.", k: "ok", why: "Neck pain suggests radiculopathy; feet suggest polyneuropathy.", sec: "ddx" },
        { t: "Weight, cold, thirst", a: "Tired, cold intolerant.", k: "ok", why: "Hypothyroidism and diabetes are causes.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Phalen and Tinel", a: "<b>Phalen reproduces tingling in 40 s.</b>", k: "key", why: "Bedside tests support the diagnosis.", sec: "glance" },
        { t: "Thenar muscles, thumb abduction", a: "<b>No wasting; strength normal.</b>", k: "key", why: "Wasting and weakness mean severe CTS needing surgery soon.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, TSH", tier: 2, tat: 1440, a: "<b>Glucose normal; TSH raised.</b>", k: "key", why: "Treat the cause.", sec: "glance" }
      ] },
      { type: "choose", tag: "Grade", q: "Diagnosis and grade?", sec: "overview",
        teach: "Mild: intermittent night tingling, normal strength and sensation. Moderate: daytime symptoms, reduced sensation. Severe: constant numbness, thenar wasting, weak abduction.",
        options: [
          { t: "Mild carpal tunnel syndrome (right), possibly from hypothyroidism", ok: true, why: "Night tingling, normal strength, no wasting.", ref: "CTS chapter (Merck)" },
          { t: "Cervical radiculopathy", ok: false, harm: 15, why: "No neck pain or reflex change." },
          { t: "Polyneuropathy", ok: false, harm: 15, why: "Her feet are not involved, against polyneuropathy." },
          { t: "Severe CTS needing urgent surgery", ok: false, harm: 15, why: "No wasting, weakness or constant numbness." }
        ] },
      { type: "choose", tag: "First", q: "First treatment?", sec: "manage", heal: 15,
        teach: "Neutral wrist splint at night for 6–8 weeks, simple analgesia, change grip, breaks from repetitive wrist bending, treat the cause (thyroid, diabetes, RA).",
        options: [
          { t: "Neutral night splint 6–8 weeks, analgesia, breaks from weaving, treat hypothyroidism", ok: true, why: "Splinting relieves pressure at night.", ref: "CTS chapter (Merck)" },
          { t: "Immediate surgery", ok: false, harm: 15, why: "Mild CTS starts with splint and treating the cause." },
          { t: "Splint with the wrist bent", ok: false, harm: 20, why: "The splint keeps the wrist neutral." },
          { t: "Ignore the thyroid result", ok: false, harm: 20, why: "Treat the cause, including hypothyroidism." }
        ] },
      { type: "choose", tag: "Injection", q: "Still troubled at 8 weeks. Injection?", sec: "manage",
        teach: "Mix 1.5 mL dexamethasone 4 mg/mL (6 mg) with 1.5 mL 1% lidocaine; ulnar to palmaris longus, proximal to the distal wrist crease; stop and redirect if shooting pain (needle in the nerve). Best in mild and pregnancy cases.",
        options: [
          { t: "1.5 mL dexamethasone 4 mg/mL + 1.5 mL 1% lidocaine; redirect if shooting pain", ok: true, why: "1.5 mL × 4 mg/mL = 6 mg dexamethasone.", ref: "CTS chapter (Merck)" },
          { t: "15 mL of dexamethasone 4 mg/mL", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: the volume is 1.5 mL." },
          { t: "Push on through shooting finger pain", ok: false, harm: 35, why: "Shooting pain means the needle is in the nerve." },
          { t: "Inject monthly forever", ok: false, harm: 20, why: "The chapter advises limiting repeat injections." }
        ] },
      { type: "choose", tag: "Wasting", scene: "<p>Her sister has <b>constant numbness and thenar wasting</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Thenar wasting, weakness or constant numbness → surgery soon (carpal tunnel release); nerve damage may become permanent. Surgery is done at JDWNRH and regional referral hospitals.",
        options: [
          { t: "Refer for carpal tunnel release soon", ok: true, why: "Wasting means nerve damage that may become permanent.", ref: "CTS chapter; Bhutan note" },
          { t: "Night splint only", ok: false, harm: 25, pit: "miss-wasting", why: "Severe CTS needs surgery." },
          { t: "Steroid injection and wait a year", ok: false, harm: 25, pit: "miss-wasting", why: "Wasting needs release soon." },
          { t: "Vitamin B tablets", ok: false, harm: 20, pit: "miss-wasting", why: "Vitamins don't decompress the nerve." }
        ] }
    ],
    debrief: `<ul><li><b>Night tingling of thumb–middle fingers, flick sign,</b> Phalen/Tinel.</li>
      <li><b>Look for cause:</b> diabetes, hypothyroidism, RA, pregnancy.</li>
      <li><b>Neutral night splint 6–8 weeks;</b> injection 1.5 mL dexamethasone + 1.5 mL lidocaine.</li>
      <li><b>Wasting/weakness/constant numbness</b> → surgery soon.</li></ul>`
  });

  /* ===================== 3. Acute bronchitis ===================== */
  add({
    id: "bronchitis-teacher-yellow-sputum", chapter: "bronchitis-adult", chapterTitle: "Acute bronchitis — adults",
    title: "Yellow sputum, wants antibiotics", teaser: "A 34-year-old teacher in Paro has coughed for 9 days after a cold, now with yellow sputum and a sore chest. Observations are normal. She asks for an antibiotic. Sputum colour doesn't decide.", specialty: "Respiratory", hue: 120, level: 3, diff: 1, band: 3,
    badge: "Colour Doesn't Decide", diagnosis: "Acute bronchitis",
    patient: "Woman, 34", setting: "District hospital OPD, Paro",
    vitals: { T: "37.1 °C", HR: "82", RR: "16", SpO2: "98%" }, start: 60, target: 145,
    objectives: [
      { t: "Exclude pneumonia and TB", stages: [3] },
      { t: "Treat without antibiotics", stages: [4] },
      { t: "When antibiotics are given", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "abx", t: "Routine antibiotics for bronchitis." },
      { id: "doxy-preg", t: "Doxycycline in pregnancy." }
    ],
    intro: "<p>A 34-year-old teacher has a <b>cough for 9 days after a cold</b>, now with <b>yellow sputum</b> and a sore chest. She wants an antibiotic.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Weight loss, night sweats, haemoptysis", a: "<b>None; cough 9 days.</b>", k: "key", why: "TB is suspected if cough is over 2 weeks with these.", sec: "ddx" },
        { t: "Asthma, COPD, smoking", a: "None.", k: "ok", why: "Worsening asthma/COPD is an exacerbation, not bronchitis.", sec: "overview" },
        { t: "Paroxysms, whoop", a: "No.", k: "ok", why: "Pertussis after 10–14 days of paroxysms.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest", a: "<b>A few wheezes; no focal crackles.</b>", k: "key", why: "Focal crackles suggest pneumonia.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Observations", tier: 1, tat: 5, a: "<b>Afebrile; RR 16; pulse 82; SpO₂ 98%.</b>", k: "key", why: "Pulse > 100, RR > 24, T > 38 or hypoxia suggest pneumonia.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "Acute bronchitis: cough ± sputum after a cold; viral in > 95%. Purulent sputum reflects inflammatory cells, not bacteria.",
        options: [
          { t: "Acute bronchitis (viral)", ok: true, why: "Cough after a cold, normal observations, clear chest.", ref: "Bronchitis chapter [3]" },
          { t: "Bacterial pneumonia because sputum is yellow", ok: false, harm: 20, why: "Sputum colour doesn't tell viral from bacterial." },
          { t: "Pulmonary TB", ok: false, harm: 15, why: "Cough is under 2 weeks with no TB features." },
          { t: "COPD exacerbation", ok: false, harm: 15, why: "She has no chronic lung disease to exacerbate." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Explain the course (up to 3–4 weeks); paracetamol, fluids, honey; stop smoking; no routine antibiotics (they shorten cough by about half a day); no mucolytics; inhaled salbutamol reasonable if wheezing.",
        options: [
          { t: "Explain 3–4 week course, paracetamol, fluids, honey; salbutamol if wheezy; return advice", ok: true, why: "Antibiotics don't improve recovery in bronchitis.", ref: "Bronchitis chapter (NICE)" },
          { t: "Amoxicillin for 5 days because she asked", ok: false, harm: 20, pit: "abx", why: "Antibiotics shorten cough by only about half a day." },
          { t: "Oral prednisolone", ok: false, harm: 20, why: "No steroid without underlying airways disease." },
          { t: "Mucolytic syrup", ok: false, harm: 15, why: "Mucolytics are not advised." }
        ] },
      { type: "choose", tag: "Unwell", scene: "<p>A <b>68-year-old man</b> with bronchitis is <b>systemically very unwell</b>; chest X-ray shows no pneumonia.</p>", q: "Antibiotic?", sec: "manage",
        teach: "Antibiotics if systemically very unwell or higher risk: doxycycline 200 mg day 1 then 100 mg once daily for 4 days; alternatives amoxicillin 500 mg TDS 5 days.",
        options: [
          { t: "Doxycycline 200 mg on day 1, then 100 mg daily for 4 days", ok: true, why: "Systemically very unwell is an indication.", ref: "Bronchitis chapter (NICE)" },
          { t: "Doxycycline 2 g on day 1", ok: false, harm: 35, why: "Tenfold error: 200 mg on day 1." },
          { t: "No antibiotic and no review", ok: false, harm: 20, why: "Very unwell patients need antibiotics and review." },
          { t: "IV gentamicin", ok: false, harm: 20, why: "Oral doxycycline is the first choice." }
        ] },
      { type: "choose", tag: "Pregnant", scene: "<p>A woman <b>24 weeks pregnant</b> with bronchitis is very unwell.</p>", q: "Antibiotic?", sec: "manage",
        teach: "Pregnancy: no doxycycline; amoxicillin preferred; erythromycin if a macrolide is needed.",
        options: [
          { t: "Amoxicillin 500 mg three times daily for 5 days", ok: true, why: "Amoxicillin is preferred in pregnancy.", ref: "Bronchitis chapter (NICE)" },
          { t: "Doxycycline", ok: false, harm: 35, pit: "doxy-preg", why: "No doxycycline in pregnancy." },
          { t: "Ciprofloxacin", ok: false, harm: 20, why: "Not a listed option; amoxicillin is preferred." },
          { t: "Nothing even though very unwell", ok: false, harm: 25, why: "Systemically very unwell is an indication." }
        ] }
    ],
    debrief: `<ul><li><b>Bronchitis is viral;</b> cough lasts up to 3–4 weeks.</li>
      <li><b>Yellow sputum ≠ bacteria.</b></li>
      <li><b>No routine antibiotics;</b> doxycycline 200 → 100 mg if very unwell.</li>
      <li><b>Pregnancy:</b> amoxicillin, never doxycycline.</li></ul>`
  });

  /* ===================== 4. Chronic insomnia ===================== */
  add({
    id: "insomnia-teacher-phone-in-bed", chapter: "insomnia-adult", chapterTitle: "Insomnia — Adults",
    title: "Awake two hours every night", teaser: "A 42-year-old teacher has slept badly for 8 months since a bereavement: lies awake 2 hours, naps after work, uses her phone in bed. She wants sleeping tablets. CBT-I comes first.", specialty: "Psychiatry", hue: 240, level: 3, diff: 2, band: 3,
    badge: "Bed Is for Sleep", diagnosis: "Chronic insomnia disorder",
    patient: "Woman, 42", setting: "District hospital OPD, Thimphu",
    vitals: { BP: "122/78", HR: "72", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Diagnose and screen causes", stages: [3] },
      { t: "CBT-I first", stages: [4] },
      { t: "Medicine limits", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "benzo", t: "Long-term benzodiazepines." },
      { id: "hygiene-only", t: "Sleep hygiene alone." }
    ],
    intro: "<p>A 42-year-old teacher has <b>slept badly for 8 months</b> since a family bereavement and asks for <b>sleeping tablets</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pattern", a: "<b>Lies awake 2 hours, 5 nights a week; naps after work; phone in bed.</b>", k: "key", why: "≥ 3 nights/week for ≥ 3 months with daytime impairment.", sec: "overview" },
        { t: "Snoring, leg urges, alcohol/ara, doma, caffeine", a: "None; 2 cups of tea in the evening.", k: "ok", why: "Look for OSA, restless legs and substances.", sec: "overview" },
        { t: "Mood (PHQ-2)", a: "Negative.", k: "ok", why: "Screen mood: depression causes early waking.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "General, thyroid", a: "<b>Normal.</b>", k: "key", why: "Medical causes include thyroid disease.", sec: "ddx" }
      ] },
      { type: "tests", q: "Assess.", items: [
        { t: "Two-week sleep diary", tier: 1, tat: 20160, a: "<b>In bed 9 h, asleep 6 h; daytime naps.</b>", k: "key", why: "A diary guides sleep restriction.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "Chronic insomnia = difficulty starting or maintaining sleep ≥ 3 nights a week for ≥ 3 months, with daytime impairment, despite opportunity to sleep.",
        options: [
          { t: "Chronic insomnia disorder", ok: true, why: "8 months, 5 nights a week, daytime tiredness, no other cause.", ref: "Insomnia chapter (DSM-5)" },
          { t: "Obstructive sleep apnoea", ok: false, harm: 15, why: "There is no snoring or witnessed apnoea." },
          { t: "Depression", ok: false, harm: 15, why: "Her mood screen (PHQ-2) is negative." },
          { t: "Bipolar disorder", ok: false, harm: 15, why: "No reduced need for sleep with high energy." }
        ] },
      { type: "choose", tag: "Treat", q: "First-line treatment?", sec: "manage", heal: 15,
        teach: "Multicomponent CBT-I: stimulus control (bed only for sleep; get up if awake ~20 min; fixed wake time; no naps), sleep restriction (not < 5 h), relaxation, cognitive therapy. Sleep hygiene alone is not recommended.",
        options: [
          { t: "CBT-I: no phone in bed, up after 20 min awake, fixed wake time, no naps, time in bed ~6 h", ok: true, why: "CBT-I targets the habits that keep insomnia going.", ref: "Insomnia chapter [1]" },
          { t: "Sleep hygiene leaflet only", ok: false, harm: 20, pit: "hygiene-only", why: "Sleep hygiene alone is not recommended." },
          { t: "Diazepam nightly for months", ok: false, harm: 30, pit: "benzo", why: "Medicines only short-term, lowest dose." },
          { t: "Stay in bed longer to catch up", ok: false, harm: 20, why: "Long time in bed perpetuates insomnia." }
        ] },
      { type: "choose", tag: "Tablets", q: "She still wants a tablet for a stressful week.", sec: "manage",
        teach: "Medicines only when needed, short-term (days–few weeks), lowest dose, with CBT-I. Benzodiazepines: dependence, falls; avoid in elderly, OSA, alcohol use. Avoid trazodone, antihistamines, melatonin for chronic insomnia (AASM).",
        options: [
          { t: "A few nights of a low-dose benzodiazepine alongside CBT-I, with dependence warning", ok: true, why: "Short-term lowest dose with CBT-I is acceptable.", ref: "Insomnia chapter [2][3]" },
          { t: "Promethazine every night long term", ok: false, harm: 20, why: "Antihistamines are not advised for chronic insomnia." },
          { t: "Lorazepam with alcohol for better effect", ok: false, harm: 40, why: "Avoid benzodiazepines with alcohol use." },
          { t: "Open-ended benzodiazepine prescription", ok: false, harm: 30, pit: "benzo", why: "Short-term only — dependence risk." }
        ] },
      { type: "choose", tag: "Elderly", scene: "<p>An <b>80-year-old man</b> who <b>snores loudly</b> asks for diazepam to sleep.</p>", q: "Plan?", sec: "manage",
        teach: "Avoid benzodiazepines in the elderly and in OSA; ask about snoring/apnoeas and refer for a sleep study if suspected.",
        options: [
          { t: "No diazepam; ask partner about apnoeas; refer for sleep study if suspected", ok: true, why: "Benzodiazepines are avoided in elderly people and in OSA.", ref: "Insomnia chapter" },
          { t: "Diazepam 5 mg nightly", ok: false, harm: 35, pit: "benzo", why: "Avoid in elderly and possible OSA." },
          { t: "Diphenhydramine nightly", ok: false, harm: 20, why: "Antihistamines are not advised." },
          { t: "Ignore the snoring", ok: false, harm: 20, why: "Snoring suggests OSA needing assessment." }
        ] }
    ],
    debrief: `<ul><li><b>Chronic insomnia:</b> ≥ 3 nights/week, ≥ 3 months, daytime impairment.</li>
      <li><b>CBT-I first:</b> stimulus control, sleep restriction, relaxation.</li>
      <li><b>Sleep hygiene alone</b> is not treatment.</li>
      <li><b>Benzodiazepines:</b> short-term only; avoid in elderly, OSA, alcohol.</li></ul>`
  });

  /* ===================== 5. Irritable bowel syndrome ===================== */
  add({
    id: "ibs-exam-season-cramps", chapter: "ibs-adult", chapterTitle: "Irritable Bowel Syndrome (IBS) — Adults",
    title: "Cramps in exam season", teaser: "A 28-year-old teacher has two years of cramping lower abdominal pain relieved by opening her bowels, loose urgent stools on bad days and evening bloating. No red flags. Name it confidently — after checking for giardia.", specialty: "Gastroenterology", hue: 90, level: 3, diff: 2, band: 3,
    badge: "Real but Not Dangerous", diagnosis: "Irritable bowel syndrome, diarrhoea-predominant",
    patient: "Woman, 28", setting: "District hospital OPD, Thimphu",
    vitals: { BP: "116/74", HR: "74", T: "36.7 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Make a positive diagnosis", stages: [3] },
      { t: "Explain and start first-line care", stages: [4] },
      { t: "Drugs by symptom; red flags", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-redflag", t: "Labelling IBS despite red flags." },
      { id: "dose-error", t: "Amitriptyline dose errors." }
    ],
    intro: "<p>A 28-year-old teacher has had <b>cramping lower abdominal pain 3–4 times a week for 2 years</b>, eased by opening her bowels.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Stool form and timing", a: "<b>Loose urgent stools on bad days; bloating by evening; worse in exam season.</b>", k: "key", why: "Pain linked to defecation with change in form fits Rome IV.", sec: "glance" },
        { t: "Red flags", a: "No bleeding, weight loss, night symptoms or family history.", k: "ok", why: "Red flags mean investigate, not label IBS.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Soft, mildly tender; no mass.</b>", k: "key", why: "A mass is a red flag.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CBC, CRP, coeliac serology", tier: 2, tat: 1440, a: "<b>Normal.</b>", k: "key", why: "Minimal tests support a positive diagnosis.", sec: "glance" },
        { t: "Stool for giardia/amoeba", tier: 2, tat: 1440, a: "Negative.", k: "ok", why: "In Bhutan, rule out treatable parasite mimics.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Rome IV: abdominal pain ≥ 1 day a week for 3 months with 2 of: related to defecation, change in frequency, change in form; onset ≥ 6 months. IBS is not a diagnosis of exclusion.",
        options: [
          { t: "IBS with diarrhoea (IBS-D)", ok: true, why: "Rome IV met, no red flags, normal minimal tests.", ref: "IBS chapter (BSG/ACG 2021)" },
          { t: "Inflammatory bowel disease", ok: false, harm: 15, why: "No bleeding, weight loss or raised CRP." },
          { t: "Giardiasis", ok: false, harm: 10, why: "Stool tests are negative." },
          { t: "All in the mind", ok: false, harm: 20, why: "IBS is a real gut–brain disorder." }
        ] },
      { type: "choose", tag: "Explain", q: "First line?", sec: "manage", heal: 15,
        teach: "Name it confidently; explain the gut–brain loop; regular meals; limit caffeine, alcohol, fatty/spicy food; 2-week dairy exclusion if milk triggers; exercise; ispaghula 3–4 g daily increasing slowly; avoid insoluble bran.",
        options: [
          { t: "Explain gut–brain loop, regular meals, less caffeine/spicy food, exercise, ispaghula slowly", ok: true, why: "Understanding the diagnosis itself reduces symptoms.", ref: "IBS chapter [1][2]" },
          { t: "Colonoscopy to reassure", ok: false, harm: 15, why: "No red flags; minimal tests suffice." },
          { t: "Wheat bran supplements", ok: false, harm: 15, why: "Insoluble bran is avoided; use soluble ispaghula." },
          { t: "Long course of antibiotics", ok: false, harm: 20, why: "Not part of IBS management." }
        ] },
      { type: "choose", tag: "Pain", q: "Pain persists after 3 months.", sec: "manage",
        teach: "Amitriptyline 10 mg at night, increase by 10 mg weekly to 30 mg (max 50) — ATLANTIS. Loperamide 2 mg before triggers (max 16 mg/day). Dicyclomine for cramps.",
        options: [
          { t: "Amitriptyline 10 mg at night, titrate to 30 mg; loperamide 2 mg before triggers", ok: true, why: "Low-dose amitriptyline helps global symptoms (ATLANTIS).", ref: "IBS chapter (ATLANTIS 2023)" },
          { t: "Amitriptyline 100 mg at night", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: start at 10 mg." },
          { t: "Loperamide 20 mg each morning", ok: false, harm: 30, why: "Loperamide is 2 mg before triggers, max 16 mg/day." },
          { t: "Opioid analgesia", ok: false, harm: 25, why: "Opioids are not part of IBS management." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>A <b>56-year-old man</b> has <b>new</b> loose stools for 3 months, <b>rectal bleeding</b> and <b>weight loss</b>.</p>", q: "IBS?", sec: "glance",
        teach: "Red flags: age over 50 with new symptoms, rectal bleeding, weight loss, nocturnal symptoms, anaemia, mass, family history of colon cancer or IBD → investigate.",
        options: [
          { t: "No — red flags; refer for colonoscopy", ok: true, why: "New symptoms over 50 with bleeding and weight loss.", ref: "IBS chapter" },
          { t: "IBS — start amitriptyline", ok: false, harm: 35, pit: "miss-redflag", why: "Red flags exclude a label of IBS." },
          { t: "Loperamide and review in a year", ok: false, harm: 35, pit: "miss-redflag", why: "Bleeding and weight loss need investigation." },
          { t: "Ispaghula only", ok: false, harm: 30, pit: "miss-redflag", why: "Red flags need colonoscopy." }
        ] }
    ],
    debrief: `<ul><li><b>Rome IV + no red flags + minimal tests</b> = positive IBS diagnosis.</li>
      <li><b>Rule out giardia/amoeba</b> in Bhutan.</li>
      <li><b>Explain;</b> diet, exercise, ispaghula.</li>
      <li><b>Amitriptyline 10 → 30 mg;</b> loperamide 2 mg for IBS-D.</li></ul>`
  });
})();
