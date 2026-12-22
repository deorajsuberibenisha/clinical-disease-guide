/* Clinical Quest cases, set 402 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — mental health service
   (batch 2, set 2). A district where nobody asks about suicide and amitriptyline is given by the month, an alcohol
   service with glucose before thiamine and month-long diazepam, an ED that discharges after one naloxone dose, a
   psychiatry ward that misses delirium and gives haloperidol in alcohol withdrawal, and bipolar patients given
   antidepressants alone. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Depression / suicide ===================== */
  add({
    id: "hod-depression-suicide-ask-amitriptyline-supply", chapter: "depression-adult", chapterTitle: "Depression and Suicide Risk",
    title: "A month of amitriptyline and no questions", teaser: "A 24-year-old died after swallowing a month's supply of amitriptyline given by your OPD. Review shows doctors rarely ask about suicide ('it might give them the idea'), antidepressants are stopped at 4 weeks when patients feel better, and pesticide is the commonest method of self-harm in your district.", specialty: "Psychiatry / Leadership", hue: 240, level: 3, diff: 5, band: 7,
    badge: "Ask About Suicide Every Visit", diagnosis: "Depression and suicide-prevention gaps in a district service",
    patient: "A district's depression care", setting: "District hospital OPD",
    vitals: { "Suicide asked": "rarely", "Amitriptyline supply": "1 month", "Stopped at 4 weeks": "common", "Pesticide self-harm": "commonest" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed suicide risk and lethal supplies cost lives." },
    objectives: [
      { t: "Find depression and risk", stages: [3, 4] },
      { t: "Treat safely", stages: [5, 6] },
      { t: "After an attempt", stages: [7] }
    ],
    pitfalls: [
      { id: "noask", t: "Not asking about suicide." },
      { id: "lethal", t: "Lethal supplies or stopping treatment too early." }
    ],
    intro: "<p><b>A death from a month's amitriptyline</b>; suicide rarely asked about; treatment stopped early.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Why don't doctors ask about suicide?", a: "<b>'It might plant the idea'; no time; no form.</b>", k: "key", min: 1, why: "Asking directly about suicide does not plant the idea; it saves lives.", sec: "glance" },
        { t: "How long are antidepressants given?", a: "<b>Usually stopped at 4 weeks when patients feel better; relapses common.</b>", k: "key", min: 1, why: "Treatment continues at least 6 months after recovery.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check prescribing.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pharmacy records", a: "<b>Amitriptyline 75 mg dispensed as 30-day supplies; fluoxetine rarely used.</b>", k: "key", min: 1, why: "Large amitriptyline supplies can be lethal in overdose.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Self-harm admissions by method", tier: 1, tat: 60, a: "<b>Pesticide 55%, medicines 30%, hanging survivors 15%.</b>", k: "key", why: "Means restriction targets pesticides and medicines.", sec: "glance" }
      ] },
      { type: "choose", tag: "Screen", q: "How should depression be found in OPD?", sec: "glance",
        teach: "Two questions: in the last 2 weeks, felt down or hopeless? Lost interest or pleasure? Either yes → PHQ-9. Depression often presents as headaches, back pain, poor sleep or weakness.",
        options: [
          { t: "Two questions (low mood, loss of interest); if either is yes, a PHQ-9", ok: true, why: "These find most depression, which often presents as body symptoms.", ref: "STG §10.2.4; depression-adult chapter" },
          { t: "Investigate body symptoms endlessly first", ok: false, harm: 10, why: "Endless investigation delays depression care." },
          { t: "Only screen people who cry in clinic", ok: false, harm: 10, why: "Many depressed people don't show distress openly." },
          { t: "Depression is rare in Bhutan", ok: false, harm: 15, why: "Depression and suicide are public-health priorities." }
        ] },
      { type: "choose", tag: "Suicide", q: "What do you teach about suicide questions?", sec: "glance",
        teach: "Ask about suicide in every depressed patient, every visit: thoughts, plan, means, past attempts, protective factors. Asking does not plant the idea.",
        options: [
          { t: "Ask directly every visit about thoughts, plan, means, past attempts and protective factors", ok: true, why: "Asking saves lives and guides safety planning.", ref: "depression-adult chapter" },
          { t: "Avoid the topic to avoid planting the idea", ok: false, harm: 20, pit: "noask", why: "The planting-the-idea myth costs lives." },
          { t: "Ask only once at diagnosis", ok: false, harm: 15, pit: "noask", why: "Risk changes; ask every visit." },
          { t: "Ask only the family", ok: false, harm: 15, pit: "noask", why: "Ask the patient directly." }
        ] },
      { type: "choose", tag: "Drug", q: "Moderate–severe depression: which drug and supply?", sec: "glance",
        teach: "Fluoxetine 20 mg each morning plus psychological support. Large amitriptyline supplies cause lethal overdose — fluoxetine, or 1–2 weeks at a time. Review every 2–4 weeks.",
        options: [
          { t: "Fluoxetine 20 mg each morning with psychological support; if amitriptyline is used, only 1–2 weeks at a time; review every 2–4 weeks", ok: true, why: "Fluoxetine is far safer in overdose; small supplies limit risk.", ref: "STG §10.2.4; depression-adult chapter" },
          { t: "Amitriptyline 75 mg, a month's supply", ok: false, harm: 25, pit: "lethal", why: "A month of amitriptyline was what proved fatal." },
          { t: "Fluoxetine 200 mg", ok: false, harm: 20, why: "That is tenfold the 20 mg fluoxetine dose." },
          { t: "Diazepam for depression", ok: false, harm: 15, why: "Benzodiazepines don't treat depression and cause dependence." }
        ] },
      { type: "choose", tag: "Duration", multi: true, q: "Treatment and referral rules — select all.", sec: "glance",
        teach: "Continue at least 6 months after recovery (STG: at least as long as the illness). Refer psychosis, high suicide risk, bipolar disorder, under 18, perinatal, no response. Antidepressant alone in bipolar causes mania.",
        options: [
          { t: "Continue at least 6 months after recovery", ok: true, why: "Stopping at 4 weeks causes relapse.", ref: "STG §10.2.4" },
          { t: "Refer high suicide risk, psychosis, under-18s and perinatal depression", ok: true, why: "These need specialist care.", ref: "STG §10.2.4" },
          { t: "Ask about past highs before starting an antidepressant", ok: true, why: "Antidepressant alone in bipolar disorder triggers mania.", ref: "depression-adult chapter (pearls)" },
          { t: "Stop as soon as the patient feels better", ok: false, harm: 15, pit: "lethal", why: "Relapse follows early stopping." }
        ] },
      { type: "choose", tag: "After attempt", q: "After a pesticide suicide attempt, once medically safe?", sec: "scenarios",
        teach: "After a suicide attempt with pesticide: medical treatment, then full risk assessment before discharge; follow up within a week — highest risk is in the weeks after. Means restriction: lock away pesticides and medicines.",
        options: [
          { t: "Full risk assessment before discharge, means restriction with the family, and follow-up within a week", ok: true, why: "Risk is highest in the weeks after an attempt.", ref: "depression-adult chapter" },
          { t: "Discharge once the poisoning is treated", ok: false, harm: 20, pit: "noask", why: "The suicide risk remains." },
          { t: "Follow-up in 3 months", ok: false, harm: 15, why: "Too late; the first weeks are highest risk." },
          { t: "Tell the family it was attention-seeking", ok: false, harm: 20, why: "This stigmatises and increases risk." }
        ] }
    ],
    debrief: `<ul><li>Two questions → PHQ-9; depression often presents as body symptoms.</li>
      <li><b>Ask about suicide every visit</b> — it doesn't plant the idea.</li>
      <li><b>Fluoxetine 20 mg</b> + support; amitriptyline only 1–2 weeks at a time; continue <b>≥6 months</b>; ask about highs first.</li>
      <li>After an attempt: risk assessment, <b>means restriction</b> (pesticides, medicines), follow-up within a week.</li></ul>`
  });

  /* ===================== 2. Alcohol service ===================== */
  add({
    id: "hod-alcohol-service-audit-thiamine-taper-day10", chapter: "alcohol-adult", chapterTitle: "Alcohol Use Disorder and Withdrawal",
    title: "Dextrose first, diazepam for a month", teaser: "Alcohol-related liver disease is the leading cause of death in your hospital. Audit shows almost no alcohol screening in OPD, IV dextrose given to confused drinkers before thiamine (one developed Wernicke's), withdrawal fits on the ward from under-treatment, and diazepam prescribed for a month after detox.", specialty: "Medicine / Psychiatry / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Thiamine, Then Dextrose", diagnosis: "Alcohol service gaps (screening, thiamine, withdrawal, benzodiazepine dependence)",
    patient: "A hospital's alcohol care", setting: "Regional referral hospital",
    vitals: { "OPD screening": "almost none", "Wernicke's": "1", "Withdrawal fits": "3", "Diazepam at discharge": "1 month" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed screening and unsafe withdrawal care cause brain damage, fits and deaths." },
    objectives: [
      { t: "Screen and intervene", stages: [3] },
      { t: "Safe withdrawal", stages: [4, 5] },
      { t: "After detox", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "glucose", t: "Glucose before thiamine." },
      { id: "benzo", t: "Under-treating withdrawal or long benzodiazepines." }
    ],
    intro: "<p><b>An alcohol service</b>: no screening, dextrose before thiamine, fits, month-long diazepam.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The Wernicke's case", a: "<b>Confused, ataxic drinker given 50% dextrose; thiamine started the next day; now amnesic.</b>", k: "key", min: 1, why: "Glucose before thiamine precipitates Wernicke's.", sec: "pearls" },
        { t: "Withdrawal management", a: "<b>Diazepam 5 mg once daily; fits at 24–36 hours in three patients.</b>", k: "key", min: 1, why: "Under-treatment causes fits and DTs.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Charts", a: "<b>No CIWA-Ar scoring; discharge prescriptions of diazepam for 30 days.</b>", k: "key", min: 1, why: "Structured scoring guides dosing; long benzodiazepines cause dependence.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Alcohol screening in OPD", tier: 1, tat: 60, a: "<b>Recorded in 3% of adult visits.</b>", k: "key", why: "Every adult should be screened.", sec: "glance" }
      ] },
      { type: "choose", tag: "Screen", q: "What screening standard?", sec: "glance",
        teach: "Screen everyone: AUDIT (10 questions) or CAGE-AID (STG); AUDIT-C quick check. Brief intervention of 5–10 minutes (5As, or 5Rs if not ready) cuts drinking. Advice must be culturally careful (ara, bangchang).",
        options: [
          { t: "Screen every adult (AUDIT, AUDIT-C or CAGE-AID) and give a 5–10 minute brief intervention", ok: true, why: "Brief intervention reduces drinking and is quick.", ref: "STG §10.2.2; WHO" },
          { t: "Screen only patients who smell of alcohol", ok: false, harm: 15, why: "Most at-risk drinkers are missed." },
          { t: "Lecture drinkers about morality", ok: false, harm: 15, why: "A judgemental tone makes patients disengage." },
          { t: "No screening — drinking is cultural", ok: false, harm: 15, why: "Alcohol is the leading cause of death in Bhutan's hospitals." }
        ] },
      { type: "choose", tag: "Thiamine", q: "A confused, ataxic drinker with low glucose arrives. Order?", sec: "glance",
        teach: "Thiamine before glucose; high-dose IV if confused, ataxic or eye signs.",
        options: [
          { t: "High-dose IV thiamine first, then glucose", ok: true, why: "Glucose first can precipitate Wernicke's encephalopathy.", ref: "STG §10.2.2" },
          { t: "Glucose first, thiamine tomorrow", ok: false, harm: 25, pit: "glucose", why: "This caused the Wernicke's case." },
          { t: "Oral thiamine 1 mg", ok: false, harm: 15, pit: "glucose", why: "Confusion and ataxia need high-dose IV thiamine." },
          { t: "No thiamine if glucose is low", ok: false, harm: 20, pit: "glucose", why: "Thiamine is essential and comes first." }
        ] },
      { type: "choose", tag: "Withdrawal", q: "Withdrawal regimen?", sec: "glance",
        teach: "Withdrawal starts 6–24 h after the last drink; fits at 12–48 h; DTs at 48–72 h. Detox: diazepam 15 → 10 → 5 mg TDS → 5 mg at night, 2 days each (STG), or by CIWA-Ar. Withdrawal fit: diazepam; look for head injury and hypoglycaemia.",
        options: [
          { t: "Diazepam 15 mg TDS → 10 mg TDS → 5 mg TDS → 5 mg at night, 2 days each, or CIWA-Ar-guided", ok: true, why: "Adequate tapering prevents fits and DTs.", ref: "STG §10.2.2" },
          { t: "Diazepam 5 mg once daily", ok: false, harm: 20, pit: "benzo", why: "Under-treatment caused the fits." },
          { t: "Haloperidol for withdrawal agitation", ok: false, harm: 20, why: "Haloperidol lowers seizure threshold and masks withdrawal." },
          { t: "Diazepam 150 mg TDS", ok: false, harm: 25, why: "That is tenfold the 15 mg diazepam dose." }
        ] },
      { type: "choose", tag: "Stop", q: "How long should benzodiazepines continue?", sec: "pearls",
        teach: "Long-term benzodiazepine prescriptions cause new dependence — stop by day 8–10.",
        options: [
          { t: "Stop by day 8–10; no take-home benzodiazepines for weeks", ok: true, why: "Longer courses create benzodiazepine dependence.", ref: "alcohol-adult chapter (pearls)" },
          { t: "A month's supply to help them stay off alcohol", ok: false, harm: 20, pit: "benzo", why: "Swaps one dependence for another." },
          { t: "Indefinitely", ok: false, harm: 20, pit: "benzo", why: "Long-term use causes dependence." },
          { t: "Stop on day 1", ok: false, harm: 15, pit: "benzo", why: "Withdrawal needs a taper over days." }
        ] },
      { type: "choose", tag: "After", multi: true, q: "After detox — select all.", sec: "glance",
        teach: "Psychoeducation, family, AA, PEMA and rehabilitation; follow up 1–2 years. Relapse is part of recovery — normalise and restart. Naltrexone and acamprosate are not on the NEML; disulfiram at referral hospitals.",
        options: [
          { t: "Psychoeducation and family involvement, with links to PEMA and rehabilitation", ok: true, why: "Support after detox prevents relapse.", ref: "STG §10.2.2" },
          { t: "Follow up for 1–2 years and treat relapse as part of recovery", ok: true, why: "Relapse is common; restarting the plan works.", ref: "alcohol-adult chapter" },
          { t: "Ask family about voluntary rather than forced treatment", ok: true, why: "Coercion rarely works; voluntary treatment does better.", ref: "alcohol-adult chapter (scenarios)" },
          { t: "Discharge without follow-up", ok: false, harm: 15, why: "Most relapse without support." }
        ] }
    ],
    debrief: `<ul><li>Screen every adult (AUDIT, AUDIT-C, CAGE-AID); <b>brief intervention</b> 5–10 min, culturally careful.</li>
      <li><b>Thiamine before glucose</b>; high-dose IV if confused, ataxic or eye signs.</li>
      <li>Diazepam <b>15 → 10 → 5 mg TDS → 5 mg nocte, 2 days each</b> (or CIWA-Ar); fits 12–48 h, DTs 48–72 h; no haloperidol.</li>
      <li><b>Stop benzodiazepines by day 8–10</b>; PEMA, rehabilitation, 1–2-year follow-up.</li></ul>`
  });

  /* ===================== 3. Opioid overdose / OST ===================== */
  add({
    id: "hod-opioid-ed-naloxone-repeat-observe-ost", chapter: "substance-use-adult", chapterTitle: "Drug use disorders — adults",
    title: "One naloxone dose, then home", teaser: "Your ED in Phuentsholing sees young people with opioid overdoses most weeks. Two were sent home after a single naloxone dose and were found unconscious hours later. A daily N10 user was told to stop at once and had a seizure. Staff lecture patients, and nobody mentions opioid substitution therapy.", specialty: "Emergency medicine / Psychiatry / Leadership", hue: 270, level: 3, diff: 5, band: 7,
    badge: "Naloxone Wears Off First", diagnosis: "Unsafe overdose and drug-use care in an emergency department",
    patient: "An ED's substance-use care", setting: "District hospital, Phuentsholing",
    vitals: { Overdoses: "weekly", "Re-sedation after discharge": "2", "N10 seizure": "1", "OST referrals": "0" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Re-sedation after early discharge and abrupt sedative withdrawal can kill." },
    objectives: [
      { t: "Overdose care", stages: [3, 4] },
      { t: "Withdrawal safety", stages: [5] },
      { t: "Pathway to treatment", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "resed", t: "Discharging after a single naloxone dose." },
      { id: "abrupt", t: "Abrupt sedative stop or moral lectures." }
    ],
    intro: "<p><b>Overdoses discharged after one naloxone dose</b>, abrupt N10 stops, lectures and no OST referrals.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The two re-sedated patients", a: "<b>SP+ overdoses; naloxone 0.4 mg once; awake in 5 minutes; discharged at 30 minutes; found unconscious 2–3 hours later.</b>", k: "key", min: 1, why: "Naloxone wears off before the opioid.", sec: "pearls" },
        { t: "The N10 seizure", a: "<b>Daily nitrazepam user told to stop at once; seizure 3 days later.</b>", k: "key", min: 1, why: "Abrupt sedative withdrawal causes seizures.", sec: "pearls" }
      ] },
      { type: "exam", q: "Watch care in the ED.", hint: "Each step takes about 1 minute.", items: [
        { t: "Staff attitudes and information", a: "<b>Lectures about morality; no leaflets on OST or PEMA.</b>", k: "key", min: 1, why: "Moral lectures drive patients away.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Repeat attendances", tier: 1, tat: 60, a: "<b>Many repeat overdoses; none referred to treatment.</b>", k: "key", why: "Every attendance is a chance to link to care.", sec: "glance" }
      ] },
      { type: "choose", tag: "Overdose", q: "Overdose standard?", sec: "glance",
        teach: "Pinpoint pupils, slow breathing, drowsiness: airway, oxygen, naloxone 0.4 mg IV/IM, repeat every 2–3 minutes. Bag-mask ventilate if RR 6. Observe for re-sedation.",
        options: [
          { t: "Airway and oxygen, naloxone 0.4 mg IV/IM repeated every 2–3 minutes as needed", ok: true, why: "Ventilation and titrated naloxone reverse respiratory depression.", ref: "substance-use-adult chapter" },
          { t: "Naloxone 4 mg as the first dose", ok: false, harm: 15, why: "Tenfold the starting dose; titrate 0.4 mg." },
          { t: "No ventilation until naloxone works", ok: false, harm: 20, why: "Bag-mask ventilation comes first if breathing is slow." },
          { t: "Flumazenil for every overdose", ok: false, harm: 15, why: "Naloxone reverses opioids; flumazenil risks seizures." }
        ] },
      { type: "choose", tag: "Observe", q: "When can they go home?", sec: "pearls",
        teach: "Single naloxone dose then discharge: re-sedation as naloxone wears off — observe; repeat doses.",
        options: [
          { t: "Only after observation long enough to exclude re-sedation, with repeat doses if needed", ok: true, why: "Naloxone wears off before many opioids.", ref: "substance-use-adult chapter (pearls)" },
          { t: "As soon as they wake", ok: false, harm: 25, pit: "resed", why: "This led to the two re-sedations." },
          { t: "After 10 minutes if alert", ok: false, harm: 20, pit: "resed", why: "Too short to catch re-sedation." },
          { t: "Send home with more naloxone instead of observing", ok: false, harm: 15, pit: "resed", why: "Observation is needed first." }
        ] },
      { type: "choose", tag: "Sedatives", q: "A daily N10 user wants to stop at once.", sec: "scenarios",
        teach: "Daily N10 user for a year wants to stop at once: risk of seizures — do not stop abruptly; refer for a supervised taper.",
        options: [
          { t: "Don't stop abruptly — refer for a supervised taper", ok: true, why: "Abrupt sedative withdrawal can cause seizures.", ref: "substance-use-adult chapter" },
          { t: "Stop today", ok: false, harm: 20, pit: "abrupt", why: "Stopping at once caused the seizure in the audit." },
          { t: "Double the dose for a week then stop", ok: false, harm: 15, pit: "abrupt", why: "Still an abrupt stop, at a higher dose." },
          { t: "Switch to alcohol", ok: false, harm: 20, why: "Swapping one dependence for alcohol is harmful." }
        ] },
      { type: "choose", tag: "OST", q: "A heroin user wants help but fears the police.", sec: "glance",
        teach: "OST with supervised sublingual buprenorphine at JDWNRH (since 2016): free, confidential, voluntary, no police referral needed, via Psychiatry or The PEMA Centre. Pathway: detox (~1 week), rehabilitation 3–5 months, recovery and aftercare. Helpline 1098. Buprenorphine too early causes precipitated withdrawal — wait for clear withdrawal (COWS) and 4 h after the last short-acting opioid.",
        options: [
          { t: "Explain that OST at JDWNRH/PEMA is free, confidential and voluntary with no police referral, and refer", ok: true, why: "Removing fear of police opens the door to treatment.", ref: "PEMA; substance-use-adult chapter" },
          { t: "Call the police", ok: false, harm: 20, pit: "abrupt", why: "That drives people away from care." },
          { t: "Start buprenorphine while he is still intoxicated", ok: false, harm: 15, why: "Too early causes precipitated withdrawal." },
          { t: "Tell him treatment doesn't work", ok: false, harm: 15, why: "Substance use disorder is a treatable illness." }
        ] },
      { type: "choose", tag: "Culture", multi: true, q: "ED culture and pathway — select all.", sec: "pearls",
        teach: "Moral lectures make patients stop attending — brief intervention; treat as illness. Ask and advise about tobacco every visit (the biggest killer). Screen with MERIT or CAGE-AID.",
        options: [
          { t: "Treat substance use as an illness: brief intervention, no lectures", ok: true, why: "Respect keeps patients engaged.", ref: "substance-use-adult chapter" },
          { t: "Leaflets and a direct referral route to PEMA and OST", ok: true, why: "Each attendance becomes a link to treatment.", ref: "substance-use-adult chapter" },
          { t: "Ask and advise about tobacco at every visit", ok: true, why: "Tobacco is the biggest killer of all.", ref: "substance-use-adult chapter" },
          { t: "Refuse treatment to repeat attenders", ok: false, harm: 20, pit: "abrupt", why: "Refusal is harmful and unethical." }
        ] }
    ],
    debrief: `<ul><li>Overdose: airway, oxygen, <b>naloxone 0.4 mg IV/IM every 2–3 min</b>; <b>observe for re-sedation</b>.</li>
      <li>Never stop N10 or diazepam abruptly — supervised taper.</li>
      <li><b>OST (buprenorphine) at JDWNRH/PEMA</b>: free, confidential, voluntary, no police referral; start only in clear withdrawal.</li>
      <li>No lectures; brief intervention; tobacco advice every visit.</li></ul>`
  });

  /* ===================== 4. Psychosis ward ===================== */
  add({
    id: "hod-psychosis-ward-delirium-haloperidol-withdrawal", chapter: "psychosis-adult", chapterTitle: "Psychosis & the Agitated Patient",
    title: "It wasn't psychosis", teaser: "On the psychiatry ward this year, a 'psychotic' man died of untreated meningitis, a woman in alcohol withdrawal had a seizure after haloperidol, first-episode patients were started on high doses with severe stiffness, and most stopped tablets within 3 months. A patient with fever, rigidity and confusion was missed.", specialty: "Psychiatry / Leadership", hue: 290, level: 3, diff: 5, band: 7,
    badge: "Rule Out Delirium First", diagnosis: "Psychosis care failures (missed delirium, unsafe drugs, poor continuation)",
    patient: "A psychiatry ward", setting: "Regional referral hospital",
    vitals: { "Missed meningitis": "1 death", "Haloperidol in withdrawal": "1 seizure", "High-dose starts": "common", "Stopped by 3 months": "most" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed physical causes kill; unsafe dosing and early stopping cause relapse." },
    objectives: [
      { t: "Exclude physical causes", stages: [3] },
      { t: "Calm and treat safely", stages: [4, 5] },
      { t: "Continue and spot NMS", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "delirium", t: "Missing delirium or a medical cause." },
      { id: "dose", t: "Unsafe antipsychotic use." }
    ],
    intro: "<p><b>A psychiatry ward</b> that missed meningitis, gave haloperidol in withdrawal and stopped treatment early.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The meningitis death", a: "<b>Fever and fluctuating confusion labelled 'acute psychosis'; no temperature or glucose recorded on admission.</b>", k: "key", min: 1, why: "Delirium must be excluded: examine, check glucose, oxygen, temperature.", sec: "pearls" },
        { t: "The seizure after haloperidol", a: "<b>Agitated drinker 2 days after stopping alcohol given haloperidol; seized.</b>", k: "key", min: 1, why: "Haloperidol in alcohol withdrawal causes seizures; use diazepam.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "New admissions", a: "<b>Risperidone 6 mg from day 1; two with marked stiffness; family not told about the illness.</b>", k: "key", min: 1, why: "Start low, go slow; involve the family.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Continuation after first episode", tier: 1, tat: 60, a: "<b>70% stopped within 3 months; most relapsed within a year.</b>", k: "key", why: "Treatment continues at least 1 year after a first episode.", sec: "glance" }
      ] },
      { type: "choose", tag: "Exclude", q: "Admission standard for new 'psychosis'?", sec: "glance",
        teach: "Exclude delirium, intoxication or withdrawal, head injury, infection, hypoglycaemia, medicines (steroids, anti-TB drugs). Examine; check glucose, oxygen, temperature.",
        options: [
          { t: "Physical examination with temperature, glucose and oxygen, and screening for delirium, infection, intoxication, withdrawal and drugs", ok: true, why: "Psychosis can be a sign of physical illness.", ref: "STG §10.2.7" },
          { t: "Admit straight to psychiatry and sedate", ok: false, harm: 20, pit: "delirium", why: "This missed the meningitis." },
          { t: "Psychiatric patients don't need physical exams", ok: false, harm: 20, pit: "delirium", why: "Missing delirium can be fatal." },
          { t: "Only check physical health if the family asks", ok: false, harm: 15, pit: "delirium", why: "Physical screening is routine." }
        ] },
      { type: "choose", tag: "Agitation", q: "Agitated patient — sequence?", sec: "glance",
        teach: "De-escalation first; then oral medicine; IM haloperidol with promethazine, or diazepam, only if needed. Haloperidol in alcohol withdrawal: use diazepam. Patient with a weapon: secure the area, police, don't approach alone.",
        options: [
          { t: "De-escalation first, then oral medicine; IM only if needed — diazepam, not haloperidol, if alcohol withdrawal is possible", ok: true, why: "Least restrictive first; haloperidol in withdrawal causes seizures.", ref: "STG §10.2.7" },
          { t: "IM haloperidol to everyone agitated on arrival", ok: false, harm: 20, pit: "dose", why: "De-escalation first; haloperidol is wrong in withdrawal." },
          { t: "Restrain and leave alone", ok: false, harm: 20, why: "Restraint without care is unsafe and harmful." },
          { t: "Approach a patient with a weapon alone", ok: false, harm: 20, why: "Secure the area and call police." }
        ] },
      { type: "choose", tag: "Start low", q: "Starting antipsychotic dose for a first episode?", sec: "glance",
        teach: "Risperidone — STG starts 2–6 mg/day; India STW 2 mg at night, then 3–4 mg with trihexyphenidyl 2 mg. High doses too fast cause EPS and poor adherence — start low, go slow.",
        options: [
          { t: "Risperidone 2 mg at night, increasing slowly as needed", ok: true, why: "Low starting doses reduce stiffness and improve adherence.", ref: "STG §10.2.7; India STW" },
          { t: "Risperidone 6 mg from day 1", ok: false, harm: 15, pit: "dose", why: "Caused stiffness in the audit." },
          { t: "Risperidone 20 mg", ok: false, harm: 25, pit: "dose", why: "Tenfold the 2 mg starting dose." },
          { t: "Two antipsychotics together from the start", ok: false, harm: 15, pit: "dose", why: "Start one drug, low and slow." }
        ] },
      { type: "choose", tag: "Continue", multi: true, q: "Continuation and family — select all.", sec: "glance",
        teach: "Continue at least 1 year after a first episode (STG; ~2 years India), 5 years or longer after 2–3 episodes. Psychoeducation; involve family; consider depot if refusing tablets. Refer every first episode.",
        options: [
          { t: "Continue at least 1 year after a first episode", ok: true, why: "Stopping early causes relapse.", ref: "STG §10.2.7" },
          { t: "Psychoeducation for patient and family, and depot if tablets are refused", ok: true, why: "Family support and depot improve adherence.", ref: "India STW" },
          { t: "Respect traditional beliefs while explaining the illness and medicine together", ok: true, why: "Engagement improves follow-up.", ref: "psychosis-adult chapter (scenarios)" },
          { t: "Stop after 3 months if well", ok: false, harm: 15, why: "That led to most relapses." }
        ] },
      { type: "choose", tag: "NMS", q: "A patient on antipsychotics has fever, rigidity and confusion.", sec: "scenarios",
        teach: "Fever, rigidity, confusion on antipsychotics: neuroleptic malignant syndrome — stop the antipsychotic, cool, IV fluids, CK, refer.",
        options: [
          { t: "Suspect NMS: stop the antipsychotic, cool, IV fluids, check CK and refer", ok: true, why: "Neuroleptic malignant syndrome is life-threatening.", ref: "psychosis-adult chapter" },
          { t: "Increase the antipsychotic for agitation", ok: false, harm: 25, pit: "dose", why: "More antipsychotic worsens neuroleptic malignant syndrome." },
          { t: "Paracetamol and observe", ok: false, harm: 20, why: "Neuroleptic malignant syndrome needs urgent action." },
          { t: "It's just a relapse", ok: false, harm: 20, pit: "delirium", why: "Fever and rigidity point to NMS." }
        ] }
    ],
    debrief: `<ul><li><b>Exclude delirium and medical causes first</b>: temperature, glucose, oxygen, infection, intoxication, withdrawal, drugs.</li>
      <li>De-escalate; oral first; <b>no haloperidol in alcohol withdrawal</b> — diazepam.</li>
      <li>Risperidone <b>start low (2 mg)</b>, go slow; continue <b>≥1 year</b> after a first episode; family psychoeducation; depot if needed.</li>
      <li>Fever + rigidity + confusion = <b>NMS</b>: stop, cool, fluids, CK, refer.</li></ul>`
  });

  /* ===================== 5. Bipolar ===================== */
  add({
    id: "hod-bipolar-clinic-no-antidepressant-alone-valproate", chapter: "bipolar-adult", chapterTitle: "Bipolar disorder — adults",
    title: "Fluoxetine alone tipped her into mania", teaser: "Your mental health clinic reviews bipolar care. Three patients were switched into mania by fluoxetine or amitriptyline given alone for 'depression'. A 22-year-old woman is on valproate without contraception counselling. A man on lithium from India is taking ibuprofen and now has a coarse tremor and vomiting.", specialty: "Psychiatry / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Past Highs Change Everything", diagnosis: "Bipolar disorder care errors (antidepressant switches, valproate in women, lithium toxicity)",
    patient: "A bipolar clinic", setting: "Regional referral hospital",
    vitals: { "Manic switches": "3", "Valproate, young woman": "1", "Lithium + NSAID": "1 toxic", "Maintenance stopped early": "common" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Unsafe prescribing causes manic switches, birth defects and lithium toxicity." },
    objectives: [
      { t: "Screen for highs", stages: [3] },
      { t: "Treat mania safely", stages: [4, 5] },
      { t: "Long-term safety", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "antidep", t: "Antidepressant alone in bipolar disorder." },
      { id: "drugsafe", t: "Valproate in a young woman or NSAIDs with lithium." }
    ],
    intro: "<p><b>Bipolar care errors</b>: antidepressant switches, valproate in a young woman, lithium toxicity.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The manic switches", a: "<b>All given an antidepressant alone; nobody asked about past highs; one had a week of no sleep and 'big plans' a year earlier.</b>", k: "key", min: 1, why: "Ask every depressed patient about past highs.", sec: "glance" },
        { t: "The man on lithium", a: "<b>Lithium from India; started ibuprofen for back pain; now coarse tremor, vomiting, diarrhoea, confusion.</b>", k: "key", min: 1, why: "NSAIDs raise lithium levels; these are toxicity signs.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Check prescriptions.", hint: "Each step takes about 1 minute.", items: [
        { t: "Women of childbearing age", a: "<b>A 22-year-old on valproate; no contraception or pregnancy counselling recorded.</b>", k: "key", min: 1, why: "Valproate causes major birth defects and developmental harm.", sec: "pearls" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Lithium level and U&E for the toxic patient", tier: 3, tat: 60, a: "<b>Lithium high; creatinine raised.</b>", k: "key", why: "Confirms toxicity and kidney involvement.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Screen", q: "Before starting an antidepressant, what must be asked?", sec: "glance",
        teach: "Ask every patient with depression: any past period of overactivity, little sleep or reckless behaviour lasting 4 days or more? Never amitriptyline or fluoxetine alone for a person with bipolar disorder.",
        options: [
          { t: "Any past period of 4 days or more of overactivity, little sleep or reckless behaviour", ok: true, why: "Past highs mean bipolar disorder; an antidepressant alone can trigger mania.", ref: "bipolar-adult chapter" },
          { t: "Nothing — depression is depression", ok: false, harm: 20, pit: "antidep", why: "That caused the manic switches." },
          { t: "Only ask if the family mentions it", ok: false, harm: 15, pit: "antidep", why: "Ask every patient directly." },
          { t: "Ask only about alcohol", ok: false, harm: 10, why: "Past highs must be asked about specifically." }
        ] },
      { type: "choose", tag: "Mania", q: "A patient on fluoxetine is now manic. Treatment?", sec: "glance",
        teach: "Mania now: stop the antidepressant; give an antipsychotic — risperidone (STG 2–12 mg/day in divided doses); IM haloperidol 5–10 mg or chlorpromazine 100 mg if severely agitated; short-term diazepam.",
        options: [
          { t: "Stop fluoxetine and start risperidone; IM haloperidol only if severely agitated", ok: true, why: "Removing the trigger and an antipsychotic treat mania.", ref: "STG §10.2.4" },
          { t: "Continue fluoxetine and add more", ok: false, harm: 25, pit: "antidep", why: "The antidepressant is driving the mania." },
          { t: "Amitriptyline for sleep", ok: false, harm: 20, pit: "antidep", why: "The STG warns against amitriptyline in bipolar disorder." },
          { t: "Haloperidol 100 mg IM", ok: false, harm: 25, why: "Tenfold the 5–10 mg dose." }
        ] },
      { type: "choose", tag: "Insomnia", q: "A stable bipolar patient on risperidone has insomnia.", sec: "scenarios",
        teach: "Known bipolar on risperidone with insomnia: do not give amitriptyline (STG); short diazepam; look for early relapse.",
        options: [
          { t: "Short-term diazepam and look for early relapse — no amitriptyline", ok: true, why: "Insomnia can herald relapse; amitriptyline can trigger mania.", ref: "STG §10.2.4" },
          { t: "Amitriptyline at night", ok: false, harm: 20, pit: "antidep", why: "Amitriptyline can trigger mania in bipolar disorder." },
          { t: "Fluoxetine", ok: false, harm: 20, pit: "antidep", why: "Antidepressant alone risks mania." },
          { t: "Ignore it", ok: false, harm: 10, why: "It may be an early sign of relapse." }
        ] },
      { type: "choose", tag: "Safety", multi: true, q: "Long-term safety rules — select all.", sec: "pearls",
        teach: "Valproate in a young woman: major birth defects — avoid; specialist. NSAIDs with lithium raise levels — avoid OTC NSAIDs. Lithium toxicity (vomiting, diarrhoea, coarse tremor, confusion): stop lithium, urgent level and U&E, IV fluids, refer. Lithium is not on the NEML — reliable supply and levels needed.",
        options: [
          { t: "Avoid valproate in young women; refer to a specialist for an alternative", ok: true, why: "Valproate causes major birth defects.", ref: "bipolar-adult chapter (pearls)" },
          { t: "No over-the-counter NSAIDs with lithium", ok: true, why: "NSAIDs raise lithium levels.", ref: "bipolar-adult chapter (pearls)" },
          { t: "For suspected lithium toxicity: stop lithium, urgent level and U&E, IV fluids, refer", ok: true, why: "Lithium toxicity can be fatal.", ref: "bipolar-adult chapter (scenarios)" },
          { t: "Lithium without levels because it's from India", ok: false, harm: 20, pit: "drugsafe", why: "Lithium needs level monitoring and reliable supply." }
        ] },
      { type: "choose", tag: "Duration", q: "How long is maintenance treatment?", sec: "glance",
        teach: "1st episode: treat at least 1 year; 2–3 episodes: 5 years; more than 3: lifelong. Stable 3 years after a single episode wanting to stop: taper slowly over weeks; monitor 2 years. Refer every first episode.",
        options: [
          { t: "At least 1 year after a first episode, 5 years after 2–3, lifelong after more than 3; taper slowly", ok: true, why: "Maintenance prevents relapses that destroy jobs and families.", ref: "STG §10.2.4" },
          { t: "Stop after 3 months if well", ok: false, harm: 15, why: "Stopping at 3 months carries a high relapse risk." },
          { t: "Stop abruptly when the patient asks", ok: false, harm: 15, why: "Taper slowly and monitor." },
          { t: "Treat only during episodes", ok: false, harm: 15, why: "Maintenance prevents episodes." }
        ] }
    ],
    debrief: `<ul><li>Ask every depressed patient about <b>past highs (≥4 days)</b>; <b>never an antidepressant alone</b> in bipolar disorder.</li>
      <li>Mania: stop the antidepressant; risperidone; IM haloperidol 5–10 mg if severe.</li>
      <li>No amitriptyline for insomnia; <b>avoid valproate in young women</b>; no NSAIDs with lithium; toxicity → stop, level, fluids.</li>
      <li>Maintenance: ≥1 year (1st), 5 years (2–3), lifelong (>3); taper slowly.</li></ul>`
  });
})();
