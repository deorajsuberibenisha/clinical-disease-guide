/* Clinical Quest cases, set 410 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — eye, dental and ENT
   services (batch 2, set 10). A cataract programme that waits for 'ripe' cataracts and skips newborn red reflexes,
   an ED that calls acute glaucoma migraine, a diabetes clinic with undilated fundoscopy, a dental service where
   health assistants hand out antibiotics for toothache, and a paediatric ENT clinic that treats red drums. Every
   finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); the STG's lower amoxicillin
   dose for otitis is flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Cataract ===================== */
  add({
    id: "hod-cataract-programme-function-not-ripe-red-reflex", chapter: "cataract", chapterTitle: "Cataract and corneal opacity — all ages",
    title: "Wait until it's ripe", teaser: "Your eye programme tells older people to wait until cataracts are 'ripe'; dense cataracts now cause more surgical complications. Newborn red reflexes aren't checked, and a baby's unilateral congenital cataract was found at 5 months. A patient with a painful red eye 3 days after camp surgery was told to come to the next camp.", specialty: "Ophthalmology / Leadership", hue: 190, level: 3, diff: 5, band: 7,
    badge: "Red Reflex at Birth", diagnosis: "Cataract programme failures",
    patient: "A dzongkhag eye programme", setting: "Regional referral hospital and eye camps",
    vitals: { "'Wait until ripe'": "routine", "Newborn red reflex": "not done", "Congenital cataract found": "5 months", "Post-op red eye": "told to wait" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each delay keeps people blind or loses a baby's sight permanently." },
    objectives: [
      { t: "Refer adults on function", stages: [3, 4] },
      { t: "Babies", stages: [5] },
      { t: "Post-op and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "ripe", t: "Waiting for a ripe cataract or using acuity alone." },
      { id: "baby", t: "Missing newborn cataract or post-op emergencies." }
    ],
    intro: "<p><b>An eye programme</b> waiting for ripe cataracts and skipping newborn red reflexes.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The baby", a: "<b>White pupil on one side noticed by grandmother at 5 months; no red reflex at birth.</b>", k: "key", min: 1, why: "Unilateral congenital cataract needs surgery in the first 4–6 weeks.", sec: "glance" },
        { t: "The post-op red eye", a: "<b>Painful red eye with falling vision on day 3; told to wait for the next camp.</b>", k: "key", min: 1, why: "Possible endophthalmitis needs same-day ophthalmology.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Outreach visit.", hint: "Each step takes about 1 minute.", items: [
        { t: "How are people selected?", a: "<b>Acuity cut-off only; 'not ripe' patients sent away.</b>", k: "key", min: 1, why: "Refer when cataract limits daily life.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Surgical complications", tier: 1, tat: 60, a: "<b>Complications higher with dense cataracts.</b>", k: "key", why: "Dense cataract raises surgical risk.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Refer", q: "When should adults be referred for surgery?", sec: "glance",
        teach: "When cataract limits daily life — NICE says not to restrict surgery by visual acuity alone. Waiting for a 'ripe' cataract raises surgical risk. Check acuity each eye and red reflex through a dilated pupil.",
        options: [
          { t: "When cataract limits daily life, not by acuity alone, and without waiting for it to ripen", ok: true, why: "Earlier surgery is safer and restores function.", ref: "NICE NG77; cataract chapter" },
          { t: "Wait until the cataract is ripe", ok: false, harm: 15, pit: "ripe", why: "Dense cataract raises surgical risk." },
          { t: "Only if acuity is worse than 6/60", ok: false, harm: 10, pit: "ripe", why: "Acuity alone shouldn't restrict surgery." },
          { t: "Glasses instead", ok: false, harm: 10, pit: "ripe", why: "Glasses don't clear a cataract." }
        ] },
      { type: "choose", tag: "Farmer", q: "A 70-year-old farmer can't thread a needle; 6/24 both eyes.", sec: "scenarios",
        teach: "Refer for cataract surgery. STG: refer if vision is affected — people need not remain needlessly blind.",
        options: [
          { t: "Refer for cataract surgery", ok: true, why: "His daily life is limited; surgery restores sight.", ref: "STG; cataract chapter" },
          { t: "Come back when it's worse", ok: false, harm: 15, pit: "ripe", why: "Needless blindness and riskier surgery later." },
          { t: "Eye drops for cataract", ok: false, harm: 10, why: "No eye drops treat cataract." },
          { t: "He's old — not worth it", ok: false, harm: 15, pit: "ripe", why: "Age is no barrier to sight-restoring surgery." }
        ] },
      { type: "choose", tag: "Baby", q: "Newborn eye standard?", sec: "glance",
        teach: "Check red reflex at birth. Abnormal red reflex or white pupil: urgent ophthalmology — unilateral congenital cataract needs surgery in the first 4–6 weeks. Skipping red reflex misses congenital cataract and retinoblastoma.",
        options: [
          { t: "Red reflex check at birth; abnormal reflex or white pupil means urgent ophthalmology", ok: true, why: "Finds cataract and retinoblastoma in time.", ref: "cataract chapter" },
          { t: "Check at the 1-year visit", ok: false, harm: 20, pit: "baby", why: "Too late for unilateral cataract surgery." },
          { t: "Only if the family notices", ok: false, harm: 20, pit: "baby", why: "This is how the baby was found at 5 months." },
          { t: "Routine referral in 6 months", ok: false, harm: 20, pit: "baby", why: "Surgery is needed within weeks." }
        ] },
      { type: "choose", tag: "Post-op", q: "Painful red eye with falling vision 3 days after surgery?", sec: "scenarios",
        teach: "Possible endophthalmitis — same-day ophthalmology.",
        options: [
          { t: "Same-day ophthalmology for possible endophthalmitis", ok: true, why: "Endophthalmitis can destroy the eye within days.", ref: "cataract chapter" },
          { t: "Wait for the next camp", ok: false, harm: 25, pit: "baby", why: "Waiting weeks means the eye may be lost." },
          { t: "Antibiotic drops and review in a week", ok: false, harm: 20, pit: "baby", why: "Needs urgent specialist treatment." },
          { t: "Normal post-op inflammation", ok: false, harm: 20, pit: "baby", why: "Pain with falling vision is a warning sign." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Programme actions — select all.", sec: "glance",
        teach: "Corneal scars from ulcers and injuries are a second preventable cause: eye protection at work, early corneal ulcer treatment, vitamin A where indicated. Outreach eye camps.",
        options: [
          { t: "A clear post-op contact route from camps for red, painful eyes", ok: true, why: "Gets endophthalmitis seen the same day.", ref: "cataract chapter" },
          { t: "Eye protection at work and early treatment of corneal ulcers", ok: true, why: "Prevents corneal blindness.", ref: "cataract chapter" },
          { t: "Vitamin A where indicated", ok: true, why: "Prevents corneal scarring.", ref: "cataract chapter" },
          { t: "Stop newborn checks to save time", ok: false, harm: 20, pit: "baby", why: "Misses congenital cataract." }
        ] }
    ],
    debrief: `<ul><li>Refer when cataract <b>limits daily life</b> — not by acuity alone; don't wait for "ripe".</li>
      <li><b>Red reflex at birth</b>; white pupil → urgent ophthalmology (unilateral surgery in 4–6 weeks).</li>
      <li>Painful red eye with falling vision after surgery → <b>same-day</b> (endophthalmitis).</li>
      <li>Prevent corneal blindness: eye protection, early ulcer treatment, vitamin A.</li></ul>`
  });

  /* ===================== 2. Glaucoma ===================== */
  add({
    id: "hod-glaucoma-ed-headache-vomiting-eyes-acetazolamide", chapter: "glaucoma", chapterTitle: "Glaucoma — Open-Angle and Acute Angle-Closure",
    title: "Called migraine", teaser: "A 62-year-old woman with headache and vomiting had a normal CT in your ED and went home with 'migraine'. Two days later she had lost most of the vision in one eye from acute angle closure. Your audit finds eyes are rarely examined in headache, dilating drops are given without checking the angle, and IOP is the only glaucoma test used in clinics.", specialty: "Ophthalmology / Emergency / Leadership", hue: 220, level: 3, diff: 5, band: 7,
    badge: "Look at the Eyes", diagnosis: "Missed acute angle-closure and glaucoma screening gaps",
    patient: "ED and eye clinic glaucoma care", setting: "Regional referral hospital",
    vitals: { "Angle closure as migraine": "1", "Eyes examined in headache": "rarely", "Dilating without angle check": "yes", "IOP-only screening": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Acute angle closure destroys vision within hours to days." },
    objectives: [
      { t: "Recognise acute closure", stages: [3, 4] },
      { t: "Emergency treatment", stages: [5] },
      { t: "Chronic glaucoma", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing acute closure or precipitating it." },
      { id: "screen", t: "Relying on IOP alone or unsafe drops." }
    ],
    intro: "<p><b>Acute angle closure called migraine</b> after a normal CT.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The woman sent home", a: "<b>Severe headache, vomiting, haloes; red eye noted but not examined; CT normal.</b>", k: "key", min: 1, why: "Headache with vomiting needs an eye examination.", sec: "scenarios" },
        { t: "Dilating drops", a: "<b>Given to older patients without checking anterior chamber depth.</b>", k: "key", min: 1, why: "Dilating without checking the angle can precipitate an attack.", sec: "pearls" }
      ] },
      { type: "exam", q: "ED check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Eye drugs available", a: "<b>Timolol, pilocarpine and acetazolamide only in the eye clinic, locked at night.</b>", k: "key", min: 1, why: "Emergency drugs should start before the journey.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Clinic screening", tier: 1, tat: 60, a: "<b>Glaucoma suspects screened by IOP alone; discs not examined.</b>", k: "key", why: "Normal-tension glaucoma is missed.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Recognise", q: "Features of acute angle closure?", sec: "glance",
        teach: "Severe eye pain, red eye, halos, headache, vomiting, hazy cornea, fixed mid-dilated pupil, stony-hard eye (STG). Headache + vomiting in ED with normal CT: examine the eyes.",
        options: [
          { t: "Painful red eye, haloes, headache and vomiting with a hazy cornea, mid-dilated fixed pupil and stony-hard eye", ok: true, why: "These distinguish acute glaucoma from migraine.", ref: "STG; glaucoma chapter" },
          { t: "Normal CT means migraine", ok: false, harm: 20, pit: "miss", why: "CT doesn't show acute glaucoma." },
          { t: "Vomiting means gastroenteritis", ok: false, harm: 20, pit: "miss", why: "Vomiting is part of acute glaucoma." },
          { t: "Red eye is just conjunctivitis", ok: false, harm: 15, pit: "miss", why: "Pain, haloes and a fixed pupil point to glaucoma." }
        ] },
      { type: "choose", tag: "ED rule", q: "Department rule for headache with vomiting?", sec: "pearls",
        teach: "Labelling headache + vomiting as migraine misses acute glaucoma — look at the eyes.",
        options: [
          { t: "Examine the eyes — redness, pupil, cornea — in every headache with vomiting", ok: true, why: "Prevents missing acute glaucoma.", ref: "glaucoma chapter (pearls)" },
          { t: "CT is enough", ok: false, harm: 20, pit: "miss", why: "CT misses acute glaucoma." },
          { t: "Antiemetic and discharge", ok: false, harm: 20, pit: "miss", why: "An antiemetic alone misses the cause." },
          { t: "Eye exam only if the patient mentions vision", ok: false, harm: 15, pit: "miss", why: "Patients often report only headache." }
        ] },
      { type: "choose", tag: "Treat", q: "Acute angle closure diagnosed in a district ED.", sec: "glance",
        teach: "Timolol, pilocarpine, acetazolamide now; urgent ophthalmology; laser both eyes. NEML: timolol 0.5%, latanoprost 0.005%, pilocarpine 2%, acetazolamide (ophthalmologist level). Start drops and acetazolamide before the journey if available.",
        options: [
          { t: "Timolol, pilocarpine and acetazolamide now, then urgent ophthalmology for laser to both eyes", ok: true, why: "Lowers pressure while transfer is arranged.", ref: "glaucoma chapter" },
          { t: "Refer without treatment", ok: false, harm: 20, pit: "miss", why: "Vision is lost during the journey." },
          { t: "Dilating drops to examine the retina", ok: false, harm: 25, pit: "screen", why: "Dilating drops worsen angle closure." },
          { t: "Laser the affected eye only", ok: false, harm: 10, why: "Both eyes need laser to prevent closure." }
        ] },
      { type: "choose", tag: "Drops", multi: true, q: "Drug safety — select all.", sec: "scenarios",
        teach: "Check anterior chamber depth before dilating older patients. Timolol with asthma: systemic beta-blockade — switch to prostaglandin analogue (chapter notes this is not in its source). POAG: lower IOP 20–40% with latanoprost or timolol, laser.",
        options: [
          { t: "Check anterior chamber depth before dilating drops in older patients", ok: true, why: "Shallow angles can close.", ref: "glaucoma chapter" },
          { t: "Avoid timolol in asthma; consider latanoprost", ok: true, why: "Timolol drops cause systemic beta-blockade.", ref: "glaucoma chapter (not in source — expert view)" },
          { t: "Open-angle glaucoma: lower IOP by 20–40% with latanoprost or timolol", ok: true, why: "Slows optic nerve damage.", ref: "glaucoma chapter" },
          { t: "Dilate every older patient without checks", ok: false, harm: 20, pit: "screen", why: "Can precipitate an attack." }
        ] },
      { type: "choose", tag: "Screen", q: "Glaucoma screening standard in clinic?", sec: "glance",
        teach: "Risk: older age, family history, myopia, diabetes, hypertension. Optic disc cupping, field loss. Normal IOP = no glaucoma is a mistake (normal-tension glaucoma) — examine the disc.",
        options: [
          { t: "Examine the optic disc (and fields) in people at risk, not IOP alone", ok: true, why: "Normal-tension glaucoma has normal pressure.", ref: "glaucoma chapter" },
          { t: "Normal IOP excludes glaucoma", ok: false, harm: 15, pit: "screen", why: "Misses normal-tension glaucoma." },
          { t: "Screen only if symptoms", ok: false, harm: 15, pit: "screen", why: "Open-angle glaucoma has no symptoms until late." },
          { t: "Screen only over 80", ok: false, harm: 10, pit: "screen", why: "Glaucoma risk starts well before 80." }
        ] }
    ],
    debrief: `<ul><li>Acute closure: painful red eye, haloes, headache, vomiting, hazy cornea, mid-dilated pupil, stony-hard eye.</li>
      <li><b>Look at the eyes</b> in every headache with vomiting — CT misses it.</li>
      <li>Timolol + pilocarpine + acetazolamide now, then urgent laser to both eyes.</li>
      <li>Check angle before dilating; open-angle: examine the disc, not IOP alone.</li></ul>`
  });

  /* ===================== 3. Diabetic retinopathy ===================== */
  add({
    id: "hod-dr-screening-dilate-yearly-refer-aspirin", chapter: "diabetic-retinopathy", chapterTitle: "Diabetic Retinopathy & Diabetic Macular Oedema",
    title: "Vision is fine, so the eyes are fine", teaser: "Your diabetes clinic's eye screening: undilated fundoscopy by busy doctors, no examination at type 2 diagnosis, 'my vision is 6/6' accepted as normal, a man with proliferative retinopathy and 6/6 vision had a vitreous haemorrhage, aspirin stopped for retinopathy, and a pregnant woman with diabetes never had an eye check.", specialty: "Ophthalmology / Endocrinology / Leadership", hue: 150, level: 3, diff: 5, band: 7,
    badge: "Dilate Every Eye, Every Year", diagnosis: "Diabetic retinopathy screening failures",
    patient: "A diabetes clinic's eye screening", setting: "Regional referral hospital",
    vitals: { "Undilated fundoscopy": "routine", "Screen at diagnosis": "rarely", "Vitreous haemorrhage with prior 6/6": "1", "Aspirin stopped": "yes" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Sight-threatening retinopathy is silent until it bleeds." },
    objectives: [
      { t: "Who and how", stages: [3, 4] },
      { t: "Refer on time", stages: [5] },
      { t: "Special situations", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "screen", t: "Undilated or vision-based screening." },
      { id: "mgmt", t: "Stopping aspirin or ignoring special groups." }
    ],
    intro: "<p><b>Undilated screening</b> and 6/6 vision accepted as healthy eyes.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The vitreous haemorrhage", a: "<b>Vision 6/6 at last visit; undilated exam 'normal'; proliferative retinopathy found after the bleed.</b>", k: "key", min: 1, why: "Severe disease can have 6/6 vision; undilated exams miss new vessels.", sec: "pearls" },
        { t: "The pregnant woman", a: "<b>Type 1 diabetes; no eye exam before or during pregnancy.</b>", k: "key", min: 1, why: "Retinopathy progresses fast in pregnancy.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Equipment", a: "<b>Tropicamide available but rarely used; no retinal camera.</b>", k: "key", min: 1, why: "Dilate unless contraindicated.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Annual eye exam coverage", tier: 1, tat: 60, a: "<b>15% of people with diabetes examined in a year.</b>", k: "key", why: "The Bhutan chart asks for yearly fundoscopy.", sec: "glance" }
      ] },
      { type: "choose", tag: "Who", q: "Who gets examined, and when?", sec: "glance",
        teach: "Type 2: at diagnosis, then yearly. Type 1: from 5 years after onset. Pregnancy: before and in the first trimester. Bhutan chart: annual fundoscopy via ophthalmology.",
        options: [
          { t: "Type 2 at diagnosis then yearly; type 1 from 5 years after onset; pregnancy before and in the first trimester", ok: true, why: "Retinopathy is silent; regular exams find it early.", ref: "ADA; Bhutan diabetes chart" },
          { t: "Only when vision drops", ok: false, harm: 20, pit: "screen", why: "Too late for laser to work best." },
          { t: "Type 2 after 10 years", ok: false, harm: 15, pit: "screen", why: "Retinopathy can be present at diagnosis." },
          { t: "Skip pregnancy", ok: false, harm: 15, pit: "mgmt", why: "Retinopathy progresses fast in pregnancy." }
        ] },
      { type: "choose", tag: "How", q: "How should the exam be done?", sec: "glance",
        teach: "Dilate (tropicamide 1%) and examine the fundus, or retinal photograph; check visual acuity each eye. Undilated misses periphery and new vessels. No ophthalmologist nearby: dilated direct fundoscopy by a trained doctor or photograph sent for reading; prioritise long duration, poor control, high BP.",
        options: [
          { t: "Dilate with tropicamide 1% and examine, or take retinal photographs, plus acuity in each eye", ok: true, why: "Dilated exams find new vessels and macular oedema.", ref: "diabetic-retinopathy chapter" },
          { t: "Undilated fundoscopy", ok: false, harm: 15, pit: "screen", why: "Misses periphery and new vessels." },
          { t: "Vision 6/6 means no retinopathy", ok: false, harm: 20, pit: "screen", why: "Severe disease can have 6/6 vision." },
          { t: "Ask if vision is blurry", ok: false, harm: 15, pit: "screen", why: "Retinopathy is silent until late." }
        ] },
      { type: "choose", tag: "Refer", q: "Referral rules?", sec: "glance",
        teach: "Any macular oedema, moderate or worse NPDR, any PDR → prompt referral. Same day: sudden vision loss, vitreous haemorrhage. Laser (PRP), anti-VEGF (not on NEML — referral centres), vitrectomy. Glucose, BP, lipids for all.",
        options: [
          { t: "Prompt referral for macular oedema, moderate NPDR or worse, or any PDR; same day for sudden vision loss", ok: true, why: "Laser and injections work best before vision falls.", ref: "ADA 12.9" },
          { t: "Refer only when blind", ok: false, harm: 25, pit: "screen", why: "Waiting for blindness is far too late." },
          { t: "Mild NPDR urgently every time", ok: false, harm: 5, why: "Mild NPDR needs yearly review, not urgent referral." },
          { t: "No need to control BP and lipids", ok: false, harm: 15, pit: "mgmt", why: "Glucose, BP and lipids slow retinopathy." }
        ] },
      { type: "choose", tag: "Aspirin", q: "A man with retinopathy is on aspirin for heart disease.", sec: "glance",
        teach: "Retinopathy is not a reason to stop aspirin (ADA 12.14). Stopping: more heart attacks, no eye benefit.",
        options: [
          { t: "Continue aspirin", ok: true, why: "No eye benefit from stopping; heart protection is lost.", ref: "ADA 12.14" },
          { t: "Stop aspirin to protect the eyes", ok: false, harm: 20, pit: "mgmt", why: "More heart attacks, no eye benefit." },
          { t: "Halve the dose", ok: false, harm: 10, pit: "mgmt", why: "Halving has no basis; continue aspirin." },
          { t: "Swap to warfarin", ok: false, harm: 20, pit: "mgmt", why: "No indication and more bleeding." }
        ] },
      { type: "choose", tag: "Special", multi: true, q: "Special situations — select all.", sec: "scenarios",
        teach: "HbA1c 13% starting insulin: intensify, but arrange eye exam as glucose falls fast (early worsening). Cataract hides fundus: refer for cataract and retina. Patient says vision fine: explain silent disease, laser works best early.",
        options: [
          { t: "Starting insulin with very high HbA1c: arrange an eye exam as glucose falls", ok: true, why: "Rapid lowering can cause early worsening.", ref: "diabetic-retinopathy chapter" },
          { t: "Cataract hiding the fundus: refer for cataract and retina assessment", ok: true, why: "Retinopathy can't be graded behind a cataract.", ref: "diabetic-retinopathy chapter" },
          { t: "Explain to patients with good vision that disease is silent", ok: true, why: "Improves screening uptake.", ref: "diabetic-retinopathy chapter" },
          { t: "Delay insulin to protect the eyes", ok: false, harm: 15, pit: "mgmt", why: "Intensify but check the retina." }
        ] }
    ],
    debrief: `<ul><li>Type 2 <b>at diagnosis then yearly</b>; type 1 from 5 years; pregnancy before and in the first trimester.</li>
      <li><b>Dilate (tropicamide 1%)</b> or photograph; 6/6 vision doesn't exclude severe disease.</li>
      <li>Refer: macular oedema, ≥moderate NPDR, any PDR; same day for sudden loss.</li>
      <li>Continue aspirin; eye check when intensifying glucose; cataract → refer for both.</li></ul>`
  });

  /* ===================== 4. Dental caries ===================== */
  add({
    id: "hod-dental-caries-no-abx-for-toothache-ecc-fluoride", chapter: "dental-caries", chapterTitle: "Dental Caries (Tooth Decay)",
    title: "Antibiotics for every toothache", teaser: "Your dental audit: health assistants prescribe amoxicillin for nearly every toothache without swelling or fever, toddlers with rotten front teeth sleep with milk bottles, parents use adult-sized toothpaste blobs for 2-year-olds, and a man with a prosthetic valve was given clindamycin before an extraction.", specialty: "Dentistry / Public health / Leadership", hue: 40, level: 3, diff: 5, band: 7,
    badge: "Antibiotics Don't Fill Teeth", diagnosis: "Dental caries management and prevention failures",
    patient: "A dzongkhag dental service", setting: "District hospital and BHUs",
    vitals: { "Antibiotics for toothache": "most", "Early childhood caries": "common", "Toothpaste for toddlers": "adult-size", "Clindamycin prophylaxis": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Antibiotics don't stop decay, and resistance rises with each course." },
    objectives: [
      { t: "Treat toothache right", stages: [3, 4] },
      { t: "Children", stages: [5, 6] },
      { t: "Prophylaxis", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "Antibiotics instead of dental treatment." },
      { id: "child", t: "Bottles, toothpaste and prevention errors." }
    ],
    intro: "<p><b>A dental service</b> treating caries with antibiotics and missing prevention in toddlers.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Why antibiotics?", a: "<b>'Patients expect them'; dentist far away; no swelling or fever in most.</b>", k: "key", min: 1, why: "Antibiotics don't treat caries, only spreading infection.", sec: "glance" },
        { t: "The 2-year-olds", a: "<b>Brown, crumbling upper front teeth; milk bottle at night.</b>", k: "key", min: 1, why: "Milk in the bedtime bottle causes rampant early childhood caries.", sec: "pearls" }
      ] },
      { type: "exam", q: "BHU visit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Advice given", a: "<b>No toothpaste advice; no referral pathway to dental hygienists.</b>", k: "key", min: 1, why: "Prevention and referral are missing.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "NEML gaps", tier: 1, tat: 60, a: "<b>No fluoride varnish, high-fluoride toothpaste or chlorhexidine on the NEML.</b>", k: "key", why: "Shapes what prevention can offer.", sec: "glance" }
      ] },
      { type: "choose", tag: "Toothache", q: "Toothache without swelling or fever at a BHU?", sec: "scenarios",
        teach: "Antibiotics don't treat caries; analgesia and dental referral; antibiotic only if infected (STG infected tooth: amoxicillin 250–500 mg 8-hourly 5 days; paracetamol 250–1000 mg as needed; refer; salt rinses).",
        options: [
          { t: "Analgesia and referral to a dentist or dental hygienist — no antibiotic without spreading infection", ok: true, why: "Decay needs dental treatment; antibiotics just breed resistance.", ref: "STG; dental-caries chapter" },
          { t: "Amoxicillin for every toothache", ok: false, harm: 15, pit: "abx", why: "Decay continues and resistance rises." },
          { t: "Amoxicillin 5,000 mg 8-hourly", ok: false, harm: 25, pit: "abx", why: "Tenfold the 500 mg upper dose." },
          { t: "Nothing — come back when swollen", ok: false, harm: 10, why: "Pain relief and referral are needed now." }
        ] },
      { type: "choose", tag: "Infected", q: "When are antibiotics right?", sec: "glance",
        teach: "Infected tooth with spreading infection (swelling, fever): amoxicillin 250–500 mg 8-hourly for 5 days, paracetamol, warm salt-water rinses, cold compress, refer. Deep lesions: root canal + crown or extraction.",
        options: [
          { t: "Spreading infection (swelling or fever): amoxicillin 250–500 mg 8-hourly for 5 days plus dental treatment", ok: true, why: "Antibiotics treat spread; dental treatment removes the source.", ref: "STG" },
          { t: "Antibiotics alone cure the tooth", ok: false, harm: 15, pit: "abx", why: "Without dental treatment the source remains." },
          { t: "3 weeks of antibiotics", ok: false, harm: 10, pit: "abx", why: "5 days with source control is enough." },
          { t: "Antibiotics before any filling", ok: false, harm: 10, pit: "abx", why: "Not needed without infection." }
        ] },
      { type: "choose", tag: "ECC", q: "A 2-year-old with severe early childhood caries.", sec: "scenarios",
        teach: "Water only at bedtime, smear fluoride toothpaste, dental referral (SDF may arrest lesions).",
        options: [
          { t: "Water only in bedtime bottles, a smear of fluoride toothpaste twice daily, and dental referral", ok: true, why: "Stops the cause and arrests decay.", ref: "dental-caries chapter" },
          { t: "Antibiotics", ok: false, harm: 15, pit: "abx", why: "Antibiotics don't treat caries." },
          { t: "Juice instead of milk", ok: false, harm: 15, pit: "child", why: "Juice also causes rampant caries." },
          { t: "Baby teeth fall out — ignore", ok: false, harm: 15, pit: "child", why: "Pain, infection and damage to adult teeth follow." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention advice — select all.", sec: "glance",
        teach: "Fluoride toothpaste twice daily (smear under 3, pea-size over 3), floss, cut sugar between meals, water only in bedtime bottles, sealants, 6-monthly checks. Adult blob for toddlers causes fluorosis.",
        options: [
          { t: "Smear of toothpaste under 3 years, pea-size over 3, twice daily", ok: true, why: "Effective fluoride without fluorosis.", ref: "dental-caries chapter" },
          { t: "Cut sugar between meals", ok: true, why: "Frequent sugar drives acid attacks.", ref: "dental-caries chapter" },
          { t: "Sealants and 6-monthly checks", ok: true, why: "Protects deep fissures and catches early decay.", ref: "dental-caries chapter" },
          { t: "Adult-size toothpaste blob for toddlers", ok: false, harm: 10, pit: "child", why: "Swallowing causes fluorosis." }
        ] },
      { type: "choose", tag: "Valve", q: "Prosthetic valve patient needs an extraction.", sec: "scenarios",
        teach: "Single-dose amoxicillin 30–60 min before; not clindamycin (no longer recommended); alternatives cefalexin, azithromycin, doxycycline.",
        options: [
          { t: "Single-dose amoxicillin 30–60 minutes before — not clindamycin", ok: true, why: "Clindamycin is no longer recommended for prophylaxis.", ref: "AHA; dental-caries chapter" },
          { t: "Clindamycin", ok: false, harm: 15, why: "Clindamycin is no longer recommended." },
          { t: "Amoxicillin for 7 days after", ok: false, harm: 10, why: "A single pre-procedure dose is the standard." },
          { t: "No prophylaxis", ok: false, harm: 15, why: "Prosthetic valves need prophylaxis." }
        ] }
    ],
    debrief: `<ul><li>Toothache without spread: <b>analgesia + dental referral — no antibiotic</b>.</li>
      <li>Spreading infection: amoxicillin 250–500 mg 8-hourly × 5 days + source control.</li>
      <li>Toddlers: <b>water only in bedtime bottles</b>; smear (<3) / pea-size (≥3) fluoride toothpaste twice daily.</li>
      <li>Valve prophylaxis: single-dose amoxicillin, not clindamycin.</li></ul>`
  });

  /* ===================== 5. Otitis media ===================== */
  add({
    id: "hod-otitis-child-bulging-drum-watchful-amox-dose-csom", chapter: "otitis-child", chapterTitle: "Otitis Media and Otitis Externa — Children",
    title: "Red drum, crying child", teaser: "Your paediatric ENT audit: antibiotics for 90% of 'ear infections' diagnosed from a red drum in crying children, amoxicillin at 15 mg/kg three times daily, oil and herbal drops in discharging ears, no hearing tests for children with months of discharge, and a child with swelling behind the ear sent home on oral antibiotics.", specialty: "Paediatrics / ENT / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Look for the Bulge", diagnosis: "Childhood otitis media management failures",
    patient: "A paediatric ENT service", setting: "District hospital",
    vitals: { "Antibiotics for AOM": "90%", "Amoxicillin dose": "15 mg/kg TDS", "Oil drops in discharge": "common", "Hearing tests for CSOM": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Over-treatment breeds resistance; untreated CSOM costs children their schooling." },
    objectives: [
      { t: "Diagnose and decide", stages: [3, 4] },
      { t: "Dose and discharge care", stages: [5, 6] },
      { t: "Complications", stages: [7] }
    ],
    pitfalls: [
      { id: "red", t: "Diagnosing from a red drum or over-prescribing." },
      { id: "care", t: "Low dose, harmful drops or missed complications." }
    ],
    intro: "<p><b>An otitis service</b> treating red drums, under-dosing amoxicillin and missing hearing loss.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "How is AOM diagnosed?", a: "<b>Red drum in a crying child; bulging rarely looked for.</b>", k: "key", min: 1, why: "A red drum alone in a crying child is not enough.", sec: "glance" },
        { t: "The child with swelling behind the ear", a: "<b>Ear pushed out; sent home on oral amoxicillin.</b>", k: "key", min: 1, why: "Mastoiditis needs IV ceftriaxone and referral.", sec: "glance" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Discharging ears", a: "<b>Families using mustard oil and herbal drops; no dry-mopping taught.</b>", k: "key", min: 1, why: "Oil or herbal drops in a discharging ear cause infection and damage.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Children with discharge over 2 weeks", tier: 1, tat: 60, a: "<b>Many; none had audiometry; several struggling at school.</b>", k: "key", why: "CSOM causes hearing loss and school failure.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnose", q: "How is acute otitis media diagnosed?", sec: "glance",
        teach: "Acute ear pain or fever plus a bulging drum (or new discharge). A red drum alone in a crying child is not enough. Wax hides the drum: clear carefully or treat on clinical picture if very unwell.",
        options: [
          { t: "Acute pain or fever plus a bulging drum or new discharge", ok: true, why: "Bulging, not redness, defines AOM.", ref: "otitis-child chapter" },
          { t: "A red drum in a crying child", ok: false, harm: 15, pit: "red", why: "Crying reddens the drum; over-treatment follows." },
          { t: "Ear pulling alone", ok: false, harm: 10, pit: "red", why: "Ear pulling alone is not specific." },
          { t: "Treat without seeing the drum routinely", ok: false, harm: 10, pit: "red", why: "Diagnosis needs the drum." }
        ] },
      { type: "choose", tag: "Who", q: "Who needs antibiotics?", sec: "glance",
        teach: "Pain relief for all (paracetamol 15 mg/kg or ibuprofen 10 mg/kg). Antibiotic: under 6 months, discharge, severe, or under 2 with both ears. Mild, one ear (or ≥2 years): watchful waiting 48–72 h with back-up prescription. Family 2 days' walk away: give antibiotic.",
        options: [
          { t: "Pain relief for all; antibiotics for under 6 months, discharge, severe illness or under-2s with both ears; watchful waiting with a back-up script for mild cases — unless follow-up is impossible", ok: true, why: "Most settle in 2–3 days; antibiotics help most in these groups.", ref: "NICE; otitis-child chapter" },
          { t: "Antibiotics for every ear infection", ok: false, harm: 15, pit: "red", why: "Over-treatment and resistance." },
          { t: "No pain relief", ok: false, harm: 10, why: "Pain relief is for everyone." },
          { t: "Watchful waiting for a family 2 days' walk away", ok: false, harm: 10, why: "Follow-up isn't possible — give the antibiotic." }
        ] },
      { type: "choose", tag: "Dose", q: "A 12 kg child needs amoxicillin. Dose?", sec: "pearls",
        teach: "Amoxicillin 40–45 mg/kg twice daily (80–90 mg/kg/day) — 12 kg = 480–540 mg BD. Low dose lets resistant pneumococci survive. STG §14.3: 15 mg/kg TDS — lower; flag the difference.",
        options: [
          { t: "480–540 mg twice daily (40–45 mg/kg), flagging that the STG's 15 mg/kg TDS is lower", ok: true, why: "High-dose amoxicillin overcomes resistant pneumococci.", ref: "otitis-child chapter" },
          { t: "180 mg three times daily (15 mg/kg)", ok: false, harm: 10, pit: "care", why: "Low dose lets resistant pneumococci survive." },
          { t: "4,800 mg twice daily", ok: false, harm: 25, pit: "care", why: "That is tenfold the 480 mg dose." },
          { t: "Silently change the department dose without informing the programme", ok: false, harm: 10, why: "Inconsistencies are flagged, not fixed silently." }
        ] },
      { type: "choose", tag: "Discharge", multi: true, q: "Discharging ears — select all.", sec: "glance",
        teach: "Dry-mop 3 times a day; keep water out; nothing in a perforated ear; over 2 weeks = CSOM — hearing test, ENT, front seat at school. No oil or herbal drops.",
        options: [
          { t: "Dry-mop with a cotton wick 3 times a day and keep water out", ok: true, why: "Dry mopping clears pus safely.", ref: "STG §14.3" },
          { t: "Discharge over 2 weeks: audiometry, ENT and a front seat at school", ok: true, why: "Hearing loss limits learning.", ref: "otitis-child chapter" },
          { t: "No oil or herbal drops", ok: true, why: "They cause infection and damage.", ref: "otitis-child chapter" },
          { t: "Mustard oil drops", ok: false, harm: 15, pit: "care", why: "Oil drops cause infection and damage." }
        ] },
      { type: "choose", tag: "Mastoid", q: "Swelling behind the ear with the ear pushed out.", sec: "glance",
        teach: "Mastoiditis: IV ceftriaxone, refer. STG: refer mastoiditis and intracranial complications. PCV in Bhutan's schedule reduces severe disease.",
        options: [
          { t: "IV ceftriaxone and urgent referral", ok: true, why: "Mastoiditis can spread inside the skull.", ref: "STG §14.3; otitis-child chapter" },
          { t: "Oral amoxicillin at home", ok: false, harm: 25, pit: "care", why: "This was the error in the audit." },
          { t: "Ear drops", ok: false, harm: 20, pit: "care", why: "Inadequate for mastoiditis." },
          { t: "Review in a week", ok: false, harm: 20, pit: "care", why: "Risk of intracranial spread." }
        ] }
    ],
    debrief: `<ul><li>AOM = pain/fever + <b>bulging drum</b> or new discharge — not a red drum in a crying child.</li>
      <li>Pain relief for all; antibiotics for <6 months, discharge, severe, <2 with both ears; otherwise watchful waiting (unless follow-up impossible).</li>
      <li>Amoxicillin <b>40–45 mg/kg BD</b> (12 kg = 480–540 mg) — STG 15 mg/kg TDS flagged.</li>
      <li>Dry-mop, no oil; >2 weeks → audiometry. Mastoiditis → IV ceftriaxone, refer.</li></ul>`
  });
})();
