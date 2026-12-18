/* Clinical Quest cases, set 246 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — missed for months.
   HPV oropharyngeal cancer as a 'branchial cyst', vulval cancer under years of steroid cream, neurogenic thoracic
   outlet syndrome vs ulnar neuropathy, dopa-responsive dystonia in a toe-walking child, restless legs with iron
   deficiency. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in
   it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Oropharyngeal cancer ===================== */
  add({
    id: "opc-young-cystic-neck-node-not-branchial", chapter: "oropharyngeal-cancer", chapterTitle: "Oropharyngeal Cancer (Tonsil and Tongue-Base Cancer, HPV-Related)",
    title: "A cystic neck lump in a non-smoker", teaser: "A 42-year-old non-smoking teacher has a painless cystic lump in the left neck for 2 months and right-ear pain with a normal ear. He has had three antibiotic courses for 'sore throat'. A surgeon plans to remove a 'branchial cyst'.", specialty: "ENT / Oncology", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Cystic Node Is Cancer", diagnosis: "HPV-positive (p16+) tonsil cancer with cystic nodal metastasis",
    patient: "Man, 42", setting: "ENT OPD, JDWNRH",
    vitals: { "Neck lump": "3 cm cystic", Weight: "70 kg", Smoking: "never", Ear: "normal" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Each month mislabelled as infection or cyst lets the cancer advance." },
    objectives: [
      { t: "Suspect", stages: [3, 4] },
      { t: "Work up and treat", stages: [5, 6] },
      { t: "Prevent", stages: [7] }
    ],
    pitfalls: [
      { id: "cyst", t: "Excising an adult cystic neck lump as a branchial cyst." },
      { id: "abx", t: "Repeated antibiotics without examination." }
    ],
    intro: "<p>A 42-year-old <b>non-smoker</b> with a <b>cystic neck lump</b>, <b>ear pain with a normal ear</b> and three antibiotic courses.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Throat, swallowing, ear, duration, tobacco, alcohol, partners", a: "<b>Two months of mild sore throat and pain on swallowing, left ear pain; never smoked; little alcohol; several past partners.</b>", k: "key", min: 1, why: "HPV-16 in younger non-smokers; symptoms > 2–3 weeks need ENT; referred ear pain.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ears, mouth, tonsils, neck, flexible scope", a: "<b>Ears normal. Left tonsil firm and enlarged with an irregular surface; 3 cm cystic level II neck node; no trismus.</b>", k: "key", min: 1, why: "Ear pain with a normal ear and a firm tonsil; cystic node.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FNA of the node; endoscopic biopsy; p16/HPV; CT", tier: 3, tat: 120, a: "<b>FNA: squamous cell carcinoma. Tonsil biopsy: SCC, p16 positive. CT: left tonsil primary with one cystic node; no distant disease.</b>", k: "key", why: "FNA, biopsy, p16 on every oropharyngeal tumour, CT ± PET.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cyst?", q: "The surgeon wants to excise a 'branchial cyst'. Your view?", sec: "ddx",
        teach: "Cystic lateral neck mass in adult: branchial cyst — but HPV nodal metastasis until proved otherwise. Neck mass, often cystic, may be the only sign.",
        options: [
          { t: "HPV nodal metastasis until proved otherwise — FNA and examine the oropharynx first", ok: true, why: "An adult cystic neck mass is HPV metastasis until proved otherwise.", ref: "Oropharyngeal cancer chapter [1]" },
          { t: "Excise as a branchial cyst", ok: false, harm: 25, pit: "cyst", why: "Excising a metastatic node first complicates treatment." },
          { t: "Fourth antibiotic course", ok: false, harm: 20, pit: "abx", why: "Avoid repeated antibiotics without examination." },
          { t: "Observe 6 months", ok: false, harm: 25, why: "Delay lets cancer advance." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "p16-positive tonsil SCC, one node. Select all correct.", sec: "manage",
        teach: "Surgery: transoral surgery for selected tumours; postoperative RT or chemoradiation when advanced. Radiotherapy primary (early) or chemoradiation (advanced); neck nodes always treated. MDT including dentist, speech therapist, nutritionist. Cisplatin concurrent. Bhutan: radiotherapy usually through referral abroad.",
        options: [
          { t: "MDT with dentist, speech therapist and nutritionist", ok: true, why: "This is the chapter's multidisciplinary team.", ref: "Oropharyngeal cancer chapter [2]" },
          { t: "Treat the neck nodes as well as the primary", ok: true, why: "Neck nodes are always treated.", ref: "Oropharyngeal cancer chapter [1] [2]" },
          { t: "Arrange radiotherapy or chemoradiation by referral abroad", ok: true, why: "Radiotherapy usually needs referral from Bhutan.", ref: "Oropharyngeal cancer chapter (Bhutan note)" },
          { t: "Lower-intensity treatment because p16 positive", ok: false, harm: 15, why: "Treatment is the same; de-intensification is still under study." }
        ] },
      { type: "choose", tag: "Prognosis", q: "He asks about his outlook.", sec: "glance",
        teach: "HPV-positive: 5-year disease-free survival > 80%; overall ~52%. HPV-negative worse.",
        options: [
          { t: "HPV-positive disease has a good outlook — over 80% disease-free at 5 years", ok: true, why: "Over 80% disease-free at 5 years is the chapter's figure.", ref: "Oropharyngeal cancer chapter [1]" },
          { t: "Under 10% survive", ok: false, harm: 15, why: "HPV-positive prognosis is good." },
          { t: "Same as HPV-negative smokers", ok: false, harm: 10, why: "HPV-positive does better." },
          { t: "Cure is certain without treatment", ok: false, harm: 25, why: "It needs full cancer treatment." }
        ] },
      { type: "choose", tag: "Primary care", scene: "<p>A BHU health assistant asks how to avoid missing the next one.</p>", q: "Rule?", sec: "manage",
        teach: "Primary care: refer throat or ear pain, dysphagia or neck lump lasting > 2–3 weeks; avoid repeated antibiotics without examination. Stop smoking and alcohol.",
        options: [
          { t: "Refer throat or ear pain, painful swallowing or neck lump lasting over 2–3 weeks", ok: true, why: "The chapter's referral threshold.", ref: "Oropharyngeal cancer chapter [2]" },
          { t: "Refer only smokers over 60", ok: false, harm: 15, why: "HPV cancer affects younger non-smokers." },
          { t: "Three antibiotic courses before referral", ok: false, harm: 20, pit: "abx", why: "Avoid repeated antibiotics without examination." },
          { t: "Refer only if weight loss", ok: false, harm: 15, why: "Weight loss is a late sign." }
        ] },
      { type: "choose", tag: "Prevent", q: "Population prevention?", sec: "populations",
        teach: "HPV vaccine — prevention. Bhutan's HPV vaccination programme (girls since 2010, extended to boys) is aimed at cervical cancer but should also lower HPV-related throat cancer.",
        options: [
          { t: "HPV vaccination of girls and boys", ok: true, why: "Should lower HPV-related throat cancer.", ref: "Oropharyngeal cancer chapter (Bhutan note)" },
          { t: "Annual neck CT for all adults", ok: false, harm: 15, why: "Not a listed screening measure." },
          { t: "Tonsillectomy for all children", ok: false, harm: 20, why: "This is not recommended in the chapter." },
          { t: "Vaccinate girls only — boys don't benefit", ok: false, harm: 10, why: "The programme extends to boys." }
        ] }
    ],
    debrief: `<ul><li><b>Adult cystic neck lump</b> = HPV node until proved otherwise; FNA, scope, p16.</li>
      <li>Ear pain with a normal ear; refer symptoms &gt; 2–3 weeks; no repeated blind antibiotics.</li>
      <li>MDT; nodes always treated; RT via referral abroad.</li>
      <li>HPV+: &gt; 80% disease-free at 5 years. HPV vaccine for girls and boys.</li></ul>`
  });

  /* ===================== 2. Vulval cancer ===================== */
  add({
    id: "vulva-ls-grandmother-lump-groin-node", chapter: "vulval-cancer", chapterTitle: "Vulval Cancer",
    title: "Years of itch, now a lump", teaser: "A 72-year-old grandmother has used steroid cream for 'itch down below' for years. Now she has a groin lump. She hadn't mentioned her vulva until asked. On examination there's a 3 cm ulcerated lump on white, crinkled skin.", specialty: "Gynae-oncology", hue: 320, level: 3, diff: 5, band: 6,
    badge: "Biopsy the Lump", diagnosis: "Vulval squamous cell carcinoma on lichen sclerosus with groin node",
    patient: "Woman, 72", setting: "Gynaecology OPD, JDWNRH",
    vitals: { "Vulval lesion": "3 cm ulcerated", "Groin node": "2 cm firm", Weight: "48 kg", BP: "140/82" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Spread to groin then pelvic nodes worsens survival." },
    objectives: [
      { t: "Diagnose", stages: [3, 4] },
      { t: "Stage and treat", stages: [5, 6] },
      { t: "Prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "steroid", t: "Continuing steroid cream on a non-healing lesion." },
      { id: "noexam", t: "Not examining the vulva." }
    ],
    intro: "<p>A 72-year-old with <b>years of vulval itch</b> on steroid cream, now a <b>groin lump</b> and a <b>3 cm ulcerated vulval lump</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Itch, lump, bleeding, treatments, smoking", a: "<b>Itch for 10 years; steroid cream on and off; a lump for 4 months that bleeds; groin swelling 1 month; ex-smoker.</b>", k: "key", min: 1, why: "Lesion not responding to steroid is a red flag; lichen sclerosus and smoking are risks.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Vulva, groins", a: "<b>White, thin, crinkled skin on both labia (lichen sclerosus); 3 cm ulcerated lump on the right labium majus, 1.5 cm from midline; firm mobile 2 cm right groin node.</b>", k: "key", min: 1, why: "Labia majora is the common site; groin node suggests spread.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Punch biopsy under local anaesthetic; imaging of groin", tier: 3, tat: 120, a: "<b>Punch biopsy: invasive squamous cell carcinoma, depth 4 mm, on lichen sclerosus (differentiated VIN). Groin ultrasound: one abnormal node.</b>", k: "key", why: "Punch biopsy under local anaesthetic; ~90% squamous.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis and pathway?", sec: "ddx",
        teach: "HPV-independent pathway: differentiated VIN on lichen sclerosus, older women. HPV-associated: usual-type VIN, younger. Red flag: lesion not responding to STI or steroid treatment.",
        options: [
          { t: "HPV-independent vulval SCC on lichen sclerosus", ok: true, why: "Older woman, lichen sclerosus, differentiated VIN.", ref: "Vulval cancer chapter (Merck; NCI)" },
          { t: "Lichen sclerosus flare — stronger steroid", ok: false, harm: 25, pit: "steroid", why: "Biopsy shows invasive cancer." },
          { t: "Bartholin abscess", ok: false, harm: 15, why: "Biopsy shows SCC; Bartholin is in the differential only." },
          { t: "Genital warts", ok: false, harm: 15, why: "Biopsy shows invasive cancer." }
        ] },
      { type: "choose", tag: "Stage", q: "3 cm, 4 mm invasion, suspicious node. Surgery?", sec: "manage",
        teach: "Stage IA (≤ 2 cm, invasion ≤ 1 mm): wide local excision, no node dissection. IB–II: radical local excision plus sentinel node biopsy or inguinofemoral lymphadenectomy. Stage III: node dissection and chemoradiation.",
        options: [
          { t: "Radical local excision with inguinofemoral node assessment (dissection for a clinically abnormal node)", ok: true, why: "Larger than IA, with a suspicious node, needs radical excision and node surgery.", ref: "Vulval cancer chapter (Merck; NCI)" },
          { t: "Wide local excision only, no node surgery", ok: false, harm: 25, why: "That is only for IA (≤ 2 cm, ≤ 1 mm)." },
          { t: "Steroid cream and review", ok: false, harm: 30, pit: "steroid", why: "Invasive cancer needs surgery." },
          { t: "Imiquimod cream", ok: false, harm: 20, why: "Imiquimod is for VIN, not invasive cancer." }
        ] },
      { type: "choose", tag: "Nodes", multi: true, q: "After surgery, node results guide treatment. Select all correct.", sec: "manage",
        teach: "SLN negative → observe; micrometastasis ≤ 2 mm → groin radiotherapy 50 Gy; macrometastasis > 2 mm → lymphadenectomy. Stage III: chemoradiation (cisplatin ± fluorouracil). DPYD variants raise 5-FU toxicity. Stage I > 90%, stage IV 15% 5-year survival.",
        options: [
          { t: "Sentinel node negative → observe", ok: true, why: "This is the chapter's node-management rule.", ref: "Vulval cancer chapter (Merck)" },
          { t: "Micrometastasis ≤ 2 mm → groin radiotherapy", ok: true, why: "This is the chapter's node-management rule.", ref: "Vulval cancer chapter (Merck)" },
          { t: "Node-positive stage III → chemoradiation with cisplatin ± fluorouracil", ok: true, why: "Chemoradiation is listed for stage III.", ref: "Vulval cancer chapter (Merck)" },
          { t: "Macrometastasis > 2 mm → observe", ok: false, harm: 20, why: "Macrometastasis needs lymphadenectomy." }
        ] },
      { type: "choose", tag: "5-FU", q: "Before fluorouracil, which check does the chapter mention?", sec: "drugs",
        teach: "Cisplatin ± fluorouracil: oncology; DPYD variants raise 5-FU toxicity (NCI).",
        options: [
          { t: "DPYD variants raise 5-FU toxicity — consider testing where available", ok: true, why: "DPYD is the chapter's 5-FU caution.", ref: "Vulval cancer chapter (NCI)" },
          { t: "G6PD only", ok: false, harm: 10, why: "The chapter names DPYD for 5-FU." },
          { t: "No checks needed", ok: false, harm: 15, why: "DPYD variants raise toxicity." },
          { t: "Double the dose in older women", ok: false, harm: 25, why: "Raises toxicity; oncology doses." }
        ] },
      { type: "choose", tag: "Prevention", q: "Her sister also has lichen sclerosus. Advice?", sec: "populations",
        teach: "Women with lichen sclerosus need regular examination and biopsy of any new lump or ulcer. Older women may not mention vulval symptoms — ask and examine. VIN: excision, laser or imiquimod 5%.",
        options: [
          { t: "Regular vulval examination; biopsy any new lump, ulcer or thickened area", ok: true, why: "The chapter's surveillance advice.", ref: "Vulval cancer chapter (Bhutan note)" },
          { t: "Steroid cream indefinitely without examination", ok: false, harm: 20, pit: "noexam", why: "Regular examination is needed." },
          { t: "Prophylactic vulvectomy", ok: false, harm: 25, why: "This is not recommended in the chapter." },
          { t: "No follow-up needed", ok: false, harm: 20, why: "Lichen sclerosus carries cancer risk." }
        ] }
    ],
    debrief: `<ul><li><b>Vulval lesion not responding to steroid</b> → punch biopsy. Ask and examine older women.</li>
      <li>IA (≤ 2 cm, ≤ 1 mm): WLE only; larger → radical excision + nodes.</li>
      <li>SLN−: observe; micro ≤ 2 mm: RT; macro: lymphadenectomy; III: cisplatin ± 5-FU (DPYD).</li>
      <li>Lichen sclerosus: regular examination and biopsy of new lumps.</li></ul>`
  });

  /* ===================== 3. Thoracic outlet syndrome ===================== */
  add({
    id: "tos-porter-ring-little-finger-overhead", chapter: "thoracic-outlet-syndrome", chapterTitle: "Thoracic Outlet Syndrome",
    title: "Tingling fingers when lifting overhead", teaser: "A 35-year-old woman who carries heavy loads has neck pain and tingling in the ring and little fingers of her right hand, worse with arms overhead. An orthopaedic colleague wants to decompress the ulnar nerve at the elbow. Surgery first is the wrong move here.", specialty: "Neurology", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Physio Before Knife", diagnosis: "Neurogenic thoracic outlet syndrome",
    patient: "Woman, 35", setting: "Neurology OPD, JDWNRH",
    vitals: { BP: "118/76", "Radial pulse": "equal", Grip: "normal", Weight: "55 kg" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Unneeded surgery harms; true vascular TOS must not be missed." },
    objectives: [
      { t: "Localise", stages: [3] },
      { t: "Treat", stages: [4, 5] },
      { t: "Surgery and vascular red flags", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "surgery", t: "Surgery before conservative care." },
      { id: "pancoast", t: "Missing a Pancoast tumour." }
    ],
    intro: "<p>A 35-year-old <b>load carrier</b> with <b>neck pain</b> and <b>ring/little finger tingling</b> worse with arms overhead.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Distribution, posture, elbow, smoking, colour change", a: "<b>Neck/shoulder pain spreading down the inner arm to ring and little fingers; worse overhead and carrying; no elbow pain; never smoked; no colour change or swelling.</b>", k: "key", min: 1, why: "C8–T1 distribution from the neck, worse overhead; no vascular symptoms; non-smoker.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Posture, sensation, elbow Tinel, Horner, pulses", a: "<b>Long neck, drooping shoulders. Reduced sensation in ring and little finger and inner forearm. No Tinel at the elbow. No Horner. Pulses equal, hand warm and pink.</b>", k: "key", min: 1, why: "Inner forearm loss is C8–T1 (beyond ulnar territory); no elbow Tinel; no Horner.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Nerve conduction/EMG; cervical X-ray for cervical rib; chest X-ray", tier: 3, tat: 120, a: "<b>NCS: normal ulnar conduction at elbow, mild lower-trunk changes. Cervical X-ray: small cervical rib on the right. Chest X-ray: clear apex.</b>", k: "key", why: "NCS/EMG; X-ray for cervical rib; clear apex excludes Pancoast.", sec: "invest" }
      ] },
      { type: "choose", tag: "Where", q: "Where is the lesion?", sec: "ddx",
        teach: "Neurogenic TOS (most): lower trunk of brachial plexus over the first rib. Ulnar neuropathy: elbow tenderness, Tinel at elbow. C8 radiculopathy: neck movement worsens. Carpal tunnel: thumb–middle. Pancoast: smoker, Horner, apical mass.",
        options: [
          { t: "Neurogenic TOS — lower trunk of brachial plexus (C8–T1)", ok: true, why: "Inner forearm loss, normal elbow conduction, cervical rib.", ref: "TOS chapter [1]" },
          { t: "Ulnar neuropathy at the elbow — decompress", ok: false, harm: 20, pit: "surgery", why: "No elbow Tinel; normal ulnar conduction." },
          { t: "Carpal tunnel", ok: false, harm: 10, why: "Carpal tunnel affects thumb–middle fingers." },
          { t: "Pancoast tumour", ok: false, harm: 10, pit: "pancoast", why: "Non-smoker, no Horner, clear apex." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "First treatment — select all.", sec: "manage",
        teach: "Physical therapy (posture, shoulder-girdle strengthening). NSAIDs; low-dose tricyclic (amitriptyline 10–25 mg at night). Surgery only for significant or progressive deficits not responding to conservative care, decided by a specialist.",
        options: [
          { t: "Posture and shoulder-girdle strengthening physiotherapy", ok: true, why: "Physiotherapy is the mainstay of treatment.", ref: "TOS chapter [1]" },
          { t: "NSAID (ibuprofen, NEML)", ok: true, why: "An NSAID is listed for TOS pain.", ref: "TOS chapter [1]" },
          { t: "Low-dose amitriptyline 10–25 mg at night", ok: true, why: "Low-dose tricyclic for neuropathic pain.", ref: "TOS chapter [1]" },
          { t: "First-rib resection now", ok: false, harm: 25, pit: "surgery", why: "Surgery only for progressive deficits failing conservative care." }
        ] },
      { type: "choose", tag: "Dose", q: "Which amitriptyline order is the error?", sec: "drugs",
        teach: "Low-dose tricyclic: amitriptyline 10–25 mg at night. Amitriptyline 25 mg on NEML.",
        options: [
          { t: "Amitriptyline 250 mg at night", ok: true, why: "Tenfold above the 10–25 mg low dose. Cardiotoxicity is STANDARD (not in chapter)." },
          { t: "Amitriptyline 10 mg at night", ok: false, harm: 10, why: "Within the 10–25 mg range." },
          { t: "Amitriptyline 25 mg at night", ok: false, harm: 10, why: "Within the range; NEML strength." },
          { t: "Warn about drowsiness", ok: false, harm: 10, why: "That is correct counselling." }
        ] },
      { type: "choose", tag: "Surgery", scene: "<p>Three months of physiotherapy later her symptoms are better; the orthopaedic colleague still asks about cutting the cervical rib.</p>", q: "When is surgery for TOS appropriate?", sec: "manage",
        teach: "Surgery (rib or scalene release) only for significant or progressive neurovascular deficits not responding to conservative care, decided by a specialist. Weakness is infrequent and affects the whole hand.",
        options: [
          { t: "Only for significant or progressive neurovascular deficits failing conservative care, decided by a specialist", ok: true, why: "The chapter's surgical threshold.", ref: "TOS chapter [1]" },
          { t: "Whenever a cervical rib is seen on X-ray", ok: false, harm: 20, pit: "surgery", why: "A cervical rib alone is not an indication for surgery." },
          { t: "Ulnar nerve transposition at the elbow", ok: false, harm: 20, pit: "surgery", why: "The elbow is normal on nerve studies." },
          { t: "Surgery because she is improving", ok: false, harm: 15, why: "Improvement on physiotherapy argues against surgery." }
        ] },
      { type: "choose", tag: "Vascular", scene: "<p>Another patient with a <b>cervical rib</b> has <b>cold, pale fingers</b> on one side; a young athlete has <b>arm swelling after exertion</b>.</p>", q: "Action?", sec: "scenarios",
        teach: "Cold, pale fingers with a cervical rib: arterial TOS — vascular referral. Young athletes with arm swelling after exertion: venous TOS (effort thrombosis) — urgent assessment. Complications: gangrene (rare), venous thrombosis.",
        options: [
          { t: "Urgent vascular referral for both (arterial TOS; effort thrombosis)", ok: true, why: "Vascular TOS needs urgent assessment.", ref: "TOS chapter (scenarios; expert opinion)" },
          { t: "Physiotherapy for both", ok: false, harm: 20, why: "Vascular TOS needs referral." },
          { t: "Amitriptyline for both", ok: false, harm: 20, why: "Vascular compression is not neuropathic pain." },
          { t: "Reassure — it's posture", ok: false, harm: 25, why: "Risk of gangrene or thrombosis." }
        ] }
    ],
    debrief: `<ul><li><b>C8–T1 tingling incl. inner forearm</b>, worse overhead, no elbow Tinel → neurogenic TOS.</li>
      <li>NCS, cervical X-ray (cervical rib), exclude Pancoast.</li>
      <li><b>Physiotherapy first</b>; NSAID; amitriptyline 10–25 mg nocte; surgery only if progressive.</li>
      <li>Cold pale fingers or exertional arm swelling → urgent vascular.</li></ul>`
  });

  /* ===================== 4. Dystonia ===================== */
  add({
    id: "drd-girl-toe-walking-evening-levodopa", chapter: "dystonia", chapterTitle: "Dystonia (cervical, focal and generalised)",
    title: "Toe-walking that's worse every evening", teaser: "An 8-year-old girl, 20 kg, has walked on her toes with her feet turning in for 2 years. It's mild in the morning and bad by evening. She was labelled cerebral palsy. A cheap tablet could transform her life.", specialty: "Paediatric neurology", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Levodopa Trial", diagnosis: "Dopa-responsive dystonia (GCH1)",
    patient: "Girl, 8, 20 kg", setting: "Paediatric neurology OPD, JDWNRH",
    vitals: { Weight: "20 kg", Development: "normal", Cognition: "normal", "Morning gait": "near normal" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Every month without a levodopa trial is avoidable disability." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Trial and dose", stages: [5, 6] },
      { t: "Drug-induced dystonia", stages: [7] }
    ],
    pitfalls: [
      { id: "cp", t: "Accepting a CP label without a levodopa trial." },
      { id: "dose", t: "Levodopa dose error." }
    ],
    intro: "<p>An 8-year-old with <b>toe-walking and foot inversion</b>, <b>worse in the evening, better after sleep</b>, labelled CP.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Birth, milestones, diurnal pattern, family, drugs", a: "<b>Normal birth and milestones; walked normally until 6; now toe-walks, worse in the evening, better after a night's sleep; aunt had similar 'leg stiffness'; no medicines.</b>", k: "key", min: 1, why: "Dopa-responsive dystonia: child walks on toes, worse in evening, better after sleep; normal early development argues against CP.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Gait, tone, reflexes, eyes", a: "<b>Afternoon exam: both feet invert and plantarflex when walking; tone mildly increased; reflexes brisk; no Kayser-Fleischer ring on torch exam.</b>", k: "key", min: 1, why: "Foot dystonia; check for Wilson features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Caeruloplasmin, copper, slit-lamp; MRI brain", tier: 3, tat: 120, a: "<b>Caeruloplasmin and copper normal; slit-lamp no KF ring; MRI brain normal.</b>", k: "key", why: "Young onset: exclude Wilson; normal MRI argues against CP.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Most likely?", sec: "ddx",
        teach: "Dopa-responsive: child walks on toes, worse in evening, better after sleep. DYT1: foot inverts when walking, spreads upward. Don't miss: drug-induced, Wilson, dopa-responsive.",
        options: [
          { t: "Dopa-responsive dystonia", ok: true, why: "Diurnal variation, normal early milestones and MRI.", ref: "Dystonia chapter [1]" },
          { t: "Cerebral palsy", ok: false, harm: 20, pit: "cp", why: "Normal birth, milestones and MRI; diurnal pattern." },
          { t: "Wilson disease", ok: false, harm: 10, why: "Copper studies and slit-lamp normal." },
          { t: "Tetanus", ok: false, harm: 10, why: "No trismus or wound, so not tetanus." }
        ] },
      { type: "choose", tag: "Dose", q: "Levodopa trial dose for 20 kg?", sec: "drugs",
        teach: "Levodopa trial: up to 300–400 mg/day adults, 4–5 mg/kg/day children, ≥ 1 month. 4–5 × 20 = 80–100 mg/day. Every child with dystonia deserves a one-month levodopa trial.",
        options: [
          { t: "Levodopa (with carbidopa) building to 80–100 mg/day for at least 1 month", ok: true, why: "4–5 mg/kg/day × 20 kg = 80–100 mg/day.", ref: "Dystonia chapter [2]" },
          { t: "800–1,000 mg/day", ok: false, harm: 30, pit: "dose", why: "That is a tenfold overdose." },
          { t: "8–10 mg/day", ok: false, harm: 15, pit: "dose", why: "Tenfold under-dose; the trial would falsely fail." },
          { t: "Trial for 3 days only", ok: false, harm: 15, why: "At least 1 month is needed." }
        ] },
      { type: "choose", tag: "Response", multi: true, q: "Dramatic improvement in 2 weeks. Select all correct.", sec: "manage",
        teach: "Levodopa–carbidopa: diagnostic/therapeutic trial. Genetic testing (TOR1A, GCH1) where available. If levodopa fails: trihexyphenidyl start low, go slow; benefit may take 2–4 weeks.",
        options: [
          { t: "Continue levodopa long term", ok: true, why: "Response confirms and treats dopa-responsive dystonia.", ref: "Dystonia chapter [2]" },
          { t: "GCH1 genetic testing where available", ok: true, why: "The chapter lists GCH1 testing.", ref: "Dystonia chapter [1]" },
          { t: "Remove the CP label and counsel the family (aunt affected)", ok: true, why: "Correct diagnosis matters; the aunt was likely affected too." },
          { t: "Stop levodopa now that she's better", ok: false, harm: 20, why: "Stopping levodopa lets symptoms return." }
        ] },
      { type: "choose", tag: "No response", q: "Had levodopa failed after a month, next oral drug?", sec: "drugs",
        teach: "Generalised: levodopa trial first in children; then trihexyphenidyl — start low, go slow (benefit may take 2–4 weeks). Add baclofen or clonazepam. Botulinum toxin for focal; DBS for refractory generalised — referral abroad.",
        options: [
          { t: "Trihexyphenidyl — start low, increase slowly", ok: true, why: "The chapter's first-line oral drug after levodopa.", ref: "Dystonia chapter [2]" },
          { t: "Trihexyphenidyl at full dose from day 1", ok: false, harm: 15, why: "Trihexyphenidyl must start low and go slow." },
          { t: "Haloperidol", ok: false, harm: 25, why: "Dopamine antagonists cause dystonia." },
          { t: "DBS immediately", ok: false, harm: 15, why: "DBS is for refractory generalised dystonia." }
        ] },
      { type: "choose", tag: "Drug-induced", scene: "<p>A <b>16-year-old</b> given <b>metoclopramide</b> for vomiting develops a <b>twisted neck and eyes rolling up</b>.</p>", q: "Action?", sec: "populations",
        teach: "Don't miss drug-induced dystonia (antipsychotic, metoclopramide). Stop offending drug; acute drug reaction — parenteral anticholinergic.",
        options: [
          { t: "Stop metoclopramide; give a parenteral anticholinergic", ok: true, why: "The chapter's acute drug reaction management.", ref: "Dystonia chapter [1]" },
          { t: "Another metoclopramide dose", ok: false, harm: 25, why: "More metoclopramide worsens the reaction." },
          { t: "Levodopa trial for a month", ok: false, harm: 15, why: "This is an acute drug reaction." },
          { t: "Treat as a seizure with phenytoin", ok: false, harm: 20, why: "This is acute dystonia, not seizure." }
        ] }
    ],
    debrief: `<ul><li><b>Toe-walking worse in the evening, better after sleep</b> = dopa-responsive dystonia.</li>
      <li>Exclude Wilson; <b>every child with dystonia deserves a 1-month levodopa trial</b>.</li>
      <li>Children 4–5 mg/kg/day (20 kg → 80–100 mg/day).</li>
      <li>Then trihexyphenidyl low and slow. Metoclopramide dystonia: stop + parenteral anticholinergic.</li></ul>`
  });

  /* ===================== 5. Restless legs ===================== */
  add({
    id: "rls-evening-prayers-ferritin-12-augmentation", chapter: "restless-legs", chapterTitle: "Restless Legs Syndrome and Periodic Limb Movements",
    title: "Can't sit through evening prayers", teaser: "A 45-year-old woman with heavy periods can't sit through evening prayers because of a crawling feeling in both calves that only walking relieves. She sleeps 4 hours. Hb 10.8, ferritin 12. A private clinic started her on a dopamine agonist that is now making things worse earlier in the day.", specialty: "Neurology", hue: 230, level: 3, diff: 5, band: 6,
    badge: "Iron Before Agonist", diagnosis: "Restless legs syndrome with iron deficiency and dopamine-agonist augmentation",
    patient: "Woman, 45", setting: "Medical OPD, district hospital",
    vitals: { Hb: "10.8 g/dL", Ferritin: "12 µg/L", Sleep: "4 h", Creatinine: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Months of sleep loss and augmentation while iron is ignored." },
    objectives: [
      { t: "Diagnose and find the cause", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Special groups", stages: [7] }
    ],
    pitfalls: [
      { id: "agonist", t: "Escalating dopamine agonists despite augmentation." },
      { id: "iron", t: "Missing iron deficiency." }
    ],
    intro: "<p>A 45-year-old with <b>evening crawling calves</b> relieved by walking, <b>ferritin 12</b>, worsening on a <b>dopamine agonist</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Urge, timing, relief, partner, drugs, periods", a: "<b>Irresistible urge to move both legs with crawling feeling; worse sitting and at bedtime; relieved by walking. On a dopamine agonist 6 months: now starts in the afternoon and spreads to the arms. Heavy periods. Husband says she kicks in sleep.</b>", k: "key", min: 1, why: "RLS diagnosed from history; earlier onset and arm spread = augmentation; kicking suggests PLMD.", sec: "presentation" },
        { t: "Other drugs, caffeine, kidney, neuropathy", a: "Takes metoclopramide often for nausea; 4 cups of tea; no diabetes or kidney disease.", k: "ok", min: 1, why: "Dopamine antagonists worsen RLS; caffeine; CKD and neuropathy are causes.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neuro exam, pallor", a: "<b>Pale; normal leg sensation, reflexes and power.</b>", k: "key", min: 1, why: "Exclude neuropathy; pallor fits iron deficiency.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ferritin, Hb, renal function", tier: 2, tat: 60, a: "<b>Ferritin 12, Hb 10.8, creatinine normal.</b>", k: "key", why: "Iron deficiency and CKD are key causes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Does she need a sleep study to diagnose RLS?", sec: "invest",
        teach: "Diagnose from the history alone; sleep study only if PLMD suspected. More than 30% of people with RLS also have PLMD.",
        options: [
          { t: "No — RLS is diagnosed from the history", ok: true, why: "Sleep study only if PLMD needs confirming.", ref: "RLS chapter [1]" },
          { t: "Yes — polysomnography is required for RLS", ok: false, harm: 10, why: "History alone diagnoses RLS." },
          { t: "Nerve conduction is diagnostic", ok: false, harm: 10, why: "History alone diagnoses RLS." },
          { t: "It's anxiety", ok: false, harm: 15, why: "These are classic restless legs features." }
        ] },
      { type: "choose", tag: "Triggers", multi: true, q: "First steps — select all.", sec: "manage",
        teach: "Remove triggers: stop or replace worsening drugs (dopamine antagonists e.g. metoclopramide); reduce caffeine and alcohol. Ferritin < 50 µg/L: ferrous sulfate plus vitamin C 100–200 mg at bedtime; recheck ferritin.",
        options: [
          { t: "Stop metoclopramide (dopamine antagonist)", ok: true, why: "Dopamine antagonists like this worsen RLS.", ref: "RLS chapter [1]" },
          { t: "Oral iron with vitamin C 100–200 mg at bedtime; recheck ferritin", ok: true, why: "Her ferritin is under 50, so give iron.", ref: "RLS chapter [1]" },
          { t: "Reduce tea and address heavy periods", ok: true, why: "Caffeine worsens RLS; periods cause iron loss.", ref: "RLS chapter [1]" },
          { t: "Double the dopamine agonist", ok: false, harm: 25, pit: "agonist", why: "Escalation worsens augmentation." }
        ] },
      { type: "choose", tag: "Augmentation", q: "What about the dopamine agonist?", sec: "drugs",
        teach: "Dopamine agonists cause augmentation (symptoms earlier in the day, spreading to arms), rebound, nausea, postural hypotension, impulse-control problems — avoid long-term. Alpha-2-delta ligands first: gabapentin enacarbil drug of choice; gabapentin or pregabalin especially when painful. NEML: gabapentin 300 mg (district hospital).",
        options: [
          { t: "Augmentation — switch to gabapentin (NEML) and taper the agonist under supervision", ok: true, why: "Alpha-2-delta ligands first; avoid long-term agonists.", ref: "RLS chapter [1] [2]" },
          { t: "Add a second dopamine agonist", ok: false, harm: 25, pit: "agonist", why: "A second agonist worsens augmentation." },
          { t: "Add a benzodiazepine for the movements", ok: false, harm: 15, why: "Benzodiazepines improve sleep, not movements." },
          { t: "Start opioids now", ok: false, harm: 20, why: "Opioids only for severe refractory RLS, specialist." }
        ] },
      { type: "choose", tag: "Iron target", q: "Iron threshold for RLS?", sec: "glance",
        teach: "Ferritin < 50 µg/L → oral iron + vitamin C at bedtime (higher than the usual anaemia cut-off). Mechanism linked with low brain iron.",
        options: [
          { t: "Treat if ferritin is below 50 µg/L", ok: true, why: "The chapter's RLS threshold.", ref: "RLS chapter [1]" },
          { t: "Only if ferritin under 5", ok: false, harm: 15, pit: "iron", why: "The RLS ferritin threshold is 50, not 5." },
          { t: "Only if Hb under 7", ok: false, harm: 15, pit: "iron", why: "Ferritin under 50 guides iron, not Hb." },
          { t: "Iron doesn't affect RLS", ok: false, harm: 15, pit: "iron", why: "RLS is linked to low brain iron." }
        ] },
      { type: "choose", tag: "Pregnancy", scene: "<p>Her <b>pregnant niece (30 weeks)</b> has new evening restless legs.</p>", q: "Advice?", sec: "populations",
        teach: "Pregnancy: common, especially later pregnancy; usually improves after delivery; check iron.",
        options: [
          { t: "Common in later pregnancy, usually improves after delivery; check iron", ok: true, why: "The chapter's pregnancy advice.", ref: "RLS chapter [1]" },
          { t: "Start a dopamine agonist", ok: false, harm: 20, pit: "agonist", why: "Check iron first; usually improves after delivery." },
          { t: "Induce labour", ok: false, harm: 25, why: "RLS is not an indication for induction." },
          { t: "Sleep study urgently", ok: false, harm: 10, why: "RLS is a history diagnosis." }
        ] }
    ],
    debrief: `<ul><li>RLS is a <b>history diagnosis</b>; check ferritin, renal, neuropathy, drugs.</li>
      <li><b>Ferritin &lt; 50</b> → iron + vitamin C at bedtime; stop metoclopramide, cut caffeine.</li>
      <li><b>Augmentation</b> on agonists → gabapentin; avoid long-term agonists.</li>
      <li>Pregnancy: common, improves after delivery, check iron.</li></ul>`
  });
})();
