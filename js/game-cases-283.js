/* Clinical Quest cases, set 283 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — work, limbs, senses and skin.
   Ten days after a below-knee amputation with a pillow under the knee (contracture, shrinker, socket pain first), a
   stone-crusher with upper-zone nodules (silicosis vs TB; hierarchy of controls), a teenager's armpit odour (and a
   man convinced he smells when he doesn't), a TB patient on ethambutol whose colours are washed out in one eye, and a
   diabetic farmer cutting his own corn. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Amputation ===================== */
  add({
    id: "bka-60-diabetic-pillow-shrinker-socket", chapter: "amputation-prosthetics", chapterTitle: "Amputation Rehabilitation and Prosthetics",
    title: "Ten days after a below-knee amputation", teaser: "A 60-year-old man with diabetes is 10 days after a below-knee amputation for a gangrenous foot. He lies with a pillow under his knee. He asks when he will walk. Months later, with his prosthesis, he has stump pain that is worst while wearing it.", specialty: "Rehabilitation / Surgery", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Straight Knee", diagnosis: "Below-knee amputation rehabilitation (later: socket-fit pain)",
    patient: "Man, 60", setting: "Surgical ward, JDWNRH",
    vitals: { Knee: "lacks 10° extension", Wound: "healing", "Other foot": "weak pulses", Glucose: "11 mmol/L" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A flexion contracture can prevent prosthetic walking." },
    objectives: [
      { t: "Early rehab", stages: [3, 4] },
      { t: "Prosthesis and care", stages: [5, 6] },
      { t: "Stump pain", stages: [7] }
    ],
    pitfalls: [
      { id: "contract", t: "Allowing flexion contracture." },
      { id: "pain", t: "Wrong cause of stump pain." }
    ],
    intro: "<p>Ten days post-BKA, <b>pillow under the knee</b>, knee lacking extension; other foot ischaemic.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, mood, home, goals, other leg, glucose control", a: "<b>Wound pain controlled; low mood; lives with family in a two-storey house; wants to walk to the temple; other foot cold at night; poor glucose control.</b>", k: "key", min: 1, why: "Level, other leg (diabetes, PAD), fitness, cognition, home and family, mood.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hip/knee range, wound, other leg", a: "<b>Knee lacks 10° of extension; hip flexion contracture beginning; wound healing; other foot weak pulses, no ulcer.</b>", k: "key", min: 1, why: "Look for hip/knee flexion contracture; check the other leg.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HbA1c; vascular assessment of the other leg", tier: 2, tat: 240, a: "<b>HbA1c 9.4%; peripheral arterial disease on the other side.</b>", k: "key", why: "Glucose, HbA1c and vascular assessment of the other leg.", sec: "invest" }
      ] },
      { type: "choose", tag: "Contracture", multi: true, q: "Now — select all.", sec: "manage",
        teach: "Prevent hip/knee flexion contracture (extension braces, no pillow under the knee); hip/knee stretching; strengthen all limbs; stand and balance in parallel bars early; elastic shrinker or bandage 24 h/day.",
        options: [
          { t: "Remove the pillow; knee extension brace; hip and knee stretching", ok: true, why: "Prevents flexion contracture.", ref: "Amputation chapter [1]" },
          { t: "Elastic shrinker or bandage 24 hours a day", ok: true, why: "Reduces oedema and shapes the limb.", ref: "Amputation chapter [1]" },
          { t: "Strengthening and standing balance in parallel bars", ok: true, why: "Rehab starts early once he is stable.", ref: "Amputation chapter [1]" },
          { t: "Keep the pillow for comfort", ok: false, harm: 25, pit: "contract", why: "A pillow under the knee causes contracture." }
        ] },
      { type: "choose", tag: "Energy", q: "Why does walking with a prosthesis tire him?", sec: "patho",
        teach: "Walking costs much more energy — 10–40% more after below-knee and 60–100% more after above-knee amputation. Residual limb oedema then shrinkage → socket fit changes daily.",
        options: [
          { t: "Prosthetic walking costs more energy — about 10–40% more after below-knee amputation", ok: true, why: "The chapter's energy figures.", ref: "Amputation chapter [1]" },
          { t: "No extra energy is needed", ok: false, harm: 10, why: "It costs considerably more." },
          { t: "It costs 500% more", ok: false, harm: 10, why: "Not the chapter's figure." },
          { t: "Only his diabetes", ok: false, harm: 10, why: "The prosthesis raises energy cost." }
        ] },
      { type: "choose", tag: "Prosthesis", q: "When is the prosthesis fitted?", sec: "glance",
        teach: "Early temporary prosthesis with adjustable socket: activity, faster shrinkage, fewer contractures, less phantom pain; permanent after shrinkage stops (a few weeks); BKA: patellar tendon-bearing socket, SACH foot.",
        options: [
          { t: "Early temporary prosthesis; permanent once shrinkage stops", ok: true, why: "The chapter's prosthetic timeline.", ref: "Amputation chapter [1]" },
          { t: "Permanent prosthesis on day 10", ok: false, harm: 15, why: "Limb volume is still changing at day 10." },
          { t: "Wait a year", ok: false, harm: 15, pit: "contract", why: "Early temporary fitting has benefits." },
          { t: "Never — wheelchair only", ok: false, harm: 15, why: "He's a candidate for walking." }
        ] },
      { type: "choose", tag: "Stump care", multi: true, q: "Daily residual-limb care — select all.", sec: "populations",
        teach: "Remove prosthesis at night; inspect (mirror), wash mild soap and warm water, dry thoroughly; change sock daily; broken skin: no prosthesis until healed; glucose control; train family.",
        options: [
          { t: "Remove at night; inspect with a mirror; wash and dry thoroughly", ok: true, why: "This is listed daily residual-limb care.", ref: "Amputation chapter [1]" },
          { t: "Change the sock daily; keep the prosthesis dry", ok: true, why: "This is listed daily residual-limb care.", ref: "Amputation chapter [1]" },
          { t: "No prosthesis on broken skin until healed", ok: true, why: "This protects the broken skin.", ref: "Amputation chapter [1]" },
          { t: "Sleep in the prosthesis", ok: false, harm: 15, why: "The prosthesis comes off at night." }
        ] },
      { type: "choose", tag: "Stump pain", q: "Pain worst while wearing the prosthesis — first check?", sec: "ddx",
        teach: "Pain: check socket fit first (commonest) — adjust socks/liner, prosthetist; then neuroma (tender lump), spur (X-ray), phantom pain (gabapentin).",
        options: [
          { t: "Socket fit — adjust socks/liner with the prosthetist", ok: true, why: "Poor socket fit is the commonest cause.", ref: "Amputation chapter [1]" },
          { t: "Gabapentin for phantom pain", ok: false, harm: 15, pit: "pain", why: "Phantom pain is felt in the missing part." },
          { t: "Surgery for a neuroma", ok: false, harm: 15, pit: "pain", why: "Check the socket fit first." },
          { t: "Opioids", ok: false, harm: 20, pit: "pain", why: "Fix the socket fit first." }
        ] }
    ],
    debrief: `<ul><li>Day one: <b>no pillow under the knee</b>, extension braces, stretching — prevent flexion contracture.</li>
      <li>Shrinker 24 h/day; early temporary prosthesis; permanent once shrinkage stops.</li>
      <li>BKA walking costs 10–40% more energy; daily stump inspection, washing, sock change.</li>
      <li>Stump pain: <b>socket fit first</b>, then neuroma, spur, phantom (gabapentin).</li></ul>`
  });

  /* ===================== 2. Occupational health ===================== */
  add({
    id: "occhealth-stonecrusher-nodules-silica-tb", chapter: "occupational-health", chapterTitle: "Occupational Health — Work-Related Disease",
    title: "Fifteen years at a stone crusher", teaser: "A 42-year-old has worked 15 years at a stone-crushing unit without a mask. He has cough, breathlessness and weight loss. His chest X-ray shows upper-zone nodules. Two co-workers have similar coughs.", specialty: "Medicine / Occupational health", hue: 60, level: 3, diff: 5, band: 6,
    badge: "Silica and TB", diagnosis: "Silicosis with possible tuberculosis",
    patient: "Man, 42", setting: "Chest clinic, regional referral hospital",
    vitals: { SpO2: "93%", Weight: "lost 5 kg", CXR: "upper-zone nodules", Smoking: "10/day" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed TB spreads; continued exposure progresses fibrosis." },
    objectives: [
      { t: "History and diagnosis", stages: [3, 4] },
      { t: "Patient care", stages: [5, 6] },
      { t: "Workplace", stages: [7] }
    ],
    pitfalls: [
      { id: "tb", t: "Missing TB." },
      { id: "ppe", t: "Wrong order of controls." }
    ],
    intro: "<p>15 years of <b>stone crushing without a mask</b>; cough, weight loss, <b>upper-zone nodules</b>.</p>",
    stages: [
      { type: "history", q: "Occupational history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Job tasks, exposures, duration, protection, days off, co-workers", a: "<b>Crushes and loads stone; dry dust daily for 15 years; no mask; not better on days off; two co-workers cough; smokes 10/day.</b>", k: "key", min: 1, why: "Job, tasks, exposures, protection; better on days off? Co-workers similar?", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest, weight, nodes", a: "<b>Thin; fine crackles upper zones; no clubbing.</b>", k: "key", min: 1, why: "Weight loss suggests TB or cancer.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sputum for TB (GeneXpert); spirometry", tier: 2, tat: 240, a: "<b>GeneXpert MTB detected; spirometry mixed pattern.</b>", k: "key", why: "Silicosis vs TB (often both).", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Crystalline silica (quarry, stone, tunnel) → silicosis, TB, lung cancer, COPD. Upper-zone nodules + cough: silicosis vs TB (often both).",
        options: [
          { t: "Silicosis complicated by tuberculosis", ok: true, why: "Silica exposure, upper-zone nodules and TB detected.", ref: "Occupational health chapter [3]" },
          { t: "Asthma", ok: false, harm: 15, why: "Nodules and TB, not asthma." },
          { t: "Silicosis only — ignore the sputum", ok: false, harm: 25, pit: "tb", why: "TB is detected and must be treated." },
          { t: "Asbestosis", ok: false, harm: 10, why: "Asbestos causes plaques and lower-zone fibrosis; his exposure is silica." }
        ] },
      { type: "choose", tag: "Mechanism", q: "How does silica cause disease?", sec: "patho",
        teach: "Respirable crystalline silica inhaled → macrophage injury → fibrotic nodules (upper zones); chronic decades after exposure; accelerated 5–10 years of high exposure; acute weeks of very high exposure.",
        options: [
          { t: "Inhaled silica injures macrophages, forming fibrotic upper-zone nodules", ok: true, why: "This is the mechanism the chapter gives.", ref: "Occupational health chapter [3]" },
          { t: "Allergy to stone", ok: false, harm: 10, why: "Macrophage injury and fibrosis." },
          { t: "Infection from stone", ok: false, harm: 10, why: "Silica itself causes fibrosis." },
          { t: "Smoking only", ok: false, harm: 10, why: "Silica is the cause; smoking adds harm." }
        ] },
      { type: "choose", tag: "Patient", multi: true, q: "Patient care — select all.", sec: "manage",
        teach: "Remove or reduce exposure; stop smoking; vaccines (pneumococcal, influenza, COVID-19); treat airway obstruction and infections; latent TB treatment in silicosis; treat TB.",
        options: [
          { t: "Treat his TB fully", ok: true, why: "Active TB needs treatment.", ref: "Occupational health chapter [3]" },
          { t: "Remove or reduce silica exposure; stop smoking", ok: true, why: "These are the listed patient measures.", ref: "Occupational health chapter [3]" },
          { t: "Pneumococcal, influenza and COVID-19 vaccines", ok: true, why: "These are the listed vaccines.", ref: "Occupational health chapter [3]" },
          { t: "Return to dry crushing without protection", ok: false, harm: 25, why: "Continued exposure progresses silicosis." }
        ] },
      { type: "choose", tag: "Co-workers", q: "His co-workers and the surveillance plan?", sec: "invest",
        teach: "Surveillance: spirometry, chest imaging, annual TB screening for silica workers; audiometry for noise-exposed workers. Latent TB treatment in silicosis.",
        options: [
          { t: "Annual TB screening, chest imaging and spirometry for silica workers", ok: true, why: "The chapter's surveillance plan.", ref: "Occupational health chapter [2][3]" },
          { t: "No checks unless they are dying", ok: false, harm: 20, pit: "tb", why: "Surveillance detects disease early." },
          { t: "Antibiotics for everyone", ok: false, harm: 15, why: "Screening, not blanket antibiotics." },
          { t: "Audiometry only", ok: false, harm: 10, why: "Audiometry is for noise; silica needs TB and lung checks." }
        ] },
      { type: "choose", tag: "Controls", q: "Best order of workplace controls?", sec: "populations",
        teach: "Hierarchy: eliminate → substitute → engineer (enclosure, wet cutting/dust suppression, ventilation) → administrative → PPE (last resort, fitted properly).",
        options: [
          { t: "Eliminate → substitute → engineer (wet suppression, enclosure) → administrative → PPE last", ok: true, why: "The hierarchy of controls.", ref: "Occupational health chapter [2]" },
          { t: "Masks first and only", ok: false, harm: 20, pit: "ppe", why: "PPE is the last resort, not the first." },
          { t: "Longer shifts for fewer workers", ok: false, harm: 20, pit: "ppe", why: "Long hours raise stroke and heart risk." },
          { t: "Nothing — dust is part of the job", ok: false, harm: 25, pit: "ppe", why: "Silica disease is preventable." }
        ] }
    ],
    debrief: `<ul><li>Ask: job, tasks, exposures, protection, <b>better on days off, co-workers affected</b>.</li>
      <li>Silica (quarry, crushing, tunnels) → <b>silicosis, TB</b>, lung cancer, COPD; upper-zone nodules.</li>
      <li>Treat TB (and latent TB), reduce exposure, stop smoking, vaccines; annual TB screening and spirometry.</li>
      <li><b>Hierarchy of controls</b>: eliminate → substitute → engineer → administrative → PPE last. Noise &gt; 85 dB damages hearing.</li></ul>`
  });

  /* ===================== 3. Bromhidrosis ===================== */
  add({
    id: "odour-teen-armpit-vs-reference-disorder", chapter: "bromhidrosis", chapterTitle: "Body odour (bromhidrosis)",
    title: "Classmates say he smells", teaser: "A 15-year-old boy has underarm odour since puberty. He wears the same wool gho for days in a cold village with little hot water. A 30-year-old man insists he smells terribly and showers 6 times a day, but no odour can be detected.", specialty: "Dermatology", hue: 90, level: 3, diff: 5, band: 6,
    badge: "Bacteria Plus Sweat", diagnosis: "Apocrine bromhidrosis (second man: olfactory reference disorder)",
    patient: "Boy, 15 (and man, 30)", setting: "Skin OPD, district hospital",
    vitals: { Odour: "axillary", Sweating: "moderate", Skin: "no rash", "Second man": "no odour" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Teasing continues; a psychiatric disorder goes untreated." },
    objectives: [
      { t: "Cause", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "No odour", stages: [7] }
    ],
    pitfalls: [
      { id: "over", t: "Over-treatment first." },
      { id: "miss", t: "Missing a different diagnosis." }
    ],
    intro: "<p>Underarm odour since puberty; <b>same wool gho for days</b>, little hot water.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Site, onset, sweating, diet, drugs, others noticing, fishy smell", a: "<b>Armpits since puberty; moderate sweating; wears the same gho for days; washes twice weekly; no fishy smell; no medicines; classmates notice.</b>", k: "key", min: 1, why: "Site, onset, sweating, diet, drugs, others noticing.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Axillae, feet, folds, nodules", a: "<b>Moderate axillary odour; no erythrasma, intertrigo or hidradenitis nodules; soles normal.</b>", k: "key", min: 1, why: "Look for hyperhidrosis, erythrasma, pitted keratolysis, hidradenitis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None needed", tier: 1, tat: 10, a: "<b>Clinical diagnosis.</b>", k: "key", why: "Diagnosis is clinical.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Cause?", sec: "glance",
        teach: "Bromhidrosis: bacteria and yeasts decomposing sweat and skin debris. Apocrine (axillary) after puberty; linked to wet earwax (ABCC11). Wool ghos, heavy boots and limited hot water encourage sweat retention.",
        options: [
          { t: "Apocrine bromhidrosis — bacteria breaking down armpit sweat", ok: true, why: "Post-pubertal axillary odour with sweat retention.", ref: "Bromhidrosis chapter (Merck)" },
          { t: "Trimethylaminuria", ok: false, harm: 10, why: "That smells fishy and worsens after eggs/fish." },
          { t: "Hidradenitis suppurativa", ok: false, harm: 10, why: "No painful nodules or sinuses." },
          { t: "Liver failure", ok: false, harm: 10, why: "A well teenager with axillary odour." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Why does fresh sweat not smell?", sec: "patho",
        teach: "Apocrine secretions are lipid-rich, sterile and odourless; skin bacteria (corynebacteria, staphylococci) convert them into volatile fatty acids and thioalcohols.",
        options: [
          { t: "Sweat is odourless until skin bacteria convert it to volatile acids", ok: true, why: "This is the mechanism the chapter gives.", ref: "Bromhidrosis chapter (Merck)" },
          { t: "Sweat always smells", ok: false, harm: 10, why: "Apocrine sweat is odourless when fresh." },
          { t: "Odour comes from the blood", ok: false, harm: 10, why: "Bacterial breakdown is the source." },
          { t: "A fungal infection", ok: false, harm: 10, why: "Bacteria are the main cause." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "First-line — select all.", sec: "manage",
        teach: "Daily antiseptic wash (chlorhexidine) for a few days; topical erythromycin or clindamycin short course; shave/trim armpit hair; change sweaty clothes promptly; cotton/breathable fabrics; aluminium chloride antiperspirant at night on dry skin.",
        options: [
          { t: "Daily antiseptic (chlorhexidine) wash for a few days", ok: true, why: "The antiseptic wash reduces bacteria.", ref: "Bromhidrosis chapter (Merck)" },
          { t: "Change sweaty clothes promptly; breathable cotton under the gho", ok: true, why: "This reduces sweat retention.", ref: "Bromhidrosis chapter (Merck; expert)" },
          { t: "Trim armpit hair; aluminium chloride antiperspirant at night on dry skin", ok: true, why: "These are the listed first-line measures.", ref: "Bromhidrosis chapter (Merck)" },
          { t: "Botulinum toxin or surgery first", ok: false, harm: 20, pit: "over", why: "Only for refractory cases." }
        ] },
      { type: "choose", tag: "Topical", q: "Still smelly after hygiene measures?", sec: "drugs",
        teach: "Topical erythromycin or clindamycin cream short course; aluminium chloride 20% (irritation). Refractory: botulinum toxin, devices or surgery — variable.",
        options: [
          { t: "Short course of topical erythromycin or clindamycin", ok: true, why: "The chapter's topical antibiotic option.", ref: "Bromhidrosis chapter (Merck)" },
          { t: "Oral antibiotics for months", ok: false, harm: 20, pit: "over", why: "Topical short course only." },
          { t: "Aluminium chloride 200%", ok: false, harm: 25, why: "Tenfold the 20% strength." },
          { t: "Bleach wash", ok: false, harm: 25, why: "Bleach is harmful to skin." }
        ] },
      { type: "choose", tag: "No odour", q: "The man who showers 6 times a day but has no detectable odour?", sec: "populations",
        teach: "No detectable odour but strong conviction → olfactory reference disorder.",
        options: [
          { t: "Olfactory reference disorder — sensitive mental health referral", ok: true, why: "Strong conviction without detectable odour.", ref: "Bromhidrosis chapter (expert opinion)" },
          { t: "Botulinum toxin", ok: false, harm: 20, pit: "miss", why: "There's no odour to treat." },
          { t: "More antiseptic washes", ok: false, harm: 15, pit: "miss", why: "More washing reinforces the false belief." },
          { t: "Dismiss him", ok: false, harm: 15, pit: "miss", why: "He has a treatable disorder." }
        ] }
    ],
    debrief: `<ul><li>Bromhidrosis: <b>bacteria decompose odourless sweat</b>; apocrine after puberty; feet from keratin breakdown.</li>
      <li>Antiseptic wash, trim hair, change sweaty clothes, breathable fabrics, aluminium chloride at night.</li>
      <li>Short topical erythromycin/clindamycin; botulinum/surgery only if refractory.</li>
      <li>Fishy = trimethylaminuria; <b>no detectable odour = olfactory reference disorder</b>.</li></ul>`
  });

  /* ===================== 4. Colour vision ===================== */
  add({
    id: "colour-ethambutol-one-eye-washed-out", chapter: "colour-vision-deficiency", chapterTitle: "Colour vision deficiency (colour blindness)",
    title: "Colours look washed out", teaser: "A 45-year-old man in month 2 of TB treatment (2HRZE) says reds look faded in his right eye, and reading is harder. A 7-year-old boy colours trees purple and struggles to sort colours; his uncle is colour blind.", specialty: "Ophthalmology / TB care", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Stop Ethambutol", diagnosis: "Ethambutol optic neuropathy (boy: inherited red–green deficiency)",
    patient: "Man, 45 (and boy, 7)", setting: "TB clinic / eye OPD, district hospital",
    vitals: { "Acuity R": "6/18", "Acuity L": "6/9", Ishihara: "R errors", Fundi: "to examine" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continuing ethambutol risks permanent visual loss." },
    objectives: [
      { t: "Inherited or acquired", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "The child", stages: [7] }
    ],
    pitfalls: [
      { id: "continue", t: "Continuing ethambutol." },
      { id: "wrong", t: "Wrong management." }
    ],
    intro: "<p><b>New</b> faded reds in <b>one eye</b> with reduced acuity, month 2 of <b>2HRZE</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, eyes, acuity, drugs, diabetes, pain", a: "<b>New over 2 weeks; right eye worse; reading harder; on 2HRZE; not diabetic; no eye pain.</b>", k: "key", min: 1, why: "Acquired: later onset, asymmetric, reduced acuity; ethambutol.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Acuity, Ishihara each eye, pupils, fundi", a: "<b>Right 6/18, left 6/9; Ishihara errors mainly right; mild right afferent pupil defect; discs normal so far.</b>", k: "key", min: 1, why: "Test each eye; optic nerve signs.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ophthalmology review; fields", tier: 2, tat: 60, a: "<b>Central scotoma right; consistent with ethambutol optic neuropathy.</b>", k: "key", why: "New loss: examine the optic nerve.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Inherited or acquired?", sec: "glance",
        teach: "Inherited: from birth, both eyes equal, normal acuity, stable. Acquired: later life, often asymmetric, reduced acuity, may progress. Ethambutol: optic neuropathy, red–green loss first, dose-related.",
        options: [
          { t: "Acquired — ethambutol optic neuropathy", ok: true, why: "New, asymmetric, reduced acuity on ethambutol.", ref: "Colour vision chapter (NHS; expert)" },
          { t: "Inherited red–green", ok: false, harm: 20, pit: "continue", why: "Inherited deficiency is lifelong, symmetric, normal acuity." },
          { t: "Tritan defect", ok: false, harm: 10, why: "Rare, autosomal, from birth." },
          { t: "Normal ageing", ok: false, harm: 20, pit: "continue", why: "New asymmetric loss is not ageing." }
        ] },
      { type: "choose", tag: "Act", q: "Immediate action?", sec: "manage",
        teach: "Acquired: treat cause, stop or change the drug — ethambutol optic neuropathy needs prompt stopping and specialist review. Ask about colour/visual change at every TB visit.",
        options: [
          { t: "Stop ethambutol promptly and arrange specialist review; TB team adjusts the regimen", ok: true, why: "Prompt stopping limits damage.", ref: "Colour vision chapter (NHS; expert)" },
          { t: "Continue and review at end of treatment", ok: false, harm: 30, pit: "continue", why: "Waiting risks permanent visual loss." },
          { t: "Double the ethambutol", ok: false, harm: 30, pit: "continue", why: "Toxicity is dose-related." },
          { t: "Stop all TB treatment", ok: false, harm: 25, pit: "wrong", why: "TB still needs treatment; only ethambutol stops." }
        ] },
      { type: "choose", tag: "Mechanism", q: "How do drugs alter colour vision?", sec: "patho",
        teach: "Three cones (long/red, medium/green, short/blue). Acquired loss from optic nerve or macular damage. Ethambutol: optic neuropathy, red–green first; hydroxychloroquine maculopathy; digoxin yellow vision; sildenafil blue tinge.",
        options: [
          { t: "Ethambutol damages the optic nerve, with red–green loss first", ok: true, why: "The chapter's drug mechanism.", ref: "Colour vision chapter (expert opinion)" },
          { t: "It changes cone pigments genetically", ok: false, harm: 10, why: "That's inherited deficiency." },
          { t: "It causes cataract", ok: false, harm: 10, why: "Ethambutol causes optic nerve toxicity." },
          { t: "It causes yellow vision like digoxin", ok: false, harm: 10, why: "Digoxin causes yellow vision; ethambutol red–green loss." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention in TB care — select all.", sec: "drugs",
        teach: "Ask about colour and visual change at every TB visit (TB chapter red flag); ethambutol dose-related; Ishihara plates; stop promptly.",
        options: [
          { t: "Ask about colour and vision at every TB visit", ok: true, why: "The chapter's red-flag check.", ref: "Colour vision chapter (Bhutan note)" },
          { t: "Check Ishihara at baseline and when symptoms arise", ok: true, why: "Ishihara detects red–green loss.", ref: "Colour vision chapter" },
          { t: "Dose ethambutol correctly by weight", ok: true, why: "Toxicity is dose-related.", ref: "Colour vision chapter (expert opinion)" },
          { t: "Ignore vision complaints until treatment ends", ok: false, harm: 25, pit: "continue", why: "Prompt stopping prevents loss." }
        ] },
      { type: "choose", tag: "Boy", q: "The 7-year-old boy?", sec: "populations",
        teach: "Inherited red–green: X-linked, boys; explain, reassure; tell the school; adapt materials (labels, patterns, not colour alone); career guidance early (aviation, some military, railway, electrical); no treatment.",
        options: [
          { t: "Inherited red–green deficiency: explain, tell the school, adapt materials, early career guidance", ok: true, why: "The chapter's inherited-deficiency plan.", ref: "Colour vision chapter (NHS)" },
          { t: "Glasses will cure it", ok: false, harm: 15, pit: "wrong", why: "No treatment; people adapt." },
          { t: "MRI brain", ok: false, harm: 10, pit: "wrong", why: "Inherited, stable, normal acuity." },
          { t: "Hide it from the school", ok: false, harm: 10, why: "The school should adapt materials." }
        ] }
    ],
    debrief: `<ul><li>Inherited (X-linked red–green): from birth, symmetric, normal acuity, stable — <b>no treatment, adapt</b>.</li>
      <li>Acquired: later, <b>asymmetric, reduced acuity</b> — examine the optic nerve.</li>
      <li><b>Ethambutol</b> (2HRZE): red–green loss first; <b>stop promptly</b> + specialist; ask at every TB visit.</li>
      <li>Child: tell the school, labels/patterns not colour alone, early career guidance.</li></ul>`
  });

  /* ===================== 5. Corns and calluses ===================== */
  add({
    id: "corn-diabetic-farmer-blade-podiatry", chapter: "corns-calluses", chapterTitle: "Corns & Calluses",
    title: "He cuts his own corns with a blade", teaser: "A 58-year-old farmer with diabetes and numb feet has a thick painful callus under the ball of his foot and a hard corn over his hammer toe. He pares them with a razor blade and has bought 40% salicylic acid plasters. His tight plastic shoes are a size too small.", specialty: "Primary care / Podiatry", hue: 110, level: 3, diff: 5, band: 6,
    badge: "No Blades in Diabetes", diagnosis: "Callus and hard corn in a neuropathic diabetic foot",
    patient: "Man, 58", setting: "Diabetes clinic, district hospital",
    vitals: { Monofilament: "absent", Pulses: "present", Callus: "under 2nd MTP", "Hammer toe": "2nd" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Self-paring and acids on a neuropathic foot risk ulcer and infection." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Diabetes-safe care", stages: [5, 6] },
      { t: "Non-diabetic care", stages: [7] }
    ],
    pitfalls: [
      { id: "blade", t: "Self-treatment in diabetes." },
      { id: "wart", t: "Misdiagnosis." }
    ],
    intro: "<p>Diabetic <b>neuropathic</b> foot, callus and corn; <b>razor blade and 40% salicylic acid</b>; tight shoes.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Shoes, work, self-treatment, sensation, past ulcers", a: "<b>Tight plastic shoes, works long hours walking; pares with a razor blade; bought salicylic plasters; numb feet; no previous ulcer.</b>", k: "key", min: 1, why: "Cause (shoes), self-treatment, neuropathy.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lesions, skin lines, bleeding points, sensation, pulses", a: "<b>Broad callus under 2nd MTP; hard corn with central plug over 2nd hammer toe; skin lines preserved, no black dots; monofilament absent; pulses present; no ulcer.</b>", k: "key", min: 1, why: "Wart: black dots, bleeding, interrupts skin lines; neuropathy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HbA1c", tier: 2, tat: 240, a: "<b>8.9%.</b>", k: "key", why: "Glycaemic control affects foot risk.", sec: "invest" }
      ] },
      { type: "choose", tag: "Lesions", q: "What are they?", sec: "glance",
        teach: "Callus: broad, flat, usually painless thickening. Corn: deep focal painful keratin plug; hard (over bone) or soft (between toes). Wart: black dots, pinpoint bleeding, interrupts skin lines. In diabetes, a callus warns of ulceration.",
        options: [
          { t: "A callus and a hard corn — warning signs for ulceration in diabetes", ok: true, why: "Broad callus and focal plug over bone in a neuropathic foot.", ref: "Corns chapter (Merck)" },
          { t: "Plantar warts", ok: false, harm: 15, pit: "wart", why: "No black dots; skin lines preserved." },
          { t: "Keratosis punctata", ok: false, harm: 10, why: "Those are seed-sized pits." },
          { t: "Melanoma", ok: false, harm: 10, why: "Keratotic pressure lesions." }
        ] },
      { type: "choose", tag: "Why", q: "Why do they form?", sec: "patho",
        teach: "Repeated pressure or friction over bone → protective thickening of the stratum corneum; diffuse = callus, focal deep = corn with central plug ± bursa. Ill-fitting shoes, bunion, hammer toe.",
        options: [
          { t: "Repeated pressure over bone (tight shoes, hammer toe) thickens the skin", ok: true, why: "This is the mechanism the chapter gives.", ref: "Corns chapter (Merck)" },
          { t: "A virus", ok: false, harm: 10, pit: "wart", why: "A viral cause describes a wart." },
          { t: "Diabetes alone", ok: false, harm: 10, why: "Pressure over bone is the cause." },
          { t: "Fungus", ok: false, harm: 10, why: "Corns and calluses are not fungal." }
        ] },
      { type: "choose", tag: "Diabetes", multi: true, q: "Diabetes-safe care — select all.", sec: "manage",
        teach: "Diabetes or poor circulation: professional (podiatry) care only; no home cutting or acids; daily foot inspection; soft well-fitting shoes with roomy toe box; padding; treat hammer toe.",
        options: [
          { t: "Stop the razor blade and acid plasters — podiatry care only", ok: true, why: "No home cutting or acids in diabetes.", ref: "Corns chapter (Merck; MedlinePlus)" },
          { t: "Soft, well-fitting shoes with a roomy toe box", ok: true, why: "Good shoes remove the cause.", ref: "Corns chapter (Merck)" },
          { t: "Daily foot inspection", ok: true, why: "Daily inspection is listed for diabetes.", ref: "Corns chapter (Merck; MedlinePlus)" },
          { t: "Use the 40% salicylic plasters carefully", ok: false, harm: 25, pit: "blade", why: "Acids are avoided in diabetes." }
        ] },
      { type: "choose", tag: "Offload", q: "Offloading the plantar callus?", sec: "drugs",
        teach: "Padding: doughnut pads, moleskin/foam; orthotic ending just behind a plantar corn; metatarsal bars. Treat bunion/hammer toe; surgery rarely.",
        options: [
          { t: "Padding or an orthotic that ends just behind the plantar lesion; address the hammer toe", ok: true, why: "The chapter's offloading advice.", ref: "Corns chapter (Merck; MedlinePlus)" },
          { t: "Walk barefoot", ok: false, harm: 20, pit: "blade", why: "Dangerous with neuropathy." },
          { t: "Tighter shoes for support", ok: false, harm: 20, why: "Tight shoes cause the lesions." },
          { t: "Surgery first", ok: false, harm: 15, why: "Surgery is rarely needed." }
        ] },
      { type: "choose", tag: "Non-diabetic", scene: "<p>His <b>healthy 30-year-old son</b> has a painful corn on his little toe.</p>", q: "Plan?", sec: "populations",
        teach: "Remove cause (roomy shoes); padding (doughnut pads); file or pumice after bathing; keratolytics: 17% salicylic acid in collodion, 40% salicylic plasters, 40% urea — protect surrounding skin with petroleum jelly.",
        options: [
          { t: "Roomy shoes, doughnut pad, file after bathing, salicylic acid with surrounding skin protected", ok: true, why: "Safe home care without diabetes.", ref: "Corns chapter (Merck)" },
          { t: "Cut it deeply with a blade", ok: false, harm: 20, pit: "blade", why: "Filing and keratolytics are safer." },
          { t: "Antibiotics", ok: false, harm: 15, why: "A corn is not an infection." },
          { t: "Acid on surrounding skin too", ok: false, harm: 15, why: "Protect surrounding skin with petroleum jelly." }
        ] }
    ],
    debrief: `<ul><li>Callus: broad, painless; <b>corn</b>: focal painful plug over bone or between toes; wart: black dots, bleeding.</li>
      <li>Cause: pressure — tight shoes, bunion, hammer toe.</li>
      <li><b>Diabetes: no home cutting or acids — podiatry, daily foot checks</b>; callus warns of ulcer.</li>
      <li>Others: roomy shoes, pads, file after bath, salicylic acid with skin protected.</li></ul>`
  });
})();
