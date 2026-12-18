/* Clinical Quest cases, set 240 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — ear and airway judgement.
   Vestibular schwannoma (asymmetric hearing loss), cholesteatoma with danger signs, otosclerosis, drug ototoxicity on an
   MDR-TB regimen, post-intubation subglottic stenosis mislabelled as asthma. Every finding, threshold and dose is taken from
   the named chapter (js/pages/<chapter>.js); points not in the chapter are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Vestibular schwannoma ===================== */
  add({
    id: "vs-one-ear-tinnitus-discrimination", chapter: "vestibular-schwannoma", chapterTitle: "Vestibular schwannoma (acoustic neuroma)",
    title: "One ear going quiet", teaser: "A 52-year-old accountant has 18 months of slowly worsening right hearing and right-sided ringing. He can hear the phone but can't understand words on that side. Two clinics said 'age and wax'. Asymmetric hearing loss deserves an MRI.", specialty: "ENT", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Scan the Asymmetry", diagnosis: "Right vestibular schwannoma, small, intracanalicular",
    patient: "Man, 52", setting: "ENT clinic, JDWNRH",
    vitals: { BP: "128/80", HR: "70", Weber: "lateralises left", Rinne: "positive both" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A growing tumour compresses VII, VIII and later the brain stem." },
    objectives: [
      { t: "Suspect and confirm", stages: [3, 4] },
      { t: "Choose management", stages: [5, 6] },
      { t: "Special cases", stages: [7] }
    ],
    pitfalls: [
      { id: "noscan", t: "Not scanning asymmetric sensorineural loss." },
      { id: "overtreat", t: "Rushing a small stable tumour to surgery." }
    ],
    intro: "<p>A 52-year-old with <b>slowly progressive right hearing loss</b>, <b>right tinnitus</b>, and <b>poor word understanding</b> on that side.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hearing course, tinnitus, balance, face", a: "<b>Gradual right hearing loss 18 months, right tinnitus, mild unsteadiness in the dark. No facial numbness or weakness, no headache.</b>", k: "key", min: 1, why: "Unilateral progressive SNHL with tinnitus and imbalance is the picture.", sec: "presentation" },
        { t: "Vertigo attacks, family history", a: "No episodic vertigo; no family history of deafness or tumours.", k: "ok", min: 1, why: "Episodic vertigo suggests Ménière; family history raises NF2.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Otoscopy, tuning forks, cranial nerves", a: "<b>Drums normal. Weber to left, Rinne positive both — right sensorineural loss. Corneal reflex and facial movement normal.</b>", k: "key", min: 1, why: "Right SNHL with a normal drum; check V and VII.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pure-tone and speech audiometry", tier: 2, tat: 60, a: "<b>Right SNHL 40 dB; speech discrimination 48% — worse than the pure-tone loss explains.</b>", k: "key", why: "Poor discrimination out of proportion is a clue.", sec: "invest" },
        { t: "Gadolinium-enhanced MRI internal auditory canals", tier: 3, tat: 120, a: "8 mm enhancing right intracanalicular mass; no brain-stem compression; left normal.", k: "ok", why: "Gadolinium MRI confirms.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "What should have triggered imaging earlier?", sec: "glance",
        teach: "Every adult with asymmetric SNHL or one-sided tinnitus deserves MRI. Clue: speech discrimination worse than the pure-tone loss explains. Sudden SNHL — still scan.",
        options: [
          { t: "Asymmetric SNHL with one-sided tinnitus — MRI", ok: true, why: "Every adult with asymmetric SNHL deserves an MRI.", ref: "Vestibular schwannoma chapter [1] (Bhutan note)" },
          { t: "Nothing — age explains it", ok: false, harm: 20, pit: "noscan", why: "Age-related loss is symmetrical." },
          { t: "Wax removal is enough", ok: false, harm: 15, pit: "noscan", why: "Drums are normal; the loss is sensorineural." },
          { t: "CT without contrast", ok: false, harm: 10, why: "Gadolinium MRI is the confirming test." }
        ] },
      { type: "choose", tag: "Small", q: "8 mm, intracanalicular, serviceable hearing. Plan?", sec: "manage",
        teach: "Wait-and-scan — small, asymptomatic, non-growing: serial MRI. Many small tumours do not grow for years. Growing: radiosurgery or microsurgery by size, hearing, age. No drug shrinks sporadic tumours.",
        options: [
          { t: "Wait-and-scan with serial MRI; act if it grows", ok: true, why: "Many small tumours don't grow for years.", ref: "Vestibular schwannoma chapter [1] [2]" },
          { t: "Immediate translabyrinthine surgery", ok: false, harm: 20, pit: "overtreat", why: "Translabyrinthine destroys hearing; small stable tumours can be watched." },
          { t: "Steroids to shrink it", ok: false, harm: 15, why: "No drug shrinks sporadic tumours." },
          { t: "Discharge without follow-up", ok: false, harm: 20, why: "Serial MRI detects growth." }
        ] },
      { type: "choose", tag: "Growth", q: "Two years later it has grown to 18 mm, no brain-stem compression; he is 54 and fit.", sec: "manage",
        teach: "Stereotactic radiation — small/medium without significant brain-stem compression; older or unfit. Microsurgery — middle fossa/retrosigmoid (hearing preservation) or translabyrinthine (no useful hearing). Usually referral to India.",
        options: [
          { t: "Refer for radiosurgery or hearing-preserving microsurgery — MDT decision", ok: true, why: "Growing small/medium tumours need active treatment.", ref: "Vestibular schwannoma chapter [1]" },
          { t: "Keep watching indefinitely", ok: false, harm: 15, why: "Growth is the trigger for treatment." },
          { t: "Translabyrinthine though hearing is useful", ok: false, harm: 15, pit: "overtreat", why: "That approach sacrifices useful hearing." },
          { t: "Dexamethasone long term", ok: false, harm: 15, why: "Steroids are only for sudden SNHL per ENT." }
        ] },
      { type: "choose", tag: "Rehab", multi: true, q: "Rehabilitation after treatment — select all.", sec: "manage",
        teach: "Rehabilitation — facial nerve care, hearing aids/CROS, vestibular therapy.",
        options: [
          { t: "Facial nerve care", ok: true, why: "Facial nerve function can be affected.", ref: "Vestibular schwannoma chapter [1]" },
          { t: "Hearing aid or CROS aid", ok: true, why: "Restores access to sound on the affected side.", ref: "Vestibular schwannoma chapter [1]" },
          { t: "Vestibular therapy", ok: true, why: "Compensates for vestibular loss.", ref: "Vestibular schwannoma chapter [1]" },
          { t: "Bed rest for imbalance", ok: false, harm: 10, why: "Vestibular therapy, not rest, aids compensation." }
        ] },
      { type: "choose", tag: "Bilateral", scene: "<p>A <b>22-year-old</b> has <b>bilateral</b> vestibular schwannomas on MRI.</p>", q: "Meaning?", sec: "populations",
        teach: "Bilateral is the hallmark of NF2. Young: NF2 testing. Only-hearing ear: careful multidisciplinary decision.",
        options: [
          { t: "NF2 — genetic testing and multidisciplinary care", ok: true, why: "Bilateral tumours are the hallmark of NF2.", ref: "Vestibular schwannoma chapter [1]" },
          { t: "Coincidence; treat each separately", ok: false, harm: 15, why: "Bilateral tumours signal NF2." },
          { t: "Operate on both at once", ok: false, harm: 25, why: "Risks total deafness; needs careful MDT planning." },
          { t: "Ménière disease", ok: false, harm: 10, why: "MRI shows tumours, not Ménière." }
        ] }
    ],
    debrief: `<ul><li><b>Asymmetric SNHL or one-sided tinnitus</b> → gadolinium MRI.</li>
      <li>Speech discrimination worse than pure tones = clue.</li>
      <li><b>Small, stable:</b> wait-and-scan; <b>growing:</b> radiosurgery or microsurgery.</li>
      <li><b>Bilateral</b> = NF2.</li></ul>`
  });

  /* ===================== 2. Cholesteatoma ===================== */
  add({
    id: "chole-attic-smelly-ear-facial-weak", chapter: "cholesteatoma", chapterTitle: "Cholesteatoma",
    title: "Smelly ear, now a weak face", teaser: "A 19-year-old student has had a scanty foul-smelling right ear discharge for two years despite many drops. Today the right side of her face droops and she feels the room spinning when she presses the ear. This is no longer a clinic problem.", specialty: "ENT", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Danger Signs", diagnosis: "Attic cholesteatoma with facial palsy and labyrinthine fistula",
    patient: "Woman, 19", setting: "ENT emergency, JDWNRH",
    vitals: { Temp: "37.6", HR: "88", GCS: "15", "House-Brackmann": "III" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated complicated cholesteatoma can progress to meningitis or brain abscess." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Act on complications", stages: [5, 6] },
      { t: "Long term", stages: [7] }
    ],
    pitfalls: [
      { id: "drops", t: "More drops for a complicated cholesteatoma." },
      { id: "buds", t: "Cotton buds and wet ears." }
    ],
    intro: "<p>A 19-year-old with <b>two years of foul scanty discharge</b>, now <b>facial weakness</b> and <b>vertigo on pressing the ear</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Discharge, hearing, vertigo, face, headache, fever", a: "<b>Scanty foul discharge not cured by drops; reduced right hearing; facial droop since this morning; spinning when pressing the tragus. No headache, drowsiness or neck stiffness.</b>", k: "key", min: 1, why: "Vertigo and facial weakness are danger signs.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Otoscopy after cleaning, face, neck, behind the ear", a: "<b>Attic retraction with white keratin debris and a small aural polyp. Right lower motor neuron facial weakness. No postauricular swelling; neck supple.</b>", k: "key", min: 1, why: "Attic retraction with white debris is cholesteatoma.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Audiogram and high-resolution CT temporal bone", tier: 3, tat: 120, a: "<b>Conductive loss 35 dB. CT: attic soft-tissue mass eroding ossicles, dehiscent facial canal, lateral semicircular canal erosion; tegmen intact.</b>", k: "key", why: "CT maps ossicles, facial canal, labyrinth and tegmen.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is this?", sec: "ddx",
        teach: "Suspect: chronic foul scanty discharge not cured by drops, conductive deafness, attic retraction/white debris, aural polyp. Mucosal (safe) CSOM: central perforation, mucoid discharge.",
        options: [
          { t: "Attic cholesteatoma with complications", ok: true, why: "Classic signs plus facial palsy and fistula.", ref: "Cholesteatoma chapter [1]" },
          { t: "Mucosal (safe) CSOM", ok: false, harm: 15, why: "Safe CSOM has a central perforation and mucoid discharge." },
          { t: "Bell palsy unrelated to the ear", ok: false, harm: 20, why: "The facial palsy is from the eroded facial canal." },
          { t: "Otitis externa", ok: false, harm: 10, why: "The canal is not swollen; the problem is in the attic." }
        ] },
      { type: "choose", tag: "Now", multi: true, q: "Today — select all.", sec: "manage",
        teach: "Complications: urgent admission — IV antibiotics, imaging, neurosurgery/ENT. Ceftriaxone for serious complications, with surgery. Surgery is the only cure.",
        options: [
          { t: "Urgent admission under ENT", ok: true, why: "Danger signs mean urgent admission.", ref: "Cholesteatoma chapter [1]" },
          { t: "IV antibiotics (ceftriaxone)", ok: true, why: "Listed for serious complications with surgery.", ref: "Cholesteatoma chapter" },
          { t: "Early surgery — tympanomastoid exploration", ok: true, why: "Surgery is the only cure.", ref: "Cholesteatoma chapter [1] [2]" },
          { t: "New drops and review in 6 weeks", ok: false, harm: 25, pit: "drops", why: "Drops can't treat an eroding cholesteatoma." }
        ] },
      { type: "choose", tag: "Watch", q: "On the ward she becomes drowsy with fever 39 °C and neck stiffness.", sec: "manage",
        teach: "Advanced: meningitis or brain abscess. Complications: IV antibiotics, imaging, neurosurgery/ENT.",
        options: [
          { t: "Urgent brain imaging and neurosurgery/ENT; IV antibiotics continue", ok: true, why: "Suspect meningitis or abscess.", ref: "Cholesteatoma chapter [1]" },
          { t: "Paracetamol and observe", ok: false, harm: 30, why: "Intracranial infection needs urgent action." },
          { t: "Discharge on oral antibiotics", ok: false, harm: 30, why: "Drowsiness and neck stiffness are emergencies." },
          { t: "Ear syringing", ok: false, harm: 20, why: "Syringing is dangerous with a labyrinthine fistula." }
        ] },
      { type: "choose", tag: "Ear care", q: "Before and after surgery, advice?", sec: "manage",
        teach: "Before surgery: aural toilet, topical antibiotic drops for infection, NSAIDs; keep ear dry; no cotton buds. Topical quinolone (ciprofloxacin) drops; ibuprofen for pain.",
        options: [
          { t: "Keep the ear dry, no cotton buds; ciprofloxacin drops if infected; ibuprofen", ok: true, why: "The chapter's ear-care advice.", ref: "Cholesteatoma chapter [1]" },
          { t: "Swim to clean the ear", ok: false, harm: 15, pit: "buds", why: "Keep the ear dry; swimming wets it." },
          { t: "Clean with cotton buds daily", ok: false, harm: 15, pit: "buds", why: "The chapter says no cotton buds." },
          { t: "Gentamicin drops long term", ok: false, harm: 20, why: "Not the listed drops; gentamicin is ototoxic. STANDARD (not in chapter)." }
        ] },
      { type: "choose", tag: "Follow-up", q: "After surgery — follow-up?", sec: "manage",
        teach: "Second look at 6–12 months or MRI surveillance (non-echoplanar DW-MRI for residual/recurrent disease). Follow ≥ 5 years — recurrence 10–40%. Children: more aggressive and recur more.",
        options: [
          { t: "Second look at 6–12 months or DW-MRI; follow ≥ 5 years", ok: true, why: "Recurrence is 10–40%, so follow long.", ref: "Cholesteatoma chapter [1]" },
          { t: "Discharge after wound check", ok: false, harm: 20, why: "Recurrence is common after surgery." },
          { t: "CT every month", ok: false, harm: 10, why: "DW-MRI detects residual disease without radiation." },
          { t: "Antibiotic prophylaxis for 5 years", ok: false, harm: 10, why: "Surveillance, not prophylaxis." }
        ] }
    ],
    debrief: `<ul><li><b>Foul scanty discharge not cured by drops</b> + attic retraction/white debris = cholesteatoma.</li>
      <li><b>Danger signs</b> (vertigo, facial weakness, headache, fever, drowsiness) → urgent admission, IV antibiotics, imaging, surgery.</li>
      <li>Dry ear, no cotton buds.</li>
      <li>Follow ≥ 5 years; recurrence 10–40%.</li></ul>`
  });

  /* ===================== 3. Otosclerosis ===================== */
  add({
    id: "otoscl-young-mother-pregnancy-forks", chapter: "otosclerosis", chapterTitle: "Otosclerosis",
    title: "Hearing faded after pregnancy", teaser: "A 28-year-old mother noticed her left hearing worsen during pregnancy, now both ears. Oddly, she hears better in noisy places. Her father wore a hearing aid at 40. Drums look normal. A tuning fork answers the question.", specialty: "ENT", hue: 160, level: 3, diff: 5, band: 6,
    badge: "Fork It", diagnosis: "Bilateral otosclerosis, conductive",
    patient: "Woman, 28", setting: "ENT clinic, JDWNRH",
    vitals: { BP: "112/70", HR: "72", Drums: "normal", Tympanogram: "type A" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated hearing loss isolates a young mother; the cochlear form can progress." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Choose treatment", stages: [5, 6] },
      { t: "Mimics", stages: [7] }
    ],
    pitfalls: [
      { id: "glue", t: "Calling it glue ear and inserting grommets." },
      { id: "dose", t: "Bisphosphonate dosing error." }
    ],
    intro: "<p>A 28-year-old with <b>progressive bilateral hearing loss</b> worse after <b>pregnancy</b>, <b>family history</b>, <b>normal drums</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, noise, tinnitus, family, pregnancy", a: "<b>Left ear first 3 years ago, worse in pregnancy, now both. Hears better in noise. Mild tinnitus. Father had a hearing aid at 40.</b>", k: "key", min: 1, why: "Onset early adulthood, unilateral then bilateral, family history in half, pregnancy may accelerate, paracusis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Otoscopy and 512 Hz tuning forks", a: "<b>Normal drums. Rinne negative both (bone louder than air); Weber to the left (worse) ear.</b>", k: "key", min: 1, why: "Rinne negative and Weber to the worse ear = conductive loss.", sec: "invest" },
        { t: "Sclerae", a: "White sclerae.", k: "ok", min: 1, why: "Blue sclerae suggest osteogenesis imperfecta.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Audiogram and tympanometry", tier: 2, tat: 60, a: "<b>Bilateral conductive loss, air–bone gap 30 dB left, 20 dB right; type A tympanogram; absent stapedial reflexes.</b>", k: "key", why: "Air–bone gap with normal tympanogram excludes effusion.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Otosclerosis: normal drum, conductive loss, family history. Glue ear: effusion, flat tympanogram. Tympanosclerosis: white plaques. OI: blue sclerae, fractures. Superior canal dehiscence: conductive loss + vertigo with loud sounds.",
        options: [
          { t: "Otosclerosis — stapes fixation", ok: true, why: "Normal drum, normal tympanogram, conductive loss, family history.", ref: "Otosclerosis chapter [1] [2]" },
          { t: "Glue ear — insert grommets", ok: false, harm: 20, pit: "glue", why: "Tympanogram is type A, not flat." },
          { t: "Tympanosclerosis", ok: false, harm: 10, why: "No white plaques on the drum." },
          { t: "Osteogenesis imperfecta", ok: false, harm: 10, why: "White sclerae, no fractures." }
        ] },
      { type: "choose", tag: "Treat", q: "She asks for the safest first treatment.", sec: "manage",
        teach: "Hearing aid — effective, no surgical risk. Stapedotomy/stapedectomy with prosthesis — risks sensorineural loss, vertigo. Stapes surgery may need referral; a well-fitted hearing aid is a safe first choice.",
        options: [
          { t: "Well-fitted hearing aid; stapedotomy later is an option", ok: true, why: "Effective with no surgical risk.", ref: "Otosclerosis chapter [1] (Bhutan note)" },
          { t: "Bilateral stapedectomy the same day", ok: false, harm: 25, why: "Risk of bilateral sensorineural loss." },
          { t: "Grommets", ok: false, harm: 20, pit: "glue", why: "There is no middle-ear effusion." },
          { t: "Steroid course", ok: false, harm: 10, why: "Steroids do not treat stapes fixation." }
        ] },
      { type: "choose", tag: "Surgery risk", multi: true, q: "She considers stapedotomy. Counsel — select all.", sec: "manage",
        teach: "Stapedotomy/stapedectomy risks: sensorineural loss, vertigo. Far-advanced: cochlear implant.",
        options: [
          { t: "Risk of sensorineural hearing loss", ok: true, why: "A listed risk of stapes surgery.", ref: "Otosclerosis chapter [1]" },
          { t: "Risk of vertigo", ok: true, why: "A listed risk of stapes surgery.", ref: "Otosclerosis chapter [1]" },
          { t: "Operate on the worse ear first, one at a time", ok: true, why: "STANDARD (not in chapter): never both ears together." },
          { t: "Surgery is risk-free", ok: false, harm: 20, why: "Sensorineural loss and vertigo are risks." }
        ] },
      { type: "choose", tag: "Adjunct", scene: "<p>Years later, audiometry shows a <b>falling bone line</b> (cochlear progression). ENT considers a bisphosphonate.</p>", q: "Which order is a dangerous error?", sec: "drugs",
        teach: "Medical adjunct to slow cochlear progression: sodium fluoride 20–75 mg/day in studies; alendronate 10 mg daily or 70 mg weekly; risedronate 5 mg daily or 35 mg weekly; zoledronate IV 4 mg yearly.",
        options: [
          { t: "Alendronate 70 mg DAILY (weekly dose given every day)", ok: true, why: "70 mg is weekly only; daily is a sevenfold overdose. Oesophageal risk is STANDARD (not in chapter)." },
          { t: "Alendronate 70 mg weekly", ok: false, harm: 10, why: "70 mg weekly is a listed regimen." },
          { t: "Alendronate 10 mg daily", ok: false, harm: 10, why: "10 mg daily is a listed regimen." },
          { t: "Zoledronate 4 mg IV yearly", ok: false, harm: 10, why: "4 mg yearly is a listed regimen." }
        ] },
      { type: "choose", tag: "Advanced", q: "Far-advanced mixed loss, aids no longer help. Option?", sec: "manage",
        teach: "Far-advanced: cochlear implant.",
        options: [
          { t: "Cochlear implant assessment", ok: true, why: "Listed for far-advanced otosclerosis.", ref: "Otosclerosis chapter [2]" },
          { t: "Stronger tuning fork testing", ok: false, harm: 10, why: "Testing does not treat hearing loss." },
          { t: "Nothing helps", ok: false, harm: 15, why: "Cochlear implants help far-advanced cases." },
          { t: "Grommets", ok: false, harm: 15, pit: "glue", why: "No effusion; grommets don't help." }
        ] }
    ],
    debrief: `<ul><li><b>Normal drum + conductive loss + family history</b>, early adult → otosclerosis.</li>
      <li>Rinne negative, Weber to worse ear; type A tympanogram (not glue ear).</li>
      <li><b>Hearing aid</b> first; stapedotomy risks SNHL and vertigo.</li>
      <li>Alendronate 70 mg is <b>weekly</b>; far-advanced → cochlear implant.</li></ul>`
  });

  /* ===================== 4. Ototoxicity ===================== */
  add({
    id: "ototox-mdrtb-amikacin-no-audiogram", chapter: "ototoxicity", chapterTitle: "Drug-induced ototoxicity",
    title: "Deaf on the injectable", teaser: "A 34-year-old on an injectable MDR-TB regimen with amikacin says the TV seems quiet and her ears ring. No baseline audiogram was done. Her creatinine has doubled. Symptoms are a late warning.", specialty: "Infectious disease", hue: 100, level: 3, diff: 5, band: 6,
    badge: "Baseline Audiogram", diagnosis: "Aminoglycoside (amikacin) ototoxicity with renal impairment",
    patient: "Woman, 34", setting: "MDR-TB ward, JDWNRH",
    vitals: { Creatinine: "142 µmol/L (was 70)", "Amikacin trough": "high", Weight: "48 kg", BP: "110/70" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Each further dose deepens permanent hearing loss." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "Prevent in neonates", stages: [7] }
    ],
    pitfalls: [
      { id: "continue", t: "Continuing the ototoxic drug unchanged." },
      { id: "nobaseline", t: "No baseline or serial audiometry." }
    ],
    intro: "<p>A 34-year-old on <b>amikacin</b> for MDR-TB with <b>hearing loss, tinnitus</b>, <b>doubled creatinine</b>, no baseline audiogram.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hearing, tinnitus, balance, other drugs", a: "<b>Ringing both ears and trouble hearing the TV for 2 weeks; no imbalance. Also given IV furosemide for ankle swelling last week.</b>", k: "key", min: 1, why: "Combinations (loop diuretics) and renal failure raise risk.", sec: "presentation" },
        { t: "Family deafness after antibiotics", a: "Her brother became deaf after injections as a baby.", k: "ok", min: 1, why: "Suggests a familial m.1555A>G variant.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Otoscopy, tuning forks, gait, oscillopsia", a: "<b>Normal drums; bilateral sensorineural pattern; gait normal; no oscillopsia.</b>", k: "key", min: 1, why: "Amikacin causes profound hearing loss with balance spared.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pure-tone audiometry (high frequency), drug level, renal function", tier: 2, tat: 60, a: "<b>Bilateral high-frequency SNHL 50 dB above 4 kHz. Amikacin trough high; creatinine 142.</b>", k: "key", why: "High frequencies are lost first; levels and renal function guide action.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Cause?", sec: "patho",
        teach: "Amikacin, kanamycin: profound permanent hearing loss, balance spared. Risk: dose, duration, renal failure, combinations, lifetime dose, MT-RNR1 variant. Hair cells — high frequencies first.",
        options: [
          { t: "Amikacin ototoxicity worsened by renal impairment and loop diuretic", ok: true, why: "Renal failure and combinations raise risk.", ref: "Ototoxicity chapter [1] [2]" },
          { t: "Presbycusis", ok: false, harm: 10, why: "She is 34; onset on treatment." },
          { t: "Vestibular schwannoma", ok: false, harm: 10, why: "The loss is bilateral, not one-sided." },
          { t: "TB meningitis", ok: false, harm: 15, why: "There are no meningitic features." }
        ] },
      { type: "choose", tag: "Act", multi: true, q: "Actions — select all.", sec: "manage",
        teach: "No specific treatment; stop or switch the drug if possible. Monitor levels; lowest dose; avoid combinations. Hearing aids, cochlear implant; vestibular rehabilitation.",
        options: [
          { t: "Stop or switch amikacin with the MDR-TB team", ok: true, why: "Stopping is the only way to limit further damage.", ref: "Ototoxicity chapter [1]" },
          { t: "Stop the IV furosemide if possible", ok: true, why: "Loop diuretics add ototoxicity.", ref: "Ototoxicity chapter [1]" },
          { t: "Refer for hearing aids", ok: true, why: "Rehabilitation for permanent loss.", ref: "Ototoxicity chapter" },
          { t: "Continue amikacin unchanged to finish the course", ok: false, harm: 30, pit: "continue", why: "Further doses deepen permanent deafness." }
        ] },
      { type: "choose", tag: "Prevent", q: "What should have happened at the start?", sec: "invest",
        teach: "Baseline and serial audiometry — symptoms unreliable; monitor levels; lowest dose. Patients on long injectable MDR-TB regimens and cisplatin should have baseline and monitoring audiometry.",
        options: [
          { t: "Baseline then serial audiometry, levels and renal monitoring", ok: true, why: "Symptoms are unreliable and late.", ref: "Ototoxicity chapter [1] (Bhutan note)" },
          { t: "Ask about symptoms weekly only", ok: false, harm: 20, pit: "nobaseline", why: "Symptoms appear after damage is done." },
          { t: "Audiogram only at the end", ok: false, harm: 20, pit: "nobaseline", why: "Too late to change course." },
          { t: "Nothing can be monitored", ok: false, harm: 15, pit: "nobaseline", why: "Audiometry and levels can be monitored." }
        ] },
      { type: "choose", tag: "Which drugs", q: "Which pair is usually reversible?", sec: "drugs",
        teach: "Aspirin, quinine: usually reversible. Cisplatin, carboplatin: bilateral permanent SNHL. Streptomycin: vestibular > cochlear. Neomycin most cochleotoxic.",
        options: [
          { t: "Aspirin and quinine", ok: true, why: "The chapter lists these as usually reversible.", ref: "Ototoxicity chapter [1]" },
          { t: "Cisplatin and carboplatin", ok: false, harm: 10, why: "These cause permanent bilateral SNHL." },
          { t: "Amikacin and kanamycin", ok: false, harm: 10, why: "These cause profound permanent loss." },
          { t: "Neomycin and streptomycin", ok: false, harm: 10, why: "These are permanent aminoglycoside injuries." }
        ] },
      { type: "choose", tag: "Neonate", scene: "<p>Her <b>newborn</b> develops sepsis. The family history suggests <b>m.1555A>G</b>.</p>", q: "Antibiotic choice?", sec: "populations",
        teach: "Carriers of m.1555A>G: cephalosporin-based regimen (cefotaxime) instead of gentamicin. Neonates: gentamicin common; genotype if possible. Gentamicin first-line for neonatal sepsis in Bhutan.",
        options: [
          { t: "Cefotaxime-based regimen instead of gentamicin", ok: true, why: "Avoid aminoglycosides in m.1555A>G carriers.", ref: "Ototoxicity chapter [2]" },
          { t: "Standard gentamicin", ok: false, harm: 25, why: "A single dose can deafen a carrier." },
          { t: "Amikacin instead", ok: false, harm: 25, why: "Amikacin is also an aminoglycoside." },
          { t: "No antibiotics", ok: false, harm: 30, why: "Neonatal sepsis must be treated." }
        ] }
    ],
    debrief: `<ul><li><b>Aminoglycosides, cisplatin, IV loop diuretics</b>; renal failure and combinations raise risk.</li>
      <li><b>Baseline and serial audiometry</b> — symptoms are late.</li>
      <li>Stop or switch; hearing rehabilitation.</li>
      <li><b>m.1555A>G:</b> cefotaxime instead of gentamicin.</li></ul>`
  });

  /* ===================== 5. Laryngotracheal stenosis ===================== */
  add({
    id: "sgs-post-icu-asthma-stridor", chapter: "laryngotracheal-stenosis", chapterTitle: "Laryngotracheal and subglottic stenosis",
    title: "'Asthma' after ICU", teaser: "A 38-year-old was intubated for 12 days after a road accident four months ago. Since discharge he gets breathless climbing stairs and makes a noise breathing in. He has been given two inhalers. They do nothing.", specialty: "ENT", hue: 220, level: 3, diff: 5, band: 6,
    badge: "Scope, Not Inhalers", diagnosis: "Post-intubation subglottic stenosis",
    patient: "Man, 38", setting: "ENT clinic, JDWNRH",
    vitals: { SpO2: "96%", RR: "22", PEF: "190 L/min", Stridor: "biphasic on exertion" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A narrowing airway can close suddenly with a cold or secretions." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "asthma", t: "Treating stridor as asthma." },
      { id: "airway", t: "Missing severe airway distress." }
    ],
    intro: "<p>A 38-year-old <b>4 months after 12 days of intubation</b>, with <b>exertional breathlessness and inspiratory noise</b>, not helped by inhalers.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Breathing pattern, voice, ICU details", a: "<b>Breathless on stairs, noisy breathing in and out, no wheeze variability, no response to salbutamol. Voice slightly hoarse. Intubated 12 days with a size 8.5 tube.</b>", k: "key", min: 1, why: "Stridor weeks after ICU intubation; 'asthma' not responding to bronchodilators.", sec: "presentation" },
        { t: "Nose, ears, kidneys, joints", a: "No nasal crusting, ear or nose cartilage pain, haematuria or joint pain.", k: "ok", min: 1, why: "Screens for GPA and relapsing polychondritis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stridor, recession, tracheal tug, tracheostomy scar", a: "<b>Biphasic stridor on exertion; no tracheal tug or recession at rest; no tracheostomy scar.</b>", k: "key", min: 1, why: "Tug and recession signal severity.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Flexible laryngoscopy/bronchoscopy, flow-volume loop, CT neck", tier: 3, tat: 120, a: "<b>Mobile cords; circumferential subglottic narrowing ~60% (Myer–Cotton grade II), 1 cm long. Flattened flow-volume loop. ANCA negative.</b>", k: "key", why: "Endoscopy grades; CT shows length; ANCA screens for GPA.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Causes: intubation/tracheostomy (~half), GPA, relapsing polychondritis, trauma, idiopathic. Cuff pressure exceeds mucosal perfusion → ischaemia, scarring of cricoid ring. iSGS 42% misdiagnosed as asthma. Bilateral vocal fold paralysis: immobile cords.",
        options: [
          { t: "Post-intubation subglottic stenosis", ok: true, why: "Prolonged intubation with a large tube; endoscopy confirms.", ref: "Laryngotracheal stenosis chapter [1] [2]" },
          { t: "Asthma — step up inhalers", ok: false, harm: 25, pit: "asthma", why: "No response to bronchodilators; endoscopy shows stenosis." },
          { t: "Bilateral vocal fold paralysis", ok: false, harm: 10, why: "The vocal cords are mobile." },
          { t: "GPA", ok: false, harm: 10, why: "ANCA negative and no systemic features." }
        ] },
      { type: "choose", tag: "Treat", q: "Grade II, 1 cm long. Treatment?", sec: "manage",
        teach: "Endoscopic: laser/cold knife + balloon dilation, steroid/mitomycin — grade I, some II, mild III, < 1.5 cm. Open resection/reconstruction for higher grade or longer stenosis.",
        options: [
          { t: "Endoscopic laser/cold knife with balloon dilation ± topical mitomycin", ok: true, why: "Short, low-grade stenosis suits endoscopic treatment.", ref: "Laryngotracheal stenosis chapter [2]" },
          { t: "Open tracheal resection first", ok: false, harm: 15, why: "Open surgery is for higher grade or longer stenosis." },
          { t: "Long-term oral steroids alone", ok: false, harm: 15, why: "Steroids give only temporary relief." },
          { t: "Higher dose inhaled salbutamol", ok: false, harm: 20, pit: "asthma", why: "Bronchodilators don't open a scar." }
        ] },
      { type: "choose", tag: "Adjuncts", multi: true, q: "Adjuncts — select all that are listed.", sec: "drugs",
        teach: "Adjuncts: inhaled steroid, co-trimoxazole, saline nebs, omeprazole if reflux. Dexamethasone for temporary relief/peri-procedure. Mitomycin C topical at surgery.",
        options: [
          { t: "Omeprazole if reflux contributes", ok: true, why: "Listed adjunct when reflux contributes.", ref: "Laryngotracheal stenosis chapter [1]" },
          { t: "Saline nebulisers", ok: true, why: "Saline nebs are a listed adjunct.", ref: "Laryngotracheal stenosis chapter [1]" },
          { t: "Dexamethasone peri-procedure for temporary relief", ok: true, why: "Listed for temporary relief.", ref: "Laryngotracheal stenosis chapter" },
          { t: "Systemic mitomycin tablets", ok: false, harm: 20, why: "Mitomycin is applied topically at surgery only." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p>Before surgery he catches a cold: <b>stridor at rest, tracheal tug, recession, SpO₂ 88%</b>.</p>", q: "Action?", sec: "manage",
        teach: "Severe distress: emergency airway/tracheostomy. Dexamethasone may give temporary relief.",
        options: [
          { t: "Emergency airway team — tracheostomy may be needed; dexamethasone for temporary relief", ok: true, why: "Severe distress needs a secured airway.", ref: "Laryngotracheal stenosis chapter [1]" },
          { t: "Salbutamol nebs and wait", ok: false, harm: 30, pit: "airway", why: "Mechanical obstruction will not respond." },
          { t: "Sedate for comfort", ok: false, harm: 30, pit: "airway", why: "Sedation can cause complete obstruction." },
          { t: "Send to clinic next week", ok: false, harm: 30, pit: "airway", why: "This is an airway emergency." }
        ] },
      { type: "choose", tag: "Prevent", q: "What prevents this in ICU?", sec: "populations",
        teach: "Keep ETT cuff pressure checked in ICU and choose appropriate tube size. Larger tubes and long intubation raise risk. Any patient with stridor weeks after ICU intubation should be scoped, not given inhalers.",
        options: [
          { t: "Check cuff pressure, choose appropriate tube size, minimise intubation time", ok: true, why: "Cuff ischaemia and large tubes cause stenosis.", ref: "Laryngotracheal stenosis chapter (Bhutan note) [2]" },
          { t: "Use the largest tube possible", ok: false, harm: 20, why: "Larger tubes raise stenosis risk." },
          { t: "Never check cuff pressure", ok: false, harm: 20, why: "Cuff pressure above perfusion causes ischaemia." },
          { t: "Give inhalers to all post-ICU breathlessness", ok: false, harm: 20, pit: "asthma", why: "Scope stridor after ICU instead." }
        ] }
    ],
    debrief: `<ul><li><b>Stridor weeks after ICU intubation</b> → scope, not inhalers.</li>
      <li>Grade I–II, &lt; 1.5 cm → endoscopic laser/dilation ± mitomycin; longer/higher → open.</li>
      <li><b>Severe distress</b> → emergency airway/tracheostomy.</li>
      <li>Prevent: cuff pressure checks, right tube size.</li></ul>`
  });
})();
