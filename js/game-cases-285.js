/* Clinical Quest cases, set 285 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — skin, habits, feet and eyes.
   A newborn in three blankets near the bukhari with clear neck blisters (and a febrile floppy neonate with pustules —
   sepsis first), a 12-year-old with bitten, infected nails (habit reversal, not scolding), pale patches on a child's
   cheeks (test sensation — leprosy), an arch nodule in a man with Dupuytren's (no surgery), and a 46-year-old
   teacher holding the register at arm's length (and a man whose blur doesn't improve with pinhole). Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Miliaria ===================== */
  add({
    id: "miliaria-10d-blankets-vs-febrile-pustules", chapter: "miliaria", chapterTitle: "Miliaria (Heat Rash, Prickly Heat)",
    title: "Tiny blisters on a wrapped newborn", teaser: "A 10-day-old baby wrapped in three blankets beside the bukhari has tiny clear blisters on the neck and chest. She is afebrile and feeding well. Grandmother has applied thick ointment and talcum powder. Another neonate on the ward has pustules, fever and is floppy.", specialty: "Neonatology / Dermatology", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Unwrap to Cotton", diagnosis: "Miliaria crystallina (second baby: sepsis until proven otherwise)",
    patient: "Newborn, 10 days (and another neonate)", setting: "Postnatal ward, district hospital",
    vitals: { Temp: "37.2 °C", Feeding: "well", Lesions: "clear drop-like vesicles", "Other baby": "febrile, floppy" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Overheating continues; a septic neonate is missed." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Danger", stages: [7] }
    ],
    pitfalls: [
      { id: "occlude", t: "Occlusive treatment." },
      { id: "sepsis", t: "Missing sepsis." }
    ],
    intro: "<p>Clear <b>drop-like vesicles</b> on a newborn wrapped in <b>three blankets</b> near the bukhari.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Clothing, heat, feeding, fever, what has been applied", a: "<b>Three blankets; cot beside the bukhari; feeding well; no fever; thick ointment and talc applied.</b>", k: "key", min: 1, why: "Heat, overdressing, occlusion; is the baby well?", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lesions, sites, temperature, tone", a: "<b>Tiny clear superficial vesicles that rupture easily on neck and chest; afebrile; good tone; no satellite lesions.</b>", k: "key", min: 1, why: "Crystallina: clear drop-like vesicles; exclude ill baby, candida.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swab?", tier: 1, tat: 10, a: "<b>Not needed — baby is well.</b>", k: "key", why: "Clinical; swab pustules only if the baby is unwell.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Diagnosis?", sec: "glance",
        teach: "Crystallina: uppermost epidermis, clear drop-like vesicles, neonates. Rubra: mid-epidermis, prickly red papules. Pustulosa: pustules, neonates. Profunda: deep, painful papules.",
        options: [
          { t: "Miliaria crystallina", ok: true, why: "Clear superficial vesicles in an overwrapped newborn.", ref: "Miliaria chapter [1]" },
          { t: "Erythema toxicum", ok: false, harm: 10, why: "That has blotchy red macules with central papules." },
          { t: "Chickenpox", ok: false, harm: 10, why: "No fever or lesions in different stages." },
          { t: "Neonatal candida", ok: false, harm: 10, why: "No satellite lesions; well baby." }
        ] },
      { type: "choose", tag: "Why", q: "Why does it happen?", sec: "patho",
        teach: "Heat + occlusion → sweating → sweat duct blocked → sweat leaks into skin → vesicles/papules.",
        options: [
          { t: "Heat and occlusion block sweat ducts, trapping sweat in the skin", ok: true, why: "This is the mechanism the chapter gives.", ref: "Miliaria chapter [1]" },
          { t: "An infection", ok: false, harm: 10, why: "It's blocked sweat ducts." },
          { t: "An allergy to milk", ok: false, harm: 10, why: "Heat and occlusion are the cause." },
          { t: "Too little clothing", ok: false, harm: 15, pit: "occlude", why: "Overdressing is what causes it." }
        ] },
      { type: "choose", tag: "Manage", multi: true, q: "Management — select all.", sec: "manage",
        teach: "Cool and dry the skin; loose light cotton; fan; avoid occlusive clothing, thick ointments and powders; unwrap to a single cotton layer; room comfortable.",
        options: [
          { t: "Unwrap to a single light cotton layer; move the cot from the bukhari", ok: true, why: "This cools the baby's skin.", ref: "Miliaria chapter [1][2] (Bhutan note)" },
          { t: "Stop the thick ointment and talcum powder", ok: true, why: "Avoid ointments and powders.", ref: "Miliaria chapter [1][2]" },
          { t: "Keep the room comfortable", ok: true, why: "Avoid sweating conditions.", ref: "Miliaria chapter [1]" },
          { t: "Add more blankets to 'sweat it out'", ok: false, harm: 20, pit: "occlude", why: "Overheating causes miliaria." }
        ] },
      { type: "choose", tag: "Older", scene: "<p>A <b>bedbound febrile adult</b> has itchy prickling red papules on the back.</p>", q: "Treatment?", sec: "drugs",
        teach: "Rubra (prickly heat): itchy red papules; bedbound/febrile adults on the back. Itchy rash: hydrocortisone 1% (NEML); cool and dry.",
        options: [
          { t: "Cool, dry skin, turn regularly, hydrocortisone 1% for itch", ok: true, why: "The chapter's miliaria rubra plan.", ref: "Miliaria chapter [1]" },
          { t: "Thick paraffin ointment", ok: false, harm: 15, pit: "occlude", why: "Occlusive ointments worsen it." },
          { t: "Potent steroid for weeks", ok: false, harm: 15, why: "Hydrocortisone 1% is enough." },
          { t: "Antibiotics", ok: false, harm: 10, why: "Miliaria is not an infection." }
        ] },
      { type: "choose", tag: "Danger", q: "The febrile, floppy neonate with pustules?", sec: "populations",
        teach: "Pustules in a febrile, floppy neonate: not miliaria until sepsis excluded. Neonatal pustular infections/candida: ill baby, satellite lesions. Swab pustules if unwell.",
        options: [
          { t: "Not miliaria until sepsis is excluded — full sepsis work-up and treatment", ok: true, why: "An ill neonate with pustules is sepsis until proven otherwise.", ref: "Miliaria chapter (scenario)" },
          { t: "Miliaria pustulosa — unwrap", ok: false, harm: 30, pit: "sepsis", why: "A febrile floppy baby needs sepsis excluded." },
          { t: "Hydrocortisone cream", ok: false, harm: 25, pit: "sepsis", why: "A cream misses possible sepsis." },
          { t: "Review tomorrow", ok: false, harm: 30, pit: "sepsis", why: "Waiting is a dangerous delay." }
        ] }
    ],
    debrief: `<ul><li>Miliaria: <b>heat + occlusion block sweat ducts</b>; crystallina (clear vesicles, neonates), rubra (prickly red), pustulosa, profunda.</li>
      <li>Cool and dry, single cotton layer, away from the bukhari; <b>no thick ointments or powders</b>.</li>
      <li>Itchy (older): hydrocortisone 1%.</li>
      <li><b>Pustules in a febrile floppy neonate = sepsis until excluded</b>.</li></ul>`
  });

  /* ===================== 2. Nail biting ===================== */
  add({
    id: "nailbite-12y-paronychia-habit-reversal", chapter: "nail-biting-habits", chapterTitle: "Nail biting and other repetitive habits",
    title: "Bitten, sore fingertips", teaser: "A 12-year-old boy bites his nails to the quick while reading, gaming and before exams. Two fingers have red, swollen nail folds. His parents scold and smack his hands, which makes it worse. He is anxious about school.", specialty: "Paediatrics / Mental health", hue: 150, level: 3, diff: 5, band: 6,
    badge: "Habit Reversal", diagnosis: "Nail biting (body-focused repetitive behaviour) with paronychia",
    patient: "Boy, 12", setting: "Paediatric OPD, district hospital",
    vitals: { Nails: "short, ragged", Paronychia: "2 fingers", Teeth: "chipped incisor", Anxiety: "present" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Scolding increases tension; infection and nail damage continue." },
    objectives: [
      { t: "Understand", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Medicines and mimics", stages: [7] }
    ],
    pitfalls: [
      { id: "punish", t: "Nagging or punishment." },
      { id: "miss", t: "Missing a comorbidity or mimic." }
    ],
    intro: "<p>Nail biting while <b>reading, gaming and before exams</b>; parents <b>scold and smack</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "When, triggers, awareness, attempts to stop, distress, anxiety, tics", a: "<b>Automatic while reading and gaming; focused when tense before exams; wants to stop but can't; embarrassed; anxious about school; no tics or obsessions.</b>", k: "key", min: 1, why: "Triggers, awareness, attempts, distress; screen anxiety, ADHD, OCD, tics.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nails, folds, lips, teeth", a: "<b>Short ragged nails; two red swollen nail folds; chipped incisor.</b>", k: "key", min: 1, why: "Examine nails (paronychia), lips, cheeks, teeth.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Anxiety screen", tier: 1, tat: 15, a: "<b>Mild anxiety.</b>", k: "key", why: "Screen for anxiety, ADHD, OCD, tics.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Why", q: "Why does he keep biting?", sec: "patho",
        teach: "Behaviours may be automatic (without awareness — reading, screens) or focused (to relieve tension or an urge); relief and gratification reinforce them.",
        options: [
          { t: "Tension relief and automatic habit reinforce the behaviour", ok: true, why: "The chapter's automatic/focused model.", ref: "Nail biting chapter (Merck)" },
          { t: "Naughtiness", ok: false, harm: 15, pit: "punish", why: "It's a tension-relief habit." },
          { t: "Vitamin deficiency", ok: false, harm: 10, why: "That is not the mechanism involved." },
          { t: "Obsessions", ok: false, harm: 10, why: "BFRBs aren't obsession-driven." }
        ] },
      { type: "choose", tag: "Disorder?", q: "When is it a disorder?", sec: "glance",
        teach: "Body-focused repetitive behaviours: common in children and teens; disorder if distress or harm (paronychia, nails, teeth).",
        options: [
          { t: "When it causes distress or harm — as here, with paronychia and a chipped tooth", ok: true, why: "Distress and harm define disorder.", ref: "Nail biting chapter (Merck)" },
          { t: "Never — always normal", ok: false, harm: 10, why: "Harm makes it a disorder." },
          { t: "Only in adults", ok: false, harm: 10, why: "Common in children and teens." },
          { t: "Whenever it happens once", ok: false, harm: 10, why: "Distress or harm defines disorder." }
        ] },
      { type: "choose", tag: "HRT", multi: true, q: "Habit reversal — select all.", sec: "manage",
        teach: "Awareness (record when/where); competing response (clench fists or hold an object for 1 minute when the urge comes); stimulus control (short nails, plasters, fidget toy, bitter varnish); social support — gently prompt and praise, no scolding; treat anxiety/ADHD.",
        options: [
          { t: "Record when and where it happens (awareness)", ok: true, why: "First step of habit reversal.", ref: "Nail biting chapter (Merck: HRT)" },
          { t: "Competing response: clench fists or hold an object for 1 minute when the urge comes", ok: true, why: "Listed competing response.", ref: "Nail biting chapter (expert opinion)" },
          { t: "Keep nails short; fidget toy; family prompts gently and praises", ok: true, why: "Stimulus control and social support.", ref: "Nail biting chapter (expert opinion)" },
          { t: "Smack his hands each time", ok: false, harm: 20, pit: "punish", why: "Punishment increases tension." }
        ] },
      { type: "choose", tag: "Paronychia", q: "His red swollen nail folds?", sec: "populations",
        teach: "Harm: paronychia, nails, teeth. Treat anxiety if present; school counsellors can teach habit reversal. STANDARD (not in chapter): warm soaks; antibiotics if spreading.",
        options: [
          { t: "Treat the paronychia (STANDARD: warm soaks ± antibiotic if spreading) and address his school anxiety", ok: true, why: "Harm and comorbid anxiety need treatment." },
          { t: "Ignore it", ok: false, harm: 15, pit: "miss", why: "The infected folds need care." },
          { t: "Remove all nails", ok: false, harm: 25, why: "Nail removal is grossly inappropriate." },
          { t: "Bitter varnish on infected folds only", ok: false, harm: 10, why: "The infection itself must be treated." }
        ] },
      { type: "choose", tag: "Medicine", q: "Medicines for a severe adult case?", sec: "drugs",
        teach: "No high-quality studies; by analogy with trichotillomania, N-acetylcysteine, memantine, SSRIs (fluoxetine) or clomipramine may be considered for severe cases. OCD: obsessions drive compulsions; tics: sudden brief movements; self-harm: intent to hurt.",
        options: [
          { t: "Evidence is weak; NAC or an SSRI may be considered for severe cases alongside habit reversal", ok: true, why: "The chapter's cautious medicine position.", ref: "Nail biting chapter (Merck)" },
          { t: "Antipsychotics first-line", ok: false, harm: 25, why: "Antipsychotics are not supported here." },
          { t: "Medicine instead of habit reversal for all", ok: false, harm: 15, why: "Habit reversal is first-line." },
          { t: "Diazepam daily", ok: false, harm: 25, why: "Not indicated; dependence risk." }
        ] }
    ],
    debrief: `<ul><li>BFRBs (nail biting, cheek chewing): <b>automatic or tension-relieving</b>; disorder if distress or harm.</li>
      <li><b>Habit reversal</b>: awareness, competing response, stimulus control, gentle social support.</li>
      <li><b>No nagging or punishment</b>; treat paronychia; screen anxiety, ADHD, OCD, tics.</li>
      <li>Medicines (NAC, SSRI) only for severe cases — weak evidence.</li></ul>`
  });

  /* ===================== 3. Pityriasis alba ===================== */
  add({
    id: "palba-8y-cheeks-test-sensation-leprosy", chapter: "pityriasis-alba", chapterTitle: "Pityriasis alba (white patches on the face in children)",
    title: "White patches on her cheeks", teaser: "An 8-year-old girl with eczema has several pale, finely scaly patches with blurred edges on her cheeks, more obvious after summer. Her family asks for deworming tablets and vitamins. A 10-year-old boy has a single pale patch on his arm that feels numb.", specialty: "Dermatology", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Test Sensation", diagnosis: "Pityriasis alba (second child: suspected leprosy)",
    patient: "Girl, 8 (and boy, 10)", setting: "Skin OPD, district hospital",
    vitals: { Patches: "pale, fine scale, ill-defined", Sensation: "normal", Eczema: "flexures", Boy: "numb patch" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Needless worry and drugs; a leprosy case is missed." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Exclude leprosy", stages: [7] }
    ],
    pitfalls: [
      { id: "worms", t: "Unneeded drugs." },
      { id: "miss", t: "Missing leprosy." }
    ],
    intro: "<p>Pale, <b>finely scaly, ill-defined</b> patches on the cheeks of a child with eczema.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, season, itch, eczema, previous rash, family contacts", a: "<b>Several months; paler after summer, drier in winter; minimal itch; eczema; no previous rash; no leprosy contacts.</b>", k: "key", min: 1, why: "Seasons, atopy, prior rash; exposure history.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Patches, edges, sensation (cotton wisp), nerves, Wood lamp", a: "<b>Five pale patches 1–3 cm, fine scale, blurred edges; sensation normal; no thick nerves; flexural eczema; Wood lamp no enhancement.</b>", k: "key", min: 1, why: "Test sensation in every hypopigmented patch; Wood lamp no enhancement.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "KOH if trunk scale (none here)", tier: 1, tat: 10, a: "<b>Not needed on the face.</b>", k: "key", why: "Pityriasis versicolor is truncal and KOH positive.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Pityriasis alba: low-grade eczema in ~5% of children aged 3–16, prominent in dark skin; ill-defined pale finely scaly patches on cheeks/chin; minimal itch; ~1 year. Vitiligo: chalk-white, sharp edge, no scale.",
        options: [
          { t: "Pityriasis alba", ok: true, why: "Ill-defined pale scaly cheek patches with normal sensation in an atopic child.", ref: "Pityriasis alba chapter (DermNet)" },
          { t: "Vitiligo", ok: false, harm: 10, why: "Vitiligo is chalk-white with sharp edges and no scale." },
          { t: "Pityriasis versicolor", ok: false, harm: 10, why: "That's truncal and KOH positive." },
          { t: "Worm infestation", ok: false, harm: 15, pit: "worms", why: "Worms don't cause these patches." }
        ] },
      { type: "choose", tag: "Stages", q: "How do the patches evolve?", sec: "patho",
        teach: "Slightly scaly pink patch → hypopigmented with fine scale → pale macule, no scale → resolution. Pale more obvious in summer.",
        options: [
          { t: "Pink scaly → pale scaly → pale smooth → resolves", ok: true, why: "These are the chapter's stages.", ref: "Pityriasis alba chapter (DermNet)" },
          { t: "Spreads to the whole body", ok: false, harm: 10, why: "The patches resolve with time." },
          { t: "Becomes leprosy", ok: false, harm: 10, why: "It's a mild eczema, not leprosy." },
          { t: "Permanent", ok: false, harm: 10, why: "The course is about a year." }
        ] },
      { type: "choose", tag: "Manage", multi: true, q: "Management — select all.", sec: "manage",
        teach: "Reassure — mild eczema that fades; emollient (white soft paraffin) daily; avoid harsh soaps; sunscreen/hat to reduce contrast; hydrocortisone 1% BD 1–2 weeks if pink/itchy; tacrolimus alternative.",
        options: [
          { t: "Reassure — a mild eczema that fades", ok: true, why: "The chapter's main message.", ref: "Pityriasis alba chapter (DermNet)" },
          { t: "Daily white soft paraffin; avoid harsh soaps", ok: true, why: "This is the emollient care advised.", ref: "Pityriasis alba chapter" },
          { t: "Sun hat or sunscreen to reduce contrast", ok: true, why: "High-altitude sun makes patches more visible.", ref: "Pityriasis alba chapter (DermNet)" },
          { t: "Deworming and vitamins", ok: false, harm: 15, pit: "worms", why: "Worms and vitamins are not the cause." }
        ] },
      { type: "choose", tag: "Steroid", q: "A pink itchy patch?", sec: "drugs",
        teach: "Hydrocortisone 1% cream BD for 1–2 weeks if inflamed (NEML); tacrolimus 0.1% alternative (specialist).",
        options: [
          { t: "Hydrocortisone 1% twice daily for 1–2 weeks", ok: true, why: "The chapter's short mild steroid course.", ref: "Pityriasis alba chapter (DermNet; NEML)" },
          { t: "Clobetasol on the face for months", ok: false, harm: 25, why: "Potent facial steroid causes atrophy." },
          { t: "Hydrocortisone 10% cream", ok: false, harm: 20, why: "This is tenfold the 1% strength." },
          { t: "Antifungal cream", ok: false, harm: 10, why: "Pityriasis alba is not fungal." }
        ] },
      { type: "choose", tag: "Numb patch", q: "The 10-year-old's single numb pale patch?", sec: "populations",
        teach: "Leprosy (indeterminate/tuberculoid): reduced sensation, thick nerve — test sensation in every hypopigmented patch.",
        options: [
          { t: "Suspect leprosy — examine nerves and refer for confirmation and treatment", ok: true, why: "A numb hypopigmented patch is leprosy until proven otherwise.", ref: "Pityriasis alba chapter (ddx)" },
          { t: "Pityriasis alba — moisturise", ok: false, harm: 25, pit: "miss", why: "Pityriasis alba has normal sensation." },
          { t: "Vitiligo — reassure", ok: false, harm: 25, pit: "miss", why: "Numbness points to leprosy." },
          { t: "Hydrocortisone", ok: false, harm: 20, pit: "miss", why: "Hydrocortisone alone misses leprosy." }
        ] }
    ],
    debrief: `<ul><li>Pityriasis alba: low-grade eczema in ~5% of children; <b>pale, fine scale, ill-defined</b> cheek patches; ~1 year.</li>
      <li><b>Test sensation in every pale patch</b> — numb = leprosy; vitiligo is chalk-white, sharp, no scale.</li>
      <li>Reassure, emollient, sun hat; hydrocortisone 1% BD 1–2 weeks if pink/itchy.</li>
      <li>No deworming or vitamins for the patches.</li></ul>`
  });

  /* ===================== 4. Plantar fibromatosis ===================== */
  add({
    id: "ledderhose-50-dupuytren-arch-no-surgery", chapter: "plantar-fibromatosis", chapterTitle: "Plantar Fibromatosis (Ledderhose Disease)",
    title: "A lump in the arch of the foot", teaser: "A 50-year-old man with Dupuytren nodules in his palm notices a firm lump in the arch of his foot that aches after long walks. He is worried it is cancer and asks to have it cut out. His neighbour has a rapidly enlarging deep foot mass.", specialty: "Orthopaedics", hue: 60, level: 3, diff: 5, band: 6,
    badge: "Offload, Don't Cut", diagnosis: "Plantar fibromatosis (Ledderhose) (neighbour: image for sarcoma)",
    patient: "Man, 50 (and neighbour)", setting: "Orthopaedic OPD, regional referral hospital",
    vitals: { Nodule: "firm, medial arch, 1.5 cm", Toes: "straighten", Palm: "4th ray nodule", Neighbour: "rapidly enlarging" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Unnecessary surgery risks recurrence; a sarcoma is missed." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Atypical lump", stages: [7] }
    ],
    pitfalls: [
      { id: "cut", t: "Early surgery." },
      { id: "miss", t: "Missing a sarcoma." }
    ],
    intro: "<p>A firm <b>arch nodule</b> aching after walks in a man with <b>palmar Dupuytren nodules</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Growth, pain, toes, hands, diabetes, alcohol", a: "<b>Slow-growing over a year; aches after long walks; toes straighten; palm nodule; drinks alcohol; not diabetic.</b>", k: "key", min: 1, why: "Associations: palmar nodules, diabetes, epilepsy, alcohol; pain on weight-bearing.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (foot dorsiflexed).", hint: "Each step takes about 1 minute.", items: [
        { t: "Nodule, fascia, size, depth, palm", a: "<b>Firm 1.5 cm nodule in the medial plantar fascia, clearer with dorsiflexion; not deep or fixed; palm nodule at the 4th MCP.</b>", k: "key", min: 1, why: "Examine with the foot dorsiflexed; look for palmar nodules.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Imaging?", tier: 1, tat: 10, a: "<b>Not needed — typical clinical diagnosis.</b>", k: "key", why: "Clinical diagnosis; image only if atypical.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Plantar fibromatosis: benign proliferation of plantar fascia; firm nodules in the arch; most also have palmar nodules (4th MCP). Plantar fasciitis: heel pain on first steps, no lump.",
        options: [
          { t: "Plantar fibromatosis (Ledderhose disease)", ok: true, why: "Firm fascial arch nodule with palmar Dupuytren.", ref: "Plantar fibromatosis chapter [1]" },
          { t: "Plantar fasciitis", ok: false, harm: 10, why: "Heel pain on first steps, no lump." },
          { t: "Ganglion", ok: false, harm: 10, why: "Ganglia are soft and fluctuant." },
          { t: "Sarcoma", ok: false, harm: 15, why: "Small, slow, superficial, typical — not sarcoma features." }
        ] },
      { type: "choose", tag: "Nature", q: "What is it?", sec: "patho",
        teach: "Benign proliferative neoplasia of the plantar fascia: fibroblast proliferation → nodules → pressure pain on standing.",
        options: [
          { t: "A benign fibroblast proliferation of the plantar fascia — not cancer", ok: true, why: "The chapter's description.", ref: "Plantar fibromatosis chapter [1]" },
          { t: "A malignant tumour", ok: false, harm: 15, why: "Plantar fibromatosis is benign." },
          { t: "An infection", ok: false, harm: 10, why: "Fibroblast proliferation." },
          { t: "A bone spur", ok: false, harm: 10, why: "The nodule lies in the fascia." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "No treatment if painless; pressure pain: orthoses redistributing pressure (soft insoles with a cut-out); steroid injection into the nodule may be tried; simple analgesia.",
        options: [
          { t: "Reassure — benign, not cancer", ok: true, why: "The chapter's reassurance.", ref: "Plantar fibromatosis chapter (Bhutan note)" },
          { t: "Soft cushioned insole with a cut-out under the nodule", ok: true, why: "The cut-out offloads pressure.", ref: "Plantar fibromatosis chapter [1]" },
          { t: "Steroid injection into the nodule if still painful", ok: true, why: "An injection may be tried if painful.", ref: "Plantar fibromatosis chapter [1]" },
          { t: "Excise it now as he asks", ok: false, harm: 20, pit: "cut", why: "Surgery causes recurrence and painful scars." }
        ] },
      { type: "choose", tag: "Surgery", q: "Why avoid surgery?", sec: "drugs",
        teach: "Surgery only for severe disability — recurrence, painful scars and loss of arch are common. Simple analgesia: paracetamol, ibuprofen (NEML).",
        options: [
          { t: "Recurrence, painful scars and loss of the arch are common", ok: true, why: "The chapter's surgical warning.", ref: "Plantar fibromatosis chapter [1]" },
          { t: "Surgery is curative", ok: false, harm: 15, pit: "cut", why: "Recurrence after surgery is common." },
          { t: "Surgery is always first-line", ok: false, harm: 15, pit: "cut", why: "Only for severe disability." },
          { t: "Opioids instead", ok: false, harm: 15, why: "Simple analgesia suffices." }
        ] },
      { type: "choose", tag: "Atypical", q: "The neighbour's rapidly enlarging deep foot mass?", sec: "populations",
        teach: "Soft-tissue sarcoma: rapid growth, large, deep — image (ultrasound or MRI if atypical); rapidly enlarging foot mass → imaging and referral.",
        options: [
          { t: "Image (ultrasound/MRI) and refer — exclude sarcoma", ok: true, why: "Rapid, deep growth is atypical.", ref: "Plantar fibromatosis chapter" },
          { t: "Insole and reassure", ok: false, harm: 25, pit: "miss", why: "Atypical lumps need imaging." },
          { t: "Steroid injection", ok: false, harm: 20, pit: "miss", why: "The mass must be imaged first." },
          { t: "Review in a year", ok: false, harm: 25, pit: "miss", why: "Waiting is a dangerous delay." }
        ] }
    ],
    debrief: `<ul><li>Ledderhose: <b>benign plantar fascia nodules</b>, best seen with the foot dorsiflexed; most have palmar Dupuytren.</li>
      <li>Painless: no treatment. Painful: <b>offloading insole</b>, steroid injection, simple analgesia.</li>
      <li><b>Avoid surgery</b> — recurrence, painful scars, arch loss.</li>
      <li>Rapid, large, deep foot mass → image and refer (sarcoma).</li></ul>`
  });

  /* ===================== 5. Refractive error ===================== */
  add({
    id: "presbyopia-46-arms-length-pinhole", chapter: "refractive-error", chapterTitle: "Refractive Error and Presbyopia",
    title: "Holding the register at arm's length", teaser: "A 46-year-old teacher in Mongar holds the register at arm's length to read. Distance vision is 6/6 in each eye. A 60-year-old man with diabetes has blurred distance vision 6/24 in one eye that does not improve with a pinhole.", specialty: "Ophthalmology", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Pinhole Logic", diagnosis: "Presbyopia (second patient: non-refractive loss — refer)",
    patient: "Teacher, 46 (and man, 60)", setting: "Eye OPD, district hospital",
    vitals: { "Distance VA": "6/6 each", Near: "blurred", "Man VA": "6/24", Pinhole: "no improvement" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Reading difficulty persists; a treatable eye disease is missed." },
    objectives: [
      { t: "Type", stages: [3, 4] },
      { t: "Correct", stages: [5, 6] },
      { t: "Not refractive", stages: [7] }
    ],
    pitfalls: [
      { id: "wrong", t: "Wrong lens or plan." },
      { id: "miss", t: "Missing non-refractive loss." }
    ],
    intro: "<p>Near blur at <b>46</b> with <b>6/6 distance vision</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Near vs distance, onset, headache, eye pain, diabetes", a: "<b>Near blur for a year, worse in dim light; distance fine; eyestrain; no pain, redness or sudden loss; not diabetic.</b>", k: "key", min: 1, why: "Near blur from early/mid 40s = presbyopia; exclude red flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Acuity each eye, pinhole, near vision, red reflex", a: "<b>6/6 each eye distance; near vision poor; normal red reflexes.</b>", k: "key", min: 1, why: "Visual acuity each eye, then pinhole.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Near refraction", tier: 2, tat: 60, a: "<b>Needs a plus reading add.</b>", k: "key", why: "Refer for near refraction.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Type?", sec: "glance",
        teach: "Myopia: distance blur, concave (minus). Hyperopia: blur worse near, convex (plus). Astigmatism: blur all distances, cylinder. Presbyopia: lens loses flexibility; near blur from early/mid 40s; plus lens for near.",
        options: [
          { t: "Presbyopia", ok: true, why: "Near blur at 46 with normal distance vision.", ref: "Refractive error chapter [1]" },
          { t: "Myopia", ok: false, harm: 10, why: "Myopia blurs distance, not near." },
          { t: "Astigmatism", ok: false, harm: 10, why: "Astigmatism blurs at all distances." },
          { t: "Cataract", ok: false, harm: 10, why: "Distance is 6/6; red reflex normal." }
        ] },
      { type: "choose", tag: "Why", q: "Why does near vision fail at this age?", sec: "patho",
        teach: "Cornea and lens bend light to focus on retina; presbyopia: lens loses flexibility with age.",
        options: [
          { t: "The lens loses flexibility and can no longer focus up close", ok: true, why: "This is the mechanism the chapter gives.", ref: "Refractive error chapter [1]" },
          { t: "The eye becomes too long", ok: false, harm: 10, why: "A long eye describes myopia." },
          { t: "Retinal damage", ok: false, harm: 10, why: "Distance acuity is normal." },
          { t: "Too much reading", ok: false, harm: 10, why: "It's age-related lens change." }
        ] },
      { type: "choose", tag: "Correct", q: "Correction?", sec: "manage",
        teach: "Presbyopia: plus lenses for near — separate, bifocal or varifocal; refer for near refraction or give plus reading glasses. Screen breaks for eyestrain.",
        options: [
          { t: "Plus reading glasses — separate, bifocal or varifocal", ok: true, why: "The chapter's presbyopia correction.", ref: "Refractive error chapter [1]" },
          { t: "Minus lenses", ok: false, harm: 15, pit: "wrong", why: "Minus lenses correct myopia." },
          { t: "Eye drops", ok: false, harm: 10, pit: "wrong", why: "No medicines for routine correction." },
          { t: "Cataract surgery", ok: false, harm: 20, pit: "wrong", why: "There is no cataract to operate on." }
        ] },
      { type: "choose", tag: "Prescription", multi: true, q: "Reading OD −4.50 +2.50 × 90 — select all true.", sec: "drugs",
        teach: "OD = right eye, OS = left; first number sphere (minus myopia, plus hyperopia), then cylinder and axis. Anisometropia > ~3 D difference → aniseikonia.",
        options: [
          { t: "OD means the right eye", ok: true, why: "This is the chapter's notation.", ref: "Refractive error chapter [1]" },
          { t: "−4.50 is the sphere — myopia", ok: true, why: "A minus sphere means myopia.", ref: "Refractive error chapter [1]" },
          { t: "+2.50 × 90 is cylinder and axis — astigmatism", ok: true, why: "This is cylinder with axis.", ref: "Refractive error chapter [1]" },
          { t: "OD means the left eye", ok: false, harm: 10, why: "OS, not OD, is the left eye." }
        ] },
      { type: "choose", tag: "Not refractive", q: "The diabetic man: 6/24, no pinhole improvement?", sec: "populations",
        teach: "Does not improve with pinhole → cataract, retina, optic nerve — refer. Diabetes → diabetic retinopathy or fluctuating sugar; refract when sugar stable. Children: screen; anisometropia/high hyperopia risk amblyopia.",
        options: [
          { t: "Not refractive — refer to eye team (cataract, diabetic retinopathy, optic nerve)", ok: true, why: "No pinhole improvement means non-refractive.", ref: "Refractive error chapter" },
          { t: "Prescribe stronger glasses", ok: false, harm: 25, pit: "miss", why: "Glasses won't fix non-refractive loss." },
          { t: "Reading glasses", ok: false, harm: 20, pit: "miss", why: "His problem is distance and non-refractive." },
          { t: "Reassure — ageing", ok: false, harm: 25, pit: "miss", why: "He needs a full eye examination." }
        ] }
    ],
    debrief: `<ul><li>Blur that <b>improves with pinhole</b> is refractive; glasses fix it.</li>
      <li>Myopia (minus), hyperopia (plus), astigmatism (cylinder), <b>presbyopia (plus for near, from early/mid 40s)</b>.</li>
      <li>OD right, OS left; sphere, cylinder, axis.</li>
      <li><b>No pinhole improvement → refer</b> (cataract, retina, optic nerve); children: screen, amblyopia risk.</li></ul>`
  });
})();
