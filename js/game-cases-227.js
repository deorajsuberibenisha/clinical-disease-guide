/* Clinical Quest cases, set 227 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — pituitary, adrenal and thyroid.
   Acromegaly, steroid-injection Cushing, Sheehan syndrome, craniopharyngioma, subacute thyroiditis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks STANDARD or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Acromegaly ===================== */
  add({
    id: "acromegaly-shoes-carpal-photo", chapter: "acromegaly", chapterTitle: "Acromegaly & Gigantism",
    title: "Bigger shoes, coarser face", teaser: "A 42-year-old man needs bigger shoes, sweats heavily, has carpal tunnel in both hands and headaches. Next to a photo from 10 years ago his face looks coarser. His new diabetes and BP are part of the same story.", specialty: "Endocrinology", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Compare the Old Photo", diagnosis: "Acromegaly from a GH-secreting pituitary adenoma",
    patient: "Man, 42", setting: "Medical OPD, JDWNRH",
    vitals: { BP: "158/96", HR: "82", Glucose: "13 mmol/L", BMI: "29" }, start: 60, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Uncontrolled GH raises cardiovascular and cancer risk over time." },
    objectives: [
      { t: "Suspect GH excess", stages: [3] },
      { t: "Confirm and image", stages: [4] },
      { t: "Treat and screen complications", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "random-gh", t: "Relying on a random GH." },
      { id: "miss-comp", t: "Missing complications." }
    ],
    intro: "<p>A 42-year-old has <b>bigger shoes</b>, heavy sweating, <b>bilateral carpal tunnel</b> and headaches; his face is coarser than 10 years ago.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Rings, shoes, old photos", a: "<b>Ring no longer fits; shoe size up two; old ID photo looks different.</b>", k: "key", min: 1, why: "Progressive change over time separates acromegaly from familial features.", sec: "ddx" },
        { t: "Vision, headache", a: "Bumps into door frames on both sides.", k: "ok", min: 1, why: "Bitemporal field loss from a pituitary mass.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Face, hands, fields", a: "<b>Frontal bossing, big jaw, gaps between teeth, large tongue; spade hands; bitemporal field loss.</b>", k: "key", min: 1, why: "Classic acromegalic features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "IGF-1, glucose, BP", tier: 2, tat: 120, a: "<b>IGF-1 raised 5× normal; diabetes; hypertension.</b>", k: "key", why: "IGF-1 is the screening test.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "overview",
        teach: "Acromegaly: excess GH after epiphyses close, nearly always pituitary adenoma; coarse face, bigger rings/shoes, sweating, headache, carpal tunnel, gaps between teeth. Hypothyroidism: coarse skin but slow, cold, low T4.",
        options: [
          { t: "Acromegaly", ok: true, why: "Progressive coarsening, carpal tunnel, sweating, raised IGF-1.", ref: "Acromegaly chapter [1][2]" },
          { t: "Hypothyroidism", ok: false, harm: 15, why: "No slowing or cold intolerance; IGF-1 is high." },
          { t: "Familial coarse features", ok: false, harm: 15, why: "His features changed over time." },
          { t: "Simple obesity", ok: false, harm: 15, why: "Doesn't enlarge hands, jaw and tongue." }
        ] },
      { type: "choose", tag: "Confirm", q: "Confirm?", sec: "glance",
        teach: "IGF-1 (3–10× raised); GH not suppressed after 75 g glucose; then MRI of the sella.",
        options: [
          { t: "GH suppression test (75 g glucose), then pituitary MRI", ok: true, why: "Failure to suppress GH confirms; MRI finds the adenoma.", ref: "Acromegaly chapter [1]" },
          { t: "Random GH level alone", ok: false, harm: 15, pit: "random-gh", why: "GH is pulsatile; use the suppression test." },
          { t: "CT abdomen", ok: false, harm: 10, why: "Image the pituitary sella, not the abdomen." },
          { t: "No confirmation — start octreotide", ok: false, harm: 20, why: "Confirm GH excess and image first." }
        ] },
      { type: "choose", tag: "Treat", q: "MRI: pituitary macroadenoma. First-line?", sec: "manage",
        teach: "Transsphenoidal surgery first line; somatostatin ligands, cabergoline, pegvisomant if surgery contraindicated or not curative; radiation when others fail. Cure: normal IGF-1 and suppressed GH.",
        options: [
          { t: "Referral for transsphenoidal surgery", ok: true, why: "Surgery is first line for most.", ref: "Acromegaly chapter [1]" },
          { t: "Radiotherapy first", ok: false, harm: 15, why: "Radiation is for when others fail; GH falls slowly." },
          { t: "Observe yearly", ok: false, harm: 25, why: "Uncontrolled GH increases mortality." },
          { t: "Insulin only", ok: false, harm: 20, why: "Treats diabetes, not the tumour." }
        ] },
      { type: "choose", tag: "Complications", multi: true, q: "Screen and treat — select all.", sec: "glance",
        teach: "Risks: diabetes, hypertension, heart disease, colon polyps/cancer, increased mortality if uncontrolled.",
        options: [
          { t: "Treat diabetes and hypertension", ok: true, why: "Both are common in acromegaly.", ref: "Acromegaly chapter [1]" },
          { t: "Cardiac assessment (enlarged heart)", ok: true, why: "Heart enlargement and failure." },
          { t: "Colonoscopy for polyps", ok: true, why: "Colon polyp and cancer risk." },
          { t: "No further checks needed", ok: false, harm: 20, pit: "miss-comp", why: "Complications drive mortality." }
        ] },
      { type: "choose", tag: "Drugs", q: "Surgery fails; IGF-1 still high. In Bhutan?", sec: "drugs",
        teach: "Octreotide short-acting injection is on the NEML; long-acting forms are not (long-acting 10–40 mg IM monthly). Cabergoline for mild disease.",
        options: [
          { t: "Somatostatin ligand (short-acting octreotide locally; long-acting via referral); cabergoline if mild", ok: true, why: "Medical therapy when surgery is not curative.", ref: "Acromegaly chapter [1]; NEML" },
          { t: "Long-acting octreotide 100–400 mg monthly", ok: false, harm: 30, why: "Tenfold error: the dose is 10–40 mg." },
          { t: "Accept high IGF-1", ok: false, harm: 20, why: "The aim is a normal IGF-1." },
          { t: "Levothyroxine", ok: false, harm: 15, why: "Levothyroxine does not treat GH excess." }
        ] }
    ],
    debrief: `<ul><li><b>Bigger shoes/rings, coarse face vs old photo, carpal tunnel, sweating</b> → IGF-1.</li>
      <li><b>Confirm</b> with GH not suppressed by 75 g glucose; MRI sella.</li>
      <li><b>Transsphenoidal surgery first;</b> somatostatin ligands, cabergoline, radiation next.</li>
      <li><b>Screen</b> diabetes, BP, heart, colon.</li></ul>`
  });

  /* ===================== 2. Cushing — injections ===================== */
  add({
    id: "cushing-pain-injections-wangdue", chapter: "cushing-syndrome", chapterTitle: "Cushing Syndrome (incl. steroid-induced)",
    title: "Monthly 'pain injections'", teaser: "A 52-year-old man from Wangdue has a moon face, bruises easily, can't climb stairs, BP 170/100 and new diabetes. For a year he's had monthly 'pain injections' for his knees at a private clinic. The commonest Cushing is in a syringe.", specialty: "Endocrinology", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Never Stop Suddenly", diagnosis: "Steroid-induced (exogenous) Cushing syndrome",
    patient: "Man, 52", setting: "Medical OPD, Wangdue",
    vitals: { BP: "170/100", HR: "88", Glucose: "15 mmol/L", BMI: "31" }, start: 60, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Ongoing steroid exposure worsens bone, BP and infection risk." },
    objectives: [
      { t: "Find the steroid source", stages: [3] },
      { t: "Withdraw safely", stages: [4, 5] },
      { t: "Endogenous Cushing work-up", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "stop-sudden", t: "Stopping steroids suddenly." },
      { id: "test-first", t: "Dexamethasone tests before excluding exogenous steroids." }
    ],
    intro: "<p>A 52-year-old has <b>central weight gain, bruising, proximal weakness, BP 170/100 and new diabetes</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Injections, tablets, creams, remedies", a: "<b>Monthly 'pain injections' in the knee for a year; an unlabelled herbal remedy.</b>", k: "key", min: 1, why: "Exogenous steroid is by far the commonest cause.", sec: "glance" },
        { t: "Mood, fractures", a: "Low mood; back pain.", k: "ok", min: 1, why: "Depression and osteoporosis are complications.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, muscles, fat", a: "<b>Moon face, plethora, wide purple striae > 1 cm, bruises, can't rise from squat.</b>", k: "key", min: 1, why: "Most discriminating: bruising, plethora, proximal weakness, wide purple striae.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose, potassium, ECG", tier: 1, tat: 60, a: "<b>Diabetes; K 3.6.</b>", k: "key", why: "Complications.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Cause", q: "Likely cause?", sec: "invest",
        teach: "Exclude exogenous steroids first. The commonest cause by far is steroid medicine — tablets, injections, creams, adulterated remedies.",
        options: [
          { t: "Steroid-induced Cushing from repeated injections (± adulterated remedy)", ok: true, why: "A year of monthly steroid injections.", ref: "Cushing chapter [1]; Bhutan note" },
          { t: "Pituitary adenoma — order MRI", ok: false, harm: 15, pit: "test-first", why: "Exclude exogenous steroids first." },
          { t: "Simple obesity", ok: false, harm: 20, why: "Striae, bruising and weakness are discriminating." },
          { t: "Dexamethasone suppression test now", ok: false, harm: 15, pit: "test-first", why: "Exogenous steroid explains it; testing first misleads." }
        ] },
      { type: "choose", tag: "Withdraw", q: "Plan for the steroid?", sec: "manage",
        teach: "Reduce to lowest dose and taper — never stop suddenly (adrenal crisis); sick-day cover; consider adrenal testing before stopping; steroid-sparing treatment for knees.",
        options: [
          { t: "No more injections; treat knees without steroids; assess adrenal function and cover with sick-day rules", ok: true, why: "His own adrenals are suppressed.", ref: "Cushing chapter (STANDARD); adrenal insufficiency page" },
          { t: "Stop everything and discharge", ok: false, harm: 25, pit: "stop-sudden", why: "Sudden withdrawal risks adrenal crisis." },
          { t: "Continue injections — they help his knees", ok: false, harm: 25, why: "More injections mean ongoing harm." },
          { t: "Double the injection frequency", ok: false, harm: 30, why: "That only adds more steroid excess." }
        ] },
      { type: "choose", tag: "Protect", multi: true, q: "Meanwhile — select all.", sec: "manage",
        teach: "Bone protection, BP and glucose control.",
        options: [
          { t: "Treat BP and diabetes", ok: true, why: "Complications of cortisol excess.", ref: "Cushing chapter (STANDARD)" },
          { t: "Bone protection", ok: true, why: "Cortisol excess causes osteoporosis." },
          { t: "Sick-day rules and steroid card", ok: true, why: "His own adrenals are suppressed." },
          { t: "Reassure; no follow-up", ok: false, harm: 20, why: "He needs BP, glucose and adrenal follow-up." }
        ] },
      { type: "choose", tag: "Endogenous", scene: "<p>A <b>35-year-old woman</b> with no steroid exposure has the same features.</p>", q: "Screening test?", sec: "invest",
        teach: "1 mg overnight dexamethasone test (8–9 am cortisol < 50 nmol/L excludes) or 24-h urine free cortisol × 2–3.",
        options: [
          { t: "1 mg overnight dexamethasone test (or 24-h urine free cortisol × 2–3)", ok: true, why: "Cortisol < 50 nmol/L next morning excludes.", ref: "Cushing chapter [1]" },
          { t: "Random morning cortisol", ok: false, harm: 15, why: "Use a suppression or urine test." },
          { t: "Pituitary MRI first", ok: false, harm: 15, why: "Confirm cortisol excess before imaging." },
          { t: "10 mg dexamethasone test", ok: false, harm: 20, why: "Screening uses 1 mg dexamethasone, not 10 mg." }
        ] },
      { type: "choose", tag: "Localise", q: "Cortisol excess confirmed; ACTH is low.", sec: "invest",
        teach: "ACTH low = adrenal; normal/high = pituitary or ectopic → pituitary MRI or adrenal/chest CT.",
        options: [
          { t: "Adrenal cause — CT adrenals", ok: true, why: "Low ACTH means ACTH-independent.", ref: "Cushing chapter [1]" },
          { t: "Pituitary MRI", ok: false, harm: 15, why: "Low ACTH points to adrenal." },
          { t: "Chest CT for ectopic ACTH", ok: false, harm: 15, why: "Ectopic ACTH gives high ACTH." },
          { t: "Start metyrapone without imaging", ok: false, harm: 15, why: "Localise the source before blocking drugs." }
        ] }
    ],
    debrief: `<ul><li><b>Commonest Cushing = steroid medicine</b> (injections, creams, adulterated remedies) — ask first.</li>
      <li><b>Never stop suddenly;</b> sick-day rules; treat BP, glucose, bones.</li>
      <li><b>Endogenous screen:</b> 1 mg overnight dexamethasone (&lt; 50 nmol/L excludes) or 24-h UFC.</li>
      <li><b>ACTH low = adrenal;</b> normal/high = pituitary or ectopic.</li></ul>`
  });

  /* ===================== 3. Sheehan ===================== */
  add({
    id: "sheehan-pph-no-milk-na128", chapter: "pituitary-disorders", chapterTitle: "Pituitary Disorders: Hypopituitarism & Prolactinoma",
    title: "No milk, no periods since the bleed", teaser: "A 32-year-old from Zhemgang had a massive PPH 18 months ago. She couldn't breastfeed, her periods never returned, and she's always cold and tired. Na 128, free T4 low, TSH normal. Which hormone first matters.", specialty: "Endocrinology", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Cortisol Before Thyroxine", diagnosis: "Sheehan syndrome (hypopituitarism)",
    patient: "Woman, 32", setting: "Medical OPD, Gelephu",
    vitals: { BP: "96/62", HR: "58", Na: "128 mmol/L", Glucose: "3.8 mmol/L" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated cortisol deficiency risks adrenal crisis." },
    objectives: [
      { t: "Recognise hypopituitarism", stages: [3] },
      { t: "Replace in the right order", stages: [4, 5] },
      { t: "Prolactinoma and apoplexy", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "t4-first", t: "Thyroxine before cortisol." },
      { id: "tsh-titrate", t: "Titrating thyroxine to TSH." }
    ],
    intro: "<p>A 32-year-old with a <b>massive PPH 18 months ago</b> couldn't breastfeed, has <b>no periods</b>, is cold and tired; <b>Na 128</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Delivery, lactation, periods", a: "<b>Massive PPH, transfused; no milk; no periods since.</b>", k: "key", min: 1, why: "Failure to lactate and amenorrhoea after severe PPH = Sheehan.", sec: "presentation" },
        { t: "Thirst, urine", a: "Normal.", k: "ok", min: 1, why: "DI is uncommon in Sheehan.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, hair, BP", a: "<b>Pale, not pigmented; sparse body hair; BP 96/62; slow pulse.</b>", k: "key", min: 1, why: "ACTH loss: no hyperpigmentation (unlike primary adrenal failure).", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Morning cortisol, FT4, TSH, LH/FSH, prolactin", tier: 2, tat: 120, a: "<b>Cortisol low; FT4 low with normal TSH; low LH/FSH and prolactin.</b>", k: "key", why: "Central deficiency of several axes.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "presentation",
        teach: "Hypopituitarism: low free T4 with low/normal TSH; low Na, hypoglycaemia. Primary hypothyroidism has high TSH; primary adrenal insufficiency has hyperpigmentation and high K.",
        options: [
          { t: "Sheehan syndrome — hypopituitarism after PPH", ok: true, why: "Post-PPH, no lactation, central hypothyroidism, low cortisol.", ref: "Pituitary chapter [1] (STANDARD)" },
          { t: "Primary hypothyroidism", ok: false, harm: 15, why: "In primary hypothyroidism TSH would be high." },
          { t: "Addison disease", ok: false, harm: 15, why: "No pigmentation; ACTH deficiency." },
          { t: "Postnatal depression", ok: false, harm: 20, why: "Hormone results are abnormal." }
        ] },
      { type: "choose", tag: "Order", q: "Which first?", sec: "glance",
        teach: "Replace cortisol before thyroxine — thyroxine first can precipitate adrenal crisis. Glucocorticoid: prednisolone 3–5 mg/day or hydrocortisone, with sick-day rules.",
        options: [
          { t: "Glucocorticoid first (prednisolone 3–5 mg/day), sick-day rules; then thyroxine", ok: true, why: "Thyroxine first can precipitate adrenal crisis.", ref: "Pituitary chapter [1] (STANDARD)" },
          { t: "Thyroxine first", ok: false, harm: 35, pit: "t4-first", why: "Can precipitate adrenal crisis." },
          { t: "Both at once, no sick-day rules", ok: false, harm: 20, why: "Steroid first; teach sick-day rules." },
          { t: "Prednisolone 30–50 mg/day lifelong", ok: false, harm: 30, why: "Tenfold error: the dose is 3–5 mg." }
        ] },
      { type: "choose", tag: "Thyroxine", q: "How to monitor thyroxine?", sec: "manage",
        teach: "Titrate thyroxine to free T4 (TSH is not useful in central hypothyroidism). Sex hormones unless contraindicated; re-test axes.",
        options: [
          { t: "Titrate to free T4; add oestrogen/progestogen replacement", ok: true, why: "TSH is not useful in central disease.", ref: "Pituitary chapter [1]" },
          { t: "Titrate to TSH", ok: false, harm: 25, pit: "tsh-titrate", why: "TSH stays low/normal regardless." },
          { t: "No sex hormones", ok: false, harm: 15, why: "Replace unless contraindicated." },
          { t: "Stop thyroxine once she feels well", ok: false, harm: 25, why: "Replacement in Sheehan is lifelong." }
        ] },
      { type: "choose", tag: "Prolactinoma", scene: "<p>Another woman has <b>galactorrhoea, amenorrhoea</b>, prolactin 10× normal, microadenoma; not on any drugs, TSH normal.</p>", q: "Treatment?", sec: "manage",
        teach: "Dopamine agonist: cabergoline (preferred) or bromocriptine; stop when pregnancy confirmed. Exclude pregnancy, hypothyroidism, antipsychotics, metoclopramide, kidney failure.",
        options: [
          { t: "Cabergoline (or bromocriptine); stop if pregnancy confirmed", ok: true, why: "Dopamine agonists are first line.", ref: "Pituitary chapter [2]" },
          { t: "Immediate surgery", ok: false, harm: 15, why: "Drugs first; surgery if they fail." },
          { t: "Metoclopramide", ok: false, harm: 25, why: "Metoclopramide raises prolactin further." },
          { t: "Ignore — prolactin is a stress hormone", ok: false, harm: 20, why: "10× normal with symptoms needs treatment." }
        ] },
      { type: "choose", tag: "Apoplexy", multi: true, scene: "<p>A man with a known adenoma has <b>sudden severe headache, visual loss and a third-nerve palsy</b>.</p>", q: "Pituitary apoplexy — select all.", sec: "scenarios",
        teach: "Pituitary apoplexy: sudden headache, visual loss, eye-movement palsy, drowsiness → hydrocortisone IV and urgent neurosurgery.",
        options: [
          { t: "IV hydrocortisone now", ok: true, why: "Acute ACTH loss can be fatal.", ref: "Pituitary chapter [1]" },
          { t: "Urgent neurosurgery (visual loss, ophthalmoplegia)", ok: true, why: "Decompression saves vision." },
          { t: "Urgent imaging", ok: true, why: "Confirms haemorrhage into the adenoma." },
          { t: "Analgesia and review tomorrow", ok: false, harm: 30, why: "Pituitary apoplexy is an emergency." }
        ] }
    ],
    debrief: `<ul><li><b>Severe PPH → no lactation, no periods, cold, low Na</b> = Sheehan.</li>
      <li><b>Low FT4 with normal TSH</b> = central; no pigmentation.</li>
      <li><b>Steroid before thyroxine;</b> titrate T4 to FT4.</li>
      <li><b>Prolactinoma:</b> cabergoline; <b>apoplexy:</b> IV hydrocortisone + neurosurgery.</li></ul>`
  });

  /* ===================== 4. Craniopharyngioma ===================== */
  add({
    id: "cranio-boy-9-growth-fields-thirst", chapter: "craniopharyngioma", chapterTitle: "Craniopharyngioma",
    title: "Falling off his growth curve", teaser: "A 9-year-old boy's growth has slowed, he has morning headaches, drinks water all night, and his teacher says he misses things on the board. His growth chart tells you to look above the pituitary.", specialty: "Paediatric endocrinology", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Plot the Growth", diagnosis: "Craniopharyngioma with diabetes insipidus",
    patient: "Boy, 9", setting: "Paediatric OPD, JDWNRH",
    vitals: { HR: "80", BP: "104/66", Height: "below 3rd centile (was 25th)", Na: "148 mmol/L" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Vision and hypothalamic damage progress as the tumour grows." },
    objectives: [
      { t: "Recognise a suprasellar mass", stages: [3] },
      { t: "Investigate and stabilise", stages: [4, 5] },
      { t: "Surgery and lifelong care", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "short-normal", t: "Calling it constitutional short stature." },
      { id: "no-hormone", t: "Missing hormone replacement." }
    ],
    intro: "<p>A 9-year-old has <b>slowing growth</b>, <b>morning headaches</b>, <b>thirst and night-time urine</b>, and difficulty seeing the board.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Headache, vomiting, thirst", a: "<b>Morning headaches with vomiting; drinks 4 L a day; wets the bed again.</b>", k: "key", min: 1, why: "Raised pressure and diabetes insipidus.", sec: "presentation" },
        { t: "Growth records", a: "Height dropped from 25th to below 3rd centile in 2 years.", k: "ok", min: 1, why: "Crossing centiles is never normal.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Visual fields, fundi, growth", a: "<b>Bitemporal field loss; mild papilloedema; plotted height crossing centiles.</b>", k: "key", min: 1, why: "Optic chiasm compression and raised pressure.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine and serum osmolality, sodium, cortisol, FT4", tier: 2, tat: 120, a: "<b>Dilute urine with Na 148; low cortisol; low FT4.</b>", k: "key", why: "DI plus anterior pituitary deficiency.", sec: "drugs" }
      ] },
      { type: "choose", tag: "Recognise", q: "Most likely?", sec: "overview",
        teach: "Craniopharyngioma: benign sellar/suprasellar tumour; 30–50% in children; vision, headache, growth failure, DI. Pituitary adenoma: adults, usually solid.",
        options: [
          { t: "Craniopharyngioma — needs MRI", ok: true, why: "Growth failure, bitemporal loss, DI, raised pressure in a child.", ref: "Craniopharyngioma chapter [1]" },
          { t: "Constitutional short stature", ok: false, harm: 25, pit: "short-normal", why: "Crossing centiles with headaches and DI is not constitutional." },
          { t: "Migraine and type 1 diabetes", ok: false, harm: 20, why: "Dilute urine and high Na = DI, not diabetes mellitus." },
          { t: "Refractive error", ok: false, harm: 15, why: "Bitemporal field loss is chiasmal." }
        ] },
      { type: "choose", tag: "Stabilise", multi: true, q: "Before surgery — select all.", sec: "drugs",
        teach: "Hormone replacement: hydrocortisone for cortisol deficiency; thyroxine; desmopressin for DI (all NEML). Steroid before thyroxine.",
        options: [
          { t: "Hydrocortisone replacement (stress cover for surgery)", ok: true, why: "His cortisol is low, so replace it.", ref: "Craniopharyngioma chapter; pituitary chapter" },
          { t: "Desmopressin for diabetes insipidus", ok: true, why: "Dilute urine with Na 148 means DI." },
          { t: "Thyroxine after steroid is started", ok: true, why: "Steroid first, then thyroxine." },
          { t: "Fluid restriction", ok: false, harm: 30, why: "In DI it causes dangerous hypernatraemia." }
        ] },
      { type: "choose", tag: "Image", q: "Next?", sec: "overview",
        teach: "MRI, hormone tests and a formal eye examination; MRI and neurosurgery need referral.",
        options: [
          { t: "Urgent MRI and neurosurgical referral; formal eye examination", ok: true, why: "Defines the mass and urgency.", ref: "Craniopharyngioma chapter [1]; Bhutan note" },
          { t: "Skull X-ray only", ok: false, harm: 15, why: "An MRI is needed, not an X-ray." },
          { t: "Growth hormone injections", ok: false, harm: 25, why: "Treat the tumour before growth hormone." },
          { t: "Review in 6 months", ok: false, harm: 25, why: "His vision is at risk if delayed." }
        ] },
      { type: "choose", tag: "Surgery", q: "MRI: cystic suprasellar mass with hydrocephalus.", sec: "manage",
        teach: "Surgery (transsphenoidal or craniotomy); complete removal often not possible near optic nerves/hypothalamus; radiotherapy after incomplete removal; hydrocephalus: ETV or shunt; protect the hypothalamus.",
        options: [
          { t: "Surgery planned to protect the hypothalamus; radiotherapy if incomplete; treat hydrocephalus", ok: true, why: "Hypothalamic involvement drives long-term outcome.", ref: "Craniopharyngioma chapter [1][2] (Müller 2026)" },
          { t: "Radical removal at any cost", ok: false, harm: 20, why: "Hypothalamic damage worsens outcome." },
          { t: "Chemotherapy only", ok: false, harm: 20, why: "Treatment is surgery ± radiotherapy." },
          { t: "Leave hydrocephalus untreated", ok: false, harm: 30, why: "Raised pressure must be relieved." }
        ] },
      { type: "choose", tag: "Lifelong", q: "After surgery he is back in Mongar.", sec: "populations",
        teach: "Lifelong hormone replacement — desmopressin, thyroxine, hydrocortisone can be continued locally; GH and sex hormones via specialist.",
        options: [
          { t: "Continue hydrocortisone (with sick-day rules), thyroxine, desmopressin locally; specialist for GH and puberty", ok: true, why: "Lifelong replacement is often needed.", ref: "Craniopharyngioma chapter; NEML" },
          { t: "Stop hormones after surgery", ok: false, harm: 30, pit: "no-hormone", why: "Deficiencies usually persist." },
          { t: "No sick-day rules", ok: false, harm: 25, pit: "no-hormone", why: "Without sick-day rules he risks adrenal crisis." },
          { t: "Discharge from follow-up", ok: false, harm: 20, why: "Recurrence and hormone needs." }
        ] }
    ],
    debrief: `<ul><li><b>Child crossing growth centiles + headache + DI + bitemporal loss</b> → craniopharyngioma.</li>
      <li><b>Hydrocortisone, desmopressin, then thyroxine;</b> never fluid-restrict DI.</li>
      <li><b>MRI, surgery protecting the hypothalamus,</b> radiotherapy if incomplete.</li>
      <li><b>Lifelong hormones</b> with sick-day rules.</li></ul>`
  });

  /* ===================== 5. Subacute thyroiditis ===================== */
  add({
    id: "subacute-thyroiditis-tender-esr", chapter: "subacute-thyroiditis", chapterTitle: "Subacute (de Quervain) Thyroiditis",
    title: "A sore throat that's really the thyroid", teaser: "A 38-year-old teacher, 3 weeks after a cold, has fever, neck pain radiating to her jaw, palpitations and tremor. Her thyroid is exquisitely tender. T4 high, TSH suppressed, ESR 88. Carbimazole won't help.", specialty: "Endocrinology", hue: 170, level: 3, diff: 5, band: 6,
    badge: "Not Graves", diagnosis: "Subacute (de Quervain) thyroiditis",
    patient: "Woman, 38", setting: "Medical OPD, Paro",
    vitals: { T: "38.0 °C", HR: "112", BP: "132/78", ESR: "88" }, start: 60, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated pain and thyrotoxic symptoms disable her." },
    objectives: [
      { t: "Distinguish from Graves", stages: [3] },
      { t: "Treat symptoms", stages: [4, 5] },
      { t: "Course and mimics", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "antithyroid", t: "Antithyroid drugs." },
      { id: "pred-dose", t: "Prednisone dose error." }
    ],
    intro: "<p>A 38-year-old, <b>3 weeks after a cold</b>, has <b>fever, neck pain to the jaw, palpitations</b> and a tender thyroid.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Recent illness, pain pattern", a: "<b>Cold 3 weeks ago; neck pain shifting side to side, radiating to the ears and jaw.</b>", k: "key", min: 1, why: "Viral URI trigger; migrating pain.", sec: "presentation" },
        { t: "Eye symptoms", a: "None.", k: "ok", min: 1, why: "Eye disease suggests Graves.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Thyroid, throat", a: "<b>Firm, very tender, asymmetric thyroid; pharynx normal; tremor.</b>", k: "key", min: 1, why: "Tender thyroid separates it from pharyngitis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "TSH, T4, ESR", tier: 2, tat: 120, a: "<b>T4 high, TSH very low, ESR 88.</b>", k: "key", why: "Raised T4, very low TSH, high ESR.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "ddx",
        teach: "Painful tender thyroid after a viral illness + raised T4, very low TSH, high ESR = subacute thyroiditis; uptake low (often 0). Graves: painless, high uptake.",
        options: [
          { t: "Subacute (de Quervain) thyroiditis", ok: true, why: "Post-viral, painful tender gland, high ESR.", ref: "Subacute thyroiditis chapter [1] (Merck)" },
          { t: "Graves disease", ok: false, harm: 20, pit: "antithyroid", why: "Graves is painless with high uptake." },
          { t: "Pharyngitis", ok: false, harm: 15, why: "The thyroid itself is tender." },
          { t: "Deep neck abscess", ok: false, harm: 15, why: "She isn't toxic with neck swelling." }
        ] },
      { type: "choose", tag: "Pain", q: "Pain is severe despite ibuprofen.", sec: "manage",
        teach: "Treat pain with aspirin/NSAIDs, or prednisone 15–30 mg daily tapered over 3–4 weeks if severe.",
        options: [
          { t: "Prednisone 15–30 mg daily, tapered over 3–4 weeks", ok: true, why: "Steroids for severe pain.", ref: "Subacute thyroiditis chapter [1]" },
          { t: "Prednisone 150–300 mg", ok: false, harm: 35, pit: "pred-dose", why: "Tenfold error: the dose is 15–30 mg." },
          { t: "Antibiotics", ok: false, harm: 15, why: "It's inflammatory, not bacterial." },
          { t: "Thyroidectomy", ok: false, harm: 25, why: "The illness is self-limiting." }
        ] },
      { type: "choose", tag: "Symptoms", q: "Palpitations, HR 112?", sec: "drugs",
        teach: "Beta-blocker for symptoms; antithyroid drugs don't help (hormone leaks from damaged follicles, not overproduction).",
        options: [
          { t: "Propranolol for symptoms; no carbimazole", ok: true, why: "Thyrotoxicosis is from release, not synthesis.", ref: "Subacute thyroiditis chapter (Merck)" },
          { t: "Carbimazole", ok: false, harm: 25, pit: "antithyroid", why: "Antithyroid drugs don't help." },
          { t: "Radioactive iodine", ok: false, harm: 25, why: "Uptake is low; self-limiting." },
          { t: "Levothyroxine now", ok: false, harm: 25, why: "She is thyrotoxic now, not hypothyroid." }
        ] },
      { type: "choose", tag: "Course", multi: true, q: "Counsel her — select all true.", sec: "patho",
        teach: "Phases: thyrotoxic → sometimes transient hypothyroid → recovery within months.",
        options: [
          { t: "May become transiently hypothyroid", ok: true, why: "Damaged follicles are depleted of hormone.", ref: "Subacute thyroiditis chapter (Merck)" },
          { t: "Usually recovers within months", ok: true, why: "The illness is self-limiting." },
          { t: "Repeat thyroid tests over the coming weeks", ok: true, why: "Repeat tests track the phases." },
          { t: "Lifelong treatment is certain", ok: false, harm: 15, why: "Most patients recover fully." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p>Another woman has a <b>sudden painful lump</b> on one side of her thyroid; normal ESR.</p>", q: "Think?", sec: "ddx",
        teach: "Bleed into a thyroid nodule: sudden painful lump.",
        options: [
          { t: "Haemorrhage into a thyroid nodule — ultrasound", ok: true, why: "Sudden painful lump suggests a bleed.", ref: "Subacute thyroiditis chapter" },
          { t: "Subacute thyroiditis — prednisone", ok: false, harm: 15, why: "Normal ESR, single sudden lump." },
          { t: "Graves disease", ok: false, harm: 15, why: "Graves disease is painless." },
          { t: "Reassure, no imaging", ok: false, harm: 15, why: "Image the nodule with ultrasound." }
        ] }
    ],
    debrief: `<ul><li><b>Painful tender thyroid after a cold + high T4, low TSH, high ESR</b> = subacute thyroiditis.</li>
      <li><b>NSAID;</b> prednisone 15–30 mg tapered 3–4 weeks if severe.</li>
      <li><b>Beta-blocker;</b> antithyroid drugs don't help.</li>
      <li><b>May go hypothyroid,</b> then recovers within months.</li></ul>`
  });
})();
