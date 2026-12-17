/* Clinical Quest cases, set 220 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — medicines as the cause.
   Phenytoin toxicity after isoniazid, mercury from skin-lightening cream, DRESS from carbamazepine,
   warfarin with TB treatment, and a stewardship ward round.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks EXPERT OPINION or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Phenytoin toxicity ===================== */
  add({
    id: "phenytoin-inh-ataxia-nystagmus", chapter: "antiseizure-drug-toxicity", chapterTitle: "Antiseizure drug toxicity",
    title: "Drunk without drinking", teaser: "A 35-year-old man with epilepsy on phenytoin started TB treatment 3 weeks ago. Now he staggers, sees double and slurs his words. No alcohol. Think interaction — and know the other antiseizure poisonings.", specialty: "Clinical pharmacology", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Zero-Order Trap", diagnosis: "Phenytoin toxicity from isoniazid interaction",
    patient: "Man, 35", setting: "Medical ward, Mongar regional hospital",
    vitals: { HR: "82", BP: "124/78", GCS: "14", T: "36.7 °C" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Rising levels lead to coma." },
    objectives: [
      { t: "Recognise toxicity and its cause", stages: [3] },
      { t: "Manage phenytoin toxicity", stages: [4] },
      { t: "Carbamazepine and valproate poisoning", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "stop-tb", t: "Stopping TB treatment." },
      { id: "wrong-antidote", t: "Wrong specific treatment." }
    ],
    intro: "<p>A 35-year-old man on <b>phenytoin</b> started <b>TB treatment</b> 3 weeks ago and now <b>staggers and sees double</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Medicines", a: "<b>Phenytoin 300 mg; isoniazid, rifampicin, pyrazinamide, ethambutol for 3 weeks.</b>", k: "key", min: 1, why: "Isoniazid raises phenytoin levels.", sec: "glance" },
        { t: "Alcohol, recent seizure", a: "No alcohol; no seizures.", k: "ok", min: 1, why: "Post-ictal state is a differential.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Gait, eyes", a: "<b>Broad-based ataxia; horizontal nystagmus; slurred speech.</b>", k: "key", min: 1, why: "Ataxia and nystagmus are phenytoin toxicity.", sec: "overview" },
        { t: "Focal signs", a: "None.", k: "ok", min: 1, why: "Focal signs suggest stroke.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Phenytoin level, albumin", tier: 3, tat: 1440, a: "<b>Level high; albumin low-normal.</b>", k: "key", why: "Level confirms; albumin for correction.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "What happened?", sec: "glance",
        teach: "Toxicity: ataxia, nystagmus, drowsiness, coma. TB treatment changes levels: isoniazid raises phenytoin; rifampicin lowers most. Phenytoin severe ataxia around 30–40 mg/L.",
        options: [
          { t: "Phenytoin toxicity — isoniazid raised the level", ok: true, why: "Ataxia, nystagmus after starting isoniazid.", ref: "Antiseizure toxicity chapter; Bhutan note" },
          { t: "Cerebellar stroke", ok: false, harm: 15, why: "No focal signs; level high." },
          { t: "TB meningitis", ok: false, harm: 15, why: "The picture is classic phenytoin toxicity." },
          { t: "Rifampicin raised phenytoin", ok: false, harm: 15, why: "Rifampicin lowers most levels; isoniazid raises phenytoin." }
        ] },
      { type: "choose", tag: "Manage", q: "Plan?", sec: "scenarios",
        teach: "On phenytoin, started INH, now ataxic: level; reduce dose. Withhold drug; supportive care. Saturable (zero-order) kinetics — small dose changes cause large level changes.",
        options: [
          { t: "Withhold phenytoin, then restart at a reduced dose with levels; continue TB treatment", ok: true, why: "Small changes matter with zero-order kinetics.", ref: "Antiseizure toxicity chapter (review; EXPERT OPINION)" },
          { t: "Stop TB treatment", ok: false, harm: 30, pit: "stop-tb", why: "Adjust phenytoin, not TB therapy." },
          { t: "Increase phenytoin for seizure safety", ok: false, harm: 30, why: "He is already toxic; never increase." },
          { t: "Give sodium bicarbonate", ok: false, harm: 20, pit: "wrong-antidote", why: "Bicarbonate is for carbamazepine arrhythmia." }
        ] },
      { type: "choose", tag: "CBZ", scene: "<p>A <b>19-year-old</b> took a large <b>carbamazepine overdose</b>: drowsy, ECG shows a <b>wide QRS</b>.</p>", q: "Specific treatment?", sec: "manage",
        teach: "Carbamazepine: coma, seizures, respiratory depression, arrhythmias → sodium bicarbonate; serial levels (4-hourly).",
        options: [
          { t: "Sodium bicarbonate for the wide QRS; serial 4-hourly levels; supportive care", ok: true, why: "Bicarbonate treats CBZ arrhythmia; levels may rise late.", ref: "Antiseizure toxicity chapter (Merck)" },
          { t: "L-carnitine", ok: false, harm: 20, pit: "wrong-antidote", why: "Carnitine is for valproate hyperammonaemia." },
          { t: "Single level and discharge", ok: false, harm: 25, why: "Serial levels — absorption continues." },
          { t: "Phenytoin for seizures", ok: false, harm: 20, why: "Use lorazepam for seizures here." }
        ] },
      { type: "choose", tag: "Valproate", scene: "<p>A woman took a <b>valproate overdose</b>; she is vomiting and confused.</p>", q: "Check and treat?", sec: "scenarios",
        teach: "Valproate overdose, vomiting, confused: ammonia; L-carnitine for hyperammonaemia.",
        options: [
          { t: "Check ammonia; L-carnitine for hyperammonaemia", ok: true, why: "Valproate causes hyperammonaemia.", ref: "Antiseizure toxicity chapter (Merck)" },
          { t: "Sodium bicarbonate", ok: false, harm: 20, pit: "wrong-antidote", why: "Bicarbonate is for CBZ arrhythmia." },
          { t: "Flumazenil", ok: false, harm: 25, pit: "wrong-antidote", why: "Not a valproate antidote." },
          { t: "Discharge after vomiting settles", ok: false, harm: 25, why: "Confusion needs ammonia check." }
        ] },
      { type: "choose", tag: "Toddler", scene: "<p>A <b>2-year-old</b> found with grandmother's <b>carbamazepine</b> tablets is drowsy.</p>", q: "Approach?", sec: "populations",
        teach: "Accidental ingestion of carbamazepine can cause coma in toddlers; supportive care, serial levels.",
        options: [
          { t: "Admit; airway support; ECG; serial levels", ok: true, why: "Toddlers can become comatose.", ref: "Antiseizure toxicity chapter (EXPERT OPINION)" },
          { t: "Reassure — one tablet is harmless", ok: false, harm: 25, why: "Toddlers can develop coma." },
          { t: "Induce vomiting at home", ok: false, harm: 20, why: "Admit for supportive care." },
          { t: "L-carnitine", ok: false, harm: 15, pit: "wrong-antidote", why: "L-carnitine is not for carbamazepine." }
        ] }
    ],
    debrief: `<ul><li><b>Ataxia + nystagmus on phenytoin</b> → level; isoniazid raises it.</li>
      <li><b>Withhold, restart lower</b> (zero-order kinetics); keep TB treatment.</li>
      <li><b>CBZ:</b> wide QRS → bicarbonate; serial 4-hourly levels.</li>
      <li><b>Valproate:</b> ammonia → L-carnitine.</li></ul>`
  });

  /* ===================== 2. Mercury ===================== */
  add({
    id: "mercury-whitening-cream-proteinuria", chapter: "mercury-poisoning", chapterTitle: "Mercury poisoning",
    title: "The fairness cream", teaser: "A 30-year-old woman has tremor, insomnia, irritability and new proteinuria. She has used an imported skin-lightening cream for a year — and so has her sister. Ask about the cream.", specialty: "Toxicology", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Ask About the Cream", diagnosis: "Inorganic mercury poisoning from skin-lightening cream",
    patient: "Woman, 30", setting: "Medical OPD, JDWNRH",
    vitals: { BP: "132/84", HR: "92", T: "36.7 °C", RR: "16" }, start: 55, target: 7,
    decay: { grace: 7, every: 5, drop: 3, why: "Continued exposure worsens kidney and nerve damage." },
    objectives: [
      { t: "Find the source", stages: [3] },
      { t: "Test and treat", stages: [4, 5] },
      { t: "Family and harmless exposures", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "miss-source", t: "Missing the source." },
      { id: "overtreat", t: "Over-treating harmless exposures." }
    ],
    intro: "<p>A 30-year-old woman has <b>tremor, insomnia and irritability</b> for months; urine shows <b>protein</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Creams, remedies", a: "<b>Imported skin-lightening cream daily for a year; sister uses it too.</b>", k: "key", min: 1, why: "Creams contain inorganic mercury.", sec: "glance" },
        { t: "Memory, mood", a: "Forgetful, anxious.", k: "ok", min: 1, why: "Memory loss and irritability are features.", sec: "presentation" },
        { t: "Pregnancy", a: "Planning pregnancy.", k: "ok", min: 1, why: "The fetus is most vulnerable.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurology, gums", a: "<b>Fine tremor; gingivitis.</b>", k: "key", min: 1, why: "Tremor and gingivitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "24-h urine mercury, TFT", tier: 3, tat: 2880, a: "<b>Urine mercury high; TFT normal.</b>", k: "key", why: "Urine mercury for inorganic exposure; TFT excludes thyroid.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Diagnosis?", sec: "overview",
        teach: "Inorganic mercury (creams, salts, some remedies) targets kidneys and gut; tremor, irritability, insomnia, memory loss, neuropathy, gingivitis, proteinuria.",
        options: [
          { t: "Inorganic mercury poisoning from the cream", ok: true, why: "Tremor, insomnia, gingivitis, proteinuria, cream use.", ref: "Mercury chapter (WHO)" },
          { t: "Hyperthyroidism", ok: false, harm: 15, why: "TFT is normal, so not thyroid." },
          { t: "Anxiety disorder", ok: false, harm: 25, pit: "miss-source", why: "Proteinuria and mercury level are objective." },
          { t: "Lupus nephritis", ok: false, harm: 15, why: "Mercury explains the whole picture." }
        ] },
      { type: "choose", tag: "Source", q: "First action?", sec: "scenarios",
        teach: "Remove source (WHO). Woman using cream, proteinuria: stop cream; urine mercury.",
        options: [
          { t: "Stop the cream now; keep the jar for testing", ok: true, why: "Removing the source is the first step.", ref: "Mercury chapter (WHO)" },
          { t: "Continue the cream, start chelation", ok: false, harm: 30, pit: "miss-source", why: "Remove the source first, then chelate." },
          { t: "Switch to a stronger cream", ok: false, harm: 30, pit: "miss-source", why: "Stop all such lightening creams." },
          { t: "Steroids for the kidneys", ok: false, harm: 20, why: "Remove the mercury source first." }
        ] },
      { type: "choose", tag: "Chelate", q: "She is symptomatic with proteinuria.", sec: "manage",
        teach: "Symptomatic: chelation (DMSA, dimercaprol) with toxicology advice. Chelators are not on the Bhutan NEML — specialist sourcing.",
        options: [
          { t: "Chelation (DMSA) with toxicology advice, sourced specially", ok: true, why: "Symptomatic poisoning may need chelation.", ref: "Mercury chapter (EXPERT OPINION; LOCAL ADAPTATION)" },
          { t: "Chelate everyone who ever used cream", ok: false, harm: 15, pit: "overtreat", why: "Chelation is for symptomatic patients." },
          { t: "No follow-up after stopping the cream", ok: false, harm: 20, why: "Monitor kidney and nerves." },
          { t: "Activated charcoal", ok: false, harm: 15, why: "Not for skin-absorbed mercury." }
        ] },
      { type: "choose", tag: "Family", q: "Her sister uses the same cream and plans pregnancy too.", sec: "populations",
        teach: "Pregnancy and children most vulnerable — fetal brain development. Remove source.",
        options: [
          { t: "Stop the cream; test her; delay pregnancy until cleared", ok: true, why: "The fetus is most vulnerable.", ref: "Mercury chapter (WHO)" },
          { t: "Nothing — she has no symptoms", ok: false, harm: 20, pit: "miss-source", why: "Exposure matters before pregnancy." },
          { t: "Chelate in pregnancy routinely", ok: false, harm: 20, pit: "overtreat", why: "Remove the source; specialist advice." },
          { t: "Swap to another imported cream", ok: false, harm: 25, why: "Avoid all imported lightening creams." }
        ] },
      { type: "choose", tag: "Thermometer", scene: "<p>A <b>4-year-old bit a mercury thermometer</b>; no cuts in the mouth.</p>", q: "Advice?", sec: "scenarios",
        teach: "Child bit thermometer: reassure; check for glass injury. Swallowed liquid mercury usually needs no treatment.",
        options: [
          { t: "Reassure; check for glass injury", ok: true, why: "Swallowed liquid mercury is usually harmless.", ref: "Mercury chapter" },
          { t: "Chelation", ok: false, harm: 25, pit: "overtreat", why: "Not needed for a bitten thermometer." },
          { t: "Admit for blood mercury daily", ok: false, harm: 15, pit: "overtreat", why: "Reassure and check glass." },
          { t: "Induce vomiting", ok: false, harm: 20, why: "Vomiting is not needed and adds harm." }
        ] }
    ],
    debrief: `<ul><li><b>Tremor, insomnia, gingivitis, proteinuria</b> → ask about creams.</li>
      <li><b>Remove the source;</b> 24-h urine mercury.</li>
      <li><b>Chelation</b> (DMSA) only if symptomatic, with toxicology.</li>
      <li><b>Protect pregnancy;</b> bitten thermometer → reassure.</li></ul>`
  });

  /* ===================== 3. DRESS / ADR ===================== */
  add({
    id: "dress-carbamazepine-fever-rash", chapter: "adverse-drug-reactions", chapterTitle: "Adverse drug reactions",
    title: "Rash three weeks after carbamazepine", teaser: "A 58-year-old started carbamazepine for trigeminal neuralgia 3 weeks ago. Now fever, a spreading rash, a swollen face and eosinophilia. Stop, admit, record, report — and sort the true allergies from the false.", specialty: "Clinical pharmacology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Stop, Record, Report", diagnosis: "DRESS from carbamazepine (type B ADR)",
    patient: "Man, 58", setting: "Medical ward, Gelephu regional hospital",
    vitals: { T: "38.9 °C", HR: "108", BP: "118/72", RR: "18" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued exposure worsens organ injury." },
    objectives: [
      { t: "Recognise a serious ADR", stages: [3] },
      { t: "Stop, record, report", stages: [4, 5] },
      { t: "Other ADR judgements", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "continue", t: "Continuing the drug." },
      { id: "no-record", t: "Not recording or reporting." }
    ],
    intro: "<p>A 58-year-old started <b>carbamazepine 3 weeks ago</b>; now <b>fever, widespread rash and a swollen face</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing of new drugs", a: "<b>Carbamazepine started 3 weeks ago; no other new drugs or herbal.</b>", k: "key", min: 1, why: "Time from start and new drugs including herbal.", sec: "presentation" },
        { t: "Mouth, eyes, skin peeling", a: "No mucosal erosions; no peeling.", k: "ok", min: 1, why: "Mucosal erosions and peeling suggest SJS/TEN.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, face, nodes", a: "<b>Widespread morbilliform rash; facial oedema; nodes.</b>", k: "key", min: 1, why: "DRESS features.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, LFT", tier: 2, tat: 60, a: "<b>Eosinophils high; ALT 3× normal.</b>", k: "key", why: "Eosinophilia and organ involvement.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Recognise", q: "What is it?", sec: "ddx",
        teach: "DRESS: fever, rash, eosinophilia, organ involvement 2–8 weeks after a drug. Rash 3 weeks after carbamazepine with fever: DRESS/SJS — stop, admit. Type B = idiosyncratic, not dose-related.",
        options: [
          { t: "DRESS from carbamazepine — a type B ADR", ok: true, why: "Fever, rash, eosinophilia, liver involvement at 3 weeks.", ref: "ADR chapter (Merck; EXPERT OPINION)" },
          { t: "Viral exanthem — continue the drug", ok: false, harm: 30, pit: "continue", why: "Stop the suspect drug immediately." },
          { t: "Type A dose-related reaction — lower dose", ok: false, harm: 25, pit: "continue", why: "DRESS is type B; stop the drug." },
          { t: "Scabies", ok: false, harm: 15, why: "Fever, eosinophilia, liver injury fit DRESS." }
        ] },
      { type: "choose", tag: "Act", q: "Management?", sec: "manage",
        teach: "Stop or reduce the suspect drug; admit; treat the reaction.",
        options: [
          { t: "Stop carbamazepine; admit; monitor liver and skin; specialist care", ok: true, why: "Stop the drug and monitor organ involvement.", ref: "ADR chapter (Merck)" },
          { t: "Continue with antihistamine", ok: false, harm: 30, pit: "continue", why: "Stop the drug; antihistamine is not enough." },
          { t: "Switch to phenytoin straight away", ok: false, harm: 15, why: "Choose an alternative carefully with specialist advice." },
          { t: "Discharge with cetirizine", ok: false, harm: 30, why: "DRESS needs admission and monitoring." }
        ] },
      { type: "choose", tag: "Record", multi: true, q: "Record and report — select all.", sec: "manage",
        teach: "Write the drug and reaction in notes, prescription and patient-held card; report to the Bhutan Food and Drug Authority (pharmacovigilance).",
        options: [
          { t: "Write carbamazepine and reaction in the notes", ok: true, why: "Recording prevents re-exposure.", ref: "ADR chapter (EXPERT OPINION)" },
          { t: "Give a patient-held allergy card", ok: true, why: "The patient carries the warning." },
          { t: "Report to BFDA pharmacovigilance", ok: true, why: "Reporting improves drug safety." },
          { t: "Tell no one to avoid blame", ok: false, harm: 25, pit: "no-record", why: "Record and report every serious ADR." }
        ] },
      { type: "choose", tag: "Elderly", scene: "<p>An <b>80-year-old</b> became <b>confused</b> after starting <b>amitriptyline</b> for sleep.</p>", q: "Approach?", sec: "scenarios",
        teach: "Confused 80-year-old after new amitriptyline: stop; ADR. In older adults ADRs present as confusion and falls. Type A.",
        options: [
          { t: "Stop amitriptyline — a type A ADR presenting as confusion", ok: true, why: "Older adults present ADRs as confusion.", ref: "ADR chapter (Merck)" },
          { t: "Add haloperidol", ok: false, harm: 25, why: "Stop the cause rather than sedate." },
          { t: "Diagnose dementia", ok: false, harm: 20, why: "New drug, new confusion = ADR first." },
          { t: "Increase amitriptyline", ok: false, harm: 30, why: "Amitriptyline is the cause of confusion." }
        ] },
      { type: "choose", tag: "Label", scene: "<p>A man's notes say <b>'penicillin allergy'</b>; it was <b>nausea</b> on amoxicillin.</p>", q: "What do you record?", sec: "scenarios",
        teach: "'Penicillin allergy' = nausea: intolerance; record clearly. Anaphylaxis: adrenaline 0.5 mg IM.",
        options: [
          { t: "Record it as intolerance (nausea), not allergy", ok: true, why: "Accurate labels keep Access antibiotics available.", ref: "ADR chapter" },
          { t: "Keep 'severe allergy'", ok: false, harm: 15, why: "Nausea is intolerance, not allergy." },
          { t: "Give adrenaline 5 mg IM preventively", ok: false, harm: 35, why: "Tenfold error; adrenaline 0.5 mg IM is for anaphylaxis only." },
          { t: "Delete all allergy information", ok: false, harm: 15, why: "Record clearly as intolerance." }
        ] }
    ],
    debrief: `<ul><li><b>Fever + rash + eosinophilia + organ injury 2–8 weeks</b> after a drug → DRESS (type B).</li>
      <li><b>Stop, admit;</b> record in notes, prescription, card; report to BFDA.</li>
      <li><b>Older adults:</b> ADRs present as confusion/falls.</li>
      <li><b>Nausea ≠ allergy;</b> anaphylaxis → adrenaline 0.5 mg IM.</li></ul>`
  });

  /* ===================== 4. Warfarin and rifampicin ===================== */
  add({
    id: "warfarin-rhd-rifampicin-inr", chapter: "drug-interactions", chapterTitle: "Drug interactions (common dangerous pairs)",
    title: "The INR that fell", teaser: "A 40-year-old woman with a mechanical mitral valve for rheumatic heart disease, stable on warfarin, started TB treatment 4 weeks ago. Her INR has fallen to 1.3. Then someone prescribes metronidazole. Interactions both ways.", specialty: "Clinical pharmacology", hue: 160, level: 3, diff: 5, band: 6,
    badge: "Inducers Lower, Inhibitors Raise", diagnosis: "Warfarin–rifampicin interaction (subtherapeutic INR)",
    patient: "Woman, 40, mechanical mitral valve", setting: "Medical OPD, Mongar regional hospital",
    vitals: { HR: "84", BP: "116/72", T: "36.7 °C", RR: "16" }, start: 55, target: 35,
    decay: { grace: 35, every: 5, drop: 3, why: "A low INR with a mechanical valve risks valve thrombosis and stroke." },
    objectives: [
      { t: "Recognise the interaction", stages: [3] },
      { t: "Manage it safely", stages: [4] },
      { t: "Other dangerous pairs", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "stop-tb", t: "Stopping TB treatment." },
      { id: "no-monitor", t: "No monitoring after changes." }
    ],
    intro: "<p>A 40-year-old with a <b>mechanical mitral valve</b> on <b>warfarin</b> started <b>TB treatment 4 weeks ago</b>. INR now 1.3.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "All medicines including herbal", a: "<b>Warfarin; rifampicin-containing TB regimen; a Sowa Rigpa remedy.</b>", k: "key", min: 1, why: "Full list including OTC and herbal.", sec: "manage" },
        { t: "Adherence, diet", a: "Takes warfarin daily; diet unchanged.", k: "ok", min: 1, why: "Exclude other causes of a low INR.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Valve clicks, neurology", a: "<b>Crisp mechanical clicks; no neurological deficit.</b>", k: "key", min: 1, why: "Check for valve or embolic complications.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "INR", tier: 1, tat: 30, a: "<b>1.3.</b>", k: "key", why: "INR after drug changes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Mechanism", q: "Why did the INR fall?", sec: "ddx",
        teach: "Narrow-margin drugs (warfarin) + inducers (rifampicin, carbamazepine, phenytoin) lower levels; inhibitors (macrolides, fluconazole, ciprofloxacin, metronidazole) raise them.",
        options: [
          { t: "Rifampicin, an enzyme inducer, lowers warfarin's effect", ok: true, why: "Inducers lower levels of hepatically metabolised drugs.", ref: "Interactions chapter (Merck)" },
          { t: "Isoniazid raised warfarin", ok: false, harm: 15, why: "The INR fell, consistent with induction." },
          { t: "Poor adherence only", ok: false, harm: 15, why: "Adherence is good; rifampicin explains it." },
          { t: "Lab error — ignore", ok: false, harm: 25, why: "A low INR with a mechanical valve is dangerous." }
        ] },
      { type: "choose", tag: "Manage", q: "Plan?", sec: "manage",
        teach: "Monitor INR, drug levels after changes; continue TB treatment; adjust warfarin with frequent INR checks (specialist). Commonest high-risk combinations in Bhutan include TB treatment and warfarin for RHD.",
        options: [
          { t: "Continue TB treatment; increase warfarin under close INR monitoring with the physician", ok: true, why: "Adjust the narrow-margin drug and monitor.", ref: "Interactions chapter; Bhutan note" },
          { t: "Stop rifampicin", ok: false, harm: 30, pit: "stop-tb", why: "TB treatment continues; adjust warfarin." },
          { t: "Stop warfarin", ok: false, harm: 35, why: "A mechanical valve needs anticoagulation." },
          { t: "Change nothing, recheck in 3 months", ok: false, harm: 30, pit: "no-monitor", why: "Monitor INR closely after changes." }
        ] },
      { type: "choose", tag: "Metronidazole", q: "Weeks later she is prescribed metronidazole for diarrhoea.", sec: "drugs",
        teach: "Warfarin + metronidazole: INR ↑.",
        options: [
          { t: "Expect INR to rise — check INR within days and adjust", ok: true, why: "Metronidazole raises INR.", ref: "Interactions chapter" },
          { t: "No effect on warfarin", ok: false, harm: 25, pit: "no-monitor", why: "Metronidazole raises INR." },
          { t: "Double warfarin", ok: false, harm: 35, why: "INR will rise; bleeding risk." },
          { t: "Add aspirin", ok: false, harm: 25, why: "Aspirin raises bleeding risk further." }
        ] },
      { type: "choose", tag: "HIV", scene: "<p>A man with HIV on <b>dolutegravir</b> starts <b>rifampicin</b>-based TB treatment.</p>", q: "Adjust?", sec: "drugs",
        teach: "Rifampicin + dolutegravir: give dolutegravir twice daily.",
        options: [
          { t: "Give dolutegravir twice daily during rifampicin", ok: true, why: "Rifampicin lowers dolutegravir.", ref: "Interactions chapter (EXPERT OPINION)" },
          { t: "Stop ART during TB treatment", ok: false, harm: 30, why: "Adjust the dose; continue ART." },
          { t: "No change", ok: false, harm: 25, why: "Rifampicin lowers dolutegravir levels." },
          { t: "Halve dolutegravir", ok: false, harm: 25, why: "Increase dolutegravir to twice daily." }
        ] },
      { type: "choose", tag: "Pairs", multi: true, q: "Which pairs are dangerous? Select all.", sec: "drugs",
        teach: "Enalapril + ibuprofen: AKI. Tramadol + fluoxetine: serotonin syndrome. Rifampicin ↓ contraceptive. Two sedatives: duplication.",
        options: [
          { t: "Enalapril + ibuprofen (AKI)", ok: true, why: "NSAID with ACE inhibitor harms kidneys.", ref: "Interactions chapter" },
          { t: "Tramadol + fluoxetine (serotonin syndrome)", ok: true, why: "Serotonergic combination." },
          { t: "Rifampicin + combined pill (contraceptive failure)", ok: true, why: "Induction lowers pill hormones." },
          { t: "Paracetamol + ORS", ok: false, harm: 10, why: "No dangerous interaction." }
        ] }
    ],
    debrief: `<ul><li><b>Inducers</b> (rifampicin) lower warfarin; <b>inhibitors</b> (metronidazole) raise INR.</li>
      <li><b>Keep TB treatment;</b> adjust warfarin with close INR checks.</li>
      <li><b>DTG twice daily</b> with rifampicin.</li>
      <li><b>Ask about herbal;</b> enalapril + NSAID, tramadol + fluoxetine, rifampicin + pill.</li></ul>`
  });

  /* ===================== 5. Stewardship ward round ===================== */
  add({
    id: "stewardship-meropenem-day5-ecoli", chapter: "amr-stewardship", chapterTitle: "Antimicrobial Resistance and Antibiotic Stewardship (AWaRe)",
    title: "Day five on meropenem", teaser: "On your ward round: a 62-year-old with pyelonephritis is on day 5 of IV meropenem. The culture grew E. coli sensitive to co-amoxiclav and ceftriaxone; she has been afebrile for 48 hours. Lead by example.", specialty: "Infectious disease", hue: 90, level: 3, diff: 5, band: 6,
    badge: "Narrow It Down", diagnosis: "Antibiotic de-escalation and stewardship",
    patient: "Woman, 62", setting: "Medical ward round, JDWNRH",
    vitals: { T: "36.8 °C", HR: "78", BP: "128/76", RR: "16" }, start: 60, target: 35,
    decay: { grace: 35, every: 5, drop: 3, why: "Every extra day of meropenem drives resistance." },
    objectives: [
      { t: "De-escalate", stages: [3] },
      { t: "Review and stop dates", stages: [4] },
      { t: "Ward and community stewardship", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "continue-broad", t: "Continuing broad-spectrum therapy." },
      { id: "abx-viral", t: "Antibiotics for viral illness." }
    ],
    intro: "<p>A 62-year-old with <b>pyelonephritis</b> is on <b>day 5 of meropenem</b>; culture: <b>E. coli sensitive to co-amoxiclav and ceftriaxone</b>.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "Clinical course", a: "<b>Afebrile 48 h; eating; no rigors.</b>", k: "key", min: 1, why: "Improving patients can be narrowed and switched to oral.", sec: "presentation" },
        { t: "Allergies", a: "None.", k: "ok", min: 1, why: "Allergy shapes choice.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Loin, IV site", a: "<b>Loin tenderness resolving; cannula site red.</b>", k: "key", min: 1, why: "IV lines carry infection risk.", sec: "manage" }
      ] },
      { type: "tests", q: "Results.", items: [
        { t: "Culture sensitivities", tier: 2, tat: 30, a: "<b>Sensitive to co-amoxiclav and ceftriaxone.</b>", k: "key", why: "Narrow to culture results.", sec: "manage" }
      ] },
      { type: "choose", tag: "De-escalate", q: "Antibiotic decision?", sec: "ddx",
        teach: "Meropenem continued after culture shows a sensitive organism → de-escalate to the narrowest active drug. Review at 48–72 h: IV to oral, narrow, or stop.",
        options: [
          { t: "Stop meropenem; switch to oral co-amoxiclav (Access) with a stop date", ok: true, why: "Narrowest active oral Access drug.", ref: "Stewardship chapter [3][4]" },
          { t: "Continue meropenem 14 days 'to be safe'", ok: false, harm: 30, pit: "continue-broad", why: "De-escalate once sensitivities are known." },
          { t: "Add vancomycin", ok: false, harm: 30, pit: "continue-broad", why: "There is no indication for vancomycin." },
          { t: "Switch to colistin", ok: false, harm: 35, pit: "continue-broad", why: "Reserve drugs are for MDR only." }
        ] },
      { type: "choose", tag: "Review", multi: true, q: "Prescribing standards to model — select all.", sec: "presentation",
        teach: "Cultures before starting; Access first; right dose, shortest effective duration; write a stop date; review at 48–72 h.",
        options: [
          { t: "Cultures before starting when possible", ok: true, why: "Cultures allow narrowing later.", ref: "Stewardship chapter [4]" },
          { t: "Write a stop date on every antibiotic", ok: true, why: "Prevents unnecessary duration." },
          { t: "Review every antibiotic at 48–72 h", ok: true, why: "IV to oral, narrow, or stop." },
          { t: "Start Watch drugs first for all fevers", ok: false, harm: 20, why: "Access first unless guidelines say otherwise." }
        ] },
      { type: "choose", tag: "Audit", q: "As consultant, how do you measure the ward?", sec: "manage",
        teach: "Track antibiotic use by AWaRe group; aim for ≥ 60% Access; restrict Reserve drugs (approval needed); audit Watch use.",
        options: [
          { t: "Audit by AWaRe group; aim ≥ 60% Access; Reserve drugs need approval", ok: true, why: "This is the WHO stewardship target.", ref: "Stewardship chapter [1][2]" },
          { t: "Aim for 60% Watch drugs", ok: false, harm: 20, why: "The target is at least 60% Access." },
          { t: "Free use of linezolid and colistin", ok: false, harm: 30, why: "Reserve drugs need restriction." },
          { t: "No audit needed", ok: false, harm: 20, why: "Tracking drives improvement." }
        ] },
      { type: "choose", tag: "URTI", scene: "<p>A <b>24-year-old</b> with 2 days of runny nose, sore throat and cough wants 'a strong antibiotic' — he has azithromycin at home.</p>", q: "Advice?", sec: "presentation",
        teach: "Viral URTI: no antibiotic; symptom relief; return if worse; azithromycin is a Watch drug.",
        options: [
          { t: "No antibiotic; symptom relief; return if worse; explain azithromycin is a Watch drug", ok: true, why: "Viral illness needs no antibiotic.", ref: "Stewardship chapter [2][3]" },
          { t: "Azithromycin 3 days", ok: false, harm: 25, pit: "abx-viral", why: "Viral URTI needs no antibiotic." },
          { t: "Ceftriaxone injection", ok: false, harm: 30, pit: "abx-viral", why: "No antibiotic is needed for viral URTI." },
          { t: "Ciprofloxacin", ok: false, harm: 25, pit: "abx-viral", why: "No antibiotic is needed for viral URTI." }
        ] },
      { type: "choose", tag: "Cystitis", scene: "<p>A <b>30-year-old woman</b> has simple cystitis; the intern prescribes <b>cefixime</b>.</p>", q: "Better choice?", sec: "ddx",
        teach: "Cefixime or ciprofloxacin first-line for simple cystitis → Access: nitrofurantoin or co-trimoxazole per local pattern.",
        options: [
          { t: "Nitrofurantoin (Access) per local pattern", ok: true, why: "Access drugs first for simple cystitis.", ref: "Stewardship chapter [3]" },
          { t: "Keep cefixime", ok: false, harm: 20, why: "Cefixime is a Watch drug." },
          { t: "Meropenem", ok: false, harm: 35, pit: "continue-broad", why: "Meropenem is far too broad for cystitis." },
          { t: "Ciprofloxacin 14 days", ok: false, harm: 25, why: "A Watch drug, and 14 days is too long." }
        ] }
    ],
    debrief: `<ul><li><b>Narrow to culture</b> and switch IV → oral Access drug with a stop date.</li>
      <li><b>Review at 48–72 h;</b> cultures before starting.</li>
      <li><b>Audit by AWaRe;</b> ≥ 60% Access; Reserve needs approval.</li>
      <li><b>No antibiotics for viral URTI;</b> nitrofurantoin for simple cystitis.</li></ul>`
  });
})();
