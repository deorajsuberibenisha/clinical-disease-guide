/* Clinical Quest cases, set 258 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — skin 4.
   Night sweats mislabelled as hyperhidrosis (TB), melasma in pregnancy (no hydroquinone), stasis dermatitis treated
   as cellulitis with cream allergy, moist radiation dermatitis after treatment in India, and abrupt acanthosis
   nigricans with tripe palms (gastric cancer). Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Hyperhidrosis ===================== */
  add({
    id: "hyperhid-night-sweats-weightloss-tb", chapter: "hyperhidrosis", chapterTitle: "Hyperhidrosis (Excessive Sweating)",
    title: "Sweating — but only at night", teaser: "A 34-year-old man wants 'something strong for sweating'. He soaks his sheets every night for 6 weeks and has lost 5 kg. A pharmacy sold him aluminium chloride. His 17-year-old sister has dripping palms that smudge her exam papers.", specialty: "Dermatology / Medicine", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Night Sweats Are Secondary", diagnosis: "Secondary generalised sweating from pulmonary TB (sister: primary palmar hyperhidrosis)",
    patient: "Man, 34 (and sister, 17)", setting: "Medical OPD, district hospital",
    vitals: { Temp: "37.8 evening", Weight: "-5 kg", Nodes: "cervical", HR: "96" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "TB spreads while night sweats are treated with antiperspirant." },
    objectives: [
      { t: "Primary or secondary", stages: [3, 4] },
      { t: "Treat the cause", stages: [5, 6] },
      { t: "Primary hyperhidrosis ladder", stages: [7] }
    ],
    pitfalls: [
      { id: "primary", t: "Calling night sweats primary hyperhidrosis." },
      { id: "anticho", t: "Anticholinergics without regard to cautions." }
    ],
    intro: "<p>A 34-year-old with <b>drenching night sweats and 5 kg weight loss</b>; his sister has <b>dripping palms</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sites, age of onset, night, fever, weight, cough, drugs", a: "<b>Whole-body sweating, mainly at night, for 6 weeks; evening fevers; cough 5 weeks; 5 kg weight loss; no new drugs; never sweated excessively before.</b>", k: "key", min: 1, why: "Generalised or nocturnal sweating is secondary; fever, weight loss and night sweats are red flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nodes, spleen, thyroid, chest, tremor", a: "<b>Matted cervical nodes; no splenomegaly; thyroid normal; no tremor; right apical crackles.</b>", k: "key", min: 1, why: "Exam: thyroid, nodes, spleen.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sputum GeneXpert, CXR, FBC, TSH, glucose, HIV", tier: 2, tat: 120, a: "<b>Xpert MTB detected, rifampicin sensitive; CXR right upper-zone cavity; TSH and glucose normal; HIV negative.</b>", k: "key", why: "Look for TB, lymphoma, hyperthyroidism, hypoglycaemia.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Type", q: "Primary or secondary?", sec: "glance",
        teach: "Primary: focal, symmetric, onset ≤ 25 y, no night sweats, family history. Secondary: generalised or nocturnal → TB, lymphoma, hyperthyroidism, hypoglycaemia, menopause, drugs.",
        options: [
          { t: "Secondary — generalised, nocturnal, new at 34 with fever and weight loss", ok: true, why: "Night sweats and late onset make it secondary.", ref: "Hyperhidrosis chapter [1]" },
          { t: "Primary — use stronger antiperspirant", ok: false, harm: 25, pit: "primary", why: "Primary sweating never occurs at night." },
          { t: "Anxiety", ok: false, harm: 15, why: "Anxiety is situational, not with weight loss and fever." },
          { t: "Compensatory sweating", ok: false, harm: 10, why: "He has had no sympathectomy." }
        ] },
      { type: "choose", tag: "Cause", q: "Cause?", sec: "ddx",
        teach: "TB, endocarditis, fungal infection: fever, night sweats, weight loss. Lymphoma: night sweats, nodes, spleen. Hyperthyroidism: tremor, tachycardia. Hypoglycaemia: insulin/sulfonylurea.",
        options: [
          { t: "Pulmonary tuberculosis", ok: true, why: "Xpert positive with cavity, nodes and fever.", ref: "Hyperhidrosis chapter [1]" },
          { t: "Hyperthyroidism", ok: false, harm: 10, why: "TSH is normal and there is no tremor." },
          { t: "Hypoglycaemia", ok: false, harm: 10, why: "He isn't diabetic; glucose normal." },
          { t: "Menopause", ok: false, harm: 10, why: "He is a 34-year-old man, so not menopause." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Secondary: treat the cause; stop/replace culprit drug. In a patient with night sweats, think TB first (Bhutan note).",
        options: [
          { t: "Start TB treatment through the national programme", ok: true, why: "Treat the cause of secondary sweating.", ref: "Hyperhidrosis chapter [1]" },
          { t: "Stop the aluminium chloride — it won't help", ok: true, why: "Antiperspirant doesn't treat secondary sweating." },
          { t: "Screen household contacts", ok: true, why: "STANDARD (not in chapter): TB contact screening." },
          { t: "Oral oxybutynin for the sweats", ok: false, harm: 20, pit: "anticho", why: "Treat the TB, not the symptom." }
        ] },
      { type: "choose", tag: "Sister", q: "His sister: palms drip since age 12, never at night, mother similar. First line?", sec: "drugs",
        teach: "Primary palmar hyperhidrosis: aluminium chloride 6–20% at night, wash off in the morning; nightly until controlled then once or twice weekly; not on broken, wet or freshly shaved skin. Then tap-water iontophoresis.",
        options: [
          { t: "Aluminium chloride 6–20% on dry skin at night, washed off in the morning", ok: true, why: "The chapter's first-line treatment.", ref: "Hyperhidrosis chapter [1][2]" },
          { t: "Sympathectomy first", ok: false, harm: 25, why: "Surgery is last, for severe refractory disease." },
          { t: "Apply to wet, broken skin in the morning", ok: false, harm: 15, why: "Use on dry skin at night." },
          { t: "TB treatment", ok: false, harm: 20, why: "Her pattern is primary — no TB features." }
        ] },
      { type: "choose", tag: "Ladder", q: "After aluminium chloride fails, which is correct?", sec: "populations",
        teach: "Tap-water iontophoresis for palms and soles; botulinum toxin (~5 months); oral anticholinergic (glycopyrrolate, oxybutynin) — dry mouth, retention; avoid in glaucoma, myasthenia; caution in older adults. Sympathectomy: pneumothorax, Horner, compensatory sweating.",
        options: [
          { t: "Tap-water iontophoresis, then botulinum toxin; sympathectomy only for severe refractory disease", ok: true, why: "The chapter's treatment ladder.", ref: "Hyperhidrosis chapter [1]" },
          { t: "Oral anticholinergic in someone with glaucoma", ok: false, harm: 25, pit: "anticho", why: "Avoid anticholinergics in glaucoma." },
          { t: "Sympathectomy has no side effects", ok: false, harm: 20, why: "It risks compensatory sweating and Horner syndrome." },
          { t: "Nothing else exists", ok: false, harm: 10, why: "Several further options exist." }
        ] }
    ],
    debrief: `<ul><li>Primary: focal, symmetric, onset ≤ 25, <b>never at night</b>, family history.</li>
      <li><b>Generalised or nocturnal sweating is secondary</b> — think TB first in Bhutan, then lymphoma, thyroid, hypoglycaemia, drugs.</li>
      <li>Primary ladder: aluminium chloride at night → iontophoresis → botulinum → oral anticholinergic → surgery.</li>
      <li>Anticholinergics: avoid in glaucoma, myasthenia; caution in older adults.</li></ul>`
  });

  /* ===================== 2. Melasma ===================== */
  add({
    id: "melasma-pregnant-steroid-cream-ochronosis", chapter: "melasma", chapterTitle: "Melasma (Facial Pigmentation)",
    title: "Dark cheeks in pregnancy — and a steroid cream", teaser: "A 29-year-old teacher, 20 weeks pregnant, has brown patches on both cheeks and forehead. For a year she has used a 'fairness' cream from the market, and the patches are darker with fine red veins. She asks for hydroquinone.", specialty: "Dermatology", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Sunscreen Is Treatment", diagnosis: "Melasma in pregnancy, worsened by unprescribed steroid cream",
    patient: "Woman, 29, 20 weeks pregnant", setting: "Dermatology OPD, JDWNRH",
    vitals: { Pattern: "centrofacial", Wood: "epidermal", Telangiectasia: "yes", Pregnancy: "20 weeks" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Steroid cream damage and unsafe pregnancy treatments accumulate." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Safe pregnancy care", stages: [5, 6] },
      { t: "After pregnancy", stages: [7] }
    ],
    pitfalls: [
      { id: "preg", t: "Hydroquinone, tretinoin or tranexamic acid in pregnancy." },
      { id: "steroid", t: "Continuing steroid creams." }
    ],
    intro: "<p>A 20-week pregnant woman with <b>symmetric facial brown patches</b>, worse on a market steroid cream.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, pregnancy, pill, thyroid, drugs, creams, sun", a: "<b>Started on the combined pill 2 years ago, worse this pregnancy; outdoor school duty; no thyroid symptoms; no antimalarials or minocycline; uses an unlabelled 'fairness' cream daily.</b>", k: "key", min: 1, why: "Ask about pregnancy, contraception, thyroid, drugs and all creams.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern, edges, Wood's light, skin damage", a: "<b>Symmetric light-brown patches on cheeks, forehead, upper lip with irregular edges; darker under Wood's light; thin skin with telangiectasia; no blue-black speckles.</b>", k: "key", min: 1, why: "Centrofacial pattern; Wood's light shows epidermal type; steroid damage signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical; TSH if thyroid symptoms", tier: 1, tat: 15, a: "<b>Clinical diagnosis; TSH not needed (no symptoms).</b>", k: "key", why: "Clinical diagnosis; thyroid disease is a trigger to ask about.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Melasma: symmetric brown patches with irregular edges on cheeks, forehead, nose, upper lip. Epidermal type: light brown, darker under Wood's light — responds to creams. Ochronosis: blue-black speckles after long hydroquinone/steroid creams. PIH follows previous lesions.",
        options: [
          { t: "Epidermal melasma, worsened by steroid cream", ok: true, why: "Symmetric centrofacial patches enhanced by Wood's light.", ref: "Melasma chapter (Merck)" },
          { t: "Exogenous ochronosis", ok: false, harm: 10, why: "No blue-black speckles yet." },
          { t: "Post-inflammatory hyperpigmentation", ok: false, harm: 10, why: "No preceding acne or eczema." },
          { t: "Drug pigmentation", ok: false, harm: 10, why: "No antimalarials, minocycline or amiodarone." }
        ] },
      { type: "choose", tag: "Steroid", q: "The 'fairness' cream?", sec: "manage",
        teach: "Stop all unprescribed steroid creams. Long-term steroid creams: thin skin, acne, red veins, worse pigment.",
        options: [
          { t: "Stop it — steroid creams thin skin, cause red veins and worsen pigment", ok: true, why: "The chapter lists these steroid harms.", ref: "Melasma chapter" },
          { t: "Continue — it lightens skin", ok: false, harm: 25, pit: "steroid", why: "It is causing the telangiectasia." },
          { t: "Switch to a stronger steroid", ok: false, harm: 30, pit: "steroid", why: "More steroid means more damage." },
          { t: "Use it twice daily", ok: false, harm: 25, pit: "steroid", why: "Long-term steroid use is harmful." }
        ] },
      { type: "choose", tag: "Pregnancy", q: "Which lightening options are allowed now?", sec: "drugs",
        teach: "Pregnancy: sunscreen and azelaic acid only — no hydroquinone, tretinoin or tranexamic acid.",
        options: [
          { t: "Sunscreen and azelaic acid only", ok: true, why: "The chapter's pregnancy-safe options.", ref: "Melasma chapter (Merck)" },
          { t: "Hydroquinone 4% nightly", ok: false, harm: 25, pit: "preg", why: "This is not allowed in pregnancy." },
          { t: "Triple combination cream with tretinoin", ok: false, harm: 25, pit: "preg", why: "Tretinoin is avoided in pregnancy." },
          { t: "Oral tranexamic acid", ok: false, harm: 25, pit: "preg", why: "This is not allowed in pregnancy." }
        ] },
      { type: "choose", tag: "Sun", multi: true, q: "Daily photoprotection — select all.", sec: "manage",
        teach: "Daily broad-spectrum SPF 50 tinted sunscreen (blocks visible light) every morning, reapplied every 2–3 h outdoors; wide-brimmed hat; avoid midday sun. At Bhutan's altitude UV is high even on cloudy days.",
        options: [
          { t: "Tinted broad-spectrum SPF 50 every morning", ok: true, why: "Tinted sunscreen also blocks visible light.", ref: "Melasma chapter (Merck)" },
          { t: "Reapply every 2–3 hours outdoors", ok: true, why: "Listed reapplication interval.", ref: "Melasma chapter" },
          { t: "Wide-brimmed hat; avoid midday sun, even when cloudy", ok: true, why: "UV is high at altitude even on cloudy days.", ref: "Melasma chapter (Bhutan note)" },
          { t: "Sunscreen only on sunny days", ok: false, harm: 15, why: "UV reaches the skin on cloudy days too." }
        ] },
      { type: "choose", tag: "After", q: "After delivery and breastfeeding, she wants lightening.", sec: "populations",
        teach: "Triple combination (hydroquinone 2–4% + tretinoin + mild steroid) nightly for about 8 weeks, then taper to 2–3 nights a week; not daily beyond 6 months. Stop triggers (change from combined pill). Relapse after treatment stops; sunscreen continues.",
        options: [
          { t: "Triple cream nightly ~8 weeks then taper; switch from the combined pill; sunscreen forever", ok: true, why: "The chapter's post-pregnancy plan.", ref: "Melasma chapter (Indian consensus)" },
          { t: "Triple cream daily for 2 years", ok: false, harm: 20, why: "Not daily beyond 6 months — ochronosis and steroid harm." },
          { t: "Stop sunscreen once clear", ok: false, harm: 15, why: "Melasma relapses each sunny season." },
          { t: "Restart the combined pill", ok: false, harm: 10, why: "The combined pill is a melasma trigger." }
        ] }
    ],
    debrief: `<ul><li>Symmetric centrofacial brown patches = melasma; triggers: sun, pregnancy, pill.</li>
      <li><b>Daily tinted SPF 50 is the cornerstone</b> — even on cloudy days at altitude.</li>
      <li><b>Pregnancy: sunscreen + azelaic acid only.</b> Stop steroid 'fairness' creams.</li>
      <li>Later: triple cream ~8 weeks then taper; never daily beyond 6 months.</li></ul>`
  });

  /* ===================== 3. Stasis dermatitis ===================== */
  add({
    id: "stasis-cook-both-shins-cream-allergy", chapter: "stasis-dermatitis", chapterTitle: "Stasis (Venous) Dermatitis",
    title: "Both shins red — 'bilateral cellulitis'?", teaser: "A 58-year-old hotel cook has itchy, scaly, brown-red skin on both shins with weeping patches. He has had three courses of antibiotics for 'bilateral cellulitis' and uses four different creams. Now the rash has sharp edges where he applies them.", specialty: "Dermatology", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Both Legs Not Cellulitis", diagnosis: "Stasis dermatitis from venous insufficiency, with allergic contact dermatitis to creams",
    patient: "Man, 58", setting: "Dermatology OPD, regional referral hospital",
    vitals: { Temp: "36.8", Legs: "both", ABPI: "1.0", Varicose: "yes" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated venous hypertension leads to ulcers." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat the cause", stages: [5, 6] },
      { t: "Complications", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "Treating stasis dermatitis as cellulitis." },
      { id: "creams", t: "Piling on sensitising creams." }
    ],
    intro: "<p>A cook with <b>itchy brown-red scaly shins on both legs</b>, repeated antibiotics, and four creams.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Standing, swelling, DVT, heart failure, creams, fever", a: "<b>Stands 12 h/day; ankles swell by evening, aching and heavy; DVT 10 years ago; no breathlessness; no fever; uses neomycin, lanolin, a 'numbing' cream and a steroid.</b>", k: "key", min: 1, why: "Long standing, prior DVT; creams with lanolin, antibiotics and anaesthetics are sensitisers.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Both legs, staining, ankle shape, pulses, temperature", a: "<b>Both shins: ill-defined red scaling, weeping crusts, brown haemosiderin staining, varicose veins; sharp-edged eczema where creams applied; narrowed hard ankles; not hot; pulses palpable.</b>", k: "key", min: 1, why: "Bilateral, brown staining, inverted bowling-pin legs; sharp edges suggest contact dermatitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ankle-brachial pressure index (arterial check before compression)", tier: 2, tat: 30, a: "<b>ABPI 1.0 both legs — no significant arterial disease.</b>", k: "key", why: "Check arterial supply first before compression.", sec: "manage" }
      ] },
      { type: "choose", tag: "Cellulitis?", q: "Bilateral cellulitis?", sec: "ddx",
        teach: "Cellulitis: usually one leg, hot, tender, fever — stasis is often both legs. Contact dermatitis to creams: sharp edges where applied.",
        options: [
          { t: "No — stasis dermatitis with contact allergy to creams", ok: true, why: "Both legs, not hot, no fever, sharp-edged cream reactions.", ref: "Stasis dermatitis chapter (Merck)" },
          { t: "Yes — fourth antibiotic course", ok: false, harm: 25, pit: "abx", why: "Cellulitis is usually one hot leg with fever." },
          { t: "DVT", ok: false, harm: 10, why: "This is chronic skin change, not acute swelling." },
          { t: "Psoriasis", ok: false, harm: 10, why: "Haemosiderin staining and venous signs point to stasis." }
        ] },
      { type: "choose", tag: "Creams", q: "His four creams?", sec: "drugs",
        teach: "Avoid multiple/OTC creams (lanolin, topical antibiotics, anaesthetics are sensitisers). Non-eroded dermatitis: mid-potency steroid (triamcinolone 0.1%). NEML: betamethasone 0.05%, white soft paraffin.",
        options: [
          { t: "Stop them; one mid-potency steroid on inflamed skin plus white soft paraffin", ok: true, why: "Avoid sensitisers; one steroid and a bland emollient.", ref: "Stasis dermatitis chapter (Merck)" },
          { t: "Add a fifth cream", ok: false, harm: 20, pit: "creams", why: "More creams, more contact allergy." },
          { t: "Keep neomycin and lanolin", ok: false, harm: 20, pit: "creams", why: "Both are common sensitisers." },
          { t: "Benzocaine 'numbing' cream for itch", ok: false, harm: 20, pit: "creams", why: "Topical anaesthetics sensitise." }
        ] },
      { type: "choose", tag: "Core", multi: true, q: "Core treatment — select all.", sec: "manage",
        teach: "Compression (stockings or bandages) once arterial disease excluded; elevate 3–4 times a day for ~15 min; avoid long standing; walk; lose weight. Weeping areas: hydrocolloid. Firm crepe bandaging if stockings unavailable.",
        options: [
          { t: "Compression stockings or firm bandaging (ABPI normal)", ok: true, why: "Compression is the core treatment once arteries are fine.", ref: "Stasis dermatitis chapter (Merck)" },
          { t: "Elevate legs 3–4 times daily for about 15 minutes; walk", ok: true, why: "Listed elevation and activity.", ref: "Stasis dermatitis chapter (Merck; MedlinePlus)" },
          { t: "Hydrocolloid dressing on weeping areas", ok: true, why: "Listed for weeping areas.", ref: "Stasis dermatitis chapter (Merck)" },
          { t: "Compression without checking pulses", ok: false, harm: 20, why: "Arterial disease must be excluded first." }
        ] },
      { type: "choose", tag: "Varicose", q: "Varicose veins visible. Next?", sec: "manage",
        teach: "Correct the cause; treat venous insufficiency. Varicose veins: refer for sclerotherapy, ablation or phlebectomy where suitable.",
        options: [
          { t: "Refer for varicose vein treatment (sclerotherapy, ablation or phlebectomy)", ok: true, why: "Treating venous insufficiency corrects the cause.", ref: "Stasis dermatitis chapter (MedlinePlus)" },
          { t: "Nothing helps veins", ok: false, harm: 10, why: "Vein procedures help suitable patients." },
          { t: "Long-term antibiotics", ok: false, harm: 20, pit: "abx", why: "No infection is present on examination." },
          { t: "Bed rest for months", ok: false, harm: 10, why: "Walking helps venous return." }
        ] },
      { type: "choose", tag: "Complications", scene: "<p>Months later he develops a <b>shallow ulcer above the inner ankle</b>, and later <b>one leg is hot, tender, with fever</b>.</p>", q: "Correct management?", sec: "populations",
        teach: "Ulcers (usually inner ankle): compresses, bland dressings (zinc oxide paste) or hydrocolloids. Cellulitis: oral antibiotic — cephalosporin or cloxacillin. Complications: ulcers, cellulitis, lipodermatosclerosis.",
        options: [
          { t: "Ulcer: bland dressing (zinc paste/hydrocolloid) + compression; true cellulitis: cloxacillin", ok: true, why: "The chapter's ulcer and cellulitis care.", ref: "Stasis dermatitis chapter (Merck)" },
          { t: "Antibiotics for every ulcer", ok: false, harm: 15, pit: "abx", why: "Antibiotics only for cellulitis." },
          { t: "Stop compression for good", ok: false, harm: 15, why: "Compression helps ulcers heal." },
          { t: "Neomycin cream on the ulcer", ok: false, harm: 20, pit: "creams", why: "Neomycin is a known contact sensitiser." }
        ] }
    ],
    debrief: `<ul><li>Itchy brown-red scaly <b>both</b> shins with staining = stasis dermatitis, not 'bilateral cellulitis'.</li>
      <li><b>Compression (after arterial check) + elevation</b>; one mid-potency steroid; hydrocolloid for weeping.</li>
      <li>Avoid sensitisers: lanolin, topical antibiotics, anaesthetics.</li>
      <li>Treat veins; ulcer: zinc paste/hydrocolloid; cellulitis: cloxacillin.</li></ul>`
  });

  /* ===================== 4. Radiation dermatitis ===================== */
  add({
    id: "radderm-breast-moist-peel-fold", chapter: "radiation-dermatitis", chapterTitle: "Radiation skin reactions",
    title: "Back from radiotherapy with weeping skin", teaser: "A 46-year-old woman has just returned from radiotherapy for breast cancer in India. A week after finishing, the skin under her breast and armpit is bright red with weeping, peeling patches. Her family has been applying toothpaste and turmeric.", specialty: "Oncology / Dermatology", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Foam for Moist Peel", diagnosis: "Grade 2 radiation dermatitis (moist desquamation in folds)",
    patient: "Woman, 46", setting: "Surgical OPD, district hospital",
    vitals: { Temp: "37.0", Grade: "2", Pus: "none", Pain: "4/10" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Irritants and infection turn moist peeling into ulcers." },
    objectives: [
      { t: "Grade it", stages: [3, 4] },
      { t: "Treat the skin", stages: [5, 6] },
      { t: "When to escalate", stages: [7] }
    ],
    pitfalls: [
      { id: "irritant", t: "Applying irritants to irradiated skin." },
      { id: "infection", t: "Missing infection." }
    ],
    intro: "<p>A woman <b>1 week after breast radiotherapy</b> with bright red, moist peeling skin in the fold.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timing, products, pain, fever, chemotherapy", a: "<b>Redness began 3 weeks into treatment, worse since finishing; toothpaste and turmeric applied; moderate pain; no fever; chemotherapy finished before radiotherapy.</b>", k: "key", min: 1, why: "Starts 2–3 weeks into treatment, peaks after the end; products can cause contact dermatitis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Extent, moist areas, ulcer, pus, spread", a: "<b>Bright redness over the treated field; patchy moist peeling in the inframammary fold and axilla; no ulcer, pus or spreading redness.</b>", k: "key", min: 1, why: "Grade by appearance; check for infection (pus, spreading).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Swab only if infection suspected", tier: 1, tat: 15, a: "<b>No pus or spread — no swab needed.</b>", k: "key", why: "Swab if infection.", sec: "invest" }
      ] },
      { type: "choose", tag: "Grade", q: "Grade?", sec: "glance",
        teach: "Grade 1: faint redness, dry peeling. Grade 2: bright redness, patchy moist peeling in folds. Grade 3: confluent moist peeling. Grade 4: ulceration, necrosis (RTOG-style).",
        options: [
          { t: "Grade 2", ok: true, why: "Bright redness with patchy moist peeling in folds.", ref: "Radiation dermatitis chapter (expert opinion)" },
          { t: "Grade 1", ok: false, harm: 10, why: "Grade 1 is faint redness with dry peeling." },
          { t: "Grade 4", ok: false, harm: 15, why: "No ulceration or necrosis." },
          { t: "Not radiation-related", ok: false, harm: 15, why: "It's in the treated field with typical timing." }
        ] },
      { type: "choose", tag: "Timing", q: "Why is it worse after finishing?", sec: "glance",
        teach: "Starts 2–3 weeks into treatment, peaks after the end (expert); peak 1–2 weeks after.",
        options: [
          { t: "Reactions peak 1–2 weeks after radiotherapy ends", ok: true, why: "The chapter's timing of the peak.", ref: "Radiation dermatitis chapter" },
          { t: "Radiation is still being given at home", ok: false, harm: 10, why: "Treatment has finished; the reaction lags." },
          { t: "It means the cancer has spread", ok: false, harm: 15, why: "This is the expected skin reaction." },
          { t: "It's an allergy to the radiotherapy", ok: false, harm: 10, why: "It's direct basal-cell damage." }
        ] },
      { type: "choose", tag: "Care", multi: true, q: "Skin care — select all.", sec: "manage",
        teach: "Wash gently; moisturise daily; itch: steroid cream (mometasone/betamethasone); moist: silicone foam dressings (Mepilex Lite-type) (MASCC 2023). Paracetamol for pain.",
        options: [
          { t: "Silicone foam dressing on the moist areas", ok: true, why: "MASCC recommends foam dressings for moist reactions.", ref: "Radiation dermatitis chapter (MASCC)" },
          { t: "Gentle washing and daily moisturiser", ok: true, why: "Wash gently; moisturise daily.", ref: "Radiation dermatitis chapter" },
          { t: "Paracetamol for pain; mild steroid cream for itchy intact skin", ok: true, why: "Listed analgesic and steroid use.", ref: "Radiation dermatitis chapter (MASCC)" },
          { t: "Continue toothpaste and turmeric", ok: false, harm: 20, pit: "irritant", why: "Products cause allergic contact dermatitis." }
        ] },
      { type: "choose", tag: "Infection", q: "If pus and spreading redness appeared?", sec: "drugs",
        teach: "Infection: pus, spreading — swab; cloxacillin (expert opinion).",
        options: [
          { t: "Swab and start cloxacillin", ok: true, why: "The chapter's infection management.", ref: "Radiation dermatitis chapter (expert opinion)" },
          { t: "Steroid cream only", ok: false, harm: 20, pit: "infection", why: "Infection needs antibiotics." },
          { t: "Ignore — expected", ok: false, harm: 20, pit: "infection", why: "Pus and spread mean infection." },
          { t: "Stop all dressings", ok: false, harm: 15, why: "Dressings still protect the skin." }
        ] },
      { type: "choose", tag: "Escalate", q: "When should the oncologist be contacted?", sec: "populations",
        teach: "Ulcer → oncologist. Grade 4: ulceration, necrosis. Head and neck: mucositis and nutrition issues alongside. Recall reaction with chemotherapy.",
        options: [
          { t: "Ulceration or necrosis (grade 4), or a recall reaction with later chemotherapy", ok: true, why: "Ulcers go to the oncologist.", ref: "Radiation dermatitis chapter" },
          { t: "Never — district care is enough for all", ok: false, harm: 20, why: "Ulcers need the oncologist." },
          { t: "Only if she wants cosmetic advice", ok: false, harm: 10, why: "Escalation is for ulceration." },
          { t: "For any faint redness", ok: false, harm: 10, why: "Grade 1 is managed locally." }
        ] }
    ],
    debrief: `<ul><li>Starts 2–3 weeks into radiotherapy; <b>peaks 1–2 weeks after</b> it ends.</li>
      <li>Grade: 1 dry, 2 patchy moist in folds, 3 confluent moist, 4 ulcer.</li>
      <li>Gentle wash, moisturiser, mild steroid; <b>silicone foam for moist</b>; no home irritants.</li>
      <li>Infection: swab + cloxacillin. Ulcer: oncologist.</li></ul>`
  });

  /* ===================== 5. Acanthosis nigricans ===================== */
  add({
    id: "an-abrupt-tripe-palms-older-gastric", chapter: "acanthosis-nigricans", chapterTitle: "Acanthosis Nigricans",
    title: "A dark velvety neck at 62 — suddenly", teaser: "A thin 62-year-old farmer developed dark velvety skin on his neck and armpits over 2 months. His palms have become thick and ridged. He has lost 8 kg and feels full quickly. A colleague says 'it's diabetes skin — start metformin'.", specialty: "Dermatology / Oncology", hue: 35, level: 3, diff: 5, band: 6,
    badge: "Sudden, Thin, Older", diagnosis: "Malignant acanthosis nigricans with tripe palms (gastric adenocarcinoma)",
    patient: "Man, 62, BMI 19", setting: "Medical OPD, JDWNRH",
    vitals: { BMI: "19", Weight: "-8 kg", HbA1c: "5.4%", Hb: "10.2" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A gastric cancer grows while the skin is blamed on diabetes." },
    objectives: [
      { t: "Common vs malignant", stages: [3, 4] },
      { t: "Find the cause", stages: [5, 6] },
      { t: "Drug and usual AN", stages: [7] }
    ],
    pitfalls: [
      { id: "metformin", t: "Assuming insulin resistance in malignant AN." },
      { id: "scrub", t: "Telling patients to scrub it off." }
    ],
    intro: "<p>A thin 62-year-old with <b>abrupt velvety darkening</b>, thick ridged palms, weight loss and early satiety.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Speed, weight, appetite, drugs, diabetes, family", a: "<b>Appeared over 2 months; 8 kg weight loss; early satiety; no steroids, nicotinic acid or insulin; no diabetes; no family history.</b>", k: "key", min: 1, why: "Red flag: sudden, thin, older; drug causes excluded.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Distribution, palms, nodes, abdomen", a: "<b>Velvety brown plaques neck, axillae, groin; thick velvety ridged palms (tripe palms); left supraclavicular node; epigastric fullness.</b>", k: "key", min: 1, why: "Tripe palms and widespread abrupt AN suggest malignancy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HbA1c; FBC; upper GI endoscopy", tier: 3, tat: 120, a: "<b>HbA1c 5.4%; Hb 10.2; endoscopy: ulcerated gastric mass — adenocarcinoma on biopsy.</b>", k: "key", why: "Check glucose; malignant AN is gastric adenocarcinoma in 60%.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Type", q: "Insulin resistance?", sec: "glance",
        teach: "Insulin resistance is commonest (obesity, T2DM, PCOS). Malignant (paraneoplastic): rare, abrupt; gastric adenocarcinoma in 60%; tripe palms. Red flag: sudden, thin, older.",
        options: [
          { t: "No — abrupt AN in a thin older man with tripe palms is malignant AN", ok: true, why: "Sudden, thin and older is the chapter's red flag.", ref: "AN chapter (DermNet)" },
          { t: "Yes — start metformin", ok: false, harm: 30, pit: "metformin", why: "He is thin with a normal HbA1c." },
          { t: "Familial AN", ok: false, harm: 10, why: "Familial AN starts in childhood." },
          { t: "Drug-induced", ok: false, harm: 10, why: "He takes none of the culprit drugs." }
        ] },
      { type: "choose", tag: "Search", q: "Where to look first?", sec: "invest",
        teach: "Malignant AN: gastric adenocarcinoma in 60%; find and treat the cancer.",
        options: [
          { t: "Upper GI endoscopy — gastric adenocarcinoma is the commonest cause", ok: true, why: "60% of malignant AN is gastric adenocarcinoma.", ref: "AN chapter (DermNet)" },
          { t: "Skin biopsy only", ok: false, harm: 15, why: "Find the cancer, not just confirm AN." },
          { t: "No tests — cosmetic", ok: false, harm: 25, why: "Weight loss and early satiety need endoscopy." },
          { t: "Thyroid scan", ok: false, harm: 10, why: "Gastric cancer is the main target." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Malignant AN: find and treat the cancer; skin often fades when the cause is treated. Explain it is not dirt, not infectious, scrubbing doesn't remove it.",
        options: [
          { t: "Refer for cancer staging and treatment", ok: true, why: "Treating the cancer is the mainstay.", ref: "AN chapter (DermNet)" },
          { t: "Explain the skin may fade if the cancer is treated", ok: true, why: "Skin often fades when the cause is treated.", ref: "AN chapter" },
          { t: "Explain it isn't dirt or infection and scrubbing won't help", ok: true, why: "The chapter's counselling (AAD).", ref: "AN chapter (AAD)" },
          { t: "Scrub with salicylic acid instead of investigating", ok: false, harm: 25, pit: "scrub", why: "Cosmetics don't replace finding the cancer." }
        ] },
      { type: "choose", tag: "Drugs", scene: "<p>A <b>30-year-old bodybuilder</b> injecting testosterone, and a man on <b>oral corticosteroids</b>, both develop AN.</p>", q: "Which types of AN are these, and what helps?", sec: "ddx",
        teach: "Drug-related AN: nicotinic acid, oral corticosteroids, oral contraceptives, insulin injections, testosterone, aripiprazole, fusidic acid ointment. Stop or change the suspected medicine with the prescriber. Autoimmune and familial types also exist.",
        options: [
          { t: "Drug-related AN — stop or change the medicine with the prescriber", ok: true, why: "Testosterone and oral steroids are listed culprit drugs.", ref: "AN chapter (DermNet; AAD)" },
          { t: "Malignant AN — endoscopy for both", ok: false, harm: 15, why: "A clear drug cause comes first in young people." },
          { t: "Familial AN", ok: false, harm: 10, why: "Familial AN starts in childhood." },
          { t: "Add more testosterone to clear it", ok: false, harm: 20, why: "Testosterone is itself a cause." }
        ] },
      
      { type: "choose", tag: "Common", scene: "<p>A <b>15-year-old</b> with BMI 30 has a dark velvety neck; mother thinks it's dirt.</p>", q: "Approach?", sec: "populations",
        teach: "Insulin resistance: weight loss, diet, exercise; metformin when indicated for pre-diabetes or diabetes. A dark neck in a school child is a cheap screening clue: weight, waist, BP, glucose. Not dirt, not infectious.",
        options: [
          { t: "Insulin-resistance AN: check glucose/HbA1c, BP, waist; weight loss and exercise; metformin if pre-diabetes", ok: true, why: "The chapter's insulin-resistance plan.", ref: "AN chapter (DermNet; Bhutan note)" },
          { t: "Scrub harder", ok: false, harm: 15, pit: "scrub", why: "It isn't dirt, so scrubbing won't help." },
          { t: "Endoscopy", ok: false, harm: 10, why: "No red flags in an obese teenager." },
          { t: "It's contagious — keep home from school", ok: false, harm: 20, why: "Acanthosis nigricans is not contagious." }
        ] }
    ],
    debrief: `<ul><li>Velvety dark neck/armpits = AN — <b>a sign, not a skin disease</b>.</li>
      <li>Commonest: insulin resistance → glucose/HbA1c, weight, BP; lifestyle ± metformin.</li>
      <li><b>Sudden, thin, older, tripe palms = malignant AN</b> → endoscopy (gastric in 60%).</li>
      <li>Not dirt, not contagious; scrubbing won't help.</li></ul>`
  });
})();
