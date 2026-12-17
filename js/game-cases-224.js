/* Clinical Quest cases, set 224 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — rare paediatric emergencies and referrals.
   Hyperammonaemia in a newborn, biliary atresia against the clock, paediatric ARDS ventilation, posterior urethral valves, Wilms vs neuroblastoma vs retinoblastoma.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks STANDARD, EXPERT OPINION or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Urea cycle / hyperammonaemia ===================== */
  add({
    id: "iem-day3-boy-ammonia-coma", chapter: "inborn-errors-metabolism", chapterTitle: "Inborn Errors of Metabolism (Galactosaemia, MSUD, Urea Cycle, Homocystinuria)",
    title: "Well at birth, comatose on day 3", teaser: "A term baby boy fed well for 2 days, then stopped feeding, became floppy and is now breathing fast and barely rousable. Sepsis screen is sent — but his mother's brother died as a newborn. Check the ammonia.", specialty: "Neonatology", hue: 80, level: 3, diff: 5, band: 6,
    badge: "Check the Ammonia", diagnosis: "Neonatal hyperammonaemia — suspected OTC deficiency",
    patient: "Baby boy, day 3, 3.1 kg", setting: "NICU, JDWNRH",
    vitals: { RR: "68", HR: "150", T: "36.0 °C", Glucose: "4.0 mmol/L" }, start: 45, target: 65,
    decay: { grace: 65, every: 4, drop: 4, why: "Every hour of high ammonia damages the brain." },
    objectives: [
      { t: "Suspect a metabolic crisis", stages: [3] },
      { t: "Emergency treatment", stages: [4, 5] },
      { t: "Other inborn errors", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "sepsis-only", t: "Treating only for sepsis." },
      { id: "keep-protein", t: "Continuing protein feeds." }
    ],
    intro: "<p>A term boy, <b>well for 2 days</b>, has <b>stopped feeding, is floppy and barely rousable</b> on day 3.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Family history", a: "<b>Mother's brother died at 4 days; parents not related.</b>", k: "key", min: 1, why: "A maternal uncle's death suggests an X-linked disorder such as OTC deficiency.", sec: "glance" },
        { t: "Feeds", a: "Breast and formula from day 1.", k: "ok", min: 1, why: "Protein feeds trigger urea-cycle crises.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tone, breathing, liver", a: "<b>Floppy, tachypnoeic, no hepatomegaly, no odour.</b>", k: "key", min: 1, why: "Neonatal males: lethargy, refusal to feed, abnormal breathing, floppy, coma.", sec: "presentation" }
      ] },
      { type: "tests", q: "First tests.", items: [
        { t: "Glucose, blood gas, anion gap, ammonia, LFT, urine ketones", tier: 2, tat: 60, a: "<b>Ammonia very high; respiratory alkalosis; glucose normal; no ketones.</b>", k: "key", why: "Merck first-line metabolic tests.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "presentation",
        teach: "Well baby → lethargy, poor feeding, vomiting, seizures after feeds start; sibling/relative died. Urea cycle (OTC, X-linked): neonatal males, hyperammonaemia, respiratory alkalosis.",
        options: [
          { t: "Urea cycle defect (likely OTC deficiency) with hyperammonaemia", ok: true, why: "X-linked history, high ammonia, respiratory alkalosis.", ref: "IEM chapter (Merck; MedlinePlus)" },
          { t: "Neonatal sepsis alone", ok: false, harm: 25, pit: "sepsis-only", why: "Treat sepsis too, but ammonia points to IEM." },
          { t: "Galactosaemia", ok: false, harm: 15, why: "No jaundice or liver failure." },
          { t: "Hypoglycaemia", ok: false, harm: 15, why: "Glucose is normal on testing." }
        ] },
      { type: "choose", tag: "Emergency", multi: true, q: "Immediate steps — select all.", sec: "manage",
        teach: "ABC; treat for sepsis at the same time; stop protein; high-dose IV dextrose to stop catabolism; send metabolic samples; urgent transfer for dialysis and ammonia scavengers.",
        options: [
          { t: "Stop all protein (milk) feeds", ok: true, why: "Protein intake drives ammonia production.", ref: "IEM chapter (Merck)" },
          { t: "High-dose IV dextrose", ok: true, why: "High-dose dextrose stops catabolism." },
          { t: "Cultures and antibiotics at the same time", ok: true, why: "Treat for sepsis at the same time." },
          { t: "Continue formula feeds for nutrition", ok: false, harm: 30, pit: "keep-protein", why: "Protein feeds must be stopped in a crisis." }
        ] },
      { type: "choose", tag: "Definitive", q: "Ammonia still rising.", sec: "manage",
        teach: "Hyperammonaemia: urgent transfer — haemodialysis/peritoneal dialysis and ammonia scavengers (sodium benzoate, phenylbutyrate/phenylacetate) per specialist protocol; watch for cerebral oedema. Send samples before or as treatment starts.",
        options: [
          { t: "Urgent specialist transfer for dialysis and ammonia scavengers; store plasma and urine", ok: true, why: "Dialysis removes ammonia fastest.", ref: "IEM chapter (Merck)" },
          { t: "Wait for amino-acid results from abroad", ok: false, harm: 35, why: "Treat now; confirmatory tests are send-out." },
          { t: "Lactulose and observe", ok: false, harm: 25, why: "Neonatal crisis needs dialysis and scavengers." },
          { t: "Restart feeds when he wakes", ok: false, harm: 25, pit: "keep-protein", why: "Specialist low-protein diet." }
        ] },
      { type: "choose", tag: "Galactosaemia", scene: "<p>A <b>10-day-old</b> on breast milk has <b>jaundice, hepatomegaly, bleeding</b> and <b>E. coli sepsis</b>; cataracts on red reflex.</p>", q: "Do what?", sec: "glance",
        teach: "Galactosaemia: jaundice, liver failure, E. coli sepsis, cataract → stop milk; lactose-free (soy-based) feed; lifelong elimination of lactose/galactose.",
        options: [
          { t: "Stop breast milk and dairy; lactose-free or soy-based formula; treat sepsis", ok: true, why: "Galactose removal is life-saving.", ref: "IEM chapter (Merck)" },
          { t: "Continue breastfeeding", ok: false, harm: 30, why: "Breast milk contains lactose." },
          { t: "Phototherapy only", ok: false, harm: 25, why: "Liver failure and sepsis need galactose removal." },
          { t: "Pyridoxine trial", ok: false, harm: 15, why: "Pyridoxine is for homocystinuria." }
        ] },
      { type: "choose", tag: "Homocystinuria", scene: "<p>A <b>tall, thin 10-year-old</b> has <b>lens dislocation</b> and a <b>DVT</b>.</p>", q: "Treatment?", sec: "manage",
        teach: "Homocystinuria: high-dose pyridoxine trial (about half respond), folic acid 1–5 mg daily, low-methionine diet, betaine; thromboprophylaxis.",
        options: [
          { t: "High-dose pyridoxine trial, folic acid, low-methionine diet, betaine; specialist", ok: true, why: "About half respond to pyridoxine.", ref: "IEM chapter (Merck)" },
          { t: "Marfan syndrome — no tests", ok: false, harm: 20, why: "Clots point to homocystinuria." },
          { t: "Stop milk", ok: false, harm: 15, why: "Stopping milk treats galactosaemia, not this." },
          { t: "Ignore the DVT", ok: false, harm: 25, why: "Homocystinuria clots occur at any age." }
        ] }
    ],
    debrief: `<ul><li><b>Well baby → floppy after feeds,</b> relative died → check ammonia.</li>
      <li><b>Stop protein, high-dose IV dextrose, treat sepsis,</b> send samples.</li>
      <li><b>Hyperammonaemia:</b> urgent dialysis and scavengers.</li>
      <li><b>Galactosaemia</b> → stop lactose; <b>homocystinuria</b> → pyridoxine trial.</li></ul>`
  });

  /* ===================== 2. Biliary atresia ===================== */
  add({
    id: "biliary-atresia-5wk-pale-stools", chapter: "biliary-atresia", chapterTitle: "Biliary Atresia",
    title: "Still yellow at five weeks", teaser: "A 5-week-old breastfed girl is still jaundiced. Two clinics called it breast-milk jaundice. Her mother mentions the stools look 'chalky'. Kasai works best before 30 days — she's already at 35.", specialty: "Paediatric surgery", hue: 45, level: 3, diff: 5, band: 6,
    badge: "Ask About Stool Colour", diagnosis: "Biliary atresia",
    patient: "Girl, 5 weeks", setting: "Paediatric OPD, JDWNRH",
    vitals: { HR: "140", RR: "40", T: "36.8 °C", Weight: "3.9 kg" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Kasai success falls with every day after 30 days." },
    objectives: [
      { t: "Recognise conjugated jaundice", stages: [3] },
      { t: "Refer urgently", stages: [4] },
      { t: "After Kasai", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "reassure", t: "False reassurance of breast-milk jaundice." },
      { id: "no-vits", t: "Forgetting fat-soluble vitamins." }
    ],
    intro: "<p>A <b>5-week-old</b> breastfed girl is <b>still jaundiced</b>; previously reassured.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stool and urine colour", a: "<b>Pale, chalky stools; dark urine staining the nappy.</b>", k: "key", min: 1, why: "Pale stools and dark urine mean conjugated jaundice.", sec: "presentation" },
        { t: "Feeding, growth", a: "Feeding well; gaining slowly.", k: "ok", min: 1, why: "Well babies can have biliary atresia.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Liver, spleen", a: "<b>Firm liver 3 cm; spleen tip palpable.</b>", k: "key", min: 1, why: "Enlarged liver/spleen.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Total and direct bilirubin; ultrasound", tier: 2, tat: 120, a: "<b>Direct bilirubin raised (conjugated); small/absent gallbladder.</b>", k: "key", why: "Conjugated bilirubin and ultrasound.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Interpretation?", sec: "ddx",
        teach: "Any baby still jaundiced at 2 weeks needs a conjugated bilirubin; pale stools → urgent referral. Breast-milk jaundice: unconjugated, yellow stools, well.",
        options: [
          { t: "Conjugated jaundice with pale stools — biliary atresia until proven otherwise", ok: true, why: "Pale stools, dark urine, raised direct bilirubin.", ref: "Biliary atresia chapter [1] (Merck)" },
          { t: "Breast-milk jaundice — reassure", ok: false, harm: 35, pit: "reassure", why: "Breast-milk jaundice is unconjugated with yellow stools." },
          { t: "Physiological jaundice", ok: false, harm: 30, pit: "reassure", why: "Not at 5 weeks with pale stools." },
          { t: "Stop breastfeeding", ok: false, harm: 20, why: "Doesn't address the cause." }
        ] },
      { type: "choose", tag: "Refer", q: "Now?", sec: "manage",
        teach: "Kasai portoenterostomy ideally under 30 days; success markedly reduced at 60 days or more. Diagnosis: biopsy + operative cholangiogram.",
        options: [
          { t: "Same-week referral to paediatric surgery for cholangiogram and Kasai — before 60 days", ok: true, why: "Every day counts; success falls after 60 days.", ref: "Biliary atresia chapter [1] (Merck)" },
          { t: "Review in 1 month", ok: false, harm: 35, pit: "reassure", why: "She would then be past 60 days." },
          { t: "Phototherapy", ok: false, harm: 25, why: "Conjugated jaundice doesn't respond." },
          { t: "Wait for liver transplant", ok: false, harm: 20, why: "Kasai first unless cirrhosis." }
        ] },
      { type: "choose", tag: "After Kasai", multi: true, q: "After surgery — select all.", sec: "drugs",
        teach: "Prophylactic co-trimoxazole often for a year; ursodiol often used (not on NEML); vitamins A, D, E, K.",
        options: [
          { t: "Co-trimoxazole cholangitis prophylaxis (~1 year)", ok: true, why: "Prophylaxis reduces cholangitis episodes.", ref: "Biliary atresia chapter (Merck)" },
          { t: "Vitamins A, D, E and K", ok: true, why: "Fat-soluble vitamins are malabsorbed." },
          { t: "Ursodeoxycholic acid if obtainable", ok: true, why: "Ursodiol is choleretic; not on NEML." },
          { t: "No vitamins needed", ok: false, harm: 20, pit: "no-vits", why: "Fat-soluble vitamin deficiency causes bleeding and rickets." }
        ] },
      { type: "choose", tag: "Fever", q: "Two months after Kasai: fever and paler stools.", sec: "manage",
        teach: "Treat cholangitis promptly — 76% had at least one episode, mostly in the first year.",
        options: [
          { t: "Suspected cholangitis — admit, cultures, IV antibiotics promptly", ok: true, why: "Cholangitis is common and damages the liver.", ref: "Biliary atresia chapter [2] (Yang 2026)" },
          { t: "Viral fever — paracetamol", ok: false, harm: 25, why: "Fever after Kasai = cholangitis until proven otherwise." },
          { t: "Stop co-trimoxazole", ok: false, harm: 15, why: "Treat infection with IV antibiotics." },
          { t: "Review in a week", ok: false, harm: 25, why: "Cholangitis must be treated promptly." }
        ] },
      { type: "choose", tag: "Transplant", q: "Three months after Kasai she is still jaundiced.", sec: "manage",
        teach: "Refer for transplant if cholestasis persists 3 months after Kasai.",
        options: [
          { t: "Refer for liver transplant assessment", ok: true, why: "Persistent cholestasis at 3 months.", ref: "Biliary atresia chapter (Merck)" },
          { t: "Repeat Kasai", ok: false, harm: 15, why: "She needs transplant assessment instead." },
          { t: "Keep waiting", ok: false, harm: 25, why: "Persistent cholestasis predicts failure." },
          { t: "Stop all follow-up", ok: false, harm: 30, why: "Needs transplant assessment." }
        ] }
    ],
    debrief: `<ul><li><b>Jaundice at 2 weeks</b> → conjugated bilirubin; <b>pale stools</b> → urgent referral.</li>
      <li><b>Kasai</b> ideally &lt; 30 days; much worse ≥ 60 days.</li>
      <li><b>After:</b> co-trimoxazole, vitamins ADEK, ursodiol; treat cholangitis fast.</li>
      <li><b>Cholestasis at 3 months</b> → transplant assessment.</li></ul>`
  });

  /* ===================== 3. PARDS ===================== */
  add({
    id: "pards-14kg-osi-ventilation", chapter: "pards-child", chapterTitle: "Paediatric ARDS (PARDS)",
    title: "Intubated at 14 kg", teaser: "A 3-year-old, 14 kg, with severe pneumonia has just been intubated in PICU: FiO₂ 60%, mean airway pressure 14, SpO₂ 90%. Classify the severity and set lung-protective ventilation.", specialty: "Paediatric intensive care", hue: 175, level: 3, diff: 5, band: 6,
    badge: "Protect the Lungs", diagnosis: "Mild–moderate PARDS",
    patient: "Boy, 3, 14 kg", setting: "PICU, JDWNRH",
    vitals: { SpO2: "90% on FiO2 0.6", HR: "146", BP: "92/58", RR: "Ventilated" }, start: 45, target: 65,
    decay: { grace: 65, every: 4, drop: 4, why: "Injurious ventilation worsens lung damage within hours." },
    objectives: [
      { t: "Classify PARDS", stages: [3] },
      { t: "Lung-protective settings", stages: [4, 5] },
      { t: "Severe PARDS and fluids", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "big-vt", t: "Large tidal volumes." },
      { id: "fluid", t: "Positive fluid balance." }
    ],
    intro: "<p>A 3-year-old, <b>14 kg</b>, with <b>severe pneumonia</b> is intubated: <b>FiO₂ 60%, MAP 14, SpO₂ 90%</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, heart history", a: "<b>Pneumonia 4 days; no heart disease.</b>", k: "key", min: 1, why: "New infiltrate within 7 days, not cardiac.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest, liver, heart sounds", a: "<b>Bilateral crackles; no gallop; liver not enlarged.</b>", k: "key", min: 1, why: "Exclude cardiac failure.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CXR, blood gas, echo", tier: 2, tat: 60, a: "<b>Bilateral infiltrates; pH 7.26, PaCO₂ 58; echo normal.</b>", k: "key", why: "Confirms non-cardiac infiltrates.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "OSI = FiO₂ × MAP × 100 / SpO₂. Severity?", sec: "overview",
        teach: "OSI 5–12 mild/moderate, ≥ 12 severe. 0.6 × 14 × 100 / 90 = 9.3.",
        options: [
          { t: "OSI 9.3 — mild/moderate PARDS", ok: true, why: "0.6 × 14 × 100 ÷ 90 = 9.3.", ref: "PARDS chapter (PALICC-2)" },
          { t: "OSI 93 — severe", ok: false, harm: 20, why: "FiO₂ is 0.6, not 60, in the formula." },
          { t: "Not PARDS — unilateral changes don't count", ok: false, harm: 15, why: "Unilateral infiltrates count in children; these are bilateral." },
          { t: "OSI 0.93 — no ARDS", ok: false, harm: 15, why: "The formula multiplies by 100." }
        ] },
      { type: "choose", tag: "Tidal volume", q: "Tidal volume?", sec: "invest",
        teach: "Vt 4–8 mL/kg; plateau ≤ 28; driving pressure ≤ 15; PEEP 5–15. 14 kg → 56–112 mL.",
        options: [
          { t: "Vt 56–112 mL (4–8 mL/kg), plateau ≤ 28, ΔP ≤ 15", ok: true, why: "14 kg × 4–8 mL/kg = 56–112 mL.", ref: "PARDS chapter (PALICC-2)" },
          { t: "Vt 140–200 mL (10–15 mL/kg)", ok: false, harm: 30, pit: "big-vt", why: "Large volumes injure lungs." },
          { t: "Vt 560 mL", ok: false, harm: 40, pit: "big-vt", why: "Tenfold error: 56–112 mL." },
          { t: "Plateau 40 is fine", ok: false, harm: 25, pit: "big-vt", why: "Keep plateau pressure at or below 28." }
        ] },
      { type: "choose", tag: "Targets", multi: true, q: "Targets — select all.", sec: "manage",
        teach: "SpO₂ 92–97%; pH ≥ 7.20 (permissive hypercapnia); PEEP titrated (8–10 here); avoid hyperoxia.",
        options: [
          { t: "SpO₂ 92–97%", ok: true, why: "Avoid hypoxaemia and hyperoxia.", ref: "PARDS chapter (PALICC-2)" },
          { t: "Accept pH ≥ 7.20 (permissive hypercapnia)", ok: true, why: "pH 7.26 is above the 7.20 floor." },
          { t: "PEEP titrated, e.g. 8–10", ok: true, why: "PEEP is titrated in the 5–15 range." },
          { t: "SpO₂ 100% with FiO₂ 1.0", ok: false, harm: 20, why: "Avoid hyperoxia; target 92–97%." }
        ] },
      { type: "choose", tag: "Fluids", q: "After resuscitation, he is +600 mL positive.", sec: "drugs",
        teach: "Fluids: avoid positive balance after resuscitation; furosemide 0.5–1 mg/kg for overload. 14 kg → 7–14 mg.",
        options: [
          { t: "Restrict fluids; furosemide 7–14 mg (0.5–1 mg/kg) if overloaded", ok: true, why: "0.5–1 mg/kg × 14 kg = 7–14 mg.", ref: "PARDS chapter" },
          { t: "More boluses to improve BP", ok: false, harm: 25, pit: "fluid", why: "Avoid positive balance after resuscitation." },
          { t: "Furosemide 140 mg", ok: false, harm: 35, why: "Tenfold error: the dose is 7–14 mg." },
          { t: "Ignore fluid balance", ok: false, harm: 20, pit: "fluid", why: "Positive balance worsens PARDS." }
        ] },
      { type: "choose", tag: "Severe", q: "Next day OSI rises to 15.", sec: "manage",
        teach: "Severe: prone, neuromuscular blockade for dyssynchrony, consider HFOV as rescue, ECMO referral.",
        options: [
          { t: "Severe PARDS: prone positioning, neuromuscular blockade if dyssynchronous, consider HFOV, discuss ECMO", ok: true, why: "An OSI of 12 or more is severe PARDS.", ref: "PARDS chapter (PALICC-2)" },
          { t: "Increase Vt to 12 mL/kg", ok: false, harm: 30, pit: "big-vt", why: "Keep lung-protective volumes." },
          { t: "Steroids routinely", ok: false, harm: 15, why: "Not in the chapter's bundle." },
          { t: "Extubate", ok: false, harm: 35, why: "He is worsening, not ready to extubate." }
        ] }
    ],
    debrief: `<ul><li><b>OSI = FiO₂ × MAP × 100 / SpO₂:</b> 5–12 mild/moderate, ≥ 12 severe.</li>
      <li><b>Vt 4–8 mL/kg</b> (14 kg = 56–112 mL), plateau ≤ 28, ΔP ≤ 15, PEEP 5–15.</li>
      <li><b>SpO₂ 92–97%, pH ≥ 7.20;</b> avoid positive balance.</li>
      <li><b>Severe:</b> prone, paralysis, HFOV, ECMO.</li></ul>`
  });

  /* ===================== 4. Posterior urethral valves ===================== */
  add({
    id: "puv-newborn-boy-bilateral-hydro", chapter: "posterior-urethral-valves", chapterTitle: "Posterior Urethral Valves",
    title: "Both kidneys swollen", teaser: "The antenatal scan of a male fetus showed bilateral hydronephrosis and low liquor. The baby boy, now day 2, dribbles urine and has a palpable bladder. Valves until the VCUG says otherwise.", specialty: "Paediatric urology", hue: 215, level: 3, diff: 5, band: 6,
    badge: "Boys, Both Kidneys, Bladder", diagnosis: "Posterior urethral valves",
    patient: "Baby boy, day 2", setting: "NICU, JDWNRH",
    vitals: { RR: "52", HR: "148", T: "36.8 °C", Creatinine: "0.9 mg/dL" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Back-pressure damages both kidneys until relieved." },
    objectives: [
      { t: "Suspect valves", stages: [3] },
      { t: "Confirm and relieve", stages: [4, 5] },
      { t: "Lifelong follow-up", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "no-vcug", t: "Delaying the VCUG." },
      { id: "no-fu", t: "Stopping follow-up after ablation." }
    ],
    intro: "<p>A <b>day-2 boy</b> with antenatal <b>bilateral hydronephrosis and low liquor</b> dribbles urine; <b>bladder palpable</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Antenatal scans, stream", a: "<b>Bilateral hydroureteronephrosis, oligohydramnios; dribbling stream.</b>", k: "key", min: 1, why: "Classic antenatal and newborn picture.", sec: "glance" },
        { t: "Breathing at birth", a: "Mild tachypnoea, settled.", k: "ok", min: 1, why: "Severe cases have lung hypoplasia.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bladder, kidneys, spine, abdominal wall", a: "<b>Distended thick bladder; bilateral flank masses; normal spine and abdominal wall.</b>", k: "key", min: 1, why: "Normal spine and abdominal wall help exclude neurogenic bladder and prune belly.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound, creatinine, urine culture", tier: 2, tat: 120, a: "<b>Thick-walled bladder, dilated posterior urethra, bilateral hydroureteronephrosis.</b>", k: "key", why: "Supports valves.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "ddx",
        teach: "A baby boy with bilateral hydronephrosis, a thick distended bladder or weak stream has PUV until an urgent VCUG says otherwise. Bilateral PUJ obstruction: normal bladder. Prune belly: lax abdominal wall.",
        options: [
          { t: "Posterior urethral valves", ok: true, why: "Boy, bilateral hydronephrosis, thick bladder, dribbling.", ref: "PUV chapter [1] (Merck)" },
          { t: "Bilateral PUJ obstruction", ok: false, harm: 15, why: "In PUJ obstruction the bladder is normal." },
          { t: "Neurogenic bladder", ok: false, harm: 15, why: "The spine is normal on examination." },
          { t: "Normal newborn", ok: false, harm: 30, why: "Dribbling and big bladder are abnormal." }
        ] },
      { type: "choose", tag: "Confirm", q: "Next?", sec: "manage",
        teach: "Urgent VCUG to confirm; drain the bladder meanwhile.",
        options: [
          { t: "Bladder catheter now; urgent VCUG", ok: true, why: "Relieve obstruction and confirm.", ref: "PUV chapter (Merck)" },
          { t: "Outpatient VCUG in 3 months", ok: false, harm: 30, pit: "no-vcug", why: "The VCUG must be done urgently." },
          { t: "Antibiotics and discharge", ok: false, harm: 30, pit: "no-vcug", why: "Obstruction needs relief." },
          { t: "Furosemide to increase urine", ok: false, harm: 20, why: "Doesn't relieve obstruction." }
        ] },
      { type: "choose", tag: "Treat", q: "VCUG confirms valves.", sec: "manage",
        teach: "Endoscopic valve ablation at diagnosis; temporary vesicostomy if ablation not feasible.",
        options: [
          { t: "Endoscopic valve ablation (vesicostomy if not feasible)", ok: true, why: "Ablation protects both kidneys.", ref: "PUV chapter (Merck)" },
          { t: "Wait until 1 year", ok: false, harm: 30, why: "Valves are ablated at diagnosis." },
          { t: "Nephrectomy", ok: false, harm: 30, why: "Relieve the obstruction instead." },
          { t: "Long-term catheter only", ok: false, harm: 15, why: "Ablation is the definitive treatment." }
        ] },
      { type: "choose", tag: "Follow-up", multi: true, q: "Lifelong — select all.", sec: "populations",
        teach: "Monitor kidney function, BP, growth; manage bladder dysfunction lifelong; treat UTI promptly; oxybutynin for high bladder pressure (specialist).",
        options: [
          { t: "Kidney function, BP and growth monitoring", ok: true, why: "Boys with valves are at CKD risk.", ref: "PUV chapter (Merck)" },
          { t: "Treat UTIs promptly", ok: true, why: "Each UTI can damage the kidneys." },
          { t: "Lifelong bladder dysfunction care (e.g. oxybutynin, specialist)", ok: true, why: "Bladder problems persist." },
          { t: "Discharge from follow-up after ablation", ok: false, harm: 25, pit: "no-fu", why: "Valves need lifelong follow-up." }
        ] },
      { type: "choose", tag: "Antenatal", scene: "<p>A scan at Mongar shows a <b>male fetus with bilateral hydronephrosis and reduced liquor</b>.</p>", q: "Advice?", sec: "glance",
        teach: "Male fetus with bilateral hydronephrosis and reduced liquor: deliver where a paediatrician is available and refer early.",
        options: [
          { t: "Plan delivery where a paediatrician is available; early referral", ok: true, why: "Newborn needs urgent assessment.", ref: "PUV chapter (Bhutan note)" },
          { t: "Home birth", ok: false, harm: 25, why: "Needs paediatric support." },
          { t: "Nothing until age 1", ok: false, harm: 25, why: "Kidneys need early relief." },
          { t: "Terminate automatically", ok: false, harm: 20, why: "Counsel; severity varies." }
        ] }
    ],
    debrief: `<ul><li><b>Boy + bilateral hydronephrosis + thick bladder/weak stream</b> → PUV.</li>
      <li><b>Catheter, urgent VCUG,</b> ablation at diagnosis (vesicostomy if not).</li>
      <li><b>Lifelong:</b> kidneys, BP, growth, bladder, UTIs.</li>
      <li><b>Antenatal detection</b> → deliver with paediatric support.</li></ul>`
  });

  /* ===================== 5. Childhood solid tumours ===================== */
  add({
    id: "wilms-mass-bath-3yo-bp118", chapter: "childhood-solid-tumours", chapterTitle: "Childhood Solid Tumours: Wilms, Neuroblastoma, Retinoblastoma",
    title: "A lump found while bathing", teaser: "A 3-year-old girl's mother felt a hard lump on the left of her tummy while bathing her. The child is well; BP 118/76; the smooth mass doesn't cross the midline. Two more children follow: raccoon eyes, and a white pupil in a photo.", specialty: "Paediatric oncology", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Don't Keep Pressing", diagnosis: "Suspected Wilms tumour",
    patient: "Girl, 3", setting: "Paediatric OPD, Phuentsholing",
    vitals: { BP: "118/76", HR: "104", T: "36.7 °C", RR: "24" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Delayed referral allows spread." },
    objectives: [
      { t: "Recognise Wilms", stages: [3] },
      { t: "Refer correctly", stages: [4, 5] },
      { t: "Neuroblastoma and retinoblastoma", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "biopsy", t: "Biopsy or repeated palpation." },
      { id: "late-ref", t: "Routine rather than urgent referral." }
    ],
    intro: "<p>A <b>3-year-old</b> girl has a <b>hard left flank lump</b> felt while bathing; she is well.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Symptoms", a: "<b>Well; no pain; once pink urine.</b>", k: "key", min: 1, why: "Wilms: painless mass in a well child; sometimes haematuria.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (gently, once).", hint: "Each step takes about 1 minute.", items: [
        { t: "Mass, BP, eyes, limbs", a: "<b>Smooth flank mass not crossing midline; BP 118/76; no aniridia or hemihypertrophy.</b>", k: "key", min: 1, why: "Look for associated anomalies; hypertension.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound with Doppler; urine VMA/HVA; FBC, renal tests", tier: 2, tat: 120, a: "<b>Left renal mass, renal vein patent; VMA/HVA normal.</b>", k: "key", why: "Doppler for renal vein/IVC; VMA/HVA for neuroblastoma.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Most likely?", sec: "presentation",
        teach: "Wilms: kidney cancer, usually under 5, painless mass found while bathing, haematuria, hypertension; cure > 95% if localised. Neuroblastoma: VMA/HVA raised in ≥ 90%.",
        options: [
          { t: "Wilms tumour", ok: true, why: "Renal mass, well child, BP raised, normal VMA/HVA.", ref: "Childhood tumours chapter [1]" },
          { t: "Neuroblastoma", ok: false, harm: 15, why: "VMA/HVA normal; renal origin." },
          { t: "Faecal mass", ok: false, harm: 20, why: "Ultrasound shows renal mass." },
          { t: "Hydronephrosis", ok: false, harm: 15, why: "The ultrasound shows a solid renal mass." }
        ] },
      { type: "choose", tag: "Handle", q: "How to handle the mass?", sec: "scenarios",
        teach: "Very urgent referral (48 h) for suspected Wilms: ultrasound with Doppler, no biopsy, avoid repeated palpation.",
        options: [
          { t: "No biopsy; avoid repeated palpation; very urgent referral within 48 h", ok: true, why: "Tumour rupture risks spread.", ref: "Childhood tumours chapter [1][4]" },
          { t: "Fine-needle biopsy at the district hospital", ok: false, harm: 30, pit: "biopsy", why: "No biopsy for suspected Wilms." },
          { t: "Let every student examine it", ok: false, harm: 25, pit: "biopsy", why: "Avoid repeated palpation." },
          { t: "Routine referral in 3 months", ok: false, harm: 30, pit: "late-ref", why: "She needs a specialist within 48 h." }
        ] },
      { type: "choose", tag: "Treatment", multi: true, q: "What will the oncology team do? Select all.", sec: "manage",
        teach: "Wilms: nephrectomy with node sampling (or chemo first, SIOP); vincristine + actinomycin D ± doxorubicin; radiotherapy by stage/histology. Chemotherapy only in paediatric oncology units.",
        options: [
          { t: "Nephrectomy with node sampling (or chemotherapy first)", ok: true, why: "This is standard Wilms surgery.", ref: "Childhood tumours chapter [1]" },
          { t: "Vincristine + actinomycin D ± doxorubicin", ok: true, why: "This is standard Wilms chemotherapy." },
          { t: "Radiotherapy by stage and histology", ok: true, why: "Radiotherapy depends on stage." },
          { t: "Start vincristine at the district hospital", ok: false, harm: 25, why: "Chemotherapy only in oncology units." }
        ] },
      { type: "choose", tag: "Raccoon", scene: "<p>A <b>2-year-old</b> has <b>periorbital bruising</b>, a limp, pallor and an abdominal mass crossing the midline.</p>", q: "Think?", sec: "ddx",
        teach: "Neuroblastoma: half already spread — bone pain, raccoon eyes, pallor, skin nodules; periorbital bruising vs abuse; urine VMA/HVA ≥ 90%.",
        options: [
          { t: "Metastatic neuroblastoma — urine VMA/HVA, urgent oncology referral", ok: true, why: "Raccoon eyes, bone pain, pallor.", ref: "Childhood tumours chapter [2]" },
          { t: "Child abuse — no tests", ok: false, harm: 20, why: "Consider neuroblastoma before concluding abuse." },
          { t: "Wilms tumour", ok: false, harm: 15, why: "Raccoon eyes and bone pain suggest neuroblastoma." },
          { t: "Iron deficiency", ok: false, harm: 20, why: "A mass and bruising aren't iron deficiency." }
        ] },
      { type: "choose", tag: "White pupil", scene: "<p>A mother shows a photo of her <b>18-month-old</b> with a <b>white pupil</b>; red reflex absent on the left.</p>", q: "Action?", sec: "populations",
        teach: "Retinoblastoma: under 2, leukocoria, squint, absent red reflex; 40% bilateral and inherited; > 95% cure if in the eye. Absent red reflex → urgent ophthalmology. Siblings: genetic testing and eye exams.",
        options: [
          { t: "Urgent ophthalmology referral; later, genetic testing and eye exams for siblings", ok: true, why: "Retinoblastoma is curable if caught in the eye.", ref: "Childhood tumours chapter [3][4]" },
          { t: "Photo artefact — reassure", ok: false, harm: 30, why: "Absent red reflex confirms concern." },
          { t: "Review in 6 months", ok: false, harm: 30, pit: "late-ref", why: "Leukocoria needs urgent referral." },
          { t: "Glasses", ok: false, harm: 25, why: "Leukocoria needs urgent ophthalmology." }
        ] }
    ],
    debrief: `<ul><li><b>Painless flank mass in a well child</b> → Wilms; ultrasound Doppler, VMA/HVA.</li>
      <li><b>No biopsy, no repeated palpation;</b> specialist within 48 h.</li>
      <li><b>Raccoon eyes, bone pain</b> → neuroblastoma.</li>
      <li><b>White pupil / absent red reflex</b> → urgent ophthalmology; screen siblings.</li></ul>`
  });
})();
