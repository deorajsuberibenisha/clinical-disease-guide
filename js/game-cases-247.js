/* Clinical Quest cases, set 247 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — eye 2.
   Congenital cataract in a newborn (4–6 week window), trachoma trichiasis in a grandmother with infected grandchildren,
   sixth nerve palsy under 50 from nasopharyngeal cancer, painful Horner from carotid dissection, congenital ptosis
   threatening amblyopia. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js);
   points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Congenital cataract ===================== */
  add({
    id: "cataract-newborn-white-pupil-six-weeks", chapter: "cataract", chapterTitle: "Cataract and corneal opacity — all ages",
    title: "A white pupil at the baby check", teaser: "At a 3-week check, a health worker sees that the red reflex is missing in the baby's left eye; the pupil looks grey-white. The mother had a rash early in pregnancy. The family plans to wait until the baby is 'bigger'. A clock is already running.", specialty: "Ophthalmology", hue: 205, level: 3, diff: 5, band: 6,
    badge: "Red Reflex Clock", diagnosis: "Unilateral congenital cataract (possible congenital rubella)",
    patient: "Baby boy, 3 weeks", setting: "MCH clinic, district hospital",
    vitals: { Age: "3 weeks", Weight: "3.6 kg", "Red reflex": "absent left", Feeding: "good" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Unilateral congenital cataract needs surgery in the first 4–6 weeks, or the eye stays amblyopic." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Act in time", stages: [5, 6] },
      { t: "Adults too", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting until the baby is older." },
      { id: "rb", t: "Forgetting retinoblastoma in leukocoria." }
    ],
    intro: "<p>A 3-week-old with an <b>absent red reflex and white pupil</b> in one eye; maternal rash in early pregnancy.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pregnancy, rash, family eye disease, feeding, hearing", a: "<b>Fever and rash at 8 weeks of pregnancy; no family history of childhood cataract or eye cancer; feeding well; hearing not yet tested.</b>", k: "key", min: 1, why: "Rubella is a cause of congenital cataract; family history matters for genetic causes and retinoblastoma.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Red reflex both eyes at 30 cm, eye movements, heart", a: "<b>Left red reflex absent, grey-white pupil; right normal; no nystagmus yet; soft heart murmur.</b>", k: "key", min: 1, why: "Red reflex at about 30 cm; a murmur raises congenital rubella. STANDARD (not in chapter) for the murmur link.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urgent ophthalmology: dilated exam and ultrasound of the eye", tier: 3, tat: 120, a: "<b>Dense left lens opacity; ultrasound shows a normal retina with no mass.</b>", k: "key", why: "Leukocoria needs urgent ophthalmology; retinoblastoma must be excluded.", sec: "invest" }
      ] },
      { type: "choose", tag: "Leukocoria", q: "What must you think of first with leukocoria in a baby?", sec: "ddx",
        teach: "Abnormal red reflex or white pupil: urgent ophthalmology. Leukocoria in a child: retinoblastoma, ROP, retinal detachment. Congenital cataract 4–24 per 10,000 births; genetic, rubella, galactosaemia, chromosomal.",
        options: [
          { t: "A serious cause such as retinoblastoma — urgent ophthalmology", ok: true, why: "Leukocoria needs urgent specialist examination.", ref: "Cataract chapter [4]" },
          { t: "Normal newborn variation", ok: false, harm: 25, why: "An absent red reflex is never normal." },
          { t: "Conjunctivitis — give drops", ok: false, harm: 20, why: "The lens is opaque; drops won't help." },
          { t: "Corneal scar", ok: false, harm: 10, why: "The opacity is behind the pupil, not on the cornea." }
        ] },
      { type: "choose", tag: "Timing", q: "When should the cataract be removed?", sec: "manage",
        teach: "Unilateral congenital cataract needs surgery in the first 4–6 weeks. Surgical removal, intraocular lens often after 6 months, glasses or contact lenses, and amblyopia treatment.",
        options: [
          { t: "Within the first 4–6 weeks of life", ok: true, why: "The chapter's window for unilateral congenital cataract.", ref: "Cataract chapter [4]" },
          { t: "When he is 'bigger', around 2 years", ok: false, harm: 30, pit: "wait", why: "The visual window closes; the eye becomes amblyopic." },
          { t: "At school age", ok: false, harm: 30, pit: "wait", why: "School age is far too late for vision." },
          { t: "Only if both eyes are affected", ok: false, harm: 25, why: "Unilateral needs the most urgent surgery." }
        ] },
      { type: "choose", tag: "After", multi: true, q: "After surgery — select all.", sec: "manage",
        teach: "Surgical removal (unilateral within 4–6 weeks), intraocular lens often after 6 months, glasses or contact lenses, and amblyopia treatment.",
        options: [
          { t: "Contact lens or glasses to focus the eye", ok: true, why: "The lens is removed, so optical correction is needed.", ref: "Cataract chapter [4]" },
          { t: "Amblyopia treatment (patching the good eye)", ok: true, why: "Listed in the chapter's plan.", ref: "Cataract chapter [4]" },
          { t: "Intraocular lens often after 6 months", ok: true, why: "The chapter's timing for the implant.", ref: "Cataract chapter [4]" },
          { t: "No follow-up once the lens is out", ok: false, harm: 25, why: "Optical correction and amblyopia care are essential." }
        ] },
      { type: "choose", tag: "Rubella", q: "Possible congenital rubella. Which extra check fits?", sec: "populations",
        teach: "Causes: genetic, rubella, galactosaemia, chromosomal. Child: white pupil, abnormal red reflex, squint, nystagmus, poor visual behaviour. STANDARD (not in chapter): congenital rubella also affects hearing and heart.",
        options: [
          { t: "Hearing and heart assessment as part of the work-up", ok: true, why: "STANDARD (not in chapter): congenital rubella affects hearing and heart." },
          { t: "Nothing else — it's only the eye", ok: false, harm: 15, why: "Rubella affects other organs too." },
          { t: "Rubella vaccine for the baby now to treat it", ok: false, harm: 15, why: "Vaccination does not treat congenital infection." },
          { t: "Steroid eye drops instead of surgery", ok: false, harm: 25, why: "Surgery removes the cataract." }
        ] },
      { type: "choose", tag: "Adult", scene: "<p>His <b>grandfather, 68, diabetic</b>, has slowly blurred vision and glare; acuity 6/18 but he can no longer read prayers or drive.</p>", q: "Surgery?", sec: "manage",
        teach: "Refer when cataract limits daily life — NICE says not to restrict surgery by visual acuity alone. Adults: cataract limiting daily activities, causing glaucoma, or hiding the fundus in diabetes. Topical or sub-Tenon's anaesthesia, not retrobulbar; intracameral cefuroxime.",
        options: [
          { t: "Refer for surgery — it limits his daily life and may hide diabetic retinopathy", ok: true, why: "Don't restrict by acuity alone; diabetes fundus view matters.", ref: "Cataract chapter [2] [3]" },
          { t: "Wait until acuity is 6/60", ok: false, harm: 20, why: "NICE says don't restrict by acuity alone." },
          { t: "Stronger glasses only, forever", ok: false, harm: 15, why: "Glasses help early cataract only." },
          { t: "Retrobulbar block as the standard anaesthetic", ok: false, harm: 15, why: "Topical or sub-Tenon's, not retrobulbar (NICE)." }
        ] }
    ],
    debrief: `<ul><li><b>Absent red reflex / white pupil</b> in a baby → urgent ophthalmology; exclude retinoblastoma.</li>
      <li><b>Unilateral congenital cataract: surgery within 4–6 weeks</b>; then optical correction and amblyopia treatment.</li>
      <li>Adults: operate when daily life is limited, not by acuity alone; diabetes fundus view.</li></ul>`
  });

  /* ===================== 2. Trachoma ===================== */
  add({
    id: "trachoma-grandmother-plucks-lashes-household", chapter: "trachoma", chapterTitle: "Trachoma",
    title: "She pulls out her own eyelashes", teaser: "A 48-year-old woman from a remote village has had painful watery eyes for years and pulls out her eyelashes with tweezers. Several lashes touch her hazy cornea. Her grandchildren, who share a towel with her, have sticky eyes and flies on their faces.", specialty: "Ophthalmology", hue: 45, level: 3, diff: 5, band: 6,
    badge: "Evert the Lid", diagnosis: "Trachomatous trichiasis in an adult with active trachoma in the household",
    patient: "Woman, 48", setting: "Outreach eye camp, Trongsa",
    vitals: { "Lashes on cornea": "4", Cornea: "hazy", Acuity: "6/24", "Grandchild weight": "15 kg" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Each blink scratches the cornea toward blindness." },
    objectives: [
      { t: "Recognise and grade", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "epilate", t: "Epilation as the long-term plan." },
      { id: "dose", t: "Azithromycin dose error." }
    ],
    intro: "<p>A 48-year-old with <b>in-turned lashes</b> she plucks, a <b>hazy cornea</b>, and <b>grandchildren with sticky eyes</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Eye symptoms, lash plucking, household, water, latrine", a: "<b>Gritty painful eyes, photophobia; plucks lashes every week; grandchildren have chronic red sticky eyes; shared towel; water carried from a stream; no latrine.</b>", k: "key", min: 1, why: "Adults go blind from scarring and in-turned lashes; children carry active infection; clustering in families.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (evert the upper lids).", hint: "Each step takes about 1 minute.", items: [
        { t: "Her lids and cornea; the children's everted upper lids", a: "<b>Her: white scar lines on the upper tarsal conjunctiva, 4 lashes touching the eye, corneal haze not over the pupil. Grandchild: ≥ 5 follicles on the central upper tarsal conjunctiva.</b>", k: "key", min: 1, why: "Diagnosis is clinical: evert the upper lid and grade.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Visual acuity; WHO simplified grading", tier: 1, tat: 15, a: "<b>Her acuity 6/24. Grades: grandmother TS + TT; grandchild TF.</b>", k: "key", why: "WHO simplified grading guides management.", sec: "invest" }
      ] },
      { type: "choose", tag: "Grade", q: "Grades?", sec: "glance",
        teach: "TF: ≥ 5 follicles (≥ 0.5 mm) on central upper tarsal conjunctiva — active. TS: white lines. TT: at least one lash rubs the eyeball (or evidence of removal). CO: opacity over the pupil.",
        options: [
          { t: "Grandmother TS + TT; grandchild TF (active)", ok: true, why: "Matches the WHO simplified grading.", ref: "Trachoma chapter (WHO grading)" },
          { t: "Grandmother CO", ok: false, harm: 10, why: "CO needs opacity over the pupil; hers is not." },
          { t: "Allergic conjunctivitis in the child", ok: false, harm: 15, why: "Follicles with scarring in the family = trachoma." },
          { t: "No TT because she plucks the lashes", ok: false, harm: 15, why: "Evidence of lash removal still counts as TT." }
        ] },
      { type: "choose", tag: "TT", q: "Her trichiasis?", sec: "manage",
        teach: "Trichiasis (TT): refer for eyelid surgery; epilation only as a temporary measure if surgery is refused. Women: highest blindness risk — prioritise for trichiasis surgery.",
        options: [
          { t: "Refer for eyelid (trichiasis) surgery — women are prioritised", ok: true, why: "Surgery is the treatment for TT.", ref: "Trachoma chapter [1]" },
          { t: "Keep plucking lashes indefinitely", ok: false, harm: 20, pit: "epilate", why: "Epilation is only temporary if surgery is refused." },
          { t: "Antibiotic drops alone", ok: false, harm: 20, why: "Antibiotics do not turn the lid out." },
          { t: "Corneal transplant first", ok: false, harm: 15, why: "Fix the in-turned lashes first." }
        ] },
      { type: "choose", tag: "Dose", q: "Grandchild, 15 kg, TF. Treatment?", sec: "drugs",
        teach: "Active trachoma: azithromycin single oral dose 20 mg/kg (max 1 g), or tetracycline 1% eye ointment twice daily for 6 weeks (doses marked STANDARD in the chapter); treat the whole household. 20 × 15 = 300 mg. Oral azithromycin not on NEML (500 mg IV only); tetracycline ointment listed.",
        options: [
          { t: "Azithromycin 300 mg once (20 mg/kg), or tetracycline 1% ointment twice daily × 6 weeks", ok: true, why: "20 × 15 = 300 mg single dose; ointment if oral not available.", ref: "Trachoma chapter [2] (dose STANDARD)" },
          { t: "Azithromycin 3,000 mg once", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose; max is 1 g." },
          { t: "Azithromycin 30 mg once", ok: false, harm: 15, pit: "dose", why: "That is a tenfold under-dose." },
          { t: "Tetracycline ointment for 3 days", ok: false, harm: 15, why: "The tetracycline course is 6 weeks." }
        ] },
      { type: "choose", tag: "Household", multi: true, q: "Household and village — select all.", sec: "populations",
        teach: "Treat the whole household. SAFE: Surgery, Antibiotics, Facial cleanliness, Environmental improvement (water, latrines). Daily face washing with soap and water, fly control. Pregnancy and infants: azithromycin preferred over tetracycline.",
        options: [
          { t: "Treat the whole household", ok: true, why: "The chapter says treat the household.", ref: "Trachoma chapter (STANDARD)" },
          { t: "Daily face washing with soap; separate towels", ok: true, why: "Facial cleanliness is the F of SAFE.", ref: "Trachoma chapter [1]" },
          { t: "Latrines, fly control and clean water", ok: true, why: "Environmental improvement is the E of SAFE.", ref: "Trachoma chapter [1]" },
          { t: "Tetracycline for a pregnant daughter-in-law", ok: false, harm: 20, why: "Azithromycin is preferred in pregnancy." }
        ] },
      { type: "choose", tag: "Report", q: "Bhutan's elimination status?", sec: "populations",
        teach: "WHO lists 35 countries validated as having eliminated trachoma as a public-health problem — including India, Nepal and Myanmar — but not Bhutan; Bhutan's current status was not found in the sources.",
        options: [
          { t: "Not validated as eliminated — report cases to the eye programme", ok: true, why: "Bhutan is not on WHO's validated list.", ref: "Trachoma chapter (Bhutan note)" },
          { t: "Bhutan eliminated it, so this can't be trachoma", ok: false, harm: 20, why: "Bhutan is not on the validated list." },
          { t: "No need to report", ok: false, harm: 15, why: "Cases inform the programme." },
          { t: "Treat only symptomatic adults", ok: false, harm: 15, why: "Children carry the infection." }
        ] }
    ],
    debrief: `<ul><li><b>Evert the upper lid and grade</b>: TF, TI, TS, TT, CO.</li>
      <li><b>TT → lid surgery</b> (women first); epilation only if surgery refused.</li>
      <li>Active: azithromycin 20 mg/kg once (max 1 g; 15 kg → 300 mg) or tetracycline ointment × 6 weeks; whole household.</li>
      <li>SAFE: face washing, latrines, water, flies.</li></ul>`
  });

  /* ===================== 3. Sixth nerve palsy ===================== */
  add({
    id: "sixth-palsy-young-nasal-block-npc", chapter: "ocular-motor-palsies", chapterTitle: "Third, fourth and sixth nerve palsies (double vision)",
    title: "Double vision and a blocked nose", teaser: "A 42-year-old man has 3 weeks of horizontal double vision, worse looking right, and cannot move the right eye outward. A colleague calls it 'diabetic, will settle'. His sugar is normal. He also has a blocked right nostril and a lump in his neck.", specialty: "Neuro-ophthalmology", hue: 250, level: 3, diff: 5, band: 6,
    badge: "Under 50, Image", diagnosis: "Right sixth nerve palsy from nasopharyngeal carcinoma",
    patient: "Man, 42", setting: "Medical OPD, JDWNRH",
    vitals: { BP: "124/78", "Fasting glucose": "5.1", Fundi: "no papilloedema", "Neck node": "2 cm" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A tumour behind the 'microvascular' label grows while you wait." },
    objectives: [
      { t: "Image and treat", stages: [3, 4] },
      { t: "Other palsies", stages: [5, 6] },
      { t: "Outlook", stages: [7] }
    ],
    pitfalls: [
      { id: "vascular", t: "Calling it microvascular without imaging under 50." },
      { id: "pupil", t: "Missing a pupil-involving third nerve palsy." }
    ],
    intro: "<p>A 42-year-old with <b>right abduction failure</b>, normal glucose, <b>blocked nostril</b> and <b>neck lump</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diplopia pattern, headache, nose, ear, risk factors", a: "<b>Horizontal double vision worse looking right; right nasal blockage and blood-stained mucus for 2 months; right ear fullness; no diabetes or hypertension.</b>", k: "key", min: 1, why: "VI palsy: horizontal diplopia worse to the affected side; nasopharyngeal cancer can present with a sixth nerve palsy.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Eye movements, pupils, fundi, other cranial nerves, neck", a: "<b>Right eye cannot abduct; pupils equal and reactive; no ptosis; no papilloedema; reduced sensation over right cheek (V2); 2 cm right upper neck node.</b>", k: "key", min: 1, why: "Check fundi and other cranial nerves; V2 numbness suggests skull-base spread.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI (orbit, cavernous sinus, posterior fossa, nasopharynx); ENT endoscopy", tier: 3, tat: 120, a: "<b>MRI: right nasopharyngeal mass invading the skull base and cavernous sinus. ENT biopsy: nasopharyngeal carcinoma.</b>", k: "key", why: "MRI is the test of choice.", sec: "invest" }
      ] },
      { type: "choose", tag: "Image?", q: "Was the colleague right to wait?", sec: "ddx",
        teach: "Age ≥ 50 isolated: microvascular 83%. Under 50: non-vascular causes more likely — image. In India a quarter-plus of 'non-vascular' sixth palsies had a lesion on imaging. Nasopharyngeal cancer can present with a sixth nerve palsy.",
        options: [
          { t: "No — under 50, no vascular risk, other signs: image now", ok: true, why: "Non-vascular causes are likely under 50.", ref: "Ocular motor palsies chapter [3] [4] [5]" },
          { t: "Yes — all sixth palsies are microvascular", ok: false, harm: 25, pit: "vascular", why: "Only 47% are microvascular overall." },
          { t: "Treat as myasthenia without testing", ok: false, harm: 15, why: "Fixed abduction failure with V2 loss is a nerve lesion." },
          { t: "Glasses for squint", ok: false, harm: 20, why: "This palsy needs imaging, not glasses." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Treat cause (tumour). Diplopia: patch one eye, prisms, exercises; strabismus surgery if persistent. No specific drug for the palsy.",
        options: [
          { t: "Refer to oncology for nasopharyngeal carcinoma", ok: true, why: "The chapter says treat the cause.", ref: "Ocular motor palsies chapter [3]" },
          { t: "Patch one eye or prisms for double vision", ok: true, why: "Symptomatic diplopia relief.", ref: "Ocular motor palsies chapter [2]" },
          { t: "Biopsy the nasopharynx via ENT", ok: true, why: "Tissue confirms the cause. STANDARD (not in chapter)." },
          { t: "Steroids to cure the palsy", ok: false, harm: 15, why: "No specific drug treats the palsy." }
        ] },
      { type: "choose", tag: "Third", scene: "<p>Next patient: <b>sudden severe headache</b>, left <b>ptosis</b>, eye <b>down and out</b>, <b>dilated pupil</b>.</p>", q: "Action?", sec: "invest",
        teach: "III: ptosis, eye down and out; dilated pupil → aneurysm/herniation — image now. CT/CTA immediately if pupil-involving III, sudden headache, falling GCS. Pupillary fibres run outside, so compression dilates the pupil early.",
        options: [
          { t: "CT angiography now — pupil-involving third nerve palsy is an aneurysm until proved otherwise", ok: true, why: "The chapter's urgent rule.", ref: "Ocular motor palsies chapter [1]" },
          { t: "Microvascular — check sugar and review in 2 months", ok: false, harm: 30, pit: "pupil", why: "A dilated pupil means compression." },
          { t: "MRI routine in 3 months", ok: false, harm: 30, pit: "pupil", why: "An aneurysm can rupture while you wait." },
          { t: "Pilocarpine and discharge", ok: false, harm: 25, pit: "pupil", why: "This is a neurosurgical emergency." }
        ] },
      { type: "choose", tag: "Fourth", scene: "<p>A motorcyclist after a <b>head injury</b> has <b>vertical double vision worse going down stairs</b> and tilts his head away from the affected side.</p>", q: "Which nerve?", sec: "presentation",
        teach: "IV: vertical diplopia, worse on stairs (looking down and in); head tilts away; often trauma.",
        options: [
          { t: "Fourth nerve palsy — common after trauma", ok: true, why: "Vertical diplopia worse on stairs with a head tilt is the fourth nerve.", ref: "Ocular motor palsies chapter [2]" },
          { t: "Sixth nerve palsy", ok: false, harm: 10, why: "Sixth nerve palsy gives horizontal, not vertical, diplopia." },
          { t: "Pupil-sparing third nerve palsy", ok: false, harm: 10, why: "No ptosis or down-and-out eye." },
          { t: "Malingering", ok: false, harm: 15, why: "The head tilt is a recognised compensation." }
        ] },
      { type: "choose", tag: "Outlook", scene: "<p>A <b>62-year-old with diabetes and hypertension</b> has an isolated pupil-sparing sixth palsy.</p>", q: "Counsel?", sec: "populations",
        teach: "Age ≥ 50 isolated: microvascular 83%. Microvascular: control glucose and BP; recovery expected, usually within 2 months; 83% resolve in 6 months. Diabetics: microvascular common but not universal.",
        options: [
          { t: "Likely microvascular: control glucose and BP; expect recovery within about 2 months; image if not", ok: true, why: "The chapter's microvascular course.", ref: "Ocular motor palsies chapter [3] [4]" },
          { t: "Permanent palsy", ok: false, harm: 15, why: "Most microvascular palsies resolve." },
          { t: "Immediate strabismus surgery", ok: false, harm: 15, why: "Surgery only if persistent." },
          { t: "Never needs imaging even if it worsens", ok: false, harm: 15, why: "Microvascular is common but not universal." }
        ] }
    ],
    debrief: `<ul><li>VI palsy: horizontal diplopia, abduction failure; check fundi and other cranial nerves.</li>
      <li><b>Under 50 → image</b> (MRI); NPC can present this way.</li>
      <li><b>Pupil-involving III + headache → CTA now.</b></li>
      <li>≥ 50 with vascular risks: microvascular, recovery ~2 months.</li></ul>`
  });

  /* ===================== 4. Anisocoria / Horner ===================== */
  add({
    id: "horner-yoga-neck-pain-dissection", chapter: "anisocoria", chapterTitle: "Unequal pupils (anisocoria)",
    title: "A small pupil after a neck stretch", teaser: "A 36-year-old woman has had left neck pain since a yoga class 3 days ago. Today her husband notices her left eyelid droops and the left pupil looks smaller. She feels otherwise well. The answer is in the neck, not the eye.", specialty: "Neurology", hue: 290, level: 3, diff: 5, band: 6,
    badge: "Painful Horner", diagnosis: "Left Horner syndrome from carotid artery dissection",
    patient: "Woman, 36", setting: "Emergency department, JDWNRH",
    vitals: { BP: "128/80", HR: "76", GCS: "15", "Pupils (dim)": "L 3 mm, R 5 mm" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A dissection can cause a stroke." },
    objectives: [
      { t: "Horner and dissection", stages: [3, 4, 5] },
      { t: "Normal variant", stages: [6] },
      { t: "The dilated pupil", stages: [7] }
    ],
    pitfalls: [
      { id: "benign", t: "Calling painful Horner benign." },
      { id: "drops", t: "Missing a drug-dilated pupil." }
    ],
    intro: "<p>A 36-year-old with <b>neck pain after yoga</b>, a <b>small left pupil</b> and <b>mild ptosis</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neck pain, headache, weakness, speech, smoking", a: "<b>Sharp left neck and face pain since a yoga neck stretch; mild headache; no weakness or speech change; non-smoker.</b>", k: "key", min: 1, why: "Painful Horner after neck strain = dissection; non-smoker lowers Pancoast likelihood.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine in bright and dim light.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pupils bright and dim, lids, eye movements, neuro exam", a: "<b>Left pupil smaller, difference greater in dim light; mild left ptosis; eye movements full; no focal deficit.</b>", k: "key", min: 1, why: "A difference bigger in the dark means the small pupil is abnormal (sympathetic). STANDARD (not in chapter) for the dark-light rule.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT angiography or MR angiography of neck and head", tier: 3, tat: 60, a: "<b>CTA: left internal carotid dissection with narrowing; brain normal.</b>", k: "key", why: "CTA/MRA for painful Horner.", sec: "invest" }
      ] },
      { type: "choose", tag: "Pattern", q: "Small pupil + ptosis = ?", sec: "ddx",
        teach: "Small, ptosis, anhidrosis = Horner. Painful Horner = dissection. Large, poor reaction, ptosis, eye down/out = third nerve palsy. Argyll Robertson: small, irregular, light-near dissociation.",
        options: [
          { t: "Horner syndrome — painful, so carotid dissection until proved otherwise", ok: true, why: "Painful Horner means dissection.", ref: "Anisocoria chapter (Merck)" },
          { t: "Third nerve palsy", ok: false, harm: 15, why: "Third nerve palsy gives a large pupil and eye down/out." },
          { t: "Physiological anisocoria", ok: false, harm: 25, pit: "benign", why: "Ptosis and pain make it pathological." },
          { t: "Argyll Robertson pupil", ok: false, harm: 10, why: "No light-near dissociation; unilateral with ptosis." }
        ] },
      { type: "choose", tag: "Image", q: "Imaging?", sec: "invest",
        teach: "CTA/MRA: third nerve palsy, painful Horner. CT head: coma/trauma. Neck pain after yoga, small pupil, ptosis → dissection.",
        options: [
          { t: "CTA or MRA of the neck vessels now", ok: true, why: "Painful Horner needs vessel imaging.", ref: "Anisocoria chapter (Merck)" },
          { t: "Plain CT head only", ok: false, harm: 20, pit: "benign", why: "CT head alone misses dissection." },
          { t: "Chest X-ray only", ok: false, harm: 15, why: "Pancoast is less likely; image the carotid." },
          { t: "No imaging — physiotherapy for the neck", ok: false, harm: 30, pit: "benign", why: "An untreated dissection risks stroke." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Other peripheral causes of Horner to keep in mind — select all.", sec: "ddx",
        teach: "Peripheral: Pancoast tumour, neck nodes, trauma, carotid dissection, aortic aneurysm. Central: brainstem stroke, syrinx, tumours. Children: congenital Horner — iris heterochromia; neuroblastoma in acquired cases.",
        options: [
          { t: "Pancoast tumour", ok: true, why: "This is a listed peripheral cause of Horner.", ref: "Anisocoria chapter (Merck)" },
          { t: "Neck lymph nodes", ok: true, why: "This is a listed peripheral cause of Horner.", ref: "Anisocoria chapter (Merck)" },
          { t: "Neuroblastoma in a child with acquired Horner", ok: true, why: "Listed for acquired Horner in children.", ref: "Anisocoria chapter (expert opinion)" },
          { t: "Pilocarpine drops", ok: false, harm: 10, why: "Pilocarpine constricts the pupil but causes no ptosis." }
        ] },
      { type: "choose", tag: "Normal?", scene: "<p>A well <b>30-year-old</b> has had a <b>1 mm</b> pupil difference in old photos, normal light reactions, no ptosis, no symptoms.</p>", q: "Meaning?", sec: "glance",
        teach: "Asymmetry of 1–2 mm with normal light responses and no symptoms is physiological.",
        options: [
          { t: "Physiological anisocoria — reassure", ok: true, why: "1–2 mm with normal reactions and no symptoms is physiological.", ref: "Anisocoria chapter (Merck)" },
          { t: "Urgent CTA", ok: false, harm: 15, why: "No ptosis, pain or palsy; long-standing in photos." },
          { t: "Syphilis serology for Argyll Robertson", ok: false, harm: 10, why: "Pupils react normally to light." },
          { t: "Pilocarpine for life", ok: false, harm: 15, why: "No treatment is needed for a normal variant." }
        ] },
      { type: "choose", tag: "Dilated", scene: "<p>Another patient, alert and well, has <b>one large unreactive pupil</b>, no ptosis, full eye movements, after <b>ipratropium nebulisers</b> through a loose mask.</p>", q: "How to tell drug effect from third nerve palsy?", sec: "drugs",
        teach: "Large, poor reaction, no other signs: drops, Adie, trauma. Datura contact and ipratropium nebulisers commonly dilate one pupil. Pilocarpine constricts (and diagnostic) — the pilocarpine test.",
        options: [
          { t: "Pilocarpine test — a drug-blocked pupil fails to constrict; no ptosis or palsy supports drug effect", ok: true, why: "The chapter's pilocarpine test.", ref: "Anisocoria chapter (Merck; Bhutan note)" },
          { t: "Emergency neurosurgery", ok: false, harm: 20, pit: "drops", why: "No ptosis, palsy or coma; likely drug effect." },
          { t: "Atropine to the other eye to match", ok: false, harm: 15, why: "Atropine dilates; makes no sense." },
          { t: "Ignore — always benign", ok: false, harm: 15, why: "Test to confirm before reassurance." }
        ] }
    ],
    debrief: `<ul><li>Small pupil + ptosis = <b>Horner</b>; <b>painful Horner = dissection</b> → CTA/MRA.</li>
      <li>Large pupil + ptosis + down/out = III → aneurysm.</li>
      <li>Large pupil, no other signs → drops (ipratropium, datura), Adie; pilocarpine test.</li></ul>`
  });

  /* ===================== 5. Ptosis ===================== */
  add({
    id: "ptosis-toddler-lid-over-pupil-amblyopia", chapter: "ptosis", chapterTitle: "Ptosis (Drooping Eyelid)",
    title: "The lid covers his pupil", teaser: "A 2-year-old has had a drooping right eyelid since birth. Now the lid covers the pupil and he tilts his chin up to see. His parents were told to 'wait until school age for surgery'. The eye behind the lid is losing its chance to learn to see.", specialty: "Oculoplastics", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Lid Over Pupil", diagnosis: "Congenital ptosis with amblyopia risk",
    patient: "Boy, 2", setting: "Eye OPD, JDWNRH",
    vitals: { "Lid position": "covers pupil", "Levator function": "3 mm", Pupils: "equal", "Chin-up": "yes" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Amblyopia may not reverse after 7–10 years." },
    objectives: [
      { t: "Danger and timing", stages: [3, 4] },
      { t: "Surgery and myasthenia", stages: [5, 6] },
      { t: "Ptosis after snakebite", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Delaying surgery when the lid covers the pupil." },
      { id: "snake", t: "Treating ptosis after snakebite as an eyelid problem." }
    ],
    intro: "<p>A 2-year-old with <b>congenital ptosis covering the pupil</b>, chin-up head posture.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, variability, jaw movement, double vision", a: "<b>Present since birth; does not vary through the day; the lid does not move with chewing; no squint noticed.</b>", k: "key", min: 1, why: "Congenital, non-fatigable; no Marcus Gunn jaw-winking.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pupils, eye movements, levator function, vision", a: "<b>Pupils equal and reactive; eye movements full; right levator function 3 mm; lid covers the visual axis; fixes poorly with the right eye.</b>", k: "key", min: 1, why: "Every new ptosis needs the pupil checked; measure levator function in mm.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Refraction and vision assessment by ophthalmology", tier: 2, tat: 60, a: "<b>Reduced vision in the right eye; amblyopia developing.</b>", k: "key", why: "In a child, a lid covering the pupil threatens amblyopia.", sec: "invest" }
      ] },
      { type: "choose", tag: "Danger", q: "Which ptosis must be scanned urgently?", sec: "ddx",
        teach: "Dilated pupil + ophthalmoplegia: compressive third nerve palsy — aneurysm until imaging says otherwise. Small pupil: Horner — scan if new. Fluctuating with diplopia: myasthenia — ice test, AChR antibodies.",
        options: [
          { t: "Ptosis with a dilated pupil and eye-movement palsy", ok: true, why: "Third nerve palsy from aneurysm until imaging says otherwise.", ref: "Ptosis chapter (Merck)" },
          { t: "Congenital ptosis with equal pupils", ok: false, harm: 10, why: "Congenital ptosis with normal pupils is not a scan emergency." },
          { t: "Aponeurotic ptosis in an 80-year-old", ok: false, harm: 10, why: "Age-related tendon stretching." },
          { t: "Pseudoptosis", ok: false, harm: 10, why: "In pseudoptosis the lid isn't truly low." }
        ] },
      { type: "choose", tag: "When", q: "When should he have surgery?", sec: "manage",
        teach: "Child: monitor vision every 3–12 months; amblyopia → immediate surgery; otherwise surgery often at 3–4 years. Infants: amblyopia may not reverse after 7–10 years.",
        options: [
          { t: "Now — amblyopia means immediate surgery", ok: true, why: "Amblyopia means immediate surgery in the chapter.", ref: "Ptosis chapter (EyeWiki)" },
          { t: "Wait until school age", ok: false, harm: 30, pit: "wait", why: "Amblyopia may become permanent." },
          { t: "Wait until 3–4 years anyway", ok: false, harm: 20, pit: "wait", why: "That's for children without amblyopia." },
          { t: "Never — it's cosmetic", ok: false, harm: 25, why: "It is threatening vision." }
        ] },
      { type: "choose", tag: "Operation", multi: true, q: "Levator function 3 mm. Select all correct.", sec: "manage",
        teach: "Surgery by levator function: > 8 mm → 10–13 mm resection; 6–8 mm → 16–18 mm; 4–6 mm → ≥ 22 mm; < 4 mm → frontalis suspension. Half or more may need repeat surgery in 8–10 years. Oculoplastic surgery at the national referral hospital.",
        options: [
          { t: "Frontalis suspension (sling) for levator function under 4 mm", ok: true, why: "The chapter's choice below 4 mm.", ref: "Ptosis chapter (EyeWiki)" },
          { t: "Warn half or more may need repeat surgery in 8–10 years", ok: true, why: "Repeat surgery in 8–10 years is the chapter's figure.", ref: "Ptosis chapter (EyeWiki)" },
          { t: "Continue amblyopia treatment and vision follow-up", ok: true, why: "Amblyopia needs ongoing care. STANDARD (not in chapter) for patching detail." },
          { t: "10–13 mm levator resection", ok: false, harm: 15, why: "That is for levator function over 8 mm." }
        ] },
      { type: "choose", tag: "Variable", scene: "<p>A <b>30-year-old woman</b> has a droopy lid that is <b>worse in the evening</b>, with intermittent <b>double vision</b>; pupils normal.</p>", q: "Next step?", sec: "ddx",
        teach: "Variable: myasthenia — ice test, AChR antibodies. Pyridostigmine if myasthenia confirmed.",
        options: [
          { t: "Ice test and AChR antibodies; pyridostigmine only if myasthenia is confirmed", ok: true, why: "Fluctuating ptosis with diplopia suggests myasthenia.", ref: "Ptosis chapter (EyeWiki)" },
          { t: "Levator resection now", ok: false, harm: 20, why: "Fatigable ptosis needs a myasthenia work-up, not surgery." },
          { t: "Pyridostigmine before any test", ok: false, harm: 10, why: "The chapter gives it once myasthenia is confirmed." },
          { t: "Reassure — evening tiredness", ok: false, harm: 15, why: "Fluctuating ptosis with diplopia is myasthenia until proved otherwise." }
        ] },
      { type: "choose", tag: "Snakebite", scene: "<p>A <b>14-year-old</b> bitten on the foot 3 hours ago now has <b>bilateral ptosis</b> and blurred vision.</p>", q: "Meaning?", sec: "populations",
        teach: "Bhutan STG lists ptosis as a sign of neurotoxic snake envenomation — after a snakebite, ptosis means antivenom and airway watch, not an eyelid problem.",
        options: [
          { t: "Neurotoxic envenomation — antivenom and airway watch", ok: true, why: "The STG sign of neurotoxicity.", ref: "Ptosis chapter (Bhutan STG)" },
          { t: "Book oculoplastic surgery", ok: false, harm: 30, pit: "snake", why: "This is envenomation, not a lid problem." },
          { t: "Ice test for myasthenia and discharge", ok: false, harm: 25, pit: "snake", why: "Neurotoxicity can stop breathing." },
          { t: "Observe at home", ok: false, harm: 30, pit: "snake", why: "Respiratory paralysis risk." }
        ] }
    ],
    debrief: `<ul><li><b>Every new ptosis: check the pupil</b> — dilated + palsy = aneurysm; small = Horner.</li>
      <li>Child with lid over pupil and <b>amblyopia → immediate surgery</b>; levator &lt; 4 mm → frontalis sling.</li>
      <li>Ptosis after snakebite = <b>neurotoxic envenomation</b> → antivenom, airway.</li></ul>`
  });
})();
