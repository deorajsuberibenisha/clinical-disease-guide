/* Clinical Quest cases, set 253 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — reproductive health.
   A couple with infertility (semen first, then anovulation), adenomyosis with anaemia, ovarian torsion in a student,
   gynaecomastia revealing a testicular tumour, persistent haematospermia with genitourinary TB. Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Infertility ===================== */
  add({
    id: "infert-couple-45day-cycles-semen-first", chapter: "infertility-adult", chapterTitle: "Infertility: Evaluation & First Treatment",
    title: "Fourteen months of trying", teaser: "A couple in Phuentsholing have been trying for 14 months. She is 32 with cycles every 45–60 days, acne and BMI 31. The husband says 'the problem is hers' and refuses tests. A private clinic has already given her clomiphene for 9 cycles without monitoring.", specialty: "Gynaecology", hue: 310, level: 3, diff: 5, band: 6,
    badge: "Test Both Partners", diagnosis: "Infertility with anovulation (PCOS); male factor not yet assessed",
    patient: "Couple; woman 32", setting: "Gynaecology OPD, regional referral hospital",
    vitals: { BMI: "31", Cycles: "45–60 days", "Mid-luteal progesterone": "low", TSH: "normal" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Unmonitored clomiphene beyond 6 cycles and an untested partner waste time and add risk." },
    objectives: [
      { t: "Evaluate both", stages: [3, 4] },
      { t: "Treat safely", stages: [5, 6] },
      { t: "Tubes and TB", stages: [7] }
    ],
    pitfalls: [
      { id: "male", t: "Not testing the male partner." },
      { id: "clomid", t: "Clomiphene beyond 6 cycles or without monitoring." }
    ],
    intro: "<p>A couple trying <b>14 months</b>; woman 32 with <b>45–60-day cycles</b>, BMI 31; <b>9 unmonitored clomiphene cycles</b>; partner untested.</p>",
    stages: [
      { type: "history", q: "Ask (both).", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, intercourse, cycles, STIs, past infections, smoking, alcohol, his history", a: "<b>Intercourse twice weekly; her cycles 45–60 days, acne; no PID; he had mumps orchitis at 16, smokes 20/day, drinks daily.</b>", k: "key", min: 1, why: "Both partners: past orchitis is a male factor; smoking and alcohol affect fertility.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Her BMI, hirsutism, galactorrhoea; his testes and varicocele", a: "<b>Her: BMI 31, acne, mild hirsutism, no galactorrhoea. Him: small soft left testis, no varicocele.</b>", k: "key", min: 1, why: "Woman: hirsutism, galactorrhoea. Man: testicular size, varicocele.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Semen analysis; mid-luteal progesterone; TSH, prolactin; HSG; rubella, HIV, HBV, syphilis", tier: 3, tat: 120, a: "<b>Semen: low count and motility. Progesterone low (anovulatory). TSH, prolactin normal. HSG: both tubes patent. Serology negative; rubella immune.</b>", k: "key", why: "Semen analysis first for the man; ovulation, tubes, TSH, prolactin for the woman.", sec: "invest" }
      ] },
      { type: "choose", tag: "When", q: "Should this couple be evaluated now?", sec: "glance",
        teach: "Evaluate after 12 months trying; 6 months if 35+; sooner with known risk. Male factor ~30%, ovulatory 25%, tubal 20%, unexplained 25%.",
        options: [
          { t: "Yes — over 12 months trying; male factor is ~30%, so test both", ok: true, why: "The chapter's threshold and shares.", ref: "Infertility chapter [1]" },
          { t: "Only the woman — 'it's hers'", ok: false, harm: 20, pit: "male", why: "Male factor ~30%; semen analysis first." },
          { t: "Wait another 2 years", ok: false, harm: 15, why: "12 months is the threshold." },
          { t: "Go straight to IVF abroad", ok: false, harm: 15, why: "Basic evaluation comes first." }
        ] },
      { type: "choose", tag: "Clomiphene", q: "What was wrong with her 9 cycles of clomiphene?", sec: "drugs",
        teach: "Anovulation: clomiphene 50–150 mg days 2–6 or letrozole 2.5–7.5 mg days 3–7 (max 6 cycles, ultrasound monitoring); metformin in PCOS. Letrozole not NEML.",
        options: [
          { t: "Over the 6-cycle maximum and given without ultrasound monitoring", ok: true, why: "Max 6 cycles with monitoring.", ref: "Infertility chapter" },
          { t: "Nothing — unlimited cycles are fine", ok: false, harm: 20, pit: "clomid", why: "The maximum is 6 monitored cycles." },
          { t: "Clomiphene should be 500 mg", ok: false, harm: 25, why: "Tenfold the 50 mg start; the range is 50–150 mg." },
          { t: "Clomiphene is for male factor", ok: false, harm: 10, why: "Clomiphene induces ovulation in women." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Lifestyle: BMI 19–30, stop smoking, limit alcohol, intercourse every 2–3 days, folic acid 400 µg. Metformin 500 mg BD–TDS in PCOS. Male factor: urology; IUI or IVF/ICSI. IUI at JDWNRH, CRRH, ERRH; IVF abroad.",
        options: [
          { t: "Weight loss towards BMI ≤ 30; folic acid 400 µg daily", ok: true, why: "Lifestyle and folic acid for all.", ref: "Infertility chapter" },
          { t: "Husband: stop smoking, limit alcohol, urology review", ok: true, why: "Male factor needs urology; lifestyle.", ref: "Infertility chapter" },
          { t: "Consider IUI (JDWNRH/CRRH/ERRH) or IVF/ICSI abroad for the male factor", ok: true, why: "These are the chapter's male factor options.", ref: "Infertility chapter (Bhutan note)" },
          { t: "Folic acid 4,000 µg as routine", ok: false, harm: 15, why: "Routine dose is 400 µg; tenfold is not routine. STANDARD (not in chapter) for high-dose indications." }
        ] },
      { type: "choose", tag: "Ovulation", q: "After a break, ovulation induction choice from NEML?", sec: "drugs",
        teach: "Clomiphene 50–150 mg days 2–6 (max 6 cycles, ultrasound monitoring). Letrozole 2.5–7.5 mg days 3–7 — not NEML. Metformin in PCOS.",
        options: [
          { t: "Clomiphene 50 mg days 2–6 with ultrasound monitoring, ± metformin", ok: true, why: "NEML option at the starting dose with monitoring.", ref: "Infertility chapter" },
          { t: "Clomiphene 50 mg every day of the month", ok: false, harm: 20, why: "Clomiphene is given on days 2–6 only." },
          { t: "Letrozole 25 mg days 3–7", ok: false, harm: 25, why: "Tenfold over the 2.5 mg start." },
          { t: "Clomiphene without monitoring for 12 more cycles", ok: false, harm: 20, pit: "clomid", why: "The maximum is 6 cycles, with monitoring." }
        ] },
      { type: "choose", tag: "TB", scene: "<p>Another woman has <b>scanty periods</b>, a past of TB, and <b>both tubes blocked</b> on HSG.</p>", q: "Consider?", sec: "ddx",
        teach: "Genital TB: consider in women with tubal blockage, scanty periods, past TB — endometrial biopsy for Xpert/histology. STIs and postpartum sepsis are leading preventable causes of tubal damage. Tubal: surgery or IVF (abroad).",
        options: [
          { t: "Genital TB — endometrial biopsy for Xpert/histology", ok: true, why: "The chapter's genital TB pathway.", ref: "Infertility chapter" },
          { t: "Clomiphene", ok: false, harm: 15, why: "Blocked tubes won't respond to ovulation induction." },
          { t: "IUI", ok: false, harm: 15, why: "IUI needs at least one patent tube." },
          { t: "Reassure — keep trying", ok: false, harm: 20, why: "Blocked tubes need TB work-up and IVF or surgery." }
        ] }
    ],
    debrief: `<ul><li>Evaluate after 12 months (6 if ≥ 35); <b>test both — semen analysis first</b> (male ~30%).</li>
      <li>Woman: mid-luteal progesterone, TSH, prolactin, HSG.</li>
      <li>Clomiphene 50–150 mg days 2–6, <b>max 6 monitored cycles</b>; letrozole not NEML; metformin in PCOS.</li>
      <li>Blocked tubes + scanty periods → genital TB biopsy.</li></ul>`
  });

  /* ===================== 2. Adenomyosis ===================== */
  add({
    id: "adeno-42-heavy-painful-bulky-hb78", chapter: "adenomyosis", chapterTitle: "Adenomyosis",
    title: "Heavy, painful, and a bulky uterus", teaser: "A 42-year-old mother of three has very heavy, painful periods for 3 years, flooding through clothes. Her uterus is diffusely enlarged to 12-week size and tender. Hb 7.8. She has been on the combined pill for a year with no change.", specialty: "Gynaecology", hue: 340, level: 3, diff: 5, band: 6,
    badge: "Bulky and Tender", diagnosis: "Adenomyosis with iron-deficiency anaemia",
    patient: "Woman, 42", setting: "Gynaecology OPD, regional referral hospital",
    vitals: { Hb: "7.8", Uterus: "12-week, diffuse, tender", BP: "118/72", Ferritin: "low" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Severe anaemia from ongoing heavy bleeding." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat bleeding and pain", stages: [5, 6] },
      { t: "Cure", stages: [7] }
    ],
    pitfalls: [
      { id: "anaemia", t: "Ignoring the haemoglobin." },
      { id: "cancer", t: "Missing endometrial cancer in abnormal bleeding." }
    ],
    intro: "<p>A 42-year-old with <b>heavy, painful periods</b>, a <b>diffusely bulky tender uterus</b> and <b>Hb 7.8</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding pattern, intermenstrual bleeding, pain, family plans", a: "<b>Regular cycles, flooding for 3 days, clots; severe cramps; no intermenstrual or post-coital bleeding; family complete; tired and breathless on stairs.</b>", k: "key", min: 1, why: "Heavy painful periods over 35; no intermenstrual bleeding lowers cancer concern; family complete.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pallor, abdomen, bimanual", a: "<b>Pale; uterus diffusely enlarged to 12-week size, smooth, tender; no adnexal mass.</b>", k: "key", min: 1, why: "Diffusely enlarged tender uterus; fibroids are irregular and knobbly.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Transvaginal ultrasound; Hb, ferritin", tier: 2, tat: 60, a: "<b>TVUS: globular uterus, asymmetric myometrial thickening, myometrial cysts; no fibroids; endometrium normal. Hb 7.8, ferritin low.</b>", k: "key", why: "TVUS or MRI confirm; always check haemoglobin.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Heavy, painful periods with a diffusely enlarged tender uterus over 35 suggests adenomyosis; confirm with TVUS or MRI. Fibroids: irregular, knobbly uterus. Endometrial cancer: older, postmenopausal or intermenstrual bleeding — biopsy.",
        options: [
          { t: "Adenomyosis", ok: true, why: "Diffuse tender enlargement with typical scan.", ref: "Adenomyosis chapter (Merck; NHS)" },
          { t: "Fibroids", ok: false, harm: 10, why: "Uterus is smooth; no fibroids on scan." },
          { t: "Endometrial cancer", ok: false, harm: 10, pit: "cancer", why: "No intermenstrual bleeding; endometrium normal — biopsy if that changes." },
          { t: "Normal periods", ok: false, harm: 20, pit: "anaemia", why: "Hb 7.8 proves heavy loss." }
        ] },
      { type: "choose", tag: "Medical", multi: true, q: "Medical treatment — select all.", sec: "drugs",
        teach: "Pain: NSAIDs such as mefenamic acid. Bleeding: tranexamic acid; levonorgestrel IUS can help (referral hospitals). Progestogens such as norethisterone. Combined pill often unsuccessful. Treat iron deficiency.",
        options: [
          { t: "Tranexamic acid during periods", ok: true, why: "For heavy bleeding (NEML).", ref: "Adenomyosis chapter (NHS)" },
          { t: "Mefenamic acid for pain", ok: true, why: "Mefenamic acid is the NSAID for pain (NEML).", ref: "Adenomyosis chapter (NHS)" },
          { t: "Treat iron deficiency", ok: true, why: "Iron treatment is listed; her Hb is 7.8.", ref: "Adenomyosis chapter" },
          { t: "Continue the combined pill alone — it always works", ok: false, harm: 15, why: "Combined pill often unsuccessful in adenomyosis." }
        ] },
      { type: "choose", tag: "LNG-IUS", q: "Uterus-preserving option at a referral hospital?", sec: "manage",
        teach: "Levonorgestrel IUS can help bleeding and pain (referral hospitals). Uterine artery embolisation. GnRH analogues.",
        options: [
          { t: "Levonorgestrel IUS", ok: true, why: "The LNG-IUS helps bleeding and pain.", ref: "Adenomyosis chapter (Merck)" },
          { t: "Endometrial ablation is the cure", ok: false, harm: 10, why: "Hysterectomy is the only cure." },
          { t: "Antibiotics", ok: false, harm: 15, why: "Adenomyosis is not an infection." },
          { t: "Myomectomy", ok: false, harm: 15, why: "There are no fibroids to remove." }
        ] },
      { type: "choose", tag: "Anaemia", q: "Hb 7.8, breathless on stairs, haemodynamically stable. Iron?", sec: "drugs",
        teach: "Treat iron deficiency. Always check haemoglobin. STANDARD (not in chapter): oral iron or IV iron by severity and tolerance; transfuse only if unstable.",
        options: [
          { t: "Replace iron (oral or IV per local protocol); recheck Hb", ok: true, why: "Treat iron deficiency. STANDARD (not in chapter) for route choice." },
          { t: "Ignore — periods will stop at menopause", ok: false, harm: 20, pit: "anaemia", why: "Anaemia needs treatment now." },
          { t: "Transfuse 4 units routinely", ok: false, harm: 15, why: "Stable; iron first. STANDARD (not in chapter)." },
          { t: "Vitamin B12 only", ok: false, harm: 10, why: "Ferritin low — iron deficiency." }
        ] },
      { type: "choose", tag: "Cure", q: "Family complete; she wants a permanent solution.", sec: "manage",
        teach: "Hysterectomy — most effective and the only cure, when family is complete.",
        options: [
          { t: "Hysterectomy — the only cure", ok: true, why: "The chapter's definitive treatment.", ref: "Adenomyosis chapter (Merck; NHS)" },
          { t: "No cure exists", ok: false, harm: 10, why: "Hysterectomy is the cure." },
          { t: "COC for life", ok: false, harm: 10, why: "The combined pill is often unsuccessful." },
          { t: "Tranexamic acid forever as cure", ok: false, harm: 10, why: "Controls bleeding but doesn't cure." }
        ] }
    ],
    debrief: `<ul><li>Over 35, <b>heavy painful periods + diffuse tender bulky uterus</b> = adenomyosis; TVUS/MRI.</li>
      <li><b>Check Hb</b>; treat iron deficiency.</li>
      <li>Tranexamic acid, mefenamic acid, LNG-IUS, progestogens; COC often fails.</li>
      <li>Hysterectomy is the only cure.</li></ul>`
  });

  /* ===================== 3. Ovarian torsion ===================== */
  add({
    id: "torsion-student-rif-vomit-doppler-normal", chapter: "ovarian-adult", chapterTitle: "Ovarian Cysts & Ovarian Torsion",
    title: "Sudden pain and vomiting — Doppler 'normal'", teaser: "A 19-year-old student in Paro has had sudden right lower abdominal pain and vomiting for 5 hours. Pregnancy test negative. Ultrasound: 7 cm right adnexal mass, Doppler flow present. The radiologist says 'flow present, not torsion'. The surgeon is unsure.", specialty: "Gynaecology / Surgery", hue: 10, level: 3, diff: 5, band: 6,
    badge: "Flow Doesn't Exclude", diagnosis: "Ovarian torsion on a dermoid cyst",
    patient: "Woman, 19", setting: "Emergency department, regional referral hospital",
    vitals: { Pain: "9/10", Temp: "37.6", HR: "104", "Pregnancy test": "negative" }, start: 55, target: 20,
    decay: { grace: 20, every: 5, drop: 3, why: "Every hour twisted kills more ovary." },
    objectives: [
      { t: "Suspect", stages: [3, 4] },
      { t: "Operate right; girls", stages: [5, 6] },
      { t: "Other cysts", stages: [7] }
    ],
    pitfalls: [
      { id: "doppler", t: "Trusting normal Doppler to exclude torsion." },
      { id: "remove", t: "Removing a viable ovary." }
    ],
    intro: "<p>A 19-year-old with <b>sudden RIF pain and vomiting</b>, <b>7 cm adnexal mass</b>, Doppler flow present.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, vomiting, migration, periods, discharge, urine", a: "<b>Sudden severe right-sided pain while dancing; vomited 4 times; pain did not start centrally; LMP 2 weeks ago; no discharge or urinary symptoms.</b>", k: "key", min: 1, why: "Sudden severe unilateral pain with vomiting = torsion; appendicitis migrates.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, adnexa, fever", a: "<b>Tender right iliac fossa with a tender adnexal mass; low-grade fever.</b>", k: "key", min: 1, why: "Tender adnexal mass, low-grade fever.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pregnancy test, FBC, CRP, ultrasound", tier: 2, tat: 15, a: "<b>hCG negative; WBC 12; ultrasound: 7 cm right ovarian mass with fat and calcification (dermoid), flow present.</b>", k: "key", why: "Always a pregnancy test; ultrasound (Doppler may be normal in torsion).", sec: "invest" }
      ] },
      { type: "choose", tag: "Doppler", q: "Doppler shows flow. Torsion excluded?", sec: "invest",
        teach: "Ultrasound: Doppler flow may be normal in torsion. Sudden pain + vomiting + adnexal mass → laparoscopy. Do not delay surgery for imaging when torsion is likely.",
        options: [
          { t: "No — Doppler flow can be normal in torsion; clinical picture decides", ok: true, why: "This is the chapter's explicit warning.", ref: "Ovarian chapter" },
          { t: "Yes — flow excludes torsion", ok: false, harm: 30, pit: "doppler", why: "Flow may be present in torsion." },
          { t: "Get a CT tomorrow", ok: false, harm: 25, why: "Don't delay surgery for imaging." },
          { t: "It's appendicitis", ok: false, harm: 10, why: "Non-migratory pain with an adnexal mass." }
        ] },
      { type: "choose", tag: "Surgery", q: "Operation?", sec: "manage",
        teach: "Torsion: urgent laparoscopy, detorsion, cystectomy; oophorectomy only if clearly necrotic/malignant. Dermoid: cystectomy (torsion risk). Laparotomy where laparoscopy unavailable.",
        options: [
          { t: "Urgent laparoscopy: untwist, remove the cyst, preserve the ovary", ok: true, why: "Detorsion and cystectomy.", ref: "Ovarian chapter" },
          { t: "Oophorectomy because it looks dusky", ok: false, harm: 25, pit: "remove", why: "Only if clearly necrotic or malignant; dusky ovaries often recover. STANDARD (not in chapter) for recovery." },
          { t: "Observe overnight with analgesia", ok: false, harm: 30, why: "Delay lets the twisted ovary die." },
          { t: "Aspirate the cyst through the skin", ok: false, harm: 20, why: "Not the treatment for torsion." }
        ] },
      { type: "choose", tag: "Analgesia", multi: true, q: "Pre-op — select all.", sec: "drugs",
        teach: "Analgesia, NPO, urgent laparoscopy. Paracetamol 1 g; morphine titrated for severe pain.",
        options: [
          { t: "Nil by mouth", ok: true, why: "She is going to theatre urgently.", ref: "Ovarian chapter" },
          { t: "Paracetamol 1 g IV", ok: true, why: "Paracetamol 1 g is the listed dose.", ref: "Ovarian chapter" },
          { t: "Morphine titrated to pain", ok: true, why: "Morphine is titrated for severe pain.", ref: "Ovarian chapter" },
          { t: "Paracetamol 10 g", ok: false, harm: 30, why: "Tenfold overdose — risks liver failure." }
        ] },
      { type: "choose", tag: "Girl", scene: "<p>A <b>10-year-old girl</b> has sudden lower abdominal pain and vomiting; earlier scans showed normal ovaries.</p>", q: "Can this be torsion?", sec: "populations",
        teach: "Girls: torsion of a normal ovary can occur — consider in any abdominal pain with vomiting. Pregnancy: corpus luteum cysts common; torsion risk in first trimester. AFP/hCG/LDH in girls with solid masses.",
        options: [
          { t: "Yes — a normal ovary can twist in girls; assess urgently for surgery", ok: true, why: "The chapter warns torsion of a normal ovary occurs in girls.", ref: "Ovarian chapter" },
          { t: "No — torsion needs a cyst", ok: false, harm: 25, pit: "doppler", why: "Normal ovaries can twist in girls." },
          { t: "Children never get ovarian problems", ok: false, harm: 20, why: "Girls can have torsion and solid masses." },
          { t: "Give antiemetic and send home", ok: false, harm: 25, why: "Pain with vomiting needs torsion considered." }
        ] },
      
      { type: "choose", tag: "Cysts", scene: "<p>A <b>58-year-old postmenopausal woman</b> has an incidental <b>complex 6 cm ovarian cyst</b>; CA-125 raised.</p>", q: "Next?", sec: "populations",
        teach: "Complex/postmenopausal: RMI (U × M × CA-125); high risk → gynaecological oncology. Simple premenopausal under 5 cm: no follow-up; 5–7 cm: yearly scan; over 7 cm or persistent: surgery.",
        options: [
          { t: "Calculate RMI; high risk → gynaecological oncology", ok: true, why: "The chapter's postmenopausal pathway.", ref: "Ovarian chapter" },
          { t: "Reassure — functional cyst", ok: false, harm: 25, why: "Functional cysts don't occur after menopause. STANDARD (not in chapter)." },
          { t: "Repeat scan in 2 years", ok: false, harm: 25, why: "High risk needs oncology." },
          { t: "Start the pill", ok: false, harm: 15, why: "Not for postmenopausal complex cysts." }
        ] }
    ],
    debrief: `<ul><li><b>Sudden pain + vomiting + adnexal mass = torsion</b>; pregnancy test always.</li>
      <li><b>Doppler flow does not exclude torsion</b>; don't delay surgery for imaging.</li>
      <li>Laparoscopy: untwist, cystectomy, <b>preserve the ovary</b>.</li>
      <li>Postmenopausal complex cyst → RMI → oncology if high.</li></ul>`
  });

  /* ===================== 4. Gynaecomastia ===================== */
  add({
    id: "gynae-adult-new-tender-testis-mass", chapter: "gynaecomastia", chapterTitle: "Gynaecomastia (Male Breast Enlargement)",
    title: "New tender breasts at 26", teaser: "A 26-year-old man noticed tender swelling under both nipples over 2 months. He doesn't drink, takes no medicines or supplements. A colleague says 'puberty leftover — reassure'. One more examination is needed.", specialty: "Endocrinology / Urology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Examine the Testes", diagnosis: "Gynaecomastia from an hCG-secreting testicular tumour",
    patient: "Man, 26", setting: "Medical OPD, JDWNRH",
    vitals: { BMI: "22", Breasts: "tender, glandular", "Right testis": "hard lump", BP: "122/78" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A testicular cancer is growing behind a 'benign' label." },
    objectives: [
      { t: "True or fat; red flags", stages: [3, 4] },
      { t: "Find the cause; puberty", stages: [5, 6] },
      { t: "Common causes", stages: [7] }
    ],
    pitfalls: [
      { id: "reassure", t: "Reassuring new painful gynaecomastia in an adult." },
      { id: "testes", t: "Not examining the testes." }
    ],
    intro: "<p>A 26-year-old with <b>new tender bilateral breast swelling</b>; no drugs or alcohol.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, pain, drugs, supplements, alcohol, libido, weight", a: "<b>New tender swelling over 2 months; no spironolactone, anabolic steroids or body-building supplements; no alcohol; libido normal; weight stable.</b>", k: "key", min: 1, why: "Ask about alcohol, spironolactone, body-building supplements; new painful onset in an adult is a red flag.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine breasts and testes.", hint: "Each step takes about 1 minute.", items: [
        { t: "Breast tissue, testes, liver signs, thyroid", a: "<b>Firm rubbery tissue > 0.5 cm around each nipple; no discharge or nodes. Right testis: hard painless 1.5 cm lump. No liver stigmata; thyroid normal.</b>", k: "key", min: 1, why: "Glandular rim = true gynaecomastia; testicular mass is a red flag.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Scrotal ultrasound; hCG, LH, FSH, testosterone; LFT, creatinine, TSH", tier: 3, tat: 120, a: "<b>Ultrasound: solid hypoechoic right testicular mass. hCG raised; LH suppressed. LFT, creatinine, TSH normal.</b>", k: "key", why: "Testicular mass → scrotal ultrasound; hormones.", sec: "invest" }
      ] },
      { type: "choose", tag: "True?", q: "True gynaecomastia or fat?", sec: "glance",
        teach: "Rim of tissue > 0.5 cm around the nipple, consistency like the nipple = true gynaecomastia. No resistance until fingers meet at the nipple = pseudogynaecomastia (fat). Eccentric, hard, fixed, dimpling, discharge, axillary nodes = possible cancer.",
        options: [
          { t: "True gynaecomastia — firm glandular rim > 0.5 cm", ok: true, why: "The chapter's examination finding.", ref: "Gynaecomastia chapter (Merck)" },
          { t: "Pseudogynaecomastia", ok: false, harm: 10, why: "He isn't obese; glandular rim present." },
          { t: "Male breast cancer", ok: false, harm: 10, why: "Bilateral, central, no hard eccentric lump." },
          { t: "Normal", ok: false, harm: 15, pit: "reassure", why: "New tender glandular tissue in an adult." }
        ] },
      { type: "choose", tag: "Red flag", q: "Puberty leftover?", sec: "ddx",
        teach: "Red flags: hard eccentric fixed lump, nipple discharge, testicular mass, new painful onset in an adult. Testicular or hCG-secreting tumours: testicular mass; scrotal ultrasound. Pubertal type resolves in 6 months–2 years.",
        options: [
          { t: "No — new painful onset in an adult with a testicular mass: hCG-secreting tumour", ok: true, why: "Two red flags are present here.", ref: "Gynaecomastia chapter (Merck)" },
          { t: "Yes — reassure", ok: false, harm: 30, pit: "reassure", why: "Adult onset with a testicular mass." },
          { t: "Tamoxifen and review", ok: false, harm: 20, pit: "testes", why: "Find and treat the tumour first." },
          { t: "Liposuction", ok: false, harm: 20, why: "Treat the underlying cause first." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Treat underlying disease. Testicular tumour: urology. STANDARD (not in chapter): testicular cancer is treated by orchidectomy and oncology; tumour markers guide follow-up.",
        options: [
          { t: "Urgent urology referral", ok: true, why: "A testicular tumour needs urology.", ref: "Gynaecomastia chapter" },
          { t: "Expect breasts to settle once the cause is treated", ok: true, why: "Treat underlying disease.", ref: "Gynaecomastia chapter (Merck)" },
          { t: "Tumour markers before surgery", ok: true, why: "STANDARD (not in chapter): markers guide staging and follow-up." },
          { t: "Breast surgery first", ok: false, harm: 20, why: "Treat the underlying cause first." }
        ] },
      { type: "choose", tag: "Puberty", scene: "<p>A <b>14-year-old boy</b> has tender swelling under both nipples; testes and puberty are normal.</p>", q: "Plan?", sec: "glance",
        teach: "Infancy and puberty: bilateral, smooth, firm, tender; pubertal type resolves in 6 months–2 years. Adolescents: psychological distress — reassure and follow up. Tall boys with small testes: think Klinefelter.",
        options: [
          { t: "Reassure — usually goes in 6 months to 2 years; review", ok: true, why: "Normal testes and puberty make this pubertal gynaecomastia.", ref: "Gynaecomastia chapter [1][2]" },
          { t: "Mastectomy now", ok: false, harm: 20, why: "Surgery only after 12 months if distressing." },
          { t: "Scrotal ultrasound and tumour markers routinely", ok: false, harm: 10, why: "Testes are normal; no red flags." },
          { t: "Tamoxifen routinely", ok: false, harm: 15, why: "Not routine and not on NEML." }
        ] },
      
      { type: "choose", tag: "Common", scene: "<p>A <b>55-year-old</b> with <b>alcoholic cirrhosis</b> on <b>spironolactone</b> has tender gynaecomastia.</p>", q: "Likely causes?", sec: "populations",
        teach: "Medicines: spironolactone, anabolic steroids, antiandrogens — stop and review. Cirrhosis: alcohol, ascites, spider naevi. CKD, hyperthyroidism, hypogonadism. Tamoxifen 10 mg twice daily sometimes tried for troublesome pain (not on NEML).",
        options: [
          { t: "Cirrhosis and spironolactone — review the diuretic; refer troublesome pain", ok: true, why: "Both are causes listed in the chapter.", ref: "Gynaecomastia chapter (Merck)" },
          { t: "Breast cancer only", ok: false, harm: 15, why: "Bilateral with clear causes." },
          { t: "Puberty", ok: false, harm: 10, why: "He is 55, far past puberty." },
          { t: "Start testosterone", ok: false, harm: 20, why: "This is not indicated here." }
        ] }
    ],
    debrief: `<ul><li>Glandular rim &gt; 0.5 cm = true gynaecomastia; soft fat = pseudo.</li>
      <li><b>Red flags: new painful onset in an adult, testicular mass</b>, hard eccentric lump, discharge.</li>
      <li><b>Always examine the testes</b>; scrotal US and hCG.</li>
      <li>Common: puberty, drugs (spironolactone, steroids), cirrhosis, CKD.</li></ul>`
  });

  /* ===================== 5. Haematospermia ===================== */
  add({
    id: "haemato-48-two-months-epididymis-tb", chapter: "haematospermia", chapterTitle: "Haematospermia (blood in semen)",
    title: "Blood in semen for two months", teaser: "A 48-year-old man has had blood in his semen for 2 months, plus frequency and a dull scrotal ache. His brother had TB last year. He is terrified it's cancer. Most haematospermia is benign — but not when it lasts this long with these clues.", specialty: "Urology", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Beaded Epididymis", diagnosis: "Genitourinary tuberculosis presenting with haematospermia",
    patient: "Man, 48", setting: "Urology OPD, JDWNRH",
    vitals: { BP: "128/80", Temp: "37.4", Urine: "sterile pyuria", PSA: "normal" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated GU TB damages the urinary tract and fertility." },
    objectives: [
      { t: "Red flags", stages: [3, 4] },
      { t: "Investigate and treat", stages: [5, 6] },
      { t: "Benign cases", stages: [7] }
    ],
    pitfalls: [
      { id: "reassure", t: "Reassuring despite red flags." },
      { id: "dose", t: "Antibiotic dose or duration error." }
    ],
    intro: "<p>A 48-year-old with <b>2 months of haematospermia</b>, frequency, scrotal ache; <b>TB contact</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, biopsy, urinary symptoms, STI, TB, anticoagulants, family", a: "<b>2 months, every ejaculation; no recent biopsy or instrumentation; frequency; no STI risk; brother had TB; no anticoagulants; no family prostate cancer.</b>", k: "key", min: 1, why: "> 1 month without biopsy is a red flag; ask about TB.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, testes, epididymis, DRE", a: "<b>BP normal; left epididymis thickened and beaded; prostate mildly irregular, not hard.</b>", k: "key", min: 1, why: "Epididymal thickening suggests TB; DRE for prostate.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urinalysis, culture, STI tests, PSA; early-morning urine for TB", tier: 3, tat: 120, a: "<b>Sterile pyuria and microscopic haematuria; STI negative; PSA normal; early-morning urine Xpert MTB positive.</b>", k: "key", why: "Urinalysis, culture, STI; PSA if > 40. STANDARD (not in chapter) for urine Xpert.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", q: "Reassure?", sec: "ddx",
        teach: "Most haematospermia is idiopathic and benign. Red flags: > 1 month (no recent biopsy), haematuria, obstructive symptoms, age > 40, systemic signs. GU TB should be considered in Bhutan.",
        options: [
          { t: "No — over 1 month, haematuria, over 40, TB contact: investigate", ok: true, why: "Several red flags are present.", ref: "Haematospermia chapter (Merck; Bhutan note)" },
          { t: "Yes — always benign", ok: false, harm: 25, pit: "reassure", why: "Red flags are present here." },
          { t: "It's the partner's blood", ok: false, harm: 10, why: "Persistent with urinary symptoms." },
          { t: "Prostate cancer for certain", ok: false, harm: 10, why: "PSA is normal and TB is likely." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Urine Xpert positive. Next?", sec: "manage",
        teach: "Infection causes: prostatitis, STI, epididymitis, TB. Red flags: urology referral. STANDARD (not in chapter): GU TB is treated with the national TB regimen.",
        options: [
          { t: "Genitourinary TB — national TB regimen and urology follow-up", ok: true, why: "Confirmed TB; red flags need urology. STANDARD (not in chapter) for regimen." },
          { t: "Ciprofloxacin 4 weeks only", ok: false, harm: 25, why: "That treats prostatitis, not TB." },
          { t: "Reassure", ok: false, harm: 25, pit: "reassure", why: "Confirmed TB needs treatment." },
          { t: "Radical prostatectomy", ok: false, harm: 30, why: "There is no cancer to remove." }
        ] },
      { type: "choose", tag: "Prostatitis", multi: true, q: "If it had been bacterial prostatitis — select the correct regimens.", sec: "drugs",
        teach: "Prostatitis: cotrimoxazole 960 mg BD 4–6 weeks or ciprofloxacin 500 mg BD 4 weeks (doses expert opinion).",
        options: [
          { t: "Cotrimoxazole 960 mg twice daily for 4–6 weeks", ok: true, why: "This is the chapter's regimen.", ref: "Haematospermia chapter (Merck; dose expert opinion)" },
          { t: "Ciprofloxacin 500 mg twice daily for 4 weeks", ok: true, why: "This is the listed alternative.", ref: "Haematospermia chapter (expert opinion)" },
          { t: "Treat for weeks, not days", ok: true, why: "Prostatitis needs 4–6 weeks.", ref: "Haematospermia chapter" },
          { t: "Ciprofloxacin 5,000 mg twice daily", ok: false, harm: 30, pit: "dose", why: "This is a tenfold overdose." }
        ] },
      { type: "choose", tag: "Over 40", scene: "<p>A <b>62-year-old</b> has 6 weeks of haematospermia; no TB contact; on no anticoagulants.</p>", q: "Essential checks?", sec: "invest",
        teach: "Men > 40: PSA, DRE. Exam: BP (severe hypertension is a cause), testes, epididymis, DRE. Systemic: bleeding disorders, anticoagulants. Red flags: urology referral.",
        options: [
          { t: "BP, DRE and PSA; urine tests; urology referral as > 1 month", ok: true, why: "PSA and DRE over 40; persistent bleeding is a red flag.", ref: "Haematospermia chapter (Merck)" },
          { t: "Reassure without examination", ok: false, harm: 25, pit: "reassure", why: "Over 40 and over 1 month needs examination and PSA." },
          { t: "Antibiotics without examination", ok: false, harm: 15, why: "Examine and test before any treatment." },
          { t: "Start warfarin", ok: false, harm: 25, why: "Anticoagulants can cause bleeding, not treat it." }
        ] },
      
      { type: "choose", tag: "Benign", scene: "<p>A <b>30-year-old</b> had one episode of haematospermia after a long abstinence; exam, urine and STI tests normal.</p>", q: "Advice?", sec: "populations",
        teach: "No red flags: reassure — not a sign of cancer, no effect on sexual function. Most resolve within days to months.",
        options: [
          { t: "Reassure — not cancer, no effect on sexual function; return if it persists > 1 month", ok: true, why: "The chapter's no-red-flag advice.", ref: "Haematospermia chapter (Merck)" },
          { t: "PSA and TRUS biopsy", ok: false, harm: 20, why: "Young, single episode, normal tests." },
          { t: "Antibiotics for 6 weeks", ok: false, harm: 15, why: "There is no infection to treat." },
          { t: "Advise abstinence for a year", ok: false, harm: 10, why: "This is not indicated here." }
        ] }
    ],
    debrief: `<ul><li>Most haematospermia is benign — reassure if no red flags.</li>
      <li><b>Red flags: &gt; 1 month, haematuria, &gt; 40, systemic signs</b> → urology.</li>
      <li>Bhutan: <b>think GU TB</b> (beaded epididymis, sterile pyuria).</li>
      <li>Prostatitis: cotrimoxazole 960 mg bd 4–6 weeks or ciprofloxacin 500 mg bd 4 weeks.</li></ul>`
  });
})();
