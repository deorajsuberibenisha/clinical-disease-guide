/* Clinical Quest cases, set 278 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — voice, speech, teeth, neck and
   nutrition. Sensitive teeth from charcoal brushing and soft drinks (and a lingering-pain mimic), a teacher's
   strangled voice that is laryngeal dystonia (not stress), a 4-year-old who stammers, a child's midline neck lump
   (thyroglossal cyst, Sistrunk) versus a 50-year-old's lateral lump, and zinc for a stunted child with diarrhoea and
   a perioral rash. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js);
   points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Tooth sensitivity ===================== */
  add({
    id: "toothwear-charcoal-cola-sensitivity", chapter: "tooth-wear-sensitivity", chapterTitle: "Tooth Wear and Sensitive Teeth (Dentine Hypersensitivity)",
    title: "Cold water makes his teeth zing", teaser: "A 27-year-old man has sharp, brief pain in several teeth with cold water and air that stops at once. He scrubs hard twice a day with a hard brush and charcoal powder, and drinks three bottles of cola daily. He also has heartburn most nights.", specialty: "Dental", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Short Sharp Stops", diagnosis: "Dentine hypersensitivity from abrasion and erosion",
    patient: "Man, 27", setting: "Dental department, district hospital",
    vitals: { Pain: "brief, stops with stimulus", Gums: "receded", Enamel: "glassy, cupped", Caries: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued abrasion and acid wear destroy tooth tissue." },
    objectives: [
      { t: "Diagnose and exclude", stages: [3, 4] },
      { t: "Remove causes and desensitise", stages: [5, 6] },
      { t: "Mimics", stages: [7] }
    ],
    pitfalls: [
      { id: "cause", t: "Ignoring the causes." },
      { id: "wrong", t: "Wrong treatment or technique." }
    ],
    intro: "<p>Short sharp pain with cold that <b>stops at once</b>; hard brushing with <b>charcoal</b>, daily cola, reflux.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain duration, triggers, brushing, diet, reflux, grinding", a: "<b>Pain lasts seconds and stops with the stimulus; hard brush with charcoal powder; three colas daily; night heartburn; no grinding reported.</b>", k: "key", min: 1, why: "Short pain that stops = sensitivity; abrasion, acid drinks, reflux are causes.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Recession, cervical notches, enamel surface, caries, cracks", a: "<b>Gum recession with exposed cervical dentine; shallow notches; glassy cupped enamel and palatal enamel loss; no cavities; bite test negative.</b>", k: "key", min: 1, why: "Exposed dentine; erosion signs (glassy, cupped, palatal loss); exclude caries and cracks.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Air blast/probe; bite test; BEWE score", tier: 1, tat: 15, a: "<b>Air blast reproduces brief pain at exposed dentine; BEWE sum 11.</b>", k: "key", why: "Air blast reproduces sensitivity; BEWE ≥ 9 → find cause, fluoride, monitor.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Dentine hypersensitivity: short sharp pain to cold, air, sweet, touch that stops when the stimulus stops. Causes: erosion (acid — drinks, reflux), abrasion (overbrushing, abrasive pastes), attrition (bruxism), recession.",
        options: [
          { t: "Dentine hypersensitivity from abrasion and acid erosion", ok: true, why: "Brief pain, exposed dentine, charcoal brushing and acid.", ref: "Tooth wear chapter [1]" },
          { t: "Irreversible pulpitis", ok: false, harm: 15, pit: "wrong", why: "Pulpitis pain lingers; his stops at once." },
          { t: "Caries", ok: false, harm: 10, why: "No cavities are seen on examination." },
          { t: "Cracked tooth", ok: false, harm: 10, why: "Bite test negative; several teeth affected." }
        ] },
      { type: "choose", tag: "BEWE", q: "BEWE sum 11 means?", sec: "invest",
        teach: "BEWE per sextant; sum ≥ 9 → find cause, fluoride, monitor; ≥ 14 high risk. In adults over 20 some wear (BEWE 1) is normal.",
        options: [
          { t: "Moderate risk — find the cause, use fluoride and monitor (≥ 14 is high risk)", ok: true, why: "The chapter's BEWE thresholds.", ref: "Tooth wear chapter [2][3]" },
          { t: "Normal for age", ok: false, harm: 10, why: "A sum of 11 exceeds the ≥ 9 action level." },
          { t: "Needs crowns on every tooth", ok: false, harm: 15, pit: "wrong", why: "Remove causes and monitor first." },
          { t: "Highest risk — extract", ok: false, harm: 20, pit: "wrong", why: "Extraction is not indicated." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Remove causes — select all.", sec: "manage",
        teach: "Soft brush, non-abrasive fluoride paste, gentle technique; brush before acidic food/drinks, not after; limit acidic drinks; treat reflux (omeprazole); occlusal guard for bruxism.",
        options: [
          { t: "Soft brush, gentle technique, stop charcoal powder", ok: true, why: "Abrasive brushing exposes dentine.", ref: "Tooth wear chapter [1]" },
          { t: "Cut down cola; brush before acidic drinks, not straight after", ok: true, why: "Acid softens enamel; brushing after worsens wear.", ref: "Tooth wear chapter [1]" },
          { t: "Treat his reflux", ok: true, why: "Gastric acid causes palatal erosion.", ref: "Tooth wear chapter [1]" },
          { t: "Brush harder straight after every cola", ok: false, harm: 20, pit: "cause", why: "Brushing acid-softened enamel increases wear." }
        ] },
      { type: "choose", tag: "Desensitise", q: "How to use desensitising toothpaste?", sec: "drugs",
        teach: "Toothpaste with stannous/sodium fluoride, strontium, arginine-calcium or oxalate; apply and spit, don't rinse. In office: fluoride varnish, sealers, GIC.",
        options: [
          { t: "Fluoride/strontium/arginine paste twice daily — spit, don't rinse", ok: true, why: "The chapter's technique tip.", ref: "Tooth wear chapter [1]" },
          { t: "Rinse thoroughly with water after brushing", ok: false, harm: 10, pit: "wrong", why: "Rinsing washes the agent away." },
          { t: "Use whitening paste", ok: false, harm: 10, pit: "wrong", why: "Abrasive pastes worsen wear." },
          { t: "Swallow the paste", ok: false, harm: 10, why: "Spit, don't swallow or rinse." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p>His friend has pain in <b>one tooth that lingers for minutes</b> after cold and wakes him at night.</p>", q: "Likely?", sec: "ddx",
        teach: "Pain lingers > a few seconds → pulpitis. Sharp pain on releasing bite → cracked tooth. Pain after new filling → high filling.",
        options: [
          { t: "Pulpitis — needs a dentist, not desensitising paste", ok: true, why: "Lingering pain points to the pulp.", ref: "Tooth wear chapter [1]" },
          { t: "Dentine hypersensitivity", ok: false, harm: 15, pit: "wrong", why: "Sensitivity pain stops at once." },
          { t: "Sinusitis", ok: false, harm: 10, why: "Sinus pain affects several upper teeth on bending." },
          { t: "Normal", ok: false, harm: 15, why: "Night pain is not normal." }
        ] }
    ],
    debrief: `<ul><li>Sensitivity: <b>short sharp pain that stops</b> with the stimulus; lingering = pulpitis.</li>
      <li>Causes: erosion (acid drinks, reflux), abrasion (hard brush, charcoal), attrition (bruxism), recession.</li>
      <li>Soft brush, less acid, brush <b>before</b> acidic drinks; treat reflux; desensitising paste — spit, don't rinse.</li>
      <li>BEWE ≥ 9 act and monitor; ≥ 14 high risk.</li></ul>`
  });

  /* ===================== 2. Laryngeal dystonia ===================== */
  add({
    id: "dystonia-teacher-strangled-voice-laugh-normal", chapter: "laryngeal-dystonia", chapterTitle: "Laryngeal dystonia (spasmodic dysphonia)",
    title: "A strangled voice that isn't stress", teaser: "A 50-year-old teacher has 2 years of a squeezed, effortful voice with breaks at the start of words beginning with vowels. Laughing and singing are normal. She was told it's stress and given anxiety tablets. Her mother had a head tremor.", specialty: "ENT / Neurology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Laugh Is Normal", diagnosis: "Adductor laryngeal dystonia (spasmodic dysphonia)",
    patient: "Woman, 50", setting: "ENT OPD, JDWNRH",
    vitals: { Voice: "strained, vowel breaks", Laugh: "normal", Singing: "normal", Cords: "structurally normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Mislabelled as anxiety, she loses her teaching voice and confidence." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Confirm and treat", stages: [5, 6] },
      { t: "Mimics", stages: [7] }
    ],
    pitfalls: [
      { id: "stress", t: "Labelling it stress." },
      { id: "wrong", t: "Wrong treatment." }
    ],
    intro: "<p>Squeezed voice with <b>vowel-onset breaks</b>, but <b>laughing and singing are normal</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern, sounds, laugh/sing, family history, onset", a: "<b>Breaks on vowel starts; effortful squeezed voice; laughing, singing, whispering normal; mother had head tremor; onset after a viral illness.</b>", k: "key", min: 1, why: "Sound-specific breaks; spared laugh/sing; family history of dystonia/tremor.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Voice, tremor, other dystonia, neck", a: "<b>Strained-strangled voice during connected speech; no limb tremor; no torticollis.</b>", k: "key", min: 1, why: "Listen in connected speech; look for tremor or other focal dystonia.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Flexible laryngoscopy during speech; speech therapist assessment", tier: 2, tat: 60, a: "<b>Structurally normal cords with intermittent adductor spasms during speech.</b>", k: "key", why: "Laryngoscopy during speech + SLT assessment confirms.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Laryngeal dystonia: focal task-specific dystonia; adductor (~85%) squeezed voice with breaks at vowel starts; abductor breathy breaks. Mean onset 51 y; ~80% women; family history of dystonia/tremor. Laugh and song spared.",
        options: [
          { t: "Adductor laryngeal dystonia", ok: true, why: "Vowel-onset breaks with normal laughing and singing.", ref: "Laryngeal dystonia chapter [1]" },
          { t: "Anxiety — 'stress voice'", ok: false, harm: 20, pit: "stress", why: "Often mislabelled; the pattern is dystonic." },
          { t: "Vocal fold paralysis", ok: false, harm: 10, why: "Cords move; voice isn't breathy and weak." },
          { t: "Muscle tension dysphonia", ok: false, harm: 10, why: "MTD strain is constant, not sound-specific." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why are the cords normal?", sec: "patho",
        teach: "Central (basal ganglia–cortical) dystonic control causes involuntary laryngeal spasms only during speech; vocal folds structurally normal.",
        options: [
          { t: "It's a brain movement-control disorder affecting speech only", ok: true, why: "The chapter's central mechanism.", ref: "Laryngeal dystonia chapter [1]" },
          { t: "Swollen cords from shouting", ok: false, harm: 10, why: "The cords are structurally normal." },
          { t: "A psychological illness", ok: false, harm: 15, pit: "stress", why: "It's a neurological dystonia." },
          { t: "Reflux damage", ok: false, harm: 10, why: "No structural change is seen." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Adductor: botulinum toxin into thyroarytenoid — standard of care, repeat ~3 months; voice therapy, counselling; surgery (denervation–reinnervation, myoneurectomy) for some. Oral drugs have little role. Toxin not routinely available in Bhutan — refer abroad.",
        options: [
          { t: "Botulinum toxin into the adductors, repeated about every 3 months", ok: true, why: "Standard of care for adductor dystonia.", ref: "Laryngeal dystonia chapter [1][2]" },
          { t: "Voice therapy and counselling meanwhile", ok: true, why: "This is the listed supportive care.", ref: "Laryngeal dystonia chapter [1]" },
          { t: "Referral abroad, as toxin isn't routinely available in Bhutan", ok: true, why: "The chapter's Bhutan note.", ref: "Laryngeal dystonia chapter (Bhutan note)" },
          { t: "Continue anxiety tablets as the main treatment", ok: false, harm: 20, pit: "wrong", why: "Oral drugs have little role." }
        ] },
      { type: "choose", tag: "Timing", q: "She teaches exams in March. Injection planning?", sec: "drugs",
        teach: "Professional voice users: plan injections around commitments. Toxin by specialist; repeat ~3 months.",
        options: [
          { t: "Plan injection timing around her teaching commitments", ok: true, why: "The chapter's advice for voice users.", ref: "Laryngeal dystonia chapter [2]" },
          { t: "Inject monthly", ok: false, harm: 15, pit: "wrong", why: "Repeat about every 3 months." },
          { t: "Inject the abductors", ok: false, harm: 15, pit: "wrong", why: "Hers is adductor dystonia." },
          { t: "Inject once for life", ok: false, harm: 10, why: "Effect is temporary; repeat about 3-monthly." }
        ] },
      { type: "choose", tag: "Mimic", q: "A man's voice wavers rhythmically on sustained vowels.", sec: "ddx",
        teach: "Rhythmic wavering → essential voice tremor; repetitions/blocks on words → stammering; lesion → hoarseness work-up.",
        options: [
          { t: "Essential voice tremor", ok: true, why: "Rhythmic wavering suggests tremor.", ref: "Laryngeal dystonia chapter (ddx)" },
          { t: "Abductor dystonia", ok: false, harm: 10, why: "Abductor breaks are breathy on voiceless consonants." },
          { t: "Stammering", ok: false, harm: 10, why: "Stammering is repetitions and blocks on words." },
          { t: "Laryngeal cancer only", ok: false, harm: 10, why: "Rhythmic wavering is tremor; a lesion would need work-up." }
        ] }
    ],
    debrief: `<ul><li>Laryngeal dystonia: focal task-specific; <b>adductor (~85%) — squeezed voice, vowel breaks</b>; laugh/sing spared.</li>
      <li>Mean onset 51, ~80% women, family history of dystonia/tremor; often mislabelled as stress.</li>
      <li>Laryngoscopy during speech + SLT; <b>botulinum toxin every ~3 months</b> (refer abroad); voice therapy.</li>
      <li>Mimics: MTD (constant strain), tremor (rhythmic), paralysis (breathy), stammering.</li></ul>`
  });

  /* ===================== 3. Stammering ===================== */
  add({
    id: "stammer-4y-blocks-family-lidcombe", chapter: "stammering", chapterTitle: "Stammering (Stuttering)",
    title: "He gets stuck on words", teaser: "A 4-year-old boy has started repeating parts of words ('b-b-ball') and sometimes gets silently stuck with his face tensing and eyes blinking. His father stammered as a child. His grandmother tells him to 'slow down and take a breath' and finishes his words. The parents ask for medicine.", specialty: "Paediatrics / Speech therapy", hue: 60, level: 3, diff: 5, band: 6,
    badge: "Listen to What Not How", diagnosis: "Developmental stammering",
    patient: "Boy, 4", setting: "Child development clinic, JDWNRH",
    vitals: { Onset: "3.5 years", Blocks: "yes", "Family history": "father", Hearing: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Pressure and teasing build avoidance and anxiety." },
    objectives: [
      { t: "Stammer or normal dysfluency", stages: [3, 4] },
      { t: "Therapy and advice", stages: [5, 6] },
      { t: "Medicine and adults", stages: [7] }
    ],
    pitfalls: [
      { id: "pressure", t: "Harmful advice." },
      { id: "med", t: "Medicines / no referral." }
    ],
    intro: "<p>Part-word repetitions, <b>silent blocks with tension and blinking</b>; father stammered.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, features, awareness, family, avoidance, language", a: "<b>Started at 3.5 years; part-word repetitions and blocks with tension; aware and frustrated; father stammered; language otherwise good.</b>", k: "key", min: 1, why: "Onset 2–7; tension, blocks, part-word repetitions, awareness; family history.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Speech sample, hearing, development", a: "<b>Repetitions 'b-b-ball', prolongations 'mmmummy', blocks with eye blinks; hearing and development normal.</b>", k: "key", min: 1, why: "Repetitions, prolongations, blocks, accompanying movements.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Speech-language therapy assessment", tier: 2, tat: 240, a: "<b>Developmental stammering, moderate.</b>", k: "key", why: "Refer to speech-language therapy.", sec: "manage" }
      ] },
      { type: "choose", tag: "Stammer?", q: "Normal dysfluency or stammering?", sec: "ddx",
        teach: "Normal dysfluency: occasional easy whole-word or phrase repetitions without tension or distress; child unaware. Tension, blocks, part-word repetitions suggest stammering.",
        options: [
          { t: "Stammering — part-word repetitions, blocks, tension and awareness", ok: true, why: "These features separate stammering from normal dysfluency.", ref: "Stammering chapter (Maguire)" },
          { t: "Normal dysfluency — ignore", ok: false, harm: 15, pit: "med", why: "Blocks and tension aren't normal dysfluency." },
          { t: "Cluttering", ok: false, harm: 10, why: "Cluttering is fast irregular speech with collapsed syllables." },
          { t: "Autism", ok: false, harm: 10, why: "Language and development are otherwise normal." }
        ] },
      { type: "choose", tag: "Outlook", multi: true, q: "Facts for the parents — select all.", sec: "patho",
        teach: "About 5% of young children; most recover (65–85% by 16); boys more (4:1) and more persist; under 1% of adults; neurological speech-motor timing disorder with genetics; nobody's fault.",
        options: [
          { t: "About 5% of young children stammer and most recover", ok: true, why: "The chapter's prevalence and recovery.", ref: "Stammering chapter (Baxter; Maguire)" },
          { t: "It's a speech-motor timing difference with a genetic link — nobody's fault", ok: true, why: "The chapter's mechanism and reassurance.", ref: "Stammering chapter (Maguire)" },
          { t: "Boys are more likely to persist", ok: true, why: "Boys outnumber girls about 4:1.", ref: "Stammering chapter" },
          { t: "Bad parenting causes it", ok: false, harm: 15, pit: "pressure", why: "It is neurological, not parenting." }
        ] },
      { type: "choose", tag: "Therapy", q: "Treatment?", sec: "manage",
        teach: "Preschool children: the Lidcombe Program is the most studied treatment and did better than waiting in trials. School-age and adults: behavioural fluency programmes; CBT for speaking anxiety.",
        options: [
          { t: "Speech-language therapy — the Lidcombe Program for a preschool child", ok: true, why: "Lidcombe beat waiting for natural recovery.", ref: "Stammering chapter (Baxter)" },
          { t: "Wait until age 10", ok: false, harm: 15, pit: "med", why: "Lidcombe did better than waiting." },
          { t: "Tongue-tie snip", ok: false, harm: 20, why: "Not a cause or treatment for stammering." },
          { t: "Punish stammering", ok: false, harm: 25, pit: "pressure", why: "Pressure and punishment worsen stammering." }
        ] },
      { type: "choose", tag: "Advice", multi: true, q: "Advice for grandmother and teachers — select all.", sec: "populations",
        teach: "Listen to what, not how; give time; don't finish words or say 'slow down/take a breath'; calm unhurried conversation; stop teasing; let the child choose whether to read aloud; praise.",
        options: [
          { t: "Listen to what he says, not how — give him time", ok: true, why: "The chapter's core advice.", ref: "Stammering chapter" },
          { t: "Don't finish his words or tell him to 'slow down' or 'take a breath'", ok: true, why: "These well-meant phrases add pressure.", ref: "Stammering chapter" },
          { t: "Stop teasing; let him choose whether to read aloud", ok: true, why: "These steps reduce social pressure.", ref: "Stammering chapter" },
          { t: "Make him repeat words until fluent", ok: false, harm: 20, pit: "pressure", why: "Adds pressure and anxiety." }
        ] },
      { type: "choose", tag: "Medicine", q: "The parents' request for medicine?", sec: "drugs",
        teach: "No medicine approved; dopamine-blocking drugs studied but side effects; not first-line. Adult-onset stammer after stroke, head injury, drugs → investigate.",
        options: [
          { t: "No medicine is approved — speech therapy is the treatment", ok: true, why: "The chapter is clear medicines aren't routine.", ref: "Stammering chapter (Maguire)" },
          { t: "Haloperidol", ok: false, harm: 25, pit: "med", why: "Dopamine blockers have side effects and aren't used." },
          { t: "Diazepam before school", ok: false, harm: 25, pit: "med", why: "Diazepam has no role and is sedating." },
          { t: "Vitamin injections", ok: false, harm: 15, pit: "med", why: "No evidence; not a treatment." }
        ] }
    ],
    debrief: `<ul><li>Stammering: repetitions, prolongations, <b>blocks with tension</b>; onset 2–7; ~5% of young children, most recover.</li>
      <li>Normal dysfluency: easy whole-word repetitions, no tension or awareness.</li>
      <li><b>Lidcombe Program</b> for preschoolers; CBT/fluency programmes for older.</li>
      <li>Listen to what, not how; don't finish words or say 'slow down'; no medicine; adult-onset → investigate.</li></ul>`
  });

  /* ===================== 4. Neck cysts ===================== */
  add({
    id: "neckcyst-7y-midline-tongue-sistrunk", chapter: "neck-cysts-child", chapterTitle: "Thyroglossal Duct and Branchial Cleft Cysts",
    title: "A lump that moves with his tongue", teaser: "A 7-year-old has a painless 2 cm midline lump just below the hyoid that rises when he sticks out his tongue. It became red and sore last month and settled with antibiotics. His uncle, 52, a smoker, has a new hard lump on the side of his neck.", specialty: "ENT / Paediatric surgery", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Sistrunk", diagnosis: "Thyroglossal duct cyst (uncle: lateral neck lump — cancer until proven otherwise)",
    patient: "Boy, 7 (and uncle, 52)", setting: "ENT OPD, regional referral hospital",
    vitals: { Lump: "midline, 2 cm", Tongue: "rises on protrusion", Now: "not inflamed", Uncle: "hard lateral lump" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Recurrent infection; a missed cancer in the uncle progresses." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Surgery right", stages: [5, 6] },
      { t: "Adult lateral lump", stages: [7] }
    ],
    pitfalls: [
      { id: "wrongop", t: "Wrong operation / timing." },
      { id: "cancer", t: "Missing cancer." }
    ],
    intro: "<p>A <b>midline lump that rises with tongue protrusion</b>, recently infected.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, infections, swallowing, thyroid symptoms", a: "<b>Noticed a year ago; one infection last month, settled on antibiotics; no swallowing problem; no thyroid symptoms.</b>", k: "key", min: 1, why: "Thyroglossal cysts can become infected; settle before surgery.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Site, movement, tenderness, thyroid, nodes", a: "<b>Smooth non-tender 2 cm midline cyst below the hyoid; moves up with tongue protrusion; normal thyroid position; no nodes.</b>", k: "key", min: 1, why: "Midline, non-tender, moves with tongue.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound neck (confirm cyst and normal thyroid)", tier: 2, tat: 60, a: "<b>Simple cyst; normal thyroid gland in position.</b>", k: "key", why: "Ultrasound in children confirms a cyst and normal thyroid before surgery.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Thyroglossal duct cyst: up to 75% of midline neck masses in children; remnant of the thyroid's descent tract; midline, non-tender. Branchial: lateral over SCM, may have sinus. Dermoid: midline, may contain fat.",
        options: [
          { t: "Thyroglossal duct cyst", ok: true, why: "Midline, moves with tongue, in a child.", ref: "Neck cysts chapter (Shaaban 2026; Merck)" },
          { t: "Second branchial cleft cyst", ok: false, harm: 10, why: "Branchial cysts are lateral over SCM." },
          { t: "Lymphoma", ok: false, harm: 10, why: "Smooth cystic midline lump; no nodes." },
          { t: "Dermoid cyst", ok: false, harm: 10, why: "Doesn't usually move with the tongue." }
        ] },
      { type: "choose", tag: "Thyroid", q: "Why check the thyroid on ultrasound first?", sec: "invest",
        teach: "Ectopic thyroid: check normal thyroid on ultrasound — the lump could be the only thyroid tissue.",
        options: [
          { t: "To exclude an ectopic thyroid that might be the only thyroid tissue", ok: true, why: "The chapter's reason for checking.", ref: "Neck cysts chapter" },
          { t: "To measure iodine", ok: false, harm: 10, why: "Ultrasound doesn't measure iodine." },
          { t: "It's not needed", ok: false, harm: 15, pit: "wrongop", why: "Ectopic thyroid must be excluded." },
          { t: "To find cancer in every child", ok: false, harm: 10, why: "Cancer is rare; the check is for ectopic thyroid." }
        ] },
      { type: "choose", tag: "Operation", multi: true, q: "Surgery — select all correct.", sec: "manage",
        teach: "Infected: antibiotics; drain only if abscess; excise once settled. Thyroglossal: Sistrunk operation — cyst, central hyoid and tract; recurrence 4%.",
        options: [
          { t: "Sistrunk operation — cyst, central hyoid and tract", ok: true, why: "Sistrunk is the standard operation.", ref: "Neck cysts chapter (Shaaban 2026)" },
          { t: "Operate once the infection has settled", ok: true, why: "Treat infection first, then operate.", ref: "Neck cysts chapter" },
          { t: "Recurrence about 4% after Sistrunk", ok: true, why: "The chapter's recurrence figure.", ref: "Neck cysts chapter (Shaaban 2026)" },
          { t: "Simple cyst excision leaving the hyoid tract", ok: false, harm: 20, pit: "wrongop", why: "Leaving the tract raises recurrence." }
        ] },
      { type: "choose", tag: "Branchial", q: "A child with a lateral cyst at the front edge of SCM with a skin pit that discharges?", sec: "ddx",
        teach: "Branchial (2nd commonest): anterior border of SCM, often with sinus; complete excision of cyst and any sinus tract.",
        options: [
          { t: "Second branchial cleft cyst with sinus — complete excision of cyst and tract", ok: true, why: "The chapter's branchial anomaly management.", ref: "Neck cysts chapter (Park 2026)" },
          { t: "Sistrunk operation", ok: false, harm: 15, pit: "wrongop", why: "Sistrunk is for thyroglossal cysts." },
          { t: "Incise and leave", ok: false, harm: 15, pit: "wrongop", why: "Complete excision prevents recurrence." },
          { t: "Radiotherapy", ok: false, harm: 25, why: "Grossly inappropriate for a benign cyst." }
        ] },
      { type: "choose", tag: "Uncle", q: "The 52-year-old smoker's hard lateral lump?", sec: "populations",
        teach: "Adults > 40 with lateral lump: cancer until proven otherwise; exclude cancer first. Hard, fixed, > 1.5 cm, older → lymphoma/metastasis.",
        options: [
          { t: "Cancer until proven otherwise — urgent ENT assessment", ok: true, why: "The chapter's adult lateral-lump rule.", ref: "Neck cysts chapter (Merck)" },
          { t: "A branchial cyst — excise simply", ok: false, harm: 25, pit: "cancer", why: "In adults exclude cancer first." },
          { t: "Antibiotics and review in 3 months", ok: false, harm: 25, pit: "cancer", why: "This only delays a cancer diagnosis." },
          { t: "Reassure", ok: false, harm: 25, pit: "cancer", why: "A hard lump in a smoker needs work-up." }
        ] }
    ],
    debrief: `<ul><li>Child midline lump moving with the tongue = <b>thyroglossal cyst</b> (up to 75% of midline masses).</li>
      <li>Ultrasound: confirm cyst and a normal thyroid (exclude ectopic thyroid).</li>
      <li>Treat infection, then <b>Sistrunk</b> (cyst + central hyoid + tract; recurrence ~4%).</li>
      <li>Branchial: lateral over SCM ± sinus — excise all. <b>Adult &gt; 40 lateral lump = cancer until proven otherwise.</b></li></ul>`
  });

  /* ===================== 5. Zinc deficiency ===================== */
  add({
    id: "zinc-2y-diarrhoea-stunting-perioral-rash", chapter: "zinc-deficiency", chapterTitle: "Zinc deficiency",
    title: "Diarrhoea, a rash and poor growth", teaser: "A 2-year-old (10 kg) on a mostly rice and maize diet has watery diarrhoea for 3 days. He is stunted, has frequent infections, and has a red scaly rash around his mouth and nappy area. ORS has been started.", specialty: "Paediatrics / Nutrition", hue: 90, level: 3, diff: 5, band: 6,
    badge: "Zinc With ORS", diagnosis: "Acute diarrhoea with features of zinc deficiency",
    patient: "Child, 2 (10 kg)", setting: "BHU",
    vitals: { Weight: "10 kg", Height: "stunted", Dehydration: "some", Rash: "perioral, nappy area" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Without zinc, diarrhoea lasts longer and deficiency worsens." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Dose zinc", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "dose", t: "Zinc dose error." },
      { id: "omit", t: "Omitting zinc." }
    ],
    intro: "<p>Diarrhoea in a <b>stunted child</b> on a <b>cereal diet</b> with a <b>perioral and nappy rash</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Diet, diarrhoea, infections, appetite, growth", a: "<b>Rice and maize with little meat, egg or dairy; diarrhoea 3 days; frequent chest infections; poor appetite; height below centiles.</b>", k: "key", min: 1, why: "High-phytate cereal diet and diarrhoea are risk factors.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hydration, growth, skin, hair, nails", a: "<b>Some dehydration; stunted; red scaly rash around mouth and nappy area; sparse hair; paronychia.</b>", k: "key", min: 1, why: "Periorificial/nappy rash, alopecia, paronychia suggest zinc deficiency.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical assessment (serum zinc unreliable)", tier: 1, tat: 10, a: "<b>Clinical diagnosis; serum zinc not needed.</b>", k: "key", why: "Lab zinc levels are unreliable.", sec: "invest" }
      ] },
      { type: "choose", tag: "Features", multi: true, q: "Features of zinc deficiency — select all.", sec: "glance",
        teach: "Children: impaired growth, poor appetite, delayed puberty, recurrent infections, diarrhoea. Skin: psoriasiform/eczematous rash around mouth, eyes, nose, nappy area, hands/feet; paronychia; alopecia, poor wound healing, taste loss, night blindness.",
        options: [
          { t: "Stunting and recurrent infections", ok: true, why: "Listed childhood features.", ref: "Zinc chapter (Merck)" },
          { t: "Rash around mouth and nappy area", ok: true, why: "These are the listed skin features.", ref: "Zinc chapter (Merck)" },
          { t: "Hair loss and paronychia", ok: true, why: "Listed skin and hair features.", ref: "Zinc chapter (Merck)" },
          { t: "Excess height for age", ok: false, harm: 10, why: "Zinc deficiency impairs growth." }
        ] },
      { type: "choose", tag: "Why", q: "Why is a rice and maize diet a risk?", sec: "patho",
        teach: "Phytate and fibre in cereal-based diets reduce zinc absorption. Zinc is needed for DNA/RNA synthesis, immunity, skin, taste; deficiency impairs rapidly dividing tissues.",
        options: [
          { t: "Phytate and fibre in cereals block zinc absorption", ok: true, why: "The chapter's dietary mechanism.", ref: "Zinc chapter (Merck)" },
          { t: "Rice contains too much zinc", ok: false, harm: 10, why: "Cereals reduce zinc absorption." },
          { t: "Maize causes allergy", ok: false, harm: 10, why: "Allergy is not the mechanism here." },
          { t: "Diet is irrelevant", ok: false, harm: 10, why: "Cereal-based diets are a key risk." }
        ] },
      { type: "choose", tag: "Dose", q: "Zinc for his diarrhoea?", sec: "drugs",
        teach: "Childhood diarrhoea: zinc sulphate 20 mg once daily for 14 days with ORS (STG). NEML zinc sulphate 20 mg tablet. Deficiency: elemental zinc 1–3 mg/kg once daily until signs resolve.",
        options: [
          { t: "Zinc 20 mg once daily for 14 days with ORS", ok: true, why: "This is the Bhutan STG regimen.", ref: "Zinc chapter (STG)" },
          { t: "200 mg once daily for 14 days", ok: false, harm: 30, pit: "dose", why: "This is tenfold the 20 mg dose." },
          { t: "20 mg for 2 days only", ok: false, harm: 15, pit: "dose", why: "The zinc course lasts 14 days." },
          { t: "No zinc — ORS alone", ok: false, harm: 15, pit: "omit", why: "Zinc is part of diarrhoea treatment." }
        ] },
      { type: "choose", tag: "Deficiency", q: "After the diarrhoea, his rash persists. Treatment dose (10 kg)?", sec: "manage",
        teach: "Elemental zinc 1–3 mg/kg once daily until signs resolve. 10 kg → 10–30 mg elemental. Long-term high doses cause copper deficiency. Zinc sulphate 220 mg ≈ 50 mg elemental.",
        options: [
          { t: "Elemental zinc 10–30 mg once daily (1–3 mg/kg) until signs resolve", ok: true, why: "The chapter's weight-based dose, worked for 10 kg.", ref: "Zinc chapter (Merck)" },
          { t: "300 mg elemental zinc daily", ok: false, harm: 30, pit: "dose", why: "Tenfold the upper dose — toxicity and copper deficiency." },
          { t: "1 mg once a week", ok: false, harm: 15, pit: "dose", why: "Far below 1–3 mg/kg daily." },
          { t: "High-dose zinc for years", ok: false, harm: 20, pit: "dose", why: "Long-term high doses cause copper deficiency." }
        ] },
      { type: "choose", tag: "Diet", scene: "<p>The <b>mother</b> asks how to prevent it.</p>", q: "Advice?", sec: "populations",
        teach: "Diet: meat, fish, eggs, dairy, legumes; soaking/fermenting cereals lowers phytate. Acrodermatitis enteropathica (genetic): lifelong 1–3 mg/kg/day. SAM: zinc in therapeutic feeds.",
        options: [
          { t: "Add eggs, dairy, meat or fish and legumes; soak or ferment cereals", ok: true, why: "The chapter's dietary prevention.", ref: "Zinc chapter (expert opinion)" },
          { t: "More plain rice", ok: false, harm: 15, why: "High-phytate cereals reduce zinc absorption." },
          { t: "Zinc tablets forever for every child", ok: false, harm: 10, why: "Lifelong zinc only for acrodermatitis enteropathica." },
          { t: "Avoid eggs", ok: false, harm: 10, why: "Eggs are a good zinc source." }
        ] }
    ],
    debrief: `<ul><li>Zinc deficiency: <b>cereal (phytate) diets</b>, diarrhoea, malabsorption; stunting, infections, perioral/nappy rash, alopecia.</li>
      <li>Serum zinc is unreliable — diagnose clinically.</li>
      <li><b>Diarrhoea: zinc 20 mg once daily × 14 days with ORS</b> (STG); deficiency: 1–3 mg/kg elemental daily.</li>
      <li>Diet: eggs, dairy, meat, legumes; soak/ferment cereals; high long-term doses → copper deficiency.</li></ul>`
  });
})();
