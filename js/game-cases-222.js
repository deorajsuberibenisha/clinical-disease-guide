/* Clinical Quest cases, set 222 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — high-stakes pregnancy.
   Molar pregnancy, stillbirth with abruption, neonatal withdrawal, obesity in pregnancy, prescribing for a pregnant woman on valproate and enalapril.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks EXPERT OPINION or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Molar pregnancy ===================== */
  add({
    id: "mole-12wk-fundus-18-bp150", chapter: "gestational-trophoblastic", chapterTitle: "Molar Pregnancy and Gestational Trophoblastic Neoplasia",
    title: "Twelve weeks, the size of eighteen", teaser: "A 19-year-old at 12 weeks has dark bleeding and constant vomiting. Her fundus is at 18 weeks, BP 150/98, and there's no fetal heart. The scan shows a cystic mass. Resuscitate, evacuate — and follow the hCG.", specialty: "Obstetrics & gynaecology", hue: 320, level: 3, diff: 5, band: 6,
    badge: "Follow the hCG", diagnosis: "Complete molar pregnancy",
    patient: "Woman, 19, G1", setting: "District hospital emergency, Trashigang",
    vitals: { HR: "118", BP: "150/98", RR: "22", Hb: "8.4 g/dL" }, start: 50, target: 65,
    decay: { grace: 65, every: 4, drop: 3, why: "Bleeding from a mole can become massive." },
    objectives: [
      { t: "Recognise a mole", stages: [3] },
      { t: "Stabilise and evacuate", stages: [4, 5] },
      { t: "Follow-up and GTN", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "no-follow", t: "Inadequate hCG follow-up." },
      { id: "no-resus", t: "Transferring an unstable patient unresuscitated." }
    ],
    intro: "<p>A 19-year-old at <b>12 weeks by dates</b> has <b>dark bleeding</b> and <b>constant vomiting</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding, tissue, vomiting", a: "<b>Dark bleeding for a week; passed grape-like tissue; vomiting all day.</b>", k: "key", min: 1, why: "Grape-like tissue, hyperemesis and bleeding suggest a mole.", sec: "glance" },
        { t: "Tremor, palpitations", a: "Shaky and sweaty.", k: "ok", min: 1, why: "Very high hCG can cause hyperthyroidism.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Uterus, fetal heart", a: "<b>Fundus at 18 weeks; no fetal heart.</b>", k: "key", min: 1, why: "Uterus large for dates with no fetal heart.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound, serum beta-hCG", tier: 2, tat: 60, a: "<b>Cystic intrauterine mass, no fetus; bilateral ovarian cysts; hCG very high.</b>", k: "key", why: "Ultrasound and hCG confirm.", sec: "invest" },
        { t: "CBC, group and cross-match, LFT, RFT, CXR", tier: 2, tat: 60, a: "Hb 8.4; Rh-negative; CXR clear.", k: "ok", why: "Baseline and CXR for GTN.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Suspect: amenorrhoea + bleeding, severe vomiting, uterus larger than dates, no fetal heart, grape-like tissue, early pre-eclampsia. Complete mole: no fetus; 15–20% need GTN treatment.",
        options: [
          { t: "Complete molar pregnancy (with early pre-eclampsia and theca lutein cysts)", ok: true, why: "Large uterus, no fetus, cystic mass, very high hCG, BP 150/98 before 20 weeks.", ref: "GTD chapter [1][2]" },
          { t: "Twin pregnancy", ok: false, harm: 15, why: "Ultrasound shows no fetuses." },
          { t: "Hyperemesis gravidarum", ok: false, harm: 15, why: "The ultrasound is abnormal, not normal." },
          { t: "Incomplete miscarriage", ok: false, harm: 15, why: "Uterus is large and hCG very high." }
        ] },
      { type: "choose", tag: "Stabilise", q: "HR 118, Hb 8.4. Before transfer?", sec: "manage",
        teach: "Resuscitate if shocked; IV access, cross-match; refer to higher centre for suction evacuation (STG §1.4).",
        options: [
          { t: "Two IV lines, fluids, cross-match and transfuse as needed; then refer for suction evacuation", ok: true, why: "Resuscitate before transfer.", ref: "GTD chapter [1] (STG §1.4)" },
          { t: "Send by taxi to Thimphu now", ok: false, harm: 30, pit: "no-resus", why: "Resuscitate first, then transfer." },
          { t: "Misoprostol at home and review", ok: false, harm: 25, why: "Suction evacuation at a higher centre." },
          { t: "Wait for bleeding to settle", ok: false, harm: 25, pit: "no-resus", why: "She is tachycardic and anaemic." }
        ] },
      { type: "choose", tag: "Evacuate", multi: true, q: "At evacuation — select all.", sec: "manage",
        teach: "Suction curettage (hysterectomy if childbearing complete, especially > 40); anti-D if Rh-negative; histology; CXR.",
        options: [
          { t: "Suction evacuation", ok: true, why: "Standard treatment for a mole.", ref: "GTD chapter [1][2]" },
          { t: "Anti-D (she is Rh-negative)", ok: true, why: "Anti-D after a mole if Rh-negative." },
          { t: "Send tissue for histology", ok: true, why: "Histology confirms the type." },
          { t: "Hysterectomy for this 19-year-old", ok: false, harm: 25, why: "Hysterectomy only if childbearing is complete." }
        ] },
      { type: "choose", tag: "Follow", q: "Follow-up plan?", sec: "manage",
        teach: "Weekly hCG until 3 consecutive normal, then monthly (3 months complete; 1 month partial). Reliable contraception throughout.",
        options: [
          { t: "Weekly hCG until 3 normal, then monthly for 3 months; contraception throughout", ok: true, why: "Detects persistent disease early.", ref: "GTD chapter [1] (STG)" },
          { t: "One hCG at 6 weeks", ok: false, harm: 25, pit: "no-follow", why: "Weekly hCG until 3 normal." },
          { t: "Try for pregnancy straight away", ok: false, harm: 25, why: "Pregnancy confuses hCG follow-up." },
          { t: "No follow-up after evacuation", ok: false, harm: 30, pit: "no-follow", why: "15–20% of complete moles need GTN treatment." }
        ] },
      { type: "choose", tag: "GTN", scene: "<p>At 8 weeks her <b>hCG has plateaued</b> for 3 weeks.</p>", q: "Next?", sec: "manage",
        teach: "Not normal within 10 weeks, plateau or rise → persistent disease/GTN: CT staging and chemotherapy. Low-risk (WHO ≤ 6): single-agent methotrexate or actinomycin D at the national referral hospital.",
        options: [
          { t: "Persistent GTN: refer for staging and chemotherapy (methotrexate if low-risk)", ok: true, why: "A plateau in hCG means persistent GTN.", ref: "GTD chapter [2]; Bhutan note" },
          { t: "Repeat evacuation and stop follow-up", ok: false, harm: 25, pit: "no-follow", why: "Plateau needs staging and chemotherapy." },
          { t: "Reassure — it will fall", ok: false, harm: 30, pit: "no-follow", why: "A plateau is persistent disease." },
          { t: "Start methotrexate yourself without staging", ok: false, harm: 20, why: "Stage first; specialist treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Bleeding + hyperemesis + large uterus + no fetal heart + very high hCG</b> → mole.</li>
      <li><b>Resuscitate,</b> then suction evacuation at a higher centre; anti-D if Rh-negative.</li>
      <li><b>hCG weekly until 3 normal,</b> then monthly; contraception.</li>
      <li><b>Plateau/rise</b> → GTN: stage, methotrexate if low risk.</li></ul>`
  });

  /* ===================== 2. Stillbirth with abruption ===================== */
  add({
    id: "iufd-36wk-pain-bleeding-abruption", chapter: "stillbirth", chapterTitle: "Stillbirth (fetal death in the womb)",
    title: "No movements, then pain", teaser: "A 30-year-old at 36 weeks felt no movements since yesterday; now she has constant pain and bleeding, and the uterus is hard. The scan confirms the baby has died. The mother is now the patient.", specialty: "Obstetrics & gynaecology", hue: 340, level: 3, diff: 5, band: 6,
    badge: "Now Save the Mother", diagnosis: "Intrauterine fetal death with placental abruption",
    patient: "Woman, 30, G3P2", setting: "Regional hospital labour room, Mongar",
    vitals: { HR: "112", BP: "100/64", RR: "22", T: "36.9 °C" }, start: 50, target: 65,
    decay: { grace: 65, every: 4, drop: 4, why: "Abruption can cause DIC and haemorrhage quickly." },
    objectives: [
      { t: "Recognise the danger", stages: [3] },
      { t: "Clotting and delivery", stages: [4, 5] },
      { t: "Cause, grief and the next pregnancy", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "no-clot", t: "Not checking clotting." },
      { id: "cold-care", t: "Ignoring grief and rites." }
    ],
    intro: "<p>A 30-year-old at <b>36 weeks</b> has felt <b>no movements since yesterday</b>; now <b>constant pain and bleeding</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, bleeding, BP history", a: "<b>Sudden constant pain; dark bleeding; BP was high at last visit.</b>", k: "key", min: 1, why: "Pain, bleeding, tense uterus = abruption.", sec: "ddx" },
        { t: "Previous caesarean", a: "Two vaginal births.", k: "ok", min: 1, why: "Previous caesarean changes induction dosing and rupture risk.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Uterus, fetal heart", a: "<b>Woody-hard tender uterus; no fetal heart.</b>", k: "key", min: 1, why: "Abruption with fetal death.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound, FBC, clotting, fibrinogen, cross-match", tier: 2, tat: 60, a: "<b>No fetal heart; platelets 88; fibrinogen low; urine protein 2+.</b>", k: "key", why: "Abruption causes DIC; check clotting.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Recognise", q: "Main danger now?", sec: "scenarios",
        teach: "IUFD 36 weeks, pain and bleeding: abruption — clotting, deliver. Abruption, sepsis, pre-eclampsia/HELLP and uterine rupture are urgent situations.",
        options: [
          { t: "Abruption with early DIC and pre-eclampsia — the mother is at risk", ok: true, why: "Pain, bleeding, hard uterus, low platelets and fibrinogen.", ref: "Stillbirth chapter (Merck; EXPERT OPINION)" },
          { t: "Uncomplicated stillbirth — induce next week", ok: false, harm: 30, pit: "no-clot", why: "Abruption needs urgent delivery." },
          { t: "Normal labour", ok: false, harm: 25, why: "Constant pain and bleeding are abruption." },
          { t: "Send home to wait for labour", ok: false, harm: 35, why: "DIC risk is high with abruption." }
        ] },
      { type: "choose", tag: "Clotting", q: "Platelets 88, fibrinogen low, bleeding.", sec: "manage",
        teach: "Correct DIC with blood products.",
        options: [
          { t: "Correct DIC with blood products while preparing delivery; large-bore access", ok: true, why: "Blood products replace consumed factors.", ref: "Stillbirth chapter (Merck)" },
          { t: "Heparin for DIC", ok: false, harm: 30, why: "Replace factors; she is bleeding." },
          { t: "Ignore clotting", ok: false, harm: 30, pit: "no-clot", why: "Untreated DIC causes haemorrhage." },
          { t: "Aspirin", ok: false, harm: 30, why: "She is bleeding; aspirin worsens it." }
        ] },
      { type: "choose", tag: "Deliver", q: "How to deliver?", sec: "manage",
        teach: "Delivery: misoprostol induction (doses by gestation); oxytocin later; previous caesarean → low-dose misoprostol and senior. Abruption: deliver.",
        options: [
          { t: "Expedite vaginal delivery (induction/augmentation) with blood products and senior presence", ok: true, why: "Vaginal delivery is preferred for a dead fetus if mother stable.", ref: "Stillbirth chapter (Merck)" },
          { t: "Wait 2 weeks for spontaneous labour", ok: false, harm: 30, why: "Abruption with DIC needs delivery now." },
          { t: "High-dose misoprostol regardless of history", ok: false, harm: 15, why: "Dose by gestation and history." },
          { t: "Caesarean for every stillbirth", ok: false, harm: 15, why: "Vaginal delivery is usual unless indicated." }
        ] },
      { type: "choose", tag: "Afterwards", multi: true, q: "After delivery — select all.", sec: "manage",
        teach: "Baby and placenta examination, autopsy, karyotype (with consent) for cause; anti-D if Rh-negative; lactation suppression; grief support; allow time and rites; perinatal death review.",
        options: [
          { t: "Offer examination of baby and placenta, autopsy, karyotype", ok: true, why: "These tests seek the cause of death.", ref: "Stillbirth chapter (Merck)" },
          { t: "Anti-D if Rh-negative", ok: true, why: "Anti-D prevents Rh sensitisation." },
          { t: "Time with the baby and space for family rites", ok: true, why: "Families may wish to perform rites." },
          { t: "Take the baby away quickly to spare her", ok: false, harm: 20, pit: "cold-care", why: "Allow time with the baby." }
        ] },
      { type: "choose", tag: "Next time", q: "She asks about her next pregnancy.", sec: "populations",
        teach: "Higher risk of recurrence — early booking, aspirin if placental cause, growth scans, delivery planning.",
        options: [
          { t: "Early booking, aspirin if placental cause, growth scans, planned delivery", ok: true, why: "This plan reduces recurrence risk.", ref: "Stillbirth chapter (Merck; EXPERT OPINION)" },
          { t: "No extra care needed", ok: false, harm: 20, why: "Recurrence risk is higher." },
          { t: "Never get pregnant again", ok: false, harm: 20, pit: "cold-care", why: "Plan the next pregnancy carefully instead." },
          { t: "Blame her for not coming sooner", ok: false, harm: 25, pit: "cold-care", why: "Grief support, not blame." }
        ] }
    ],
    debrief: `<ul><li><b>IUFD + pain + bleeding + hard uterus</b> → abruption; check clotting.</li>
      <li><b>Correct DIC</b> with blood products; deliver.</li>
      <li><b>Cause:</b> baby/placenta, autopsy, karyotype; anti-D; lactation suppression.</li>
      <li><b>Time and rites;</b> next pregnancy: early booking, aspirin if placental cause.</li></ul>`
  });

  /* ===================== 3. Neonatal withdrawal ===================== */
  add({
    id: "nas-tramadol-mother-jittery-day2", chapter: "neonatal-abstinence-syndrome", chapterTitle: "Neonatal withdrawal (neonatal abstinence syndrome)",
    title: "Jittery on day two", teaser: "A 3 kg baby is jittery, sneezing and crying high-pitched on day 2. His mother admits taking tramadol and codeine cough syrup through pregnancy. Mother and baby together first — morphine only if that fails.", specialty: "Neonatology", hue: 60, level: 3, diff: 5, band: 6,
    badge: "Eat, Sleep, Console", diagnosis: "Neonatal opioid withdrawal",
    patient: "Baby boy, day 2, 3 kg", setting: "Postnatal ward, JDWNRH",
    vitals: { HR: "168", RR: "62", T: "37.6 °C", Glucose: "3.8 mmol/L" }, start: 55, target: 20,
    decay: { grace: 20, every: 5, drop: 3, why: "Unsettled withdrawal leads to poor feeding and weight loss." },
    objectives: [
      { t: "Recognise withdrawal", stages: [3] },
      { t: "Non-drug care first", stages: [4] },
      { t: "Medicines and red flags", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "separate", t: "Separating mother and baby." },
      { id: "morph-dose", t: "Morphine dose error." }
    ],
    intro: "<p>A 3 kg baby on <b>day 2</b> is <b>jittery, sneezing and has a high-pitched cry</b>.</p>",
    stages: [
      { type: "history", q: "Ask the mother (non-judgementally).", hint: "Each step takes about 1 minute.", items: [
        { t: "Drugs in pregnancy", a: "<b>Tramadol and codeine cough syrup daily; no benzodiazepines.</b>", k: "key", min: 1, why: "Short-acting opioids: withdrawal at 24–48 h.", sec: "glance" },
        { t: "Feeding, sleeping", a: "Feeds poorly; sleeps less than an hour.", k: "ok", min: 1, why: "Eat, Sleep, Console assessment.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tone, tremor, autonomic", a: "<b>Tremor, hypertonia, sneezing, yawning, sweating.</b>", k: "key", min: 1, why: "CNS and autonomic signs of withdrawal.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, calcium", tier: 1, tat: 15, a: "<b>Normal.</b>", k: "key", why: "Exclude hypoglycaemia and hypocalcaemia.", sec: "ddx" },
        { t: "Maternal hepatitis B/C, HIV", tier: 2, tat: 1440, a: "Pending.", k: "ok", why: "Screen the mother.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Assessment?", sec: "glance",
        teach: "Score withdrawal from 2–3 hours of age with Finnegan or Eat, Sleep, Console. Mother on tramadol, baby jittery day 2: ESC, non-drug care.",
        options: [
          { t: "Neonatal opioid withdrawal — assess with Eat, Sleep, Console", ok: true, why: "Opioid exposure, day-2 onset, CNS and autonomic signs.", ref: "NAS chapter (protocols)" },
          { t: "Neonatal sepsis only", ok: false, harm: 15, why: "Exclude sepsis, but this fits withdrawal." },
          { t: "Normal newborn", ok: false, harm: 20, why: "Tremor, hypertonia, poor sleep are abnormal." },
          { t: "Hypoglycaemia", ok: false, harm: 15, why: "Glucose is normal on testing." }
        ] },
      { type: "choose", tag: "First", multi: true, q: "Non-drug care — select all.", sec: "manage",
        teach: "Rooming-in, skin-to-skin, swaddling, quiet room; breastfeeding when mother is stable.",
        options: [
          { t: "Rooming-in with mother", ok: true, why: "Mother and baby together.", ref: "NAS chapter (reviews; NSW)" },
          { t: "Skin-to-skin and swaddling", ok: true, why: "Skin-to-skin and swaddling soothe withdrawal." },
          { t: "Quiet, low-stimulation room", ok: true, why: "Low stimulation reduces symptoms." },
          { t: "Move baby to a bright busy nursery away from mother", ok: false, harm: 25, pit: "separate", why: "Separation worsens withdrawal." }
        ] },
      { type: "choose", tag: "Morphine", q: "Despite good care he cannot feed or sleep. 3 kg.", sec: "manage",
        teach: "Cannot feed or sleep despite care: morphine. Oral morphine 0.05–0.1 mg/kg 3–4-hourly, wean. 3 kg → 0.15–0.3 mg.",
        options: [
          { t: "Oral morphine 0.15–0.3 mg (0.05–0.1 mg/kg) every 3–4 h, then wean", ok: true, why: "3 × 0.05–0.1 = 0.15–0.3 mg.", ref: "NAS chapter (protocol)" },
          { t: "Oral morphine 1.5–3 mg", ok: false, harm: 40, pit: "morph-dose", why: "Tenfold error: 0.15–0.3 mg." },
          { t: "Stop breastfeeding", ok: false, harm: 20, why: "Breastfeeding helps when mother is stable." },
          { t: "Diazepam", ok: false, harm: 25, why: "Morphine for opioid withdrawal." }
        ] },
      { type: "choose", tag: "Seizure", q: "Day 3: a seizure.", sec: "scenarios",
        teach: "Seizure day 3: exclude glucose, calcium, sepsis (and intracranial bleed).",
        options: [
          { t: "Check glucose and calcium, infection screen, cranial ultrasound", ok: true, why: "Exclude other causes before blaming withdrawal.", ref: "NAS chapter (EXPERT OPINION)" },
          { t: "Increase morphine only", ok: false, harm: 25, why: "Exclude glucose, calcium, sepsis first." },
          { t: "Assume withdrawal, no tests", ok: false, harm: 25, why: "Neonatal seizures need a full work-up." },
          { t: "Discharge", ok: false, harm: 35, why: "A neonatal seizure is an emergency." }
        ] },
      { type: "choose", tag: "Benzo", scene: "<p>Another mother took <b>nitrazepam ('N10')</b> daily; her baby's signs started on <b>day 5</b>.</p>", q: "Drug if needed?", sec: "drugs",
        teach: "Benzodiazepine withdrawal may be delayed; phenobarbital for non-opioid withdrawal/seizures.",
        options: [
          { t: "Phenobarbital for non-opioid (benzodiazepine) withdrawal if needed", ok: true, why: "Phenobarbital suits benzodiazepine withdrawal.", ref: "NAS chapter (EXPERT OPINION)" },
          { t: "Morphine", ok: false, harm: 20, why: "Morphine is for opioid withdrawal." },
          { t: "Naloxone", ok: false, harm: 30, why: "Naloxone precipitates withdrawal and is not indicated." },
          { t: "Nothing — benzodiazepines don't cause withdrawal", ok: false, harm: 20, why: "Benzodiazepines do cause withdrawal, often delayed." }
        ] }
    ],
    debrief: `<ul><li><b>Opioid exposure + day-2 tremor, cry, sneezing</b> → withdrawal; ESC/Finnegan.</li>
      <li><b>Mother and baby together:</b> rooming-in, skin-to-skin, swaddling, breastfeeding.</li>
      <li><b>Morphine 0.05–0.1 mg/kg</b> 3–4-hourly (3 kg = 0.15–0.3 mg) only if care fails.</li>
      <li><b>Seizure:</b> glucose, calcium, sepsis; benzodiazepine → phenobarbital.</li></ul>`
  });

  /* ===================== 4. Obesity in pregnancy ===================== */
  add({
    id: "obesity-preg-bmi41-booking", chapter: "obesity-pregnancy", chapterTitle: "Obesity in pregnancy",
    title: "Booking at BMI 41", teaser: "A 32-year-old books at 8 weeks with BMI 41. Her last pregnancy had pre-eclampsia. She's taking 0.4 mg folic acid. Plan this pregnancy as a consultant — doses, screening, clots, labour.", specialty: "Obstetrics & gynaecology", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Plan From Booking", diagnosis: "Pregnancy with class III obesity and previous pre-eclampsia",
    patient: "Woman, 32, BMI 41", setting: "Antenatal clinic, JDWNRH",
    vitals: { BP: "128/82 (large cuff)", HR: "84", Weight: "108 kg", BMI: "41" }, start: 60, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Missed early steps (folic acid, aspirin from 12 weeks) cannot be recovered later." },
    objectives: [
      { t: "Booking essentials", stages: [3] },
      { t: "Prevent complications", stages: [4, 5] },
      { t: "Plan labour", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "low-folic", t: "Standard-dose folic acid." },
      { id: "no-plan", t: "No consultant or labour plan." }
    ],
    intro: "<p>A 32-year-old books at <b>8 weeks</b> with <b>BMI 41</b>; her last pregnancy had <b>pre-eclampsia</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Previous pregnancies, supplements", a: "<b>Pre-eclampsia last time; takes folic acid 0.4 mg.</b>", k: "key", min: 1, why: "Previous pre-eclampsia is an aspirin indication; obesity needs 5 mg folic acid.", sec: "glance" },
        { t: "Snoring, daytime sleepiness", a: "Loud snoring.", k: "ok", min: 1, why: "Screen for OSA.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Weight, height, BP with large cuff", a: "<b>108 kg; BMI 41; BP 128/82 with a large cuff.</b>", k: "key", min: 1, why: "Accurate measurements and a correct cuff.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Early glucose/OGTT", tier: 2, tat: 120, a: "<b>Normal now; repeat at 24–28 weeks.</b>", k: "key", why: "Screen early and at 24–28 weeks.", sec: "invest" }
      ] },
      { type: "choose", tag: "Supplements", q: "Supplements?", sec: "manage",
        teach: "Folic acid 5 mg and vitamin D (cholecalciferol) daily (RCOG).",
        options: [
          { t: "Folic acid 5 mg daily plus vitamin D", ok: true, why: "Obesity raises neural tube risk; 5 mg dose.", ref: "Obesity in pregnancy chapter [1] (RCOG)" },
          { t: "Continue folic acid 0.4 mg", ok: false, harm: 20, pit: "low-folic", why: "Obesity needs folic acid 5 mg." },
          { t: "Folic acid 50 mg", ok: false, harm: 30, why: "Tenfold error: the dose is 5 mg." },
          { t: "No supplements", ok: false, harm: 20, pit: "low-folic", why: "Folic acid 5 mg and vitamin D." }
        ] },
      { type: "choose", tag: "Aspirin", q: "Pre-eclampsia prevention?", sec: "manage",
        teach: "Aspirin 150 mg nightly 12–36 weeks if additional risks (FIGO; dose expert).",
        options: [
          { t: "Aspirin 150 mg nightly from 12 to 36 weeks", ok: true, why: "Obesity plus previous pre-eclampsia.", ref: "Obesity in pregnancy chapter [2] (FIGO)" },
          { t: "Aspirin 1500 mg", ok: false, harm: 35, why: "Tenfold error: the dose is 150 mg." },
          { t: "Start aspirin at 36 weeks", ok: false, harm: 20, why: "Aspirin runs from 12 to 36 weeks." },
          { t: "No aspirin", ok: false, harm: 20, why: "She has additional pre-eclampsia risk." }
        ] },
      { type: "choose", tag: "Monitor", multi: true, q: "Through pregnancy — select all.", sec: "invest",
        teach: "OGTT early and at 24–28 weeks; growth scans (fundal height unreliable); VTE assessment; BMI ≥ 40 → consultant care.",
        options: [
          { t: "OGTT again at 24–28 weeks", ok: true, why: "Repeat OGTT screens for GDM.", ref: "Obesity in pregnancy chapter (FIGO)" },
          { t: "Growth scans (fundal height unreliable)", ok: true, why: "Clinical measurement is unreliable." },
          { t: "VTE risk assessment", ok: true, why: "Obesity raises the risk of VTE." },
          { t: "Consultant-led care", ok: true, why: "BMI ≥ 40 needs consultant care." }
        ] },
      { type: "choose", tag: "Labour", q: "Labour plan?", sec: "manage",
        teach: "Labour: early IV access, anaesthetic plan, active third stage (PPH risk).",
        options: [
          { t: "Anaesthetic review antenatally, early IV access in labour, active third stage", ok: true, why: "Obesity raises anaesthetic and PPH risk.", ref: "Obesity in pregnancy chapter (EXPERT OPINION)" },
          { t: "No special plan", ok: false, harm: 20, pit: "no-plan", why: "Plan anaesthesia and PPH prevention." },
          { t: "Home birth", ok: false, harm: 25, pit: "no-plan", why: "Needs facility resources." },
          { t: "Physiological third stage", ok: false, harm: 15, why: "Use an active third stage for PPH risk." }
        ] },
      { type: "choose", tag: "Postpartum", q: "After delivery?", sec: "populations",
        teach: "Postpartum: breastfeeding support, wound care after caesarean, weight management, diabetes test after GDM; VTE prophylaxis per risk.",
        options: [
          { t: "Breastfeeding support, VTE prophylaxis per risk, wound care, weight management", ok: true, why: "Postpartum risks continue.", ref: "Obesity in pregnancy chapter" },
          { t: "Discharge without plan", ok: false, harm: 20, pit: "no-plan", why: "Postpartum risks need a care plan." },
          { t: "Strict diet while breastfeeding", ok: false, harm: 15, why: "Support breastfeeding and gradual weight management." },
          { t: "Stop all follow-up", ok: false, harm: 20, why: "Follow up weight and VTE risk." }
        ] }
    ],
    debrief: `<ul><li><b>Folic acid 5 mg + vitamin D</b> from booking.</li>
      <li><b>Aspirin 150 mg nightly 12–36 weeks</b> with additional risk.</li>
      <li><b>OGTT early and 24–28 weeks;</b> growth scans; VTE assessment; BMI ≥ 40 consultant care.</li>
      <li><b>Labour:</b> anaesthetic plan, early IV access, active third stage.</li></ul>`
  });

  /* ===================== 5. Prescribing in pregnancy ===================== */
  add({
    id: "valproate-enalapril-7wk-pregnant", chapter: "prescribing-pregnancy", chapterTitle: "Prescribing in pregnancy and breastfeeding",
    title: "Seven weeks on valproate and enalapril", teaser: "A 28-year-old with epilepsy on valproate and hypertension on enalapril discovers she is 7 weeks pregnant. She wants to stop everything today. Balance the illness against the drug — and never stop valproate abruptly.", specialty: "Obstetric medicine", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Never Stop Abruptly", diagnosis: "Medication review in early pregnancy",
    patient: "Woman, 28, 7 weeks pregnant", setting: "Medical OPD, JDWNRH",
    vitals: { BP: "138/88", HR: "78", T: "36.6 °C", RR: "14" }, start: 60, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Organogenesis continues through week 8." },
    objectives: [
      { t: "Understand timing", stages: [3] },
      { t: "Switch safely", stages: [4, 5] },
      { t: "Common prescribing calls", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "abrupt", t: "Stopping valproate abruptly." },
      { id: "keep-acei", t: "Continuing an ACE inhibitor." }
    ],
    intro: "<p>A 28-year-old on <b>valproate</b> for epilepsy and <b>enalapril</b> for hypertension is <b>7 weeks pregnant</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Seizure control", a: "<b>Seizure-free 2 years on valproate.</b>", k: "key", min: 1, why: "Seizure risk must be balanced against drug risk.", sec: "glance" },
        { t: "Folic acid", a: "None.", k: "ok", min: 1, why: "Women on antiseizure drugs need 5 mg.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP", a: "<b>138/88.</b>", k: "key", min: 1, why: "Hypertension needs a pregnancy-safe drug.", sec: "manage" }
      ] },
      { type: "tests", q: "Confirm.", items: [
        { t: "Ultrasound dating", tier: 2, tat: 60, a: "<b>Viable 7-week pregnancy.</b>", k: "key", why: "Dating guides counselling.", sec: "patho" }
      ] },
      { type: "choose", tag: "Timing", q: "What does 7 weeks mean?", sec: "patho",
        teach: "0–2 weeks after conception: all-or-nothing; 3–8 weeks: organogenesis — structural defects. Valproate: highest AED risk (neural tube, cognitive). ACE inhibitors affect fetal kidneys.",
        options: [
          { t: "She is in organogenesis; review drugs now — but stopping valproate abruptly risks seizures", ok: true, why: "Balance fetal risk and maternal seizure risk.", ref: "Prescribing chapter (CMAJ; review)" },
          { t: "All-or-nothing period — no action", ok: false, harm: 20, why: "7 weeks is organogenesis." },
          { t: "Terminate automatically", ok: false, harm: 25, why: "Needless termination is a real harm; counsel." },
          { t: "Too late to change anything", ok: false, harm: 20, why: "Review the drugs now, in organogenesis." }
        ] },
      { type: "choose", tag: "Valproate", q: "Valproate plan?", sec: "drugs",
        teach: "Valproate: specialist review; never stop abruptly. Lamotrigine/levetiracetam preferred over valproate (specialist). Folic acid 5 mg on antiseizure drugs.",
        options: [
          { t: "Urgent neurology review to plan a switch; do not stop abruptly; start folic acid 5 mg", ok: true, why: "Abrupt stopping risks seizures harmful to mother and fetus.", ref: "Prescribing chapter; Bhutan note (EXPERT OPINION)" },
          { t: "Stop valproate today", ok: false, harm: 35, pit: "abrupt", why: "Never stop valproate abruptly." },
          { t: "Increase valproate", ok: false, harm: 25, why: "Specialist review to switch." },
          { t: "Folic acid 0.4 mg only", ok: false, harm: 15, why: "5 mg on antiseizure drugs." }
        ] },
      { type: "choose", tag: "BP", q: "Enalapril?", sec: "drugs",
        teach: "Enalapril/losartan → switch to labetalol or nifedipine (or methyldopa).",
        options: [
          { t: "Stop enalapril; switch to labetalol or nifedipine", ok: true, why: "ACE inhibitors harm fetal kidneys.", ref: "Prescribing chapter" },
          { t: "Continue enalapril", ok: false, harm: 30, pit: "keep-acei", why: "Switch to labetalol or nifedipine." },
          { t: "Switch to losartan", ok: false, harm: 30, pit: "keep-acei", why: "ARBs are also avoided in pregnancy." },
          { t: "Stop all BP treatment", ok: false, harm: 20, why: "Treat hypertension with a safe drug." }
        ] },
      { type: "choose", tag: "UTI", scene: "<p>Another woman at <b>14 weeks</b> has a <b>UTI</b>.</p>", q: "Antibiotic?", sec: "manage",
        teach: "Infection: amoxicillin, cefalexin, nitrofurantoin (not near term). Treat the illness.",
        options: [
          { t: "Nitrofurantoin, amoxicillin or cefalexin per sensitivity", ok: true, why: "Long safety records in pregnancy.", ref: "Prescribing chapter (EXPERT OPINION)" },
          { t: "Doxycycline", ok: false, harm: 25, why: "Tetracyclines affect fetal teeth." },
          { t: "Don't treat — avoid drugs in pregnancy", ok: false, harm: 25, why: "Untreated infection harms mother and baby." },
          { t: "Ciprofloxacin as first choice", ok: false, harm: 15, why: "Prefer drugs with the longest safety record." }
        ] },
      { type: "choose", tag: "Warfarin", scene: "<p>A woman with a <b>mechanical valve on warfarin</b> plans pregnancy.</p>", q: "Advice?", sec: "drugs",
        teach: "Warfarin: embryopathy 6–9 weeks → enoxaparin (specialist for mechanical valves). Plan pregnancy in chronic disease — switch drugs before conception.",
        options: [
          { t: "Specialist plan before conception; switch to enoxaparin around early pregnancy", ok: true, why: "Warfarin causes embryopathy at 6–9 weeks.", ref: "Prescribing chapter (CMAJ)" },
          { t: "Stop anticoagulation in pregnancy", ok: false, harm: 35, why: "Mechanical valves need anticoagulation." },
          { t: "Continue warfarin unchanged without advice", ok: false, harm: 25, why: "Embryopathy risk 6–9 weeks." },
          { t: "Aspirin alone", ok: false, harm: 30, why: "Inadequate for a mechanical valve." }
        ] }
    ],
    debrief: `<ul><li><b>3–8 weeks</b> = organogenesis; ask about pregnancy before prescribing.</li>
      <li><b>Valproate:</b> urgent specialist switch; never stop abruptly; folic acid 5 mg.</li>
      <li><b>ACEi/ARB</b> → labetalol or nifedipine.</li>
      <li><b>UTI:</b> nitrofurantoin/amoxicillin/cefalexin; warfarin → enoxaparin (specialist).</li></ul>`
  });
})();
