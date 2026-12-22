/* Clinical Quest cases, set 408 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — care of older people
   (batch 2, set 8). A medical ward that misses hypoactive delirium and sedates first, a memory service that calls
   every confusion 'dementia' and hands out sleeping tablets, an OPD that interviews abused elders with the carer in
   the room, an orthopaedic service that fixes fragility fractures and forgets the bones, and pressure sores on a
   ward that relies on mattresses. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); no older-adult haloperidol dose is given because none is in the sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Delirium ===================== */
  add({
    id: "hod-delirium-ward-4at-hypoactive-cause-first", chapter: "delirium-adult", chapterTitle: "Delirium — Acute Confusion in Adults",
    title: "Labelled 'settled'", teaser: "On your medical ward, an 82-year-old woman described as 'quiet and settled' for two days had hypoactive delirium from urinary retention and hyponatraemia. Agitated older patients are sedated with haloperidol 10 mg or diazepam before anyone looks for a cause, restraints are used without family consent, and a positive dipstick is treated as the answer every time.", specialty: "Medicine / Geriatrics / Leadership", hue: 250, level: 3, diff: 5, band: 7,
    badge: "Quiet Is Not Settled", diagnosis: "Delirium recognition and management failures",
    patient: "A medical ward's delirium care", setting: "Regional referral hospital",
    vitals: { "Hypoactive missed": "1", "Sedation first": "routine", "Restraint without consent": "yes", "Dipstick = UTI": "routine" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Untreated delirium raises death, dementia and long stays." },
    objectives: [
      { t: "Screen and spot hypoactive delirium", stages: [3] },
      { t: "Find the cause", stages: [4, 5] },
      { t: "Treat safely", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing hypoactive delirium or a cause." },
      { id: "sedate", t: "Sedating first or wrong drug." }
    ],
    intro: "<p><b>A missed hypoactive delirium</b> and a ward that sedates before searching for causes.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 'settled' woman", a: "<b>Sleepy and withdrawn for two days; 1.2 L bladder; sodium 122.</b>", k: "key", min: 1, why: "Hypoactive delirium is often missed — screen with 4AT.", sec: "pearls" },
        { t: "How is agitation handled?", a: "<b>Haloperidol 10 mg IM or diazepam on first agitation; restraints tied by staff.</b>", k: "key", min: 1, why: "Sedating first masks the cause and causes falls.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Environment", a: "<b>Dim corridors, no clocks, families sent out at night.</b>", k: "key", min: 1, why: "A calm, lit, familiar environment with family helps.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Delirium screening", tier: 1, tat: 60, a: "<b>No screening tool used; delirium recorded in 3% of older admissions.</b>", k: "key", why: "At least 10% have it on admission.", sec: "glance" }
      ] },
      { type: "choose", tag: "Screen", q: "Screening standard?", sec: "glance",
        teach: "Any older or ill patient newly confused, drowsy, withdrawn or agitated — think delirium. 4AT ≥4 suggests delirium (CAM-ICU/ICDSC in ICU). 'Just dementia': get a collateral history of change.",
        options: [
          { t: "4AT on admission and daily for older patients, including quiet and sleepy ones, with a collateral history", ok: true, why: "Hypoactive delirium is common, dangerous and missed without screening.", ref: "NICE CG103; delirium-adult chapter" },
          { t: "Only agitated patients need screening", ok: false, harm: 15, pit: "miss", why: "Misses hypoactive delirium." },
          { t: "Confusion in older people is just dementia", ok: false, harm: 20, pit: "miss", why: "Calling it dementia misses acute illness." },
          { t: "Screen only if family complains", ok: false, harm: 15, pit: "miss", why: "Staff must screen routinely." }
        ] },
      { type: "choose", tag: "Cause", multi: true, q: "What causes do you look for? Select all.", sec: "glance",
        teach: "Drugs, infection, dehydration, hypoxia, glucose/sodium, urinary retention, constipation, pain, withdrawal.",
        options: [
          { t: "Drugs, infection, dehydration and hypoxia", ok: true, why: "Common, treatable causes.", ref: "delirium-adult chapter" },
          { t: "Glucose and sodium", ok: true, why: "Metabolic causes such as hyponatraemia.", ref: "delirium-adult chapter" },
          { t: "Urinary retention, constipation, pain and withdrawal", ok: true, why: "These causes are often overlooked.", ref: "delirium-adult chapter" },
          { t: "Only infection", ok: false, harm: 15, pit: "miss", why: "Misses retention and sodium, as on this ward." }
        ] },
      { type: "choose", tag: "Dipstick", q: "Positive dipstick, no urinary symptoms, delirious.", sec: "scenarios",
        teach: "Don't assume UTI — asymptomatic bacteriuria is common; look for other causes.",
        options: [
          { t: "Don't assume UTI — keep looking for other causes", ok: true, why: "Asymptomatic bacteriuria is common in older people.", ref: "delirium-adult chapter" },
          { t: "Treat as UTI and stop looking", ok: false, harm: 15, pit: "miss", why: "Stopping at the dipstick misses other causes." },
          { t: "Catheterise everyone with a positive dipstick", ok: false, harm: 10, why: "Catheters cause infection." },
          { t: "Give broad-spectrum antibiotics for a week", ok: false, harm: 10, why: "Unnecessary antibiotics breed resistance." }
        ] },
      { type: "choose", tag: "Treat", q: "Management of delirium?", sec: "glance",
        teach: "Fix causes; calm familiar environment; family. STG: keep a relative, well-lit room, family consent before restraint, document; sedate only if very agitated or violent. Haloperidol only for distress/risk, lowest dose, ≤1 week. STG dose 5–15 mg IM/day is for agitated adults — frail older people start much lower (NICE).",
        options: [
          { t: "Treat causes, keep family close in a lit, familiar room; haloperidol only for distress or risk, lowest dose, under a week", ok: true, why: "Cause-first care resolves delirium and avoids sedation harms.", ref: "NICE; STG" },
          { t: "The STG adult dose of haloperidol 5–15 mg for a frail 85-year-old", ok: false, harm: 20, pit: "sedate", why: "Frail older people need far lower doses." },
          { t: "Diazepam for non-withdrawal delirium", ok: false, harm: 20, pit: "sedate", why: "Benzodiazepines worsen confusion." },
          { t: "Restrain without family consent", ok: false, harm: 15, pit: "sedate", why: "STG requires consent and documentation." }
        ] },
      { type: "choose", tag: "Special", q: "A man with Lewy body dementia is hallucinating and distressed.", sec: "scenarios",
        teach: "Lewy body dementia: avoid haloperidol — non-drug measures; specialist advice. Alcohol withdrawal delirium: benzodiazepines, thiamine.",
        options: [
          { t: "Avoid haloperidol — non-drug measures and specialist advice", ok: true, why: "Antipsychotics cause severe reactions in Lewy body dementia.", ref: "delirium-adult chapter" },
          { t: "Haloperidol 5 mg IM", ok: false, harm: 25, pit: "sedate", why: "Severe rigidity and reactions." },
          { t: "Physical restraint", ok: false, harm: 15, pit: "sedate", why: "Increases distress and injury." },
          { t: "Benzodiazepine as routine", ok: false, harm: 15, pit: "sedate", why: "Worsens confusion if not withdrawal." }
        ] }
    ],
    debrief: `<ul><li><b>4AT</b> on admission and daily; <b>quiet and sleepy may be hypoactive delirium</b>.</li>
      <li>Causes: drugs, infection, dehydration, hypoxia, glucose/sodium, <b>retention</b>, constipation, pain, withdrawal; dipstick ≠ UTI.</li>
      <li>Family, light, familiar room; haloperidol only for distress, lowest dose, ≤1 week (STG 5–15 mg is not for the frail); consent before restraint.</li>
      <li>No haloperidol in Lewy body dementia; benzodiazepines only for withdrawal.</li></ul>`
  });

  /* ===================== 2. Dementia ===================== */
  add({
    id: "hod-dementia-service-exclude-delirium-no-sedatives-carer", chapter: "dementia-adult", chapterTitle: "Dementia — Adults",
    title: "Sleeping tablets for wandering", teaser: "Your memory clinic diagnoses dementia without excluding hearing loss, depression or B12 deficiency; 'suddenly more confused' patients are told it's their dementia; families get diazepam for wandering and one man fell and broke his hip; a Lewy body patient became rigid on haloperidol; and a daughter caring alone said she was at breaking point.", specialty: "Geriatrics / Psychiatry / Leadership", hue: 230, level: 3, diff: 5, band: 7,
    badge: "Not Just Dementia", diagnosis: "Dementia service failures",
    patient: "A memory clinic", setting: "JDWNRH and regional referral hospitals",
    vitals: { "Reversible causes checked": "rarely", "Sudden confusion = dementia": "common", "Sedatives for wandering": "yes", "Carer support": "none" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Missed treatable causes and sedatives harm people with dementia." },
    objectives: [
      { t: "Diagnose carefully", stages: [3, 4] },
      { t: "Behaviour without sedatives", stages: [5, 6] },
      { t: "Carers", stages: [7] }
    ],
    pitfalls: [
      { id: "label", t: "Labelling without excluding treatable causes." },
      { id: "sedate", t: "Sedatives or antipsychotics for behaviour." }
    ],
    intro: "<p><b>A memory clinic</b> that skips reversible causes and hands out sedatives.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "How is dementia diagnosed?", a: "<b>On a short memory test; no hearing test, mood screen, thyroid or B12.</b>", k: "key", min: 1, why: "Look for treatable causes before labelling dementia.", sec: "glance" },
        { t: "The hip fracture", a: "<b>Diazepam given for night wandering; fell at 3 am.</b>", k: "key", min: 1, why: "Sedatives cause falls, stroke and death.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic visit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Family involvement", a: "<b>Family not asked about change; carers not assessed.</b>", k: "key", min: 1, why: "History from family matters; carers need support.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Drugs available", tier: 1, tat: 60, a: "<b>No donepezil, rivastigmine, galantamine or memantine on the NEML.</b>", k: "key", why: "Care is mostly non-drug and family-based.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Assessment standard before labelling dementia?", sec: "glance",
        teach: "Exclude delirium (sudden, fluctuating), depression, hearing or vision loss, thyroid, B12, anticholinergic drugs; bloods, urine; imaging when unclear. Bhutan screen: 3-word recall after 3 minutes — fewer than 2 = at risk. Ask family. A normal test doesn't exclude dementia.",
        options: [
          { t: "Exclude delirium, depression, hearing/vision loss, thyroid, B12 and anticholinergic drugs, with a family history of change", ok: true, why: "Some causes are treatable.", ref: "NICE NG97; dementia-adult chapter" },
          { t: "A memory test alone", ok: false, harm: 15, pit: "label", why: "A memory test alone misses treatable causes." },
          { t: "A normal test means no dementia", ok: false, harm: 10, pit: "label", why: "False reassurance; family history matters." },
          { t: "Skip the family", ok: false, harm: 10, pit: "label", why: "Family describe the change over time." }
        ] },
      { type: "choose", tag: "Sudden", q: "A man with dementia is suddenly more confused.", sec: "scenarios",
        teach: "Suddenly more confused: delirium until proved otherwise — infection, urine, constipation, drugs, glucose.",
        options: [
          { t: "Treat as delirium until proved otherwise and look for the cause", ok: true, why: "Calling delirium 'dementia' misses treatable illness.", ref: "dementia-adult chapter" },
          { t: "It's the dementia progressing", ok: false, harm: 20, pit: "label", why: "Blaming progression misses acute illness." },
          { t: "Increase sedatives", ok: false, harm: 20, pit: "sedate", why: "Worsens delirium and falls." },
          { t: "Review in 6 months", ok: false, harm: 20, pit: "label", why: "Acute change needs assessment now." }
        ] },
      { type: "choose", tag: "Behaviour", q: "Night wandering and family asks for sleeping tablets.", sec: "scenarios",
        teach: "Routine, daylight, activity, safe environment; avoid sedatives. Explain risks; sleep hygiene and activities first. Distress: look for pain, infection, constipation, environment first.",
        options: [
          { t: "Look for pain, infection and constipation; routine, daylight and activity; explain the risks of sleeping tablets", ok: true, why: "Psychosocial measures work without falls or strokes.", ref: "dementia-adult chapter" },
          { t: "Diazepam at night", ok: false, harm: 20, pit: "sedate", why: "This caused the hip fracture." },
          { t: "Lock the patient in", ok: false, harm: 15, why: "Locking people in is unsafe and distressing." },
          { t: "Antipsychotic as first-line", ok: false, harm: 20, pit: "sedate", why: "Increases stroke and death." }
        ] },
      { type: "choose", tag: "Antipsychotics", multi: true, q: "Antipsychotic rules — select all.", sec: "glance",
        teach: "Antipsychotics only for severe distress or risk, lowest dose, review every 6 weeks. Avoid in Lewy body dementia; if rigid on haloperidol: stop, supportive care, urgent review.",
        options: [
          { t: "Only for severe distress or risk, at the lowest dose", ok: true, why: "They raise stroke and death risk.", ref: "NICE NG97" },
          { t: "Review every 6 weeks", ok: true, why: "Stops unnecessary long-term use.", ref: "dementia-adult chapter" },
          { t: "Avoid in Lewy body dementia; stop at once if rigidity appears", ok: true, why: "Severe reactions occur in Lewy body dementia.", ref: "dementia-adult chapter" },
          { t: "Continue indefinitely once started", ok: false, harm: 15, pit: "sedate", why: "Ongoing harm without review." }
        ] },
      { type: "choose", tag: "Carer", q: "A daughter says she is at breaking point.", sec: "scenarios",
        teach: "Carer exhausted: respite, family meeting, community health worker support. Ignoring the carer: breakdown of care at home. Families usually provide care at home; involve them from the start.",
        options: [
          { t: "Family meeting, respite and community health worker support", ok: true, why: "Supporting carers keeps care at home going.", ref: "dementia-adult chapter" },
          { t: "Sedate the patient so she can sleep", ok: false, harm: 20, pit: "sedate", why: "Sedating for the carer harms the patient." },
          { t: "Advise admission to a ward permanently", ok: false, harm: 10, why: "Family-based care with support is preferred." },
          { t: "Tell her it's her duty", ok: false, harm: 15, why: "Carer breakdown leads to neglect." }
        ] }
    ],
    debrief: `<ul><li>Exclude <b>delirium, depression, sensory loss, thyroid, B12, anticholinergics</b>; family history; 3-word recall screen.</li>
      <li>Sudden worsening = <b>delirium until proved otherwise</b>.</li>
      <li>No sedatives for wandering; look for pain, infection, constipation; antipsychotics only for severe distress, lowest dose, review 6-weekly; avoid in Lewy body.</li>
      <li>Support the carer: respite, family meeting, CHW.</li></ul>`
  });

  /* ===================== 3. Elder abuse ===================== */
  add({
    id: "hod-elder-abuse-alone-body-map-capacity-carer", chapter: "elder-abuse", chapterTitle: "Elder abuse and neglect",
    title: "The son answers every question", teaser: "Your OPD saw a grandmother with grip-mark bruises on both arms three times this year; each time her son answered all questions and the notes said 'fall'. A bedbound man arrived with a stage 4 sacral sore cared for by an exhausted daughter, and an old man with dementia had his land transferred to a nephew. Nobody involved the social worker.", specialty: "Geriatrics / Social medicine / Leadership", hue: 20, level: 3, diff: 5, band: 7,
    badge: "Interview the Elder Alone", diagnosis: "Unrecognised elder abuse and neglect",
    patient: "A hospital's response to elder abuse", setting: "Regional referral hospital",
    vitals: { "Grip-mark bruises 'fall'": "3 visits", "Stage 4 sore": "1", "Land transfer with dementia": "1", "Social worker involved": "never" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Each missed visit leaves an older person in an abusive situation." },
    objectives: [
      { t: "Recognise", stages: [3] },
      { t: "Assess and document", stages: [4, 5] },
      { t: "Respond", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "miss", t: "Interviewing with the carer or calling bruises falls." },
      { id: "act", t: "Ignoring capacity, carers or authorities." }
    ],
    intro: "<p><b>Repeated 'falls'</b> with grip-mark bruises, neglect and financial exploitation, never recognised.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The grandmother's visits", a: "<b>Son present and answering; bruises on inner upper arms; delays in seeking care.</b>", k: "key", min: 1, why: "Delay, stories that don't fit, unexplained bruises suggest abuse.", sec: "glance" },
        { t: "The land transfer", a: "<b>Moderate dementia; papers signed last month.</b>", k: "key", min: 1, why: "Cognitive impairment raises financial abuse risk; assess capacity.", sec: "glance" }
      ] },
      { type: "exam", q: "Check records.", hint: "Each step takes about 1 minute.", items: [
        { t: "Documentation", a: "<b>No body maps; no patient's own words; 'fall' each time.</b>", k: "key", min: 1, why: "Record in their own words with a body map.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Referrals to social work", tier: 1, tat: 60, a: "<b>None for older adults this year.</b>", k: "key", why: "Shows abuse is not being recognised.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", multi: true, q: "Clues to abuse — select all.", sec: "glance",
        teach: "Delay in seeking care, stories that differ or don't fit, unexplained bruises, malnutrition, pressure sores, missing money. Types: physical, emotional, sexual, financial, neglect. Land transfer and pensions are exploitation sources in Bhutan; older people left alone when young migrate.",
        options: [
          { t: "Delay in seeking care, or a story that doesn't fit the injury", ok: true, why: "Classic warning signs of abuse.", ref: "Merck; elder-abuse chapter" },
          { t: "Unexplained bruises (grip marks), malnutrition or pressure sores", ok: true, why: "Physical abuse and neglect leave these signs.", ref: "elder-abuse chapter" },
          { t: "Missing money, land or pension changes", ok: true, why: "Financial abuse is common.", ref: "elder-abuse chapter" },
          { t: "All bruises in older people are falls", ok: false, harm: 20, pit: "miss", why: "Pattern and story must be checked." }
        ] },
      { type: "choose", tag: "Alone", q: "How should she be interviewed?", sec: "glance",
        teach: "Interview the older person alone; examine fully; document in their own words with a body map. With the carer present: silence.",
        options: [
          { t: "Alone, with full examination and documentation in her own words and a body map", ok: true, why: "Victims stay silent with the abuser present.", ref: "Merck; elder-abuse chapter" },
          { t: "With the son, who knows the story best", ok: false, harm: 20, pit: "miss", why: "This kept her silent three times." },
          { t: "Write 'fall' and move on", ok: false, harm: 20, pit: "miss", why: "Writing fall each time missed the abuse." },
          { t: "Ask only yes/no questions in front of family", ok: false, harm: 15, pit: "miss", why: "She won't disclose in front of them." }
        ] },
      { type: "choose", tag: "Capacity", q: "The man with dementia whose land was transferred?", sec: "scenarios",
        teach: "Capacity assessment; involve authorities. Respect choices of those with capacity.",
        options: [
          { t: "Assess his capacity and involve the authorities (gewog, police) and the social worker", ok: true, why: "Financial abuse of people without capacity needs protection.", ref: "elder-abuse chapter" },
          { t: "Family matter — stay out", ok: false, harm: 15, pit: "act", why: "Leaves exploitation unchallenged." },
          { t: "Assume he lacks capacity for everything", ok: false, harm: 10, why: "Capacity is decision-specific; respect choices where present." },
          { t: "Tell the nephew to return it yourself", ok: false, harm: 10, why: "Use the proper authorities." }
        ] },
      { type: "choose", tag: "Neglect", q: "Stage 4 sore and an exhausted daughter?", sec: "scenarios",
        teach: "Neglect from carer strain — admit, support carer. Ignoring carer strain: neglect continues.",
        options: [
          { t: "Admit, treat the sore, and support the carer with respite and community help", ok: true, why: "Neglect from carer strain needs support, not blame.", ref: "elder-abuse chapter" },
          { t: "Blame the daughter and discharge", ok: false, harm: 15, pit: "act", why: "Blame without support lets neglect continue." },
          { t: "Treat the sore only", ok: false, harm: 15, pit: "act", why: "Treating the sore alone leaves carer strain." },
          { t: "Report the daughter to police as first step", ok: false, harm: 10, why: "Support and assessment come first in carer strain." }
        ] },
      { type: "choose", tag: "System", q: "Department response?", sec: "glance",
        teach: "Help: hospital medical social workers, police Women and Child Protection Unit, gewog administration, NCWC for domestic violence (DVPA 2013), Royal Society for Senior Citizens. No STG section.",
        options: [
          { t: "Train staff to see elders alone, a body-map template, and a referral pathway to social workers, police WCPU, gewog and NCWC", ok: true, why: "Recognition and a clear pathway protect older people.", ref: "elder-abuse chapter" },
          { t: "No policy — too rare", ok: false, harm: 15, pit: "act", why: "Three missed visits show it isn't rare." },
          { t: "Refer every older patient to police", ok: false, harm: 10, why: "Disproportionate; assess first." },
          { t: "Leave it to families", ok: false, harm: 15, pit: "act", why: "Abuse often happens within families." }
        ] }
    ],
    debrief: `<ul><li>Clues: <b>delay, story doesn't fit</b>, grip-mark bruises, malnutrition, sores, missing money or land.</li>
      <li><b>Interview alone</b>; examine fully; own words and body map.</li>
      <li>Capacity assessment for financial abuse; involve authorities; support exhausted carers.</li>
      <li>Pathway: social worker, police WCPU, gewog, NCWC (DVPA 2013), senior citizens' society.</li></ul>`
  });

  /* ===================== 4. Fragility fractures ===================== */
  add({
    id: "hod-fragility-fracture-bone-protection-alendronate-falls", chapter: "osteoporosis-adult", chapterTitle: "Osteoporosis & Fragility Fractures",
    title: "Fix the fracture, forget the bones", teaser: "Your orthopaedic audit: of 80 older patients with wrist, vertebral and hip fragility fractures, none left on bone protection; a woman who could not sit upright was prescribed oral alendronate; nobody reviewed falls risks or medicines; and several returned within two years with a second fracture.", specialty: "Orthopaedics / Geriatrics / Leadership", hue: 35, level: 3, diff: 5, band: 7,
    badge: "First Fracture, Next Fracture", diagnosis: "Missed secondary prevention after fragility fractures",
    patient: "An orthopaedic service's fragility fracture care", setting: "Regional referral hospital",
    vitals: { "Bone protection at discharge": "0 of 80", "Second fractures": "several", "Falls review": "none", "Alendronate when can't sit up": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "A first fracture is the best predictor of the next." },
    objectives: [
      { t: "Recognise fragility fractures", stages: [3] },
      { t: "Bone protection", stages: [4, 5] },
      { t: "Falls and exclusions", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "fracture", t: "Treating the fracture only." },
      { id: "drug", t: "Unsafe bisphosphonate use or missed secondary causes." }
    ],
    intro: "<p><b>80 fragility fractures</b> fixed, none given bone protection, several back with a second fracture.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Second fractures", a: "<b>Wrist fracture at 68, hip fracture at 70; no bone treatment between.</b>", k: "key", min: 1, why: "A first fracture predicts the next.", sec: "glance" },
        { t: "Risk factors", a: "<b>Long-term steroids, early menopause, low weight, smoking common in the group.</b>", k: "key", min: 1, why: "These raise osteoporosis risk.", sec: "glance" }
      ] },
      { type: "exam", q: "Discharge letters.", hint: "Each step takes about 1 minute.", items: [
        { t: "What do they say?", a: "<b>Fracture management only; no calcium, vitamin D, alendronate or falls review.</b>", k: "key", min: 1, why: "Treating the fracture only invites the next one.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "DXA and supply", tier: 1, tat: 60, a: "<b>DXA at JDWNRH; alendronate 70 mg on NEML at NRH/RRH.</b>", k: "key", why: "Tools exist but aren't used.", sec: "glance" }
      ] },
      { type: "choose", tag: "Who", q: "Who needs osteoporosis assessment?", sec: "glance",
        teach: "Fragility fracture, steroids, early menopause, low weight, smoking. One in three women and one in five men over 50 will have an osteoporotic fracture.",
        options: [
          { t: "Everyone over 50 with a fragility fracture, plus those on steroids or with early menopause, low weight or smoking", ok: true, why: "These people are at high risk of the next fracture.", ref: "osteoporosis-adult chapter" },
          { t: "Only women over 80", ok: false, harm: 15, pit: "fracture", why: "Men and younger patients with fragility fractures are missed." },
          { t: "Only after a hip fracture", ok: false, harm: 15, pit: "fracture", why: "Wrist and vertebral fractures are earlier warnings." },
          { t: "Nobody — fractures in the elderly are expected", ok: false, harm: 20, pit: "fracture", why: "Further fractures are preventable." }
        ] },
      { type: "choose", tag: "Treat", q: "Bone protection after a fragility fracture?", sec: "glance",
        teach: "Alendronate 70 mg weekly + calcium/vitamin D. STG: pain relief, refer, calcium/vitamin D/protein diet.",
        options: [
          { t: "Alendronate 70 mg once weekly with calcium and vitamin D", ok: true, why: "Reduces the next fracture.", ref: "osteoporosis-adult chapter" },
          { t: "Alendronate 70 mg daily", ok: false, harm: 20, pit: "drug", why: "It is weekly; daily is seven times the dose." },
          { t: "Alendronate 700 mg weekly", ok: false, harm: 25, pit: "drug", why: "That is tenfold the 70 mg weekly dose." },
          { t: "Calcium alone", ok: false, harm: 10, pit: "fracture", why: "Less effective than a bisphosphonate." }
        ] },
      { type: "choose", tag: "Can't sit up", q: "A woman who cannot stay upright for 30 minutes?", sec: "scenarios",
        teach: "Cannot stay upright 30 min: avoid oral bisphosphonate; specialist alternatives.",
        options: [
          { t: "Avoid oral alendronate; seek a specialist alternative", ok: true, why: "Oral bisphosphonates need 30 minutes upright to avoid oesophageal injury.", ref: "osteoporosis-adult chapter" },
          { t: "Give alendronate lying down", ok: false, harm: 20, pit: "drug", why: "Risks oesophageal injury." },
          { t: "No bone protection at all", ok: false, harm: 15, pit: "fracture", why: "She still needs protection." },
          { t: "Crush the tablet", ok: false, harm: 15, pit: "drug", why: "Increases oesophageal injury." }
        ] },
      { type: "choose", tag: "Falls", multi: true, q: "Falls prevention — select all.", sec: "glance",
        teach: "Home safety, vision, medicines review, exercise.",
        options: [
          { t: "Home safety check", ok: true, why: "Removes hazards causing falls.", ref: "osteoporosis-adult chapter" },
          { t: "Vision check and medicines review (sedatives, BP drugs)", ok: true, why: "Poor vision and medicines cause falls.", ref: "osteoporosis-adult chapter" },
          { t: "Strength and balance exercise", ok: true, why: "Strength and balance work reduces falls.", ref: "osteoporosis-adult chapter" },
          { t: "Bed rest to avoid falls", ok: false, harm: 15, pit: "fracture", why: "Weakens muscles and bones." }
        ] },
      { type: "choose", tag: "Exclude", q: "Vertebral fracture in a 62-year-old man with anaemia and back pain at night?", sec: "glance",
        teach: "Exclude myeloma, metastases, osteomalacia.",
        options: [
          { t: "Exclude myeloma, metastases and osteomalacia before labelling osteoporosis", ok: true, why: "These need different treatment.", ref: "osteoporosis-adult chapter" },
          { t: "Start alendronate and discharge", ok: false, harm: 20, pit: "drug", why: "Myeloma or metastases are missed." },
          { t: "Analgesia only", ok: false, harm: 15, pit: "drug", why: "Analgesia alone misses the cause." },
          { t: "Calcium only", ok: false, harm: 15, pit: "drug", why: "Calcium alone misses serious causes." }
        ] }
    ],
    debrief: `<ul><li>Fragility fracture over 50, steroids, early menopause, low weight, smoking → assess; <b>first fracture predicts the next</b>.</li>
      <li><b>Alendronate 70 mg weekly</b> + calcium/vitamin D (NEML at NRH/RRH); not if unable to stay upright 30 min.</li>
      <li>Falls: home safety, vision, medicines review, exercise.</li>
      <li>Exclude myeloma, metastases, osteomalacia.</li></ul>`
  });

  /* ===================== 5. Pressure injuries ===================== */
  add({
    id: "hod-pressure-ulcer-turn-2h-norton-family-teach", chapter: "pressure-ulcer", chapterTitle: "Pressure Injuries (Bedsores) — Prevention and Care",
    title: "The mattress will do it", teaser: "After your hospital bought pressure-relieving mattresses, pressure sores rose. Staff stopped turning patients, heads of beds stay raised all day, red skin is rubbed with oil, stroke patients go home with families untaught, and a man with a non-healing stage 4 sacral sore and fever was given dressings only.", specialty: "Nursing / Geriatrics / Leadership", hue: 10, level: 3, diff: 5, band: 7,
    badge: "Turn Even on the Mattress", diagnosis: "Hospital pressure injury failures",
    patient: "A hospital's pressure injury prevention", setting: "Regional referral hospital",
    vitals: { "Hospital-acquired sores": "rising", Turning: "stopped", "Head of bed raised": "all day", "Families taught": "no" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Pressure injuries can form within 3–4 hours." },
    objectives: [
      { t: "Risk and prevention", stages: [3, 4] },
      { t: "Home and family", stages: [5] },
      { t: "Treating deep ulcers", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "prevent", t: "Relying on mattresses or harmful skin care." },
      { id: "deep", t: "Missing infection in deep ulcers." }
    ],
    intro: "<p><b>Pressure sores rose</b> after new mattresses replaced turning.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Why did sores rise?", a: "<b>Turning charts stopped after mattresses arrived.</b>", k: "key", min: 1, why: "Turning is still needed on low-pressure mattresses.", sec: "pearls" },
        { t: "Skin care", a: "<b>Red areas rubbed with oil; heads of beds raised all day.</b>", k: "key", min: 1, why: "Rubbing damages skin; raised heads cause sacral shear.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Risk scoring", a: "<b>No Norton scores; daily skin checks not documented.</b>", k: "key", min: 1, why: "Norton under 14 = high risk.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Who gets sores?", tier: 1, tat: 60, a: "<b>Older, immobile, stroke, diabetes and incontinent patients.</b>", k: "key", why: "Targets prevention.", sec: "glance" }
      ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention standard — select all.", sec: "glance",
        teach: "Norton under 14 = high risk. Turn at least 2-hourly (30° tilt); chair users shift every 15 min; daily skin checks; dry skin; nutrition. Turn even on low-pressure mattresses. Head of bed as low as possible. Pat dry, don't rub.",
        options: [
          { t: "Norton score on admission; turn at least 2-hourly with 30° tilt, even on special mattresses", ok: true, why: "Mattresses don't replace turning.", ref: "pressure-ulcer chapter" },
          { t: "Daily skin checks, dry skin and nutrition", ok: true, why: "Catches early damage and supports healing.", ref: "pressure-ulcer chapter" },
          { t: "Head of bed as low as possible; pat red skin dry, never rub", ok: true, why: "Prevents shear and further damage.", ref: "pressure-ulcer chapter" },
          { t: "Stop turning patients on new mattresses", ok: false, harm: 20, pit: "prevent", why: "Stopping turning caused the rise in sores." }
        ] },
      { type: "choose", tag: "Chair", q: "Wheelchair and chair users?", sec: "glance",
        teach: "Chair users shift every 15 min. Numb skin (SCI, stroke, diabetes) at high risk.",
        options: [
          { t: "Shift weight every 15 minutes", ok: true, why: "Sitting concentrates pressure on small areas.", ref: "pressure-ulcer chapter" },
          { t: "Every 4 hours", ok: false, harm: 15, pit: "prevent", why: "Sores can form within 3–4 hours." },
          { t: "Only if they complain of pain", ok: false, harm: 15, pit: "prevent", why: "Numb skin gives no warning." },
          { t: "A cushion means no shifts needed", ok: false, harm: 10, pit: "prevent", why: "Cushions don't replace weight shifts." }
        ] },
      { type: "choose", tag: "Home", q: "A stroke patient goes home with one carer at night.", sec: "scenarios",
        teach: "Families provide most bedside care — teach turning, skin checks and positioning with pillows before discharge. One carer at night: pillow-supported 30° positions, pressure-relieving mattress, check heels morning and evening.",
        options: [
          { t: "Teach the family turning, pillow-supported 30° positions and skin checks (heels morning and evening) before discharge", ok: true, why: "Families provide most care at home.", ref: "pressure-ulcer chapter" },
          { t: "Discharge without teaching", ok: false, harm: 15, pit: "prevent", why: "Untaught families see sores develop at home." },
          { t: "Tell them a mattress is enough", ok: false, harm: 15, pit: "prevent", why: "Turning is still needed on any mattress." },
          { t: "Keep in hospital until fully mobile", ok: false, harm: 5, why: "Unrealistic; teach the family instead." }
        ] },
      { type: "choose", tag: "Deep", q: "Stage 4 sacral ulcer with fever.", sec: "scenarios",
        teach: "Osteomyelitis/sepsis work-up, surgical review. Treat: off-load, clean, dress, debride, treat infection, feed; surgery for deep ulcers.",
        options: [
          { t: "Sepsis and osteomyelitis work-up with surgical review, plus off-loading, debridement and nutrition", ok: true, why: "Deep infected ulcers need more than dressings.", ref: "pressure-ulcer chapter" },
          { t: "Dressings only", ok: false, harm: 20, pit: "deep", why: "Misses osteomyelitis and sepsis." },
          { t: "Antibiotic cream", ok: false, harm: 15, pit: "deep", why: "Inadequate for deep infection." },
          { t: "Ignore the fever", ok: false, harm: 20, pit: "deep", why: "Fever with a deep sore signals sepsis risk." }
        ] },
      { type: "choose", tag: "Non-healing", q: "An ulcer not healing for months?", sec: "scenarios",
        teach: "Ulcer not healing for months: osteomyelitis, nutrition, pressure still present? Biopsy for Marjolin ulcer.",
        options: [
          { t: "Check for osteomyelitis, nutrition and continued pressure, and biopsy for Marjolin ulcer", ok: true, why: "Chronic ulcers can hide infection or cancer.", ref: "pressure-ulcer chapter" },
          { t: "Keep the same dressing", ok: false, harm: 15, pit: "deep", why: "Misses the reason for non-healing." },
          { t: "Accept it won't heal", ok: false, harm: 15, pit: "deep", why: "Causes can be found and treated." },
          { t: "Antibiotics for months", ok: false, harm: 10, why: "Doesn't address pressure, nutrition or cancer." }
        ] }
    ],
    debrief: `<ul><li>Norton <14 = high risk; <b>turn ≥2-hourly (30° tilt) even on special mattresses</b>; chair users shift every 15 min.</li>
      <li>Head of bed low; pat dry, never rub; daily skin checks; nutrition.</li>
      <li>Teach families turning and heel checks before discharge.</li>
      <li>Stage 4 + fever → osteomyelitis/sepsis work-up, surgery; non-healing → biopsy (Marjolin).</li></ul>`
  });
})();
