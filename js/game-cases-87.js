/* Clinical Quest cases, set 87 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   corneal ulcer, retinal detachment, dacryocystitis, anterior uveitis, post-cataract endophthalmitis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Corneal ulcer ===================== */
  add({
    id: "keratitis-paddy-leaf", chapter: "keratitis", chapterTitle: "Keratitis and Corneal Ulcer",
    title: "A rice leaf in the eye", teaser: "A 40-year-old farmer was scratched by a rice leaf a week ago. Now the eye is red, painful and light-sensitive, with a white spot on the cornea. No patch, no steroid — drops and referral today.", specialty: "Ophthalmology", hue: 195, level: 3, diff: 3, band: 3,
    badge: "Never Patch an Ulcer", diagnosis: "Corneal ulcer after plant injury (suspected fungal)",
    patient: "Man, 40, farmer", setting: "District hospital OPD, Sarpang",
    vitals: { VA: "6/36 right", HR: "80", BP: "126/80", T: "36.8 °C" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise a corneal ulcer", stages: [3] },
      { t: "Start the right drops without harm", stages: [4] },
      { t: "Refer and recognise HSV", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "steroid", t: "Steroid drops for a red eye." },
      { id: "patch", t: "Patching an ulcer." }
    ],
    intro: "<p>A 40-year-old farmer was <b>scratched in the right eye by a rice leaf</b> a week ago. Now the eye is <b>red, painful, watering and light-sensitive</b>. A shop gave him 'eye drops'.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Injury", a: "<b>Rice-leaf scratch a week ago.</b>", k: "key", why: "Injury with plant matter suggests fungal keratitis.", sec: "presentation" },
        { t: "Drops used", a: "<b>Shop drops — label shows a steroid.</b>", k: "key", why: "Steroid drops worsen infective ulcers.", sec: "manage" },
        { t: "Contact lenses", a: "None.", k: "ok", why: "Lenses are the main bacterial risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Cornea with torch", a: "<b>White spot with feathery edges and small satellite spots; circumcorneal redness.</b>", k: "key", why: "A white corneal spot is an ulcer; satellite lesions suggest fungus.", sec: "presentation" },
        { t: "Anterior chamber", a: "Small hypopyon.", k: "ok", why: "Hypopyon means severe disease.", sec: "presentation" },
        { t: "Visual acuity", a: "6/36.", k: "ok", why: "Record vision every time.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Fluorescein", tier: 1, tat: 5, a: "<b>Stains the ulcer.</b>", k: "key", why: "Fluorescein shows the epithelial defect.", sec: "presentation" },
        { t: "Corneal scraping", tier: 3, tat: 1440, a: "For the eye unit.", k: "low", why: "Done by the specialist.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "What is it?", sec: "presentation",
        teach: "Red, painful, light-sensitive eye + a white spot that stains with fluorescein = corneal ulcer. Plant-matter injury with satellite lesions suggests fungal keratitis.",
        options: [
          { t: "Corneal ulcer, probably fungal after plant injury", ok: true, why: "White staining spot with satellite lesions after a rice-leaf injury.", ref: "Merck; Bhutan STG §15.4" },
          { t: "Conjunctivitis", ok: false, harm: 25, why: "Conjunctivitis has discharge and no corneal spot." },
          { t: "Simple abrasion — will heal", ok: false, harm: 25, why: "A white infiltrate with hypopyon is infection." },
          { t: "Allergic eye — more steroid drops", ok: false, harm: 40, pit: "steroid", why: "Steroid drops make an infected ulcer worse." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment now?", sec: "manage", heal: 15,
        teach: "Stop the steroid drops; no patch. Bhutan STG §15.4: antibiotic drops every 1–2 hours plus chloramphenicol ointment at bedtime, and refer. Fungal: natamycin is first choice (NEML) at the eye unit. Cycloplegic for pain.",
        options: [
          { t: "Stop steroid drops; antibiotic drops 1–2-hourly + chloramphenicol ointment at night; no patch; refer today", ok: true, why: "The STG plan, and the eye unit can start natamycin.", ref: "Bhutan STG §15.4; Merck" },
          { t: "Pad and bandage the eye", ok: false, harm: 30, pit: "patch", why: "Patching an ulcer lets organisms multiply." },
          { t: "Continue the steroid drops", ok: false, harm: 40, pit: "steroid", why: "Steroids worsen infection and can cause perforation." },
          { t: "Oral antibiotics only", ok: false, harm: 25, why: "Corneal ulcers need intensive topical drops." }
        ] },
      { type: "choose", tag: "Refer", q: "Why must he go today?", sec: "patho",
        teach: "Untreated ulcers progress to perforation and endophthalmitis. Significant ulcers need fortified drops hourly round the clock at the eye unit.",
        options: [
          { t: "Risk of perforation and endophthalmitis; needs eye-unit care", ok: true, why: "A deep ulcer can perforate within days.", ref: "Merck" },
          { t: "He can wait for next month's eye camp", ok: false, harm: 35, why: "Delay risks losing the eye." },
          { t: "Only if it gets more painful", ok: false, harm: 25, why: "Hypopyon already means severe disease." },
          { t: "Referral is optional", ok: false, harm: 25, why: "The Bhutan STG says start drops and refer every ulcer." }
        ] },
      { type: "choose", tag: "HSV", scene: "<p>Another patient has a red, watery eye with a <b>branching dendrite</b> on fluorescein.</p>", q: "Plan?", sec: "manage",
        teach: "A branching dendrite = herpes simplex keratitis. Antiviral (acyclovir 3% ointment on NEML); never steroid drops in HSV; refer.",
        options: [
          { t: "HSV keratitis — acyclovir 3% eye ointment, no steroid, refer", ok: true, why: "Antivirals treat it; steroids make it worse.", ref: "Merck; EyeWiki" },
          { t: "Steroid drops for the inflammation", ok: false, harm: 40, pit: "steroid", why: "Steroid drops in HSV can be disastrous." },
          { t: "Chloramphenicol only", ok: false, harm: 20, why: "It's viral; an antiviral is needed." },
          { t: "Patch and review in a week", ok: false, harm: 25, pit: "patch", why: "Never patch a corneal lesion; refer it instead." }
        ] }
    ],
    debrief: `<ul><li><b>Red, painful, photophobic eye + white staining spot</b> = ulcer.</li>
      <li><b>No patch, no steroid drops.</b></li>
      <li><b>STG:</b> drops 1–2-hourly + chloramphenicol ointment at night; refer today.</li>
      <li>Plant injury → fungal (natamycin). Dendrite → HSV (acyclovir).</li></ul>`
  });

  /* ===================== 2. Retinal detachment ===================== */
  add({
    id: "retinal-detachment-curtain", chapter: "retinal-detachment", chapterTitle: "Retinal Detachment",
    title: "A curtain coming down", teaser: "A short-sighted 55-year-old teacher has had new floaters and flashes for two days, and now a grey curtain over the top of her vision. It doesn't hurt — so she nearly didn't come.", specialty: "Ophthalmology", hue: 220, level: 3, diff: 2, band: 3,
    badge: "Painless Is Not Harmless", diagnosis: "Rhegmatogenous retinal detachment, macula on",
    patient: "Woman, 55, myopic", setting: "District hospital OPD, Mongar",
    vitals: { VA: "6/9 left", HR: "76", BP: "128/80", T: "36.6 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise detachment symptoms", stages: [3] },
      { t: "Refer the same day", stages: [4] },
      { t: "Explain treatment and aftercare", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting because it is painless." }
    ],
    intro: "<p>A 55-year-old <b>short-sighted teacher</b> has <b>new floaters and flashes</b> in her left eye for 2 days. Since this morning a <b>grey curtain</b> covers the top of her vision. No pain.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Floaters, flashes, curtain", a: "<b>Sudden shower of floaters, flashes, then a curtain from above.</b>", k: "key", why: "New floaters + flashes + a curtain = detachment until a dilated exam says otherwise.", sec: "presentation" },
        { t: "Risk factors", a: "<b>High myopia; cataract surgery in this eye last year.</b>", k: "key", why: "Myopia and past cataract surgery raise the risk.", sec: "glance" },
        { t: "Pain, both eyes, zig-zags", a: "No pain; one eye; no zig-zags.", k: "ok", why: "Migraine aura is zig-zag, both eyes and resolves.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Acuity", a: "<b>6/9 — central vision still good.</b>", k: "key", why: "Macula still attached — urgent to save it.", sec: "presentation" },
        { t: "Confrontation fields", a: "<b>Upper field missing.</b>", k: "key", why: "A field defect matches the curtain.", sec: "presentation" },
        { t: "Direct ophthalmoscopy", a: "Hard to see; red reflex dull inferiorly.", k: "ok", why: "A normal direct ophthalmoscope view does not exclude detachment.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ocular ultrasound", tier: 3, tat: 240, a: "<b>Arranged at the eye unit if the retina cannot be seen.</b>", k: "key", why: "Ultrasound when the retina can't be seen.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Most likely?", sec: "presentation",
        teach: "New floaters + flashes + a shadow or curtain = retinal detachment until a dilated retina exam says otherwise. It is painless, so people wait.",
        options: [
          { t: "Retinal detachment (rhegmatogenous) with macula still on", ok: true, why: "Classic symptoms in a myopic woman after cataract surgery.", ref: "Merck; NHS" },
          { t: "Floaters of ageing — reassure", ok: false, harm: 35, pit: "wait", why: "A curtain is never benign." },
          { t: "Migraine aura", ok: false, harm: 25, why: "One eye, a curtain, no resolution — not migraine." },
          { t: "Cataract", ok: false, harm: 20, why: "Cataract is gradual and doesn't cause a curtain." }
        ] },
      { type: "choose", tag: "Act", q: "What now?", sec: "manage", heal: 15,
        teach: "Same-day ophthalmologist; immediate repair if acute rhegmatogenous and central vision threatened. Retinal surgery is at the national referral hospital — send the same day.",
        options: [
          { t: "Same-day referral to the national referral hospital eye unit", ok: true, why: "Repair before the macula detaches saves central vision.", ref: "Merck; Bhutan note" },
          { t: "Review in 2 weeks", ok: false, harm: 40, pit: "wait", why: "The macula may detach and central vision be lost." },
          { t: "Eye drops and rest", ok: false, harm: 30, why: "No medicine reattaches a retina; surgery does." },
          { t: "Wait for the eye camp", ok: false, harm: 35, pit: "wait", why: "Same-day eye-unit care is needed to save the macula." }
        ] },
      { type: "choose", tag: "Treatment", q: "She asks what the surgeons will do.", sec: "manage",
        teach: "Tear without detachment: laser or cryopexy. Rhegmatogenous detachment: scleral buckle, pneumatic retinopexy (gas bubble) or vitrectomy; nearly all can be reattached.",
        options: [
          { t: "Buckle, gas bubble or vitrectomy — nearly all can be reattached", ok: true, why: "Gives an accurate, hopeful answer.", ref: "Merck" },
          { t: "Tablets will fix it", ok: false, harm: 15, why: "Surgery is the treatment." },
          { t: "Nothing can be done", ok: false, harm: 15, why: "Most detachments can be repaired." },
          { t: "Glasses", ok: false, harm: 15, why: "Glasses don't reattach a retina." }
        ] },
      { type: "choose", tag: "After", q: "After a gas bubble, what advice?", sec: "manage",
        teach: "Head positioning up to 7 days; blurred, sore, red eye for 2–6 weeks; no driving; no flying with gas in the eye (NHS).",
        options: [
          { t: "Head positioning up to 7 days; no driving; no flying while gas is in the eye", ok: true, why: "NHS advises no flying while gas is in the eye.", ref: "NHS" },
          { t: "Fly home to Mongar tomorrow", ok: false, harm: 30, why: "No flying with gas in the eye." },
          { t: "No restrictions", ok: false, harm: 20, why: "Positioning and travel limits matter." },
          { t: "Drive after 1 day", ok: false, harm: 15, why: "No driving until cleared." }
        ] }
    ],
    debrief: `<ul><li><b>Floaters + flashes + curtain</b> = detachment until dilated exam.</li>
      <li><b>Painless</b> — don't wait.</li>
      <li><b>Same-day</b> eye unit; repair before the macula goes.</li>
      <li>No flying with gas in the eye.</li></ul>`
  });

  /* ===================== 3. Dacryocystitis ===================== */
  add({
    id: "dacryocystitis-baby-and-gran", chapter: "dacryocystitis", chapterTitle: "Dacryocystitis and Blocked Tear Duct",
    title: "Sticky eye, swollen corner", teaser: "A 6-week-old has had a watery, sticky eye since 4 weeks. Her grandmother, 64, has a painful red lump at the inner corner of her own eye. Same tear duct, two different problems.", specialty: "Ophthalmology", hue: 160, level: 3, diff: 2, band: 3,
    badge: "Massage the Sac", diagnosis: "Congenital nasolacrimal duct obstruction; acute dacryocystitis",
    patient: "Girl, 6 weeks; woman, 64", setting: "District hospital OPD, Trashigang",
    vitals: { T: "37.4 °C (grandmother)", HR: "88", BP: "134/80", RR: "16" }, start: 60, target: 145,
    objectives: [
      { t: "Manage congenital tear-duct blockage", stages: [3] },
      { t: "Treat acute dacryocystitis", stages: [4] },
      { t: "Spot dangerous look-alikes", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "probe-acute", t: "Probing during acute infection." },
      { id: "miss-orbital", t: "Missing orbital cellulitis." }
    ],
    intro: "<p>A <b>6-week-old girl</b> has had a <b>watery, sticky right eye since 4 weeks</b>; the eye itself is white. Her <b>grandmother</b> has a <b>red, tender swelling below the inner corner</b> of her left eye.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Baby: onset and light sensitivity", a: "<b>Watery and sticky from 4 weeks; no light sensitivity.</b>", k: "key", why: "Watering with photophobia and a large hazy cornea suggests congenital glaucoma.", sec: "ddx" },
        { t: "Grandmother: symptoms", a: "<b>Painful swelling 2 days; watery eye for years.</b>", k: "key", why: "Chronic watering then acute sac infection.", sec: "presentation" },
        { t: "Grandmother: vision, eye movement pain", a: "Normal.", k: "ok", why: "Pain on eye movement or reduced vision suggest orbital cellulitis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Baby: eye and cornea", a: "<b>White eye, clear normal-sized cornea; mucus on pressing the sac.</b>", k: "key", why: "Fits congenital NLDO.", sec: "presentation" },
        { t: "Grandmother: inner canthus", a: "<b>Red, tender swelling over the sac; lids otherwise normal.</b>", k: "key", why: "Acute dacryocystitis, not whole-lid cellulitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swab of pus", tier: 2, tat: 2880, a: "Sent.", k: "ok", why: "Culture guides severe cases.", sec: "manage" },
        { t: "Grandmother temperature", tier: 1, tat: 2, a: "<b>37.4 °C.</b>", k: "key", why: "Fever with spreading swelling suggests orbital involvement.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Baby", q: "Plan for the baby?", sec: "manage",
        teach: "Congenital NLDO affects ~6% of newborns; up to 90% clear by age 1. Lacrimal sac massage 4–5 times daily; probing after 1 year if it persists (succeeds in 70%).",
        options: [
          { t: "Teach sac massage 4–5 times daily; most clear by 1 year; probe after 1 year if not", ok: true, why: "Massage and time cure most cases.", ref: "Merck; EyeWiki" },
          { t: "Probe the duct now", ok: false, harm: 20, why: "Probing is reserved for blockage persisting after 1 year." },
          { t: "Antibiotic drops for months", ok: false, harm: 15, why: "Massage is the treatment; the eye is white." },
          { t: "Refer for surgery now", ok: false, harm: 15, why: "Up to 90% clear on their own by age 1." }
        ] },
      { type: "choose", tag: "Granny", q: "Plan for the grandmother?", sec: "manage", heal: 15,
        teach: "Acute dacryocystitis, mild: warm compresses + oral cloxacillin or cefalexin (NEML). No probing during acute infection; abscess may need drainage. Chronic: dacryocystorhinostomy once settled.",
        options: [
          { t: "Warm compresses + oral cloxacillin; no probing now; DCR referral once settled", ok: true, why: "Treats the infection and plans the definitive fix.", ref: "Merck; EyeWiki" },
          { t: "Probe and syringe the duct today", ok: false, harm: 30, pit: "probe-acute", why: "No probing during acute infection." },
          { t: "Steroid eye drops", ok: false, harm: 20, why: "This is a bacterial sac infection." },
          { t: "Nothing — it will burst", ok: false, harm: 25, why: "Untreated infection can spread to the orbit." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p>Two days later the grandmother's <b>whole lid is swollen</b>, she has <b>fever 38.9 °C</b> and pain on moving the eye.</p>", q: "Now?", sec: "manage",
        teach: "Severe disease, orbital cellulitis, or a neonate: IV antibiotics, culture-guided; consider MRSA if no response; abscess may need drainage.",
        options: [
          { t: "Orbital cellulitis — admit, IV antibiotics, urgent eye review", ok: true, why: "Spread to the orbit threatens sight and brain.", ref: "Merck; EyeWiki" },
          { t: "Continue oral cloxacillin at home", ok: false, harm: 35, pit: "miss-orbital", why: "Orbital spread needs IV treatment." },
          { t: "Warm compress only", ok: false, harm: 35, pit: "miss-orbital", why: "Not enough for orbital cellulitis." },
          { t: "Review in a week", ok: false, harm: 35, pit: "miss-orbital", why: "Orbital cellulitis is an emergency." }
        ] },
      { type: "choose", tag: "Look-alike", scene: "<p>Another baby has <b>watering, light sensitivity and a large hazy cornea</b>.</p>", q: "What is it?", sec: "ddx",
        teach: "Watering + light sensitivity + large hazy cornea = congenital glaucoma — urgent. Not a blocked duct.",
        options: [
          { t: "Congenital glaucoma — urgent eye referral", ok: true, why: "Watering with photophobia and a big hazy cornea is glaucoma.", ref: "Dacryocystitis chapter: differential" },
          { t: "Blocked duct — massage", ok: false, harm: 35, why: "Missing glaucoma risks blindness." },
          { t: "Conjunctivitis drops", ok: false, harm: 25, why: "This is raised eye pressure." },
          { t: "Wait until 1 year", ok: false, harm: 35, why: "Congenital glaucoma is urgent." }
        ] }
    ],
    debrief: `<ul><li><b>Congenital NLDO:</b> massage 4–5 times daily; probe after 1 year.</li>
      <li><b>Acute dacryocystitis:</b> warm compresses + cloxacillin/cefalexin; no probing.</li>
      <li><b>Whole-lid swelling, fever, painful movement</b> → IV, orbital cellulitis.</li>
      <li><b>Watering + photophobia + big hazy cornea</b> = congenital glaucoma.</li></ul>`
  });

  /* ===================== 4. Anterior uveitis ===================== */
  add({
    id: "uveitis-stiff-back-red-eye", chapter: "uveitis", chapterTitle: "Uveitis (Iritis)",
    title: "Stiff back, red eye", teaser: "A 29-year-old with years of morning back stiffness has a painful, light-sensitive red eye. The redness rings the cornea and the pupil is small. Not conjunctivitis — and no steroid drops without a slit lamp.", specialty: "Ophthalmology", hue: 240, level: 3, diff: 3, band: 3,
    badge: "Ring Around the Cornea", diagnosis: "HLA-B27-associated acute anterior uveitis",
    patient: "Man, 29", setting: "District hospital OPD, Paro",
    vitals: { VA: "6/18 left", HR: "78", BP: "122/76", T: "36.8 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise anterior uveitis", stages: [3] },
      { t: "Refer the same day without harmful drops", stages: [4] },
      { t: "Find the cause and tell it from glaucoma", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "steroid-blind", t: "Steroid drops without slit lamp." },
      { id: "conjunctivitis", t: "Calling it conjunctivitis." }
    ],
    intro: "<p>A 29-year-old man has a <b>painful red left eye for 2 days</b>, cannot bear light, and vision is blurred. He has had <b>low back stiffness for years</b>, worse in the morning.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain, light, vision", a: "<b>Aching pain, photophobia, blurred vision.</b>", k: "key", why: "Pain, photophobia and blurred vision point to uveitis, not conjunctivitis.", sec: "presentation" },
        { t: "Discharge", a: "None.", k: "ok", why: "Conjunctivitis has discharge.", sec: "ddx" },
        { t: "Back, bowel, skin", a: "<b>Morning back stiffness for years.</b>", k: "key", why: "HLA-B27 / spondyloarthritis is a common cause.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Redness pattern", a: "<b>Ciliary flush around the cornea; lid lining spared.</b>", k: "key", why: "Redness concentrated around the cornea is typical of uveitis.", sec: "presentation" },
        { t: "Pupil", a: "<b>Small, irregular.</b>", k: "key", why: "The iris sticks to the lens (synechiae).", sec: "presentation" },
        { t: "Pen-torch test", a: "Light in the other eye causes pain in the left.", k: "ok", why: "Consensual photophobia suggests true intraocular inflammation.", sec: "glance" },
        { t: "Eye pressure by palpation", a: "Not hard.", k: "ok", why: "Angle-closure glaucoma gives a hard eye and mid-dilated pupil.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Fluorescein", tier: 1, tat: 5, a: "No staining.", k: "ok", why: "Excludes a corneal ulcer.", sec: "ddx" },
        { t: "Slit lamp", tier: 3, tat: 240, a: "<b>At the eye unit.</b>", k: "key", why: "Needed before any steroid drops.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "presentation",
        teach: "Anterior uveitis: pain, photophobia, redness around the cornea (ciliary flush), blurred vision, small or irregular pupil, usually one eye. Commonly HLA-B27-associated.",
        options: [
          { t: "Anterior uveitis, likely HLA-B27-associated", ok: true, why: "Ciliary flush, small pupil, photophobia and back stiffness.", ref: "Uveitis chapter [1][2]" },
          { t: "Conjunctivitis — chloramphenicol", ok: false, harm: 25, pit: "conjunctivitis", why: "No discharge; pain, photophobia and a small pupil are uveitis." },
          { t: "Acute angle-closure glaucoma", ok: false, harm: 15, why: "Glaucoma has a mid-dilated pupil and a hard eye." },
          { t: "Eye strain — rest", ok: false, harm: 25, why: "Uveitis threatens sight through cataract and glaucoma." }
        ] },
      { type: "choose", tag: "Act", q: "What do you do?", sec: "manage", heal: 15,
        teach: "District level: recognise and refer the same day; do not start topical steroid without slit lamp; treat pain. Bhutan STG: all painful red eyes or vision loss are referred immediately. The eye unit gives prednisolone acetate 1% + a cycloplegic.",
        options: [
          { t: "Same-day eye referral; analgesia; no steroid drops before slit lamp", ok: true, why: "Safe and fast specialist care.", ref: "Bhutan STG; uveitis chapter" },
          { t: "Start prednisolone drops hourly yourself", ok: false, harm: 30, pit: "steroid-blind", why: "Without slit lamp you may be treating herpes or infection." },
          { t: "Antibiotic drops and review in 2 weeks", ok: false, harm: 30, pit: "conjunctivitis", why: "Delay risks synechiae, cataract and glaucoma." },
          { t: "Dilate with tropicamide and send home", ok: false, harm: 15, why: "He needs specialist care today." }
        ] },
      { type: "choose", tag: "Cause", q: "The eye unit asks what else to check before systemic steroids.", sec: "manage",
        teach: "Look for TB, syphilis, HIV and toxoplasmosis before systemic steroids (Bhutan note). Treat infectious causes before or with steroids. Ask about back, bowel and skin disease.",
        options: [
          { t: "TB, syphilis, HIV, toxoplasmosis; back/bowel/skin history", ok: true, why: "Infectious causes worsen with steroids alone.", ref: "Bhutan note; uveitis chapter" },
          { t: "Nothing — start steroids", ok: false, harm: 25, why: "Infections must be excluded first." },
          { t: "Only a full blood count", ok: false, harm: 15, why: "Infections need specific tests." },
          { t: "Brain CT", ok: false, harm: 10, why: "Brain imaging is not part of the routine uveitis work-up." }
        ] },
      { type: "choose", tag: "Glaucoma?", scene: "<p>Another patient: painful red eye, <b>vomiting, hazy cornea, mid-dilated pupil, rock-hard eye</b>.</p>", q: "What is it?", sec: "ddx",
        teach: "Acute angle-closure glaucoma: very high pressure, hazy cornea, mid-dilated pupil, shallow anterior chamber, vomiting.",
        options: [
          { t: "Acute angle-closure glaucoma — emergency pressure-lowering and referral", ok: true, why: "These signs separate glaucoma from uveitis.", ref: "Uveitis chapter: differential" },
          { t: "Uveitis — same plan", ok: false, harm: 25, why: "A hard eye with mid-dilated pupil is glaucoma." },
          { t: "Gastroenteritis — antiemetic", ok: false, harm: 30, why: "Vomiting comes from the high eye pressure." },
          { t: "Dilate the pupil", ok: false, harm: 30, why: "This is angle closure; it needs emergency pressure lowering, not dilation." }
        ] }
    ],
    debrief: `<ul><li><b>Pain, photophobia, ciliary flush, small pupil</b> = anterior uveitis.</li>
      <li><b>Same-day referral;</b> no steroid drops without slit lamp.</li>
      <li><b>Before systemic steroids:</b> TB, syphilis, HIV, toxoplasma.</li>
      <li><b>Hard eye, hazy cornea, mid-dilated pupil, vomiting</b> = angle closure.</li></ul>`
  });

  /* ===================== 5. Endophthalmitis ===================== */
  add({
    id: "endophthalmitis-camp-day4", chapter: "endophthalmitis", chapterTitle: "Endophthalmitis",
    title: "Day 4 after the eye camp", teaser: "A 70-year-old had cataract surgery at an eye camp four days ago. Today the eye is painful and red, vision is falling, and there is a level of pus behind the cornea. Back to the surgeon today.", specialty: "Ophthalmology", hue: 205, level: 3, diff: 3, band: 3,
    badge: "Back to the Surgeon Today", diagnosis: "Acute post-cataract endophthalmitis",
    patient: "Woman, 70", setting: "District hospital emergency, Zhemgang",
    vitals: { VA: "Hand movements", HR: "88", BP: "140/84", T: "37.2 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise post-operative endophthalmitis", stages: [3] },
      { t: "Get intravitreal treatment the same day", stages: [4] },
      { t: "Prevent and recognise trauma-related cases", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "normal-inflam", t: "Calling it normal post-op inflammation." },
      { id: "dose-error", t: "Intravitreal dose errors." }
    ],
    intro: "<p>A 70-year-old had <b>cataract surgery at an eye camp 4 days ago</b>. Since yesterday the eye is <b>painful, red</b>, and vision has fallen to <b>hand movements</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Timing", a: "<b>Surgery 4 days ago; worse each day since yesterday.</b>", k: "key", why: "Usually 3–5 days after cataract surgery; normal inflammation improves daily.", sec: "glance" },
        { t: "Pain", a: "<b>Severe aching.</b>", k: "key", why: "Pain in 74%, but over a quarter are painless.", sec: "presentation" },
        { t: "Fever, other infections", a: "None.", k: "ok", why: "Endogenous cases come from blood spread.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Anterior chamber", a: "<b>Hypopyon (pus level).</b>", k: "key", why: "Hypopyon in 85%.", sec: "presentation" },
        { t: "Red reflex", a: "<b>Absent.</b>", k: "key", why: "Loss of red reflex from vitreous pus.", sec: "presentation" },
        { t: "Wound", a: "Lids swollen; wound intact.", k: "ok", why: "Check for wound leak.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Visual acuity", tier: 1, tat: 2, a: "<b>Hand movements.</b>", k: "key", why: "Vision decides tap versus vitrectomy.", sec: "manage" },
        { t: "Vitreous tap", tier: 3, tat: 120, a: "By the ophthalmologist.", k: "low", why: "Done with intravitreal injection.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "ddx",
        teach: "A painful, red, blurred eye a few days after cataract surgery is endophthalmitis until proven otherwise. Ordinary post-op inflammation improves each day — if not, treat as infection. 94% gram-positive, mostly skin staphylococci.",
        options: [
          { t: "Post-operative endophthalmitis", ok: true, why: "Worsening pain, hypopyon and lost red reflex on day 4.", ref: "EyeWiki; Merck" },
          { t: "Normal post-op inflammation — more drops", ok: false, harm: 40, pit: "normal-inflam", why: "Normal inflammation improves daily." },
          { t: "Conjunctivitis", ok: false, harm: 30, why: "Hypopyon and lost red reflex are inside the eye." },
          { t: "Glaucoma from steroids", ok: false, harm: 20, why: "Hypopyon means infection." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Same-day ophthalmologist: vitreous tap and intravitreal vancomycin 1 mg/0.1 mL + ceftazidime 2.25 mg/0.1 mL. Vitrectomy if light perception only (EyeWiki); consider if count fingers or worse (Merck).",
        options: [
          { t: "Same-day eye surgeon: tap + intravitreal vancomycin 1 mg + ceftazidime 2.25 mg; consider vitrectomy", ok: true, why: "Intravitreal antibiotics within hours give the best chance.", ref: "EyeWiki; Merck" },
          { t: "Intravitreal vancomycin 10 mg", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: the dose is 1 mg in 0.1 mL." },
          { t: "Oral antibiotics and review in a week", ok: false, harm: 35, why: "Retinal damage occurs within hours to days." },
          { t: "Topical antibiotics only", ok: false, harm: 30, why: "Drops don't reach the vitreous." }
        ] },
      { type: "choose", tag: "Prevent", q: "What should the eye camp tell every patient?", sec: "glance",
        teach: "Give every patient clear instructions to return at once with pain, redness or falling vision.",
        options: [
          { t: "Return at once for pain, redness or falling vision", ok: true, why: "Early return saves sight.", ref: "Bhutan note" },
          { t: "Pain is normal for a month", ok: false, harm: 25, why: "Telling patients pain is normal delays sight-saving treatment." },
          { t: "Return only at the 6-week check", ok: false, harm: 25, why: "Infection appears in days." },
          { t: "Use any drops from the shop", ok: false, harm: 20, why: "Shop steroids can worsen infection." }
        ] },
      { type: "choose", tag: "Trauma", scene: "<p>A boy has an <b>open-globe injury</b> from a bamboo stick.</p>", q: "Prophylaxis?", sec: "manage",
        teach: "Open-globe injury prophylaxis: IV cefazolin 1 g 6-hourly for 48–72 h, then oral moxifloxacin for 7 days (adult regimen; EyeWiki). ~7% of open globes develop endophthalmitis.",
        options: [
          { t: "Shield the eye, IV antibiotic prophylaxis, urgent eye surgery", ok: true, why: "Prevents endophthalmitis after an open globe.", ref: "EyeWiki" },
          { t: "Pad tightly and send home", ok: false, harm: 30, why: "An open globe needs a shield and urgent surgery, not a tight pad." },
          { t: "No antibiotics", ok: false, harm: 25, why: "Prophylaxis is recommended." },
          { t: "Remove the stick fragments yourself", ok: false, harm: 30, why: "Leave it for the surgeon." }
        ] }
    ],
    debrief: `<ul><li><b>Painful red blurred eye 3–5 days after cataract surgery</b> = endophthalmitis.</li>
      <li><b>Hypopyon, lost red reflex.</b></li>
      <li><b>Same day:</b> intravitreal vancomycin 1 mg + ceftazidime 2.25 mg; vitrectomy if very poor vision.</li>
      <li>Tell every camp patient to come back at once.</li></ul>`
  });
})();
