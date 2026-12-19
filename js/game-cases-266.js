/* Clinical Quest cases, set 266 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — ENT and miscellaneous.
   One-sided tinnitus with asymmetric hearing loss (MRI), a septal perforation in a steroid-spray user with skin patches
   (leprosy check), a dizzy 4-year-old (BPVC) vs morning vomiting with ataxia, a bleeding varicose vein, and cloudy
   catheter urine that must not be treated. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Tinnitus ===================== */
  add({
    id: "tinnitus-one-ear-asymmetric-loss-mri", chapter: "tinnitus", chapterTitle: "Tinnitus (Ringing in the Ears)",
    title: "Ringing in one ear only", teaser: "A 48-year-old teacher has had ringing in her left ear for 6 months, with the left ear sounding duller on the phone and slight unsteadiness. She was given 'vitamin tablets' and told to live with it.", specialty: "ENT", hue: 200, level: 3, diff: 5, band: 6,
    badge: "One-Sided Needs MRI", diagnosis: "Unilateral tinnitus with asymmetric sensorineural loss — vestibular schwannoma",
    patient: "Woman, 48", setting: "ENT OPD, JDWNRH",
    vitals: { Canal: "clear", Drum: "normal", Rinne: "positive both", Weber: "to right" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A growing schwannoma can worsen hearing and compress the brainstem." },
    objectives: [
      { t: "Red flags", stages: [3, 4] },
      { t: "Investigate", stages: [5, 6] },
      { t: "Ordinary tinnitus", stages: [7] }
    ],
    pitfalls: [
      { id: "reassure", t: "Reassuring red-flag tinnitus." },
      { id: "drug", t: "Unproven drugs for tinnitus." }
    ],
    intro: "<p><b>One-sided</b> tinnitus with a duller left ear and unsteadiness.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Side, pulsatile, hearing, vertigo, noise, drugs, mood", a: "<b>Left only, constant hiss, not pulsatile; left hearing reduced; mild unsteadiness; no noise exposure; no aspirin, aminoglycosides or loop diuretics; sleeps poorly.</b>", k: "key", min: 1, why: "Unilateral, pulsatile, hearing loss, neuro signs; drug list.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Canal, drum, tuning forks, cranial nerves, bruit", a: "<b>Canals clear; drums normal; Rinne positive both; Weber lateralises right (sensorineural loss left); reduced left corneal reflex; no bruit.</b>", k: "key", min: 1, why: "Exclude wax; tuning forks; cranial nerves; bruit.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Audiometry; gadolinium MRI internal auditory canals", tier: 3, tat: 240, a: "<b>Audiometry: left asymmetric sensorineural loss. MRI: 1.4 cm left vestibular schwannoma.</b>", k: "key", why: "Audiometry for every patient; MRI for unilateral tinnitus with hearing loss.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Red flags present — select all.", sec: "ddx",
        teach: "Red flags: unilateral, pulsatile, heard by examiner, bruit, neurological signs. Unilateral + asymmetric SNHL: vestibular schwannoma, meningioma.",
        options: [
          { t: "Unilateral tinnitus", ok: true, why: "One-sided tinnitus is a listed red flag.", ref: "Tinnitus chapter [1]" },
          { t: "Asymmetric sensorineural hearing loss", ok: true, why: "Suggests vestibular schwannoma.", ref: "Tinnitus chapter [1]" },
          { t: "Neurological sign (reduced corneal reflex)", ok: true, why: "Neurological signs are listed red flags.", ref: "Tinnitus chapter [1]" },
          { t: "Poor sleep", ok: false, harm: 10, why: "Common distress, not a red flag." }
        ] },
      { type: "choose", tag: "Reassure?", q: "'Live with it'?", sec: "glance",
        teach: "Unilateral tinnitus with hearing loss or dizziness → gadolinium MRI internal auditory canals.",
        options: [
          { t: "No — MRI of the internal auditory canals is needed", ok: true, why: "The chapter's indication for MRI.", ref: "Tinnitus chapter [1]" },
          { t: "Yes — most tinnitus is harmless", ok: false, harm: 25, pit: "reassure", why: "Red flags change the plan." },
          { t: "Vitamin tablets for 6 more months", ok: false, harm: 20, pit: "drug", why: "No proven drug and delays diagnosis." },
          { t: "Syringe the ears", ok: false, harm: 10, why: "Canals are already clear." }
        ] },
      { type: "choose", tag: "Imaging", q: "Which imaging for which pattern?", sec: "invest",
        teach: "Gadolinium MRI IAC: unilateral tinnitus with hearing loss or dizziness. CT angiography (arterial + venous, bone) for pulsatile tinnitus. Tympanometry for effusion/clicking.",
        options: [
          { t: "MRI IAC for unilateral + hearing loss; CT angiography for pulsatile tinnitus", ok: true, why: "The chapter's imaging rules.", ref: "Tinnitus chapter [1]" },
          { t: "CT angiography for her", ok: false, harm: 10, why: "Her tinnitus isn't pulsatile." },
          { t: "Plain skull X-ray", ok: false, harm: 10, why: "Not in the chapter's work-up." },
          { t: "No imaging ever", ok: false, harm: 20, pit: "reassure", why: "Red-flag tinnitus needs imaging." }
        ] },
      { type: "choose", tag: "Pulsatile", q: "A different patient: obese young woman, bilateral pulsatile whooshing and headache.", sec: "populations",
        teach: "Bilateral pulsatile, headache, obese young woman → idiopathic intracranial hypertension. Red/blue mass behind drum → glomus tumour.",
        options: [
          { t: "Think idiopathic intracranial hypertension", ok: true, why: "The chapter's pattern for IIH.", ref: "Tinnitus chapter [1]" },
          { t: "Noise-induced loss", ok: false, harm: 10, why: "Pulsatile with headache suggests IIH." },
          { t: "Ménière disease", ok: false, harm: 10, why: "Ménière is episodic vertigo with fullness." },
          { t: "Ignore — pulsatile is normal", ok: false, harm: 20, pit: "reassure", why: "Pulsatile tinnitus is a red flag." }
        ] },
      { type: "choose", tag: "Ordinary", scene: "<p>A <b>65-year-old</b> has bilateral tinnitus with symmetrical age-related hearing loss, no red flags.</p>", q: "Help?", sec: "drugs",
        teach: "No specific drug — no proven medical therapy. Hearing aid ~50% relief; sound masking; CBT/retraining; less caffeine; treat anxiety/depression. Amitriptyline only for coexisting depression/insomnia.",
        options: [
          { t: "Hearing aid (~50% relief), sound therapy, CBT/retraining, less caffeine", ok: true, why: "The chapter's evidence-based options.", ref: "Tinnitus chapter [1]" },
          { t: "A specific tinnitus drug", ok: false, harm: 15, pit: "drug", why: "There is no proven drug therapy." },
          { t: "High-dose aspirin", ok: false, harm: 20, why: "High-dose aspirin can cause tinnitus." },
          { t: "Nothing can help", ok: false, harm: 10, why: "Several non-drug measures do help." }
        ] }
    ],
    debrief: `<ul><li>Audiometry for every patient; examine canals (wax), drums, nerves, listen for bruit.</li>
      <li><b>Red flags: unilateral, pulsatile, objective, bruit, neuro signs</b>.</li>
      <li>Unilateral + asymmetric loss → MRI IAC (schwannoma); pulsatile → CT angiography.</li>
      <li>No proven drug; hearing aid, sound therapy, CBT; review ototoxic drugs.</li></ul>`
  });

  /* ===================== 2. Septal perforation ===================== */
  add({
    id: "septum-perforation-spray-whistle-leprosy", chapter: "nasal-septum-disorders", chapterTitle: "Deviated nasal septum and septal perforation",
    title: "A whistling nose and crusts", teaser: "A 40-year-old woman has used a steroid nasal spray with a decongestant spray for 2 years. Her nose crusts, bleeds and whistles. She also has numb pale skin patches on her arm. A clinic offered septoplasty.", specialty: "ENT", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Look Beyond the Hole", diagnosis: "Septal perforation — spray-related, with leprosy to exclude",
    patient: "Woman, 40", setting: "ENT OPD, JDWNRH",
    vitals: { Perforation: "8 mm anterior", Crusts: "yes", Skin: "2 hypopigmented anaesthetic patches", Nerves: "thickened ulnar" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated leprosy damages nerves; continued sprays enlarge the hole." },
    objectives: [
      { t: "Causes", stages: [3, 4] },
      { t: "Investigate and treat", stages: [5, 6] },
      { t: "Deviated septum", stages: [7] }
    ],
    pitfalls: [
      { id: "systemic", t: "Missing a systemic cause." },
      { id: "spray", t: "Continuing the sprays." }
    ],
    intro: "<p>Crusting, bleeding, <b>whistling nose</b> after spray use — plus <b>numb skin patches</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sprays, picking, surgery, trauma, cocaine, systemic symptoms", a: "<b>Steroid + decongestant sprays 2 years; picks crusts; no nasal surgery or trauma; no cocaine; numb arm patches 1 year; no haemoptysis or haematuria.</b>", k: "key", min: 1, why: "Surgery, trauma, picking, sprays, cocaine, TB, syphilis, leprosy, GPA.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Rhinoscopy, saddle nose, skin, nerves, chest", a: "<b>8 mm anterior septal perforation with crusts; no saddle nose; two hypopigmented anaesthetic patches; thickened ulnar nerve; chest clear.</b>", k: "key", min: 1, why: "Leprosy and TB remain causes — check skin, nerves, chest.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Biopsy/culture of edge; ANCA, syphilis serology, ESR; slit-skin smear", tier: 3, tat: 240, a: "<b>Edge biopsy: chronic inflammation; ANCA negative; syphilis negative; ESR 30; slit-skin smear: acid-fast bacilli — leprosy.</b>", k: "key", why: "Biopsy/culture of edge; ANCA, syphilis, ESR.", sec: "invest" }
      ] },
      { type: "choose", tag: "Causes", multi: true, q: "Possible contributors here — select all.", sec: "ddx",
        teach: "Perforation causes: surgery, trauma, cautery, steroid ± decongestant sprays, picking, cocaine, TB, syphilis, leprosy, GPA. Spray-related perforations increasing. Women on steroid + decongestant sprays: higher risk.",
        options: [
          { t: "Steroid plus decongestant sprays", ok: true, why: "A listed and increasing cause.", ref: "Nasal septum chapter [2]" },
          { t: "Picking crusts", ok: true, why: "Picking is a listed cause.", ref: "Nasal septum chapter [2]" },
          { t: "Leprosy (anaesthetic patches, thick nerve)", ok: true, why: "Leprosy remains a regional cause.", ref: "Nasal septum chapter (Bhutan note)" },
          { t: "Deviated septum alone", ok: false, harm: 10, why: "Deviation doesn't cause perforation." }
        ] },
      { type: "choose", tag: "Septoplasty?", q: "Septoplasty for the perforation?", sec: "manage",
        teach: "Perforation: stop picking/sprays/cocaine; saline; mupirocin ointment; silicone button or flap repair. Septoplasty is for symptomatic deviation.",
        options: [
          { t: "No — stop sprays and picking, saline, mupirocin; button or flap repair if needed", ok: true, why: "The chapter's perforation management.", ref: "Nasal septum chapter [1][2]" },
          { t: "Yes — septoplasty fixes holes", ok: false, harm: 15, why: "Septoplasty is for deviation." },
          { t: "Continue both sprays", ok: false, harm: 20, pit: "spray", why: "Sprays caused the perforation." },
          { t: "Nasal cautery", ok: false, harm: 20, why: "Cautery is itself a cause." }
        ] },
      { type: "choose", tag: "Systemic", q: "Smear shows acid-fast bacilli.", sec: "populations",
        teach: "Leprosy and TB remain causes of septal destruction — check skin, nerves and chest. Systemic clues: saddle nose, haemoptysis, haematuria (GPA); skin patches (leprosy).",
        options: [
          { t: "Refer for leprosy treatment (multidrug therapy programme) and nerve care", ok: true, why: "STANDARD (not in chapter): leprosy treated through the national programme; chapter flags leprosy." },
          { t: "Ignore — the nose is the problem", ok: false, harm: 25, pit: "systemic", why: "Untreated leprosy damages nerves." },
          { t: "Steroid spray to heal it", ok: false, harm: 20, pit: "spray", why: "Sprays worsen perforation." },
          { t: "GPA treatment", ok: false, harm: 10, why: "ANCA is negative; smear shows leprosy." }
        ] },
      { type: "choose", tag: "Drugs", q: "For crusting at the perforation edges?", sec: "drugs",
        teach: "Saline spray/irrigation for crusting; mupirocin ointment to perforation edges; fluticasone nasal for rhinitis — warn re crusting.",
        options: [
          { t: "Saline irrigation and mupirocin ointment to the edges", ok: true, why: "The chapter's listed medicines.", ref: "Nasal septum chapter [1]" },
          { t: "More decongestant spray", ok: false, harm: 20, pit: "spray", why: "Decongestant sprays add to the damage." },
          { t: "Cocaine-based anaesthetic spray", ok: false, harm: 25, why: "Cocaine causes perforation." },
          { t: "Oral antibiotics for months", ok: false, harm: 15, why: "Long antibiotic courses are not listed." }
        ] },
      { type: "choose", tag: "Deviation", scene: "<p>A <b>35-year-old</b> has a deviated septum seen incidentally; no symptoms.</p>", q: "Plan?", sec: "manage",
        teach: "Deviation without symptoms: no treatment. Symptomatic: trial of fluticasone nasal for coexisting rhinitis, then septoplasty (evidence mixed). NOSE score. Children: septoplasty deferred until growth ends; septal haematoma after trauma — same-day drainage.",
        options: [
          { t: "No treatment — asymptomatic deviation is common and harmless", ok: true, why: "The chapter says no treatment without symptoms.", ref: "Nasal septum chapter [1]" },
          { t: "Septoplasty now", ok: false, harm: 15, why: "There are no symptoms to treat." },
          { t: "Lifelong decongestant spray", ok: false, harm: 20, pit: "spray", why: "Decongestants cause perforation." },
          { t: "CT sinuses for everyone", ok: false, harm: 10, why: "Only if sinus disease is suspected." }
        ] }
    ],
    debrief: `<ul><li>Perforation causes: surgery, trauma, cautery, <b>steroid ± decongestant sprays</b>, picking, cocaine, TB, syphilis, <b>leprosy</b>, GPA.</li>
      <li>Check skin, nerves, chest; biopsy edge, ANCA, syphilis, ESR.</li>
      <li>Stop sprays and picking; saline, mupirocin; button or flap repair.</li>
      <li>Asymptomatic deviation: no treatment; septal haematoma after trauma: same-day drainage.</li></ul>`
  });

  /* ===================== 3. Vertigo child ===================== */
  add({
    id: "vertigo-4y-brief-spells-vs-morning-vomit", chapter: "vertigo-child", chapterTitle: "Dizziness and vertigo in children",
    title: "A 4-year-old who suddenly clings and wobbles", teaser: "A 4-year-old girl has brief spells of clinging to her mother, looking frightened and unsteady, lasting under a minute, then playing normally. Her mother has migraines. A cousin, 7, has morning headaches with vomiting and a new wobbly walk.", specialty: "Paediatrics / Neurology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Brief Spells Well Child", diagnosis: "Benign paroxysmal vertigo of childhood (cousin: posterior fossa red flags)",
    patient: "Girl, 4 (and cousin, 7)", setting: "Paediatric OPD, regional referral hospital",
    vitals: { "Between spells": "well", Ears: "normal", Neuro: "normal", "Family history": "migraine" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A missed posterior fossa tumour worsens daily." },
    objectives: [
      { t: "Cause by age", stages: [3, 4] },
      { t: "Red flags", stages: [5, 6] },
      { t: "Treatment", stages: [7] }
    ],
    pitfalls: [
      { id: "sedate", t: "Long-term vestibular sedatives." },
      { id: "redflag", t: "Missing red flags." }
    ],
    intro: "<p>Brief frightened unsteady spells in a <b>well 4-year-old</b> with family migraine.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, triggers, headache, hearing, trauma, staring", a: "<b>Spells < 1 minute, sudden, several a month; no headache, hearing loss, head injury or staring; well between spells; mother has migraine.</b>", k: "key", min: 1, why: "Duration, triggers, headache, hearing, trauma, staring.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ears, nystagmus, gait, cerebellar signs, fundi", a: "<b>Ears normal; no nystagmus between spells; normal gait and cerebellar signs; fundi normal.</b>", k: "key", min: 1, why: "Middle-ear infections are common; examine ears and neurology.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None if typical; audiometry if hearing concern; EEG if staring; MRI for red flags", tier: 1, tat: 10, a: "<b>No tests needed — typical history, normal examination.</b>", k: "key", why: "Investigate only with hearing concern, staring or red flags.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Most likely cause?", sec: "glance",
        teach: "BPVC is commonest under 5: brief spells, well between. Vestibular migraine in older children and teenagers. BPVC is a migraine precursor.",
        options: [
          { t: "Benign paroxysmal vertigo of childhood", ok: true, why: "Brief spells in a well child under 5.", ref: "Vertigo child chapter (reviews)" },
          { t: "Labyrinthitis", ok: false, harm: 10, why: "Labyrinthitis lasts days with an ear infection." },
          { t: "BPPV", ok: false, harm: 10, why: "BPPV is positional, after trauma." },
          { t: "Epilepsy", ok: false, harm: 10, why: "There is no staring or jerking." }
        ] },
      { type: "choose", tag: "Link", q: "Why ask about the mother's migraine?", sec: "patho",
        teach: "BPVC is considered a migraine precursor. Vestibular migraine: headache, light sensitivity, family history.",
        options: [
          { t: "BPVC is a migraine precursor; family history supports it", ok: true, why: "The chapter links BPVC and migraine.", ref: "Vertigo child chapter (expert opinion)" },
          { t: "Migraine causes ear infections", ok: false, harm: 10, why: "Not a link in the chapter." },
          { t: "It's irrelevant", ok: false, harm: 10, why: "Family history supports the diagnosis." },
          { t: "It means a tumour", ok: false, harm: 15, why: "Migraine history is reassuring here." }
        ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Cousin, 7: morning headaches, vomiting, wobbly walk. Red flags — select all.", sec: "ddx",
        teach: "Morning vomiting, ataxia, headache → posterior fossa tumour → MRI. Fever, neck stiffness → meningitis. Staring/jerks → epilepsy → EEG.",
        options: [
          { t: "Morning vomiting with headache", ok: true, why: "A listed posterior fossa red flag.", ref: "Vertigo child chapter (expert opinion)" },
          { t: "New ataxia", ok: true, why: "Ataxia is a listed red flag.", ref: "Vertigo child chapter" },
          { t: "Needs MRI", ok: true, why: "The chapter advises MRI for red flags.", ref: "Vertigo child chapter" },
          { t: "Reassure like BPVC", ok: false, harm: 30, pit: "redflag", why: "Red flags need urgent imaging." }
        ] },
      { type: "choose", tag: "Other red", q: "Which other feature needs urgent action?", sec: "ddx",
        teach: "Fever, neck stiffness → meningitis. Staring/jerks → epilepsy (EEG).",
        options: [
          { t: "Fever with neck stiffness — think meningitis", ok: true, why: "This is a listed red flag in children.", ref: "Vertigo child chapter (expert opinion)" },
          { t: "Mild motion sickness in cars", ok: false, harm: 10, why: "Car motion sickness is not a red flag." },
          { t: "Dizziness on standing quickly", ok: false, harm: 10, why: "Orthostatic, usually benign." },
          { t: "A brief spell after spinning games", ok: false, harm: 10, why: "Dizziness after spinning is physiological." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment for the 4-year-old?", sec: "drugs",
        teach: "BPVC: reassure. Migraine: lifestyle, ibuprofen, ondansetron. BPPV: repositioning. Avoid long-term vestibular sedatives.",
        options: [
          { t: "Reassure; avoid long-term vestibular sedatives", ok: true, why: "The chapter's BPVC management.", ref: "Vertigo child chapter (reviews)" },
          { t: "Daily prochlorperazine for months", ok: false, harm: 20, pit: "sedate", why: "Avoid long-term vestibular sedatives." },
          { t: "MRI brain", ok: false, harm: 10, why: "There are no red flags to justify MRI." },
          { t: "Antibiotics", ok: false, harm: 10, why: "There is no ear infection to treat." }
        ] }
    ],
    debrief: `<ul><li>Under 5: <b>BPVC</b> (brief spells, well between) — reassure; migraine precursor.</li>
      <li>Teens: vestibular migraine; labyrinthitis with ear infection; BPPV after trauma.</li>
      <li><b>Red flags: morning vomiting, ataxia, headache → MRI</b>; fever + neck stiffness → meningitis; staring → EEG.</li>
      <li>Avoid long-term vestibular sedatives.</li></ul>`
  });

  /* ===================== 4. Varicose veins ===================== */
  add({
    id: "varicose-bleeding-vein-old-man-night", chapter: "varicose-veins-adult", chapterTitle: "Varicose Veins",
    title: "Blood pooling on the floor", teaser: "A 72-year-old man is brought in after his wife found blood pooling under his leg; a thin bluish bleb over a varicose vein on his ankle burst. A neighbour has tied a tight cloth tourniquet above the knee. He is pale.", specialty: "Vascular surgery / Emergency", hue: 220, level: 3, diff: 5, band: 6,
    badge: "Raise and Press", diagnosis: "Bleeding varicose vein",
    patient: "Man, 72", setting: "Emergency department, regional referral hospital",
    vitals: { HR: "112", BP: "98/60", Bleeding: "ongoing ooze", Hb: "pending" }, start: 55, target: 35,
    decay: { grace: 35, every: 5, drop: 3, why: "A bleeding varicose vein can rarely be fatal." },
    objectives: [
      { t: "First aid", stages: [3, 4] },
      { t: "Refer and prevent", stages: [5, 6] },
      { t: "Who to refer", stages: [7] }
    ],
    pitfalls: [
      { id: "tourniquet", t: "Using a tourniquet." },
      { id: "home", t: "Sending home without referral." }
    ],
    intro: "<p>A burst varicose bleb, <b>ongoing ooze, HR 112</b>, a <b>tourniquet</b> in place.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding history, varicose veins, anticoagulants, ulcers", a: "<b>Varicose veins for 20 years; thin bluish blebs at the ankle; bled once before; takes aspirin; no ulcer.</b>", k: "key", min: 1, why: "Bleeding from thin bluish blebs after minor trauma.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bleeding point, pulses, skin, tourniquet", a: "<b>Oozing bleb over a varicose vein above the inner ankle; brown pigmentation and eczema; pedal pulses present; cloth tourniquet above knee with dusky foot.</b>", k: "key", min: 1, why: "Find the bleeding point; check pulses and skin changes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb, group and save", tier: 1, tat: 30, a: "<b>Hb 9.8.</b>", k: "key", why: "Assess blood loss.", sec: "manage" }
      ] },
      { type: "choose", tag: "First aid", multi: true, q: "First aid — select all.", sec: "manage",
        teach: "Lie flat, raise the leg above heart level; firm direct pressure with a pad for 10 minutes; then firm bandage. Do not use a tourniquet. Refer the same day (NICE: immediately).",
        options: [
          { t: "Lie him flat and raise the leg above the heart", ok: true, why: "The chapter's first step.", ref: "Varicose veins chapter (NICE)" },
          { t: "Firm direct pressure with a pad for 10 minutes, then a firm bandage", ok: true, why: "Direct pressure stops the bleed.", ref: "Varicose veins chapter (NICE)" },
          { t: "Remove the tourniquet", ok: true, why: "The chapter says do not use a tourniquet.", ref: "Varicose veins chapter" },
          { t: "Keep the tourniquet on", ok: false, harm: 25, pit: "tourniquet", why: "Tourniquets are not used; the foot is dusky." }
        ] },
      { type: "choose", tag: "Danger", q: "How dangerous is this?", sec: "glance",
        teach: "Rarely fatal if unnoticed during sleep. Refer immediately.",
        options: [
          { t: "Rarely fatal if unnoticed during sleep — refer to surgery immediately", ok: true, why: "The chapter's warning and referral.", ref: "Varicose veins chapter (Merck; NICE)" },
          { t: "Trivial — send home", ok: false, harm: 25, pit: "home", why: "Needs immediate referral." },
          { t: "Only cosmetic", ok: false, harm: 20, pit: "home", why: "Bleeding veins can be fatal." },
          { t: "Antibiotics and home", ok: false, harm: 20, pit: "home", why: "This is not infection; refer to surgery." }
        ] },
      { type: "choose", tag: "Treat", q: "Definitive treatment pathway?", sec: "manage",
        teach: "Duplex-confirmed truncal reflux: endothermal ablation first; then foam sclerotherapy; then surgery (NICE). In Bhutan endovenous ablation limited — most have ligation and stripping. Compression after intervention ≤ 7 days.",
        options: [
          { t: "Duplex scan, then ablation, foam or surgery (in Bhutan usually ligation and stripping)", ok: true, why: "The chapter's NICE order with the Bhutan note.", ref: "Varicose veins chapter (NICE; Bhutan note)" },
          { t: "Stockings alone forever", ok: false, harm: 15, why: "Stockings aren't treatment when intervention is possible." },
          { t: "No investigation needed", ok: false, harm: 15, why: "Duplex finds reflux and plans treatment." },
          { t: "Compression for 6 months after surgery", ok: false, harm: 10, why: "No more than 7 days after intervention." }
        ] },
      { type: "choose", tag: "Skin", q: "His venous eczema?", sec: "drugs",
        teach: "Moisturise dry skin; treat venous eczema with emollient ± mild-to-moderate steroid. Advice: walking, calf exercises, raise legs, avoid standing still, weight loss.",
        options: [
          { t: "Emollient ± a mild-to-moderate topical steroid; leg elevation and walking", ok: true, why: "The chapter's skin care advice.", ref: "Varicose veins chapter" },
          { t: "Potent steroid under occlusion for months", ok: false, harm: 15, why: "Mild-to-moderate steroid is enough." },
          { t: "Scratch to relieve itch", ok: false, harm: 15, why: "Scratching damages fragile skin." },
          { t: "Nothing", ok: false, harm: 10, why: "Eczema should be treated." }
        ] },
      { type: "choose", tag: "Refer", q: "Which patient should be referred to vascular surgery?", sec: "populations",
        teach: "Refer: symptoms (ache, heaviness, itch, swelling), skin changes, superficial vein thrombosis, ulcer not healed in 2 weeks, healed ulcer. C1 thread veins: reassure. Venous ulcer: check arterial supply before compression.",
        options: [
          { t: "A cook with aching veins and brown, scaly skin above the inner ankle", ok: true, why: "Symptoms and skin changes meet NICE referral.", ref: "Varicose veins chapter (NICE CG168)" },
          { t: "A woman with thread veins only", ok: false, harm: 10, why: "C1 thread veins: reassure, cosmetic." },
          { t: "Compression bandage on an ulcer before checking pulses", ok: false, harm: 20, why: "Confirm arterial supply first." },
          { t: "Asymptomatic small veins", ok: false, harm: 10, why: "Refer small veins only if symptomatic." }
        ] }
    ],
    debrief: `<ul><li><b>Bleeding vein: lie flat, raise leg, firm pressure 10 min, bandage — no tourniquet</b>; refer immediately.</li>
      <li>Refer: symptoms, skin changes, SVT, ulcer &gt; 2 weeks or healed.</li>
      <li>Duplex → ablation → foam → surgery (Bhutan: mostly ligation/stripping); compression ≤ 7 days after.</li>
      <li>Venous eczema: emollient ± mild steroid; check pulses before compression.</li></ul>`
  });

  /* ===================== 5. Catheter care ===================== */
  add({
    id: "catheter-bph-cloudy-urine-no-fever-twoc", chapter: "urinary-catheter-care", chapterTitle: "Urinary catheter care and catheter-associated UTI",
    title: "Cloudy urine in the bag", teaser: "A 78-year-old man with BPH has had a long-term catheter for 4 months awaiting surgery. His family brings him because the urine in the bag is cloudy and smelly. He has no fever and feels well. A clinic sent a urine sample from the bag and wants to start antibiotics.", specialty: "Urology / General medicine", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Cloudy Is Not CAUTI", diagnosis: "Asymptomatic catheter bacteriuria (not CAUTI)",
    patient: "Man, 78", setting: "Medical OPD, district hospital",
    vitals: { Temp: "36.8", HR: "78", Confusion: "none", Bag: "on the floor above?" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Needless antibiotics breed resistance; the catheter itself is the risk." },
    objectives: [
      { t: "Bacteriuria or CAUTI", stages: [3, 4] },
      { t: "Care and removal", stages: [5, 6] },
      { t: "True CAUTI", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "Treating asymptomatic bacteriuria." },
      { id: "care", t: "Poor catheter care." }
    ],
    intro: "<p>Long-term catheter, <b>cloudy smelly urine, no fever</b>, feels well.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fever, rigors, loin pain, confusion, bypassing, bag handling", a: "<b>No fever, rigors, loin pain or confusion; no bypassing; family empties the bag by disconnecting it and hangs it on the bed rail above the bladder at night.</b>", k: "key", min: 1, why: "CAUTI features: fever, rigors, loin pain, confusion; check bag care.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Temperature, abdomen, loins, meatus, catheter, other sources", a: "<b>Afebrile; soft abdomen; no loin tenderness; meatus clean; catheter draining; chest clear.</b>", k: "key", min: 1, why: "Exclude CAUTI and other sepsis sources.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bag-sample culture (already sent)", tier: 1, tat: 60, a: "<b>Mixed growth of E. coli and Enterococcus.</b>", k: "key", why: "Culture only if symptomatic, from a new catheter or sampling port — not the bag.", sec: "invest" }
      ] },
      { type: "choose", tag: "Treat?", q: "Start antibiotics?", sec: "glance",
        teach: "Cloudy urine — don't treat. Asymptomatic bacteriuria: no symptoms. Bacteriuria rises daily with biofilm. Fever → CAUTI.",
        options: [
          { t: "No — asymptomatic bacteriuria; cloudy urine alone is not CAUTI", ok: true, why: "The chapter says don't treat cloudy urine.", ref: "Catheter care chapter (NICE; expert opinion)" },
          { t: "Yes — the culture is positive", ok: false, harm: 25, pit: "abx", why: "All long-term catheters grow bacteria." },
          { t: "Monthly prophylactic antibiotics", ok: false, harm: 20, pit: "abx", why: "Prophylactic antibiotics are not recommended (NICE)." },
          { t: "Bladder washouts with antibiotics", ok: false, harm: 20, pit: "abx", why: "No washouts or prophylaxis." }
        ] },
      { type: "choose", tag: "Sample", q: "What was wrong with the sample?", sec: "invest",
        teach: "Culture from a new catheter (or sampling port) only if symptomatic.",
        options: [
          { t: "Taken from the bag, and he had no symptoms", ok: true, why: "Sample from a new catheter or port, only if symptomatic.", ref: "Catheter care chapter (NICE)" },
          { t: "Nothing — bag samples are ideal", ok: false, harm: 15, why: "Bag urine is contaminated." },
          { t: "It should have been blood", ok: false, harm: 10, why: "Urine from the port if symptomatic." },
          { t: "Take samples weekly", ok: false, harm: 15, pit: "abx", why: "Culture only when the patient is symptomatic." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "Teach the family — select all.", sec: "manage",
        teach: "Closed system; bag below bladder; daily meatal soap and water; hand hygiene. Teach families bag care before discharge.",
        options: [
          { t: "Keep the system closed — empty via the tap, don't disconnect", ok: true, why: "A closed system reduces infection.", ref: "Catheter care chapter (NICE)" },
          { t: "Keep the bag below the bladder, never on the bed rail above", ok: true, why: "The bag must stay below the bladder.", ref: "Catheter care chapter (NICE)" },
          { t: "Daily meatal soap and water, hand hygiene", ok: true, why: "This is the listed daily hygiene.", ref: "Catheter care chapter (NICE; Bhutan note)" },
          { t: "Antiseptic washouts daily", ok: false, harm: 15, pit: "care", why: "The chapter says no bladder washouts." }
        ] },
      { type: "choose", tag: "Remove", q: "Can the catheter come out?", sec: "drugs",
        teach: "Review need daily; remove ASAP; prefer intermittent catheterisation. Tamsulosin: trial without catheter in BPH. Long-term catheters common in BPH awaiting surgery.",
        options: [
          { t: "Trial without catheter on tamsulosin; else intermittent catheterisation or expedite surgery", ok: true, why: "Remove ASAP; tamsulosin aids a trial without catheter.", ref: "Catheter care chapter (NICE; expert opinion)" },
          { t: "Leave it forever", ok: false, harm: 15, pit: "care", why: "Review need and remove ASAP." },
          { t: "Change it weekly with antibiotics", ok: false, harm: 15, pit: "abx", why: "No prophylactic antibiotics." },
          { t: "Larger balloon (30 mL)", ok: false, harm: 10, why: "Balloon 10 mL sterile water." }
        ] },
      { type: "choose", tag: "CAUTI", scene: "<p>Two weeks later he has <b>fever 38.9, rigors and confusion</b>.</p>", q: "Now?", sec: "populations",
        teach: "CAUTI: change catheter, culture (from new catheter), ceftriaxone (systemic) or nitrofurantoin (lower tract, not in CKD). Exclude other sepsis sources.",
        options: [
          { t: "CAUTI: change the catheter, culture from the new one, start ceftriaxone", ok: true, why: "The chapter's CAUTI management.", ref: "Catheter care chapter (expert opinion)" },
          { t: "Nitrofurantoin for systemic sepsis", ok: false, harm: 20, why: "Nitrofurantoin is lower-tract only, not for sepsis." },
          { t: "Culture from the old bag", ok: false, harm: 15, why: "Culture from a new catheter." },
          { t: "Reassure — cloudy urine again", ok: false, harm: 25, why: "Fever and confusion mean CAUTI." }
        ] }
    ],
    debrief: `<ul><li><b>Cloudy urine without symptoms = bacteriuria, not CAUTI — don't treat</b>.</li>
      <li>Culture only if symptomatic, from a new catheter or port.</li>
      <li>Closed system, bag below bladder, meatal hygiene; no washouts or prophylaxis.</li>
      <li>Review daily, remove ASAP (tamsulosin TWOC); CAUTI: change catheter, culture, ceftriaxone.</li></ul>`
  });
})();
