/* Clinical Quest cases, set 261 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — child development.
   A 2-year-old who lost words (hearing and autism first), a 9-year-old "lazy" reader with dyslexia (no coloured
   lenses), selective mutism vs learning a new school language, a fussy eater growing well (and one who isn't), and
   fetal alcohol spectrum disorder from home-brewed ara. Every finding, threshold and dose is taken from the named
   chapter (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Speech delay ===================== */
  add({
    id: "speech-2y-lost-words-no-pointing", chapter: "speech-language-delay", chapterTitle: "Speech and language delay in children",
    title: "He used to say words — now he doesn't", teaser: "A 2-year-old boy said 'mama', 'dada' and a few words at 15 months but has gradually stopped. He doesn't point or respond to his name and watches a phone most of the day. Grandparents say 'boys talk late, and he hears three languages'.", specialty: "Developmental paediatrics", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Lost Words Red Flag", diagnosis: "Language regression — autism spectrum disorder suspected (hearing normal)",
    patient: "Boy, 2", setting: "Child development clinic, JDWNRH",
    vitals: { Words: "0 (had ~5)", Pointing: "none", "Response to name": "poor", Hearing: "to test" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Early intervention works best in the first years." },
    objectives: [
      { t: "Milestones and red flags", stages: [3, 4] },
      { t: "Hearing first, then refer", stages: [5, 6] },
      { t: "Late talkers and bilingual", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting because 'boys talk late'." },
      { id: "hearing", t: "Skipping the hearing test." }
    ],
    intro: "<p>A 2-year-old who <b>lost his few words</b>, doesn't point or respond to his name.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Milestones, understanding, social skills, ears, screens, birth", a: "<b>Babbled at 7 months; ~5 words at 15 months, now none; doesn't follow simple commands; no pointing, poor eye contact; 5–6 h phone daily; frequent colds; term birth; three home languages.</b>", k: "key", min: 1, why: "Receptive, expressive and social domains; hearing, screens and languages at home.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ears, palate, head circumference, motor, play", a: "<b>Ear drums normal; palate intact; head circumference normal; walks and runs well; lines up toys, no pretend play.</b>", k: "key", min: 1, why: "Examine ears, palate, head, motor skills, play.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Formal hearing test (audiology)", tier: 3, tat: 120, a: "<b>Normal hearing both ears.</b>", k: "key", why: "Evaluation of any delay starts with hearing.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Milestones", q: "Where should a 2-year-old be?", sec: "glance",
        teach: "Mama/Dada by 12 months; about 10 words by 18 months; 2–3-word phrases by 2 years; conversation by 3 years. Children understand before they speak.",
        options: [
          { t: "2–3-word phrases by 2 years", ok: true, why: "The chapter's 2-year milestone.", ref: "Speech delay chapter (Merck)" },
          { t: "First words at 2 years", ok: false, harm: 15, why: "First words come around 12 months." },
          { t: "No words expected until 3", ok: false, harm: 20, pit: "wait", why: "Conversation is the 3-year milestone." },
          { t: "Full sentences by 18 months", ok: false, harm: 10, why: "About 10 words is the 18-month milestone." }
        ] },
      { type: "choose", tag: "Red flag", q: "Most worrying feature?", sec: "ddx",
        teach: "Red flag: lost words. Autism: poor joint attention, no pointing, regression. Late talker: normal understanding, play and hearing.",
        options: [
          { t: "Loss of words with no pointing — think autism", ok: true, why: "Regression and absent joint attention are red flags.", ref: "Speech delay chapter (expert opinion)" },
          { t: "Being a boy", ok: false, harm: 15, pit: "wait", why: "Sex doesn't explain regression." },
          { t: "Three languages", ok: false, harm: 15, pit: "wait", why: "Bilingualism doesn't cause word loss." },
          { t: "Frequent colds", ok: false, harm: 10, why: "The formal hearing test is normal." }
        ] },
      { type: "choose", tag: "Hearing", q: "Why was hearing tested first?", sec: "invest",
        teach: "First test: hearing. Hearing loss (congenital, glue ear) causes delay; treat with grommets, hearing aids.",
        options: [
          { t: "Hearing loss must be excluded in every speech delay", ok: true, why: "Evaluation starts with hearing.", ref: "Speech delay chapter (Merck)" },
          { t: "It isn't needed if he responds to music", ok: false, harm: 20, pit: "hearing", why: "Formal testing is needed." },
          { t: "Only if ears look infected", ok: false, harm: 15, pit: "hearing", why: "Normal drums don't exclude hearing loss." },
          { t: "It diagnoses autism", ok: false, harm: 10, why: "It excludes hearing loss." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Autism or global delay: multidisciplinary care. Speech and language therapy; parent-delivered stimulation — talk, name, read, sing; limit screens. Speech therapy mainly at JDWNRH.",
        options: [
          { t: "Refer for multidisciplinary autism assessment", ok: true, why: "Autism suspicion needs a team.", ref: "Speech delay chapter" },
          { t: "Speech and language therapy", ok: true, why: "Speech and language therapy is listed.", ref: "Speech delay chapter" },
          { t: "Cut screen time; talk, read and sing together", ok: true, why: "Parent-delivered stimulation and limited screens.", ref: "Speech delay chapter (expert opinion)" },
          { t: "Wait until age 4", ok: false, harm: 25, pit: "wait", why: "Regression needs action now." }
        ] },
      { type: "choose", tag: "Late talker", scene: "<p>Another <b>2-year-old</b> has 15 words in two languages, points, plays pretend and follows commands.</p>", q: "Advice?", sec: "populations",
        teach: "Late talker (isolated expressive): normal understanding, play, hearing; many catch up — advice and review in 3 months. Bilingual: normal pace; count words in all languages. Preterm: corrected age to 2 years.",
        options: [
          { t: "Count words in both languages; likely a late talker — stimulate and review in 3 months", ok: true, why: "The chapter's bilingual and late-talker advice.", ref: "Speech delay chapter (expert opinion)" },
          { t: "Stop speaking one language at home", ok: false, harm: 15, why: "Bilingual children develop at a normal pace." },
          { t: "Urgent autism referral", ok: false, harm: 10, why: "Normal social skills and understanding." },
          { t: "Medicine for speech", ok: false, harm: 15, why: "No medicine treats speech delay." }
        ] }
    ],
    debrief: `<ul><li>Milestones: Mama/Dada 12 m, ~10 words 18 m, <b>2–3-word phrases 2 y</b>, conversation 3 y.</li>
      <li><b>Test hearing first.</b></li>
      <li>Red flags: <b>lost words</b>, no pointing, poor response to name → autism assessment.</li>
      <li>Late talker: stimulate, review in 3 months; count words in all languages.</li></ul>`
  });

  /* ===================== 2. Dyslexia ===================== */
  add({
    id: "dyslexia-9y-lazy-reader-coloured-lenses", chapter: "learning-disorders", chapterTitle: "Learning Disorders (Dyslexia, Dyscalculia, Dysgraphia)",
    title: "'Clever but lazy' at reading", teaser: "A 9-year-old girl is bright in class discussion and good at maths, but reads slowly, guesses words and spells badly in both Dzongkha and English. Her teacher calls her lazy. Her father has bought coloured lenses advertised online.", specialty: "Developmental paediatrics", hue: 230, level: 3, diff: 5, band: 6,
    badge: "Phonics Not Lenses", diagnosis: "Specific learning disorder with impairment in reading (dyslexia)",
    patient: "Girl, 9", setting: "Paediatric OPD, regional referral hospital",
    vitals: { Vision: "6/6", Hearing: "normal", Hb: "12.4", Sleep: "adequate" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "The reading gap widens and self-esteem falls each term." },
    objectives: [
      { t: "Recognise and screen", stages: [3, 4] },
      { t: "What works", stages: [5, 6] },
      { t: "ADHD overlap", stages: [7] }
    ],
    pitfalls: [
      { id: "unproven", t: "Unproven remedies (lenses, diets, vitamins)." },
      { id: "lazy", t: "Labelling the child lazy." }
    ],
    intro: "<p>A bright 9-year-old with <b>slow reading, guessing and poor spelling</b>; called lazy.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Reading history, help given, maths, family, mood, sleep", a: "<b>Late with letters and rhymes as a preschooler; extra reading help for 8 months without progress; good at maths; father struggled to read; avoids reading, cries before tests; sleeps well.</b>", k: "key", min: 1, why: "≥ 6 months difficulty despite targeted help; family history; mood and self-esteem.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vision, hearing, attention, general", a: "<b>Vision 6/6; hearing normal; attentive in clinic; not pale; growth normal.</b>", k: "key", min: 1, why: "First checks: vision, hearing, attention, mood.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb; educational/psychological assessment", tier: 2, tat: 240, a: "<b>Hb 12.4. Assessment: average intelligence; reading well below age level; maths at age level.</b>", k: "key", why: "Check not anaemic; reading well below age level with average intelligence.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Lazy?", sec: "glance",
        teach: "Specific learning disorder: average intelligence, one skill well below; ≥ 6 months despite targeted help; affects school. Dyslexia commonest. 5–15% of children. Letter reversals are normal before 8.",
        options: [
          { t: "No — dyslexia: average intelligence, reading well below age despite help", ok: true, why: "Meets the chapter's definition.", ref: "Learning disorders chapter (DSM-5-TR; Merck)" },
          { t: "Yes — punish to motivate", ok: false, harm: 25, pit: "lazy", why: "It's a neurodevelopmental difference." },
          { t: "Intellectual disability", ok: false, harm: 15, why: "Intelligence is average; maths is fine." },
          { t: "Poor vision", ok: false, harm: 10, why: "Her vision is 6/6 on testing." }
        ] },
      { type: "choose", tag: "Screen", multi: true, q: "Before labelling — check all.", sec: "ddx",
        teach: "First checks: vision, hearing, attention (ADHD), mood, home and school situation. Check sleep, not anaemic or hungry (Bhutan note).",
        options: [
          { t: "Vision and hearing", ok: true, why: "These are the chapter's listed first checks.", ref: "Learning disorders chapter" },
          { t: "Attention (ADHD) and mood", ok: true, why: "These are the chapter's listed first checks.", ref: "Learning disorders chapter" },
          { t: "Sleep, anaemia, hunger, home and school situation", ok: true, why: "The Bhutan note adds these.", ref: "Learning disorders chapter (Bhutan note)" },
          { t: "Brain MRI for every child", ok: false, harm: 10, why: "Not part of the assessment." }
        ] },
      { type: "choose", tag: "Lenses", q: "Father's coloured lenses?", sec: "manage",
        teach: "What doesn't work: coloured lenses, eye exercises, diets, megavitamins, medicines for reading. Advise parents against unproven remedies.",
        options: [
          { t: "Explain coloured lenses don't help; save money for teaching support", ok: true, why: "Coloured lenses are listed as ineffective.", ref: "Learning disorders chapter (Galuschka; Merck)" },
          { t: "Use them full-time", ok: false, harm: 20, pit: "unproven", why: "This has no proven benefit for learning." },
          { t: "Add eye exercises", ok: false, harm: 15, pit: "unproven", why: "Eye exercises are also ineffective." },
          { t: "Add megavitamins and a special diet", ok: false, harm: 15, pit: "unproven", why: "The chapter says this is not recommended." }
        ] },
      { type: "choose", tag: "Works", q: "What works?", sec: "manage",
        teach: "Explicit systematic phonics — letter–sound links, blending, segmenting. Compensatory: audiobooks, computers, recorded notes. School adjustments: extra time, oral tests, reduced copying, seating near teacher. Support self-esteem.",
        options: [
          { t: "Systematic phonics teaching plus school adjustments (extra time, oral tests) and audiobooks", ok: true, why: "The chapter's evidence-based treatment.", ref: "Learning disorders chapter (Merck; Galuschka)" },
          { t: "Methylphenidate to improve reading", ok: false, harm: 20, pit: "unproven", why: "Stimulants help attention, not reading itself." },
          { t: "Remove her from school", ok: false, harm: 20, why: "Support within an ordinary class where possible." },
          { t: "More copying homework", ok: false, harm: 15, why: "Reduced copying is an adjustment." }
        ] },
      { type: "choose", tag: "ADHD", scene: "<p>A <b>10-year-old boy</b> with dyslexia also can't sit still or focus in any setting.</p>", q: "Role of medicine?", sec: "drugs",
        teach: "Stimulants (methylphenidate) only for coexisting ADHD — improve attention so the child benefits from teaching, not reading itself. Methylphenidate not on NEML.",
        options: [
          { t: "Assess for ADHD; if present, stimulants can improve attention so teaching works — they don't fix reading", ok: true, why: "The chapter's stimulant role.", ref: "Learning disorders chapter (Merck)" },
          { t: "Stimulants cure dyslexia", ok: false, harm: 20, pit: "unproven", why: "They help attention, not decoding." },
          { t: "Ignore attention problems", ok: false, harm: 15, why: "Coexisting ADHD should be treated." },
          { t: "Fatty acid supplements instead", ok: false, harm: 15, pit: "unproven", why: "This has no proven benefit for learning." }
        ] }
    ],
    debrief: `<ul><li>Bright child, reading well below age despite ≥ 6 months help = <b>dyslexia</b>, not laziness.</li>
      <li>Check vision, hearing, attention, mood, sleep, anaemia.</li>
      <li><b>Systematic phonics</b> + school adjustments + audiobooks.</li>
      <li>No coloured lenses, eye exercises, diets, vitamins; stimulants only for coexisting ADHD.</li></ul>`
  });

  /* ===================== 3. Selective mutism ===================== */
  add({
    id: "mutism-girl-6-talks-home-silent-school", chapter: "selective-mutism", chapterTitle: "Selective mutism",
    title: "Chatters at home, silent at school", teaser: "A 6-year-old girl speaks fluently in Sharchop at home but has not said a word at school for 5 months. She freezes and avoids eye contact. The teacher punishes her for 'defiance' and threatens to keep her back a year.", specialty: "Child psychiatry", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Silent Is Not Defiant", diagnosis: "Selective mutism",
    patient: "Girl, 6", setting: "Paediatric OPD, district hospital",
    vitals: { "Speech at home": "fluent", "Speech at school": "none, 5 months", Hearing: "normal", Social: "plays with siblings" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Pressure and punishment entrench the anxiety." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Help without pressure", stages: [5, 6] },
      { t: "Persistent cases", stages: [7] }
    ],
    pitfalls: [
      { id: "pressure", t: "Pressure or punishment to speak." },
      { id: "language", t: "Confusing language learning with mutism." }
    ],
    intro: "<p>A 6-year-old who <b>speaks fluently at home</b> but <b>not at school for 5 months</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Speech by setting, onset, language, temperament, trauma", a: "<b>Fluent Sharchop at home; silent at school from day one, now 5 months; understands Dzongkha and English instructions; shy, clingy temperament; no sudden change or trauma.</b>", k: "key", min: 1, why: "Speaks elsewhere; lasts ≥ 1 month beyond the first month; new language and trauma considered.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Interaction, play, social reciprocity", a: "<b>Silent, frozen, avoids eye contact in clinic; whispers to mother; good pretend play and sharing with siblings.</b>", k: "key", min: 1, why: "Social difficulty everywhere would suggest autism; she is social at home.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hearing test, language assessment, developmental history", tier: 2, tat: 120, a: "<b>Hearing normal; age-appropriate language at home (per recording); development normal.</b>", k: "key", why: "Hearing, language and developmental assessment.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Selective mutism: consistent failure to speak in specific situations despite speaking elsewhere; interferes with school; ≥ 1 month (not just the first month of school). Anxiety disorder (~1%); more in girls and bilingual children.",
        options: [
          { t: "Selective mutism — an anxiety disorder", ok: true, why: "Speaks at home, silent at school for months.", ref: "Selective mutism chapter (DSM-5; reviews)" },
          { t: "Defiance", ok: false, harm: 25, pit: "pressure", why: "It's anxiety, not defiance." },
          { t: "Autism", ok: false, harm: 15, why: "She is social and plays well at home." },
          { t: "Hearing loss", ok: false, harm: 10, why: "The formal hearing test is normal." }
        ] },
      { type: "choose", tag: "Language", q: "Could this just be learning a new language?", sec: "ddx",
        teach: "Many Bhutanese children start school learning English and Dzongkha — silence while learning a language is not selective mutism. Selective mutism needs ≥ 1 month beyond the first month and speech in other settings.",
        options: [
          { t: "Unlikely — she understands instructions and has been silent 5 months, even in Sharchop with classmates", ok: true, why: "The silence persists beyond a learning period.", ref: "Selective mutism chapter (Bhutan note)" },
          { t: "Yes — every silent child is just learning", ok: false, harm: 15, pit: "language", why: "5 months of total silence goes beyond that." },
          { t: "Language never matters", ok: false, harm: 10, pit: "language", why: "A learning period must be excluded." },
          { t: "Stop her home language", ok: false, harm: 15, why: "Home language isn't the problem." }
        ] },
      { type: "choose", tag: "Help", multi: true, q: "School plan — select all.", sec: "manage",
        teach: "No pressure; praise communication. Graded exposure with a trusted adult. School counsellors can lead graded speaking plans. School-based CBT/graded exposure works.",
        options: [
          { t: "Stop punishment and pressure; praise any communication", ok: true, why: "No pressure is the first rule.", ref: "Selective mutism chapter (reviews)" },
          { t: "Graded speaking steps with a trusted adult", ok: true, why: "Graded exposure is listed.", ref: "Selective mutism chapter" },
          { t: "School counsellor leads the plan", ok: true, why: "Listed in the Bhutan note.", ref: "Selective mutism chapter (Bhutan note)" },
          { t: "Hold her back a year", ok: false, harm: 20, pit: "pressure", why: "Holding her back is punitive and unhelpful." }
        ] },
      { type: "choose", tag: "Avoid", q: "Teacher asks what to avoid.", sec: "manage",
        teach: "Avoid pressure. Not defiance.",
        options: [
          { t: "Forcing her to speak in front of the class or punishing silence", ok: true, why: "Pressure worsens selective mutism.", ref: "Selective mutism chapter (reviews)" },
          { t: "Praising her whispers", ok: false, harm: 10, why: "Praise for communication is encouraged." },
          { t: "Small-group activities with a friend", ok: false, harm: 10, why: "These help graded exposure." },
          { t: "Letting her nod or write at first", ok: false, harm: 10, why: "Non-verbal communication is a first step." }
        ] },
      { type: "choose", tag: "Persistent", q: "After a year of graded exposure she still doesn't speak at school.", sec: "drugs",
        teach: "Fluoxetine for severe/persistent cases — specialist (trials in children).",
        options: [
          { t: "Specialist review; fluoxetine may be considered for persistent cases", ok: true, why: "The chapter's step for persistent cases.", ref: "Selective mutism chapter (review)" },
          { t: "Fluoxetine at the first visit", ok: false, harm: 15, why: "Behavioural steps come first." },
          { t: "Give up", ok: false, harm: 15, why: "Further options such as fluoxetine exist." },
          { t: "Sedate her before school", ok: false, harm: 25, why: "Sedation isn't treatment." }
        ] }
    ],
    debrief: `<ul><li>Speaks at home, silent at school <b>&gt; 1 month beyond the first month</b> = selective mutism (anxiety).</li>
      <li>Exclude hearing loss, autism, a new-language learning period, trauma.</li>
      <li><b>No pressure</b>; praise communication; graded steps with a trusted adult.</li>
      <li>Persistent: specialist; fluoxetine.</li></ul>`
  });

  /* ===================== 4. Feeding difficulties ===================== */
  add({
    id: "fussy-3y-milk-1500-pale-flat-centile", chapter: "feeding-difficulties-child", chapterTitle: "Feeding difficulties and fussy eating",
    title: "Eats nothing but drinks milk all day", teaser: "A 3-year-old boy 'eats nothing' — only noodles and biscuits — but drinks about 1.5 litres of milk a day from a bottle. His grandmother force-feeds him during cartoons. He looks pale. His mother wants appetite syrup.", specialty: "Paediatrics", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Plot, Then Reassure", diagnosis: "Fussy eating with excess milk and iron-deficiency anaemia (growth faltering)",
    patient: "Boy, 3, 12 kg", setting: "Paediatric OPD, district hospital",
    vitals: { Weight: "12 kg (crossed down a centile)", Hb: "8.6", MUAC: "13.8 cm", Milk: "1.5 L/day" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Anaemia and faltering growth worsen with each month." },
    objectives: [
      { t: "Plot and assess", stages: [3, 4] },
      { t: "Fix the meals", stages: [5, 6] },
      { t: "Treat anaemia", stages: [7] }
    ],
    pitfalls: [
      { id: "force", t: "Force-feeding or appetite stimulants." },
      { id: "plot", t: "Not plotting growth." }
    ],
    intro: "<p>A 3-year-old on <b>1.5 L of milk a day</b>, refusing meals, <b>pale</b>, force-fed during cartoons.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "24-hour recall, milk volume, snacks, screens, choking, stools", a: "<b>Milk 1.5 L/day by bottle, biscuits and instant noodles; refuses rice and vegetables; force-fed during cartoons; no choking or vomiting; normal stools.</b>", k: "key", min: 1, why: "24-hour recall, milk volume, snacks, screens; choking and vomiting are flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine and plot.", hint: "Each step takes about 1 minute.", items: [
        { t: "Weight and height on WHO chart, MUAC, pallor, development", a: "<b>Weight 12 kg has crossed down a centile; height on the 25th; MUAC 13.8 cm; pale; development normal.</b>", k: "key", min: 1, why: "Plot weight and height on WHO charts; MUAC; pallor.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hb", tier: 1, tat: 30, a: "<b>Hb 8.6 g/dL, microcytic.</b>", k: "key", why: "Check Hb when pale.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Reassure?", q: "Just picky eating — reassure?", sec: "glance",
        teach: "If well and growing along their centile, reassure. Flags: faltering growth, choking. Stunting and anaemia remain common — always plot and check Hb when pale.",
        options: [
          { t: "No — he has crossed down a centile and is anaemic", ok: true, why: "Faltering growth and pallor are flags.", ref: "Feeding chapter (Merck; Bhutan note)" },
          { t: "Yes — all toddlers are picky", ok: false, harm: 20, pit: "plot", why: "Reassure only when growing well." },
          { t: "Severe acute malnutrition", ok: false, harm: 10, why: "MUAC 13.8 cm is above SAM range. STANDARD (not in chapter) for the SAM cut-off." },
          { t: "ARFID", ok: false, harm: 10, why: "Excess milk explains the refusal." }
        ] },
      { type: "choose", tag: "Milk", q: "The milk?", sec: "manage",
        teach: "Too much milk/snacks: full at meals. Limit milk to about 400–500 mL/day after age 1, and juice.",
        options: [
          { t: "Cut milk to about 400–500 mL/day; stop the bottle", ok: true, why: "The chapter's milk limit.", ref: "Feeding chapter (expert opinion)" },
          { t: "Increase milk for calories", ok: false, harm: 20, why: "Milk fills him up and worsens anaemia." },
          { t: "Milk 4,000–5,000 mL/day", ok: false, harm: 30, why: "This is tenfold the 400–500 mL limit." },
          { t: "Replace milk with juice", ok: false, harm: 15, why: "Juice should be limited too." }
        ] },
      { type: "choose", tag: "Meals", multi: true, q: "Mealtimes — select all.", sec: "manage",
        teach: "No force-feeding; regular meals + 1–2 planned snacks; family meals; no screens; 20–30 minutes then remove food; parent decides what and when, child decides how much; offer new foods repeatedly (10–15×).",
        options: [
          { t: "Stop force-feeding; family meals without screens", ok: true, why: "Calm meals without force or screens.", ref: "Feeding chapter" },
          { t: "Regular meals and 1–2 planned snacks; remove food after 20–30 minutes", ok: true, why: "This is the listed meal structure.", ref: "Feeding chapter (expert opinion)" },
          { t: "Offer new foods 10–15 times alongside liked foods", ok: true, why: "Repeated offers are listed.", ref: "Feeding chapter" },
          { t: "Feed during cartoons so he eats more", ok: false, harm: 15, pit: "force", why: "Distraction feeding is a conflict pattern." }
        ] },
      { type: "choose", tag: "Syrup", q: "Mother wants appetite syrup.", sec: "drugs",
        teach: "Appetite stimulants (cyproheptadine): not recommended.",
        options: [
          { t: "No — appetite stimulants aren't recommended", ok: true, why: "The chapter advises against cyproheptadine.", ref: "Feeding chapter (expert opinion)" },
          { t: "Cyproheptadine daily", ok: false, harm: 20, pit: "force", why: "The chapter says this is not recommended." },
          { t: "Multivitamin syrup cures fussiness", ok: false, harm: 10, why: "Behaviour change, not syrup, works." },
          { t: "Steroids to boost appetite", ok: false, harm: 25, why: "Harmful and not indicated." }
        ] },
      { type: "choose", tag: "Iron", q: "Iron for 12 kg (Hb 8.6)?", sec: "populations",
        teach: "Treat anaemia with ferrous 3 mg/kg/day (expert); deworm with albendazole per programme.",
        options: [
          { t: "Elemental iron 3 mg/kg/day = 36 mg/day, plus albendazole per programme", ok: true, why: "3 mg/kg × 12 kg = 36 mg/day.", ref: "Feeding chapter (expert opinion; Bhutan note)" },
          { t: "360 mg/day", ok: false, harm: 30, why: "Tenfold — iron poisoning risk." },
          { t: "No iron — diet will fix it", ok: false, harm: 15, why: "An Hb of 8.6 needs iron treatment." },
          { t: "Blood transfusion", ok: false, harm: 20, why: "Stable chronic anaemia; oral iron first." }
        ] }
    ],
    debrief: `<ul><li><b>Plot growth on WHO charts</b>; reassure only if growing along the centile.</li>
      <li>Too much milk fills toddlers: <b>limit to ~400–500 mL/day</b>; no bottle.</li>
      <li>Calm family meals, no screens, no force; repeated offers; no appetite stimulants.</li>
      <li>Pale → Hb; iron 3 mg/kg/day; deworm.</li></ul>`
  });

  /* ===================== 5. FASD ===================== */
  add({
    id: "fasd-7y-thin-lip-small-head-ara", chapter: "fetal-alcohol-spectrum-disorder", chapterTitle: "Fetal alcohol spectrum disorder (FASD)",
    title: "Small, hyperactive, and a smooth upper lip", teaser: "A 7-year-old boy is small, has a small head, can't keep up at school and is impulsive and hyperactive. He has short eye openings, a smooth groove above the lip and a thin upper lip. His mother drank home-brewed ara throughout pregnancy and is pregnant again.", specialty: "Developmental paediatrics", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Face Growth Brain", diagnosis: "Fetal alcohol syndrome",
    patient: "Boy, 7", setting: "Child development clinic, JDWNRH",
    vitals: { Height: "< 3rd centile", Weight: "< 3rd centile", "Head circ": "< 3rd centile", Murmur: "VSD" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Every month without support costs learning; the next baby is exposed now." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Support the child", stages: [5, 6] },
      { t: "Support and protect the mother", stages: [7] }
    ],
    pitfalls: [
      { id: "blame", t: "Blaming rather than helping the mother." },
      { id: "pregnancy", t: "Missing the current pregnancy." }
    ],
    intro: "<p>A small, microcephalic, hyperactive 7-year-old with <b>classic facial features</b>; mother drank ara in pregnancy and is <b>pregnant again</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pregnancy alcohol, birth weight, development, behaviour, seizures, home", a: "<b>Mother drank ara daily in pregnancy; birth weight 2.1 kg at term; walked late; poor memory, impulsive, hyperactive, poor judgement; no seizures; father absent; mother drinking now at 10 weeks pregnant.</b>", k: "key", min: 1, why: "Confirmed prenatal alcohol; growth and brain features; ask and advise in antenatal visits.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Face, growth, head, heart, eyes, hearing", a: "<b>Short palpebral fissures, smooth philtrum, thin upper lip; height, weight and head < 3rd centile; VSD murmur; squint.</b>", k: "key", min: 1, why: "Face: 2 of 3 features; growth ≤ 10th centile; brain; heart and eye anomalies.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Echo; developmental and hearing assessment; karyotype if features unclear", tier: 3, tat: 240, a: "<b>Small VSD; developmental assessment: borderline intellectual function with ADHD-like features; hearing normal.</b>", k: "key", why: "Heart, development, hearing; consider genetic conditions.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "FAS = ≥ 2 facial features (short palpebral fissures, thin upper lip, smooth philtrum) + growth deficiency + brain involvement. Partial FAS: face + brain. ARND: brain only with exposure. Most affected children lack the face.",
        options: [
          { t: "Fetal alcohol syndrome — face, growth and brain all affected", ok: true, why: "All three criteria are met.", ref: "FASD chapter (Merck)" },
          { t: "ADHD alone", ok: false, harm: 15, why: "Dysmorphism and exposure point to FAS." },
          { t: "Down syndrome", ok: false, harm: 10, why: "No upslanting fissures or hypotonia." },
          { t: "Normal short child", ok: false, harm: 20, why: "Microcephaly and features are not normal." }
        ] },
      { type: "choose", tag: "Spectrum", q: "His cousin had the same exposure, normal face and growth, but severe learning and behaviour problems.", sec: "ddx",
        teach: "Alcohol-related neurodevelopmental disorder (ARND): brain/behaviour problems with confirmed exposure, no face. Most affected children lack the face.",
        options: [
          { t: "Possible ARND — FASD doesn't require the facial features", ok: true, why: "Most of the spectrum has no facial features.", ref: "FASD chapter (expert opinion)" },
          { t: "Can't be alcohol-related without the face", ok: false, harm: 20, why: "ARND has no facial features." },
          { t: "Definitely FAS", ok: false, harm: 10, why: "FAS needs the face and growth findings." },
          { t: "Maternal PKU", ok: false, harm: 10, why: "There is no maternal PKU history." }
        ] },
      { type: "choose", tag: "Child", multi: true, q: "Support the child — select all.", sec: "manage",
        teach: "No cure; early intervention: physiotherapy, speech and occupational therapy, special education. Good nutrition. Treat ADHD symptoms, sleep, seizures. Structured routines, simple instructions, supervision; parent training. Methylphenidate not on NEML.",
        options: [
          { t: "Special education support, speech and occupational therapy", ok: true, why: "Early intervention is the treatment.", ref: "FASD chapter (expert opinion)" },
          { t: "Structured routines and simple instructions; parent training", ok: true, why: "These are the listed daily strategies.", ref: "FASD chapter" },
          { t: "Treat ADHD symptoms; cardiology for the VSD; eye clinic for the squint", ok: true, why: "Treat associated problems.", ref: "FASD chapter" },
          { t: "Medicine that cures FASD", ok: false, harm: 15, why: "There is no cure; support is the treatment." }
        ] },
      { type: "choose", tag: "Mother", q: "Mother is drinking at 10 weeks pregnant.", sec: "populations",
        teach: "Support the mother: treat alcohol use, contraception, avoid blame. No alcohol in pregnancy. Folic acid for future pregnancies with abstinence. Protect: check for neglect; social support.",
        options: [
          { t: "Without blame: advise stopping alcohol now, treat alcohol use, antenatal care, social support", ok: true, why: "The chapter's mother-support approach.", ref: "FASD chapter" },
          { t: "Blame and shame her", ok: false, harm: 20, pit: "blame", why: "The chapter says avoid blame." },
          { t: "It's too late to help this pregnancy", ok: false, harm: 25, pit: "pregnancy", why: "Brain damage continues throughout pregnancy." },
          { t: "Ignore — focus only on the boy", ok: false, harm: 25, pit: "pregnancy", why: "The current fetus is exposed." }
        ] },
      { type: "choose", tag: "Protect", q: "Also consider?", sec: "manage",
        teach: "Protect: check for neglect; social support. Contraception and folic acid for future pregnancies with abstinence. Antenatal visits are the chance to ask and advise.",
        options: [
          { t: "Check for neglect, arrange social support, plan contraception after delivery", ok: true, why: "Protection and future-pregnancy planning are listed.", ref: "FASD chapter" },
          { t: "Remove the child immediately without assessment", ok: false, harm: 20, why: "Assess and support first." },
          { t: "No follow-up needed", ok: false, harm: 15, why: "The family needs support." },
          { t: "Small amounts of ara are safe in pregnancy", ok: false, harm: 25, why: "No amount of alcohol is safe in pregnancy." }
        ] }
    ],
    debrief: `<ul><li>FAS = <b>2 of 3 facial features + growth ≤ 10th centile + brain involvement</b>; most of the spectrum has no face.</li>
      <li>Early intervention: special education, therapies, routines, treat ADHD.</li>
      <li><b>No alcohol in pregnancy</b>; ask about ara/bangchang at antenatal visits.</li>
      <li>Support the mother without blame; check for neglect.</li></ul>`
  });
})();
