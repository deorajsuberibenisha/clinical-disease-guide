/* Clinical Quest cases, set 315 (18 Dec 2026): Consultant set 315: immunisation catch-up, adolescent health, PMDD, stomatitis/SJS, night terrors.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Immunisation catch-up: never restart, give everything due ===================== */
  add({
    id: "imm-10mo-missed-catchup", chapter: "immunisation-schedule", chapterTitle: "Immunisation Schedule — Bhutan and the World",
    title: "Ten months old, nothing since six weeks", teaser: "A 10-month-old comes with a cough. Her card shows birth doses and the 6-week vaccines — nothing since. A nurse suggests starting the whole series again next month, when the cough has gone. The consultant counts every valid dose, gives everything due today at separate sites, and then sorts out a child from India, a pregnant woman's Td and a dog bite.", specialty: "Paediatrics / Public Health", hue: 130, level: 3, diff: 5, band: 6,
    badge: "Never Restart", diagnosis: "Incomplete immunisation (catch-up needed)",
    patient: "Girl, 10 months, 8 kg", setting: "District hospital, Trashiyangtse",
    vitals: { Temp: "37.4 °C", RR: "34", SpO2: "98%", Weight: "8 kg" }, start: 75, target: 18,
    decay: { grace: 13, every: 15, drop: 2, why: "Every missed opportunity leaves a child exposed to measles and pertussis." },
    objectives: [
      { t: "Vaccinate today, without restarting", stages: [3, 4] },
      { t: "Plan the rest of the catch-up correctly", stages: [5, 6] },
      { t: "Handle records from India and school vaccines", stages: [7, 8] },
      { t: "Get pregnancy Td and rabies PEP right", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "restart", t: "Restarting a series." },
      { id: "postpone-cold", t: "Postponing for a cold." },
      { id: "buttock", t: "Pentavalent in the buttock." },
      { id: "mr-mumps", t: "Assuming an Indian MR protects from mumps." }
    ],
    intro: "<p>A <b>10-month-old girl</b> comes with a <b>mild cough</b>, temperature 37.4 °C, feeding well. Her card shows <b>BCG, hepatitis B and bOPV-0 at birth</b>, then <b>Penta-1, bOPV-1 and PCV-1 at 6 weeks</b> — nothing since. A nurse suggests <b>restarting the series next month</b> once the cough settles.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Card review", a: "<b>Birth: BCG, HepB, bOPV-0. 6 weeks: Penta-1, bOPV-1, PCV-1.</b>", k: "key", min: 1, why: "Every documented valid dose counts.", sec: "invest" },
        { t: "Current illness", a: "<b>Mild cough, low-grade fever, feeding well.</b>", k: "key", min: 1, why: "Mild illness is not a reason to delay.", sec: "presentation" },
        { t: "Previous reactions, immune problems", a: "None.", k: "key", min: 1, why: "Anaphylaxis to a previous dose or severe immunodeficiency would change the plan.", sec: "ddx" },
        { t: "BCG scar", a: "Scar on the right upper arm.", k: "ok", min: 1, why: "Bhutan gives BCG in the right arm.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest and general state", a: "Mild coryza; chest clear; well hydrated.", k: "key", min: 1, why: "A mild URTI does not prevent vaccination.", sec: "presentation" },
        { t: "Growth", a: "Weight on the 25th centile.", k: "ok", min: 1, why: "Growth monitoring at every contact.", sec: "presentation" }
      ] },
      { type: "tests", q: "Any tests?", items: [
        { t: "None needed — vaccinate today", tier: 1, tat: 5, a: "Proceed.", k: "key", why: "No test is required before routine vaccination.", sec: "presentation" },
        { t: "Wait for the cough to clear and restart next month", tier: 1, tat: 5, a: "—", k: "harm", why: "Postponing and restarting waste doses and leave her exposed.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Restart?", q: "Should the series be restarted?", sec: "patho",
        teach: "Never restart: immune memory persists — a late dose still counts. Continue from the missed dose. Restarting wastes doses and delays protection.",
        options: [
          { t: "No: continue from the missed doses — earlier doses still count", ok: true, why: "Immune memory persists after valid doses.", ref: "Bhutan EPI 2022" },
          { t: "Yes: restart everything", ok: false, harm: 20, pit: "restart", why: "Restarting wastes doses and delays protection." },
          { t: "Restart only pentavalent", ok: false, harm: 15, pit: "restart", why: "No series needs restarting." },
          { t: "Give only measles today", ok: false, harm: 15, why: "All due vaccines should be given today." }
        ] },
      { type: "choose", tag: "Today", q: "She has a mild cough. What do you give today?", sec: "presentation",
        teach: "Every contact is a chance to vaccinate; give everything due at the same visit at different sites with separate syringes. Today: Penta-2, bOPV-2, PCV-2, IPV-1 and MMR-1. Postponing for a cold is a missed opportunity.",
        options: [
          { t: "Penta-2, bOPV-2, PCV-2, IPV-1 and MMR-1 today, at separate sites", ok: true, why: "All are due; giving them together is safe and effective.", ref: "Bhutan EPI 2022" },
          { t: "Nothing until the cough clears", ok: false, harm: 20, pit: "postpone-cold", why: "A mild illness is not a reason to delay." },
          { t: "One vaccine per visit to be safe", ok: false, harm: 15, why: "Multiple vaccines at one visit are safe and save visits." },
          { t: "MMR only", ok: false, harm: 15, why: "Pentavalent, polio and PCV are also overdue." }
        ] },
      { type: "choose", tag: "Sites", q: "Where is pentavalent injected?", sec: "manage",
        teach: "Pentavalent 0.5 mL IM in the anterolateral mid-thigh — never the buttock (sciatic nerve injury, poor response in fat). MMR 0.5 mL subcutaneous left upper arm. bOPV 2 drops orally.",
        options: [
          { t: "Anterolateral mid-thigh, intramuscular", ok: true, why: "Safe site with good response.", ref: "Bhutan EPI 2022" },
          { t: "Buttock", ok: false, harm: 20, pit: "buttock", why: "Risks sciatic nerve injury and poor response." },
          { t: "Subcutaneous in the arm", ok: false, harm: 10, why: "Pentavalent is IM in the thigh." },
          { t: "Intradermal", ok: false, harm: 15, why: "Only BCG is given intradermally in the schedule." }
        ] },
      { type: "choose", tag: "Next doses", q: "What is the plan after today?", sec: "presentation",
        teach: "In 4 weeks: Penta-3 and bOPV-3. PCV-3 6 months after PCV-2 (minimum interval in Bhutan). IPV-2 5 months after IPV-1. At 24 months: MMR-2 and DTP booster. Write the next date on the card.",
        options: [
          { t: "Penta-3 and bOPV-3 in 4 weeks; PCV-3 six months after PCV-2; IPV-2 five months after IPV-1; MMR-2 and DTP booster at 24 months", ok: true, why: "Respects Bhutan's minimum intervals.", ref: "Bhutan EPI 2022" },
          { t: "All remaining doses next week", ok: false, harm: 15, why: "Doses closer than minimum intervals may not count." },
          { t: "Nothing more until school", ok: false, harm: 20, why: "Series must be completed." },
          { t: "Restart at 12 months", ok: false, harm: 15, pit: "restart", why: "Never restart a series; continue from the missed dose." }
        ] },
      { type: "choose", tag: "Cold chain", multi: true, q: "Which vaccines are destroyed by freezing? Select all that apply.", sec: "manage",
        teach: "Store at +2 to +8 °C. Freezing ruins DTP, Td, PCV, IPV, HPV, pentavalent and hepatitis B; it does not harm BCG or MMR powder. Use only the manufacturer's diluent, cooled with the vaccine.",
        options: [
          { t: "Pentavalent", ok: true, why: "Freezing destroys pentavalent.", ref: "Bhutan EPI 2022" },
          { t: "PCV and IPV", ok: true, why: "Both are ruined by freezing." },
          { t: "Td and hepatitis B", ok: true, why: "Both are freeze-sensitive." },
          { t: "MMR powder", ok: false, harm: 5, why: "MMR powder is not harmed by freezing." }
        ] },
      { type: "choose", tag: "From India", q: "A different child, 18 months, arrives from India with MR ×1, fIPV ×2, Penta ×3, OPV ×3, PCV ×3.", sec: "scenarios",
        teach: "Count every documented valid dose. Pentavalent, polio (fractional IPV accepted) and PCV are complete. India uses MR — no mumps protection. MR-1 counts as the first measles–rubella dose; give MMR at 24 months as MMR-2 (starts mumps protection). DTP booster at 24 months.",
        options: [
          { t: "Series complete; give MMR and DTP booster at 24 months — MMR adds mumps protection", ok: true, why: "Indian MR has no mumps component.", ref: "Chapter" },
          { t: "Restart all vaccines on Bhutan's schedule", ok: false, harm: 20, pit: "restart", why: "Valid doses from India count." },
          { t: "MR protects against mumps; nothing more", ok: false, harm: 15, pit: "mr-mumps", why: "MR has no mumps component." },
          { t: "Repeat IPV because fractional doses don't count", ok: false, harm: 10, why: "WHO accepts fractional IPV." }
        ] },
      { type: "choose", tag: "Td in pregnancy", q: "A pregnant woman has no Td record.", sec: "populations",
        teach: "No record: Td1 now; Td2 4 weeks later; Td3 6 months after Td2; Td4 1 year later; Td5 1 year later. Five doses protect through the childbearing years. No MMR in pregnancy (live vaccine).",
        options: [
          { t: "Td1 now, Td2 in 4 weeks, then Td3–Td5 at 6 months, 1 year and 1 year", ok: true, why: "Five doses give lasting tetanus protection.", ref: "Bhutan EPI 2022" },
          { t: "One Td dose only", ok: false, harm: 15, why: "One dose gives minimal protection." },
          { t: "MMR as well", ok: false, harm: 20, why: "Live MMR is not given in pregnancy." },
          { t: "Wait until after delivery", ok: false, harm: 20, why: "Td protects mother and newborn from tetanus." }
        ] },
      { type: "choose", tag: "Dog bite", q: "A man fully vaccinated with rabies PEP 2 years ago is bitten through the skin by a dog.", sec: "scenarios",
        teach: "Previously fully vaccinated: wound care; PVRV 0.1 mL ID at 1 site on days 0 and 3; no rabies immunoglobulin. Unvaccinated category II/III: 2 sites on days 0, 3 and 7 (2-2-2-0-0) with RIG when indicated.",
        options: [
          { t: "Wound care; 1 intradermal site on days 0 and 3; no immunoglobulin", ok: true, why: "Previously vaccinated people need only a short booster.", ref: "Bhutan rabies guideline 2023" },
          { t: "Full course with immunoglobulin", ok: false, harm: 10, why: "RIG is not needed after full previous PEP." },
          { t: "Nothing: he is protected", ok: false, harm: 25, why: "A booster is still needed after exposure." },
          { t: "Antibiotics only", ok: false, harm: 25, why: "Rabies prophylaxis is essential." }
        ] }
    ],
    debrief: "<ul><li>Never restart a series — count every valid dose and continue.</li><li>A mild cold is not a reason to delay; give everything due today at separate sites (Penta, bOPV, PCV, IPV, MMR).</li><li>Pentavalent IM in the anterolateral thigh, never the buttock. Don't freeze pentavalent, PCV, IPV, Td, HepB.</li><li>Indian MR has no mumps — give MMR at 24 months; foreign doses count if age and intervals were valid.</li><li>Pregnancy Td: up to 5 doses by record; no MMR. Previously vaccinated dog bite: ID days 0 and 3, no RIG.</li></ul>"
  });

  /* ===================== 2. Adolescent consultation: the 'headache' that wasn't ===================== */
  add({
    id: "adol-karma-headache-heeadsss", chapter: "adolescent-health", chapterTitle: "Adolescent Health: Puberty, Periods & Risk Behaviours",
    title: "She came for headaches", teaser: "A 15-year-old comes with her mother for 'headaches'. Alone, she says her marks have dropped, she rarely eats, her boyfriend shares photos of her, and sometimes she thinks everyone would be better off without her. The consultant sees her alone, explains the limits of confidentiality before she speaks, and acts on what must be acted on — together with her.", specialty: "Adolescent Medicine", hue: 280, level: 3, diff: 5, band: 6,
    badge: "See Them Alone", diagnosis: "Adolescent depression with passive suicidal ideation and online sexual exploitation",
    patient: "Girl, 15 years", setting: "Regional referral hospital, Mongar",
    vitals: { BP: "108/68", Pulse: "78", BMI: "17.8", "PHQ-9": "16" }, start: 75, target: 19,
    decay: { grace: 14, every: 15, drop: 2, why: "Untreated depression and ongoing exploitation raise suicide risk." },
    objectives: [
      { t: "Set up a confidential, youth-friendly consultation", stages: [3, 4] },
      { t: "Find the real problems with HEEADSSS", stages: [5, 6] },
      { t: "Act on suicide risk and exploitation", stages: [7, 8] },
      { t: "Manage common adolescent problems correctly", stages: [9] }
    ],
    pitfalls: [
      { id: "parent-only", t: "Talking only to the parent." },
      { id: "total-secrecy", t: "Promising total secrecy." },
      { id: "no-suicide-q", t: "Not asking about suicide." },
      { id: "just-teen", t: "Labelling irritability as 'just a teenager'." }
    ],
    intro: "<p>A <b>15-year-old girl</b> comes with her mother for <b>headaches</b>. The mother does most of the talking and says her daughter is 'moody, like all teenagers'.</p>",
    stages: [
      { type: "history", q: "Take the history (with her alone for part of it).", hint: "Each step takes about 1 minute.", items: [
        { t: "Education", a: "<b>Marks have dropped; she misses classes.</b>", k: "key", min: 1, why: "School decline is a common sign of distress.", sec: "presentation" },
        { t: "Eating and sleep", a: "<b>Rarely eats lunch; sleeps badly.</b>", k: "key", min: 1, why: "Eating and sleep change accompany depression.", sec: "presentation" },
        { t: "Sexuality and safety", a: "<b>Her boyfriend (19) shares photos of her online.</b>", k: "key", min: 1, why: "Online sexual exploitation of a minor is abuse.", sec: "presentation" },
        { t: "Suicide / depression", a: "<b>Feels hopeless; sometimes thinks everyone would be better off without her; no plan.</b>", k: "key", min: 1, why: "Ask directly — it does not plant the idea.", sec: "ddx" },
        { t: "Drugs", a: "Occasional ara at parties; no doma.", k: "ok", min: 1, why: "Substance use must be asked about.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth, BMI, BP", a: "BMI 17.8; BP normal.", k: "key", min: 1, why: "Low BMI may reflect poor eating.", sec: "invest" },
        { t: "Self-harm signs", a: "No cuts or scars.", k: "ok", min: 1, why: "Look for self-harm sensitively.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "PHQ-9", tier: 1, tat: 5, a: "<b>Score 16 (moderately severe).</b>", k: "key", why: "Quantifies depression and tracks response.", sec: "invest" },
        { t: "Haemoglobin", tier: 2, tat: 60, a: "11.0 g/dL.", k: "ok", why: "Anaemia is common in adolescent girls in Bhutan.", sec: "invest" },
        { t: "CT head for the headaches", tier: 3, tat: 120, a: "—", k: "low", why: "Headache with depression and no red flags does not need CT.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Alone", q: "The mother answers every question. What do you do?", sec: "presentation",
        teach: "Greet the young person first; speak to them, not about them; see them alone for part of the visit. Parent refuses to leave: explain it is routine for every teenager; offer short private time at the end. Talking only to the parent hides risks.",
        options: [
          { t: "Explain that seeing every teenager alone for part of the visit is routine, and ask the mother to wait outside", ok: true, why: "Young people disclose risks only in private.", ref: "Merck 2026" },
          { t: "Continue with the mother answering", ok: false, harm: 20, pit: "parent-only", why: "With the mother answering, the girl's risks stay hidden." },
          { t: "Send both away with paracetamol", ok: false, harm: 20, why: "The real problem would be missed." },
          { t: "Ask the girl sensitive questions in front of her mother", ok: false, harm: 15, why: "She is unlikely to disclose." }
        ] },
      { type: "choose", tag: "Confidentiality", q: "What do you say about confidentiality before she speaks?", sec: "conflicts",
        teach: "Explain confidentiality and its limits first: what you tell me stays private unless I think you or someone else is at risk of serious harm — then I'll talk with you first about who needs to know. Promising total secrecy breaks trust when you must report.",
        options: [
          { t: "Private unless someone is at risk of serious harm — and I would talk with you first", ok: true, why: "Honest limits keep trust if you must act.", ref: "Chapter" },
          { t: "'Everything stays secret, I promise'", ok: false, harm: 20, pit: "total-secrecy", why: "You may have to report abuse." },
          { t: "'I will tell your mother everything'", ok: false, harm: 20, why: "Told that, she will not disclose anything." },
          { t: "Say nothing about confidentiality", ok: false, harm: 10, why: "She needs to know the rules first." }
        ] },
      { type: "choose", tag: "Framework", q: "Which structure finds her real problems?", sec: "presentation",
        teach: "HEEADSSS: Home, Education/Employment, Eating, Activities, Drugs, Sexuality, Suicide/depression, Safety — start with easy topics and strengths, move to sensitive ones.",
        options: [
          { t: "HEEADSSS, starting with easy topics and moving to sensitive ones", ok: true, why: "A structured psychosocial history uncovers hidden risks.", ref: "Smyth 2025" },
          { t: "Only ask about the headache", ok: false, harm: 15, why: "The presenting complaint is often not the main problem." },
          { t: "Start with sexual history", ok: false, harm: 10, why: "Begin with easier topics to build rapport." },
          { t: "A questionnaire for the mother", ok: false, harm: 10, pit: "parent-only", why: "The young person must be asked directly." }
        ] },
      { type: "choose", tag: "Suicide", q: "Should you ask directly about suicidal thoughts?", sec: "ddx",
        teach: "Ask directly about suicide — it does not plant the idea. Not asking misses risk. Suicidal thoughts with a plan or recent attempt: same-day psychiatric assessment; remove means (pesticides, medicines, ropes); do not leave alone.",
        options: [
          { t: "Yes: ask directly, including about plans and means", ok: true, why: "Asking does not plant the idea and finds risk.", ref: "Chapter" },
          { t: "No: it may put the idea in her head", ok: false, harm: 25, pit: "no-suicide-q", why: "This myth leaves risk undetected." },
          { t: "Only if she raises it", ok: false, harm: 20, pit: "no-suicide-q", why: "Adolescents rarely volunteer it." },
          { t: "Ask her mother instead", ok: false, harm: 15, pit: "parent-only", why: "Ask the young person directly, not her mother." }
        ] },
      { type: "choose", tag: "Act", multi: true, q: "Passive suicidal thoughts (no plan), PHQ-9 16, and online sexual exploitation. What do you do? Select all that apply.", sec: "scenarios",
        teach: "Explain why her safety needs her mother and school counsellor to know; agree what will be shared; counselling within the week and a safety plan; child-protection referral. Child Care and Protection Act 2011 s.60: report abuse of a child to police or a child welfare officer (helpline 1098).",
        options: [
          { t: "Agree with her what will be shared with her mother and counsellor, and why", ok: true, why: "Involving her keeps trust while protecting her.", ref: "Chapter" },
          { t: "Safety plan and counselling within a week", ok: true, why: "Depression with suicidal thoughts needs prompt follow-up." },
          { t: "Child-protection referral for the online exploitation", ok: true, why: "Reporting is required under the 2011 Act." },
          { t: "Keep it all secret as she asks", ok: false, harm: 25, pit: "total-secrecy", why: "Exploitation and suicide risk must be acted on." }
        ] },
      { type: "choose", tag: "Treatment", q: "What treatment for her depression?", sec: "manage",
        teach: "WHO: psychological help such as group CBT for adolescents with emotional symptoms (rec D). Fluoxetine for moderate–severe adolescent depression, specialist-guided, watching for suicidal thoughts early. Review within 1–2 weeks; repeat PHQ-9.",
        options: [
          { t: "Psychological therapy (CBT) with review in 1–2 weeks; fluoxetine only with specialist guidance", ok: true, why: "Therapy first; medication needs close monitoring in teenagers.", ref: "WHO 2021" },
          { t: "Fluoxetine and review in 3 months", ok: false, harm: 20, why: "Early review is needed for suicidal thoughts." },
          { t: "'Just a teenage phase': no treatment", ok: false, harm: 20, pit: "just-teen", why: "PHQ-9 16 is real depression." },
          { t: "Benzodiazepine for sleep", ok: false, harm: 15, why: "Not a treatment for adolescent depression." }
        ] },
      { type: "choose", tag: "Periods", q: "A different 16-year-old misses school 2 days each month with period pain.", sec: "manage",
        teach: "Primary dysmenorrhoea: ibuprofen 400 mg three times a day started 24–48 h before the period and continued for the first 1–2 days; heat; exercise; combined hormonal contraception if not enough; unresponsive pain → consider endometriosis.",
        options: [
          { t: "Ibuprofen 400 mg three times daily from 24–48 hours before the period", ok: true, why: "Starting early prevents prostaglandin build-up.", ref: "Merck 2026" },
          { t: "Ibuprofen only once pain is severe", ok: false, harm: 10, why: "Starting before the period works better." },
          { t: "Ibuprofen 4000 mg three times daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Opioids", ok: false, harm: 15, why: "NSAIDs and hormonal options come first." }
        ] }
    ],
    debrief: "<ul><li>See the adolescent alone for part of every visit; explain confidentiality and its limits first.</li><li>HEEADSSS finds what the 'headache' hides. Ask directly about suicide.</li><li>Passive ideation: safety plan, counselling within a week, agree what is shared; plan/attempt = same-day psychiatry and remove means.</li><li>Sexual exploitation of a minor: report under the Child Care and Protection Act 2011 (helpline 1098), involving her in the process.</li><li>CBT first; fluoxetine specialist-guided with early review. Dysmenorrhoea: ibuprofen 400 mg TDS from 24–48 h before the period.</li></ul>"
  });

  /* ===================== 3. PMDD: 'I want to die' every month ===================== */
  add({
    id: "pmdd-monthly-suicidal-teacher", chapter: "premenstrual-syndrome", chapterTitle: "Premenstrual Syndrome (PMS) and PMDD",
    title: "Every month she wants to die", teaser: "A 32-year-old teacher says that for a few days every month she wants to die, shouts at her children and cannot work — then it lifts when her period starts. She has been told it is 'just hormones' and had hormone levels checked. The consultant treats the risk first, proves the cycle with a diary, and uses a drug that works within days.", specialty: "Gynaecology / Psychiatry", hue: 340, level: 3, diff: 5, band: 6,
    badge: "Find the Symptom-Free Week", diagnosis: "Premenstrual dysphoric disorder",
    patient: "Woman, 32 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "118/76", Pulse: "76", "PHQ-9 (luteal)": "18", "PHQ-9 (follicular)": "3" }, start: 75, target: 43,
    decay: { grace: 38, every: 15, drop: 2, why: "Monthly suicidal crises carry real risk." },
    objectives: [
      { t: "Assess suicide risk first", stages: [3] },
      { t: "Confirm PMDD with a diary, not tests", stages: [4, 5] },
      { t: "Treat with lifestyle and an SSRI", stages: [6, 7] },
      { t: "Handle alternatives and mimics", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "no-suicide-ask", t: "Not asking about suicidal thoughts." },
      { id: "no-diary", t: "Diagnosing PMS without a diary." },
      { id: "hormone-levels", t: "Ordering hormone levels." },
      { id: "b6-high", t: "High-dose vitamin B6." }
    ],
    intro: "<p>A <b>32-year-old teacher</b> says that for <b>about 5 days every month</b> she feels hopeless, <b>wants to die</b>, shouts at her children and cannot work. It <b>lifts within a day or two of her period starting</b>. A clinic checked her hormone levels ('normal') and said it is 'just hormones'.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Suicidal thoughts now", a: "<b>Thoughts of death in the premenstrual days; no plan; none now (day 8 of cycle).</b>", k: "key", min: 1, why: "PMDD can be dangerous; ask every time.", sec: "scenarios" },
        { t: "Timing", a: "<b>Symptoms 5 days before menses; free in the week after.</b>", k: "key", min: 1, why: "A symptom-free week after menses is the key feature.", sec: "glance" },
        { t: "Symptoms", a: "<b>Hopelessness, irritability, anger, anxiety, bloating, breast pain, poor concentration.</b>", k: "key", min: 1, why: "Marked mood symptoms suggest PMDD.", sec: "presentation" },
        { t: "Mania, contraception, cycle regularity", a: "No mania; regular cycles; condoms only; wants no more children for now.", k: "ok", min: 1, why: "Excludes bipolar; guides drug choice.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "General examination", a: "Normal.", k: "key", min: 1, why: "Examination does not confirm PMS.", sec: "invest" },
        { t: "Thyroid and pallor", a: "No goitre; not pale.", k: "ok", min: 1, why: "Thyroid disease and anaemia are mimics.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Daily symptom diary for 2 cycles", tier: 1, tat: 30, a: "<b>Severe mood symptoms days 23–28; minimal days 5–14.</b>", k: "key", why: "Prospective ratings confirm PMDD.", sec: "invest" },
        { t: "PHQ-9 in both phases", tier: 1, tat: 5, a: "18 premenstrual; 3 follicular.", k: "ok", why: "Shows the cyclical pattern.", sec: "invest" },
        { t: "Repeat hormone levels", tier: 2, tat: 120, a: "Normal.", k: "harm", why: "Hormone levels are not diagnostic.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Risk", q: "What comes first?", sec: "scenarios",
        teach: "Woman who 'wants to die' every month before her period: treat as suicidal risk now — safety plan; SSRI; refer to mental health; diary later. Not asking about suicidal thoughts in PMDD can be dangerous.",
        options: [
          { t: "Assess suicide risk now and make a safety plan for her premenstrual days", ok: true, why: "Monthly suicidal thoughts are a real risk.", ref: "Merck 2026" },
          { t: "Reassure: it's only hormones", ok: false, harm: 25, pit: "no-suicide-ask", why: "Suicidal thoughts must be taken seriously." },
          { t: "Start a diary and see her in 3 months", ok: false, harm: 20, why: "Risk must be addressed now." },
          { t: "Refer to gynaecology only", ok: false, harm: 15, why: "Mental health risk needs attention too." }
        ] },
      { type: "choose", tag: "Tests", q: "What about the hormone levels?", sec: "invest",
        teach: "The diagnosis is clinical; physical examination and laboratory tests do not confirm PMS. Ordering hormone levels is not diagnostic. Daily symptom diary for at least 2 cycles; PMDD needs this prospective record.",
        options: [
          { t: "Hormone levels don't diagnose PMS; a 2-cycle symptom diary does", ok: true, why: "The pattern, not the hormone level, is diagnostic.", ref: "Merck 2026" },
          { t: "Repeat hormone levels in each phase", ok: false, harm: 25, pit: "hormone-levels", why: "Hormones are normal in PMS." },
          { t: "Pelvic MRI", ok: false, harm: 10, why: "Pelvic MRI is not diagnostic for PMDD." },
          { t: "No diary needed", ok: false, harm: 25, pit: "no-diary", why: "The diary separates PMDD from depression." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "The diary shows severe luteal mood symptoms and a symptom-free week after menses. Diagnosis?", sec: "glance",
        teach: "PMDD: severe form with marked mood symptoms disrupting work or relationships; ≥5 symptoms (≥1 core mood) before menses, minimal after, confirmed by prospective ratings. If the diary shows low mood all month, it is not PMS — treat as depression.",
        options: [
          { t: "Premenstrual dysphoric disorder", ok: true, why: "Severe luteal mood symptoms with a symptom-free week.", ref: "Merck 2026" },
          { t: "Major depression", ok: false, harm: 15, why: "She is well in the follicular phase." },
          { t: "Bipolar disorder", ok: false, harm: 10, why: "No elevated mood; cycle-bound." },
          { t: "Perimenopause", ok: false, harm: 10, why: "She is 32 with regular cycles." }
        ] },
      { type: "choose", tag: "Lifestyle", multi: true, q: "Which first steps help everyone? Select all that apply.", sec: "manage",
        teach: "Explain PMS is common, real and treatable; regular aerobic exercise; smaller frequent meals, less sugar, salt and caffeine; calcium 500–600 mg twice daily; vitamin B6 no more than 100 mg/day; CBT; NSAID for headache, breast pain, cramps.",
        options: [
          { t: "Regular aerobic exercise and sleep", ok: true, why: "Exercise eases irritability, anxiety and bloating.", ref: "Merck 2026" },
          { t: "Calcium 500–600 mg twice daily", ok: true, why: "Calcium has trial evidence." },
          { t: "Cognitive behavioural therapy", ok: true, why: "Helps when mood is the main problem." },
          { t: "Vitamin B6 500 mg daily", ok: false, harm: 25, pit: "b6-high", why: "Doses above 100 mg/day risk neuropathy." }
        ] },
      { type: "choose", tag: "SSRI", q: "Which medicine for her mood symptoms?", sec: "drugs",
        teach: "SSRI — medicine of choice for mood symptoms; daily or only in the luteal phase (from ~14 days before the expected period until bleeding). Fluoxetine 10–20 mg (NEML 20 mg). Effect within days to 4 weeks — faster than in depression. Benzodiazepines not recommended.",
        options: [
          { t: "Fluoxetine 20 mg (NEML), daily or in the 14-day luteal phase; review at the next cycle", ok: true, why: "SSRIs work quickly for premenstrual mood symptoms.", ref: "Carlini 2022" },
          { t: "Fluoxetine 200 mg daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Diazepam each month", ok: false, harm: 15, why: "Benzodiazepines are not recommended (dependence)." },
          { t: "Expect 3 months before any benefit", ok: false, harm: 10, why: "Response is within days to weeks." }
        ] },
      { type: "choose", tag: "Side effects", q: "On daily fluoxetine she has nausea and sexual side effects.", sec: "scenarios",
        teach: "SSRI side effects with daily dosing: switch to luteal-phase-only dosing (may be better tolerated, cycles regular).",
        options: [
          { t: "Switch to luteal-phase-only dosing", ok: true, why: "Luteal dosing is effective and often better tolerated.", ref: "Tiranini 2022" },
          { t: "Stop all treatment", ok: false, harm: 15, why: "A tolerable schedule exists." },
          { t: "Double the daily dose", ok: false, harm: 15, why: "A higher daily dose worsens the side effects." },
          { t: "Add a benzodiazepine", ok: false, harm: 15, why: "Benzodiazepines are not recommended because of dependence." }
        ] },
      { type: "choose", tag: "Mimic", q: "A different woman's diary shows low mood every day of the cycle.", sec: "scenarios",
        teach: "Diary shows low mood all month: this is not PMS — treat as depression. Premenstrual exacerbation of an existing illness is common.",
        options: [
          { t: "Not PMS: assess and treat depression", ok: true, why: "No symptom-free week means another disorder.", ref: "Merck 2026" },
          { t: "Severe PMS: luteal SSRI", ok: false, harm: 25, pit: "no-diary", why: "The pattern is not cyclical." },
          { t: "COC to suppress ovulation", ok: false, harm: 15, why: "Treats PMS, not depression." },
          { t: "Reassure", ok: false, harm: 15, why: "Depression needs treatment." }
        ] }
    ],
    debrief: "<ul><li>Monthly suicidal thoughts before periods: assess risk and safety-plan now.</li><li>Diagnose with a 2-cycle daily diary — look for the symptom-free week; hormone levels are useless.</li><li>Lifestyle, exercise, calcium 500–600 mg BD, CBT; B6 no more than 100 mg/day.</li><li>SSRI (fluoxetine 20 mg, NEML) daily or luteal-only; works within days–weeks; switch to luteal dosing for side effects. No benzodiazepines.</li><li>Low mood all month = depression, not PMS.</li></ul>"
  });

  /* ===================== 4. Stomatitis: the mouth ulcers that were SJS ===================== */
  add({
    id: "stomatitis-cotrimoxazole-sjs", chapter: "stomatitis", chapterTitle: "Stomatitis — Sore Mouth and Oral Ulcers (Approach)",
    title: "Mouth ulcers, red eyes, 10 days after a new drug", teaser: "A 34-year-old started co-trimoxazole 10 days ago. Now his mouth is raw, his eyes are red and he has spots on his palms. A clinic gave a steroid mouth rinse. The consultant looks beyond the mouth, stops the drug, and admits him — then sees a toddler with bleeding gums and a woman whose mouth erosions came months before her blisters.", specialty: "Dermatology / Oral Medicine", hue: 355, level: 3, diff: 5, band: 6,
    badge: "Look Beyond the Mouth", diagnosis: "Stevens–Johnson syndrome from co-trimoxazole",
    patient: "Man, 34 years", setting: "Regional referral hospital, Gelephu",
    vitals: { Temp: "38.4 °C", Pulse: "106", BP: "112/70", Intake: "unable to drink" }, start: 65, target: 75,
    decay: { grace: 70, every: 12, drop: 3, why: "SJS can progress to widespread skin loss and sepsis." },
    objectives: [
      { t: "Spot the red flags and diagnose SJS", stages: [3, 4] },
      { t: "Stop the drug and admit", stages: [5, 6] },
      { t: "Avoid harmful treatments", stages: [7] },
      { t: "Recognise other important stomatitis patterns", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "steroid-herpes", t: "Steroid rinse for herpes." },
      { id: "no-skin-eyes", t: "Not looking at skin and eyes." },
      { id: "alcohol-mouthwash", t: "Alcohol mouthwash for a sore mouth." },
      { id: "child-fluids", t: "Ignoring fluids in a child." }
    ],
    intro: "<p>A <b>34-year-old man</b> started <b>co-trimoxazole 10 days ago</b> for a urinary infection. For 2 days his <b>mouth has been raw</b>, his <b>eyes are red and gritty</b>, and he has a <b>fever</b>. A clinic gave a <b>steroid mouth rinse</b>. He cannot drink.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "New medicines", a: "<b>Co-trimoxazole started 10 days ago.</b>", k: "key", min: 1, why: "SJS typically follows a new drug by 1–4 weeks.", sec: "presentation" },
        { t: "Eyes, skin, genitals", a: "<b>Red gritty eyes; spots on palms and trunk; painful urination.</b>", k: "key", min: 1, why: "Mucosal involvement at several sites suggests SJS.", sec: "presentation" },
        { t: "Fever, prodrome", a: "Flu-like illness before the rash.", k: "key", min: 1, why: "A prodrome is typical.", sec: "presentation" },
        { t: "HIV risk", a: "Not tested.", k: "ok", min: 1, why: "HIV raises SJS risk with co-trimoxazole and causes stomatitis.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth", a: "<b>Haemorrhagic crusted lips; widespread erosions.</b>", k: "key", min: 1, why: "Severe mucositis of SJS.", sec: "presentation" },
        { t: "Skin and Nikolsky", a: "<b>Target lesions on palms and trunk; Nikolsky positive in a small area (<10% skin).</b>", k: "key", min: 1, why: "Target lesions and positive Nikolsky point to SJS.", sec: "glance" },
        { t: "Eyes and genitals", a: "<b>Conjunctivitis; urethral erosions.</b>", k: "key", min: 1, why: "Eye involvement needs urgent ophthalmology.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "FBC, U&E, LFT, glucose", tier: 2, tat: 60, a: "Mild AKI from dehydration.", k: "key", why: "Baseline for a systemic illness.", sec: "invest" },
        { t: "HIV test (with consent)", tier: 2, tat: 60, a: "Positive.", k: "ok", why: "Guides future care.", sec: "invest" },
        { t: "Skin biopsy", tier: 3, tat: 120, a: "Full-thickness epidermal necrosis.", k: "ok", why: "Supports SJS when unclear.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", q: "Why is this not simple stomatitis?", sec: "glance",
        teach: "Red flags: fever, skin blisters, red eyes, immunocompromise, positive Nikolsky sign → SJS, pemphigus, Behçet, leukaemia, HIV. Not looking at skin and eyes misses SJS/pemphigus.",
        options: [
          { t: "Fever, red eyes, target skin lesions and a new drug — red flags for SJS", ok: true, why: "Multi-site mucosal disease after a drug is SJS.", ref: "Merck 2026" },
          { t: "It is aphthous ulceration", ok: false, harm: 30, pit: "no-skin-eyes", why: "Aphthae do not cause fever, red eyes and target lesions." },
          { t: "Candida", ok: false, harm: 15, why: "No wipe-off plaques; systemic features." },
          { t: "Viral sore throat", ok: false, harm: 15, why: "Skin and eye involvement point to SJS." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "scenarios",
        teach: "Adult started co-trimoxazole 10 days ago; mouth erosions, red eyes, target lesions: SJS — stop drug, admit.",
        options: [
          { t: "Stevens–Johnson syndrome from co-trimoxazole", ok: true, why: "Drug timing, mucosal sites, target lesions, Nikolsky positive.", ref: "Merck 2026" },
          { t: "Pemphigus vulgaris", ok: false, harm: 10, why: "Acute and drug-timed with target lesions." },
          { t: "Primary herpes", ok: false, harm: 10, why: "Skin targets and conjunctivitis suggest SJS." },
          { t: "Hand-foot-mouth disease", ok: false, harm: 10, why: "An adult with a drug trigger and conjunctivitis." }
        ] },
      { type: "choose", tag: "Drug", q: "What must happen to the co-trimoxazole?", sec: "scenarios",
        teach: "SJS: stop the offending drug immediately and admit. Treat the cause — stop offending drug or product.",
        options: [
          { t: "Stop it now and never re-challenge; record the allergy", ok: true, why: "The trigger must be removed.", ref: "Merck 2026" },
          { t: "Continue to finish the UTI course", ok: false, harm: 30, why: "Continuing the drug worsens SJS." },
          { t: "Halve the dose", ok: false, harm: 25, why: "Any dose continues the reaction." },
          { t: "Switch to another sulfonamide", ok: false, harm: 25, why: "Another sulfonamide carries cross-reactivity risk." }
        ] },
      { type: "choose", tag: "Admit", multi: true, q: "What care does he need? Select all that apply.", sec: "manage",
        teach: "Admit; fluids; analgesia; lidocaine 2% viscous rinse before meals (spit out); sucralfate–antacid coating; salt-water rinses; urgent eye care for conjunctival involvement; nutrition.",
        options: [
          { t: "Admission with IV fluids", ok: true, why: "He cannot drink and has AKI.", ref: "Merck 2026" },
          { t: "Urgent ophthalmology review", ok: true, why: "Eye involvement can scar." },
          { t: "Lidocaine rinse before meals and salt-water rinses", ok: true, why: "Pain control allows drinking; rinses prevent infection." },
          { t: "Discharge with a mouthwash", ok: false, harm: 25, why: "SJS needs inpatient care." }
        ] },
      { type: "choose", tag: "Mouthwash", q: "The clinic also suggested an alcohol mouthwash. Is that useful?", sec: "manage",
        teach: "No alcohol-containing mouthwash — it causes or worsens stomatitis. Use salt-water rinses; soft brush; soft bland diet.",
        options: [
          { t: "No: alcohol mouthwash worsens stomatitis; use salt water", ok: true, why: "Alcohol irritates damaged mucosa.", ref: "Merck 2026" },
          { t: "Yes: it sterilises the ulcers", ok: false, harm: 25, pit: "alcohol-mouthwash", why: "It worsens the inflammation." },
          { t: "Hydrogen peroxide rinses hourly", ok: false, harm: 10, why: "Not recommended; salt water is safer." },
          { t: "Aspirin held against the ulcers", ok: false, harm: 15, why: "Topical aspirin causes chemical burns." }
        ] },
      { type: "choose", tag: "Toddler", q: "A different case: 2-year-old with fever, drooling, refusing drinks, swollen bleeding gums with ulcers.", sec: "scenarios",
        teach: "Primary herpetic gingivostomatitis (gums always involved): fluids, analgesia (paracetamol before drinks), lidocaine caution in young children, antiviral early; no steroid. Ignoring fluids in a child causes dehydration. Steroid rinses spread herpes.",
        options: [
          { t: "Primary herpes: fluids with analgesia before drinks, early aciclovir, no steroid", ok: true, why: "Hydration and antiviral; steroids spread the virus.", ref: "Merck 2026" },
          { t: "Steroid mouth rinse", ok: false, harm: 25, pit: "steroid-herpes", why: "Steroid rinses spread herpes infection." },
          { t: "Antibiotics and home without fluid plan", ok: false, harm: 30, pit: "child-fluids", why: "Dehydration is the main danger." },
          { t: "Nystatin only", ok: false, harm: 15, why: "This is viral, not candida." }
        ] },
      { type: "choose", tag: "Months", q: "An older woman has had oral erosions for months, and now flaccid blisters on her trunk.", sec: "scenarios",
        teach: "Oral erosions first, later flaccid skin bullae, Nikolsky positive: pemphigus vulgaris — dermatology, biopsy. Any ulcer not healing in 2 weeks: biopsy (STG).",
        options: [
          { t: "Suspect pemphigus vulgaris: dermatology and biopsy", ok: true, why: "Chronic oral erosions preceding flaccid blisters fit pemphigus.", ref: "Merck 2026" },
          { t: "More antifungal gel", ok: false, harm: 20, why: "Delays a potentially fatal diagnosis." },
          { t: "Aphthous ulcers: triamcinolone paste only", ok: false, harm: 15, why: "Skin blisters point to pemphigus." },
          { t: "Reassure", ok: false, harm: 20, why: "Untreated pemphigus is dangerous." }
        ] }
    ],
    debrief: "<ul><li>Stomatitis with fever, red eyes, skin targets/blisters, positive Nikolsky or a new drug = red flags — look beyond the mouth.</li><li>Mouth + eyes + skin 1–4 weeks after co-trimoxazole = SJS: stop the drug permanently, admit, fluids, eye care, analgesic rinses.</li><li>No alcohol mouthwash; salt-water rinses; lidocaine before meals; steroid rinse only if infection excluded.</li><li>Toddler with bleeding gums and ulcers = primary herpes: fluids, early aciclovir, no steroids.</li><li>Months of oral erosions then flaccid blisters = pemphigus: biopsy. Any ulcer not healing in 2 weeks: biopsy.</li></ul>"
  });

  /* ===================== 5. Night terrors — and the 'terrors' that were seizures ===================== */
  add({
    id: "parasomnia-5y-terrors-snoring", chapter: "parasomnias-child", chapterTitle: "Night Terrors, Sleepwalking and Nightmares (Parasomnias)",
    title: "Screaming at 10 pm every night", teaser: "A 5-year-old screams, sweats and thrashes about an hour after falling asleep every night, cannot be comforted, and remembers nothing. His grandmother fears spirits; a clinic offered a sedative. He also snores loudly. The consultant names night terrors, treats the trigger, uses a simple timing trick — and knows when nocturnal episodes are epilepsy instead.", specialty: "Paediatrics / Sleep Medicine", hue: 230, level: 3, diff: 5, band: 6,
    badge: "Timing and Recall", diagnosis: "Night terrors triggered by obstructive sleep apnoea",
    patient: "Boy, 5 years, 18 kg", setting: "District hospital, Wangdue",
    vitals: { Pulse: "96", BP: "96/60", Tonsils: "grade 3", BMI: "normal" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Untreated triggers and unsafe rooms risk injury and family exhaustion." },
    objectives: [
      { t: "Recognise night terrors and reassure", stages: [3, 4] },
      { t: "Find and treat triggers", stages: [5, 6] },
      { t: "Use non-drug treatments and safety", stages: [7, 8] },
      { t: "Recognise red flags and nightmares", stages: [9] }
    ],
    pitfalls: [
      { id: "wake-child", t: "Waking or shaking a child in a night terror." },
      { id: "sedative-first", t: "Sedatives as first-line." },
      { id: "terror-nightmare", t: "Confusing terrors with nightmares." },
      { id: "miss-epilepsy", t: "Missing nocturnal frontal lobe epilepsy." }
    ],
    intro: "<p>A <b>5-year-old boy</b> <b>screams, sweats and thrashes</b> about <b>an hour after falling asleep</b> most nights. His eyes are open but he <b>cannot be comforted</b>, then falls back asleep and <b>remembers nothing</b>. He <b>snores loudly</b>. His grandmother fears spirits; a clinic offered a sedative.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing and recall", a: "<b>First hours of sleep (~10 pm); no memory in the morning.</b>", k: "key", min: 1, why: "Early-night episodes without recall are disorders of arousal.", sec: "overview" },
        { t: "Snoring and breathing", a: "<b>Loud snoring with pauses; mouth-breathing.</b>", k: "key", min: 1, why: "Sleep apnoea can trigger arousals.", sec: "patho" },
        { t: "Episode pattern", a: "<b>One episode a night, varied movements, never in the day.</b>", k: "key", min: 1, why: "Single, varied episodes argue against epilepsy.", sec: "ddx" },
        { t: "Bedtime and sleep length", a: "Late, irregular bedtimes; phone use in bed.", k: "ok", min: 1, why: "Sleep deprivation primes arousals.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Throat and nose", a: "<b>Large tonsils (grade 3).</b>", k: "key", min: 1, why: "Adenotonsillar hypertrophy causes childhood sleep apnoea.", sec: "invest" },
        { t: "Neurological examination", a: "Normal.", k: "ok", min: 1, why: "Neurological signs would prompt further tests.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Home video of an episode", tier: 1, tat: 10, a: "<b>Sits up screaming, eyes open, inconsolable, settles after 5 minutes.</b>", k: "key", why: "Video helps confirm the type.", sec: "invest" },
        { t: "ENT review for sleep apnoea", tier: 3, tat: 120, a: "Obstructive sleep apnoea from adenotonsillar hypertrophy.", k: "key", why: "Treating apnoea removes a trigger.", sec: "invest" },
        { t: "Routine EEG and brain MRI", tier: 3, tat: 120, a: "—", k: "low", why: "Not needed without red flags.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What are these episodes?", sec: "overview",
        teach: "Night terror: ages 3–8; first third of the night (deep non-REM); screams, terror, sweating; cannot be comforted; no memory. Nightmare: later in the night (REM), child wakes fully, remembers the dream, seeks comfort.",
        options: [
          { t: "Night terrors (partial arousal from deep non-REM sleep)", ok: true, why: "Early-night, inconsolable, no recall, age 5.", ref: "Merck 2025" },
          { t: "Nightmares", ok: false, harm: 15, pit: "terror-nightmare", why: "Nightmares are later in the night with recall." },
          { t: "Spirit possession", ok: false, harm: 15, why: "Night terrors are a sleep phenomenon." },
          { t: "Psychiatric illness", ok: false, harm: 15, why: "Night terrors are not a mental illness." }
        ] },
      { type: "choose", tag: "Explain", q: "How do you explain this to his grandmother?", sec: "manage",
        teach: "Reassure: common, not harmful to the brain, not a psychiatric illness, almost always outgrown. Night terrors are not spirit possession — explain kindly.",
        options: [
          { t: "Kindly explain it is a common sleep pattern he will outgrow, not spirits or illness", ok: true, why: "Reassurance reduces family fear.", ref: "Merck 2025" },
          { t: "Agree it is spirits", ok: false, harm: 15, why: "Families need accurate information." },
          { t: "Say he has a brain disease", ok: false, harm: 20, why: "Calling it a brain disease is frightening and untrue." },
          { t: "Dismiss her concern rudely", ok: false, harm: 10, why: "Respectful explanation builds trust." }
        ] },
      { type: "choose", tag: "Trigger", q: "He snores with pauses and has big tonsils. What next?", sec: "scenarios",
        teach: "Child with loud snoring and night terrors: treat sleep apnoea (adenotonsillar review). Triggers: too little sleep, irregular bedtimes, illness, stress, snoring (apnoea), restless legs.",
        options: [
          { t: "Treat the sleep apnoea (ENT/adenotonsillar review)", ok: true, why: "Apnoea triggers partial arousals.", ref: "Merck 2025" },
          { t: "Ignore the snoring", ok: false, harm: 15, why: "It is a treatable trigger." },
          { t: "Sedative to deepen sleep", ok: false, harm: 25, pit: "sedative-first", why: "Sedatives worsen apnoea and are rarely needed." },
          { t: "Antibiotics for tonsils", ok: false, harm: 10, why: "The problem is size and obstruction." }
        ] },
      { type: "choose", tag: "Sleep", multi: true, q: "What else reduces episodes? Select all that apply.", sec: "manage",
        teach: "Regular, sufficient sleep; avoid sleep deprivation, late irregular bedtimes, caffeine and screens. Safe bedroom: lock windows and doors, gate stairs, secure stoves (bukhari), low bed.",
        options: [
          { t: "Regular early bedtime and enough sleep", ok: true, why: "Sleep deprivation primes arousals.", ref: "Mainieri 2023" },
          { t: "No phone or caffeine before bed", ok: true, why: "Screens and caffeine both disturb sleep." },
          { t: "Make the room safe: windows, stairs, stove", ok: true, why: "Prevents injury if he gets up." },
          { t: "Keep him up late so he sleeps deeper", ok: false, harm: 15, why: "Sleep deprivation increases episodes." }
        ] },
      { type: "choose", tag: "During", q: "What should parents do during an episode?", sec: "pearls",
        teach: "During an episode: stay calm, keep the child safe, do not try to wake or restrain. Waking or shaking prolongs confusion and agitation.",
        options: [
          { t: "Stay close and keep him safe; don't wake, shake or restrain him", ok: true, why: "Waking prolongs confusion.", ref: "Merck 2025" },
          { t: "Shake him awake", ok: false, harm: 20, pit: "wake-child", why: "Prolongs confusion and agitation." },
          { t: "Splash cold water on his face", ok: false, harm: 20, pit: "wake-child", why: "Waking him with cold water makes the episode worse." },
          { t: "Hold him down firmly", ok: false, harm: 20, why: "Restraint increases agitation and injury." }
        ] },
      { type: "choose", tag: "Timing trick", q: "Episodes still happen at about 10 pm. Which non-drug technique helps?", sec: "conflicts",
        teach: "Scheduled awakenings: gently wake the child 15–20 minutes before the usual episode time, every night for 1–4 weeks. Medicine only for frequent, dangerous episodes despite measures — specialist decision.",
        options: [
          { t: "Scheduled awakenings at about 9.40 pm nightly for 1–4 weeks", ok: true, why: "Interrupts the predictable arousal cycle.", ref: "Mainieri 2023" },
          { t: "Clonazepam nightly", ok: false, harm: 20, pit: "sedative-first", why: "Medicine is rarely needed and specialist-only." },
          { t: "Melatonin", ok: false, harm: 10, why: "Evidence is insufficient for NREM parasomnias." },
          { t: "Wake him during the terror", ok: false, harm: 15, pit: "wake-child", why: "Waking during an episode worsens it." }
        ] },
      { type: "choose", tag: "Red flags", q: "A different child has 5 brief stiffening episodes a night, always the same posture, sometimes from light sleep.", sec: "ddx",
        teach: "Sleep-related hypermotor (frontal lobe) epilepsy: brief, stereotyped episodes, often several a night, any time, dystonic postures. Red flags: stereotyped, several per night, injuries, daytime episodes, adult onset → EEG / video-polysomnography.",
        options: [
          { t: "Suspect nocturnal frontal lobe epilepsy: EEG / video-polysomnography", ok: true, why: "Stereotyped, repeated nightly episodes are red flags.", ref: "Mainieri 2023" },
          { t: "Night terrors: reassure", ok: false, harm: 25, pit: "miss-epilepsy", why: "The pattern does not fit terrors." },
          { t: "Nightmares", ok: false, harm: 15, why: "No full waking with recall." },
          { t: "Scheduled awakenings", ok: false, harm: 15, pit: "miss-epilepsy", why: "Seizures need diagnosis and treatment." }
        ] }
    ],
    debrief: "<ul><li>Early-night screaming, inconsolable, eyes open, no recall, age 3–8 = night terrors (deep NREM); nightmares are late-night with full waking and recall.</li><li>Reassure kindly — not spirits, not illness, outgrown.</li><li>Treat triggers: sleep apnoea (big tonsils), short or irregular sleep, screens, caffeine.</li><li>During an episode: keep safe, don't wake or restrain. Scheduled awakenings 15–20 min before the usual time for 1–4 weeks. Sedatives rarely, specialist-only.</li><li>Stereotyped, several-per-night or daytime episodes = possible epilepsy → EEG/video-polysomnography.</li></ul>"
  });
})();
