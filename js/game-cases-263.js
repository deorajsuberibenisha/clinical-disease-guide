/* Clinical Quest cases, set 263 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — men's and women's health.
   ED as a cardiovascular warning (and the nitrate rule), a painful penile bend vs a penile fracture, vulvodynia
   after repeated thrush treatment, a breast lump with red flags vs a fibroadenoma, and candidal balanitis revealing
   diabetes. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not
   in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. ED ===================== */
  add({
    id: "ed-52-diabetic-atenolol-gtn-chestpain", chapter: "ed-adult", chapterTitle: "Erectile Dysfunction — Adults",
    title: "'Weakness' — and a GTN spray in his pocket", teaser: "A 52-year-old smoker with diabetes (HbA1c 9%) and hypertension on atenolol has 2 years of gradually worsening erections and no morning erections. He asks quietly for 'medicine for weakness' — he bought sildenafil privately. He also carries a GTN spray for chest pain on walking uphill.", specialty: "General medicine / Urology", hue: 220, level: 3, diff: 5, band: 6,
    badge: "Never With Nitrates", diagnosis: "Vasculogenic/neuropathic erectile dysfunction with angina",
    patient: "Man, 52", setting: "Medical OPD, regional referral hospital",
    vitals: { BP: "152/94", HbA1c: "9%", Smoking: "20/day", "Morning erections": "absent" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Nitrate plus PDE5 inhibitor can cause fatal hypotension." },
    objectives: [
      { t: "Organic vs psychogenic; CV warning", stages: [3, 4] },
      { t: "Safe treatment", stages: [5, 6] },
      { t: "Second line", stages: [7] }
    ],
    pitfalls: [
      { id: "nitrate", t: "PDE5 inhibitor with a nitrate." },
      { id: "cv", t: "Missing ED as a cardiovascular warning." }
    ],
    intro: "<p>Gradual ED with <b>no morning erections</b> in a diabetic smoker — who <b>carries GTN</b>.</p>",
    stages: [
      { type: "history", q: "Ask (privately).", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, morning erections, libido, mood, drugs, nitrates, chest pain", a: "<b>Gradual over 2 years; no morning erections; libido normal; mood fine; atenolol; GTN used twice a week for chest tightness on hills; bought sildenafil privately.</b>", k: "key", min: 1, why: "Gradual, constant, no morning erections and vascular risks point to an organic cause.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, pulses, testes, gynaecomastia, penis, neuropathy", a: "<b>BP 152/94; weak foot pulses; normal testes; no gynaecomastia; no penile plaque; reduced foot sensation.</b>", k: "key", min: 1, why: "Look for vascular disease, neuropathy, hypogonadism and Peyronie plaque.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HbA1c, lipids, morning testosterone (if low libido), ECG", tier: 2, tat: 120, a: "<b>HbA1c 9%; LDL high; testosterone not needed (normal libido); ECG: old inferior Q waves.</b>", k: "key", why: "Assess cardiovascular risk; test testosterone only with hypogonadal clues.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Organic or psychogenic?", sec: "glance",
        teach: "Psychogenic clues: young, sudden, situational, normal morning erections. Organic: gradual, constant, no morning erections, vascular risk, diabetes. Most acquired ED is physical with a psychological component.",
        options: [
          { t: "Organic (vasculogenic/neuropathic) — gradual, constant, no morning erections, vascular risks", ok: true, why: "These are the chapter's organic clues in full.", ref: "ED chapter [1]" },
          { t: "Purely psychogenic", ok: false, harm: 15, why: "Morning erections are absent and onset was gradual." },
          { t: "Hypogonadism", ok: false, harm: 10, why: "His libido is normal and testes are normal." },
          { t: "Premature ejaculation", ok: false, harm: 10, why: "The problem is erection, not early ejaculation." }
        ] },
      { type: "choose", tag: "Heart", q: "Why does ED matter beyond sex here?", sec: "ddx",
        teach: "Vascular ED can be the first sign of cardiovascular disease — assess CV risk. Treat diabetes, BP, lipids; stop smoking.",
        options: [
          { t: "Vascular ED can be the first sign of cardiovascular disease — he already has angina", ok: true, why: "The chapter calls ED a cardiovascular warning sign.", ref: "ED chapter [1]" },
          { t: "It doesn't — just sell him tablets", ok: false, harm: 25, pit: "cv", why: "Cardiovascular risk must be assessed and treated." },
          { t: "ED protects the heart", ok: false, harm: 15, why: "ED shares the same arterial disease as the heart." },
          { t: "Only urology needs to know", ok: false, harm: 15, pit: "cv", why: "His angina and risk factors need medical care." }
        ] },
      { type: "choose", tag: "Nitrate", q: "He wants to keep using the sildenafil he bought.", sec: "drugs",
        teach: "Never PDE5 inhibitor with any nitrate (GTN, ISMN). Ask about nitrate use before advising them. With alpha-blockers start low and leave ≥ 4 h gap.",
        options: [
          { t: "Stop — PDE5 inhibitors are contraindicated with any nitrate, including GTN spray", ok: true, why: "The chapter's absolute contraindication.", ref: "ED chapter [1]" },
          { t: "Fine if he leaves 4 hours after GTN", ok: false, harm: 30, pit: "nitrate", why: "The 4-hour gap applies to alpha-blockers, not nitrates." },
          { t: "Double the sildenafil dose", ok: false, harm: 30, pit: "nitrate", why: "Any dose with a nitrate is dangerous." },
          { t: "Switch to tadalafil with GTN", ok: false, harm: 30, pit: "nitrate", why: "All PDE5 inhibitors are contraindicated with nitrates." }
        ] },
      { type: "choose", tag: "First steps", multi: true, q: "First steps — select all.", sec: "manage",
        teach: "Treat diabetes, BP, lipids; stop smoking, lose weight, cut alcohol. Replace a culprit drug where possible (beta-blocker or thiazide in uncomplicated hypertension). Treat depression; educate both partners. Sildenafil/tadalafil not on NEML.",
        options: [
          { t: "Cardiology review of his angina", ok: true, why: "STANDARD (not in chapter): his chest pain needs assessment before any sexual activity advice." },
          { t: "Optimise diabetes, BP and lipids; stop smoking", ok: true, why: "The chapter lists these as first steps.", ref: "ED chapter [1]" },
          { t: "Review atenolol as a possible culprit drug", ok: true, why: "Beta-blockers are listed culprit drugs.", ref: "ED chapter [1]" },
          { t: "Testosterone injections for everyone", ok: false, harm: 20, why: "Testosterone is only for proven deficiency." }
        ] },
      { type: "choose", tag: "Second line", scene: "<p>Another man, <b>no nitrates</b>, fails PDE5 inhibitors after diabetes is controlled.</p>", q: "Options?", sec: "populations",
        teach: "Vacuum device ± constriction ring; intracavernosal alprostadil (priapism 1–4%); penile prosthesis for severe ED (highest satisfaction). Testosterone only for proven deficiency. Sex therapy for psychogenic ED.",
        options: [
          { t: "Vacuum device, intracavernosal alprostadil (priapism risk 1–4%), or prosthesis", ok: true, why: "The chapter's second-line options.", ref: "ED chapter [1]" },
          { t: "Testosterone without testing", ok: false, harm: 15, why: "Testosterone is only for proven deficiency." },
          { t: "Herbal tonics", ok: false, harm: 15, why: "Men may ask for tonics; these are not evidence-based." },
          { t: "Nothing else exists", ok: false, harm: 10, why: "Several effective second-line options exist." }
        ] }
    ],
    debrief: `<ul><li>Gradual ED, no morning erections, vascular risks = organic.</li>
      <li><b>ED can be the first sign of cardiovascular disease</b> — assess and treat risk.</li>
      <li><b>Never a PDE5 inhibitor with any nitrate</b>; alpha-blockers: start low, ≥ 4 h gap.</li>
      <li>Second line: vacuum, alprostadil, prosthesis; testosterone only if deficient. Not on NEML.</li></ul>`
  });

  /* ===================== 2. Peyronie ===================== */
  add({
    id: "peyronie-55-bend-plaque-vs-fracture", chapter: "peyronie-disease", chapterTitle: "Peyronie Disease (Penile Curvature)",
    title: "A painful bend after an injury", teaser: "A 55-year-old man noticed a painful bend in his erection after a minor injury during intercourse 4 months ago. He feels a hard lump and fears cancer or an STI. He has Dupuytren contracture of his left hand.", specialty: "Urology", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Plaque Not Cancer", diagnosis: "Peyronie disease",
    patient: "Man, 55", setting: "Surgical OPD, JDWNRH",
    vitals: { Plaque: "dorsal, firm", Curvature: "~25° upward", Intercourse: "possible", Hand: "Dupuytren" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Anxiety and relationship strain grow without explanation." },
    objectives: [
      { t: "Diagnose and reassure", stages: [3, 4] },
      { t: "Treat by severity", stages: [5, 6] },
      { t: "Emergency look-alike", stages: [7] }
    ],
    pitfalls: [
      { id: "overtreat", t: "Treating mild disease that isn't affecting sex." },
      { id: "fracture", t: "Missing a penile fracture." }
    ],
    intro: "<p>A painful upward bend and a <b>firm plaque</b>; he fears cancer.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, pain, curvature, intercourse, erections, prostate treatment", a: "<b>After minor injury during sex 4 months ago; pain with erection, easing; bends upward; intercourse still possible; erections firm; no prostate surgery.</b>", k: "key", min: 1, why: "Past trauma, pain with erection, whether intercourse is possible.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Plaque, glans, hands", a: "<b>Firm dorsal plaque on the shaft; glans normal, no ulcer or mass; left palm Dupuytren cord.</b>", k: "key", min: 1, why: "Palpable plaque; exclude a glans ulcer or mass; Dupuytren is associated.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical; ultrasound of erect penis", tier: 3, tat: 120, a: "<b>Ultrasound: dorsal tunical fibrosis with a small calcified plaque.</b>", k: "key", why: "Ultrasound of the erect penis documents the fibrosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis — and his fears?", sec: "glance",
        teach: "Peyronie: fibrosis of the penile sheaths; curvature towards the plaque; men over 40; resembles Dupuytren. Reassure it is not cancer and not sexually transmitted. Penile cancer: ulcer or mass on the glans.",
        options: [
          { t: "Peyronie disease — reassure: not cancer, not sexually transmitted", ok: true, why: "The chapter tells clinicians to give exactly this reassurance.", ref: "Peyronie chapter [1] (Bhutan note)" },
          { t: "Penile cancer", ok: false, harm: 20, why: "Cancer presents as an ulcer or mass on the glans." },
          { t: "An STI", ok: false, harm: 15, why: "Peyronie is not sexually transmitted." },
          { t: "Congenital curvature", ok: false, harm: 10, why: "Congenital curvature dates from puberty with no plaque." }
        ] },
      { type: "choose", tag: "Links", q: "Which association does he show?", sec: "patho",
        teach: "Risk: age ≥ 40; prostate surgery or radiation; Dupuytren contracture. Cause unknown; resembles Dupuytren; past trauma.",
        options: [
          { t: "Dupuytren contracture — a known association", ok: true, why: "Dupuytren is a listed risk factor and a similar fibrosis.", ref: "Peyronie chapter [2]" },
          { t: "Diabetes is required", ok: false, harm: 10, why: "Diabetes isn't listed as a requirement." },
          { t: "HIV infection", ok: false, harm: 10, why: "Peyronie is not infectious." },
          { t: "Smoking cigarettes only", ok: false, harm: 10, why: "Not among the chapter's listed risks." }
        ] },
      { type: "choose", tag: "Mild", q: "Intercourse is still possible. Treatment?", sec: "manage",
        teach: "Mild, no sexual dysfunction: no treatment; may improve over months. Reassure and review; refer to urology if curvature stops intercourse.",
        options: [
          { t: "No treatment now — reassure, review, refer if it stops intercourse", ok: true, why: "Mild disease without dysfunction needs no treatment.", ref: "Peyronie chapter [1]" },
          { t: "Plication surgery now", ok: false, harm: 20, pit: "overtreat", why: "Surgery is for disease preventing intercourse." },
          { t: "Collagenase injections now", ok: false, harm: 15, pit: "overtreat", why: "Collagenase is for curvature > 30° with problems." },
          { t: "Antibiotics", ok: false, harm: 15, why: "Peyronie is not an infection." }
        ] },
      { type: "choose", tag: "Severe", multi: true, q: "A year later the bend stops intercourse. Urology options — select all.", sec: "drugs",
        teach: "Plaque injections: verapamil or high-potency glucocorticoid. Curvature > 30° with palpable plaque: collagenase, 1–4 cycles ~6 weeks apart (2 injections each) with home remodelling. External traction. Surgery: plication (mild shortening), excision with graft, or prosthesis. Specialist only (JDWNRH).",
        options: [
          { t: "Intralesional verapamil or steroid, or collagenase if > 30° with a plaque", ok: true, why: "Listed specialist injection options.", ref: "Peyronie chapter [1]" },
          { t: "External traction, often with injections", ok: true, why: "Traction is a listed option.", ref: "Peyronie chapter [1]" },
          { t: "Plication (some shortening), grafting, or prosthesis", ok: true, why: "These are the listed surgical options.", ref: "Peyronie chapter [1]" },
          { t: "Collagenase injected by the GP at a health centre", ok: false, harm: 15, why: "Intralesional drugs are specialist only." }
        ] },
      { type: "choose", tag: "Emergency", scene: "<p>A <b>30-year-old</b> heard a snap during sex; the penis is swollen and bruised.</p>", q: "Diagnosis?", sec: "ddx",
        teach: "Penile fracture: sudden snap, swelling, bruising — emergency.",
        options: [
          { t: "Penile fracture — emergency urology", ok: true, why: "A snap with swelling and bruising is an emergency.", ref: "Peyronie chapter (ddx)" },
          { t: "Peyronie — review in 3 months", ok: false, harm: 30, pit: "fracture", why: "A fracture needs emergency care, not review." },
          { t: "Ice and home", ok: false, harm: 25, pit: "fracture", why: "Emergency surgery is needed." },
          { t: "Congenital curvature", ok: false, harm: 15, why: "Sudden onset with bruising isn't congenital." }
        ] }
    ],
    debrief: `<ul><li>Curvature towards a firm plaque after minor trauma, men &gt; 40, Dupuytren link = Peyronie.</li>
      <li><b>Reassure: not cancer, not an STI.</b></li>
      <li>Mild, sex possible → no treatment; urology if it stops intercourse (injections, traction, surgery).</li>
      <li><b>Snap + swelling + bruising = penile fracture — emergency.</b></li></ul>`
  });

  /* ===================== 3. Vulvodynia ===================== */
  add({
    id: "vulvodynia-29-repeated-thrush-normal-exam", chapter: "vulvodynia", chapterTitle: "Vulvodynia",
    title: "Thrush that never goes away", teaser: "A 29-year-old woman has had burning vulval pain for 8 months, worst with sex and tampons. She has had 6 courses of antifungals and 2 of antibiotics. She hasn't told anyone; her husband thinks she is avoiding him.", specialty: "Gynaecology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Real Pain Normal Skin", diagnosis: "Provoked vulvodynia (vestibulodynia)",
    patient: "Woman, 29", setting: "Gynaecology OPD, JDWNRH",
    vitals: { Duration: "8 months", Swabs: "negative", Skin: "normal", "Cotton-bud": "positive" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated pain strains sleep, mood and relationships." },
    objectives: [
      { t: "Exclude causes; diagnose", stages: [3, 4] },
      { t: "Combined plan", stages: [5, 6] },
      { t: "Medicines in context", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "More antifungals/antibiotics without proof of infection." },
      { id: "dismiss", t: "Dismissing the pain as imagined." }
    ],
    intro: "<p>Eight months of <b>burning vulval pain on touch</b>, many antifungal courses, normal swabs.</p>",
    stages: [
      { type: "history", q: "Ask (privately, offer a female clinician and chaperone).", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain type, triggers, discharge, itch, skin, sleep, mood, relationship", a: "<b>Burning and stabbing at the vaginal entrance with sex and tampons; no discharge or itch; uses scented soap; poor sleep; tearful; relationship strained.</b>", k: "key", min: 1, why: "Burning provoked pain without discharge; impact on sleep and relationships.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (with chaperone).", hint: "Each step takes about 1 minute.", items: [
        { t: "Vulval skin, discharge, cotton-bud touch test", a: "<b>Vulva looks normal; no discharge, no skin disease; light cotton-bud touch at the vestibule reproduces sharp pain.</b>", k: "key", min: 1, why: "Normal-looking vulva with a positive cotton-bud test.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swabs for thrush and STIs", tier: 2, tat: 120, a: "<b>Candida, bacterial vaginosis, chlamydia, gonorrhoea, trichomonas all negative.</b>", k: "key", why: "Rule out thrush, STIs and skin disease first.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Vulval pain ≥ 3 months with a normal-looking vulva and no specific cause = vulvodynia. Provoked type (at the vaginal entrance, often called vestibulodynia). 8–16% lifetime. The pain is real — nerve and muscle condition.",
        options: [
          { t: "Provoked vulvodynia (vestibulodynia)", ok: true, why: "More than 3 months, normal vulva, no cause, pain on touch.", ref: "Vulvodynia chapter (NHS)" },
          { t: "Resistant thrush", ok: false, harm: 20, pit: "abx", why: "Swabs are negative after six antifungal courses." },
          { t: "Imagined pain", ok: false, harm: 25, pit: "dismiss", why: "The chapter stresses the pain is real." },
          { t: "Vulval cancer", ok: false, harm: 15, why: "The vulva looks normal; vulvodynia is not cancer." }
        ] },
      { type: "choose", tag: "Antifungal", q: "More antifungals?", sec: "drugs",
        teach: "Rule out thrush, STIs and skin disease first — repeated antifungals for 'recurrent thrush' are common before diagnosis. Not a sign of infection.",
        options: [
          { t: "No — swabs are negative; stop empirical antifungals and antibiotics", ok: true, why: "Infection is excluded; more courses won't help.", ref: "Vulvodynia chapter (Bhutan note)" },
          { t: "Fluconazole weekly for 6 months", ok: false, harm: 20, pit: "abx", why: "There is no candida infection." },
          { t: "Another antibiotic course", ok: false, harm: 20, pit: "abx", why: "Swabs show no bacterial infection." },
          { t: "Vaginal steroid-antibiotic mix", ok: false, harm: 15, pit: "abx", why: "Not indicated without a cause." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Combined plan — select all.", sec: "manage",
        teach: "Explain and validate. Skin care: loose cotton underwear; pads not tampons; lubricant; no scented soaps — emollient instead; cool or lukewarm water. Pelvic floor physiotherapy and graded vaginal trainers. CBT or psychosexual therapy (moderate pain reduction).",
        options: [
          { t: "Explain: the pain is real, common and treatable — not infection or cancer", ok: true, why: "Validation is the chapter's first step.", ref: "Vulvodynia chapter" },
          { t: "Stop scented soap; emollient; cotton underwear; lubricant", ok: true, why: "These are the listed skin-care measures.", ref: "Vulvodynia chapter (NHS)" },
          { t: "Pelvic floor physiotherapy and CBT/psychosexual therapy (with partner)", ok: true, why: "Physio and psychological therapy are core.", ref: "Vulvodynia chapter (NHS; Spinillo 2026)" },
          { t: "Tell her to relax and have more sex", ok: false, harm: 20, pit: "dismiss", why: "Dismissive; pain and fear need treatment." }
        ] },
      { type: "choose", tag: "Team", q: "Who should be involved?", sec: "manage",
        teach: "Team: gynaecologist, physiotherapist, psychologist, pain specialist. Surgery occasionally when other treatment fails.",
        options: [
          { t: "Gynaecologist, physiotherapist, psychologist, pain specialist", ok: true, why: "This is the chapter's multidisciplinary team.", ref: "Vulvodynia chapter (NHS)" },
          { t: "Surgeon for first-line excision", ok: false, harm: 15, why: "Surgery is only when other treatment fails." },
          { t: "Only an STI clinic", ok: false, harm: 10, why: "Infection is already excluded." },
          { t: "No one — it resolves", ok: false, harm: 15, pit: "dismiss", why: "Untreated pain persists and affects life." }
        ] },
      { type: "choose", tag: "Medicines", q: "Role of medicines?", sec: "populations",
        teach: "Numbing cream (lidocaine gel) before sex, or nerve-pain tablets (amitriptyline, gabapentin). Trials show medicines alone are not clearly better than placebo — use within a combined plan. Doses not given; specialist.",
        options: [
          { t: "Lidocaine gel before sex or nerve-pain tablets — only within a combined plan", ok: true, why: "Medicines alone aren't clearly better than placebo.", ref: "Vulvodynia chapter (NHS; Spinillo 2026)" },
          { t: "Medicines alone will cure it", ok: false, harm: 15, why: "Trials show limited benefit alone." },
          { t: "Long-term opioids", ok: false, harm: 25, why: "Not part of the chapter's plan." },
          { t: "Potent steroid ointment daily", ok: false, harm: 15, why: "No skin disease to treat." }
        ] }
    ],
    debrief: `<ul><li>Vulval pain ≥ 3 months, normal vulva, no cause = <b>vulvodynia</b>; the pain is real.</li>
      <li>Exclude thrush, STIs, skin disease — then <b>stop repeated antifungals</b>.</li>
      <li>Combined plan: explanation, skin care, pelvic floor physio, CBT/psychosexual therapy.</li>
      <li>Medicines (lidocaine gel, nerve-pain tablets) only within the plan; ask privately, chaperone.</li></ul>`
  });

  /* ===================== 4. Benign breast ===================== */
  add({
    id: "breast-46-dimple-retraction-vs-fibroadenoma", chapter: "benign-breast", chapterTitle: "Breast Lumps, Pain and Discharge — Benign Breast Problems",
    title: "'Just a cyst' — with a dimple", teaser: "A 46-year-old woman has a breast lump for 2 months. A clinic said 'fibrocystic, come back after your period'. The lump is hard and irregular, the skin dimples when she raises her arm, and the nipple has pulled in. Her 22-year-old daughter has a smooth mobile lump.", specialty: "Breast surgery", hue: 340, level: 3, diff: 5, band: 6,
    badge: "Dimple Means Pathway", diagnosis: "Suspected breast cancer (red flags) — daughter: probable fibroadenoma",
    patient: "Woman, 46 (and daughter, 22)", setting: "Surgical OPD, JDWNRH",
    vitals: { Lump: "3 cm, hard, irregular", Skin: "dimpling", Nipple: "retracted", Axilla: "fixed node" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Each month of delay lets a cancer advance." },
    objectives: [
      { t: "Red flags", stages: [3, 4] },
      { t: "Triple assessment", stages: [5, 6] },
      { t: "Benign lumps", stages: [7] }
    ],
    pitfalls: [
      { id: "reassure", t: "Reassuring a red-flag lump." },
      { id: "test", t: "Wrong test order." }
    ],
    intro: "<p>A 46-year-old with a <b>hard irregular lump, skin dimpling and nipple retraction</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, change with cycle, pain, discharge, family history", a: "<b>2 months, growing, not cyclical, painless; occasional bloody discharge; mother had breast cancer at 50.</b>", k: "key", min: 1, why: "Changing size, cycle relation, bloody discharge, family history.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine both breasts and axillae.", hint: "Each step takes about 1 minute.", items: [
        { t: "Consistency, mobility, fixation, skin, nipple, nodes", a: "<b>3 cm stony hard irregular lump fixed to skin; dimpling on arm raise; nipple retracted; firm fixed axillary node.</b>", k: "key", min: 1, why: "Hard irregular, fixed, dimpling, retraction and fixed nodes are red flags.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound, mammography, core biopsy", tier: 3, tat: 240, a: "<b>Ultrasound and mammogram: spiculated mass; core biopsy invasive ductal carcinoma.</b>", k: "key", why: "Solid lump → mammography + core biopsy.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Red flags — select all.", sec: "ddx",
        teach: "Hard irregular, fixed, skin dimpling, nipple retraction, red thick skin, bloody discharge, fixed axillary nodes → suspected cancer pathway.",
        options: [
          { t: "Stony hard, irregular, fixed to skin", ok: true, why: "These are listed red flags.", ref: "Benign breast chapter [1]" },
          { t: "Skin dimpling and nipple retraction", ok: true, why: "These are listed red flags.", ref: "Benign breast chapter [1]" },
          { t: "Bloody discharge and a fixed axillary node", ok: true, why: "These are listed red flags.", ref: "Benign breast chapter [1]" },
          { t: "Being 46", ok: false, harm: 10, why: "Age alone isn't a listed red flag here." }
        ] },
      { type: "choose", tag: "Reassure?", q: "'Come back after your period'?", sec: "glance",
        teach: "Benign and malignant features overlap, so every new lump is examined and imaged. Any red flag → cancer pathway.",
        options: [
          { t: "No — red flags mean the suspected-cancer pathway now", ok: true, why: "Red flags need urgent assessment.", ref: "Benign breast chapter [1]" },
          { t: "Yes — fibrocystic changes", ok: false, harm: 30, pit: "reassure", why: "Fibrocystic lumps are tender and cyclical, not hard and fixed." },
          { t: "Antibiotics and review", ok: false, harm: 25, pit: "reassure", why: "No infection; delay harms." },
          { t: "Review in 6 months", ok: false, harm: 30, pit: "reassure", why: "The cancer would advance." }
        ] },
      { type: "choose", tag: "Test order", q: "Which test sequence?", sec: "invest",
        teach: "Ultrasound first; cyst → aspirate if symptomatic; solid → mammography + core biopsy. Ultrasound at district hospitals; mammography and core biopsy at JDWNRH.",
        options: [
          { t: "Ultrasound, then mammography and core biopsy for a solid lump", ok: true, why: "The chapter's imaging and biopsy sequence.", ref: "Benign breast chapter [1]" },
          { t: "Excise first, image later", ok: false, harm: 20, pit: "test", why: "Imaging and core biopsy come first." },
          { t: "Aspirate a solid lump and stop", ok: false, harm: 20, pit: "test", why: "Aspiration is only for cysts." },
          { t: "Tumour markers only", ok: false, harm: 15, pit: "test", why: "Not part of the assessment." }
        ] },
      { type: "choose", tag: "Refer", q: "After biopsy confirms cancer?", sec: "manage",
        teach: "Any red flag: cancer pathway — see the Breast cancer page.",
        options: [
          { t: "Breast cancer pathway (see breast cancer chapter) — MDT", ok: true, why: "Confirmed cancer follows the cancer pathway.", ref: "Benign breast chapter [1]" },
          { t: "Supportive bra and analgesia", ok: false, harm: 25, pit: "reassure", why: "That's for fibrocystic pain." },
          { t: "Observe the lump", ok: false, harm: 25, pit: "reassure", why: "A cancer needs active treatment." },
          { t: "Herbal treatment", ok: false, harm: 25, why: "Not evidence-based; delays cure." }
        ] },
      { type: "choose", tag: "Daughter", q: "Daughter, 22: 2 cm smooth, rubbery, very mobile, painless lump.", sec: "populations",
        teach: "Probable fibroadenoma: ultrasound; core biopsy if imaging not classic or the lump grows. Simple fibroadenoma = no added risk. Observe or excise per size/growth/preference.",
        options: [
          { t: "Probable fibroadenoma — ultrasound; biopsy if not classic or growing", ok: true, why: "The chapter's typical-patient plan.", ref: "Benign breast chapter [1]" },
          { t: "Mastectomy", ok: false, harm: 25, why: "A fibroadenoma is benign tissue." },
          { t: "No imaging at all", ok: false, harm: 15, why: "Every new lump is examined and imaged." },
          { t: "Antibiotics", ok: false, harm: 10, why: "There is no sign of infection." }
        ] }
    ],
    debrief: `<ul><li><b>Red flags: hard irregular, fixed, dimpling, nipple retraction, bloody discharge, fixed nodes</b> → cancer pathway.</li>
      <li>Every new lump is examined and imaged.</li>
      <li>Ultrasound first; cyst → aspirate if symptomatic; solid → mammography + core biopsy.</li>
      <li>Young, smooth, mobile, rubbery = fibroadenoma: ultrasound ± biopsy.</li></ul>`
  });

  /* ===================== 5. Balanitis ===================== */
  add({
    id: "balanitis-48-itchy-glans-glucose-15", chapter: "balanitis", chapterTitle: "Balanitis & Balanoposthitis",
    title: "Itchy red glans — and a sugar of 15", teaser: "A 48-year-old man has itchy red patches on the glans with white discharge for 3 weeks, recurring after 2 pharmacy creams. He is overweight, thirsty and passes urine at night. Random glucose is 15 mmol/L.", specialty: "General medicine / Urology", hue: 100, level: 3, diff: 5, band: 6,
    badge: "Check the Sugar", diagnosis: "Candidal balanoposthitis revealing diabetes",
    patient: "Man, 48", setting: "District hospital OPD",
    vitals: { Glucose: "15 mmol/L", BMI: "31", Foreskin: "retracts", Nodes: "none" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Uncontrolled diabetes keeps the infection coming back." },
    objectives: [
      { t: "Diagnose and find the driver", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Persistent ulcer", stages: [7] }
    ],
    pitfalls: [
      { id: "glucose", t: "Not checking glucose." },
      { id: "dose", t: "Antifungal dose or form error." }
    ],
    intro: "<p>Recurrent <b>itchy red glans with white discharge</b>; random glucose 15.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Symptoms, sex, partners, hygiene, soaps, thirst, nocturia", a: "<b>Itch, soreness, white discharge for 3 weeks; one regular partner; washes with harsh soap; thirst and nocturia for 2 months.</b>", k: "key", min: 1, why: "Hygiene, soaps, STI risk and diabetes symptoms.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Glans, foreskin, ulcers, nodes, white scarring", a: "<b>Red glans with satellite patches and white curd under the foreskin; foreskin retracts; no ulcer, vesicles or white scarring; no nodes.</b>", k: "key", min: 1, why: "Look for ulcers, vesicles, phimosis, nodes and lichen sclerosus.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swab for candida and STIs; fasting glucose and HbA1c", tier: 2, tat: 120, a: "<b>Swab: Candida; STI tests negative. Fasting glucose 11.2; HbA1c 9.1%.</b>", k: "key", why: "Swab for candida and STIs; fasting glucose and HbA1c.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Candida is the commonest infectious cause; diabetes predisposes. Balanitis is a common first sign of diabetes — always check glucose.",
        options: [
          { t: "Candidal balanoposthitis revealing diabetes", ok: true, why: "This matches the chapter's typical patient exactly.", ref: "Balanitis chapter [1][2]" },
          { t: "Genital herpes", ok: false, harm: 10, why: "Herpes gives grouped painful vesicles." },
          { t: "Syphilis", ok: false, harm: 10, why: "Syphilis gives a painless ulcer (chancre)." },
          { t: "Penile cancer", ok: false, harm: 10, why: "No persistent ulcer or mass." }
        ] },
      { type: "choose", tag: "Driver", q: "Why did the pharmacy creams fail?", sec: "ddx",
        teach: "Predisposing: poor hygiene, diabetes, phimosis. Trapped secretions + glucose → candida/anaerobes. Contact dermatitis from harsh soaps.",
        options: [
          { t: "Undiagnosed diabetes (and harsh soap) keeps driving it", ok: true, why: "Diabetes and irritants are listed predisposing factors.", ref: "Balanitis chapter [1][2]" },
          { t: "Resistant bacteria", ok: false, harm: 10, why: "The swab grew candida, not bacteria." },
          { t: "He didn't use enough cream", ok: false, harm: 15, pit: "glucose", why: "Glucose 15 is the main driver." },
          { t: "An STI", ok: false, harm: 10, why: "His STI tests are all negative." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Hygiene: retract and wash with water daily; avoid harsh soaps. Saline irrigation if needed. Candida: clotrimazole 1% cream or oral fluconazole 150 mg single dose (standard practice). Start diabetes care.",
        options: [
          { t: "Retract and wash with water daily; stop harsh soap", ok: true, why: "These are the chapter's hygiene measures.", ref: "Balanitis chapter [1][2]" },
          { t: "Oral fluconazole single dose (NEML 100 mg tablets)", ok: true, why: "Oral fluconazole for candida; NEML lists 100 mg tablets.", ref: "Balanitis chapter (NEML)" },
          { t: "Start diabetes care", ok: true, why: "The diabetes must be treated to prevent recurrence.", ref: "Balanitis chapter" },
          { t: "Clotrimazole vaginal tablets crushed onto the glans", ok: false, harm: 15, pit: "dose", why: "NEML clotrimazole is vaginal only; not for this use." }
        ] },
      { type: "choose", tag: "Dose", q: "Fluconazole for candidal balanitis?", sec: "drugs",
        teach: "Oral fluconazole 150 mg single dose (DOSE: STANDARD PRACTICE). NEML: fluconazole 100 mg tablet.",
        options: [
          { t: "A single oral dose (150 mg standard; NEML tablet is 100 mg)", ok: true, why: "The chapter gives a single 150 mg dose; NEML stocks 100 mg.", ref: "Balanitis chapter (standard practice; NEML)" },
          { t: "1,500 mg single dose", ok: false, harm: 30, pit: "dose", why: "This is tenfold the 150 mg dose." },
          { t: "150 mg daily for 6 months", ok: false, harm: 20, pit: "dose", why: "A single dose is enough for uncomplicated candida." },
          { t: "IV fluconazole", ok: false, harm: 15, pit: "dose", why: "Oral treatment is appropriate." }
        ] },
      { type: "choose", tag: "Ulcer", scene: "<p>A <b>68-year-old</b> has a persistent ulcer on the glans for 2 months, not healing with antifungals.</p>", q: "Next?", sec: "populations",
        teach: "Penile cancer: persistent ulcer or mass in older men. Lichen sclerosus (BXO): white, scarred glans and tight foreskin. Persistent phimosis after inflammation: circumcision.",
        options: [
          { t: "Suspect penile cancer — urology referral for biopsy", ok: true, why: "A persistent ulcer in an older man needs biopsy.", ref: "Balanitis chapter (ddx)" },
          { t: "More antifungal cream", ok: false, harm: 25, why: "A non-healing ulcer needs biopsy, not more cream." },
          { t: "Steroid cream for 6 months", ok: false, harm: 20, why: "Delays diagnosis of a possible cancer." },
          { t: "Reassure", ok: false, harm: 25, why: "A persistent ulcer can be cancer." }
        ] }
    ],
    debrief: `<ul><li>Candida is the commonest cause; <b>always check glucose — balanitis often reveals diabetes</b>.</li>
      <li>Swab for candida and STIs; fasting glucose and HbA1c.</li>
      <li>Hygiene with water, no harsh soaps; oral fluconazole single dose (NEML 100 mg); treat diabetes.</li>
      <li>Persistent ulcer in older men → biopsy; persistent phimosis → circumcision.</li></ul>`
  });
})();
