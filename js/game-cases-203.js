/* Clinical Quest cases, set 203 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   rheumatoid arthritis, SLE, reactive arthritis, giant cell arteritis, axial spondyloarthritis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Rheumatoid arthritis ===================== */
  add({
    id: "ra-knuckles-weekly-not-daily", chapter: "ra-adult", chapterTitle: "Rheumatoid Arthritis — Adults",
    title: "Once a week, not once a day", teaser: "A 40-year-old woman from Mongar has three months of swollen knuckles and two hours of morning stiffness. Start methotrexate early — and make sure she knows it is a weekly tablet.", specialty: "Rheumatology", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Weekly Means Weekly", diagnosis: "Early seropositive rheumatoid arthritis",
    patient: "Woman, 40", setting: "District hospital medical OPD, Mongar",
    vitals: { HR: "84", BP: "124/78", T: "37.1 °C", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise early RA", stages: [3] },
      { t: "Start methotrexate safely", stages: [4] },
      { t: "Bridge, monitor and plan pregnancy", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "daily-mtx", t: "Methotrexate daily instead of weekly." },
      { id: "nsaid-only", t: "NSAIDs alone without a DMARD." }
    ],
    intro: "<p>A 40-year-old woman has had <b>painful, swollen knuckles and wrists in both hands for 3 months</b>, with <b>2 hours of stiffness each morning</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Duration and stiffness", a: "<b>3 months; stiff 2 hours each morning.</b>", k: "key", why: "Over 6 weeks with morning stiffness over 30 minutes suggests RA.", sec: "glance" },
        { t: "Recent fever, rash, ulcers", a: "None.", k: "ok", why: "Viral arthritis and SLE are differentials.", sec: "ddx" },
        { t: "Smoking, pregnancy plans", a: "Non-smoker; may want another child.", k: "ok", why: "Methotrexate must stop 3 months before conception.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Joints", a: "<b>Symmetrical swollen, tender MCPs, PIPs and wrists.</b>", k: "key", why: "Symmetrical small-joint synovitis is typical.", sec: "presentation" },
        { t: "DIP joints, skin", a: "DIPs spared; no psoriasis.", k: "ok", why: "DIP disease and psoriasis suggest psoriatic arthritis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ESR, RF", tier: 2, tat: 1440, a: "<b>ESR 52; RF positive.</b>", k: "key", why: "Inflammation and positive serology support RA.", sec: "invest" },
        { t: "FBC, creatinine, LFT, hepatitis B/C, TB screen, CXR", tier: 2, tat: 1440, a: "Normal.", k: "ok", why: "Required before starting DMARDs.", sec: "invest" },
        { t: "Hand and foot X-rays", tier: 2, tat: 120, a: "No erosions yet.", k: "ok", why: "Baseline for damage.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Swelling of 3+ joints or hand/foot small joints, morning stiffness > 30 minutes, for > 6 weeks = suspect RA. Joints are damaged in the first two years, so treat early.",
        options: [
          { t: "Early rheumatoid arthritis", ok: true, why: "Symmetrical small-joint synovitis for 3 months with positive RF.", ref: "RA chapter [1]" },
          { t: "Osteoarthritis", ok: false, harm: 20, why: "OA has bony DIP/PIP swelling and short stiffness." },
          { t: "Viral arthritis — wait", ok: false, harm: 25, why: "Three months without fever is not viral arthritis." },
          { t: "Gout", ok: false, harm: 15, why: "No tophi or crystals; pattern is symmetrical synovitis." }
        ] },
      { type: "choose", tag: "DMARD", q: "Start treatment?", sec: "manage", heal: 15,
        teach: "Methotrexate ONCE weekly: start 7.5–15 mg, increase by 2.5–5 mg every 2–4 weeks to 15–25 mg; folic acid 5 mg once weekly on a different day. NEML tablet 2.5 mg → 10 mg = 4 tablets once a week.",
        options: [
          { t: "Methotrexate 10 mg (4 × 2.5 mg) ONCE weekly + folic acid 5 mg weekly on another day", ok: true, why: "Starts within 7.5–15 mg weekly, with folic acid to reduce side effects.", ref: "RA chapter" },
          { t: "Methotrexate 10 mg every day", ok: false, harm: 40, pit: "daily-mtx", why: "Daily methotrexate is a dangerous overdose; it is once weekly." },
          { t: "Ibuprofen 400 mg TDS only", ok: false, harm: 25, pit: "nsaid-only", why: "NSAIDs treat symptoms but don't prevent joint damage." },
          { t: "Wait until deformities appear", ok: false, harm: 30, why: "Damage occurs in the first two years; start early." }
        ] },
      { type: "choose", tag: "Bridge", q: "She can barely work. Bridge?", sec: "manage",
        teach: "Bridge: prednisolone 5–10 mg daily, tapered off within 3 months while the DMARD starts working. Add hydroxychloroquine 200–400 mg if not at target.",
        options: [
          { t: "Prednisolone 5–10 mg daily, tapered off within 3 months", ok: true, why: "Controls symptoms until methotrexate works.", ref: "RA chapter" },
          { t: "Prednisolone 50–100 mg daily for a year", ok: false, harm: 35, why: "Tenfold error: the bridge is 5–10 mg, tapered within 3 months." },
          { t: "No relief until methotrexate works", ok: false, harm: 15, why: "A short low-dose bridge is recommended." },
          { t: "Long-term steroids instead of methotrexate", ok: false, harm: 25, pit: "nsaid-only", why: "Steroids are a bridge, not the DMARD." }
        ] },
      { type: "choose", tag: "Monitor", q: "Monitoring and pregnancy advice?", sec: "drugs",
        teach: "FBC/LFT monitoring on methotrexate. Stop methotrexate 3 months before conception (both partners). Hydroxychloroquine and low-dose prednisolone are compatible with pregnancy. Target DAS28 remission (< 2.6).",
        options: [
          { t: "Regular FBC/LFT; stop methotrexate 3 months before trying to conceive; aim DAS28 < 2.6", ok: true, why: "Safe monitoring and pregnancy planning.", ref: "RA chapter" },
          { t: "Keep taking methotrexate if she becomes pregnant", ok: false, harm: 35, why: "Methotrexate must stop 3 months before conception." },
          { t: "No blood tests needed", ok: false, harm: 25, why: "Methotrexate needs FBC and liver monitoring." },
          { t: "Target is any improvement", ok: false, harm: 10, why: "Target is remission or low activity by DAS28." }
        ] }
    ],
    debrief: `<ul><li><b>> 6 weeks, symmetrical small joints, stiffness > 30 min</b> = suspect RA.</li>
      <li><b>Methotrexate ONCE weekly</b> (7.5–15 mg → 15–25 mg) + folic acid 5 mg weekly.</li>
      <li><b>Bridge</b> prednisolone 5–10 mg, off within 3 months.</li>
      <li>Stop methotrexate 3 months before conception.</li></ul>`
  });

  /* ===================== 2. SLE ===================== */
  add({
    id: "sle-sun-rash-protein", chapter: "sle-adult", chapterTitle: "Systemic Lupus Erythematosus (SLE)",
    title: "Rash after the harvest", teaser: "A 24-year-old from Trashiyangtse has swollen fingers, a red rash over her cheeks after farm work in the sun, mouth ulcers and protein in her urine. Hydroxychloroquine for everyone — and the kidney needs urgent attention.", specialty: "Rheumatology", hue: 340, level: 3, diff: 3, band: 3,
    badge: "Check the Urine", diagnosis: "SLE with possible lupus nephritis",
    patient: "Woman, 24, 50 kg", setting: "District hospital medical OPD, Trashiyangtse",
    vitals: { HR: "92", BP: "146/92", T: "37.8 °C", RR: "16" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise SLE", stages: [3] },
      { t: "Start hydroxychloroquine at the right dose", stages: [4] },
      { t: "Act on organ threat and infection", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Hydroxychloroquine dose errors." },
      { id: "miss-kidney", t: "Missing nephritis." }
    ],
    intro: "<p>A 24-year-old has <b>painful swollen fingers</b>, a <b>red rash over her cheeks after farm work in the sun</b>, and <b>mouth ulcers</b>. Her ankles are puffy.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Rash and sun", a: "<b>Cheek rash after sun; spares the nose folds.</b>", k: "key", why: "Malar rash sparing nasolabial folds is typical of SLE.", sec: "glance" },
        { t: "Ulcers, hair loss", a: "Painless palate ulcers; hair thinning.", k: "ok", why: "Mucocutaneous criteria.", sec: "staging" },
        { t: "Fits, confusion, chest pain", a: "None.", k: "ok", why: "CNS lupus and serositis are danger features.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Joints", a: "<b>Swollen, tender finger joints.</b>", k: "key", why: "Joint involvement in ~90%.", sec: "glance" },
        { t: "BP and oedema", a: "BP 146/92; ankle oedema.", k: "ok", why: "Hypertension and oedema suggest kidney involvement.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick", tier: 1, tat: 5, a: "<b>Protein 2+.</b>", k: "key", why: "Proteinuria signals possible nephritis.", sec: "presentation" },
        { t: "ANA, anti-dsDNA, C3/C4", tier: 3, tat: 4320, a: "ANA 1:320; anti-dsDNA positive; low C3.", k: "ok", why: "ANA ≥ 1:80 is needed; dsDNA and low complement add points.", sec: "staging" },
        { t: "FBC, creatinine, urine sediment", tier: 2, tat: 120, a: "Mild leucopenia; creatinine normal.", k: "ok", why: "Baseline for organ involvement.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "staging",
        teach: "SLE: joint pain, malar rash, oral ulcers, hair loss, serositis, cytopenias, proteinuria. EULAR/ACR: ANA ≥ 1:80 entry; ≥ 10 points with a clinical criterion. Joints (6) + anti-dsDNA (6) alone already reach 12.",
        options: [
          { t: "SLE with possible nephritis (score ≥ 10)", ok: true, why: "ANA 1:320 with joints (6) + anti-dsDNA (6) = 12 plus more.", ref: "SLE chapter [2]" },
          { t: "Rheumatoid arthritis", ok: false, harm: 15, why: "Rash, ulcers and proteinuria point to SLE." },
          { t: "Sunburn", ok: false, harm: 25, why: "Sunburn doesn't cause arthritis and proteinuria." },
          { t: "Rosacea", ok: false, harm: 20, why: "Rosacea has no systemic disease." }
        ] },
      { type: "choose", tag: "HCQ", q: "She weighs 50 kg. Hydroxychloroquine dose?", sec: "manage", heal: 15,
        teach: "Hydroxychloroquine 5 mg/kg real body weight/day (max 400 mg): 5 × 50 = 250 mg/day. Eye check at baseline and yearly. For every patient — reduces flares and deaths.",
        options: [
          { t: "About 250 mg/day (5 mg/kg × 50 kg); eye check at baseline and yearly", ok: true, why: "5 × 50 = 250 mg, below the 400 mg cap.", ref: "SLE chapter [1][2]" },
          { t: "2,500 mg/day", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 5 mg/kg × 50 kg = 250 mg." },
          { t: "Only if she gets worse", ok: false, harm: 20, why: "Hydroxychloroquine is for every patient." },
          { t: "800 mg/day", ok: false, harm: 25, pit: "dose-error", why: "The maximum dose is 400 mg/day, and 5 mg/kg is 250 mg." }
        ] },
      { type: "choose", tag: "Kidney", q: "Proteinuria 2+, BP high. Next?", sec: "manage",
        teach: "Nephritis is organ-threatening — urgent specialist (rheumatology/renal at JDWNRH): urine protein quantification, creatinine, renal biopsy; steroid pulses then cyclophosphamide or mycophenolate. Treat hypertension and proteinuria.",
        options: [
          { t: "Quantify proteinuria, creatinine; urgent rheumatology/renal referral to JDWNRH", ok: true, why: "Lupus nephritis needs urgent specialist treatment.", ref: "SLE chapter [1][2]; Bhutan note" },
          { t: "Recheck the urine in 6 months", ok: false, harm: 30, pit: "miss-kidney", why: "Nephritis can destroy kidneys quickly." },
          { t: "NSAIDs for joints and review", ok: false, harm: 25, pit: "miss-kidney", why: "Organ-threatening lupus needs referral, not NSAIDs and waiting." },
          { t: "Prednisolone 5 mg and discharge", ok: false, harm: 25, pit: "miss-kidney", why: "Organ threat needs specialist induction therapy." }
        ] },
      { type: "choose", tag: "Fever", scene: "<p>On steroids, she returns with <b>fever 38.8 °C</b> and cough.</p>", q: "Flare or infection?", sec: "glance",
        teach: "Infection is the big mimic of a lupus flare. Look for infection before increasing immunosuppression.",
        options: [
          { t: "Look for infection first (cultures, CXR) before escalating steroids", ok: true, why: "Infection mimics flares and kills patients on immunosuppression.", ref: "SLE chapter [1][2]" },
          { t: "Double the steroid without checking", ok: false, harm: 30, why: "Steroids could worsen an infection." },
          { t: "Stop hydroxychloroquine", ok: false, harm: 20, why: "HCQ reduces flares and deaths; keep it." },
          { t: "Paracetamol and home", ok: false, harm: 25, why: "Fever on immunosuppression needs assessment." }
        ] }
    ],
    debrief: `<ul><li><b>Joints, malar rash, ulcers, proteinuria</b> in a young woman → SLE.</li>
      <li><b>Hydroxychloroquine 5 mg/kg/day</b> (50 kg → 250 mg; max 400) for all.</li>
      <li><b>Proteinuria</b> → urgent specialist for nephritis.</li>
      <li><b>Fever on steroids</b> → infection first.</li></ul>`
  });

  /* ===================== 3. Reactive arthritis ===================== */
  add({
    id: "reactive-knee-sausage-toe", chapter: "reactive-arthritis", chapterTitle: "Reactive Arthritis",
    title: "A knee, a toe and red eyes", teaser: "A 31-year-old from Gelephu has a swollen knee and a sausage-shaped toe, three weeks after a burning urethral discharge. Aspirate the knee first — then treat him and his partner.", specialty: "Rheumatology", hue: 70, level: 3, diff: 2, band: 3,
    badge: "Aspirate First", diagnosis: "Sexually acquired reactive arthritis",
    patient: "Man, 31", setting: "District hospital medical OPD, Gelephu",
    vitals: { HR: "88", BP: "128/80", T: "37.6 °C", RR: "16" }, start: 55, target: 145,
    objectives: [
      { t: "Exclude septic arthritis", stages: [3] },
      { t: "Treat the arthritis and the trigger", stages: [4] },
      { t: "Screen and protect", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "no-tap", t: "Steroid injection before excluding infection." },
      { id: "no-partner", t: "Not treating the partner." }
    ],
    intro: "<p>A 31-year-old has a <b>swollen left knee</b> and a <b>sausage-shaped second toe</b>, 3 weeks after a <b>burning urethral discharge</b>. His <b>eyes were red</b> last week.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Trigger", a: "<b>Urethral discharge 3 weeks ago, untreated.</b>", k: "key", why: "Sexually acquired (Chlamydia) reactive arthritis follows 1–4 weeks later.", sec: "overview" },
        { t: "Diarrhoea", a: "None.", k: "ok", why: "Post-dysenteric triggers include Shigella.", sec: "overview" },
        { t: "Eye pain, photophobia", a: "Red but not painful.", k: "ok", why: "Painful red eye with photophobia suggests uveitis.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Joints", a: "<b>Large knee effusion, surprisingly little pain; dactylitis of 2nd toe; Achilles tender.</b>", k: "key", why: "Asymmetric lower-limb oligoarthritis with dactylitis and enthesitis.", sec: "presentation" },
        { t: "Skin, mouth, glans", a: "Circinate balanitis.", k: "ok", why: "Mucocutaneous features support reactive arthritis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Knee aspiration: cells, Gram, culture, crystals", tier: 2, tat: 1440, a: "<b>Inflammatory; Gram stain and culture negative; no crystals.</b>", k: "key", why: "Exclude septic and crystal arthritis first.", sec: "invest" },
        { t: "Chlamydia/gonorrhoea NAAT, HIV, syphilis", tier: 2, tat: 2880, a: "Chlamydia positive.", k: "ok", why: "Screen for the trigger and other STIs.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "overview",
        teach: "Acute asymmetric arthritis of knees, ankles, toes; dactylitis; heel pain; after urethritis or diarrhoea. The joint is sterile — but septic and gonococcal arthritis must be excluded first.",
        options: [
          { t: "Sexually acquired reactive arthritis (sterile aspirate)", ok: true, why: "Post-urethritis oligoarthritis, dactylitis, conjunctivitis, balanitis.", ref: "Reactive arthritis chapter [1]" },
          { t: "Septic arthritis", ok: false, harm: 15, why: "Gram stain and culture are negative." },
          { t: "Gout", ok: false, harm: 15, why: "The aspirate showed no crystals, against gout." },
          { t: "Rheumatoid arthritis", ok: false, harm: 15, why: "Asymmetric lower-limb pattern after STI is reactive." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "NSAIDs, e.g. indomethacin 25–50 mg three times daily with food. Treat the triggering STI and partners per STI guide. Steroid injection only after infection excluded. Persistent: sulfasalazine.",
        options: [
          { t: "Indomethacin 25–50 mg TDS with food; treat chlamydia (doxycycline per STI guide) for him and his partner", ok: true, why: "Treats the arthritis and the trigger.", ref: "Reactive arthritis chapter [1]" },
          { t: "Indomethacin 250 mg TDS", ok: false, harm: 40, why: "Tenfold error: 25–50 mg TDS." },
          { t: "Inject the knee with steroid before aspirating", ok: false, harm: 30, pit: "no-tap", why: "Infection must be excluded before any steroid injection." },
          { t: "Treat him but not his partner", ok: false, harm: 25, pit: "no-partner", why: "Partners must be treated to stop reinfection." }
        ] },
      { type: "choose", tag: "Screen", q: "What else must be done?", sec: "glance",
        teach: "STI and HIV screen; treat partners. Uveitis: same-day ophthalmology. Persistent arthritis: sulfasalazine, then methotrexate (specialist).",
        options: [
          { t: "HIV and syphilis tests; partner treatment; return same day if painful red eye", ok: true, why: "Completes STI care and protects the eye.", ref: "Reactive arthritis chapter [1]" },
          { t: "No further tests", ok: false, harm: 20, why: "STI and HIV screening is part of care." },
          { t: "Antibiotics for 6 months for the joint", ok: false, harm: 15, why: "Long doxycycline only on specialist advice." },
          { t: "Steroid eye drops for red eyes at home", ok: false, harm: 25, why: "Uveitis needs same-day ophthalmology." }
        ] },
      { type: "choose", tag: "Septic?", scene: "<p>Another man has a <b>single hot knee and fever 39.2 °C</b>.</p>", q: "Assume reactive?", sec: "ddx",
        teach: "A hot single joint with fever is septic until proven otherwise — aspirate; Gram stain and culture.",
        options: [
          { t: "No — septic until proven otherwise; aspirate, culture, IV antibiotics", ok: true, why: "A hot joint with fever is septic until proven otherwise.", ref: "Reactive arthritis chapter; Bhutan note" },
          { t: "Yes — indomethacin", ok: false, harm: 35, why: "Indomethacin without aspiration risks missing septic arthritis." },
          { t: "Steroid injection", ok: false, harm: 35, pit: "no-tap", why: "Steroid into an infected joint is dangerous." },
          { t: "Rest and review in a week", ok: false, harm: 30, why: "This needs same-day aspiration." }
        ] }
    ],
    debrief: `<ul><li><b>Asymmetric lower-limb arthritis + dactylitis</b> after urethritis or diarrhoea.</li>
      <li><b>Aspirate first</b> — exclude septic/gonococcal.</li>
      <li><b>Indomethacin 25–50 mg TDS;</b> treat STI and partner; HIV/syphilis.</li>
      <li><b>Hot single joint + fever</b> = septic until proven otherwise.</li></ul>`
  });

  /* ===================== 4. Giant cell arteritis ===================== */
  add({
    id: "gca-jaw-pain-curtain", chapter: "pmr-gca-adult", chapterTitle: "Polymyalgia Rheumatica & Giant Cell Arteritis",
    title: "Pain when chewing", teaser: "A 74-year-old from Bumthang has had headache and pain when chewing for three weeks. Today a curtain fell over his left eye for five minutes. Steroids today — don't wait for a biopsy.", specialty: "Rheumatology", hue: 5, level: 3, diff: 3, band: 3,
    badge: "Treat Before the Biopsy", diagnosis: "Giant cell arteritis with visual symptoms",
    patient: "Man, 74", setting: "District hospital emergency, Bumthang",
    vitals: { HR: "86", BP: "144/86", T: "37.6 °C", RR: "16" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise GCA red flags", stages: [3] },
      { t: "Steroids now at the right dose", stages: [4] },
      { t: "Protect bones and recognise PMR", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "wait-biopsy", t: "Waiting for biopsy before steroids." },
      { id: "dose-error", t: "Steroid dose errors." }
    ],
    intro: "<p>A 74-year-old has had <b>3 weeks of headache</b>, <b>pain when chewing</b>, and <b>stiff aching shoulders</b>. Today he saw a <b>curtain over his left eye for 5 minutes</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Jaw claudication, scalp tenderness", a: "<b>Jaw aches after a few bites; scalp sore when combing.</b>", k: "key", why: "Jaw claudication and scalp tenderness are GCA red flags.", sec: "glance" },
        { t: "Visual symptoms", a: "<b>Curtain over left eye for 5 minutes today.</b>", k: "key", why: "Visual symptoms mean GCA can blind within days.", sec: "overview" },
        { t: "Shoulder stiffness", a: "Morning stiffness both shoulders.", k: "ok", why: "PMR often coexists with GCA.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Temporal arteries", a: "<b>Left temporal artery tender and thickened.</b>", k: "key", why: "A tender thick temporal artery is a red flag.", sec: "glance" },
        { t: "Vision now", a: "Normal acuity now.", k: "ok", why: "Amaurosis fugax precedes permanent loss.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ESR, CRP, FBC", tier: 2, tat: 60, a: "<b>ESR 95; platelets high.</b>", k: "key", why: "High ESR/CRP and platelets support GCA.", sec: "presentation" },
        { t: "Temporal artery biopsy/ultrasound", tier: 3, tat: 10080, a: "Limited; still positive up to 2 weeks after steroids.", k: "ok", why: "Don't delay steroids for biopsy.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "New headache, scalp tenderness, jaw claudication, visual disturbance, tender thick temporal artery in a person > 50 = GCA. It can blind within days.",
        options: [
          { t: "Giant cell arteritis with visual symptoms", ok: true, why: "Jaw claudication, tender artery, ESR 95, amaurosis.", ref: "PMR/GCA chapter [2]" },
          { t: "Tension headache", ok: false, harm: 30, why: "Jaw claudication and visual loss are red flags." },
          { t: "Dental abscess", ok: false, harm: 25, why: "Pain on chewing here is claudication, with visual symptoms." },
          { t: "Migraine with aura", ok: false, harm: 25, why: "New headache at 74 with high ESR is GCA." }
        ] },
      { type: "choose", tag: "Steroid", q: "Treatment now?", sec: "manage", heal: 15,
        teach: "Visual symptoms: IV methylprednisolone 500–1000 mg daily for 3–5 days, then oral (or prednisolone 60 mg if IV not possible); same-day ophthalmology, rheumatology within 24 h. Biopsy still positive up to 2 weeks after starting.",
        options: [
          { t: "IV methylprednisolone 500–1000 mg today (or prednisolone 60 mg if no IV); same-day eye, rheumatology within 24 h", ok: true, why: "Steroids today prevent permanent blindness.", ref: "PMR/GCA chapter [1][2]" },
          { t: "Wait for biopsy result before steroids", ok: false, harm: 40, pit: "wait-biopsy", why: "Blindness can occur within days; biopsy stays positive for 2 weeks." },
          { t: "Prednisolone 6 mg daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold error: 60 mg, or IV methylprednisolone." },
          { t: "Aspirin and review next week", ok: false, harm: 35, why: "Steroids are needed today." }
        ] },
      { type: "choose", tag: "Protect", q: "He will be on steroids ≥ 2 years. Add?", sec: "manage",
        teach: "Everyone on steroids: calcium and vitamin D, bone protection, PPI if GI risk, glucose and BP checks. Taper slowly; GCA usually ≥ 2 years.",
        options: [
          { t: "Calcium + vitamin D, bone protection, PPI if GI risk, glucose and BP checks; slow taper", ok: true, why: "These measures prevent long-term steroid harms.", ref: "PMR/GCA chapter [2]" },
          { t: "Stop steroids after 1 week", ok: false, harm: 30, why: "GCA needs a slow taper, usually ≥ 2 years." },
          { t: "Nothing extra", ok: false, harm: 20, why: "Long steroid courses need bone and stomach protection." },
          { t: "Taper by 20 mg/day each week", ok: false, harm: 25, why: "Taper slowly to avoid relapse." }
        ] },
      { type: "choose", tag: "PMR", scene: "<p>A 70-year-old woman has <b>bilateral shoulder and hip aching with morning stiffness</b>, ESR 60, <b>no headache or visual symptoms</b>.</p>", q: "Dose?", sec: "manage",
        teach: "PMR: confirm diagnosis (exclude mimics: TSH, CK, calcium, SPEP, RF/anti-CCP), then prednisolone 15–25 mg/day, then gradual taper.",
        options: [
          { t: "Check mimics, then prednisolone 15–25 mg/day with slow taper", ok: true, why: "PMR responds to moderate-dose prednisolone.", ref: "PMR/GCA chapter [1]" },
          { t: "Prednisolone 60 mg as for GCA", ok: false, harm: 15, why: "PMR without GCA features needs 15–25 mg." },
          { t: "No treatment", ok: false, harm: 20, why: "The chapter treats confirmed PMR with prednisolone 15–25 mg." },
          { t: "Skip the mimic screen", ok: false, harm: 15, why: "Myeloma, thyroid and myositis can mimic PMR." }
        ] }
    ],
    debrief: `<ul><li><b>> 50 + new headache, jaw claudication, scalp tenderness, visual symptoms</b> = GCA.</li>
      <li><b>Visual symptoms:</b> IV methylprednisolone 500–1000 mg (or prednisolone 60 mg) today.</li>
      <li><b>Don't wait for biopsy.</b></li>
      <li><b>PMR:</b> 15–25 mg; bone and stomach protection for all.</li></ul>`
  });

  /* ===================== 5. Axial spondyloarthritis ===================== */
  add({
    id: "axspa-monk-3am-back", chapter: "spondyloarthritis-adult", chapterTitle: "Axial Spondyloarthritis (Ankylosing Spondylitis)",
    title: "Woken at 3 a.m. by his back", teaser: "A 26-year-old monk has had low back and buttock pain for two years. It wakes him at 3 a.m., and he is stiff for an hour until he walks. Rest makes it worse. That is inflammatory back pain.", specialty: "Rheumatology", hue: 150, level: 3, diff: 2, band: 3,
    badge: "Exercise, Not Rest", diagnosis: "Ankylosing spondylitis (radiographic axial SpA)",
    patient: "Man, 26, monk", setting: "District hospital OPD, Punakha",
    vitals: { HR: "74", BP: "118/76", T: "36.8 °C", RR: "14" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise inflammatory back pain", stages: [3] },
      { t: "First-line treatment", stages: [4] },
      { t: "Avoid wrong drugs and spot complications", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "steroids", t: "Long-term steroids for axial disease." },
      { id: "miss-tb", t: "Missing TB spine." }
    ],
    intro: "<p>A 26-year-old monk has had <b>low back and buttock pain for 2 years</b>. It <b>wakes him at 3 a.m.</b>, he is <b>stiff for an hour each morning</b>, and it <b>eases after walking</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pattern", a: "<b>Started before 40, slowly; worse at night and morning; better with exercise, not rest.</b>", k: "key", why: "These are the features of inflammatory back pain.", sec: "glance" },
        { t: "Eyes", a: "<b>Painful red eye last year.</b>", k: "key", why: "Recurrent anterior uveitis is a systemic feature.", sec: "presentation" },
        { t: "Fever, weight loss, cough", a: "None.", k: "ok", why: "These would suggest TB spine.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Spine and chest", a: "Reduced lumbar flexion and chest expansion.", k: "ok", why: "Reduced spinal movement in axial SpA.", sec: "presentation" },
        { t: "Focal tenderness, gibbus", a: "<b>None.</b>", k: "key", why: "Focal tenderness or gibbus suggests TB spine.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CRP, HLA-B27, SI joint X-ray", tier: 2, tat: 1440, a: "<b>CRP raised; HLA-B27 positive; bilateral sacroiliitis.</b>", k: "key", why: "Confirms radiographic axial SpA.", sec: "glance" },
        { t: "FBC", tier: 2, tat: 60, a: "Mild anaemia.", k: "ok", why: "Anaemia and fatigue occur.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnosis?", sec: "glance",
        teach: "Chronic back pain starting before 40, slowly, worse at night and morning, improving with exercise not rest = inflammatory back pain → spondyloarthritis.",
        options: [
          { t: "Ankylosing spondylitis (radiographic axial SpA)", ok: true, why: "Inflammatory back pain, uveitis, HLA-B27, sacroiliitis.", ref: "Spondyloarthritis chapter [2]" },
          { t: "Mechanical back pain — rest", ok: false, harm: 25, why: "Mechanical pain improves with rest; his worsens." },
          { t: "TB spine", ok: false, harm: 15, why: "No fever, weight loss or focal tenderness." },
          { t: "Disc prolapse", ok: false, harm: 15, why: "Night pain eased by exercise and sacroiliitis suggest SpA." }
        ] },
      { type: "choose", tag: "Treat", q: "First-line treatment?", sec: "manage", heal: 15,
        teach: "Daily exercise/physiotherapy (spinal extension, posture, breathing) + NSAID at full dose when active (indomethacin, diclofenac); try a second NSAID before calling failure. Omeprazole for stomach on long NSAIDs.",
        options: [
          { t: "Daily exercises + full-dose NSAID (indomethacin/diclofenac) with omeprazole", ok: true, why: "NSAIDs and exercise are first-line.", ref: "Spondyloarthritis chapter [1][2]" },
          { t: "Bed rest for 2 weeks", ok: false, harm: 25, why: "Exercise, not rest, helps inflammatory pain." },
          { t: "Long-term oral prednisolone", ok: false, harm: 30, pit: "steroids", why: "No long-term systemic steroids for axial disease." },
          { t: "Methotrexate for the back", ok: false, harm: 20, pit: "steroids", why: "DMARDs don't help pure axial disease." }
        ] },
      { type: "choose", tag: "Not working", q: "After two NSAIDs, still active with raised CRP?", sec: "manage",
        teach: "Biologics (TNF or IL-17 inhibitor) if active despite 2 NSAIDs with raised CRP or imaging inflammation — specialist. Not on NEML.",
        options: [
          { t: "Rheumatology referral for biologic assessment", ok: true, why: "Biologics are the next step after 2 NSAIDs.", ref: "Spondyloarthritis chapter [1]" },
          { t: "Start oral steroids long term", ok: false, harm: 25, pit: "steroids", why: "Avoid long-term systemic steroids." },
          { t: "Stop exercises", ok: false, harm: 15, why: "Exercise remains core treatment." },
          { t: "Add sulfasalazine for back pain", ok: false, harm: 15, why: "Sulfasalazine helps peripheral, not axial, disease." }
        ] },
      { type: "choose", tag: "Warn", q: "Which warnings do you give?", sec: "manage",
        teach: "Watch: painful red eye (uveitis) → same-day ophthalmology; heart murmur (aortic regurgitation); fractures after minor falls → image.",
        options: [
          { t: "Same-day eye review for a painful red eye; image the spine after even a minor fall", ok: true, why: "Uveitis and spinal fractures are complications.", ref: "Spondyloarthritis chapter [1][2]" },
          { t: "No warnings needed", ok: false, harm: 20, why: "Uveitis and fractures must be caught early." },
          { t: "Use any eye drops for red eye", ok: false, harm: 20, why: "Uveitis needs same-day ophthalmology." },
          { t: "Minor falls don't matter", ok: false, harm: 25, why: "A fused spine fractures after minor trauma." }
        ] }
    ],
    debrief: `<ul><li><b>Inflammatory back pain:</b> < 40, slow, night/morning, better with exercise.</li>
      <li><b>Exercise + full-dose NSAID;</b> second NSAID before failure.</li>
      <li><b>No long-term steroids/DMARDs</b> for axial disease; biologic via specialist.</li>
      <li><b>Uveitis, aortic regurgitation, fracture after minor fall.</b></li></ul>`
  });
})();
