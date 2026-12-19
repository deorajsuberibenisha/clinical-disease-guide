/* Clinical Quest cases, set 271 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — tendons and forefoot.
   A distal biceps rupture in an archer on ciprofloxacin, a new mother's de Quervain, a weaver's bunion with
   bursitis, a hammer-toe corn in a diabetic with neuropathy, and ball-of-foot pain that is early rheumatoid arthritis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are
   labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Distal biceps rupture ===================== */
  add({
    id: "biceps-distal-pop-hook-cipro-archer", chapter: "biceps-tendon", chapterTitle: "Biceps tendon problems (tendinopathy and rupture)",
    title: "A pop at the elbow lifting a sack", teaser: "A 48-year-old farmer and keen archer felt a pop at the front of his elbow lifting a heavy rice sack 2 days ago. There is bruising at the elbow crease and weak twisting of the forearm. He finished ciprofloxacin for a urine infection last week. The clinic told him to rest and see how it goes.", specialty: "Orthopaedics", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Hook Test", diagnosis: "Distal biceps tendon rupture",
    patient: "Man, 48", setting: "Orthopaedic OPD, regional referral hospital",
    vitals: { "Hook test": "abnormal", Bruising: "antecubital", Supination: "weak", Recent: "ciprofloxacin" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Distal repair becomes harder after a few weeks as the tendon retracts." },
    objectives: [
      { t: "Recognise distal rupture", stages: [3, 4] },
      { t: "Timely repair", stages: [5, 6] },
      { t: "Proximal and tendinopathy", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Delaying distal repair." },
      { id: "inject", t: "Injecting into tendon / quinolone." }
    ],
    intro: "<p>A <b>pop at the elbow</b> under load, antecubital bruising and weak supination after <b>ciprofloxacin</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mechanism, pop site, weakness, drugs, prior shoulder pain", a: "<b>Forced extension against a flexed elbow while lifting; pop at the elbow; weak twisting (screwdriver action); ciprofloxacin last week; no prior shoulder pain.</b>", k: "key", min: 1, why: "Distal rupture: forced extension against a flexed elbow; quinolones raise rupture risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bruising, hook test, supination, arm bulge", a: "<b>Antecubital bruising; hook test abnormal (no cord to hook); weak resisted supination; no upper-arm 'Popeye' bulge.</b>", k: "key", min: 1, why: "Distal: bruising at elbow, abnormal hook test.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound/MRI of distal biceps", tier: 3, tat: 240, a: "<b>Complete distal biceps tendon rupture with 3 cm retraction.</b>", k: "key", why: "Imaging confirms complete rupture before repair planning.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Which biceps problem?", sec: "glance",
        teach: "Tendinopathy: anterior shoulder pain, groove tenderness. Proximal (long head) rupture: older, Popeye bulge, conservative. Distal rupture: pop at elbow, eccentric load, men 40–60; hook test abnormal; urgent orthopaedics.",
        options: [
          { t: "Distal biceps rupture", ok: true, why: "Elbow pop, bruising and abnormal hook test.", ref: "Biceps chapter (reviews)" },
          { t: "Proximal long-head rupture", ok: false, harm: 15, pit: "wait", why: "No Popeye bulge; the pop was at the elbow." },
          { t: "Bicipital tendinopathy", ok: false, harm: 15, pit: "wait", why: "Tendinopathy causes shoulder pain, not an elbow pop." },
          { t: "Tennis elbow", ok: false, harm: 10, why: "Tennis elbow is lateral epicondyle pain." }
        ] },
      { type: "choose", tag: "Urgency", q: "Rest and see?", sec: "manage",
        teach: "Distal complete rupture: orthopaedic repair within weeks. Elbow pop → urgent ortho. Distal repair at JDWNRH and regional referral hospitals.",
        options: [
          { t: "No — urgent orthopaedic referral for repair within weeks", ok: true, why: "Distal ruptures need timely repair.", ref: "Biceps chapter (reviews)" },
          { t: "Rest for 3 months then review", ok: false, harm: 25, pit: "wait", why: "Retraction makes late repair difficult." },
          { t: "Sling and physiotherapy only", ok: false, harm: 20, pit: "wait", why: "That's for proximal rupture." },
          { t: "Steroid injection", ok: false, harm: 25, pit: "inject", why: "Not a treatment for rupture." }
        ] },
      { type: "choose", tag: "Quinolone", q: "What about the ciprofloxacin?", sec: "drugs",
        teach: "Quinolones raise rupture risk; avoid ciprofloxacin in tendon disease.",
        options: [
          { t: "Quinolones raise tendon rupture risk — record it and avoid them in future", ok: true, why: "The chapter warns about quinolones.", ref: "Biceps chapter (Merck)" },
          { t: "Irrelevant", ok: false, harm: 15, pit: "inject", why: "Quinolones are a known risk." },
          { t: "Restart ciprofloxacin", ok: false, harm: 20, pit: "inject", why: "Quinolones are avoided in tendon disease." },
          { t: "Quinolones strengthen tendons", ok: false, harm: 15, pit: "inject", why: "Quinolones weaken tendons, not strengthen." }
        ] },
      { type: "choose", tag: "Tendinopathy", multi: true, q: "His brother has bicipital tendinopathy — select all correct treatment.", sec: "manage",
        teach: "Tendinopathy: modify activity, progressive loading, ibuprofen short-term; steroid injection into the sheath only, short-term — not into the tendon.",
        options: [
          { t: "Modify activity and progressive loading physiotherapy", ok: true, why: "The chapter's tendinopathy plan.", ref: "Biceps chapter (Merck)" },
          { t: "Short-term ibuprofen", ok: true, why: "Listed short-term analgesia.", ref: "Biceps chapter (Merck)" },
          { t: "If injected, into the sheath only — never into the tendon", ok: true, why: "Listed injection safety rule.", ref: "Biceps chapter (Merck)" },
          { t: "Repeated injections into the tendon itself", ok: false, harm: 25, pit: "inject", why: "Injecting the tendon risks rupture." }
        ] },
      { type: "choose", tag: "Popeye", scene: "<p>A <b>70-year-old</b> with long-standing shoulder pain notices a 'Popeye' bulge in his upper arm after lifting.</p>", q: "Plan?", sec: "populations",
        teach: "Proximal rupture: sling for comfort, early movement — usually conservative. Older adults: proximal rupture, cuff tear.",
        options: [
          { t: "Proximal rupture — sling for comfort and early movement; check the rotator cuff", ok: true, why: "Proximal rupture is usually conservative; cuff tears coexist in older adults.", ref: "Biceps chapter (reviews)" },
          { t: "Urgent surgery within days", ok: false, harm: 15, why: "Proximal rupture is usually managed conservatively." },
          { t: "Steroid into the tendon", ok: false, harm: 20, pit: "inject", why: "Never inject into a tendon." },
          { t: "Ciprofloxacin", ok: false, harm: 15, pit: "inject", why: "Quinolones raise rupture risk." }
        ] }
    ],
    debrief: `<ul><li>Tendinopathy: anterior shoulder pain, groove tenderness — load, short NSAID, sheath injection only.</li>
      <li>Proximal rupture: Popeye bulge, older — conservative.</li>
      <li><b>Distal rupture: elbow pop, abnormal hook test → orthopaedic repair within weeks.</b></li>
      <li>Quinolones raise rupture risk; never inject into the tendon.</li></ul>`
  });

  /* ===================== 2. De Quervain ===================== */
  add({
    id: "dequervain-new-mother-finkelstein-spica", chapter: "hand-elbow-tendinopathy", chapterTitle: "Trigger Finger, De Quervain and Tennis Elbow",
    title: "Wrist pain lifting the baby", teaser: "A 30-year-old mother of a 3-month-old has 6 weeks of sharp pain on the thumb side of her right wrist when lifting the baby. A traditional healer massaged it. She fell on the hand a year ago. She is breastfeeding.", specialty: "Orthopaedics / Hand", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Thumb in Fist", diagnosis: "De Quervain tenosynovitis",
    patient: "Woman, 30", setting: "Orthopaedic OPD, district hospital",
    vitals: { Finkelstein: "positive", "Radial styloid": "tender above", Snuffbox: "not tender", "Night tingling": "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Pain limits baby care; poor injection technique risks tendon rupture." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Trigger finger", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Wrong diagnosis." },
      { id: "inject", t: "Unsafe injection." }
    ],
    intro: "<p>Thumb-side wrist pain in a <b>new mother</b>; positive Finkelstein.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Activity, site, tingling, trauma, other joints", a: "<b>Pain lifting the baby with thumb spread; thumb side of wrist; no night tingling; old fall a year ago, fully recovered; no other joint swelling.</b>", k: "key", min: 1, why: "Mothers lifting babies; exclude carpal tunnel, scaphoid, RA.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tenderness, Finkelstein, snuffbox, CMC grind, Phalen", a: "<b>Tender just above the radial styloid; Finkelstein (thumb in fist, ulnar deviation) sharply painful; snuffbox not tender; CMC grind negative; Phalen negative.</b>", k: "key", min: 1, why: "Finkelstein positive; exclude scaphoid, CMC OA, carpal tunnel.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis — no imaging", tier: 1, tat: 5, a: "<b>Clinical: de Quervain tenosynovitis.</b>", k: "key", why: "Clinical diagnosis — imaging not needed.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "De Quervain: APL + EPB in first dorsal compartment; pain over thumb side of wrist; Finkelstein positive. Common in mothers lifting babies.",
        options: [
          { t: "De Quervain tenosynovitis", ok: true, why: "Radial wrist pain with positive Finkelstein in a new mother.", ref: "Hand chapter [2]" },
          { t: "Scaphoid fracture", ok: false, harm: 15, pit: "miss", why: "The fall was a year ago; snuffbox not tender." },
          { t: "Carpal tunnel syndrome", ok: false, harm: 10, pit: "miss", why: "No night tingling; Phalen negative." },
          { t: "Thumb base OA", ok: false, harm: 10, pit: "miss", why: "The CMC grind test is negative." }
        ] },
      { type: "choose", tag: "Mechanism", q: "Explain what's happening.", sec: "patho",
        teach: "Repetitive load causes tendon degeneration and sheath thickening more than true inflammation.",
        options: [
          { t: "Sheath thickening around two thumb tendons from repetitive load", ok: true, why: "This is the chapter's stated mechanism.", ref: "Hand chapter" },
          { t: "A broken bone", ok: false, harm: 10, pit: "miss", why: "It is a tendon sheath problem." },
          { t: "Nerve compression", ok: false, harm: 10, pit: "miss", why: "That would be carpal tunnel." },
          { t: "Infection", ok: false, harm: 10, why: "It's degenerative, not infective." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Very mild: rest, warm soaks, NSAID. Steroid injection into the sheath + thumb spica splint — 60–80% improve; stop if strong resistance (needle in tendon — rupture risk). Surgical release if conservative care fails.",
        options: [
          { t: "Thumb spica splint and change the lifting technique", ok: true, why: "Splinting is part of first-line care.", ref: "Hand chapter [2]" },
          { t: "Steroid injection into the sheath — 60–80% improve", ok: true, why: "The chapter's injection success rate.", ref: "Hand chapter [2]" },
          { t: "Surgical release if conservative care fails", ok: true, why: "Surgery is the listed final option.", ref: "Hand chapter [2]" },
          { t: "More vigorous massage", ok: false, harm: 10, why: "Massage is not a listed treatment." }
        ] },
      { type: "choose", tag: "Injection", q: "During injection you feel strong resistance.", sec: "drugs",
        teach: "Stop if strong resistance — needle in tendon, rupture risk.",
        options: [
          { t: "Stop and reposition — the needle may be in the tendon", ok: true, why: "Injecting into tendon risks rupture.", ref: "Hand chapter [2]" },
          { t: "Push harder", ok: false, harm: 30, pit: "inject", why: "Forcing it injects the tendon." },
          { t: "Double the steroid dose", ok: false, harm: 25, pit: "inject", why: "Dose doesn't fix placement." },
          { t: "Inject into the joint instead", ok: false, harm: 15, pit: "inject", why: "The target is the tendon sheath." }
        ] },
      { type: "choose", tag: "Trigger", scene: "<p>Her <b>56-year-old mother with type 2 diabetes</b> wakes with her ring finger locked bent; it straightens with a painful snap; tender nodule at the palm crease.</p>", q: "Diagnosis and treatment?", sec: "populations",
        teach: "Trigger finger: flexor tendon nodule catching at the A1 pulley; diabetes and RA common. Splint, NSAID; steroid injection into the flexor tendon sheath (triamcinolone 20 mg most reliable); second injection if partial; A1 pulley release if persistent.",
        options: [
          { t: "Trigger finger — splint, then sheath injection (triamcinolone 20 mg); A1 release if it persists", ok: true, why: "The chapter's trigger-finger pathway and dose.", ref: "Hand chapter [1][4]" },
          { t: "Dupuytren's — wait", ok: false, harm: 10, why: "Dupuytren's causes painless cords, not snapping." },
          { t: "Triamcinolone 200 mg", ok: false, harm: 30, pit: "inject", why: "This is tenfold the 20 mg dose." },
          { t: "Immediate amputation", ok: false, harm: 30, why: "Amputation is grossly inappropriate." }
        ] }
    ],
    debrief: `<ul><li>De Quervain: thumb-side wrist pain, <b>Finkelstein positive</b>; common in new mothers.</li>
      <li>Splint, NSAID; sheath steroid + spica (60–80% improve); <b>stop on strong resistance</b>.</li>
      <li>Trigger finger: A1 nodule, diabetes; splint → triamcinolone 20 mg sheath → A1 release.</li>
      <li>Tennis elbow: rest, brace, eccentric exercises; surgery only after ≥ 1 year.</li></ul>`
  });

  /* ===================== 3. Hallux valgus ===================== */
  add({
    id: "bunion-weaver-red-bursa-wide-shoes", chapter: "hallux-valgus", chapterTitle: "Hallux Valgus — Bunion",
    title: "The painful bump and pointed shoes", teaser: "A 58-year-old woman who weaves and attends many festivals in pointed dress shoes has a painful bump on the inside of her big toe, now red and swollen. Her big toe overlaps the second. She asks for an operation so her feet look normal.", specialty: "Orthopaedics", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Wide Toe Box", diagnosis: "Hallux valgus with adventitial bursitis",
    patient: "Woman, 58", setting: "Orthopaedic OPD, JDWNRH",
    vitals: { Bump: "red, fluctuant", Fever: "none", "Big toe": "overlaps 2nd", Diabetes: "no" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued tight shoes worsen the bursitis and deformity." },
    objectives: [
      { t: "Diagnose and exclude", stages: [3, 4] },
      { t: "Conservative care", stages: [5, 6] },
      { t: "Surgery decisions", stages: [7] }
    ],
    pitfalls: [
      { id: "gout", t: "Missing gout/infection." },
      { id: "surgery", t: "Surgery for appearance." }
    ],
    intro: "<p>A <b>red swollen bunion</b> in tight pointed shoes; wants surgery for appearance.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Shoes, onset, family, sudden pain, fever, gout", a: "<b>Pointed festival shoes; slowly worsening bump over years; mother had bunions; red swelling over a week from rubbing; no sudden severe pain or fever; no gout.</b>", k: "key", min: 1, why: "Footwear, family history; exclude gout and sepsis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine standing and walking.", hint: "Each step takes about 1 minute.", items: [
        { t: "Deformity, bursa, joint movement, lesser toes, pulses, sensation", a: "<b>Big toe angled laterally overlapping 2nd; warm, red, movable fluctuant swelling over the medial bump; joint movement preserved; callus under 2nd metatarsal head; pulses and sensation normal.</b>", k: "key", min: 1, why: "Bursitis: warm red fluctuant swelling; check lesser toes, pulses, sensation.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Weight-bearing X-ray (only to grade or plan surgery)", tier: 2, tat: 60, a: "<b>HVA 32°, IMA 14° (normal HVA < 15°, IMA < 9°); joint space preserved.</b>", k: "key", why: "X-ray only to grade severity or plan surgery.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Red bump — what is it?", sec: "ddx",
        teach: "Bursitis: warm, red, cystic, movable, fluctuant medial swelling. Gout: sudden intensely painful hot red swollen joint — aspirate. Septic arthritis: hot swollen joint with fever — urgent aspiration.",
        options: [
          { t: "Adventitial bursitis over a bunion", ok: true, why: "Gradual, fluctuant, movable, joint movement preserved.", ref: "Hallux valgus chapter (Merck)" },
          { t: "Gout", ok: false, harm: 15, pit: "gout", why: "Gout is sudden and intensely painful in the joint." },
          { t: "Septic arthritis", ok: false, harm: 15, pit: "gout", why: "No fever; joint moves freely." },
          { t: "Hallux rigidus", ok: false, harm: 10, why: "Joint movement is preserved." }
        ] },
      { type: "choose", tag: "Severity", q: "Interpret HVA 32°, IMA 14°.", sec: "invest",
        teach: "Normal HVA < 15°, IMA < 9°.",
        options: [
          { t: "Both raised — significant hallux valgus (normal HVA < 15°, IMA < 9°)", ok: true, why: "The chapter's normal values.", ref: "Hallux valgus chapter" },
          { t: "Normal", ok: false, harm: 15, why: "Both angles exceed the normal values." },
          { t: "The X-ray decides on surgery alone", ok: false, harm: 15, pit: "surgery", why: "Symptoms decide, not angles." },
          { t: "IMA normal is under 30°", ok: false, harm: 10, why: "The normal IMA is under 9 degrees." }
        ] },
      { type: "choose", tag: "Conservative", multi: true, q: "Treatment now — select all.", sec: "manage",
        teach: "Wide toe-box shoes; avoid tight, pointed, high heels; bunion pads, toe spacers, orthotics; ibuprofen; bursitis: aspiration and glucocorticoid injection (triamcinolone 40 mg/mL + LA) — not if infection suspected.",
        options: [
          { t: "Wide toe-box shoes; stop pointed shoes", ok: true, why: "Footwear is the main treatment.", ref: "Hallux valgus chapter (Merck; Ray)" },
          { t: "Bunion pad and toe spacer", ok: true, why: "These are the listed protective aids.", ref: "Hallux valgus chapter" },
          { t: "Ibuprofen with food; aspirate/inject the bursa if infection excluded", ok: true, why: "Listed for pain and bursitis.", ref: "Hallux valgus chapter (Merck)" },
          { t: "Repeated steroid injections monthly", ok: false, harm: 15, why: "Avoid repeated injections." }
        ] },
      { type: "choose", tag: "Older", q: "She has kidney disease — choice of analgesic?", sec: "drugs",
        teach: "Ibuprofen: avoid in kidney disease, ulcer, late pregnancy. Paracetamol if NSAID unsuitable — safe first choice in older adults.",
        options: [
          { t: "Paracetamol rather than ibuprofen", ok: true, why: "NSAIDs are avoided in kidney disease.", ref: "Hallux valgus chapter" },
          { t: "Ibuprofen at high dose", ok: false, harm: 20, why: "NSAIDs harm diseased kidneys." },
          { t: "No analgesia", ok: false, harm: 10, why: "Paracetamol is a suitable analgesic." },
          { t: "Codeine long term", ok: false, harm: 15, why: "Not listed; dependence risk." }
        ] },
      { type: "choose", tag: "Surgery", q: "Her request for cosmetic surgery?", sec: "populations",
        teach: "Surgery for pain or walking difficulty despite conservative care, or can't wear wider shoes — not for appearance alone. Orthotics after surgery reduce recurrence.",
        options: [
          { t: "Surgery only if pain or walking difficulty persists after conservative care — not for looks", ok: true, why: "The chapter's surgical indication.", ref: "Hallux valgus chapter (Merck)" },
          { t: "Operate now for appearance", ok: false, harm: 20, pit: "surgery", why: "Appearance alone isn't an indication." },
          { t: "Surgery never helps", ok: false, harm: 10, why: "It helps persistent symptomatic cases." },
          { t: "Surgery cures permanently; no orthotics needed", ok: false, harm: 10, why: "Orthotics reduce recurrence." }
        ] }
    ],
    debrief: `<ul><li>Bunion: medial first metatarsal prominence; big toe angled laterally; tight shoes, genes.</li>
      <li>Red fluctuant medial swelling = bursitis; exclude gout and sepsis.</li>
      <li>Normal HVA &lt; 15°, IMA &lt; 9°; X-ray only for grading or surgery.</li>
      <li>Wide shoes, pads, spacers, NSAID; <b>surgery for pain/function — not appearance</b>.</li></ul>`
  });

  /* ===================== 4. Hammer toe diabetic ===================== */
  add({
    id: "hammer-diabetic-corn-ulcer-no-pain", chapter: "hammer-toe", chapterTitle: "Hammer Toe & Lesser Toe Deformities",
    title: "A corn that doesn't hurt", teaser: "A 64-year-old man with diabetes for 15 years has a bent second toe with a thick corn on top. Today there's a small dark blister under the corn and some discharge on his sock. He feels no pain. He has been cutting the corn with a razor blade.", specialty: "Diabetes / Podiatry", hue: 60, level: 3, diff: 5, band: 6,
    badge: "Painless Corn", diagnosis: "Hammer toe with corn ulcerating in a neuropathic diabetic foot",
    patient: "Man, 64", setting: "Diabetes clinic, regional referral hospital",
    vitals: { Sensation: "monofilament absent", Pulses: "palpable", Discharge: "yes", Fever: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A neuropathic ulcer can progress to infection and amputation." },
    objectives: [
      { t: "Recognise risk", stages: [3, 4] },
      { t: "Act on the ulcer", stages: [5, 6] },
      { t: "Prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "razor", t: "Self-cutting or tight shoes." },
      { id: "delay", t: "Delaying ulcer referral." }
    ],
    intro: "<p>A <b>painless corn</b> over a hammer toe with a <b>blister and discharge</b> in a neuropathic diabetic.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Footwear, self-care, pain, glucose, previous ulcers", a: "<b>Tight work boots; cuts the corn with a razor; no pain; HbA1c 9.5%; no previous ulcers.</b>", k: "key", min: 1, why: "Tight shoes and self-cutting; corns over hammer toes ulcerate without pain in diabetes.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Toe, corn, ulcer, sensation, pulses", a: "<b>Rigid hammer second toe; corn over PIP joint with an underlying 5 mm ulcer and serous discharge; no cellulitis; monofilament absent; pulses palpable.</b>", k: "key", min: 1, why: "Check sensation and pulses; look under the corn.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis; refer diabetic foot", tier: 1, tat: 30, a: "<b>Neuropathic ulcer under a hammer-toe corn.</b>", k: "key", why: "Hammer toe is a clinical diagnosis; the ulcer needs urgent care.", sec: "invest" }
      ] },
      { type: "choose", tag: "Deformity", q: "Which toe deformity?", sec: "glance",
        teach: "Hammer toe: PIP flexed, flexible then rigid Z; second toe most often. Claw: MTP hyperextended + PIP and DIP flexed, often neuropathic. Mallet: only DIP flexed.",
        options: [
          { t: "Hammer toe — PIP joint flexed", ok: true, why: "The corn sits over a flexed PIP joint of the second toe.", ref: "Hammer toe chapter [1]" },
          { t: "Mallet toe", ok: false, harm: 10, why: "Mallet toe flexes only the DIP joint." },
          { t: "Claw toe", ok: false, harm: 10, why: "Claw toes involve MTP hyperextension." },
          { t: "Bunion", ok: false, harm: 10, why: "A bunion affects the big toe." }
        ] },
      { type: "choose", tag: "Urgency", q: "The ulcer?", sec: "manage",
        teach: "Diabetes and neuropathy: daily foot checks; refer ulcers urgently. Corn over hammer toe in a diabetic: offload, podiatry, check sensation.",
        options: [
          { t: "Refer urgently to diabetic foot care; offload", ok: true, why: "The chapter says refer ulcers urgently.", ref: "Hammer toe chapter" },
          { t: "Keep cutting the corn", ok: false, harm: 25, pit: "razor", why: "Self-cutting caused damage." },
          { t: "Review in 3 months", ok: false, harm: 25, pit: "delay", why: "Diabetic foot ulcers need urgent care." },
          { t: "Tape the toe and send home", ok: false, harm: 20, pit: "delay", why: "The ulcer needs offloading and specialist care." }
        ] },
      { type: "choose", tag: "Footwear", multi: true, q: "Footwear and protection — select all.", sec: "manage",
        teach: "Wide, deep toe box; toe pads; taping/splinting (temporary); orthotics with metatarsal pads. Wide, soft shoes rather than tight work shoes.",
        options: [
          { t: "Wide, deep toe-box soft shoes instead of tight boots", ok: true, why: "The chapter's main footwear advice.", ref: "Hammer toe chapter [1]" },
          { t: "Toe pad to protect from the shoe", ok: true, why: "Listed protective measure.", ref: "Hammer toe chapter [1]" },
          { t: "Daily foot checks (he can't feel injury)", ok: true, why: "Daily checks are listed for neuropathy.", ref: "Hammer toe chapter" },
          { t: "Tight shoes to straighten the toe", ok: false, harm: 20, pit: "razor", why: "Tight shoes cause corns and ulcers." }
        ] },
      { type: "choose", tag: "Cause", q: "Which diseases cause lesser-toe deformity?", sec: "patho",
        teach: "Causes: footwear; biomechanics (long 2nd metatarsal, bunion); disease (RA, Charcot–Marie–Tooth, nerve disorders); congenital.",
        options: [
          { t: "Rheumatoid arthritis and nerve disorders such as Charcot–Marie–Tooth", ok: true, why: "The chapter's disease causes.", ref: "Hammer toe chapter [1]" },
          { t: "Asthma", ok: false, harm: 10, why: "This is not a listed cause of toe deformity." },
          { t: "Hypertension", ok: false, harm: 10, why: "This is not a listed cause of toe deformity." },
          { t: "Anaemia", ok: false, harm: 10, why: "This is not a listed cause of toe deformity." }
        ] },
      { type: "choose", tag: "Leprosy", scene: "<p>A <b>man with treated leprosy</b> has similar clawing and a painless corn.</p>", q: "Approach?", sec: "populations",
        teach: "Check the feet of people with diabetes or leprosy carefully — corns over hammer toes can ulcerate without pain.",
        options: [
          { t: "Same vigilance — check feet, protect, wide soft shoes, refer ulcers", ok: true, why: "The chapter names leprosy alongside diabetes.", ref: "Hammer toe chapter (Bhutan note)" },
          { t: "No risk once leprosy treated", ok: false, harm: 20, pit: "delay", why: "Nerve damage persists after cure." },
          { t: "Surgery first", ok: false, harm: 10, why: "Protection and conservative care first." },
          { t: "Cut the corn with a blade", ok: false, harm: 20, pit: "razor", why: "Cutting corns risks ulceration." }
        ] }
    ],
    debrief: `<ul><li>Hammer toe: PIP flexed, flexible → rigid; second toe; tight shoes.</li>
      <li><b>Diabetes or leprosy: corns ulcerate painlessly</b> — daily checks, urgent referral for ulcers.</li>
      <li>Wide deep toe box, toe pads, taping, orthotics; surgery if conservative care fails.</li>
      <li>Never self-cut corns.</li></ul>`
  });

  /* ===================== 5. Metatarsalgia — early RA ===================== */
  add({
    id: "metatarsalgia-several-mtp-morning-ra", chapter: "metatarsalgia", chapterTitle: "Metatarsalgia (Ball-of-Foot Pain)",
    title: "Pain like walking on pebbles", teaser: "A 42-year-old woman has 3 months of pain under the balls of both feet, 'like walking on pebbles', with an hour of morning stiffness. Her hands feel stiff too. She was given insoles for flat feet. Squeezing across her forefoot hurts.", specialty: "Rheumatology", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Squeeze the Forefoot", diagnosis: "Early rheumatoid arthritis presenting as metatarsalgia",
    patient: "Woman, 42", setting: "Medical OPD, JDWNRH",
    vitals: { "MTP squeeze": "painful both feet", "Morning stiffness": "1 hour", Hands: "MCP swelling", Fever: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated RA erodes joints within months." },
    objectives: [
      { t: "Spot the pattern", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "Mechanical causes", stages: [7] }
    ],
    pitfalls: [
      { id: "mech", t: "Treating as mechanical only." },
      { id: "inject", t: "Injecting infected joints." }
    ],
    intro: "<p>Bilateral ball-of-foot pain with <b>morning stiffness</b> and stiff hands.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Number of joints, stiffness, hands, psoriasis, gout", a: "<b>Both forefeet, several toes; 1 hour morning stiffness; hand stiffness and swelling; no psoriasis; no sudden red hot joint.</b>", k: "key", min: 1, why: "Several MTPs painful with morning stiffness = early RA.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "MTP tenderness, squeeze, hands, toes", a: "<b>Tender 2nd–4th MTPs both feet with painful squeeze; swollen MCPs and PIPs; no hammer toes; no single hot joint.</b>", k: "key", min: 1, why: "Several tender MTPs plus hand synovitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ESR/CRP, RF, anti-CCP, foot and hand X-rays", tier: 2, tat: 240, a: "<b>ESR 48, RF and anti-CCP positive; early MTP erosion on X-ray.</b>", k: "key", why: "Confirm inflammatory arthritis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Pattern", q: "Diagnosis?", sec: "glance",
        teach: "Early RA: several MTPs painful with morning stiffness. Single hot red swollen joint: infection until proven otherwise (gout likelier). Morton neuroma: burning between toes.",
        options: [
          { t: "Early rheumatoid arthritis", ok: true, why: "Several painful MTPs with morning stiffness and hand synovitis.", ref: "Metatarsalgia chapter (Merck)" },
          { t: "Flat-foot mechanical metatarsalgia", ok: false, harm: 20, pit: "mech", why: "Morning stiffness and hand swelling suggest inflammation." },
          { t: "Morton neuroma", ok: false, harm: 10, why: "Neuroma causes burning between toes, one foot." },
          { t: "Stress fracture", ok: false, harm: 10, why: "Bilateral, multiple joints, with hands." }
        ] },
      { type: "choose", tag: "Act", q: "Next?", sec: "manage",
        teach: "Inflammatory arthritis: treat RA/PsA.",
        options: [
          { t: "Rheumatology referral for early disease-modifying treatment", ok: true, why: "Inflammatory arthritis needs RA treatment.", ref: "Metatarsalgia chapter" },
          { t: "Insoles only", ok: false, harm: 20, pit: "mech", why: "Insoles don't stop erosions." },
          { t: "Steroid injection into each MTP", ok: false, harm: 15, why: "Systemic RA treatment is needed." },
          { t: "Reassure", ok: false, harm: 20, pit: "mech", why: "Erosions are already starting." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Other causes of metatarsalgia — match correctly (select all).", sec: "ddx",
        teach: "Lesser MTP overload (2nd MTP, hammer toe); hallux rigidus (stiff big toe); Morton neuroma (burning, Mulder); stress fracture (bone tenderness after increased walking); Freiberg (2nd metatarsal head, adolescent girls); fat-pad atrophy (older).",
        options: [
          { t: "Freiberg disease — 2nd metatarsal head in adolescent girls", ok: true, why: "This is a listed cause of metatarsalgia.", ref: "Metatarsalgia chapter (Merck)" },
          { t: "Stress fracture — bone tenderness after increased walking", ok: true, why: "This is a listed cause of metatarsalgia.", ref: "Metatarsalgia chapter (Merck)" },
          { t: "Fat-pad atrophy — older people with palpable bony heads", ok: true, why: "This is a listed cause of metatarsalgia.", ref: "Metatarsalgia chapter (Merck)" },
          { t: "Hallux rigidus causes burning between the 3rd and 4th toes", ok: false, harm: 10, why: "That describes Morton neuroma." }
        ] },
      { type: "choose", tag: "Hot joint", q: "A man has one hot, red, swollen 1st MTP.", sec: "ddx",
        teach: "One hot, red, swollen joint — infection until proven otherwise (gout likelier). Injection only into a non-infected joint.",
        options: [
          { t: "Treat as infection until proven otherwise — aspirate (gout is likelier)", ok: true, why: "The chapter's red-flag rule.", ref: "Metatarsalgia chapter" },
          { t: "Steroid injection now", ok: false, harm: 30, pit: "inject", why: "Never inject a possibly infected joint." },
          { t: "Metatarsal pad", ok: false, harm: 15, why: "Misses infection or gout." },
          { t: "Ignore", ok: false, harm: 20, why: "A hot joint needs aspiration." }
        ] },
      { type: "choose", tag: "Mechanical", scene: "<p>A <b>55-year-old shopkeeper</b> stands all day on hard floors in thin flat shoes; 2nd MTP is tender; no stiffness elsewhere.</p>", q: "Plan?", sec: "populations",
        teach: "Mechanical: foot orthoses with a metatarsal pad or bar; rocker-sole shoes; wide toe box; ibuprofen short courses; local glucocorticoid + LA into a non-infected joint; surgery if fails. Felt pad just behind the painful heads.",
        options: [
          { t: "Metatarsal pad just behind the painful heads, cushioned wide shoes, short ibuprofen", ok: true, why: "The chapter's mechanical treatment.", ref: "Metatarsalgia chapter (Merck; Bhutan note)" },
          { t: "Pad placed directly under the painful head", ok: false, harm: 10, why: "The pad goes just behind the heads." },
          { t: "Surgery first", ok: false, harm: 15, why: "Conservative care comes first." },
          { t: "Methotrexate", ok: false, harm: 20, pit: "mech", why: "No inflammatory arthritis." }
        ] }
    ],
    debrief: `<ul><li>Metatarsalgia = pain at the MTP joints; many causes.</li>
      <li><b>Several MTPs + morning stiffness = early RA</b> — refer for DMARDs.</li>
      <li>One hot joint = infection until proven otherwise (gout likelier); inject only non-infected joints.</li>
      <li>Mechanical: metatarsal pad behind the heads, rocker soles, wide shoes.</li></ul>`
  });
})();
