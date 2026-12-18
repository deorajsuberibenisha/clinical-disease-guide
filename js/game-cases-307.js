/* Clinical Quest cases, set 307 (18 Dec 2026): Consultant set 307: CRPS, fibromyalgia, Raynaud, relapsing polychondritis, Paget disease.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. CRPS after a wrist fracture: move it to save it ===================== */
  add({
    id: "crps-colles-cast-burning", chapter: "complex-regional-pain-syndrome", chapterTitle: "Complex Regional Pain Syndrome (CRPS)",
    title: "The hand that cannot bear a sheet", teaser: "Six weeks after a wrist fracture, a 52-year-old's hand is swollen, shiny and burning; even a bedsheet hurts. She keeps it in a sling 'to rest it'. The consultant must exclude the dangerous mimics, make a positive diagnosis, and persuade her that movement is the treatment.", specialty: "Pain Medicine / Rehabilitation", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Move It to Save It", diagnosis: "Complex regional pain syndrome type I after a distal radius fracture",
    patient: "Woman, 52 years", setting: "Regional referral hospital, Mongar",
    vitals: { Pulse: "84", BP: "128/80", Temp: "36.8 °C", Hand: "1.5 °C warmer" }, start: 70, target: 75,
    decay: { grace: 70, every: 15, drop: 2, why: "Each week of disuse deepens stiffness and pain." },
    objectives: [
      { t: "Exclude mimics and diagnose CRPS with the Budapest criteria", stages: [3, 4] },
      { t: "Make rehabilitation the core of treatment", stages: [5, 6, 7] },
      { t: "Use medicines and specialist care appropriately", stages: [8, 9] },
      { t: "Recognise the related traps", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "immobilise", t: "Immobilising the limb 'to rest it'." },
      { id: "skip-mimics", t: "Diagnosing CRPS without excluding infection or DVT." },
      { id: "opioids", t: "Long-term opioids." },
      { id: "sympathectomy", t: "Sympathectomy." }
    ],
    intro: "<p>A <b>52-year-old woman</b> had a <b>Colles fracture</b> treated in a cast 6 weeks ago. Since the cast came off her hand is <b>swollen, shiny and burning</b>; even the bedsheet touching it hurts. She keeps it in a <b>sling</b> and will not move her fingers.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain character", a: "<b>Burning, out of proportion; light touch hurts.</b>", k: "key", min: 1, why: "Disproportionate burning pain with allodynia is a CRPS feature.", sec: "presentation" },
        { t: "Colour, temperature, sweating", a: "<b>Red-purple, warmer, sweaty at times.</b>", k: "key", min: 1, why: "Vasomotor and sudomotor changes are Budapest categories.", sec: "presentation" },
        { t: "Fever, calf pain, fracture healing", a: "No fever; no leg symptoms; fracture united on X-ray.", k: "key", min: 1, why: "Infection, DVT and fracture problems must be excluded.", sec: "ddx" },
        { t: "Fear and mood", a: "<b>Afraid moving will 'break it again'</b>; low mood.", k: "ok", min: 1, why: "Fear of movement and distress are common and treatable.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hand", a: "<b>Swollen, shiny, warmer by 1.5 °C, sweaty; allodynia; stiff fingers.</b>", k: "key", min: 1, why: "Signs in several categories support the diagnosis.", sec: "invest" },
        { t: "Nerve territory and pulses", a: "Not confined to one nerve; pulses normal.", k: "key", min: 1, why: "CRPS is regional, not a single nerve territory.", sec: "overview" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "CBC, CRP", tier: 2, tat: 60, a: "Normal.", k: "key", why: "Excludes infection.", sec: "invest" },
        { t: "X-ray of the wrist", tier: 2, tat: 30, a: "United fracture; patchy demineralisation.", k: "key", why: "Excludes non-union; demineralisation is non-specific.", sec: "invest" },
        { t: "Three-phase bone scan", tier: 3, tat: 120, a: "Increased uptake.", k: "ok", why: "Non-specific but may guide bisphosphonate use.", sec: "invest" },
        { t: "MRI of the whole arm 'to find the cause'", tier: 3, tat: 120, a: "Unhelpful.", k: "low", why: "No test confirms CRPS; it is a clinical diagnosis.", sec: "staging" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Does she meet the Budapest criteria?", sec: "staging",
        teach: "Budapest: disproportionate pain + symptoms in ≥3 categories and signs in ≥2 (sensory, vasomotor, sudomotor/oedema, motor/trophic), with no better explanation. Type I = no nerve injury.",
        options: [
          { t: "Yes: CRPS type I", ok: true, why: "Symptoms and signs in all four categories, mimics excluded, no nerve injury.", ref: "Harden 2007" },
          { t: "Cellulitis", ok: false, harm: 15, why: "No fever and a normal CRP argue against cellulitis." },
          { t: "Carpal tunnel syndrome only", ok: false, harm: 15, why: "Features go beyond one nerve territory." },
          { t: "Malingering", ok: false, harm: 25, why: "CRPS is a real neuropathic pain syndrome." }
        ] },
      { type: "choose", tag: "Mimics", q: "Why were infection, DVT and fracture problems checked first?", sec: "pearls",
        teach: "Diagnosing CRPS without excluding infection or DVT misses serious disease. Cold blue limb after surgery: exclude vascular injury and DVT first.",
        options: [
          { t: "They are treatable mimics that must be excluded before calling it CRPS", ok: true, why: "The Budapest criteria require no better explanation.", ref: "Chapter" },
          { t: "They were not needed", ok: false, harm: 20, pit: "skip-mimics", why: "Serious disease could be missed." },
          { t: "Only to satisfy the patient", ok: false, harm: 10, why: "They are a diagnostic requirement." },
          { t: "To confirm CRPS", ok: false, harm: 10, why: "No test confirms CRPS; tests exclude mimics." }
        ] },
      { type: "choose", tag: "Sling", q: "She wants to keep the hand in the sling until the pain settles.", sec: "manage",
        teach: "The goal is mobility and use of the limb. Explain that the pain is nerve sensitisation, not ongoing damage. Prolonged immobilisation and over-protection make CRPS worse.",
        options: [
          { t: "Explain the pain is sensitised nerves, not damage — remove the sling and start using the hand", ok: true, why: "Use of the limb breaks the pain–disuse cycle.", ref: "Merck 2026" },
          { t: "Keep the sling until pain-free", ok: false, harm: 25, pit: "immobilise", why: "Immobilisation worsens CRPS." },
          { t: "Re-apply a cast for comfort", ok: false, harm: 25, pit: "immobilise", why: "Casts and slings make CRPS worse." },
          { t: "Bed rest", ok: false, harm: 20, pit: "immobilise", why: "Disuse deepens stiffness and pain." }
        ] },
      { type: "choose", tag: "Rehab", multi: true, q: "What does the hand therapist do? Select all that apply.", sec: "manage",
        teach: "Physiotherapy and OT: desensitisation (silk → rougher textures), contrast baths, graded strengthening and range of movement; mirror therapy 30 minutes daily for 4 weeks; TENS trial; vocational rehabilitation.",
        options: [
          { t: "Desensitisation from silk to rougher textures", ok: true, why: "Gradual exposure reduces allodynia.", ref: "Merck 2026" },
          { t: "Mirror therapy 30 minutes daily for 4 weeks", ok: true, why: "This schedule showed benefit." },
          { t: "Graded range-of-movement and strengthening", ok: true, why: "Active use restores function." },
          { t: "Splint the fingers straight for 6 weeks", ok: false, harm: 20, pit: "immobilise", why: "Immobilisation worsens CRPS." }
        ] },
      { type: "choose", tag: "Fear", q: "She is still afraid to move it and tearful.", sec: "scenarios",
        teach: "Patient refuses to move the limb for fear of damage: education, graded exposure, CBT. Depression and anxiety are common — treat them.",
        options: [
          { t: "Education, graded exposure and CBT or psychological support", ok: true, why: "Fear of movement blocks recovery.", ref: "Merck 2026" },
          { t: "Tell her to stop worrying", ok: false, harm: 15, why: "Fear needs structured help." },
          { t: "Let her rest until she feels ready", ok: false, harm: 20, pit: "immobilise", why: "Waiting deepens disuse, stiffness and pain." },
          { t: "Refer for amputation discussion", ok: false, harm: 30, why: "Amputation has no place in treating early CRPS." }
        ] },
      { type: "choose", tag: "Medicine", q: "Which medicine supports rehabilitation?", sec: "drugs",
        teach: "Medicines allow rehabilitation: amitriptyline or gabapentin (none superior; start low) — both on NEML; short NSAID course; early CRPS with abnormal bone scan: a bisphosphonate (check dental health). Opioids, calcitonin and oral steroids have weak evidence.",
        options: [
          { t: "Amitriptyline at night (or gabapentin), started low and titrated, alongside therapy", ok: true, why: "Neuropathic agents make rehabilitation possible.", ref: "Merck 2026" },
          { t: "Long-term tramadol", ok: false, harm: 20, pit: "opioids", why: "Opioids have weak evidence and cause harm." },
          { t: "Long-term oral prednisolone", ok: false, harm: 15, why: "Steroids have weak evidence." },
          { t: "Medicine instead of therapy", ok: false, harm: 15, why: "Medicines support, not replace, rehabilitation." }
        ] },
      { type: "choose", tag: "6–8 weeks", q: "After 8 weeks of therapy and amitriptyline she is not improving.", sec: "followup",
        teach: "Refer to a pain or rehabilitation service if no progress by 6–8 weeks: sympathetic blocks (conflicting evidence), neuromodulation for severe disabling disease, psychology. Sympathectomy is not recommended.",
        options: [
          { t: "Refer to a pain or rehabilitation service", ok: true, why: "No progress at 6–8 weeks is the trigger.", ref: "Chapter" },
          { t: "Surgical sympathectomy", ok: false, harm: 20, pit: "sympathectomy", why: "Its effect is unclear; it is avoided." },
          { t: "Stop therapy: it failed", ok: false, harm: 20, why: "Therapy continues; specialist input is added." },
          { t: "Start morphine", ok: false, harm: 20, pit: "opioids", why: "Opioids have weak evidence." }
        ] },
      { type: "choose", tag: "Cold foot", q: "A different patient has a cold, blue, painful foot after ankle surgery.", sec: "scenarios",
        teach: "Cold, blue foot with pain after ankle surgery: exclude vascular injury and DVT first.",
        options: [
          { t: "Exclude vascular injury and DVT first (pulses, Doppler)", ok: true, why: "A threatened limb must not be labelled CRPS.", ref: "Chapter" },
          { t: "CRPS: start physiotherapy", ok: false, harm: 25, pit: "skip-mimics", why: "Vascular injury must be excluded first." },
          { t: "Amitriptyline and review", ok: false, harm: 20, pit: "skip-mimics", why: "A vascular problem would be missed." },
          { t: "Elevate and wait a week", ok: false, harm: 20, why: "Delay risks the limb if there is a vascular injury." }
        ] },
      { type: "choose", tag: "Prevention", q: "How could fracture clinics reduce CRPS?", sec: "populations",
        teach: "After wrist fracture or cast: watch for disproportionate pain and swelling, loosen tight casts, and encourage early movement of the fingers. Outlook is better when treated early.",
        options: [
          { t: "Watch for disproportionate pain, loosen tight casts and encourage early finger movement", ok: true, why: "Early recognition and movement improve outcome.", ref: "Chapter" },
          { t: "Longer casting for all", ok: false, harm: 15, pit: "immobilise", why: "Prolonged immobilisation promotes CRPS." },
          { t: "Routine bone scans", ok: false, harm: 10, why: "Clinical watchfulness, not routine scans, is needed." },
          { t: "Opioids for all fractures", ok: false, harm: 15, pit: "opioids", why: "Opioids do not prevent CRPS." }
        ] }
    ],
    debrief: "<ul><li>Disproportionate burning pain, allodynia, swelling, colour/temperature/sweating change after injury → CRPS; exclude infection, DVT and fracture problems first.</li><li>Budapest: symptoms in ≥3 and signs in ≥2 categories; no test confirms it.</li><li>Move the limb: no slings or casts; desensitisation, graded exercise, mirror therapy 30 min daily × 4 weeks; CBT for fear.</li><li>Amitriptyline or gabapentin to support rehab; avoid long-term opioids; no sympathectomy.</li><li>Refer to pain/rehab if no progress by 6–8 weeks. Loosen tight casts and move fingers early.</li></ul>"
  });

  /* ===================== 2. Fibromyalgia: a positive diagnosis, not endless tests ===================== */
  add({
    id: "fibro-teacher-weekly-injections", chapter: "fibromyalgia-adult", chapterTitle: "Fibromyalgia — Chronic Widespread Pain",
    title: "Aching all over, injection every week", teaser: "A 42-year-old teacher has ached all over for two years, wakes unrefreshed, forgets words, and gets an injection and tramadol at a clinic every week. The consultant replaces the cycle of tests and injections with a diagnosis, a plan — and a question about snoring.", specialty: "Rheumatology", hue: 300, level: 3, diff: 5, band: 6,
    badge: "Diagnose, Don't Exclude", diagnosis: "Fibromyalgia with obstructive sleep apnoea",
    patient: "Woman, 42 years, 74 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "80", BP: "132/84", BMI: "31", Temp: "36.8 °C" }, start: 70, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Each needless injection and test reinforces the illness cycle." },
    objectives: [
      { t: "Make a positive diagnosis with limited tests", stages: [3, 4] },
      { t: "Lead with education, exercise and sleep", stages: [5] },
      { t: "Use medicines sparingly and stop harmful ones", stages: [6, 7] },
      { t: "Stay alert to other disease and mood", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "endless-tests", t: "Treating fibromyalgia as a diagnosis of exclusion after endless tests." },
      { id: "opioids", t: "Opioids for widespread pain." },
      { id: "osa-missed", t: "Ignoring sleep apnoea." },
      { id: "blame-fibro", t: "Blaming a new swollen joint on fibromyalgia." }
    ],
    intro: "<p>A <b>42-year-old teacher</b> has <b>ached all over for 2 years</b>, wakes <b>unrefreshed</b>, forgets words in class, and has had <b>many normal tests</b>. A private clinic gives her an <b>injection and tramadol every week</b>. She asks for an MRI of her whole spine.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Distribution and duration of pain", a: "<b>Both sides, above and below the waist, and neck and back; 2 years.</b>", k: "key", min: 1, why: "Widespread pain for ≥3 months is the core criterion.", sec: "glance" },
        { t: "Sleep, fatigue, memory", a: "<b>Unrefreshing sleep; fatigue; 'fibro fog'. Husband says she snores loudly and stops breathing.</b>", k: "key", min: 1, why: "Sleep symptoms are part of the disorder — and apnoea is treatable.", sec: "presentation" },
        { t: "Joint swelling, rash, weakness, weight loss", a: "None.", k: "key", min: 1, why: "These would point to another disease.", sec: "glance" },
        { t: "Mood and stress", a: "Low mood; stress at work.", k: "ok", min: 1, why: "Mood disorders worsen the course.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Joints and muscles", a: "<b>Tender muscle areas only; no swollen, red or warm joints; normal strength.</b>", k: "key", min: 1, why: "Synovitis or weakness would suggest another diagnosis.", sec: "presentation" },
        { t: "Neck, BMI, airway", a: "BMI 31; large neck.", k: "ok", min: 1, why: "Obesity and neck size raise OSA risk.", sec: "invest" }
      ] },
      { type: "tests", q: "Order a limited set of tests.", items: [
        { t: "FBC, metabolic panel, ESR/CRP, CK, TSH", tier: 2, tat: 60, a: "<b>All normal.</b>", k: "key", why: "A reasonable baseline; normal results support the diagnosis.", sec: "invest" },
        { t: "Sleep study (referral)", tier: 3, tat: 120, a: "<b>Moderate obstructive sleep apnoea.</b>", k: "key", why: "Untreated OSA keeps fatigue and pain going.", sec: "invest" },
        { t: "MRI of the whole spine", tier: 3, tat: 120, a: "Incidental minor disc bulges.", k: "harm", why: "Repeated imaging once the diagnosis is clear adds anxiety and misleading findings.", sec: "invest" },
        { t: "Full autoimmune panel for everyone", tier: 3, tat: 120, a: "Low-titre ANA.", k: "low", why: "Autoimmune tests only if clinically suggested.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "glance",
        teach: "Fibromyalgia: widespread pain ≥3 months (both sides, above and below the waist, axial) with fatigue, sleep and cognitive symptoms, normal examination apart from tenderness, and no better explanation. A positive diagnosis from the history — not exclusion after endless tests.",
        options: [
          { t: "Fibromyalgia (with obstructive sleep apnoea)", ok: true, why: "Widespread pain, sleep and cognitive symptoms, normal exam and tests.", ref: "Merck 2026" },
          { t: "Undiagnosed spinal disease: more scans", ok: false, harm: 20, pit: "endless-tests", why: "Endless tests cause anxiety and delay." },
          { t: "Rheumatoid arthritis", ok: false, harm: 15, why: "No synovitis; normal markers." },
          { t: "Polymyalgia rheumatica", ok: false, harm: 15, why: "She is 42 with normal ESR/CRP." }
        ] },
      { type: "choose", tag: "Explain", q: "How do you explain it?", sec: "manage",
        teach: "Explain: real pain from a sensitised nervous system; not damage, not dangerous. Avoid repeated imaging and referral loops once the diagnosis is clear.",
        options: [
          { t: "'Your pain is real; your nervous system has become over-sensitive — it is not damage and not dangerous'", ok: true, why: "A clear explanation is the first treatment.", ref: "Merck 2026" },
          { t: "'All your tests are normal, so nothing is wrong'", ok: false, harm: 20, why: "This dismisses real symptoms." },
          { t: "'We need more scans to be sure'", ok: false, harm: 15, pit: "endless-tests", why: "More scans reinforce fear." },
          { t: "'It is just stress'", ok: false, harm: 15, why: "Oversimplifying alienates the patient." }
        ] },
      { type: "choose", tag: "Core plan", multi: true, q: "What is the core management? Select all that apply.", sec: "manage",
        teach: "Aerobic exercise (brisk walking, swimming, cycling) increasing slowly; daily stretching (hold ~30 s, repeat ~5 times); sleep hygiene and treatment of OSA; stress management/CBT. No TENS, ultrasound or interferential therapy (NICE).",
        options: [
          { t: "Graded aerobic exercise (walking, swimming), slowly increased", ok: true, why: "Exercise is the most effective treatment.", ref: "NICE NG193" },
          { t: "Treat her sleep apnoea", ok: true, why: "OSA worsens fatigue and pain.", ref: "Merck 2026" },
          { t: "Daily stretching and stress management or CBT", ok: true, why: "Both help sleep, pain and coping." },
          { t: "Weekly TENS and ultrasound therapy", ok: false, harm: 10, why: "NICE advises against these for chronic primary pain." }
        ] },
      { type: "choose", tag: "Tramadol", q: "She asks to continue weekly tramadol and injections.", sec: "scenarios",
        teach: "Avoid opioids; NSAIDs and paracetamol are not effective here; injections do not help long term. Agree an exercise and sleep plan instead.",
        options: [
          { t: "Explain why opioids and injections do not help long term, taper off, and agree the exercise and sleep plan", ok: true, why: "Opioids cause dependence without benefit.", ref: "NICE NG193" },
          { t: "Continue tramadol: it is her choice", ok: false, harm: 20, pit: "opioids", why: "Opioids cause dependence and do not help fibromyalgia." },
          { t: "Switch to morphine", ok: false, harm: 25, pit: "opioids", why: "Stronger opioids add harm." },
          { t: "Add daily diclofenac", ok: false, harm: 10, why: "NSAIDs are not effective in fibromyalgia." }
        ] },
      { type: "choose", tag: "Adjunct", q: "Which medicine adjunct, if any?", sec: "drugs",
        teach: "Amitriptyline 10–50 mg at bedtime (lowest effective dose; on NEML) or duloxetine (not on NEML). Pregabalin/gabapentin: Merck uses for sleep problems; NICE advises not to start. Stop drugs that do not help.",
        options: [
          { t: "Amitriptyline 10 mg at bedtime, adjusted to the lowest effective dose", ok: true, why: "Low-dose amitriptyline gives modest help and is on the NEML.", ref: "Merck 2026" },
          { t: "Amitriptyline 100 mg at bedtime", ok: false, harm: 20, why: "This is ten times the starting dose." },
          { t: "Pregabalin as first choice", ok: false, harm: 10, why: "NICE advises not to start it; it is not on the NEML." },
          { t: "Long-term prednisolone", ok: false, harm: 20, why: "Steroids have no role in treating fibromyalgia." }
        ] },
      { type: "choose", tag: "New joint", q: "Six months later she has a hot, swollen right knee.", sec: "scenarios",
        teach: "New swollen joint in a known fibromyalgia patient: assess as any new arthritis — do not blame fibromyalgia.",
        options: [
          { t: "Assess as new arthritis (examine, aspirate, bloods)", ok: true, why: "Fibromyalgia does not cause swollen joints.", ref: "Merck 2026" },
          { t: "It is her fibromyalgia", ok: false, harm: 25, pit: "blame-fibro", why: "A swollen hot joint is new disease." },
          { t: "Increase amitriptyline", ok: false, harm: 20, pit: "blame-fibro", why: "The joint needs diagnosis." },
          { t: "Tramadol for the knee", ok: false, harm: 20, pit: "opioids", why: "Diagnosis comes first; opioids are avoided." }
        ] },
      { type: "choose", tag: "RA overlap", q: "A different patient with RA has widespread pain but no synovitis and normal CRP. The team wants to escalate methotrexate.", sec: "populations",
        teach: "People with RA or lupus: fibromyalgia can be mistaken for a flare — check for synovitis and markers before escalating immunosuppression.",
        options: [
          { t: "Look for synovitis and markers first; this may be coexisting fibromyalgia, not a flare", ok: true, why: "Escalating immunosuppression would add harm without benefit.", ref: "Merck 2026" },
          { t: "Escalate methotrexate", ok: false, harm: 20, why: "No evidence of active RA." },
          { t: "Add a biologic", ok: false, harm: 20, why: "Not indicated without synovitis." },
          { t: "Steroid injection into every tender point", ok: false, harm: 15, why: "Tender points are not inflamed joints." }
        ] }
    ],
    debrief: "<ul><li>Widespread pain ≥3 months + fatigue, unrefreshing sleep, fog, normal exam = positive diagnosis of fibromyalgia.</li><li>Limited tests (FBC, ESR/CRP, CK, TSH); no imaging loops; ask about snoring — treat OSA.</li><li>Explain sensitisation; graded aerobic exercise, stretching, sleep, CBT.</li><li>No opioids or weekly injections; NSAIDs ineffective. Amitriptyline 10 mg at night if needed.</li><li>New swollen joint = new disease. In RA/lupus, check synovitis before escalating.</li></ul>"
  });

  /* ===================== 3. Raynaud: primary or the start of scleroderma? ===================== */
  add({
    id: "raynaud-puffy-fingers-atenolol", chapter: "raynaud-phenomenon", chapterTitle: "Raynaud Phenomenon",
    title: "White fingers starting at 48", teaser: "A 48-year-old woman's fingers turn white then blue in the Bumthang cold — something new for her. She has puffy fingers, heartburn, and was put on atenolol last year. The consultant separates benign primary Raynaud from the early signs of systemic sclerosis, and removes the drug that is making it worse.", specialty: "Rheumatology", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Late Onset Means Look", diagnosis: "Secondary Raynaud phenomenon suggesting early systemic sclerosis, worsened by a beta-blocker",
    patient: "Woman, 48 years", setting: "National referral hospital, Thimphu (JDWNRH), referred from Bumthang",
    vitals: { BP: "148/92", Pulse: "64", Temp: "36.5 °C", SpO2: "97%" }, start: 70, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "Uncontrolled attacks and untreated disease risk digital ulcers." },
    objectives: [
      { t: "Recognise secondary features and investigate", stages: [3, 4] },
      { t: "Remove triggers and protect from cold", stages: [5, 6] },
      { t: "Use drugs only when needed and recognise emergencies", stages: [7, 8] },
      { t: "Reassure primary Raynaud without over-investigating", stages: [9] }
    ],
    pitfalls: [
      { id: "beta-blocker", t: "Continuing or prescribing a beta-blocker." },
      { id: "ignore-late", t: "Ignoring new Raynaud after 40." },
      { id: "hands-only", t: "Warming only the hands." },
      { id: "drug-mild", t: "Drug treatment for rare mild attacks." }
    ],
    intro: "<p>A <b>48-year-old woman</b> from Bumthang has, for <b>6 months</b>, had <b>fingers that turn white then blue</b> in the cold. She never had this before. Her <b>fingers look puffy</b>, she has <b>heartburn</b>, and she started <b>atenolol</b> for blood pressure last year.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset and pattern", a: "<b>Started at 48</b>; painful, sometimes one hand more than the other.", k: "key", min: 1, why: "Onset after 40 and asymmetric painful attacks suggest secondary Raynaud.", sec: "presentation" },
        { t: "Other symptoms", a: "<b>Puffy fingers, heartburn, difficulty swallowing dry food.</b>", k: "key", min: 1, why: "Puffy fingers and oesophageal symptoms are red flags for systemic sclerosis.", sec: "scenarios" },
        { t: "Medicines and smoking", a: "<b>Atenolol</b> since last year; smokes 5 a day.", k: "key", min: 1, why: "Beta-blockers and nicotine trigger vasospasm.", sec: "overview" },
        { t: "Vibrating tools, migraine drugs", a: "None.", k: "ok", min: 1, why: "Vibration and some migraine drugs cause secondary Raynaud.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine her hands.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fingertips and nailfolds", a: "<b>A small fingertip pit; dilated nailfold capillaries visible with a lens.</b>", k: "key", min: 1, why: "Pits and abnormal nailfolds suggest secondary disease.", sec: "invest" },
        { t: "Skin", a: "<b>Puffy fingers; slight skin tightening.</b>", k: "key", min: 1, why: "Early scleroderma signs.", sec: "presentation" },
        { t: "Pulses and Allen test", a: "Normal.", k: "ok", min: 1, why: "Excludes fixed arterial occlusion.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "ANA", tier: 3, tat: 120, a: "<b>Positive, centromere pattern.</b>", k: "key", why: "ANA, then specific antibodies.", sec: "invest" },
        { t: "Anti-centromere, anti-Scl-70, FBC, ESR/CRP, thyroid", tier: 3, tat: 120, a: "<b>Anti-centromere positive</b>; others normal.", k: "key", why: "Specific antibodies predict systemic sclerosis.", sec: "invest" },
        { t: "Nailfold capillaroscopy (specialist)", tier: 3, tat: 120, a: "<b>Giant capillaries and haemorrhages.</b>", k: "key", why: "Abnormal capillaroscopy suggests systemic sclerosis.", sec: "invest" },
        { t: "Angiography of both arms", tier: 3, tat: 120, a: "Not indicated: pulses normal.", k: "low", why: "Vascular studies are for one-sided or fixed ischaemia.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Primary or secondary?", sec: "presentation",
        teach: "Secondary features: onset >40 (or in childhood), severe/painful/asymmetric attacks, ulcers or pits, positive ANA or specific antibodies, connective tissue disease features. Abnormal capillaroscopy plus scleroderma antibodies best predict progression to systemic sclerosis.",
        options: [
          { t: "Secondary Raynaud with features of early systemic sclerosis", ok: true, why: "Late onset, pits, puffy fingers, anti-centromere and abnormal capillaroscopy.", ref: "Klein-Weigel 2021" },
          { t: "Primary Raynaud: reassure", ok: false, harm: 20, pit: "ignore-late", why: "New Raynaud after 40 with these features is secondary." },
          { t: "Acrocyanosis", ok: false, harm: 10, why: "Her attacks are episodic with sharp colour change." },
          { t: "Chilblains", ok: false, harm: 10, why: "Chilblains are itchy swellings lasting days." }
        ] },
      { type: "choose", tag: "Next", q: "What next for the underlying disease?", sec: "scenarios",
        teach: "New Raynaud after 40 with puffy fingers and heartburn: red flags for systemic sclerosis — ANA, specific antibodies, rheumatology.",
        options: [
          { t: "Rheumatology referral for early systemic sclerosis", ok: true, why: "Early specialist care changes outcomes.", ref: "Chapter" },
          { t: "No referral: treat the Raynaud only", ok: false, harm: 20, pit: "ignore-late", why: "The underlying disease needs specialist care." },
          { t: "Repeat ANA in 5 years", ok: false, harm: 15, why: "She already has secondary features." },
          { t: "Steroids now", ok: false, harm: 15, why: "Treatment is a specialist decision." }
        ] },
      { type: "choose", tag: "Atenolol", q: "What about the atenolol for her BP?", sec: "scenarios",
        teach: "Hypertensive patient on atenolol with Raynaud: switch to a dihydropyridine calcium channel blocker — it treats both. Avoid beta-blockers, clonidine and ergots.",
        options: [
          { t: "Stop atenolol; switch to nifedipine SR (or amlodipine), which treats BP and Raynaud", ok: true, why: "A dihydropyridine CCB treats both problems.", ref: "Merck 2025" },
          { t: "Continue atenolol", ok: false, harm: 20, pit: "beta-blocker", why: "Beta-blockers worsen vasospasm." },
          { t: "Switch to propranolol", ok: false, harm: 20, pit: "beta-blocker", why: "Another beta-blocker would also worsen it." },
          { t: "Add clonidine", ok: false, harm: 15, why: "Clonidine worsens vasospasm." }
        ] },
      { type: "choose", tag: "Cold", multi: true, q: "What else does she do every day in the Bumthang winter? Select all that apply.", sec: "manage",
        teach: "Keep warm — gloves, warm socks, hat and warm core clothing; warm hands at the first sign of an attack; protect from cold, wet and wind; stop smoking; stress management; a Raynaud diary.",
        options: [
          { t: "Warm the whole body: gloves, socks, hat and warm core clothing", ok: true, why: "Whole-body cold triggers attacks.", ref: "Merck 2025" },
          { t: "Stop smoking completely", ok: true, why: "Nicotine is a common, overlooked trigger." },
          { t: "Keep a Raynaud diary", ok: true, why: "It shows whether treatment helps." },
          { t: "Warm only the hands; a light jacket is fine", ok: false, harm: 10, pit: "hands-only", why: "Whole-body cold triggers attacks, so core warmth matters too." }
        ] },
      { type: "choose", tag: "Ulcer", q: "In January she develops a painful black fingertip.", sec: "scenarios",
        teach: "Finger ulcers, gangrene or a persistently white painful finger → same-day specialist care: wound care, antibiotics if infected, analgesia; severe ischaemia may need IV prostaglandin (iloprost) in hospital.",
        options: [
          { t: "Same-day hospital review for critical digital ischaemia", ok: true, why: "Gangrene threatens the finger.", ref: "Merck 2025" },
          { t: "Warm gloves and review in a month", ok: false, harm: 30, why: "A black fingertip needs urgent care." },
          { t: "Increase nifedipine and wait", ok: false, harm: 20, why: "Critical ischaemia needs hospital treatment." },
          { t: "Topical steroid", ok: false, harm: 20, why: "Not a treatment for ischaemia." }
        ] },
      { type: "choose", tag: "Drug threshold", q: "A different woman has 2 mild attacks a winter.", sec: "conflicts",
        teach: "Infrequent mild attacks need no drug. Medicines (nifedipine SR first) only if attacks are frequent or disabling — expect fewer attacks, not none.",
        options: [
          { t: "No drug: warmth and trigger avoidance", ok: true, why: "Drugs cause side effects without benefit in rare mild attacks.", ref: "Klein-Weigel 2021" },
          { t: "Nifedipine SR daily", ok: false, harm: 10, pit: "drug-mild", why: "Not needed for rare mild attacks." },
          { t: "Sildenafil", ok: false, harm: 15, pit: "drug-mild", why: "Reserved for severe secondary disease with ulcers." },
          { t: "Specialist capillaroscopy for everyone", ok: false, harm: 10, why: "Only if secondary features are present." }
        ] },
      { type: "choose", tag: "Primary", q: "A 22-year-old woman has white fingers in winter; examination normal; ANA negative.", sec: "followup",
        teach: "Primary Raynaud with no warning features: warmth and reassurance; no routine specialist follow-up; return if attacks worsen or fingers swell. Negative ANA with no artery occlusion makes later connective tissue disease unlikely.",
        options: [
          { t: "Primary Raynaud: reassure, warmth advice, return if new features — no specialist follow-up", ok: true, why: "Young onset, normal exam and negative ANA mean benign disease.", ref: "Klein-Weigel 2021" },
          { t: "Annual capillaroscopy for life", ok: false, harm: 10, why: "Not needed for primary Raynaud." },
          { t: "Start nifedipine now", ok: false, harm: 10, pit: "drug-mild", why: "Non-drug measures come first for primary Raynaud." },
          { t: "Full vascular imaging", ok: false, harm: 10, why: "Vascular imaging is not indicated with normal pulses." }
        ] }
    ],
    debrief: "<ul><li>White → blue → red fingers with cold. Primary: young, symmetric, mild, ANA negative. Secondary: onset >40 (or childhood), asymmetric, pits/ulcers, puffy fingers, positive antibodies.</li><li>Secondary features → ANA, specific antibodies (anti-centromere, Scl-70), capillaroscopy, rheumatology.</li><li>Stop beta-blockers; switch to nifedipine SR or amlodipine. Whole-body warmth, stop smoking, diary.</li><li>Drugs only for frequent/disabling attacks. Black fingertip = same-day hospital.</li><li>Primary Raynaud: reassure, no routine follow-up.</li></ul>"
  });

  /* ===================== 4. Relapsing polychondritis: red ears and a hoarse voice ===================== */
  add({
    id: "rp-red-ears-hoarse", chapter: "relapsing-polychondritis", chapterTitle: "Relapsing Polychondritis",
    title: "Both ears red, lobes spared", teaser: "A 50-year-old has had three courses of antibiotics for 'ear cellulitis'. Both ears are red and painful, but the lobes are normal. His nose bridge aches and his voice is hoarse. The ears are the clue; the airway is the danger.", specialty: "Rheumatology / ENT", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Look at the Lobe", diagnosis: "Relapsing polychondritis with laryngotracheal involvement",
    patient: "Man, 50 years, 64 kg", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "92", RR: "20", SpO2: "96%", Temp: "37.4 °C" }, start: 65, target: 137,
    decay: { grace: 132, every: 12, drop: 2, why: "Airway cartilage inflammation can progress to collapse." },
    objectives: [
      { t: "Recognise chondritis and exclude mimics", stages: [3, 4] },
      { t: "Assess the airway and treat by severity", stages: [5, 6, 7] },
      { t: "Plan anaesthesia and supportive care safely", stages: [8, 9] },
      { t: "Recognise eye disease and VEXAS", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "cellulitis-again", t: "Treating bilateral red ears as cellulitis repeatedly." },
      { id: "ignore-hoarse", t: "Ignoring hoarseness." },
      { id: "routine-intubation", t: "Routine intubation without an airway plan." },
      { id: "collagen-ab", t: "Relying on anti-collagen II antibodies." }
    ],
    intro: "<p>A <b>50-year-old man</b> has had <b>three courses of antibiotics for ear cellulitis</b> in 4 months. Now <b>both ears are red and painful</b>, the <b>bridge of his nose aches</b>, and for 2 weeks his <b>voice has been hoarse</b>.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ear episodes", a: "<b>Both ears, recurrent, no trauma or piercing, antibiotics did not help.</b>", k: "key", min: 1, why: "Bilateral recurrent ear inflammation without trauma suggests chondritis.", sec: "presentation" },
        { t: "Voice, breathing, cough", a: "<b>Hoarse for 2 weeks; tender throat; breathless on stairs.</b>", k: "key", min: 1, why: "Airway involvement occurs in about half and is the main cause of death.", sec: "glance" },
        { t: "Eyes, joints, hearing", a: "Sore red eye last month; knee aches.", k: "key", min: 1, why: "Eye, joint and inner-ear features are McAdam criteria.", sec: "presentation" },
        { t: "Sinus symptoms, blood in urine", a: "None.", k: "ok", min: 1, why: "These would suggest GPA.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ears", a: "<b>Both auricles red and swollen; the lobes are normal.</b>", k: "key", min: 1, why: "Sparing of the cartilage-free lobe points to chondritis.", sec: "presentation" },
        { t: "Nose and larynx", a: "<b>Tender nasal bridge; tender over the larynx.</b>", k: "key", min: 1, why: "Nasal and laryngeal chondritis.", sec: "presentation" },
        { t: "Stridor", a: "No stridor at rest.", k: "ok", min: 1, why: "Stridor would be an airway emergency.", sec: "scenarios" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "FBC, ESR/CRP, creatinine, urine", tier: 2, tat: 60, a: "ESR 64; normal creatinine and urine; MCV normal.", k: "key", why: "Inflammation; kidney screen.", sec: "invest" },
        { t: "PR3-ANCA", tier: 3, tat: 120, a: "Negative.", k: "key", why: "Excludes GPA, the main mimic.", sec: "ddx" },
        { t: "Spirometry with flow-volume loop and expiratory chest CT", tier: 3, tat: 120, a: "<b>Flattened loop; tracheal wall thickening with expiratory narrowing.</b>", k: "key", why: "Shows airway involvement.", sec: "invest" },
        { t: "Laryngoscopy (ENT)", tier: 3, tat: 60, a: "Subglottic swelling.", k: "key", why: "Assesses the upper airway.", sec: "invest" },
        { t: "Anti-collagen II antibodies to confirm", tier: 3, tat: 120, a: "Negative.", k: "low", why: "Neither sensitive nor specific.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "presentation",
        teach: "Relapsing polychondritis: recurrent cartilage inflammation — ear (lobe spared), nose, airway, eyes, joints. McAdam: ≥3 of bilateral auricular chondritis, non-erosive polyarthritis, nasal chondritis, ocular inflammation, respiratory chondritis, cochlear/vestibular dysfunction. Clinical diagnosis after excluding infection and GPA.",
        options: [
          { t: "Relapsing polychondritis with airway involvement", ok: true, why: "Bilateral ear, nasal, eye, joint and airway chondritis; ANCA negative.", ref: "Merck 2024" },
          { t: "Recurrent ear cellulitis", ok: false, harm: 20, pit: "cellulitis-again", why: "Bilateral, lobe-sparing, antibiotic-resistant inflammation is chondritis." },
          { t: "Granulomatosis with polyangiitis", ok: false, harm: 15, why: "ANCA negative, no sinus or kidney disease." },
          { t: "Laryngitis", ok: false, harm: 15, why: "Hoarseness here is from airway chondritis." }
        ] },
      { type: "choose", tag: "The lobe", q: "What should have stopped the third course of antibiotics?", sec: "pearls",
        teach: "Treating bilateral red ears as cellulitis repeatedly delays diagnosis. Look at the lobe; ask about nose, eyes, voice. Recurrent 'cellulitis' of one ear not responding: check the lobe — sparing suggests chondritis.",
        options: [
          { t: "Both ears, spared lobes and no response to antibiotics", ok: true, why: "The lobe has no cartilage, so sparing points to chondritis.", ref: "Merck 2024" },
          { t: "Nothing: antibiotics were reasonable each time", ok: false, harm: 15, pit: "cellulitis-again", why: "The pattern was clear by the second course." },
          { t: "Only a biopsy could have shown it", ok: false, harm: 10, why: "It is a clinical diagnosis; biopsy is rarely needed." },
          { t: "An anti-collagen II test", ok: false, harm: 10, pit: "collagen-ab", why: "Anti-collagen II antibodies are neither sensitive nor specific." }
        ] },
      { type: "choose", tag: "Airway", q: "Why does his hoarseness change everything?", sec: "complications",
        teach: "Airway (larynx, trachea, bronchi) involvement is the main cause of death. Hoarseness, stridor or breathlessness → urgent ENT, spirometry, CT; specialist airway team.",
        options: [
          { t: "Airway chondritis can collapse the trachea — it is the main cause of death", ok: true, why: "Airway disease needs urgent, intensive treatment.", ref: "Merck 2024" },
          { t: "Hoarseness is minor", ok: false, harm: 20, pit: "ignore-hoarse", why: "It can herald airway collapse." },
          { t: "Voice rest is enough", ok: false, harm: 20, pit: "ignore-hoarse", why: "The cartilage needs immunosuppression." },
          { t: "Antibiotics for laryngitis", ok: false, harm: 15, why: "This is airway chondritis, not an infection." }
        ] },
      { type: "choose", tag: "Treatment", q: "Airway involvement, 64 kg. What treatment?", sec: "manage",
        teach: "Severe disease (airway, eye, heart, vessels, kidney): high-dose steroids plus an immunosuppressant (cyclophosphamide, ciclosporin, TNF inhibitors, abatacept, IL-6 inhibitors); methotrexate 15–25 mg weekly for steroid-refractory disease. Mild ear/nose disease alone: NSAID, colchicine or dapsone.",
        options: [
          { t: "High-dose prednisolone plus an immunosuppressant, with ENT/airway team", ok: true, why: "Airway disease is severe disease.", ref: "Merck 2024" },
          { t: "Ibuprofen alone", ok: false, harm: 20, why: "NSAIDs are for mild ear/nose disease only." },
          { t: "Methotrexate 15–25 mg daily", ok: false, harm: 30, why: "Methotrexate is weekly; daily dosing is lethal." },
          { t: "Dapsone alone", ok: false, harm: 15, why: "Dapsone is for mild disease." }
        ] },
      { type: "choose", tag: "Stridor", q: "A week later he develops stridor.", sec: "scenarios",
        teach: "New hoarseness and stridor: airway emergency — ENT/anaesthetist; steroids; avoid casual intubation. Tracheostomy or stent for stridor, combined with immunosuppression; BiPAP can support collapsing airways.",
        options: [
          { t: "Airway emergency: senior ENT and anaesthesia, steroids, plan tracheostomy or stent", ok: true, why: "Stridor means critical narrowing.", ref: "Zhou 2026" },
          { t: "Nebulised salbutamol and observe", ok: false, harm: 25, why: "Stridor from chondritis needs an airway plan." },
          { t: "Junior doctor intubates on the ward", ok: false, harm: 30, pit: "routine-intubation", why: "Intubation can precipitate collapse; specialists and a surgical airway plan are needed." },
          { t: "Stent without immunosuppression", ok: false, harm: 15, why: "Stenosis recurs without immunosuppression." }
        ] },
      { type: "choose", tag: "Surgery", q: "He later needs a hernia operation.", sec: "manage",
        teach: "Avoid endotracheal intubation where possible; if needed, prepare for emergency cricothyrotomy. Anaesthetic plan in advance.",
        options: [
          { t: "Anaesthetic airway plan in advance; avoid intubation if possible; cricothyrotomy ready", ok: true, why: "The airway may collapse with intubation.", ref: "Merck 2024" },
          { t: "Routine general anaesthesia with intubation", ok: false, harm: 25, pit: "routine-intubation", why: "Routine intubation risks airway collapse." },
          { t: "Cancel all surgery forever", ok: false, harm: 10, why: "Surgery can be done with planning." },
          { t: "Stop immunosuppression before surgery", ok: false, harm: 15, why: "Disease control protects the airway." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "What supportive care goes with combined immunosuppression? Select all that apply.", sec: "manage",
        teach: "Pneumocystis prophylaxis on combined immunosuppression; vaccines (pneumococcal, influenza, COVID-19); bone protection on long-term steroids; monitor blood counts and liver tests on methotrexate.",
        options: [
          { t: "Pneumocystis prophylaxis", ok: true, why: "Combined immunosuppression raises PCP risk.", ref: "Merck 2024" },
          { t: "Pneumococcal and influenza vaccines", ok: true, why: "Vaccines prevent infection during immunosuppression." },
          { t: "Bone protection on long-term steroids", ok: true, why: "Steroids cause osteoporosis." },
          { t: "Live vaccines on high-dose steroids", ok: false, harm: 15, why: "Live vaccines are avoided on heavy immunosuppression." }
        ] },
      { type: "choose", tag: "Eye", q: "His eye becomes red and painful with reduced vision.", sec: "scenarios",
        teach: "RP with scleritis: urgent ophthalmology; systemic immunosuppression. Scleritis can be resistant and cause visual loss.",
        options: [
          { t: "Urgent ophthalmology and systemic immunosuppression", ok: true, why: "Scleritis threatens sight.", ref: "Merck 2024" },
          { t: "Antibiotic eye drops", ok: false, harm: 20, why: "This is inflammation, not infection." },
          { t: "Review in 2 weeks", ok: false, harm: 20, why: "Scleritis needs urgent review." },
          { t: "Stop all treatment", ok: false, harm: 20, why: "Active disease needs more treatment." }
        ] },
      { type: "choose", tag: "VEXAS", q: "A different patient: 68-year-old man with RP, recurrent fevers and MCV 110.", sec: "populations",
        teach: "Older man with RP, fever and macrocytosis: think VEXAS (UBA1 mutation) — bone marrow and UBA1 testing; may develop MDS or myeloma; haematology.",
        options: [
          { t: "Suspect VEXAS: bone marrow and UBA1 testing, haematology", ok: true, why: "VEXAS carries blood cancer risk.", ref: "Merck 2024" },
          { t: "B12 deficiency only", ok: false, harm: 15, why: "Fever and RP in an older man point to VEXAS." },
          { t: "Recurrent infections: antibiotics", ok: false, harm: 15, why: "The pattern is autoinflammatory." },
          { t: "Ignore the MCV", ok: false, harm: 15, why: "Macrocytosis is a key clue." }
        ] }
    ],
    debrief: "<ul><li>Red painful ears with the LOBE SPARED, both sides, not responding to antibiotics → relapsing polychondritis.</li><li>Check nose, eyes, joints, hearing — and above all the airway (hoarseness, stridor): spirometry/flow-volume, expiratory CT, laryngoscopy. Exclude GPA (ANCA).</li><li>Mild ear/nose: NSAID, colchicine or dapsone. Airway/eye/heart: high-dose steroids + immunosuppressant; methotrexate is weekly.</li><li>Stridor: specialist airway team; avoid casual intubation; cricothyrotomy ready.</li><li>PCP prophylaxis, vaccines, bone protection. Older man + fever + macrocytosis = VEXAS.</li></ul>"
  });

  /* ===================== 5. Paget disease: high ALP, the right pain source and the right dose ===================== */
  add({
    id: "paget-alp-hip-old-man", chapter: "paget-disease-bone", chapterTitle: "Paget Disease of Bone",
    title: "A high ALP and a sore hip", teaser: "A 72-year-old has a raised alkaline phosphatase on a routine test and right hip pain. The liver tests are otherwise normal. Paget disease is rare in Asia, the first-line drug is not on the NEML, and the hip pain may not even be from the Paget. The consultant sorts out all three.", specialty: "Endocrinology / Orthopaedics", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Find the Pain Source", diagnosis: "Paget disease of the pelvis and right femur with adjacent hip osteoarthritis",
    patient: "Man, 72 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "136/82", Pulse: "74", Temp: "36.7 °C", ALP: "3× normal" }, start: 75, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Untreated active Paget disease keeps weakening bone." },
    objectives: [
      { t: "Confirm Paget disease and exclude mimics", stages: [3, 4] },
      { t: "Decide who needs treatment and why", stages: [5, 6] },
      { t: "Give a bisphosphonate safely with what is available", stages: [7, 8] },
      { t: "Recognise sarcoma and follow up", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "oa-as-paget", t: "Treating osteoarthritis pain as Paget pain." },
      { id: "low-vitd", t: "Giving a bisphosphonate with low vitamin D." },
      { id: "osteoporosis-dose", t: "Using the osteoporosis dose of alendronate." },
      { id: "new-pain", t: "Ignoring new severe pain at a pagetic site." }
    ],
    intro: "<p>A <b>72-year-old man</b> had a routine blood test showing an <b>alkaline phosphatase three times normal</b>. He has <b>right hip and groin pain</b> on walking for a year, and his right thigh looks slightly bowed.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain pattern", a: "<b>Groin pain on walking and at start-up; a deep thigh ache at night.</b>", k: "key", min: 1, why: "Joint pain with activity suggests OA; deep night ache can be Paget bone pain.", sec: "presentation" },
        { t: "Weight loss, urinary symptoms, known cancer", a: "None; PSA normal last year.", k: "key", min: 1, why: "Bone metastases (prostate, breast) are the main mimic.", sec: "ddx" },
        { t: "Hearing, headache, family history", a: "Hearing fine; father had 'bent legs'.", k: "ok", min: 1, why: "Skull involvement causes deafness; family history in 15–30%.", sec: "overview" },
        { t: "Teeth", a: "<b>Two loose teeth; extraction planned.</b>", k: "key", min: 1, why: "Dental check before bisphosphonate (jaw osteonecrosis).", sec: "populations" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hip and thigh", a: "<b>Painful restricted hip rotation; mild femoral bowing; warm thigh.</b>", k: "key", min: 1, why: "Restricted rotation suggests OA; warmth and bowing suggest Paget.", sec: "presentation" },
        { t: "Skull and spine", a: "Normal.", k: "ok", min: 1, why: "Skull and spine involvement change risks.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "GGT, calcium, phosphate, creatinine (CrCl), 25-OH vitamin D", tier: 2, tat: 60, a: "<b>GGT normal</b>; Ca and PO4 normal; CrCl 58; <b>vitamin D low (14 ng/mL)</b>.", k: "key", why: "Normal GGT means bone ALP; CrCl and vitamin D are checked before bisphosphonates.", sec: "invest" },
        { t: "X-ray pelvis and femur", tier: 2, tat: 30, a: "<b>Coarse trabeculae, cortical thickening, bowing of the femur; hip joint space narrowed.</b>", k: "key", why: "X-ray confirms Paget and shows the OA.", sec: "invest" },
        { t: "Isotope bone scan", tier: 3, tat: 120, a: "Pelvis and right femur only.", k: "key", why: "Shows the extent.", sec: "invest" },
        { t: "Bone biopsy", tier: 3, tat: 120, a: "Not needed.", k: "low", why: "Biopsy is for uncertain diagnosis or new pain.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "glance",
        teach: "High ALP with normal GGT in an older adult plus typical X-ray (coarse trabeculae, cortical thickening, enlargement, bowing) = Paget disease. Rare in Asia, so exclude metastases (prostate, breast) and hyperparathyroidism.",
        options: [
          { t: "Paget disease of pelvis and femur, with hip osteoarthritis", ok: true, why: "Bone ALP, typical X-ray and scan; OA beside the pagetic bone.", ref: "Merck 2026" },
          { t: "Liver disease", ok: false, harm: 15, why: "GGT is normal, so the ALP is from bone." },
          { t: "Prostate cancer metastases", ok: false, harm: 10, why: "X-ray pattern and normal PSA fit Paget; biopsy only if unsure." },
          { t: "Hyperparathyroidism", ok: false, harm: 10, why: "A normal calcium argues against hyperparathyroidism." }
        ] },
      { type: "choose", tag: "Pain source", q: "Will a bisphosphonate cure his groin pain?", sec: "pearls",
        teach: "Decide the pain source: hip OA pain is not helped by Paget drugs. Osteoarthritis next to affected bone is the commonest complication (up to 50%). Drugs do not reverse deformity, arthritis or deafness.",
        options: [
          { t: "Probably not: groin pain on walking is the OA; the bisphosphonate treats the Paget bone pain", ok: true, why: "Matching pain to its source sets honest expectations.", ref: "Merck 2026" },
          { t: "Yes: all his pain is Paget", ok: false, harm: 25, pit: "oa-as-paget", why: "OA pain will not respond to bisphosphonates." },
          { t: "No treatment helps either", ok: false, harm: 10, why: "Bisphosphonates relieve Paget bone pain; OA has its own treatment." },
          { t: "Opioids for both", ok: false, harm: 15, why: "Paracetamol and NSAIDs come first." }
        ] },
      { type: "choose", tag: "Indication", q: "Does he need drug treatment?", sec: "manage",
        teach: "Treat: bone pain clearly from Paget; sites at risk (skull, spine, weight-bearing long bones, near major joints); before orthopaedic surgery on pagetic bone; ALP ≥2× normal. He has night bone pain, a weight-bearing femur near the hip and a possible hip replacement.",
        options: [
          { t: "Yes: Paget bone pain, a weight-bearing site near a joint, likely future hip surgery, ALP 3×", ok: true, why: "He meets several indications.", ref: "Merck 2026" },
          { t: "No: watch the ALP only", ok: false, harm: 15, why: "He has clear indications." },
          { t: "Only after the hip replacement", ok: false, harm: 15, why: "Pagetic bone bleeds; treat before surgery." },
          { t: "Calcitonin first-line", ok: false, harm: 10, why: "Calcitonin is for bisphosphonate intolerance." }
        ] },
      { type: "choose", tag: "Before the drug", multi: true, q: "What must be done before a bisphosphonate? Select all that apply.", sec: "populations",
        teach: "Check CrCl ≥35 mL/min; replete vitamin D first (hypocalcaemia risk after zoledronic acid); dental check and complete planned extractions (jaw osteonecrosis warning).",
        options: [
          { t: "Replete his low vitamin D first", ok: true, why: "Low vitamin D risks symptomatic hypocalcaemia.", ref: "Merck 2026" },
          { t: "Confirm CrCl ≥35 mL/min (his is 58)", ok: true, why: "Bisphosphonates are avoided below 35." },
          { t: "Dental review and complete the planned extractions first", ok: true, why: "Reduces jaw osteonecrosis risk." },
          { t: "Start the bisphosphonate today regardless of vitamin D", ok: false, harm: 30, pit: "low-vitd", why: "Symptomatic hypocalcaemia can follow." }
        ] },
      { type: "choose", tag: "Which drug", q: "Zoledronic acid is not on the NEML. The NEML has alendronate 70 mg weekly only.", sec: "conflicts",
        teach: "First line: zoledronic acid 5 mg IV once over ≥15 minutes (if obtainable). Alternative: alendronate 40 mg once daily for 6 months, fasting with a full glass of water, upright 30 minutes. The 70 mg weekly osteoporosis dose under-treats Paget.",
        options: [
          { t: "Zoledronic acid 5 mg IV once if obtainable; otherwise alendronate 40 mg daily for 6 months", ok: true, why: "These are the Paget regimens; supply is arranged.", ref: "Reclast/Fosamax labels" },
          { t: "Alendronate 70 mg once weekly", ok: false, harm: 25, pit: "osteoporosis-dose", why: "The osteoporosis dose under-treats Paget." },
          { t: "Zoledronic acid 50 mg IV", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Alendronate 40 mg daily taken with breakfast, lying down", ok: false, harm: 15, why: "It must be taken fasting, upright for 30 minutes." }
        ] },
      { type: "choose", tag: "After zoledronic", q: "Two days after zoledronic acid he has fever and aches.", sec: "scenarios",
        teach: "Fever and aches 2 days after zoledronic acid: acute-phase reaction (about 25%); paracetamol; settles in about 4 days. Calcium 1500 mg/day and vitamin D 800 IU/day after the infusion, especially for 2 weeks.",
        options: [
          { t: "Acute-phase reaction: paracetamol; it settles in about 4 days; continue calcium and vitamin D", ok: true, why: "This is expected in about a quarter of patients.", ref: "Merck 2026" },
          { t: "Sepsis: admit for IV antibiotics", ok: false, harm: 15, why: "The timing fits the acute-phase reaction." },
          { t: "Stop calcium and vitamin D", ok: false, harm: 20, why: "They prevent hypocalcaemia." },
          { t: "Give a second dose", ok: false, harm: 25, why: "Retreatment depends on ALP months later." }
        ] },
      { type: "choose", tag: "New pain", q: "Three years later he has new, severe, constant thigh pain and swelling.", sec: "scenarios",
        teach: "New severe pain in long-standing Paget: X-ray, MRI, biopsy — exclude osteosarcoma (under 1%).",
        options: [
          { t: "X-ray, MRI and biopsy to exclude osteosarcoma", ok: true, why: "New severe pain at a pagetic site can be sarcoma.", ref: "Merck 2026" },
          { t: "Repeat bisphosphonate and wait", ok: false, harm: 25, pit: "new-pain", why: "A sarcoma would be missed." },
          { t: "Stronger analgesia only", ok: false, harm: 25, pit: "new-pain", why: "New severe pain needs imaging." },
          { t: "Physiotherapy", ok: false, harm: 20, pit: "new-pain", why: "Not before excluding sarcoma." }
        ] },
      { type: "choose", tag: "Follow-up", q: "How do you follow his Paget disease?", sec: "followup",
        teach: "Check ALP 3–6 months after treatment and then periodically; consider re-treatment if ALP rises again, fails to normalise, or symptoms return. Review pain, gait and hearing.",
        options: [
          { t: "ALP 3–6 months after treatment, then periodically; retreat if it rises or symptoms return", ok: true, why: "ALP tracks disease activity.", ref: "Reclast label" },
          { t: "Bone scans every 3 months", ok: false, harm: 10, why: "ALP is the follow-up marker." },
          { t: "No follow-up", ok: false, harm: 15, why: "Relapse needs detection by periodic ALP checks." },
          { t: "Yearly bisphosphonate regardless", ok: false, harm: 10, why: "Retreatment is guided by ALP and symptoms." }
        ] }
    ],
    debrief: "<ul><li>High ALP with normal GGT in an older adult → X-ray (+ bone scan): Paget. Rare in Asia — exclude metastases.</li><li>Find the pain source: adjacent OA pain does not respond to bisphosphonates.</li><li>Treat if Paget bone pain, sites at risk, before surgery, or ALP ≥2×.</li><li>Before: CrCl ≥35, replete vitamin D, dental check.</li><li>Zoledronic acid 5 mg IV once (not on NEML) or alendronate 40 mg daily × 6 months — not the 70 mg weekly osteoporosis dose.</li><li>Acute-phase reaction after zoledronic acid; new severe pain = exclude osteosarcoma; ALP at 3–6 months.</li></ul>"
  });
})();
