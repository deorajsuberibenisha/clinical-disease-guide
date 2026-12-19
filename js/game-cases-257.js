/* Clinical Quest cases, set 257 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — eye 3.
   Flashes and a curtain after cataract surgery, a child's squint with amblyopia (and a white reflex to exclude),
   acute angle-closure behind "eye pain", gonococcal ophthalmia neonatorum, and snow blindness in a yak herder.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are
   labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Floaters and flashes ===================== */
  add({
    id: "flashes-myope-post-cataract-curtain", chapter: "floaters-flashes", chapterTitle: "Floaters and flashes in the vision",
    title: "A shower of floaters, then a curtain", teaser: "A 58-year-old highly short-sighted man had cataract surgery 3 months ago. Last night he saw a sudden shower of black dots and flashing lights in his right eye; this morning a shadow is creeping in from the side. The district doctor says 'floaters are normal at your age'.", specialty: "Ophthalmology", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Curtain Means Today", diagnosis: "Retinal tear with early rhegmatogenous retinal detachment",
    patient: "Man, 58", setting: "District hospital eye unit",
    vitals: { "VA right": "6/18", "VA left": "6/9", "Red reflex": "present", Pressure: "normal" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A spreading detachment that reaches the macula loses central vision." },
    objectives: [
      { t: "Spot the red flags", stages: [3, 4] },
      { t: "Refer and explain", stages: [5, 6] },
      { t: "Benign floaters", stages: [7] }
    ],
    pitfalls: [
      { id: "reassure", t: "Reassuring red-flag floaters." },
      { id: "migraine", t: "Calling a one-eyed shower migraine." }
    ],
    intro: "<p>A high myope 3 months after cataract surgery with a <b>sudden shower of floaters, flashes and a curtain</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, one or both eyes, shape, curtain, trauma, headache, risk factors", a: "<b>Right eye only; sudden shower of dots and flashes last night; grey curtain from the temporal side this morning; no headache or zigzags; high myopia; cataract surgery 3 months ago; no diabetes.</b>", k: "key", min: 1, why: "Sudden shower and a curtain are red flags; myopia and cataract surgery raise detachment risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Acuity, red reflex, fields, pupils, pressure, dilated fundus", a: "<b>Right VA 6/18; red reflex present; superonasal field loss on confrontation; dilated view: horseshoe tear superotemporally with shallow detachment, macula still on.</b>", k: "key", min: 1, why: "Dilated fundoscopy is the key exam; bedside field testing is insensitive.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Same-day indirect ophthalmoscopy at the referral hospital", tier: 3, tat: 120, a: "<b>Confirmed: retinal tear with localised detachment, macula on.</b>", k: "key", why: "Indirect ophthalmoscopy and laser are at JDWNRH and regional hospitals.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", q: "Floaters 'normal at your age'?", sec: "glance",
        teach: "Posterior vitreous detachment: sudden unilateral floaters, flashes, age 50–75. Retinal tear: sudden shower of flashes. Retinal detachment: curtain, field defect; trauma, surgery, high myopia.",
        options: [
          { t: "No — a sudden shower plus a curtain means retinal tear or detachment", ok: true, why: "These are the chapter's red flags for tear and detachment.", ref: "Floaters chapter (Merck)" },
          { t: "Yes — reassure and review in 6 months", ok: false, harm: 30, pit: "reassure", why: "A curtain means detachment until proven otherwise." },
          { t: "Ocular migraine", ok: false, harm: 20, pit: "migraine", why: "Migraine is bilateral zigzags with headache, not a one-eyed curtain." },
          { t: "Dry eye", ok: false, harm: 15, why: "Dry eye doesn't cause floaters or a field defect." }
        ] },
      { type: "choose", tag: "Risk", multi: true, q: "Which raise his detachment risk — select all.", sec: "populations",
        teach: "High myopia: higher detachment risk. After cataract surgery: detachment risk. Diabetes: vitreous haemorrhage. Immunosuppressed: infective vitritis.",
        options: [
          { t: "High myopia", ok: true, why: "High myopia is a listed detachment risk.", ref: "Floaters chapter (Merck)" },
          { t: "Recent cataract surgery", ok: true, why: "Eye surgery is a listed detachment risk.", ref: "Floaters chapter (Merck)" },
          { t: "Age in the 50–75 range (vitreous separation)", ok: true, why: "PVD peaks at 50–75 and can tear the retina.", ref: "Floaters chapter (Merck)" },
          { t: "Wearing reading glasses", ok: false, harm: 10, why: "Reading glasses are not a detachment risk factor." }
        ] },
      { type: "choose", tag: "Refer", q: "What now?", sec: "manage",
        teach: "Red flags: same-day ophthalmology for dilated examination. Retinal tear: laser or cryotherapy; detachment: surgery. District hospitals refer same day any patient with red flags.",
        options: [
          { t: "Same-day referral to ophthalmology for laser/surgery", ok: true, why: "Red flags need same-day dilated exam and treatment.", ref: "Floaters chapter (Merck; NHS; Bhutan note)" },
          { t: "Routine referral in 6 weeks", ok: false, harm: 30, pit: "reassure", why: "The detachment may reach the macula before then." },
          { t: "Steroid eye drops", ok: false, harm: 20, why: "No drug treats a tear or detachment." },
          { t: "Glasses change", ok: false, harm: 20, why: "Glasses don't treat detachment." }
        ] },
      { type: "choose", tag: "Explain", q: "What should he be told while travelling?", sec: "manage",
        teach: "Retinal tear: laser or cryotherapy; detachment: surgery (expert). Safety-net: return immediately for a curtain, more floaters or flashes. Macula-on detachment is urgent (STANDARD (not in chapter)).",
        options: [
          { t: "This is urgent: a tear is sealed with laser; a detachment needs surgery to save central vision", ok: true, why: "Matches the chapter's treatment of tear and detachment." },
          { t: "Nothing can be done", ok: false, harm: 20, why: "Laser and surgery are effective treatments." },
          { t: "Wait to see if it settles", ok: false, harm: 25, pit: "reassure", why: "Delay lets the detachment reach the macula." },
          { t: "It is caused by his glasses", ok: false, harm: 10, why: "Vitreous traction causes the tear." }
        ] },
      { type: "choose", tag: "Benign", scene: "<p>A <b>62-year-old</b> has one new cobweb floater for 3 weeks; dilated exam shows PVD, no tear.</p>", q: "Advice?", sec: "populations",
        teach: "Uncomplicated PVD/floaters: reassure; floaters fade or become less noticed. Safety-net: return immediately for a curtain, a shower of new floaters or more flashes. No drug treats floaters.",
        options: [
          { t: "Reassure; floaters fade; return at once for a curtain, shower or more flashes", ok: true, why: "The chapter's uncomplicated-PVD advice with safety-net.", ref: "Floaters chapter (NHS)" },
          { t: "Laser now", ok: false, harm: 15, why: "No tear means no laser is needed." },
          { t: "Eye drops to dissolve floaters", ok: false, harm: 10, why: "The chapter says no drug treats floaters." },
          { t: "No safety-net needed", ok: false, harm: 20, why: "A later tear must be caught early." }
        ] }
    ],
    debrief: `<ul><li>Floaters + flashes at 50–75 = usually PVD, but <b>sudden shower or curtain = tear/detachment</b>.</li>
      <li>Risks: high myopia, eye surgery, trauma.</li>
      <li><b>Same-day dilated exam</b>; laser for tear, surgery for detachment.</li>
      <li>Benign PVD: reassure with a clear safety-net.</li></ul>`
  });

  /* ===================== 2. Squint and amblyopia ===================== */
  add({
    id: "squint-tsirang-4y-esotropia-patch", chapter: "squint-amblyopia", chapterTitle: "Squint (Strabismus) & Amblyopia — Children",
    title: "Her eye turns in when she reads", teaser: "A 4-year-old girl from Tsirang has had her left eye turning in for 6 months, worse with books. Her grandmother says 'she'll grow out of it, and glasses spoil the eyes'. She cannot read the chart with the left eye.", specialty: "Paediatric ophthalmology", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Glasses Then Patch", diagnosis: "Accommodative esotropia with amblyopia",
    patient: "Girl, 4", setting: "Eye OPD, regional referral hospital",
    vitals: { "VA right": "6/9", "VA left": "6/36", "Red reflex": "normal both", Refraction: "+4.50 both" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Amblyopia becomes permanent if not treated before about age 8." },
    objectives: [
      { t: "Recognise and exclude danger", stages: [3, 4] },
      { t: "Treat in order", stages: [5, 6] },
      { t: "Sudden squint", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting for a child to 'grow out of' a squint." },
      { id: "order", t: "Surgery before treating amblyopia." }
    ],
    intro: "<p>A 4-year-old with a <b>left inward squint</b> for 6 months and <b>poor left acuity</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, photos, headache, vomiting, family, birth", a: "<b>Gradual onset, seen in photos; worse with near work; no headache or vomiting; father wore glasses as a child; term birth.</b>", k: "key", min: 1, why: "Squint in photos, family history; headache and vomiting would suggest raised ICP.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Red reflex, light reflex, cover test, acuity each eye, movements", a: "<b>Red reflexes normal both; light reflex displaced left; cover test: left esotropia; full eye movements; left VA 6/36, right 6/9.</b>", k: "key", min: 1, why: "Red reflex excludes cataract/retinoblastoma; cover test; test each eye separately.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Cycloplegic refraction", tier: 2, tat: 60, a: "<b>+4.50 dioptres both eyes (long-sighted).</b>", k: "key", why: "Accommodative esotropia is linked to long-sightedness.", sec: "invest" }
      ] },
      { type: "choose", tag: "Grow out?", q: "Will she grow out of it?", sec: "glance",
        teach: "Amblyopia affects 2–3% of children. The brain switches off a blurred or misaligned eye; if not treated before about age 8 the loss can be permanent. Earlier is better; improvement possible up to about 14.",
        options: [
          { t: "No — untreated, the left eye's vision may be lost permanently", ok: true, why: "Amblyopia becomes permanent if untreated by about 8.", ref: "Squint chapter [1]" },
          { t: "Yes — wait until school age", ok: false, harm: 25, pit: "wait", why: "Waiting lets the visual cortex suppress the eye." },
          { t: "Only cosmetic", ok: false, harm: 20, pit: "wait", why: "Acuity is 6/36 — it's a vision problem." },
          { t: "Pseudostrabismus", ok: false, harm: 10, why: "The light reflex is displaced; it's a real squint." }
        ] },
      { type: "choose", tag: "Danger", q: "Which finding would have changed this to an emergency?", sec: "ddx",
        teach: "Red flags: white or absent red reflex (cataract, retinoblastoma), sudden squint, headache/vomiting (6th nerve palsy, raised ICP — STANDARD).",
        options: [
          { t: "White or absent red reflex, or sudden squint with headache and vomiting", ok: true, why: "These are the chapter's red flags.", ref: "Squint chapter [2]" },
          { t: "Family history of glasses", ok: false, harm: 10, why: "That's common and not an emergency." },
          { t: "Worse with reading", ok: false, harm: 10, why: "That fits accommodative esotropia." },
          { t: "Squint seen in photos", ok: false, harm: 10, why: "Photos help but aren't a red flag." }
        ] },
      { type: "choose", tag: "Order", q: "Treatment order?", sec: "manage",
        teach: "Correct refraction (glasses full-time) or clear the visual axis; then occlusion (patch the better eye) or atropine in the better eye; squint: amblyopia first, then alignment with glasses (accommodative esotropia) or surgery. Maintain 1–2 years.",
        options: [
          { t: "Full-time glasses first, then patch the right (better) eye, then align", ok: true, why: "Glasses, occlusion, then alignment is the chapter order.", ref: "Squint chapter [1]" },
          { t: "Squint surgery now", ok: false, harm: 25, pit: "order", why: "Treat amblyopia before alignment." },
          { t: "Patch the left (weak) eye", ok: false, harm: 25, why: "Patch the better eye to force the weak one to work." },
          { t: "Eye exercises alone", ok: false, harm: 15, why: "Exercises are only for convergence insufficiency." }
        ] },
      { type: "choose", tag: "Atropine", multi: true, q: "Occlusion options and follow-up — select all.", sec: "drugs",
        teach: "Atropine 1% eye ointment to penalise the better eye (specialist); NEML listed. Maintain for 1–2 years after improvement stabilises; watch for recurrence.",
        options: [
          { t: "Atropine 1% in the better (right) eye if patching fails", ok: true, why: "Atropine penalises the better eye (specialist).", ref: "Squint chapter [1]" },
          { t: "Continue 1–2 years after improvement; watch for recurrence", ok: true, why: "The chapter's maintenance period.", ref: "Squint chapter [1]" },
          { t: "Explain glasses don't damage eyes; wear them full-time", ok: true, why: "Full-time glasses are the first step." },
          { t: "Atropine in the weak (left) eye", ok: false, harm: 25, why: "That blurs the amblyopic eye further." }
        ] },
      { type: "choose", tag: "Sudden", scene: "<p>A <b>6-year-old</b> develops a <b>sudden inward turn</b> with morning headache and vomiting.</p>", q: "Next?", sec: "populations",
        teach: "Paralytic (e.g. 6th nerve): sudden, double vision, limited movement — urgent. Raised ICP: headache, vomiting, sudden inward turn (STANDARD).",
        options: [
          { t: "Urgent: suspect 6th nerve palsy from raised ICP — fundi and brain imaging", ok: true, why: "Sudden squint with headache and vomiting is a red flag." },
          { t: "Glasses and patching", ok: false, harm: 30, why: "A possible brain tumour must come first." },
          { t: "Review in 3 months", ok: false, harm: 30, why: "Raised intracranial pressure can't wait." },
          { t: "Reassure — accommodative", ok: false, harm: 25, why: "Accommodative squint isn't sudden with vomiting." }
        ] }
    ],
    debrief: `<ul><li>Squint + poor acuity = amblyopia risk; <b>won't be outgrown</b>; treat before ~8.</li>
      <li>Check red reflex every time (cataract, retinoblastoma).</li>
      <li><b>Glasses → patch/atropine the better eye → align</b>; maintain 1–2 years.</li>
      <li>Sudden squint + headache/vomiting = 6th nerve palsy, raised ICP — urgent.</li></ul>`
  });

  /* ===================== 3. Eye pain — angle closure ===================== */
  add({
    id: "eyepain-halos-vomit-angle-closure", chapter: "eye-pain-approach", chapterTitle: "Eye pain (approach)",
    title: "Headache, vomiting, and haloes", teaser: "A 64-year-old woman came in at night with a severe right-sided headache and vomiting. The medical team is treating 'migraine with gastritis'. She mentions coloured haloes around lights and blurred vision in the right eye.", specialty: "Ophthalmology / Emergency", hue: 230, level: 3, diff: 5, band: 6,
    badge: "Halos Mean Pressure", diagnosis: "Acute angle-closure glaucoma",
    patient: "Woman, 64", setting: "Emergency department, regional referral hospital",
    vitals: { "VA right": "6/60", Cornea: "hazy", Pupil: "mid-dilated, fixed", IOP: "very high" }, start: 55, target: 20,
    decay: { grace: 20, every: 5, drop: 3, why: "High pressure damages the optic nerve within hours." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Lower pressure and refer", stages: [5, 6] },
      { t: "Other painful eyes", stages: [7] }
    ],
    pitfalls: [
      { id: "migraine", t: "Calling angle closure migraine." },
      { id: "anaes", t: "Home topical anaesthetic." }
    ],
    intro: "<p>A 64-year-old with <b>headache, vomiting, haloes</b> and a blurred right eye.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vision, haloes, onset in dim light, previous episodes, glasses", a: "<b>Started in a dark room; haloes round lights; blurred right eye; brief similar episodes before; long-sighted glasses.</b>", k: "key", min: 1, why: "Halos and vomiting are red flags for angle closure.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Acuity, cornea, pupil, pressure, eye movements, proptosis", a: "<b>Right VA 6/60; red eye; hazy cornea; mid-dilated unreactive pupil; eye rock-hard; full movements; no proptosis.</b>", k: "key", min: 1, why: "Acuity first; hazy cornea, fixed pupil, high pressure.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Tonometry; fluorescein", tier: 2, tat: 15, a: "<b>Right IOP markedly raised; no fluorescein staining.</b>", k: "key", why: "Tonometry for glaucoma; fluorescein for corneal causes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Red flags: halos, vomiting, hazy cornea = angle-closure glaucoma; reduced vision = serious ocular disease; proptosis, ophthalmoplegia, fever = orbital cellulitis. Deep aching → glaucoma, uveitis.",
        options: [
          { t: "Acute angle-closure glaucoma", ok: true, why: "Halos, vomiting, hazy cornea and high pressure.", ref: "Eye pain chapter (Merck)" },
          { t: "Migraine with gastritis", ok: false, harm: 30, pit: "migraine", why: "Migraine doesn't cause a hard eye and fixed pupil." },
          { t: "Conjunctivitis", ok: false, harm: 20, why: "Conjunctivitis doesn't reduce vision to 6/60." },
          { t: "Orbital cellulitis", ok: false, harm: 10, why: "No proptosis, fever or limited movements." }
        ] },
      { type: "choose", tag: "Acuity", q: "Which step should come first in any painful eye?", sec: "glance",
        teach: "Check acuity first. Examine lids (evert), conjunctiva, cornea (fluorescein), pupil, pressure, eye movements, proptosis.",
        options: [
          { t: "Visual acuity", ok: true, why: "The chapter says check acuity first.", ref: "Eye pain chapter" },
          { t: "Topical steroid", ok: false, harm: 20, why: "Treatment before diagnosis is unsafe." },
          { t: "CT brain", ok: false, harm: 10, why: "Bedside eye exam comes first." },
          { t: "Antacid", ok: false, harm: 15, why: "That treats the wrong diagnosis." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Start now — select all.", sec: "drugs",
        teach: "Glaucoma: acetazolamide, timolol, pilocarpine and urgent referral (expert opinion). Ophthalmologists at JDWNRH and regional hospitals.",
        options: [
          { t: "Acetazolamide", ok: true, why: "This is listed for acute glaucoma.", ref: "Eye pain chapter (expert opinion)" },
          { t: "Timolol and pilocarpine drops", ok: true, why: "This is listed for acute glaucoma.", ref: "Eye pain chapter (expert opinion)" },
          { t: "Urgent ophthalmology referral", ok: true, why: "Urgent referral is part of the plan.", ref: "Eye pain chapter" },
          { t: "Atropine drops to dilate", ok: false, harm: 30, why: "Dilating worsens angle closure. STANDARD (not in chapter)." }
        ] },
      { type: "choose", tag: "Anaesthetic", q: "The nurse offers tetracaine drops to take home.", sec: "drugs",
        teach: "Topical anaesthetic: diagnostic only (expert). Never home anaesthetic. STANDARD (not in chapter): repeated use damages the cornea and masks worsening.",
        options: [
          { t: "No — topical anaesthetic is diagnostic only, never for home use", ok: true, why: "The chapter's 'never home anaesthetic' rule.", ref: "Eye pain chapter (expert opinion)" },
          { t: "Yes, use hourly", ok: false, harm: 25, pit: "anaes", why: "Home anaesthetic is forbidden." },
          { t: "Yes, for a week", ok: false, harm: 25, pit: "anaes", why: "Home anaesthetic is forbidden." },
          { t: "Yes, instead of referral", ok: false, harm: 30, pit: "anaes", why: "She needs urgent pressure lowering." }
        ] },
      { type: "choose", tag: "Contact lens", scene: "<p>A <b>22-year-old contact lens wearer</b> has a red painful eye with a white corneal spot.</p>", q: "Approach?", sec: "populations",
        teach: "Contact lens wearers: red painful eye = corneal ulcer until proven otherwise (expert). Welder with both eyes painful next morning: UV keratitis — analgesia, lubricant.",
        options: [
          { t: "Treat as a corneal ulcer until proven otherwise — urgent ophthalmology", ok: true, why: "The chapter's contact-lens rule.", ref: "Eye pain chapter (expert opinion)" },
          { t: "Viral conjunctivitis — reassure", ok: false, harm: 25, why: "A corneal spot in a lens wearer is an ulcer risk." },
          { t: "Keep wearing lenses", ok: false, harm: 25, why: "Contact lenses must come out at once." },
          { t: "Steroid drops", ok: false, harm: 25, why: "Steroids worsen infective ulcers. STANDARD (not in chapter)." }
        ] }
    ],
    debrief: `<ul><li><b>Acuity first</b> in every painful eye.</li>
      <li>Halos + vomiting + hazy cornea + fixed mid-dilated pupil = <b>angle closure</b>, not migraine.</li>
      <li>Acetazolamide, timolol, pilocarpine, urgent ophthalmology.</li>
      <li>Never home anaesthetic; contact lens red eye = ulcer until proven otherwise.</li></ul>`
  });

  /* ===================== 4. Ophthalmia neonatorum ===================== */
  add({
    id: "on-3day-pus-both-eyes-ceftriaxone", chapter: "redeye-child", chapterTitle: "Red Eye & Ophthalmia Neonatorum — Children",
    title: "Pus pouring from a newborn's eyes", teaser: "A 3-day-old, 3 kg baby from Phuentsholing has thick yellow pus pouring from both swollen eyes. A nurse started chloramphenicol drops and planned review in a week. The mother had untreated vaginal discharge in pregnancy.", specialty: "Neonatology / Ophthalmology", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Day Three Pus", diagnosis: "Gonococcal ophthalmia neonatorum",
    patient: "Baby, 3 days, 3 kg", setting: "Neonatal unit, regional referral hospital",
    vitals: { Weight: "3 kg", Temp: "37.4", Lids: "tense, swollen", Cornea: "clear so far" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Gonococcus can perforate the cornea within 24–48 hours." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat baby and parents", stages: [5, 6] },
      { t: "Prevent and older child", stages: [7] }
    ],
    pitfalls: [
      { id: "topical", t: "Topical drops alone for gonococcal ophthalmia." },
      { id: "dose", t: "Ceftriaxone dose error." }
    ],
    intro: "<p>A 3-day-old with <b>profuse pus from both swollen eyes</b>; mother with untreated discharge.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset day, maternal STI, eye prophylaxis at birth, feeding", a: "<b>Started day 2; mother had untreated discharge; no eye ointment at birth (home delivery); feeding well.</b>", k: "key", min: 1, why: "Days 2–5 with profuse pus = gonococcal; maternal STI history.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lids, discharge, cornea, systemic", a: "<b>Tense swollen lids; copious purulent discharge both eyes; corneas clear; baby otherwise well.</b>", k: "key", min: 1, why: "Profuse pus, lid swelling; check the cornea for haze or ulcer.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Gram stain and culture of discharge; chlamydia test; maternal STI testing", tier: 2, tat: 60, a: "<b>Gram-negative intracellular diplococci.</b>", k: "key", why: "Gram stain and culture for gonococcus; test mother.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis and urgency?", sec: "glance",
        teach: "Days 2–5: gonococcal — profuse pus, lid swelling; corneal perforation risk. Days 5–14: chlamydial — milder. Neonatal conjunctivitis is an emergency when caused by gonorrhoea.",
        options: [
          { t: "Gonococcal ophthalmia neonatorum — emergency", ok: true, why: "Day 2–5 onset, profuse pus, diplococci.", ref: "Red eye child chapter (STG)" },
          { t: "Blocked tear duct", ok: false, harm: 20, why: "Blocked ducts give a white eye, not profuse pus." },
          { t: "Chemical conjunctivitis", ok: false, harm: 15, why: "That's within 24 h of prophylaxis — none was given." },
          { t: "Mild sticky eye — review in a week", ok: false, harm: 30, pit: "topical", why: "Cornea can perforate in 24–48 h." }
        ] },
      { type: "choose", tag: "Dose", q: "Ceftriaxone for 3 kg?", sec: "drugs",
        teach: "Ceftriaxone 25–50 mg/kg IM once (max 125 mg; STG), or cefotaxime 100 mg/kg once (jaundiced or preterm). For 3 kg: 75–150 mg → capped at 125 mg.",
        options: [
          { t: "Ceftriaxone 125 mg IM once (25–50 mg/kg, max 125 mg)", ok: true, why: "3 kg × 25–50 = 75–150 mg, capped at 125 mg.", ref: "Red eye child chapter (STG)" },
          { t: "Ceftriaxone 1,250 mg IM", ok: false, harm: 30, pit: "dose", why: "Tenfold the 125 mg maximum." },
          { t: "Chloramphenicol drops alone", ok: false, harm: 30, pit: "topical", why: "Systemic ceftriaxone prevents blindness." },
          { t: "Ceftriaxone 12.5 mg", ok: false, harm: 25, pit: "dose", why: "A tenth of the dose — undertreats." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "Also — select all.", sec: "manage",
        teach: "Saline irrigation hourly until discharge stops; refer if no improvement in 48 h (STG); treat mother and partner (ceftriaxone + chlamydia treatment). Chlamydial: azithromycin 20 mg/kg daily × 3 days.",
        options: [
          { t: "Hourly saline irrigation until discharge stops", ok: true, why: "Hourly saline irrigation is listed in the STG.", ref: "Red eye child chapter (STG)" },
          { t: "Treat both parents (ceftriaxone + chlamydia treatment)", ok: true, why: "Both parents need treatment.", ref: "Red eye child chapter (STG)" },
          { t: "Refer if not better in 48 hours", ok: true, why: "This is the STG 48-hour referral rule.", ref: "Red eye child chapter (STG)" },
          { t: "Treat only the baby", ok: false, harm: 20, why: "Untreated parents re-infect and suffer complications." }
        ] },
      { type: "choose", tag: "Chlamydia", q: "Chlamydia test positive too. Add?", sec: "drugs",
        teach: "Chlamydial: oral azithromycin 20 mg/kg once daily for 3 days (risk of pneumonia). For 3 kg: 60 mg daily.",
        options: [
          { t: "Azithromycin 20 mg/kg = 60 mg once daily for 3 days", ok: true, why: "20 mg/kg × 3 kg = 60 mg once daily.", ref: "Red eye child chapter" },
          { t: "Azithromycin 600 mg daily", ok: false, harm: 30, pit: "dose", why: "This is tenfold the 60 mg dose." },
          { t: "No treatment — the ceftriaxone covers it", ok: false, harm: 20, why: "Ceftriaxone doesn't treat chlamydia." },
          { t: "Topical tetracycline only", ok: false, harm: 15, why: "Chlamydia risks pneumonia — oral treatment." }
        ] },
      { type: "choose", tag: "Prevent", q: "Which statement is right?", sec: "populations",
        teach: "Prevention: clean eyes at birth; tetracycline 1% or erythromycin ointment (chloramphenicol if unavailable). Older children: orbital cellulitis (swollen lid, painful eye movements, fever) → IV ceftriaxone + cloxacillin, urgent referral.",
        options: [
          { t: "Eye prophylaxis at every birth; older child with painful eye movements and fever = orbital cellulitis → IV antibiotics", ok: true, why: "Both points come from the chapter.", ref: "Red eye child chapter" },
          { t: "Prophylaxis only for hospital births", ok: false, harm: 15, why: "Every newborn should get it." },
          { t: "Orbital cellulitis: oral antibiotics at home", ok: false, harm: 25, why: "It needs IV antibiotics and referral." },
          { t: "Prophylaxis prevents all neonatal conjunctivitis", ok: false, harm: 10, why: "Parents still need STI treatment." }
        ] }
    ],
    debrief: `<ul><li>Profuse pus <b>day 2–5</b> = gonococcal — an emergency.</li>
      <li><b>Ceftriaxone 25–50 mg/kg IM once, max 125 mg</b>; hourly saline; refer if no better in 48 h.</li>
      <li>Treat both parents; chlamydia: azithromycin 20 mg/kg × 3 days.</li>
      <li>Prophylaxis at every birth.</li></ul>`
  });

  /* ===================== 5. Photokeratitis ===================== */
  add({
    id: "snowblind-yak-herder-pass-night-pain", chapter: "photokeratitis", chapterTitle: "Photokeratitis (snow blindness and welder's flash)",
    title: "Yak herder with burning eyes at midnight", teaser: "A 40-year-old yak herder crossed a snowy pass all day without sunglasses. At midnight both eyes became intensely painful, watering and he can't open them. A relative wants the clinic to give him the 'numbing drops' to keep.", specialty: "Ophthalmology / Primary care", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Snow Glare Keratitis", diagnosis: "Bilateral photokeratitis (snow blindness)",
    patient: "Man, 40", setting: "BHU-grade 1, high-altitude district",
    vitals: { Eyes: "both", Onset: "10 h after exposure", Fluorescein: "punctate", VA: "improves with anaesthetic" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated pain and misuse of anaesthetic damage the cornea." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat safely", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "anaes", t: "Take-home topical anaesthetic." },
      { id: "dose", t: "Analgesic dose error." }
    ],
    intro: "<p>A yak herder with <b>bilateral severe eye pain 10 hours after snow glare</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposure, timing, one or both eyes, chemicals, discharge", a: "<b>All day on snow without sunglasses; pain started ~10 h later; both eyes; no chemical splash or foreign body; no discharge or contacts.</b>", k: "key", min: 1, why: "Snow glare with onset 8–12 h later, both eyes; exclude chemical injury and foreign body.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Acuity (after anaesthetic), fluorescein, pupils, foreign body", a: "<b>Blepharospasm; red eyes; vision improves with one anaesthetic drop; diffuse fine punctate staining in the open-eye zone; pupils normal; no foreign body.</b>", k: "key", min: 1, why: "Punctate fluorescein staining in the open-eye zone is typical.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical; fluorescein with blue light", tier: 1, tat: 10, a: "<b>Punctate staining confirmed.</b>", k: "key", why: "Fluorescein shows fine punctate staining.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Severe gritty pain, watering, photophobia in both eyes 8–12 h after snow glare; punctate staining. Foreign body/abrasion: one eye. Chemical: splash — irrigate first. Angle closure: one eye, halo, fixed mid-dilated pupil.",
        options: [
          { t: "Photokeratitis (snow blindness)", ok: true, why: "Both eyes, 8–12 h after snow glare, punctate staining.", ref: "Photokeratitis chapter (Merck)" },
          { t: "Corneal foreign body", ok: false, harm: 10, why: "Both eyes with no particle seen." },
          { t: "Angle-closure glaucoma", ok: false, harm: 15, why: "Pupils normal; both eyes; staining pattern." },
          { t: "Viral conjunctivitis", ok: false, harm: 10, why: "No discharge; clear UV exposure." }
        ] },
      { type: "choose", tag: "Course", q: "He fears he'll go blind.", sec: "glance",
        teach: "Epithelium regenerates in 24–48 h. Recheck in 24 h; refer if vision not improving or staining persists after 48 h.",
        options: [
          { t: "Heals in 24–48 hours; recheck in 24 h; refer if not improving by 48 h", ok: true, why: "The chapter's course and referral threshold.", ref: "Photokeratitis chapter (Merck)" },
          { t: "Permanent blindness is likely", ok: false, harm: 15, why: "The epithelium regenerates in 1–2 days." },
          { t: "Needs surgery", ok: false, harm: 15, why: "It heals with supportive care." },
          { t: "No follow-up", ok: false, harm: 15, why: "The chapter says recheck in 24 hours." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "drugs",
        teach: "Antibiotic ointment (chloramphenicol or tetracycline 1%) three times daily 3–5 days; cycloplegic drop for spasm (cyclopentolate 1%); oral paracetamol and/or ibuprofen; cold compresses; rest in a dark room.",
        options: [
          { t: "Chloramphenicol or tetracycline 1% ointment three times daily for 3–5 days", ok: true, why: "Listed antibiotic ointment.", ref: "Photokeratitis chapter [1]" },
          { t: "Cyclopentolate 1% for spasm pain", ok: true, why: "Cyclopentolate is the listed cycloplegic.", ref: "Photokeratitis chapter (Merck)" },
          { t: "Paracetamol 1 g every 6 h and/or ibuprofen 400 mg every 8 h with food", ok: true, why: "These are the listed analgesia doses.", ref: "Photokeratitis chapter" },
          { t: "Paracetamol 10 g", ok: false, harm: 30, pit: "dose", why: "Tenfold the 1 g dose — liver failure." }
        ] },
      { type: "choose", tag: "Drops", q: "The relative wants numbing drops to take home.", sec: "drugs",
        teach: "No take-home topical anaesthetic (expert opinion). Vision improves with an anaesthetic drop in clinic (diagnostic).",
        options: [
          { t: "No — anaesthetic is for examination only, never to take home", ok: true, why: "The chapter forbids take-home anaesthetic.", ref: "Photokeratitis chapter (expert opinion)" },
          { t: "Give a bottle for every hour", ok: false, harm: 25, pit: "anaes", why: "Repeated anaesthetic damages the cornea." },
          { t: "Give a few days' supply", ok: false, harm: 25, pit: "anaes", why: "Any take-home supply is still forbidden." },
          { t: "Give steroid drops instead", ok: false, harm: 20, why: "Steroid drops are not part of treatment." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention advice for herders and welders?", sec: "populations",
        teach: "UV sunglasses or goggles with side shields on snow and at altitude; welding mask; UV lamp shielding. UV rises with altitude; snow reflects most UVB.",
        options: [
          { t: "UV-blocking sunglasses or goggles with side shields on snow; welding masks", ok: true, why: "The chapter's prevention advice.", ref: "Photokeratitis chapter" },
          { t: "Ordinary tinted glass without UV block is enough", ok: false, harm: 10, why: "Glasses must actually block UV light." },
          { t: "Avoid only on cloudy days", ok: false, harm: 10, why: "Snow reflects UV whatever the weather." },
          { t: "Prevention isn't possible", ok: false, harm: 10, why: "UV protection prevents it." }
        ] }
    ],
    debrief: `<ul><li>Both eyes painful <b>8–12 h after snow, welding or UV lamp</b>; punctate staining.</li>
      <li>Antibiotic ointment, cyclopentolate, paracetamol/ibuprofen, dark room; heals in 24–48 h.</li>
      <li><b>No take-home anaesthetic.</b></li>
      <li>UV goggles with side shields at altitude; welding masks.</li></ul>`
  });
})();
