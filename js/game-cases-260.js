/* Clinical Quest cases, set 260 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — hands and feet.
   Repeated heel injections for plantar fasciitis (with a spondyloarthritis clue), Morton neuroma vs stress fracture,
   cubital tunnel with wasting (refer, don't wait), tarsal tunnel with rest pain and diabetes, and Dupuytren's
   contracture with alcohol-related liver disease. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Plantar fasciitis ===================== */
  add({
    id: "pf-teacher-third-injection-young-man-back", chapter: "plantar-fasciitis", chapterTitle: "Plantar Fasciitis (Heel Pain)",
    title: "A third heel injection?", teaser: "Aum Dema, a 48-year-old teacher with BMI 30, has stabbing heel pain with her first morning steps for 2 months. A private clinic has injected her heel twice and wants to do a third. Her 24-year-old nephew has pain in both heels and morning back stiffness.", specialty: "Orthopaedics / Rheumatology", hue: 120, level: 3, diff: 5, band: 6,
    badge: "Stretch Before Steroid", diagnosis: "Plantar fasciitis (nephew: possible spondyloarthritis)",
    patient: "Woman, 48 (and nephew, 24)", setting: "Orthopaedic OPD, regional referral hospital",
    vitals: { BMI: "30", Dorsiflexion: "< 10°", "Night pain": "none", Swelling: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Repeated steroid risks fascia rupture and fat-pad atrophy." },
    objectives: [
      { t: "Diagnose clinically", stages: [3, 4] },
      { t: "Treat in steps", stages: [5, 6] },
      { t: "Atypical heel pain", stages: [7] }
    ],
    pitfalls: [
      { id: "inject", t: "Repeated steroid injections." },
      { id: "spur", t: "Blaming a heel spur." }
    ],
    intro: "<p>A 48-year-old teacher with <b>first-step morning heel pain</b>, already injected twice.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain timing, standing, shoes, night pain, injections", a: "<b>Stabbing inner heel pain with first steps, easing in 10 minutes, back by evening; stands all day; flat slippers at home; no night pain or numbness; two injections in 6 weeks.</b>", k: "key", min: 1, why: "First-step pain easing in 5–10 min; no night pain or numbness.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Heel tenderness, windlass, calf, swelling", a: "<b>Tender at the inner front of the heel; pain on pulling the big toe up; ankle dorsiflexion < 10° with knee straight; no swelling or bruising.</b>", k: "key", min: 1, why: "Inner heel tenderness, windlass test, tight calf.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None needed (clinical); imaging only if not better after 3 months or red flags", tier: 1, tat: 10, a: "<b>Old clinic X-ray shows a heel spur.</b>", k: "key", why: "Imaging only after 3 months or red flags.", sec: "invest" }
      ] },
      { type: "choose", tag: "Spur", q: "The clinic blamed the heel spur. Right?", sec: "patho",
        teach: "A heel spur on X-ray is common in people without pain; neither needed for diagnosis nor the cause. Degeneration rather than inflammation at the heel attachment.",
        options: [
          { t: "No — spurs are common without pain and don't cause it", ok: true, why: "The chapter says spurs are neither diagnostic nor causal.", ref: "Plantar fasciitis chapter (Merck)" },
          { t: "Yes — remove the spur surgically", ok: false, harm: 25, pit: "spur", why: "The spur is an incidental finding." },
          { t: "Yes — inject the spur", ok: false, harm: 20, pit: "spur", why: "The spur isn't the cause." },
          { t: "Spur proves arthritis", ok: false, harm: 10, why: "Spurs are common in healthy people." }
        ] },
      { type: "choose", tag: "Risks", multi: true, q: "Her risk factors — select all.", sec: "glance",
        teach: "BMI over 27 (OR ~3.7); limited dorsiflexion/tight calf (greatest risk); prolonged standing on hard surfaces; flat slippers, sedentary life.",
        options: [
          { t: "BMI 30", ok: true, why: "BMI over 27 is a listed risk.", ref: "Plantar fasciitis chapter (AFP)" },
          { t: "Tight calf (< 10° dorsiflexion)", ok: true, why: "The greatest risk in non-athletes.", ref: "Plantar fasciitis chapter (AFP)" },
          { t: "Standing all day; flat slippers", ok: true, why: "Prolonged standing and poor footwear are listed.", ref: "Plantar fasciitis chapter (Merck)" },
          { t: "Being a teacher's age of 48 means surgery", ok: false, harm: 10, why: "Age isn't an indication for surgery." }
        ] },
      { type: "choose", tag: "Treat", q: "First 6–12 weeks?", sec: "manage",
        teach: "Stretching three times a day (plantar fascia and calf); supportive cushioned shoes, heel cup/arch support, no barefoot or flat slippers; ice massage; ibuprofen 400 mg 8-hourly with food 1–2 weeks; weight loss. 80% improve within 12 months.",
        options: [
          { t: "Calf and fascia stretches 3×/day, cushioned shoes and heel cup, ice, short ibuprofen course, weight loss", ok: true, why: "The chapter's first-line package.", ref: "Plantar fasciitis chapter (Merck; AFP)" },
          { t: "Third steroid injection", ok: false, harm: 25, pit: "inject", why: "Steroid is short-term with rupture and fat-pad risk." },
          { t: "Surgery now", ok: false, harm: 25, why: "Surgery is a last resort after 6–12 months." },
          { t: "Ibuprofen 4,000 mg 8-hourly", ok: false, harm: 30, why: "This is tenfold the 400 mg dose." }
        ] },
      { type: "choose", tag: "Injection", q: "When is a steroid injection reasonable?", sec: "drugs",
        teach: "Not better after 6–12 weeks: physiotherapy, night splint, consider a single corticosteroid injection by a trained clinician (short-term benefit; risk of fascia rupture, fat-pad atrophy). 6–12 months: cast, shock-wave, partial release last resort.",
        options: [
          { t: "Possibly a single injection after 6–12 weeks of failed stretching — not repeated", ok: true, why: "The chapter limits injection to a single one.", ref: "Plantar fasciitis chapter (Merck; AFP)" },
          { t: "Monthly injections until cured", ok: false, harm: 25, pit: "inject", why: "Repeated injections risk rupture." },
          { t: "Injection before any stretching", ok: false, harm: 20, pit: "inject", why: "Stretching and footwear come first." },
          { t: "Never under any circumstances", ok: false, harm: 10, why: "A single injection is an option." }
        ] },
      { type: "choose", tag: "Nephew", q: "Nephew, 24: both heels painful plus morning back stiffness.", sec: "ddx",
        teach: "Spondyloarthritis (ankylosing spondylitis, reactive, psoriatic arthritis): think if bilateral or young man with back pain. Sudden pop with bruising suggests fascia rupture. Night pain or swelling are red flags for imaging.",
        options: [
          { t: "Think spondyloarthritis — assess the spine and refer to rheumatology", ok: true, why: "Bilateral heel pain in a young man with back stiffness.", ref: "Plantar fasciitis chapter (Merck)" },
          { t: "Steroid into both heels", ok: false, harm: 20, pit: "inject", why: "Look for the systemic cause first." },
          { t: "It's just flat feet", ok: false, harm: 15, why: "Back stiffness points to spondyloarthritis." },
          { t: "Reassure — he's young", ok: false, harm: 15, why: "Young age with back pain is the clue." }
        ] }
    ],
    debrief: `<ul><li>First-step inner heel pain easing in minutes = plantar fasciitis; <b>clinical diagnosis</b>; spur is incidental.</li>
      <li>Stretch 3×/day, cushioned shoes, ice, short ibuprofen, weight loss; 80% better in a year.</li>
      <li><b>One</b> steroid injection at most after 6–12 weeks — rupture and fat-pad risk.</li>
      <li>Bilateral heel pain in a young man with back stiffness → spondyloarthritis.</li></ul>`
  });

  /* ===================== 2. Morton neuroma ===================== */
  add({
    id: "morton-heels-burning-toes-vs-stress", chapter: "morton-neuroma", chapterTitle: "Morton (Interdigital) Neuroma",
    title: "A pebble in the shoe", teaser: "A 42-year-old bank officer who wears pointed high heels has burning pain shooting into her 3rd and 4th toes, like walking on a pebble, relieved by taking her shoe off. A surgeon has offered excision of the 'tumour'.", specialty: "Orthopaedics", hue: 160, level: 3, diff: 5, band: 6,
    badge: "Shoes Before Scalpel", diagnosis: "Morton (interdigital) neuroma, third web space",
    patient: "Woman, 42", setting: "Orthopaedic OPD, JDWNRH",
    vitals: { "Web space": "3rd tender", Mulder: "click", "MT head": "not tender", Swelling: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Unnecessary surgery risks stump neuroma." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Stepwise treatment", stages: [5, 6] },
      { t: "Surgery timing", stages: [7] }
    ],
    pitfalls: [
      { id: "surgery", t: "Surgery before conservative care." },
      { id: "dose", t: "Injection dose or technique error." }
    ],
    intro: "<p>Burning pain into the 3rd–4th toes, <b>pebble-in-shoe</b>, relieved by removing pointed high heels.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain type, shoes, relief, marching/running, swelling", a: "<b>Burning, shooting pain into 3rd and 4th toes with numbness; worse in pointed heels; relief on removing shoe and rubbing the forefoot; no recent marching or new running; no swelling.</b>", k: "key", min: 1, why: "Burning radiating pain relieved by removing shoes; exclude stress fracture.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Web space, metatarsal heads, Mulder squeeze", a: "<b>Tender in the 3rd web space, not over the metatarsal heads; painful click on squeezing the forefoot (Mulder); no visible lump or bony tenderness.</b>", k: "key", min: 1, why: "Web-space tenderness and Mulder click; bone tenderness suggests stress fracture.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical; X-ray if bony tenderness", tier: 1, tat: 15, a: "<b>No bony tenderness — clinical diagnosis.</b>", k: "key", why: "Stress fracture has point bone tenderness; X-ray/bone scan.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis — and is it a tumour?", sec: "glance",
        teach: "Interdigital neuroma: benign perineural fibrosis — a misnomer, not a neoplasm. Third web space most often; women 30–60; constrictive footwear.",
        options: [
          { t: "Morton neuroma — perineural fibrosis, not a true tumour", ok: true, why: "The chapter stresses it isn't a neoplasm.", ref: "Morton chapter (Merck; AAOS)" },
          { t: "A malignant nerve tumour", ok: false, harm: 20, pit: "surgery", why: "It is benign perineural fibrosis." },
          { t: "Metatarsal stress fracture", ok: false, harm: 10, why: "No bony tenderness or swelling." },
          { t: "Plantar fasciitis", ok: false, harm: 10, why: "Fasciitis is heel pain, not forefoot pain." }
        ] },
      { type: "choose", tag: "Step 1", multi: true, q: "Step 1 — select all.", sec: "manage",
        teach: "Wide toe box, low heel, cushioned sole; metatarsal pad just behind the metatarsal heads; rest, ice, ibuprofen for limited periods.",
        options: [
          { t: "Wide toe box, low-heeled cushioned shoes", ok: true, why: "Footwear change is step 1.", ref: "Morton chapter (Merck; AAOS)" },
          { t: "Metatarsal pad just behind the metatarsal heads", ok: true, why: "This is the listed metatarsal pad placement.", ref: "Morton chapter" },
          { t: "Short courses of ibuprofen and ice", ok: true, why: "Listed for limited periods.", ref: "Morton chapter" },
          { t: "Keep wearing the pointed heels", ok: false, harm: 20, why: "Constrictive shoes cause it." }
        ] },
      { type: "choose", tag: "Injection", q: "Still painful after footwear change. Next?", sec: "drugs",
        teach: "Local anaesthetic alone can settle early cases. Persistent: triamcinolone 40 mg/mL with local anaesthetic into the web space, needle at 45° from the dorsal side at the MTP level; short-term relief in 50–70%. Ablation 70–80%.",
        options: [
          { t: "Web-space injection of triamcinolone 40 mg/mL with local anaesthetic from the dorsal side", ok: true, why: "Injection is the chapter's step 2.", ref: "Morton chapter (Merck; AAOS)" },
          { t: "Triamcinolone 400 mg/mL", ok: false, harm: 30, pit: "dose", why: "Tenfold the NEML 40 mg/mL concentration." },
          { t: "Inject into the sole through the weight-bearing pad", ok: false, harm: 15, pit: "dose", why: "The chapter says dorsal approach at 45°." },
          { t: "Excision now", ok: false, harm: 25, pit: "surgery", why: "Surgery is step 3, after injection." }
        ] },
      { type: "choose", tag: "Expect", q: "What should she expect from injection?", sec: "manage",
        teach: "Short-term relief in about 50–70% (AAOS). Repeat cautiously. Ablation where available 70–80% success.",
        options: [
          { t: "Short-term relief in about half to two-thirds; ablation is another option", ok: true, why: "The chapter's response figures.", ref: "Morton chapter (AAOS)" },
          { t: "Guaranteed permanent cure", ok: false, harm: 15, why: "Relief is often short-term." },
          { t: "It never works", ok: false, harm: 10, why: "About 50–70% get short-term relief." },
          { t: "Monthly injections for years", ok: false, harm: 20, why: "Injections should be repeated cautiously." }
        ] },
      { type: "choose", tag: "Surgery", q: "When is surgery right, and what are its risks?", sec: "populations",
        teach: "Symptoms persisting 3–6 months despite the above: decompression or neurectomy; 80–95% long-term success; 5–20% recurrence; stump neuroma possible. Stiff-soled shoe post-op; normal shoes by ~4 weeks.",
        options: [
          { t: "After 3–6 months of failed conservative care; 80–95% success, recurrence or stump neuroma possible", ok: true, why: "The chapter's surgical timing and outcomes.", ref: "Morton chapter (AAOS; Merck)" },
          { t: "At the first visit", ok: false, harm: 25, pit: "surgery", why: "Conservative care must come first." },
          { t: "Surgery has no risks", ok: false, harm: 15, why: "Recurrence and stump neuroma occur." },
          { t: "Never", ok: false, harm: 10, why: "Surgery helps refractory cases." }
        ] }
    ],
    debrief: `<ul><li>Burning pain to toes, pebble feeling, relief on removing shoes, web-space tenderness, Mulder click.</li>
      <li><b>Fibrosis, not a tumour.</b> Bony tenderness → think stress fracture.</li>
      <li>Wide low shoes + metatarsal pad → injection (triamcinolone 40 mg/mL, dorsal) → surgery after 3–6 months.</li>
      <li>Surgery 80–95% success; recurrence and stump neuroma possible.</li></ul>`
  });

  /* ===================== 3. Cubital tunnel ===================== */
  add({
    id: "cubital-driver-elbow-window-wasting", chapter: "ulnar-neuropathy-cubital", chapterTitle: "Ulnar Neuropathy (Cubital Tunnel Syndrome)",
    title: "Numb little finger and a wasted hand", teaser: "A 50-year-old taxi driver who rests his elbow on the window has numb little and ring fingers for a year. Now he drops coins and the web between thumb and index finger looks hollow. He was told to 'wait another 6 months'.", specialty: "Orthopaedics / Neurology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Wasting Means Refer", diagnosis: "Ulnar neuropathy at the elbow (cubital tunnel) with motor loss",
    patient: "Man, 50", setting: "Orthopaedic OPD, JDWNRH",
    vitals: { Sensation: "little + ulnar ring, back of hand", Pinch: "weak", "1st DI": "wasted", HbA1c: "pending" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Established wasting recovers poorly; every month counts." },
    objectives: [
      { t: "Localise", stages: [3, 4] },
      { t: "Refer, don't wait", stages: [5, 6] },
      { t: "Early cases", stages: [7] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting with motor signs." },
      { id: "local", t: "Mislocalising the lesion." }
    ],
    intro: "<p>A taxi driver with <b>numb ulnar fingers</b>, now <b>weak pinch and first dorsal interosseous wasting</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Posture, sleep, fractures, neck pain, diabetes, alcohol", a: "<b>Elbow on the car window daily; sleeps with arms bent; childhood elbow fracture; no neck pain; diabetes not known; occasional alcohol.</b>", k: "key", min: 1, why: "Leaning, prolonged flexion, old fracture; diabetes contributes; neck pain suggests radiculopathy.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sensation incl. back of hand, Tinel at elbow, pinch, wasting, claw, neck", a: "<b>Reduced sensation little finger, ulnar ring finger and ulnar back of hand; Tinel behind medial epicondyle; weak pinch; first dorsal interosseous wasted; early ulnar claw; neck normal; medial forearm sensation normal.</b>", k: "key", min: 1, why: "Back-of-hand loss localises to the elbow; wasting and claw are late motor signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Nerve conduction studies (before surgery); HbA1c", tier: 3, tat: 240, a: "<b>NCS: slowing across the elbow with axonal loss. HbA1c 7.1%.</b>", k: "key", why: "Nerve conduction if unclear or before surgery; diabetes contributes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Localise", q: "Where is the lesion?", sec: "ddx",
        teach: "Numb back of hand (ulnar side) = elbow lesion; Guyon canal (wrist) spares back-of-hand sensation. C8–T1 radiculopathy: neck pain, medial forearm sensory loss, reflex change.",
        options: [
          { t: "Elbow (cubital tunnel) — back-of-hand sensation is lost", ok: true, why: "Dorsal ulnar hand loss localises above the wrist.", ref: "Ulnar neuropathy chapter (Merck)" },
          { t: "Wrist (Guyon canal)", ok: false, harm: 15, pit: "local", why: "Guyon lesions spare the back of the hand." },
          { t: "C8–T1 radiculopathy", ok: false, harm: 10, pit: "local", why: "No neck pain or medial forearm loss." },
          { t: "Carpal tunnel", ok: false, harm: 15, pit: "local", why: "That's the median nerve — thumb to ring finger." }
        ] },
      { type: "choose", tag: "Wait?", q: "Wait another 6 months?", sec: "manage",
        teach: "Surgery: decompression when conservative care fails, or with weakness or wasting. Sensation recovers better than established wasting — do not delay referral once motor signs appear.",
        options: [
          { t: "No — wasting and weakness need decompression referral now", ok: true, why: "The chapter says don't delay once motor signs appear.", ref: "Ulnar neuropathy chapter (Merck)" },
          { t: "Yes — wait 6 months with a splint only", ok: false, harm: 25, pit: "wait", why: "Wasting recovers poorly the longer it lasts." },
          { t: "Wait until the claw is complete", ok: false, harm: 30, pit: "wait", why: "Waiting for a full claw is far too late." },
          { t: "Steroid injection into the nerve", ok: false, harm: 25, why: "Not a listed treatment; risks nerve injury." }
        ] },
      { type: "choose", tag: "Meanwhile", multi: true, q: "Meanwhile — select all.", sec: "manage",
        teach: "Night splint holding the elbow at ~45° extension (towel works); elbow pad by day; stop leaning; avoid prolonged bending (phones, sleeping, driving with elbow on window). Neuropathic pain: gabapentin or pregabalin (not NEML); amitriptyline. Treat diabetes.",
        options: [
          { t: "Night splint at ~45° extension (a towel works)", ok: true, why: "This is the listed night splint position.", ref: "Ulnar neuropathy chapter (Merck; Bhutan note)" },
          { t: "Stop resting the elbow on the car window", ok: true, why: "Avoid leaning on the elbow.", ref: "Ulnar neuropathy chapter" },
          { t: "Control diabetes; gabapentin if neuropathic pain", ok: true, why: "Diabetes contributes; gabapentin is listed.", ref: "Ulnar neuropathy chapter (MedlinePlus)" },
          { t: "Sleep with elbows fully bent", ok: false, harm: 15, why: "Flexion narrows the tunnel." }
        ] },
      { type: "choose", tag: "Outcome", q: "What should he expect after surgery?", sec: "populations",
        teach: "Sensation recovers better than established wasting. Decompression ± anterior transposition or medial epicondylectomy.",
        options: [
          { t: "Numbness often improves; established wasting may not fully recover", ok: true, why: "The chapter contrasts sensory and motor recovery.", ref: "Ulnar neuropathy chapter (Merck)" },
          { t: "Full muscle recovery guaranteed", ok: false, harm: 15, why: "Established wasting may persist." },
          { t: "Surgery makes it worse always", ok: false, harm: 10, why: "Decompression usually helps." },
          { t: "Nothing will change", ok: false, harm: 10, why: "Sensation often recovers." }
        ] },
      { type: "choose", tag: "Early", scene: "<p>A <b>30-year-old</b> clerk has intermittent little-finger tingling with the elbow bent; no weakness.</p>", q: "Plan?", sec: "populations",
        teach: "Conservative: night splint, elbow pad, avoid leaning and prolonged flexion, occupational therapy. Refer: weakness, wasting, or no better after conservative care.",
        options: [
          { t: "Conservative care: night splint, elbow pad, posture change; refer if weakness or no improvement", ok: true, why: "Sensory-only early disease starts conservatively.", ref: "Ulnar neuropathy chapter (Merck; MedlinePlus)" },
          { t: "Immediate surgery", ok: false, harm: 20, pit: "wait", why: "There are no motor signs yet." },
          { t: "Nothing — ignore it", ok: false, harm: 10, why: "Conservative measures help." },
          { t: "Cast the elbow bent at 90°", ok: false, harm: 15, why: "Flexion worsens compression." }
        ] }
    ],
    debrief: `<ul><li>Numb little/ulnar ring finger + <b>back-of-hand loss = elbow</b>; Guyon spares the back.</li>
      <li>Early: night splint ~45° extension, elbow pad, stop leaning.</li>
      <li><b>Weakness or wasting → refer for decompression now</b>; wasting recovers poorly.</li>
      <li>Check diabetes; gabapentin for neuropathic pain.</li></ul>`
  });

  /* ===================== 4. Tarsal tunnel ===================== */
  add({
    id: "tarsal-burning-sole-rest-pain-diabetes", chapter: "tarsal-tunnel-syndrome", chapterTitle: "Tarsal Tunnel Syndrome",
    title: "'Plantar fasciitis' that hurts at night", teaser: "A 52-year-old woman has burning, tingling pain from behind her inner ankle into the sole and toes of one foot, worse on walking and now at rest and at night. She has had 3 months of plantar fasciitis treatment. She is overweight and has never had her sugar checked.", specialty: "Orthopaedics / Neurology", hue: 140, level: 3, diff: 5, band: 6,
    badge: "Rest Pain Isn't Fasciitis", diagnosis: "Tarsal tunnel syndrome (with newly found diabetes)",
    patient: "Woman, 52", setting: "Orthopaedic OPD, regional referral hospital",
    vitals: { Tinel: "below medial malleolus +", Sole: "numb", HbA1c: "8.0%", Arch: "flat" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Ongoing compression leads to foot muscle weakness." },
    objectives: [
      { t: "Distinguish from fasciitis", stages: [3, 4] },
      { t: "Investigate and treat", stages: [5, 6] },
      { t: "Surgery", stages: [7] }
    ],
    pitfalls: [
      { id: "pf", t: "Calling neuropathic rest pain plantar fasciitis." },
      { id: "inject", t: "Injecting into the nerve." }
    ],
    intro: "<p>Burning pain from <b>behind the inner ankle into the sole</b>, now <b>at rest</b>, after 3 months of 'plantar fasciitis' care.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain path, timing, one or both feet, systemic, injury", a: "<b>Burning and tingling from behind the inner ankle into heel, sole and toes; worse walking, now at rest and at night; one foot only; old ankle sprain; thirst and frequent urination lately.</b>", k: "key", min: 1, why: "Rest pain distinguishes it from plantar fasciitis; one foot (not neuropathy); ask about diabetes.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tinel at medial ankle, sole sensation, toe flexion, arch, heel tenderness", a: "<b>Tinel positive below the medial malleolus; reduced sole sensation; mild weak toe curling; flat arch; no point tenderness at the heel attachment; other foot normal.</b>", k: "key", min: 1, why: "Tinel below the medial malleolus; numb sole; no heel point tenderness.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "HbA1c, TSH; NCS/EMG; MRI for a mass", tier: 3, tat: 240, a: "<b>HbA1c 8.0%; TSH normal; NCS: tibial nerve slowing (false negatives common); MRI: no mass, tenosynovitis.</b>", k: "key", why: "Check glucose and thyroid; NCS (false negatives common); MRI for a mass.", sec: "invest" }
      ] },
      { type: "choose", tag: "Fasciitis?", q: "Plantar fasciitis?", sec: "ddx",
        teach: "Plantar fasciitis: first-step pain, medial heel point tenderness, no rest pain. Tarsal tunnel: burning, tingling, numbness from behind the inner ankle; pain at rest too; Tinel below the medial malleolus. Peripheral neuropathy: both feet, stocking.",
        options: [
          { t: "No — rest pain, numb sole and medial-ankle Tinel point to tarsal tunnel syndrome", ok: true, why: "The chapter's key distinction.", ref: "Tarsal tunnel chapter (Merck)" },
          { t: "Yes — inject the heel", ok: false, harm: 20, pit: "pf", why: "No heel point tenderness; rest pain." },
          { t: "Diabetic peripheral neuropathy only", ok: false, harm: 10, why: "One foot with focal Tinel, not stocking." },
          { t: "Achilles tendinopathy", ok: false, harm: 10, why: "Pain is medial and neuropathic." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Contributors here — select all.", sec: "patho",
        teach: "Local: tendon synovitis, ganglion, bone spur, varicose veins, fibrosis, ankle injury, flat or high arch. Systemic: diabetes, hypothyroidism, RA.",
        options: [
          { t: "Diabetes (HbA1c 8.0%)", ok: true, why: "Diabetes causes or mimics it.", ref: "Tarsal tunnel chapter" },
          { t: "Flat arch", ok: true, why: "Flat arch is a listed local cause.", ref: "Tarsal tunnel chapter" },
          { t: "Tenosynovitis and old ankle injury", ok: true, why: "Both are listed local causes.", ref: "Tarsal tunnel chapter" },
          { t: "Wearing socks", ok: false, harm: 10, why: "Socks are not a listed cause." }
        ] },
      { type: "choose", tag: "Treat", q: "Conservative plan?", sec: "manage",
        teach: "Rest, ice; strap or brace in neutral/slight inversion, heel raise, custom orthotics for flat feet; ibuprofen initially; gabapentin or amitriptyline for neuropathic pain; local steroid + anaesthetic for inflammation (avoid injecting into the nerve); treat diabetes.",
        options: [
          { t: "Inversion orthotic for the flat foot, ibuprofen, gabapentin or amitriptyline at night, and treat the diabetes", ok: true, why: "The chapter's conservative package.", ref: "Tarsal tunnel chapter (Merck; MedlinePlus)" },
          { t: "Inject steroid directly into the tibial nerve", ok: false, harm: 25, pit: "inject", why: "Avoid injecting into the nerve." },
          { t: "Heel spur surgery", ok: false, harm: 20, pit: "pf", why: "That treats the wrong diagnosis." },
          { t: "Ignore the HbA1c", ok: false, harm: 20, why: "Diabetes must be treated." }
        ] },
      { type: "choose", tag: "Pain", q: "Night neuropathic pain — which NEML options?", sec: "drugs",
        teach: "Neuropathic pain: gabapentin (NEML) or amitriptyline at night (NEML).",
        options: [
          { t: "Gabapentin or amitriptyline at night", ok: true, why: "Both are listed NEML neuropathic agents.", ref: "Tarsal tunnel chapter" },
          { t: "Morphine long term", ok: false, harm: 20, why: "Not listed for this neuropathic pain." },
          { t: "Antibiotics", ok: false, harm: 15, why: "This is not an infection." },
          { t: "Nothing helps nerve pain", ok: false, harm: 10, why: "Gabapentin and amitriptyline help." }
        ] },
      { type: "choose", tag: "Surgery", q: "When is decompression indicated?", sec: "populations",
        teach: "Recalcitrant symptoms or a space-occupying lesion: surgical decompression.",
        options: [
          { t: "Recalcitrant symptoms despite conservative care, or a mass on MRI", ok: true, why: "The chapter's surgical indications.", ref: "Tarsal tunnel chapter (Merck; MedlinePlus)" },
          { t: "Every case at diagnosis", ok: false, harm: 20, why: "Conservative care first unless a mass." },
          { t: "Never", ok: false, harm: 10, why: "Decompression helps refractory cases." },
          { t: "Only if both feet affected", ok: false, harm: 10, why: "Laterality isn't the criterion." }
        ] }
    ],
    debrief: `<ul><li>Burning from behind the inner ankle into the sole, <b>rest pain</b>, Tinel below the medial malleolus = tarsal tunnel — not fasciitis.</li>
      <li>Check glucose and thyroid; MRI for a mass; NCS false negatives common.</li>
      <li>Inversion orthotic, ibuprofen, gabapentin/amitriptyline; never inject into the nerve.</li>
      <li>Decompression for refractory cases or a mass.</li></ul>`
  });

  /* ===================== 5. Dupuytren ===================== */
  add({
    id: "dupuytren-drinker-table-top-liver", chapter: "dupuytren-contracture", chapterTitle: "Dupuytren Contracture",
    title: "He can't lay his hand flat", teaser: "A 58-year-old man who drinks heavily has a ring finger bent into his palm. He can't lay his hand flat on the table and can't put on gloves. He was given 'stretching exercises' 2 years ago. His abdomen looks swollen.", specialty: "Hand surgery / Medicine", hue: 90, level: 3, diff: 5, band: 6,
    badge: "Table-Top Test", diagnosis: "Dupuytren contracture with alcohol-related liver disease",
    patient: "Man, 58", setting: "Surgical OPD, JDWNRH",
    vitals: { "Table-top": "fails", MCP: "flexed 40°", PIP: "flexed 30°", Abdomen: "ascites?" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "PIP contractures become harder to correct with time." },
    objectives: [
      { t: "Recognise and look wider", stages: [3, 4] },
      { t: "Refer for release", stages: [5, 6] },
      { t: "Early nodules", stages: [7] }
    ],
    pitfalls: [
      { id: "stretch", t: "Splinting/stretching to reverse a cord." },
      { id: "liver", t: "Missing liver disease." }
    ],
    intro: "<p>A heavy drinker with a <b>ring finger bent into the palm</b> who <b>fails the table-top test</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Progress, family, diabetes, epilepsy, alcohol, other sites", a: "<b>Palm lump 6 years ago, cord then bent finger; father had the same; no diabetes or epilepsy; 8 drinks a day for 20 years; penis has curved recently.</b>", k: "key", min: 1, why: "Family history, alcohol; ectopic disease (Peyronie).", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Palm, cord, joints, knuckles, soles, liver signs", a: "<b>Firm cord from palm into ring finger; MCP 40° and PIP 30° fixed flexion; Garrod knuckle pads; sole nodules; spider naevi, palmar erythema, mild ascites.</b>", k: "key", min: 1, why: "Cord, fixed MCP then PIP flexion; ectopic disease; liver stigmata.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical diagnosis; LFTs, INR, albumin, ultrasound abdomen", tier: 2, tat: 120, a: "<b>No imaging needed for the hand. Albumin 28, INR 1.4, ultrasound: cirrhotic liver with ascites.</b>", k: "key", why: "Dupuytren is clinical; STG lists it as a sign of chronic liver disease.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Dupuytren: palmar fascia nodule → cord → fixed MCP then PIP flexion; ring and little fingers. Locked trigger finger: painful click/lock at A1 pulley, no cord. Associations: diabetes, alcohol, epilepsy; ectopic: Garrod pads, Peyronie, plantar fibromatosis.",
        options: [
          { t: "Dupuytren contracture with ectopic disease", ok: true, why: "Cord, fixed flexion, knuckle pads, Peyronie, sole nodules.", ref: "Dupuytren chapter (Merck)" },
          { t: "Trigger finger", ok: false, harm: 10, why: "No click or lock; a cord is present." },
          { t: "Rheumatoid arthritis", ok: false, harm: 10, why: "Palmar cord, not synovitis." },
          { t: "Tendon rupture", ok: false, harm: 10, why: "Gradual contracture over years." }
        ] },
      { type: "choose", tag: "Liver", q: "Why examine his abdomen?", sec: "populations",
        teach: "Bhutan STG mentions Dupuytren contracture only as a sign of chronic liver disease — look for alcohol-related liver disease.",
        options: [
          { t: "Dupuytren is a sign of chronic liver disease — he has cirrhosis needing care", ok: true, why: "The STG links Dupuytren to chronic liver disease.", ref: "Dupuytren chapter (Bhutan note)" },
          { t: "Not relevant to the hand", ok: false, harm: 20, pit: "liver", why: "He has cirrhosis with ascites." },
          { t: "To check for appendicitis", ok: false, harm: 10, why: "Appendicitis is irrelevant here." },
          { t: "Dupuytren causes ascites", ok: false, harm: 10, why: "Both problems stem from alcohol." }
        ] },
      { type: "choose", tag: "Stretch", q: "Will more stretching help?", sec: "manage",
        teach: "Splinting or stretching alone does not reverse a cord (not stated in source). Refer when the hand can't be placed flat, or especially when the PIP joint is significantly bent.",
        options: [
          { t: "No — refer for release; he fails the table-top test and the PIP is bent", ok: true, why: "The chapter's referral threshold.", ref: "Dupuytren chapter (Merck)" },
          { t: "Yes — 2 more years of stretching", ok: false, harm: 20, pit: "stretch", why: "Stretching doesn't reverse a cord." },
          { t: "Night splint will cure it", ok: false, harm: 15, pit: "stretch", why: "Splints are for after surgery." },
          { t: "Wait until the finger touches the palm", ok: false, harm: 20, why: "PIP contractures worsen and become harder to fix." }
        ] },
      { type: "choose", tag: "Options", multi: true, q: "Release options — select all true.", sec: "manage",
        teach: "Needle fasciotomy — office procedure, quick recovery, higher recurrence. Collagenase — best for MCP; not available in Bhutan. Open fasciectomy — best for severe multi-finger disease; lowest recurrence. Hand therapy and night splinting after. Recurrence common with young onset or family history.",
        options: [
          { t: "Needle fasciotomy: quick, but higher recurrence", ok: true, why: "This is the listed trade-off.", ref: "Dupuytren chapter (Merck)" },
          { t: "Open fasciectomy: lowest recurrence for severe disease", ok: true, why: "Listed for severe disease.", ref: "Dupuytren chapter (Merck)" },
          { t: "Hand therapy and night splinting after surgery; recurrence likely with family history", ok: true, why: "Listed aftercare and recurrence risk.", ref: "Dupuytren chapter" },
          { t: "Collagenase is available at district hospitals", ok: false, harm: 10, why: "Collagenase is not available in Bhutan." }
        ] },
      { type: "choose", tag: "Early", scene: "<p>A <b>48-year-old diabetic</b> has a <b>tender palmar nodule</b> near the ring finger; hand lies flat.</p>", q: "Plan?", sec: "drugs",
        teach: "Early: explain natural history; teach the table-top test. Tender nodule usually settles; triamcinolone injection may relieve tenderness before contractures develop (NEML 40 mg/mL).",
        options: [
          { t: "Explain, teach the table-top test; triamcinolone into a tender nodule if needed", ok: true, why: "The chapter's early-disease care.", ref: "Dupuytren chapter (Merck)" },
          { t: "Immediate fasciectomy", ok: false, harm: 20, why: "The hand lies flat; no contracture." },
          { t: "Triamcinolone 400 mg/mL", ok: false, harm: 30, why: "Tenfold the 40 mg/mL concentration." },
          { t: "It will always progress to surgery", ok: false, harm: 10, why: "Many tender nodules settle on their own." }
        ] }
    ],
    debrief: `<ul><li>Palmar nodule → cord → MCP then PIP flexion; ring/little fingers; clinical diagnosis.</li>
      <li>Look wider: <b>alcohol-related liver disease</b> (STG), diabetes, epilepsy; Garrod pads, Peyronie.</li>
      <li><b>Fails table-top test or bent PIP → refer</b>; stretching doesn't reverse a cord.</li>
      <li>Needle fasciotomy (quick, recurs) vs open fasciectomy (lowest recurrence).</li></ul>`
  });
})();
