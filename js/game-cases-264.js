/* Clinical Quest cases, set 264 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — rehabilitation.
   Day 3 after a left MCA stroke, a T10 paraplegic with a pounding headache (autonomic dysreflexia), a post-MI man told
   to rest for 3 months, a painful shoulder after stroke from pulling the arm, and low mood blocking rehab (and no
   routine fluoxetine). Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js);
   points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Stroke rehab ===================== */
  add({
    id: "strokerehab-day3-flaccid-arm-aphasia", chapter: "stroke-rehab", chapterTitle: "Rehabilitation After Stroke",
    title: "Day 3 after stroke — still lying flat", teaser: "A 64-year-old woman is day 3 after a left MCA infarct with a flaccid right arm, weak right leg and word-finding difficulty. She has been kept flat in bed 'to rest the brain', her arm dangles off the bed and the family plans to take her home tomorrow.", specialty: "Rehabilitation / Neurology", hue: 150, level: 3, diff: 5, band: 6,
    badge: "Rehab From Day One", diagnosis: "Early post-stroke rehabilitation (left MCA infarct)",
    patient: "Woman, 64", setting: "Medical ward, regional referral hospital",
    vitals: { Arm: "flaccid", Leg: "MRC 3/5", Speech: "word-finding difficulty", Sacrum: "red, blanching" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Contracture, shoulder injury and pressure damage begin within days." },
    objectives: [
      { t: "Early measures", stages: [3, 4] },
      { t: "Plan the recovery", stages: [5, 6] },
      { t: "Prepare for home", stages: [7] }
    ],
    pitfalls: [
      { id: "bed", t: "Keeping a stable patient in bed." },
      { id: "shoulder", t: "Leaving the flaccid arm unsupported." }
    ],
    intro: "<p>Day 3 after a left MCA stroke, <b>kept flat</b>, with a <b>dangling flaccid arm</b> and a red sacrum.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Prior function, swallowing, continence, mood, home and carers", a: "<b>Independent before; coughs on thin fluids; incontinent of urine since stroke; tearful; lives with daughter in a two-storey house; family willing to help.</b>", k: "key", min: 1, why: "Assess swallowing, continence, mood, home and carers.", sec: "presentation" }
      ] },
      { type: "exam", q: "Assess.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bed mobility, sitting balance, arm, vision, communication, skin", a: "<b>Can't roll alone; poor sitting balance; flaccid right arm, no wrist extension; no hemianopia; expressive aphasia; blanching red sacrum.</b>", k: "key", min: 1, why: "Function, arm/hand, vision, communication, skin.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swallow screen; communication screen within 72 h", tier: 1, tat: 30, a: "<b>Fails water swallow test; communication screen: expressive aphasia.</b>", k: "key", why: "Screen communication within 72 h; swallowing.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Bed rest?", q: "Keep her flat in bed?", sec: "glance",
        teach: "Rehabilitation starts as soon as medically stable; pressure-injury prevention even earlier. Sit up when awake and stable (usually ≤ 48 h).",
        options: [
          { t: "No — sit her up now; she is stable and day 3", ok: true, why: "The chapter says sit up once stable, usually within 48 h.", ref: "Stroke rehab chapter [1]" },
          { t: "Yes — flat for 2 weeks", ok: false, harm: 20, pit: "bed", why: "Bed rest causes deconditioning and pressure injury." },
          { t: "Only once fully recovered", ok: false, harm: 20, pit: "bed", why: "Rehabilitation drives recovery." },
          { t: "Sitting raises the risk of a new stroke", ok: false, harm: 15, why: "Not supported; stability is the criterion." }
        ] },
      { type: "choose", tag: "Early", multi: true, q: "Early measures — select all.", sec: "manage",
        teach: "Pressure-injury prevention, positioning; 1–2 pillows under the affected arm; sling if flaccid; posterior foot splint at 90°; passive ROM of every joint 3–4×/day while flaccid; bed mobility, turning, sitting, transfers.",
        options: [
          { t: "Pillows under the flaccid arm; never let it dangle", ok: true, why: "Listed positioning prevents shoulder subluxation.", ref: "Stroke rehab chapter [1]" },
          { t: "Posterior foot splint at 90°; passive ROM 3–4 times a day", ok: true, why: "Listed early measures prevent contracture.", ref: "Stroke rehab chapter [1]" },
          { t: "Regular turning and pressure relief for the red sacrum", ok: true, why: "Pressure-injury prevention starts earliest.", ref: "Stroke rehab chapter [1]" },
          { t: "Keep the arm tied down to stop movement", ok: false, harm: 20, pit: "shoulder", why: "Restraint harms; support and passive movement help." }
        ] },
      { type: "choose", tag: "Swallow", q: "She failed the swallow test and has aphasia.", sec: "manage",
        teach: "Screen communication within 72 h; speech and language therapy; dysphagia information. Swallowing is a rehab goal.",
        options: [
          { t: "Speech and language therapy for swallowing and communication", ok: true, why: "Listed for aphasia and swallowing problems.", ref: "Stroke rehab chapter [2]" },
          { t: "Normal diet and thin fluids", ok: false, harm: 25, why: "She failed the swallow screen; aspiration risk." },
          { t: "Ignore speech — it will return", ok: false, harm: 15, why: "Therapy is part of rehab." },
          { t: "Shout instructions at her", ok: false, harm: 10, why: "Aphasia is not the same as deafness." }
        ] },
      { type: "choose", tag: "Intensity", q: "How much therapy?", sec: "manage",
        teach: "At least 3 h/day, 5 days/week if tolerated (NICE). Most rapid gains in first weeks–months. After discharge: specialist rehab follow-up within 72 h; continue therapy at least 5 days/week if possible.",
        options: [
          { t: "At least 3 hours a day, 5 days a week if tolerated", ok: true, why: "This is the NICE intensity the chapter cites.", ref: "Stroke rehab chapter [2]" },
          { t: "10 minutes once a week", ok: false, harm: 15, why: "Far below the recommended intensity." },
          { t: "None until 3 months", ok: false, harm: 20, pit: "bed", why: "Most gains are in the first weeks." },
          { t: "30 hours a day", ok: false, harm: 10, why: "Impossible; tenfold the target." }
        ] },
      { type: "choose", tag: "Home", q: "Before going home tomorrow?", sec: "populations",
        teach: "Much rehabilitation happens at home with family as carers — teach positioning, ROM exercises and safe transfers before discharge. Stairs: good leg leads up, bad leg leads down. OT: home safety, grab bars.",
        options: [
          { t: "Teach the family positioning, range-of-motion exercises and safe transfers; arrange follow-up", ok: true, why: "The Bhutan note puts family teaching before discharge.", ref: "Stroke rehab chapter (Bhutan note)" },
          { t: "Stairs: weak leg leads up", ok: false, harm: 15, why: "Good leg leads up, bad leg leads down." },
          { t: "Lift her by the weak arm", ok: false, harm: 20, pit: "shoulder", why: "Pulling the weak arm injures the shoulder." },
          { t: "No teaching needed", ok: false, harm: 15, why: "Carers need skills for home rehab." }
        ] }
    ],
    debrief: `<ul><li>Start rehab once stable; <b>sit up within ~48 h</b>; pressure prevention from day 1.</li>
      <li>Pillows under the flaccid arm, foot splint 90°, passive ROM 3–4×/day.</li>
      <li>Swallow and communication screen within 72 h; SLT.</li>
      <li>≥ 3 h/day, 5 days/week; teach family transfers; stairs: good leg up, bad leg down.</li></ul>`
  });

  /* ===================== 2. SCI rehab — dysreflexia ===================== */
  add({
    id: "sci-t4-headache-bp-kinked-catheter", chapter: "sci-rehab", chapterTitle: "Rehabilitation After Spinal Cord Injury",
    title: "Pounding headache in a paraplegic", teaser: "A 30-year-old man with complete T4 paraplegia from a fall off a roof 3 months ago suddenly has a pounding headache, flushing above the chest and a BP of 210/120 with HR 52. He is lying flat. His catheter bag has been empty for 6 hours.", specialty: "Rehabilitation / Emergency", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Find the Trigger", diagnosis: "Autonomic dysreflexia from a blocked catheter",
    patient: "Man, 30", setting: "Rehabilitation ward, JDWNRH",
    vitals: { BP: "210/120", HR: "52", Headache: "pounding", "Urine output": "nil 6 h" }, start: 55, target: 15,
    decay: { grace: 15, every: 5, drop: 3, why: "Uncontrolled dysreflexia can cause stroke or seizures." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "First aid", stages: [5, 6] },
      { t: "Prevent complications", stages: [7] }
    ],
    pitfalls: [
      { id: "flat", t: "Leaving him flat; not finding the trigger." },
      { id: "migraine", t: "Treating it as migraine." }
    ],
    intro: "<p>T4 paraplegia, <b>sudden pounding headache, BP 210/120, flushing</b>, catheter bag empty.</p>",
    stages: [
      { type: "history", q: "Ask (quickly).", hint: "Each step takes about 1 minute.", items: [
        { t: "Headache onset, bladder, bowel, skin, previous episodes", a: "<b>Sudden headache 15 minutes ago; catheter not draining for 6 h; bowels last opened 3 days ago; no known pressure sore; one similar episode before.</b>", k: "key", min: 1, why: "Look for triggers: full bladder, bowel, skin.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP, HR, skin above and below lesion, bladder, catheter, rectum, skin pressure", a: "<b>Flushed and sweaty above the chest, pale below; palpable bladder; catheter tubing kinked under his leg; tight trouser band.</b>", k: "key", min: 1, why: "Flushing above the lesion; bladder, catheter, rectum and skin are the usual triggers.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Repeat BP every few minutes; urine dipstick after drainage", tier: 1, tat: 10, a: "<b>After unkinking: 900 mL drained; BP 150/90 at 5 min, 130/80 at 10 min. Dipstick nitrites negative.</b>", k: "key", why: "BP falls as the trigger is removed.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Autonomic dysreflexia (injury at/above ~T6): pounding headache, very high BP — find the trigger (full bladder, bowel, skin). Sudden severe headache, flushing above lesion, high BP.",
        options: [
          { t: "Autonomic dysreflexia — find the trigger", ok: true, why: "Lesion above T6 with headache and very high BP.", ref: "SCI rehab chapter [1] (T6 level flagged NOT IN SOURCE)" },
          { t: "Migraine", ok: false, harm: 25, pit: "migraine", why: "Very high BP and flushing above the lesion aren't migraine." },
          { t: "Essential hypertension", ok: false, harm: 20, why: "Sudden onset with a trigger." },
          { t: "Anxiety", ok: false, harm: 20, why: "This is a dangerous reflex, not anxiety." }
        ] },
      { type: "choose", tag: "First aid", multi: true, q: "First aid — select all.", sec: "manage",
        teach: "Sit upright, loosen tight clothing, check/empty bladder (catheter kinked?), check rectum for faeces, look for skin pressure; if BP stays very high, rapid-acting antihypertensive and senior help. (Chapter labels this NOT IN SOURCE READ.)",
        options: [
          { t: "Sit him upright and loosen tight clothing", ok: true, why: "Listed first aid; sitting lowers the BP.", ref: "SCI rehab chapter (first aid NOT IN SOURCE READ)" },
          { t: "Unkink the catheter and empty the bladder", ok: true, why: "The bladder is the commonest trigger.", ref: "SCI rehab chapter" },
          { t: "Then check the rectum and skin; antihypertensive and senior help if BP stays high", ok: true, why: "These are the listed next first-aid steps.", ref: "SCI rehab chapter" },
          { t: "Lie him flat and raise his legs", ok: false, harm: 30, pit: "flat", why: "Lying flat keeps the BP high." }
        ] },
      { type: "choose", tag: "Why", q: "Why is HR 52?", sec: "patho",
        teach: "Loss of autonomic control below the lesion → BP instability, dysreflexia.",
        options: [
          { t: "A reflex slowing of the heart in response to the very high BP", ok: true, why: "STANDARD (not in chapter): baroreflex bradycardia; chapter notes loss of autonomic control." },
          { t: "Heart block needing a pacemaker", ok: false, harm: 15, why: "It resolves when the trigger is removed." },
          { t: "Beta-blocker overdose", ok: false, harm: 10, why: "He takes no beta-blocker." },
          { t: "Hypothermia", ok: false, harm: 10, why: "No evidence of low temperature." }
        ] },
      { type: "choose", tag: "Bladder", q: "Long-term bladder plan?", sec: "manage",
        teach: "Bladder programme with intermittent catheterisation; bowel regimen with timed stimulation using laxatives. Clean intermittent catheterisation teaching.",
        options: [
          { t: "Bladder programme with intermittent catheterisation; timed bowel programme", ok: true, why: "The chapter's bladder and bowel plan.", ref: "SCI rehab chapter [1]" },
          { t: "No bladder plan — just wait to leak", ok: false, harm: 20, why: "Retention triggers dysreflexia and infection." },
          { t: "Restrict fluids severely", ok: false, harm: 15, why: "Not listed; risks infection." },
          { t: "Laxatives only when he feels the urge", ok: false, harm: 15, why: "He has no sensation; timed programme needed." }
        ] },
      { type: "choose", tag: "Prevent", q: "Daily prevention?", sec: "populations",
        teach: "Turn every 2 h; pressure-relieving mattress/cushion; skin checks; chest physio; DVT prevention; passive stretching; orthostatic hypotension: tilt-table, stockings, binder.",
        options: [
          { t: "Turn every 2 hours, skin checks, chest physio, DVT prevention, passive stretching", ok: true, why: "These are the chapter's daily prevention measures.", ref: "SCI rehab chapter [1][2]" },
          { t: "Turn once a day", ok: false, harm: 20, why: "Every 2 hours prevents pressure ulcers." },
          { t: "No chest physio below T1", ok: false, harm: 15, why: "Down to T4 he is still at respiratory risk." },
          { t: "Leave him in the wheelchair all day", ok: false, harm: 15, why: "Pressure relief is needed." }
        ] }
    ],
    debrief: `<ul><li>Lesion at/above ~T6 + <b>pounding headache, very high BP, flushing above lesion = autonomic dysreflexia</b>.</li>
      <li><b>Sit up, loosen clothing, check catheter/bladder</b>, then rectum and skin; antihypertensive if BP stays high.</li>
      <li>Bladder programme with intermittent catheterisation; timed bowel programme.</li>
      <li>Turn 2-hourly, skin checks, chest physio, DVT prevention.</li></ul>`
  });

  /* ===================== 3. Cardiac rehab ===================== */
  add({
    id: "cardrehab-58-post-pci-rest-3-months", chapter: "cardiac-rehab", chapterTitle: "Cardiac Rehabilitation",
    title: "'Rest completely for 3 months'", teaser: "A 58-year-old man is day 4 after an uncomplicated MI treated with PCI. He walks the ward without symptoms. His family has been told he must rest completely for 3 months, avoid stairs and never have sex again.", specialty: "Cardiology", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Don't Over-Restrict", diagnosis: "Cardiac rehabilitation after uncomplicated MI",
    patient: "Man, 58", setting: "Cardiology ward, JDWNRH",
    vitals: { HR: "68", BP: "122/76", Angina: "none", EF: "50%" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Over-restriction causes deconditioning, low mood and poor return to work." },
    objectives: [
      { t: "Assess and test", stages: [3, 4] },
      { t: "Home programme", stages: [5, 6] },
      { t: "Daily life", stages: [7] }
    ],
    pitfalls: [
      { id: "restrict", t: "This is unnecessary restriction." },
      { id: "hr", t: "Heart-rate limit error." }
    ],
    intro: "<p>Day 4 after uncomplicated PCI-treated MI, symptom-free — but told to <b>rest completely</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Prior function, symptoms on the ward, job, smoking, worries", a: "<b>Independent, walked daily before; no chest pain or breathlessness walking the ward; works as a shopkeeper; smoked 15/day; fears sex and stairs.</b>", k: "key", min: 1, why: "Independent walkers before the event are the best candidates.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "HR, BP, heart failure signs, rhythm", a: "<b>HR 68 regular, BP 122/76; no heart failure; on beta-blocker.</b>", k: "key", min: 1, why: "Check stability: no angina, arrhythmia or heart failure.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pre-discharge 5-MET exercise test for 6 minutes with ECG", tier: 2, tat: 60, a: "<b>Tolerated 5 METs for 6 minutes; no ST change, symptoms or arrhythmia.</b>", k: "key", why: "Uncomplicated MI: 4–5-MET test before discharge.", sec: "invest" }
      ] },
      { type: "choose", tag: "Rest?", q: "Complete rest for 3 months?", sec: "glance",
        teach: "Cardiac rehab: graded exercise, education and support; light activity once stable. Avoid unnecessary restriction; most daily life ≤ 6 METs.",
        options: [
          { t: "No — start a graded walking programme; avoid unnecessary restriction", ok: true, why: "The chapter warns against over-restriction.", ref: "Cardiac rehab chapter [1]" },
          { t: "Yes — bed rest protects the heart", ok: false, harm: 20, pit: "restrict", why: "Rest causes deconditioning." },
          { t: "Only after 6 months", ok: false, harm: 20, pit: "restrict", why: "Light activity starts once stable." },
          { t: "Jogging from tomorrow", ok: false, harm: 15, why: "Progress gradually from low intensity." }
        ] },
      { type: "choose", tag: "HR limit", q: "Home heart-rate limit (age 58)?", sec: "manage",
        teach: "HR < 60% of age maximum in hospital, < 70% at home. STANDARD (not in chapter): age-predicted maximum ≈ 220 − age = 162; 70% ≈ 113. Beta-blockers blunt HR — use symptoms/effort too.",
        options: [
          { t: "Below 70% of age maximum ≈ 113/min (220 − 58 = 162; × 0.7) — and use symptoms on a beta-blocker", ok: true, why: "The chapter's 70% home limit; the formula is STANDARD (not in chapter).", ref: "Cardiac rehab chapter [1]" },
          { t: "Below 60% ≈ 97/min at home", ok: false, harm: 10, pit: "hr", why: "60% is the in-hospital limit." },
          { t: "Up to 162/min", ok: false, harm: 20, pit: "hr", why: "That is 100% of his age maximum." },
          { t: "No limit", ok: false, harm: 15, pit: "hr", why: "A heart-rate ceiling guides early rehab." }
        ] },
      { type: "choose", tag: "Programme", multi: true, q: "Home programme — select all.", sec: "manage",
        teach: "Written home programme; HR < 70%; low-intensity activities with rests after tolerating 5 METs for 6 min. Explain clearly what can and cannot be done; psychological support. Stop if chest pain, breathlessness, light-headedness.",
        options: [
          { t: "Written daily walking programme with HR limit", ok: true, why: "The chapter asks for a written home programme.", ref: "Cardiac rehab chapter [1]" },
          { t: "Stop and reassess if chest pain, breathlessness or light-headedness", ok: true, why: "These are the chapter's listed stop rules.", ref: "Cardiac rehab chapter [1]" },
          { t: "Stop smoking; control BP, lipids, diabetes; continue secondary-prevention drugs", ok: true, why: "Secondary prevention continues alongside rehab.", ref: "Cardiac rehab chapter" },
          { t: "Avoid all housework forever", ok: false, harm: 15, pit: "restrict", why: "Light–moderate housework is 2–4 METs." }
        ] },
      { type: "choose", tag: "Stop", q: "During a walk he becomes breathless out of proportion.", sec: "ddx",
        teach: "Chest pain → ischaemia; breathlessness out of proportion → heart failure; light-headedness/palpitations → arrhythmia or hypotension. Stop and reassess.",
        options: [
          { t: "Stop and reassess for heart failure", ok: true, why: "Disproportionate breathlessness suggests heart failure.", ref: "Cardiac rehab chapter [1]" },
          { t: "Push through it", ok: false, harm: 25, why: "Symptoms mean stop and reassess." },
          { t: "Double the walking distance", ok: false, harm: 20, why: "Symptoms require reassessment." },
          { t: "Ignore — normal after MI", ok: false, harm: 20, why: "Disproportionate breathlessness isn't normal." }
        ] },
      { type: "choose", tag: "Sex", q: "When can he resume sex?", sec: "populations",
        teach: "Most daily life ≤ 6 METs; sex ≈ 5–6 METs. He tolerated 5 METs for 6 minutes. Sexual activity can resume — stop and rest if needed. Nitrates and PDE5 inhibitors must never be combined.",
        options: [
          { t: "Sex (~5–6 METs) can resume — he tolerated 5 METs; stop and rest if symptoms; never combine nitrates with PDE5 inhibitors", ok: true, why: "The chapter allows sex and cross-links the nitrate warning.", ref: "Cardiac rehab chapter [1]" },
          { t: "Never again", ok: false, harm: 20, pit: "restrict", why: "This is unnecessary restriction." },
          { t: "Only after a year", ok: false, harm: 15, pit: "restrict", why: "No such rule in the chapter." },
          { t: "Use sildenafil with his GTN", ok: false, harm: 30, why: "PDE5 inhibitors with nitrates are contraindicated." }
        ] }
    ],
    debrief: `<ul><li>Uncomplicated MI: 2-MET test once stable, <b>4–5-MET test before discharge</b>.</li>
      <li>HR &lt; 60% max in hospital, <b>&lt; 70% at home</b> (220 − age is STANDARD); beta-blockers blunt HR.</li>
      <li>Stop if chest pain, disproportionate breathlessness, light-headedness.</li>
      <li><b>Don't over-restrict</b>: daily life ≤ 6 METs; sex ≈ 5–6 METs.</li></ul>`
  });

  /* ===================== 4. Hemiplegic shoulder pain ===================== */
  add({
    id: "hsp-family-pulls-arm-subluxed-shoulder", chapter: "hemiplegic-shoulder-pain", chapterTitle: "Painful shoulder after stroke",
    title: "The shoulder hurts every time they lift her", teaser: "A 70-year-old woman 6 weeks after a stroke has severe pain in her weak right shoulder. Her family lifts her from bed by pulling under her weak arm. There is a gap under the shoulder tip. A relative has rigged an overhead pulley for 'exercise'.", specialty: "Rehabilitation", hue: 170, level: 3, diff: 5, band: 6,
    badge: "Never Pull the Arm", diagnosis: "Hemiplegic shoulder pain with subluxation",
    patient: "Woman, 70", setting: "Physiotherapy OPD, district hospital",
    vitals: { Subluxation: "1 finger-breadth", Tone: "flaccid", Hand: "not swollen", Pain: "8/10" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued traction worsens pain and blocks rehab." },
    objectives: [
      { t: "Cause", stages: [3, 4] },
      { t: "Protect and treat", stages: [5, 6] },
      { t: "Other causes", stages: [7] }
    ],
    pitfalls: [
      { id: "pull", t: "Pulling the weak arm or using pulleys." },
      { id: "miss", t: "Missing CRPS or fracture." }
    ],
    intro: "<p>A painful flaccid shoulder with a <b>gap under the acromion</b>; family lifts by the weak arm.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, handling, falls, hand swelling, burning pain", a: "<b>Pain began 2 weeks after stroke; family lifts her by the arm; no fall; no hand swelling; no burning pain.</b>", k: "key", min: 1, why: "Handling trauma; exclude fall (fracture), CRPS and central pain.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, range, subluxation, tone, hand swelling", a: "<b>Gap under the acromion; flaccid arm; painful passive range; hand not swollen or hot.</b>", k: "key", min: 1, why: "Assess pain, range, subluxation, tone, hand swelling.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Shoulder X-ray if fall or doubt", tier: 2, tat: 60, a: "<b>Inferior subluxation; no fracture.</b>", k: "key", why: "Exclude fracture after any fall.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Cause", q: "Main cause?", sec: "glance",
        teach: "Subluxation: gap under acromion. Weak muscles let the humeral head sublux; trauma from handling. Spasticity: stiff, internally rotated. CRPS: swollen, hot hand.",
        options: [
          { t: "Subluxation from weak muscles and pulling on the arm", ok: true, why: "A gap under the acromion with handling trauma.", ref: "Shoulder pain chapter (expert opinion)" },
          { t: "Spasticity", ok: false, harm: 10, why: "The arm is flaccid, not stiff." },
          { t: "CRPS", ok: false, harm: 10, why: "The hand isn't swollen or hot." },
          { t: "Referred cardiac pain", ok: false, harm: 10, why: "Not exertional; local findings explain it." }
        ] },
      { type: "choose", tag: "Handling", q: "Tell the family…", sec: "manage",
        teach: "Never pull the arm. Teach families not to lift by the weak arm. Positioning, handling training. Support on a pillow/tray. Pulleys: no.",
        options: [
          { t: "Never lift or pull by the weak arm; learn safe transfers", ok: true, why: "The chapter's first rule.", ref: "Shoulder pain chapter (UK pathway; Bhutan note)" },
          { t: "Keep pulling — it strengthens the shoulder", ok: false, harm: 25, pit: "pull", why: "Pulling causes the injury." },
          { t: "Use the overhead pulley daily", ok: false, harm: 25, pit: "pull", why: "Overhead pulleys are discouraged." },
          { t: "Let the arm hang to stretch it", ok: false, harm: 20, pit: "pull", why: "Unsupported, the joint subluxes further." }
        ] },
      { type: "choose", tag: "Protect", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Flaccid: protect — support on pillow/tray; slings for flaccid stage, discouraged after. Paracetamol, ibuprofen. Botulinum toxin for spasticity-related pain. Steroid injection/nerve block specialist.",
        options: [
          { t: "Support the arm on a pillow or lap tray", ok: true, why: "Support protects the flaccid shoulder.", ref: "Shoulder pain chapter" },
          { t: "Paracetamol or ibuprofen for pain", ok: true, why: "Simple analgesics are listed.", ref: "Shoulder pain chapter (expert opinion)" },
          { t: "Remove the overhead pulley", ok: true, why: "The chapter says no pulleys.", ref: "Shoulder pain chapter" },
          { t: "Botulinum toxin now for flaccid shoulder", ok: false, harm: 15, why: "Toxin is for spasticity-related pain." }
        ] },
      { type: "choose", tag: "Later", q: "Months later the arm is stiff and internally rotated, painful.", sec: "drugs",
        teach: "Spastic: stretch, botulinum toxin (Canadian best practice). Discourage slings after the flaccid stage. Botulinum toxin limited in Bhutan.",
        options: [
          { t: "Stretching and botulinum toxin for spasticity-related pain (limited availability)", ok: true, why: "The chapter's spastic-stage treatment.", ref: "Shoulder pain chapter (Canadian)" },
          { t: "Sling all day", ok: false, harm: 15, why: "Slings are discouraged after the flaccid stage." },
          { t: "Pulleys", ok: false, harm: 20, pit: "pull", why: "Pulleys remain discouraged." },
          { t: "Nothing helps", ok: false, harm: 10, why: "Stretching and toxin do help." }
        ] },
      { type: "choose", tag: "CRPS", scene: "<p>Another patient's <b>hand is swollen, hot and painful</b> with shoulder pain.</p>", q: "Think of?", sec: "populations",
        teach: "CRPS: swollen, hot hand. Prednisolone short course (expert). Amitriptyline for neuropathic pain. Central post-stroke pain: burning, sensory loss. Fracture: fall.",
        options: [
          { t: "Complex regional pain syndrome — short prednisolone course (specialist)", ok: true, why: "Swollen hot hand suggests CRPS.", ref: "Shoulder pain chapter (expert opinion)" },
          { t: "Simple subluxation", ok: false, harm: 10, pit: "miss", why: "A hot swollen hand suggests CRPS." },
          { t: "Gout only", ok: false, harm: 10, pit: "miss", why: "The shoulder–hand pattern suggests CRPS." },
          { t: "Ignore", ok: false, harm: 15, pit: "miss", why: "CRPS needs recognition and treatment." }
        ] }
    ],
    debrief: `<ul><li><b>Never pull the weak arm</b>; no overhead pulleys; teach families safe transfers.</li>
      <li>Flaccid stage: protect and support (pillow/tray); paracetamol/ibuprofen.</li>
      <li>Spastic stage: stretch, botulinum toxin; slings discouraged after flaccid stage.</li>
      <li>Swollen hot hand = CRPS (short prednisolone); fall → X-ray.</li></ul>`
  });

  /* ===================== 5. Post-stroke depression ===================== */
  add({
    id: "psd-66-refuses-rehab-aphasia-fluoxetine", chapter: "post-stroke-depression", chapterTitle: "Depression after stroke",
    title: "He's stopped trying in therapy", teaser: "A 66-year-old man 2 months after stroke has stopped engaging with physiotherapy, sleeps poorly, eats little and cries. He has mild aphasia. A visiting doctor wants every stroke patient on fluoxetine 'to boost recovery'.", specialty: "Rehabilitation / Psychiatry", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Treat the Depressed", diagnosis: "Post-stroke depression (moderate)",
    patient: "Man, 66", setting: "Rehabilitation OPD, JDWNRH",
    vitals: { "PHQ-9": "16", Sodium: "136", TSH: "normal", Antiplatelet: "aspirin" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated depression stalls rehab and raises self-harm risk." },
    objectives: [
      { t: "Screen and differentiate", stages: [3, 4] },
      { t: "Treat safely", stages: [5, 6] },
      { t: "No routine fluoxetine", stages: [7] }
    ],
    pitfalls: [
      { id: "routine", t: "Routine fluoxetine for everyone." },
      { id: "selfharm", t: "Not asking about self-harm." }
    ],
    intro: "<p>Two months after stroke: <b>disengaged, tearful, poor sleep and appetite</b>; mild aphasia.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mood, interest, sleep, appetite, crying pattern, self-harm thoughts", a: "<b>Low mood most days, lost interest, early waking, poor appetite; crying with sadness, not sudden; thinks he is a burden; passive thoughts of death, no plan.</b>", k: "key", min: 1, why: "Ask about self-harm; distinguish sadness from emotionalism.", sec: "presentation" }
      ] },
      { type: "exam", q: "Assess.", hint: "Each step takes about 1 minute.", items: [
        { t: "PHQ-9 (or observer scale if aphasia), alertness, fluctuation", a: "<b>Able to complete PHQ-9 with help: 16; alert, no fluctuation.</b>", k: "key", min: 1, why: "PHQ-9 or observer-rated scales for aphasia; exclude delirium.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "TSH, sodium, B12 if indicated", tier: 2, tat: 120, a: "<b>TSH normal, sodium 136, B12 normal.</b>", k: "key", why: "Exclude hypothyroidism and check sodium before an SSRI.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Depression, apathy, emotionalism or delirium?", sec: "ddx",
        teach: "About 1 in 3 develop depression in the first year. Apathy: no sadness. Emotionalism: sudden crying/laughing. Hypoactive delirium: fluctuating. Hypothyroidism: TSH.",
        options: [
          { t: "Post-stroke depression (moderate, PHQ-9 16)", ok: true, why: "Sadness, anhedonia, sleep and appetite change.", ref: "Post-stroke depression chapter" },
          { t: "Apathy", ok: false, harm: 10, why: "He reports sadness; apathy has none." },
          { t: "Emotionalism", ok: false, harm: 10, why: "Crying is with sadness, not sudden." },
          { t: "Hypoactive delirium", ok: false, harm: 10, why: "He is alert without fluctuation." }
        ] },
      { type: "choose", tag: "Risk", q: "Passive thoughts of death — next?", sec: "manage",
        teach: "Ask about self-harm. Family carers also need support.",
        options: [
          { t: "Assess suicide risk fully, involve family, safety plan", ok: true, why: "The chapter lists asking about self-harm.", ref: "Post-stroke depression chapter" },
          { t: "Ignore — common after stroke", ok: false, harm: 25, pit: "selfharm", why: "Thoughts of death need assessment." },
          { t: "Don't ask in case it gives him ideas", ok: false, harm: 20, pit: "selfharm", why: "Asking is safe and necessary." },
          { t: "Discharge from rehab", ok: false, harm: 20, why: "He needs more support, not less." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "drugs",
        teach: "Psychological support, activity, rehab. Fluoxetine for moderate–severe depression (NEML). Check sodium; bleeding risk with antithrombotics. Amitriptyline: avoid in older (falls, anticholinergic).",
        options: [
          { t: "Psychological support, activity and continued rehab", ok: true, why: "These are the listed core treatments.", ref: "Post-stroke depression chapter" },
          { t: "Fluoxetine for moderate depression", ok: true, why: "Fluoxetine is listed for moderate–severe depression.", ref: "Post-stroke depression chapter (expert opinion)" },
          { t: "Monitor sodium and bleeding risk with aspirin", ok: true, why: "Listed SSRI safety checks.", ref: "Post-stroke depression chapter" },
          { t: "Amitriptyline as first choice in a 66-year-old", ok: false, harm: 15, why: "Avoid in older people — falls, anticholinergic effects." }
        ] },
      { type: "choose", tag: "Routine", q: "Should every stroke patient get fluoxetine?", sec: "patho",
        teach: "Routine fluoxetine does not improve recovery and increases falls and fractures (FOCUS, AFFINITY); treat diagnosed depression.",
        options: [
          { t: "No — routine fluoxetine doesn't improve recovery and increases falls and fractures", ok: true, why: "FOCUS and AFFINITY showed harm without benefit.", ref: "Post-stroke depression chapter (FOCUS; AFFINITY)" },
          { t: "Yes — it boosts motor recovery", ok: false, harm: 25, pit: "routine", why: "Large trials disproved this." },
          { t: "Yes — prevents depression in all", ok: false, harm: 20, pit: "routine", why: "Treat diagnosed depression only." },
          { t: "Only in men", ok: false, harm: 10, pit: "routine", why: "The patient's sex isn't the criterion." }
        ] },
      { type: "choose", tag: "Aphasia", scene: "<p>Another patient has <b>severe aphasia</b> and seems withdrawn.</p>", q: "How to screen?", sec: "populations",
        teach: "Use observer and picture scales for aphasia. Screen all.",
        options: [
          { t: "Observer-rated or picture scales", ok: true, why: "The chapter's method for aphasia.", ref: "Post-stroke depression chapter (expert opinion)" },
          { t: "Skip screening — he can't talk", ok: false, harm: 20, why: "Screen all, using observer tools." },
          { t: "Written PHQ-9 alone", ok: false, harm: 10, why: "Severe aphasia limits self-report." },
          { t: "Assume he's fine", ok: false, harm: 20, why: "Depression is common (1 in 3)." }
        ] }
    ],
    debrief: `<ul><li>1 in 3 get depression in the first year — <b>screen all</b> (observer scales for aphasia).</li>
      <li>Distinguish apathy, emotionalism, delirium; check TSH, sodium.</li>
      <li>Ask about self-harm; psychological support, activity; fluoxetine for moderate–severe.</li>
      <li><b>No routine fluoxetine</b> (FOCUS, AFFINITY: more falls and fractures).</li></ul>`
  });
})();
