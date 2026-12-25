/* Clinical Quest cases, set 429 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — women's health 2
   (batch 4, set 9). Antenatal visits without blood pressure checks, hormones for bleeding without pregnancy tests,
   dextrose drips for hyperemesis, infertility work-ups that never test the man, and oestrogen alone for women with
   a uterus. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); the
   unread national ANC protocol, ondansetron's first-trimester debate, letrozole's NEML absence and missing
   transdermal HRT are flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Antenatal care ===================== */
  add({
    id: "hod-anc-bp-every-visit-aspirin-150-folic-preconception", chapter: "antenatal-care", chapterTitle: "Antenatal Care — Routine Visits and Checks",
    title: "No blood pressure at 32 weeks", teaser: "A woman at 32 weeks had her antenatal visit at a BHU without a BP check; she returned at 34 weeks with eclampsia. Your district review also finds folic acid started only at booking, no aspirin for high-risk women, late bookers redated on a 30-week scan, and a 3 kg weight gain in a month at 28 weeks ignored.", specialty: "Obstetrics / Public health / Leadership", hue: 330, level: 3, diff: 5, band: 7,
    badge: "BP at Every Contact", diagnosis: "Antenatal care failures",
    patient: "A district antenatal network", setting: "District hospital and BHUs",
    vitals: { "BP checked every visit": "no", Eclampsia: "1", "Aspirin for high risk": "rarely", "Late redating": "common" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed pre-eclampsia progresses to eclampsia." },
    objectives: [
      { t: "Schedule and checks", stages: [3, 4] },
      { t: "Supplements and prevention", stages: [5, 6] },
      { t: "Acting on findings", stages: [7] }
    ],
    pitfalls: [
      { id: "check", t: "Skipping checks or mis-dating." },
      { id: "prev", t: "Missing folic acid, aspirin or referral." }
    ],
    intro: "<p><b>An antenatal visit without a BP check</b> followed by eclampsia.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The eclampsia", a: "<b>32 weeks; BP not measured; eclampsia at 34 weeks.</b>", k: "key", min: 1, why: "BP at every contact.", sec: "pearls" },
        { t: "Folic acid", a: "<b>Started at booking at 12 weeks.</b>", k: "key", min: 1, why: "Neural tube closes in the first month — start before conception.", sec: "pearls" }
      ] },
      { type: "exam", q: "Records check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Dating", a: "<b>EDD changed on 30-week scans.</b>", k: "key", min: 1, why: "Use the first ultrasound.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "National protocol", tier: 1, tat: 60, a: "<b>National MCH schedule and booklet exist; WHO 8-contact model not read in the chapter.</b>", k: "key", why: "Follow the national booklet; flag the gap.", sec: "glance" }
      ] },
      { type: "choose", tag: "Every visit", multi: true, q: "Every contact — select all.", sec: "glance",
        teach: "BP, weight, urine dipstick, fundal height (after 24 weeks), fetal heart, danger-sign questions. Schedule: first visit 6–8 weeks; ~4-weekly to 28, 2-weekly 28–36, weekly from 36 (national schedule may differ — flag).",
        options: [
          { t: "Blood pressure and urine dipstick", ok: true, why: "These detect pre-eclampsia early.", ref: "Merck; NICE" },
          { t: "Weight, fundal height after 24 weeks and fetal heart", ok: true, why: "Monitors growth and wellbeing.", ref: "antenatal-care chapter" },
          { t: "Ask about danger signs", ok: true, why: "Catches headache, bleeding, reduced movements.", ref: "antenatal-care chapter" },
          { t: "BP only at booking", ok: false, harm: 20, pit: "check", why: "Skipping BP missed pre-eclampsia." }
        ] },
      { type: "choose", tag: "Dating", q: "First visit at 30 weeks, no dates.", sec: "scenarios",
        teach: "Ultrasound dating (less accurate late); full booking now. Don't redate on a late scan if an earlier scan exists.",
        options: [
          { t: "Full booking now with ultrasound dating, accepting it's less accurate late — and never redate an existing early-scan EDD", ok: true, why: "The earliest scan gives the best EDD.", ref: "antenatal-care chapter" },
          { t: "Redate every woman on her latest scan", ok: false, harm: 10, pit: "check", why: "Late redating gives a wrong EDD." },
          { t: "Defer booking to the next visit", ok: false, harm: 15, pit: "check", why: "Late bookers need full care now." },
          { t: "No scan possible after 20 weeks", ok: false, harm: 5, pit: "check", why: "Late scans still help with dating." }
        ] },
      { type: "choose", tag: "Folic", q: "Folic acid standard.", sec: "glance",
        teach: "Folic acid 0.4–0.8 mg daily (4 mg after a previous NTD — NEML has 5 mg); start before conception; iron prophylaxis ~27 mg elemental.",
        options: [
          { t: "0.4–0.8 mg folic acid from before conception, 5 mg tablets (4–5 mg) after a previous neural tube defect, plus iron", ok: true, why: "Neural tube closes in the first month.", ref: "Merck; antenatal-care chapter" },
          { t: "Start at booking", ok: false, harm: 10, pit: "prev", why: "Too late for the neural tube." },
          { t: "40 mg folic acid after NTD", ok: false, harm: 15, pit: "prev", why: "That is tenfold the 4 mg dose." },
          { t: "No higher dose after previous NTD", ok: false, harm: 15, pit: "prev", why: "Recurrence risk needs 4 mg." }
        ] },
      { type: "choose", tag: "Aspirin", q: "Previous pre-eclampsia, booking at 10 weeks.", sec: "glance",
        teach: "STG: aspirin 150 mg daily from 12–16 weeks to 36 weeks for one major or two moderate risk factors.",
        options: [
          { t: "Aspirin 150 mg daily from 12–16 weeks until 36 weeks", ok: true, why: "Reduces pre-eclampsia in high-risk women.", ref: "STG" },
          { t: "Aspirin 1,500 mg daily", ok: false, harm: 25, pit: "prev", why: "That is tenfold the 150 mg dose." },
          { t: "Start at 30 weeks", ok: false, harm: 10, pit: "prev", why: "Start aspirin by 12–16 weeks." },
          { t: "Continue to delivery at 40 weeks", ok: false, harm: 5, pit: "prev", why: "Aspirin stops at 36 weeks." }
        ] },
      { type: "choose", tag: "Act", q: "BP 150/96 at 32 weeks in a BHU; another gained 3 kg in a month.", sec: "scenarios",
        teach: "From 140/90 after 20 weeks: urine protein, symptoms, assessment within 24 h. BP 150/96: refer to hospital within 24 h — same day if symptoms. From 160/110: an emergency, treat and refer now. Rapid weight gain: check BP, urine, oedema (pre-eclampsia), glucose.",
        options: [
          { t: "Refer the hypertensive woman within 24 hours (same day if symptoms); check BP, urine, oedema and glucose after the weight gain", ok: true, why: "Both may be pre-eclampsia.", ref: "NICE; antenatal-care chapter" },
          { t: "Recheck BP next month", ok: false, harm: 20, pit: "prev", why: "Pre-eclampsia progresses." },
          { t: "Diet advice only for the weight gain", ok: false, harm: 15, pit: "check", why: "Oedema may be pre-eclampsia." },
          { t: "Refer within 24 days", ok: false, harm: 20, pit: "prev", why: "Referral in 24 days is far too slow." }
        ] }
    ],
    debrief: `<ul><li><b>BP, urine, weight, fundal height, fetal heart, danger signs at every contact</b> (follow the national schedule — WHO 8-contact not read, flagged).</li>
      <li>Date by the first scan; book late arrivals fully.</li>
      <li>Folic acid 0.4–0.8 mg <b>before conception</b> (4–5 mg after NTD); iron.</li>
      <li><b>Aspirin 150 mg 12–16 → 36 weeks</b> if at risk; BP ≥140/90 → urine and assessment within 24 h; ≥160/110 or symptoms → treat and refer now.</li></ul>`
  });

  /* ===================== 2. AUB ===================== */
  add({
    id: "hod-aub-pregnancy-test-txa-sample-45-pmb-refer", chapter: "aub-adult", chapterTitle: "Abnormal Uterine Bleeding (AUB)",
    title: "Hormones without a pregnancy test", teaser: "A 24-year-old with irregular bleeding got the combined pill in your gynae OPD without a pregnancy test — she had an ectopic. A 52-year-old with postmenopausal bleeding was given norethisterone and told to return if it continued; it was endometrial cancer. A woman with Hb 5 still bleeding waited on the ward without transfusion.", specialty: "Gynaecology / Leadership", hue: 340, level: 3, diff: 5, band: 7,
    badge: "Biopsy Over Forty-Five", diagnosis: "Abnormal bleeding care failures",
    patient: "A gynaecology OPD and ward", setting: "Regional referral hospital",
    vitals: { "Pregnancy test before hormones": "rarely", "Missed ectopic": "1", "PMB not referred": "1 cancer", "Hb 5 untransfused": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed pregnancy and cancer hide behind 'irregular bleeding'." },
    objectives: [
      { t: "First steps", stages: [3, 4] },
      { t: "Medical treatment", stages: [5] },
      { t: "Sampling and emergencies", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing pregnancy or cancer." },
      { id: "tx", t: "Wrong treatment or no resuscitation." }
    ],
    intro: "<p><b>The pill without a pregnancy test</b> — and an ectopic.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The ectopic", a: "<b>Irregular bleeding; COC started without a pregnancy test.</b>", k: "key", min: 1, why: "Pregnancy test first.", sec: "pearls" },
        { t: "The cancer", a: "<b>52, postmenopausal bleeding; norethisterone, no referral.</b>", k: "key", min: 1, why: "Refer all postmenopausal bleeding.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Severe bleeding", a: "<b>Hb 5, still bleeding; no transfusion or TXA.</b>", k: "key", min: 1, why: "Transfuse, TXA, high-dose progestogen, gynaecology.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Access", tier: 1, tat: 60, a: "<b>Ultrasound at DHs; hysteroscopy and sampling at referral hospitals.</b>", k: "key", why: "Plan referral pathways.", sec: "glance" }
      ] },
      { type: "choose", tag: "First", multi: true, q: "First steps — select all.", sec: "glance",
        teach: "Pregnancy test; Hb. Classify PALM–COEIN.",
        options: [
          { t: "Pregnancy test before any hormone", ok: true, why: "Missed pregnancy and ectopic.", ref: "aub-adult chapter" },
          { t: "Haemoglobin", ok: true, why: "Detects anaemia needing treatment.", ref: "aub-adult chapter" },
          { t: "Classify by PALM–COEIN", ok: true, why: "Structural versus non-structural causes.", ref: "FIGO" },
          { t: "Start the pill and test later", ok: false, harm: 20, pit: "miss", why: "Testing later misses pregnancy." }
        ] },
      { type: "choose", tag: "PMB", q: "52-year-old with postmenopausal bleeding.", sec: "pearls",
        teach: "Refer all postmenopausal bleeding (STG) for sampling. Sample age 45+ or risk factors.",
        options: [
          { t: "Refer for endometrial assessment and sampling", ok: true, why: "Postmenopausal bleeding may be cancer.", ref: "STG 11.10" },
          { t: "Norethisterone and return if it continues", ok: false, harm: 25, pit: "miss", why: "This approach missed a cancer." },
          { t: "Reassure — just hormones", ok: false, harm: 20, pit: "miss", why: "Endometrial cancer must be excluded." },
          { t: "Refer only if bleeding is heavy", ok: false, harm: 20, pit: "miss", why: "Any postmenopausal bleed needs referral." }
        ] },
      { type: "choose", tag: "Treat", q: "Heavy menstrual bleeding, not pregnant, age 34.", sec: "glance",
        teach: "Tranexamic acid 1 g TDS during menses (up to 4 days), ibuprofen 400 mg TDS, COC (STG); LNG-IUS where available (NICE first line); iron 60–120 mg elemental for anaemia.",
        options: [
          { t: "Tranexamic acid 1 g three times daily during menses, ibuprofen or the COC, plus iron if anaemic", ok: true, why: "Reduces bleeding and treats anaemia.", ref: "NICE; STG 11.10" },
          { t: "Tranexamic acid 10 g three times daily", ok: false, harm: 25, pit: "tx", why: "That is tenfold the 1 g dose." },
          { t: "Hysterectomy first", ok: false, harm: 15, pit: "tx", why: "Medical treatment comes first." },
          { t: "No iron for Hb 9", ok: false, harm: 10, pit: "tx", why: "Anaemia at Hb 9 needs iron." }
        ] },
      { type: "choose", tag: "Sample", q: "Who needs endometrial sampling?", sec: "glance",
        teach: "Age 45+ or risk factors; all postmenopausal bleeding.",
        options: [
          { t: "Women 45 or over, those with risk factors, and all postmenopausal bleeding", ok: true, why: "Higher endometrial cancer risk.", ref: "aub-adult chapter" },
          { t: "Only over 65", ok: false, harm: 15, pit: "miss", why: "An age-65 cut-off misses many cancers." },
          { t: "Never sample under 45 with risk factors", ok: false, harm: 10, pit: "miss", why: "Risk factors warrant sampling." },
          { t: "Sample every 20-year-old", ok: false, harm: 5, pit: "tx", why: "Sampling is unnecessary at low risk." }
        ] },
      { type: "choose", tag: "Severe", q: "Hb 5, still bleeding.", sec: "scenarios",
        teach: "Transfuse, TXA, high-dose progestogen (MPA 10–20 mg TDS × 7 days), gynaecology.",
        options: [
          { t: "Transfuse, give tranexamic acid and high-dose medroxyprogesterone 10–20 mg three times daily, and involve gynaecology", ok: true, why: "Stops bleeding and restores oxygen carriage.", ref: "aub-adult chapter" },
          { t: "Oral iron and discharge", ok: false, harm: 25, pit: "tx", why: "Unsafe with ongoing heavy bleeding." },
          { t: "Medroxyprogesterone 100–200 mg three times daily", ok: false, harm: 20, pit: "tx", why: "That is tenfold the dose." },
          { t: "Observe overnight", ok: false, harm: 20, pit: "tx", why: "She needs resuscitation now." }
        ] }
    ],
    debrief: `<ul><li><b>Pregnancy test and Hb first</b>; PALM–COEIN.</li>
      <li>HMB: TXA 1 g TDS, NSAID, COC (LNG-IUS where available); iron.</li>
      <li><b>Sample at 45+ or risk; refer all PMB</b>.</li>
      <li>Hb 5 bleeding: transfuse, TXA, high-dose progestogen, gynaecology.</li></ul>`
  });

  /* ===================== 3. Hyperemesis ===================== */
  add({
    id: "hod-hyperemesis-saline-kcl-thiamine-promethazine-ondansetron", chapter: "hyperemesis-preg", chapterTitle: "Hyperemesis Gravidarum & Nausea/Vomiting of Pregnancy",
    title: "Dextrose for vomiting", teaser: "A woman at 10 weeks vomiting for 3 weeks was given dextrose drips in your maternity ward; she became confused with nystagmus — Wernicke's encephalopathy. Your review also finds no antiemetics until day 3, ondansetron refused because of the first trimester, no thromboprophylaxis, and a woman asking for termination because she couldn't cope.", specialty: "Obstetrics / Leadership", hue: 320, level: 3, diff: 5, band: 7,
    badge: "Thiamine Before Dextrose", diagnosis: "Hyperemesis care failures",
    patient: "A maternity ward", setting: "Regional referral hospital",
    vitals: { "Dextrose without thiamine": "1 Wernicke", "Antiemetics delayed": "yes", "Thromboprophylaxis": "none", "Termination requests": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Under-treatment causes Wernicke's and termination requests." },
    objectives: [
      { t: "Define and assess", stages: [3] },
      { t: "Fluids and thiamine", stages: [4, 5] },
      { t: "Antiemetics and protection", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "fluid", t: "Dextrose without thiamine or wrong fluids." },
      { id: "anti", t: "Under-treating or no VTE prophylaxis." }
    ],
    intro: "<p><b>Dextrose drips</b> causing Wernicke's in hyperemesis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The Wernicke's", a: "<b>3 weeks vomiting; dextrose; confusion, nystagmus.</b>", k: "key", min: 1, why: "High-dose IV thiamine before glucose.", sec: "scenarios" },
        { t: "Termination request", a: "<b>Couldn't cope with untreated vomiting.</b>", k: "key", min: 1, why: "Early combination antiemetics prevent suffering.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Antiemetics", a: "<b>Ondansetron refused in first trimester; none until day 3.</b>", k: "key", min: 1, why: "RCOG 2024: use with counselling.", sec: "conflicts" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>Promethazine, ondansetron, metoclopramide, thiamine listed; cyclizine, doxylamine–pyridoxine not.</b>", k: "key", why: "Shapes the ladder.", sec: "glance" }
      ] },
      { type: "choose", tag: "Define", q: "When is it hyperemesis?", sec: "glance",
        teach: "Severe vomiting, unable to keep fluids, 5%+ weight loss, ketonuria/dehydration/electrolyte problems. Day-case IV rehydration if stable.",
        options: [
          { t: "Severe vomiting unable to keep fluids down, with 5% or more weight loss and dehydration or electrolyte problems", ok: true, why: "This is the RCOG definition.", ref: "RCOG 2024" },
          { t: "Any morning nausea", ok: false, harm: 5, pit: "anti", why: "Most pregnancy nausea is not HG." },
          { t: "50% weight loss required", ok: false, harm: 15, pit: "anti", why: "Tenfold the 5% threshold." },
          { t: "Always admit, never day-case", ok: false, harm: 5, pit: "anti", why: "Day-case suits stable women." }
        ] },
      { type: "choose", tag: "Fluids", q: "IV fluids for dehydration.", sec: "glance",
        teach: "0.9% saline + KCl — not dextrose alone. Na 120: slow correction.",
        options: [
          { t: "0.9% saline with potassium chloride, not dextrose alone, correcting low sodium slowly", ok: true, why: "Replaces losses without precipitating Wernicke's.", ref: "RCOG 2024" },
          { t: "5% dextrose alone", ok: false, harm: 20, pit: "fluid", why: "Dextrose alone precipitates Wernicke's." },
          { t: "Rapid correction of Na 120", ok: false, harm: 20, pit: "fluid", why: "Rapid correction risks osmotic demyelination." },
          { t: "No potassium despite K 2.9", ok: false, harm: 15, pit: "fluid", why: "Hypokalaemia needs replacement." }
        ] },
      { type: "choose", tag: "Thiamine", q: "Confusion and nystagmus.", sec: "scenarios",
        teach: "Wernicke — high-dose IV thiamine before glucose. Prevention: thiamine 100 mg daily.",
        options: [
          { t: "High-dose IV thiamine before any glucose", ok: true, why: "Treats Wernicke's encephalopathy.", ref: "RCOG 2024" },
          { t: "More dextrose", ok: false, harm: 25, pit: "fluid", why: "More dextrose worsens Wernicke's." },
          { t: "Thiamine 10 mg daily", ok: false, harm: 15, pit: "fluid", why: "Tenfold too low for prevention." },
          { t: "Sedate for confusion", ok: false, harm: 20, pit: "fluid", why: "Masks a treatable emergency." }
        ] },
      { type: "choose", tag: "Antiemetics", q: "Antiemetic ladder.", sec: "glance",
        teach: "Promethazine 25 mg 8-hourly → ondansetron 4–8 mg 8-hourly (counsel tiny cleft risk) / metoclopramide 10 mg 8-hourly (max 5 days; dystonia). Early combination.",
        options: [
          { t: "Promethazine 25 mg 8-hourly, adding ondansetron 4–8 mg (with counselling) or metoclopramide early if needed", ok: true, why: "Early combination reduces suffering.", ref: "RCOG 2024" },
          { t: "No ondansetron in the first trimester", ok: false, harm: 10, pit: "anti", why: "RCOG supports use with counselling." },
          { t: "Ondansetron 40–80 mg", ok: false, harm: 25, pit: "anti", why: "That is tenfold the 4–8 mg dose." },
          { t: "Metoclopramide for weeks", ok: false, harm: 10, pit: "anti", why: "Max 5 days because of dystonia." }
        ] },
      { type: "choose", tag: "Protect", multi: true, q: "Admitted women — select all.", sec: "glance",
        teach: "Thiamine 100 mg daily; enoxaparin 40 mg daily while admitted; famotidine 20 mg BD for reflux.",
        options: [
          { t: "Thiamine 100 mg daily", ok: true, why: "Daily thiamine prevents Wernicke's.", ref: "RCOG 2024" },
          { t: "Enoxaparin 40 mg daily while admitted", ok: true, why: "Dehydration and pregnancy raise VTE risk.", ref: "RCOG 2024" },
          { t: "Famotidine for reflux", ok: true, why: "Untreated reflux worsens vomiting.", ref: "hyperemesis-preg chapter" },
          { t: "No thromboprophylaxis", ok: false, harm: 15, pit: "anti", why: "Admitted women carry VTE risk." }
        ] }
    ],
    debrief: `<ul><li>HG: can't keep fluids, ≥5% weight loss, dehydration/electrolytes; day-case if stable.</li>
      <li><b>0.9% saline + KCl, not dextrose alone</b>; <b>thiamine before glucose</b>.</li>
      <li>Promethazine → ondansetron (counselled) / metoclopramide (≤5 days) — early.</li>
      <li>Thiamine 100 mg daily, enoxaparin while admitted.</li></ul>`
  });

  /* ===================== 4. Infertility ===================== */
  add({
    id: "hod-infertility-semen-first-hsg-before-clomiphene-12m", chapter: "infertility-adult", chapterTitle: "Infertility: Evaluation & First Treatment",
    title: "Six cycles of clomiphene, no semen test", teaser: "A couple trying for 3 years: the woman had six cycles of clomiphene in your OPD; her husband was never tested — he had azoospermia. Another woman had blocked tubes after postpartum sepsis but received clomiphene for a year without an HSG. A 37-year-old was told to wait 'another year'.", specialty: "Gynaecology / Leadership", hue: 300, level: 3, diff: 5, band: 7,
    badge: "Semen Analysis First", diagnosis: "Infertility evaluation failures",
    patient: "A gynaecology OPD", setting: "Regional referral hospital",
    vitals: { "Male partner tested": "rarely", "Clomiphene without HSG": "common", "Azoospermia missed": "1", "Age 35+ told to wait": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Wasted cycles and delay cost fertility." },
    objectives: [
      { t: "When and who", stages: [3, 4] },
      { t: "Female evaluation", stages: [5] },
      { t: "Treatment", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "eval", t: "Testing only the woman or delaying." },
      { id: "tx", t: "Clomiphene without tubal check or wrong dose." }
    ],
    intro: "<p><b>Six clomiphene cycles</b> while the husband had azoospermia.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The azoospermia", a: "<b>Six clomiphene cycles; husband never tested.</b>", k: "key", min: 1, why: "Semen analysis first.", sec: "pearls" },
        { t: "The tubes", a: "<b>Postpartum sepsis history; clomiphene for a year without HSG.</b>", k: "key", min: 1, why: "HSG before clomiphene — wasted cycles.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing", a: "<b>37-year-old told to wait another year.</b>", k: "key", min: 1, why: "Evaluate after 6 months if 35+.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Services", tier: 1, tat: 60, a: "<b>IUI at JDWNRH, CRRH, ERRH; IVF abroad; STIs and postpartum sepsis cause tubal infertility.</b>", k: "key", why: "Prevention and referral matter.", sec: "glance" }
      ] },
      { type: "choose", tag: "When", q: "When to evaluate?", sec: "glance",
        teach: "12 months trying; 6 months if 35+; sooner with known risk.",
        options: [
          { t: "After 12 months of trying, 6 months if 35 or over, sooner with known risk factors", ok: true, why: "Fertility falls with age.", ref: "infertility-adult chapter" },
          { t: "Wait 2 years for everyone", ok: false, harm: 15, pit: "eval", why: "Two years' delay costs fertility." },
          { t: "At 37, wait another year", ok: false, harm: 15, pit: "eval", why: "Evaluate at 6 months over 35." },
          { t: "After 12 weeks", ok: false, harm: 5, pit: "eval", why: "Too early; most conceive within a year." }
        ] },
      { type: "choose", tag: "Male", q: "First test in the couple.", sec: "pearls",
        teach: "Semen analysis first. Azoospermia: repeat, FSH, testosterone, urology referral.",
        options: [
          { t: "Semen analysis first; repeat and refer to urology with FSH and testosterone if azoospermic", ok: true, why: "Male factor is common and cheap to test.", ref: "infertility-adult chapter" },
          { t: "Investigate only the woman", ok: false, harm: 20, pit: "eval", why: "Testing only her misses male factor." },
          { t: "Clomiphene for the woman first", ok: false, harm: 15, pit: "tx", why: "Wasted cycles if male factor." },
          { t: "Single semen test for azoospermia then IVF", ok: false, harm: 10, pit: "eval", why: "Repeat and evaluate first." }
        ] },
      { type: "choose", tag: "Female", multi: true, q: "Female evaluation — select all.", sec: "glance",
        teach: "Ovulation (mid-luteal progesterone), tubes (HSG day 7–9), TSH, prolactin. Folic acid 400 µg for all.",
        options: [
          { t: "Mid-luteal progesterone for ovulation", ok: true, why: "Mid-luteal progesterone confirms ovulation.", ref: "infertility-adult chapter" },
          { t: "HSG on day 7–9 for tubal patency", ok: true, why: "Tubal disease is common after STIs and sepsis.", ref: "infertility-adult chapter" },
          { t: "TSH and prolactin", ok: true, why: "Treatable causes of anovulation.", ref: "infertility-adult chapter" },
          { t: "Skip the tubal check", ok: false, harm: 15, pit: "tx", why: "Wasted clomiphene cycles." }
        ] },
      { type: "choose", tag: "Clomiphene", q: "Anovulation, patent tubes, normal semen.", sec: "glance",
        teach: "Clomiphene 50–150 mg days 2–6, max 6 cycles; letrozole 2.5–7.5 mg days 3–7 (PCOS; not on NEML — flag); metformin for PCOS; folic acid 400 µg.",
        options: [
          { t: "Clomiphene 50 mg on days 2–6, increasing to 150 mg if needed, for up to 6 cycles, with folic acid", ok: true, why: "Induces ovulation within safe limits.", ref: "infertility-adult chapter" },
          { t: "Clomiphene 500 mg", ok: false, harm: 25, pit: "tx", why: "That is tenfold the 50 mg dose." },
          { t: "Clomiphene for 12 or more cycles", ok: false, harm: 10, pit: "tx", why: "Clomiphene is limited to 6 cycles." },
          { t: "Clomiphene before checking tubes", ok: false, harm: 15, pit: "tx", why: "Clomiphene without HSG wastes cycles." }
        ] },
      { type: "choose", tag: "Refer", q: "Six ovulatory cycles, no pregnancy.", sec: "glance",
        teach: "Gynaecology referral; IUI at JDWNRH/CRRH/ERRH; IVF requires referral abroad. Prevent tubal infertility by treating STIs and postpartum sepsis.",
        options: [
          { t: "Refer for gynaecology review and IUI at JDWNRH, CRRH or ERRH; IVF needs referral abroad", ok: true, why: "Escalate after failed ovulation induction.", ref: "Bhutan infertility guidance" },
          { t: "Keep giving clomiphene", ok: false, harm: 10, pit: "tx", why: "Beyond 6 cycles is not advised." },
          { t: "Tell them nothing more is possible", ok: false, harm: 10, pit: "tx", why: "IUI and IVF remain options." },
          { t: "Double the dose to 300 mg", ok: false, harm: 20, pit: "tx", why: "Above the 150 mg maximum." }
        ] }
    ],
    debrief: `<ul><li>Evaluate at 12 months, <b>6 months if 35+</b>.</li>
      <li><b>Semen analysis first</b>; azoospermia → repeat, FSH, testosterone, urology.</li>
      <li>Female: mid-luteal progesterone, <b>HSG before clomiphene</b>, TSH, prolactin.</li>
      <li>Clomiphene 50–150 mg days 2–6, max 6 cycles (letrozole not on NEML — flagged); IUI at JDWNRH/CRRH/ERRH.</li></ul>`
  });

  /* ===================== 5. Menopause ===================== */
  add({
    id: "hod-menopause-no-fsh-over-45-progestogen-uterus-poi", chapter: "menopause-adult", chapterTitle: "Menopause & Perimenopause",
    title: "Oestrogen alone with a uterus", teaser: "A 52-year-old with a uterus was given conjugated oestrogen alone in your clinic for 3 years and developed endometrial hyperplasia. Your audit also finds FSH tests ordered for every 48-year-old with hot flushes, a 36-year-old with stopped periods told it was 'early menopause, nothing to do', and HRT stopped at 'five years maximum' regardless of symptoms.", specialty: "Gynaecology / Leadership", hue: 310, level: 3, diff: 5, band: 7,
    badge: "Progestogen If Uterus", diagnosis: "Menopause care failures",
    patient: "A gynaecology OPD", setting: "Regional referral hospital",
    vitals: { "Unopposed oestrogen": "1 hyperplasia", "FSH for all": "routine", "POI untreated": "1", "Arbitrary stop": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Unopposed oestrogen and untreated POI cause harm." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "HRT", stages: [5, 6] },
      { t: "Alternatives and bleeding", stages: [7] }
    ],
    pitfalls: [
      { id: "diag", t: "Unnecessary FSH or missing POI." },
      { id: "hrt", t: "Unopposed oestrogen or arbitrary limits." }
    ],
    intro: "<p><b>Unopposed oestrogen</b> in a woman with a uterus.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The hyperplasia", a: "<b>Uterus present; oestrogen alone for 3 years.</b>", k: "key", min: 1, why: "Add progestogen if uterus present.", sec: "pearls" },
        { t: "The 36-year-old", a: "<b>Periods stopped; told nothing to do.</b>", k: "key", min: 1, why: "POI under 40 — HRT until 51.", sec: "glance" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tests", a: "<b>FSH for every woman over 45 with symptoms.</b>", k: "key", min: 1, why: "Over 45 with symptoms — no FSH needed.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML", tier: 1, tat: 60, a: "<b>Conjugated oestrogen 0.625 mg and MPA listed; no transdermal oestrogen or micronised progesterone.</b>", k: "key", why: "Shapes HRT choices.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "48-year-old with hot flushes and irregular periods.", sec: "glance",
        teach: "Over 45 with symptoms — no FSH needed. Ask during NCD and cervical screening visits.",
        options: [
          { t: "Diagnose clinically — no FSH needed over 45 with symptoms", ok: true, why: "FSH fluctuates and adds nothing.", ref: "NICE NG23" },
          { t: "FSH for everyone", ok: false, harm: 5, pit: "diag", why: "FSH is unnecessary over 45." },
          { t: "Wait 12 months of amenorrhoea before treating", ok: false, harm: 10, pit: "hrt", why: "Symptoms can be treated now." },
          { t: "Ultrasound to diagnose menopause", ok: false, harm: 5, pit: "diag", why: "Ultrasound is not a diagnostic test." }
        ] },
      { type: "choose", tag: "POI", q: "36-year-old, periods stopped.", sec: "glance",
        teach: "Under 40: premature ovarian insufficiency — HRT until 51.",
        options: [
          { t: "Premature ovarian insufficiency — HRT until about age 51", ok: true, why: "HRT protects bone and heart.", ref: "NICE NG23" },
          { t: "Nothing to do", ok: false, harm: 20, pit: "diag", why: "Bone and cardiovascular risk." },
          { t: "HRT until 41", ok: false, harm: 10, pit: "hrt", why: "Continue HRT to about age 51." },
          { t: "Calcium alone", ok: false, harm: 10, pit: "hrt", why: "Needs hormone replacement." }
        ] },
      { type: "choose", tag: "HRT", q: "52-year-old with a uterus wants HRT.", sec: "glance",
        teach: "Oestrogen + progestogen if uterus present: conjugated oestrogen 0.3–0.625 mg daily + MPA 10 mg × 12–14 days/month or 2.5–5 mg daily. Transdermal not on NEML — flag.",
        options: [
          { t: "Conjugated oestrogen 0.3–0.625 mg daily with medroxyprogesterone (10 mg for 12–14 days a month or 2.5–5 mg daily)", ok: true, why: "Progestogen protects the endometrium.", ref: "NICE NG23" },
          { t: "Oestrogen alone", ok: false, harm: 20, pit: "hrt", why: "Unopposed oestrogen causes endometrial cancer." },
          { t: "Conjugated oestrogen 6.25 mg daily", ok: false, harm: 25, pit: "hrt", why: "That is tenfold the 0.625 mg dose." },
          { t: "Progestogen only for flushes", ok: false, harm: 5, pit: "hrt", why: "Oestrogen treats symptoms." }
        ] },
      { type: "choose", tag: "Duration", q: "On HRT for 5 years, still symptomatic.", sec: "conflicts",
        teach: "NICE 2024: no arbitrary limit; review yearly.",
        options: [
          { t: "No arbitrary limit — continue with a yearly review of benefits and risks", ok: true, why: "NICE 2024 sets no arbitrary limit.", ref: "NICE NG23" },
          { t: "Stop at 5 years regardless", ok: false, harm: 10, pit: "hrt", why: "Symptoms return without reason." },
          { t: "Continue without review", ok: false, harm: 10, pit: "hrt", why: "HRT still needs a yearly review." },
          { t: "Double the dose", ok: false, harm: 10, pit: "hrt", why: "Use the lowest effective dose." }
        ] },
      { type: "choose", tag: "Other", q: "Can't take HRT; another bleeds on continuous HRT after 6 months.", sec: "scenarios",
        teach: "Non-hormonal: venlafaxine 37.5–75 mg, gabapentin 300 mg up to TDS, CBT. Bleeding on continuous HRT after 6 months: ultrasound ± endometrial biopsy.",
        options: [
          { t: "Venlafaxine 37.5–75 mg, gabapentin or CBT for the first; ultrasound with or without endometrial biopsy for the second", ok: true, why: "Effective alternatives and cancer exclusion.", ref: "NICE NG23" },
          { t: "Ignore bleeding on HRT", ok: false, harm: 20, pit: "hrt", why: "May be endometrial cancer." },
          { t: "Venlafaxine 375–750 mg", ok: false, harm: 25, pit: "hrt", why: "That is tenfold the dose." },
          { t: "No options without HRT", ok: false, harm: 10, pit: "hrt", why: "Non-hormonal options exist." }
        ] }
    ],
    debrief: `<ul><li>Over 45 with symptoms: <b>no FSH needed</b>; under 40 = POI → HRT until 51.</li>
      <li><b>Uterus present → add progestogen</b> (MPA); conjugated oestrogen 0.3–0.625 mg (no transdermal on NEML — flagged).</li>
      <li>No arbitrary limit; review yearly.</li>
      <li>Non-hormonal: venlafaxine, gabapentin, CBT; bleeding on continuous HRT → ultrasound ± biopsy.</li></ul>`
  });
})();
