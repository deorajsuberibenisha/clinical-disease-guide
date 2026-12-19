/* Clinical Quest cases, set 273 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — pain syndromes.
   Costochondritis in a smoker whose pain later becomes exertional, occipital neuralgia with a red flag, jaw pain that
   is giant cell arteritis, bruxism from methamphetamine, and chronic primary pain on repeated diclofenac and tramadol.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are
   labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Chest wall pain ===================== */
  add({
    id: "chestwall-press-reproduces-marburg-low", chapter: "chest-wall-pain", chapterTitle: "Chest Wall Pain & Costochondritis",
    title: "Chest pain you can press on", teaser: "A 34-year-old woman has 5 days of sharp left chest pain worse on twisting, deep breaths and lifting her child, after a week of heavy coughing. She is terrified it's her heart. Pressing on her 3rd and 4th costal cartilages reproduces exactly her pain.", specialty: "General practice / Emergency", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Press Reproduces Pain", diagnosis: "Costochondritis (chest wall syndrome)",
    patient: "Woman, 34", setting: "OPD, district hospital",
    vitals: { BP: "118/74", HR: "78", SpO2: "99%", ECG: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Anxiety grows without a clear explanation; red flags must not be missed." },
    objectives: [
      { t: "Diagnose safely", stages: [3, 4] },
      { t: "Treat and explain", stages: [5, 6] },
      { t: "Safety-net", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing a cardiac or other red flag." },
      { id: "dose", t: "Drug dose error." }
    ],
    intro: "<p>Sharp chest pain <b>reproduced by pressing the costal cartilages</b> after coughing.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Character, triggers, exertion, breathlessness, risk factors, rash", a: "<b>Sharp, localised, worse with movement and deep breaths; started after coughing; not exertional; no breathlessness, sweating, leg swelling; non-smoker; no rash.</b>", k: "key", min: 1, why: "Well-localised, positional, after cough; screen ACS, PE, zoster.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Palpate sternum, cartilages, ribs; heart, lungs, legs", a: "<b>Tender left 3rd–4th costochondral junctions reproducing her own pain; no swelling; heart and lungs normal; calves soft.</b>", k: "key", min: 1, why: "Pressing a tender point that reproduces the patient's own pain is the key sign.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG; Marburg Heart Score", tier: 1, tat: 15, a: "<b>ECG normal; Marburg score 0.</b>", k: "key", why: "Marburg ≤ 2: coronary disease unlikely (NPV 97%).", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Chest wall syndrome ~45% of GP chest pain. Costochondritis: tender costal cartilages (often ribs 2–5), no swelling. Tietze: painful swelling of one upper cartilage.",
        options: [
          { t: "Costochondritis", ok: true, why: "Tender cartilages reproduce her pain without swelling.", ref: "Chest wall chapter (Verdon)" },
          { t: "Tietze syndrome", ok: false, harm: 10, why: "Tietze has visible swelling of one cartilage." },
          { t: "Pericarditis", ok: false, harm: 10, why: "No positional sitting-forward relief, rub or ECG change." },
          { t: "Acute coronary syndrome", ok: false, harm: 15, pit: "miss", why: "Not exertional, ECG normal, Marburg 0." }
        ] },
      { type: "choose", tag: "Score", q: "Interpret Marburg 0.", sec: "invest",
        teach: "Marburg Heart Score ≤ 2: coronary disease unlikely (NPV 97%) — but act on red flags.",
        options: [
          { t: "Coronary disease unlikely (NPV 97%) — still act on any red flag", ok: true, why: "The chapter's interpretation of the score.", ref: "Chest wall chapter" },
          { t: "Proves the heart is normal for life", ok: false, harm: 15, pit: "miss", why: "It lowers probability; red flags still matter." },
          { t: "Admit for angiography", ok: false, harm: 10, why: "Low score with typical chest wall features." },
          { t: "Score is irrelevant", ok: false, harm: 10, why: "It helps rule out coronary disease." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Explain clearly; show the tender point; paracetamol or NSAID (oral or topical) 1–2 weeks; local heat; reduce aggravating activity; treat cough if trigger. Recurrences common.",
        options: [
          { t: "Explain and show her the tender point", ok: true, why: "Clear explanation reduces anxiety.", ref: "Chest wall chapter (Verdon)" },
          { t: "Paracetamol or NSAID for 1–2 weeks; local heat", ok: true, why: "The chapter's first-line treatment.", ref: "Chest wall chapter" },
          { t: "Treat the cough that triggered it; reduce heavy lifting", ok: true, why: "Listed trigger management.", ref: "Chest wall chapter" },
          { t: "Start aspirin and nitrates", ok: false, harm: 20, pit: "miss", why: "Not cardiac; unnecessary drugs." }
        ] },
      { type: "choose", tag: "Dose", q: "Ibuprofen dose?", sec: "drugs",
        teach: "Ibuprofen 400 mg 8-hourly with food, 1–2 weeks (avoid ulcer, kidney disease, heart failure); paracetamol 1 g 6-hourly (max 4 g); diclofenac 50 mg 8-hourly.",
        options: [
          { t: "400 mg 8-hourly with food for 1–2 weeks", ok: true, why: "The chapter's dose and duration.", ref: "Chest wall chapter (drug card)" },
          { t: "4,000 mg 8-hourly", ok: false, harm: 30, pit: "dose", why: "This is a tenfold overdose." },
          { t: "400 mg hourly", ok: false, harm: 25, pit: "dose", why: "Far over the safe daily maximum." },
          { t: "Ibuprofen for 6 months", ok: false, harm: 15, pit: "dose", why: "The NSAID course is only 1–2 weeks." }
        ] },
      { type: "choose", tag: "Safety-net", q: "What should bring her back?", sec: "ddx",
        teach: "Come back if pain becomes exertional, with breathlessness, sweating or fainting. Red flags: ACS, PE, pericarditis, pneumothorax, dissection, zoster (band-like burning, rash follows).",
        options: [
          { t: "Pain on exertion, breathlessness, sweating, fainting — or a one-sided rash", ok: true, why: "The chapter's safety-net and zoster clue.", ref: "Chest wall chapter (Merck)" },
          { t: "Nothing — it's never serious", ok: false, harm: 20, pit: "miss", why: "Safety-netting catches missed causes." },
          { t: "Only if pain lasts a year", ok: false, harm: 15, pit: "miss", why: "Red flags need prompt review." },
          { t: "Mild tenderness on pressing", ok: false, harm: 10, why: "That's the expected finding." }
        ] }
    ],
    debrief: `<ul><li>Chest wall syndrome ≈ 45% of GP chest pain; <b>pressing reproduces the patient's own pain</b>.</li>
      <li>Costochondritis (no swelling) vs Tietze (one swollen upper cartilage).</li>
      <li>Marburg ≤ 2: coronary disease unlikely (NPV 97%) — act on red flags.</li>
      <li>Explain, paracetamol/ibuprofen 400 mg 8-hourly 1–2 weeks, heat; return if exertional, breathless, sweating, fainting.</li></ul>`
  });

  /* ===================== 2. Occipital neuralgia ===================== */
  add({
    id: "occipital-electric-scalp-block-vs-fever", chapter: "occipital-neuralgia", chapterTitle: "Occipital Neuralgia",
    title: "Electric shocks over the back of the head", teaser: "A 46-year-old woman with diabetes has 2 months of brief electric-shock pains shooting from the base of her skull over the back of her head on the right, sometimes behind her eye. Brushing her hair triggers it. Her neighbour, 60, has new occipital pain with fever and neck stiffness.", specialty: "Neurology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Block Confirms", diagnosis: "Occipital neuralgia (neighbour: red flags — meningitis/posterior fossa)",
    patient: "Woman, 46 (and neighbour, 60)", setting: "Medical OPD, JDWNRH",
    vitals: { Pain: "paroxysmal, shock-like", Trigger: "hair brushing", Neuro: "normal", Neighbour: "fever, stiff neck" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated pain disables; red flags need urgent action." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Missing a red flag." },
      { id: "opioid", t: "Wrong treatment." }
    ],
    intro: "<p>Paroxysmal <b>shock-like pain</b> over the back of the head, triggered by brushing hair.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain quality, site, triggers, neck injury, risk factors, red flags", a: "<b>Electric, sharp, seconds long; base of skull to vertex, sometimes behind right eye; neck stiffness from desk work; diabetes; no fever, weakness or visual loss.</b>", k: "key", min: 1, why: "Shock-like occipital pain; diabetes is a risk factor; screen red flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Occipital nerve tenderness, neuro, fundi, neck", a: "<b>Tender over right greater occipital nerve reproducing pain; neurological exam and fundi normal; no meningism.</b>", k: "key", min: 1, why: "Nerve tenderness; normal neuro exam.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Diagnostic greater occipital nerve block", tier: 2, tat: 30, a: "<b>Lidocaine block abolishes the pain.</b>", k: "key", why: "Relief after a nerve block supports the diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Occipital neuralgia: paroxysmal shock-like pain in the greater, lesser or third occipital nerve territory; relief after a nerve block supports diagnosis. Overlaps with migraine and cervicogenic headache.",
        options: [
          { t: "Occipital neuralgia", ok: true, why: "Shock-like occipital pain relieved by a nerve block.", ref: "Occipital neuralgia chapter (Nguyen 2026)" },
          { t: "Migraine", ok: false, harm: 10, why: "Migraine throbs with nausea and photophobia, lasting hours." },
          { t: "Trigeminal neuralgia", ok: false, harm: 10, why: "Occipital territory, not the face." },
          { t: "Tension headache", ok: false, harm: 10, why: "Tension headache is band-like, not shock-like." }
        ] },
      { type: "choose", tag: "Risks", multi: true, q: "Risk factors — select all.", sec: "patho",
        teach: "Risk factors: degenerative disc disease, diabetes, gout, upper-spine OA, vasculitis. Causes: pinched nerves, muscle tightness, head/neck injury. Not life-threatening.",
        options: [
          { t: "Diabetes", ok: true, why: "A listed risk factor for occipital neuralgia.", ref: "Occipital neuralgia chapter (Cleveland Clinic)" },
          { t: "Upper-spine osteoarthritis / degenerative disc disease", ok: true, why: "Listed spinal risk factors.", ref: "Occipital neuralgia chapter" },
          { t: "Gout and vasculitis", ok: true, why: "Listed systemic risk factors.", ref: "Occipital neuralgia chapter" },
          { t: "Short-sightedness", ok: false, harm: 10, why: "Not a listed risk factor in the chapter." }
        ] },
      { type: "choose", tag: "Treat", q: "First-line treatment?", sec: "manage",
        teach: "Heat, massage, physiotherapy; NSAIDs, muscle relaxants, anticonvulsants (gabapentin, NEML); occipital nerve block with LA ± steroid (effect 3–6 months); botulinum, pulsed RF; refractory: decompression (70–96%) or stimulation.",
        options: [
          { t: "Heat, massage, physiotherapy, NSAID ± gabapentin; nerve block if needed", ok: true, why: "The chapter's stepped treatment.", ref: "Occipital neuralgia chapter (Cleveland Clinic)" },
          { t: "Long-term morphine", ok: false, harm: 25, pit: "opioid", why: "Opioids are not a listed treatment." },
          { t: "Immediate decompression surgery", ok: false, harm: 20, pit: "opioid", why: "Surgery is for refractory cases." },
          { t: "Nothing helps", ok: false, harm: 10, why: "Several effective treatments exist." }
        ] },
      { type: "choose", tag: "Block", q: "How long may a nerve block help?", sec: "drugs",
        teach: "Occipital nerve block with local anaesthetic ± steroid — diagnostic and therapeutic; effect may last 3–6 months; trained operator.",
        options: [
          { t: "Often 3–6 months, by a trained operator", ok: true, why: "The chapter's stated duration of benefit.", ref: "Occipital neuralgia chapter (Cleveland Clinic)" },
          { t: "Permanent cure always", ok: false, harm: 10, why: "Benefit typically lasts months." },
          { t: "Only 5 minutes", ok: false, harm: 10, why: "Effect may last 3–6 months." },
          { t: "Anyone can do it without training", ok: false, harm: 15, why: "Blocks need a trained operator." }
        ] },
      { type: "choose", tag: "Neighbour", q: "The neighbour with occipital pain, fever and neck stiffness?", sec: "ddx",
        teach: "Red flags: fever, weakness, vision loss — urgent. Posterior fossa lesion, meningitis.",
        options: [
          { t: "Red flags — urgent assessment for meningitis or posterior fossa lesion", ok: true, why: "Fever and meningism are urgent red flags.", ref: "Occipital neuralgia chapter (Merck; Cleveland Clinic)" },
          { t: "Occipital nerve block", ok: false, harm: 30, pit: "miss", why: "Would delay treatment of meningitis." },
          { t: "Gabapentin and review", ok: false, harm: 25, pit: "miss", why: "Fever and neck stiffness are urgent." },
          { t: "Heat and massage", ok: false, harm: 25, pit: "miss", why: "Heat and massage miss a serious cause." }
        ] }
    ],
    debrief: `<ul><li>Occipital neuralgia: <b>paroxysmal shock-like</b> pain over the back of the head (greater, lesser, third occipital nerves).</li>
      <li>Nerve block relief supports the diagnosis; effect may last 3–6 months.</li>
      <li>Heat, physio, NSAID, gabapentin; refractory: botulinum, RF, decompression.</li>
      <li><b>Fever, weakness, visual loss → urgent</b> (meningitis, posterior fossa).</li></ul>`
  });

  /* ===================== 3. TMD vs GCA ===================== */
  add({
    id: "tmd-72-jaw-claudication-gca-esr", chapter: "tmj-disorders", chapterTitle: "Temporomandibular Disorders (Jaw Pain)",
    title: "Jaw aches when she chews", teaser: "A 72-year-old woman has 3 weeks of new headache and aching in her jaw that comes on after a few minutes of chewing and eases when she stops. Her scalp is tender when she combs her hair. A dentist suspected TMD and offered a bite splint. Yesterday she had blurred vision in one eye for a few minutes.", specialty: "Rheumatology / Ophthalmology", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Jaw Claudication", diagnosis: "Giant cell arteritis presenting as jaw pain",
    patient: "Woman, 72", setting: "Medical OPD, JDWNRH",
    vitals: { Age: "72", "Scalp tenderness": "yes", Vision: "transient blur", "Temporal artery": "tender, thick" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "GCA can cause sudden permanent blindness." },
    objectives: [
      { t: "Spot the red flag", stages: [3, 4] },
      { t: "Act now", stages: [5, 6] },
      { t: "True TMD", stages: [7] }
    ],
    pitfalls: [
      { id: "tmd", t: "Treating GCA as TMD." },
      { id: "harm", t: "Harmful TMD treatment." }
    ],
    intro: "<p>New headache, <b>jaw pain on chewing</b>, scalp tenderness and <b>transient visual blur</b> at 72.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Jaw pain pattern, headache, scalp, vision, PMR symptoms", a: "<b>Jaw ache after minutes of chewing, eases on stopping; new temporal headache; tender scalp; transient blurring of right eye; shoulder stiffness mornings.</b>", k: "key", min: 1, why: "Older adult, new headache, jaw claudication, scalp tenderness, visual symptoms = GCA.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Temporal arteries, jaw muscles, TMJ, eyes", a: "<b>Thickened tender right temporal artery with reduced pulse; masseters not tender; no TMJ clicking; visual acuity normal now.</b>", k: "key", min: 1, why: "Abnormal temporal artery; jaw muscles not tender.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ESR/CRP urgently", tier: 1, tat: 60, a: "<b>ESR 92 mm/h, CRP 64 mg/L.</b>", k: "key", why: "GCA: ESR/CRP urgently.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Red flags: older patient with new headache and jaw claudication (GCA); GCA: new headache, jaw pain on chewing, scalp tenderness, visual symptoms — ESR/CRP urgently.",
        options: [
          { t: "Giant cell arteritis", ok: true, why: "Jaw claudication, scalp tenderness and visual symptoms at 72.", ref: "TMD chapter (Merck)" },
          { t: "Myofascial TMD", ok: false, harm: 30, pit: "tmd", why: "Masseters aren't tender; red flags present." },
          { t: "Dental abscess", ok: false, harm: 15, why: "There is no fever or facial swelling." },
          { t: "Disc displacement", ok: false, harm: 15, pit: "tmd", why: "There is no click or jaw lock." }
        ] },
      { type: "choose", tag: "Splint", q: "The dentist's bite splint?", sec: "manage",
        teach: "GCA is a red flag; urgent ESR/CRP and treatment — not TMD care.",
        options: [
          { t: "No — urgent same-day steroid treatment and specialist referral", ok: true, why: "STANDARD (not in chapter): GCA with visual symptoms needs immediate steroids to protect sight." },
          { t: "Fit the splint and review in 6 weeks", ok: false, harm: 30, pit: "tmd", why: "Risks blindness from delayed GCA treatment." },
          { t: "Soft diet only", ok: false, harm: 30, pit: "tmd", why: "A soft diet misses the vasculitis." },
          { t: "Grind the teeth to adjust the bite", ok: false, harm: 30, pit: "harm", why: "Irreversible and wrong diagnosis." }
        ] },
      { type: "choose", tag: "Red flags", multi: true, q: "TMD red flags — select all.", sec: "ddx",
        teach: "Red flags: older patient with new headache and jaw claudication (GCA), fever and swelling (dental infection), pain on exertion (angina), numbness, mass, locked jaw.",
        options: [
          { t: "Jaw pain on exertion (angina)", ok: true, why: "This is a listed TMD red flag.", ref: "TMD chapter" },
          { t: "Fever and swelling (dental infection)", ok: true, why: "This is a listed TMD red flag.", ref: "TMD chapter" },
          { t: "Numbness or a mass", ok: true, why: "These are listed TMD red flags.", ref: "TMD chapter" },
          { t: "Painless click on opening", ok: false, harm: 10, why: "Disc displacement with reduction is harmless." }
        ] },
      { type: "choose", tag: "Avoid", q: "For true TMD, which is strongly advised against?", sec: "drugs",
        teach: "Avoid opioids, irreversible tooth grinding or bite changes, surgery (BMJ strong). NSAID + opioid strongly discouraged.",
        options: [
          { t: "Opioids, irreversible bite changes and surgery", ok: true, why: "BMJ strong recommendations against these.", ref: "TMD chapter (BMJ 2023)" },
          { t: "Jaw exercises", ok: false, harm: 10, why: "Jaw exercises are strongly recommended." },
          { t: "Short NSAID", ok: false, harm: 10, why: "Short-term NSAID is acceptable." },
          { t: "CBT", ok: false, harm: 10, why: "CBT is strongly recommended." }
        ] },
      { type: "choose", tag: "TMD", scene: "<p>A <b>28-year-old student</b> has jaw ache at the temples and earache with a normal ear, worse in exams; masseters tender; she chews doma all day.</p>", q: "Plan?", sec: "populations",
        teach: "Myofascial TMD: explain; jaw rest (soft diet, no gum, stop doma/betel), 'lips together, teeth apart', warm packs; jaw and posture exercises (BMJ strong); CBT; short NSAID/paracetamol; most settle in 6–12 months.",
        options: [
          { t: "Explain; soft diet, stop chewing doma, 'lips together, teeth apart', jaw exercises, short NSAID", ok: true, why: "The chapter's self-management plan.", ref: "TMD chapter (BMJ; Merck)" },
          { t: "Codeine and ibuprofen together long term", ok: false, harm: 20, pit: "harm", why: "NSAID + opioid is strongly discouraged." },
          { t: "TMJ surgery", ok: false, harm: 25, pit: "harm", why: "Surgery is strongly advised against." },
          { t: "Grind down her molars", ok: false, harm: 25, pit: "harm", why: "Irreversible bite changes are advised against." }
        ] }
    ],
    debrief: `<ul><li>TMD: jaw/temple ache, earache with normal ear, clicking; most settle in 6–12 months.</li>
      <li><b>Older adult + new headache + jaw claudication + scalp tenderness/visual symptoms = GCA → urgent ESR/CRP and treatment.</b></li>
      <li>Other red flags: fever/swelling, exertional pain, numbness, mass, locked jaw.</li>
      <li>TMD care: explain, jaw rest, stop doma, exercises, CBT; avoid opioids, bite grinding, surgery.</li></ul>`
  });

  /* ===================== 4. Bruxism ===================== */
  add({
    id: "bruxism-young-man-meth-cracked-teeth", chapter: "bruxism", chapterTitle: "Bruxism (Teeth Grinding and Clenching)",
    title: "Cracked teeth and a sore jaw every morning", teaser: "A 24-year-old man has woken with jaw and temple pain for 2 months. Two molars have cracked. His girlfriend hears loud grinding at night. He admits using methamphetamine at weekends and drinks heavily. He wants strong sleeping tablets.", specialty: "Dental / Addiction", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Guard and Cause", diagnosis: "Sleep bruxism driven by methamphetamine and alcohol",
    patient: "Man, 24", setting: "Dental department, JDWNRH",
    vitals: { Teeth: "2 cracked molars", Masseter: "enlarged, tender", Snoring: "no apnoeas", Substances: "meth, alcohol" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued grinding destroys teeth; substance use harms health." },
    objectives: [
      { t: "Recognise drivers", stages: [3, 4] },
      { t: "Protect and reduce", stages: [5, 6] },
      { t: "Medicines", stages: [7] }
    ],
    pitfalls: [
      { id: "benzo", t: "Long-term benzodiazepines." },
      { id: "cause", t: "Ignoring the cause." }
    ],
    intro: "<p>Morning jaw pain, <b>cracked molars</b>, loud grinding — and <b>methamphetamine</b> use.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Grinding, timing, stress, sleep, substances, SSRIs, snoring", a: "<b>Partner hears grinding; worse after weekend meth use; heavy alcohol; stressed at work; no SSRIs; no witnessed apnoeas.</b>", k: "key", min: 1, why: "Stress, sleep disorders, alcohol; methamphetamine causes heavy bruxing.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wear facets, cracks, masseter, cheek ridge, tongue", a: "<b>Flattened wear facets; two cracked molars; enlarged tender masseters; cheek ridging (linea alba); scalloped tongue edges.</b>", k: "key", min: 1, why: "Wear facets, fractured restorations, masseter enlargement, cheek ridging.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 10, a: "<b>Clinical: sleep bruxism with attrition.</b>", k: "key", why: "Bruxism is diagnosed clinically from wear and muscle signs.", sec: "invest" }
      ] },
      { type: "choose", tag: "Drivers", multi: true, q: "Drivers here — select all.", sec: "patho",
        teach: "Stress and anxiety, sleep disorders, alcohol; methamphetamine causes heavy bruxing. Bruxism is centrally generated rhythmic jaw-muscle activity rather than a primarily dental problem. Clenching force can exceed 1700 kPa.",
        options: [
          { t: "Methamphetamine use", ok: true, why: "Methamphetamine causes heavy bruxing.", ref: "Bruxism chapter [4]" },
          { t: "Heavy alcohol", ok: true, why: "Alcohol is a listed driver of bruxism.", ref: "Bruxism chapter [1]" },
          { t: "Work stress", ok: true, why: "Stress and anxiety drive bruxism.", ref: "Bruxism chapter [1][2]" },
          { t: "Crooked teeth are the main cause", ok: false, harm: 10, pit: "cause", why: "Bruxism is centrally generated, not mainly dental." }
        ] },
      { type: "choose", tag: "Erosion", q: "Smooth cupped wear in a patient with reflux would suggest?", sec: "ddx",
        teach: "Acid erosion: smooth cupped wear, reflux or vomiting — different from flat attrition facets of bruxism.",
        options: [
          { t: "Acid erosion rather than grinding", ok: true, why: "Cupped smooth wear points to acid.", ref: "Bruxism chapter (ddx)" },
          { t: "Bruxism", ok: false, harm: 10, why: "Bruxism produces flat facets." },
          { t: "Pulpitis", ok: false, harm: 10, why: "Pulpitis affects a single tooth with thermal pain." },
          { t: "Normal ageing only", ok: false, harm: 10, why: "Reflux erosion needs addressing." }
        ] },
      { type: "choose", tag: "Protect", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Custom night guard fitted by a dentist; 'lips together, teeth apart' by day; stress reduction, habit reversal; reduce alcohol; treat sleep disorders; heat/ice, massage, stretching; soft diet; paracetamol or ibuprofen for flares.",
        options: [
          { t: "Dentist-fitted custom night guard", ok: true, why: "Protects teeth from grinding forces.", ref: "Bruxism chapter [1]" },
          { t: "Stop methamphetamine and reduce alcohol, with support", ok: true, why: "Remove the drivers of bruxing.", ref: "Bruxism chapter [1][4]" },
          { t: "'Lips together, teeth apart' by day; heat and massage", ok: true, why: "Listed behavioural and muscle care.", ref: "Bruxism chapter [1][2]" },
          { t: "Extract the cracked teeth and ignore the grinding", ok: false, harm: 20, pit: "cause", why: "Grinding would damage other teeth." }
        ] },
      { type: "choose", tag: "Sleeping pills", q: "His request for strong sleeping tablets?", sec: "drugs",
        teach: "Mild anxiolytic (e.g. diazepam) briefly until a guard is available — not for extended use. Amitriptyline 25 mg at night for 1 month if TMD pain (STG).",
        options: [
          { t: "At most a brief anxiolytic until the guard is ready — not long-term", ok: true, why: "The chapter limits benzodiazepines to brief use.", ref: "Bruxism chapter [1]" },
          { t: "Diazepam every night indefinitely", ok: false, harm: 25, pit: "benzo", why: "Extended use risks dependence, especially with substance use." },
          { t: "Diazepam plus alcohol to relax", ok: false, harm: 30, pit: "benzo", why: "Dangerous sedative combination." },
          { t: "Amitriptyline 250 mg at night", ok: false, harm: 30, why: "Tenfold the 25 mg STG dose." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>A <b>parent</b> asks about their 7-year-old who grinds at night with no pain or wear.</p>", q: "Advice?", sec: "populations",
        teach: "Many grind without symptoms; pain depends on stress, force, duration, alignment, posture, sleep. Treat sleep disorders (snoring/apnoea).",
        options: [
          { t: "Often harmless if no pain or wear; check for snoring or sleep apnoea", ok: true, why: "Many grind without symptoms; treat sleep disorders.", ref: "Bruxism chapter [2]" },
          { t: "Benzodiazepines for the child", ok: false, harm: 25, pit: "benzo", why: "Not indicated in a child without symptoms." },
          { t: "Grind down the teeth", ok: false, harm: 25, why: "Irreversible and unnecessary." },
          { t: "Urgent MRI", ok: false, harm: 10, why: "Not indicated for simple grinding." }
        ] }
    ],
    debrief: `<ul><li>Bruxism: centrally generated grinding/clenching; worn, cracked teeth, morning jaw pain.</li>
      <li>Drivers: stress, sleep disorders, alcohol, <b>methamphetamine</b>.</li>
      <li>Custom night guard; 'lips together, teeth apart'; remove drivers; heat, massage, soft diet.</li>
      <li>Benzodiazepine only briefly until a guard; amitriptyline 25 mg nocte 1 month for TMD pain (STG).</li></ul>`
  });

  /* ===================== 5. Chronic primary pain ===================== */
  add({
    id: "chronicpain-widespread-diclofenac-tramadol", chapter: "chronic-pain", chapterTitle: "Chronic pain in adults",
    title: "Pain everywhere for 2 years", teaser: "A 45-year-old woman has had widespread body pain, poor sleep and exhaustion for 2 years. She has had many diclofenac injections at private clinics and takes tramadol daily. Bloods have been normal. She cries saying no one believes her.", specialty: "Medicine / Pain", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Validate and Move", diagnosis: "Chronic primary pain (chronic widespread pain)",
    patient: "Woman, 45", setting: "Medical OPD, regional referral hospital",
    vitals: { Duration: "2 years", PHQ9: "14", "Joint swelling": "none", ESR: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Repeated injections and opioids add harm without benefit." },
    objectives: [
      { t: "Assess safely", stages: [3, 4] },
      { t: "What works", stages: [5, 6] },
      { t: "What to stop", stages: [7] }
    ],
    pitfalls: [
      { id: "opioid", t: "Opioids/injections for primary pain." },
      { id: "dismiss", t: "Dismissing the pain." }
    ],
    intro: "<p>Two years of <b>widespread pain</b>, poor sleep, repeated <b>diclofenac injections and daily tramadol</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain story, impact, mood, trauma, medicines, red flags", a: "<b>Widespread pain, unrefreshing sleep, off work; low mood; past trauma; diclofenac injections monthly, tramadol 200 mg/day; no weight loss, fever, night pain or neuro deficit.</b>", k: "key", min: 1, why: "Pain story, impact, mood, trauma, substance use, medication history; red flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Joints, muscles, neuro, thyroid", a: "<b>Widespread tenderness; no joint swelling; neuro normal; thyroid normal.</b>", k: "key", min: 1, why: "Exclude inflammatory arthritis and neurological causes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, ESR/CRP, TSH, calcium, vitamin D; PHQ-9, GAD-7", tier: 2, tat: 240, a: "<b>All normal; PHQ-9 14 (moderate depression); GAD-7 11.</b>", k: "key", why: "Exclude PMR, hypothyroidism, vitamin D deficiency, myeloma; screen mood.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Classify.", sec: "glance",
        teach: "Chronic pain > 3 months. Chronic primary pain: fibromyalgia, chronic widespread pain, non-specific back pain, IBS-type pain (NICE NG193). Central sensitisation amplifies signals.",
        options: [
          { t: "Chronic primary pain (chronic widespread pain) with central sensitisation", ok: true, why: "Over 3 months, widespread, normal tests.", ref: "Chronic pain chapter (NICE NG193; Merck)" },
          { t: "Imaginary pain", ok: false, harm: 25, pit: "dismiss", why: "The pain is real — a sensitised nervous system." },
          { t: "Rheumatoid arthritis", ok: false, harm: 10, why: "No synovitis; normal inflammatory markers." },
          { t: "Polymyalgia rheumatica", ok: false, harm: 10, why: "She is under 50 with a normal ESR." }
        ] },
      { type: "choose", tag: "Explain", q: "How do you explain it?", sec: "patho",
        teach: "Central sensitisation: nervous system amplifies signals; pain, fatigue, poor sleep, low mood; inactivity and fear → more pain. Validate the pain.",
        options: [
          { t: "Validate it — the nervous system has become sensitised and amplifies signals", ok: true, why: "The chapter's explanation and validation.", ref: "Chronic pain chapter (Merck; NICE)" },
          { t: "Tell her nothing is wrong", ok: false, harm: 25, pit: "dismiss", why: "Dismissal worsens outcomes." },
          { t: "Say it's a hidden cancer", ok: false, harm: 20, why: "Tests and history don't suggest cancer." },
          { t: "Blame her personality", ok: false, harm: 20, pit: "dismiss", why: "Unhelpful and stigmatising." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "What helps — select all.", sec: "manage",
        teach: "Shared care and support plan; supervised group exercise, gradual activity; CBT/ACT; one course of acupuncture; antidepressant ≥ 18 y: amitriptyline 10–25 mg nocte, fluoxetine, duloxetine, sertraline.",
        options: [
          { t: "Supervised exercise programme with gradual activity", ok: true, why: "NICE NG193 recommends exercise.", ref: "Chronic pain chapter (NICE NG193)" },
          { t: "CBT or ACT", ok: true, why: "NICE NG193 recommends psychological therapy.", ref: "Chronic pain chapter (NICE NG193)" },
          { t: "An antidepressant, e.g. amitriptyline 10 mg at night titrated to 25–50 mg", ok: true, why: "The chapter's antidepressant option and dosing.", ref: "Chronic pain chapter (NICE NG193)" },
          { t: "Monthly diclofenac injections", ok: false, harm: 20, pit: "opioid", why: "Repeated injections add harm without benefit." }
        ] },
      { type: "choose", tag: "Dose", q: "Amitriptyline start?", sec: "drugs",
        teach: "Amitriptyline 10 mg nocte, titrate to 25–50 mg; sedation, dry mouth; avoid overdose risk. Fluoxetine 20 mg daily.",
        options: [
          { t: "10 mg at night, titrate to 25–50 mg", ok: true, why: "The chapter's starting dose and titration.", ref: "Chronic pain chapter" },
          { t: "100 mg at night to start", ok: false, harm: 30, why: "Tenfold the 10 mg starting dose." },
          { t: "10 mg four times daily", ok: false, harm: 15, why: "Amitriptyline is taken once at night." },
          { t: "Large supply with no review", ok: false, harm: 20, why: "Overdose risk with low mood." }
        ] },
      { type: "choose", tag: "Stop", q: "The tramadol?", sec: "populations",
        teach: "Tramadol, morphine: not for chronic primary pain; review opioids, gabapentinoids, benzodiazepines; taper slowly with consent. Gabapentin for neuropathic pain only.",
        options: [
          { t: "Plan a slow taper with her consent — opioids don't help primary pain", ok: true, why: "NICE NG193 advises review and slow taper.", ref: "Chronic pain chapter (NICE NG193)" },
          { t: "Stop abruptly today", ok: false, harm: 20, pit: "opioid", why: "Taper slowly with consent." },
          { t: "Switch to morphine", ok: false, harm: 25, pit: "opioid", why: "Opioids aren't for chronic primary pain." },
          { t: "Add gabapentin", ok: false, harm: 15, pit: "opioid", why: "Gabapentin is for neuropathic pain only." }
        ] }
    ],
    debrief: `<ul><li>Chronic pain &gt; 3 months; primary pain = sensitised system — <b>validate it</b>.</li>
      <li>Exercise, CBT/ACT, acupuncture course, antidepressant (amitriptyline 10 mg → 25–50 mg, fluoxetine 20 mg).</li>
      <li><b>No opioids/gabapentinoids</b> for primary pain; taper slowly with consent; stop repeated injections.</li>
      <li>Exclude inflammatory arthritis, PMR, thyroid, vitamin D, myeloma; screen PHQ-9/GAD-7.</li></ul>`
  });
})();
