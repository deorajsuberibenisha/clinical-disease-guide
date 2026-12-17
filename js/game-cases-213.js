/* Clinical Quest cases, set 213 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   endometriosis, symptomatic fibroids, menopause HRT, PCOS, adolescent heavy menstrual bleeding.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Endometriosis ===================== */
  add({
    id: "endometriosis-worsening-periods", chapter: "endometriosis-dysmenorrhoea", chapterTitle: "Painful Periods and Endometriosis",
    title: "Period pain getting worse", teaser: "A 27-year-old has two years of worsening period pain, pain with intercourse and painful bowel movements during periods. Ibuprofen no longer helps; she has been trying to conceive for a year.", specialty: "Gynaecology", hue: 330, level: 3, diff: 2, band: 3,
    badge: "Worsening, Not Primary", diagnosis: "Suspected endometriosis",
    patient: "Woman, 27", setting: "District hospital gynae OPD, Mongar",
    vitals: { T: "36.7 °C", HR: "80", BP: "112/72", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Separate primary from secondary", stages: [3] },
      { t: "Treat and investigate", stages: [4] },
      { t: "Primary dysmenorrhoea and red flags", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "red-flag", t: "Calling acute pelvic pain dysmenorrhoea." },
      { id: "dismiss", t: "Dismissing progressive pain as normal." }
    ],
    intro: "<p>A 27-year-old has <b>2 years of worsening period pain</b>; ibuprofen no longer helps.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain pattern", a: "<b>Deep pain with intercourse; painful bowel movements during periods.</b>", k: "key", why: "Deep dyspareunia and dyschezia point to endometriosis.", sec: "presentation" },
        { t: "Fertility", a: "Trying to conceive for 1 year.", k: "ok", why: "Infertility is an endometriosis feature.", sec: "glance" },
        { t: "Fever, discharge, missed period", a: "None.", k: "ok", why: "These suggest PID or ectopic.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pelvic exam", a: "<b>Tender nodules behind the uterus; uterus less mobile.</b>", k: "key", why: "Nodules and a fixed uterus suggest endometriosis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pregnancy test, transvaginal ultrasound", tier: 2, tat: 240, a: "<b>Negative; 4 cm left ovarian endometrioma.</b>", k: "key", why: "Ultrasound shows endometrioma, fibroids, adenomyosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Think endometriosis: worsening pain, deep dyspareunia, painful bowel/bladder with periods, infertility. Affects ~18% of women of reproductive age.",
        options: [
          { t: "Suspected endometriosis with endometrioma", ok: true, why: "Progressive pain, dyspareunia, dyschezia, subfertility, endometrioma.", ref: "Dysmenorrhoea chapter [2]" },
          { t: "Primary dysmenorrhoea", ok: false, harm: 20, pit: "dismiss", why: "Primary starts within a year of menarche and responds to NSAIDs." },
          { t: "IBS", ok: false, harm: 15, why: "Her bowel pain is cyclical with periods." },
          { t: "Normal period pain", ok: false, harm: 25, pit: "dismiss", why: "Worsening pain with these features is not normal." }
        ] },
      { type: "choose", tag: "Plan", q: "Management?", sec: "manage", heal: 15,
        teach: "Endometriosis: NSAIDs; continuous combined pill or progestin first line. Laparoscopy to confirm and treat when medical treatment fails or for fertility planning. Infertility → specialist referral.",
        options: [
          { t: "Gynaecology/fertility referral for laparoscopy since she wants pregnancy; NSAID for pain", ok: true, why: "Hormonal suppression prevents conception; fertility needs specialist care.", ref: "Dysmenorrhoea chapter [2]" },
          { t: "Continuous combined pill while trying to conceive", ok: false, harm: 20, why: "The pill prevents the pregnancy she wants." },
          { t: "Reassure; no follow-up", ok: false, harm: 25, pit: "dismiss", why: "Endometriosis is often diagnosed years late." },
          { t: "Antibiotics for PID", ok: false, harm: 20, why: "There is no fever or discharge to suggest PID." }
        ] },
      { type: "choose", tag: "Teen", scene: "<p>A <b>15-year-old</b> has cramps on day 1–2 of each period since 6 months after menarche; exam normal.</p>", q: "Treatment?", sec: "manage",
        teach: "Primary dysmenorrhoea: NSAID started 24–48 h before and continued 1–2 days into the period; combined pill if insufficient or contraception wanted; heat pad (avoid burns), exercise.",
        options: [
          { t: "Ibuprofen or mefenamic acid from 1–2 days before the period; heat pad; pill if not enough", ok: true, why: "Prostaglandin-driven cramps respond to early NSAIDs.", ref: "Dysmenorrhoea chapter [1]" },
          { t: "Laparoscopy", ok: false, harm: 20, why: "Primary dysmenorrhoea with normal exam needs no surgery." },
          { t: "Codeine every period", ok: false, harm: 20, why: "NSAIDs are first line for primary dysmenorrhoea." },
          { t: "Miss school during periods", ok: false, harm: 15, why: "Treat so she can attend school." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>A woman has <b>sudden severe pelvic pain</b> and a <b>missed period</b>.</p>", q: "Think?", sec: "ddx",
        teach: "Red flags: sudden new pain, constant pain, fever, pus discharge, peritonitis — not dysmenorrhoea. Sudden severe pain + missed period = ectopic pregnancy.",
        options: [
          { t: "Ectopic pregnancy until proven otherwise — pregnancy test, urgent assessment", ok: true, why: "Sudden pain with a missed period is a red flag.", ref: "Dysmenorrhoea chapter" },
          { t: "Period pain — ibuprofen", ok: false, harm: 40, pit: "red-flag", why: "Sudden new pain is not dysmenorrhoea." },
          { t: "Endometriosis — start the pill", ok: false, harm: 35, pit: "red-flag", why: "Exclude ectopic pregnancy first." },
          { t: "Review next month", ok: false, harm: 40, pit: "red-flag", why: "Ectopic rupture can kill." }
        ] }
    ],
    debrief: `<ul><li><b>Primary:</b> within a year of menarche, normal exam, NSAIDs work.</li>
      <li><b>Endometriosis:</b> worsening pain, deep dyspareunia, dyschezia, infertility.</li>
      <li><b>Pill/progestin first</b> — but refer if trying to conceive.</li>
      <li><b>Sudden pain + missed period</b> = ectopic.</li></ul>`
  });

  /* ===================== 2. Fibroids ===================== */
  add({
    id: "fibroids-heavy-hb-86", chapter: "fibroids-adult", chapterTitle: "Uterine Fibroids (Leiomyomas)",
    title: "Heavy periods, Hb 8.6", teaser: "A 42-year-old with heavy periods has Hb 8.6 and a 16-week-size irregular uterus. Multiple intramural fibroids; family complete. Iron, tranexamic acid — then surgery.", specialty: "Gynaecology", hue: 345, level: 3, diff: 2, band: 3,
    badge: "Iron Then Operate", diagnosis: "Symptomatic intramural fibroids with iron-deficiency anaemia",
    patient: "Woman, 42", setting: "District hospital gynae OPD, Samtse",
    vitals: { HR: "98", BP: "116/70", T: "36.8 °C", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Confirm fibroids and exclude mimics", stages: [3] },
      { t: "Medical treatment", stages: [4] },
      { t: "Definitive and pregnancy issues", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Tranexamic acid dose errors." },
      { id: "nsaid-preg", t: "NSAIDs after 20 weeks." }
    ],
    intro: "<p>A 42-year-old has <b>heavy periods with clots</b> for a year and feels tired.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Bleeding, pressure, family", a: "<b>Floods through pads; frequency of urine; family complete.</b>", k: "key", why: "Heavy periods and pressure are fibroid symptoms.", sec: "presentation" },
        { t: "Postmenopausal growth", a: "Still menstruating.", k: "ok", why: "Rapid growth after menopause raises sarcoma concern.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen/pelvis", a: "<b>16-week-size irregular uterus.</b>", k: "key", why: "An enlarged irregular uterus suggests fibroids.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb, pregnancy test, ultrasound", tier: 2, tat: 240, a: "<b>Hb 8.6; test negative; multiple intramural fibroids.</b>", k: "key", why: "Pregnancy test, Hb, ultrasound for size and location.", sec: "invest" },
        { t: "Endometrial sampling", tier: 3, tat: 4320, a: "Benign.", k: "ok", why: "Sample if 45+ or risk factors.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "scenarios",
        teach: "Fibroids: heavy/prolonged periods, anaemia, pressure, enlarged irregular uterus. Adenomyosis: diffuse tender bulky uterus.",
        options: [
          { t: "Symptomatic intramural fibroids with anaemia", ok: true, why: "Heavy periods, irregular 16-week uterus, fibroids on scan.", ref: "Fibroids chapter" },
          { t: "Pregnancy", ok: false, harm: 15, why: "The pregnancy test is negative." },
          { t: "Adenomyosis", ok: false, harm: 10, why: "Adenomyosis gives a diffuse bulky uterus, not irregular fibroids." },
          { t: "Ovarian cancer", ok: false, harm: 15, why: "The masses are uterine on ultrasound." }
        ] },
      { type: "choose", tag: "Medical", q: "Now?", sec: "manage", heal: 15,
        teach: "Heavy bleeding: tranexamic acid 1 g TDS during menses, NSAID, hormonal methods; iron 60–120 mg elemental for anaemia.",
        options: [
          { t: "Oral iron; tranexamic acid 1 g TDS during menses; ibuprofen 400 mg TDS", ok: true, why: "Corrects anaemia and reduces bleeding while surgery is planned.", ref: "Fibroids chapter" },
          { t: "Tranexamic acid 10 g TDS", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: tranexamic acid is 1 g TDS." },
          { t: "No iron — surgery will fix it", ok: false, harm: 20, why: "Correct anaemia before surgery." },
          { t: "Ulipristal", ok: false, harm: 10, why: "Ulipristal is not on the NEML." }
        ] },
      { type: "choose", tag: "Definitive", q: "Family complete. Definitive?", sec: "manage",
        teach: "Fertility wish: myomectomy. Completed family/severe: hysterectomy (referral hospital). Submucosal: hysteroscopic resection. LNG-IUS less effective with a distorted cavity.",
        options: [
          { t: "Hysterectomy at the referral hospital after correcting Hb", ok: true, why: "Family complete with large symptomatic fibroids.", ref: "Fibroids chapter; Bhutan note" },
          { t: "Myomectomy to preserve fertility", ok: false, harm: 10, why: "Myomectomy is for those wanting fertility." },
          { t: "LNG-IUS alone", ok: false, harm: 15, why: "Less effective with a distorted cavity." },
          { t: "Leave it — fibroids always shrink", ok: false, harm: 20, why: "They shrink after menopause, not now; she is anaemic." }
        ] },
      { type: "choose", tag: "Pregnant", scene: "<p>A woman at <b>24 weeks</b> with a known fibroid has <b>severe localised pain</b>: red degeneration.</p>", q: "Analgesia?", sec: "manage",
        teach: "Red degeneration in pregnancy: analgesia (paracetamol, opioids; avoid NSAIDs after 20 weeks), rest.",
        options: [
          { t: "Paracetamol ± opioid and rest; no NSAIDs after 20 weeks", ok: true, why: "NSAIDs are avoided after 20 weeks.", ref: "Fibroids chapter" },
          { t: "Ibuprofen 400 mg TDS", ok: false, harm: 30, pit: "nsaid-preg", why: "Avoid NSAIDs after 20 weeks." },
          { t: "Myomectomy now", ok: false, harm: 30, why: "Red degeneration is treated with analgesia and rest." },
          { t: "Deliver the baby now", ok: false, harm: 35, why: "Analgesia and rest are the treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Heavy periods + irregular enlarged uterus</b> → ultrasound; pregnancy test.</li>
      <li><b>Iron + tranexamic acid 1 g TDS</b> + NSAID.</li>
      <li><b>Family complete:</b> hysterectomy; fertility: myomectomy.</li>
      <li><b>Red degeneration:</b> paracetamol/opioid, no NSAIDs after 20 weeks.</li></ul>`
  });

  /* ===================== 3. Menopause ===================== */
  add({
    id: "menopause-flushes-teacher-51", chapter: "menopause-adult", chapterTitle: "Menopause & Perimenopause",
    title: "Ten flushes a day", teaser: "A 51-year-old teacher has ten hot flushes a day and poor sleep; her last period was 8 months ago. She has a uterus and no contraindications. No FSH test needed.", specialty: "Gynaecology", hue: 20, level: 3, diff: 2, band: 3,
    badge: "Progestogen Protects", diagnosis: "Perimenopausal vasomotor symptoms",
    patient: "Woman, 51", setting: "District hospital NCD/gynae OPD, Thimphu",
    vitals: { BP: "124/78", HR: "76", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Diagnose clinically", stages: [3] },
      { t: "Choose HRT safely", stages: [4] },
      { t: "Non-hormonal and POI", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "unopposed", t: "Oestrogen alone with a uterus." },
      { id: "fsh", t: "Unnecessary FSH tests over 45." }
    ],
    intro: "<p>A 51-year-old teacher has <b>10 hot flushes a day and poor sleep</b>; last period 8 months ago.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Contraindications", a: "<b>No breast cancer, previous clots or stroke.</b>", k: "key", why: "Check for contraindications before HRT.", sec: "manage" },
        { t: "Uterus, mood, vaginal symptoms", a: "Has a uterus; low mood with poor sleep.", k: "ok", why: "A uterus means a progestogen is needed.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "BP, weight", a: "<b>BP 124/78; BMI 25.</b>", k: "key", why: "BP and weight before HRT.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "FSH needed?", tier: 1, tat: 5, a: "<b>No — over 45 with symptoms.</b>", k: "key", why: "No FSH test is needed over 45 with symptoms.", sec: "glance" },
        { t: "Screening up to date", tier: 1, tat: 5, a: "Cervical screen done last year.", k: "ok", why: "Breast and cervical screening up to date.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Over 45 with symptoms — no FSH needed. Perimenopause = irregular periods + symptoms; menopause = 12 months after last period.",
        options: [
          { t: "Perimenopause with vasomotor symptoms (clinical diagnosis)", ok: true, why: "Age 51, flushes, last period 8 months ago.", ref: "Menopause chapter [1]" },
          { t: "Check FSH before deciding", ok: false, harm: 10, pit: "fsh", why: "No FSH test is needed over 45 with symptoms." },
          { t: "Phaeochromocytoma", ok: false, harm: 15, why: "Rare; typical menopausal picture." },
          { t: "Menopause confirmed (12 months)", ok: false, harm: 10, why: "Only 8 months since last period: perimenopause." }
        ] },
      { type: "choose", tag: "HRT", q: "Regimen?", sec: "manage", heal: 15,
        teach: "HRT: oestrogen + progestogen if uterus present (cyclical if perimenopausal, continuous after 12 months). Conjugated oestrogen 0.625 mg daily + medroxyprogesterone 10 mg for 12–14 days each month; review at 3 months.",
        options: [
          { t: "Conjugated oestrogen 0.625 mg daily + medroxyprogesterone 10 mg for 12–14 days/month; review 3 months", ok: true, why: "Cyclical combined HRT protects the endometrium.", ref: "Menopause chapter" },
          { t: "Conjugated oestrogen alone", ok: false, harm: 35, pit: "unopposed", why: "Oestrogen alone only after hysterectomy." },
          { t: "Conjugated oestrogen 6.25 mg daily", ok: false, harm: 35, why: "Tenfold error: 0.3–0.625 mg daily." },
          { t: "Continuous combined now", ok: false, harm: 10, why: "Cyclical while perimenopausal; continuous after 12 months." }
        ] },
      { type: "choose", tag: "No HRT", scene: "<p>A woman with <b>past breast cancer</b> has severe flushes.</p>", q: "Option?", sec: "manage",
        teach: "Contraindication to HRT → non-hormonal: venlafaxine 37.5–75 mg, gabapentin 300 mg up to TDS, CBT.",
        options: [
          { t: "Non-hormonal: venlafaxine or gabapentin, CBT", ok: true, why: "HRT is contraindicated after breast cancer.", ref: "Menopause chapter" },
          { t: "Combined HRT", ok: false, harm: 35, why: "Breast cancer is a contraindication." },
          { t: "Oestrogen alone", ok: false, harm: 35, why: "Still hormonal; contraindicated." },
          { t: "Nothing can be done", ok: false, harm: 15, why: "Non-hormonal options exist." }
        ] },
      { type: "choose", tag: "Under 40", scene: "<p>A <b>36-year-old</b> has had no periods for 8 months with flushes; FSH raised twice 6 weeks apart.</p>", q: "Plan?", sec: "glance",
        teach: "Under 40: premature ovarian insufficiency (FSH raised twice, 4–6 weeks apart) — HRT until 51.",
        options: [
          { t: "Premature ovarian insufficiency — HRT until about 51", ok: true, why: "The chapter advises HRT until about 51 in POI.", ref: "Menopause chapter" },
          { t: "No treatment — natural", ok: false, harm: 25, why: "The chapter advises HRT until 51 in POI." },
          { t: "Non-hormonal only", ok: false, harm: 20, why: "HRT is recommended in POI." },
          { t: "Stop HRT at 40", ok: false, harm: 20, why: "Continue HRT until about age 51." }
        ] }
    ],
    debrief: `<ul><li><b>Over 45 with symptoms:</b> no FSH.</li>
      <li><b>Uterus present:</b> oestrogen + progestogen (cyclical if perimenopausal).</li>
      <li><b>Contraindication:</b> venlafaxine, gabapentin, CBT.</li>
      <li><b>Under 40:</b> POI — HRT until 51.</li></ul>`
  });

  /* ===================== 4. PCOS ===================== */
  add({
    id: "pcos-three-periods-a-year", chapter: "pcos-adult", chapterTitle: "Polycystic Ovary Syndrome (PCOS)",
    title: "Three periods a year", teaser: "A 27-year-old in Thimphu has three or four periods a year, acne and facial hair; BMI 29; polycystic ovaries on scan. TSH and prolactin normal. Treat the cycles — and screen the metabolism.", specialty: "Gynaecology", hue: 300, level: 3, diff: 2, band: 3,
    badge: "Two of Three", diagnosis: "Polycystic ovary syndrome",
    patient: "Woman, 27, BMI 29", setting: "District hospital gynae OPD, Thimphu",
    vitals: { BP: "128/80", HR: "78", T: "36.6 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Diagnose and exclude mimics", stages: [3] },
      { t: "Cycles, skin and metabolism", stages: [4] },
      { t: "Fertility and endometrium", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-screen", t: "Not screening glucose and lipids." },
      { id: "endometrium", t: "No withdrawal bleed for months." }
    ],
    intro: "<p>A 27-year-old has <b>3–4 periods a year</b>, <b>acne and facial hair</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Cycles, hair, weight", a: "<b>Irregular since teens; gradual facial hair; weight gain.</b>", k: "key", why: "Irregular cycles + hyperandrogenism.", sec: "presentation" },
        { t: "Galactorrhoea, rapid virilisation", a: "None.", k: "ok", why: "These suggest prolactinoma or androgen tumour.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "BMI, skin", a: "<b>BMI 29; acne; acanthosis nigricans.</b>", k: "key", why: "Acanthosis reflects insulin resistance.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pregnancy, TSH, prolactin, ultrasound", tier: 3, tat: 2880, a: "<b>Negative; TSH and prolactin normal; polycystic ovaries.</b>", k: "key", why: "Exclude mimics; ultrasound in adults.", sec: "invest" },
        { t: "OGTT/HbA1c, lipids", tier: 2, tat: 1440, a: "Impaired glucose tolerance; triglycerides high.", k: "ok", why: "Screen glucose, lipids, BP, mood.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Rotterdam: 2 of irregular cycles, hyperandrogenism, polycystic ovaries. Exclude thyroid, prolactin, non-classic CAH, Cushing's, tumour.",
        options: [
          { t: "PCOS (Rotterdam criteria met)", ok: true, why: "All three features with mimics excluded.", ref: "PCOS chapter [1]" },
          { t: "Hypothyroidism", ok: false, harm: 15, why: "TSH is normal, against hypothyroidism." },
          { t: "Prolactinoma", ok: false, harm: 15, why: "Prolactin is normal, against prolactinoma." },
          { t: "Androgen-secreting tumour", ok: false, harm: 15, why: "There is no rapid virilisation to suggest a tumour." }
        ] },
      { type: "choose", tag: "Treat", q: "No pregnancy wish now. Plan?", sec: "manage", heal: 15,
        teach: "Lifestyle: 5–10% weight loss improves cycles. COC for cycles and skin. Metformin 500 mg titrated to 1–2 g/day for metabolic risk. Screen glucose, lipids, BP, mood.",
        options: [
          { t: "Weight loss support, COC for cycles and skin, metformin for IGT; yearly glucose/lipids", ok: true, why: "Treats symptoms and metabolic risk.", ref: "PCOS chapter" },
          { t: "Treat acne only", ok: false, harm: 20, pit: "no-screen", why: "Metabolic risk needs screening and treatment." },
          { t: "Metformin 5 g/day", ok: false, harm: 35, why: "Tenfold error: titrate to 1–2 g/day." },
          { t: "Nothing until she wants pregnancy", ok: false, harm: 20, pit: "endometrium", why: "Cycles and endometrium need protection now." }
        ] },
      { type: "choose", tag: "Endometrium", q: "She won't take the pill. Periods every 4 months.", sec: "manage",
        teach: "Cycles/endometrial protection: COC or cyclical progestogen (withdrawal bleed at least every 3 months) — medroxyprogesterone 10 mg × 10–14 days. PCOS raises endometrial cancer risk.",
        options: [
          { t: "Medroxyprogesterone 10 mg for 10–14 days to induce a bleed at least every 3 months", ok: true, why: "Protects the endometrium from unopposed oestrogen.", ref: "PCOS chapter" },
          { t: "No need — fewer periods are fine", ok: false, harm: 25, pit: "endometrium", why: "Withdrawal bleed at least every 3 months." },
          { t: "Spironolactone alone without contraception", ok: false, harm: 25, why: "Spironolactone needs contraception (specialist)." },
          { t: "Oestrogen alone", ok: false, harm: 30, pit: "endometrium", why: "Unopposed oestrogen raises endometrial risk." }
        ] },
      { type: "choose", tag: "Fertility", scene: "<p>A year later she wants to <b>conceive</b>.</p>", q: "Plan?", sec: "manage",
        teach: "Fertility: letrozole first line (not on NEML) or clomiphene 50–150 mg days 2–6 (max 6 cycles), metformin adjunct; folic acid pre-conception. Bhutan clinics use clomiphene + metformin.",
        options: [
          { t: "Folic acid, weight loss; refer to infertility clinic for clomiphene (or letrozole) + metformin", ok: true, why: "Ovulation induction at specialist level.", ref: "PCOS chapter; Bhutan note" },
          { t: "Continue the COC", ok: false, harm: 25, why: "The pill prevents pregnancy." },
          { t: "Clomiphene for 2 years", ok: false, harm: 20, why: "Clomiphene is limited to a maximum of 6 cycles." },
          { t: "Tell her PCOS means she can't conceive", ok: false, harm: 25, why: "Ovulation induction works for many." }
        ] }
    ],
    debrief: `<ul><li><b>Rotterdam:</b> 2 of 3; exclude thyroid, prolactin, CAH, tumour.</li>
      <li><b>Screen:</b> glucose/HbA1c, lipids, BP, mood.</li>
      <li><b>COC or progestogen bleed every ≤ 3 months;</b> metformin 1–2 g/day.</li>
      <li><b>Fertility:</b> letrozole/clomiphene + folic acid.</li></ul>`
  });

  /* ===================== 5. Adolescent heavy bleeding ===================== */
  add({
    id: "hmb-teen-flooding-hb-85", chapter: "heavy-menstrual-bleeding-adolescent", chapterTitle: "Heavy periods in adolescents",
    title: "Flooding since her first period", teaser: "A 13-year-old has flooded through pads with every period since her first. Today Hb is 85 g/L and she is dizzy. One in five has a bleeding disorder — test before the hormones if you can.", specialty: "Gynaecology", hue: 355, level: 3, diff: 3, band: 3,
    badge: "One in Five", diagnosis: "Adolescent heavy menstrual bleeding — screen for bleeding disorder",
    patient: "Girl, 13", setting: "District hospital paediatric ward, Wangdue",
    vitals: { HR: "112", BP: "100/62", T: "36.8 °C", RR: "18" }, start: 50, target: 145,
    objectives: [
      { t: "Assess severity and cause", stages: [3] },
      { t: "Stop the bleeding", stages: [4] },
      { t: "Iron and the PCOS pattern", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "miss-vwd", t: "Missing a bleeding disorder." },
      { id: "send-home", t: "Sending home a girl with Hb < 100." }
    ],
    intro: "<p>A 13-year-old has <b>flooded through pads with every period since menarche</b>. Today she is <b>dizzy</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Bleeding history", a: "<b>Heavy since the first period; nosebleeds; mother has heavy periods.</b>", k: "key", why: "Heavy since menarche + family history = bleeding disorder screen.", sec: "ddx" },
        { t: "Sexual activity", a: "Not sexually active.", k: "ok", why: "Pregnancy and infection if sexually active.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Haemodynamics", a: "<b>HR 112; postural dizziness; pale.</b>", k: "key", why: "Haemodynamic compromise → admit.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, ferritin, pregnancy test, TSH", tier: 2, tat: 120, a: "<b>Hb 85 g/L; ferritin low; test negative.</b>", k: "key", why: "Check Hb and ferritin.", sec: "invest" },
        { t: "Coagulation and VWF screen", tier: 3, tat: 4320, a: "Sent to JDWNRH before hormones.", k: "ok", why: "Send VWF before starting hormones if possible.", sec: "overview" }
      ] },
      { type: "choose", tag: "Assess", q: "Assessment?", sec: "scenarios",
        teach: "Anovulation is commonest; ~20% have a bleeding disorder (33% if admitted). 13-year-old, flooding since first period, Hb 85 → admit, TXA, bleeding disorder screen.",
        options: [
          { t: "Heavy bleeding with anaemia — admit; screen for bleeding disorder (VWD)", ok: true, why: "Hb < 100, unstable, heavy since menarche.", ref: "Adolescent HMB chapter (ACOG)" },
          { t: "Normal for a young girl — home", ok: false, harm: 35, pit: "send-home", why: "Admit if unstable or Hb < 100 g/L." },
          { t: "Anovulation — no tests", ok: false, harm: 25, pit: "miss-vwd", why: "Heavy since menarche needs a bleeding disorder screen." },
          { t: "Miscarriage", ok: false, harm: 15, why: "Pregnancy test is negative." }
        ] },
      { type: "choose", tag: "Stop", q: "Acute treatment?", sec: "manage", heal: 15,
        teach: "Acute bleeding: tranexamic acid, high-dose combined pill taper or progestin; iron for all. TXA can combine with OCP. Send VWF before hormones if possible.",
        options: [
          { t: "Tranexamic acid ± high-dose combined pill taper (after VWF sample); start iron", ok: true, why: "Stops bleeding and replaces iron.", ref: "Adolescent HMB chapter (ACOG)" },
          { t: "Iron only", ok: false, harm: 25, why: "Active heavy bleeding needs TXA/hormones too." },
          { t: "NSAID for pain", ok: false, harm: 20, pit: "miss-vwd", why: "Not in the acute plan; TXA and hormones are." },
          { t: "Wait for VWF results before any treatment", ok: false, harm: 25, why: "Treat acute bleeding now; send sample first." }
        ] },
      { type: "choose", tag: "Iron", q: "Discharge plan?", sec: "manage",
        teach: "Iron for all; maintenance hormonal therapy; haematology plan for known VWD (desmopressin/TXA).",
        options: [
          { t: "Oral iron, maintenance hormonal therapy, follow up the VWF result", ok: true, why: "Prevents recurrence and corrects iron.", ref: "Adolescent HMB chapter" },
          { t: "No follow-up", ok: false, harm: 25, pit: "miss-vwd", why: "The bleeding screen must be followed up." },
          { t: "Stop all treatment once bleeding stops", ok: false, harm: 20, why: "Maintenance therapy prevents recurrence." },
          { t: "Aspirin for period cramps", ok: false, harm: 30, pit: "miss-vwd", why: "Aspirin worsens bleeding." }
        ] },
      { type: "choose", tag: "Acne", scene: "<p>A <b>16-year-old</b> has <b>irregular heavy periods and acne</b>; Hb 118.</p>", q: "Think?", sec: "scenarios",
        teach: "16-year-old, irregular heavy periods, acne → PCOS (endocrine cause).",
        options: [
          { t: "Possible PCOS — endocrine assessment; cycle control", ok: true, why: "Irregular heavy periods with acne suggest PCOS.", ref: "Adolescent HMB chapter" },
          { t: "Admit for transfusion", ok: false, harm: 25, why: "Her Hb is 118 and she is stable." },
          { t: "VWD — desmopressin", ok: false, harm: 15, why: "Pattern suggests PCOS first." },
          { t: "Nothing", ok: false, harm: 15, why: "Needs assessment and cycle control." }
        ] }
    ],
    debrief: `<ul><li><b>Anovulation commonest;</b> 1 in 5 has a bleeding disorder.</li>
      <li><b>Admit</b> if unstable or Hb &lt; 100 g/L.</li>
      <li><b>TXA ± high-dose pill;</b> VWF sample before hormones.</li>
      <li><b>Iron for all;</b> irregular + acne → PCOS.</li></ul>`
  });
})();
