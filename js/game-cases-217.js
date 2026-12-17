/* Clinical Quest cases, set 217 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — medicolegal and professional judgement.
   Sexual assault care, death certification, a living kidney donor, a burnt-out colleague, a medical certificate request.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks EXPERT OPINION or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Sexual assault ===================== */
  add({
    id: "assault-ten-hours-pep-evidence", chapter: "assault-medicolegal", chapterTitle: "Physical and Sexual Assault — Clinical and Medicolegal Care",
    title: "Ten hours after", teaser: "A 22-year-old woman arrives 10 hours after being raped by a stranger. She has bruises on her arms. HIV prevention, pregnancy, infection, evidence, safety — in the right order, and only with her consent.", specialty: "Emergency medicine", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Consent at Every Step", diagnosis: "Sexual assault — post-exposure care and medicolegal examination",
    patient: "Woman, 22", setting: "Emergency room, Thimphu",
    vitals: { HR: "104", BP: "122/78", RR: "18", T: "36.8 °C" }, start: 60, target: 12,
    decay: { grace: 12, every: 4, drop: 3, why: "HIV PEP works best within hours; every delay lowers protection." },
    objectives: [
      { t: "Trauma-informed consent", stages: [3] },
      { t: "PEP, emergency contraception and STI prophylaxis", stages: [5, 6, 7] },
      { t: "Record, follow up and protect", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "no-consent", t: "Examining or collecting evidence without separate consent." },
      { id: "delay-pep", t: "Delaying PEP." },
      { id: "dose", t: "Dose errors." }
    ],
    intro: "<p>A <b>22-year-old woman</b> arrives with a friend <b>10 hours after being raped by a stranger</b>. She is shaking and quiet.</p>",
    stages: [
      { type: "history", q: "Take a history in a private room.", hint: "Each step takes about 1 minute.", items: [
        { t: "Time, type of contact, condom", a: "<b>10 hours ago; vaginal penetration; no condom.</b>", k: "key", min: 1, why: "Timing decides PEP and emergency contraception.", sec: "presentation" },
        { t: "Activities since (washing, changing)", a: "Has not bathed; changed clothes, kept them in a bag.", k: "key", min: 1, why: "Washing and time degrade evidence.", sec: "presentation" },
        { t: "LMP and contraception", a: "LMP 2 weeks ago; no contraception.", k: "ok", min: 1, why: "Pregnancy risk if no contraception.", sec: "presentation" },
        { t: "Thoughts of self-harm, safety", a: "Frightened; no suicidal thoughts; lives with her sister.", k: "ok", min: 1, why: "Screen for suicide risk and ongoing danger.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine with consent and a chaperone.", hint: "Each step takes about 1 minute.", items: [
        { t: "Whole body", a: "<b>Fingertip bruises on both upper arms.</b>", k: "key", min: 1, why: "Extragenital injury is common (~52%); document on a body map.", sec: "overview" },
        { t: "Head, neck, chest, abdomen", a: "No strangulation marks; no serious injury.", k: "ok", min: 1, why: "Treat life-threatening injuries first.", sec: "ddx" }
      ] },
      { type: "tests", q: "Before emergency contraception.", items: [
        { t: "Urine pregnancy test", tier: 1, tat: 5, a: "<b>Negative.</b>", k: "key", why: "Pregnancy test before emergency contraception.", sec: "invest" }
      ] },
      { type: "choose", tag: "Consent", q: "How do you approach examination, evidence and reporting?", sec: "presentation",
        teach: "Trauma-informed approach: private room, explain each step, ask consent separately for examination, evidence and police reporting; same-sex examiner if preferred; chaperone.",
        options: [
          { t: "Explain each step; ask separate consent for examination, evidence and police reporting; offer a same-sex examiner", ok: true, why: "Separate consent returns control to the survivor.", ref: "Assault chapter [1]" },
          { t: "Collect evidence first, explain later", ok: false, harm: 30, pit: "no-consent", why: "Consent is needed before examination or evidence." },
          { t: "Refuse treatment unless she reports to police", ok: false, harm: 35, why: "Medical care does not depend on reporting." },
          { t: "Examine in the open emergency bay to save time", ok: false, harm: 20, why: "Privacy is part of trauma-informed care." }
        ] },
      { type: "choose", tag: "Priority", q: "What happens first after life-threatening injury is excluded?", sec: "patho",
        teach: "Time-critical care: HIV PEP best < 4 h, no later than 72 h; oral emergency contraception less effective after 72 h; see the survivor immediately — no waiting queue.",
        options: [
          { t: "First PEP dose now, alongside the examination", ok: true, why: "PEP is most effective the sooner it starts.", ref: "Assault chapter [1][3]" },
          { t: "Wait for HIV test result before PEP", ok: false, harm: 25, pit: "delay-pep", why: "The first PEP dose is given immediately." },
          { t: "Send her to the OPD queue", ok: false, harm: 25, pit: "delay-pep", why: "See the survivor immediately." },
          { t: "PEP not needed after 6 hours", ok: false, harm: 30, pit: "delay-pep", why: "PEP can start up to 72 hours." }
        ] },
      { type: "choose", tag: "PEP", q: "Which PEP regimen?", sec: "manage",
        teach: "Bhutan HIV guideline 2024: TDF + 3TC + DTG for 28 days, first dose immediately (≤ 72 h).",
        options: [
          { t: "TDF + 3TC + DTG for 28 days", ok: true, why: "The national PEP regimen and duration.", ref: "Assault chapter [3] (Bhutan HIV guideline 2024)" },
          { t: "TDF + 3TC + DTG for 7 days", ok: false, harm: 25, why: "PEP lasts 28 days, not 7." },
          { t: "Single dose nevirapine", ok: false, harm: 30, why: "Single-dose nevirapine is not the PEP regimen." },
          { t: "Doxycycline only", ok: false, harm: 30, why: "Doxycycline doesn't prevent HIV." }
        ] },
      { type: "choose", tag: "Contraception", q: "Pregnancy test negative, 10 hours. Emergency contraception?", sec: "manage",
        teach: "Emergency contraception for all with a negative pregnancy test: levonorgestrel 1.5 mg orally (best within 72 h); copper IUD up to 5 days.",
        options: [
          { t: "Levonorgestrel 1.5 mg orally now", ok: true, why: "Within 72 h with a negative test.", ref: "Assault chapter [1]; NEML" },
          { t: "Levonorgestrel 15 mg", ok: false, harm: 35, pit: "dose", why: "Tenfold error: the dose is 1.5 mg." },
          { t: "Wait for her next period", ok: false, harm: 25, why: "Emergency contraception is time-limited." },
          { t: "Not needed — single exposure", ok: false, harm: 25, why: "Offer to all with a negative test." }
        ] },
      { type: "choose", tag: "STI", multi: true, q: "STI prophylaxis — select all that apply.", sec: "manage",
        teach: "Ceftriaxone 500 mg IM once (1 g if ≥ 150 kg) + doxycycline 100 mg twice daily for 7 days; women also metronidazole 500 mg twice daily for 7 days.",
        options: [
          { t: "Ceftriaxone 500 mg IM once", ok: true, why: "Covers gonorrhoea at the chapter dose.", ref: "Assault chapter [1]" },
          { t: "Doxycycline 100 mg twice daily for 7 days", ok: true, why: "Covers chlamydia for 7 days." },
          { t: "Metronidazole 500 mg twice daily for 7 days", ok: true, why: "Women also get metronidazole for trichomonas and BV." },
          { t: "Ceftriaxone 5 g IM", ok: false, harm: 30, pit: "dose", why: "Tenfold error: the dose is 500 mg IM." }
        ] },
      { type: "choose", tag: "Record", q: "How should the notes be written?", sec: "presentation",
        teach: "Write legibly in plain language — the record may be used in court; document with body maps.",
        options: [
          { t: "Legible, plain-language notes with a body map; her account in her words", ok: true, why: "The record may be used in court.", ref: "Assault chapter [1]" },
          { t: "Your opinion on whether she is telling the truth", ok: false, harm: 25, why: "Record findings without judgement." },
          { t: "Brief notes with abbreviations", ok: false, harm: 15, why: "Write legibly in plain language for court." },
          { t: "No notes to protect privacy", ok: false, harm: 25, why: "Documentation is essential." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Follow-up plan?", sec: "manage",
        teach: "Hepatitis B vaccine at 0, 1 and 6 months unless immune; HPV vaccine 9–26 y if unvaccinated; follow-up every 2 weeks initially; HIV tests; mental health support. Under age of consent → child protection.",
        options: [
          { t: "Hep B vaccine 0, 1, 6 months; review every 2 weeks; HIV tests; mental health support", ok: true, why: "Completes prevention and psychological care.", ref: "Assault chapter [1]" },
          { t: "No follow-up needed after PEP", ok: false, harm: 25, why: "Follow-up includes HIV tests and mental health." },
          { t: "Benzodiazepines for a month", ok: false, harm: 20, why: "Non-judgemental support and referral if severe." },
          { t: "Tell her family without consent", ok: false, harm: 25, why: "Confidentiality; she decides who is told." }
        ] }
    ],
    debrief: `<ul><li><b>Trauma-informed:</b> private room, separate consent for exam, evidence and police.</li>
      <li><b>PEP now:</b> TDF + 3TC + DTG × 28 days (≤ 72 h).</li>
      <li><b>LNG 1.5 mg</b> after negative test; ceftriaxone 500 mg IM + doxycycline + metronidazole.</li>
      <li><b>Notes for court;</b> hep B 0/1/6; review every 2 weeks.</li></ul>`
  });

  /* ===================== 2. Death certification ===================== */
  add({
    id: "death-cert-aspiration-ich-chain", chapter: "death-certification", chapterTitle: "Death certification (cause of death)",
    title: "Write the chain, not the arrest", teaser: "A 74-year-old man with hypertension and diabetes died on the ward of aspiration pneumonia 10 days after an intracerebral haemorrhage. The intern's draft says 'cardiac arrest'. Fix it — and know when not to certify.", specialty: "General medicine", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Underlying Cause Last", diagnosis: "Death certificate: aspiration pneumonia due to ICH due to hypertension",
    patient: "Man, 74 (deceased)", setting: "Medical ward, Mongar regional hospital",
    vitals: { Status: "Deceased", Time: "04:20", Ward: "Medical", Days: "10" }, start: 60, target: 6,
    decay: { grace: 6, every: 5, drop: 3, why: "The family waits for the certificate to proceed with rites." },
    objectives: [
      { t: "Build the causal chain", stages: [2, 3] },
      { t: "Fix common errors", stages: [4] },
      { t: "Know when to report", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "mode", t: "Writing a mode of dying." },
      { id: "certify-unnatural", t: "Certifying an unnatural death." }
    ],
    intro: "<p>A <b>74-year-old man</b> died at 04:20. The intern's draft certificate reads: <b>'(a) cardiac arrest'</b>.</p>",
    stages: [
      { type: "history", q: "Review the record.", hint: "Each step takes about 1 minute.", items: [
        { t: "Admission diagnosis", a: "<b>Intracerebral haemorrhage 10 days ago; long-standing hypertension.</b>", k: "key", min: 1, why: "The underlying cause starts the chain.", sec: "glance" },
        { t: "Terminal event", a: "<b>Aspiration pneumonia from day 7.</b>", k: "key", min: 1, why: "The direct cause goes on line (a).", sec: "glance" },
        { t: "Other conditions", a: "Type 2 diabetes for 15 years.", k: "ok", min: 1, why: "Contributing conditions go in Part 2.", sec: "overview" },
        { t: "Any fall, injury or procedure?", a: "None.", k: "ok", min: 1, why: "Injury or procedure-related deaths are reported.", sec: "manage" }
      ] },
      { type: "choose", tag: "Part 1", q: "Correct Part 1?", sec: "presentation",
        teach: "Part 1: direct cause on (a), then 'due to' back to the underlying cause on the lowest line; one condition per line; consecutive lines.",
        options: [
          { t: "(a) aspiration pneumonia, due to (b) intracerebral haemorrhage, due to (c) hypertension", ok: true, why: "Direct cause first, underlying cause on the lowest line.", ref: "Death certification chapter [1] (WHO)" },
          { t: "(a) hypertension, (b) ICH, (c) aspiration pneumonia", ok: false, harm: 20, why: "Reversed: the underlying cause goes on the lowest line." },
          { t: "(a) ICH and pneumonia and hypertension", ok: false, harm: 15, why: "Write only one condition per line." },
          { t: "(a) cardiac arrest", ok: false, harm: 25, pit: "mode", why: "A mode of dying is not a cause." }
        ] },
      { type: "choose", tag: "Part 2", q: "Where does diabetes go?", sec: "overview",
        teach: "Part 2: other significant conditions contributing but not in the chain.",
        options: [
          { t: "Part 2: type 2 diabetes", ok: true, why: "Contributing but not in the causal chain.", ref: "Death certification chapter" },
          { t: "Line (a)", ok: false, harm: 15, why: "Diabetes is not the direct cause." },
          { t: "Leave it off", ok: false, harm: 10, why: "Significant contributors belong in Part 2." },
          { t: "As 'DM2' abbreviation", ok: false, harm: 10, why: "Write conditions in full, no abbreviations." }
        ] },
      { type: "choose", tag: "Errors", multi: true, q: "Which are certification errors? Select all.", sec: "ddx",
        teach: "Errors: mode of dying (cardiac arrest), blank lines in sequence, two conditions on one line, underlying cause in Part 2, abbreviations.",
        options: [
          { t: "Writing 'cardiac arrest' as the cause", ok: true, why: "Mode of dying — write the disease.", ref: "Death certification chapter (WHO handbook)" },
          { t: "Leaving a blank line between (a) and (c)", ok: true, why: "Lines must be consecutive." },
          { t: "Putting the underlying cause in Part 2", ok: true, why: "The underlying cause belongs in Part 1." },
          { t: "Writing the onset-to-death interval", ok: false, harm: 10, why: "The interval column is part of a good certificate." }
        ] },
      { type: "choose", tag: "Fall", scene: "<p>Another patient, 80, died 3 days after <b>a fall at home</b> with a hip fracture.</p>", q: "Certify?", sec: "scenarios",
        teach: "Injury, poisoning, violence, suicide, unknown cause, in custody, after procedure → inform police/medico-legal. Death after a fall is unnatural.",
        options: [
          { t: "Do not certify — death after a fall is unnatural; inform police", ok: true, why: "Injury-related deaths go to police and medico-legal examination.", ref: "Death certification chapter; Bhutan note" },
          { t: "Certify as old age", ok: false, harm: 30, pit: "certify-unnatural", why: "A fall makes it unnatural." },
          { t: "Certify as pneumonia only", ok: false, harm: 30, pit: "certify-unnatural", why: "Omitting the fall hides an unnatural death." },
          { t: "Ask the family whether to report", ok: false, harm: 20, why: "Reporting is required, not optional." }
        ] },
      { type: "choose", tag: "Overdose", scene: "<p>A <b>35-year-old</b> dies after an <b>amitriptyline overdose</b>.</p>", q: "Certify?", sec: "drugs",
        teach: "Drug-related deaths (overdose, ADR) are unnatural — report.",
        options: [
          { t: "Report — drug-related deaths are unnatural", ok: true, why: "Overdose deaths go to police/medico-legal.", ref: "Death certification chapter" },
          { t: "Certify 'cardiac arrhythmia'", ok: false, harm: 30, pit: "certify-unnatural", why: "Overdose is unnatural; report." },
          { t: "Certify to spare the family", ok: false, harm: 30, pit: "certify-unnatural", why: "Report regardless of family wishes." },
          { t: "Write 'unknown' and certify", ok: false, harm: 25, pit: "certify-unnatural", why: "Unknown cause also needs reporting." }
        ] },
      { type: "choose", tag: "Home", scene: "<p>An <b>88-year-old with known heart failure</b> is found dead in bed; no injury; family describe slow decline.</p>", q: "Certify?", sec: "scenarios",
        teach: "Elderly found dead at home with known heart failure: certify if natural and consistent; else police.",
        options: [
          { t: "Certify if natural and consistent with known heart failure", ok: true, why: "Natural, expected death with a known cause.", ref: "Death certification chapter" },
          { t: "Always report every home death to police", ok: false, harm: 15, why: "Natural, consistent deaths can be certified." },
          { t: "Write 'cardiac arrest'", ok: false, harm: 20, pit: "mode", why: "Write the disease, not the mode." },
          { t: "Certify without seeing the body or record", ok: false, harm: 20, why: "Confirm it is natural and consistent." }
        ] }
    ],
    debrief: `<ul><li><b>Part 1:</b> (a) direct cause → due to → underlying cause on the lowest line.</li>
      <li><b>Part 2:</b> contributing conditions.</li>
      <li><b>Never</b> 'cardiac arrest'; one condition per line; no abbreviations.</li>
      <li><b>Falls, injury, overdose, custody</b> → police, don't certify.</li></ul>`
  });

  /* ===================== 3. Living kidney donor ===================== */
  add({
    id: "kidney-donor-mother-bp-150", chapter: "organ-donation", chapterTitle: "Organ donation and living kidney donors",
    title: "A mother offers a kidney", teaser: "A 30-year-old man on dialysis is being referred to India for a transplant. His mother, 55, insists on donating; her BP is 150/95. An 'unrelated donor' has also been offered — for money. Voluntary, safe, legal.", specialty: "Nephrology", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Voluntary and Legal", diagnosis: "Living kidney donor evaluation",
    patient: "Woman, 55 (prospective donor)", setting: "Nephrology clinic, JDWNRH",
    vitals: { BP: "150/95", HR: "78", BMI: "29", T: "36.6 °C" }, start: 60, target: 7,
    decay: { grace: 7, every: 5, drop: 3, why: "Her son waits on dialysis while the work-up is delayed." },
    objectives: [
      { t: "Confirm voluntariness", stages: [3] },
      { t: "Assess donor risk", stages: [4, 5] },
      { t: "Legal and lifelong care", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "coercion", t: "Ignoring pressure or payment." },
      { id: "skip-risk", t: "Skipping risk assessment." }
    ],
    intro: "<p>A 55-year-old mother wants to <b>donate a kidney to her son</b>, 30, on dialysis. Her <b>BP is 150/95</b>.</p>",
    stages: [
      { type: "history", q: "Talk with her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Is anyone pressuring her?", a: "<b>Her husband told her 'it's your duty'.</b>", k: "key", min: 1, why: "Living donation must be voluntary without undue pressure.", sec: "glance" },
        { t: "Diabetes, stones, family kidney disease", a: "No diabetes or stones; no family kidney disease.", k: "ok", min: 1, why: "Part of the KDIGO evaluation.", sec: "presentation" },
        { t: "BP history", a: "Never treated; told 'slightly high' before.", k: "ok", min: 1, why: "BP is a donor risk predictor.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "BP repeated, BMI", a: "<b>BP 150/95 repeated; BMI 29.</b>", k: "key", min: 1, why: "BP and BMI enter the risk assessment.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "eGFR (creatinine + cystatin C), ACR, HbA1c", tier: 2, tat: 1440, a: "<b>eGFR 88; ACR normal; HbA1c 5.6%.</b>", k: "key", why: "KDIGO donor tests.", sec: "invest" }
      ] },
      { type: "choose", tag: "Voluntary", q: "Her husband says it's her duty. What do you do?", sec: "glance",
        teach: "Living donation must be voluntary without undue pressure (KDIGO).",
        options: [
          { t: "Explore her own wishes; make clear she can decline without blame; proceed only if voluntary", ok: true, why: "Voluntariness is the first requirement.", ref: "Organ donation chapter [1] (KDIGO)" },
          { t: "Proceed — mothers always donate", ok: false, harm: 30, pit: "coercion", why: "Pressure invalidates consent." },
          { t: "Let the husband decide", ok: false, harm: 30, pit: "coercion", why: "Donation is her own decision." },
          { t: "Refuse her outright", ok: false, harm: 15, why: "Explore wishes; she may still choose freely." }
        ] },
      { type: "choose", tag: "Risk", q: "BP 150/95, BMI 29, normal eGFR/ACR. Next?", sec: "scenarios",
        teach: "Assess each donor's lifetime risk using age, eGFR, albuminuria, BMI, BP and diabetes (KDIGO). Mother, 55, BP 150/95 → specialist risk assessment.",
        options: [
          { t: "Specialist risk assessment using age, eGFR, ACR, BMI, BP and glucose", ok: true, why: "Her BP needs formal risk assessment.", ref: "Organ donation chapter (KDIGO)" },
          { t: "Approve now — eGFR is normal", ok: false, harm: 25, pit: "skip-risk", why: "BP and BMI also predict risk." },
          { t: "Reject automatically for BP", ok: false, harm: 15, why: "Assess risk formally, not automatically." },
          { t: "Ignore BP; it's stress", ok: false, harm: 20, pit: "skip-risk", why: "BP is a donor risk predictor." }
        ] },
      { type: "choose", tag: "Explain", q: "She asks about her own risk.", sec: "patho",
        teach: "Small increase in lifetime kidney failure risk, depending on predictors (KDIGO); lifelong follow-up.",
        options: [
          { t: "A small increase in lifetime kidney failure risk that depends on her own predictors; lifelong follow-up", ok: true, why: "Honest, individualised risk information.", ref: "Organ donation chapter (KDIGO)" },
          { t: "No risk at all", ok: false, harm: 20, why: "There is a small increase in risk." },
          { t: "She will certainly need dialysis", ok: false, harm: 20, why: "The increase in risk is small." },
          { t: "Avoid discussing risk", ok: false, harm: 20, why: "Informed consent needs risk information." }
        ] },
      { type: "choose", tag: "Payment", q: "A broker offers an unrelated 'donor' for money.", sec: "scenarios",
        teach: "Unrelated 'donor' offered for money: stop — illegal. Coercion and payment exclude donation (KDIGO).",
        options: [
          { t: "Stop — paid donation is illegal and excluded", ok: true, why: "Payment excludes donation.", ref: "Organ donation chapter (KDIGO)" },
          { t: "Accept if the donor consents", ok: false, harm: 35, pit: "coercion", why: "Payment is illegal regardless." },
          { t: "Refer the broker to India", ok: false, harm: 35, pit: "coercion", why: "Organ trading is illegal." },
          { t: "Ignore it", ok: false, harm: 20, why: "Stop it clearly; organ trading is illegal." }
        ] },
      { type: "choose", tag: "After", q: "If she donates, what follow-up?", sec: "manage",
        teach: "After donation: yearly BP, eGFR, ACR; avoid NSAIDs long term; healthy weight (expert opinion).",
        options: [
          { t: "Yearly BP, eGFR and ACR; avoid long-term ibuprofen/diclofenac; healthy weight", ok: true, why: "Protects her single kidney.", ref: "Organ donation chapter (EXPERT OPINION)" },
          { t: "No follow-up needed", ok: false, harm: 20, why: "Donors need lifelong follow-up." },
          { t: "Diclofenac for her back pain daily", ok: false, harm: 25, why: "Avoid NSAIDs after donation." },
          { t: "Only follow up the son", ok: false, harm: 20, why: "The donor needs her own follow-up." }
        ] }
    ],
    debrief: `<ul><li><b>Voluntary,</b> no pressure; payment = illegal.</li>
      <li><b>KDIGO risk:</b> age, eGFR, ACR, BMI, BP, glucose.</li>
      <li><b>BP 150/95</b> → specialist risk assessment.</li>
      <li><b>Lifelong:</b> yearly BP, eGFR, ACR; avoid NSAIDs.</li></ul>`
  });

  /* ===================== 4. Burnt-out colleague ===================== */
  add({
    id: "burnout-lone-bhu-mo-error", chapter: "health-worker-burnout", chapterTitle: "Burn-out in health workers",
    title: "The MO who stopped caring", teaser: "As the district consultant, you notice a young MO who works alone at a remote BHU: cynical about patients, drinking more, and he made a drug error last week. Burn-out — or depression too? Support him, and fix the work.", specialty: "Psychiatry", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Fix the Work Too", diagnosis: "Burn-out with depression in a health worker",
    patient: "Man, 29, medical officer", setting: "District hospital, Lhuentse",
    vitals: { HR: "84", BP: "126/80", Sleep: "4 h", T: "36.6 °C" }, start: 60, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Every week alone without support raises risk to him and his patients." },
    objectives: [
      { t: "Recognise burn-out", stages: [2] },
      { t: "Screen for depression and suicide", stages: [3, 4] },
      { t: "Individual and organisational plan", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "punish", t: "Disciplinary approach only." },
      { id: "no-screen", t: "Not screening for depression or suicide." }
    ],
    intro: "<p>A 29-year-old MO who works <b>alone at a remote BHU</b> has become <b>cynical about patients</b> and made a <b>drug error</b> last week.</p>",
    stages: [
      { type: "history", q: "Talk privately.", hint: "Each step takes about 1 minute.", items: [
        { t: "Energy, attitude, performance", a: "<b>Drained; 'patients are just a queue'; feels he's failing.</b>", k: "key", min: 1, why: "Exhaustion, mental distance and reduced efficacy are the three dimensions.", sec: "overview" },
        { t: "Mood outside work, sleep, alcohol", a: "<b>Low mood at home too; sleeps 4 h; drinks ara nightly.</b>", k: "key", min: 1, why: "Symptoms outside work suggest depression.", sec: "ddx" },
        { t: "Thoughts of suicide", a: "<b>'Sometimes I wish I wouldn't wake up.'</b>", k: "key", min: 1, why: "Screen for depression and suicide.", sec: "invest" },
        { t: "Workload", a: "On call every night for 8 months; no leave.", k: "ok", min: 1, why: "Workload and isolation drive burn-out.", sec: "patho" }
      ] },
      { type: "choose", tag: "Recognise", q: "How do you understand the work picture?", sec: "glance",
        teach: "ICD-11 burn-out: chronic workplace stress not successfully managed — exhaustion, mental distance/cynicism, reduced efficacy; applies only to work; not a medical condition.",
        options: [
          { t: "Burn-out (an occupational phenomenon), with possible depression to screen for", ok: true, why: "All three burn-out dimensions plus symptoms outside work.", ref: "Burn-out chapter [1] (WHO ICD-11)" },
          { t: "Laziness", ok: false, harm: 25, pit: "punish", why: "These are features of burn-out." },
          { t: "Burn-out only — no need to screen", ok: false, harm: 25, pit: "no-screen", why: "Symptoms outside work need depression screening." },
          { t: "Alcohol use disorder only", ok: false, harm: 15, why: "Alcohol is one sign of a wider picture." }
        ] },
      { type: "choose", tag: "Screen", q: "Next step?", sec: "invest",
        teach: "PHQ-9 for depression; suicide questions.",
        options: [
          { t: "PHQ-9 and direct suicide questions now", ok: true, why: "Passive death wish needs risk assessment.", ref: "Burn-out chapter (EXPERT OPINION)" },
          { t: "Tell him to take a holiday and move on", ok: false, harm: 30, pit: "no-screen", why: "Suicidal thoughts need assessment." },
          { t: "Report him to the council immediately", ok: false, harm: 25, pit: "punish", why: "Support first; assess risk." },
          { t: "Avoid asking about suicide", ok: false, harm: 30, pit: "no-screen", why: "Asking directly is essential." }
        ] },
      { type: "choose", tag: "Depression", q: "PHQ-9 is 18; no plan or intent.", sec: "manage",
        teach: "Depression: treat (fluoxetine). No drug for burn-out; avoid self-prescribed sedatives.",
        options: [
          { t: "Treat depression (fluoxetine) with counselling; no self-prescribed sedatives; safety plan", ok: true, why: "Depression needs treatment; burn-out has no drug.", ref: "Burn-out chapter (EXPERT OPINION)" },
          { t: "He can prescribe himself diazepam", ok: false, harm: 30, why: "Avoid self-prescribed sedatives." },
          { t: "Nothing — it's just burn-out", ok: false, harm: 25, pit: "no-screen", why: "PHQ-9 18 means depression to treat." },
          { t: "Alcohol helps sleep", ok: false, harm: 25, why: "Alcohol is a harmful coping sign." }
        ] },
      { type: "choose", tag: "Individual", multi: true, q: "Individual support — select all.", sec: "manage",
        teach: "Individual: rest, sleep, exercise, peer support, counselling; confidential, without career penalty.",
        options: [
          { t: "Rest and leave", ok: true, why: "He has had no leave for 8 months.", ref: "Burn-out chapter" },
          { t: "Confidential counselling without career penalty", ok: true, why: "Counselling should be safe to access." },
          { t: "Peer support", ok: true, why: "Isolation drives burn-out." },
          { t: "More night shifts to prove himself", ok: false, harm: 25, why: "Workload is a driver of burn-out." }
        ] },
      { type: "choose", tag: "System", q: "As consultant, what about the work itself?", sec: "manage",
        teach: "Organisational: workload, rosters, debriefing, team support. Lone workers and juniors are higher risk.",
        options: [
          { t: "Fix the roster and on-call, arrange relief cover and regular debriefing", ok: true, why: "Burn-out needs work changes, not just individual coping.", ref: "Burn-out chapter (EXPERT OPINION)" },
          { t: "Nothing — it's his problem", ok: false, harm: 25, pit: "punish", why: "Organisational drivers must change." },
          { t: "Transfer him to an even more remote post", ok: false, harm: 25, why: "Isolation worsens burn-out." },
          { t: "Formal warning for the error", ok: false, harm: 20, pit: "punish", why: "Errors are a sign; address causes." }
        ] },
      { type: "choose", tag: "You", q: "You realise you also 'feel nothing' for patients lately.", sec: "scenarios",
        teach: "You feel nothing for patients: rest, talk, screen yourself.",
        options: [
          { t: "Rest, talk to someone, screen yourself", ok: true, why: "Consultants are also at risk.", ref: "Burn-out chapter" },
          { t: "Ignore it — consultants are immune", ok: false, harm: 20, why: "Anyone can burn out, consultants included." },
          { t: "Self-prescribe sedatives", ok: false, harm: 25, why: "Avoid self-prescribed sedatives." },
          { t: "Work harder", ok: false, harm: 15, why: "Rest and support help, not more work." }
        ] }
    ],
    debrief: `<ul><li><b>Burn-out:</b> exhaustion, cynicism, inefficacy — work only, not a disease.</li>
      <li><b>Symptoms outside work</b> → screen depression (PHQ-9) and suicide.</li>
      <li><b>Treat depression;</b> no self-prescribed sedatives.</li>
      <li><b>Fix the work:</b> rosters, relief, debriefing; look after yourself.</li></ul>`
  });

  /* ===================== 5. Medical certificate ===================== */
  add({
    id: "certificate-driver-backdate-month", chapter: "medical-certification", chapterTitle: "Medical certificates and fitness for work",
    title: "One month, backdated please", teaser: "A government driver, 2 weeks after hernia repair, asks for a month's sick leave backdated 3 days to cover days you didn't see him. Honest, functional, short — and work is good for health.", specialty: "General practice", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Certify What You Saw", diagnosis: "Fitness-for-work certification after hernia repair",
    patient: "Man, 42, driver", setting: "District hospital OPD, Samdrup Jongkhar",
    vitals: { BP: "124/80", HR: "72", T: "36.6 °C", Wound: "Healed" }, start: 60, target: 6,
    decay: { grace: 6, every: 5, drop: 3, why: "The queue grows while the certificate is argued." },
    objectives: [
      { t: "Stay honest", stages: [3] },
      { t: "Write a functional certificate", stages: [4, 5] },
      { t: "Difficult requests", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "backdate", t: "Backdating." },
      { id: "long-off", t: "Unnecessary long absence." }
    ],
    intro: "<p>A 42-year-old <b>government driver</b>, 2 weeks after <b>hernia repair</b>, wants <b>a month off, backdated 3 days</b>.</p>",
    stages: [
      { type: "history", q: "Assess.", hint: "Each step takes about 1 minute.", items: [
        { t: "Job demands", a: "<b>Drives a pool vehicle; occasionally loads boxes.</b>", k: "key", min: 1, why: "Examine against job demands.", sec: "presentation" },
        { t: "Function now", a: "Walking well; mild pain lifting.", k: "ok", min: 1, why: "Functional limits matter, not the diagnosis alone.", sec: "presentation" },
        { t: "Medicines", a: "Takes tramadol at night.", k: "ok", min: 1, why: "Sedating drugs affect driving.", sec: "drugs" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Wound", a: "<b>Healed; no hernia recurrence.</b>", k: "key", min: 1, why: "Record findings on the date seen.", sec: "invest" }
      ] },
      { type: "tests", q: "Check.", items: [
        { t: "Date first seen for this episode", tier: 1, tat: 1, a: "<b>Today — you did not see him the past 3 days.</b>", k: "key", why: "Certify only what you assessed.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Backdate", q: "Backdating?", sec: "ddx",
        teach: "Backdate / not examined: certify only what you assessed; no backdating.",
        options: [
          { t: "Decline backdating; certify only from the date you assessed him", ok: true, why: "A certificate states only what you assessed.", ref: "Certification chapter (EXPERT OPINION)" },
          { t: "Backdate 3 days to help him", ok: false, harm: 30, pit: "backdate", why: "Backdating is dishonest certification." },
          { t: "Backdate if he pays", ok: false, harm: 35, pit: "backdate", why: "That is dishonest and corrupt." },
          { t: "Refuse any certificate", ok: false, harm: 15, why: "Certify what you assessed." }
        ] },
      { type: "choose", tag: "Fitness", q: "Fit or not?", sec: "scenarios",
        teach: "Driver after hernia repair: 'may be fit' — non-driving duties. Options: not fit, or may be fit with phased return, altered hours, amended duties, adaptations. People need not be 100% fit to work.",
        options: [
          { t: "'May be fit' with amended duties: no heavy lifting, non-driving duties while on tramadol; short period, then review", ok: true, why: "Work supports recovery; adjust duties.", ref: "Certification chapter [1] (DWP)" },
          { t: "Not fit for one month", ok: false, harm: 20, pit: "long-off", why: "Long absence worsens health." },
          { t: "Fully fit to drive tonight on tramadol", ok: false, harm: 30, why: "Sedating drugs affect driving." },
          { t: "Not fit for 3 months", ok: false, harm: 25, pit: "long-off", why: "Unnecessary long absence." }
        ] },
      { type: "choose", tag: "Wording", multi: true, q: "What goes on the certificate? Select all.", sec: "manage",
        teach: "State 'not fit' or 'may be fit' and the period; describe functional effects (e.g. 'cannot lift > 5 kg'); suggest adjustments; sign, stamp, BMHC registration; diagnosis only with consent.",
        options: [
          { t: "'May be fit' and the period with review date", ok: true, why: "States fitness and duration.", ref: "Certification chapter (DWP)" },
          { t: "Functional effect, e.g. 'cannot lift > 5 kg'", ok: true, why: "Functional effects guide the employer." },
          { t: "Signature, stamp and BMHC registration", ok: true, why: "Required on the official form in Bhutan." },
          { t: "Full diagnosis without asking him", ok: false, harm: 15, why: "Diagnosis only with consent." }
        ] },
      { type: "choose", tag: "Wedding", scene: "<p>A clerk asks for a certificate to <b>attend a wedding</b>.</p>", q: "Response?", sec: "scenarios",
        teach: "Asks for leave to attend wedding: decline politely. Work conflict, not illness: management issue.",
        options: [
          { t: "Decline politely — not a medical issue", ok: true, why: "Certificates are only for conditions affecting fitness.", ref: "Certification chapter" },
          { t: "Write 'viral fever'", ok: false, harm: 30, why: "A false certificate is dishonest." },
          { t: "Certify 3 days to keep him happy", ok: false, harm: 25, why: "No medical reason exists." },
          { t: "Shout at him", ok: false, harm: 15, why: "Decline politely and professionally." }
        ] },
      { type: "choose", tag: "Long", scene: "<p>A civil servant with <b>severe depression</b> has needed certificates for 4 months.</p>", q: "Approach?", sec: "populations",
        teach: "Repeated long certificates: review; rehabilitation plan. Mental illness: graded return. Long sick leave for civil servants: medical board under RCSC rules.",
        options: [
          { t: "Review treatment, plan a graded return; refer long leave to the medical board", ok: true, why: "Long absence needs review and formal process.", ref: "Certification chapter; Bhutan note" },
          { t: "Keep signing monthly without review", ok: false, harm: 20, pit: "long-off", why: "Repeated certificates need review." },
          { t: "Force immediate full return", ok: false, harm: 20, why: "Graded return suits mental illness." },
          { t: "Certify 1 year at once", ok: false, harm: 25, pit: "long-off", why: "Long leave goes through the medical board." }
        ] }
    ],
    debrief: `<ul><li><b>Certify only what you assessed;</b> never backdate.</li>
      <li><b>'Not fit' or 'may be fit'</b> with functional effects and adjustments.</li>
      <li><b>Short period, then review;</b> work is good for health.</li>
      <li><b>Not illness</b> → decline politely; long leave → medical board.</li></ul>`
  });
})();
