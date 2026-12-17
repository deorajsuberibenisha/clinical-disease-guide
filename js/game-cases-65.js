/* Clinical Quest cases, set 65 (17 Dec 2026, session f75a768b): District MO mental health and neurology cases (band 3) —
   opioid overdose and drug use, PTSD after a bus crash, anorexia nervosa with refeeding risk, dementia vs delirium, Parkinson's disease.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Opioid overdose ===================== */
  add({
    id: "opioid-overdose-phuentsholing", chapter: "substance-use-adult", chapterTitle: "Drug use disorders — adults",
    title: "Pinpoint pupils, six breaths a minute", teaser: "Friends drop a 20-year-old at the emergency door: unconscious, breathing 6 times a minute, pupils like pinheads. Naloxone works fast — and wears off faster than many opioids.", specialty: "Emergency", hue: 270, level: 3, diff: 3, band: 3,
    badge: "Breathe, Naloxone, Watch", diagnosis: "Opioid overdose (heroin); opioid use disorder",
    patient: "Man, 20", setting: "District hospital emergency, Phuentsholing",
    vitals: { RR: "6", SpO2: "78%", HR: "58", GCS: "6" }, start: 25, target: 145,
    objectives: [
      { t: "Recognise opioid toxidrome", stages: [3] },
      { t: "Ventilate and give naloxone correctly", stages: [4] },
      { t: "Link to treatment and avoid dangerous withdrawal", stages: [6] }
    ],
    pitfalls: [
      { id: "no-bvm", t: "Naloxone without ventilation." },
      { id: "dose-error", t: "Naloxone dose errors." },
      { id: "early-discharge", t: "Discharging too soon." }
    ],
    intro: "<p>A 20-year-old is dropped at the door <b>unconscious</b>, breathing <b>6 times a minute</b> with <b>pinpoint pupils</b>.</p>",
    stages: [
      { type: "history", q: "Ask friends.", items: [
        { t: "What he took", a: "<b>Injected heroin an hour ago; uses SP+ capsules too.</b>", k: "key", why: "Opioids — the commonest drugs after alcohol in Bhutan.", sec: "glance" },
        { t: "Other sedatives", a: "Possibly N10 tablets.", k: "ok", why: "Sedatives deepen respiratory depression.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pupils and breathing", a: "<b>Pinpoint; RR 6, shallow.</b>", k: "key", why: "Opioid toxidrome.", sec: "glance" },
        { t: "Injection marks", a: "Fresh mark in the left antecubital fossa.", k: "ok", why: "Supports heroin use.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>5.6 mmol/L.</b>", k: "key", why: "Exclude hypoglycaemia in coma.", sec: "manage" },
        { t: "Urine drug screen", tier: 2, tat: 60, a: "Don't wait for it.", k: "low", why: "Treat clinically.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Unconscious, RR 6, pinpoint pupils after heroin.", sec: "glance",
        teach: "Pinpoint pupils, slow breathing, drowsiness = opioid overdose → airway, oxygen, naloxone.",
        options: [
          { t: "Opioid overdose with respiratory depression", ok: true, why: "Classic toxidrome with heroin history.", ref: "Bhutan STG" },
          { t: "Alcohol intoxication — let him sleep", ok: false, harm: 35, why: "RR 6 and pinpoint pupils will kill." },
          { t: "Stroke", ok: false, harm: 20, why: "Pinpoint pupils with heroin = opioid." },
          { t: "Hypoglycaemia", ok: false, harm: 15, why: "His glucose is normal, so not that." }
        ] },
      { type: "choose", tag: "Act", q: "Now?", sec: "manage", heal: 20,
        teach: "Airway, bag-mask ventilation, oxygen; naloxone 0.4 mg IV (IM/SC if no IV), repeat every 2–3 minutes; if no response after 10 mg, question the diagnosis. Naloxone wears off before many opioids — observe and repeat.",
        options: [
          { t: "Bag-mask with oxygen; naloxone 0.4 mg IV, repeat every 2–3 minutes; observe for re-sedation", ok: true, why: "Oxygenate and reverse safely.", ref: "Bhutan STG; FDA label" },
          { t: "Naloxone 4 mg IV bolus as first dose, no ventilation", ok: false, harm: 25, pit: "dose-error", why: "Start 0.4 mg and ventilate first." },
          { t: "Naloxone only; skip ventilation", ok: false, harm: 25, pit: "no-bvm", why: "Oxygenate while naloxone works." },
          { t: "Flumazenil first", ok: false, harm: 20, why: "Opioid toxidrome — naloxone." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does he need hours of observation after waking?", sec: "manage",
        teach: "Naloxone wears off before many opioids — he may re-sedate. Observe and repeat; tramadol overdose may also cause seizures.",
        options: [
          { t: "Naloxone wears off before the opioid does", ok: true, why: "Re-sedation can follow as naloxone fades.", ref: "Chapter" },
          { t: "To give a lecture", ok: false, why: "The reason is re-sedation risk." },
          { t: "Naloxone is addictive", ok: false, why: "The real reason is re-sedation risk." },
          { t: "No need — discharge on waking", ok: false, harm: 25, pit: "early-discharge", why: "He may stop breathing again." }
        ] },
      { type: "choose", tag: "Next", q: "He wakes and wants help. His friend uses N10 daily and wants to stop at once.", sec: "manage",
        teach: "Brief intervention, family support, referral to JDWNRH Psychiatry / PEMA Centre; helpline 1098; OST with supervised buprenorphine (first dose only when withdrawal is clear). Opioid withdrawal is miserable but rarely dangerous; sedative (e.g. N10) withdrawal can cause seizures — don't stop abruptly; supervised taper.",
        options: [
          { t: "Refer him for OST and PEMA support; friend: no abrupt stop of N10 — supervised taper", ok: true, why: "Treatment saves lives; sedative withdrawal can seize.", ref: "Bhutan STG; OST programme" },
          { t: "Tell the friend to stop N10 today", ok: false, harm: 25, why: "Sedative withdrawal can cause seizures." },
          { t: "Discharge with a warning only", ok: false, harm: 20, pit: "early-discharge", why: "Offer treatment and referral." },
          { t: "Start buprenorphine while he's still sedated", ok: false, harm: 20, why: "First dose only when withdrawal is clear." }
        ] }
    ],
    debrief: `<ul><li><b>Pinpoint pupils + slow breathing</b> = opioid overdose.</li>
      <li><b>Bag-mask + oxygen;</b> naloxone 0.4 mg, repeat every 2–3 min.</li>
      <li><b>Observe</b> — naloxone wears off before many opioids.</li>
      <li><b>OST (buprenorphine), PEMA, 1098;</b> never stop sedatives abruptly.</li></ul>`
  });

  /* ===================== 2. PTSD ===================== */
  add({
    id: "ptsd-bus-driver", chapter: "ptsd-adult", chapterTitle: "Trauma, stress and PTSD — adults",
    title: "He won't drive anymore", teaser: "Four months after surviving a bus crash in which two passengers died, a driver shouts at his children, drinks most nights and refuses to drive. His wife brought him for 'his temper'.", specialty: "Psychiatry", hue: 220, level: 3, diff: 3, band: 3,
    badge: "Therapy, Not Debriefing", diagnosis: "Post-traumatic stress disorder",
    patient: "Man, 38, bus driver", setting: "District hospital OPD, Wangdue",
    vitals: { BP: "136/86", HR: "96", Sleep: "3–4 h", PHQ: "moderate" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise PTSD", stages: [3] },
      { t: "Offer trauma-focused therapy", stages: [4] },
      { t: "Respond correctly to a fresh disaster", stages: [6] }
    ],
    pitfalls: [
      { id: "debrief", t: "Group debriefing." },
      { id: "benzo", t: "Long-term benzodiazepines." },
      { id: "alcohol", t: "Ignoring the drinking." }
    ],
    intro: "<p>A 38-year-old driver survived a <b>bus accident</b> in which two passengers died. <b>Four months later</b> he shouts at the children, drinks most nights and will not drive.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Re-experiencing", a: "<b>Nightmares and flashbacks of the crash.</b>", k: "key", why: "Core PTSD cluster.", sec: "presentation" },
        { t: "Avoidance and arousal", a: "<b>Won't drive; jumpy, irritable.</b>", k: "key", why: "Avoidance and hyperarousal.", sec: "presentation" },
        { t: "Alcohol, suicidal thoughts", a: "Drinks most nights; no suicidal plan.", k: "key", why: "Risk and comorbidity.", sec: "manage" }
      ] },
      { type: "exam", q: "Assess.", items: [
        { t: "Mental state", a: "<b>Tense, guilt about the passengers.</b>", k: "key", why: "Shame and guilt are common.", sec: "presentation" },
        { t: "Physical", a: "Healed injuries.", k: "ok", why: "Baseline.", sec: "presentation" }
      ] },
      { type: "tests", q: "Screen.", items: [
        { t: "PC-PTSD-5", tier: 1, tat: 5, a: "<b>Positive.</b>", k: "key", why: "Screening tool.", sec: "scenarios" },
        { t: "AUDIT", tier: 1, tat: 5, a: "Hazardous drinking.", k: "ok", why: "Address alcohol.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Four months, nightmares, avoidance, irritability, drinking.", sec: "glance",
        teach: "PTSD: reliving (nightmares, flashbacks), avoidance, being on guard, numbness or shame, with impairment, beyond a month after trauma.",
        options: [
          { t: "Post-traumatic stress disorder", ok: true, why: "All clusters with impairment after 4 months.", ref: "NICE NG116" },
          { t: "Just a bad temper", ok: false, harm: 20, why: "Flashbacks and avoidance are PTSD." },
          { t: "Alcohol use disorder only", ok: false, harm: 15, pit: "alcohol", why: "Drinking is secondary to PTSD." },
          { t: "Normal stress reaction", ok: false, harm: 15, why: "It's 4 months with impairment." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Symptoms with impairment after a month → trauma-focused CBT (8–12 sessions), or EMDR after 3 months. Only if the person prefers: an SSRI or venlafaxine. STG: diazepam only for a few days in acute distress. Address alcohol.",
        options: [
          { t: "Refer for trauma-focused CBT or EMDR; psychoeducation; reduce alcohol; SSRI only if he prefers", ok: true, why: "Therapy is the main treatment.", ref: "NICE NG116; Bhutan STG" },
          { t: "Diazepam daily for months", ok: false, harm: 25, pit: "benzo", why: "Only a few days in acute distress." },
          { t: "Tell him to drive again tomorrow", ok: false, harm: 15, why: "Graded, therapy-supported exposure." },
          { t: "Ignore the drinking", ok: false, harm: 15, pit: "alcohol", why: "Alcohol worsens PTSD and risk." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do the memories feel like they're happening now?", sec: "patho",
        teach: "Extreme threat stores memory as fragments of sights, sounds and body feelings; reminders trigger them as if happening now; avoidance gives short relief so the memory is never processed.",
        options: [
          { t: "The memory is stored in unprocessed fragments that reminders re-trigger", ok: true, why: "Explains why processing therapy helps.", ref: "Chapter" },
          { t: "Brain damage from the crash", ok: false, why: "It is unprocessed memory, not brain damage." },
          { t: "Weak character", ok: false, why: "It's a recognised disorder." },
          { t: "Alcohol causes the memories", ok: false, why: "Alcohol is a coping attempt." }
        ] },
      { type: "choose", tag: "Disaster", scene: "<p><b>A landslide hit a village yesterday.</b> A team wants to run group 'debriefing' for survivors today.</p>", q: "Advice?", sec: "scenarios",
        teach: "First days: practical help, safety, psychological first aid and social support. No psychological debriefing; no drugs to prevent PTSD. Active monitoring; follow up at 1 month.",
        options: [
          { t: "No debriefing: psychological first aid, practical help, list people to follow up at 1 month", ok: true, why: "Debriefing doesn't prevent PTSD.", ref: "NICE NG116" },
          { t: "Run group debriefing today", ok: false, harm: 25, pit: "debrief", why: "Debriefing doesn't help and may harm." },
          { t: "Give everyone diazepam", ok: false, harm: 20, pit: "benzo", why: "No drugs to prevent PTSD." },
          { t: "Do nothing", ok: false, harm: 15, why: "Practical help and PFA matter." }
        ] }
    ],
    debrief: `<ul><li><b>PTSD:</b> reliving, avoidance, hyperarousal, numbness/shame beyond a month.</li>
      <li><b>Trauma-focused CBT or EMDR;</b> SSRI only if preferred.</li>
      <li><b>No debriefing,</b> no drugs to prevent PTSD; psychological first aid.</li>
      <li><b>Address alcohol;</b> benzodiazepines only for a few days.</li></ul>`
  });

  /* ===================== 3. Anorexia nervosa ===================== */
  add({
    id: "anorexia-runner-16", chapter: "eating-disorders", chapterTitle: "Eating Disorders — Anorexia, Bulimia, Binge Eating",
    title: "Still fat in the thighs", teaser: "A 16-year-old has lost 9 kg in three months, stopped menstruating and runs every evening. Her pulse is 44. She says she's still fat. The danger is in her heart and, soon, in her first meals.", specialty: "Psychiatry", hue: 320, level: 3, diff: 3, band: 3,
    badge: "Refeed Slowly", diagnosis: "Anorexia nervosa with medical risk",
    patient: "Girl, 16, 40 kg", setting: "District hospital, Thimphu",
    vitals: { HR: "44", BP: "90/60 → 78/50 standing", Temp: "35.8 °C", K: "3.1" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise anorexia and its medical danger", stages: [3] },
      { t: "Stabilise and refeed safely", stages: [4] },
      { t: "Recognise refeeding syndrome", stages: [6] }
    ],
    pitfalls: [
      { id: "bmi-only", t: "Relying on BMI alone." },
      { id: "fast-refeed", t: "Refeeding too fast." },
      { id: "dose-error", t: "Calorie errors." }
    ],
    intro: "<p>A 16-year-old has <b>lost 9 kg in 3 months</b>, <b>stopped menstruating</b> and runs every evening. She says she is <b>'still fat in the thighs'</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Eating and exercise", a: "<b>Counts calories, skips meals, runs 10 km daily.</b>", k: "key", why: "Restriction and over-exercise.", sec: "presentation" },
        { t: "Vomiting, laxatives", a: "Denies.", k: "ok", why: "Purging lowers potassium.", sec: "presentation" },
        { t: "Fainting", a: "<b>Fainted at assembly last week.</b>", k: "key", why: "A danger sign.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse and BP", a: "<b>HR 44; postural drop to 78/50.</b>", k: "key", why: "Bradycardia and postural hypotension.", sec: "glance" },
        { t: "Skin", a: "Lanugo; cold hands.", k: "ok", why: "Starvation signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 10, a: "<b>Sinus bradycardia 44; QTc 470 ms.</b>", k: "key", why: "Long QT risk.", sec: "glance" },
        { t: "K, phosphate, Mg, glucose", tier: 2, tat: 60, a: "<b>K 3.1, phosphate low-normal.</b>", k: "key", why: "Baseline before refeeding.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "9 kg loss, amenorrhoea, HR 44, fainting, body-image distortion.", sec: "glance",
        teach: "Anorexia: dangerously low weight from restriction with fear of weight gain. Danger signs: HR < 40, long QT, fainting, low K/phosphate, loss > 1 kg/week, weight < ~75% expected. Don't rely on BMI alone or a screening tool alone.",
        options: [
          { t: "Anorexia nervosa with medical risk", ok: true, why: "Restriction, distortion, bradycardia, fainting.", ref: "NICE NG69" },
          { t: "BMI is above 15, so not serious", ok: false, harm: 25, pit: "bmi-only", why: "Never rely on BMI alone in anorexia." },
          { t: "Athlete's heart — reassure", ok: false, harm: 25, why: "Fainting, postural drop and long QT are danger." },
          { t: "Hyperthyroidism", ok: false, harm: 10, why: "Bradycardia and hypothermia." }
        ] },
      { type: "choose", tag: "Stabilise", q: "40 kg. Plan?", sec: "manage", heal: 15,
        teach: "Admit to a medical ward if physical health is severely compromised (fainting/symptomatic hypotension, long QT, electrolyte problems, rapid loss). Refeed: start about 30–40 kcal/kg/day (40 kg → 1,200–1,600 kcal) and increase gradually; thiamine before feeding in severe malnutrition; check phosphate, K, Mg daily early; correct K carefully. Refer to psychiatry; family-based treatment for young people.",
        options: [
          { t: "Admit; cardiac monitoring; thiamine; start 1,200–1,600 kcal/day (30–40 kcal/kg); daily phosphate/K/Mg; psychiatry and family", ok: true, why: "Safe stabilisation and refeeding.", ref: "NICE NG69; MEED" },
          { t: "Start 12,000 kcal/day to catch up", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 30–40 kcal/kg/day." },
          { t: "Outpatient diet sheet only", ok: false, harm: 25, why: "Fainting and long QT need admission." },
          { t: "Rapid high-calorie NG feeds from day one", ok: false, harm: 25, pit: "fast-refeed", why: "Risk of refeeding syndrome." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is her heart slow?", sec: "patho",
        teach: "Starvation → low T3, low sex hormones, high cortisol → bradycardia, smaller heart, bone loss, marrow suppression; purging → low K, alkalosis, long QT.",
        options: [
          { t: "Starvation slows metabolism and shrinks the heart muscle", ok: true, why: "Explains bradycardia and risk.", ref: "Chapter" },
          { t: "She's very fit", ok: false, why: "It is starvation, not fitness." },
          { t: "Heart block from birth", ok: false, why: "It is a starvation effect." },
          { t: "Too much salt", ok: false, why: "This is a starvation effect, not salt." }
        ] },
      { type: "choose", tag: "Day 3", scene: "<p><b>Day 3 of refeeding:</b> confused, ankle oedema, phosphate 0.4 mmol/L.</p>", q: "Now?", sec: "scenarios",
        teach: "Refeeding syndrome (low phosphate, K, Mg): slow feeds, replace phosphate/K/Mg, cardiac monitoring.",
        options: [
          { t: "Refeeding syndrome — slow feeds, replace phosphate, K and Mg, cardiac monitoring", ok: true, why: "Low phosphate can stop the heart.", ref: "NICE NG69" },
          { t: "Increase calories faster", ok: false, harm: 30, pit: "fast-refeed", why: "Worsens refeeding syndrome." },
          { t: "Furosemide for oedema only", ok: false, harm: 20, why: "Phosphate replacement is the priority." },
          { t: "Stop all feeding for a week", ok: false, harm: 20, why: "Slow the feeds; don't stop them." }
        ] }
    ],
    debrief: `<ul><li><b>Danger signs:</b> HR &lt; 40, long QT, fainting, low K/phosphate, rapid loss.</li>
      <li><b>Never rely on BMI alone.</b></li>
      <li><b>Refeed 30–40 kcal/kg/day</b> and increase gradually; thiamine; daily electrolytes early.</li>
      <li><b>Refeeding syndrome:</b> slow feeds, replace phosphate/K/Mg; family-based therapy.</li></ul>`
  });

  /* ===================== 4. Dementia vs delirium ===================== */
  add({
    id: "dementia-stove-paro", chapter: "dementia-adult", chapterTitle: "Dementia — Adults",
    title: "She left the stove on twice", teaser: "A 74-year-old has been forgetting conversations and repeating questions for two years; she has twice left the stove on. Before you name it dementia, look for what you can fix.", specialty: "Geriatrics", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Rule Out the Reversible", diagnosis: "Probable Alzheimer's dementia",
    patient: "Woman, 74", setting: "District hospital OPD, Paro",
    vitals: { BP: "138/82", HR: "74", Temp: "36.6 °C", "3-word recall": "1/3" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise dementia and exclude treatable causes", stages: [3] },
      { t: "Support-first care and safe medicines", stages: [4] },
      { t: "Treat sudden confusion as delirium", stages: [6] }
    ],
    pitfalls: [
      { id: "miss-delirium", t: "Missing delirium." },
      { id: "anticholinergic", t: "Anticholinergic or sedative drugs." },
      { id: "antipsychotic", t: "Routine antipsychotics." }
    ],
    intro: "<p>A 74-year-old is brought by her son: <b>over 2 years</b> she has been forgetting conversations, repeating questions and <b>twice left the stove on</b>.</p>",
    stages: [
      { type: "history", q: "Ask (her and her son).", items: [
        { t: "Onset", a: "<b>Gradual over 2 years; no sudden change.</b>", k: "key", why: "Delirium is sudden and fluctuating.", sec: "presentation" },
        { t: "Mood", a: "<b>Two depression questions negative.</b>", k: "key", why: "Depression mimics dementia.", sec: "presentation" },
        { t: "Medicines", a: "<b>Chlorpheniramine at night for sleep.</b>", k: "key", why: "Anticholinergic — worsens memory.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Hearing and vision", a: "Mild hearing loss.", k: "ok", why: "Sensory loss mimics.", sec: "presentation" },
        { t: "Neuro exam", a: "<b>No focal signs, no parkinsonism.</b>", k: "key", why: "Look for other causes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "3-word recall", tier: 1, tat: 5, a: "<b>1 of 3 after 3 minutes.</b>", k: "key", why: "Fewer than 2 = at risk (Bhutan screen).", sec: "glance" },
        { t: "FBC, glucose, renal, thyroid, B12, urine", tier: 2, tat: 120, a: "Normal.", k: "key", why: "Exclude reversible causes.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Gradual 2-year memory loss, 1/3 recall, no delirium or depression, normal bloods.", sec: "glance",
        teach: "Dementia is progressive decline interfering with daily life; not normal ageing. Look for treatable causes first: delirium, depression, hearing loss, anticholinergic drugs; bloods and urine; imaging when unclear.",
        options: [
          { t: "Probable dementia (Alzheimer's type); stop chlorpheniramine; refer for specialist assessment", ok: true, why: "Gradual decline after excluding treatable causes.", ref: "NICE NG97" },
          { t: "Normal ageing", ok: false, harm: 20, why: "Leaving the stove on interferes with life." },
          { t: "Delirium", ok: false, harm: 10, pit: "miss-delirium", why: "Not sudden or fluctuating." },
          { t: "Depression only", ok: false, harm: 10, why: "Her mood screen is negative." }
        ] },
      { type: "choose", tag: "Care", q: "Plan?", sec: "manage", heal: 15,
        teach: "Explain and plan with the person and family; personalised activities, routine, hearing aids; safety at home (cooking, fire, wandering, medicines); carer support and respite; stop anticholinergic and sedative medicines; donepezil etc. by specialist if available.",
        options: [
          { t: "Explain, plan care and finances, stove safety, routine and activities, carer support; stop chlorpheniramine", ok: true, why: "Support and safety come first.", ref: "NICE NG97" },
          { t: "Diazepam for sleep", ok: false, harm: 20, pit: "anticholinergic", why: "Sedatives worsen cognition and falls." },
          { t: "Risperidone routinely", ok: false, harm: 20, pit: "antipsychotic", why: "Only for severe distress or risk." },
          { t: "Trihexyphenidyl", ok: false, harm: 20, pit: "anticholinergic", why: "Anticholinergic — worsens memory." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does chlorpheniramine matter?", sec: "patho",
        teach: "Neurodegeneration (amyloid, tau) causes loss of neurons; anticholinergic medicines (trihexyphenidyl, chlorpheniramine) further block the cholinergic signals memory relies on.",
        options: [
          { t: "Anticholinergic drugs block the acetylcholine that memory depends on", ok: true, why: "This is why we stop them.", ref: "Chapter" },
          { t: "It's harmless", ok: false, why: "It worsens memory in older people." },
          { t: "It causes strokes", ok: false, why: "It is an anticholinergic effect." },
          { t: "It improves sleep, so memory", ok: false, why: "It actually worsens cognition." }
        ] },
      { type: "choose", tag: "Months later", scene: "<p><b>Six months later</b> her son says she became much more confused over 2 days, drowsy then agitated.</p>", q: "Now?", sec: "scenarios",
        teach: "Suddenly more confused = delirium until proved otherwise: check infection, urine, constipation, retention, drugs, glucose. Antipsychotic only for severe distress or risk — lowest dose (e.g. risperidone 0.25–0.5 mg), shortest time, review every 6 weeks.",
        options: [
          { t: "Delirium until proven otherwise — look for infection, retention, constipation, drugs, glucose", ok: true, why: "Sudden change is delirium.", ref: "NICE NG97" },
          { t: "Dementia progression — increase sedation", ok: false, harm: 25, pit: "miss-delirium", why: "Sudden change = delirium." },
          { t: "Haloperidol 10 mg", ok: false, harm: 25, pit: "antipsychotic", why: "Find the cause; lowest dose only if essential." },
          { t: "Admit to a care home", ok: false, harm: 15, why: "Find and treat the cause first." }
        ] }
    ],
    debrief: `<ul><li><b>Dementia</b> is not normal ageing; exclude delirium, depression, sensory loss, drugs.</li>
      <li><b>Bhutan screen:</b> 3-word recall, fewer than 2 = at risk.</li>
      <li><b>Support, safety, carers;</b> stop anticholinergics and sedatives.</li>
      <li><b>Sudden confusion = delirium;</b> antipsychotics lowest dose, review every 6 weeks.</li></ul>`
  });

  /* ===================== 5. Parkinson's disease ===================== */
  add({
    id: "parkinsons-buttons-lhuentse", chapter: "parkinsons-adult", chapterTitle: "Parkinson's Disease — Adults",
    title: "Trouble with buttons", teaser: "A 66-year-old farmer has had a right-hand tremor at rest for 18 months, and doing up buttons has become slow. Diagnosis is clinical — and the treatment starts with a quarter of a tablet.", specialty: "Neurology", hue: 250, level: 3, diff: 3, band: 3,
    badge: "Start Low, Never Stop", diagnosis: "Probable Parkinson's disease",
    patient: "Man, 66, retired farmer", setting: "District hospital OPD, Lhuentse",
    vitals: { BP: "128/80 → 116/74 standing", HR: "70", Weight: "58 kg", Temp: "36.7 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Diagnose Parkinson's clinically and exclude drug causes", stages: [3] },
      { t: "Start levodopa/carbidopa correctly", stages: [4] },
      { t: "Avoid dangerous drugs and stopping", stages: [6] }
    ],
    pitfalls: [
      { id: "drug-induced", t: "Missing drug-induced parkinsonism." },
      { id: "dose-error", t: "Levodopa dose errors." },
      { id: "haloperidol", t: "Haloperidol or metoclopramide." }
    ],
    intro: "<p>A 66-year-old has <b>18 months of right-hand rest tremor</b>, slowness with buttons and <b>smaller handwriting</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Drugs", a: "<b>No antipsychotics, metoclopramide or flunarizine.</b>", k: "key", why: "Drug-induced parkinsonism is common.", sec: "glance" },
        { t: "Falls, memory", a: "No early falls or dementia.", k: "key", why: "Red flags for another cause.", sec: "presentation" },
        { t: "Constipation, sleep", a: "Constipated; acts out dreams.", k: "ok", why: "Non-motor features.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Tremor", a: "<b>Pill-rolling at rest, settles on movement.</b>", k: "key", why: "Rest tremor.", sec: "presentation" },
        { t: "Tone and speed", a: "<b>Right cogwheel rigidity; finger taps shrink.</b>", k: "key", why: "Bradykinesia with rigidity.", sec: "presentation" },
        { t: "Reflexes, plantars", a: "Normal; flexor.", k: "ok", why: "Pyramidal signs are red flags.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT head", tier: 3, tat: 240, a: "Not needed.", k: "low", why: "Clinical diagnosis.", sec: "glance" },
        { t: "Lying and standing BP", tier: 1, tat: 5, a: "<b>128/80 → 116/74.</b>", k: "key", why: "Orthostatic hypotension baseline.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "One-sided rest tremor, bradykinesia, cogwheel rigidity, no drug cause.", sec: "glance",
        teach: "Parkinson's: bradykinesia with rest tremor and/or rigidity, usually one side first; diagnosed clinically. Exclude drug-induced parkinsonism (haloperidol, chlorpromazine, metoclopramide, prochlorperazine, flunarizine) and essential tremor.",
        options: [
          { t: "Probable Parkinson's disease", ok: true, why: "Asymmetric rest tremor, bradykinesia, rigidity.", ref: "NICE NG71" },
          { t: "Essential tremor", ok: false, harm: 10, why: "That's an action tremor without bradykinesia." },
          { t: "Drug-induced parkinsonism", ok: false, harm: 10, pit: "drug-induced", why: "He takes no causative drugs." },
          { t: "Stroke", ok: false, harm: 10, why: "Gradual, with rest tremor." }
        ] },
      { type: "choose", tag: "Treat", q: "Symptoms affect daily life. NEML levodopa 250/carbidopa 25 tablet.", sec: "manage", heal: 15,
        teach: "Levodopa/carbidopa when symptoms affect quality of life. NEML 250/25: start ¼ tablet (62.5 mg levodopa) three times a day; increase by ¼ tablet a dose each week; most need 400–1,200 mg/day; 30–60 min before meals. Nausea: domperidone (not metoclopramide).",
        options: [
          { t: "¼ tablet (62.5 mg levodopa) three times daily before meals; increase by ¼ tablet weekly; domperidone if nauseated", ok: true, why: "Start low, titrate slowly.", ref: "NICE NG71" },
          { t: "2½ tablets (625 mg) three times daily from day one", ok: false, harm: 30, pit: "dose-error", why: "Tenfold start — ¼ tablet." },
          { t: "Metoclopramide for nausea", ok: false, harm: 25, pit: "haloperidol", why: "Worsens parkinsonism; use domperidone." },
          { t: "Trihexyphenidyl first at 66", ok: false, harm: 20, why: "Avoid in older people — confusion, retention." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does levodopa help — and later wear off?", sec: "patho",
        teach: "Loss of dopamine neurons in the substantia nigra; levodopa becomes dopamine in the brain; carbidopa blocks breakdown in the body. As neurons are lost, each dose lasts less long — wearing off and dyskinesias.",
        options: [
          { t: "It replaces lost dopamine; fewer neurons over time make doses shorter", ok: true, why: "This explains wearing off.", ref: "Chapter" },
          { t: "It cures the disease", ok: false, why: "It doesn't stop progression." },
          { t: "It's a sedative", ok: false, why: "It is dopamine replacement." },
          { t: "It works on muscles", ok: false, why: "It acts on brain dopamine." }
        ] },
      { type: "choose", tag: "In hospital", scene: "<p><b>Two years later</b> he is admitted after a fall: nil by mouth for surgery, and that night he is agitated and hallucinating.</p>", q: "Which is right?", sec: "scenarios",
        teach: "Never stop suddenly — if nil by mouth, give levodopa by NG tube (risk of NMS-like syndrome). Hallucinations: look for infection, dehydration, new drugs; low-dose quetiapine if no cognitive impairment; never haloperidol, chlorpromazine or olanzapine.",
        options: [
          { t: "Give levodopa by NG tube on time; look for infection; low-dose quetiapine if needed — never haloperidol", ok: true, why: "Avoids akinesia/NMS and worsening.", ref: "NICE NG71" },
          { t: "Stop levodopa while nil by mouth", ok: false, harm: 30, why: "Risk of akinesia and NMS." },
          { t: "Haloperidol for agitation", ok: false, harm: 30, pit: "haloperidol", why: "Worsens Parkinson's severely." },
          { t: "Delay doses until the morning round", ok: false, harm: 15, why: "Give Parkinson's doses on time." }
        ] }
    ],
    debrief: `<ul><li><b>Clinical diagnosis:</b> asymmetric rest tremor, bradykinesia, rigidity; exclude drug causes.</li>
      <li><b>Levodopa/carbidopa</b> ¼ of 250/25 tablet TDS, up weekly; domperidone, not metoclopramide.</li>
      <li><b>Never stop suddenly;</b> NG levodopa if nil by mouth; doses on time.</li>
      <li><b>Never haloperidol;</b> low-dose quetiapine if psychosis.</li></ul>`
  });
})();
