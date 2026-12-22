/* Clinical Quest cases, set 416 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — rehabilitation services
   (batch 3, set 6). A stroke ward where patients stay in bed and are pulled up by the weak arm, heart-attack
   survivors told to rest for weeks, COPD patients never referred after admission, a spinal injury ward that treats
   dysreflexia BP without checking the bladder, and orthopaedic discharges with no weight-bearing orders. Every
   finding and threshold is taken from the named chapter (js/pages/<chapter>.js); items the chapter marks as not in
   its sources are labelled as such. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Stroke rehab ===================== */
  add({
    id: "hod-stroke-rehab-48h-sit-weak-arm-family-teach", chapter: "stroke-rehab", chapterTitle: "Rehabilitation After Stroke",
    title: "Pulled up by the weak arm", teaser: "Your stroke ward's rehabilitation audit: patients kept in bed for a week 'to rest', painful subluxed shoulders from being pulled up by the weak arm, clenched spastic hands treated with long-term diazepam, families discharged without being taught, and physiotherapy twice a week. Several patients now have contractures and depression.", specialty: "Rehabilitation / Neurology / Leadership", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Support the Weak Arm", diagnosis: "Stroke rehabilitation failures",
    patient: "A stroke ward's rehabilitation", setting: "Regional referral hospital",
    vitals: { "Bed rest": "1 week", "Shoulder subluxation": "several", "Diazepam for spasticity": "routine", "Families taught": "no" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every day in bed adds contractures, pneumonia and lost function." },
    objectives: [
      { t: "Start early", stages: [3, 4] },
      { t: "Prevent complications", stages: [5, 6] },
      { t: "Home", stages: [7] }
    ],
    pitfalls: [
      { id: "rest", t: "Bed rest or late mobilisation." },
      { id: "harm", t: "Pulling the weak arm or long-term diazepam." }
    ],
    intro: "<p><b>A stroke ward</b> that keeps patients in bed and pulls them up by the weak arm.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mobilisation timing", a: "<b>First sitting on day 6–7; family asked for 'rest'.</b>", k: "key", min: 1, why: "Sit up when awake and stable, usually within 48 h.", sec: "glance" },
        { t: "Painful shoulders", a: "<b>Staff and families pull patients up by the weak arm.</b>", k: "key", min: 1, why: "Pulling the weak arm causes subluxation and pain.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Positioning", a: "<b>Weak arms hanging; no foot splints; clenched hands.</b>", k: "key", min: 1, why: "Position the arm on pillows, foot splint at 90°, passive ROM 3–4 times a day.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Therapy intensity", tier: 1, tat: 60, a: "<b>Physio twice weekly.</b>", k: "key", why: "At least 5 days a week where possible.", sec: "glance" }
      ] },
      { type: "choose", tag: "Day 1–2", q: "First 48 hours?", sec: "glance",
        teach: "Position weak arm on pillows, foot splint at 90°, passive ROM 3–4×/day; sit up when awake and stable (usually ≤48 h). Pressure-injury prevention starts even earlier. Family wanting bed rest: explain early mobilisation prevents contractures, pneumonia, depression.",
        options: [
          { t: "Arm on pillows, foot splint at 90°, passive range of motion 3–4 times a day, and sitting up within about 48 hours", ok: true, why: "Early rehab prevents contractures, pneumonia and depression.", ref: "stroke-rehab chapter" },
          { t: "Bed rest for a week", ok: false, harm: 20, pit: "rest", why: "Contractures, pneumonia and depression." },
          { t: "Wait until discharge to start", ok: false, harm: 15, pit: "rest", why: "Rehab should start once stable." },
          { t: "No positioning needed", ok: false, harm: 15, pit: "harm", why: "Leads to subluxation and contractures." }
        ] },
      { type: "choose", tag: "Intensity", q: "Therapy intensity and goals?", sec: "glance",
        teach: "At least 3 h/day, 5 days/week if tolerated (NICE) — rarely available; at least 5 days/week where possible. Goals: safe transfers, safe (not perfect) gait, self-care, communication, swallowing. Chasing a normal gait: spasticity, falls.",
        options: [
          { t: "Therapy at least 5 days a week aiming for safe transfers, a safe gait, self-care, communication and swallowing", ok: true, why: "Intensity and realistic goals restore independence.", ref: "NICE; stroke-rehab chapter" },
          { t: "Twice weekly is enough", ok: false, harm: 10, pit: "rest", why: "Twice weekly is too little therapy." },
          { t: "Chase a perfectly normal gait", ok: false, harm: 10, pit: "harm", why: "Chasing normal gait brings spasticity and falls." },
          { t: "Therapy only if the patient asks", ok: false, harm: 10, pit: "rest", why: "Therapy should be routine." }
        ] },
      { type: "choose", tag: "Spasticity", q: "Clenched spastic hand; hygiene impossible.", sec: "scenarios",
        teach: "Daily stretching, night splint; botulinum toxin referral. Diazepam for spasticity long term: sedation, falls — baclofen/tizanidine/botulinum.",
        options: [
          { t: "Daily stretching and a night splint, with baclofen or botulinum toxin referral — not long-term diazepam", ok: true, why: "Diazepam sedates and causes falls.", ref: "stroke-rehab chapter" },
          { t: "Long-term diazepam", ok: false, harm: 15, pit: "harm", why: "Long-term diazepam causes sedation and falls." },
          { t: "Leave the hand alone", ok: false, harm: 15, pit: "harm", why: "Left alone, the contracture worsens." },
          { t: "Tie the hand open", ok: false, harm: 10, why: "Splints and stretching, not restraint." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevent — select all.", sec: "glance",
        teach: "Prevent falls, shoulder subluxation, contractures, pressure injuries, depression. Support arm; teach carers. Repeated falls: strengthen trunk/legs, lean affected side to rail, shoes ≤2 cm heels, home review.",
        options: [
          { t: "Support the weak arm during transfers — never pull it", ok: true, why: "Prevents subluxation and pain.", ref: "stroke-rehab chapter" },
          { t: "Screen for depression", ok: true, why: "Depression blocks recovery.", ref: "stroke-rehab chapter" },
          { t: "Falls plan: trunk and leg strengthening, rails, low heels, home review", ok: true, why: "Falls are common after stroke.", ref: "stroke-rehab chapter" },
          { t: "Pull up by the weak arm", ok: false, harm: 20, pit: "harm", why: "Pulling the weak arm causes subluxation and pain." }
        ] },
      { type: "choose", tag: "Home", q: "Discharge plan?", sec: "glance",
        teach: "Much rehabilitation happens at home with family as carers — teach positioning, ROM exercises and safe transfers before discharge.",
        options: [
          { t: "Teach the family positioning, range-of-motion exercises and safe transfers before discharge", ok: true, why: "Families provide most rehabilitation at home.", ref: "stroke-rehab chapter" },
          { t: "Discharge with a leaflet only", ok: false, harm: 10, pit: "rest", why: "Practical teaching is needed." },
          { t: "Tell the family to keep him in bed", ok: false, harm: 20, pit: "rest", why: "Bed rest at home harms recovery." },
          { t: "No follow-up", ok: false, harm: 10, pit: "rest", why: "Review catches falls and spasticity." }
        ] }
    ],
    debrief: `<ul><li>Day 1–2: arm on pillows, foot splint 90°, passive ROM 3–4×/day; <b>sit up within ~48 h</b>.</li>
      <li>Therapy ≥5 days/week; goals: safe transfers and gait, self-care, communication, swallowing.</li>
      <li><b>Never pull the weak arm</b>; no long-term diazepam for spasticity — stretching, splints, baclofen/botulinum.</li>
      <li>Teach families before discharge; screen for depression; falls plan.</li></ul>`
  });

  /* ===================== 2. Cardiac rehab ===================== */
  add({
    id: "hod-cardiac-rehab-graded-walk-hr-limits-written-plan", chapter: "cardiac-rehab", chapterTitle: "Cardiac Rehabilitation",
    title: "Six weeks of bed rest", teaser: "After heart attacks, your patients are told to rest at home for six weeks. Many are deconditioned and anxious, some return to heavy farm work suddenly and get chest pain, nobody receives a written walking plan, and a man had chest pain during exercise that he 'pushed through'. There is no cardiac rehab programme.", specialty: "Cardiology / Rehabilitation / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Walk, Don't Rest", diagnosis: "Absent cardiac rehabilitation",
    patient: "Post-MI patients of a cardiology service", setting: "Regional referral hospital",
    vitals: { "Bed rest advice": "6 weeks", "Written plan": "none", "Chest pain pushed through": "1", "Programme": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Bed rest deconditions; unguided exertion risks ischaemia." },
    objectives: [
      { t: "Start graded activity", stages: [3, 4] },
      { t: "Safety limits", stages: [5] },
      { t: "Return to life", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "rest", t: "Prolonged bed rest or no plan." },
      { id: "push", t: "Ignoring symptoms or sudden heavy work." }
    ],
    intro: "<p><b>Heart-attack survivors</b> sent home to rest for six weeks with no plan.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Discharge advice", a: "<b>'Rest for 6 weeks'; no written programme.</b>", k: "key", min: 1, why: "Weeks of bed rest cause deconditioning.", sec: "pearls" },
        { t: "The man who pushed through", a: "<b>Chest pain while walking uphill; kept going; readmitted with ischaemia.</b>", k: "key", min: 1, why: "Stop if chest pain, breathlessness or light-headedness.", sec: "glance" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Patients' fears", a: "<b>Many too afraid to walk or resume sex.</b>", k: "key", min: 1, why: "Most daily life is 6 METs or less; sex about 5–6.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "National guidance", tier: 1, tat: 60, a: "<b>No formal programme; NCD clinics available.</b>", k: "key", why: "A home walking programme is the practical option.", sec: "glance" }
      ] },
      { type: "choose", tag: "Start", q: "When and how should activity start after MI?", sec: "glance",
        teach: "Light activity once stable; walk → treadmill/bike → stairs. Too afraid: explain safety, supervised start, gradual progression; treat anxiety/depression.",
        options: [
          { t: "Light activity once stable, progressing walk → bike → stairs, with reassurance and a supervised start", ok: true, why: "Graded activity speeds recovery.", ref: "cardiac-rehab chapter" },
          { t: "Six weeks of bed rest", ok: false, harm: 15, pit: "rest", why: "Deconditioning and slower recovery." },
          { t: "Return to full work immediately", ok: false, harm: 15, pit: "push", why: "Activity should build up gradually." },
          { t: "Avoid all exertion for life", ok: false, harm: 15, pit: "rest", why: "Lifelong restriction harms recovery." }
        ] },
      { type: "choose", tag: "Plan", q: "What goes in the discharge plan?", sec: "pearls",
        teach: "No written home plan causes fear or overexertion — give a programme. Home walking programme with heart-rate limits taught before discharge, review at NCD clinic.",
        options: [
          { t: "A written home walking programme with heart-rate limits, taught before discharge, and NCD clinic review", ok: true, why: "Prevents both fear and overexertion.", ref: "cardiac-rehab chapter" },
          { t: "Verbal 'take it easy'", ok: false, harm: 10, pit: "rest", why: "Leads to fear or overexertion." },
          { t: "No plan needed", ok: false, harm: 10, pit: "rest", why: "Patients don't know what's safe." },
          { t: "Gym membership", ok: false, harm: 5, why: "A graded home walking plan is practical and safe." }
        ] },
      { type: "choose", tag: "Limits", q: "Heart-rate limits for a 60-year-old?", sec: "glance",
        teach: "Heart rate under 60% of age maximum in hospital, under 70% at home. Age maximum ≈ 220 − 60 = 160: under 96 in hospital, under 112 at home. Stop if chest pain, breathlessness or light-headedness — reassess.",
        options: [
          { t: "Under about 96 bpm in hospital and 112 at home (60% and 70% of 160), stopping for chest pain, breathlessness or light-headedness", ok: true, why: "Heart-rate limits keep exercise safe.", ref: "cardiac-rehab chapter" },
          { t: "Push through chest pain", ok: false, harm: 25, pit: "push", why: "Ignoring symptoms risks ischaemic events." },
          { t: "No limit", ok: false, harm: 15, pit: "push", why: "Overexertion risks ischaemia." },
          { t: "Keep heart rate under 60 bpm", ok: false, harm: 10, pit: "rest", why: "Too restrictive to train." }
        ] },
      { type: "choose", tag: "Life", multi: true, q: "Return to daily life — select all.", sec: "glance",
        teach: "Most daily life ≤6 METs; sex ≈ 5–6 METs. Heavy work (ploughing) over 6 METs — build up gradually after a satisfactory exercise test (not in source). At altitude, start more gently (not in source). Smokers: quit (tobacco chapter).",
        options: [
          { t: "Reassure that most daily activities, including sex, are 6 METs or less", ok: true, why: "Reassurance prevents needless fear.", ref: "cardiac-rehab chapter" },
          { t: "Build up gradually to heavy farm work", ok: true, why: "Heavy work exceeds 6 METs.", ref: "cardiac-rehab chapter (not in source — expert view)" },
          { t: "Treat anxiety and depression", ok: true, why: "Anxiety and depression block recovery.", ref: "cardiac-rehab chapter" },
          { t: "Ban sex permanently", ok: false, harm: 10, pit: "rest", why: "A permanent ban is over-restriction." }
        ] },
      { type: "choose", tag: "Chest pain", q: "Chest pain during a rehab session.", sec: "scenarios",
        teach: "Stop, assess, ECG; reassess cardiac status.",
        options: [
          { t: "Stop, assess and do an ECG; reassess cardiac status before continuing", ok: true, why: "Symptoms during exercise may be ischaemia.", ref: "cardiac-rehab chapter" },
          { t: "Encourage him to finish", ok: false, harm: 25, pit: "push", why: "Ignoring symptoms risks ischaemic events." },
          { t: "Rest 5 minutes and continue", ok: false, harm: 15, pit: "push", why: "Chest pain needs assessment first." },
          { t: "End rehab permanently", ok: false, harm: 10, pit: "rest", why: "Reassess and adjust rather than stop." }
        ] }
    ],
    debrief: `<ul><li><b>Light activity once stable</b>: walk → bike → stairs; no weeks of bed rest.</li>
      <li>Written home walking plan before discharge; NCD clinic review.</li>
      <li>HR <60% of age max in hospital, <70% at home; <b>stop for chest pain, breathlessness, light-headedness</b>.</li>
      <li>Most daily life and sex ≤6 METs; build up heavy work gradually.</li></ul>`
  });

  /* ===================== 3. Pulmonary rehab ===================== */
  add({
    id: "hod-pulmonary-rehab-3wk-referral-home-6mwt-oxygen", chapter: "pulmonary-rehab", chapterTitle: "Pulmonary Rehabilitation",
    title: "Told to rest when breathless", teaser: "Your COPD readmission rate is high. After exacerbations, patients are told to rest; none are referred to rehabilitation; a woman who desaturated to 84% walking was given no oxygen plan; and rehab is offered only to the most severe. There is no structured programme anywhere in the country.", specialty: "Respiratory / Rehabilitation / Leadership", hue: 170, level: 3, diff: 5, band: 7,
    badge: "Refer Within Three Weeks", diagnosis: "Missing pulmonary rehabilitation",
    patient: "COPD patients after admission", setting: "District hospital",
    vitals: { "Referred after admission": "0", "Rest advice": "routine", "Exertional desaturation plan": "none", "Programme": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Without rehabilitation after exacerbations, readmissions and deaths rise." },
    objectives: [
      { t: "Who and when", stages: [3, 4] },
      { t: "What", stages: [5] },
      { t: "Remote and safety", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "refer", t: "No referral or waiting until severe." },
      { id: "rest", t: "Rest for breathlessness or ignoring desaturation." }
    ],
    intro: "<p><b>COPD patients told to rest</b> and never referred to rehabilitation.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "After exacerbations", a: "<b>Discharged with 'rest'; readmitted within weeks.</b>", k: "key", min: 1, why: "Rehab after an exacerbation lowers readmissions and deaths.", sec: "glance" },
        { t: "The woman who desaturated", a: "<b>SpO₂ 84% on walking; no oxygen assessment.</b>", k: "key", min: 1, why: "Oxygen during exercise; check LTOT criteria.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Resources.", hint: "Each step takes about 1 minute.", items: [
        { t: "What exists?", a: "<b>Chest physiotherapy and postural drainage only; a corridor for walking tests.</b>", k: "key", min: 1, why: "A minimal-resource home programme with a 6-minute walk test is feasible.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Readmissions", tier: 1, tat: 60, a: "<b>High 90-day COPD readmissions.</b>", k: "key", why: "Rehab reduces them.", sec: "glance" }
      ] },
      { type: "choose", tag: "Who", q: "Who should be referred?", sec: "glance",
        teach: "COPD at any stage; also bronchiectasis, ILD, pulmonary hypertension, post-COVID, asthma, lung cancer. Waiting until severe misses benefit.",
        options: [
          { t: "COPD at any stage, plus bronchiectasis, ILD, post-COVID and other chronic lung disease", ok: true, why: "Benefit is seen at every stage.", ref: "pulmonary-rehab chapter" },
          { t: "Only very severe COPD", ok: false, harm: 10, pit: "refer", why: "Waiting until severe misses the benefit." },
          { t: "Only patients who ask", ok: false, harm: 10, pit: "refer", why: "Referral should be routine, not on request." },
          { t: "Only after the fifth admission", ok: false, harm: 15, pit: "refer", why: "Waiting that long is far too late." }
        ] },
      { type: "choose", tag: "When", q: "Timing after an exacerbation?", sec: "glance",
        teach: "Refer within 3 weeks of discharge after a COPD exacerbation. No referral: more readmissions and deaths.",
        options: [
          { t: "Within 3 weeks of discharge", ok: true, why: "Lowers readmissions and deaths.", ref: "pulmonary-rehab chapter" },
          { t: "After 6 months of rest", ok: false, harm: 15, pit: "rest", why: "Deconditioning and missed benefit." },
          { t: "Never after an admission", ok: false, harm: 15, pit: "refer", why: "More readmissions and deaths." },
          { t: "Only once symptom-free", ok: false, harm: 10, pit: "refer", why: "Rehab is for symptomatic patients." }
        ] },
      { type: "choose", tag: "What", multi: true, q: "Programme content — select all.", sec: "glance",
        teach: "Endurance + strength training, breathing-muscle training, education, nutrition, psychosocial support. About 36 sessions, 2–3 per week, 8–12 weeks. Rest advised for breathlessness: deconditioning — graded exercise.",
        options: [
          { t: "Endurance and strength training with breathing-muscle training", ok: true, why: "Improves exercise tolerance.", ref: "pulmonary-rehab chapter" },
          { t: "Education, nutrition and psychosocial support", ok: true, why: "Self-management and mood matter.", ref: "pulmonary-rehab chapter" },
          { t: "About 36 sessions, 2–3 a week over 8–12 weeks", ok: true, why: "This is the effective programme dose.", ref: "pulmonary-rehab chapter" },
          { t: "Rest whenever breathless", ok: false, harm: 15, pit: "rest", why: "Rest leads to deconditioning." }
        ] },
      { type: "choose", tag: "Remote", q: "A patient lives 2 days' walk from any centre.", sec: "scenarios",
        teach: "Home-based minimal-resource programme with phone follow-up; 6-minute walk test at the district hospital.",
        options: [
          { t: "Home walking and strength programme with phone follow-up, using a 6-minute walk test to start", ok: true, why: "Minimal-resource home rehab works.", ref: "pulmonary-rehab chapter" },
          { t: "No rehab — too far", ok: false, harm: 10, pit: "refer", why: "Home-based programmes exist." },
          { t: "Admit for 12 weeks", ok: false, harm: 5, why: "Home programmes are practical." },
          { t: "Tell him to rest at home", ok: false, harm: 15, pit: "rest", why: "Rest leads to deconditioning." }
        ] },
      { type: "choose", tag: "Safety", q: "Desaturates to 84% walking; angina in sessions?", sec: "scenarios",
        teach: "Desaturates to 84% walking: oxygen during exercise; check LTOT criteria. Angina during sessions: stop exercise component; cardiac review.",
        options: [
          { t: "Oxygen during exercise and an LTOT assessment; stop exercise and get a cardiac review if angina occurs", ok: true, why: "Oxygen and cardiac review keep rehab safe.", ref: "pulmonary-rehab chapter" },
          { t: "Ignore desaturation", ok: false, harm: 15, pit: "rest", why: "Hypoxia during exercise is unsafe." },
          { t: "Push through angina", ok: false, harm: 25, pit: "rest", why: "Pushing through angina risks ischaemia." },
          { t: "Stop rehab permanently", ok: false, harm: 10, pit: "refer", why: "Adjust with oxygen and review." }
        ] }
    ],
    debrief: `<ul><li>Refer <b>COPD at any stage</b> (and other chronic lung disease).</li>
      <li><b>Within 3 weeks</b> of discharge after an exacerbation.</li>
      <li>Endurance + strength + breathing training, education, nutrition, support; ~36 sessions over 8–12 weeks.</li>
      <li>Remote: home programme with phone follow-up; oxygen if desaturating; stop for angina.</li></ul>`
  });

  /* ===================== 4. SCI rehab ===================== */
  add({
    id: "hod-sci-rehab-turn-2h-dysreflexia-bladder-mood", chapter: "sci-rehab", chapterTitle: "Rehabilitation After Spinal Cord Injury",
    title: "Treating the BP, not the bladder", teaser: "A tetraplegic man after a fall from a tree had a pounding headache, BP 210/110 and sweating; he got nifedipine while his blocked catheter went unchecked for an hour. Your spinal unit audit also finds missed turns (a sacral ulcer within days), recurrent UTIs from poor catheter technique, and no attention to mood.", specialty: "Rehabilitation / Spinal injury / Leadership", hue: 240, level: 3, diff: 5, band: 7,
    badge: "Check the Bladder First", diagnosis: "Spinal cord injury rehabilitation failures",
    patient: "A spinal injury rehabilitation unit", setting: "JDWNRH",
    vitals: { "Dysreflexia BP treated first": "1", "Pressure ulcer": "within days", "Recurrent UTIs": "common", "Mood assessed": "never" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Pressure ulcers form within hours and dysreflexia can cause a stroke." },
    objectives: [
      { t: "Daily care", stages: [3, 4] },
      { t: "Autonomic dysreflexia", stages: [5] },
      { t: "Team and home", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "turn", t: "Missed turns or poor bladder care." },
      { id: "ad", t: "Treating dysreflexia without finding the trigger." }
    ],
    intro: "<p><b>A spinal unit</b> treating dysreflexia BP without checking the blocked catheter.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The dysreflexia", a: "<b>C6 injury; headache, BP 210/110, sweating above the lesion; nifedipine; blocked catheter found an hour later.</b>", k: "key", min: 1, why: "Find the trigger — full bladder, bowel, skin — first.", sec: "pearls" },
        { t: "The sacral ulcer", a: "<b>Turning chart gaps of 6–8 hours at night.</b>", k: "key", min: 1, why: "Missing 2-hourly turns causes ulcers within hours.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bladder and bowel", a: "<b>Indwelling catheters for all; no timed bowel programme.</b>", k: "key", min: 1, why: "Intermittent catheterisation and a timed bowel programme.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Causes of injury", tier: 1, tat: 60, a: "<b>Falls from trees, roofs and roads in hilly terrain.</b>", k: "key", why: "Shapes prevention and home planning.", sec: "glance" }
      ] },
      { type: "choose", tag: "Daily", multi: true, q: "Daily care — select all.", sec: "glance",
        teach: "Turn every 2 h; skin checks; chest physio; passive stretching. Intermittent catheterisation; timed bowel programme with laxative stimulation. Prevent pressure ulcers, chest and urinary infection, contractures, clots.",
        options: [
          { t: "Turn every 2 hours with a turning chart and daily skin checks", ok: true, why: "Pressure ulcers form within hours.", ref: "sci-rehab chapter" },
          { t: "Chest physiotherapy and passive stretching", ok: true, why: "Prevents chest infection and contractures.", ref: "sci-rehab chapter" },
          { t: "Intermittent catheterisation and a timed bowel programme", ok: true, why: "Reduces UTIs and bowel accidents.", ref: "sci-rehab chapter" },
          { t: "Turn every 6–8 hours at night to let them sleep", ok: false, harm: 20, pit: "turn", why: "Long gaps caused the sacral ulcer." }
        ] },
      { type: "choose", tag: "UTI", q: "Recurrent UTIs on catheter.", sec: "scenarios",
        teach: "Review catheter technique, residuals. Spinal injury: treat only symptomatic infection; intermittent catheterisation preferred (UTI chapter).",
        options: [
          { t: "Review catheter technique and residual volumes, prefer intermittent catheterisation, and treat only symptomatic infection", ok: true, why: "Bacteriuria is universal; technique prevents infection.", ref: "sci-rehab chapter; uti-adult chapter" },
          { t: "Long-term antibiotics for everyone", ok: false, harm: 15, pit: "turn", why: "Long-term antibiotics breed resistance." },
          { t: "Treat every positive urine culture", ok: false, harm: 10, pit: "turn", why: "Bacteriuria is universal." },
          { t: "Change nothing", ok: false, harm: 10, pit: "turn", why: "Technique is the problem." }
        ] },
      { type: "choose", tag: "Dysreflexia", q: "Tetraplegic, headache, BP 200/110, sweating above the lesion.", sec: "scenarios",
        teach: "Autonomic dysreflexia (injury at/above ~T6): sit up, check catheter/bladder, bowel, skin — find the trigger first (chapter marks first-aid details and T6 level as not in source).",
        options: [
          { t: "Sit him up and look for the trigger at once — catheter and bladder first, then bowel and skin", ok: true, why: "Removing the trigger is the treatment.", ref: "sci-rehab chapter (first-aid detail not in source — expert view)" },
          { t: "Nifedipine and recheck in an hour", ok: false, harm: 20, pit: "ad", why: "Treating BP alone leaves the trigger." },
          { t: "Lie him flat", ok: false, harm: 15, pit: "ad", why: "Sitting up lowers BP in dysreflexia." },
          { t: "Ignore — his BP is usually low", ok: false, harm: 25, pit: "ad", why: "Dysreflexia can cause a stroke." }
        ] },
      { type: "choose", tag: "Team", q: "Who belongs in the team?", sec: "glance",
        teach: "Physio, OT, nursing, psychology, vocational rehab, family. Forgetting mood: depression blocks rehab.",
        options: [
          { t: "Physiotherapy, OT, nursing, psychology, vocational rehabilitation and the family", ok: true, why: "Recovery is physical, emotional and social.", ref: "sci-rehab chapter" },
          { t: "Physiotherapy alone", ok: false, harm: 10, pit: "turn", why: "Misses mood, vocation and home needs." },
          { t: "Skip psychology", ok: false, harm: 15, pit: "turn", why: "Untreated depression blocks rehab." },
          { t: "Exclude family until discharge", ok: false, harm: 10, pit: "turn", why: "Families need early teaching." }
        ] },
      { type: "choose", tag: "Home", q: "Planning for home?", sec: "glance",
        teach: "Wheelchair access at home is often difficult — plan early with the family. Sacral ulcer at home: offload completely, nutrition, wound care, cushion.",
        options: [
          { t: "Plan wheelchair access, pressure cushion, turning and bladder care with the family early", ok: true, why: "Homes in hilly Bhutan are hard to adapt late.", ref: "sci-rehab chapter" },
          { t: "Plan on the day of discharge", ok: false, harm: 10, pit: "turn", why: "Too late to adapt the home." },
          { t: "No cushion needed", ok: false, harm: 15, pit: "turn", why: "Without a cushion, pressure ulcers recur." },
          { t: "Discharge without bladder teaching", ok: false, harm: 15, pit: "turn", why: "UTIs and dysreflexia follow." }
        ] }
    ],
    debrief: `<ul><li><b>Turn every 2 h</b>; skin checks; chest physio; stretching.</li>
      <li>Intermittent catheterisation; timed bowel programme; treat only symptomatic UTI.</li>
      <li>Dysreflexia: <b>sit up and find the trigger — bladder first</b>, then bowel and skin.</li>
      <li>Full team including psychology; plan home access early.</li></ul>`
  });

  /* ===================== 5. Fracture rehab ===================== */
  add({
    id: "hod-fracture-rehab-weight-bearing-order-straight-leg-stairs", chapter: "fracture-rehab", chapterTitle: "Rehabilitation After Fractures and Hip Surgery",
    title: "Weight-bearing: not written", teaser: "Your orthopaedic discharges rarely state weight-bearing; one patient walked fully on an unstable fixation, another stayed non-weight-bearing for 3 months unnecessarily. Patients keep pillows under their knees and develop flexion contractures, an elderly woman with a stiff elbow 6 weeks after a cast had no physio, and patients go home to floor seating and steep stairs untaught.", specialty: "Orthopaedics / Rehabilitation / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Write the Weight-Bearing Order", diagnosis: "Post-fracture rehabilitation failures",
    patient: "An orthopaedic service's rehabilitation", setting: "Regional referral hospital",
    vitals: { "Weight-bearing documented": "rarely", "Fixation failure": "1", "Flexion contractures": "several", "Stairs taught": "no" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Unclear orders and late rehab cause stiffness, failure and lost walking." },
    objectives: [
      { t: "Orders and day 1", stages: [3, 4] },
      { t: "Hip replacement and stiffness", stages: [5, 6] },
      { t: "Home", stages: [7] }
    ],
    pitfalls: [
      { id: "order", t: "No weight-bearing order." },
      { id: "position", t: "Pillow under the knee, bed rest or untaught home risks." }
    ],
    intro: "<p><b>Discharges without weight-bearing orders</b>, pillows under knees and stairs untaught.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The fixation failure", a: "<b>No weight-bearing order; walked fully on a tenuous fixation at week 2.</b>", k: "key", min: 1, why: "State the weight-bearing order on the referral.", sec: "pearls" },
        { t: "The contractures", a: "<b>Pillows under knees for weeks after hip surgery.</b>", k: "key", min: 1, why: "Pillow under the knee causes flexion contracture.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mobilisation", a: "<b>Patients refusing to get up because of pain; analgesia PRN only.</b>", k: "key", min: 1, why: "Optimise analgesia before sessions.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Home environments", tier: 1, tat: 60, a: "<b>Steep stairs and floor seating common.</b>", k: "key", why: "Teach stairs and raised seating before discharge.", sec: "glance" }
      ] },
      { type: "choose", tag: "Order", q: "What must every referral to physio state?", sec: "glance",
        teach: "Weight-bearing as set by the surgeon — write it on the referral. Order not written: over- or under-loading.",
        options: [
          { t: "The surgeon's weight-bearing order, written on every referral and discharge", ok: true, why: "Prevents fixation failure and needless restriction.", ref: "fracture-rehab chapter" },
          { t: "Leave it to the physio to guess", ok: false, harm: 20, pit: "order", why: "Guessing causes over- or under-loading." },
          { t: "Non-weight-bearing for everyone for 3 months", ok: false, harm: 10, pit: "order", why: "Blanket restriction causes needless deconditioning." },
          { t: "Full weight-bearing for all", ok: false, harm: 20, pit: "order", why: "Full loading risks fixation failure." }
        ] },
      { type: "choose", tag: "Day 1", multi: true, q: "Day 1 after hip surgery — select all.", sec: "glance",
        teach: "Isometric exercises of the straight operated leg; strengthen the other side; no pillow under the knee. Refuses to get up because of pain: optimise analgesia; explain risks of bed rest.",
        options: [
          { t: "Isometric exercises of the straight operated leg and strengthening of the other side", ok: true, why: "Maintains strength from day 1.", ref: "fracture-rehab chapter" },
          { t: "Keep the leg straight — no pillow under the knee", ok: true, why: "Prevents flexion contracture.", ref: "fracture-rehab chapter" },
          { t: "Optimise analgesia before therapy sessions", ok: true, why: "Uncontrolled pain stops mobilisation.", ref: "fracture-rehab chapter" },
          { t: "Pillow under the knee for comfort", ok: false, harm: 15, pit: "position", why: "A pillow under the knee causes flexion contracture." }
        ] },
      { type: "choose", tag: "Hip", q: "Expected progress after hip replacement?", sec: "glance",
        teach: "Partial → full weight-bearing by days 6–8; stairs ~day 11; most walk with aids within about a week. Watch PE after hip/pelvic fracture.",
        options: [
          { t: "Partial to full weight-bearing by days 6–8 and stairs around day 11, watching for PE", ok: true, why: "Sets realistic goals and safety checks.", ref: "fracture-rehab chapter" },
          { t: "Bed rest for 3 weeks", ok: false, harm: 15, pit: "position", why: "Clots and deconditioning." },
          { t: "Stairs on day 1", ok: false, harm: 10, pit: "order", why: "Stairs on day 1 are too early." },
          { t: "Ignore sudden breathlessness", ok: false, harm: 20, why: "PE risk after hip fracture." }
        ] },
      { type: "choose", tag: "Stiffness", q: "Stiff elbow 6 weeks after a cast in an older woman.", sec: "scenarios",
        teach: "Active range-of-motion programme, physio. Watch stiffness (knee, elbow, shoulder in older people).",
        options: [
          { t: "Active range-of-motion programme with physiotherapy", ok: true, why: "Restores movement before stiffness becomes permanent.", ref: "fracture-rehab chapter" },
          { t: "Another cast", ok: false, harm: 15, pit: "position", why: "Another cast worsens stiffness." },
          { t: "Wait — it will loosen", ok: false, harm: 10, pit: "position", why: "Stiffness persists in older people." },
          { t: "Forceful manipulation in clinic", ok: false, harm: 15, why: "Risks injury; graded exercise first." }
        ] },
      { type: "choose", tag: "Home", q: "Going home to floor seating and steep stairs.", sec: "glance",
        teach: "Teach stair technique, raised seating and toilet aids before discharge; avoid deep hip flexion early; high firm chair with arms (low soft chairs: hard to stand, hip strain).",
        options: [
          { t: "Teach stair technique, provide a raised firm chair with arms and toilet aids, and avoid deep hip flexion early", ok: true, why: "Prevents falls and dislocation at home.", ref: "fracture-rehab chapter" },
          { t: "Sit on the floor as usual", ok: false, harm: 15, pit: "position", why: "Deep flexion risks dislocation." },
          { t: "Low soft chairs", ok: false, harm: 10, pit: "position", why: "Hard to stand; hip strain." },
          { t: "No stair teaching", ok: false, harm: 15, pit: "position", why: "Untaught stairs lead to falls at home." }
        ] }
    ],
    debrief: `<ul><li><b>Write the weight-bearing order</b> on every referral.</li>
      <li>Day 1: straight-leg isometrics, <b>no pillow under the knee</b>, analgesia before sessions.</li>
      <li>Hip replacement: full weight-bearing by days 6–8, stairs ~day 11; watch PE.</li>
      <li>Stiff elbow → active ROM physio; home: stairs, raised firm chair, toilet aids, no deep flexion.</li></ul>`
  });
})();
