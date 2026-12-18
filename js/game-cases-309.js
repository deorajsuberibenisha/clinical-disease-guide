/* Clinical Quest cases, set 309 (18 Dec 2026): Consultant set 309: filariasis, endometrial cancer, oral cancer, tremor, spondylolisthesis.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Filariasis: the worm is the smaller part of the treatment ===================== */
  add({
    id: "filar-leg-returned-assam", chapter: "filariasis-lymphoedema", chapterTitle: "Lymphatic Filariasis and Lymphoedema",
    title: "The leg that swells after Assam", teaser: "A 45-year-old man who worked for years in eastern India has a swollen right leg and three or four attacks a year of fever with a red, painful leg. A daytime blood film was negative. The consultant finds the worm the right way — but knows that daily washing will do more for this leg than any tablet.", specialty: "Infectious Diseases / Dermatology", hue: 120, level: 3, diff: 5, band: 6,
    badge: "Wash, Dry, Elevate", diagnosis: "Lymphatic filariasis (W. bancrofti) with chronic lymphoedema and recurrent adenolymphangitis",
    patient: "Man, 45 years, 60 kg", setting: "Regional referral hospital, Gelephu",
    vitals: { Temp: "37.0 °C", Pulse: "78", BP: "126/80", Leg: "+6 cm calf" }, start: 70, target: 75,
    decay: { grace: 70, every: 15, drop: 2, why: "Each attack damages lymphatics and pushes the leg toward elephantiasis." },
    objectives: [
      { t: "Diagnose filariasis correctly", stages: [3, 4] },
      { t: "Treat the infection with what is available", stages: [5, 6] },
      { t: "Make lymphoedema care the core", stages: [7, 8] },
      { t: "Recognise other filarial presentations", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "day-film", t: "Relying on a daytime blood film." },
      { id: "worm-only", t: "Treating only the worm." },
      { id: "toe-fungus", t: "Ignoring toe-web fungus." },
      { id: "lymph-excise", t: "Open biopsy or excision for lymphoedema." }
    ],
    intro: "<p>A <b>45-year-old man</b> worked for <b>10 years in Assam</b>. For 2 years his <b>right leg has swelled</b>, and 3–4 times a year he has <b>fever with a red, painful leg</b> lasting several days. A <b>daytime blood film was negative</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposure and residence", a: "<b>10 years in eastern India</b>; slept without nets.", k: "key", min: 1, why: "Endemic exposure is the key clue.", sec: "glance" },
        { t: "The attacks", a: "<b>4–7 days of fever, painful red streak spreading from the groin node down the leg.</b>", k: "key", min: 1, why: "Acute adenolymphangitis, often with bacterial superinfection.", sec: "presentation" },
        { t: "Foot care", a: "Walks barefoot in the fields; itchy cracked toe webs.", k: "key", min: 1, why: "Toe-web fungus is the entry point for bacteria.", sec: "pearls" },
        { t: "Scrotal swelling, milky urine, night cough", a: "None.", k: "ok", min: 1, why: "Hydrocele, chyluria and TPE are other forms.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Right leg", a: "<b>Non-pitting swelling, skin folds, early thickening; Stemmer sign positive.</b>", k: "key", min: 1, why: "Chronic lymphoedema.", sec: "presentation" },
        { t: "Toe webs", a: "<b>Macerated fungal toe webs.</b>", k: "key", min: 1, why: "A bacterial entry point that drives attacks.", sec: "pearls" },
        { t: "Calf tenderness, veins, heart", a: "No calf tenderness; no varicose veins; heart normal.", k: "ok", min: 1, why: "Excludes DVT, venous and cardiac causes.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Concentrated night blood film (around midnight)", tier: 2, tat: 60, a: "<b>Microfilariae of W. bancrofti seen.</b>", k: "key", why: "Microfilariae circulate at night.", sec: "invest" },
        { t: "Rapid W. bancrofti antigen test", tier: 2, tat: 30, a: "Positive.", k: "key", why: "Antigen tests work at any time of day.", sec: "invest" },
        { t: "FBC (eosinophils)", tier: 2, tat: 60, a: "Mild eosinophilia.", k: "ok", why: "Supports a filarial infection.", sec: "invest" },
        { t: "Open lymph node biopsy", tier: 3, tat: 120, a: "Not needed.", k: "harm", why: "Surgery to a lymphoedematous limb adds damage and adds nothing to diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "glance",
        teach: "Lymphatic filariasis: mosquito-borne roundworm (W. bancrofti ~90%) in lymphatics, causing acute attacks and, after years, lymphoedema, elephantiasis and hydrocele. Diagnose with a night blood film or a rapid antigen test.",
        options: [
          { t: "Lymphatic filariasis with chronic lymphoedema and attacks of adenolymphangitis", ok: true, why: "Endemic exposure, attacks, lymphoedema and night microfilariae.", ref: "Merck 2026" },
          { t: "Recurrent cellulitis only", ok: false, harm: 15, why: "Chronic swelling and microfilariae point to filariasis." },
          { t: "DVT", ok: false, harm: 10, why: "No calf tenderness and a chronic course." },
          { t: "Heart failure", ok: false, harm: 10, why: "One-sided swelling with a normal heart." }
        ] },
      { type: "choose", tag: "Day film", q: "Why was the first blood film negative?", sec: "pearls",
        teach: "Microfilariae circulate at night: a daytime film misses them. Use a concentrated night sample (around midnight) or a rapid antigen test.",
        options: [
          { t: "Microfilariae circulate at night: use a night film or antigen test", ok: true, why: "Timing of the sample determines the result.", ref: "Merck 2026" },
          { t: "Filariasis is excluded", ok: false, harm: 25, pit: "day-film", why: "A daytime film misses microfilariae." },
          { t: "Repeat daytime films 5 times", ok: false, harm: 20, pit: "day-film", why: "Daytime films keep missing them." },
          { t: "Biopsy the groin node", ok: false, harm: 25, pit: "lymph-excise", why: "Biopsy is unnecessary and harmful." }
        ] },
      { type: "choose", tag: "Drug", q: "DEC is not on the NEML. What antifilarial treatment?", sec: "manage",
        teach: "DEC 6 mg/kg single dose (or 2 mg/kg TDS × 12 days) if obtainable. Doxycycline 200 mg/day for 4–6 weeks kills Wolbachia → adult worm death; can be used alone or with DEC/albendazole; also reduces lymphoedema. Albendazole and doxycycline are on the NEML.",
        options: [
          { t: "Doxycycline 200 mg daily for 4–6 weeks (NEML), with DEC 6 mg/kg once if obtainable", ok: true, why: "Doxycycline kills adult worms via Wolbachia and helps lymphoedema.", ref: "Merck 2026" },
          { t: "Doxycycline for 5 days", ok: false, harm: 15, why: "The doxycycline course is 4–6 weeks to kill adult worms." },
          { t: "DEC 60 mg/kg once", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "No drug: only surgery helps", ok: false, harm: 15, why: "Treating the infection and the limb both matter." }
        ] },
      { type: "choose", tag: "Reaction", q: "After DEC he has fever, headache and myalgia.", sec: "manage",
        teach: "Side effects (fever, headache, myalgia) come from dying microfilariae. Exclude Loa loa/onchocerciasis before DEC (not usually a South Asian problem).",
        options: [
          { t: "Expected reaction to dying microfilariae: supportive care", ok: true, why: "The reaction reflects killed parasites.", ref: "Merck 2026" },
          { t: "Drug allergy: never use DEC again", ok: false, harm: 10, why: "This is a parasite-killing reaction." },
          { t: "Start IV antibiotics for sepsis", ok: false, harm: 10, why: "The timing fits a microfilarial reaction." },
          { t: "Double the dose", ok: false, harm: 20, why: "There is no reason to increase it." }
        ] },
      { type: "choose", tag: "Limb care", multi: true, q: "What lifelong care does the leg need? Select all that apply.", sec: "manage",
        teach: "Lymphoedema care (any cause): daily washing with soap and clean water, dry well (toe webs), emollient; treat fungal infection and wounds; elevation, exercise, massage, compression; antibiotics promptly for infections.",
        options: [
          { t: "Daily washing with soap and water, careful drying of toe webs", ok: true, why: "Hygiene prevents the bacterial attacks.", ref: "STG Table 18.4" },
          { t: "Treat the toe-web fungus", ok: true, why: "Fungal cracks let bacteria in." },
          { t: "Elevation, exercise and compression", ok: true, why: "Elevation, exercise and compression reduce swelling." },
          { t: "Leave the feet unwashed to avoid irritation", ok: false, harm: 20, pit: "toe-fungus", why: "Poor hygiene drives infection." }
        ] },
      { type: "choose", tag: "Attack", q: "He presents with fever and a hot, red, swollen leg.", sec: "scenarios",
        teach: "Fever with a hot swollen elephantiatic leg: treat as cellulitis plus acute attack — rest, elevate, cool, paracetamol, antibiotics for bacterial infection. Antibiotics promptly for infections prevent progression.",
        options: [
          { t: "Rest, elevate, paracetamol and prompt antibiotics for bacterial infection", ok: true, why: "Each attack damages lymphatics further.", ref: "Merck 2026" },
          { t: "More doxycycline only, no other care", ok: false, harm: 25, pit: "worm-only", why: "The bacterial attack needs treatment." },
          { t: "Tight compression during the attack", ok: false, harm: 10, why: "Rest and elevation come first during an acute attack." },
          { t: "Wait: it settles alone", ok: false, harm: 15, why: "Untreated attacks worsen lymphoedema." }
        ] },
      { type: "choose", tag: "TPE", q: "A different man from India has night cough, wheeze and very high eosinophils.", sec: "scenarios",
        teach: "Tropical pulmonary eosinophilia: night cough, wheeze, fever, very high eosinophils. DEC 2 mg/kg TDS for 14–21 days; relapse in 25%.",
        options: [
          { t: "Consider tropical pulmonary eosinophilia: DEC 2 mg/kg three times daily for 14–21 days", ok: true, why: "Night cough with very high eosinophils after India fits TPE.", ref: "Merck 2026" },
          { t: "Asthma: inhaler only", ok: false, harm: 15, why: "Eosinophils this high point to TPE." },
          { t: "Single-dose DEC", ok: false, harm: 10, why: "Tropical pulmonary eosinophilia needs 14–21 days of DEC." },
          { t: "TB treatment", ok: false, harm: 15, why: "The picture fits TPE, not TB." }
        ] },
      { type: "choose", tag: "Milky urine", q: "Another patient reports milky urine.", sec: "scenarios",
        teach: "Milky urine = chyluria: urine for chyle; filariasis tests. Large hydrocele in a man from an endemic area: surgical repair; test for filariasis.",
        options: [
          { t: "Chyluria: test urine for chyle and test for filariasis", ok: true, why: "Chyluria is a filarial complication.", ref: "Merck 2026" },
          { t: "Urinary tract infection", ok: false, harm: 10, why: "Milky urine suggests chyle, not infection." },
          { t: "Kidney stones", ok: false, harm: 10, why: "The appearance fits chyluria." },
          { t: "Ignore it", ok: false, harm: 15, why: "Chyluria needs evaluation." }
        ] }
    ],
    debrief: "<ul><li>Endemic exposure + attacks of fever with lymphangitis + chronic limb swelling = lymphatic filariasis.</li><li>Night blood film (around midnight) or rapid antigen test — daytime films miss it.</li><li>Doxycycline 200 mg/day × 4–6 weeks (NEML); DEC 6 mg/kg once if obtainable (60 kg = 360 mg). Reactions come from dying microfilariae.</li><li>Lymphoedema care is lifelong: wash, dry toe webs, treat fungus, elevate, exercise, compress; prompt antibiotics for attacks.</li><li>TPE: DEC 2 mg/kg TDS × 14–21 days. Milky urine = chyluria.</li></ul>"
  });

  /* ===================== 2. Endometrial cancer: 'only spotting' after menopause ===================== */
  add({
    id: "endo-pmb-diabetic-spotting", chapter: "endometrial-cancer", chapterTitle: "Endometrial (Uterine) Cancer",
    title: "Only a little old blood", teaser: "A 61-year-old woman with diabetes mentions, only when asked, three weeks of spotting — 'just a little old blood'. The consultant treats postmenopausal bleeding as cancer until proven otherwise, plans surgery that does not spread the tumour, and spots the younger relative who may carry Lynch syndrome.", specialty: "Gynaecology / Oncology", hue: 345, level: 3, diff: 5, band: 6,
    badge: "Bleeding Is Never Normal", diagnosis: "Endometrioid adenocarcinoma of the endometrium, grade 1",
    patient: "Woman, 61 years, BMI 34", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "146/88", Pulse: "80", BMI: "34", Hb: "11.2 g/dL" }, start: 75, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Delay lets an early, curable cancer spread." },
    objectives: [
      { t: "Investigate postmenopausal bleeding properly", stages: [3, 4] },
      { t: "Stage and plan surgery safely", stages: [5, 6] },
      { t: "Recognise high-risk and fertility situations", stages: [7, 8] },
      { t: "Prevent and recognise risk", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "atrophy-label", t: "Labelling postmenopausal bleeding as atrophy without imaging." },
      { id: "morcellate", t: "Morcellating a uterus with suspected cancer." },
      { id: "unopposed", t: "Unopposed oestrogen HRT with a uterus." },
      { id: "missed-lynch", t: "Ignoring young age and family history." }
    ],
    intro: "<p>A <b>61-year-old woman</b> with <b>diabetes and BMI 34</b>, 10 years past menopause, attends for her diabetes. Asked directly, she admits <b>3 weeks of spotting</b> — 'just a little old blood'. She takes <b>no HRT</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding details", a: "<b>Spotting for 3 weeks, 10 years after menopause; no HRT.</b>", k: "key", min: 1, why: "Unexplained postmenopausal bleeding at ≥55 needs a suspected-cancer pathway.", sec: "glance" },
        { t: "Risk factors", a: "<b>Obesity, diabetes, nulliparous, late menopause.</b>", k: "key", min: 1, why: "Unopposed oestrogen states raise risk.", sec: "overview" },
        { t: "Family history", a: "<b>Sister had colon cancer at 44; niece aged 38 has heavy irregular bleeding.</b>", k: "key", min: 1, why: "Young colorectal and endometrial cancer suggests Lynch syndrome.", sec: "overview" },
        { t: "Tamoxifen", a: "Never.", k: "ok", min: 1, why: "Tamoxifen for >2 years raises risk.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Speculum: cervix and vagina", a: "Cervix normal; blood from the os.", k: "key", min: 1, why: "Excludes a cervical or vaginal source.", sec: "ddx" },
        { t: "Abdomen and adnexa", a: "No mass.", k: "ok", min: 1, why: "An adnexal mass could be an oestrogen-secreting tumour.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Transvaginal ultrasound", tier: 2, tat: 60, a: "<b>Endometrium 11 mm.</b>", k: "key", why: ">4 mm after menopause needs biopsy.", sec: "invest" },
        { t: "Outpatient endometrial (pipelle) biopsy", tier: 2, tat: 120, a: "<b>Endometrioid adenocarcinoma, grade 1.</b>", k: "key", why: "Pipelle is >90% sensitive.", sec: "invest" },
        { t: "Pelvic MRI, CXR, FBC, U&E, LFT", tier: 3, tat: 120, a: "<b>Uterus-confined, <50% myometrial invasion</b>; CXR clear.", k: "key", why: "Assesses local extent and spread.", sec: "invest" },
        { t: "CA-125 alone to decide if it is cancer", tier: 2, tat: 60, a: "Normal.", k: "low", why: "Histology, not a tumour marker, makes the diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "PMB", q: "She says it is only spotting and probably 'dryness'.", sec: "scenarios",
        teach: "Single episode of PMB or 'only spotting': still investigate — suspected-cancer referral if ≥55 (NICE). Labelling PMB as atrophy without imaging misses cancer. 6–19% of PMB is cancer.",
        options: [
          { t: "Suspected-cancer pathway: transvaginal ultrasound and biopsy", ok: true, why: "Any unexplained PMB at ≥55 needs urgent assessment.", ref: "NICE NG12" },
          { t: "Vaginal oestrogen cream for atrophy", ok: false, harm: 25, pit: "atrophy-label", why: "Atrophy cannot be assumed without imaging or biopsy." },
          { t: "Review if it happens again", ok: false, harm: 20, why: "Even a single episode needs investigation." },
          { t: "Tranexamic acid and reassure", ok: false, harm: 20, why: "This treats the symptom and misses the cancer." }
        ] },
      { type: "choose", tag: "Thickness", q: "TVUS shows endometrium 11 mm. Next?", sec: "invest",
        teach: "Endometrium >4 mm in a postmenopausal woman → biopsy (pipelle); if inconclusive or atypia, or pipelle fails (stenotic cervix) → hysteroscopy and D&C.",
        options: [
          { t: "Outpatient pipelle biopsy; hysteroscopy if inconclusive", ok: true, why: ">4 mm requires tissue diagnosis.", ref: "Merck 2026" },
          { t: "Repeat ultrasound in 6 months", ok: false, harm: 20, why: "11 mm needs a biopsy now." },
          { t: "Accept as normal for diabetes", ok: false, harm: 20, pit: "atrophy-label", why: ">4 mm is abnormal after menopause." },
          { t: "Hysterectomy without a diagnosis", ok: false, harm: 15, why: "Histology guides the operation." }
        ] },
      { type: "choose", tag: "Surgery", q: "Grade 1, uterus-confined, <50% invasion. What operation?", sec: "manage",
        teach: "Total hysterectomy + bilateral salpingo-oophorectomy, removed en bloc (no morcellation); minimally invasive preferred if uterus-confined (5-year survival ~90%). Grade 1–2 with <50% invasion: node risk <2%. Gynae-oncology surgery may need referral abroad.",
        options: [
          { t: "Total hysterectomy + BSO, removed en bloc (laparoscopic if available)", ok: true, why: "Standard curative surgery without spreading tumour.", ref: "Merck 2026" },
          { t: "Laparoscopic hysterectomy with morcellation", ok: false, harm: 25, pit: "morcellate", why: "Morcellation spreads tumour." },
          { t: "Radical surgery with full lymphadenectomy for everyone", ok: false, harm: 10, why: "Node risk is <2% in grade 1 with <50% invasion." },
          { t: "Progestin alone at 61", ok: false, harm: 15, why: "Fertility-sparing treatment is for young women wanting children." }
        ] },
      { type: "choose", tag: "Nodes", multi: true, q: "In which tumours are nodes (or sentinel nodes) assessed? Select all that apply.", sec: "manage",
        teach: "Nodes (pelvic + para-aortic, or bilateral sentinel nodes): grade 1–2 with >50% myometrial invasion, any grade 3, high-risk histology (serous, clear cell, carcinosarcoma), or enlarged nodes.",
        options: [
          { t: "Grade 1–2 with >50% myometrial invasion", ok: true, why: "Deep invasion raises nodal risk.", ref: "Merck 2026" },
          { t: "Any grade 3 tumour", ok: true, why: "High grade raises nodal risk." },
          { t: "Serous or clear cell histology", ok: true, why: "Type II tumours are often spread at diagnosis." },
          { t: "Grade 1 with <50% invasion and normal nodes", ok: false, harm: 10, why: "Node risk is under 2% here." }
        ] },
      { type: "choose", tag: "Niece", q: "Her niece, 38, has heavy irregular bleeding; the sister had colon cancer at 44.", sec: "populations",
        teach: "Genetic counselling/testing if <50 years, strong family history (endometrial, ovarian, colorectal) or Lynch. Lynch cancers occur 10–20 years earlier. Pre/perimenopausal: intermenstrual or heavy irregular bleeding >45 or with risk factors needs assessment.",
        options: [
          { t: "Genetic counselling for Lynch syndrome; low threshold to assess the niece's bleeding", ok: true, why: "Young colorectal cancer plus endometrial cancer suggests Lynch.", ref: "Merck 2026" },
          { t: "Reassure: the niece is too young", ok: false, harm: 20, pit: "missed-lynch", why: "Lynch cancers occur 10–20 years earlier." },
          { t: "Nothing: family history is irrelevant", ok: false, harm: 20, pit: "missed-lynch", why: "About 5% are inherited, half Lynch." },
          { t: "Hysterectomy for the niece now", ok: false, harm: 20, why: "Counselling and assessment come first." }
        ] },
      { type: "choose", tag: "Young", q: "A 35-year-old with grade 1 cancer, no myometrial invasion on MRI, wants children.", sec: "scenarios",
        teach: "Fertility-sparing: grade 1, no myometrial invasion on MRI — progestin alone (e.g. medroxyprogesterone, NEML) or LNG-IUD; 46–80% respond by 3 months; review by D&C.",
        options: [
          { t: "Progestin (medroxyprogesterone) or LNG-IUD with D&C review at 3 months", ok: true, why: "Fertility-sparing treatment is possible in this narrow group.", ref: "Merck 2026" },
          { t: "Hysterectomy is the only option", ok: false, harm: 15, why: "Fertility-sparing treatment is valid here." },
          { t: "Progestin without follow-up biopsy", ok: false, harm: 20, why: "Response must be checked by D&C." },
          { t: "Chemotherapy", ok: false, harm: 15, why: "Not indicated for grade 1 confined disease." }
        ] },
      { type: "choose", tag: "HRT", q: "A 52-year-old with a uterus asks for oestrogen-only HRT.", sec: "pearls",
        teach: "Unopposed oestrogen HRT with a uterus causes hyperplasia/cancer — add progestogen. Prevention: weight control; regular progestogen in PCOS.",
        options: [
          { t: "Combine oestrogen with a progestogen because she has a uterus", ok: true, why: "Progestogen protects the endometrium.", ref: "Merck 2026" },
          { t: "Oestrogen alone", ok: false, harm: 25, pit: "unopposed", why: "Unopposed oestrogen causes endometrial cancer." },
          { t: "Higher-dose oestrogen alone", ok: false, harm: 25, pit: "unopposed", why: "More unopposed oestrogen means more risk." },
          { t: "Refuse all HRT", ok: false, harm: 10, why: "Combined HRT is appropriate." }
        ] },
      { type: "choose", tag: "Tamoxifen", q: "A breast cancer survivor on tamoxifen for 3 years has light bleeding.", sec: "populations",
        teach: "Tamoxifen users: report any bleeding — risk rises after >2 years. Investigate as postmenopausal bleeding.",
        options: [
          { t: "Investigate promptly: tamoxifen over 2 years raises endometrial cancer risk", ok: true, why: "Any bleeding on tamoxifen needs assessment.", ref: "Merck 2026" },
          { t: "Expected side effect: reassure", ok: false, harm: 20, why: "Bleeding on tamoxifen may be endometrial cancer." },
          { t: "Stop tamoxifen and observe", ok: false, harm: 15, why: "The bleeding still needs investigation." },
          { t: "Vaginal oestrogen", ok: false, harm: 20, pit: "atrophy-label", why: "Investigate before treating as atrophy." }
        ] }
    ],
    debrief: "<ul><li>Any unexplained postmenopausal bleeding — even 'spotting' — at ≥55: suspected-cancer pathway. Ask directly; women may not report 'old blood'.</li><li>TVUS: >4 mm → pipelle biopsy; hysteroscopy if inconclusive.</li><li>Hysterectomy + BSO en bloc — never morcellate. Nodes if >50% invasion, grade 3, high-risk histology or enlarged nodes.</li><li>Young + family colorectal cancer → Lynch counselling.</li><li>Fertility-sparing progestin/LNG-IUD only in grade 1 without invasion, with D&C at 3 months. No unopposed oestrogen with a uterus; investigate bleeding on tamoxifen.</li></ul>"
  });

  /* ===================== 3. Oral cancer: a painless ulcer in a doma chewer ===================== */
  add({
    id: "oral-doma-cheek-ulcer", chapter: "oral-cancer", chapterTitle: "Oral Cancer (Mouth and Lip Squamous Cell Carcinoma)",
    title: "The painless cheek ulcer", teaser: "A 58-year-old farmer has chewed doma since boyhood. A painless ulcer on his cheek has had two courses of antibiotics and an antifungal gel over six weeks; now his ear aches and there is a neck lump. The consultant biopsies the ulcer, needles the lump (not cuts it), and protects his jaw before radiotherapy.", specialty: "ENT / Head and Neck Oncology", hue: 10, level: 3, diff: 5, band: 6,
    badge: "Painless Is Not Benign", diagnosis: "Squamous cell carcinoma of the buccal mucosa with neck node metastasis",
    patient: "Man, 58 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Weight: "−4 kg in 3 months", Pulse: "82", BP: "134/84", Temp: "36.8 °C" }, start: 70, target: 137,
    decay: { grace: 132, every: 15, drop: 2, why: "Every week of delay allows further nodal spread." },
    objectives: [
      { t: "Recognise cancer and biopsy without delay", stages: [3, 4] },
      { t: "Work up the neck and the whole aerodigestive tract", stages: [5, 6] },
      { t: "Choose surgery first and protect the jaw", stages: [7, 8] },
      { t: "Prevent recurrence and teach screening", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "repeat-antibiotics", t: "Repeated courses of antibiotics or antifungals for a persistent ulcer." },
      { id: "open-node", t: "Open biopsy of a neck node." },
      { id: "no-dental", t: "Radiotherapy without a dental check." },
      { id: "ear-only", t: "Treating referred ear pain as an ear problem." }
    ],
    intro: "<p>A <b>58-year-old farmer</b> has chewed <b>doma with tobacco</b> since boyhood. A <b>painless ulcer on his right cheek</b> has been present for <b>6 weeks</b> despite two antibiotic courses and an antifungal gel. Now his <b>right ear aches</b> and he has felt a <b>lump in his neck</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Habits", a: "<b>Doma with tobacco daily for 45 years; drinks ara.</b>", k: "key", min: 1, why: "Betel quid, tobacco and alcohol are the main risks.", sec: "glance" },
        { t: "Duration and pain", a: "<b>6 weeks; painless at first.</b>", k: "key", min: 1, why: "An ulcer over 2 weeks needs biopsy; painless does not mean benign.", sec: "scenarios" },
        { t: "Ear pain, trismus, weight", a: "<b>Right ear ache; mild trismus; lost 4 kg.</b>", k: "key", min: 1, why: "Referred otalgia, trismus and weight loss signal advanced disease.", sec: "presentation" },
        { t: "Swallowing, voice", a: "Normal.", k: "ok", min: 1, why: "Symptoms of a second primary would change work-up.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth including under the tongue", a: "<b>2.5 cm ulcer with a rolled, indurated border on the right buccal mucosa</b>; floor of mouth clear.", k: "key", min: 1, why: "Rolled indurated border is typical of SCC.", sec: "presentation" },
        { t: "Neck", a: "<b>2 cm firm node at level II on the right.</b>", k: "key", min: 1, why: "Nodal spread.", sec: "presentation" },
        { t: "Ears", a: "Ear canal and drum normal.", k: "key", min: 1, why: "A normal ear with otalgia means referred pain.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Incisional biopsy of the ulcer", tier: 3, tat: 120, a: "<b>Squamous cell carcinoma.</b>", k: "key", why: "Biopsy any suspicious area.", sec: "invest" },
        { t: "Fine-needle aspiration of the neck node", tier: 3, tat: 120, a: "<b>Metastatic SCC.</b>", k: "key", why: "FNA, not open biopsy, for a neck mass.", sec: "invest" },
        { t: "CT head and neck, chest imaging; laryngoscopy and oesophagoscopy", tier: 3, tat: 120, a: "Local tumour 3 cm, one node; no second primary; chest clear.", k: "key", why: "Stages the cancer and excludes a second primary.", sec: "invest" },
        { t: "Excision biopsy of the neck node", tier: 3, tat: 120, a: "—", k: "harm", why: "Open node biopsy compromises later treatment.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Ulcer", q: "Why was this ulcer mismanaged for 6 weeks?", sec: "pearls",
        teach: "Repeated courses of antibiotics/antifungals for a persistent ulcer cause delay. Ulcer, patch or lump >2 weeks → biopsy. Painless does not mean benign. Every health worker should look in the mouth of doma users.",
        options: [
          { t: "An ulcer over 2 weeks in a doma chewer needed biopsy, not more drugs", ok: true, why: "Repeated treatment courses delayed the diagnosis.", ref: "STG 17.8" },
          { t: "The antibiotic was the wrong one", ok: false, harm: 20, pit: "repeat-antibiotics", why: "Changing antibiotics continues the delay." },
          { t: "A stronger antifungal is needed", ok: false, harm: 20, pit: "repeat-antibiotics", why: "Biopsy comes first; more antifungals only delay it." },
          { t: "It is painless, so benign", ok: false, harm: 25, why: "Painless does not mean benign." }
        ] },
      { type: "choose", tag: "Ear", q: "His ear aches but the ear looks normal.", sec: "scenarios",
        teach: "Painful ear with normal ear exam in a smoker/chewer: referred otalgia — examine mouth and throat. Later features: pain, trismus, referred ear pain.",
        options: [
          { t: "Referred otalgia from the oral tumour", ok: true, why: "A normal ear with otalgia points to the mouth or throat.", ref: "Merck 2024" },
          { t: "Otitis media: ear drops", ok: false, harm: 15, pit: "ear-only", why: "The ear canal and drum are normal; the pain is referred." },
          { t: "Antibiotics for the ear", ok: false, harm: 15, pit: "ear-only", why: "The ear pain is referred from the oral tumour." },
          { t: "Ignore the ear pain", ok: false, harm: 10, why: "It signals local tumour spread." }
        ] },
      { type: "choose", tag: "Neck lump", q: "How should the neck lump be sampled?", sec: "invest",
        teach: "Neck mass: fine-needle aspiration — not open biopsy, which compromises treatment.",
        options: [
          { t: "Fine-needle aspiration", ok: true, why: "FNA samples without compromising later neck dissection.", ref: "Merck 2024" },
          { t: "Excise the node for histology", ok: false, harm: 25, pit: "open-node", why: "Open biopsy compromises treatment." },
          { t: "Incisional biopsy of the node", ok: false, harm: 25, pit: "open-node", why: "Open biopsy seeds tumour." },
          { t: "No sampling needed", ok: false, harm: 15, why: "Nodal status changes treatment." }
        ] },
      { type: "choose", tag: "Second primary", q: "Why scope the larynx and oesophagus?", sec: "invest",
        teach: "The whole upper aerodigestive tract is exposed to tobacco, so second primaries are common: direct laryngoscopy and oesophagoscopy.",
        options: [
          { t: "To exclude a second primary cancer from the same exposure", ok: true, why: "Field change affects the whole upper aerodigestive tract.", ref: "Merck 2024" },
          { t: "Not needed", ok: false, harm: 15, why: "Second primaries are common." },
          { t: "To stage the cheek tumour", ok: false, harm: 5, why: "CT stages it; endoscopy looks for another tumour." },
          { t: "Only if he coughs blood", ok: false, harm: 10, why: "Second primaries can be silent." }
        ] },
      { type: "choose", tag: "Treatment", q: "What is the primary treatment?", sec: "manage",
        teach: "Surgery first for most oral cavity cancers — primary radiation risks mandibular osteoradionecrosis. Neck dissection when nodal risk >15–20%. Postoperative radiotherapy or chemoradiation (cisplatin) for advanced disease or high-risk features. Radiotherapy usually needs referral abroad.",
        options: [
          { t: "Surgery with neck dissection and reconstruction, then postoperative radiotherapy ± cisplatin", ok: true, why: "Surgery first avoids primary-radiation osteoradionecrosis; nodes need adjuvant treatment.", ref: "Merck 2024" },
          { t: "Radiotherapy alone as first choice", ok: false, harm: 15, why: "Surgery is preferred; radiation risks osteoradionecrosis." },
          { t: "Palliative care only", ok: false, harm: 20, why: "This is potentially curable." },
          { t: "Vitamins and review", ok: false, harm: 25, why: "Invasive cancer needs treatment." }
        ] },
      { type: "choose", tag: "Teeth", q: "Before radiotherapy, what must happen?", sec: "manage",
        teach: "Before radiotherapy: dental assessment — scaling, fillings, extractions of unsalvageable teeth. Radiotherapy without dental check risks osteoradionecrosis (>60 Gy). Dental checks every 3–6 months afterwards.",
        options: [
          { t: "Dental assessment: scaling, fillings and extraction of unsalvageable teeth", ok: true, why: "Prevents osteoradionecrosis of the jaw.", ref: "Merck 2024" },
          { t: "Start radiotherapy now; fix teeth later", ok: false, harm: 25, pit: "no-dental", why: "Extractions after radiation risk osteoradionecrosis." },
          { t: "Remove all teeth routinely", ok: false, harm: 15, why: "Only unsalvageable teeth are extracted." },
          { t: "No dental input needed", ok: false, harm: 20, pit: "no-dental", why: "Osteoradionecrosis risk is high." }
        ] },
      { type: "choose", tag: "Refusal", q: "A different patient with early oral cancer refuses surgery.", sec: "scenarios",
        teach: "Patient refuses surgery: radiotherapy is an alternative.",
        options: [
          { t: "Offer radiotherapy as the alternative", ok: true, why: "Radiotherapy can still treat the cancer.", ref: "Merck 2024" },
          { t: "Discharge: nothing else can be done", ok: false, harm: 20, why: "Radiotherapy is an alternative." },
          { t: "Antibiotics and review", ok: false, harm: 20, pit: "repeat-antibiotics", why: "This does not treat cancer." },
          { t: "Herbal treatment", ok: false, harm: 20, why: "Not an evidence-based option." }
        ] },
      { type: "choose", tag: "Prevention", q: "What reduces his recurrence and protects others?", sec: "followup",
        teach: "Stop tobacco, doma and alcohol to prevent recurrence and second primaries. Lifelong ENT surveillance. Doma and tobacco users: opportunistic mouth examination at every visit.",
        options: [
          { t: "Stop doma, tobacco and alcohol; lifelong surveillance; mouth checks for all doma users", ok: true, why: "Removing risk prevents recurrence and second primaries.", ref: "STG 17.8" },
          { t: "Doma without tobacco is safe", ok: false, harm: 15, why: "Betel quid itself drives oral cancer in Asia." },
          { t: "Surveillance for 1 year only", ok: false, harm: 10, why: "Surveillance is lifelong." },
          { t: "Nothing more after surgery", ok: false, harm: 15, why: "Recurrence and second primaries are common." }
        ] }
    ],
    debrief: "<ul><li>Ulcer, red/white patch or lump >2 weeks in a doma/tobacco user → biopsy; painless is not benign; no repeated antibiotic/antifungal courses.</li><li>Otalgia with a normal ear = referred pain. Neck mass → FNA, never open biopsy.</li><li>CT, chest imaging, laryngoscopy/oesophagoscopy for a second primary.</li><li>Surgery first ± neck dissection, then adjuvant RT ± cisplatin (often abroad); dental work before radiotherapy.</li><li>Refuses surgery → radiotherapy. Stop doma, tobacco, alcohol; examine every doma user's mouth.</li></ul>"
  });

  /* ===================== 4. Tremor: not every shake is Parkinson ===================== */
  add({
    id: "tremor-teacher-asthma-levodopa", chapter: "tremor-adult", chapterTitle: "Tremor — Adults",
    title: "Levodopa for the wrong tremor", teaser: "A 56-year-old teacher with asthma has shaky hands when writing on the blackboard; a drink in the evening helps. A clinic labelled it Parkinson disease and started levodopa, which did nothing. The consultant classifies the tremor, checks the easy fixes, and chooses a drug that will not tighten his chest.", specialty: "Neurology", hue: 230, level: 3, diff: 5, band: 6,
    badge: "Rest, Posture or Target?", diagnosis: "Essential tremor, made worse by salbutamol and caffeine, in a patient with asthma",
    patient: "Man, 56 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "76", BP: "130/82", Temp: "36.6 °C", SpO2: "98%" }, start: 75, target: 74,
    decay: { grace: 69, every: 15, drop: 2, why: "Wrong drugs and missed triggers prolong disability." },
    objectives: [
      { t: "Classify the tremor and spot the wrong label", stages: [3, 4] },
      { t: "Remove triggers and check easy causes", stages: [5, 6] },
      { t: "Choose treatment that suits the patient", stages: [7, 8] },
      { t: "Recognise red flags and other tremors", stages: [9] }
    ],
    pitfalls: [
      { id: "all-parkinson", t: "Calling all tremor Parkinson." },
      { id: "no-drug-history", t: "Not asking about drugs and caffeine." },
      { id: "propranolol-asthma", t: "Propranolol in asthma." },
      { id: "benzo-daily", t: "Long-term daily benzodiazepine." }
    ],
    intro: "<p>A <b>56-year-old teacher</b> has had <b>shaky hands for 5 years</b>, worst when <b>writing on the blackboard or holding a cup</b>; an evening drink helps. His <b>mother had the same</b>. He has <b>asthma</b>. A clinic diagnosed <b>Parkinson disease</b> and started <b>levodopa–carbidopa</b> 3 months ago — no change.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "When does it shake?", a: "<b>Holding a cup, writing, arms out — not at rest in his lap.</b>", k: "key", min: 1, why: "Postural/action tremor points away from Parkinson disease.", sec: "glance" },
        { t: "Family and alcohol effect", a: "<b>Mother had it; alcohol eases it.</b>", k: "key", min: 1, why: "Familial tremor eased by alcohol suggests essential tremor.", sec: "overview" },
        { t: "Drugs and caffeine", a: "<b>Salbutamol inhaler 6–8 times a day; 6 cups of strong tea and coffee.</b>", k: "key", min: 1, why: "Salbutamol and caffeine enhance tremor.", sec: "overview" },
        { t: "Ara and withdrawal, thyroid symptoms", a: "Evening drink only; no withdrawal; no weight loss or heat intolerance.", k: "ok", min: 1, why: "Alcohol withdrawal and hyperthyroidism cause tremor.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tremor at rest, arms out, finger–nose", a: "<b>None at rest; both hands shake within 1–2 s of holding the arms out; mild with finger–nose.</b>", k: "key", min: 1, why: "Short latency postural tremor fits essential tremor.", sec: "presentation" },
        { t: "Tone, bradykinesia, gait, face", a: "<b>Normal tone; no slowness; normal gait and facial expression.</b>", k: "key", min: 1, why: "No parkinsonian signs.", sec: "presentation" },
        { t: "Chest", a: "Scattered wheeze.", k: "ok", min: 1, why: "Asthma is active — relevant to drug choice.", sec: "manage" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "TSH/T4, glucose", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Excludes thyroid and glucose causes.", sec: "invest" },
        { t: "Spiral drawing and handwriting sample", tier: 1, tat: 5, a: "Tremulous spiral in both hands.", k: "ok", why: "Documents action tremor.", sec: "invest" },
        { t: "Brain MRI", tier: 3, tat: 120, a: "Not indicated.", k: "low", why: "Imaging is for abrupt onset, rapid progression or focal signs.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "What kind of tremor is this?", sec: "presentation",
        teach: "Classify by when it happens. Essential tremor: postural/action, both arms, short latency (1–2 s), familial, eased by alcohol, normal tone and gait. Parkinson: rest tremor, one side first, rigidity, bradykinesia, re-emergent after 8–9 s.",
        options: [
          { t: "Essential tremor (postural/action), enhanced by salbutamol and caffeine", ok: true, why: "Bilateral action tremor, familial, alcohol-responsive, no parkinsonian signs.", ref: "Merck 2026" },
          { t: "Parkinson disease: increase levodopa", ok: false, harm: 20, pit: "all-parkinson", why: "No rest tremor, rigidity or slowness." },
          { t: "Cerebellar tremor", ok: false, harm: 10, why: "No marked intention tremor or ataxia." },
          { t: "Functional tremor", ok: false, harm: 10, why: "Consistent pattern with a family history." }
        ] },
      { type: "choose", tag: "Levodopa", q: "What about the levodopa?", sec: "pearls",
        teach: "Calling all tremor Parkinson means wrong drug and alarm. Levodopa is for parkinsonian tremor; re-examine later as the diagnosis can change (ET–Parkinson overlap).",
        options: [
          { t: "Stop levodopa: the diagnosis was wrong; re-examine at follow-up", ok: true, why: "Levodopa does not treat essential tremor.", ref: "Merck 2026" },
          { t: "Double the levodopa", ok: false, harm: 20, pit: "all-parkinson", why: "This is not Parkinson disease." },
          { t: "Add a dopamine agonist", ok: false, harm: 20, pit: "all-parkinson", why: "Wrong diagnosis, wrong drug class." },
          { t: "Continue it indefinitely", ok: false, harm: 15, why: "It gives side effects without benefit." }
        ] },
      { type: "choose", tag: "Triggers", multi: true, q: "What simple changes come first? Select all that apply.", sec: "manage",
        teach: "Remove triggers: caffeine, sleep loss, offending drugs. Not asking about drugs/caffeine misses an easy fix. Optimise asthma control so salbutamol is needed less.",
        options: [
          { t: "Cut caffeine (tea and coffee)", ok: true, why: "Caffeine enhances tremor.", ref: "Merck 2026" },
          { t: "Improve asthma control so he needs less salbutamol", ok: true, why: "Frequent salbutamol enhances tremor." },
          { t: "Practical aids: weighted cutlery, cups with lids", ok: true, why: "Practical aids reduce disability in daily tasks." },
          { t: "Drink alcohol regularly to control it", ok: false, harm: 15, why: "Alcohol eases tremor but is not recommended (misuse)." }
        ] },
      { type: "choose", tag: "Easy causes", q: "Why check thyroid and glucose in every new tremor?", sec: "glance",
        teach: "Always check drugs, caffeine, alcohol (and withdrawal), thyroid, glucose and anxiety.",
        options: [
          { t: "Hyperthyroidism and hypoglycaemia are treatable causes", ok: true, why: "Missing them misses an easy fix.", ref: "Merck 2026" },
          { t: "Not needed for a family history", ok: false, harm: 10, pit: "no-drug-history", why: "Treatable causes can coexist." },
          { t: "Only if he loses weight", ok: false, harm: 10, why: "Check routinely in new tremor." },
          { t: "To diagnose Parkinson disease", ok: false, harm: 10, why: "These tests exclude other causes." }
        ] },
      { type: "choose", tag: "Drug", q: "The tremor limits his teaching. He has asthma. Primidone and topiramate are not on the NEML.", sec: "scenarios",
        teach: "Treat ET only if it affects function. First line: propranolol (avoid in asthma, bradycardia) or primidone. Second line: topiramate, gabapentin. ET patient with asthma: avoid propranolol. Gabapentin is on the NEML.",
        options: [
          { t: "Avoid propranolol; gabapentin (NEML) or primidone if obtainable", ok: true, why: "Propranolol can worsen asthma.", ref: "Merck 2026" },
          { t: "Propranolol (NEML 40 mg tablets)", ok: false, harm: 25, pit: "propranolol-asthma", why: "Beta-blockers are avoided in asthma." },
          { t: "Daily diazepam long-term", ok: false, harm: 20, pit: "benzo-daily", why: "Dependence and cognitive harm." },
          { t: "Levodopa", ok: false, harm: 15, pit: "all-parkinson", why: "Levodopa does not treat essential tremor." }
        ] },
      { type: "choose", tag: "Refractory", q: "Years later, disabling tremor despite medicines.", sec: "manage",
        teach: "Refractory, disabling ET: thalamic deep brain stimulation, thalamotomy, or focused ultrasound (referral). Benzodiazepine add-on short term only.",
        options: [
          { t: "Referral for deep brain stimulation, thalamotomy or focused ultrasound", ok: true, why: "Surgery helps refractory disabling tremor.", ref: "Merck 2026" },
          { t: "Daily benzodiazepine for life", ok: false, harm: 20, pit: "benzo-daily", why: "Long-term daily use causes dependence." },
          { t: "Accept it: nothing else exists", ok: false, harm: 10, why: "Deep brain stimulation and other surgical options exist." },
          { t: "Start levodopa", ok: false, harm: 15, pit: "all-parkinson", why: "Not for essential tremor." }
        ] },
      { type: "choose", tag: "Red flag", q: "A different patient: sudden one-sided tremor with clumsiness.", sec: "scenarios",
        teach: "Red flags: abrupt onset, age <50 without family history, other neuro signs, tachycardia + agitation. Sudden one-sided tremor with clumsiness: stroke/structural lesion — urgent CT/MRI. Young person with tremor + liver disease or behaviour change: Wilson disease.",
        options: [
          { t: "Urgent CT/MRI for stroke or a structural lesion", ok: true, why: "Abrupt focal tremor is a red flag.", ref: "Merck 2026" },
          { t: "Propranolol trial", ok: false, harm: 20, why: "A structural cause must be excluded first." },
          { t: "Reassure: essential tremor", ok: false, harm: 25, why: "Abrupt unilateral onset is not essential tremor." },
          { t: "Review in 6 months", ok: false, harm: 20, why: "A stroke needs urgent assessment." }
        ] }
    ],
    debrief: "<ul><li>Classify by when it shakes: rest = Parkinson; posture/action = physiologic or essential; near target = cerebellar.</li><li>ET: bilateral action tremor, 1–2 s latency, familial, eased by alcohol, normal tone. Stop wrongly started levodopa.</li><li>Always check drugs (salbutamol), caffeine, alcohol/withdrawal, thyroid, glucose.</li><li>Treat ET only if it limits function: propranolol (not in asthma) or primidone; gabapentin (NEML) second line; no long-term daily benzodiazepine; DBS/focused ultrasound if refractory.</li><li>Abrupt one-sided tremor → urgent imaging; young + liver/behaviour change → Wilson.</li></ul>"
  });

  /* ===================== 5. Spondylolysis in a young athlete — and the older slip that steals the bladder ===================== */
  add({
    id: "spondy-archer-teen-back", chapter: "spondylolisthesis", chapterTitle: "Spondylolysis and Spondylolisthesis",
    title: "The young archer's back", teaser: "A 15-year-old who trains for the national archery and football squads has three weeks of low back pain worse with sport, and tight hamstrings. His X-ray is normal and the coach says it is a strain. The consultant catches the stress fracture early — and later, in another patient, recognises the slip that threatens the bladder.", specialty: "Orthopaedics / Sports Medicine", hue: 60, level: 3, diff: 5, band: 6,
    badge: "Not Just a Strain", diagnosis: "Acute L5 pars interarticularis stress fracture (spondylolysis) in an adolescent athlete",
    patient: "Boy, 15 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "68", BP: "112/70", Temp: "36.6 °C", Pain: "6/10 on activity" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Continued sport stops an acute pars fracture from healing." },
    objectives: [
      { t: "Suspect a pars injury despite a normal X-ray", stages: [3, 4] },
      { t: "Treat non-operatively and know when to brace", stages: [5, 6] },
      { t: "Grade slips and know surgical indications", stages: [7, 8] },
      { t: "Recognise stenosis and cauda equina", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "strain-label", t: "Dismissing an adolescent athlete's back pain as strain." },
      { id: "brace-chronic", t: "Bracing long-standing pain." },
      { id: "vascular-label", t: "Calling calf pain 'vascular' without checking position effect." },
      { id: "cauda-missed", t: "Missing cauda equina symptoms." }
    ],
    intro: "<p>A <b>15-year-old</b> trains daily for <b>archery and football</b>. For <b>3 weeks</b> he has had <b>central low back pain worse with sport</b>, better with rest, and his hamstrings feel tight. A <b>lumbar X-ray was normal</b>; the coach calls it a strain.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain pattern", a: "<b>Central low back pain into the buttocks, worse on arching back (drawing the bow, kicking), better with rest.</b>", k: "key", min: 1, why: "Repeated hyperextension loads the pars.", sec: "presentation" },
        { t: "Onset", a: "<b>Sudden onset 3 weeks ago during training.</b>", k: "key", min: 1, why: "Sudden onset suggests a recent pars fracture that may heal with bracing.", sec: "manage" },
        { t: "Leg symptoms, bladder, bowel", a: "None.", k: "key", min: 1, why: "Nerve symptoms and red flags change urgency.", sec: "presentation" },
        { t: "Fever, night pain, weight loss", a: "None.", k: "ok", min: 1, why: "These would suggest infection or tumour.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Back and hamstrings", a: "<b>Pain on lumbar extension; tight hamstrings.</b>", k: "key", min: 1, why: "Typical of spondylolysis.", sec: "presentation" },
        { t: "Neurological examination", a: "Normal.", k: "key", min: 1, why: "No nerve compression.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "MRI lumbar spine", tier: 3, tat: 120, a: "<b>Early L5 pars stress fracture with marrow oedema; no slip.</b>", k: "key", why: "MRI shows early stress injury before X-ray changes, without radiation.", sec: "invest" },
        { t: "Lateral and oblique X-ray review", tier: 2, tat: 30, a: "No slip; pars defect not visible yet.", k: "ok", why: "X-ray grades slips but misses early injury.", sec: "invest" },
        { t: "Repeat CT every month", tier: 3, tat: 120, a: "—", k: "harm", why: "Repeated CT adds radiation in a teenager without changing management.", sec: "conflicts" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "The X-ray was normal. What is the diagnosis?", sec: "scenarios",
        teach: "14-year-old gymnast, 3 weeks of back pain, X-ray normal: MRI for early pars stress injury; stop the sport; physiotherapy; brace if acute fracture. Dismissing an adolescent athlete's back pain as strain misses a pars fracture.",
        options: [
          { t: "Acute L5 spondylolysis (pars stress fracture)", ok: true, why: "Sport-related extension pain with MRI marrow oedema at the pars.", ref: "AAOS OrthoInfo" },
          { t: "Muscle strain: carry on training", ok: false, harm: 20, pit: "strain-label", why: "This misses a pars fracture." },
          { t: "Disc herniation", ok: false, harm: 10, why: "No dermatomal leg pain; MRI shows a pars injury." },
          { t: "Ankylosing spondylitis", ok: false, harm: 10, why: "Pain is mechanical and sport-related." }
        ] },
      { type: "choose", tag: "Imaging", q: "Why MRI rather than repeated X-rays?", sec: "invest",
        teach: "MRI shows nerve compression and a pars stress reaction before a fracture is visible, without radiation. CT shows bone best but adds radiation; SPECT is now rarely used.",
        options: [
          { t: "MRI shows early stress injury before X-ray change, without radiation", ok: true, why: "Early detection allows healing.", ref: "AAOS OrthoInfo" },
          { t: "MRI is only for surgery planning", ok: false, harm: 10, why: "It diagnoses early injury." },
          { t: "Repeat X-ray weekly until it shows", ok: false, harm: 15, pit: "strain-label", why: "Waiting lets him keep training on a fracture." },
          { t: "No imaging: rest will tell", ok: false, harm: 15, pit: "strain-label", why: "Diagnosis guides bracing and return to sport." }
        ] },
      { type: "choose", tag: "Treatment", multi: true, q: "What is the non-operative plan? Select all that apply.", sec: "manage",
        teach: "Rest from sports that stress the lower back; NSAIDs such as ibuprofen; physiotherapy — lumbar stabilisation, hamstring stretching, core strengthening; brace for a sudden-onset (recent) pars fracture to allow healing.",
        options: [
          { t: "Stop archery and football for a period", ok: true, why: "Removing extension loading lets the pars heal.", ref: "AAOS OrthoInfo" },
          { t: "Ibuprofen for pain", ok: true, why: "NSAIDs are first line for pain." },
          { t: "Physiotherapy: core stabilisation and hamstring stretching", ok: true, why: "Restores flexibility and support." },
          { t: "Keep training through the pain", ok: false, harm: 20, pit: "strain-label", why: "Loading prevents healing." }
        ] },
      { type: "choose", tag: "Brace", q: "Does he need a brace?", sec: "conflicts",
        teach: "Brace for an acute pars fracture in an athlete (sudden onset) to allow healing — not for long-standing pain, where the pars will not heal.",
        options: [
          { t: "Yes: sudden-onset acute fracture can heal with a brace", ok: true, why: "Recent fractures have healing potential.", ref: "AAOS OrthoInfo" },
          { t: "No athlete ever needs a brace", ok: false, harm: 10, why: "Acute pars fractures in athletes benefit from bracing." },
          { t: "Brace everyone with back pain for years", ok: false, harm: 15, pit: "brace-chronic", why: "Long-standing pain does not heal with bracing." },
          { t: "Surgery instead", ok: false, harm: 15, why: "Non-operative care comes first." }
        ] },
      { type: "choose", tag: "Grade", q: "Another child, 12, has a slip of 60% on lateral X-ray and tight hamstrings.", sec: "overview",
        teach: "Grades: I 0–25%, II 25–50%, III 50–75%, IV 75–100%. Grade III slip in a 12-year-old → spine surgeon. Slips progress most during the growth spurt.",
        options: [
          { t: "Grade III: refer to a spine surgeon", ok: true, why: "A slip over 50% is high-grade.", ref: "AAOS OrthoInfo" },
          { t: "Grade I: physiotherapy only", ok: false, harm: 20, why: "A 60% slip is grade III, which is high-grade." },
          { t: "Brace and review in a year", ok: false, harm: 15, why: "High-grade slips need surgical opinion." },
          { t: "No follow-up needed", ok: false, harm: 20, why: "Slips can progress during growth." }
        ] },
      { type: "choose", tag: "Surgery", q: "Which are surgical indications?", sec: "manage",
        teach: "Surgery: high-grade (>50%) slip, progressing slip, symptomatic nerve compression, or pain despite non-operative treatment. Spinal fusion ± decompression; pars repair for less severe slips. Incidental grade I slip without pain: reassure.",
        options: [
          { t: "High-grade or progressing slip, nerve compression, or pain despite good non-operative care", ok: true, why: "These are the listed indications.", ref: "AAOS OrthoInfo" },
          { t: "Any incidental grade I slip on a CT", ok: false, harm: 15, why: "Incidental painless grade I slips need only reassurance." },
          { t: "All athletes with spondylolysis", ok: false, harm: 15, why: "Most recover without surgery." },
          { t: "Parental anxiety alone", ok: false, harm: 10, why: "Parental anxiety alone is not a surgical indication." }
        ] },
      { type: "choose", tag: "Calf pain", q: "A 65-year-old woman has calf pain on walking, eased by sitting or leaning on a shopping trolley; pulses normal.", sec: "pearls",
        teach: "Neurogenic claudication (degenerative L4–L5 slip, women >50): pain on walking/standing, relieved by sitting or bending forward. Vascular claudication eases with standing still and has absent pulses. MRI; physiotherapy; surgical opinion if disabling.",
        options: [
          { t: "Neurogenic claudication from degenerative spondylolisthesis: MRI and physiotherapy", ok: true, why: "Relief by sitting/flexing with normal pulses points to spinal stenosis.", ref: "Merck 2026" },
          { t: "Peripheral arterial disease", ok: false, harm: 15, pit: "vascular-label", why: "Pulses are normal and flexion relieves it." },
          { t: "Muscle cramps", ok: false, harm: 10, why: "The postural relief points to stenosis." },
          { t: "DVT", ok: false, harm: 10, why: "Symptoms are activity-related and relieved by sitting." }
        ] },
      { type: "choose", tag: "Emergency", q: "She returns with new urinary retention and saddle numbness.", sec: "scenarios",
        teach: "Saddle anaesthesia, bladder or bowel dysfunction, leg weakness = cauda equina syndrome: emergency surgical referral. Missing it causes permanent incontinence.",
        options: [
          { t: "Cauda equina syndrome: emergency MRI and surgical referral", ok: true, why: "Delay causes permanent incontinence.", ref: "Merck 2026" },
          { t: "Catheterise and review in clinic", ok: false, harm: 25, pit: "cauda-missed", why: "Cauda equina needs emergency surgery." },
          { t: "UTI: antibiotics", ok: false, harm: 25, pit: "cauda-missed", why: "Saddle numbness is neurological." },
          { t: "Increase analgesia", ok: false, harm: 25, pit: "cauda-missed", why: "This misses an emergency." }
        ] }
    ],
    debrief: "<ul><li>Adolescent athlete with extension-related back pain and tight hamstrings = pars stress fracture until proven otherwise; X-ray may be normal — MRI.</li><li>Stop the provoking sport, ibuprofen, physiotherapy (core, hamstrings); brace only an acute fracture.</li><li>Grades I–IV by 25% steps; >50%, progression, nerve compression or failed non-operative care → spine surgeon; incidental painless grade I → reassure.</li><li>Older woman with leg pain on walking eased by sitting = neurogenic claudication (degenerative slip).</li><li>Saddle numbness or bladder change = cauda equina emergency.</li></ul>"
  });
})();
