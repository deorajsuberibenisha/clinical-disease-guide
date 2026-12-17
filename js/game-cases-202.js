/* Clinical Quest cases, set 202 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   OCD, borderline personality crisis, gambling disorder, cannabinoid hyperemesis, tobacco cessation.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. OCD ===================== */
  add({
    id: "ocd-teacher-cracked-hands", chapter: "ocd-adult", chapterTitle: "Obsessive-Compulsive Disorder",
    title: "Three hours of hand-washing", teaser: "A 24-year-old teacher came to the skin clinic for cracked, bleeding hands. The real problem: three hours a day washing after touching door handles. She knows it's excessive — and she's been hiding it.", specialty: "Psychiatry", hue: 170, level: 3, diff: 2, band: 3,
    badge: "Face It, Don't Wash", diagnosis: "Obsessive-compulsive disorder with good insight",
    patient: "Woman, 24, teacher", setting: "District hospital OPD, Tsirang",
    vitals: { HR: "84", BP: "112/70", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Uncover OCD behind the skin complaint", stages: [3] },
      { t: "Start effective treatment", stages: [4] },
      { t: "Set expectations and manage poor response", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "steroid-cream-only", t: "Treating only the hands." },
      { id: "benzo", t: "Long-term anxiolytics or antipsychotic alone." }
    ],
    intro: "<p>A 24-year-old teacher asks for cream for <b>cracked, bleeding hands</b>. She looks embarrassed and admits she <b>washes for hours after touching door handles</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Time on rituals", a: "<b>About 3 hours a day; late for work.</b>", k: "key", why: "More than an hour a day or real impairment defines OCD.", sec: "overview" },
        { t: "Insight", a: "<b>Knows the fear is excessive but can't stop.</b>", k: "key", why: "Good insight; obsessions are unwanted, unlike personality traits.", sec: "overview" },
        { t: "Mood and suicidal thoughts", a: "Low mood; passive thoughts of death, no plan.", k: "ok", why: "Up to half have suicidal thoughts — always ask.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Hands", a: "<b>Chapped, cracked skin.</b>", k: "key", why: "OCD often presents indirectly, e.g. chapped hands.", sec: "presentation" },
        { t: "Mental state", a: "Anxious; no psychotic features.", k: "ok", why: "Thoughts are recognised as her own, not external.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical assessment", tier: 1, tat: 15, a: "<b>Diagnosis is clinical.</b>", k: "key", why: "Ask the screening questions; people hide OCD.", sec: "glance" },
        { t: "Depression screen", tier: 1, tat: 10, a: "Moderate symptoms.", k: "ok", why: "Comorbid depression is common.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "OCD = unwanted intrusive thoughts (obsessions) and repetitive acts (compulsions) done to reduce anxiety, > 1 h/day or causing distress. Often presents indirectly (chapped hands).",
        options: [
          { t: "OCD (contamination theme) with good insight", ok: true, why: "Intrusive contamination fear with 3 h/day washing.", ref: "OCD chapter [1]" },
          { t: "Contact dermatitis only", ok: false, harm: 20, pit: "steroid-cream-only", why: "The hands are the result; the washing is the illness." },
          { t: "Psychosis", ok: false, harm: 20, why: "She recognises the thoughts as her own and excessive." },
          { t: "Obsessive-compulsive personality", ok: false, harm: 15, why: "Personality traits are valued, not unwanted." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "CBT with exposure and response prevention (ERP) and/or an SSRI; both for severe OCD. Fluoxetine 20 mg is on the NEML. Often higher doses than for depression. Monitor closely for suicidal thoughts in the first weeks, especially under 30.",
        options: [
          { t: "SSRI (fluoxetine, NEML) and CBT with ERP; emollient for hands; monitor suicidality early", ok: true, why: "ERP plus SSRI is effective; she is under 30, so monitor.", ref: "OCD chapter [1][2]" },
          { t: "Diazepam long term", ok: false, harm: 25, pit: "benzo", why: "Long-term anxiolytics are not OCD treatment." },
          { t: "Risperidone alone", ok: false, harm: 25, pit: "benzo", why: "No antipsychotic alone; augmentation only, by specialist." },
          { t: "Steroid cream only", ok: false, harm: 20, pit: "steroid-cream-only", why: "Cream alone leaves the washing rituals untouched." }
        ] },
      { type: "choose", tag: "Expect", q: "What does she need to know about the SSRI?", sec: "manage",
        teach: "Effect may take up to 12 weeks; not addictive; side effects (early anxiety, akathisia, suicidal thoughts); continue ≥ 12 months when responding.",
        options: [
          { t: "Up to 12 weeks to work; not addictive; early side effects; continue ≥ 12 months", ok: true, why: "Clear expectations prevent early stopping.", ref: "OCD chapter [1][2]" },
          { t: "Works in 3 days", ok: false, harm: 15, why: "It may take up to 12 weeks." },
          { t: "Stop as soon as she feels better", ok: false, harm: 20, why: "Continue at least 12 months." },
          { t: "It is addictive", ok: false, harm: 10, why: "The chapter says SSRIs are not addictive." }
        ] },
      { type: "choose", tag: "Poor response", q: "No response at 12 weeks on a good dose?", sec: "manage",
        teach: "No response at 12 weeks → review → combine SSRI + CBT → different SSRI or clomipramine → specialist OCD team. Augmentation (aripiprazole/risperidone) by specialist. Avoid SNRIs, MAOIs, long-term anxiolytics.",
        options: [
          { t: "Combine SSRI with CBT/ERP, then psychiatrist review for a switch or augmentation", ok: true, why: "Stepped plan from the guideline.", ref: "OCD chapter [2]" },
          { t: "Switch to an SNRI", ok: false, harm: 15, why: "SNRIs are to be avoided for OCD." },
          { t: "Add long-term diazepam", ok: false, harm: 20, pit: "benzo", why: "Long-term anxiolytics are avoided." },
          { t: "Stop all treatment", ok: false, harm: 20, why: "A stepped plan of further options exists." }
        ] }
    ],
    debrief: `<ul><li><b>Ask about washing and checking</b> — people hide OCD.</li>
      <li><b>ERP and/or SSRI</b> (fluoxetine on NEML), often higher doses.</li>
      <li><b>Up to 12 weeks</b> to work; continue ≥ 12 months.</li>
      <li><b>Ask about suicide;</b> no antipsychotic alone.</li></ul>`
  });

  /* ===================== 2. Borderline personality crisis ===================== */
  add({
    id: "bpd-crisis-third-overdose", chapter: "personality-disorders", chapterTitle: "Personality disorders (including borderline personality disorder)",
    title: "The third overdose this year", teaser: "A 22-year-old has taken an overdose after a fight with her boyfriend — her third this year. Staff are tired of her. Calm, consistent, with a crisis plan — and no bag of pills to go home with.", specialty: "Psychiatry", hue: 320, level: 3, diff: 3, band: 3,
    badge: "Calm and Consistent", diagnosis: "Borderline personality disorder in crisis",
    patient: "Woman, 22", setting: "District hospital emergency, Gelephu",
    vitals: { HR: "96", BP: "118/74", RR: "16", GCS: "15" }, start: 50, target: 145,
    objectives: [
      { t: "Treat the overdose and assess risk", stages: [3] },
      { t: "Avoid harmful prescribing", stages: [4] },
      { t: "Crisis plan and follow-up", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "benzo", t: "Benzodiazepines or large supplies." },
      { id: "dismiss", t: "Dismissing her as attention-seeking." }
    ],
    intro: "<p>A 22-year-old took <b>10 paracetamol tablets with alcohol</b> after an argument with her boyfriend. It is her <b>third overdose this year</b>. She has <b>healed cuts on her forearms</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pattern since adolescence", a: "<b>Unstable relationships, intense anger, emptiness, self-harm since 15.</b>", k: "key", why: "A persistent, pervasive pattern since early adulthood, not one crisis.", sec: "glance" },
        { t: "Suicidal intent now", a: "Wanted the pain to stop; ambivalent.", k: "ok", why: "Suicide risk in BPD is about 40× the general population.", sec: "glance" },
        { t: "Alcohol and depression", a: "Binge drinking.", k: "ok", why: "Repeated self-harm with alcohol is common locally.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Physical risk of overdose", a: "<b>Time and amount recorded; paracetamol level sent.</b>", k: "key", why: "Treat overdose or injury first.", sec: "manage" },
        { t: "Mental state", a: "Tearful, angry; no psychosis.", k: "ok", why: "Assess risk and comorbid illness.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Paracetamol level at 4 h", tier: 2, tat: 240, a: "<b>Below the treatment line.</b>", k: "key", why: "Physical safety comes first.", sec: "manage" }
      ] },
      { type: "choose", tag: "Approach", q: "Staff call her attention-seeking. Your approach?", sec: "manage",
        teach: "Stay calm; understand the crisis from the person's view; validate distress; focus on current problems; assess risk; treat overdose or injury. Respectful, non-judgemental, consistent care.",
        options: [
          { t: "Calm, non-judgemental; validate distress; assess risk; treat the overdose", ok: true, why: "Reduces escalation and keeps her safe.", ref: "NICE CG78" },
          { t: "Discharge quickly — she does it for attention", ok: false, harm: 35, pit: "dismiss", why: "Suicide risk is very high in BPD." },
          { t: "Lecture her about wasting resources", ok: false, harm: 25, pit: "dismiss", why: "Judgement worsens the crisis." },
          { t: "Restrain and sedate", ok: false, harm: 25, why: "She is calm enough to talk; sedation is not the approach." }
        ] },
      { type: "choose", tag: "Medicines", q: "She can't sleep. What to prescribe?", sec: "manage", heal: 15,
        teach: "Do not use drugs for BPD itself or self-harm. Crisis sedation: ≤ 1 week of a sedating antihistamine (promethazine) — low misuse/overdose risk; avoid benzodiazepines; small quantities. Treat comorbid depression with fluoxetine.",
        options: [
          { t: "Promethazine for ≤ 1 week, small supply; no benzodiazepine", ok: true, why: "Low misuse and overdose risk.", ref: "NICE CG78; Bhutan note" },
          { t: "Diazepam, one month's supply", ok: false, harm: 35, pit: "benzo", why: "Avoid benzodiazepines and large supplies after overdose." },
          { t: "Amitriptyline 100 tablets", ok: false, harm: 40, pit: "benzo", why: "A large supply of a dangerous drug after overdose." },
          { t: "Start antipsychotic for BPD", ok: false, harm: 20, why: "Drugs are not used for BPD itself." }
        ] },
      { type: "choose", tag: "Crisis plan", q: "Before she goes home?", sec: "manage",
        teach: "One named key worker; written care plan with crisis plan (triggers, coping strategies, whom to contact). Involve the crisis/community team; refer to psychiatrist/counsellor at referral hospital.",
        options: [
          { t: "Written crisis plan, named key worker, counsellor/psychiatrist follow-up", ok: true, why: "Structured care reduces future crises.", ref: "NICE CG78; Bhutan note" },
          { t: "Tell her to come back if it happens again", ok: false, harm: 20, why: "A written crisis plan is needed before discharge." },
          { t: "Admit for 3 months", ok: false, harm: 15, why: "Admission should be brief and goal-directed." },
          { t: "No follow-up", ok: false, harm: 25, why: "Repeated self-harm needs structured care." }
        ] },
      { type: "choose", tag: "Hope", q: "She asks: will I always be like this?", sec: "manage",
        teach: "Explain the diagnosis honestly and with hope — many improve over time. Therapy (DBT, MBT, structured psychiatric management) helps.",
        options: [
          { t: "Many improve over time, especially with structured therapy", ok: true, why: "Honest and hopeful, as the guideline advises.", ref: "NICE CG78; Merck" },
          { t: "Personality never changes", ok: false, harm: 20, why: "Many people with BPD improve over time." },
          { t: "Medicines will cure it", ok: false, harm: 15, why: "Drugs don't treat BPD itself." },
          { t: "Avoid the question", ok: false, harm: 10, why: "Honest explanation helps engagement." }
        ] }
    ],
    debrief: `<ul><li><b>Persistent, pervasive pattern</b> — not one crisis.</li>
      <li><b>Calm, validating;</b> treat the overdose; assess risk.</li>
      <li><b>No benzodiazepines;</b> promethazine ≤ 1 week, small supply.</li>
      <li><b>Crisis plan, key worker,</b> hope.</li></ul>`
  });

  /* ===================== 3. Gambling disorder ===================== */
  add({
    id: "gambling-online-debt", chapter: "gambling-disorder", chapterTitle: "Gambling Disorder",
    title: "Debt on the phone", teaser: "A 35-year-old driver comes with 'stress'. He has lost his savings betting online, borrowed from his family and lied to his wife. Ask the suicide question.", specialty: "Psychiatry", hue: 50, level: 3, diff: 2, band: 3,
    badge: "Ask About Suicide", diagnosis: "Gambling disorder with depression",
    patient: "Man, 35", setting: "District hospital OPD, Phuentsholing",
    vitals: { HR: "88", BP: "132/84", T: "36.7 °C", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise gambling disorder", stages: [3] },
      { t: "Assess suicide risk", stages: [4] },
      { t: "Practical and psychological help", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-suicide-q", t: "Not asking about suicide." },
      { id: "pills-first", t: "Medicines as the main treatment." }
    ],
    intro: "<p>A 35-year-old driver says he is <b>stressed and sleeping badly</b>. He has <b>lost his savings betting online</b>, borrowed money from relatives and <b>hidden it from his wife</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Gambling pattern", a: "<b>Bigger bets for the thrill; chases losses; failed to stop; lies to hide it.</b>", k: "key", why: "≥ 4 of 9 DSM-5 criteria in 12 months.", sec: "glance" },
        { t: "Suicidal thoughts", a: "<b>Thought his family would be better off without him.</b>", k: "key", why: "About a third have suicidal thoughts — always ask.", sec: "glance" },
        { t: "Mood episodes, Parkinson drugs", a: "None.", k: "ok", why: "Mania and dopamine agonists can cause gambling.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mental state", a: "<b>Low mood; hopeless about debts.</b>", k: "key", why: "Depression is common and raises risk.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "PGSI", tier: 1, tat: 10, a: "<b>Score 14.</b>", k: "key", why: "PGSI ≥ 8 indicates problem gambling with harm.", sec: "glance" },
        { t: "Alcohol screen", tier: 1, tat: 5, a: "Drinks most nights.", k: "ok", why: "Treat alcohol use too.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Gambling disorder = ≥ 4 of 9 DSM-5 criteria in 12 months; the only non-substance addiction in DSM-5. PGSI ≥ 8 = harm.",
        options: [
          { t: "Gambling disorder with depression", ok: true, why: "Tolerance, chasing, loss of control, lying, harm; PGSI 14.", ref: "Prezzavento 2026; NHS" },
          { t: "Simple stress — sleeping pills", ok: false, harm: 25, pit: "pills-first", why: "The gambling is the problem." },
          { t: "Bipolar mania", ok: false, harm: 15, why: "He has had no manic episodes to explain it." },
          { t: "Bad luck — no disorder", ok: false, harm: 20, why: "He meets the DSM-5 criteria and PGSI threshold." }
        ] },
      { type: "choose", tag: "Risk", q: "He has thought his family would be better off without him. Next?", sec: "manage", heal: 15,
        teach: "About ⅓ have suicidal ideation; 13% attempt. Manage suicide risk; treat depression and alcohol use.",
        options: [
          { t: "Full suicide risk assessment: plans, means, protective factors; safety plan; involve family with consent", ok: true, why: "Suicide risk is high in gambling disorder.", ref: "Bissig 2026" },
          { t: "Move on — he's just stressed", ok: false, harm: 35, pit: "no-suicide-q", why: "His statement is a suicide warning." },
          { t: "Give a month of amitriptyline", ok: false, harm: 35, why: "A large supply of a toxic drug when he is at risk." },
          { t: "Tell him gambling is a sin", ok: false, harm: 20, why: "Judgement doesn't reduce risk." }
        ] },
      { type: "choose", tag: "Treat", q: "Main treatment?", sec: "manage",
        teach: "CBT — important and effective. Practical: self-exclusion, blocking software, hand money control to a trusted person, debt advice. Gamblers Anonymous; family support. No approved medicines; naltrexone studied — specialist only.",
        options: [
          { t: "CBT with counsellor; blocking apps, self-exclusion, trusted person controls money; debt advice; peer support", ok: true, why: "CBT plus practical barriers work.", ref: "Bissig 2026; NHS" },
          { t: "Naltrexone from the OPD", ok: false, harm: 20, pit: "pills-first", why: "Not approved; specialist only." },
          { t: "Tell him to use willpower", ok: false, harm: 15, why: "He has repeatedly failed to stop alone." },
          { t: "Lend him money to clear debts", ok: false, harm: 20, why: "Money access fuels gambling." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p>A 66-year-old with <b>Parkinson disease</b> recently started a <b>dopamine agonist</b> and is now gambling heavily.</p>", q: "What to do?", sec: "manage",
        teach: "Dopamine agonist side effect: review dopamine agonists in Parkinson patients.",
        options: [
          { t: "Review the dopamine agonist with the neurologist", ok: true, why: "The drug can cause the gambling.", ref: "Gambling chapter" },
          { t: "CBT only", ok: false, harm: 20, why: "Remove the drug cause first, then add support." },
          { t: "Increase the dose", ok: false, harm: 30, why: "This may worsen gambling." },
          { t: "Ignore", ok: false, harm: 20, why: "Financial ruin can follow." }
        ] }
    ],
    debrief: `<ul><li><b>≥ 4 of 9 criteria in 12 months;</b> PGSI ≥ 8 = harm.</li>
      <li><b>Ask about suicide</b> — ⅓ have ideation.</li>
      <li><b>CBT + practical barriers</b> + debt advice + peer support.</li>
      <li><b>Dopamine agonists</b> can cause gambling.</li></ul>`
  });

  /* ===================== 4. Cannabinoid hyperemesis ===================== */
  add({
    id: "chs-hot-shower-vomiting", chapter: "cannabis-use", chapterTitle: "Cannabis (marijuana) use",
    title: "Only the hot shower helps", teaser: "A 23-year-old has his fourth bout of vomiting this year. Scans were normal. He spends hours under hot water, the only thing that helps. Ask about the plant that grows wild behind the house.", specialty: "Medicine", hue: 120, level: 3, diff: 2, band: 3,
    badge: "Ask About Cannabis", diagnosis: "Cannabinoid hyperemesis syndrome",
    patient: "Man, 23", setting: "District hospital emergency, Sarpang",
    vitals: { HR: "108", BP: "110/70", T: "36.8 °C", RR: "18" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise CHS", stages: [3] },
      { t: "Treat the vomiting and potassium", stages: [4] },
      { t: "Advise stopping and support", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-surgical", t: "Not excluding DKA or a surgical abdomen." },
      { id: "repeat-scan", t: "Repeating scans instead of asking." }
    ],
    intro: "<p>A 23-year-old has <b>severe vomiting and abdominal pain</b> — his <b>fourth episode</b> this year. Previous scans were normal. He says only <b>long hot showers</b> help.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Cannabis use", a: "<b>Smokes cannabis daily for 3 years.</b>", k: "key", why: "Regular heavy use plus cyclical vomiting suggests CHS.", sec: "presentation" },
        { t: "Hot showers", a: "<b>Several times a night.</b>", k: "key", why: "Compulsive hot showers are characteristic of CHS.", sec: "presentation" },
        { t: "Migraine history", a: "None.", k: "ok", why: "Cyclic vomiting syndrome has no cannabis and often migraine.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Soft, mildly tender; no guarding.</b>", k: "key", why: "Exclude a surgical abdomen.", sec: "ddx" },
        { t: "Hydration", a: "Dry mucosa.", k: "ok", why: "Vomiting causes dehydration.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, ketones", tier: 1, tat: 10, a: "<b>Normal.</b>", k: "key", why: "Exclude DKA.", sec: "ddx" },
        { t: "Potassium", tier: 2, tat: 60, a: "K 3.0.", k: "ok", why: "Correct potassium in CHS.", sec: "manage" },
        { t: "Repeat CT abdomen", tier: 3, tat: 240, a: "Not needed.", k: "low", why: "History, not repeat imaging, makes the diagnosis.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Regular users with cyclical vomiting relieved by hot showers have cannabinoid hyperemesis syndrome (Merck).",
        options: [
          { t: "Cannabinoid hyperemesis syndrome", ok: true, why: "Daily use, cyclical vomiting, hot-shower relief.", ref: "Merck; cannabis chapter" },
          { t: "Gastritis — PPI only", ok: false, harm: 20, why: "A PPI alone misses the cannabis cause." },
          { t: "Appendicitis — operate", ok: false, harm: 30, pit: "miss-surgical", why: "No guarding; fourth identical episode." },
          { t: "Repeat CT", ok: false, harm: 15, pit: "repeat-scan", why: "The history makes the diagnosis." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment now?", sec: "manage", heal: 15,
        teach: "IV fluids, ondansetron, haloperidol; topical capsaicin cream on the abdomen; correct potassium; advise stopping — the only cure.",
        options: [
          { t: "IV fluids, ondansetron, haloperidol if needed, capsaicin cream; correct potassium", ok: true, why: "The chapter's CHS treatment.", ref: "Merck" },
          { t: "Morphine for the pain", ok: false, harm: 20, why: "Not in the CHS plan; antiemetics and capsaicin are." },
          { t: "Send home with no fluids", ok: false, harm: 25, why: "He is dehydrated with low potassium." },
          { t: "Laparotomy", ok: false, harm: 35, pit: "miss-surgical", why: "There are no surgical signs on examination." }
        ] },
      { type: "choose", tag: "Cure", q: "How does it stop for good?", sec: "manage",
        teach: "Stopping cannabis is the only cure. Use disorder: brief intervention, motivational interviewing, CBT, family involvement; refer to BNCA/treatment centres.",
        options: [
          { t: "Stopping cannabis is the only cure; motivational interviewing; refer to BNCA services", ok: true, why: "CHS recurs while use continues.", ref: "Merck; Bhutan note" },
          { t: "Use less and shower more", ok: false, harm: 20, why: "Only stopping cannabis cures CHS." },
          { t: "Daily ondansetron forever", ok: false, harm: 15, why: "Treats symptoms, not cause." },
          { t: "Switch to stronger cannabis", ok: false, harm: 30, why: "More cannabis worsens CHS." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>A <b>3-year-old</b> ate cannabis-laced food and is <b>drowsy and unsteady</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Child ingestion: observe in hospital; airway; activated charcoal within 2 h if airway safe.",
        options: [
          { t: "Admit to observe; protect airway; activated charcoal within 2 h if airway safe", ok: true, why: "Children can become comatose or fit.", ref: "Merck" },
          { t: "Send home to sleep", ok: false, harm: 35, why: "Drowsiness can progress to coma." },
          { t: "Charcoal to a drowsy child with poor airway", ok: false, harm: 30, why: "Only if the airway is safe." },
          { t: "Induce vomiting", ok: false, harm: 25, why: "The chapter plan is observation, airway care and charcoal only." }
        ] }
    ],
    debrief: `<ul><li><b>Regular use + cyclical vomiting + hot showers</b> = CHS.</li>
      <li><b>Fluids, ondansetron, haloperidol, capsaicin;</b> correct K.</li>
      <li><b>Stopping is the only cure.</b></li>
      <li><b>Child ingestion:</b> observe, airway, charcoal ≤ 2 h if safe.</li></ul>`
  });

  /* ===================== 5. Tobacco cessation ===================== */
  add({
    id: "tobacco-khaini-quit-date", chapter: "tobacco-dependence", chapterTitle: "Tobacco dependence and quitting",
    title: "Ready to quit — maybe", teaser: "A 45-year-old truck driver smokes 20 a day and chews khaini. He has a cough and a white patch in his mouth. Ask, advise, assess, assist, arrange — and look in the mouth.", specialty: "Primary care", hue: 90, level: 3, diff: 2, band: 3,
    badge: "Five A's", diagnosis: "Tobacco dependence with oral leukoplakia",
    patient: "Man, 45, truck driver", setting: "District hospital NCD clinic, Samtse",
    vitals: { HR: "84", BP: "146/90", RR: "18", SpO2: "96%" }, start: 60, target: 145,
    objectives: [
      { t: "Use the 5 A's", stages: [3] },
      { t: "Plan the quit with available tools", stages: [4] },
      { t: "Medicines and the mouth", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-advice", t: "No clear advice." },
      { id: "dose-error", t: "Varenicline dose errors." }
    ],
    intro: "<p>A 45-year-old truck driver <b>smokes 20 cigarettes a day</b> and <b>chews khaini</b>. He has a <b>morning cough</b>. He thinks he might want to stop.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Amount and first use", a: "<b>20/day; first within 10 minutes of waking.</b>", k: "key", why: "Time to first use is the strongest dependence marker.", sec: "presentation" },
        { t: "Triggers", a: "Alcohol, tea, long drives.", k: "ok", why: "Alcohol is a relapse trigger.", sec: "ddx" },
        { t: "Readiness", a: "Wants to quit for his children.", k: "ok", why: "Assess readiness.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mouth", a: "<b>White patch on the cheek where he holds khaini.</b>", k: "key", why: "Leukoplakia in chewers needs assessment for oral cancer.", sec: "presentation" },
        { t: "Chest, BP", a: "Scattered wheeze; BP 146/90.", k: "ok", why: "COPD and BP are linked risks.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Peak flow/spirometry", tier: 2, tat: 30, a: "<b>Reduced peak flow.</b>", k: "key", why: "Check lungs if cough.", sec: "presentation" }
      ] },
      { type: "choose", tag: "5 A's", q: "What should every visit include?", sec: "glance",
        teach: "Ask about tobacco, Advise quitting clearly, Assess readiness, Assist with a quit date and medicines, Arrange follow-up in the first week (Merck 5 A's).",
        options: [
          { t: "Ask, Advise clearly, Assess readiness, Assist (quit date, medicines), Arrange follow-up in week 1", ok: true, why: "This is the full Merck 5 A structure.", ref: "Merck" },
          { t: "Mention it only if he asks", ok: false, harm: 20, pit: "no-advice", why: "Advise clearly every visit." },
          { t: "Tell him it's too late to benefit", ok: false, harm: 20, why: "Clear advice to quit is part of every visit." },
          { t: "Scare him and send him away", ok: false, harm: 15, why: "Assist and arrange follow-up." }
        ] },
      { type: "choose", tag: "Plan", q: "NEML has no NRT. What can you do today?", sec: "manage", heal: 15,
        teach: "Clear advice; quit date within 2 weeks; tell family; remove tobacco, lighters, spittoons; plan for cravings (delay, water, deep breaths, sugar-free gum, avoid alcohol and doma triggers); follow-up in week 1.",
        options: [
          { t: "Quit date within 2 weeks; remove tobacco; craving plan; avoid alcohol; follow-up in week 1", ok: true, why: "Behavioural support works without medicines.", ref: "Merck; Bhutan note" },
          { t: "Nothing without NRT", ok: false, harm: 20, pit: "no-advice", why: "Behavioural support helps." },
          { t: "Cut down slowly over a year", ok: false, harm: 10, why: "Set a quit date within 2 weeks." },
          { t: "Switch to e-cigarettes", ok: false, harm: 15, why: "E-cigarettes are not approved quit aids." }
        ] },
      { type: "choose", tag: "Varenicline", q: "He buys varenicline privately. Dosing?", sec: "drugs",
        teach: "Varenicline 0.5 mg daily × 3 days, 0.5 mg twice daily × 4 days, then 1 mg twice daily for 12 weeks; monitor mood; avoid with active suicidality.",
        options: [
          { t: "0.5 mg daily × 3 d, 0.5 mg BD × 4 d, then 1 mg BD for 12 weeks; monitor mood", ok: true, why: "This is the titration schedule in the chapter.", ref: "Merck" },
          { t: "10 mg twice daily", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 1 mg twice daily." },
          { t: "Start 1 mg BD without titration", ok: false, harm: 15, why: "Varenicline is titrated over the first week." },
          { t: "Give during active suicidality", ok: false, harm: 25, why: "Avoid with active suicidality." }
        ] },
      { type: "choose", tag: "Mouth", q: "The white patch?", sec: "presentation",
        teach: "Chewing tobacco/khaini → oral cancer, leukoplakia, submucous fibrosis. Examine the mouth; refer persistent patches.",
        options: [
          { t: "Refer for oral examination/biopsy; stop chewing", ok: true, why: "Leukoplakia can be pre-cancerous.", ref: "Tobacco chapter" },
          { t: "Antifungal and forget", ok: false, harm: 25, why: "An antifungal alone may miss a pre-cancerous lesion." },
          { t: "Switch to more khaini", ok: false, harm: 25, why: "Chewing causes the lesion." },
          { t: "Ignore", ok: false, harm: 25, why: "Khaini chewing carries oral cancer risk." }
        ] }
    ],
    debrief: `<ul><li><b>5 A's</b> every visit.</li>
      <li><b>Quit date within 2 weeks;</b> craving plan; avoid alcohol; follow-up week 1.</li>
      <li><b>Varenicline</b> titrate to 1 mg BD × 12 weeks.</li>
      <li><b>Chewers:</b> look in the mouth.</li></ul>`
  });
})();
