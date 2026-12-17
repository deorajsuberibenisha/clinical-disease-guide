/* Clinical Quest cases, set 52 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   cholestasis of pregnancy, thyroid in pregnancy, induction of labour, postcoital bleeding, magnesium.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Intrahepatic cholestasis of pregnancy ===================== */
  add({
    id: "icp-itchy-palms", chapter: "cholestasis-pregnancy", chapterTitle: "Intrahepatic Cholestasis of Pregnancy",
    title: "Itching with no rash", teaser: "At 34 weeks she can't sleep for itching — palms and soles worst, no rash at all. The ANC card says 'allergy, cetirizine'. A blood test decides how early this baby should be born.", specialty: "Obstetrics", hue: 300, level: 3, diff: 3, band: 3,
    badge: "Bile Acids, Not Antihistamines", diagnosis: "Intrahepatic cholestasis of pregnancy (severe, bile acids 52)",
    patient: "Woman, 29 years, G2P1, 34 weeks, 60 kg", setting: "District hospital ANC clinic, Wangdue",
    vitals: { BP: "116/72", Pulse: "82", Temp: "36.8 °C", "Fetal heart": "140" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise itch without rash as cholestasis and test bile acids", stages: [3] },
      { t: "Treat itch and plan surveillance and delivery by bile acid level", stages: [4, 6] },
      { t: "Counsel about recurrence and contraception", stages: [6] }
    ],
    pitfalls: [
      { id: "antihistamine-only", t: "Calling it allergy without testing." },
      { id: "dose-error", t: "UDCA dose errors." },
      { id: "udca-protects", t: "Believing UDCA protects the baby." }
    ],
    intro: "<p>A 29-year-old at <b>34 weeks</b> has had <b>itching for two weeks</b>, worst on the <b>palms and soles</b> and at night. There is <b>no rash</b>. Cetirizine has not helped.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Where and when is the itch?", a: "<b>Palms and soles, worse at night.</b>", k: "key", why: "Typical of cholestasis.", sec: "presentation" },
        { t: "Previous pregnancy", a: "<b>Itched badly late in her first pregnancy too.</b>", k: "key", why: "ICP recurs in later pregnancies.", sec: "populations" },
        { t: "Headache, visual change, epigastric pain", a: "None.", k: "key", why: "Pre-eclampsia/HELLP also raise liver tests.", sec: "ddx" },
        { t: "Fetal movements", a: "Normal.", k: "ok", why: "Fetal wellbeing.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin", a: "<b>Scratch marks only; no primary rash.</b>", k: "key", why: "No rash points away from a dermatosis.", sec: "presentation" },
        { t: "Jaundice", a: "Not jaundiced.", k: "ok", why: "Jaundice is uncommon in ICP.", sec: "presentation" },
        { t: "BP, urine protein", a: "116/72; protein negative.", k: "key", why: "Excludes pre-eclampsia.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Fasting serum bile acids (referral lab)", tier: 3, tat: 1440, a: "<b>52 µmol/L.</b>", k: "key", why: "> 10 confirms; ≥ 40 is severe.", sec: "glance" },
        { t: "Liver tests", tier: 2, tat: 60, a: "ALT 90 U/L; bilirubin normal.", k: "key", why: "Supports the diagnosis; repeat over time.", sec: "invest" },
        { t: "Platelets", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Helps exclude HELLP.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Itch without rash at 34 weeks, bile acids 52 µmol/L, ALT 90, normal BP.", sec: "glance",
        teach: "Itching without a rash in the second or third trimester = check fasting bile acids and liver tests. Bile acids > 10 µmol/L confirm cholestasis; ≥ 40 µmol/L is severe, with more fetal risk and closer monitoring (Merck; Xu 2026).",
        options: [
          { t: "Intrahepatic cholestasis of pregnancy — severe (bile acids ≥ 40)", ok: true, why: "Typical itch with bile acids above 40 µmol/L.", ref: "Merck; Xu 2026" },
          { t: "Allergic itch — continue cetirizine", ok: false, harm: 25, pit: "antihistamine-only", why: "Bile acids are high; the fetal risk is the real issue." },
          { t: "HELLP syndrome", ok: false, harm: 10, why: "BP, platelets and protein are all normal." },
          { t: "Scabies", ok: false, harm: 10, why: "No burrows or rash; bile acids explain the itch." }
        ] },
      { type: "choose", tag: "Treat", q: "60 kg. Itch relief and monitoring?", sec: "manage", heal: 15,
        teach: "Ursodeoxycholic acid 5 mg/kg orally 2–3 times daily (up to 7.5 mg/kg twice daily) relieves itch — 60 kg → 300 mg two or three times daily — but does not reduce fetal complications. Repeat bile acids and liver tests; fetal surveillance. UDCA is not on NEML 2025 and may need special procurement.",
        options: [
          { t: "UDCA 300 mg two or three times daily for itch, repeat bile acids and LFTs, fetal surveillance", ok: true, why: "Relieves itch; monitoring guides delivery timing.", ref: "Merck" },
          { t: "UDCA 3 g three times daily", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 5 mg/kg is 300 mg per dose." },
          { t: "UDCA and no more monitoring — it protects the baby", ok: false, harm: 25, pit: "udca-protects", why: "UDCA eases itch but does not reduce fetal complications." },
          { t: "Oral steroids for the itch", ok: false, harm: 10, why: "Not the treatment in the chapter; UDCA relieves itch." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the itch come with risk to the baby?", sec: "patho",
        teach: "In cholestasis of pregnancy bile acids rise in the mother's blood; higher bile acid levels go with more fetal complications, and fetal death is more likely above 40 µmol/L.",
        options: [
          { t: "The higher the mother's bile acids, the higher the risk of fetal complications", ok: true, why: "Explains planning delivery by the bile acid level.", ref: "Merck; Xu 2026" },
          { t: "Scratching causes infection", ok: false, why: "The fetal risk is linked to bile acids, not scratching." },
          { t: "Antihistamines harm the baby", ok: false, why: "The risk comes from the disease itself." },
          { t: "There is no fetal risk", ok: false, harm: 10, why: "Fetal death is more likely above 40 µmol/L." }
        ] },
      { type: "choose", tag: "Plan", q: "Repeat bile acids 58 µmol/L at 35 weeks. Delivery and future advice?", sec: "manage",
        teach: "Delivery: bile acids < 100 µmol/L → 36–39 weeks; ≥ 100 → 36 weeks (Merck). Severe (≥ 40) → intensified monitoring and earlier delivery when necessary. ICP recurs in later pregnancies and with oral contraceptives — avoid oestrogen contraception if ICP recurred with it.",
        options: [
          { t: "Plan delivery at 36–39 weeks with close monitoring (36 if ≥ 100); warn of recurrence; avoid oestrogen pill if it recurred with it", ok: true, why: "Timing follows the bile acid level.", ref: "Merck; Xu 2026" },
          { t: "Deliver now at 35 weeks regardless", ok: false, harm: 15, why: "Bile acids under 100 — plan 36–39 weeks with monitoring." },
          { t: "Await labour beyond 40 weeks", ok: false, harm: 25, why: "Severe ICP needs planned delivery, not waiting." },
          { t: "Combined pill is fine after birth", ok: false, harm: 10, why: "Oestrogen can bring ICP back; she has had it twice." }
        ] }
    ],
    debrief: `<ul><li><b>Itch without rash</b> in late pregnancy → fasting bile acids and LFTs.</li>
      <li><b>&gt; 10 µmol/L</b> confirms; <b>≥ 40</b> severe — closer monitoring.</li>
      <li><b>UDCA</b> 5 mg/kg 2–3 times daily for itch — it does not protect the baby (not on NEML).</li>
      <li><b>Deliver</b> 36–39 weeks (36 if ≥ 100). Recurs in later pregnancies and with oestrogen.</li></ul>`
  });

  /* ===================== 2. Thyroid in pregnancy ===================== */
  add({
    id: "thyroxine-positive-test", chapter: "thyroid-pregnancy", chapterTitle: "Thyroid disease in pregnancy and after birth",
    title: "Positive test, same thyroxine dose", teaser: "She has taken levothyroxine 75 µg for years. Today her pregnancy test is positive at 6 weeks. The fetal brain depends on her thyroid until about 12 weeks — what changes now?", specialty: "Obstetrics", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Up 20–30% at the Positive Test", diagnosis: "Known hypothyroidism in early pregnancy",
    patient: "Woman, 30 years, 6 weeks pregnant, 55 kg", setting: "District hospital OPD, Paro",
    vitals: { Pulse: "76", BP: "110/70", Weight: "55 kg" }, start: 55, target: 145,
    objectives: [
      { t: "Raise levothyroxine at the positive test", stages: [3] },
      { t: "Set targets and monitoring; avoid absorption errors", stages: [4] },
      { t: "Tell gestational thyrotoxicosis from Graves; plan after birth", stages: [6] }
    ],
    pitfalls: [
      { id: "no-increase", t: "Keeping the old dose." },
      { id: "dose-error", t: "Levothyroxine dose errors." },
      { id: "atd-gtt", t: "Antithyroid drugs for gestational thyrotoxicosis." }
    ],
    intro: "<p>A 30-year-old on <b>levothyroxine 75 µg daily</b> for Hashimoto's has a <b>positive pregnancy test</b> at 6 weeks. Her last TSH was 2.1 mU/L.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "How she takes it", a: "<b>With breakfast and her iron tablet.</b>", k: "key", why: "Iron and food reduce absorption.", sec: "manage" },
        { t: "Symptoms", a: "Tired, mild nausea.", k: "ok", why: "Overlap with normal pregnancy.", sec: "presentation" },
        { t: "Other autoimmune disease", a: "None.", k: "ok", why: "Risk factor list.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Thyroid", a: "Small diffuse goitre, no bruit.", k: "ok", why: "Hashimoto's.", sec: "presentation" },
        { t: "Pulse, weight", a: "<b>76; 55 kg — no signs of thyrotoxicosis.</b>", k: "key", why: "Baseline.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "TSH and free T4", tier: 2, tat: 1440, a: "<b>TSH 3.8 mU/L; FT4 low-normal.</b>", k: "key", why: "Already rising above target.", sec: "invest" },
        { t: "Dating scan", tier: 2, tat: 30, a: "Live intrauterine 6 weeks.", k: "ok", why: "Confirms pregnancy.", sec: "manage" }
      ] },
      { type: "choose", tag: "Dose", q: "On 75 µg, positive test, TSH 3.8.", sec: "manage",
        teach: "Known hypothyroid: raise levothyroxine by 20–30% as soon as the pregnancy test is positive (or double the dose on 2 days a week). Pregnancy raises binding globulin and the fetus relies on maternal thyroxine until about 12 weeks. 75 µg + 20–30% ≈ 100 µg.",
        options: [
          { t: "Increase to about 100 µg daily (or double the dose 2 days a week)", ok: true, why: "A 20–30% rise meets the higher need of pregnancy.", ref: "ATA 2026" },
          { t: "Keep 75 µg until the next routine check", ok: false, harm: 25, pit: "no-increase", why: "Need rises at once; the fetal brain depends on her thyroxine." },
          { t: "Increase to 1000 µg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — the rise is 20–30%." },
          { t: "Stop levothyroxine in pregnancy", ok: false, harm: 30, why: "Untreated hypothyroidism harms mother and child." }
        ] },
      { type: "choose", tag: "Monitor", q: "Targets and how to take it?", sec: "manage", heal: 15,
        teach: "TSH every 4–6 weeks to 20 weeks, then once at 24–28 weeks; target 0.5–2.5 mU/L. Take levothyroxine on an empty stomach, 4 hours apart from iron and calcium tablets.",
        options: [
          { t: "TSH every 4–6 weeks to 20 weeks, target 0.5–2.5; empty stomach, 4 h apart from iron and calcium", ok: true, why: "Keeps TSH in the pregnancy target range.", ref: "ATA 2026; chapter" },
          { t: "Take it with the iron tablet for convenience", ok: false, harm: 15, why: "Iron blocks absorption — separate by 4 hours." },
          { t: "Check TSH only after delivery", ok: false, harm: 20, why: "Needs checks every 4–6 weeks in the first half." },
          { t: "Target TSH 4–6", ok: false, harm: 15, why: "Target is 0.5–2.5 mU/L on treatment." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does her thyroxine need rise in pregnancy?", sec: "patho",
        teach: "Oestrogen raises thyroid-binding globulin (more thyroxine needed); hCG peaks at 10–12 weeks; the fetal thyroid only starts at about 12 weeks — before that the baby depends on maternal T4.",
        options: [
          { t: "More binding protein and a fetus relying on her thyroxine until about 12 weeks", ok: true, why: "Explains raising the dose at once.", ref: "Review 2025" },
          { t: "The baby makes its own thyroxine from conception", ok: false, why: "The fetal thyroid works from about 12 weeks." },
          { t: "Pregnancy cures Hashimoto's", ok: false, why: "Needs rise rather than fall." },
          { t: "Nausea alone", ok: false, why: "Binding protein and fetal demand drive it." }
        ] },
      { type: "choose", tag: "Another woman", scene: "<p><b>Another woman</b> at 8 weeks with severe vomiting: TSH 0.05, FT4 slightly high; no goitre, no eye signs, no symptoms before pregnancy.</p>", q: "Treat?", sec: "manage",
        teach: "Low TSH in the first trimester is usually gestational transient thyrotoxicosis (hCG stimulation; with hyperemesis, twins, molar pregnancy) — settles by 14–20 weeks; supportive care, propranolol short-term if very symptomatic; no antithyroid drug. Graves in T1: PTU lowest dose (PTU not on NEML 2025). After birth: return to pre-pregnancy dose; TFT at 6 weeks.",
        options: [
          { t: "Gestational transient thyrotoxicosis — treat the vomiting, no antithyroid drug, recheck", ok: true, why: "hCG effect; settles by 14–20 weeks.", ref: "Review 2025; ATA 2026" },
          { t: "Start carbimazole", ok: false, harm: 25, pit: "atd-gtt", why: "No antithyroid drug for gestational thyrotoxicosis." },
          { t: "Radioactive iodine", ok: false, harm: 35, why: "Contraindicated in pregnancy." },
          { t: "Block-and-replace", ok: false, harm: 25, why: "Causes fetal hypothyroidism; not used." }
        ] }
    ],
    debrief: `<ul><li><b>Known hypothyroid:</b> +20–30% at the positive test; TSH 0.5–2.5; check every 4–6 weeks to 20 weeks.</li>
      <li><b>Empty stomach</b>, 4 h from iron and calcium.</li>
      <li><b>Low TSH in T1</b> is usually hCG-driven — no antithyroid drug. Graves T1: PTU (not on NEML).</li>
      <li><b>After birth:</b> back to pre-pregnancy dose; TFT at 6 weeks.</li></ul>`
  });

  /* ===================== 3. Induction for prolonged pregnancy ===================== */
  add({
    id: "iol-41wk-trongsa", chapter: "induction-prolonged-pregnancy", chapterTitle: "Prolonged pregnancy and induction of labour",
    title: "Nine days past her date", teaser: "At 41+2 weeks by an early scan, she's well and the baby is moving. Her cervix is firm and closed. A small tablet will start labour — and a tenfold slip could rupture her uterus.", specialty: "Obstetrics", hue: 320, level: 3, diff: 3, band: 3,
    badge: "Low and Slow Misoprostol", diagnosis: "Late-term pregnancy for induction of labour (unfavourable cervix)",
    patient: "Woman, 26 years, G2P1 (previous vaginal birth), 41+2 weeks", setting: "District hospital labour room, Trongsa",
    vitals: { BP: "118/76", Pulse: "80", "Fetal heart": "138", Presentation: "Cephalic" }, start: 55, target: 145,
    objectives: [
      { t: "Confirm dates and indication; check contraindications", stages: [3] },
      { t: "Ripen an unfavourable cervix with low-dose misoprostol", stages: [4] },
      { t: "Manage tachysystole and know when prostaglandins are banned", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Misoprostol dose errors." },
      { id: "scar-prostaglandin", t: "Prostaglandins after caesarean." },
      { id: "ignore-tachysystole", t: "Continuing through tachysystole." }
    ],
    intro: "<p>A 26-year-old (one previous normal birth) is <b>41+2 weeks</b> by a 10-week scan. She feels well; fetal movements are normal.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Dating", a: "<b>Scan at 10 weeks agrees with LMP.</b>", k: "key", why: "Accurate dating comes first.", sec: "glance" },
        { t: "Previous uterine surgery", a: "<b>None; previous vaginal birth.</b>", k: "key", why: "Scar changes the method.", sec: "presentation" },
        { t: "Fetal movements", a: "Normal.", k: "ok", why: "Fetal wellbeing.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Presentation", a: "<b>Cephalic, head 3/5 palpable.</b>", k: "key", why: "Breech = caesarean, not induction.", sec: "presentation" },
        { t: "Vaginal exam — Bishop score", a: "<b>Bishop 4: closed, firm, posterior.</b>", k: "key", why: "≤ 6 needs ripening.", sec: "presentation" },
        { t: "BP, urine", a: "Normal.", k: "ok", why: "Other indications.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CTG", tier: 2, tat: 30, a: "Reactive.", k: "key", why: "Surveillance from 41 weeks.", sec: "manage" },
        { t: "Liquor on ultrasound", tier: 2, tat: 20, a: "Normal.", k: "ok", why: "Oligohydramnios is a risk of waiting.", sec: "manage" }
      ] },
      { type: "choose", tag: "Decide", q: "41+2, accurate dates, cephalic, no scar, Bishop 4.", sec: "manage",
        teach: "From 41+0 weeks offer induction (recommended after 42 weeks, no later than 42+6). Contraindications: classical uterine incision, placenta/vasa praevia, transverse lie, cord presentation, active genital herpes; breech → caesarean.",
        options: [
          { t: "Offer induction of labour now (late-term, no contraindication)", ok: true, why: "Risks of continuing rise beyond 41 weeks.", ref: "Merck; NICE" },
          { t: "Wait until 44 weeks", ok: false, harm: 25, why: "Induction is recommended no later than 42+6." },
          { t: "Caesarean section for post-dates", ok: false, harm: 15, why: "No indication for caesarean; induce." },
          { t: "Amniotomy now", ok: false, harm: 15, why: "Bishop 4 — ripen the cervix first." }
        ] },
      { type: "choose", tag: "Ripen", q: "Bishop 4. Method and dose?", sec: "drugs", heal: 15,
        teach: "Bishop ≤ 6: misoprostol 25 µg orally (NICE low-dose oral; NEML 25 µg tablet), repeated every 2 hours (max about 8 doses/24 h); wait 4 hours after the last dose before oxytocin. Continuous CTG once contractions start.",
        options: [
          { t: "Misoprostol 25 µg orally every 2 hours (max ~8 in 24 h), CTG once contracting", ok: true, why: "Low-dose oral ripening per NICE.", ref: "NICE; NEML 2025" },
          { t: "Misoprostol 250 µg orally", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — the dose is 25 µg." },
          { t: "Oxytocin infusion straight away", ok: false, harm: 15, why: "Unripe cervix — ripen first." },
          { t: "Misoprostol and oxytocin together", ok: false, harm: 25, why: "Wait 4 hours after misoprostol before oxytocin." }
        ] },
      { type: "choose", tag: "Why?", q: "Why induce after 41 weeks?", sec: "patho",
        teach: "Beyond 41 weeks the placenta ages and liquor falls: risks include oligohydramnios, meconium aspiration, macrosomia and shoulder dystocia, and stillbirth.",
        options: [
          { t: "The ageing placenta and falling liquor raise the risks of meconium and stillbirth", ok: true, why: "Explains induction from 41 weeks.", ref: "Merck" },
          { t: "The baby stops growing", ok: false, why: "Many keep growing — macrosomia is a risk." },
          { t: "Labour pain is worse later", ok: false, why: "Fetal risk drives timing." },
          { t: "No real risk", ok: false, harm: 10, why: "The risk of stillbirth rises." }
        ] },
      { type: "choose", tag: "Problem", scene: "<p><b>After the third dose:</b> 6 contractions in 10 minutes; FHR decelerations.</p>", q: "Now — and what if she had had a previous caesarean?", sec: "manage",
        teach: "Tachysystole (> 5 contractions in 10 minutes) or abnormal FHR: stop oxytocin / no more prostaglandin; terbutaline 0.25 mg SC. Previous caesarean: no prostaglandins — use a balloon catheter (Foley 16–18 Fr, 30–60 mL).",
        options: [
          { t: "No more misoprostol, left lateral, terbutaline 0.25 mg SC; with a scar use a balloon, never prostaglandin", ok: true, why: "Relieves hyperstimulation; protects a scarred uterus.", ref: "Merck; NICE" },
          { t: "Give the next misoprostol dose on time", ok: false, harm: 30, pit: "ignore-tachysystole", why: "Tachysystole — stop prostaglandin." },
          { t: "Start oxytocin to finish quickly", ok: false, harm: 30, pit: "ignore-tachysystole", why: "Worsens hyperstimulation." },
          { t: "Misoprostol is fine with a caesarean scar", ok: false, harm: 30, pit: "scar-prostaglandin", why: "Prostaglandins are avoided with a uterine scar." }
        ] }
    ],
    debrief: `<ul><li><b>Date accurately;</b> sweep after 39 weeks; induce from 41+0, by 42+6.</li>
      <li><b>Bishop ≤ 6:</b> misoprostol 25 µg orally every 2 h (max ~8/24 h); 4 h gap before oxytocin.</li>
      <li><b>Previous caesarean:</b> balloon — no prostaglandins.</li>
      <li><b>&gt; 5 contractions/10 min:</b> stop; terbutaline 0.25 mg SC.</li></ul>`
  });

  /* ===================== 4. Postcoital bleeding ===================== */
  add({
    id: "pcb-never-screened", chapter: "postcoital-bleeding", chapterTitle: "Postcoital bleeding (bleeding after sex)",
    title: "Bleeding after sex at 44", teaser: "A 44-year-old farmer mentions, only as she leaves, that she bleeds after sex — for three months now. She has never had a cervical screen. The speculum is in the drawer.", specialty: "Gynaecology", hue: 340, level: 3, diff: 3, band: 3,
    badge: "Always Look at the Cervix", diagnosis: "Postcoital bleeding with a suspicious cervix",
    patient: "Woman, 44 years, never screened", setting: "District hospital OPD, Samtse",
    vitals: { BP: "124/80", Pulse: "78", Hb: "11.2 g/dL" }, start: 55, target: 145,
    objectives: [
      { t: "Examine with a speculum", stages: [3] },
      { t: "Refer urgently when suspicious; treat infection", stages: [4] },
      { t: "Manage benign causes only after cancer is excluded", stages: [6] }
    ],
    pitfalls: [
      { id: "no-speculum", t: "Treating without looking." },
      { id: "cautery-first", t: "Cautery before cancer is excluded." },
      { id: "delay-referral", t: "Delaying referral." }
    ],
    intro: "<p>A 44-year-old says, as she leaves, that she has <b>bled after sex for three months</b>. She has <b>never had cervical screening</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Other bleeding, discharge, smell", a: "<b>Some bleeding between periods; blood-stained discharge.</b>", k: "key", why: "Intermenstrual bleeding adds concern.", sec: "presentation" },
        { t: "Screening and contraception", a: "<b>Never screened; no contraception.</b>", k: "key", why: "Unscreened is a cancer risk.", sec: "presentation" },
        { t: "Pregnancy possible?", a: "Test negative.", k: "ok", why: "Pregnancy complications.", sec: "ddx" },
        { t: "Partner symptoms", a: "None known.", k: "ok", why: "STI.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Speculum", a: "<b>Friable irregular area on the cervix that bleeds on contact.</b>", k: "key", why: "About 80% of cervical cancers are visible.", sec: "presentation" },
        { t: "Bimanual", a: "Uterus normal size; no masses.", k: "ok", why: "Pelvic extent.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chlamydia/gonorrhoea swabs", tier: 2, tat: 1440, a: "Sent.", k: "key", why: "Cervicitis causes contact bleeding.", sec: "presentation" },
        { t: "HPV test", tier: 2, tat: 1440, a: "Sent.", k: "ok", why: "Bhutan screening uses HPV-DNA.", sec: "glance" },
        { t: "Pelvic ultrasound", tier: 2, tat: 30, a: "Normal endometrium.", k: "low", why: "Does not replace looking at the cervix.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Assess", q: "Friable contact-bleeding cervix, 44, never screened.", sec: "manage",
        teach: "Always do a speculum examination — about 80% of cervical cancers are visible. Suspicious cervix or abnormal screening → colposcopy; age > 40 with persistent bleeding → urgent referral within 2 weeks (NHS GGC).",
        options: [
          { t: "Suspicious cervix — urgent colposcopy referral (within 2 weeks)", ok: true, why: "Visible suspicious lesion in an unscreened woman over 40.", ref: "NHS GGC" },
          { t: "Ectropion — reassure", ok: false, harm: 30, pit: "delay-referral", why: "Ectropion is a diagnosis only after cancer is excluded." },
          { t: "Treat as infection and review in 6 months", ok: false, harm: 25, pit: "delay-referral", why: "A suspicious cervix needs urgent colposcopy." },
          { t: "Tranexamic acid without examination", ok: false, harm: 25, pit: "no-speculum", why: "Look first; most cancers are visible." }
        ] },
      { type: "choose", tag: "While waiting", q: "Swabs show chlamydia. Not pregnant.", sec: "manage", heal: 15,
        teach: "Treat infection: doxycycline 100 mg BD for 7 days for chlamydia (azithromycin 1 g single dose in pregnancy); ceftriaxone for gonorrhoea; treat the partner. Infection does not cancel the colposcopy.",
        options: [
          { t: "Doxycycline 100 mg BD for 7 days, treat partner, keep the urgent colposcopy", ok: true, why: "Treats infection without dropping the cancer pathway.", ref: "Chapter; sti-adult" },
          { t: "Doxycycline and cancel colposcopy", ok: false, harm: 25, pit: "delay-referral", why: "The lesion still needs colposcopy." },
          { t: "Doxycycline 1000 mg BD", ok: false, harm: 30, why: "A tenfold error — 100 mg BD." },
          { t: "Treat her but not her partner", ok: false, harm: 10, why: "Partner treatment prevents reinfection." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a cervix bleed after sex?", sec: "patho",
        teach: "Ectropion exposes fragile columnar epithelium (more with the pill, pregnancy, adolescence); infection and neoplasia make the surface friable.",
        options: [
          { t: "Fragile columnar cells (ectropion), infection or cancer make the surface friable", ok: true, why: "Explains looking and testing.", ref: "Chapter" },
          { t: "Always a normal finding", ok: false, harm: 10, why: "Cancer must be excluded first." },
          { t: "Low platelets", ok: false, why: "A local cervical cause is usual." },
          { t: "Hormones only", ok: false, why: "Infection and neoplasia matter." }
        ] },
      { type: "choose", tag: "Another woman", scene: "<p><b>A 22-year-old</b> on the pill: bleeding after sex; screening normal; speculum shows a smooth red ectropion; swabs negative.</p>", q: "Manage?", sec: "manage",
        teach: "Ectropion is the commonest cause (~34%): reassure; consider changing contraception; cautery or cryotherapy only after cancer is excluded. Remove polyps and send histology.",
        options: [
          { t: "Reassure; consider changing contraception; cautery only if troublesome and cancer excluded", ok: true, why: "Benign cause confirmed by exam and normal screen.", ref: "NHS GGC; Owens 2022" },
          { t: "Cautery at first visit without screening", ok: false, harm: 20, pit: "cautery-first", why: "Exclude cancer before cautery." },
          { t: "Hysterectomy", ok: false, harm: 30, why: "Grossly excessive for ectropion." },
          { t: "Urgent 2-week cancer referral", ok: false, harm: 5, why: "Normal screen and benign cervix at 22." }
        ] }
    ],
    debrief: `<ul><li><b>Always do a speculum</b> — about 80% of cervical cancers are visible.</li>
      <li><b>Suspicious cervix</b>, abnormal screen or &gt; 40 with persistent bleeding → urgent colposcopy.</li>
      <li><b>Chlamydia:</b> doxycycline 100 mg BD × 7 days; treat partner.</li>
      <li><b>Ectropion:</b> reassure; cautery only after cancer is excluded.</li></ul>`
  });

  /* ===================== 5. Hypomagnesaemia ===================== */
  add({
    id: "hypomag-ara-pema", chapter: "magnesium-adult", chapterTitle: "Hypomagnesaemia & Hypermagnesaemia — Adults",
    title: "Potassium that won't come up", teaser: "Pema drinks ara every day and came in vomiting with a tremor. After 80 mmol of potassium his level is still 2.8 and his QT is long. The missing piece is one nobody measured.", specialty: "Medicine", hue: 160, level: 3, diff: 3, band: 3,
    badge: "Magnesium First", diagnosis: "Severe hypomagnesaemia with refractory hypokalaemia",
    patient: "Man, 52 years, daily ara", setting: "District hospital medical ward, Bumthang",
    vitals: { Pulse: "104", BP: "118/72", RR: "18", SpO2: "97%" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise magnesium as the cause of refractory hypokalaemia", stages: [3] },
      { t: "Give IV magnesium safely, with potassium and thiamine", stages: [4] },
      { t: "Recognise and reverse magnesium toxicity", stages: [6] }
    ],
    pitfalls: [
      { id: "more-k-only", t: "More potassium without magnesium." },
      { id: "undiluted", t: "50% magnesium undiluted IV." },
      { id: "dose-error", t: "Magnesium dose errors." }
    ],
    intro: "<p>Pema, 52, drinks ara daily and is admitted with <b>vomiting and a tremor</b>. Potassium is <b>2.6 mmol/L</b> and stays <b>2.8 after 80 mmol</b> of KCl. Calcium is low.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Alcohol and diet", a: "<b>Ara daily; eating little.</b>", k: "key", why: "Alcohol and malnutrition cause low Mg.", sec: "overview" },
        { t: "Medicines", a: "<b>Omeprazole for 2 years; a diuretic.</b>", k: "key", why: "Long-term PPI and diuretics lower Mg.", sec: "overview" },
        { t: "Palpitations, cramps", a: "Yes.", k: "ok", why: "Arrhythmia, tetany.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Neuromuscular", a: "<b>Tremor, brisk reflexes, positive Chvostek.</b>", k: "key", why: "Neuromuscular irritability.", sec: "presentation" },
        { t: "Nutrition", a: "Thin.", k: "ok", why: "Refeeding and thiamine risk.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Serum magnesium", tier: 2, tat: 60, a: "<b>0.38 mmol/L.</b>", k: "key", why: "Severe under 0.50.", sec: "glance" },
        { t: "ECG", tier: 1, tat: 5, a: "<b>Long QT; ventricular ectopics.</b>", k: "key", why: "Torsades risk.", sec: "presentation" },
        { t: "Creatinine", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Safe to give magnesium.", sec: "manage" }
      ] },
      { type: "choose", tag: "Why low K?", q: "K 2.8 despite 80 mmol, low calcium, Mg 0.38.", sec: "patho",
        teach: "The kidney cannot hold potassium without magnesium, and parathyroid hormone release falls — so potassium and calcium will not correct until magnesium is replaced.",
        options: [
          { t: "Severe hypomagnesaemia causing refractory hypokalaemia and hypocalcaemia", ok: true, why: "Replace magnesium and potassium will follow.", ref: "Merck; chapter" },
          { t: "Needs much more potassium alone", ok: false, harm: 20, pit: "more-k-only", why: "It won't hold until magnesium is replaced." },
          { t: "Lab error — repeat tomorrow", ok: false, harm: 20, why: "Long QT and ectopics need treatment now." },
          { t: "Hyperaldosteronism", ok: false, why: "Low magnesium explains the whole picture." }
        ] },
      { type: "choose", tag: "Treat", q: "Long QT, ectopics. Magnesium order?", sec: "manage", heal: 20,
        teach: "Magnesium sulfate 2 g IV over 10 minutes on a monitor (2 g = 4 mL of 50%, diluted to 20 mL or in 100 mL), then 1 g/hour for 8 hours; continue potassium; thiamine before glucose; recheck Mg next morning. Never give 50% undiluted IV.",
        options: [
          { t: "MgSO₄ 2 g (4 mL of 50%, diluted) IV over 10 min on a monitor, then 1 g/h for 8 h; continue K; thiamine", ok: true, why: "Corrects Mg so K and Ca can correct.", ref: "Merck; chapter" },
          { t: "MgSO₄ 20 g IV bolus", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 2 g then 1 g/h." },
          { t: "4 mL of 50% MgSO₄ undiluted IV push", ok: false, harm: 25, pit: "undiluted", why: "Never give 50% undiluted IV — dilute to 20% or more." },
          { t: "Glucose drip first, thiamine later", ok: false, harm: 20, why: "Thiamine before glucose in alcohol use." }
        ] },
      { type: "choose", tag: "Prevent", q: "K is normal by the next day. Discharge plan?", sec: "manage",
        teach: "Treat the cause: stop or reduce PPI, review diuretics, address alcohol (with thiamine); recheck magnesium until normal.",
        options: [
          { t: "Review PPI and diuretic, alcohol support, thiamine, recheck Mg", ok: true, why: "This removes the causes of low magnesium.", ref: "Chapter" },
          { t: "Continue PPI and diuretic unchanged", ok: false, harm: 15, why: "PPIs and diuretics both lower magnesium." },
          { t: "No follow-up", ok: false, harm: 15, why: "Recheck magnesium until it is normal." },
          { t: "Daily IV magnesium at home", ok: false, harm: 15, why: "Fix the cause; oral if needed." }
        ] },
      { type: "choose", tag: "The other end", scene: "<p><b>Labour room</b>: a woman on the eclampsia MgSO₄ regimen has absent knee reflexes, RR 10/min, urine 60 mL in 4 hours.</p>", q: "Now?", sec: "manage",
        teach: "Withhold MgSO₄ if reflexes absent, RR < 12/min or urine < 100 mL in 4 h (Bhutan STG). Breathing depressed → 10% calcium gluconate 10–20 mL IV slowly; support breathing.",
        options: [
          { t: "Stop magnesium; 10% calcium gluconate 10 mL IV slowly; support breathing", ok: true, why: "Calcium reverses magnesium toxicity for a while.", ref: "Bhutan STG; Merck" },
          { t: "Give the next 5 g IM dose on time", ok: false, harm: 35, why: "These are signs of toxicity — withhold." },
          { t: "Calcium gluconate 100 mL", ok: false, harm: 25, why: "A tenfold error — 10–20 mL." },
          { t: "Furosemide alone and observe", ok: false, harm: 20, why: "Breathing is depressed — calcium now." }
        ] }
    ],
    debrief: `<ul><li><b>Low Mg</b> under 0.70; severe under 0.50 — alcohol, PPI, diuretics, diarrhoea.</li>
      <li><b>K and Ca won't correct</b> until Mg is replaced.</li>
      <li><b>2 g IV over 10 min</b> (4 mL of 50%, diluted), then 1 g/h; never 50% undiluted IV.</li>
      <li><b>Toxicity:</b> no reflexes, RR &lt; 12, urine &lt; 100 mL/4 h → stop; calcium gluconate 10–20 mL.</li></ul>`
  });
})();
