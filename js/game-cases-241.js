/* Clinical Quest cases, set 241 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — eye and eye-movement judgement.
   Keratoconus (cross-link before it progresses), wet AMD (same-week referral), retinitis pigmentosa (vitamin A dose trap),
   hypertensive retinopathy as an emergency sign, internuclear ophthalmoplegia (MS vs stroke vs Wernicke). Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Keratoconus ===================== */
  add({
    id: "kc-teen-rubbing-glasses-change", chapter: "keratoconus", chapterTitle: "Keratoconus",
    title: "New glasses every six months", teaser: "A 15-year-old boy with vernal conjunctivitis rubs his eyes constantly. His glasses have changed three times in 18 months and still don't give clear vision. An optician has offered laser surgery 'when he is older'.", specialty: "Ophthalmology", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Stop Rubbing", diagnosis: "Progressive keratoconus with atopic eye rubbing",
    patient: "Boy, 15", setting: "Eye OPD, JDWNRH",
    vitals: { "VA right": "6/18 with glasses", "VA left": "6/9", Astigmatism: "rising", Atopy: "vernal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Progression in a teenager can scar the cornea before cross-linking." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Halt progression", stages: [5, 6] },
      { t: "Hydrops", stages: [7] }
    ],
    pitfalls: [
      { id: "lasik", t: "Laser refractive surgery for keratoconus." },
      { id: "rub", t: "Ignoring eye rubbing and allergy." }
    ],
    intro: "<p>A 15-year-old with <b>vernal conjunctivitis</b>, <b>constant rubbing</b>, and <b>glasses changing</b> without clear vision.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vision, glasses, itch, rubbing, family", a: "<b>Blurred, distorted vision, worse right; three new prescriptions; itchy eyes every spring, rubs hard many times a day. Cousin had 'a cornea operation'.</b>", k: "key", min: 1, why: "Frequent glasses changes, poor correction, rubbing, atopy and family history.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Retinoscopy, slit lamp, lids", a: "<b>Scissoring reflex; right inferior corneal thinning with a Fleischer ring and Vogt striae; giant papillae under the upper lids.</b>", k: "key", min: 1, why: "Scissoring reflex, Fleischer ring and Vogt striae are early signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Corneal topography / tomography, repeated", tier: 3, tat: 60, a: "<b>Inferior steepening both eyes, right worse; right cornea steeper and thinner than 6 months ago.</b>", k: "key", why: "Topography confirms and documents progression.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Keratoconus: onset 10–25 years, both eyes, asymmetric; risk eye rubbing, atopy, Down syndrome, family history. Regular astigmatism is stable and fully corrected by glasses.",
        options: [
          { t: "Progressive keratoconus", ok: true, why: "Topography shows steepening and progression.", ref: "Keratoconus chapter (Merck; EyeWiki)" },
          { t: "Regular astigmatism", ok: false, harm: 15, why: "Regular astigmatism is stable and fully corrected." },
          { t: "Corneal scar from infection", ok: false, harm: 10, why: "No injury or infection history." },
          { t: "Pellucid marginal degeneration", ok: false, harm: 10, why: "That affects older patients." }
        ] },
      { type: "choose", tag: "Halt", q: "Progression documented in a teenager. Disease-modifying step?", sec: "manage",
        teach: "Progressive disease: corneal collagen cross-linking — the main disease-modifying treatment; in children, do it promptly once progression is documented. Refer suspected cases to the national referral hospital.",
        options: [
          { t: "Prompt corneal cross-linking referral", ok: true, why: "Cross-linking halts progression; do it promptly in children.", ref: "Keratoconus chapter (EyeWiki)" },
          { t: "Laser refractive surgery when older", ok: false, harm: 25, pit: "lasik", why: "No laser refractive surgery in keratoconus." },
          { t: "Stronger glasses and review in 2 years", ok: false, harm: 20, why: "Progression may scar the cornea before then." },
          { t: "Corneal transplant now", ok: false, harm: 15, why: "Transplant is last, when lenses fail or scar blocks vision." }
        ] },
      { type: "choose", tag: "Around it", multi: true, q: "Also — select all.", sec: "manage",
        teach: "Stop eye rubbing; treat allergic itch. Vision: glasses or soft toric (mild) → RGP → hybrid → scleral lenses. Transplant (DALK or PK) when lenses fail or scar blocks vision.",
        options: [
          { t: "Stop eye rubbing and treat the allergic itch", ok: true, why: "Rubbing drives progression.", ref: "Keratoconus chapter (EyeWiki)" },
          { t: "Rigid gas-permeable or scleral lenses for vision", ok: true, why: "Listed lens ladder for vision.", ref: "Keratoconus chapter (Merck)" },
          { t: "Transplant only if lenses fail or a scar blocks vision", ok: true, why: "Transplant is the last step.", ref: "Keratoconus chapter (Merck; EyeWiki)" },
          { t: "Rubbing is harmless", ok: false, harm: 20, pit: "rub", why: "Eye rubbing is a key risk factor." }
        ] },
      { type: "choose", tag: "Screen", q: "Which group needs a low threshold for topography?", sec: "populations",
        teach: "Associations: atopy/vernal conjunctivitis + rubbing, Down syndrome, connective tissue disease, sleep apnoea, floppy lids. More common in India and Asia than 1 in 700.",
        options: [
          { t: "Children with Down syndrome or vernal conjunctivitis whose vision changes", ok: true, why: "Both are listed associations.", ref: "Keratoconus chapter (Merck; EyeWiki)" },
          { t: "Only adults over 60", ok: false, harm: 10, why: "Onset is usually at 10–25 years." },
          { t: "Only people with diabetes", ok: false, harm: 10, why: "Diabetes is not a listed association." },
          { t: "Nobody in Asia — it is rare", ok: false, harm: 15, why: "It is more common in Asia than often quoted." }
        ] },
      { type: "choose", tag: "Hydrops", scene: "<p>A year later his right cornea suddenly becomes <b>cloudy, painful and watering</b>.</p>", q: "Treatment?", sec: "drugs",
        teach: "Acute hydrops (break in Descemet): cycloplegic + sodium chloride 5%; settles over weeks–months. Both on NEML.",
        options: [
          { t: "Cycloplegic drops and sodium chloride 5% drops/ointment", ok: true, why: "The chapter's hydrops treatment.", ref: "Keratoconus chapter (EyeWiki)" },
          { t: "Emergency transplant tonight", ok: false, harm: 15, why: "Hydrops settles over weeks to months." },
          { t: "Topical steroid alone and rub to clear", ok: false, harm: 20, pit: "rub", why: "Eye rubbing worsens keratoconus." },
          { t: "Antibiotics for keratitis", ok: false, harm: 10, why: "This is hydrops, not infection." }
        ] }
    ],
    debrief: `<ul><li><b>Teen, rubbing, atopy, glasses keep changing</b> → topography.</li>
      <li><b>Cross-link promptly</b> once progression is documented; never laser refractive surgery.</li>
      <li>Stop rubbing; RGP/scleral lenses; transplant last.</li>
      <li><b>Hydrops:</b> cycloplegic + sodium chloride 5%.</li></ul>`
  });

  /* ===================== 2. Wet AMD ===================== */
  add({
    id: "amd-wavy-lines-smoker-same-week", chapter: "macular-degeneration", chapterTitle: "Age-related Macular Degeneration (AMD)",
    title: "The door frame bends", teaser: "A 71-year-old former smoker noticed three days ago that door frames look wavy in his left eye and there is a grey spot in the middle. His right eye has had slow blurring for years. The clinic offers an appointment in two months.", specialty: "Ophthalmology", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Same Week", diagnosis: "Wet AMD left eye, intermediate dry AMD right eye",
    patient: "Man, 71", setting: "Eye OPD, regional referral hospital",
    vitals: { "VA left": "6/24", "VA right": "6/12", BP: "148/90", "Smoking": "40 pack-years, stopped" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Anti-VEGF works best early; every week of delay loses central vision." },
    objectives: [
      { t: "Recognise wet AMD", stages: [3, 4] },
      { t: "Treat and protect", stages: [5, 6] },
      { t: "Low vision", stages: [7] }
    ],
    pitfalls: [
      { id: "delay", t: "Routine appointment for suspected wet AMD." },
      { id: "betacarotene", t: "Beta-carotene supplement in a smoker." }
    ],
    intro: "<p>A 71-year-old with <b>new distortion and a central grey spot</b> in one eye for 3 days.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Distortion, speed, pain, other eye", a: "<b>Wavy lines and grey central spot left eye for 3 days, painless. Right eye slowly blurred over years, needs more light to read.</b>", k: "key", min: 1, why: "New distortion or central blank spot = wet AMD until shown otherwise; right eye sounds like dry AMD.", sec: "presentation" },
        { t: "Risks", a: "Former heavy smoker; treated hypertension; father 'went blind in the centre'.", k: "ok", min: 1, why: "Smoking, hypertension and family history are risks.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Amsler grid each eye, red eye check", a: "<b>Left Amsler: bent lines and central missing area. Right: mild waviness. White, quiet eyes.</b>", k: "key", min: 1, why: "Amsler grid one eye at a time; painful red eye suggests another cause.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Dilated fundoscopy and OCT by ophthalmology", tier: 3, tat: 60, a: "<b>Left: subretinal fluid and blood at the macula. Right: extensive drusen and pigment change — intermediate dry AMD.</b>", k: "key", why: "Fluid and blood at the macula = wet AMD.", sec: "invest" }
      ] },
      { type: "choose", tag: "Urgency", q: "The clinic offers 2 months. Your decision?", sec: "manage",
        teach: "New wavy or bent lines, or a new blank spot in the centre of vision, in an older person is wet AMD until shown otherwise — refer the same week, because injections work best early. Wet: ~15%, but 80–90% of severe vision loss.",
        options: [
          { t: "Same-week referral to a retina specialist", ok: true, why: "Injections work best early.", ref: "AMD chapter (Merck)" },
          { t: "Routine 2-month appointment", ok: false, harm: 25, pit: "delay", why: "Wet AMD loses vision over days to weeks." },
          { t: "New glasses first", ok: false, harm: 15, why: "Glasses don't treat leaking vessels." },
          { t: "Cataract surgery", ok: false, harm: 15, why: "The problem is the macula, not the lens." }
        ] },
      { type: "choose", tag: "Treat", q: "Wet AMD confirmed. Treatment?", sec: "drugs",
        teach: "Wet AMD: intravitreal anti-VEGF — ranibizumab, bevacizumab or aflibercept; faricimab and high-dose aflibercept newer options; by retina specialists.",
        options: [
          { t: "Intravitreal anti-VEGF (ranibizumab, bevacizumab or aflibercept)", ok: true, why: "The chapter's treatment for wet AMD.", ref: "AMD chapter (Merck)" },
          { t: "Oral vitamins only", ok: false, harm: 20, why: "Supplements are for intermediate dry AMD, not wet." },
          { t: "Topical steroid drops", ok: false, harm: 15, why: "Not a treatment for choroidal new vessels." },
          { t: "Nothing works", ok: false, harm: 20, why: "Anti-VEGF preserves vision." }
        ] },
      { type: "choose", tag: "Supplement", multi: true, q: "Right eye has intermediate dry AMD. He is a former smoker. Select all correct.", sec: "drugs",
        teach: "Intermediate dry AMD: zinc 80 mg, copper 2 mg, vitamin C 500 mg, vitamin E 400 IU, lutein 10 mg + zeaxanthin 2 mg daily — lowers risk of advanced AMD by 25%. Beta-carotene version: never-smokers only — lung cancer risk in smokers. Zinc can cause urinary-tract problems.",
        options: [
          { t: "Lutein/zeaxanthin formula with zinc 80 mg, copper 2 mg, vitamin C 500 mg, vitamin E 400 IU", ok: true, why: "Lowers advanced AMD risk by 25%.", ref: "AMD chapter (Merck)" },
          { t: "Avoid the beta-carotene version — he smoked", ok: true, why: "Beta-carotene raises lung cancer risk in smokers.", ref: "AMD chapter (Merck)" },
          { t: "Home Amsler check of the right eye", ok: true, why: "Detects wet change in the second eye early.", ref: "AMD chapter (Merck)" },
          { t: "Zinc 800 mg daily", ok: false, harm: 25, why: "Tenfold overdose of zinc." }
        ] },
      { type: "choose", tag: "Everyone", q: "Lifestyle advice?", sec: "manage",
        teach: "Everyone: stop smoking; manage blood pressure and weight; diet with leafy green vegetables.",
        options: [
          { t: "Stay off tobacco, control BP and weight, eat leafy greens", ok: true, why: "The chapter's advice for everyone.", ref: "AMD chapter (Merck)" },
          { t: "Stop reading to rest the eyes", ok: false, harm: 10, why: "Reading doesn't harm the macula." },
          { t: "Start smoking again for appetite", ok: false, harm: 20, why: "Smoking is a major AMD risk." },
          { t: "Avoid all vegetables", ok: false, harm: 10, why: "Leafy greens are recommended." }
        ] },
      { type: "choose", tag: "Low vision", q: "Central vision remains poor in both eyes. Help?", sec: "manage",
        teach: "Low-vision care: magnifiers, strong reading glasses, large screens, read-aloud software, counselling.",
        options: [
          { t: "Low-vision aids — magnifiers, large screens, read-aloud software, counselling", ok: true, why: "The chapter's low-vision care.", ref: "AMD chapter (Merck; WHO)" },
          { t: "Nothing more can be done", ok: false, harm: 15, why: "Low-vision aids improve function." },
          { t: "Higher-dose supplements", ok: false, harm: 10, why: "Supplements don't restore lost vision." },
          { t: "Bilateral cataract surgery", ok: false, harm: 10, why: "Macular loss is not cataract." }
        ] }
    ],
    debrief: `<ul><li><b>New distortion or central spot</b> in an older person → wet AMD → <b>same-week</b> referral.</li>
      <li>Wet: intravitreal anti-VEGF.</li>
      <li>Intermediate dry: zinc 80 mg / copper 2 mg / vit C 500 mg / vit E 400 IU / lutein 10 mg + zeaxanthin 2 mg; <b>no beta-carotene in smokers</b>.</li>
      <li>Stop smoking, Amsler the other eye, low-vision aids.</li></ul>`
  });

  /* ===================== 3. Retinitis pigmentosa ===================== */
  add({
    id: "rp-night-blind-tunnel-vitamin-a-dose", chapter: "retinitis-pigmentosa", chapterTitle: "Retinitis Pigmentosa",
    title: "Can't see at dusk, walks into doors", teaser: "A 24-year-old man from a consanguineous family can't see in the dark and keeps bumping into door edges. His brother is similar. A pharmacist offers the 200,000-unit vitamin A capsule 'daily for the eyes'.", specialty: "Ophthalmology", hue: 270, level: 3, diff: 5, band: 6,
    badge: "Right Vitamin A Dose", diagnosis: "Autosomal recessive retinitis pigmentosa with macular oedema",
    patient: "Man, 24", setting: "Eye OPD, JDWNRH",
    vitals: { "VA both": "6/12", Fields: "tunnel ~15°", Hearing: "normal", Diet: "adequate" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Treatable complications (oedema, cataract) and toxicity risks need prompt management." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat complications", stages: [5, 6] },
      { t: "Vitamin A safely", stages: [7] }
    ],
    pitfalls: [
      { id: "vitadose", t: "Daily 200,000-unit vitamin A." },
      { id: "vite", t: "High-dose vitamin E." }
    ],
    intro: "<p>A 24-year-old with <b>night blindness</b>, <b>bumping into doors</b>, a similar brother, and a <b>consanguineous family</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Night vision, fields, family, hearing, diet", a: "<b>Night blindness since adolescence; narrowing side vision; brother similar; parents are cousins. Hearing normal; eats meat and greens.</b>", k: "key", min: 1, why: "Night blindness then field loss; consanguinity for AR types; hearing for Usher; diet for vitamin A deficiency.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fundus, lens, conjunctiva", a: "<b>Bone-spicule pigment in mid-periphery, narrowed arterioles, waxy pale discs; early posterior subcapsular cataract; no Bitot spots or xerosis.</b>", k: "key", min: 1, why: "Classic RP fundus; no signs of vitamin A deficiency.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ERG, fields, OCT", tier: 3, tat: 120, a: "<b>ERG: severely reduced rod responses. Fields: ring scotoma to tunnel. OCT: cystoid macular oedema both eyes.</b>", k: "key", why: "ERG confirms; OCT finds treatable macular oedema.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Night blindness + slowly shrinking field + bone-spicule pigment = RP; confirm with ERG. Vitamin A deficiency: diet, xerosis, Bitot spots; reversible. Glaucoma: disc cupping.",
        options: [
          { t: "Retinitis pigmentosa, likely autosomal recessive", ok: true, why: "Classic picture, ERG confirms; consanguinity suggests AR.", ref: "RP chapter (Merck; EyeWiki)" },
          { t: "Vitamin A deficiency", ok: false, harm: 10, why: "No xerosis or Bitot spots; diet adequate." },
          { t: "Glaucoma", ok: false, harm: 10, why: "There is no optic disc cupping." },
          { t: "Usher syndrome", ok: false, harm: 10, why: "His hearing is normal, unlike Usher." }
        ] },
      { type: "choose", tag: "Oedema", q: "Cystoid macular oedema. Treatment?", sec: "drugs",
        teach: "Macular oedema: oral acetazolamide or topical dorzolamide (both on NEML).",
        options: [
          { t: "Oral acetazolamide or topical dorzolamide", ok: true, why: "The chapter's treatment for RP macular oedema.", ref: "RP chapter (Merck; EyeWiki)" },
          { t: "No treatment is possible", ok: false, harm: 15, why: "Macular oedema is treatable." },
          { t: "Laser to the whole retina", ok: false, harm: 20, why: "Not the listed treatment." },
          { t: "High-dose vitamin E", ok: false, harm: 20, pit: "vite", why: "Vitamin E is linked to faster decline." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "Other care — select all.", sec: "manage",
        teach: "Low vision aids, mobility training, UV/blue-blocking sunglasses. Cataract: defer until the patient can no longer read with the better eye. Genetic counselling; hearing assessment for Usher. Gene therapy voretigene for biallelic RPE65.",
        options: [
          { t: "Low-vision aids and mobility training", ok: true, why: "The chapter's support measures.", ref: "RP chapter (EyeWiki)" },
          { t: "Genetic counselling for the family", ok: true, why: "Consanguinity raises AR risk.", ref: "RP chapter (Bhutan note)" },
          { t: "Defer cataract surgery until he can't read with the better eye", ok: true, why: "The chapter's timing; 83% gained 2 lines.", ref: "RP chapter (EyeWiki)" },
          { t: "Immediate cataract surgery both eyes", ok: false, harm: 15, why: "Defer until reading fails with the better eye." }
        ] },
      { type: "choose", tag: "Gene", q: "Which patient is eligible for voretigene gene therapy?", sec: "drugs",
        teach: "Gene therapy: voretigene neparvovec for confirmed biallelic RPE65.",
        options: [
          { t: "Confirmed biallelic RPE65 mutations", ok: true, why: "Voretigene is only for biallelic RPE65.", ref: "RP chapter (Merck)" },
          { t: "Any RP patient", ok: false, harm: 15, why: "Only biallelic RPE65 qualifies." },
          { t: "Autosomal dominant RP of unknown gene", ok: false, harm: 10, why: "Gene must be confirmed RPE65." },
          { t: "Usher syndrome type 1", ok: false, harm: 10, why: "Not the RPE65 indication." }
        ] },
      { type: "choose", tag: "Vitamin A", q: "The pharmacist offers the NEML 200,000-unit capsule daily. Right approach?", sec: "drugs",
        teach: "Vitamin A palmitate 15,000 IU daily may slow progression in some adults — check serum vitamin A and liver tests first and yearly; not in pregnancy, renal failure or with long-term doxycycline. Not the NEML 200,000-unit capsule. High-dose vitamin E: avoid.",
        options: [
          { t: "Vitamin A palmitate 15,000 IU daily, with baseline and yearly vitamin A and liver tests", ok: true, why: "The chapter's dose and monitoring.", ref: "RP chapter (Merck; EyeWiki)" },
          { t: "200,000 units daily", ok: false, harm: 30, pit: "vitadose", why: "Over 13 times the dose — toxic." },
          { t: "1,500 IU daily", ok: false, harm: 15, why: "Tenfold under-dose of 15,000 IU." },
          { t: "Any dose is fine in pregnancy", ok: false, harm: 25, why: "Vitamin A is not given in pregnancy." }
        ] }
    ],
    debrief: `<ul><li><b>Night blindness + tunnel fields + bone spicules</b> = RP; ERG confirms.</li>
      <li>Macular oedema: acetazolamide or dorzolamide; defer cataract until reading fails.</li>
      <li><b>Vitamin A palmitate 15,000 IU daily</b> with liver monitoring — not the 200,000-unit capsule; avoid high-dose vitamin E.</li>
      <li>Genetic counselling; voretigene for biallelic RPE65.</li></ul>`
  });

  /* ===================== 4. Hypertensive retinopathy ===================== */
  add({
    id: "htr-driver-headache-disc-swelling", chapter: "hypertensive-retinopathy", chapterTitle: "Hypertensive Retinopathy",
    title: "Headache, BP 230/140, swollen discs", teaser: "A 52-year-old truck driver in Phuentsholing has a headache and blurred vision. BP is 230/140. Fundoscopy shows flame haemorrhages, cotton-wool spots and blurred disc margins. The eyes are telling you this is an emergency.", specialty: "Medicine", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Read the Fundus", diagnosis: "Hypertensive emergency with grade IV (malignant) retinopathy",
    patient: "Man, 52", setting: "Emergency, Phuentsholing General Hospital",
    vitals: { BP: "230/140", HR: "96", GCS: "15", Creatinine: "168 µmol/L" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Uncontrolled malignant hypertension damages brain, heart and kidneys within hours." },
    objectives: [
      { t: "Recognise the emergency", stages: [3, 4] },
      { t: "Treat safely", stages: [5, 6] },
      { t: "Long term", stages: [7] }
    ],
    pitfalls: [
      { id: "crash", t: "Dropping the BP too fast." },
      { id: "home", t: "Treating as simple hypertension and sending home." }
    ],
    intro: "<p>A 52-year-old with <b>BP 230/140</b>, headache, blurred vision, and <b>flame haemorrhages, cotton-wool spots and disc swelling</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Headache, vision, chest pain, breath, urine, drugs", a: "<b>Headache 2 days, blurred vision; no chest pain or breathlessness; less urine; stopped amlodipine months ago; smokes.</b>", k: "key", min: 1, why: "Look for heart, kidney and brain damage.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fundoscopy, neuro, heart, lungs", a: "<b>Flame haemorrhages, cotton-wool spots, macular star, bilateral disc oedema. No focal neuro signs; no crackles.</b>", k: "key", min: 1, why: "Disc oedema with severe BP = hypertensive emergency.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Creatinine, urine protein, ECG, glucose", tier: 2, tat: 60, a: "<b>Creatinine 168; proteinuria 2+; ECG LVH; glucose 6.8.</b>", k: "key", why: "End organs: creatinine, urine protein, ECG, glucose.", sec: "invest" }
      ] },
      { type: "choose", tag: "Meaning", q: "What do the fundal signs mean?", sec: "glance",
        teach: "Chronic: arteriolar narrowing, AV nicking, copper/silver wiring. Severe: flame haemorrhages, cotton-wool spots, hard exudates (macular star), disc oedema. Disc oedema = hypertensive crisis. Disc swelling: also raised ICP or optic neuritis — check BP first.",
        options: [
          { t: "Hypertensive emergency — end-organ damage from very high BP", ok: true, why: "Haemorrhages, cotton-wool spots and disc oedema signal crisis.", ref: "Hypertensive retinopathy chapter [1]" },
          { t: "Idiopathic intracranial hypertension", ok: false, harm: 15, why: "Check BP first; the BP explains the discs." },
          { t: "Diabetic retinopathy only", ok: false, harm: 10, why: "Disc oedema and BP 230/140 point to hypertension." },
          { t: "Chronic changes only — routine follow-up", ok: false, harm: 25, pit: "home", why: "Disc oedema is a crisis sign." }
        ] },
      { type: "choose", tag: "Lower", q: "How do you lower the pressure?", sec: "manage",
        teach: "Disc oedema with severe BP: manage as hypertensive emergency; admit, lower the pressure in a controlled way. STANDARD (not in chapter): reduce BP by no more than about 25% in the first hour, with monitoring.",
        options: [
          { t: "Admit; controlled, gradual lowering with close monitoring", ok: true, why: "Controlled lowering protects brain and eyes from hypoperfusion.", ref: "Hypertensive retinopathy chapter [1]" },
          { t: "Drop to 120/80 within 30 minutes", ok: false, harm: 30, pit: "crash", why: "Rapid falls cause stroke, blindness and renal injury. STANDARD (not in chapter)." },
          { t: "Oral tablet and send home", ok: false, harm: 25, pit: "home", why: "A hypertensive emergency needs admission." },
          { t: "Sublingual nifedipine capsule", ok: false, harm: 25, pit: "crash", why: "Uncontrolled precipitous fall. STANDARD (not in chapter)." }
        ] },
      { type: "choose", tag: "End organs", multi: true, q: "Also — select all.", sec: "manage",
        teach: "Look for heart, kidney and brain damage. End organs: creatinine, urine protein, ECG, glucose. Stop smoking; control diabetes and lipids.",
        options: [
          { t: "Monitor creatinine and urine — kidney involvement", ok: true, why: "Creatinine 168 with proteinuria shows kidney damage.", ref: "Hypertensive retinopathy chapter [2]" },
          { t: "Neuro observations for encephalopathy", ok: true, why: "Brain damage is part of the crisis.", ref: "Hypertensive retinopathy chapter [1]" },
          { t: "Stop smoking", ok: true, why: "Smoking worsens hypertensive retinopathy.", ref: "Hypertensive retinopathy chapter [1]" },
          { t: "Ignore the creatinine — it's the eyes", ok: false, harm: 20, why: "Kidneys are a key end organ." }
        ] },
      { type: "choose", tag: "Vision", scene: "<p>BP controlled, but his left vision stays poor from <b>macular oedema</b>.</p>", q: "Option?", sec: "drugs",
        teach: "Vision loss from retinal oedema: laser, or intravitreal steroid or anti-VEGF (ranibizumab, bevacizumab) by the eye team.",
        options: [
          { t: "Eye team: laser or intravitreal steroid / anti-VEGF", ok: true, why: "Listed for vision loss from oedema.", ref: "Hypertensive retinopathy chapter [1]" },
          { t: "New glasses", ok: false, harm: 10, why: "Glasses don't treat oedema." },
          { t: "Lower BP further to 90/60", ok: false, harm: 25, pit: "crash", why: "Hypotension harms the optic nerve and brain." },
          { t: "Nothing can help", ok: false, harm: 10, why: "Laser and injections can help." }
        ] },
      { type: "choose", tag: "Long term", q: "Discharge plan per Bhutan STG?", sec: "drugs",
        teach: "Control blood pressure — main treatment; Bhutan first line ARB (losartan) or ACE inhibitor (enalapril) per STG. Fundoscopy for every hypertensive patient. Diabetes: annual eye screening.",
        options: [
          { t: "Losartan or enalapril first line, adherence support, repeat fundoscopy", ok: true, why: "STG first-line agents; he stopped treatment before.", ref: "Hypertensive retinopathy chapter [2]" },
          { t: "No medicine once BP is normal in hospital", ok: false, harm: 25, pit: "home", why: "Lifelong control is needed." },
          { t: "Enalapril 100 mg twice daily", ok: false, harm: 25, why: "A gross overdose of enalapril. STANDARD (not in chapter): usual maximum is 40 mg a day." },
          { t: "Painkillers for headache only", ok: false, harm: 20, why: "The headache comes from the BP." }
        ] }
    ],
    debrief: `<ul><li><b>Haemorrhages, cotton-wool spots, disc oedema</b> = hypertensive emergency.</li>
      <li>Admit; lower <b>gradually</b> with monitoring (STANDARD: ≤ 25% in first hour).</li>
      <li>Check heart, kidney, brain; stop smoking.</li>
      <li>STG: losartan or enalapril; fundoscopy for every hypertensive.</li></ul>`
  });

  /* ===================== 5. INO ===================== */
  add({
    id: "ino-young-woman-bilateral-optic-neuritis", chapter: "gaze-palsies-ino", chapterTitle: "Gaze palsies and internuclear ophthalmoplegia",
    title: "Double vision looking sideways", teaser: "A 25-year-old teacher sees double when looking to either side. Her eyes don't adduct on side-gaze but converge normally. Two years ago she lost vision in one eye for a month. In the next bed, a 70-year-old has the same sign in one eye since this morning.", specialty: "Neurology", hue: 285, level: 3, diff: 5, band: 6,
    badge: "Age Decides", diagnosis: "Bilateral internuclear ophthalmoplegia from multiple sclerosis",
    patient: "Woman, 25", setting: "Neurology clinic, JDWNRH",
    vitals: { BP: "112/70", HR: "74", "VA": "6/6 both", Convergence: "normal" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated demyelination accrues disability; an acute INO in the elderly is a stroke." },
    objectives: [
      { t: "Localise", stages: [3, 4] },
      { t: "Cause by age", stages: [5, 6] },
      { t: "Mimics", stages: [7] }
    ],
    pitfalls: [
      { id: "stroke", t: "Missing stroke in an acute elderly INO." },
      { id: "thiamine", t: "Missing Wernicke in a malnourished drinker." }
    ],
    intro: "<p>A 25-year-old with <b>diplopia on side-gaze</b>, <b>failed adduction but normal convergence</b>, and <b>past visual loss</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diplopia pattern, past episodes, alcohol, drugs", a: "<b>Horizontal double vision on looking left or right, 2 weeks. Two years ago painful loss of vision in the right eye for a month. No alcohol, no sedatives.</b>", k: "key", min: 1, why: "Past optic neuritis plus bilateral INO in a young adult points to MS.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pursuit, saccades, convergence, ptosis, pupils, fatigue", a: "<b>Each eye fails to adduct on side-gaze, with nystagmus of the abducting eye; convergence normal. No ptosis, pupils normal, no fatigability.</b>", k: "key", min: 1, why: "Adduction weak on side-gaze but normal on convergence = INO.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI brain including brain stem", tier: 3, tat: 120, a: "<b>Bilateral MLF lesions in the pons plus periventricular white-matter lesions.</b>", k: "key", why: "MRI brain stem shows the MLF lesion and MS plaques.", sec: "invest" }
      ] },
      { type: "choose", tag: "Localise", q: "Where is the lesion?", sec: "patho",
        teach: "INO: MLF lesion disconnects adduction from side-gaze; convergence uses a different pathway. Third nerve palsy: adduction weak on convergence too, with ptosis and pupil. One-and-a-half: PPRF + MLF same side.",
        options: [
          { t: "Medial longitudinal fasciculus — bilateral INO", ok: true, why: "Normal convergence localises to the MLF.", ref: "Gaze palsies chapter [1]" },
          { t: "Bilateral third nerve palsies", ok: false, harm: 15, why: "Convergence would also fail with ptosis and pupil changes." },
          { t: "Sixth nerve palsy", ok: false, harm: 10, why: "The problem is adduction, not abduction." },
          { t: "Orbital disease", ok: false, harm: 10, why: "Normal convergence excludes a muscle problem." }
        ] },
      { type: "choose", tag: "Young", q: "Cause in this 25-year-old?", sec: "ddx",
        teach: "INO: young — MS (often bilateral); old — stroke (unilateral). 25-year-old, bilateral INO, past optic neuritis → MRI — MS. INO in MS 34% by oculography.",
        options: [
          { t: "Multiple sclerosis — neurology for MS therapy", ok: true, why: "Bilateral INO with past optic neuritis in a young adult.", ref: "Gaze palsies chapter [1] [3]" },
          { t: "Stroke", ok: false, harm: 10, why: "Stroke is the cause in the elderly, usually unilateral." },
          { t: "Pineal tumour", ok: false, harm: 10, why: "Pineal causes upgaze palsy (Parinaud)." },
          { t: "Myasthenia", ok: false, harm: 10, why: "No fatigability; MRI shows MLF lesions." }
        ] },
      { type: "choose", tag: "Elderly", scene: "<p>The <b>70-year-old</b> next bed: <b>sudden unilateral INO</b> since this morning, hypertensive, AF.</p>", q: "Action?", sec: "manage",
        teach: "An acute gaze palsy is a stroke until proven otherwise — use the stroke pathway. 70-year-old, sudden unilateral INO → stroke pathway.",
        options: [
          { t: "Stroke pathway now", ok: true, why: "Acute INO in the elderly is a stroke until proven otherwise.", ref: "Gaze palsies chapter (Bhutan note)" },
          { t: "Outpatient MRI for MS", ok: false, harm: 25, pit: "stroke", why: "Delay loses the stroke window." },
          { t: "Patch and review in a month", ok: false, harm: 25, pit: "stroke", why: "Acute gaze palsy needs the stroke pathway." },
          { t: "Prism glasses only", ok: false, harm: 20, pit: "stroke", why: "Treat the possible stroke first." }
        ] },
      { type: "choose", tag: "Wernicke", multi: true, scene: "<p>A <b>malnourished 45-year-old drinker</b> is confused, ataxic, with <b>INO and gaze palsies</b>.</p>", q: "Select all correct.", sec: "drugs",
        teach: "Wernicke encephalopathy (alcohol, malnutrition) can cause INO and gaze palsies — give thiamine. Stop TCA/phenothiazine/opioid if intoxication.",
        options: [
          { t: "Give thiamine promptly", ok: true, why: "Wernicke causes INO and gaze palsies; thiamine treats it.", ref: "Gaze palsies chapter [1]" },
          { t: "Give thiamine before glucose", ok: true, why: "STANDARD (not in chapter): glucose first can precipitate Wernicke." },
          { t: "Review for TCA, phenothiazine or opioid toxicity", ok: true, why: "Drug intoxication can cause gaze palsies.", ref: "Gaze palsies chapter [1]" },
          { t: "Wait for MRI before any thiamine", ok: false, harm: 25, pit: "thiamine", why: "Delay risks permanent Korsakoff damage." }
        ] },
      { type: "choose", tag: "Vertical", scene: "<p>A <b>14-year-old</b> has <b>upgaze palsy, lid retraction and light–near dissociation</b>.</p>", q: "Think of?", sec: "populations",
        teach: "Upgaze palsy + lid retraction + light–near dissociation = Parinaud (dorsal midbrain — pineal tumour, infarct). Children/teens: pineal tumour, hydrocephalus. Downgaze palsy: PSP.",
        options: [
          { t: "Parinaud syndrome — MRI for pineal tumour or hydrocephalus", ok: true, why: "Dorsal midbrain lesion in a teen.", ref: "Gaze palsies chapter [2]" },
          { t: "Progressive supranuclear palsy", ok: false, harm: 10, why: "PSP is downgaze palsy in the elderly." },
          { t: "Normal ageing", ok: false, harm: 15, why: "Age-related upgaze limit is in the elderly." },
          { t: "Myasthenia", ok: false, harm: 10, why: "Light–near dissociation is not myasthenic." }
        ] }
    ],
    debrief: `<ul><li><b>INO:</b> failed adduction on side-gaze, normal convergence — MLF.</li>
      <li><b>Young, bilateral</b> → MS; <b>old, sudden unilateral</b> → stroke pathway.</li>
      <li>Wernicke can cause INO → thiamine.</li>
      <li>Upgaze palsy + lid retraction + light–near dissociation = Parinaud.</li></ul>`
  });
})();
