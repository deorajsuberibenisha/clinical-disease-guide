/* Clinical Quest cases, set 249 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — airway and ENT 2.
   Chronic cough on enalapril (TB excluded first), bilateral vocal fold paralysis after thyroidectomy, severe
   laryngomalacia with faltering growth, smell loss after a head injury (LPG safety), perichondritis after a high
   ear piercing. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points
   not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Chronic cough ===================== */
  add({
    id: "cough-enalapril-10-weeks-tb-first", chapter: "chronic-cough-adult", chapterTitle: "Chronic Cough in Adults",
    title: "Ten weeks of a tickly cough", teaser: "A 55-year-old woman on enalapril for 4 months has a dry, tickly cough for 10 weeks. She has had two antibiotic courses and a bottle of codeine linctus. No fever or weight loss. She cooks on a bukhari. What do you exclude first, and what will actually stop it?", specialty: "Respiratory medicine", hue: 195, level: 3, diff: 5, band: 6,
    badge: "Stop the ACE", diagnosis: "ACE-inhibitor cough (TB excluded)",
    patient: "Woman, 55", setting: "Medical OPD, district hospital",
    vitals: { BP: "136/84", SpO2: "98%", Weight: "stable", Temp: "36.8" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Weeks of cough, useless antibiotics and codeine dependence." },
    objectives: [
      { t: "Classify and exclude TB", stages: [3, 4] },
      { t: "Treat the cause", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "codeine", t: "Codeine instead of finding the cause." },
      { id: "tb", t: "Skipping the TB test." }
    ],
    intro: "<p>A 55-year-old on <b>enalapril</b> with a <b>dry cough for 10 weeks</b>; no fever or weight loss.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, timing, sputum, blood, nose, reflux, drugs, smoke, TB", a: "<b>Dry tickle for 10 weeks, began 6 weeks after enalapril; no sputum or blood; no postnasal drip or heartburn; non-smoker but cooks on a bukhari; no TB contact; no fever, sweats or weight loss.</b>", k: "key", min: 1, why: "Timing with the ACE inhibitor; exclude TB; indoor smoke is an irritant.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nose, throat, chest, heart, legs, nodes", a: "<b>Nose and throat normal; chest clear; no oedema; no nodes.</b>", k: "key", min: 1, why: "Examine nose/throat, chest, heart, legs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sputum TB test (programme); chest X-ray", tier: 2, tat: 120, a: "<b>Sputum TB test negative; chest X-ray normal.</b>", k: "key", why: "Cough ≥ 2 weeks → sputum TB test.", sec: "invest" }
      ] },
      { type: "choose", tag: "Class", q: "How is a 10-week cough classified?", sec: "glance",
        teach: "Acute under 3 weeks, subacute 3–8 weeks, chronic beyond 8 weeks. In Bhutan TB must be excluded early: cough ≥ 2 weeks → sputum TB test.",
        options: [
          { t: "Chronic (beyond 8 weeks) — and TB testing is due from 2 weeks", ok: true, why: "The chapter's definitions and Bhutan TB rule.", ref: "Chronic cough chapter [1]" },
          { t: "Subacute — no tests needed", ok: false, harm: 15, why: "Beyond 8 weeks is chronic; TB test at ≥ 2 weeks." },
          { t: "Acute", ok: false, harm: 10, why: "Acute cough lasts under 3 weeks." },
          { t: "Chronic, but skip TB because she has no fever", ok: false, harm: 20, pit: "tb", why: "Cough ≥ 2 weeks alone qualifies for TB testing." }
        ] },
      { type: "choose", tag: "Cause", q: "TB negative, normal CXR. Most likely cause?", sec: "ddx",
        teach: "Common causes: postnasal drip, asthma, GERD, COPD/bronchitis, ACE inhibitor (enalapril/ramipril; less often ARB).",
        options: [
          { t: "ACE-inhibitor cough", ok: true, why: "Dry cough starting weeks after enalapril.", ref: "Chronic cough chapter [1]" },
          { t: "Bacterial bronchitis — third antibiotic", ok: false, harm: 15, why: "No sputum or fever; antibiotics failed." },
          { t: "Lung cancer", ok: false, harm: 10, why: "Non-smoker, normal CXR, no haemoptysis." },
          { t: "Heart failure", ok: false, harm: 10, why: "No orthopnoea or oedema to suggest heart failure." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Stop ACE inhibitor; switch to an alternative (e.g. amlodipine or ARB); review in a few weeks. Avoid irritants: tobacco and indoor smoke. Suppressants have little evidence; avoid codeine where possible (dependence).",
        options: [
          { t: "Stop enalapril; switch to amlodipine (or an ARB)", ok: true, why: "Removes the cause; keeps BP controlled.", ref: "Chronic cough chapter [1]" },
          { t: "Reduce bukhari smoke exposure (ventilation)", ok: true, why: "The chapter advises avoiding indoor smoke.", ref: "Chronic cough chapter (local adaptation)" },
          { t: "Review in a few weeks", ok: true, why: "ACE cough settles after stopping.", ref: "Chronic cough chapter [1]" },
          { t: "Continue codeine linctus long term", ok: false, harm: 20, pit: "codeine", why: "Dependence; doesn't treat the cause." }
        ] },
      { type: "choose", tag: "Suppressant", q: "She wants something tonight. Best option?", sec: "drugs",
        teach: "Symptom relief: fluids, steam, honey/demulcents; dextromethorphan short term; avoid codeine where possible (dependence, constipation). Guaifenesin limited benefit.",
        options: [
          { t: "Honey/demulcents; dextromethorphan short term if needed", ok: true, why: "The chapter's symptom relief.", ref: "Chronic cough chapter [1]" },
          { t: "Codeine for months", ok: false, harm: 20, pit: "codeine", why: "Dependence and constipation." },
          { t: "Oral steroids", ok: false, harm: 15, why: "Oral steroids have no indication here." },
          { t: "Antibiotics", ok: false, harm: 15, why: "There is no infection to treat." }
        ] },
      { type: "choose", tag: "Red flags", scene: "<p>A <b>62-year-old smoker</b> says his long-standing cough has <b>changed</b> and he has <b>coughed blood</b>; he's lost weight.</p>", q: "Action?", sec: "ddx",
        teach: "Red flags: breathlessness, haemoptysis, weight loss, persistent fever, TB/HIV risk. Lung cancer: smoker, changed cough, haemoptysis. TB: fever, sweats, weight loss, haemoptysis.",
        options: [
          { t: "Red flags: sputum TB test and CXR now; urgent referral for possible lung cancer", ok: true, why: "Changed cough + haemoptysis + weight loss in a smoker.", ref: "Chronic cough chapter [1]" },
          { t: "Cough syrup and review in 3 months", ok: false, harm: 30, why: "Red flags need urgent work-up." },
          { t: "ACE switch", ok: false, harm: 15, why: "He isn't on an ACE inhibitor." },
          { t: "Empirical TB treatment without tests", ok: false, harm: 20, pit: "tb", why: "Test first; never treat TB blind." }
        ] }
    ],
    debrief: `<ul><li>Chronic cough &gt; 8 weeks; <b>in Bhutan, TB test at ≥ 2 weeks</b>.</li>
      <li>Causes: postnasal drip, asthma, GERD, COPD, <b>ACE inhibitor</b> → switch to amlodipine/ARB.</li>
      <li>Avoid codeine; honey, short dextromethorphan.</li>
      <li>Red flags: haemoptysis, weight loss, changed cough in a smoker.</li></ul>`
  });

  /* ===================== 2. Vocal fold paralysis ===================== */
  add({
    id: "vfp-post-thyroidectomy-stridor-bilateral", chapter: "vocal-fold-paralysis", chapterTitle: "Vocal fold (cord) paralysis",
    title: "Stridor after the goitre operation", teaser: "Six hours after total thyroidectomy for a large goitre, a 45-year-old woman has noisy breathing in, gets breathless sitting up, and her voice is near-normal but weak. A nurse says her voice is fine so it can't be the nerves. Her airway says otherwise.", specialty: "ENT / Surgery", hue: 175, level: 3, diff: 5, band: 6,
    badge: "Quiet Voice, Loud Stridor", diagnosis: "Bilateral recurrent laryngeal nerve palsy after thyroidectomy",
    patient: "Woman, 45", setting: "Surgical ward, JDWNRH",
    vitals: { RR: "28", SpO2: "92%", HR: "110", Voice: "weak, near-normal" }, start: 55, target: 20,
    decay: { grace: 20, every: 5, drop: 3, why: "Bilateral fold paralysis is an airway emergency." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Secure and plan", stages: [5, 6] },
      { t: "Unilateral palsy", stages: [7] }
    ],
    pitfalls: [
      { id: "voice", t: "Reassured by a near-normal voice." },
      { id: "botox", t: "Relying on botulinum toxin for the airway." }
    ],
    intro: "<p>Post-thyroidectomy: <b>inspiratory stridor</b>, breathlessness, <b>weak but near-normal voice</b>, SpO2 92%.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, voice, swallowing, neck swelling", a: "<b>Noisy breathing since extubation, worse on exertion; voice weak but clear; no neck swelling; no tingling.</b>", k: "key", min: 1, why: "Bilateral: near-normal but weak voice, stridor and dyspnoea; no haematoma.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neck wound, stridor, work of breathing", a: "<b>Wound flat, no haematoma; inspiratory stridor; suprasternal recession.</b>", k: "key", min: 1, why: "Exclude neck haematoma; assess airway.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Flexible laryngoscopy at the bedside", tier: 2, tat: 15, a: "<b>Both vocal folds immobile near the midline; narrow airway.</b>", k: "key", why: "Flexible laryngoscopy confirms.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Why is her voice near-normal?", sec: "patho",
        teach: "Bilateral: both folds near midline — near-normal but weak voice, stridor and dyspnoea — airway emergency. Unilateral: glottic gap → breathy voice, aspiration; airway usually safe.",
        options: [
          { t: "Both folds lie near the midline — good voice but a narrow airway", ok: true, why: "Bilateral paralysis keeps voice but closes the airway.", ref: "VFP chapter [1]" },
          { t: "Near-normal voice excludes nerve injury", ok: false, harm: 30, pit: "voice", why: "Bilateral palsy often has a near-normal voice." },
          { t: "Anxiety after surgery", ok: false, harm: 25, pit: "voice", why: "Laryngoscopy shows paralysis." },
          { t: "Hypocalcaemia only", ok: false, harm: 15, why: "Laryngoscopy shows paralysed folds." }
        ] },
      { type: "choose", tag: "Airway", q: "SpO2 92%, stridor. First?", sec: "manage",
        teach: "Bilateral: secure airway — intubation/tracheostomy; posterior laser cordotomy or arytenoidectomy; reversible laterofixation while awaiting recovery.",
        options: [
          { t: "Secure the airway — intubation or tracheostomy", ok: true, why: "The chapter's first step.", ref: "VFP chapter [1] [2]" },
          { t: "Voice therapy", ok: false, harm: 30, why: "The airway comes first, before voice." },
          { t: "Observe overnight on the ward", ok: false, harm: 30, why: "Bilateral palsy with stridor is an airway emergency." },
          { t: "Botulinum toxin and discharge", ok: false, harm: 25, pit: "botox", why: "Only ~3 months gain; airway first." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Longer-term — select all.", sec: "manage",
        teach: "Bilateral: 40–86% recover if nerves intact. Reversible laterofixation while awaiting recovery; posterior laser cordotomy or arytenoidectomy. Botulinum toxin to adductors gives only ~3 months of airway gain. No drug restores nerve function.",
        options: [
          { t: "Reversible laterofixation while awaiting recovery", ok: true, why: "Laterofixation is a listed bridging option.", ref: "VFP chapter [1] [2]" },
          { t: "Counsel: 40–86% recover if nerves intact", ok: true, why: "40–86% recovery is the chapter's figure.", ref: "VFP chapter [2]" },
          { t: "Cordotomy or arytenoidectomy if no recovery", ok: true, why: "Listed permanent options.", ref: "VFP chapter [1]" },
          { t: "Steroid tablets to regrow nerves", ok: false, harm: 15, why: "No drug restores nerve function." }
        ] },
      { type: "choose", tag: "Prevention", q: "Unit policy for goitre surgery?", sec: "populations",
        teach: "Thyroid surgery for goitre is a common cause in the region — record a pre- and post-operative voice/laryngoscopy check. After thyroidectomy: laryngoscopy if voice changes.",
        options: [
          { t: "Pre- and post-operative voice/laryngoscopy checks", ok: true, why: "The chapter's local adaptation.", ref: "VFP chapter (Bhutan note)" },
          { t: "Laryngoscopy only if the patient complains a year later", ok: false, harm: 15, why: "Record before and after surgery." },
          { t: "No checks — voice tells you all", ok: false, harm: 20, pit: "voice", why: "Bilateral palsy may have a near-normal voice." },
          { t: "Stop all goitre surgery", ok: false, harm: 15, why: "Stopping all goitre surgery is not appropriate." }
        ] },
      { type: "choose", tag: "Unilateral", scene: "<p>A <b>58-year-old smoker</b> has a <b>breathy hoarse voice</b> and <b>chokes on fluids</b>; left fold immobile.</p>", q: "Investigate?", sec: "invest",
        teach: "Unilateral causes: ~1/3 neoplastic, ~1/3 iatrogenic, rest idiopathic. Left twice as often (longer recurrent nerve). Contrast CT/MRI skull base to aortic arch. Mediastinal TB nodes and lung cancer can compress the left recurrent nerve.",
        options: [
          { t: "Contrast CT from skull base to aortic arch — look for lung cancer or TB nodes", ok: true, why: "The chapter's imaging range.", ref: "VFP chapter [1]" },
          { t: "Voice rest and review in a year", ok: false, harm: 25, why: "About a third of unilateral palsies are tumours." },
          { t: "Neck ultrasound only", ok: false, harm: 15, why: "Image down to the aortic arch." },
          { t: "Tracheostomy now", ok: false, harm: 15, why: "Unilateral airway is usually safe." }
        ] }
    ],
    debrief: `<ul><li><b>Bilateral palsy: near-normal weak voice + stridor = airway emergency</b> → intubate/tracheostomy.</li>
      <li>40–86% recover; laterofixation bridges; cordotomy if not.</li>
      <li>Unilateral: breathy voice, aspiration; CT skull base to aortic arch (tumour, TB nodes).</li>
      <li>Laryngoscopy before and after thyroid surgery.</li></ul>`
  });

  /* ===================== 3. Laryngomalacia ===================== */
  add({
    id: "lm-infant-stridor-faltering-supraglottoplasty", chapter: "laryngomalacia", chapterTitle: "Laryngomalacia (floppy voice box in infants)",
    title: "Noisy breathing and falling off the chart", teaser: "A 4-month-old has had high-pitched noisy breathing in since week 2, worse when feeding and lying on her back. Her cry is normal. She has dropped two centiles on the growth chart and her SpO2 dips to 90% during feeds. Everyone said she'd 'grow out of it'.", specialty: "Paediatric ENT", hue: 160, level: 3, diff: 5, band: 6,
    badge: "Plot the Weight", diagnosis: "Severe laryngomalacia with faltering growth",
    patient: "Girl, 4 months, 5.2 kg", setting: "Paediatric OPD, JDWNRH",
    vitals: { "SpO2 at rest": "96%", "SpO2 feeding": "90%", Weight: "5.2 kg", Cry: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Faltering growth and desaturation mean she will not simply grow out of it." },
    objectives: [
      { t: "Recognise and grade", stages: [3, 4] },
      { t: "Treat by severity", stages: [5, 6] },
      { t: "Mild cases", stages: [7] }
    ],
    pitfalls: [
      { id: "reassure", t: "Reassuring despite warning signs." },
      { id: "dose", t: "Acid-suppression dose error." }
    ],
    intro: "<p>A 4-month-old with <b>inspiratory stridor since week 2</b>, worse feeding/supine, normal cry, <b>faltering growth</b>, <b>SpO2 90% on feeds</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, positions, feeding, cry, apnoea, NICU intubation", a: "<b>Stridor from week 2, worse supine, crying and feeding; better prone; slow feeds with choking and regurgitation; normal cry; no apnoea; never intubated.</b>", k: "key", min: 1, why: "Typical laryngomalacia; normal cry argues against cord lesion; no intubation argues against subglottic stenosis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stridor phase, recession, chest shape, skin, growth chart", a: "<b>Inspiratory stridor; subcostal recession; mild pectus excavatum; no skin haemangioma; weight dropped from 50th to 9th centile.</b>", k: "key", min: 1, why: "Faltering weight is the key reason to refer; check for haemangioma.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Awake flexible laryngoscopy; oximetry resting and feeding", tier: 3, tat: 60, a: "<b>Short aryepiglottic folds and omega epiglottis collapsing on inspiration; SpO2 90% during feeds.</b>", k: "key", why: "Confirm by awake flexible laryngoscopy; oximetry at rest and feeding.", sec: "invest" }
      ] },
      { type: "choose", tag: "Severity", q: "Severity?", sec: "glance",
        teach: "Mild: SpO2 98–100%, feeds well — reassure. Warning: cyanosis, apnoea, aspiration, faltering growth, SpO2 ≤ 91% → ENT/surgery. Severe ~20%.",
        options: [
          { t: "Severe — faltering growth and SpO2 ≤ 91% on feeds", ok: true, why: "Faltering growth and SpO2 90% are two warning features.", ref: "Laryngomalacia chapter [1]" },
          { t: "Mild — reassure", ok: false, harm: 25, pit: "reassure", why: "Warning signs are present, so don't reassure." },
          { t: "Croup", ok: false, harm: 15, why: "No fever or barking cough; present since week 2." },
          { t: "Vocal cord paralysis", ok: false, harm: 10, why: "Normal cry; laryngoscopy shows supraglottic collapse." }
        ] },
      { type: "choose", tag: "Surgery", q: "Definitive treatment?", sec: "manage",
        teach: "Severe: supraglottoplasty (~94% success); tracheotomy rarely (failures, multiple comorbidities). Severe: microlaryngoscopy/bronchoscopy (second lesions 7.5–64%), echo if CHD suspected, swallow study.",
        options: [
          { t: "Supraglottoplasty (~94% success), with microlaryngoscopy/bronchoscopy for second lesions", ok: true, why: "The chapter's severe-case plan.", ref: "Laryngomalacia chapter [1]" },
          { t: "Tracheotomy first", ok: false, harm: 20, why: "Rarely needed; supraglottoplasty first." },
          { t: "Wait until 24 months", ok: false, harm: 25, pit: "reassure", why: "Faltering growth needs action." },
          { t: "Oral steroids", ok: false, harm: 15, why: "Steroids are not the treatment for laryngomalacia." }
        ] },
      { type: "choose", tag: "Feeds", multi: true, q: "Medical support meanwhile — select all.", sec: "drugs",
        teach: "Moderate: paced feeds, thickened milk, upright feeding; acid suppression (omeprazole; author used ranitidine 3 mg/kg TDS) for ~9 months. Reflux 65–100%. Ranitidine no longer widely available; omeprazole usual.",
        options: [
          { t: "Paced, upright, thickened feeds", ok: true, why: "These are the chapter's listed feeding measures.", ref: "Laryngomalacia chapter [1]" },
          { t: "Acid suppression with omeprazole (usual in Bhutan)", ok: true, why: "Reflux occurs in 65–100% of these infants.", ref: "Laryngomalacia chapter [1]" },
          { t: "Plot weight at every visit", ok: true, why: "Faltering weight is the key referral reason.", ref: "Laryngomalacia chapter (Bhutan note)" },
          { t: "Ranitidine 30 mg/kg three times daily", ok: false, harm: 25, pit: "dose", why: "Tenfold the source's 3 mg/kg." }
        ] },
      { type: "choose", tag: "Associations", q: "Which associated problem should be screened?", sec: "populations",
        teach: "Associations: neurological 20–45%, CHD ~10%, syndromes 8–20%. Down syndrome, 22q11.2: more severe. CHD: 34% need surgery. Echo if CHD suspected.",
        options: [
          { t: "Congenital heart disease — echo if suspected", ok: true, why: "CHD ~10%; 34% of those need surgery.", ref: "Laryngomalacia chapter [1]" },
          { t: "None — it's always isolated", ok: false, harm: 15, why: "Neurological, cardiac and syndromic associations are common." },
          { t: "Coeliac disease", ok: false, harm: 10, why: "This is not listed in the chapter." },
          { t: "Hypothyroidism", ok: false, harm: 10, why: "This is not listed in the chapter." }
        ] },
      { type: "choose", tag: "Mild", scene: "<p>Her cousin, <b>6 weeks</b>, has mild stridor, <b>SpO2 99%</b>, feeds well, gaining weight.</p>", q: "Plan?", sec: "manage",
        teach: "Mild (SpO2 98–100%, feeds well) — reassure, follow up; resolves by 12–24 months. Peak 6–8 months.",
        options: [
          { t: "Reassure; follow growth; expect it to peak at 6–8 months and resolve by 12–24 months", ok: true, why: "Mild laryngomalacia course.", ref: "Laryngomalacia chapter [1]" },
          { t: "Supraglottoplasty now", ok: false, harm: 20, why: "Mild disease doesn't need surgery." },
          { t: "Tracheostomy", ok: false, harm: 30, why: "Tracheostomy is never for mild disease." },
          { t: "No follow-up", ok: false, harm: 15, why: "Growth must still be followed." }
        ] }
    ],
    debrief: `<ul><li>Inspiratory stridor from the first weeks, worse supine/feeding, <b>normal cry</b>.</li>
      <li><b>Warning: faltering growth, SpO2 ≤ 91%, apnoea, cyanosis, aspiration</b> → ENT.</li>
      <li>Severe: supraglottoplasty (~94%); look for second lesions, CHD.</li>
      <li>Mild: reassure; plot weight every visit.</li></ul>`
  });

  /* ===================== 4. Smell loss ===================== */
  add({
    id: "anosmia-head-injury-clear-drip-lpg", chapter: "smell-loss", chapterTitle: "Loss of smell (anosmia)",
    title: "He can't smell the gas", teaser: "A 40-year-old man fell off a roof 3 weeks ago and hit the back of his head. Now food 'has no taste' and he didn't notice the LPG cylinder leaking at home. Clear fluid drips from his nose when he bends forward.", specialty: "ENT / Neurosurgery", hue: 120, level: 3, diff: 5, band: 6,
    badge: "Smell the Danger", diagnosis: "Post-traumatic anosmia with possible CSF rhinorrhoea",
    patient: "Man, 40", setting: "ENT OPD, regional referral hospital",
    vitals: { GCS: "15", Temp: "36.9", "Nasal drip": "clear, on bending", BP: "122/78" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A CSF leak risks meningitis; anosmia risks gas and fire accidents." },
    objectives: [
      { t: "Assess", stages: [3, 4] },
      { t: "Red flags and safety", stages: [5, 6] },
      { t: "Post-viral loss", stages: [7] }
    ],
    pitfalls: [
      { id: "safety", t: "Not giving gas/smoke safety advice." },
      { id: "csf", t: "Missing a CSF leak after head injury." }
    ],
    intro: "<p>A 40-year-old with <b>smell loss after a head injury</b>, a missed <b>gas leak</b>, and <b>clear nasal drip</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, head injury, taste, nasal symptoms, memory, drugs", a: "<b>Smell gone since the fall; 'food tastes of nothing' but can taste salt and sugar; clear salty drip on bending; no headache or fever; memory fine; no new drugs.</b>", k: "key", min: 1, why: "Head trauma is a major cause; basic tastes preserved — flavour needs smell.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nose, cranial nerves, mental state, bedside smell test", a: "<b>No polyps; clear fluid from the right nostril on bending; other cranial nerves normal; cannot smell coffee in either nostril.</b>", k: "key", min: 1, why: "Bedside test with coffee each nostril; examine nose and cranial nerves.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT head/skull base; test the fluid", tier: 3, tat: 120, a: "<b>CT: fracture of the anterior skull base (cribriform plate). Fluid consistent with CSF.</b>", k: "key", why: "Head injury → CT; check CSF leak. STANDARD (not in chapter) for fluid testing method.", sec: "invest" }
      ] },
      { type: "choose", tag: "Taste", q: "He says he lost taste. Why?", sec: "patho",
        teach: "Basic tastes (salt, sweet, sour, bitter) are preserved; flavour depends on smell, so patients report 'loss of taste'.",
        options: [
          { t: "Flavour depends on smell; basic tastes are intact", ok: true, why: "Patients report taste loss with anosmia.", ref: "Smell loss chapter (Merck)" },
          { t: "Tongue nerve damage", ok: false, harm: 10, why: "He tastes salt and sugar." },
          { t: "Psychological", ok: false, harm: 15, why: "The taste complaint is explained by anosmia." },
          { t: "Zinc deficiency only", ok: false, harm: 10, why: "The head injury explains the smell loss." }
        ] },
      { type: "choose", tag: "Red flag", q: "Clear drip after head injury. Action?", sec: "ddx",
        teach: "Red flags: head injury → CT; check CSF leak. Neurological signs → MRI. One-sided with bleeding → ENT endoscopy.",
        options: [
          { t: "Treat as CSF leak — neurosurgical/ENT referral", ok: true, why: "Head injury with clear drip and skull-base fracture.", ref: "Smell loss chapter (Merck)" },
          { t: "Antihistamine for rhinitis", ok: false, harm: 25, pit: "csf", why: "This is CSF after head injury." },
          { t: "Fluticasone spray and review in 6 months", ok: false, harm: 20, pit: "csf", why: "CSF leak needs specialist care." },
          { t: "Nasal packing at home", ok: false, harm: 20, pit: "csf", why: "A CSF leak needs specialist care." }
        ] },
      { type: "choose", tag: "Safety", multi: true, q: "Safety advice — select all.", sec: "populations",
        teach: "LPG cylinders and wood stoves are used in most Bhutanese homes — people who cannot smell need gas-leak and smoke precautions. Flavouring agents; safety advice. Cooks, food workers: occupational impact.",
        options: [
          { t: "Gas-leak precautions (check LPG connections; gas detector if available)", ok: true, why: "He can't smell an LPG leak.", ref: "Smell loss chapter (Bhutan note)" },
          { t: "Smoke alarm or family checks near the bukhari", ok: true, why: "He can't smell smoke from a fire.", ref: "Smell loss chapter (Bhutan note)" },
          { t: "Check food dates; don't rely on smell for spoiled food", ok: true, why: "Safety advice. STANDARD (not in chapter) for food-date detail." },
          { t: "No advice needed", ok: false, harm: 25, pit: "safety", why: "Anosmia is a safety hazard." }
        ] },
      { type: "choose", tag: "Steroids", q: "Can a drug restore his smell?", sec: "drugs",
        teach: "Treat cause: fluticasone nasal for sinonasal disease; stop offending drugs. No drug restores post-viral smell. Oral steroid course only via ENT.",
        options: [
          { t: "No drug reliably restores it; nasal steroid only helps sinonasal disease", ok: true, why: "This is the chapter's position on drugs.", ref: "Smell loss chapter (Merck)" },
          { t: "High-dose oral steroids from the OPD", ok: false, harm: 20, why: "Oral steroids only via ENT." },
          { t: "Antibiotics", ok: false, harm: 15, why: "There is no infection to treat." },
          { t: "Zinc high dose", ok: false, harm: 10, why: "This is not listed in the chapter." }
        ] },
      { type: "choose", tag: "Post-viral", scene: "<p>A <b>30-year-old cook</b> lost smell after a cold 2 months ago; nose and CT normal.</p>", q: "Advice?", sec: "manage",
        teach: "Post-viral: smell training twice daily for months (expert opinion). No drug restores post-viral smell. URI causes 14–26%.",
        options: [
          { t: "Smell training twice daily for months; safety advice", ok: true, why: "The chapter's post-viral advice.", ref: "Smell loss chapter (expert opinion)" },
          { t: "Antibiotics", ok: false, harm: 15, why: "There is no infection to treat." },
          { t: "Sinus surgery", ok: false, harm: 20, why: "CT is normal, so surgery has no target." },
          { t: "Nothing — never improves", ok: false, harm: 15, why: "Twice-daily smell training may help." }
        ] }
    ],
    debrief: `<ul><li>Anosmia → "taste loss" (flavour); basic tastes intact.</li>
      <li><b>Head injury → CT; look for CSF leak.</b></li>
      <li><b>LPG/bukhari safety</b> for anyone who can't smell.</li>
      <li>Post-viral: smell training; no drug restores it.</li></ul>`
  });

  /* ===================== 5. Perichondritis ===================== */
  add({
    id: "perich-high-piercing-lobe-spared-cipro", chapter: "pinna-perichondritis", chapterTitle: "Perichondritis and haematoma of the ear (pinna)",
    title: "A red ear that spares the lobe", teaser: "A 19-year-old had a high cartilage piercing at a tshechu stall 5 days ago. Now the upper ear is red, hot, swollen and very painful — but the earlobe looks normal. She was given cloxacillin yesterday and it's worse.", specialty: "ENT", hue: 5, level: 3, diff: 5, band: 6,
    badge: "Cover Pseudomonas", diagnosis: "Pinna perichondritis after cartilage piercing",
    patient: "Woman, 19, 52 kg", setting: "ENT OPD, regional referral hospital",
    vitals: { Temp: "37.8", Ear: "red, lobe spared", Fluctuance: "small area", Diabetes: "no" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Pus lifting the perichondrium kills cartilage in weeks — cauliflower ear." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Haematoma", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "Antibiotic without Pseudomonas cover." },
      { id: "dose", t: "Gentamicin or ciprofloxacin dose error." }
    ],
    intro: "<p>A 19-year-old with a <b>red hot pinna, lobe spared</b>, 5 days after a <b>high piercing</b>; worse on cloxacillin.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Piercing, pain, discharge, other ear, diabetes", a: "<b>Upper cartilage piercing at a fair; painful swelling for 3 days; no canal discharge; other ear and nose normal; not diabetic.</b>", k: "key", min: 1, why: "Cartilage piercings at fairs are a typical cause; unilateral argues against relapsing polychondritis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pinna, lobe, canal, fluctuance", a: "<b>Red, hot, swollen upper pinna; lobe spared; small fluctuant area near the piercing; canal normal; stud still in place.</b>", k: "key", min: 1, why: "Lobe spared (no cartilage); fluctuance = abscess.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swab of pus; glucose", tier: 2, tat: 60, a: "<b>Pus culture later grows Pseudomonas aeruginosa; glucose normal.</b>", k: "key", why: "Pseudomonas and S. aureus cause piercing infections.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Why is the lobe normal?", sec: "ddx",
        teach: "Perichondritis: red, hot, painful, swollen pinna; lobe spared (no cartilage). Cellulitis includes the lobe. Relapsing polychondritis: bilateral, nose, recurrent.",
        options: [
          { t: "Perichondritis — infection of cartilage, which the lobe lacks", ok: true, why: "Lobe sparing points to cartilage infection.", ref: "Perichondritis chapter (expert opinion)" },
          { t: "Simple cellulitis", ok: false, harm: 15, why: "Cellulitis includes the lobe." },
          { t: "Relapsing polychondritis", ok: false, harm: 10, why: "Unilateral, after piercing." },
          { t: "Contact dermatitis", ok: false, harm: 15, why: "Hot, painful, fluctuant — infection." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Why did cloxacillin fail? Best oral choice?", sec: "drugs",
        teach: "Treat with a fluoroquinolone (cartilage penetration, covers Pseudomonas). Ciprofloxacin 750 mg BD for 10–14 days (dose expert opinion). Severe/diabetic: IV ciprofloxacin, or gentamicin 5 mg/kg IV daily + cloxacillin 1–2 g IV 6-hourly.",
        options: [
          { t: "Cloxacillin misses Pseudomonas — ciprofloxacin 750 mg twice daily for 10–14 days", ok: true, why: "Fluoroquinolone penetrates cartilage and covers Pseudomonas.", ref: "Perichondritis chapter (Merck; dose expert opinion)" },
          { t: "Ciprofloxacin 75 mg twice daily", ok: false, harm: 20, pit: "dose", why: "That is a tenfold under-dose." },
          { t: "Higher-dose cloxacillin alone", ok: false, harm: 20, pit: "abx", why: "This gives no Pseudomonas cover." },
          { t: "Amoxicillin", ok: false, harm: 20, pit: "abx", why: "This gives no Pseudomonas cover." }
        ] },
      { type: "choose", tag: "Procedure", multi: true, q: "With the antibiotic — select all.", sec: "manage",
        teach: "Remove earring/foreign material. Abscess: incise, drain 24–72 h, through-and-through bolster sutures. Review 24–48 h.",
        options: [
          { t: "Remove the stud", ok: true, why: "The chapter says remove foreign material.", ref: "Perichondritis chapter (Merck)" },
          { t: "Incise and drain the abscess with a bolster", ok: true, why: "Prevents cartilage necrosis.", ref: "Perichondritis chapter (Merck)" },
          { t: "Review in 24–48 hours", ok: true, why: "The chapter's review interval.", ref: "Perichondritis chapter" },
          { t: "Leave the stud in to keep the hole open", ok: false, harm: 20, why: "Foreign material must be removed." }
        ] },
      { type: "choose", tag: "IV", scene: "<p>A <b>diabetic man, 60 kg</b>, has severe perichondritis spreading to the face.</p>", q: "IV regimen?", sec: "drugs",
        teach: "Severe/diabetic: IV ciprofloxacin, or gentamicin 5 mg/kg IV daily + cloxacillin 1–2 g IV 6-hourly (doses expert opinion). 5 × 60 = 300 mg.",
        options: [
          { t: "Gentamicin 300 mg IV daily (5 mg/kg) plus cloxacillin 1–2 g IV 6-hourly, or IV ciprofloxacin", ok: true, why: "5 × 60 = 300 mg; listed severe regimens.", ref: "Perichondritis chapter (Merck; dose expert opinion)" },
          { t: "Gentamicin 3,000 mg IV daily", ok: false, harm: 30, pit: "dose", why: "Tenfold overdose — kidney and ear toxicity." },
          { t: "Oral cloxacillin only", ok: false, harm: 20, pit: "abx", why: "Severe disease needs IV with Pseudomonas cover." },
          { t: "Steroid alone", ok: false, harm: 20, why: "Infection needs antibiotics." }
        ] },
      { type: "choose", tag: "Haematoma", scene: "<p>An <b>archer</b> hit on the ear by an arrow shaft has a <b>tense swelling</b> of the pinna.</p>", q: "Action?", sec: "manage",
        teach: "Haematoma: drain early, compression bolster. Pus or blood lifts perichondrium → avascular necrosis in weeks → cauliflower ear. Archery/khuru injuries are typical causes.",
        options: [
          { t: "Drain early and apply a compression bolster", ok: true, why: "Prevents cauliflower ear.", ref: "Perichondritis chapter (expert opinion)" },
          { t: "Ice and wait 2 weeks", ok: false, harm: 25, why: "Lifted cartilage dies within weeks." },
          { t: "Antibiotics only", ok: false, harm: 15, why: "The haematoma blood must be drained." },
          { t: "Needle once and no bolster", ok: false, harm: 15, why: "A compression bolster prevents re-accumulation." }
        ] }
    ],
    debrief: `<ul><li><b>Red hot pinna, lobe spared</b> = perichondritis (cartilage).</li>
      <li><b>Ciprofloxacin 750 mg BD × 10–14 days</b> — covers Pseudomonas; cloxacillin alone fails.</li>
      <li>Remove stud; drain abscess with bolster; review 24–48 h.</li>
      <li>Severe: gentamicin 5 mg/kg + cloxacillin. Haematoma: drain early → no cauliflower ear.</li></ul>`
  });
})();
