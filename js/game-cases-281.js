/* Clinical Quest cases, set 281 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — young minds and habits.
   A 15-year-old with irritability, falling grades and school refusal (depression; ask about suicide, bullying and
   abuse; fluoxetine with weekly monitoring), a boarding student with stomach aches from cyberbullying, a 6-year-old
   after her mother's death ("sleeping" vs honest words), a 17-year-old gaming through the night, and a monk who chews
   doma "without tobacco". Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js);
   points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Adolescent depression ===================== */
  add({
    id: "dep-15y-irritable-grades-asq-fluoxetine", chapter: "anxiety-depression-child", chapterTitle: "Anxiety and depression in children and adolescents",
    title: "Irritable, failing and staying home", teaser: "A 15-year-old boy has been irritable for 2 months, stopped football, sleeps badly, eats little, and his grades have fallen. For 2 weeks he has refused to go to school. His parents think he is lazy. He is tired all the time.", specialty: "Child and adolescent mental health", hue: 240, level: 3, diff: 5, band: 6,
    badge: "Ask Him Alone", diagnosis: "Moderate major depression in an adolescent",
    patient: "Boy, 15", setting: "Paediatric OPD, JDWNRH",
    vitals: { PHQ9: "17", ASQ: "positive (no current plan)", TSH: "to check", "Self-harm marks": "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated depression deepens; suicide risk rises." },
    objectives: [
      { t: "Recognise and screen", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Medicine safely", stages: [7] }
    ],
    pitfalls: [
      { id: "lazy", t: "Labelling laziness / not asking." },
      { id: "drug", t: "Unsafe medicine." }
    ],
    intro: "<p><b>Irritability</b>, loss of interest, poor sleep and appetite, <b>falling grades and school refusal</b>.</p>",
    stages: [
      { type: "history", q: "Ask (alone and with parents).", hint: "Each step takes about 1 minute.", items: [
        { t: "Mood, interest, sleep, appetite, school, friends, bullying, abuse, substances, self-harm", a: "<b>Low and irritable most days for 2 months; lost interest; poor sleep and appetite; feels worthless; no bullying or abuse disclosed; no substances; has thought life is not worth living, no plan.</b>", k: "key", min: 1, why: "Interview alone and with parents; ask bullying, abuse, substances, self-harm.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth, thyroid, self-harm signs", a: "<b>Weight down 3 kg; no goitre; no self-harm marks.</b>", k: "key", min: 1, why: "Examine growth, thyroid, signs of self-harm.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "PHQ-9, ASQ, TSH, Hb", tier: 2, tat: 240, a: "<b>PHQ-9 17; ASQ positive (non-acute); TSH and Hb normal.</b>", k: "key", why: "PHQ-9 and ASQ (Bhutan STG tools); exclude hypothyroidism and anaemia.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Depression in young people often shows as irritability, withdrawal and falling grades. Major depression: ≥ 2 weeks low/irritable mood or loss of interest + sleep, appetite, energy, concentration, guilt, suicidal thoughts. School avoidance: often anxiety, depression or bullying.",
        options: [
          { t: "Major depression (moderate)", ok: true, why: "Irritable mood, anhedonia and somatic features for over 2 weeks.", ref: "Anxiety/depression child chapter (Merck)" },
          { t: "Laziness", ok: false, harm: 20, pit: "lazy", why: "Irritability and falling grades are depression features." },
          { t: "Hypothyroidism", ok: false, harm: 10, why: "His TSH is normal, excluding this." },
          { t: "ADHD", ok: false, harm: 10, why: "ADHD shows inattention since early childhood." }
        ] },
      { type: "choose", tag: "Suicide", q: "His positive ASQ?", sec: "presentation",
        teach: "Ask about suicide; ASQ for suicide (Bhutan STG tool). Suicidal crisis: brief hospitalisation may be needed. STANDARD (not in chapter): safety plan, restrict means, involve family.",
        options: [
          { t: "Full risk assessment, safety plan with family, and close follow-up; admit if acute risk", ok: true, why: "Positive ASQ needs assessment; crisis may need admission.", ref: "Anxiety/depression child chapter (Merck; STG)" },
          { t: "Ignore — teenagers say such things", ok: false, harm: 30, pit: "lazy", why: "Suicidal thoughts must be assessed." },
          { t: "Tell the parents he's attention-seeking", ok: false, harm: 25, pit: "lazy", why: "Dismissive and dangerous." },
          { t: "Don't ask — asking puts ideas in his head", ok: false, harm: 25, pit: "lazy", why: "The chapter says ask directly." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "CBT; family and school involvement, educational accommodations; school refusal: early graded return; moderate–severe: fluoxetine plus therapy, monitor weekly 4 weeks; school counsellors, PEMA.",
        options: [
          { t: "CBT (psychological therapy)", ok: true, why: "CBT is first-line psychological therapy.", ref: "Anxiety/depression child chapter (Merck)" },
          { t: "Family and school involvement with an early graded return to school", ok: true, why: "School refusal needs early graded return.", ref: "Anxiety/depression child chapter (Merck)" },
          { t: "Fluoxetine plus therapy for moderate depression", ok: true, why: "Moderate–severe: fluoxetine with therapy.", ref: "Anxiety/depression child chapter (expert opinion)" },
          { t: "Keep him home until he feels better", ok: false, harm: 20, why: "Prolonged absence worsens school refusal." }
        ] },
      { type: "choose", tag: "Contributors", q: "Why ask about bullying, abuse and exam pressure?", sec: "patho",
        teach: "Contributors: genetic, family history; environment — abuse, bullying, loss, family conflict, exam pressure; child — temperament, chronic illness, substance use.",
        options: [
          { t: "They are environmental contributors that change management", ok: true, why: "The chapter lists them as risk factors.", ref: "Anxiety/depression child chapter (Merck)" },
          { t: "They don't matter", ok: false, harm: 15, pit: "lazy", why: "They are important contributors." },
          { t: "Only for legal reasons", ok: false, harm: 10, why: "These contributors shape treatment." },
          { t: "Depression is only genetic", ok: false, harm: 10, why: "Environmental factors matter too." }
        ] },
      { type: "choose", tag: "Fluoxetine", q: "Fluoxetine dosing and monitoring for a 15-year-old?", sec: "drugs",
        teach: "Fluoxetine: adolescent 10 mg → 20 mg daily; child 5–10 mg; monitor suicidality; weekly for 4 weeks.",
        options: [
          { t: "10 mg daily, increasing to 20 mg; review weekly for 4 weeks for suicidality", ok: true, why: "The chapter's adolescent dose and monitoring.", ref: "Anxiety/depression child chapter" },
          { t: "Start 60 mg daily", ok: false, harm: 25, pit: "drug", why: "Start at 10 mg in adolescents." },
          { t: "100 mg daily", ok: false, harm: 30, pit: "drug", why: "Tenfold the 10 mg starting dose." },
          { t: "Prescribe 3 months and review then", ok: false, harm: 20, pit: "drug", why: "Weekly monitoring for 4 weeks." }
        ] }
    ],
    debrief: `<ul><li>Adolescent depression: <b>irritability, withdrawal, falling grades</b>; school refusal is a red flag.</li>
      <li>Interview alone; ask suicide (ASQ), bullying, abuse, substances; PHQ-9; check TSH, Hb.</li>
      <li>CBT, family/school, early graded return; moderate–severe: <b>fluoxetine 10 → 20 mg + therapy</b>.</li>
      <li><b>Monitor weekly for 4 weeks</b>; suicidal crisis may need admission.</li></ul>`
  });

  /* ===================== 2. Bullying ===================== */
  add({
    id: "bully-hostel-tummy-ache-screenshots", chapter: "bullying-child", chapterTitle: "Bullying and cyberbullying in children",
    title: "Stomach aches every Sunday night", teaser: "A 13-year-old girl in a boarding school has recurrent stomach aches and headaches, worse on Sunday nights before returning to the hostel. Her grades are falling and she avoids her phone. Examination is normal. Asked privately, she cries.", specialty: "Paediatrics / School health", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Believe and Praise", diagnosis: "Cyberbullying and hostel ragging presenting with somatic symptoms",
    patient: "Girl, 13", setting: "Paediatric OPD, district hospital",
    vitals: { Abdomen: "normal", Growth: "normal", Mood: "tearful", "Self-harm": "to ask" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Ongoing bullying leads to anxiety, depression and self-harm." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "Screen and the bully", stages: [7] }
    ],
    pitfalls: [
      { id: "blame", t: "Blaming the child or ignoring it." },
      { id: "miss", t: "Missing depression or self-harm." }
    ],
    intro: "<p>Recurrent <b>stomach aches before returning to the hostel</b>, falling grades, <b>avoiding her phone</b>.</p>",
    stages: [
      { type: "history", q: "Ask (directly, privately).", hint: "Each step takes about 1 minute.", items: [
        { t: "Bullying in person and online, mood, sleep, self-harm, home", a: "<b>Older hostel girls mock her and exclude her; a class group shares edited photos of her; she sleeps poorly; feels sad; no self-harm; home is safe.</b>", k: "key", min: 1, why: "Ask directly and privately; screen mood and self-harm; exclude abuse at home.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, growth, injuries", a: "<b>Normal abdomen and growth; no unexplained injuries.</b>", k: "key", min: 1, why: "Normal exam; look for unexplained injuries.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "PHQ-9 and self-harm screen", tier: 1, tat: 15, a: "<b>PHQ-9 8 (mild); no self-harm.</b>", k: "key", why: "Screen for depression and self-harm.", sec: "invest" }
      ] },
      { type: "choose", tag: "Bullying?", multi: true, q: "Bullying features — select all.", sec: "glance",
        teach: "Bullying: deliberate, unwanted aggression, repeated harm, power imbalance; physical, verbal, social, cyber, sexual. Boarding/hostel students: ragging.",
        options: [
          { t: "Repeated harm", ok: true, why: "This is part of the WHO definition.", ref: "Bullying chapter (WHO)" },
          { t: "A power imbalance (older hostel girls)", ok: true, why: "This is part of the WHO definition.", ref: "Bullying chapter (WHO)" },
          { t: "Social exclusion and online image sharing", ok: true, why: "Social and cyberbullying forms.", ref: "Bullying chapter (WHO)" },
          { t: "A single friendly joke", ok: false, harm: 10, why: "Bullying is repeated and harmful." }
        ] },
      { type: "choose", tag: "Why harm", q: "Why does it cause stomach aches?", sec: "patho",
        teach: "Repeated victimisation with power imbalance → chronic stress, shame, isolation; linked to anxiety, depression, self-harm, poorer school outcomes. Presents with aches, school refusal.",
        options: [
          { t: "Chronic stress and shame from repeated victimisation", ok: true, why: "This is the mechanism the chapter gives.", ref: "Bullying chapter (WHO)" },
          { t: "She is making it up", ok: false, harm: 20, pit: "blame", why: "Somatic symptoms are real stress effects." },
          { t: "Hostel food", ok: false, harm: 10, why: "The pattern fits bullying stress." },
          { t: "Worms", ok: false, harm: 10, why: "The Sunday-night pattern points to stress." }
        ] },
      { type: "choose", tag: "Act", multi: true, q: "What to do — select all.", sec: "manage",
        teach: "Believe and praise for telling; no blame; with consent involve parents and school counsellor/principal; cyberbullying: save evidence (screenshots), block/report, don't reply; school/police for threats or sexual images; build protective factors.",
        options: [
          { t: "Believe her and praise her for telling", ok: true, why: "No blame; disclosure is brave.", ref: "Bullying chapter (expert opinion)" },
          { t: "With consent, involve parents and the school counsellor", ok: true, why: "Schools should have a plan.", ref: "Bullying chapter (expert opinion)" },
          { t: "Save screenshots, block and report; don't reply", ok: true, why: "The chapter's cyberbullying steps.", ref: "Bullying chapter (expert opinion)" },
          { t: "Tell her to toughen up", ok: false, harm: 20, pit: "blame", why: "Blame and dismissal harm her." }
        ] },
      { type: "choose", tag: "Images", q: "The edited photos become sexual. Next?", sec: "drugs",
        teach: "Involve school/police for threats or sexual images; sexual bullying overlaps abuse. No medicines for bullying itself.",
        options: [
          { t: "Involve the school and police; treat as possible abuse", ok: true, why: "Sexual images need school/police involvement.", ref: "Bullying chapter (expert opinion)" },
          { t: "Delete everything and say nothing", ok: false, harm: 25, pit: "blame", why: "Save evidence and report." },
          { t: "Give her a sedative", ok: false, harm: 20, why: "No medicine for bullying itself." },
          { t: "Confront the bullies online", ok: false, harm: 15, why: "The advice is not to reply to bullies." }
        ] },
      { type: "choose", tag: "Bully", scene: "<p>The <b>girl who led the bullying</b> is referred to you.</p>", q: "Approach?", sec: "populations",
        teach: "Children who bully: assess for home violence, behaviour disorders; positive behaviour support. Treat anxiety/depression in victims; refer if moderate–severe or self-harm.",
        options: [
          { t: "Assess her for home violence and behaviour problems; positive behaviour support", ok: true, why: "The chapter's approach to children who bully.", ref: "Bullying chapter (expert opinion)" },
          { t: "Expel and no assessment", ok: false, harm: 15, why: "Assess underlying causes." },
          { t: "Beat her", ok: false, harm: 30, why: "Violence models aggression." },
          { t: "Ignore", ok: false, harm: 15, why: "Bullying always needs action." }
        ] }
    ],
    debrief: `<ul><li>Bullying: <b>repeated harm + power imbalance</b>; physical, verbal, social, cyber, sexual; hostel ragging.</li>
      <li>Presents as aches, school refusal, falling grades, avoiding the phone.</li>
      <li><b>Believe, praise, no blame</b>; involve family and school; save screenshots, block, report, don't reply.</li>
      <li>Sexual images/threats → school and police; screen depression/self-harm; assess the child who bullies.</li></ul>`
  });

  /* ===================== 3. Childhood grief ===================== */
  add({
    id: "grief-6y-mother-sleeping-not-your-fault", chapter: "childhood-grief", chapterTitle: "Grief in children",
    title: "When is Ama coming back?", teaser: "A 6-year-old girl's mother died 2 months ago. The family told her 'Ama is sleeping'. Now she is afraid to sleep, wets the bed again, clings to her father, and asks if Ama died because she was naughty. The 49-day rites are over.", specialty: "Paediatrics", hue: 270, level: 3, diff: 5, band: 6,
    badge: "Not Sleeping", diagnosis: "Normal childhood grief, complicated by euphemism and guilt",
    patient: "Girl, 6", setting: "Paediatric OPD, district hospital",
    vitals: { Sleep: "afraid to sleep", Bedwetting: "returned", Mood: "clingy", "Self-harm talk": "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Confusion and guilt prolong distress." },
    objectives: [
      { t: "Understand her", stages: [3, 4] },
      { t: "Support", stages: [5, 6] },
      { t: "More than grief", stages: [7] }
    ],
    pitfalls: [
      { id: "euph", t: "Euphemisms / hiding the truth." },
      { id: "med", t: "Medicating normal grief." }
    ],
    intro: "<p>Told <b>'Ama is sleeping'</b>; now afraid to sleep, bedwetting, <b>guilt</b>.</p>",
    stages: [
      { type: "history", q: "Ask (child and carer).", hint: "Each step takes about 1 minute.", items: [
        { t: "What she was told, sleep, school, guilt, intrusive memories, self-harm talk", a: "<b>Told mother is 'sleeping'; afraid to fall asleep; bedwetting; clingy; asks if it was her fault; no intrusive memories; no self-harm talk; father struggling.</b>", k: "key", min: 1, why: "What was said; regression; guilt; PTSD or depression features.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "General, growth, urine", a: "<b>Well, normal growth.</b>", k: "key", min: 1, why: "Exclude a physical cause for bedwetting.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "School report; urine dipstick", tier: 1, tat: 30, a: "<b>Quieter in class; urine normal.</b>", k: "key", why: "Talk to child and carer; school report.", sec: "invest" }
      ] },
      { type: "choose", tag: "Understanding", q: "What does a 6-year-old understand?", sec: "glance",
        teach: "Under 5: not permanent; may expect return. 5–9: grasping finality; magical thinking, guilt. 10+: adult-like; hides feelings.",
        options: [
          { t: "Beginning to grasp finality, with magical thinking and guilt", ok: true, why: "The chapter's 5–9 year stage.", ref: "Childhood grief chapter (guides)" },
          { t: "Understands fully like an adult", ok: false, harm: 10, why: "Adult-like understanding comes at 10+." },
          { t: "Understands nothing", ok: false, harm: 10, why: "5–9-year-olds begin to understand." },
          { t: "Too young to grieve", ok: false, harm: 15, why: "Children grieve; signs are regression and clinginess." }
        ] },
      { type: "choose", tag: "Words", q: "What should the family say?", sec: "manage",
        teach: "Be honest, use simple words; avoid 'sleeping' or 'gone away'; reassure it's not your fault.",
        options: [
          { t: "Ama died; her body stopped working; it was not your fault", ok: true, why: "Honest simple words and guilt reassurance.", ref: "Childhood grief chapter (guides)" },
          { t: "Keep saying she's sleeping", ok: false, harm: 20, pit: "euph", why: "Saying 'sleeping' causes fear of sleep." },
          { t: "She has gone away on a trip", ok: false, harm: 20, pit: "euph", why: "Euphemisms confuse children." },
          { t: "Don't talk about it", ok: false, harm: 15, pit: "euph", why: "Honest information helps." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "Support — select all.", sec: "populations",
        teach: "Honest information, routine, memory boxes, rituals (include children in Buddhist rites age-appropriately); support the surviving parent; specialist bereavement support if needed.",
        options: [
          { t: "Keep her usual routine", ok: true, why: "A familiar routine gives security.", ref: "Childhood grief chapter (guides)" },
          { t: "A memory box and including her in prayers and rites", ok: true, why: "Memories and rituals help.", ref: "Childhood grief chapter (guides; local adaptation)" },
          { t: "Support her father", ok: true, why: "The surviving parent needs support.", ref: "Childhood grief chapter (expert opinion)" },
          { t: "Remove all photos of her mother", ok: false, harm: 15, pit: "euph", why: "Memories help, not erasure." }
        ] },
      { type: "choose", tag: "Behaviour", q: "Why the bedwetting and clinginess?", sec: "patho",
        teach: "Grief behaviour: regression, sleep problems, school difficulty, anger; bedwetting, clinginess, irritability, withdrawal, somatic complaints.",
        options: [
          { t: "Normal grief regression", ok: true, why: "The chapter lists regression and bedwetting.", ref: "Childhood grief chapter (guides)" },
          { t: "Naughtiness to punish", ok: false, harm: 15, why: "It's grief, not misbehaviour." },
          { t: "A kidney disease", ok: false, harm: 10, why: "Urine normal; grief explains it." },
          { t: "Needs desmopressin", ok: false, harm: 15, pit: "med", why: "Grief regression is supported, not medicated." }
        ] },
      { type: "choose", tag: "More than grief", q: "Which would need urgent assessment?", sec: "drugs",
        teach: "Intrusive memories, avoidance → PTSD; persistent low mood → depression; self-harm talk → urgent assessment. Drugs not for normal grief.",
        options: [
          { t: "Talk of self-harm", ok: true, why: "Self-harm talk needs urgent assessment.", ref: "Childhood grief chapter (expert opinion)" },
          { t: "Crying on her mother's birthday", ok: false, harm: 10, why: "Crying on anniversaries is normal grief." },
          { t: "Asking questions about death", ok: false, harm: 10, why: "Asking questions is normal and healthy." },
          { t: "Give antidepressants for normal grief", ok: false, harm: 20, pit: "med", why: "Drugs aren't for normal grief." }
        ] }
    ],
    debrief: `<ul><li>Under 5: not permanent; <b>5–9: grasping finality, magical thinking, guilt</b>; 10+: hides feelings.</li>
      <li><b>Honest, simple words</b>; avoid 'sleeping' or 'gone away'; 'not your fault'.</li>
      <li>Routine, memory boxes, include in rites; support the surviving parent.</li>
      <li>Refer: PTSD features, persistent low mood, <b>self-harm talk (urgent)</b>; no drugs for normal grief.</li></ul>`
  });

  /* ===================== 4. Gaming disorder ===================== */
  add({
    id: "gaming-17y-nights-loot-adhd", chapter: "gaming-disorder", chapterTitle: "Gaming disorder (problem gaming)",
    title: "Gaming until dawn", teaser: "A 17-year-old has gamed on his phone through most nights for over a year. He has stopped going to school, explodes when the phone is taken, has spent his tuition money on in-game loot boxes, and no longer meets friends. His parents want a medicine to stop it.", specialty: "Adolescent mental health", hue: 160, level: 3, diff: 5, band: 6,
    badge: "Device-Free Bedroom", diagnosis: "Gaming disorder (ICD-11) with possible ADHD and gambling features",
    patient: "Boy, 17", setting: "Psychiatry OPD, JDWNRH",
    vitals: { Sleep: "3–4 h", School: "stopped", Mood: "low", Spending: "loot boxes" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "School loss and family conflict deepen." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Comorbidity and medicine", stages: [7] }
    ],
    pitfalls: [
      { id: "med", t: "Medicine for gaming itself." },
      { id: "miss", t: "Missing comorbidity." }
    ],
    intro: "<p>Night gaming for <b>over a year</b>, school stopped, rage when stopped, <b>loot-box spending</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Control, priority, harm, duration, mood, attention, gambling, substances", a: "<b>Can't cut down; gaming over school, friends and meals; continued despite failing and fights; over 1 year; low mood; inattentive since primary school; loot-box spending; no substances.</b>", k: "key", min: 1, why: "ICD-11 features; screen mood, ADHD, gambling, substances.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sleep, weight, neck/wrist, eyes, mood", a: "<b>Tired, weight down; neck and wrist pain; dry eyes; low mood; no suicidal thoughts.</b>", k: "key", min: 1, why: "Physical effects: poor sleep, weight change, neck/wrist pain, dry eyes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Mood and ADHD screening", tier: 2, tat: 60, a: "<b>Mild depression; ADHD symptoms since childhood.</b>", k: "key", why: "Screen depression and ADHD.", sec: "ddx" }
      ] },
      { type: "choose", tag: "ICD-11", multi: true, q: "ICD-11 gaming disorder features — select all.", sec: "glance",
        teach: "Impaired control; increasing priority over other activities; continuation despite harm; significant impairment; usually ≥ 12 months.",
        options: [
          { t: "Impaired control", ok: true, why: "This is a core ICD-11 feature.", ref: "Gaming disorder chapter (ICD-11)" },
          { t: "Increasing priority over other activities", ok: true, why: "This is a core ICD-11 feature.", ref: "Gaming disorder chapter (ICD-11)" },
          { t: "Continuation despite harm, usually for ≥ 12 months", ok: true, why: "Core feature and duration.", ref: "Gaming disorder chapter (ICD-11)" },
          { t: "Any gaming over 1 hour a day", ok: false, harm: 10, why: "Hours alone don't define the disorder." }
        ] },
      { type: "choose", tag: "Why", q: "Why did it develop?", sec: "patho",
        teach: "Reward design (levels, loot boxes), social pressure, escape from stress, boredom or depression; ADHD increases risk.",
        options: [
          { t: "Game reward design plus escape from low mood, with ADHD adding risk", ok: true, why: "The chapter's contributors.", ref: "Gaming disorder chapter (expert opinion)" },
          { t: "Weak character", ok: false, harm: 15, why: "Not a contributor; blame harms engagement." },
          { t: "Phone radiation", ok: false, harm: 10, why: "Phone radiation is not a mechanism." },
          { t: "Only bad parenting", ok: false, harm: 10, why: "There are multiple contributors." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Management — select all.", sec: "manage",
        teach: "Motivational conversation; agreed limits; device-free bedroom and meals; replace with sport, social and family activities; CBT and family therapy; refer if severe or comorbid; treat depression/ADHD.",
        options: [
          { t: "Motivational conversation and agreed limits", ok: true, why: "Engages rather than confronts.", ref: "Gaming disorder chapter (expert opinion)" },
          { t: "Device-free bedroom and meals; replace with sport and social activities", ok: true, why: "Listed practical measures.", ref: "Gaming disorder chapter (expert opinion)" },
          { t: "CBT and family therapy", ok: true, why: "These are the listed therapies.", ref: "Gaming disorder chapter (expert opinion)" },
          { t: "Smash the phone and lock him in", ok: false, harm: 20, why: "Confrontation worsens conflict." }
        ] },
      { type: "choose", tag: "Loot boxes", q: "His loot-box spending?", sec: "ddx",
        teach: "Gambling disorder: in-game betting (see gambling-disorder). Substance use co-use.",
        options: [
          { t: "Screen for gambling disorder", ok: true, why: "In-game betting overlaps gambling.", ref: "Gaming disorder chapter" },
          { t: "Ignore — it's just a game", ok: false, harm: 15, pit: "miss", why: "Spending tuition money suggests gambling." },
          { t: "Give him more money", ok: false, harm: 15, why: "Reinforces the behaviour." },
          { t: "Police", ok: false, harm: 10, why: "Clinical assessment first." }
        ] },
      { type: "choose", tag: "Medicine", q: "The parents ask for a medicine.", sec: "drugs",
        teach: "No drug treats gaming disorder; treat co-occurring depression (fluoxetine) or ADHD per specialist. Unemployed youth: vocational support.",
        options: [
          { t: "No drug treats gaming disorder; treat his depression and ADHD through the specialist", ok: true, why: "The chapter's medicine position.", ref: "Gaming disorder chapter (expert opinion)" },
          { t: "Diazepam at night", ok: false, harm: 25, pit: "med", why: "No drug treats gaming disorder." },
          { t: "Antipsychotic", ok: false, harm: 25, pit: "med", why: "An antipsychotic is not indicated." },
          { t: "Ignore the ADHD", ok: false, harm: 15, pit: "miss", why: "Comorbid ADHD should be treated." }
        ] }
    ],
    debrief: `<ul><li>ICD-11: <b>impaired control, increasing priority, continuation despite harm</b>, impairment, usually ≥ 12 months.</li>
      <li>Contributors: reward design, escape from stress/depression; ADHD raises risk.</li>
      <li>Motivational talk, agreed limits, <b>device-free bedroom and meals</b>, replacement activities, CBT/family therapy.</li>
      <li>Screen gambling (loot boxes); no drug for gaming — treat depression/ADHD.</li></ul>`
  });

  /* ===================== 5. Areca nut (doma) ===================== */
  add({
    id: "doma-monk-no-tobacco-osmf-quit", chapter: "areca-nut-doma-use", chapterTitle: "Areca nut (doma) use: health effects and quitting",
    title: "Only doma, no tobacco", teaser: "A 35-year-old monk chews doma 15 times a day to stay alert during long prayers. He says it's safe because he uses no tobacco. He now has burning with chilli and can't open his mouth as wide. His cheeks feel stiff.", specialty: "Primary care / Oral health", hue: 120, level: 3, diff: 5, band: 6,
    badge: "Doma Alone Is Not Safe", diagnosis: "Areca nut dependence with oral submucous fibrosis",
    patient: "Man, 35", setting: "OPD, district hospital",
    vitals: { Mucosa: "blanched, fibrous bands", Opening: "reduced", Patches: "none", Teeth: "red-black stain" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued chewing progresses OSMF toward cancer." },
    objectives: [
      { t: "Recognise harm", stages: [3, 4] },
      { t: "Quit", stages: [5, 6] },
      { t: "Groups", stages: [7] }
    ],
    pitfalls: [
      { id: "safe", t: "Accepting 'doma alone is safe'." },
      { id: "med", t: "Unproven medicine." }
    ],
    intro: "<p>Doma <b>without tobacco</b>, 15 times daily; <b>burning with chilli, stiff cheeks, reduced opening</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Form, frequency, triggers, tobacco, alcohol, craving", a: "<b>Doma (areca, betel leaf, lime) 15 times daily for alertness; offered socially; no tobacco or alcohol; irritable and craving when he stops.</b>", k: "key", min: 1, why: "Form, triggers, dependence; tobacco and alcohol.", sec: "presentation" }
      ] },
      { type: "exam", q: "Look in the mouth.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mucosa, opening, patches, teeth, gums", a: "<b>Blanched leathery mucosa with fibrous bands; reduced opening; no white or red patches; red-black staining; gum disease.</b>", k: "key", min: 1, why: "Look in the mouth every visit: OSMF, leukoplakia, staining.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Dental/oral surgery assessment", tier: 2, tat: 240, a: "<b>OSMF confirmed; no dysplastic lesion seen.</b>", k: "key", why: "Refer persistent lesions.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Safe?", q: "Is 'doma only' safe?", sec: "glance",
        teach: "Areca nut in any form causes oral submucous fibrosis; 'doma only' without tobacco is not safe. Effects: OSMF, leukoplakia, erythroplakia, cancer; gum disease; dependence.",
        options: [
          { t: "No — areca nut alone causes OSMF and oral cancer", ok: true, why: "The chapter is clear doma without tobacco is not safe.", ref: "Areca nut chapter [1]" },
          { t: "Yes — only tobacco causes harm", ok: false, harm: 25, pit: "safe", why: "Areca itself causes OSMF." },
          { t: "Only gutkha is harmful", ok: false, harm: 20, pit: "safe", why: "Any form of areca nut is harmful." },
          { t: "Safe if under 20 a day", ok: false, harm: 20, pit: "safe", why: "No safe level of chewing is given." }
        ] },
      { type: "choose", tag: "How", q: "How does doma cause OSMF?", sec: "patho",
        teach: "Arecoline and areca alkaloids stimulate fibroblasts and collagen cross-linking (OSMF); nitrosamines and reactive oxygen from lime and nut damage DNA; repeated friction.",
        options: [
          { t: "Arecoline stimulates fibroblasts and collagen cross-linking", ok: true, why: "This is the mechanism the chapter gives.", ref: "Areca nut chapter" },
          { t: "Heat from chewing", ok: false, harm: 10, why: "Arecoline-driven fibrosis is the mechanism." },
          { t: "Infection", ok: false, harm: 10, why: "OSMF is not an infective process." },
          { t: "Vitamin deficiency only", ok: false, harm: 10, why: "Areca alkaloids cause it." }
        ] },
      { type: "choose", tag: "Quit", multi: true, q: "Helping him stop — select all.", sec: "manage",
        teach: "Ask, advise clearly ('doma causes mouth cancer, even without tobacco'), assess readiness, assist with quit date, arrange follow-up (5A's); plan substitutes for triggers (sugar-free gum, cardamom, cloves, water); withdrawal peaks first weeks; look in mouth every visit.",
        options: [
          { t: "Clear advice: doma causes mouth cancer even without tobacco", ok: true, why: "The chapter's advice wording.", ref: "Areca nut chapter (5A's)" },
          { t: "Set a quit date and follow-up", ok: true, why: "Assist and arrange (5A's).", ref: "Areca nut chapter" },
          { t: "Plan substitutes — sugar-free gum, cardamom, cloves, water — for triggers", ok: true, why: "Listed trigger substitutes.", ref: "Areca nut chapter (expert opinion)" },
          { t: "Switch to supari", ok: false, harm: 20, pit: "safe", why: "Supari is still areca nut, just sweetened." }
        ] },
      { type: "choose", tag: "Medicine", q: "Is there a medicine for doma craving?", sec: "drugs",
        teach: "No medicine is proven for areca dependence. If tobacco is also used, nicotine replacement applies.",
        options: [
          { t: "No proven medicine — behavioural support and follow-up", ok: true, why: "The chapter says none is proven.", ref: "Areca nut chapter (expert opinion)" },
          { t: "Nicotine patches", ok: false, harm: 15, pit: "med", why: "Only if tobacco is also used." },
          { t: "Diazepam", ok: false, harm: 20, pit: "med", why: "Not proven; dependence risk." },
          { t: "Vitamin tablets cure it", ok: false, harm: 15, pit: "med", why: "Not a treatment for dependence." }
        ] },
      { type: "choose", tag: "Groups", q: "Who else to target?", sec: "populations",
        teach: "Adolescents: prevent initiation, school education; pregnancy: advise stopping (low birth weight); monks, drivers, shift workers use for alertness. Supari marketed to children.",
        options: [
          { t: "Adolescents (prevent initiation), pregnant women, drivers and shift workers", ok: true, why: "The chapter's special groups.", ref: "Areca nut chapter (expert opinion)" },
          { t: "Only older men", ok: false, harm: 10, why: "Chewing often starts in adolescence." },
          { t: "Nobody — it's cultural", ok: false, harm: 15, pit: "safe", why: "Cultural use still harms." },
          { t: "Give children supari instead", ok: false, harm: 20, pit: "safe", why: "Supari is areca marketed to children." }
        ] }
    ],
    debrief: `<ul><li><b>Areca in any form — doma, gutkha, supari — causes OSMF and oral cancer, even without tobacco.</b></li>
      <li>Arecoline drives fibrosis; dependence with craving and irritability.</li>
      <li>5A's: ask, advise clearly, assess, assist (quit date, substitutes), arrange; look in the mouth every visit.</li>
      <li>No proven medicine; target adolescents, pregnancy, drivers, monks and shift workers.</li></ul>`
  });
})();
