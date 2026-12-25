/* Clinical Quest cases, set 313 (18 Dec 2026): Consultant set 313: fragile X, trisomy 18, 22q11.2/microdeletions, OI, salivary glands.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Fragile X: one gene, three generations ===================== */
  add({
    id: "fragx-boy-uncle-grandfather-tremor", chapter: "fragile-x-syndrome", chapterTitle: "Fragile X Syndrome and FMR1 Premutation (FXTAS, Ovarian Insufficiency)",
    title: "The boy, his grandfather's tremor and his mother's periods", teaser: "A 4-year-old boy has speech delay, hand-flapping and poor eye contact; a karyotype was 'normal'. His maternal uncle is 'slow', his grandfather has a worsening tremor and unsteadiness, and his 34-year-old mother's periods have stopped. The consultant orders the right test and sees one gene running through three generations.", specialty: "Clinical Genetics / Developmental Paediatrics", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Think Three Generations", diagnosis: "Fragile X syndrome (FMR1 full mutation) in a family with premutation carriers",
    patient: "Boy, 4 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { HC: "+1.5 SD", Pulse: "100", Development: "10 words", Behaviour: "hand-flapping" }, start: 75, target: 133,
    decay: { grace: 128, every: 15, drop: 2, why: "Each month without therapy and family counselling is lost." },
    objectives: [
      { t: "Recognise fragile X and order the right test", stages: [3, 4] },
      { t: "Start developmental care", stages: [5, 6] },
      { t: "Recognise premutation disease in relatives", stages: [7, 8] },
      { t: "Counsel inheritance correctly", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "karyotype-only", t: "Ordering only a karyotype." },
      { id: "fxtas-et", t: "Treating the grandfather's tremor as essential tremor for years." },
      { id: "father-sons", t: "Telling a premutation father his sons are at risk." },
      { id: "forget-mother", t: "Forgetting the mother." }
    ],
    intro: "<p>A <b>4-year-old boy</b> has <b>10 words</b>, <b>hand-flapping</b>, <b>poor eye contact</b> and is very active. A <b>karyotype was reported normal</b>. His <b>maternal uncle is 'slow'</b>. His <b>maternal grandfather, 66</b>, has a tremor called essential tremor, and is now unsteady and forgetful. His <b>mother, 34, has had no periods</b> for 8 months.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Development and behaviour", a: "<b>Speech delay, perseverative speech, social anxiety, hyperactivity.</b>", k: "key", min: 1, why: "Speech delay with autistic features fits fragile X.", sec: "presentation" },
        { t: "Maternal family", a: "<b>Uncle with learning disability; grandfather with tremor, ataxia and memory loss.</b>", k: "key", min: 1, why: "Affected maternal relatives point to an X-linked FMR1 family.", sec: "overview" },
        { t: "Mother's health", a: "<b>Amenorrhoea at 34 with hot flushes.</b>", k: "key", min: 1, why: "Premature ovarian insufficiency suggests a premutation.", sec: "presentation" },
        { t: "Seizures", a: "None.", k: "ok", min: 1, why: "Seizures occur in about 15% of males with fragile X.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Face and body", a: "<b>Long face, large protuberant ears, prominent forehead, flexible joints, flat feet.</b>", k: "key", min: 1, why: "Typical fragile X features.", sec: "presentation" },
        { t: "Heart", a: "Mid-systolic click.", k: "ok", min: 1, why: "Mitral valve prolapse is associated.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "FMR1 DNA analysis (PCR + Southern blot), via referral laboratory", tier: 3, tat: 120, a: "<b>Full mutation: >200 CGG repeats, methylated.</b>", k: "key", why: "FMR1 DNA testing confirms fragile X.", sec: "invest" },
        { t: "Repeat karyotype", tier: 3, tat: 120, a: "Normal again.", k: "harm", why: "The fragile site is not seen with modern karyotyping.", sec: "pearls" },
        { t: "Echocardiogram", tier: 3, tat: 120, a: "Mild mitral valve prolapse.", k: "ok", why: "Checks the murmur.", sec: "invest" }
      ] },
      { type: "choose", tag: "Test", q: "Why was the 'normal karyotype' falsely reassuring?", sec: "pearls",
        teach: "Ordering only a karyotype misses fragile X: the old fragile site is not seen with modern methods. Use FMR1 DNA analysis (PCR + Southern blot for repeat size and methylation).",
        options: [
          { t: "Karyotype does not detect fragile X; FMR1 DNA analysis is needed", ok: true, why: "The CGG repeat expansion needs DNA testing.", ref: "Merck 2025" },
          { t: "A normal karyotype excludes all genetic causes", ok: false, harm: 20, pit: "karyotype-only", why: "Many genetic causes are invisible on karyotype." },
          { t: "Repeat the karyotype", ok: false, harm: 15, pit: "karyotype-only", why: "A repeat karyotype will be normal again and adds nothing." },
          { t: "Only a brain MRI can help", ok: false, harm: 10, why: "FMR1 testing is the diagnostic step." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "FMR1 shows >200 methylated CGG repeats. Diagnosis?", sec: "overview",
        teach: "Full mutation (>200 repeats, methylated, silenced) = fragile X syndrome — the most common inherited cause of intellectual disability and autism. 55–200 = premutation (FXTAS, FXPOI).",
        options: [
          { t: "Fragile X syndrome (full mutation)", ok: true, why: "Over 200 methylated repeats silence FMR1.", ref: "Merck 2025" },
          { t: "Premutation carrier only", ok: false, harm: 15, why: "Premutation is 55–200 repeats." },
          { t: "Idiopathic autism", ok: false, harm: 15, why: "A genetic cause has been found." },
          { t: "Down syndrome", ok: false, harm: 10, why: "The karyotype is normal and FMR1 is expanded." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "What does he need now? Select all that apply.", sec: "manage",
        teach: "Early intervention: speech and language therapy, occupational therapy, developmental support, inclusive school support. Medicines only for target symptoms (stimulants not on NEML; SSRIs for anxiety) — benefit in some. No disease-specific drug.",
        options: [
          { t: "Speech and language therapy", ok: true, why: "Speech delay is central to his difficulties.", ref: "Merck 2025" },
          { t: "Occupational therapy and developmental support", ok: true, why: "Supports daily skills and behaviour." },
          { t: "Inclusive school support", ok: true, why: "Education plans help long-term outcomes." },
          { t: "A drug that cures fragile X", ok: false, harm: 15, why: "No disease-specific drug exists." }
        ] },
      { type: "choose", tag: "Medicine", q: "His anxiety is severe. What about medicines?", sec: "drugs",
        teach: "Medicines for target symptoms: stimulants for attention/hyperactivity, antidepressants and anxiolytics such as sertraline (or fluoxetine, NEML) for anxiety — benefit in some children; alongside therapy.",
        options: [
          { t: "Consider an SSRI for target anxiety alongside therapy, reviewing benefit", ok: true, why: "SSRIs help anxiety in some children.", ref: "Merck 2025" },
          { t: "Medicines instead of therapy", ok: false, harm: 15, why: "Therapy remains the core." },
          { t: "Antipsychotic for everyone with fragile X", ok: false, harm: 15, why: "Only for specific severe problems." },
          { t: "No treatment for anxiety ever", ok: false, harm: 10, why: "Target symptoms can be treated." }
        ] },
      { type: "choose", tag: "Grandfather", q: "The grandfather's 'essential tremor' is now with ataxia and memory loss.", sec: "scenarios",
        teach: "65-year-old labelled essential tremor now unsteady and forgetful: ask about grandchildren with ID; MRI (middle cerebellar peduncle signal); FMR1 test for FXTAS. Treating it as essential tremor for years misses FXTAS and family risk.",
        options: [
          { t: "Suspect FXTAS: MRI and FMR1 testing", ok: true, why: "Late-onset tremor-ataxia with an affected grandson fits FXTAS.", ref: "Merck 2026" },
          { t: "Essential tremor: increase propranolol", ok: false, harm: 20, pit: "fxtas-et", why: "Ataxia and dementia are not essential tremor." },
          { t: "Normal ageing", ok: false, harm: 20, pit: "fxtas-et", why: "Progressive ataxia is not normal ageing." },
          { t: "Parkinson disease: levodopa only", ok: false, harm: 15, why: "Intention tremor and ataxia point to FXTAS." }
        ] },
      { type: "choose", tag: "Mother", q: "The mother, 34, has amenorrhoea with high FSH.", sec: "scenarios",
        teach: "Woman, 34, amenorrhoea with high FSH and a relative with autism: consider FMR1 premutation (FXPOI); counsel re fertility and the risk the premutation expands in a child. Forgetting the mother leads to further affected children.",
        options: [
          { t: "Likely premutation with ovarian insufficiency: test her and counsel about fertility and future children", ok: true, why: "She is almost certainly a carrier.", ref: "Merck 2025" },
          { t: "Stress-related amenorrhoea", ok: false, harm: 15, pit: "forget-mother", why: "High FSH means ovarian insufficiency." },
          { t: "Only the child matters", ok: false, harm: 20, pit: "forget-mother", why: "Future pregnancies are at risk." },
          { t: "She cannot be a carrier: she is healthy", ok: false, harm: 15, why: "Premutation carriers are usually intellectually normal." }
        ] },
      { type: "choose", tag: "Father's line", q: "The boy's father asks whether he passed it on.", sec: "scenarios",
        teach: "A father passes his X only to daughters; the boy's X came from his mother. A premutation father passes his premutation unchanged to all daughters and to no sons.",
        options: [
          { t: "No: a boy gets his X from his mother; fathers pass their X only to daughters", ok: true, why: "X-linked inheritance explains it.", ref: "MedlinePlus" },
          { t: "Yes, from the father", ok: false, harm: 15, why: "A father gives his Y, not his X, to sons." },
          { t: "Both parents equally", ok: false, harm: 10, why: "The boy's affected X is maternal." },
          { t: "It is never inherited", ok: false, harm: 15, why: "Fragile X is X-linked and runs in families." }
        ] },
      { type: "choose", tag: "Cascade", q: "The grandfather proves to be a premutation carrier. Which of his children inherited it?", sec: "pearls",
        teach: "Premutation men: all daughters carry it; sons do not. Telling a premutation father his sons are at risk is wrong counselling. His daughters' premutation can expand to a full mutation in their children.",
        options: [
          { t: "All his daughters carry it; none of his sons", ok: true, why: "He passes his X to every daughter and to no son.", ref: "Merck 2026" },
          { t: "All his sons are at risk", ok: false, harm: 20, pit: "father-sons", why: "Sons receive his Y chromosome." },
          { t: "Half of all his children", ok: false, harm: 15, why: "X-linked paternal transmission goes to all daughters." },
          { t: "None of his children", ok: false, harm: 15, why: "All daughters inherit his X." }
        ] }
    ],
    debrief: "<ul><li>Speech delay + autistic features + long face/large ears + maternal relatives with ID → FMR1 DNA test, not karyotype.</li><li>>200 methylated repeats = fragile X; 55–200 = premutation (FXTAS, FXPOI).</li><li>Speech therapy, OT, school support; SSRIs/stimulants for target symptoms only.</li><li>Grandfather's tremor + ataxia + dementia = FXTAS (MRI, FMR1). Mother with early ovarian failure = premutation.</li><li>Fathers pass the premutation to all daughters, no sons; mothers' premutations can expand — cascade counselling.</li></ul>"
  });

  /* ===================== 2. Trisomy 18: honest words and a birth plan ===================== */
  add({
    id: "t18-scan-clenched-hands-plan", chapter: "trisomy-13-18", chapterTitle: "Trisomy 18 (Edwards) & Trisomy 13 (Patau)",
    title: "Clenched hands on the 20-week scan", teaser: "A 39-year-old's anomaly scan shows clenched hands, growth restriction and a heart defect; a private screening test says 'trisomy 18 positive'. Someone has already told her the baby is 'incompatible with life'. The consultant confirms before acting, replaces 'lethal' with honest numbers, and helps the family make a birth plan that is theirs.", specialty: "Fetal Medicine / Neonatology / Palliative Care", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Life-Limiting, Not Lethal", diagnosis: "Trisomy 18 (Edwards syndrome), confirmed by amniocentesis",
    patient: "Woman, 39 years, 20 weeks pregnant", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "118/74", Pulse: "80", "Fetal growth": "<3rd centile", Liquor: "increased" }, start: 75, target: 133,
    decay: { grace: 128, every: 15, drop: 2, why: "Time to plan before birth is limited." },
    objectives: [
      { t: "Confirm before acting", stages: [3] },
      { t: "Counsel honestly and plan the birth", stages: [4, 5] },
      { t: "Support the family's chosen path after birth", stages: [6, 7] },
      { t: "Follow survivors and counsel for the future", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "nips-alone", t: "Acting on a positive NIPS alone." },
      { id: "lethal", t: "Calling the condition 'lethal'." },
      { id: "no-birth-plan", t: "No plan agreed before a known birth." },
      { id: "stop-followup", t: "Stopping follow-up in a surviving child." }
    ],
    intro: "<p>A <b>39-year-old</b> in her third pregnancy has a <b>20-week anomaly scan</b> showing <b>clenched hands with overlapping fingers</b>, <b>growth restriction</b>, a <b>ventricular septal defect</b> and extra fluid. A private <b>screening blood test reported 'trisomy 18 positive'</b>. Someone told her the baby is 'incompatible with life'.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Previous pregnancies and family", a: "Two healthy children; no family history of chromosome problems.", k: "key", min: 1, why: "Guides recurrence counselling.", sec: "populations" },
        { t: "What she has been told and wants", a: "<b>Frightened by 'incompatible with life'; wants to know what is true.</b>", k: "key", min: 1, why: "Counselling starts with what the family understands and values.", sec: "manage" },
        { t: "Screening test type", a: "<b>Cell-free DNA screening (NIPS) only.</b>", k: "key", min: 1, why: "NIPS is a screen, less accurate for T18 than T21.", sec: "invest" },
        { t: "Family support and beliefs", a: "Husband supportive; family religious and close.", k: "ok", min: 1, why: "Values shape the birth plan.", sec: "manage" }
      ] },
      { type: "exam", q: "Review the scan.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fetal findings", a: "<b>Clenched fists with overlapping fingers, rocker-bottom feet, VSD, growth restriction, polyhydramnios.</b>", k: "key", min: 1, why: "A classic trisomy 18 pattern.", sec: "presentation" },
        { t: "Maternal wellbeing", a: "Well; BP normal.", k: "ok", min: 1, why: "Maternal health matters to planning.", sec: "manage" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Amniocentesis: karyotype / FISH / microarray", tier: 3, tat: 120, a: "<b>47,XX,+18 — full trisomy 18.</b>", k: "key", why: "Confirms the diagnosis prenatally.", sec: "invest" },
        { t: "Fetal echocardiography", tier: 3, tat: 120, a: "VSD with valve thickening.", k: "ok", why: "Defines the heart defect for planning.", sec: "invest" },
        { t: "Decide on the pregnancy from the screening result alone", tier: 1, tat: 5, a: "—", k: "harm", why: "Screening results must be confirmed first.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Confirm", q: "Is the screening result enough to diagnose trisomy 18?", sec: "pearls",
        teach: "Acting on a positive NIPS alone risks false positives and placental mosaicism — confirm by karyotype (amniocentesis or postnatal). NIPS has lower accuracy for T18/T13 than T21. A CVS result may reflect placenta-only mosaicism.",
        options: [
          { t: "No: confirm with amniocentesis karyotype before any decision", ok: true, why: "Screening can be falsely positive.", ref: "Merck 2025" },
          { t: "Yes: screening is diagnostic", ok: false, harm: 25, pit: "nips-alone", why: "NIPS is only a screen and can be falsely positive." },
          { t: "Repeat the screening test instead", ok: false, harm: 15, pit: "nips-alone", why: "A diagnostic test is needed." },
          { t: "Wait for birth to find out", ok: false, harm: 10, why: "Prenatal confirmation allows planning." }
        ] },
      { type: "choose", tag: "Words", q: "Amniocentesis confirms full trisomy 18. How do you describe the outlook?", sec: "conflicts",
        teach: "Do not use 'lethal' — say 'life-limiting'; give real figures: about half of liveborn T18 babies live >1 week; 5–10% reach 1 year; adults are reported. Honest, balanced counselling of possibilities and uncertainty.",
        options: [
          { t: "Life-limiting: about half live beyond a week and 5–10% reach a year; many die before or soon after birth", ok: true, why: "Honest figures respect the family.", ref: "Cereda 2012" },
          { t: "'Lethal — incompatible with life'", ok: false, harm: 25, pit: "lethal", why: "Inaccurate: some children live for years." },
          { t: "'Most children do well'", ok: false, harm: 20, why: "Saying most do well is false reassurance." },
          { t: "Avoid giving numbers", ok: false, harm: 10, why: "Families need real information." }
        ] },
      { type: "choose", tag: "Birth plan", multi: true, q: "The family chooses to continue. What goes in the birth plan? Select all that apply.", sec: "manage",
        teach: "Agree a birth plan: place of delivery, resuscitation wishes, comfort measures, who the family wants present. Involve a palliative-care team. No plan before a known birth risks unwanted resuscitation or missed comfort.",
        options: [
          { t: "Place of delivery and who will be present", ok: true, why: "The family's wishes shape the birth.", ref: "Cereda 2012" },
          { t: "Resuscitation wishes", ok: true, why: "Avoids unwanted or missed interventions." },
          { t: "Comfort measures and palliative team involvement", ok: true, why: "Ensures comfort and support." },
          { t: "Leave all decisions to the night team at delivery", ok: false, harm: 20, pit: "no-birth-plan", why: "Decisions under pressure may not match the family's wishes." }
        ] },
      { type: "choose", tag: "Shared decision", q: "Which care path is right after birth?", sec: "manage",
        teach: "No cure — care is supportive and tailored. Comfort-focused care (warmth, feeding by cup/spoon/NG, pain and seizure control, family time) and life-prolonging care (tube feeding, respiratory support, selected surgery) are both legitimate; decide with the family.",
        options: [
          { t: "Either comfort-focused or life-prolonging care can be right; decide with the family", ok: true, why: "Both are legitimate choices.", ref: "Merck 2025" },
          { t: "Only comfort care is ever allowed", ok: false, harm: 15, why: "Life-prolonging care is a legitimate option." },
          { t: "Full intensive care must always be given", ok: false, harm: 15, why: "Comfort care is also legitimate." },
          { t: "Doctors decide alone", ok: false, harm: 20, why: "Decisions are shared with the family." }
        ] },
      { type: "choose", tag: "Heart surgery", q: "At 3 months the baby is alive and the family asks about heart surgery.", sec: "scenarios",
        teach: "Family requests full treatment including heart surgery: discuss outcomes honestly; referral is reasonable (82–91% survive surgery). Central apnoea remains the leading cause of death.",
        options: [
          { t: "Discuss honestly; referral for cardiac surgery is reasonable (most survive surgery)", ok: true, why: "Selected surgery is a legitimate life-prolonging option.", ref: "Cereda 2012" },
          { t: "Refuse: trisomy 18 excludes surgery", ok: false, harm: 20, pit: "lethal", why: "Surgery is a reasonable option." },
          { t: "Promise surgery will cure her", ok: false, harm: 15, why: "Apnoea and other problems remain." },
          { t: "Avoid the conversation", ok: false, harm: 15, why: "The family needs an honest discussion." }
        ] },
      { type: "choose", tag: "Survivor", q: "At 2 years her AFP is raised.", sec: "followup",
        teach: "Surviving children: trisomy 18 surveillance — AFP and abdominal ultrasound for hepatoblastoma and Wilms tumour; eyes, hearing, teeth, spine. Stopping follow-up in a surviving child misses tumours.",
        options: [
          { t: "Abdominal ultrasound for hepatoblastoma; continue surveillance", ok: true, why: "Hepatoblastoma is screened for in survivors.", ref: "Merck 2025" },
          { t: "Ignore: tumours don't matter in trisomy 18", ok: false, harm: 20, pit: "stop-followup", why: "Survivors deserve standard care." },
          { t: "Stop follow-up after the first year", ok: false, harm: 20, pit: "stop-followup", why: "Tumour surveillance continues beyond the first year." },
          { t: "Repeat AFP in 2 years", ok: false, harm: 15, why: "A raised AFP needs imaging now." }
        ] },
      { type: "choose", tag: "Recurrence", q: "The parents ask about the next pregnancy.", sec: "populations",
        teach: "Recurrence about 1% for full trisomy; translocation carriers higher — karyotype parents if a translocation is found. Older maternal age raises risk. Offer genetic counselling and bereavement support where needed.",
        options: [
          { t: "About 1% recurrence for full trisomy; genetic counselling and screening next time", ok: true, why: "Full trisomy usually arises by chance.", ref: "Cereda 2012" },
          { t: "50% recurrence", ok: false, harm: 15, why: "That overstates the risk." },
          { t: "Zero risk", ok: false, harm: 10, why: "Risk is low but not zero, and rises with age." },
          { t: "Parental karyotypes always required", ok: false, harm: 5, why: "Needed if a translocation is found." }
        ] }
    ],
    debrief: "<ul><li>Clenched hands with overlapping fingers, rocker-bottom feet, VSD, growth restriction = suspect trisomy 18.</li><li>NIPS is a screen: confirm by amniocentesis karyotype before any decision.</li><li>Say 'life-limiting', not 'lethal': about half live >1 week, 5–10% reach 1 year.</li><li>Birth plan in pregnancy (place, resuscitation, comfort, palliative team); comfort or life-prolonging care are both legitimate; heart surgery referral reasonable.</li><li>Survivors: AFP and abdominal ultrasound (hepatoblastoma, Wilms). Recurrence about 1% for full trisomy.</li></ul>"
  });

  /* ===================== 3. 22q11.2 deletion: the heart baby who seized on day 3 ===================== */
  add({
    id: "digeorge-truncus-day3-seizure", chapter: "microdeletion-syndromes", chapterTitle: "Microdeletion Syndromes: Prader-Willi, Angelman, Williams and 22q11.2 Deletion",
    title: "A heart baby who seizes on day 3", teaser: "A newborn with truncus arteriosus has a seizure on day 3. The team prepares antiseizure drugs and a karyotype. The consultant checks calcium first, orders the test that can actually see the deletion, and maps out a lifetime of linked problems — then meets three more children with deletions too small for a karyotype.", specialty: "Neonatology / Clinical Genetics", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Calcium in Every Conotruncal Baby", diagnosis: "22q11.2 deletion syndrome with hypocalcaemic seizure",
    patient: "Boy, 3 days, 2.9 kg", setting: "National referral hospital, Thimphu (JDWNRH) — NICU",
    vitals: { SpO2: "86%", Pulse: "160", "Ionised Ca": "pending", Temp: "36.9 °C" }, start: 65, target: 134,
    decay: { grace: 129, every: 12, drop: 2, why: "Untreated hypocalcaemia causes further seizures and arrhythmia." },
    objectives: [
      { t: "Find and treat the cause of the seizure", stages: [3, 4] },
      { t: "Confirm the deletion with the right test", stages: [5, 6] },
      { t: "Plan multisystem care and family testing", stages: [7, 8] },
      { t: "Recognise other microdeletion syndromes", stages: [9] }
    ],
    pitfalls: [
      { id: "no-calcium", t: "Not checking calcium in a neonate with a conotruncal defect." },
      { id: "karyotype-only", t: "Ordering only a karyotype." },
      { id: "pws-advice", t: "Treating Prader-Willi obesity with advice alone." },
      { id: "williams-anaesthesia", t: "Forgetting anaesthetic risk in Williams syndrome." }
    ],
    intro: "<p>A <b>3-day-old boy</b> with <b>truncus arteriosus</b> on echo has a <b>focal seizure</b>. He also has a <b>cleft of the soft palate</b> and feeds poorly. The team is drawing up phenobarbital and plans a <b>karyotype</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Seizure details", a: "<b>Jittery, then focal twitching of the right arm; glucose normal.</b>", k: "key", min: 1, why: "Jitteriness and seizures in a heart baby suggest low calcium.", sec: "glance" },
        { t: "Feeding and palate", a: "<b>Milk from the nose; soft palate cleft.</b>", k: "key", min: 1, why: "Cleft palate is part of 22q11.2 deletion.", sec: "presentation" },
        { t: "Parents' health", a: "<b>Mother had a 'hole in the heart' repaired and nasal speech.</b>", k: "key", min: 1, why: "About 10% of 22q11.2 deletions are inherited from a mildly affected parent.", sec: "conflicts" },
        { t: "Maternal vitamin D, prematurity", a: "Term; mother took vitamin D.", k: "ok", min: 1, why: "Other causes of neonatal hypocalcaemia.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Face, palate", a: "Small mouth, hooded eyelids, cleft soft palate.", k: "key", min: 1, why: "Facial features of 22q11.2 deletion.", sec: "presentation" },
        { t: "Neurology between seizures", a: "Jittery; increased tone.", k: "ok", min: 1, why: "Neuromuscular irritability fits hypocalcaemia.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Serum (ionised) calcium, magnesium, glucose", tier: 2, tat: 30, a: "<b>Ionised calcium very low; magnesium normal.</b>", k: "key", why: "Hypocalcaemia from parathyroid hypoplasia.", sec: "invest" },
        { t: "FISH for 22q11.2 or chromosomal microarray", tier: 3, tat: 120, a: "<b>22q11.2 deletion (~3 Mb).</b>", k: "key", why: "Microdeletions need FISH or microarray.", sec: "invest" },
        { t: "FBC, lymphocyte subsets, renal ultrasound", tier: 2, tat: 120, a: "Low T-cell count; one small kidney.", k: "ok", why: "Thymic and renal involvement.", sec: "invest" },
        { t: "Routine karyotype only", tier: 3, tat: 120, a: "Normal.", k: "harm", why: "A karyotype sees deletions larger than ~5 Mb and misses this one.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Seizure", q: "What is the first priority?", sec: "pearls",
        teach: "Not checking calcium in a neonate with a conotruncal defect risks hypocalcaemic seizures. Neonate with truncus arteriosus and a seizure on day 3: check calcium; 22q11.2 FISH/microarray.",
        options: [
          { t: "Check calcium now — hypocalcaemia is the likely cause", ok: true, why: "Conotruncal defect plus seizure suggests 22q11.2 hypocalcaemia.", ref: "MedlinePlus" },
          { t: "Phenobarbital only", ok: false, harm: 20, pit: "no-calcium", why: "Treats the seizure but not the cause." },
          { t: "Lumbar puncture first", ok: false, harm: 10, why: "Check calcium first in this setting." },
          { t: "Wait for the karyotype", ok: false, harm: 20, pit: "no-calcium", why: "Calcium must be checked and corrected now." }
        ] },
      { type: "choose", tag: "Treat", q: "Ionised calcium is very low. Treatment?", sec: "manage",
        teach: "22q11.2: calcium gluconate IV for symptomatic hypocalcaemia, then oral calcium; monitor. Calcium gluconate and calcium carbonate are on the NEML.",
        options: [
          { t: "IV calcium gluconate (NEML) with monitoring, then oral calcium", ok: true, why: "Symptomatic hypocalcaemia needs IV calcium.", ref: "MedlinePlus" },
          { t: "Oral vitamin D only and wait", ok: false, harm: 20, why: "Too slow for a seizing baby." },
          { t: "Phenobarbital and no calcium", ok: false, harm: 20, pit: "no-calcium", why: "The cause remains untreated." },
          { t: "Magnesium only", ok: false, harm: 15, why: "Magnesium is normal; calcium is low." }
        ] },
      { type: "choose", tag: "Test", q: "Why not rely on the karyotype?", sec: "invest",
        teach: "Microdeletions are 1–3 megabases — too small for a routine karyotype (which sees >~5 Mb); use FISH or chromosomal microarray.",
        options: [
          { t: "The deletion is too small for a karyotype; FISH or microarray is needed", ok: true, why: "A karyotype misses deletions of 1–3 Mb.", ref: "Merck 2025" },
          { t: "Karyotype is the best test", ok: false, harm: 15, pit: "karyotype-only", why: "It misses microdeletions." },
          { t: "No genetic test needed", ok: false, harm: 15, why: "Diagnosis guides lifelong care." },
          { t: "Only sequencing of one gene", ok: false, harm: 10, why: "The deletion spans many genes." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "FISH shows a 22q11.2 deletion. Diagnosis?", sec: "overview",
        teach: "22q11.2 deletion syndrome (DiGeorge/velocardiofacial): conotruncal heart defect, cleft/submucous cleft with nasal speech, hypocalcaemia (parathyroid hypoplasia), infections (thymic hypoplasia), learning and later psychiatric problems.",
        options: [
          { t: "22q11.2 deletion syndrome", ok: true, why: "Truncus, cleft, hypocalcaemia and low T cells with the deletion.", ref: "Merck 2025" },
          { t: "Isolated congenital heart disease", ok: false, harm: 15, why: "Multisystem features and the deletion define a syndrome." },
          { t: "Williams syndrome", ok: false, harm: 10, why: "Williams is 7q11.23 with supravalvular stenosis." },
          { t: "Down syndrome", ok: false, harm: 10, why: "The karyotype is normal, so this is not Down syndrome." }
        ] },
      { type: "choose", tag: "Lifelong care", multi: true, q: "Which needs does he have? Select all that apply.", sec: "manage",
        teach: "22q11.2: cardiac surgery; calcium monitoring; infection and immune review; cleft and speech surgery/therapy; hearing; development and learning; psychiatric follow-up later.",
        options: [
          { t: "Cardiac surgery and calcium monitoring", ok: true, why: "Heart and parathyroid problems are lifelong.", ref: "MedlinePlus" },
          { t: "Immune review for infections", ok: true, why: "Thymic hypoplasia causes infections." },
          { t: "Cleft repair, speech therapy and hearing checks", ok: true, why: "Palate and hearing problems affect speech." },
          { t: "Nothing after heart surgery", ok: false, harm: 20, why: "Many problems continue, including psychiatric illness later." }
        ] },
      { type: "choose", tag: "Mother", q: "His mother had heart surgery and has nasal speech.", sec: "conflicts",
        teach: "Mostly sporadic, but ~10% of 22q11.2 are inherited; mildly affected parents are found on testing. Parental testing when a deletion is found; recurrence counselling.",
        options: [
          { t: "Offer parental testing — she may carry the deletion (50% risk to each child)", ok: true, why: "About 10% are inherited from a mildly affected parent.", ref: "Merck 2025" },
          { t: "Parents never need testing", ok: false, harm: 15, why: "Parental testing changes recurrence risk." },
          { t: "Only test the father", ok: false, harm: 10, why: "The mother's features suggest she carries it." },
          { t: "Recurrence is impossible", ok: false, harm: 15, why: "An affected parent has a 50% risk per child." }
        ] },
      { type: "choose", tag: "Other deletions", q: "Three other children: (a) 5-year-old eating from bins, obese, short, skin picking; (b) toddler always laughing, no words, jerky gait, seizures; (c) very friendly child with a murmur needing dental anaesthesia. What matters most?", sec: "scenarios",
        teach: "Prader-Willi: food security plan (locked food, supervision) — hyperphagia is biological; advice alone fails. Angelman: microarray/15q testing, EEG, seizure control. Williams: supravalvular aortic stenosis — cardiology before anaesthesia (higher anaesthetic risk).",
        options: [
          { t: "PWS: food security plan; Angelman: 15q testing and EEG; Williams: cardiology review before anaesthesia", ok: true, why: "Each syndrome has its own key risk.", ref: "Merck 2025" },
          { t: "Diet advice alone for the Prader-Willi child", ok: false, harm: 20, pit: "pws-advice", why: "Hyperphagia is biological; food must be secured." },
          { t: "Routine dental anaesthesia for the Williams child", ok: false, harm: 25, pit: "williams-anaesthesia", why: "Cardiac events can occur under anaesthesia." },
          { t: "Karyotype for all three", ok: false, harm: 15, pit: "karyotype-only", why: "Microdeletions need microarray, FISH or methylation tests." }
        ] }
    ],
    debrief: "<ul><li>Conotruncal heart defect + cleft palate + neonatal seizure = check calcium first; IV calcium gluconate (NEML).</li><li>Microdeletions (1–3 Mb) are invisible on karyotype — FISH or microarray.</li><li>22q11.2: heart surgery, calcium, immune review, cleft/speech, hearing, learning and psychiatric follow-up; ~10% inherited — test parents.</li><li>Prader-Willi: hyperphagia needs a food security plan, not just advice. Angelman: laughter, no speech, ataxia, seizures — 15q testing/EEG.</li><li>Williams: supravalvular aortic stenosis; cardiology before anaesthesia.</li></ul>"
  });

  /* ===================== 4. OI or abuse? Both questions at once ===================== */
  add({
    id: "oi-infant-femur-blue-sclerae", chapter: "osteogenesis-imperfecta", chapterTitle: "Osteogenesis Imperfecta (Brittle Bone Disease)",
    title: "A femur fracture from rolling off a bed", teaser: "A 9-month-old has a femur fracture after 'rolling off a low bed'. Her sclerae are blue and her father broke many bones as a child. One doctor wants police; another says 'brittle bones' and wants to send her home. The consultant holds both possibilities, investigates properly, treats the bone disease with the right child dose — and protects the child either way.", specialty: "Paediatrics / Orthopaedics / Child Protection", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Hold Both Possibilities", diagnosis: "Osteogenesis imperfecta type I (COL1A1), with child protection assessment completed",
    patient: "Girl, 9 months, 8 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "130", Temp: "36.8 °C", Sclerae: "blue", Weight: "8 kg" }, start: 70, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "Delay risks either an unprotected child or untreated fragile bones." },
    objectives: [
      { t: "Investigate both OI and abuse properly", stages: [3, 4] },
      { t: "Confirm OI and avoid false labels", stages: [5, 6] },
      { t: "Treat bones with correct child dosing", stages: [7] },
      { t: "Recognise abuse patterns and lifelong needs", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "abuse-every", t: "Labelling every infant fracture as abuse." },
      { id: "brittle-accept", t: "Accepting 'brittle bones' without a work-up." },
      { id: "adult-alendronate", t: "Using adult alendronate 70 mg weekly dosing in a child." },
      { id: "hearing-forgotten", t: "Forgetting hearing." }
    ],
    intro: "<p>A <b>9-month-old girl</b> has a <b>spiral femur fracture</b> after reportedly <b>rolling off a low bed</b>. She has <b>blue sclerae</b>. Her <b>father had many fractures as a child</b> and now wears hearing aids. One doctor wants to call the police; another says 'brittle bones' and wants to discharge her.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mechanism and timing", a: "Fell about 40 cm onto a mat; brought in within an hour; story consistent.", k: "key", min: 1, why: "A consistent story and prompt presentation matter; minor trauma fractures suggest fragility.", sec: "ddx" },
        { t: "Family history", a: "<b>Father: many childhood fractures, blue sclerae, hearing loss.</b>", k: "key", min: 1, why: "Autosomal dominant OI type I is often inherited.", sec: "overview" },
        { t: "Previous injuries, bruises, social concerns", a: "None known.", k: "key", min: 1, why: "Part of an objective child-protection assessment.", sec: "invest" },
        { t: "Diet and vitamin D", a: "Breastfed; vitamin D drops irregular.", k: "ok", min: 1, why: "Rickets is a differential.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sclerae, teeth, joints", a: "<b>Blue sclerae; lax joints; no teeth yet.</b>", k: "key", min: 1, why: "Blue sclerae and hypermobility support OI.", sec: "presentation" },
        { t: "Full skin and skeletal examination", a: "No bruises, burns or other tender areas.", k: "key", min: 1, why: "Bruises would raise abuse concern.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Skeletal survey", tier: 2, tat: 60, a: "<b>Femur fracture; generalised osteopenia; one healing forearm fracture; no metaphyseal or posterior rib fractures.</b>", k: "key", why: "Required in any child under 24 months with possible abuse.", sec: "invest" },
        { t: "Calcium, phosphate, ALP, vitamin D", tier: 2, tat: 60, a: "Normal calcium and phosphate; vitamin D low-normal.", k: "key", why: "Excludes rickets; treat deficiency.", sec: "invest" },
        { t: "COL1A1/COL1A2 genetic testing (referral)", tier: 3, tat: 120, a: "<b>COL1A1 pathogenic variant (same as father).</b>", k: "key", why: "Confirms OI.", sec: "invest" }
      ] },
      { type: "choose", tag: "Approach", q: "How do you resolve the disagreement between the two doctors?", sec: "scenarios",
        teach: "Infant with femur fracture, rolling-off-bed story, blue sclerae, parent with fractures: still do a skeletal survey; OI likely — genetic testing; child-protection review jointly. A child can have OI and also be abused. No single fracture proves abuse.",
        options: [
          { t: "Investigate both: skeletal survey, bone bloods, genetics, and a joint child-protection review", ok: true, why: "OI and abuse can coexist; both must be assessed.", ref: "Merck 2025" },
          { t: "Discharge: it is brittle bones", ok: false, harm: 25, pit: "brittle-accept", why: "An abused child could be sent home." },
          { t: "Call police and remove the child before any tests", ok: false, harm: 20, pit: "abuse-every", why: "Clinical evidence must be gathered first." },
          { t: "Treat the fracture only", ok: false, harm: 15, why: "The cause needs assessment." }
        ] },
      { type: "choose", tag: "Survey", q: "Why is a skeletal survey mandatory even with blue sclerae?", sec: "invest",
        teach: "Skeletal survey in any child under 24 months with possible abuse: classic metaphyseal lesions, posterior/first rib, scapular, sternal, spinous process fractures point to abuse. Accepting 'brittle bones' without work-up risks returning an abused child home.",
        options: [
          { t: "It looks for abuse-specific fractures (metaphyseal, posterior rib) that OI does not explain", ok: true, why: "A survey protects the child whatever the diagnosis.", ref: "Merck 2025" },
          { t: "It is not needed with blue sclerae", ok: false, harm: 20, pit: "brittle-accept", why: "OI does not exclude abuse." },
          { t: "Only if the parents agree", ok: false, harm: 10, why: "It is a clinical necessity in under-2s." },
          { t: "A single femur X-ray is enough", ok: false, harm: 15, why: "Other fractures must be sought." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "COL1A1 variant shared with her father; no abuse-specific fractures. Diagnosis?", sec: "overview",
        teach: "OI type I: mildest, non-deforming, blue sclerae, fractures in childhood, near-normal height, hearing loss in about half by adulthood. ~90% COL1A1/COL1A2; autosomal dominant.",
        options: [
          { t: "Osteogenesis imperfecta type I", ok: true, why: "Blue sclerae, fragility fractures, COL1A1 and family history.", ref: "Merck 2025" },
          { t: "Physical abuse", ok: false, harm: 20, pit: "abuse-every", why: "The evidence supports OI, with no abuse-specific findings." },
          { t: "Rickets", ok: false, harm: 10, why: "Bloods and X-rays are not those of rickets." },
          { t: "OI type II", ok: false, harm: 10, why: "Type II is lethal around birth." }
        ] },
      { type: "choose", tag: "Labels", q: "What lesson does this case teach about labels?", sec: "pearls",
        teach: "Labelling every infant fracture as abuse harms families and leaves OI untreated; accepting 'brittle bones' without work-up returns abused children home. Use sclerae, teeth, hearing, family history, genetics and the skeletal survey.",
        options: [
          { t: "Neither label should be applied without the full work-up", ok: true, why: "Both errors cause serious harm.", ref: "Merck 2025" },
          { t: "Always assume abuse first", ok: false, harm: 15, pit: "abuse-every", why: "Families with OI are harmed." },
          { t: "Always assume OI with blue sclerae", ok: false, harm: 15, pit: "brittle-accept", why: "Abuse can coexist with OI and must be assessed." },
          { t: "Labels don't matter", ok: false, harm: 10, why: "They change the child's safety and care." }
        ] },
      { type: "choose", tag: "Dose", q: "At 5 years she has 3 fractures in a year. She swallows tablets and can sit upright for half an hour. The specialist chooses oral alendronate. Dose for 16 kg? (NEML has only 70 mg adult weekly tablets.)", sec: "drugs",
        teach: "Bisphosphonates raise bone density and cut pain and fractures: alendronate 1 mg/kg (max 20 mg) orally once daily; INFANTS can't take it safely (gullet burns): pamidronate by vein, specialist only, about 0.5 mg/kg daily × 3 days under 2 years, about 1 mg/kg later, after vitamin D and calcium; zoledronic acid 0.0125–0.025 mg/kg IV every 3–6 months. Using adult 70 mg weekly dosing in a child is wrong.",
        options: [
          { t: "16 mg once daily (1 mg/kg), specialist-led", ok: true, why: "1 mg/kg × 16 kg = 16 mg daily, below the 20 mg maximum.", ref: "Merck 2025" },
          { t: "70 mg once weekly", ok: false, harm: 25, pit: "adult-alendronate", why: "That is the adult osteoporosis dose." },
          { t: "160 mg once daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "No treatment despite frequent fractures", ok: false, harm: 15, why: "Bisphosphonates reduce fractures." }
        ] },
      { type: "choose", tag: "Abuse pattern", q: "A different infant has posterior rib fractures, normal sclerae and no family history.", sec: "scenarios",
        teach: "Infant with posterior rib fractures and normal sclerae: highly suggestive of abuse. Classic metaphyseal lesions, posterior/first rib, scapular, sternal and spinous process fractures point to abuse.",
        options: [
          { t: "Highly suggestive of abuse: child-protection pathway now", ok: true, why: "Posterior rib fractures are abuse-specific.", ref: "Merck 2025" },
          { t: "Probably OI: discharge", ok: false, harm: 30, pit: "brittle-accept", why: "Normal sclerae and rib pattern point to abuse." },
          { t: "Calcium supplements only", ok: false, harm: 20, why: "The child's safety is the priority." },
          { t: "Wait for genetic results before acting", ok: false, harm: 25, why: "Child protection cannot wait for genetic results." }
        ] },
      { type: "choose", tag: "Lifelong", multi: true, q: "What lifelong care does she need? Select all that apply.", sec: "manage",
        teach: "OI care: audiology (hearing loss in up to 70%); dental care (dentinogenesis imperfecta); physiotherapy and OT; intramedullary rods for long bones; safe handling advice; genetic counselling (dominant: 50% risk to children of an affected parent).",
        options: [
          { t: "Regular hearing tests", ok: true, why: "Up to 70% develop hearing loss.", ref: "Merck 2025" },
          { t: "Physiotherapy, safe handling advice and orthopaedic review for rodding", ok: true, why: "Maintains strength and prevents fractures." },
          { t: "Genetic counselling for the family", ok: true, why: "Autosomal dominant: 50% risk per child." },
          { t: "Strict immobilisation to avoid fractures", ok: false, harm: 15, why: "Immobility weakens muscle and bone." }
        ] }
    ],
    debrief: "<ul><li>Infant fracture with blue sclerae and a fracturing parent: investigate OI AND abuse together — skeletal survey (any child <24 months), bone bloods, genetics, joint child-protection review.</li><li>Abuse-specific fractures: metaphyseal, posterior/first rib, scapular, sternal, spinous process — act on these.</li><li>OI type I: COL1A1/2, autosomal dominant; never label without work-up either way.</li><li>Child alendronate is 1 mg/kg daily (max 20 mg) — 16 kg = 16 mg, not the adult 70 mg weekly, and only if she can swallow and sit upright; infants: IV by a specialist.</li><li>Hearing tests, dental care, physio, rodding, genetic counselling.</li></ul>"
  });

  /* ===================== 5. Salivary glands: post-operative parotitis — and the lump nobody biopsied properly ===================== */
  add({
    id: "parotitis-postop-elderly-pus", chapter: "salivary-gland-disorders", chapterTitle: "Salivary Gland Disorders (Stones, Sialadenitis, Tumours)",
    title: "A hot swollen cheek after hip surgery", teaser: "A 78-year-old, dehydrated and on anticholinergic drugs three days after hip surgery, develops a hot, swollen, painful cheek with pus at the duct. The consultant treats the cause as well as the bug, with NEML antibiotics — then sees a slow parotid lump that someone wants to cut into, and one that has started to droop the face.", specialty: "ENT / Head and Neck", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Needle, Don't Cut", diagnosis: "Acute bacterial parotitis (S. aureus) in a dehydrated post-operative patient",
    patient: "Woman, 78 years", setting: "Regional referral hospital, Gelephu",
    vitals: { Temp: "38.6 °C", Pulse: "104", BP: "102/64", Urine: "low output" }, start: 70, target: 134,
    decay: { grace: 129, every: 12, drop: 2, why: "Untreated parotitis can abscess and spread into neck spaces." },
    objectives: [
      { t: "Recognise and treat bacterial parotitis", stages: [3, 4] },
      { t: "Correct the cause and spot an abscess", stages: [5, 6] },
      { t: "Manage stones without needless surgery", stages: [7] },
      { t: "Work up salivary lumps safely", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "antibiotic-only", t: "Antibiotic without hydration in the frail elderly." },
      { id: "open-biopsy", t: "Open biopsy of a parotid lump." },
      { id: "leave-lump", t: "Leaving a painless lump for years." },
      { id: "gland-first", t: "Removing the whole gland first for a stone." }
    ],
    intro: "<p>A <b>78-year-old woman</b>, 3 days after hip surgery, has a <b>hot, swollen, painful right cheek</b> and fever. She has drunk little and is on <b>oxybutynin</b>. Pressing the cheek brings <b>pus from the duct opening</b> inside her mouth.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fluids and drugs", a: "<b>Poor oral intake; on oxybutynin (anticholinergic).</b>", k: "key", min: 1, why: "Dehydration and anticholinergics reduce saliva flow.", sec: "populations" },
        { t: "Onset and side", a: "<b>One-sided, painful, over 24 hours.</b>", k: "key", min: 1, why: "Acute unilateral painful swelling suggests bacterial parotitis.", sec: "presentation" },
        { t: "MRSA risk", a: "Lives at home; no recent nursing-home stay.", k: "key", min: 1, why: "MRSA risk changes the antibiotic.", sec: "manage" },
        { t: "Mumps vaccination, contacts", a: "Not relevant at 78; no contacts.", k: "ok", min: 1, why: "Mumps is usually bilateral with a viral prodrome.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Parotid", a: "<b>Firm, tender, red gland; pus from Stensen duct; no fluctuant area.</b>", k: "key", min: 1, why: "Pus from the duct confirms bacterial sialadenitis.", sec: "presentation" },
        { t: "Mouth, teeth, facial nerve", a: "Dry mouth; teeth fine; facial nerve normal.", k: "ok", min: 1, why: "Excludes dental abscess; facial weakness would raise tumour concern.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Pus Gram stain and culture", tier: 2, tat: 120, a: "<b>Gram-positive cocci; S. aureus (methicillin-sensitive).</b>", k: "key", why: "Confirms the organism.", sec: "invest" },
        { t: "Ultrasound of the parotid", tier: 2, tat: 60, a: "Diffuse inflammation; no abscess or stone.", k: "key", why: "First-line imaging; excludes abscess.", sec: "invest" },
        { t: "Creatinine, electrolytes, glucose", tier: 2, tat: 60, a: "Mild AKI from dehydration.", k: "ok", why: "Dehydration drives stasis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is this?", sec: "overview",
        teach: "Acute bacterial sialadenitis follows reduced saliva flow or a blocked duct; S. aureus most common. Fever, one-sided painful swelling, firm tender red gland, pus from the duct. High risk: frail elderly, dehydrated, after surgery, on anticholinergics.",
        options: [
          { t: "Acute bacterial parotitis", ok: true, why: "Pus from the duct in a dehydrated post-operative patient.", ref: "Merck 2026" },
          { t: "Mumps", ok: false, harm: 15, why: "Unilateral with pus from the duct points to bacteria." },
          { t: "Parotid tumour", ok: false, harm: 10, why: "Acute, hot and suppurating suggests infection." },
          { t: "Dental abscess", ok: false, harm: 10, why: "Teeth are normal; pus is from the duct." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Which antibiotic, using the NEML?", sec: "drugs",
        teach: "Antibiotic active against S. aureus: dicloxacillin (not NEML), a first-generation cephalosporin, or clindamycin (not NEML). In Bhutan use cloxacillin or cefalexin. Vancomycin if MRSA is likely.",
        options: [
          { t: "Cloxacillin (or cefalexin), vancomycin only if MRSA is likely", ok: true, why: "Antistaphylococcal NEML options.", ref: "Merck 2026" },
          { t: "Metronidazole alone", ok: false, harm: 15, why: "Does not cover S. aureus." },
          { t: "Vancomycin for everyone", ok: false, harm: 10, why: "Reserved for likely MRSA." },
          { t: "No antibiotic: viral", ok: false, harm: 20, why: "Pus and Gram-positive cocci mean bacterial infection." }
        ] },
      { type: "choose", tag: "Cause", multi: true, q: "What else treats the cause? Select all that apply.", sec: "manage",
        teach: "Hydration, warm compresses, massage, sialagogues (lemon wedge or sour sweet every 2–3 hours); chlorhexidine 0.12% mouth rinse three times a day; review drugs that dry the mouth. Antibiotic without hydration in the frail elderly leaves ongoing stasis.",
        options: [
          { t: "IV/oral fluids to rehydrate", ok: true, why: "Dehydration caused salivary stasis.", ref: "Merck 2026" },
          { t: "Stop or review the oxybutynin", ok: true, why: "Anticholinergics reduce saliva flow." },
          { t: "Massage, warm compresses, sialagogues and chlorhexidine mouth care", ok: true, why: "Restore flow and oral hygiene." },
          { t: "Antibiotic alone, keep fluids restricted", ok: false, harm: 20, pit: "antibiotic-only", why: "Stasis continues without hydration." }
        ] },
      { type: "choose", tag: "Abscess", q: "Day 3: still febrile; the gland has a soft fluctuant area.", sec: "manage",
        teach: "A focal soft area suggests abscess — drain it. Review within a few days for response and abscess.",
        options: [
          { t: "Ultrasound/CT and drain the abscess", ok: true, why: "An abscess needs drainage, not just antibiotics.", ref: "Merck 2026" },
          { t: "Continue the same antibiotic and wait", ok: false, harm: 20, why: "An abscess can spread into neck spaces." },
          { t: "Add a second antibiotic only", ok: false, harm: 15, why: "A collection of pus needs drainage." },
          { t: "Parotidectomy now", ok: false, harm: 20, why: "Drainage, not gland removal." }
        ] },
      { type: "choose", tag: "Stone", q: "A different man swells under the jaw every time he eats.", sec: "scenarios",
        teach: "Submandibular stone (about 80% of stones): ultrasound; hydration, massage, analgesia, sialagogues; a stone at the duct opening can be milked out; sialendoscopy or other gland-preserving methods; gland removal only when these fail. Antibiotic early if infection begins.",
        options: [
          { t: "Ultrasound; sialagogues and massage; ENT for gland-preserving removal if it persists", ok: true, why: "Most stones are managed without removing the gland.", ref: "Koch 2021" },
          { t: "Remove the submandibular gland first", ok: false, harm: 20, pit: "gland-first", why: "Gland-preserving methods come first." },
          { t: "Long-term antibiotics", ok: false, harm: 15, why: "The obstruction needs treating." },
          { t: "CT with contrast for every stone first", ok: false, harm: 5, why: "Ultrasound is first line." }
        ] },
      { type: "choose", tag: "Slow lump", q: "A 55-year-old has had a painless, mobile parotid lump for 3 years. A surgeon proposes an open biopsy in clinic.", sec: "pearls",
        teach: "Persistent salivary lump: ultrasound-guided FNA, then MRI — never open biopsy (tumour spill, harder surgery). Probably pleomorphic adenoma — excision; leaving it for years risks malignant change after 15–20 years.",
        options: [
          { t: "Ultrasound-guided FNA and referral for excision — no open biopsy", ok: true, why: "Open biopsy spills tumour; long-standing adenomas can turn malignant.", ref: "ESMO 2022" },
          { t: "Open incisional biopsy", ok: false, harm: 25, pit: "open-biopsy", why: "Risks tumour spill and harder surgery." },
          { t: "Leave it: it is painless", ok: false, harm: 20, pit: "leave-lump", why: "Pleomorphic adenomas can become malignant." },
          { t: "Antibiotics for 2 weeks", ok: false, harm: 15, why: "A slow painless lump is a tumour until proven otherwise." }
        ] },
      { type: "choose", tag: "Facial droop", q: "Another patient has a parotid lump and new facial weakness on that side.", sec: "scenarios",
        teach: "Malignant features: rapid growth, firm fixed mass, pain, numbness, facial nerve weakness, neck nodes. Parotid lump with facial droop: malignancy until proved otherwise — urgent ENT/oncology; MRI; complete excision, radiotherapy for high grade.",
        options: [
          { t: "Malignancy until proved otherwise: urgent ENT/oncology, FNA and MRI", ok: true, why: "Facial nerve weakness is a malignant red flag.", ref: "Merck 2024" },
          { t: "Bell's palsy: steroids", ok: false, harm: 25, why: "A lump with palsy is tumour until proven otherwise." },
          { t: "Review in 6 months", ok: false, harm: 25, pit: "leave-lump", why: "Delay worsens a malignant tumour." },
          { t: "Open biopsy in clinic", ok: false, harm: 20, pit: "open-biopsy", why: "Use ultrasound-guided FNA, not open biopsy, for a parotid lump." }
        ] }
    ],
    debrief: "<ul><li>Hot unilateral parotid with pus from the duct in a dehydrated, post-operative, anticholinergic-treated elder = bacterial parotitis (S. aureus).</li><li>Cloxacillin or cefalexin (NEML); vancomycin only if MRSA likely — plus fluids, stop drying drugs, massage, sialagogues, chlorhexidine.</li><li>Fluctuant area = abscess → drain.</li><li>Meal-time swelling = stone: ultrasound, sialagogues, gland-preserving removal; gland excision last.</li><li>Persistent lump: ultrasound-guided FNA + MRI, never open biopsy; don't leave pleomorphic adenomas for years. Lump + facial weakness = malignancy until proven otherwise.</li></ul>"
  });
})();
