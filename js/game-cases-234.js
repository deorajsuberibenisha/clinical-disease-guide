/* Clinical Quest cases, set 234 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — cord and eye emergencies.
   Degenerative cervical myelopathy, B12 subacute combined degeneration without anaemia, giant cell arteritis vision loss,
   central retinal vein occlusion as the first sign of hypertension, necrotising scleritis. Every finding, threshold and
   dose is taken from the named chapter (js/pages/<chapter>.js) and its references; STANDARD points are labelled. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. DCM ===================== */
  add({
    id: "dcm-porter-clumsy-hands-hoffmann", chapter: "cervical-spondylotic-myelopathy", chapterTitle: "Cervical spondylotic (degenerative cervical) myelopathy",
    title: "Clumsy hands, unsteady legs", teaser: "A 58-year-old porter who has carried loads on his back for 40 years can no longer button his shirt, drops cups, and walks like he's on a boat. He's had months of painkillers for 'neck pain'. Hoffmann's sign is positive. Stop the analgesics; image the cord.", specialty: "Neurosurgery", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Image the Cord", diagnosis: "Degenerative cervical myelopathy (moderate)",
    patient: "Man, 58", setting: "Medical OPD, Wangdue",
    vitals: { HR: "74", BP: "132/82", "Grip-release": "14 in 15 s", mJOA: "13" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Cord damage from compression may not recover once established." },
    objectives: [
      { t: "Recognise myelopathy", stages: [3] },
      { t: "Exclude mimics and image", stages: [4] },
      { t: "Decide treatment", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "analgesia", t: "Repeated analgesia without imaging." },
      { id: "no-b12", t: "Not checking B12." }
    ],
    intro: "<p>A 58-year-old porter with <b>clumsy numb hands</b>, <b>imbalance</b> and <b>neck pain</b> for months.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hands, walking, bladder, Lhermitte", a: "<b>Can't button shirt or hold cups; unsteady walking; urgency; electric shocks down the arms on bending the neck.</b>", k: "key", min: 1, why: "Poor dexterity, imbalance, sphincter change and Lhermitte suggest cord compression.", sec: "presentation" },
        { t: "Diet, alcohol", a: "Eats meat; little alcohol.", k: "ok", min: 1, why: "B12 deficiency is a mimic worth excluding.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Reflexes, Hoffmann, gait, hands", a: "<b>Brisk reflexes, positive Hoffmann, inverted brachioradialis, ankle clonus, extensor plantars; wasted hands; grip-release 14 in 15 s.</b>", k: "key", min: 1, why: "Upper motor neurone signs below the level and wasting at the level.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI cervical spine, B12", tier: 3, tat: 1440, a: "<b>Multilevel canal stenosis C4–C6 with cord signal change; B12 normal.</b>", k: "key", why: "MRI confirms compression; normal B12 excludes SCD.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "Symptoms: clumsy numb hands, imbalance, weakness, sphincter loss. Signs: hyperreflexia, Hoffmann, inverted brachioradialis, clonus, Babinski. Grip-and-release < 25–30 in 15 s. Most common adult cord dysfunction.",
        options: [
          { t: "Degenerative cervical myelopathy", ok: true, why: "Hand clumsiness, imbalance and UMN signs with neck symptoms.", ref: "DCM chapter [1][3]" },
          { t: "Carpal tunnel syndrome", ok: false, harm: 15, why: "Carpal tunnel causes median sensory loss only, no UMN signs." },
          { t: "Mechanical neck pain — more analgesia", ok: false, harm: 25, pit: "analgesia", why: "UMN signs mean cord involvement needing imaging." },
          { t: "Motor neurone disease", ok: false, harm: 15, why: "Sensory symptoms and Lhermitte argue against MND." }
        ] },
      { type: "choose", tag: "Work-up", multi: true, q: "Work-up — select all.", sec: "invest",
        teach: "MRI cervical spine; CT myelogram if MRI impossible; EMG/NCS if peripheral cause suspected; B12. Differentials: B12 deficiency (absent ankle jerks), MND (fasciculations, no sensory loss), syrinx, tumour.",
        options: [
          { t: "MRI cervical spine", ok: true, why: "Confirms compression and excludes tumour or syrinx.", ref: "DCM chapter [3]" },
          { t: "Serum B12", ok: true, why: "B12 deficiency mimics myelopathy." },
          { t: "Nerve conduction if a peripheral cause is suspected", ok: true, why: "Separates carpal tunnel or radiculopathy." },
          { t: "Skip imaging and refer to physiotherapy", ok: false, harm: 25, pit: "analgesia", why: "Cord imaging is essential first." }
        ] },
      { type: "choose", tag: "Severity", q: "mJOA 13. Treatment?", sec: "manage",
        teach: "Severe (mJOA ≤ 11) and moderate (12–14): surgery. Mild (15–17): surgery or supervised rehabilitation; operate if worse.",
        options: [
          { t: "Moderate DCM — refer for surgical decompression", ok: true, why: "mJOA 12–14 = moderate: surgery recommended.", ref: "DCM chapter [2]" },
          { t: "Supervised rehabilitation only", ok: false, harm: 20, why: "Rehabilitation is an option only for mild (15–17)." },
          { t: "Soft collar and NSAIDs", ok: false, harm: 20, pit: "analgesia", why: "That is for radiculopathy only." },
          { t: "Review in a year", ok: false, harm: 25, why: "Delay risks permanent cord damage." }
        ] },
      { type: "choose", tag: "Mild", scene: "<p>Another patient: <b>mJOA 16</b>, mild symptoms, MRI shows stenosis.</p>", q: "Options?", sec: "manage",
        teach: "Mild (15–17): surgery or supervised rehabilitation; operate if worse. STANDARD (not in chapter): avoid neck manipulation with a compressed cord.",
        options: [
          { t: "Surgery or supervised rehabilitation, with surgery if worsening", ok: true, why: "Mild DCM allows either, with close review.", ref: "DCM chapter [2]" },
          { t: "Must operate immediately", ok: false, harm: 10, why: "Mild disease allows supervised rehabilitation." },
          { t: "Discharge without follow-up", ok: false, harm: 25, why: "Needs supervision for deterioration." },
          { t: "Cervical manipulation", ok: false, harm: 30, why: "Manipulation can injure a compressed cord." }
        ] },
      { type: "choose", tag: "Fall", q: "A man with known stenosis falls forward; arms much weaker than legs.", sec: "populations",
        teach: "After a fall: central cord syndrome. East Asian: OPLL more common.",
        options: [
          { t: "Central cord syndrome — immobilise and urgent spinal referral", ok: true, why: "Arms weaker than legs after hyperextension in a stenotic canal.", ref: "DCM chapter [1]" },
          { t: "Bilateral carpal tunnel", ok: false, harm: 20, why: "Acute after a fall with cord pattern." },
          { t: "Functional weakness", ok: false, harm: 25, why: "Classic central cord pattern." },
          { t: "Send home with analgesia", ok: false, harm: 30, pit: "analgesia", why: "Cord injury needs urgent care." }
        ] }
    ],
    debrief: `<ul><li><b>Clumsy hands + imbalance + Hoffmann/clonus/Babinski</b> → DCM.</li>
      <li><b>MRI;</b> check B12; NCS if peripheral cause suspected.</li>
      <li><b>mJOA ≤ 14 → surgery;</b> 15–17 → surgery or supervised rehab.</li>
      <li><b>Fall + arm &gt; leg weakness</b> = central cord syndrome.</li></ul>`
  });

  /* ===================== 2. SCD ===================== */
  add({
    id: "scd-vegetarian-monk-no-anaemia", chapter: "subacute-combined-degeneration", chapterTitle: "Subacute combined degeneration and neurological B12 deficiency",
    title: "Numb feet, unsteady, Hb normal", teaser: "A 62-year-old lifelong vegetarian nun has numb feet, falls in the dark and is becoming forgetful. Hb and MCV are normal. Ankle jerks are absent but plantars are up. Someone suggested folic acid. Don't.", specialty: "Neurology", hue: 250, level: 3, diff: 5, band: 6,
    badge: "No Anaemia Needed", diagnosis: "Subacute combined degeneration from B12 deficiency",
    patient: "Woman, 62", setting: "Medical OPD, Trongsa",
    vitals: { Hb: "12.8 g/dL", MCV: "92 fL", B12: "148 pg/mL", BP: "118/74 lying, 96/62 standing" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Neurological damage becomes permanent the longer B12 is withheld." },
    objectives: [
      { t: "Recognise SCD", stages: [3] },
      { t: "Treat correctly", stages: [4, 5] },
      { t: "Cause and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "folate", t: "Folic acid alone." },
      { id: "anaemia-trap", t: "Excluding B12 because Hb is normal." }
    ],
    intro: "<p>A 62-year-old <b>lifelong vegetarian</b> with <b>numb feet, falls in the dark, forgetfulness</b>; Hb and MCV normal.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diet, symptoms, drugs", a: "<b>Vegetarian all her life, no dairy for years; numb feet; falls in the dark; forgetful and irritable; on metformin and omeprazole.</b>", k: "key", min: 1, why: "Low intake plus metformin and acid suppression all lower B12.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vibration, position, reflexes, Romberg", a: "<b>Lost vibration and joint position to the knees; Romberg positive; absent ankle jerks; extensor plantars; mild spasticity.</b>", k: "key", min: 1, why: "Dorsal column + corticospinal + neuropathy = SCD.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, smear, B12, folate", tier: 2, tat: 120, a: "<b>Hb 12.8, MCV 92; B12 148 pg/mL; folate normal.</b>", k: "key", why: "B12 < 200 is deficient; anaemia is not required.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Hb normal. Diagnosis?", sec: "glance",
        teach: "Lost vibration/position, ataxia, spastic legs with absent ankle jerks, extensor plantars. Neurological damage occurs without anaemia or macrocytosis. B12 < 200 deficient; 200–350 → MMA/homocysteine.",
        options: [
          { t: "Subacute combined degeneration from B12 deficiency", ok: true, why: "Classic signs and B12 148; no anaemia needed.", ref: "SCD chapter [1][2]" },
          { t: "Not B12 — her Hb is normal", ok: false, harm: 25, pit: "anaemia-trap", why: "Neurological damage occurs without anaemia." },
          { t: "Diabetic neuropathy only", ok: false, harm: 15, why: "Diabetic neuropathy doesn't cause spasticity or extensor plantars." },
          { t: "Alzheimer disease", ok: false, harm: 15, why: "B12 must be checked in all dementia." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "drugs",
        teach: "Neurological: vitamin B12 1 mg IM 1–4 times weekly for several weeks, then monthly; lifelong unless cause corrected. Give IM B12 on clinical suspicion after taking blood.",
        options: [
          { t: "B12 1 mg IM 1–4 times weekly for several weeks, then monthly, lifelong", ok: true, why: "Neurological deficiency needs IM loading.", ref: "SCD chapter [2]" },
          { t: "Oral B12 1000 mcg daily only", ok: false, harm: 15, why: "Oral is for mild disease without neuro signs." },
          { t: "B12 10 mg IM", ok: false, harm: 15, why: "The listed dose is 1 mg IM." },
          { t: "Single injection then stop", ok: false, harm: 20, why: "Lifelong unless the cause is corrected." }
        ] },
      { type: "choose", tag: "Folate", q: "A colleague suggests folic acid instead.", sec: "drugs",
        teach: "Do not give folic acid alone; folic acid only with B12, if also folate deficient. STANDARD: folate alone can worsen the neurology.",
        options: [
          { t: "No — never folic acid alone; it can worsen the neurology", ok: true, why: "Folate alone can precipitate or worsen SCD.", ref: "SCD chapter [2]" },
          { t: "Folic acid alone is fine", ok: false, harm: 30, pit: "folate", why: "Folate without B12 worsens cord damage." },
          { t: "Folic acid first, B12 later", ok: false, harm: 25, pit: "folate", why: "B12 first; folate only if also deficient." },
          { t: "Iron instead", ok: false, harm: 15, why: "This is not iron deficiency." }
        ] },
      { type: "choose", tag: "Cause", multi: true, q: "Address causes — select all.", sec: "glance",
        teach: "Low intake (vegetarian); poor absorption (pernicious anaemia, low acid, surgery); drugs (metformin, acid suppression, nitrous oxide). Intrinsic factor antibodies in younger adults.",
        options: [
          { t: "Review metformin and omeprazole", ok: true, why: "Both reduce B12 absorption.", ref: "SCD chapter [2]" },
          { t: "Dietary advice on B12 sources", ok: true, why: "Lifelong vegetarian intake is low." },
          { t: "Ask about nitrous oxide use", ok: true, why: "Repeated nitrous oxide inactivates B12." },
          { t: "Stop B12 once she walks normally", ok: false, harm: 20, why: "Continue lifelong unless the cause is corrected." }
        ] },
      { type: "choose", tag: "Infant", scene: "<p>A <b>5-month-old</b> exclusively breastfed by a vegan mother is floppy and not developing.</p>", q: "Think of?", sec: "populations",
        teach: "Infants of vegan mothers: B12 from birth; deficiency by 4–6 months.",
        options: [
          { t: "Infant B12 deficiency — check and treat; treat the mother", ok: true, why: "Deficiency appears by 4–6 months in infants of vegan mothers.", ref: "SCD chapter [2]" },
          { t: "Cerebral palsy", ok: false, harm: 20, why: "Exclude a treatable cause first." },
          { t: "Normal variation", ok: false, harm: 25, why: "Floppiness and delay are abnormal." },
          { t: "Stop breastfeeding", ok: false, harm: 20, why: "Supplement B12; continue breastfeeding." }
        ] }
    ],
    debrief: `<ul><li><b>Lost vibration/position + absent ankle jerks + extensor plantars</b> = SCD.</li>
      <li><b>No anaemia needed</b> — B12 &lt; 200 is deficient.</li>
      <li><b>B12 1 mg IM</b> 1–4×/week then monthly, lifelong; <b>never folate alone</b>.</li>
      <li><b>Causes:</b> vegetarian diet, metformin, PPIs, nitrous oxide; infants of vegan mothers.</li></ul>`
  });

  /* ===================== 3. GCA vision loss ===================== */
  add({
    id: "gca-haa-woman-jaw-blind", chapter: "sudden-vision-loss", chapterTitle: "Sudden Vision Loss",
    title: "Woke blind in one eye, pain on chewing", teaser: "A 71-year-old woman from Haa woke with no vision in her right eye. For a month she has had headaches, scalp tenderness and pain when chewing. Right RAPD, swollen pale disc. The other eye is next.", specialty: "Ophthalmology / rheumatology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Steroids Before Proof", diagnosis: "Arteritic ischaemic optic neuropathy (giant cell arteritis)",
    patient: "Woman, 71", setting: "Emergency, JDWNRH",
    vitals: { "VA right": "no light", "VA left": "6/9", BP: "142/84", T: "37.6 °C" }, start: 50, target: 65,
    decay: { grace: 65, every: 4, drop: 4, why: "Untreated GCA can blind the second eye within days." },
    objectives: [
      { t: "Recognise GCA", stages: [3] },
      { t: "Treat now", stages: [4, 5] },
      { t: "Other sudden vision loss", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "wait-biopsy", t: "Waiting for biopsy before steroids." },
      { id: "routine", t: "Routine referral." }
    ],
    intro: "<p>A 71-year-old <b>woke blind in the right eye</b>; a month of <b>headache and jaw claudication</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Headache, jaw, shoulders, other eye", a: "<b>Temporal headache and scalp tenderness for a month; pain chewing; stiff shoulders; brief blurring in the left eye yesterday.</b>", k: "key", min: 1, why: "Jaw claudication and temporal headache over 50 = GCA until proven otherwise.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pupils, fundus, temporal artery", a: "<b>Right RAPD; swollen pale disc; tender, pulseless right temporal artery.</b>", k: "key", min: 1, why: "Arteritic optic neuropathy signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ESR, CRP, platelets", tier: 2, tat: 60, a: "<b>ESR 96; CRP 78; platelets 520.</b>", k: "key", why: "Inflammatory markers support GCA; send but don't wait.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "ddx",
        teach: "Arteritic ischaemic optic neuropathy (GCA): age > 50, temporal headache, jaw claudication, scalp tenderness, myalgia; swollen pale disc. Age > 50 with headache/jaw pain → ESR/CRP and steroids.",
        options: [
          { t: "Giant cell arteritis with arteritic optic neuropathy", ok: true, why: "Age, jaw claudication, temporal headache, pale swollen disc.", ref: "Sudden vision loss chapter [1]" },
          { t: "Central retinal vein occlusion", ok: false, harm: 15, why: "CRVO shows widespread haemorrhages, not a pale swollen disc." },
          { t: "Retinal detachment", ok: false, harm: 15, why: "No flashes, floaters or curtain." },
          { t: "Migraine", ok: false, harm: 25, why: "Permanent loss with RAPD is not migraine." }
        ] },
      { type: "choose", tag: "Treat", q: "Steroids when?", sec: "manage",
        teach: "Suspected GCA: start high-dose prednisolone immediately (vision threatened), then confirm — see PMR & GCA (DOSE STANDARD). IV methylprednisolone for visual loss (specialist).",
        options: [
          { t: "Start high-dose steroid immediately (IV methylprednisolone given visual loss), then confirm", ok: true, why: "Steroids now protect the other eye; biopsy can follow.", ref: "Sudden vision loss chapter [1]; PMR & GCA page" },
          { t: "Wait for temporal artery biopsy", ok: false, harm: 35, pit: "wait-biopsy", why: "Delay risks blindness in the other eye." },
          { t: "Low-dose prednisolone 5 mg", ok: false, harm: 25, why: "High-dose is required when vision is threatened." },
          { t: "Aspirin alone", ok: false, harm: 25, why: "Steroids are the treatment." }
        ] },
      { type: "choose", tag: "Refer", q: "Referral?", sec: "glance",
        teach: "Bhutan STG: all painful red eye or visual loss is referred immediately. Most patients: urgent ophthalmology the same day.",
        options: [
          { t: "Same-day ophthalmology and rheumatology", ok: true, why: "All visual loss is referred immediately in Bhutan.", ref: "Sudden vision loss chapter [2] (Bhutan STG)" },
          { t: "Routine clinic in 6 weeks", ok: false, harm: 30, pit: "routine", why: "Visual loss needs same-day referral." },
          { t: "GP review next week", ok: false, harm: 25, pit: "routine", why: "A week is far too slow for visual loss." },
          { t: "Optician for glasses", ok: false, harm: 25, why: "This is not a refractive problem." }
        ] },
      { type: "choose", tag: "CRAO", scene: "<p>A 66-year-old man had <b>instant painless loss</b> in one eye 1 hour ago; <b>pale retina</b>, embolus seen; AF.</p>", q: "Management?", sec: "manage",
        teach: "Amaurosis fugax / retinal artery occlusion: treat as a stroke — immediate stroke-centre referral and secondary prevention; treatment rarely saves the eye but protects the other eye and the brain.",
        options: [
          { t: "Treat as stroke: immediate stroke-centre referral and secondary prevention", ok: true, why: "Retinal artery occlusion is a stroke of the eye.", ref: "Sudden vision loss chapter [1]" },
          { t: "Eye drops and review tomorrow", ok: false, harm: 25, why: "This needs the stroke pathway now." },
          { t: "Reassure — vision may return", ok: false, harm: 25, pit: "routine", why: "The stroke risk is high after CRAO." },
          { t: "Steroids for GCA", ok: false, harm: 10, why: "Embolic cause with AF; no GCA features." }
        ] },
      { type: "choose", tag: "Other", multi: true, q: "Match the emergency — select all that are correct.", sec: "manage",
        teach: "Acute angle-closure: acetazolamide, timolol and pilocarpine drops, lie supine, emergency ophthalmology (STANDARD). Retinal detachment: avoid exertion; same-day retinal surgery referral. Methanol: poisoning protocol.",
        options: [
          { t: "Painful red eye, halos, hazy cornea → acetazolamide and drops, emergency ophthalmology", ok: true, why: "Acute angle-closure glaucoma.", ref: "Sudden vision loss chapter (STANDARD)" },
          { t: "Flashes, floaters, curtain → same-day retinal surgery referral", ok: true, why: "That pattern is retinal detachment." },
          { t: "Blindness after home-brewed spirit → methanol poisoning protocol", ok: true, why: "Methanol from adulterated spirit can blind." },
          { t: "Zigzags for 30 minutes then headache → stroke thrombolysis", ok: false, harm: 20, why: "That pattern is ocular migraine." }
        ] }
    ],
    debrief: `<ul><li><b>&gt; 50 + jaw claudication + temporal headache + pale swollen disc</b> = GCA.</li>
      <li><b>High-dose steroid now</b>, confirm later; same-day referral.</li>
      <li><b>Retinal artery occlusion</b> = stroke pathway.</li>
      <li><b>Angle-closure, detachment, methanol</b> — each an emergency.</li></ul>`
  });

  /* ===================== 4. CRVO ===================== */
  add({
    id: "crvo-hypertension-first-sign", chapter: "retinal-vein-occlusion", chapterTitle: "Retinal Vein Occlusion (CRVO and BRVO)",
    title: "Blurred on waking, BP 196/112", teaser: "A 63-year-old man woke with a blurred right eye. The fundus looks like a stormy sunset — haemorrhages in all four quadrants. He's never had his blood pressure measured. It's 196/112. The eye is where hypertension shows itself first.", specialty: "Ophthalmology / medicine", hue: 345, level: 3, diff: 5, band: 6,
    badge: "Check the BP Today", diagnosis: "Ischaemic central retinal vein occlusion with undiagnosed hypertension",
    patient: "Man, 63", setting: "Eye OPD, JDWNRH",
    vitals: { "VA right": "3/60 (< 20/200)", BP: "196/112", Glucose: "11.2 mmol/L", HR: "80" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Ischaemic CRVO can cause neovascular glaucoma; uncontrolled BP harms the other eye." },
    objectives: [
      { t: "Recognise CRVO", stages: [3] },
      { t: "Treat the cause and the eye", stages: [4, 5] },
      { t: "Prevent neovascular glaucoma", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "no-ncd", t: "Treating the eye but not the BP." },
      { id: "no-review", t: "No monthly review in ischaemic CRVO." }
    ],
    intro: "<p>A 63-year-old <b>woke with a blurred right eye</b>; haemorrhages in <b>all four quadrants</b>; BP <b>196/112</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, pain, risk factors", a: "<b>Painless blur on waking; never checked BP; thirsty lately; smoker.</b>", k: "key", min: 1, why: "Painless unilateral blur on waking; hypertension is the main risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Acuity, pupils, fundus, pressure", a: "<b>VA 3/60; RAPD; tortuous dilated veins, flame and blot haemorrhages in all quadrants, disc oedema; IOP normal.</b>", k: "key", min: 1, why: "Acuity < 20/200 and RAPD mark ischaemic CRVO.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "BP, glucose, lipids, ESR, FBC", tier: 2, tat: 120, a: "<b>BP 196/112; glucose 11.2; LDL high; ESR and FBC normal.</b>", k: "key", why: "Medical work-up for risk factors and hyperviscosity.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "ddx",
        teach: "CRVO: tortuous dilated veins, haemorrhages in all quadrants, disc oedema. Ischaemic signs: acuity < 20/200, RAPD. Artery occlusion: pale retina, cherry-red spot. Diabetic retinopathy: both eyes.",
        options: [
          { t: "Ischaemic central retinal vein occlusion", ok: true, why: "Four-quadrant haemorrhages with acuity < 20/200 and RAPD.", ref: "RVO chapter [1] (EyeWiki)" },
          { t: "Central retinal artery occlusion", ok: false, harm: 15, why: "CRAO gives a pale retina and cherry-red spot." },
          { t: "Diabetic retinopathy", ok: false, harm: 15, why: "Unilateral, sudden, four-quadrant haemorrhages." },
          { t: "Hypertensive retinopathy", ok: false, harm: 10, why: "Hypertensive retinopathy is bilateral." }
        ] },
      { type: "choose", tag: "Cause", multi: true, q: "Treat the cause — select all.", sec: "manage",
        teach: "Treat the cause: BP, lipids, diabetes, raised eye pressure; stop OCP in young women. Send every RVO patient for a full NCD check. STANDARD (not in chapter): lower very high BP gradually.",
        options: [
          { t: "Control blood pressure (hypertension page)", ok: true, why: "Hypertension is the main risk (up to 73%).", ref: "RVO chapter [1]; Bhutan note" },
          { t: "Treat diabetes and lipids", ok: true, why: "Both are listed risk factors." },
          { t: "Full NCD check and smoking cessation", ok: true, why: "The eye is often where NCDs are first discovered." },
          { t: "Lower BP to 110/70 within an hour", ok: false, harm: 25, why: "Rapid falls cause ischaemic harm." }
        ] },
      { type: "choose", tag: "Oedema", q: "Macular oedema on OCT.", sec: "drugs",
        teach: "Macular oedema: anti-VEGF injections (bevacizumab, ranibizumab, aflibercept, faricimab) first; dexamethasone implant second.",
        options: [
          { t: "Intravitreal anti-VEGF (e.g. bevacizumab) first-line", ok: true, why: "Anti-VEGF is first-line for macular oedema.", ref: "RVO chapter [1] (EyeWiki)" },
          { t: "Dexamethasone implant first", ok: false, harm: 10, why: "The implant is second line." },
          { t: "Oral steroids", ok: false, harm: 15, why: "Oral steroid is not a listed treatment." },
          { t: "No treatment", ok: false, harm: 20, why: "Macular oedema threatens vision." }
        ] },
      { type: "choose", tag: "Glaucoma", q: "Follow-up for ischaemic CRVO?", sec: "manage",
        teach: "Ischaemic CRVO: monthly review for 6 months with gonioscopy; treat new vessels promptly ('90-day glaucoma').",
        options: [
          { t: "Monthly review for 6 months with gonioscopy; treat new vessels promptly", ok: true, why: "Prevents '90-day' neovascular glaucoma.", ref: "RVO chapter [1] (EyeWiki)" },
          { t: "Review in 1 year", ok: false, harm: 25, pit: "no-review", why: "Neovascular glaucoma can develop by 90 days." },
          { t: "Discharge once BP controlled", ok: false, harm: 25, pit: "no-review", why: "The eye still needs monitoring." },
          { t: "Only if pain develops", ok: false, harm: 25, pit: "no-review", why: "Neovascular glaucoma may be advanced by then." }
        ] },
      { type: "choose", tag: "Young", scene: "<p>A <b>32-year-old woman</b> on the combined pill has a CRVO; BP normal.</p>", q: "Plan?", sec: "populations",
        teach: "Under 50: thrombophilia and wider screen. Stop the oral contraceptive pill in young women with CRVO.",
        options: [
          { t: "Stop the combined pill; thrombophilia and wider screen", ok: true, why: "OCP is a risk in young women; under 50 needs a wider screen.", ref: "RVO chapter [1] (EyeWiki)" },
          { t: "Continue the pill", ok: false, harm: 20, why: "The pill should be stopped." },
          { t: "No investigation", ok: false, harm: 20, why: "Under 50 needs a wider screen." },
          { t: "Start warfarin for life", ok: false, harm: 15, why: "Screen first before anticoagulating." }
        ] }
    ],
    debrief: `<ul><li><b>Painless blur + four-quadrant haemorrhages</b> = CRVO; acuity &lt; 20/200 + RAPD = ischaemic.</li>
      <li><b>Check BP the same day;</b> full NCD check.</li>
      <li><b>Anti-VEGF</b> for macular oedema.</li>
      <li><b>Monthly review × 6 months</b> (90-day glaucoma); young → stop OCP, thrombophilia screen.</li></ul>`
  });

  /* ===================== 5. Scleritis ===================== */
  add({
    id: "scleritis-ra-necrotising-night-pain", chapter: "scleritis", chapterTitle: "Scleritis",
    title: "Eye pain that wakes her at night", teaser: "A 56-year-old woman, 60 kg, with rheumatoid arthritis has a violet-red eye with boring pain that wakes her and radiates to her jaw. The globe is tender. There's a patch of avascular sclera. This is not conjunctivitis.", specialty: "Ophthalmology / rheumatology", hue: 275, level: 3, diff: 5, band: 6,
    badge: "Tender Globe = Scleritis", diagnosis: "Necrotising anterior scleritis in rheumatoid arthritis",
    patient: "Woman, 56, 60 kg", setting: "Eye OPD, JDWNRH",
    vitals: { "VA": "6/12", BP: "128/80", ESR: "62 mm/h", T: "36.9 °C" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Necrotising scleritis can perforate the globe." },
    objectives: [
      { t: "Recognise scleritis", stages: [3] },
      { t: "Grade and treat", stages: [4, 5] },
      { t: "Systemic disease and safety", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "topical", t: "Topical steroids alone." },
      { id: "dose", t: "Steroid dose error." }
    ],
    intro: "<p>A 56-year-old with <b>RA</b> has a <b>violaceous painful eye</b> that wakes her at night; <b>tender globe</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain character, discharge, RA control", a: "<b>Deep boring pain radiating to jaw and scalp; wakes her; no discharge; RA poorly controlled.</b>", k: "key", min: 1, why: "Night-waking boring pain with no discharge suggests scleritis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Colour, tenderness, phenylephrine", a: "<b>Violet-bluish deep injection not blanching with phenylephrine; tender globe; area of avascular sclera.</b>", k: "key", min: 1, why: "Non-blanching deep vessels and avascular patch = necrotising scleritis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ESR, CRP, RF, ANCA, infection screen", tier: 2, tat: 1440, a: "<b>ESR 62; RF positive; ANCA negative; infection screen negative.</b>", k: "key", why: "Look for systemic disease; rule out infection before immunosuppression.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "ddx",
        teach: "Red eye with pain that wakes at night and a tender globe = scleritis. Episcleritis: mild, vessels blanch with phenylephrine. Necrotising: 86% systemic disease; perforation risk.",
        options: [
          { t: "Necrotising scleritis", ok: true, why: "Night pain, tender globe, non-blanching vessels, avascular patch.", ref: "Scleritis chapter [1][2] (Merck; EyeWiki)" },
          { t: "Episcleritis", ok: false, harm: 20, why: "Episcleral vessels blanch; pain is mild." },
          { t: "Conjunctivitis", ok: false, harm: 25, why: "No discharge, and the pain is deep." },
          { t: "Dry eye from RA", ok: false, harm: 20, why: "Doesn't cause boring pain or avascular sclera." }
        ] },
      { type: "choose", tag: "Severity", q: "Necrotising. Treatment?", sec: "drugs",
        teach: "Severe/necrotising: IV methylprednisolone 0.5–1 g daily (EyeWiki; Merck 1 g × 3 days) and immunosuppressant with rheumatology. Topical steroids alone have limited effect.",
        options: [
          { t: "IV methylprednisolone 0.5–1 g daily (e.g. 3 days) plus immunosuppressant with rheumatology", ok: true, why: "Necrotising scleritis needs IV steroid and immunosuppression.", ref: "Scleritis chapter [1][2]" },
          { t: "Topical steroid drops alone", ok: false, harm: 25, pit: "topical", why: "Topical steroids alone have limited effect." },
          { t: "Oral ibuprofen alone", ok: false, harm: 20, why: "NSAIDs are for mild–moderate disease." },
          { t: "IV methylprednisolone 10 g", ok: false, harm: 35, pit: "dose", why: "Tenfold over-dose: 0.5–1 g." }
        ] },
      { type: "choose", tag: "Oral step", q: "After IV pulses, oral prednisolone (60 kg)?", sec: "drugs",
        teach: "Oral steroid: prednisone 1 mg/kg/day (EyeWiki) or 1–2 mg/kg for 7 days then taper 10 mg/week (Merck). 60 kg → 60 mg/day.",
        options: [
          { t: "Prednisolone 60 mg/day (1 mg/kg), then taper", ok: true, why: "1 mg/kg × 60 kg = 60 mg daily.", ref: "Scleritis chapter [1][2]" },
          { t: "Prednisolone 6 mg/day", ok: false, harm: 25, pit: "dose", why: "Tenfold under-dose: 60 mg." },
          { t: "Prednisolone 600 mg/day", ok: false, harm: 35, pit: "dose", why: "Tenfold over-dose: 60 mg." },
          { t: "Stop steroids abruptly after IV", ok: false, harm: 20, why: "Steroids must be tapered." }
        ] },
      { type: "choose", tag: "Safety", multi: true, q: "Before and during immunosuppression — select all.", sec: "manage",
        teach: "Rule out infection before immunosuppression; immunosuppressant (methotrexate, mycophenolate, cyclophosphamide, rituximab, TNF inhibitor) with rheumatology; scleral graft for threatened perforation.",
        options: [
          { t: "Rule out infection first", ok: true, why: "Infectious scleritis worsens with immunosuppression.", ref: "Scleritis chapter (Merck)" },
          { t: "Rheumatology to escalate RA treatment", ok: true, why: "86% of necrotising scleritis has systemic disease." },
          { t: "Scleral graft if perforation threatens", ok: true, why: "Thinning sclera can perforate." },
          { t: "Rub the eye to relieve pain", ok: false, harm: 20, why: "Rubbing risks perforating the globe." }
        ] },
      { type: "choose", tag: "Mild", scene: "<p>Another patient has <b>diffuse anterior scleritis</b>, moderate pain, no necrosis.</p>", q: "First line?", sec: "drugs",
        teach: "Mild–moderate: oral NSAID — ibuprofen 600 mg three times daily or indomethacin 50 mg three times daily (EyeWiki).",
        options: [
          { t: "Oral NSAID: ibuprofen 600 mg TDS or indomethacin 50 mg TDS", ok: true, why: "Oral NSAID first for mild–moderate scleritis.", ref: "Scleritis chapter [2] (EyeWiki)" },
          { t: "Ibuprofen 6000 mg TDS", ok: false, harm: 35, pit: "dose", why: "Tenfold error: the dose is 600 mg." },
          { t: "Topical antibiotics", ok: false, harm: 15, why: "Scleritis here is not infective." },
          { t: "IV methylprednisolone first", ok: false, harm: 10, why: "Reserved for severe or necrotising disease." }
        ] }
    ],
    debrief: `<ul><li><b>Night-waking boring pain + tender globe + non-blanching violet vessels</b> = scleritis.</li>
      <li><b>Necrotising:</b> IV methylprednisolone 0.5–1 g + immunosuppressant; 86% systemic disease.</li>
      <li><b>Oral prednisolone 1 mg/kg</b> (60 kg = 60 mg), taper.</li>
      <li><b>Mild:</b> ibuprofen 600 mg TDS; rule out infection before immunosuppression.</li></ul>`
  });
})();
