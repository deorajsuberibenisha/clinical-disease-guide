/* Clinical Quest cases, set 415 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — prevention and public
   health in practice (batch 3, set 5). A quarry where silicosis and TB cluster, an adolescent clinic that talks only
   to parents, tobacco users told to 'cut down', an STI clinic on the old ceftriaxone dose that never treats
   partners, and a riverside district where drowning victims get abdominal thrusts and go home early. Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js); the STG's 250 mg gonorrhoea dose is
   flagged against WHO 2024. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Occupational health ===================== */
  add({
    id: "hod-quarry-silica-tb-cluster-hierarchy-controls", chapter: "occupational-health", chapterTitle: "Occupational Health — Work-Related Disease",
    title: "Five quarry workers with TB", teaser: "Five workers from one stone-crushing quarry were diagnosed with TB this year, two with silicosis on X-ray. No doctor recorded an occupation. The quarry's only control is cloth masks. Tunnel workers at the hydropower site have never had hearing checks, and a farmer collapsed after spraying pesticide.", specialty: "Occupational health / Public health / Leadership", hue: 35, level: 3, diff: 5, band: 7,
    badge: "Ask About the Job", diagnosis: "Occupational silica–TB cluster and missing workplace controls",
    patient: "A district's occupational health response", setting: "Quarry and hydropower site",
    vitals: { "TB at one quarry": "5", Silicosis: "2", "Occupation recorded": "never", "Hearing checks": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Exposure continues every working day until controls change." },
    objectives: [
      { t: "Recognise work-related disease", stages: [3, 4] },
      { t: "Control exposure", stages: [5] },
      { t: "Surveillance", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "history", t: "No occupational history or no TB screening." },
      { id: "control", t: "Relying on masks alone." }
    ],
    intro: "<p><b>A TB cluster at a quarry</b> with no occupational histories and cloth masks as the only control.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The TB cases", a: "<b>All from the same stone-crushing site; occupation never written in notes.</b>", k: "key", min: 1, why: "No occupational history means the cause is missed and exposure continues.", sec: "pearls" },
        { t: "Silicosis cases", a: "<b>Two with nodular X-ray changes treated for TB without silicosis recognised.</b>", k: "key", min: 1, why: "Silica causes silicosis, TB and lung cancer.", sec: "glance" }
      ] },
      { type: "exam", q: "Site visit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Controls", a: "<b>Dry crushing; cloth masks; no water sprays; tunnel noise loud enough to shout.</b>", k: "key", min: 1, why: "Masks give limited protection; engineering controls come first.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Workers exposed", tier: 1, tat: 60, a: "<b>About 200 quarry and tunnel workers; none screened.</b>", k: "key", why: "Shows the surveillance gap.", sec: "glance" }
      ] },
      { type: "choose", tag: "History", q: "What should every clinician ask?", sec: "glance",
        teach: "Job, tasks, exposures now and before, symptoms better away from work? Silica: quarrying, stone cutting, tunnelling, construction → silicosis, TB, lung cancer.",
        options: [
          { t: "Job, tasks and exposures now and before, and whether symptoms improve away from work", ok: true, why: "Finds the cause and stops ongoing exposure.", ref: "occupational-health chapter" },
          { t: "Occupation is irrelevant to TB", ok: false, harm: 15, pit: "history", why: "Silica greatly raises TB risk." },
          { t: "Ask only if the patient raises work", ok: false, harm: 15, pit: "history", why: "Patients rarely link work and illness." },
          { t: "Record 'labourer' only", ok: false, harm: 10, pit: "history", why: "Tasks and exposures matter." }
        ] },
      { type: "choose", tag: "Cluster", q: "Several quarry workers with TB.", sec: "scenarios",
        teach: "Occupational cluster — report, screen co-workers. Silica-exposed workers with cough or weight loss need TB screening (TST/IGRA, sputum).",
        options: [
          { t: "Report the cluster and screen all co-workers for TB and silicosis", ok: true, why: "Finds cases early and drives workplace change.", ref: "occupational-health chapter" },
          { t: "Treat the five and move on", ok: false, harm: 15, pit: "history", why: "Co-workers stay unscreened." },
          { t: "Treat silicosis without TB screening", ok: false, harm: 15, pit: "history", why: "Skipping TB screening means missed TB." },
          { t: "Close the quarry without a plan", ok: false, harm: 5, why: "Controls and surveillance protect jobs and health." }
        ] },
      { type: "choose", tag: "Controls", q: "How should dust be controlled?", sec: "glance",
        teach: "Hierarchy: eliminate → substitute → engineer → administrative → PPE (last). Can't afford to leave: wet methods, fitted respirator, surveillance, TB screening.",
        options: [
          { t: "Follow the hierarchy: wet crushing and dust extraction first, then work rotation, with fitted respirators last", ok: true, why: "Engineering controls protect better than masks.", ref: "ILO; occupational-health chapter" },
          { t: "Cloth masks are enough", ok: false, harm: 15, pit: "control", why: "Cloth masks give limited protection." },
          { t: "Tell workers to quit", ok: false, harm: 10, pit: "control", why: "Reduce exposure for those who must stay." },
          { t: "PPE first, engineering later", ok: false, harm: 10, pit: "control", why: "PPE is the last line of control." }
        ] },
      { type: "choose", tag: "Noise", multi: true, q: "Surveillance — select all.", sec: "glance",
        teach: "Noise over 85 dB damages hearing (first at 4 kHz) — protection needed. Pesticide sprayers: organophosphate poisoning risk. Work-related disease: COPD, stroke, heart disease, injuries.",
        options: [
          { t: "Hearing protection and audiometry for tunnel workers over 85 dB", ok: true, why: "Noise damages hearing first at 4 kHz.", ref: "occupational-health chapter" },
          { t: "Regular TB and chest screening for silica workers", ok: true, why: "Silica raises TB and silicosis risk.", ref: "occupational-health chapter" },
          { t: "Pesticide safety training for farmers", ok: true, why: "Prevents organophosphate poisoning.", ref: "occupational-health chapter" },
          { t: "No checks until symptoms appear", ok: false, harm: 15, pit: "history", why: "Hearing loss and silicosis are permanent." }
        ] },
      { type: "choose", tag: "Farmer", q: "A farmer collapses after spraying.", sec: "scenarios",
        teach: "Farmer collapses after spraying: organophosphate poisoning — see poisoning.",
        options: [
          { t: "Treat as organophosphate poisoning (atropine to a dry chest) and review spraying practice", ok: true, why: "Occupational exposure is a common cause.", ref: "occupational-health chapter" },
          { t: "Assume heat exhaustion", ok: false, harm: 20, pit: "history", why: "Calling it heat exhaustion misses poisoning." },
          { t: "Send home to rest", ok: false, harm: 20, pit: "history", why: "Untreated poisoning can kill." },
          { t: "Treat as a stroke without asking about work", ok: false, harm: 15, pit: "history", why: "The occupational history gives the answer." }
        ] }
    ],
    debrief: `<ul><li><b>Ask about the job</b>: tasks, exposures, better away from work?</li>
      <li>Silica → silicosis, <b>TB</b>, lung cancer; report clusters, screen co-workers.</li>
      <li>Hierarchy: eliminate → substitute → <b>engineer (wet methods)</b> → admin → PPE last.</li>
      <li>Noise >85 dB → protection and audiometry; pesticide safety.</li></ul>`
  });

  /* ===================== 2. Adolescent health ===================== */
  add({
    id: "hod-adolescent-clinic-alone-heeadsss-confidential-ccpa", chapter: "adolescent-health", chapterTitle: "Adolescent Health: Puberty, Periods & Risk Behaviours",
    title: "Talking only to the parents", teaser: "Your youth-friendly clinic sees teenagers only with parents present. A 16-year-old later attempted suicide; nobody had asked her alone. A 15-year-old's 'irritability' was 'just a teenager' until she disclosed abuse by a much older man. A boy promised total secrecy then had his disclosure reported without warning.", specialty: "Adolescent medicine / Leadership", hue: 280, level: 3, diff: 5, band: 7,
    badge: "See the Teenager Alone", diagnosis: "Adolescent clinic practice failures",
    patient: "A youth-friendly clinic", setting: "District hospital",
    vitals: { "Seen alone": "never", "Missed suicide risk": "1", "Missed abuse": "1", "Broken promise of secrecy": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Hidden risks in teenagers emerge as suicide attempts, abuse and pregnancy." },
    objectives: [
      { t: "Structure the visit", stages: [3, 4] },
      { t: "Confidentiality and its limits", stages: [5, 6] },
      { t: "Prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "parent", t: "Talking only to parents or not asking about suicide." },
      { id: "secret", t: "Promising total secrecy or not reporting abuse." }
    ],
    intro: "<p><b>A youth clinic</b> that never sees teenagers alone, missing suicide risk and abuse.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The suicide attempt", a: "<b>16-year-old seen twice with her mother for headaches; never asked alone about mood or suicide.</b>", k: "key", min: 1, why: "See the young person alone and ask directly about suicide.", sec: "pearls" },
        { t: "The broken promise", a: "<b>Boy told 'everything stays secret'; later disclosure of abuse reported without explanation.</b>", k: "key", min: 1, why: "Explain limits of confidentiality at the start.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic visit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Room and process", a: "<b>One shared consultation; no private time; no HEEADSSS.</b>", k: "key", min: 1, why: "A private conversation is the most powerful tool.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Adolescent risks", tier: 1, tat: 60, a: "<b>Anaemia in 29% of adolescent girls; alcohol, doma and baba common.</b>", k: "key", why: "Shapes screening and prevention.", sec: "glance" }
      ] },
      { type: "choose", tag: "Visit", q: "Structure of an adolescent visit?", sec: "glance",
        teach: "See the young person alone for part of it; explain that what they say stays private unless someone is at risk of serious harm. HEEADSSS: Home, Education/Employment, Eating, Activities, Drugs, Sexuality, Suicide/depression, Safety. Parent refuses to leave: explain it's routine; offer short private time at the end.",
        options: [
          { t: "Private time alone with the young person, explaining the limits of confidentiality, and a HEEADSSS assessment", ok: true, why: "Teenagers disclose risks when seen alone.", ref: "adolescent-health chapter" },
          { t: "Talk only to the parent", ok: false, harm: 20, pit: "parent", why: "With only parents present, risks stay hidden." },
          { t: "Skip suicide questions to avoid upsetting them", ok: false, harm: 20, pit: "parent", why: "Skipping suicide questions misses risk." },
          { t: "Insist the parent leaves at once", ok: false, harm: 5, why: "Explain it's routine and offer private time at the end." }
        ] },
      { type: "choose", tag: "Irritable", q: "A 15-year-old is 'irritable' and withdrawn.", sec: "pearls",
        teach: "Labelling irritability as 'just a teenager' misses depression — use PHQ-9. Red flags: suicidal thoughts, self-harm, abuse, pregnancy, heavy drinking or drugs, weight loss with restriction.",
        options: [
          { t: "PHQ-9 and HEEADSSS alone with her, including safety and abuse", ok: true, why: "Irritability may be depression or a sign of abuse.", ref: "adolescent-health chapter" },
          { t: "It's just being a teenager", ok: false, harm: 20, pit: "parent", why: "Missed depression and abuse." },
          { t: "Tell the parents to be stricter", ok: false, harm: 15, pit: "parent", why: "Stricter parenting misses the cause." },
          { t: "Antidepressant without assessment", ok: false, harm: 15, why: "Assess before any antidepressant." }
        ] },
      { type: "choose", tag: "Limits", q: "What do you say about confidentiality?", sec: "pearls",
        teach: "Promising total secrecy breaks trust when you must report — explain limits at the start: private unless someone is at risk of serious harm.",
        options: [
          { t: "'What you tell me stays private unless someone is at risk of serious harm — then I'll tell you first what I need to do'", ok: true, why: "Honest limits keep trust when reporting is needed.", ref: "adolescent-health chapter" },
          { t: "'Everything stays secret, always'", ok: false, harm: 15, pit: "secret", why: "Breaks trust when you must report." },
          { t: "'I tell your parents everything'", ok: false, harm: 15, pit: "parent", why: "Teenagers stop disclosing." },
          { t: "Say nothing about confidentiality", ok: false, harm: 10, pit: "secret", why: "Uncertainty prevents disclosure." }
        ] },
      { type: "choose", tag: "Abuse", multi: true, q: "Contraception request and older partner — select all.", sec: "scenarios",
        teach: "15-year-old asks for contraception, not to tell parents: assess maturity, coercion and abuse; confidential care where lawful; encourage family involvement. Sexual activity with a much older partner: possible abuse — explain limits; report under the Child Care and Protection Act 2011 (s.60) to police or child welfare officer; helpline 1098.",
        options: [
          { t: "Assess maturity, coercion and abuse, and provide confidential care where lawful", ok: true, why: "Meets her needs while screening for harm.", ref: "adolescent-health chapter" },
          { t: "A much older partner: explain the limits and report under the Child Care and Protection Act", ok: true, why: "The law requires reporting child abuse.", ref: "CCPA 2011 s.60" },
          { t: "Encourage family involvement where safe", ok: true, why: "Family support helps when it's safe.", ref: "adolescent-health chapter" },
          { t: "Refuse contraception and call the parents", ok: false, harm: 15, pit: "parent", why: "Pushes her away from care." }
        ] },
      { type: "choose", tag: "Prevention", q: "Prevention for adolescents?", sec: "glance",
        teach: "HPV vaccine at 12 years (2 doses, 6 months apart, girls and boys); Td at 13. Anaemia 29% in girls — above WHO 20% threshold for intermittent IFA. Ask about alcohol (ara, bangchang) and doma. Period pain: NSAID from 1–2 days before.",
        options: [
          { t: "HPV vaccine at 12 (two doses, girls and boys), Td at 13, intermittent IFA for girls, and asking about alcohol and doma", ok: true, why: "Prevention is easiest in adolescence.", ref: "Bhutan EPI; WHO" },
          { t: "HPV vaccine for girls only", ok: false, harm: 10, why: "Bhutan vaccinates girls and boys." },
          { t: "No IFA — anaemia is rare", ok: false, harm: 10, why: "29% of adolescent girls are anaemic." },
          { t: "Don't ask about alcohol — too young", ok: false, harm: 10, pit: "parent", why: "Substance use begins in adolescence." }
        ] }
    ],
    debrief: `<ul><li><b>See the teenager alone</b>; HEEADSSS; ask directly about suicide; PHQ-9 for irritability.</li>
      <li>Explain confidentiality <b>and its limits</b> at the start.</li>
      <li>Older partner = possible abuse → report under CCPA 2011 s.60; helpline 1098.</li>
      <li>HPV at 12 (girls and boys), Td at 13, IFA for girls; ask about ara and doma.</li></ul>`
  });

  /* ===================== 3. Tobacco ===================== */
  add({
    id: "hod-tobacco-5as-quit-date-baba-mouth-exam", chapter: "tobacco-dependence", chapterTitle: "Tobacco dependence and quitting",
    title: "Just cut down", teaser: "Your hospital's tobacco audit: tobacco use recorded in 10% of notes, smokers after heart attacks told to 'cut down', baba chewers never asked or examined (one had an oral cancer found late), and no follow-up after advice. NEML has no nicotine replacement or varenicline.", specialty: "Public health / Medicine / Leadership", hue: 90, level: 3, diff: 5, band: 7,
    badge: "Quit Date, Not Cut Down", diagnosis: "Tobacco cessation service gaps",
    patient: "A hospital's tobacco cessation", setting: "District hospital",
    vitals: { "Tobacco recorded": "10%", "'Cut down' advice": "common", "Chewers examined": "never", "Follow-up": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every visit without advice is a missed chance to quit." },
    objectives: [
      { t: "Ask and advise", stages: [3, 4] },
      { t: "Assist", stages: [5] },
      { t: "Chewers and relapse", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "ask", t: "Not asking or advising cutting down." },
      { id: "chew", t: "Ignoring chewing tobacco or under-treating." }
    ],
    intro: "<p><b>A tobacco service</b> that rarely asks, advises cutting down and never examines chewers.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The oral cancer", a: "<b>Young man chewing baba with doma 20 times a day; mouth never examined; ulcer found at 6 months.</b>", k: "key", min: 1, why: "Ask about all forms and examine the mouth.", sec: "pearls" },
        { t: "Post-MI advice", a: "<b>'Try to cut down'; no quit date; no follow-up.</b>", k: "key", min: 1, why: "Cutting down rarely leads to quitting.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check resources.", hint: "Each step takes about 1 minute.", items: [
        { t: "Medicines", a: "<b>No NRT, varenicline or bupropion on NEML.</b>", k: "key", min: 1, why: "Counselling and follow-up are the main tools.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Who uses tobacco?", tier: 1, tat: 60, a: "<b>Chewing tobacco common in young men, often with doma; regulated sale since 2021.</b>", k: "key", why: "Targets screening.", sec: "glance" }
      ] },
      { type: "choose", tag: "5 A's", q: "Framework for every visit?", sec: "glance",
        teach: "Ask about tobacco, Advise quitting clearly, Assess readiness, Assist with quit date (within 2 weeks) and medicines, Arrange follow-up in the first week (5 A's).",
        options: [
          { t: "Ask, Advise clearly to quit, Assess readiness, Assist with a quit date within 2 weeks, and Arrange follow-up in the first week", ok: true, why: "The 5 A's increase quit rates.", ref: "Merck; tobacco-dependence chapter" },
          { t: "Ask only if the patient has lung disease", ok: false, harm: 15, pit: "ask", why: "Asking selectively wastes chances to help." },
          { t: "Advise cutting down", ok: false, harm: 15, pit: "ask", why: "Rarely leads to quitting." },
          { t: "Advice without follow-up", ok: false, harm: 10, pit: "ask", why: "Follow-up in the first week matters." }
        ] },
      { type: "choose", tag: "Post-MI", q: "A smoker after a heart attack wants to quit.", sec: "scenarios",
        teach: "Combination NRT; quit date now; cardiac rehab. Combination NRT is as effective as varenicline. Single low-dose NRT is under-treatment. NEML lacks NRT — counselling, behavioural support, MoH cessation services.",
        options: [
          { t: "Quit date now, counselling and behavioural support, combination NRT if obtainable, and cardiac rehab", ok: true, why: "Quitting is the most powerful secondary prevention.", ref: "tobacco-dependence chapter" },
          { t: "Cut down to 5 a day", ok: false, harm: 15, pit: "ask", why: "Rarely leads to quitting." },
          { t: "Single low-dose patch only", ok: false, harm: 10, pit: "chew", why: "A single low-dose patch is under-treatment." },
          { t: "Wait until he feels ready next year", ok: false, harm: 15, pit: "ask", why: "He is ready now; set the date." }
        ] },
      { type: "choose", tag: "Chewers", multi: true, q: "Chewing tobacco — select all.", sec: "glance",
        teach: "Smokeless tobacco is not a safe alternative. Chewers: check the mouth. Young man chewing baba, not ready: brief advice; check mouth; offer help next visit.",
        options: [
          { t: "Ask about baba, khaini and doma, not just smoking", ok: true, why: "Chewing is common and causes oral cancer.", ref: "tobacco-dependence chapter" },
          { t: "Examine the mouth of every chewer", ok: true, why: "Mouth examination finds oral cancer early.", ref: "tobacco-dependence chapter" },
          { t: "Brief advice even if not ready, offering help next visit", ok: true, why: "Readiness to quit changes over time.", ref: "tobacco-dependence chapter" },
          { t: "Chewing is a safe alternative to smoking", ok: false, harm: 20, pit: "chew", why: "Smokeless tobacco is not safe." }
        ] },
      { type: "choose", tag: "Relapse", q: "Relapsed after 2 weeks at a party.", sec: "scenarios",
        teach: "Normalise; plan alcohol triggers; new quit date. Alcohol is a trigger.",
        options: [
          { t: "Normalise the relapse, plan for alcohol triggers, and set a new quit date", ok: true, why: "Most people need several attempts.", ref: "tobacco-dependence chapter" },
          { t: "Give up on him", ok: false, harm: 15, pit: "ask", why: "Relapse is part of quitting." },
          { t: "Lecture about failure", ok: false, harm: 10, why: "Discourages another attempt." },
          { t: "Ignore alcohol", ok: false, harm: 10, pit: "ask", why: "Alcohol is a common trigger." }
        ] },
      { type: "choose", tag: "System", q: "Department fix?", sec: "glance",
        teach: "Ask every visit; record; brief advice; MoH cessation services; pregnant smokers: counselling, smoke-free home, NRT if needed.",
        options: [
          { t: "Tobacco status as a vital sign at every visit, brief advice, referral to cessation services, and first-week follow-up", ok: true, why: "Systems make asking routine.", ref: "tobacco-dependence chapter" },
          { t: "Leave it to the chest clinic", ok: false, harm: 10, pit: "ask", why: "Every clinician can help." },
          { t: "Ask once a year", ok: false, harm: 10, pit: "ask", why: "Tobacco use should be asked every visit." },
          { t: "Advise only smokers, not chewers", ok: false, harm: 15, pit: "chew", why: "Chewers get oral cancer too." }
        ] }
    ],
    debrief: `<ul><li><b>5 A's every visit</b>: ask, advise to quit, assess, assist (quit date ≤2 weeks), arrange first-week follow-up.</li>
      <li>Quit date, not "cut down"; combination NRT if obtainable (not on NEML) + counselling.</li>
      <li>Ask about baba/khaini/doma; <b>examine every chewer's mouth</b>.</li>
      <li>Relapse: normalise, plan alcohol triggers, new date.</li></ul>`
  });

  /* ===================== 4. STI ===================== */
  add({
    id: "hod-sti-clinic-ceftriaxone-1g-syphilis-partner", chapter: "sti-adult", chapterTitle: "Sexually Transmitted Infections — Adults",
    title: "Back again with discharge", teaser: "Your STI clinic sees the same men back with discharge every few weeks. Gonorrhoea is treated with ceftriaxone 250 mg as printed in the STG, partners are never treated, syphilis tests are done in half of patients, women with trichomonas get single-dose metronidazole, and a pregnant woman got doxycycline.", specialty: "Sexual health / Leadership", hue: 320, level: 3, diff: 5, band: 7,
    badge: "Treat the Partner Too", diagnosis: "STI clinic treatment and partner-management failures",
    patient: "An STI clinic", setting: "Regional referral hospital",
    vitals: { "Repeat discharge": "common", "Ceftriaxone dose": "250 mg", "Partners treated": "rarely", "Syphilis tested": "50%" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Untreated partners and failing doses keep transmission going." },
    objectives: [
      { t: "Syndromic treatment", stages: [3, 4] },
      { t: "Doses and pregnancy", stages: [5] },
      { t: "Partners and testing", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "dose", t: "Old doses or wrong drugs in pregnancy." },
      { id: "partner", t: "No partner treatment or no syphilis/HIV test." }
    ],
    intro: "<p><b>An STI clinic</b> with reinfections, the old ceftriaxone dose and no partner treatment.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The repeat attenders", a: "<b>Treated with ceftriaxone 250 mg; partners never contacted; back in 3–4 weeks.</b>", k: "key", min: 1, why: "Treating only the patient means reinfection.", sec: "pearls" },
        { t: "The pregnant woman", a: "<b>Discharge treated with doxycycline at 20 weeks.</b>", k: "key", min: 1, why: "Doxycycline harms the fetus; use azithromycin.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tests offered", a: "<b>Syphilis RDT in half; HIV test sometimes; no partner slips.</b>", k: "key", min: 1, why: "HIV and syphilis tests for every STI patient.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Supplies", tier: 1, tat: 60, a: "<b>Ceftriaxone, doxycycline, azithromycin, metronidazole, benzathine penicillin, aciclovir on NEML; RDTs free.</b>", k: "key", why: "Same-day treatment is possible.", sec: "glance" }
      ] },
      { type: "choose", tag: "Discharge", q: "Urethral discharge — same-visit treatment?", sec: "glance",
        teach: "Treat gonorrhoea + chlamydia (and trichomonas in women) the same visit: ceftriaxone + doxycycline (azithromycin in pregnancy) ± metronidazole. WHO 2024: ceftriaxone 1 g IM alone; STG prints 250 mg + azithromycin 1 g — flag. No ceftriaxone: cefixime 800 mg with test of cure.",
        options: [
          { t: "Ceftriaxone 1 g IM plus doxycycline, flagging that the STG still prints 250 mg", ok: true, why: "The old low dose fails as resistance rises.", ref: "WHO 2024; sti-adult chapter" },
          { t: "Ceftriaxone 250 mg as printed", ok: false, harm: 15, pit: "dose", why: "Treatment failure as resistance rises." },
          { t: "Ceftriaxone 10 g IM", ok: false, harm: 25, pit: "dose", why: "That is tenfold the 1 g ceftriaxone dose." },
          { t: "Wait for culture before treating", ok: false, harm: 10, why: "Same-day syndromic treatment breaks the chain." }
        ] },
      { type: "choose", tag: "Ulcer", q: "Genital ulcer?", sec: "glance",
        teach: "Treat syphilis + herpes the same day: benzathine penicillin 2.4 MU IM + aciclovir.",
        options: [
          { t: "Benzathine penicillin 2.4 MU IM and aciclovir the same day", ok: true, why: "Covers the commonest ulcer causes.", ref: "WHO; STG ch. 9" },
          { t: "Aciclovir only", ok: false, harm: 15, pit: "dose", why: "Aciclovir alone misses syphilis." },
          { t: "Benzathine penicillin 24 MU", ok: false, harm: 25, pit: "dose", why: "That is tenfold the 2.4 MU dose." },
          { t: "Antiseptic cream", ok: false, harm: 15, pit: "dose", why: "Doesn't treat syphilis or herpes." }
        ] },
      { type: "choose", tag: "Women", multi: true, q: "Women and pregnancy — select all.", sec: "pearls",
        teach: "Doxycycline in pregnancy: fetal harm — azithromycin. Trichomonas in women: 7-day metronidazole (single dose less effective). Pregnant, syphilis, penicillin allergy: refer for desensitisation; erythromycin doesn't reliably treat the fetus.",
        options: [
          { t: "Azithromycin, not doxycycline, in pregnancy", ok: true, why: "Doxycycline harms the fetus.", ref: "sti-adult chapter" },
          { t: "7-day metronidazole for trichomonas in women", ok: true, why: "Single dose is less effective.", ref: "sti-adult chapter" },
          { t: "Pregnant with syphilis and penicillin allergy: refer for desensitisation", ok: true, why: "Erythromycin doesn't reliably treat the fetus.", ref: "sti-adult chapter" },
          { t: "Doxycycline for a pregnant woman", ok: false, harm: 20, pit: "dose", why: "Doxycycline causes fetal harm." }
        ] },
      { type: "choose", tag: "Partners", q: "How are partners managed?", sec: "glance",
        teach: "Partner notification and treatment for every patient. Partner refuses: partner slip; offer treatment through the patient where policy allows.",
        options: [
          { t: "Partner slips and treatment for all partners, including through the patient where policy allows", ok: true, why: "Partner treatment prevents reinfection.", ref: "sti-adult chapter" },
          { t: "Treat only the patient", ok: false, harm: 20, pit: "partner", why: "Treating only the patient leads to reinfection." },
          { t: "Partners only if symptomatic", ok: false, harm: 15, pit: "partner", why: "Many infections are silent." },
          { t: "Leave it to the patient without slips", ok: false, harm: 10, pit: "partner", why: "Without slips, partners rarely attend." }
        ] },
      { type: "choose", tag: "Every patient", multi: true, q: "Every STI patient gets — select all.", sec: "glance",
        teach: "HIV and syphilis tests, condoms, partner notification and treatment, follow-up. Discharge persists: adherence, partner treatment, reinfection; M. genitalium, trichomonas, resistant gonorrhoea; culture and refer. Child with an STI: abuse until proved otherwise.",
        options: [
          { t: "HIV and syphilis tests", ok: true, why: "Finds latent and congenital syphilis and HIV.", ref: "sti-adult chapter" },
          { t: "Condoms and follow-up", ok: true, why: "Prevents reinfection and checks cure.", ref: "sti-adult chapter" },
          { t: "A child with an STI: child protection referral", ok: true, why: "Sexual abuse until proved otherwise.", ref: "sti-adult chapter" },
          { t: "Syphilis test only if an ulcer is present", ok: false, harm: 15, pit: "partner", why: "Latent syphilis is missed." }
        ] }
    ],
    debrief: `<ul><li>Discharge: <b>ceftriaxone 1 g IM</b> (WHO 2024; STG 250 mg flagged) + doxycycline (azithromycin in pregnancy) ± metronidazole.</li>
      <li>Ulcer: benzathine penicillin 2.4 MU + aciclovir.</li>
      <li>Trichomonas in women: 7 days; pregnant penicillin-allergic syphilis → desensitise.</li>
      <li><b>Partner treatment</b>; HIV and syphilis tests for everyone; child with STI → protection.</li></ul>`
  });

  /* ===================== 5. Drowning ===================== */
  add({
    id: "hod-drowning-breaths-first-observe-4-6h-prevent", chapter: "drowning", chapterTitle: "Drowning",
    title: "Abdominal thrusts on the riverbank", teaser: "Your district had three drownings this summer. Bystanders gave abdominal thrusts to 'empty the water'; one rescuer jumped into the fast river and also drowned; a well-looking teenager was sent home at once and returned with breathing failure; and a cold child pulled from a river was declared dead without rewarming.", specialty: "Emergency / Public health / Leadership", hue: 205, level: 3, diff: 5, band: 7,
    badge: "Breaths Before Compressions", diagnosis: "Drowning response and prevention failures",
    patient: "A district's drowning response", setting: "Riverside district",
    vitals: { "Abdominal thrusts": "common", "Rescuer drowned": "1", "Sent home at once": "1", "Cold child declared dead": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Drowning injury is hypoxia; every second without breaths matters." },
    objectives: [
      { t: "Rescue and CPR", stages: [3, 4] },
      { t: "Hospital care", stages: [5, 6] },
      { t: "Prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "cpr", t: "Compressions-only, abdominal thrusts or unsafe rescue." },
      { id: "obs", t: "Early discharge or stopping CPR on a cold child." }
    ],
    intro: "<p><b>Drowning deaths</b> with abdominal thrusts, a drowned rescuer and early discharge.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The riverbank", a: "<b>Bystanders gave abdominal thrusts for several minutes; no rescue breaths.</b>", k: "key", min: 1, why: "Abdominal thrusts delay breathing and cause vomiting.", sec: "pearls" },
        { t: "The teenager", a: "<b>Well-looking after a river rescue; discharged at once; returned at 5 hours hypoxic.</b>", k: "key", min: 1, why: "Observe everyone 4–6 hours.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check the BHU.", hint: "Each step takes about 1 minute.", items: [
        { t: "Equipment", a: "<b>Oxygen, bag-valve-mask, suction available; staff unsure of drowning CPR.</b>", k: "key", min: 1, why: "Breaths first in drowning CPR.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Who drowns?", tier: 1, tat: 60, a: "<b>Children in tanks and channels, young men with alcohol, epilepsy.</b>", k: "key", why: "Targets prevention.", sec: "glance" }
      ] },
      { type: "choose", tag: "Rescue", q: "What do you teach the community?", sec: "glance",
        teach: "Don't become a second victim — reach, throw, row; don't jump in untrained. Rescue breaths first, then compressions (AHA/AAP 2024). Don't drain water from lungs.",
        options: [
          { t: "Reach, throw or row — don't jump in untrained — then rescue breaths first, followed by compressions", ok: true, why: "Drowning is hypoxia; breaths come first.", ref: "AHA/AAP 2024" },
          { t: "Jump in to save them", ok: false, harm: 20, pit: "cpr", why: "A rescuer drowned this way." },
          { t: "Abdominal thrusts to empty water", ok: false, harm: 20, pit: "cpr", why: "Delays breathing, causes vomiting." },
          { t: "Compressions-only CPR", ok: false, harm: 15, pit: "cpr", why: "The problem is lack of oxygen." }
        ] },
      { type: "choose", tag: "Cold child", q: "Child pulled from an icy river after 30 minutes, pulseless.", sec: "scenarios",
        teach: "Start CPR, warm, transfer; don't declare death until warm; survival after cold-water submersion over 1 hour reported.",
        options: [
          { t: "CPR, warm and transfer — don't declare death until warm", ok: true, why: "Some cold-water victims survive long submersions.", ref: "Merck; drowning chapter" },
          { t: "Declare death at the riverbank", ok: false, harm: 25, pit: "obs", why: "Some cold-water victims survive." },
          { t: "Stop CPR after 10 minutes", ok: false, harm: 20, pit: "obs", why: "Rewarm before deciding to stop." },
          { t: "Abdominal thrusts first", ok: false, harm: 20, pit: "cpr", why: "Abdominal thrusts delay rescue breathing." }
        ] },
      { type: "choose", tag: "Hospital", multi: true, q: "Hospital care — select all.", sec: "glance",
        teach: "Oxygen, PEEP/CPAP if needed, core temperature, ECG, electrolytes; spine care only if diving or trauma. Routine steroids or antibiotics: no benefit. Ask why: seizure or long QT — ECG and history.",
        options: [
          { t: "Oxygen with CPAP/PEEP if needed, core temperature, ECG and electrolytes", ok: true, why: "Treats hypoxia and finds complications.", ref: "drowning chapter" },
          { t: "Ask why they drowned — seizure, alcohol or long QT on ECG", ok: true, why: "Asking why finds treatable causes.", ref: "drowning chapter" },
          { t: "Spinal precautions only if diving or trauma", ok: true, why: "Routine immobilisation delays breathing care.", ref: "drowning chapter" },
          { t: "Routine steroids and antibiotics", ok: false, harm: 10, pit: "obs", why: "Routine steroids and antibiotics give no benefit." }
        ] },
      { type: "choose", tag: "Observe", q: "A well-looking teenager after rescue wants to go home.", sec: "scenarios",
        teach: "Observe everyone, even if well, 4–6 hours; discharge only if normal breathing, chest, oxygen and mental state. Late lung injury.",
        options: [
          { t: "Observe 4–6 hours with SpO₂ and repeat chest examination before discharge", ok: true, why: "Late lung injury can develop.", ref: "Merck; drowning chapter" },
          { t: "Discharge at once — looks well", ok: false, harm: 20, pit: "obs", why: "Sent home at once, he returned hypoxic." },
          { t: "Observe 30 minutes", ok: false, harm: 15, pit: "obs", why: "Too short for late lung injury." },
          { t: "Admit for a week", ok: false, harm: 5, why: "4–6 hours is the standard if well." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention plan for the district?", sec: "glance",
        teach: "Barriers around water, supervision, swimming skills, life jackets, no alcohol near water. Small children drown in buckets, tanks and channels. Mass casualty at a river crossing: apnoeic need breaths at once.",
        options: [
          { t: "Cover tanks and channels near homes, supervision of small children, life jackets and swimming skills, and no alcohol near water", ok: true, why: "Prevention targets the commonest settings.", ref: "WHO; drowning chapter" },
          { t: "Warning signs only", ok: false, harm: 10, why: "Barriers and supervision work better." },
          { t: "Teach abdominal thrusts", ok: false, harm: 20, pit: "cpr", why: "Abdominal thrusts are harmful in drowning." },
          { t: "Focus only on rivers", ok: false, harm: 10, why: "Children drown in buckets and tanks." }
        ] }
    ],
    debrief: `<ul><li>Reach, throw, row — <b>don't jump in untrained</b>.</li>
      <li><b>Rescue breaths first</b>, then compressions; never abdominal thrusts.</li>
      <li>Cold child: CPR, warm, transfer — not dead until warm.</li>
      <li><b>Observe 4–6 h</b> even if well; ECG for long QT; cover tanks, supervise, life jackets, no alcohol.</li></ul>`
  });
})();
