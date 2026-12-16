/* Clinical Quest cases, set 22 (17 Dec 2026): Intern-band (band 2, diff 2) set 2 —
   syncope, hyperemesis gravidarum, post-operative delirium, acute hepatitis E outbreak, adult cholera.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Syncope ===================== */
  add({
    id: "syncope-assembly", chapter: "syncope-adult", chapterTitle: "Syncope (Fainting)",
    title: "Down at morning assembly", teaser: "A student faints in a hot assembly. Most faints are harmless — the intern must find the one that is not.", specialty: "Medicine", hue: 210, level: 2, diff: 2, band: 2,
    badge: "ECG for Every Faint", diagnosis: "Reflex (vasovagal) syncope",
    patient: "Woman, 19 years, college student", setting: "Thimphu ER",
    vitals: { BP: "112/70", Pulse: "76", SpO2: "99%" }, start: 65, target: 25,
    objectives: [
      { t: "Use the history and ECG to separate reflex from cardiac syncope", stages: [2, 3] },
      { t: "Manage reflex syncope with education and manoeuvres", stages: [4, 5] },
      { t: "Recognise high-risk and orthostatic syncope", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "no-ecg", t: "Discharging a faint without an ECG." },
      { id: "miss-cardiac", t: "Calling exertional syncope or syncope lying down 'vasovagal'." },
      { id: "seizure-label", t: "Labelling a faint with a few jerks as epilepsy." }
    ],
    intro: "<p>A 19-year-old student <b>fainted while standing in a hot assembly</b>. Friends say she went pale, slid down, had a few jerks and woke within <b>30 seconds</b>.</p>",
    stages: [
      { type: "history", q: "Take the history — the most important test.", items: [
        { t: "What happened just before?", a: "<b>Standing 40 minutes in the sun; felt warm, sweaty, nauseous, vision greyed.</b>", k: "key", why: "Trigger and prodrome point to reflex syncope.", sec: "overview" },
        { t: "During exercise or lying down? Palpitations first?", a: "<b>No.</b>", k: "key", why: "Exertional, supine or palpitation-led syncope suggests a cardiac cause.", sec: "glance" },
        { t: "Recovery: confused afterwards? Tongue bitten on the side?", a: "<b>Clear-headed in a minute; no tongue bite.</b>", k: "key", why: "Prolonged confusion and lateral tongue biting suggest a seizure.", sec: "ddx" },
        { t: "Family history of sudden death under 40, heart disease?", a: "None.", k: "key", why: "Inherited arrhythmias carry sudden-death risk.", sec: "glance" },
        { t: "Breakfast, periods, pregnancy possible?", a: "Skipped breakfast; LMP 2 weeks ago.", k: "ok", why: "Hypoglycaemia and pregnancy (ectopic) are checked.", sec: "invest" },
        { t: "Her exam timetable", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "12-lead ECG", tier: 1, tat: 5, a: "<b>Sinus rhythm 76, normal intervals.</b>", k: "key", why: "Every patient with syncope needs an ECG.", sec: "invest" },
        { t: "Lying and standing BP", tier: 1, tat: 5, a: "112/70 lying; 108/70 at 3 minutes standing.", k: "key", why: "A drop of 20 systolic/10 diastolic or to under 90 within 3 minutes means orthostatic hypotension.", sec: "presentation" },
        { t: "Glucose", tier: 1, tat: 2, a: "5.4 mmol/L.", k: "ok", why: "Excludes hypoglycaemia.", sec: "invest" },
        { t: "Pregnancy test, Hb", tier: 1, tat: 10, a: "Negative; Hb 12.8.", k: "ok", why: "Pregnancy and anaemia are causes to exclude.", sec: "invest" },
        { t: "CT head", tier: 3, tat: 60, a: "—", k: "low", why: "Not needed for a simple faint without head injury or focal signs." }
      ] },
      { type: "choose", tag: "Type", q: "Standing in heat, prodrome, quick full recovery, normal ECG. What type of syncope?", sec: "overview",
        teach: "Reflex (vasovagal) syncope: triggered by standing, heat, pain, blood; prodrome; quick recovery. Brief jerks are common in any faint and do not mean epilepsy.",
        options: [
          { t: "Reflex (vasovagal) syncope", ok: true, why: "Classic trigger, prodrome and rapid recovery with a normal ECG.", ref: "ESC 2018" },
          { t: "Epileptic seizure because of the jerks", ok: false, harm: 10, pit: "seizure-label", why: "Brief jerks occur with cerebral hypoperfusion; no lateral tongue bite or prolonged confusion." },
          { t: "Cardiac syncope", ok: false, why: "No exertion, palpitations, heart disease or ECG abnormality." },
          { t: "Psychogenic attack", ok: false, why: "She went pale with a prodrome and recovered quickly." }
        ] },
      { type: "choose", tag: "Why?", q: "What causes the loss of consciousness?", sec: "patho",
        teach: "Syncope = brief loss of consciousness and tone from global cerebral hypoperfusion (vasodilation, bradycardia or low output), with spontaneous recovery.",
        options: [
          { t: "Vasodilation and slowing of the heart briefly reduce blood flow to the whole brain", ok: true, why: "Global cerebral hypoperfusion is the definition.", ref: "ESC 2018" },
          { t: "A small stroke", ok: false, why: "Stroke causes focal deficits, not brief global loss of consciousness." },
          { t: "Low oxygen in the air", ok: false, why: "SpO₂ is normal; it is a blood-pressure event." },
          { t: "Abnormal brain electrical activity", ok: false, why: "That describes a seizure." }
        ] },
      { type: "choose", tag: "Advice", multi: true, q: "What advice helps reflex syncope? Select all.", sec: "manage",
        teach: "Education, avoid triggers, fluids 2–3 L and salt (if no hypertension), lie down at the first warning, counter-pressure manoeuvres (leg crossing, hand gripping). Usually no medicines.",
        options: [
          { t: "Drink 2–3 L a day and add salt", ok: true, why: "Fluid and salt expand blood volume.", ref: "ESC 2018" },
          { t: "Lie down or sit with legs up at the first warning", ok: true, why: "Restores brain blood flow before she falls." },
          { t: "Leg crossing and hand gripping when the prodrome starts", ok: true, why: "Counter-pressure manoeuvres raise BP." },
          { t: "Start a beta-blocker", ok: false, harm: 10, why: "No medicine is needed for reflex syncope." }
        ] },
      { type: "choose", tag: "Discharge", q: "Can she go home?", sec: "manage",
        teach: "Low risk (typical reflex history, normal ECG, normal exam): reassure and educate, home.",
        options: [
          { t: "Yes: low-risk reflex syncope with a normal ECG — reassure and educate", ok: true, why: "There are no high-risk features at all.", ref: "ESC 2018" },
          { t: "Admit for 3 days of monitoring", ok: false, harm: 5, why: "Low-risk reflex syncope does not need admission." },
          { t: "Start antiepileptic drugs", ok: false, harm: 15, pit: "seizure-label", why: "This was a faint, not a seizure." },
          { t: "Home without an ECG would have been fine", ok: false, harm: 10, pit: "no-ecg", why: "Every syncope patient needs an ECG." }
        ] },
      { type: "choose", tag: "High risk", scene: "<p><b>A 22-year-old footballer</b> collapsed while sprinting with no warning; his uncle died suddenly at 30. A soft systolic murmur is heard.</p>", q: "What now?", sec: "glance",
        teach: "High-risk features: exertional syncope, syncope lying down, palpitations, heart disease, family history of sudden death, abnormal ECG. Admit, monitor, echo and arrhythmia work-up; no sport until cleared.",
        options: [
          { t: "High-risk cardiac syncope: admit, cardiac monitor, ECG, echo; no sport until cleared", ok: true, why: "Exertional syncope with a murmur and family sudden death suggests structural or arrhythmic disease.", ref: "ESC 2018" },
          { t: "Vasovagal: fluids and salt", ok: false, harm: 25, pit: "miss-cardiac", why: "Exertional syncope is never assumed vasovagal." },
          { t: "Let him return to football tomorrow", ok: false, harm: 30, pit: "miss-cardiac", why: "He is at risk of sudden cardiac death." },
          { t: "Outpatient review in 3 months", ok: false, harm: 20, pit: "miss-cardiac", why: "High-risk syncope needs inpatient assessment." }
        ] },
      { type: "choose", tag: "Orthostatic", scene: "<p><b>A 74-year-old</b> on amlodipine, furosemide and tamsulosin faints when getting up at night. BP 138/80 lying, 104/66 at 3 minutes standing.</p>", q: "What is it and what helps?", sec: "manage",
        teach: "Orthostatic syncope: a fall of 20 systolic/10 diastolic within 3 minutes of standing. Review drugs (antihypertensives, diuretics, alpha-blockers), hydration, slow standing, compression stockings.",
        options: [
          { t: "Orthostatic hypotension: review and reduce the culprit drugs, hydrate, stand slowly, consider stockings", ok: true, why: "A 34 mmHg drop on several BP-lowering drugs.", ref: "ESC 2018" },
          { t: "Add another BP drug", ok: false, harm: 15, why: "This would worsen the postural drop." },
          { t: "Reflex syncope: salt and reassure only", ok: false, harm: 5, why: "The drugs are the treatable cause." },
          { t: "Start a sleeping tablet", ok: false, harm: 15, why: "Sedatives increase falls in older people." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p><b>A 30-year-old</b> was found jerking for 2 minutes, bit the side of her tongue and was confused for 40 minutes.</p>", q: "What is most likely?", sec: "ddx",
        teach: "Seizure clues: lateral tongue bite, prolonged confusion, head turning. Syncope: brief, rapid clear recovery.",
        options: [
          { t: "Seizure rather than syncope", ok: true, why: "Lateral tongue bite and prolonged confusion.", ref: "ESC 2018" },
          { t: "Vasovagal faint", ok: false, why: "Faints recover within a minute or two without long confusion." },
          { t: "Orthostatic hypotension", ok: false, why: "Does not explain tongue biting and prolonged confusion." },
          { t: "Hyperventilation", ok: false, why: "Does not cause a bitten tongue and 40 minutes of confusion." }
        ] }
    ],
    debrief: `<ul><li><b>History + ECG</b> separate reflex from cardiac syncope; ECG for everyone.</li>
      <li><b>Reflex:</b> trigger, prodrome, quick recovery → fluids 2–3 L, salt, lie down early, counter-pressure manoeuvres.</li>
      <li><b>High risk:</b> exertion, lying down, palpitations, heart disease, family sudden death, abnormal ECG → admit.</li>
      <li><b>Orthostatic:</b> drop 20/10 within 3 min → review drugs, hydrate, stand slowly.</li>
      <li><b>Seizure clues:</b> lateral tongue bite, prolonged confusion.</li></ul>`
  });

  /* ===================== 2. Hyperemesis gravidarum ===================== */
  add({
    id: "hyperemesis-mongar", chapter: "hyperemesis-preg", chapterTitle: "Hyperemesis Gravidarum & Nausea/Vomiting of Pregnancy",
    title: "Nothing stays down", teaser: "Nine weeks pregnant, vomiting eight times a day, 4 kg lighter. Which drip — and which vitamin before it?", specialty: "Obstetrics", hue: 320, level: 2, diff: 2, band: 2,
    badge: "Thiamine First", diagnosis: "Hyperemesis gravidarum (PUQE 14)",
    patient: "Woman, 26 years, 9 weeks pregnant", setting: "Mongar regional referral hospital",
    vitals: { Pulse: "110", BP: "104/66", Weight: "-4 kg" }, start: 65, target: 75,
    objectives: [
      { t: "Recognise hyperemesis gravidarum and check for causes", stages: [2, 3] },
      { t: "Give the right fluid with potassium, not dextrose alone", stages: [4] },
      { t: "Give stepwise antiemetics, thiamine and VTE prophylaxis", stages: [5, 6] },
      { t: "Spot Wernicke encephalopathy", stages: [7] }
    ],
    pitfalls: [
      { id: "dextrose", t: "Dextrose alone: risks Wernicke and hyponatraemia." },
      { id: "no-thiamine", t: "Forgetting thiamine in prolonged vomiting." },
      { id: "metoclopramide-long", t: "Metoclopramide beyond 5 days or at excess doses." }
    ],
    intro: "<p>A 26-year-old at <b>9 weeks</b> vomits <b>8 times a day</b>, cannot keep fluids down and has lost <b>4 kg</b>. Pulse 110.</p>",
    stages: [
      { type: "history", q: "Ask focused questions.", items: [
        { t: "Fever, dysuria, loin pain, abdominal pain, diarrhoea?", a: "<b>None.</b>", k: "key", why: "These point to other causes such as pyelonephritis or gastroenteritis.", sec: "presentation" },
        { t: "Previous hyperemesis, twins in the family?", a: "Her mother had twins.", k: "key", why: "Multiple or molar pregnancy raises hCG and risk.", sec: "overview" },
        { t: "Confusion, double vision, unsteadiness?", a: "None.", k: "key", why: "Signs of Wernicke encephalopathy.", sec: "presentation" },
        { t: "Mood, support at home?", a: "Tearful, worried about her job.", k: "ok", why: "HG causes significant distress; mental health support matters.", sec: "manage" },
        { t: "Iron tablets?", a: "Yes, started last week.", k: "ok", why: "Iron worsens nausea; stop temporarily.", sec: "manage" },
        { t: "Baby name ideas", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "Urine ketones and dipstick", tier: 1, tat: 3, a: "<b>Ketones 3+, nitrite negative.</b>", k: "key", why: "Ketonuria defines dehydration in HG; nitrite screens for UTI.", sec: "invest" },
        { t: "U&E", tier: 2, tat: 60, a: "<b>Na 131, K 3.1 mmol/L.</b>", k: "key", why: "Hyponatraemia and hypokalaemia guide fluid and potassium.", sec: "invest" },
        { t: "Ultrasound", tier: 2, tat: 30, a: "<b>Single live intrauterine pregnancy, 9 weeks.</b>", k: "key", why: "Excludes twins and molar pregnancy.", sec: "invest" },
        { t: "TSH, LFT, glucose, FBC", tier: 2, tat: 60, a: "TSH mildly low (common in HG); LFT normal.", k: "ok", why: "Transient biochemical hyperthyroidism is common in HG.", sec: "invest" },
        { t: "CT abdomen", tier: 3, tat: 120, a: "—", k: "low", why: "Radiation and not indicated." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Severe vomiting, cannot keep fluids, 4 kg loss, ketones 3+, Na 131, K 3.1. What is it?", sec: "glance",
        teach: "Hyperemesis gravidarum: severe vomiting, unable to keep fluids, 5%+ weight loss, ketonuria, dehydration or electrolyte problems. NVP affects up to 80%, HG 1–3%; peaks 9–13 weeks.",
        options: [
          { t: "Hyperemesis gravidarum", ok: true, why: "Meets the definition with dehydration and electrolyte disturbance.", ref: "RCOG 2024" },
          { t: "Normal morning sickness: reassure", ok: false, harm: 15, why: "She is dehydrated with electrolyte problems." },
          { t: "Thyrotoxicosis needing carbimazole", ok: false, harm: 10, why: "Mildly low TSH is common in HG and usually transient." },
          { t: "Gastroenteritis", ok: false, why: "There is no diarrhoea or fever." }
        ] },
      { type: "choose", tag: "Fluid", q: "Which IV fluid?", sec: "manage", heal: 15,
        teach: "IV 0.9% saline or Hartmann's with KCl per U&E — not dextrose alone (dextrose can precipitate Wernicke and worsen hyponatraemia).",
        options: [
          { t: "0.9% saline with KCl, guided by U&E", ok: true, why: "Corrects volume, sodium and potassium.", ref: "RCOG 2024" },
          { t: "5% dextrose alone", ok: false, harm: 20, pit: "dextrose", why: "Glucose without thiamine risks Wernicke and worsens hyponatraemia." },
          { t: "No fluids: antiemetics alone", ok: false, harm: 15, why: "She is dehydrated with ketonuria." },
          { t: "KCl as a rapid IV bolus", ok: false, harm: 30, why: "Potassium is always diluted in the fluid, never given as a bolus." }
        ] },
      { type: "choose", tag: "Antiemetics", q: "Which antiemetic plan?", sec: "drugs", heal: 10,
        teach: "Promethazine 25 mg 8-hourly first line; ondansetron 4–8 mg 8-hourly second line; metoclopramide 10 mg 8-hourly, maximum 5 days (dystonia). Combine if refractory.",
        options: [
          { t: "Promethazine 25 mg 8-hourly, adding ondansetron 4–8 mg 8-hourly if needed", ok: true, why: "Stepwise antiemetics per RCOG and the chapter.", ref: "RCOG 2024" },
          { t: "Metoclopramide 10 mg 8-hourly for 6 weeks", ok: false, harm: 10, pit: "metoclopramide-long", why: "Maximum 5 days because of dystonia." },
          { t: "Promethazine 250 mg 8-hourly", ok: false, harm: 25, why: "Tenfold the 25 mg promethazine dose." },
          { t: "No antiemetics in pregnancy", ok: false, harm: 15, why: "Untreated HG harms mother and baby." }
        ] },
      { type: "choose", tag: "Protect", multi: true, q: "What else does she need while admitted? Select all.", sec: "manage",
        teach: "Thiamine 100 mg daily to prevent Wernicke; enoxaparin 40 mg daily while admitted (VTE risk); stop iron temporarily; famotidine for reflux; mental health support.",
        options: [
          { t: "Thiamine 100 mg daily", ok: true, why: "Prevents Wernicke encephalopathy in prolonged vomiting.", ref: "RCOG 2024" },
          { t: "Enoxaparin 40 mg daily while admitted", ok: true, why: "Dehydration and pregnancy increase VTE risk." },
          { t: "Stop iron tablets for now", ok: true, why: "Oral iron worsens nausea; pause it." },
          { t: "Discuss termination as the first treatment", ok: false, harm: 15, why: "Termination is only the woman's choice after full treatment." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does HG happen and what does it cause?", sec: "patho",
        teach: "High hCG and GDF15 sensitivity → persistent vomiting → dehydration, hypokalaemia, hyponatraemia, thiamine deficiency, weight loss.",
        options: [
          { t: "High hCG and GDF15 sensitivity cause persistent vomiting, leading to dehydration, low potassium and sodium, and thiamine deficiency", ok: true, why: "Explains the biochemistry and the risk of Wernicke.", ref: "Chapter pathophysiology" },
          { t: "It is psychological", ok: false, harm: 5, why: "HG has a hormonal basis; dismissing it harms care." },
          { t: "Infection of the stomach", ok: false, why: "No infection is involved." },
          { t: "Low blood sugar", ok: false, why: "Hypoglycaemia is not the cause." }
        ] },
      { type: "choose", tag: "Wernicke", scene: "<p><b>Another woman</b> after 3 weeks of vomiting is confused, unsteady, with nystagmus and double vision.</p>", q: "What first?", sec: "complications",
        teach: "Wernicke encephalopathy: confusion, ataxia, eye signs. High-dose IV thiamine before any glucose.",
        options: [
          { t: "High-dose IV thiamine before any glucose, then fluids", ok: true, why: "Glucose first can worsen Wernicke.", ref: "RCOG 2024; chapter algorithm" },
          { t: "Dextrose drip first", ok: false, harm: 30, pit: "dextrose", why: "Glucose without thiamine can make Wernicke permanent." },
          { t: "Haloperidol for confusion", ok: false, harm: 20, pit: "no-thiamine", why: "Sedation hides a treatable deficiency." },
          { t: "CT head and wait", ok: false, harm: 20, pit: "no-thiamine", why: "Thiamine must not wait for imaging." }
        ] }
    ],
    debrief: `<ul><li><b>HG:</b> severe vomiting, cannot keep fluids, 5%+ weight loss, ketonuria, electrolyte problems.</li>
      <li><b>Fluids:</b> 0.9% saline/Hartmann's + KCl per U&E — <b>not dextrose alone</b>.</li>
      <li><b>Antiemetics:</b> promethazine 25 mg 8-hourly → ondansetron 4–8 mg; metoclopramide max 5 days.</li>
      <li><b>Thiamine 100 mg</b>, enoxaparin 40 mg while admitted, stop iron; ultrasound for twins/mole.</li>
      <li><b>Wernicke:</b> IV thiamine before glucose.</li></ul>`
  });

  /* ===================== 3. Post-operative delirium ===================== */
  add({
    id: "delirium-hip", chapter: "delirium-adult", chapterTitle: "Delirium — Acute Confusion in Adults",
    title: "Not herself since the operation", teaser: "An 82-year-old pulls out her cannula at night two days after hip surgery. Sedate her — or find out why?", specialty: "Medicine", hue: 270, level: 2, diff: 2, band: 2,
    badge: "Cause Before Sedation", diagnosis: "Post-operative delirium (opioids, catheter, constipation, hyponatraemia)",
    patient: "Woman, 82 years, mild dementia", setting: "JDWNRH orthopaedic ward, night call",
    vitals: { Temp: "37.2 °C", Pulse: "92", SpO2: "95%", BP: "124/70" }, start: 65, target: 75,
    objectives: [
      { t: "Recognise delirium with the 4AT", stages: [2] },
      { t: "Find and fix the causes", stages: [3, 4] },
      { t: "Use supportive care before drugs, and haloperidol correctly", stages: [5, 6] },
      { t: "Handle alcohol withdrawal and hypoactive delirium", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "sedate-first", t: "Sedating before looking for the cause." },
      { id: "restraint", t: "Restraint without consent, training and documentation." },
      { id: "haloperidol-misuse", t: "Haloperidol in Parkinson disease, alcohol withdrawal or at high dose in the elderly." },
      { id: "miss-hypoactive", t: "Calling quiet delirium depression or tiredness." }
    ],
    intro: "<p>An 82-year-old with mild dementia, <b>2 days after hip-fracture surgery</b>, is drowsy by day, refuses food, and tonight <b>pulled out her cannula</b>. Her daughter says she is 'not herself since yesterday'.</p>",
    stages: [
      { type: "history", q: "Look for causes.", items: [
        { t: "Medicines charted: new, as-needed, stopped?", a: "<b>Morphine as needed, given 5 times today.</b>", k: "key", why: "Opioids are a leading drug cause of delirium.", sec: "invest" },
        { t: "Bowels and bladder", a: "<b>No stool for 4 days; urinary catheter in.</b>", k: "key", why: "Constipation, retention and catheters precipitate delirium.", sec: "invest" },
        { t: "Collateral from her daughter: baseline?", a: "<b>At home she was oriented and chatty.</b>", k: "key", why: "An acute change from baseline is the key clue.", sec: "presentation" },
        { t: "Alcohol, sleeping pills at home?", a: "None.", k: "key", why: "Withdrawal needs different treatment.", sec: "manage" },
        { t: "Glasses and hearing aid?", a: "Left at home.", k: "ok", why: "Sensory impairment worsens delirium.", sec: "manage" },
        { t: "Her favourite TV show", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Assess and test.", items: [
        { t: "4AT score", tier: 1, tat: 3, a: "<b>8 (drowsy, wrong year, cannot do months backwards, acute change).</b>", k: "key", why: "4AT of 4 or more suggests delirium.", sec: "staging" },
        { t: "Glucose, sodium, calcium, creatinine, FBC", tier: 2, tat: 60, a: "<b>Na 128</b>; glucose normal; Hb 10.4.", k: "key", why: "Metabolic causes are common and treatable.", sec: "invest" },
        { t: "SpO₂ and chest examination", tier: 1, tat: 3, a: "95%, chest clear.", k: "ok", why: "Hypoxia and pneumonia are common causes.", sec: "invest" },
        { t: "Rectal examination and bladder scan", tier: 1, tat: 5, a: "Hard stool in the rectum.", k: "ok", why: "Constipation is a reversible cause.", sec: "invest" },
        { t: "Urine dipstick alone to diagnose UTI", tier: 1, tat: 3, a: "Leucocytes + (catheter).", k: "low", why: "Interpret carefully: catheter urine is often positive without infection." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Acute change, fluctuating, inattentive, drowsy by day and agitated at night; 4AT 8. What is it?", sec: "presentation",
        teach: "Delirium: acute, fluctuating disturbance of attention and awareness caused by illness, drugs or withdrawal. Inattention is the core feature; collateral history is key. If unsure between delirium and dementia, treat as delirium.",
        options: [
          { t: "Delirium (mixed type) on a background of mild dementia", ok: true, why: "Acute onset, inattention, fluctuation; 4AT 8.", ref: "NICE CG103; 4AT" },
          { t: "Worsening dementia: nothing to do", ok: false, harm: 15, why: "Dementia is gradual; this is an acute change with causes." },
          { t: "Depression", ok: false, why: "Depression does not fluctuate with inattention like this." },
          { t: "New psychosis", ok: false, why: "Psychosis has clear consciousness and subacute onset in younger people." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Which causes do you fix tonight? Select all.", sec: "manage", heal: 15,
        teach: "Stop or reduce culprit drugs; treat infection, dehydration, hypoxia, retention, constipation, pain; correct glucose and sodium; avoid catheters and unnecessary lines.",
        options: [
          { t: "Reduce morphine; use regular paracetamol for pain", ok: true, why: "Opioid excess is a cause; pain still needs control.", ref: "NICE CG103; Merck" },
          { t: "Treat constipation and remove the catheter if not needed", ok: true, why: "Both precipitate delirium." },
          { t: "Investigate and correct the low sodium", ok: true, why: "Na 128 contributes to confusion." },
          { t: "Start antibiotics for the positive catheter dipstick", ok: false, harm: 10, why: "Catheter dipsticks are unreliable; treat infection only with evidence." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is she vulnerable?", sec: "patho",
        teach: "A vulnerable brain (age, dementia) plus an acute insult → impaired cerebral oxidative metabolism, cholinergic deficiency, inflammatory cytokines → global failure of attention and arousal.",
        options: [
          { t: "An ageing brain with dementia has little reserve; surgery, drugs and illness tip it into failure of attention", ok: true, why: "Vulnerability plus precipitants.", ref: "Merck" },
          { t: "She is being difficult", ok: false, harm: 10, why: "Delirium is brain failure, not behaviour." },
          { t: "It is the anaesthetic gas still in her body", ok: false, why: "Multiple precipitants, not lingering gas." },
          { t: "Only infection causes delirium", ok: false, why: "Drugs, sodium, constipation, pain and others contribute." }
        ] },
      { type: "choose", tag: "Supportive", q: "What non-drug care?", sec: "manage",
        teach: "Familiar staff, avoid ward moves, clock and calendar, reorientation, family visits; quiet, well-lit room; glasses and hearing aids; hydration, nutrition, mobilise; sleep hygiene. Bhutan STG: keep a relative with the patient.",
        options: [
          { t: "Daughter at the bedside, glasses and hearing aid brought, clock and calendar, quiet lit room, mobilise, fluids and food", ok: true, why: "Supportive care is the core treatment.", ref: "NICE CG103; Bhutan STG Psychiatry" },
          { t: "Tie her hands to stop her pulling lines", ok: false, harm: 20, pit: "restraint", why: "Restraint only if unavoidable, with family consent, trained staff, release every 2 hours, documented." },
          { t: "Move her to a busy ward near the nurses' station tonight", ok: false, harm: 5, why: "Ward moves worsen delirium." },
          { t: "Night-time observations every hour to be safe", ok: false, harm: 5, why: "Protect sleep: avoid night-time obs and medication rounds where possible." }
        ] },
      { type: "choose", tag: "Agitation", scene: "<p>At 2 am she is trying to climb over the bed rails, at risk of falling despite her daughter's calming.</p>", q: "What now?", sec: "drugs",
        teach: "De-escalate verbally first. Then short-term haloperidol (usually ≤1 week), lowest dose, titrated cautiously in older people; avoid in Parkinson disease or Lewy body dementia. Antipsychotics do not treat the cause.",
        options: [
          { t: "Low-dose haloperidol for this risk, lowest dose, short-term, while the causes are treated", ok: true, why: "Used only for distress or risk after verbal de-escalation.", ref: "NICE CG103" },
          { t: "Haloperidol 15 mg IM at once", ok: false, harm: 20, pit: "haloperidol-misuse", why: "The STG adult range is for agitated adults; older people need the lowest dose." },
          { t: "Diazepam to make her sleep", ok: false, harm: 15, why: "Benzodiazepines worsen delirium except in alcohol or benzodiazepine withdrawal." },
          { t: "Regular haloperidol for a month", ok: false, harm: 15, pit: "haloperidol-misuse", why: "Usually no more than 1 week." }
        ] },
      { type: "choose", tag: "Withdrawal", scene: "<p><b>A 50-year-old</b> heavy drinker, 3 days after admission, is tremulous, sweating, seeing insects and agitated.</p>", q: "What is the drug of choice?", sec: "manage",
        teach: "Alcohol or benzodiazepine withdrawal delirium: benzodiazepines (lorazepam, diazepam) are the drugs of choice; give thiamine.",
        options: [
          { t: "Benzodiazepine (lorazepam or diazepam) plus thiamine", ok: true, why: "Treats withdrawal and prevents Wernicke.", ref: "Merck" },
          { t: "Haloperidol alone", ok: false, harm: 20, pit: "haloperidol-misuse", why: "Antipsychotics alone do not treat withdrawal and lower the seizure threshold." },
          { t: "Glucose drip without thiamine", ok: false, harm: 20, why: "Risks Wernicke encephalopathy." },
          { t: "Restrain and observe", ok: false, harm: 20, pit: "restraint", why: "Untreated withdrawal can be fatal." }
        ] },
      { type: "choose", tag: "Quiet", scene: "<p><b>A 78-year-old</b> with pneumonia has become quiet, sleepy and slow to answer; nurses say she is 'tired'.</p>", q: "What should you suspect?", sec: "overview",
        teach: "Hypoactive delirium: quiet, withdrawn, sleepy, slow — often mistaken for depression or tiredness. Screen with the 4AT.",
        options: [
          { t: "Hypoactive delirium: do a 4AT and look for causes", ok: true, why: "Hypoactive delirium is common and often missed.", ref: "NICE CG103" },
          { t: "She is just tired: let her sleep", ok: false, harm: 15, pit: "miss-hypoactive", why: "Missed delirium raises mortality." },
          { t: "Start an antidepressant", ok: false, harm: 10, pit: "miss-hypoactive", why: "Depression does not appear over hours with inattention." },
          { t: "Give a sleeping tablet tonight", ok: false, harm: 15, why: "Sedatives worsen delirium." }
        ] }
    ],
    debrief: `<ul><li><b>Delirium:</b> acute, fluctuating inattention; 4AT ≥4. Collateral history is key. Hypoactive is often missed.</li>
      <li><b>Find causes:</b> drugs (opioids), infection, dehydration, hypoxia, Na/glucose, retention, constipation, pain, withdrawal.</li>
      <li><b>Supportive care:</b> family, glasses/hearing aids, orientation, quiet lit room, mobilise, protect sleep.</li>
      <li><b>Haloperidol</b> only for distress/risk, lowest dose, ≤1 week; avoid in Parkinson/Lewy body.</li>
      <li><b>Alcohol withdrawal:</b> benzodiazepine + thiamine. Restraint only with consent, documented.</li></ul>`
  });

  /* ===================== 4. Acute hepatitis E outbreak ===================== */
  add({
    id: "hepatitis-spring-water", chapter: "hepatitis-adult", chapterTitle: "Viral Hepatitis — Adults",
    title: "Yellow eyes in the village", teaser: "A man and several neighbours are jaundiced after the spring water was contaminated. Who can rest at home — and who is in danger?", specialty: "Medicine", hue: 55, level: 2, diff: 2, band: 2,
    badge: "Watch the INR", diagnosis: "Acute hepatitis E (outbreak)",
    patient: "Man, 30 years, farmer", setting: "Samtse district hospital",
    vitals: { Temp: "37.4 °C", Pulse: "84", BP: "118/76" }, start: 65, target: 135,
    objectives: [
      { t: "Diagnose acute viral hepatitis and its type", stages: [2] },
      { t: "Manage at home safely, with the right paracetamol limit", stages: [3, 4] },
      { t: "Recognise acute liver failure and the danger in pregnancy", stages: [5, 6] },
      { t: "Handle public health and chronic hepatitis B", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "liver-toxic", t: "NSAIDs, alcohol, herbal remedies or full-dose paracetamol in acute hepatitis." },
      { id: "miss-alf", t: "Missing acute liver failure (confusion, INR ≥1.5)." },
      { id: "pregnant-hev", t: "Underestimating hepatitis E in pregnancy." },
      { id: "stop-tenofovir", t: "Stopping tenofovir in cirrhosis." }
    ],
    intro: "<p>A 30-year-old farmer has had a week of nausea, poor appetite and fever, and now <b>dark urine and yellow eyes</b>. Several neighbours are jaundiced after the <b>spring water was contaminated</b>.</p>",
    stages: [
      { type: "history", q: "Ask about danger signs and exposures.", items: [
        { t: "Confusion, drowsiness, bleeding, persistent vomiting?", a: "<b>None; drinking well.</b>", k: "key", why: "Danger signs of acute liver failure.", sec: "presentation" },
        { t: "Medicines: anti-TB drugs, herbal remedies, paracetamol overdose? Alcohol?", a: "<b>None; no alcohol.</b>", k: "key", why: "Drug-induced liver injury and alcohol are important differentials.", sec: "ddx" },
        { t: "Water source, neighbours ill?", a: "<b>Same spring; four neighbours jaundiced.</b>", k: "key", why: "Waterborne outbreak suggests hepatitis A or E.", sec: "overview" },
        { t: "Injections, transfusions, sexual risk, tattoos?", a: "None.", k: "ok", why: "Risk factors for hepatitis B and C.", sec: "overview" },
        { t: "Pregnant women in the household?", a: "<b>His wife is 30 weeks pregnant.</b>", k: "ok", why: "Hepatitis E can cause liver failure in the third trimester.", sec: "populations" },
        { t: "His crop this year", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "ALT, AST, bilirubin, ALP", tier: 2, tat: 60, a: "<b>ALT 1850; bilirubin 6.2 mg/dL; ALP mildly raised.</b>", k: "key", why: "Hepatocellular pattern: ALT much greater than ALP.", sec: "invest" },
        { t: "INR and glucose", tier: 2, tat: 60, a: "<b>INR 1.2; glucose normal.</b>", k: "key", why: "INR 1.5 or more means severe disease.", sec: "invest" },
        { t: "IgM anti-HEV, IgM anti-HAV, HBsAg, anti-HCV", tier: 2, tat: 120, a: "<b>IgM anti-HEV positive; others negative.</b>", k: "key", why: "Identifies the virus.", sec: "invest" },
        { t: "Ultrasound abdomen", tier: 2, tat: 30, a: "Tender liver, no duct dilatation.", k: "ok", why: "Excludes biliary obstruction.", sec: "invest" },
        { t: "Liver biopsy", tier: 3, tat: 1440, a: "—", k: "low", why: "Not needed for acute viral hepatitis." }
      ] },
      { type: "choose", tag: "Diagnose", q: "Prodrome, then jaundice; ALT 1850; INR 1.2; IgM anti-HEV positive; outbreak. What is it?", sec: "overview",
        teach: "Hepatitis A and E: faecal–oral, acute only, diagnosed by IgM antibodies; supportive care. Most recover in weeks. Hepatitis E is dangerous in pregnancy.",
        options: [
          { t: "Acute hepatitis E, part of a waterborne outbreak, without liver failure", ok: true, why: "IgM anti-HEV, outbreak, INR under 1.5, alert.", ref: "WHO; Bhutan STG 2024 §4.5" },
          { t: "Chronic hepatitis B", ok: false, why: "HBsAg is negative, so this is not hepatitis B." },
          { t: "Acute liver failure", ok: false, why: "He is alert with an INR of 1.2." },
          { t: "Gallstone obstruction", ok: false, why: "ALT far exceeds ALP and ducts are normal." }
        ] },
      { type: "choose", tag: "Home care", q: "How do you manage him?", sec: "manage",
        teach: "Most recover at home: rest, fluids, small frequent meals; no special diet. Review every few days with LFT and INR. Admit if any danger sign.",
        options: [
          { t: "Home: rest, fluids, small frequent meals, review with LFT and INR in 2–3 days; return at once with danger signs", ok: true, why: "Uncomplicated acute hepatitis recovers with supportive care.", ref: "Bhutan STG 2024 §4.5" },
          { t: "Admit and start antiviral tablets", ok: false, why: "No antiviral is needed for acute hepatitis E." },
          { t: "Strict fat-free diet and bed rest for 3 months", ok: false, why: "No special diet is needed; rest as needed." },
          { t: "Steroids to reduce the inflammation", ok: false, harm: 15, why: "Steroids are not used in acute viral hepatitis." }
        ] },
      { type: "choose", tag: "Drugs", q: "He asks for something for fever and aches. What is safe?", sec: "drugs",
        teach: "Paracetamol up to 2 g/day (3 g if well-nourished and not drinking). Avoid NSAIDs, alcohol, herbal and traditional remedies, and unnecessary drugs.",
        options: [
          { t: "Paracetamol up to 2 g a day; no NSAIDs, alcohol or herbal remedies", ok: true, why: "The reduced paracetamol limit protects the injured liver.", ref: "Bhutan STG 2024 §4.5" },
          { t: "Paracetamol 1 g four times daily (4 g)", ok: false, harm: 15, pit: "liver-toxic", why: "Above the 2 g limit for acute hepatitis." },
          { t: "Ibuprofen", ok: false, harm: 10, pit: "liver-toxic", why: "NSAIDs are avoided in liver disease." },
          { t: "Traditional herbal liver tonic", ok: false, harm: 15, pit: "liver-toxic", why: "Herbal remedies can cause liver injury." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p><b>A neighbour</b>, 45, is now drowsy and confused, bleeding from the gums, INR 2.1, glucose 3.0 mmol/L.</p>", vitals: { GCS: "13" }, q: "What now?", sec: "manage",
        teach: "Acute liver failure (confusion, bleeding, INR ≥1.5, low glucose): refer urgently to ICU. Meanwhile: 10% dextrose with frequent glucose checks, vitamin K 10 mg IV once, head up 30°, no sedatives, antibiotics at the first sign of infection, careful fluids. Lactulose is for encephalopathy in cirrhosis, not acute liver failure.",
        options: [
          { t: "Acute liver failure: 10% dextrose, vitamin K 10 mg IV, head up 30°, no sedatives; urgent referral to ICU", ok: true, why: "Encephalopathy and INR 2.1 mean liver failure.", ref: "Bhutan STG 2024 §4.5; Merck ALF 2025" },
          { t: "Home with paracetamol", ok: false, harm: 30, pit: "miss-alf", why: "Liver failure can kill within days." },
          { t: "Diazepam for the confusion", ok: false, harm: 25, pit: "miss-alf", why: "Sedatives worsen encephalopathy." },
          { t: "Vitamin K 100 mg IV", ok: false, harm: 15, why: "Tenfold the 10 mg vitamin K dose." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "His wife is 30 weeks pregnant. What do you do?", sec: "populations",
        teach: "Hepatitis E causes liver failure in pregnancy (third trimester), up to 20%. Warn and check pregnant women; any pregnant woman with jaundice is referred; obstetric ICU, avoid early induction.",
        options: [
          { t: "Warn her, check her now (LFT, INR), safe water; refer at once if jaundiced", ok: true, why: "Hepatitis E liver failure in late pregnancy is up to 20%.", ref: "Chapter; WHO" },
          { t: "No concern: hepatitis E is mild", ok: false, harm: 25, pit: "pregnant-hev", why: "It is dangerous in the third trimester." },
          { t: "Induce labour now to protect her", ok: false, harm: 20, pit: "pregnant-hev", why: "Early induction is avoided." },
          { t: "Give her hepatitis B vaccine instead", ok: false, harm: 10, pit: "pregnant-hev", why: "Hepatitis B vaccine does not protect against hepatitis E." }
        ] },
      { type: "choose", tag: "Public health", q: "What about the village?", sec: "manage",
        teach: "Hepatitis A and E: stay away from food handling, school or work until 7 days after jaundice; handwashing; notify clusters to the DHO.",
        options: [
          { t: "Notify the DHO, safe water and handwashing; jaundiced people off food handling until 7 days after jaundice", ok: true, why: "Controls a faecal–oral outbreak.", ref: "Bhutan STG 2024 §4.5" },
          { t: "Antibiotics for the whole village", ok: false, harm: 10, why: "Viruses do not respond to antibiotics." },
          { t: "Do nothing: it will pass", ok: false, harm: 10, why: "Clusters must be notified and the water made safe." },
          { t: "Isolate patients in hospital for a month", ok: false, why: "Not needed; hygiene and safe water stop spread." }
        ] },
      { type: "choose", tag: "Chronic B", scene: "<p><b>A 50-year-old</b> with chronic hepatitis B and cirrhosis on tenofovir says he feels well and wants to stop the tablets.</p>", q: "What do you advise?", sec: "manage",
        teach: "Tenofovir 300 mg once daily, usually lifelong; creatinine and phosphate yearly. Never stop in cirrhosis — risk of a fatal flare. Ultrasound every 6 months for liver cancer.",
        options: [
          { t: "Do not stop: continue tenofovir lifelong, yearly kidney tests, 6-monthly ultrasound", ok: true, why: "Stopping in cirrhosis can cause a fatal flare.", ref: "WHO 2024" },
          { t: "Stop now that he feels well", ok: false, harm: 25, pit: "stop-tenofovir", why: "Hepatitis B flares can be fatal in cirrhosis." },
          { t: "Take it only when he feels unwell", ok: false, harm: 20, pit: "stop-tenofovir", why: "Intermittent use causes flares and resistance." },
          { t: "Switch to a 12-week cure course", ok: false, harm: 10, why: "That is for hepatitis C; hepatitis B is suppressed, not cured." }
        ] }
    ],
    debrief: `<ul><li><b>A and E:</b> faecal–oral, acute; IgM antibodies; supportive care at home.</li>
      <li><b>Paracetamol up to 2 g/day;</b> no NSAIDs, alcohol or herbal remedies.</li>
      <li><b>Acute liver failure:</b> confusion, bleeding, INR ≥1.5, low glucose → dextrose, vitamin K 10 mg, head up, no sedatives, early ICU (no lactulose in ALF).</li>
      <li><b>Hepatitis E in pregnancy</b> (3rd trimester) is dangerous — warn and check.</li>
      <li><b>Chronic B:</b> tenofovir 300 mg lifelong; never stop in cirrhosis. Notify outbreaks.</li></ul>`
  });

  /* ===================== 5. Adult cholera ===================== */
  add({
    id: "cholera-rice-water", chapter: "cholera", chapterTitle: "Cholera",
    title: "Rice-water stools", teaser: "Sudden painless watery diarrhoea, collapse, no pulse at the wrist. Water and salt — fast — will save her.", specialty: "Infectious disease", hue: 190, level: 2, diff: 2, band: 2,
    badge: "Rehydration Saves", diagnosis: "Cholera with severe dehydration",
    patient: "Woman, 35 years, 50 kg", setting: "Phuentsholing hospital ER",
    vitals: { BP: "70/40", Pulse: "130 (weak)", RR: "28", Temp: "36.4 °C" }, start: 60, target: 20,
    objectives: [
      { t: "Recognise cholera with severe dehydration", stages: [2] },
      { t: "Rehydrate rapidly with Ringer's lactate at the right volume and speed", stages: [3, 4] },
      { t: "Switch to ORS, replace losses and add potassium", stages: [5] },
      { t: "Give the right single-dose antibiotic and public health measures", stages: [6, 7, 8] }
    ],
    pitfalls: [
      { id: "slow-fluids", t: "Slow maintenance fluids in severe dehydration." },
      { id: "vasopressor", t: "Plasma expanders or vasopressors instead of water and salt." },
      { id: "prophylaxis", t: "Antibiotic prophylaxis for contacts." },
      { id: "dose-error", t: "Volume or antibiotic dose errors." }
    ],
    intro: "<p>A 35-year-old woman (50 kg) has had <b>sudden, painless, profuse watery diarrhoea</b> since last night with vomiting. She is now drowsy with a weak, fast pulse. Others in her area are ill.</p>",
    stages: [
      { type: "history", q: "Ask quickly while lines go in.", items: [
        { t: "Describe the stool: blood, faecal matter?", a: "<b>Pale, watery, like rice water; no blood.</b>", k: "key", why: "'Rice-water' stool is typical of cholera.", sec: "presentation" },
        { t: "Pain, fever?", a: "<b>Painless; no fever.</b>", k: "key", why: "Fever and blood suggest Shigella or Salmonella instead.", sec: "ddx" },
        { t: "Urine output, cramps, thirst?", a: "No urine since morning; leg cramps.", k: "key", why: "Signs of severe dehydration and low potassium.", sec: "presentation" },
        { t: "Water source, others ill?", a: "Shared water tank; neighbours with diarrhoea.", k: "ok", why: "Outbreak clue; notification needed.", sec: "manage" },
        { t: "Pregnant?", a: "No.", k: "ok", why: "Doxycycline single dose is used even in pregnancy for cholera.", sec: "drugs" },
        { t: "Her favourite food", a: "—", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mental state, pulse, skin pinch, eyes", a: "<b>Drowsy, radial pulse barely felt, skin pinch goes back very slowly, sunken eyes.</b>", k: "key", why: "Severe dehydration: Plan C.", sec: "presentation" },
        { t: "Ability to drink", a: "Drinks poorly.", k: "key", why: "Cannot rely on ORS alone yet.", sec: "manage" },
        { t: "Abdomen", a: "Soft, non-tender.", k: "ok", why: "Painless diarrhoea fits cholera.", sec: "presentation" },
        { t: "Stool culture and RDT", a: "Sent; RDT positive.", k: "ok", why: "RDT detects outbreaks early; confirm by culture.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Sudden painless rice-water diarrhoea, shock, outbreak. What is it?", sec: "glance",
        teach: "Cholera: toxin-mediated massive secretion of water and salt; adults can lose over 1 L an hour. Untreated severe cholera kills over half; with rehydration about 1% die. Rehydration — not the antibiotic — saves the life.",
        options: [
          { t: "Cholera with severe dehydration and hypovolaemic shock", ok: true, why: "Classic stool, painless onset, shock and an outbreak.", ref: "WHO; Merck" },
          { t: "Shigella dysentery", ok: false, why: "There is no blood in the stool and no fever." },
          { t: "Food poisoning that will settle alone", ok: false, harm: 20, why: "She is in shock and can die within hours." },
          { t: "Septic shock from pneumonia", ok: false, why: "The cause is massive fluid loss in stool." }
        ] },
      { type: "choose", tag: "Plan C", q: "She weighs 50 kg. How much Ringer's lactate, how fast?", sec: "manage", heal: 30,
        teach: "Severe dehydration: Ringer's lactate 100 mL/kg — 30 mL/kg in 30 minutes, then 70 mL/kg over 2½ hours (WHO Plan C for age 1 year and over). 50 kg: 1,500 mL in 30 minutes, then 3,500 mL over 2½ hours.",
        options: [
          { t: "5 litres: 1,500 mL in 30 minutes, then 3,500 mL over 2½ hours, reassessing as you go", ok: true, why: "100 mL/kg × 50 kg = 5 L by Plan C.", ref: "WHO Plan C; Bhutan IMNCI" },
          { t: "500 mL over 4 hours", ok: false, harm: 30, pit: "slow-fluids", why: "Far too little and too slow for severe dehydration." },
          { t: "50 litres", ok: false, harm: 25, pit: "dose-error", why: "Tenfold error: 100 mL/kg × 50 kg is 5 L." },
          { t: "Maintenance fluid at 100 mL/hour", ok: false, harm: 30, pit: "slow-fluids", why: "She is losing over 1 L an hour." }
        ] },
      { type: "choose", tag: "Not this", q: "Her BP is still low after the first litre. A colleague suggests a vasopressor. What is right?", sec: "manage",
        teach: "Do not use plasma, plasma expanders or vasopressors instead of water and salt. Continue rapid Ringer's lactate; reassess pulse, skin turgor, urine.",
        options: [
          { t: "No vasopressor: keep giving Ringer's lactate rapidly and reassess", ok: true, why: "The deficit is water and salt; replace it.", ref: "Merck" },
          { t: "Start noradrenaline", ok: false, harm: 20, pit: "vasopressor", why: "Vasopressors do not replace lost volume." },
          { t: "Give albumin or a plasma expander", ok: false, harm: 15, pit: "vasopressor", why: "Not instead of crystalloid in cholera." },
          { t: "Stop fluids to avoid overload", ok: false, harm: 25, why: "She is still in deficit and shocked." }
        ] },
      { type: "choose", tag: "After shock", scene: "<p>After 3 hours she is alert, drinking, pulse strong, passing urine; stool continues.</p>", vitals: { BP: "108/70", Pulse: "96" }, q: "What next?", sec: "manage",
        teach: "Give ORS as soon as she can drink; replace ongoing losses stool-for-stool; add potassium 10–15 mmol/L to IV fluid if IV continues; check pulse, skin turgor and urine.",
        options: [
          { t: "ORS to match ongoing losses stool-for-stool, keep reassessing, potassium in any further IV fluid", ok: true, why: "Losses continue; ORS replaces water, salt and potassium.", ref: "Merck; WHO" },
          { t: "Stop all fluids now she is better", ok: false, harm: 20, why: "Ongoing stool losses will drop her back into shock." },
          { t: "Plain water only", ok: false, harm: 10, why: "She needs salt and potassium, not just water." },
          { t: "Loperamide to stop the diarrhoea", ok: false, harm: 15, why: "Antimotility drugs are not used; replace losses instead." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic?", sec: "drugs",
        teach: "Single dose by susceptibility: doxycycline 300 mg once (age 12 and over, including pregnancy); azithromycin 1 g or ciprofloxacin 1 g once if resistance. Child: doxycycline 2–4 mg/kg once.",
        options: [
          { t: "Doxycycline 300 mg once", ok: true, why: "Shortens diarrhoea and shedding; single dose.", ref: "Merck; NEML" },
          { t: "Doxycycline 3,000 mg once", ok: false, harm: 25, pit: "dose-error", why: "Tenfold the 300 mg doxycycline dose." },
          { t: "Antibiotic instead of fluids", ok: false, harm: 30, pit: "slow-fluids", why: "Rehydration saves the life; the antibiotic is an add-on." },
          { t: "Ciprofloxacin for 14 days", ok: false, harm: 5, why: "A single dose is enough in cholera." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does she lose so much fluid without fever or pain?", sec: "patho",
        teach: "Vibrio cholerae colonise the small bowel and release an enterotoxin that causes massive water and salt secretion without invading the wall → hypovolaemia, acidosis, low potassium.",
        options: [
          { t: "A toxin makes the small bowel secrete water and salt; the bacteria do not invade, so there is no fever or blood", ok: true, why: "Secretory, non-invasive diarrhoea.", ref: "Merck" },
          { t: "Bacteria destroy the bowel wall", ok: false, why: "That would cause blood and fever." },
          { t: "Her kidneys are failing first", ok: false, why: "Kidney failure follows prolonged hypovolaemia." },
          { t: "It is a virus", ok: false, why: "Cholera is bacterial (Vibrio cholerae)." }
        ] },
      { type: "choose", tag: "Contacts", q: "Her family ask for antibiotics to prevent cholera. What do you do?", sec: "manage",
        teach: "No antibiotic prophylaxis for contacts (WHO). Notify suspected cholera at once; WASH measures (safe water, sanitation, handwashing).",
        options: [
          { t: "No antibiotics for contacts: notify at once, safe water, sanitation, handwashing, return early if diarrhoea", ok: true, why: "WASH and early ORS prevent deaths; prophylaxis breeds resistance.", ref: "WHO; Merck" },
          { t: "Doxycycline for the whole family", ok: false, harm: 10, pit: "prophylaxis", why: "WHO advises against prophylaxis for contacts." },
          { t: "Antibiotics for the whole village", ok: false, harm: 15, pit: "prophylaxis", why: "Mass prophylaxis promotes resistance." },
          { t: "No need to notify", ok: false, harm: 15, why: "Cholera is notifiable immediately." }
        ] }
    ],
    debrief: `<ul><li><b>Cholera:</b> sudden painless rice-water stools; adults lose over 1 L/hour.</li>
      <li><b>Severe:</b> Ringer's lactate 100 mL/kg — 30 mL/kg in 30 min, then 70 mL/kg over 2½ h (50 kg = 5 L).</li>
      <li><b>No vasopressors or plasma expanders</b> instead of water and salt; ORS as soon as able; replace losses; potassium.</li>
      <li><b>Doxycycline 300 mg once</b> (azithromycin or ciprofloxacin 1 g if resistance); child zinc.</li>
      <li><b>No prophylaxis for contacts;</b> notify; WASH.</li></ul>`
  });
})();
