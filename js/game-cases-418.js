/* Clinical Quest cases, set 418 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — maternity services 2
   (batch 3, set 8). A labour ward that misses DIC after a retained stillbirth and rushes grieving parents, a
   postnatal clinic that stops breastfeeding for mastitis, district hospitals that delay transfer to finish steroids
   and give tocolysis after PPROM, a gynae ward without the right misoprostol tablets, and a maternity unit that
   stops VTE prophylaxis at discharge. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Stillbirth ===================== */
  add({
    id: "hod-stillbirth-clotting-dic-time-with-baby-review", chapter: "stillbirth", chapterTitle: "Stillbirth (fetal death in the womb)",
    title: "Gums bleeding after a silent loss", teaser: "Your maternity review: a woman whose baby died 4 weeks before presentation had bleeding gums and was induced without a clotting check — she bled heavily from DIC. Parents are hurried out within an hour of delivery, no causes are investigated, and stillbirths aren't followed up. A woman with a previous caesarean got a full misoprostol dose and her scar ruptured.", specialty: "Obstetrics / Leadership", hue: 270, level: 3, diff: 5, band: 7,
    badge: "Check the Clotting", diagnosis: "Stillbirth care failures",
    patient: "A labour ward's stillbirth care", setting: "Regional referral hospital",
    vitals: { "DIC missed": "1", "Time with baby": "rushed", "Cause investigated": "rarely", "Scar rupture": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed DIC or abruption endangers the mother; rushing harms the family." },
    objectives: [
      { t: "Mother's safety", stages: [3, 4] },
      { t: "Deliver safely", stages: [5] },
      { t: "Family and review", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "clot", t: "No clotting check or missing abruption/sepsis." },
      { id: "care", t: "Rushing parents or no investigation." }
    ],
    intro: "<p><b>Stillbirth care</b> that missed DIC, rushed parents and didn't investigate causes.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The DIC case", a: "<b>Fetal death ~4 weeks earlier; bleeding gums; induced without clotting tests; massive haemorrhage.</b>", k: "key", min: 1, why: "A fetus retained for weeks can cause DIC.", sec: "glance" },
        { t: "The scar rupture", a: "<b>Previous caesarean; IUFD 30 weeks; standard misoprostol dose; no senior input.</b>", k: "key", min: 1, why: "Previous caesarean: low-dose misoprostol with senior input.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Ward practice.", hint: "Each step takes about 1 minute.", items: [
        { t: "After delivery", a: "<b>Baby taken away quickly; no time for rites; no follow-up booked.</b>", k: "key", min: 1, why: "Allow time with the baby and respect rites.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Perinatal death surveillance", tier: 1, tat: 60, a: "<b>Few stillbirths reviewed; causes 'unknown' in most.</b>", k: "key", why: "Review and investigation find causes.", sec: "glance" }
      ] },
      { type: "choose", tag: "Confirm", multi: true, q: "Initial assessment — select all.", sec: "glance",
        teach: "Confirm by ultrasound. Dangers: abruption, sepsis. Check clotting (retained weeks → DIC). IUFD 36 weeks with pain and bleeding: abruption — clotting, deliver. IUFD 4 weeks ago with gum bleeding: DIC — blood products.",
        options: [
          { t: "Confirm fetal death by ultrasound", ok: true, why: "The diagnosis must be certain.", ref: "stillbirth chapter" },
          { t: "Check clotting, especially if the death was weeks ago", ok: true, why: "Retained fetus can cause DIC.", ref: "Merck; stillbirth chapter" },
          { t: "Look for abruption and sepsis", ok: true, why: "These threaten the mother.", ref: "stillbirth chapter" },
          { t: "Induce without a clotting check", ok: false, harm: 25, pit: "clot", why: "This caused the haemorrhage." }
        ] },
      { type: "choose", tag: "DIC", q: "Gum bleeding 4 weeks after fetal death.", sec: "scenarios",
        teach: "DIC — blood products before/with delivery.",
        options: [
          { t: "Treat DIC with blood products and plan delivery with senior and blood bank support", ok: true, why: "Correcting coagulopathy prevents fatal haemorrhage.", ref: "stillbirth chapter" },
          { t: "Induce now and see", ok: false, harm: 25, pit: "clot", why: "Inducing with DIC risks haemorrhage." },
          { t: "Send home to await labour", ok: false, harm: 25, pit: "clot", why: "Waiting at home lets DIC worsen." },
          { t: "Aspirin for clotting", ok: false, harm: 20, why: "Aspirin worsens bleeding in DIC." }
        ] },
      { type: "choose", tag: "Deliver", q: "Delivering after a previous caesarean at 30 weeks.", sec: "scenarios",
        teach: "Deliver with oxytocin, misoprostol or D&E. Previous caesarean: low-dose misoprostol, senior. Misoprostol and oxytocin on NEML.",
        options: [
          { t: "Low-dose misoprostol with senior involvement and monitoring for scar rupture", ok: true, why: "Standard doses risk scar rupture.", ref: "stillbirth chapter" },
          { t: "Standard high dose", ok: false, harm: 20, pit: "clot", why: "A full dose caused the scar rupture." },
          { t: "Leave to labour spontaneously for weeks", ok: false, harm: 15, pit: "clot", why: "DIC risk rises with time." },
          { t: "Junior doctor alone", ok: false, harm: 15, pit: "care", why: "Senior input is needed after a caesarean." }
        ] },
      { type: "choose", tag: "Family", q: "After delivery?", sec: "glance",
        teach: "Support grief; time with baby; respect religious practice and rites. Rushing parents causes trauma.",
        options: [
          { t: "Time with the baby, respect for religious rites, and gentle explanation", ok: true, why: "Rushing causes lasting trauma.", ref: "stillbirth chapter" },
          { t: "Remove the baby quickly to spare them", ok: false, harm: 15, pit: "care", why: "Rushing the parents causes trauma." },
          { t: "Discharge within an hour", ok: false, harm: 15, pit: "care", why: "Parents need time and care." },
          { t: "Tell them not to grieve", ok: false, harm: 15, pit: "care", why: "Grief needs support, not dismissal." }
        ] },
      { type: "choose", tag: "Review", q: "Follow-up?", sec: "glance",
        teach: "Investigate causes (maternal, placental, fetal); follow-up review; national maternal and perinatal death surveillance.",
        options: [
          { t: "Investigate the cause, book a follow-up review, and report to perinatal death surveillance", ok: true, why: "Finds causes and prevents recurrence.", ref: "stillbirth chapter" },
          { t: "No follow-up", ok: false, harm: 15, pit: "care", why: "The cause stays unexplained." },
          { t: "Record 'unknown' without tests", ok: false, harm: 10, pit: "care", why: "No tests mean missed causes." },
          { t: "Tell her to try again at once", ok: false, harm: 10, pit: "care", why: "A review comes before trying again." }
        ] }
    ],
    debrief: `<ul><li>Confirm by ultrasound; <b>check clotting</b> (retained weeks → DIC); look for abruption and sepsis.</li>
      <li>DIC: blood products before delivery.</li>
      <li>Previous caesarean: <b>low-dose misoprostol</b> with senior input.</li>
      <li>Time with the baby, respect rites; investigate, follow up, report.</li></ul>`
  });

  /* ===================== 2. Mastitis ===================== */
  add({
    id: "hod-mastitis-keep-feeding-cefalexin-ultrasound-abscess", chapter: "mastitis-preg", chapterTitle: "Lactational Mastitis & Breast Abscess",
    title: "Told to stop feeding", teaser: "Your postnatal clinic tells mothers with mastitis to stop breastfeeding on the affected side, prescribes antibiotics for every red breast on day 1, recommends hard massage, and treats a fluctuant lump with weeks of antibiotics. Two developed abscesses and several babies were weaned early.", specialty: "Obstetrics / Breastfeeding / Leadership", hue: 350, level: 3, diff: 5, band: 7,
    badge: "Keep Feeding Through Mastitis", diagnosis: "Mastitis management failures",
    patient: "A postnatal clinic", setting: "District hospital",
    vitals: { "Stop feeding advice": "routine", "Antibiotics day 1": "all", "Hard massage": "advised", "Abscesses": "2" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Stasis worsens mastitis and early weaning harms the baby." },
    objectives: [
      { t: "Inflammatory mastitis", stages: [3, 4] },
      { t: "Bacterial mastitis", stages: [5] },
      { t: "Abscess", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "stop", t: "Stopping breastfeeding or hard massage." },
      { id: "abx", t: "Antibiotics without indication or missing abscess." }
    ],
    intro: "<p><b>A mastitis clinic</b> stopping breastfeeding and missing abscesses.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The abscesses", a: "<b>Stopped feeding on the affected side; hard massage; fluctuant lump given 3 weeks of antibiotics.</b>", k: "key", min: 1, why: "Stopping causes stasis; a fluctuant lump needs aspiration.", sec: "pearls" },
        { t: "Antibiotic use", a: "<b>Every red, sore breast given antibiotics on day 1.</b>", k: "key", min: 1, why: "Inflammatory mastitis is treated without antibiotics first.", sec: "glance" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ultrasound and surgery", a: "<b>Ultrasound available at the district hospital; surgeon visits weekly.</b>", k: "key", min: 1, why: "Ultrasound-guided aspiration for abscess.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Early weaning after mastitis", tier: 1, tat: 60, a: "<b>Many babies weaned early after mastitis advice.</b>", k: "key", why: "Wrong advice harms babies.", sec: "glance" }
      ] },
      { type: "choose", tag: "Feeding", q: "Breastfeeding advice in mastitis?", sec: "glance",
        teach: "Feed on demand; don't stop breastfeeding or massage hard. Stopping: worse stasis, weaning.",
        options: [
          { t: "Keep breastfeeding on demand from both breasts; no hard massage", ok: true, why: "Removing milk relieves stasis.", ref: "ABM; mastitis-preg chapter" },
          { t: "Stop feeding from the affected breast", ok: false, harm: 15, pit: "stop", why: "Worse stasis and weaning." },
          { t: "Hard massage of the lump", ok: false, harm: 15, pit: "stop", why: "This worsens breast inflammation." },
          { t: "Switch the baby to formula", ok: false, harm: 15, pit: "stop", why: "Formula means unnecessary weaning." }
        ] },
      { type: "choose", tag: "Inflammatory", q: "Red, painful breast, mild fever, day 1.", sec: "glance",
        teach: "Inflammatory: feed on demand, ice, ibuprofen, supportive bra. Bacterial: fever, not better in 24 h → antibiotics.",
        options: [
          { t: "Feed on demand, ice, ibuprofen and a supportive bra; antibiotics if not better in 24 hours", ok: true, why: "Most early mastitis is inflammatory.", ref: "mastitis-preg chapter" },
          { t: "Antibiotics for everyone on day 1", ok: false, harm: 10, pit: "abx", why: "Many settle without antibiotics." },
          { t: "Heat and hard massage", ok: false, harm: 10, pit: "stop", why: "This worsens breast inflammation." },
          { t: "Stop feeding for 3 days", ok: false, harm: 15, pit: "stop", why: "Stopping feeds makes stasis worse." }
        ] },
      { type: "choose", tag: "Bacterial", q: "Fever and not better after 24 hours.", sec: "glance",
        teach: "Cefalexin or cloxacillin 500 mg QDS for 10–14 days (NEML).",
        options: [
          { t: "Cefalexin or cloxacillin 500 mg four times daily for 10–14 days, continuing breastfeeding", ok: true, why: "Treats staphylococcal mastitis.", ref: "mastitis-preg chapter" },
          { t: "Cloxacillin 5,000 mg four times daily", ok: false, harm: 25, pit: "abx", why: "That is tenfold the 500 mg dose." },
          { t: "3 days of antibiotics", ok: false, harm: 10, pit: "abx", why: "A 10–14 day course is needed." },
          { t: "Stop breastfeeding while on antibiotics", ok: false, harm: 15, pit: "stop", why: "These antibiotics are compatible with breastfeeding." }
        ] },
      { type: "choose", tag: "Abscess", q: "A fluctuant lump.", sec: "glance",
        teach: "Fluctuant lump → ultrasound-guided aspiration. Not improving on antibiotics: ultrasound for abscess; culture (MRSA). Aspiration or incision at hospitals with surgeons.",
        options: [
          { t: "Ultrasound and guided aspiration, with culture for MRSA", ok: true, why: "Pus needs drainage, not more antibiotics.", ref: "mastitis-preg chapter" },
          { t: "Three more weeks of antibiotics", ok: false, harm: 15, pit: "abx", why: "An abscess won't resolve without drainage." },
          { t: "Stop breastfeeding", ok: false, harm: 15, pit: "stop", why: "Breastfeeding can continue." },
          { t: "Ignore it", ok: false, harm: 15, pit: "abx", why: "The abscess will enlarge." }
        ] },
      { type: "choose", tag: "System", multi: true, q: "Clinic fixes — select all.", sec: "pearls",
        teach: "Continue feeding; attachment support; ultrasound pathway; antibiotics only if bacterial.",
        options: [
          { t: "Staff teaching: never advise stopping breastfeeding for mastitis", ok: true, why: "Stopping feeding worsens milk stasis.", ref: "mastitis-preg chapter" },
          { t: "Attachment check for every mother with mastitis", ok: true, why: "Poor attachment causes stasis.", ref: "breastfeeding chapter" },
          { t: "An ultrasound pathway for lumps not settling", ok: true, why: "Ultrasound finds abscesses early.", ref: "mastitis-preg chapter" },
          { t: "Routine antibiotics for every sore breast", ok: false, harm: 10, pit: "abx", why: "Overuse breeds resistance." }
        ] }
    ],
    debrief: `<ul><li><b>Keep breastfeeding</b>; no hard massage.</li>
      <li>Inflammatory: feed, ice, ibuprofen, bra; antibiotics if not better in 24 h.</li>
      <li>Bacterial: cefalexin or cloxacillin <b>500 mg QDS × 10–14 days</b>.</li>
      <li>Fluctuant lump → <b>ultrasound-guided aspiration</b>, culture.</li></ul>`
  });

  /* ===================== 3. Preterm labour ===================== */
  add({
    id: "hod-preterm-labour-steroids-transfer-mgso4-no-tocolysis-pprom", chapter: "pretermlabour-preg", chapterTitle: "Preterm Labour & Preterm Rupture of Membranes",
    title: "Waiting to finish the steroids", teaser: "Your dzongkhag review of preterm births: a woman at 31 weeks was kept 24 hours to finish dexamethasone and delivered on the road; PPROM patients were given nifedipine; co-amoxiclav was used for PPROM; magnesium was never given before very preterm births; and a 30-week baby was transferred after birth instead of the mother before it.", specialty: "Obstetrics / Neonatology / Leadership", hue: 300, level: 3, diff: 5, band: 7,
    badge: "Steroids, Then Transfer", diagnosis: "Preterm labour management failures",
    patient: "A dzongkhag's preterm birth care", setting: "District hospital",
    vitals: { "Transfer delayed for steroids": "1 roadside birth", "Tocolysis in PPROM": "yes", "Co-amoxiclav in PPROM": "yes", "Magnesium": "never" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Preterm birth is a leading cause of newborn death." },
    objectives: [
      { t: "Steroids and transfer", stages: [3, 4] },
      { t: "Magnesium and tocolysis", stages: [5] },
      { t: "PPROM", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "transfer", t: "Delaying transfer or transferring the baby instead." },
      { id: "pprom", t: "Tocolysis or co-amoxiclav in PPROM." }
    ],
    intro: "<p><b>Preterm births</b> delayed for steroids and PPROM given tocolysis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The roadside birth", a: "<b>31 weeks, contractions; kept 24 h for the full steroid course; delivered in the ambulance.</b>", k: "key", min: 1, why: "Start steroids, then transfer.", sec: "pearls" },
        { t: "PPROM care", a: "<b>Nifedipine and co-amoxiclav for ruptured membranes.</b>", k: "key", min: 1, why: "No tocolysis in PPROM; erythromycin, not co-amoxiclav.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check stock.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drugs", a: "<b>Dexamethasone 4 mg/mL, nifedipine 20 mg SR, magnesium sulfate 50%, erythromycin.</b>", k: "key", min: 1, why: "The drugs are there; use them correctly.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Place of birth for babies under 34 weeks", tier: 1, tat: 60, a: "<b>Many born at district hospitals and transferred after birth.</b>", k: "key", why: "In-utero transfer is safer.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Steroids", q: "31 weeks in preterm labour, 3 hours from JDWNRH.", sec: "scenarios",
        teach: "Dexamethasone 6 mg IM every 12 h × 4 at 24–34 weeks when birth likely within 7 days and no infection. Steroids, nifedipine, transfer now with escort. Waiting for full course delays transfer — start, then transfer.",
        options: [
          { t: "Dexamethasone 6 mg IM, nifedipine, and transfer now with an escort — the course continues on arrival", ok: true, why: "In-utero transfer to neonatal care saves babies.", ref: "WHO 2022; Bhutan Midwifery Standards" },
          { t: "Keep her 24 hours to finish the course", ok: false, harm: 20, pit: "transfer", why: "Caused the roadside birth." },
          { t: "Dexamethasone 60 mg", ok: false, harm: 25, pit: "transfer", why: "That is tenfold the 6 mg dexamethasone dose." },
          { t: "Deliver locally and transfer the baby", ok: false, harm: 20, pit: "transfer", why: "Worse outcomes than in-utero transfer." }
        ] },
      { type: "choose", tag: "Who gets steroids", q: "Steroid rules?", sec: "pearls",
        teach: "Only if birth likely within 7 days (newborn harms with long intervals); 24–34 weeks; accurate dating (ultrasound if unsure); no infection.",
        options: [
          { t: "24–34 weeks, birth likely within 7 days, no infection, with dating checked by ultrasound if uncertain", ok: true, why: "Steroids 'just in case' weeks before birth cause harm.", ref: "WHO 2022" },
          { t: "Every woman with any contraction", ok: false, harm: 10, pit: "transfer", why: "Newborn harms with long intervals." },
          { t: "Steroids with chorioamnionitis", ok: false, harm: 15, pit: "pprom", why: "Infection is a contraindication." },
          { t: "Steroids at 38 weeks", ok: false, harm: 10, why: "Outside the 24–34 week window." }
        ] },
      { type: "choose", tag: "Magnesium", q: "Magnesium and tocolysis?", sec: "glance",
        teach: "Magnesium 4 g IV over 15 min then 1 g/h if birth expected within 24 h at 24–29+6 weeks (consider to 33+6). Tocolysis only to finish steroids or allow transfer; intact membranes only — nifedipine first. Fully dilated at 30 weeks: don't transfer in labour; magnesium, paediatrician, warm room.",
        options: [
          { t: "Magnesium 4 g IV over 15 minutes then 1 g/hour before very preterm birth; nifedipine only with intact membranes to allow steroids or transfer", ok: true, why: "Magnesium protects the brain; tocolysis buys time only.", ref: "WHO; pretermlabour-preg chapter" },
          { t: "Magnesium 40 g bolus", ok: false, harm: 25, pit: "pprom", why: "Tenfold the 4 g loading dose." },
          { t: "Tocolysis for weeks", ok: false, harm: 15, pit: "pprom", why: "Only to finish steroids or allow transfer." },
          { t: "Transfer a woman fully dilated at 30 weeks", ok: false, harm: 20, pit: "transfer", why: "Birth on the road; prepare to deliver locally." }
        ] },
      { type: "choose", tag: "PPROM", multi: true, q: "PPROM — select all.", sec: "glance",
        teach: "Speculum to confirm; no tocolysis; antibiotics (erythromycin; co-amoxiclav increases NEC — ORACLE I); steroids; refer. PPROM 28 weeks with fever: no steroids or tocolysis; IV antibiotics; deliver.",
        options: [
          { t: "Confirm with a speculum; erythromycin, steroids and referral", ok: true, why: "Reduces infection and prematurity complications.", ref: "ORACLE I; pretermlabour-preg chapter" },
          { t: "No tocolysis with ruptured membranes", ok: true, why: "Tocolysis after rupture raises infection risk.", ref: "pretermlabour-preg chapter" },
          { t: "PPROM with fever: IV antibiotics and delivery, no steroids or tocolysis", ok: true, why: "Chorioamnionitis needs delivery.", ref: "pretermlabour-preg chapter" },
          { t: "Co-amoxiclav for PPROM", ok: false, harm: 15, pit: "pprom", why: "More necrotising enterocolitis." }
        ] },
      { type: "choose", tag: "Referral", q: "District referral rule?", sec: "glance",
        teach: "Refer women under 34 weeks with PPROM or preterm labour to a comprehensive EmONC hospital with neonatal care (JDWNRH or RRH); paediatrician at births under 34 weeks.",
        options: [
          { t: "Refer every woman under 34 weeks in preterm labour or with PPROM before birth to a hospital with neonatal care", ok: true, why: "In-utero transfer gives the best outcomes.", ref: "Bhutan Midwifery Standards" },
          { t: "Deliver locally and refer the baby", ok: false, harm: 20, pit: "transfer", why: "Transferring after birth gives worse outcomes." },
          { t: "Refer only after 24 hours of observation", ok: false, harm: 15, pit: "transfer", why: "Delay risks birth en route." },
          { t: "No paediatrician needed at 32 weeks", ok: false, harm: 15, pit: "transfer", why: "Under 34 weeks needs a paediatrician." }
        ] }
    ],
    debrief: `<ul><li><b>Dexamethasone 6 mg IM 12-hourly × 4</b> at 24–34 weeks if birth likely within 7 days — <b>start, then transfer</b>.</li>
      <li>Magnesium 4 g over 15 min then 1 g/h before birth under 30 (to 34) weeks.</li>
      <li>Nifedipine only with intact membranes to finish steroids or allow transfer.</li>
      <li>PPROM: speculum, <b>erythromycin not co-amoxiclav</b>, no tocolysis; fever → deliver. In-utero transfer under 34 weeks.</li></ul>`
  });

  /* ===================== 4. Miscarriage ===================== */
  add({
    id: "hod-miscarriage-misoprostol-100mcg-septic-mole-hcg", chapter: "miscarriage-preg", chapterTitle: "Miscarriage & Molar Pregnancy",
    title: "Twenty-four tablets for one dose", teaser: "Your gynae ward's only misoprostol is 25 µg tablets, so a 600 µg dose means 24 tablets. A viable pregnancy was called a missed miscarriage on one early scan; a septic miscarriage waited two days for evacuation and went into shock; a molar pregnancy was treated with misoprostol alone; and women are told the miscarriage was caused by lifting.", specialty: "Gynaecology / Leadership", hue: 320, level: 3, diff: 5, band: 7,
    badge: "Six Tablets, Not Twenty-Four", diagnosis: "Miscarriage care failures",
    patient: "A gynaecology ward", setting: "District hospital",
    vitals: { "Misoprostol stock": "25 µg only", "Viable pregnancy misdiagnosed": "1", "Septic delay": "2 days", "Mole with misoprostol": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Delays in sepsis and wrong diagnoses cause shock or end wanted pregnancies." },
    objectives: [
      { t: "Diagnose carefully", stages: [3, 4] },
      { t: "Treat by type", stages: [5, 6] },
      { t: "Kindness", stages: [7] }
    ],
    pitfalls: [
      { id: "dx", t: "One-scan diagnosis or forgetting ectopic." },
      { id: "treat", t: "Delayed evacuation, wrong mole treatment or stock errors." }
    ],
    intro: "<p><b>A gynae ward</b> with the wrong misoprostol tablets, a misdiagnosed viable pregnancy and septic delay.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The viable pregnancy", a: "<b>Called missed miscarriage on one early scan; repeat scan elsewhere showed a heartbeat.</b>", k: "key", min: 1, why: "Follow rescan rules before diagnosing miscarriage.", sec: "pearls" },
        { t: "The septic miscarriage", a: "<b>Fever, offensive loss; antibiotics; evacuation waited 2 days; septic shock.</b>", k: "key", min: 1, why: "Antibiotics then prompt evacuation.", sec: "pearls" }
      ] },
      { type: "exam", q: "Pharmacy check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Misoprostol", a: "<b>25 µg tablets only; NEML lists 100 µg tablets for DH with a gynaecologist; no mifepristone.</b>", k: "key", min: 1, why: "600 µg = six 100 µg tablets; 24 × 25 µg is impractical.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Counselling", tier: 1, tat: 60, a: "<b>Women told lifting or work caused the miscarriage.</b>", k: "key", why: "Most are chromosomal; blame causes guilt.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Classify", q: "How is miscarriage classified?", sec: "glance",
        teach: "Os open or closed, tissue passed, scan: threatened, inevitable, incomplete, complete, missed, septic. Don't diagnose on one early scan (NICE rescan rules). Empty uterus, no earlier scan: PUL until proven otherwise.",
        options: [
          { t: "By os, tissue and scan, rescanning by NICE rules before calling it missed, and treating an empty uterus as PUL", ok: true, why: "Avoids ending viable pregnancies and missing ectopics.", ref: "NICE; miscarriage-preg chapter" },
          { t: "Diagnose missed miscarriage on one early scan", ok: false, harm: 25, pit: "dx", why: "Ended a viable pregnancy." },
          { t: "Empty uterus means complete miscarriage", ok: false, harm: 20, pit: "dx", why: "An empty uterus could be an ectopic." },
          { t: "Classify by bleeding amount alone", ok: false, harm: 10, pit: "dx", why: "The os and a scan are needed." }
        ] },
      { type: "choose", tag: "Bleeding", q: "Heavy bleeding with products in the os.", sec: "glance",
        teach: "Resuscitate; remove products from the os; oxytocin or misoprostol; urgent evacuation. STG: PHCs resuscitate and refer.",
        options: [
          { t: "Resuscitate, remove products from the os, give oxytocin or misoprostol and arrange urgent evacuation", ok: true, why: "Products in the os keep the uterus bleeding.", ref: "STG §11.2" },
          { t: "Wait for bleeding to stop", ok: false, harm: 20, pit: "treat", why: "Waiting lets the haemorrhage continue." },
          { t: "Tranexamic acid only", ok: false, harm: 15, pit: "treat", why: "Doesn't remove the products." },
          { t: "Refer without resuscitation", ok: false, harm: 20, pit: "treat", why: "Resuscitate first, then refer." }
        ] },
      { type: "choose", tag: "Misoprostol", q: "Incomplete miscarriage, medical option.", sec: "glance",
        teach: "Choices: expectant 7–14 days, misoprostol (600 µg incomplete; mifepristone + 800 µg missed) or MVA. 600 µg = six 100 µg tablets. Only 25 µg in stock: use 100 µg tablets if available; otherwise refer — 24 tablets impractical. Bleeding continues: MVA. No bleeding 48 h: review.",
        options: [
          { t: "Misoprostol 600 µg as six 100 µg tablets — stock 100 µg tablets and refer or offer MVA if only 25 µg are available", ok: true, why: "24 × 25 µg tablets for one dose is impractical and error-prone.", ref: "NEML 2025; miscarriage-preg chapter" },
          { t: "Twenty-four 25 µg tablets", ok: false, harm: 15, pit: "treat", why: "Impractical and error-prone." },
          { t: "Misoprostol 6,000 µg", ok: false, harm: 25, pit: "treat", why: "That is tenfold the 600 µg dose." },
          { t: "Expectant management for a septic miscarriage", ok: false, harm: 25, pit: "treat", why: "Septic miscarriage needs evacuation." }
        ] },
      { type: "choose", tag: "Septic/mole", multi: true, q: "Septic and molar pregnancy — select all.", sec: "glance",
        teach: "Septic: IV ampicillin + metronidazole, then prompt evacuation. Mole: suction evacuation and hCG follow-up; medical treatment causes incomplete evacuation. hCG plateau after mole: GTN — refer.",
        options: [
          { t: "Septic: IV ampicillin and metronidazole, then prompt evacuation", ok: true, why: "Delay leads to septic shock.", ref: "STG §11.2" },
          { t: "Mole: suction evacuation, not misoprostol alone", ok: true, why: "Medical treatment leaves tissue behind.", ref: "miscarriage-preg chapter" },
          { t: "hCG follow-up after a mole; refer if it plateaus", ok: true, why: "Detects gestational trophoblastic neoplasia.", ref: "miscarriage-preg chapter" },
          { t: "Wait 2 days before evacuating a septic miscarriage", ok: false, harm: 25, pit: "treat", why: "That delay caused septic shock." }
        ] },
      { type: "choose", tag: "Kindness", q: "A woman asks if lifting caused her miscarriage.", sec: "pearls",
        teach: "About 1 in 5 recognised pregnancies miscarry, mostly from chromosomal problems — not anything the woman did. Blaming causes guilt and poor follow-up.",
        options: [
          { t: "Explain most miscarriages are chromosomal and not caused by anything she did", ok: true, why: "Kind words prevent guilt and keep follow-up.", ref: "miscarriage-preg chapter" },
          { t: "Say lifting probably caused it", ok: false, harm: 15, pit: "dx", why: "That is false and causes guilt." },
          { t: "Advise bed rest in future pregnancies", ok: false, harm: 10, why: "Doesn't prevent chromosomal miscarriage." },
          { t: "Avoid the question", ok: false, harm: 10, why: "She needs a kind, honest answer." }
        ] }
    ],
    debrief: `<ul><li>Classify by os, tissue, scan; <b>rescan rules before calling it missed</b>; empty uterus = PUL.</li>
      <li>Heavy bleeding: resuscitate, clear the os, uterotonic, urgent evacuation.</li>
      <li>Misoprostol 600 µg = <b>six 100 µg tablets</b>; septic → antibiotics then prompt evacuation; mole → suction + hCG follow-up.</li>
      <li>Explain chromosomal causes — not her fault.</li></ul>`
  });

  /* ===================== 5. VTE in pregnancy ===================== */
  add({
    id: "hod-vte-pregnancy-lmwh-no-warfarin-6wk-ddimer", chapter: "vte-pregnancy", chapterTitle: "Blood clots (VTE) in pregnancy and after birth",
    title: "Prophylaxis stopped at discharge", teaser: "A woman died of PE on day 10 after caesarean; her enoxaparin was stopped at discharge on day 3 before a 6-hour road journey home. Your maternity audit also finds D-dimer used to 'rule out' DVT in pregnancy, a woman with previous DVT given no antenatal prophylaxis, and warfarin prescribed in the first trimester.", specialty: "Obstetrics / Haematology / Leadership", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Never Warfarin in Pregnancy", diagnosis: "Pregnancy VTE prevention and treatment failures",
    patient: "A maternity unit's VTE care", setting: "Regional referral hospital",
    vitals: { "PE death": "1", "Prophylaxis stopped at discharge": "routine", "D-dimer to exclude": "yes", "Warfarin first trimester": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "VTE is a leading cause of maternal death." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat", stages: [5] },
      { t: "Prevent", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "dx", t: "Relying on D-dimer." },
      { id: "drug", t: "Warfarin in pregnancy or stopping prophylaxis early." }
    ],
    intro: "<p><b>A postpartum PE death</b> after prophylaxis stopped at discharge before a long road journey.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The PE death", a: "<b>Caesarean; enoxaparin stopped day 3; 6-hour road journey; collapsed day 10.</b>", k: "key", min: 1, why: "Postpartum risk lasts 6 weeks.", sec: "pearls" },
        { t: "The warfarin case", a: "<b>Previous DVT on warfarin, continued into the first trimester.</b>", k: "key", min: 1, why: "Warfarin causes embryopathy; switch to LMWH.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check practice.", hint: "Each step takes about 1 minute.", items: [
        { t: "Investigations", a: "<b>D-dimer used to exclude DVT; Doppler underused.</b>", k: "key", min: 1, why: "D-dimer is normally raised in pregnancy.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Imaging access", tier: 1, tat: 60, a: "<b>Doppler at most hospitals; CTPA at JDWNRH and RRHs.</b>", k: "key", why: "Imaging is available.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Swollen left leg at 30 weeks.", sec: "scenarios",
        teach: "Doppler; LMWH if delay. D-dimer helps only if negative; normally raised in pregnancy. Day 5 after caesarean, breathless: CTPA.",
        options: [
          { t: "Compression Doppler, starting LMWH while waiting if there is a delay", ok: true, why: "Imaging diagnoses DVT; D-dimer is unreliable in pregnancy.", ref: "RCOG; vte-pregnancy chapter" },
          { t: "Normal D-dimer would rule it out, raised means DVT", ok: false, harm: 15, pit: "dx", why: "D-dimer is normally raised in pregnancy." },
          { t: "Reassure — swelling is normal", ok: false, harm: 20, pit: "dx", why: "Unilateral swelling needs imaging." },
          { t: "Wait for the next ANC visit", ok: false, harm: 20, pit: "dx", why: "Delayed VTE diagnosis kills mothers." }
        ] },
      { type: "choose", tag: "PE", q: "Breathless on day 5 after caesarean.", sec: "scenarios",
        teach: "CTPA (CT for PE); start LMWH.",
        options: [
          { t: "CTPA and treatment-dose LMWH", ok: true, why: "PE is a leading cause of maternal death.", ref: "vte-pregnancy chapter" },
          { t: "Antibiotics for chest infection without imaging", ok: false, harm: 20, pit: "dx", why: "This approach misses pulmonary embolism." },
          { t: "Reassure — anxiety after birth", ok: false, harm: 25, pit: "dx", why: "This approach misses pulmonary embolism." },
          { t: "D-dimer only", ok: false, harm: 15, pit: "dx", why: "D-dimer is unreliable postpartum." }
        ] },
      { type: "choose", tag: "Treat", q: "Anticoagulant in pregnancy?", sec: "glance",
        teach: "Treat with LMWH; never warfarin in pregnancy (embryopathy). Enoxaparin and UFH on NEML.",
        options: [
          { t: "LMWH (enoxaparin) throughout pregnancy — never warfarin", ok: true, why: "Warfarin causes embryopathy.", ref: "vte-pregnancy chapter" },
          { t: "Warfarin", ok: false, harm: 25, pit: "drug", why: "Warfarin causes embryopathy." },
          { t: "Aspirin alone for DVT", ok: false, harm: 20, pit: "drug", why: "Aspirin alone is inadequate treatment." },
          { t: "No anticoagulation", ok: false, harm: 25, pit: "drug", why: "Untreated DVT leads to clot extension and PE." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention — select all.", sec: "glance",
        teach: "Previous VTE or thrombophilia → prophylactic LMWH (whole pregnancy for previous DVT on pill) to 6 weeks postpartum. Most VTE occurs postpartum; risk for 6 weeks. Stopping prophylaxis at discharge: postpartum risk. Long journeys after caesarean and dehydration at altitude add risk.",
        options: [
          { t: "Prophylactic LMWH through pregnancy for women with previous VTE", ok: true, why: "Previous VTE carries high recurrence risk.", ref: "vte-pregnancy chapter" },
          { t: "Continue postpartum prophylaxis for 6 weeks when indicated, not just to discharge", ok: true, why: "Postpartum VTE risk lasts 6 weeks.", ref: "vte-pregnancy chapter" },
          { t: "Advise hydration and mobility on long journeys after caesarean", ok: true, why: "Journeys and altitude add risk.", ref: "vte-pregnancy chapter" },
          { t: "Stop LMWH at discharge", ok: false, harm: 25, pit: "drug", why: "Stopping at discharge preceded the PE death." }
        ] },
      { type: "choose", tag: "System", q: "Unit fix?", sec: "glance",
        teach: "Risk assessment in pregnancy and after birth; prophylaxis duration; switch warfarin to LMWH before or at conception.",
        options: [
          { t: "VTE risk assessment at booking, admission and discharge, 6-week postpartum supplies with injection teaching, and switching warfarin to LMWH early", ok: true, why: "Systems prevent maternal VTE deaths.", ref: "RCOG; vte-pregnancy chapter" },
          { t: "Prophylaxis only while in hospital", ok: false, harm: 20, pit: "drug", why: "Most VTE occurs after discharge." },
          { t: "D-dimer screening for all", ok: false, harm: 10, pit: "dx", why: "D-dimer is unreliable in pregnancy." },
          { t: "Warfarin for convenience", ok: false, harm: 25, pit: "drug", why: "Embryopathy in pregnancy." }
        ] }
    ],
    debrief: `<ul><li>DVT: <b>Doppler</b>; PE: <b>CTPA</b>; D-dimer is normally raised in pregnancy.</li>
      <li>Treat with <b>LMWH — never warfarin</b> in pregnancy.</li>
      <li>Previous VTE: prophylaxis through pregnancy; <b>postpartum risk lasts 6 weeks</b> — don't stop at discharge.</li>
      <li>Risk assessment at booking, admission, discharge; hydration on long journeys.</li></ul>`
  });
})();
