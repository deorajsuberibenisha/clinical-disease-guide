/* Clinical Quest cases, set 67 (17 Dec 2026, session f75a768b): District MO genitourinary cases (band 3) —
   stress incontinence and overflow, uterine prolapse with pessary, varicocele and hydrocele, phimosis and paraphimosis, bedwetting.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Urinary incontinence ===================== */
  add({
    id: "incontinence-carrying-water", chapter: "urinary-incontinence-adult", chapterTitle: "Urinary Incontinence — Adults",
    title: "Leaks when she carries water", teaser: "A mother of five leaks a little when she coughs, laughs or carries water. She's never mentioned it to anyone. The first treatment costs nothing — and an old man's 'incontinence' next door is something else entirely.", specialty: "Gynaecology", hue: 210, level: 3, diff: 2, band: 3,
    badge: "Squeeze for Three Months", diagnosis: "Stress urinary incontinence",
    patient: "Woman, 52, five vaginal births", setting: "District hospital OPD, Mongar",
    vitals: { BP: "128/80", BMI: "31", Glucose: "5.6 mmol/L", Temp: "36.7 °C" }, start: 60, target: 145,
    objectives: [
      { t: "Classify the incontinence type", stages: [3] },
      { t: "Start pelvic floor training and lifestyle measures", stages: [4] },
      { t: "Recognise overflow and cord compression", stages: [6] }
    ],
    pitfalls: [
      { id: "pads-only", t: "Pads as the only plan." },
      { id: "restrict-fluid", t: "Severe fluid restriction." },
      { id: "miss-retention", t: "Missing chronic retention." }
    ],
    intro: "<p>A 52-year-old mother of five <b>leaks a little when she coughs, laughs or carries water</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Triggers", a: "<b>Cough, sneeze, lifting; no sudden urgency.</b>", k: "key", why: "Stress pattern.", sec: "glance" },
        { t: "Drinks", a: "Drinks little to avoid leaking.", k: "ok", why: "Too little fluid irritates the bladder.", sec: "manage" },
        { t: "Back pain, saddle numbness", a: "None.", k: "key", why: "Cord/cauda compression is an emergency.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Cough stress test", a: "<b>Immediate small leak on coughing.</b>", k: "key", why: "Immediate leak = stress.", sec: "presentation" },
        { t: "Pelvic floor squeeze", a: "<b>Good voluntary contraction.</b>", k: "key", why: "Confirms she can train.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick", tier: 1, tat: 5, a: "<b>Normal.</b>", k: "key", why: "Excludes UTI and glycosuria.", sec: "glance" },
        { t: "Bladder diary 3 days", tier: 1, tat: 4320, a: "Arranged.", k: "ok", why: "Pattern and volumes.", sec: "glance" }
      ] },
      { type: "choose", tag: "Classify", q: "Leaks with cough and lifting, immediate leak on cough test, no urgency.", sec: "glance",
        teach: "Types: stress (cough/sneeze), urge (sudden need), mixed, overflow (dribbling, full bladder), functional. Cough stress test: immediate leak = stress; delayed/persistent = detrusor overactivity.",
        options: [
          { t: "Stress urinary incontinence", ok: true, why: "Triggers and immediate leak on coughing.", ref: "Merck; NICE NG123" },
          { t: "Urge incontinence — oxybutynin", ok: false, harm: 15, why: "No urgency; the leak is with effort." },
          { t: "Overflow", ok: false, harm: 10, why: "No dribbling or full bladder." },
          { t: "Normal after childbirth — nothing to do", ok: false, harm: 15, why: "It's common and treatable." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Supervised pelvic floor training ≥ 3 months, ≥ 8 contractions three times a day (Merck: 70% improve in 8 weeks); fluids 1.5–2 L/day; weight loss if BMI > 30; treat constipation and cough. Pads only as a supplement. Surgery when conservative treatment fails.",
        options: [
          { t: "Supervised pelvic floor training ≥ 3 months; fluids 1.5–2 L/day; weight loss; treat cough and constipation", ok: true, why: "First-line and effective.", ref: "NICE NG123" },
          { t: "Pads only", ok: false, harm: 15, pit: "pads-only", why: "Pads only supplement treatment." },
          { t: "Drink under 500 mL a day", ok: false, harm: 15, pit: "restrict-fluid", why: "Concentrated urine irritates the bladder." },
          { t: "Surgery first", ok: false, harm: 10, why: "Conservative treatment first." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does she leak with effort?", sec: "patho",
        teach: "Childbirth weakens the pelvic floor and urethral support; raised abdominal pressure overcomes the urethral closure. Oestrogen loss thins the urethra.",
        options: [
          { t: "A weakened pelvic floor can't keep the urethra closed when pressure rises", ok: true, why: "Explains pelvic floor training.", ref: "Chapter" },
          { t: "An overactive bladder muscle", ok: false, why: "That's urge incontinence." },
          { t: "A blocked bladder outlet", ok: false, why: "A blocked outlet causes overflow." },
          { t: "Kidney disease", ok: false, why: "It is pelvic floor weakness." }
        ] },
      { type: "choose", tag: "Next patient", scene: "<p><b>A 76-year-old man</b> 'incontinent', dribbling day and night; a mass rises from his pelvis.</p>", q: "Now?", sec: "scenarios",
        teach: "Dribbling day and night with a palpable bladder = chronic retention with overflow: check post-void residual, catheterise, creatinine, treat BPH. New incontinence with back pain and leg weakness = cord/cauda compression emergency.",
        options: [
          { t: "Chronic retention with overflow — catheterise, check creatinine, treat BPH", ok: true, why: "A full bladder causes the dribbling.", ref: "Merck" },
          { t: "Oxybutynin for urge", ok: false, harm: 30, pit: "miss-retention", why: "Antimuscarinics worsen retention." },
          { t: "Pads and home", ok: false, harm: 25, pit: "miss-retention", why: "Retention damages the kidneys." },
          { t: "Pelvic floor training", ok: false, harm: 15, why: "Retention needs drainage." }
        ] }
    ],
    debrief: `<ul><li><b>Ask everyone</b> — classify: stress, urge, mixed, overflow, functional.</li>
      <li><b>Stress:</b> pelvic floor training ≥ 3 months; fluids 1.5–2 L; weight; cough.</li>
      <li><b>Urge:</b> bladder training ≥ 6 weeks, then antimuscarinic.</li>
      <li><b>Dribbling + full bladder</b> = overflow → catheter; back pain + weakness → cord emergency.</li></ul>`
  });

  /* ===================== 2. Uterine prolapse ===================== */
  add({
    id: "prolapse-firewood-aum", chapter: "prolapse-adult", chapterTitle: "Pelvic Organ Prolapse (Uterine & Vaginal Prolapse)",
    title: "Something coming out", teaser: "A 62-year-old farmer with seven home births has felt something coming down for three years, worse after carrying firewood. Now she must push it back to pass urine — and there's an ulcer on the cervix.", specialty: "Gynaecology", hue: 330, level: 3, diff: 3, band: 3,
    badge: "Ring, Review, Rehabilitate", diagnosis: "Stage III uterine prolapse with cervical ulcer",
    patient: "Aum Kinzang, 62, farmer, 7 home births", setting: "District hospital, Pemagatshel",
    vitals: { BP: "136/84", BMI: "24", "Residual urine": "150 mL", Temp: "36.8 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Assess and stage the prolapse", stages: [3] },
      { t: "Offer non-surgical care first", stages: [4] },
      { t: "Pessary follow-up and red flags", stages: [6] }
    ],
    pitfalls: [
      { id: "no-biopsy", t: "Ignoring a non-healing ulcer." },
      { id: "neglect-pessary", t: "Pessary with no review." },
      { id: "force-surgery", t: "Forcing surgery." }
    ],
    intro: "<p>Aum Kinzang, 62, with <b>7 home births</b>, has felt <b>'something coming out'</b> for 3 years, worse after carrying firewood; now she <b>pushes it back to pass urine</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Urinary", a: "<b>Must push the bulge back to pass urine.</b>", k: "key", why: "Voiding difficulty.", sec: "presentation" },
        { t: "Wishes", a: "<b>Doesn't want surgery yet.</b>", k: "key", why: "Options depend on her wishes.", sec: "manage" },
        { t: "Bowels", a: "Constipated.", k: "ok", why: "Straining worsens prolapse.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Prolapse", a: "<b>Uterus 3 cm beyond the hymen (stage III); small cervical ulcer.</b>", k: "key", why: "Stage and ulcer.", sec: "glance" },
        { t: "Pelvic mass", a: "<b>None.</b>", k: "key", why: "Exclude a mass pushing down.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Post-void residual", tier: 2, tat: 15, a: "<b>150 mL.</b>", k: "key", why: "Incomplete emptying.", sec: "presentation" },
        { t: "Urine dipstick", tier: 1, tat: 5, a: "Normal.", k: "ok", why: "UTI risk.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Assess", q: "Uterus 3 cm beyond hymen, ulcer, residual 150 mL.", sec: "glance",
        teach: "Stage each compartment (POP-Q); exclude pelvic mass and ulceration; check pelvic floor squeeze. High parity, home births and heavy work make uterine prolapse common in older rural women.",
        options: [
          { t: "Stage III uterine prolapse with cervical ulcer and incomplete emptying", ok: true, why: "Stage, ulcer and residual matter.", ref: "NICE NG123" },
          { t: "Cervical cancer — refer only", ok: false, harm: 10, why: "Ulcer is from exposure; biopsy if it won't heal." },
          { t: "Normal ageing", ok: false, harm: 20, why: "Symptomatic prolapse needs care." },
          { t: "Bladder stone", ok: false, harm: 10, why: "The uterus is prolapsing." }
        ] },
      { type: "choose", tag: "Plan", q: "She declines surgery for now.", sec: "manage", heal: 15,
        teach: "Discuss all options. Lifestyle (less heavy lifting, treat constipation), pelvic floor training ≥ 16 weeks for stage 1–2, vaginal oestrogen especially before a pessary; pessary for symptomatic prolapse at any stage — ring first; remove and check at least every 6 months. Treat the ulcer first.",
        options: [
          { t: "Treat the ulcer, fit a ring pessary, teach exercises, avoid heavy loads, treat constipation; review every 6 months", ok: true, why: "Respects her choice and relieves symptoms.", ref: "NICE NG123" },
          { t: "Book surgery anyway", ok: false, harm: 20, pit: "force-surgery", why: "Options depend on her wishes." },
          { t: "Pessary and never review", ok: false, harm: 25, pit: "neglect-pessary", why: "Remove and check at least every 6 months." },
          { t: "Nothing can help without surgery", ok: false, harm: 15, why: "Pessaries and exercises help." }
        ] },
      { type: "choose", tag: "Why?", q: "Why did this happen?", sec: "patho",
        teach: "Childbirth stretches or tears levator muscles and fascia; ageing and low oestrogen weaken tissue; repeated straining and lifting push organs down.",
        options: [
          { t: "Births, menopause and heavy lifting weakened the pelvic floor supports", ok: true, why: "Explains prevention advice.", ref: "Chapter" },
          { t: "A tumour pushing down", ok: false, why: "No mass; support failure." },
          { t: "Infection", ok: false, why: "It is pelvic floor failure." },
          { t: "Low calcium", ok: false, why: "It is failure of pelvic support." }
        ] },
      { type: "choose", tag: "Later", q: "Which needs action?", sec: "scenarios",
        teach: "Neglected pessary with bleeding and discharge → remove, treat infection, examine for fistula or ulcer. Ulcer that won't heal → biopsy. Can't pass urine with complete prolapse → reduce, catheterise, check kidneys. Teach self-removal if she lives far away.",
        options: [
          { t: "Bleeding/discharge, a non-healing ulcer or retention — act; teach self-removal if she lives far away", ok: true, why: "Prevents fistula, misses no cancer.", ref: "Chapter" },
          { t: "Leave a pessary in for years", ok: false, harm: 25, pit: "neglect-pessary", why: "Risk of erosion and fistula." },
          { t: "Ignore a non-healing ulcer", ok: false, harm: 25, pit: "no-biopsy", why: "A non-healing ulcer needs biopsy for cancer." },
          { t: "Retention can wait", ok: false, harm: 20, why: "Reduce the prolapse and catheterise." }
        ] }
    ],
    debrief: `<ul><li><b>Stage each compartment;</b> exclude mass and ulcer; check squeeze.</li>
      <li><b>Lifestyle,</b> pelvic floor training (≥ 16 weeks for stage 1–2), vaginal oestrogen.</li>
      <li><b>Ring pessary</b> for symptomatic prolapse; review at least 6-monthly.</li>
      <li><b>Biopsy non-healing ulcers;</b> surgery if she wants it or other measures fail.</li></ul>`
  });

  /* ===================== 3. Varicocele and hydrocele ===================== */
  add({
    id: "varicocele-bag-of-worms", chapter: "hydrocele-varicocele", chapterTitle: "Hydrocele and Varicocele",
    title: "A bag of worms", teaser: "A 15-year-old found a soft lump above his left testis that feels like a bag of worms when he stands. The decision rests on one measurement — and a right-sided version would mean something very different.", specialty: "Urology", hue: 240, level: 3, diff: 3, band: 3,
    badge: "Measure the Testes", diagnosis: "Left grade II varicocele with testicular volume loss",
    patient: "Tashi, 15", setting: "District hospital surgical OPD, Trongsa",
    vitals: { BP: "112/70", HR: "72", "Testes R/L": "15 / 11 mL", Temp: "36.6 °C" }, start: 60, target: 145,
    objectives: [
      { t: "Examine scrotal swellings correctly", stages: [3] },
      { t: "Decide on surgery by testis size", stages: [4] },
      { t: "Know the red flags and infant hydrocele", stages: [6] }
    ],
    pitfalls: [
      { id: "right-var", t: "Ignoring a right-sided varicocele." },
      { id: "sclerosant", t: "Aspirating a child's hydrocele." },
      { id: "solid", t: "Missing a solid mass." }
    ],
    intro: "<p>Tashi, 15, noticed a <b>soft lump above his left testis</b>. Standing it feels like a <b>bag of worms</b>; lying down it empties.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Change with position", a: "<b>Bigger standing and coughing; empties lying.</b>", k: "key", why: "Varicocele behaviour.", sec: "glance" },
        { t: "Pain", a: "Mild ache after standing.", k: "ok", why: "Ache can be managed simply.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine (standing and lying).", items: [
        { t: "Testes", a: "<b>Both felt separately; no solid mass.</b>", k: "key", why: "Solid mass = cancer red flag.", sec: "glance" },
        { t: "Orchidometer", a: "<b>Right 15 mL, left 11 mL (27% difference).</b>", k: "key", why: "Volume loss decides surgery.", sec: "manage" },
        { t: "Side", a: "Left only; empties lying.", k: "key", why: "Right-sided or non-emptying = red flag.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Scrotal ultrasound", tier: 2, tat: 60, a: "<b>Reflux; confirms volume difference.</b>", k: "key", why: "Confirms grade and volume.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Left 'bag of worms', empties lying, left testis 27% smaller.", sec: "glance",
        teach: "Varicocele: dilated veins above the testis, left in 78–93%, felt standing, empties lying. Red flags: solid testis mass, mass that doesn't transilluminate, right-sided or non-emptying varicocele.",
        options: [
          { t: "Left varicocele (grade II) with testicular volume loss", ok: true, why: "Classic findings with a smaller testis.", ref: "EAU 2026" },
          { t: "Testicular tumour", ok: false, harm: 20, why: "No solid mass; empties lying." },
          { t: "Hydrocele", ok: false, harm: 15, why: "Hydrocele surrounds the testis and transilluminates." },
          { t: "Inguinal hernia", ok: false, harm: 15, why: "Veins above the testis that empty lying." }
        ] },
      { type: "choose", tag: "Decide", q: "Same 27% difference on repeat 6 months later.", sec: "manage", heal: 15,
        teach: "Adolescents: offer surgery if the testis stays smaller by > 2 mL or 20%, confirmed on two visits 6 months apart. Technique: lymphatic-sparing microsurgical ligation (prevents post-op hydrocele, up to 40% without).",
        options: [
          { t: "Offer lymphatic-sparing varicocelectomy", ok: true, why: "Persistent > 20% volume loss.", ref: "EAU 2026" },
          { t: "Reassure — never operate on adolescents", ok: false, harm: 20, why: "Volume loss is an indication." },
          { t: "Antibiotics", ok: false, harm: 15, why: "A varicocele is not infective." },
          { t: "Surgery without lymphatic sparing", ok: false, harm: 15, why: "Up to 40% hydrocele afterwards." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does it shrink the testis?", sec: "patho",
        teach: "Valves fail in the testicular vein; the left vein drains at a right angle into the left renal vein → reflux into the pampiniform plexus → heat and stress on the testis → smaller testis, poorer sperm in some.",
        options: [
          { t: "Venous reflux warms and stresses the testis", ok: true, why: "Explains volume loss and fertility risk.", ref: "Chapter" },
          { t: "Infection of the testis", ok: false, why: "It is caused by venous reflux." },
          { t: "Hormone deficiency", ok: false, why: "It is a local venous effect." },
          { t: "Torsion", ok: false, why: "It is painless chronic reflux." }
        ] },
      { type: "choose", tag: "Other cases", q: "Which is right?", sec: "scenarios",
        teach: "Right-sided or non-emptying varicocele → abdominal ultrasound (mass, IVC obstruction). Infant hydrocele: observe to 12 months (92% resolve); never aspirate or inject sclerosants in children. Adult hydrocele hiding the testis → ultrasound before surgery.",
        options: [
          { t: "Right-sided varicocele → abdominal ultrasound; infant hydrocele → observe to 12 months; never aspirate in children", ok: true, why: "Finds hidden masses; avoids harm.", ref: "EAU 2026; Merck" },
          { t: "Aspirate a 4-month-old's hydrocele", ok: false, harm: 25, pit: "sclerosant", why: "Chemical peritonitis/refill — never." },
          { t: "Ignore a right-sided varicocele", ok: false, harm: 25, pit: "right-var", why: "May signal a retroperitoneal mass." },
          { t: "Operate on an adult tense hydrocele without ultrasound", ok: false, harm: 15, pit: "solid", why: "Ultrasound to exclude a tumour first." }
        ] }
    ],
    debrief: `<ul><li><b>Varicocele:</b> left, bag of worms, empties lying; measure both testes.</li>
      <li><b>Adolescent surgery</b> if testis smaller by &gt; 2 mL or 20% on two visits.</li>
      <li><b>Right-sided/non-emptying</b> → abdominal ultrasound.</li>
      <li><b>Infant hydrocele:</b> observe to 12 months; never aspirate in children.</li></ul>`
  });

  /* ===================== 4. Phimosis / paraphimosis ===================== */
  add({
    id: "paraphimosis-catheter-boy", chapter: "phimosis-child", chapterTitle: "Phimosis, Paraphimosis & Circumcision",
    title: "A tight band behind the glans", teaser: "A 9-year-old's foreskin was pulled back for catheterisation and never returned. Now the glans is swollen and painful behind a tight band. Minutes matter — and the fix starts with squeezing.", specialty: "Paediatric surgery", hue: 10, level: 3, diff: 2, band: 3,
    badge: "Never Force, Always Return", diagnosis: "Paraphimosis",
    patient: "Boy, 9, 28 kg", setting: "District hospital emergency, Samtse",
    vitals: { HR: "112", Pain: "8/10", Temp: "36.9 °C", BP: "108/68" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise paraphimosis", stages: [3] },
      { t: "Reduce it, or dorsal slit if it fails", stages: [4] },
      { t: "Manage physiological and pathological phimosis", stages: [6] }
    ],
    pitfalls: [
      { id: "force", t: "Forced retraction advice." },
      { id: "delay", t: "Delaying reduction." },
      { id: "circ-all", t: "Circumcision for normal foreskins." }
    ],
    intro: "<p>A 9-year-old had his <b>foreskin pulled back for catheterisation</b> yesterday. Now the <b>glans is swollen and painful</b> with a <b>tight band behind it</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Cause", a: "<b>Foreskin left retracted after catheter.</b>", k: "key", why: "Common cause.", sec: "presentation" },
        { t: "Duration", a: "<b>About 10 hours.</b>", k: "key", why: "Longer = more urgent.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Glans", a: "<b>Swollen, pink (not dusky); tight ring behind the corona.</b>", k: "key", why: "Paraphimosis, still perfused.", sec: "presentation" },
        { t: "Hypospadias", a: "None.", k: "ok", why: "Don't circumcise hypospadias.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bloods/imaging", tier: 2, tat: 60, a: "Not needed.", k: "low", why: "Clinical diagnosis.", sec: "presentation" },
        { t: "Glans colour check", tier: 1, tat: 1, a: "<b>Pink, capillary refill present.</b>", k: "key", why: "Dusky glans = no delay.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Recognise", q: "Retracted foreskin, swollen glans, tight band.", sec: "glance",
        teach: "Paraphimosis: painful swelling of the glans with a tight band behind it, often after catheterisation or after the child pulled the foreskin back — emergency.",
        options: [
          { t: "Paraphimosis — emergency reduction", ok: true, why: "Retracted foreskin trapping the glans.", ref: "EAU 2026" },
          { t: "Balanitis — antibiotics only", ok: false, harm: 20, why: "A tight band behind the glans." },
          { t: "Allergic swelling — antihistamine", ok: false, harm: 20, why: "It is mechanical constriction." },
          { t: "Wait until tomorrow", ok: false, harm: 25, pit: "delay", why: "Delay risks glans necrosis." }
        ] },
      { type: "choose", tag: "Reduce", q: "How?", sec: "manage", heal: 15,
        teach: "Analgesia (paracetamol/ibuprofen; lignocaine 2% gel or penile block); firm steady squeezing of the glans for several minutes (cold pack in a glove helps); push the glans back with thumbs while pulling the foreskin forward. If it fails: dorsal slit; circumcision later.",
        options: [
          { t: "Analgesia and lignocaine gel; squeeze the glans for minutes; thumbs push glans, fingers pull foreskin forward; dorsal slit if it fails", ok: true, why: "Standard reduction sequence.", ref: "EAU 2026; Merck" },
          { t: "Immediate circumcision as first step", ok: false, harm: 15, why: "Reduce first; circumcise later if needed." },
          { t: "Pull hard without analgesia", ok: false, harm: 20, why: "Analgesia and compression first." },
          { t: "Ice and review tomorrow", ok: false, harm: 25, pit: "delay", why: "Reduce it now, not tomorrow." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the glans keep swelling?", sec: "patho",
        teach: "A tight ring left retracted → swelling of the glans behind it → paraphimosis → risk of glans necrosis if not reduced.",
        options: [
          { t: "The tight retracted ring traps the swelling, risking glans necrosis", ok: true, why: "Explains urgency and compression.", ref: "Chapter" },
          { t: "Infection", ok: false, why: "It is a mechanical constriction." },
          { t: "Allergy to the catheter", ok: false, why: "The retracted ring constricts the glans." },
          { t: "Kidney failure", ok: false, why: "It is local constriction." }
        ] },
      { type: "choose", tag: "Phimosis", scene: "<p><b>A 4-year-old</b>: foreskin balloons when he passes urine and won't go back; no pain, no infection, good stream. Grandmother retracts it forcibly every bath.</p>", q: "Advice?", sec: "manage",
        teach: "Non-retractile foreskin, adhesions and ballooning are normal before puberty if no symptoms. Never force — forced retraction scars and causes true phimosis. Symptomatic phimosis: steroid cream twice daily 4–8 weeks; scarred foreskin/BXO or recurrent balanoposthitis → circumcision.",
        options: [
          { t: "Physiological phimosis — reassure, stop forced retraction, review if pain or infection", ok: true, why: "Normal at 4; forcing causes scarring.", ref: "EAU 2026" },
          { t: "Keep retracting forcibly each bath", ok: false, harm: 20, pit: "force", why: "Causes the true phimosis it aims to prevent." },
          { t: "Circumcise now", ok: false, harm: 15, pit: "circ-all", why: "A normal foreskin needs no surgery." },
          { t: "Antibiotics for ballooning", ok: false, harm: 10, why: "Ballooning is normal at this age." }
        ] }
    ],
    debrief: `<ul><li><b>Paraphimosis:</b> analgesia, squeeze glans, pull foreskin forward; dorsal slit if fails.</li>
      <li><b>Always return the foreskin</b> after catheterisation.</li>
      <li><b>Physiological phimosis</b> is normal before puberty — never force.</li>
      <li><b>Symptomatic:</b> steroid cream 4–8 weeks; BXO or recurrent infection → circumcision.</li></ul>`
  });

  /* ===================== 5. Enuresis ===================== */
  add({
    id: "enuresis-school-camp", chapter: "enuresis-child", chapterTitle: "Bedwetting (Enuresis) and Daytime Wetting — Children",
    title: "Wet before the school camp", teaser: "An 8-year-old wets the bed five nights a week and has never been dry. He's upset about a school camp. His father wet until 10. Treatment works — punishment doesn't.", specialty: "Paediatrics", hue: 200, level: 3, diff: 2, band: 3,
    badge: "Never Punish", diagnosis: "Primary monosymptomatic enuresis",
    patient: "Boy, 8", setting: "District hospital paediatric OPD, Paro",
    vitals: { BP: "100/64", Weight: "25 kg", Glucose: "5.1 mmol/L", Temp: "36.6 °C" }, start: 60, target: 145,
    objectives: [
      { t: "Classify enuresis and find red flags", stages: [3] },
      { t: "Alarm first line; desmopressin for camp", stages: [4] },
      { t: "Recognise secondary enuresis from diabetes", stages: [6] }
    ],
    pitfalls: [
      { id: "punish", t: "Punishment or shaming." },
      { id: "restrict", t: "Restricting all fluids." },
      { id: "miss-dm", t: "Missing diabetes." }
    ],
    intro: "<p>An 8-year-old <b>wets 5 nights a week</b>, has <b>never been dry</b>, and is upset about a <b>school camp</b>. His father wet until 10.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Ever dry 6 months", a: "<b>Never.</b>", k: "key", why: "Primary enuresis.", sec: "glance" },
        { t: "Daytime symptoms", a: "<b>None.</b>", k: "key", why: "Monosymptomatic.", sec: "glance" },
        { t: "Bowels, thirst", a: "Normal; no thirst or weight loss.", k: "ok", why: "Constipation, diabetes.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen, back, genitals", a: "<b>Normal.</b>", k: "key", why: "Exclude organic causes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick", tier: 1, tat: 5, a: "<b>No glucose, no infection.</b>", k: "key", why: "Exclude diabetes and UTI.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Classify", q: "Never dry, nights only, normal exam and urine, family history.", sec: "glance",
        teach: "Primary (never dry 6 months) vs secondary (relapse after ≥ 6 months dry — look for a cause); monosymptomatic vs with daytime symptoms. Family history: one parent 44%, both 77%.",
        options: [
          { t: "Primary monosymptomatic enuresis", ok: true, why: "Never dry, no daytime symptoms.", ref: "NICE CG111" },
          { t: "Secondary enuresis — investigate", ok: false, harm: 10, why: "He has never been dry for 6 months." },
          { t: "Behaviour problem — punish", ok: false, harm: 30, pit: "punish", why: "It's involuntary; punishment worsens it." },
          { t: "Too young to treat", ok: false, harm: 10, why: "Offer treatment if it bothers the family." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan, and camp in 2 weeks?", sec: "manage", heal: 15,
        teach: "Explain — common, not his fault; drink adequately by day (about 1,000–1,400 mL at 4–8 years), reduce 1–2 h before bed, no caffeine; toilet 4–7 times a day and before sleep; rewards for behaviours, not dry nights. Alarm first line (review at 4 weeks). Desmopressin for camp: at bedtime, no drinks from 1 h before to 8 h after; intranasal not recommended.",
        options: [
          { t: "Reassure; daytime fluids and toileting; alarm first line; oral desmopressin at bedtime for camp with fluid rules", ok: true, why: "Alarm for cure; desmopressin for the short term.", ref: "NICE CG111" },
          { t: "No drinks after lunch", ok: false, harm: 15, pit: "restrict", why: "He should drink adequately by day." },
          { t: "Intranasal desmopressin", ok: false, harm: 15, why: "Not recommended — hyponatraemia." },
          { t: "Rewards only for dry nights", ok: false, harm: 10, why: "Reward behaviours, not dryness." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does he wet at night?", sec: "patho",
        teach: "Maturational delay, functionally small bladder, high night urine volume, deep sleep, family history.",
        options: [
          { t: "Night urine volume exceeds a small bladder and he doesn't wake", ok: true, why: "Explains alarm and desmopressin.", ref: "Chapter" },
          { t: "Laziness", ok: false, harm: 10, why: "Wetting is involuntary, not laziness." },
          { t: "Kidney failure", ok: false, why: "His exam and urine are normal." },
          { t: "Spinal tumour", ok: false, why: "Normal back and no day symptoms." }
        ] },
      { type: "choose", tag: "Another child", scene: "<p><b>A 7-year-old</b> dry for 2 years now wets every night, is thirsty and losing weight.</p>", q: "Now?", sec: "scenarios",
        teach: "Thirst, weight loss, new wetting → type 1 diabetes — check glucose today, same-day referral.",
        options: [
          { t: "Check glucose today — suspected type 1 diabetes", ok: true, why: "Secondary enuresis with thirst.", ref: "NICE CG111" },
          { t: "Start an alarm", ok: false, harm: 30, pit: "miss-dm", why: "Exclude diabetes first with glucose." },
          { t: "Desmopressin", ok: false, harm: 30, pit: "miss-dm", why: "Desmopressin is dangerous if diabetic." },
          { t: "Restrict fluids", ok: false, harm: 30, pit: "miss-dm", why: "Thirst may be diabetes — test first." }
        ] }
    ],
    debrief: `<ul><li><b>Primary vs secondary;</b> monosymptomatic vs daytime symptoms.</li>
      <li><b>Never punish;</b> drink by day, toilet 4–7×, no caffeine.</li>
      <li><b>Alarm first line;</b> desmopressin for camps (oral, fluid rules).</li>
      <li><b>New wetting + thirst</b> → glucose today.</li></ul>`
  });
})();
