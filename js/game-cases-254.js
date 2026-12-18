/* Clinical Quest cases, set 254 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — bones and joints 3.
   Pseudogout after surgery (septic arthritis first), Pott's spine with cord compression, a teenage knee "sports
   injury" that is osteosarcoma, adolescent scoliosis by Cobb angle with a painful-curve red flag, a recruit's march
   fracture with a femoral-neck warning. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. CPPD ===================== */
  add({
    id: "cppd-post-hernia-op-knee-rhomboid-crystals", chapter: "cppd-pseudogout", chapterTitle: "CPPD — Pseudogout and Chondrocalcinosis",
    title: "A hot knee two days after surgery", teaser: "A 74-year-old man had a hernia repair 2 days ago. Now his right knee is hot, swollen and very painful, with a temperature of 37.9. The ward team wants to inject steroid straight away. The microscope at this hospital has no polarising filter.", specialty: "Rheumatology", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Rhomboid, Weak Positive", diagnosis: "Acute CPP crystal arthritis (pseudogout) after surgery",
    patient: "Man, 74", setting: "Surgical ward, JDWNRH",
    vitals: { Temp: "37.9", Knee: "hot, effusion", WBC: "12", eGFR: "48" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A septic joint destroys cartilage within days." },
    objectives: [
      { t: "Exclude infection, prove crystals", stages: [3, 4] },
      { t: "Treat the flare", stages: [5, 6] },
      { t: "Look for a cause", stages: [7] }
    ],
    pitfalls: [
      { id: "septic", t: "Injecting steroid before infection is excluded." },
      { id: "nsaid", t: "NSAID without regard to kidneys." }
    ],
    intro: "<p>A 74-year-old with a <b>hot swollen knee 2 days after surgery</b>, low-grade fever.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, previous attacks, gout, injury, kidneys, drugs", a: "<b>Sudden onset overnight; a similar wrist attack 2 years ago; no gout; mild CKD; on furosemide.</b>", k: "key", min: 1, why: "Flares follow surgery or illness; associations include gout and joint injury.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Joint, other joints, wound, source of sepsis", a: "<b>Hot tense right knee effusion, painful movement; hernia wound clean; no other source.</b>", k: "key", min: 1, why: "Sudden painful hot swollen knee — pseudogout or sepsis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Aspirate: Gram stain, culture, crystals; knee X-ray; Ca, PTH, ferritin, Mg", tier: 3, tat: 120, a: "<b>Turbid fluid, Gram stain negative, culture pending; referral lab: rhomboid weakly positively birefringent crystals. X-ray: meniscal calcification. Ca, ferritin, Mg normal.</b>", k: "key", why: "Exclude infection; crystals confirm CPPD; chondrocalcinosis on X-ray.", sec: "invest" }
      ] },
      { type: "choose", tag: "Septic?", q: "Before any steroid injection?", sec: "ddx",
        teach: "Always exclude infection. Septic arthritis: fever, pus, organisms on Gram stain — can coexist. If polarised microscopy isn't available, treat a hot joint as possible septic arthritis until Gram stain and culture are back.",
        options: [
          { t: "Aspirate for Gram stain and culture; treat as possibly septic until results return", ok: true, why: "Infection can coexist; the chapter's Bhutan rule.", ref: "CPPD chapter (Merck; Bhutan note)" },
          { t: "Inject steroid now — it's obviously pseudogout", ok: false, harm: 30, pit: "septic", why: "Infection must be excluded first." },
          { t: "Crystals exclude infection", ok: false, harm: 25, pit: "septic", why: "Sepsis and crystals can coexist." },
          { t: "Wait a week to see", ok: false, harm: 25, why: "A septic joint can't wait." }
        ] },
      { type: "choose", tag: "Crystals", q: "Rhomboid, weakly positive crystals mean?", sec: "glance",
        teach: "Rhomboid, weakly positively birefringent crystals = CPP crystal arthritis (pseudogout). X-ray: cartilage calcification. Can mimic gout, RA, OA.",
        options: [
          { t: "CPPD (pseudogout)", ok: true, why: "Rhomboid weak positive crystals define CPPD.", ref: "CPPD chapter (Merck)" },
          { t: "Gout", ok: false, harm: 10, why: "Gout crystals are needle-shaped, negatively birefringent. STANDARD (not in chapter)." },
          { t: "Septic arthritis proven", ok: false, harm: 10, why: "Gram stain negative; crystals found." },
          { t: "Rheumatoid arthritis", ok: false, harm: 10, why: "Crystals and calcification point to CPPD." }
        ] },
      { type: "choose", tag: "Flare", multi: true, q: "Culture negative at 48 h. Treat — select all.", sec: "drugs",
        teach: "Acute flare: drain the joint and inject glucocorticoid (e.g. 40 mg prednisolone acetate into a knee) once infection is excluded. Or NSAID, colchicine, or oral glucocorticoid. Oral steroids useful when NSAIDs and colchicine are unsuitable.",
        options: [
          { t: "Drain the knee", ok: true, why: "Drainage is part of flare treatment.", ref: "CPPD chapter (Merck)" },
          { t: "Intra-articular prednisolone acetate 40 mg once infection excluded", ok: true, why: "The chapter's example dose.", ref: "CPPD chapter (Merck)" },
          { t: "Oral prednisolone is an option if NSAIDs and colchicine unsuitable", ok: true, why: "Oral steroid is the listed alternative.", ref: "CPPD chapter (Merck)" },
          { t: "Intra-articular 400 mg", ok: false, harm: 30, why: "Tenfold the 40 mg example dose." }
        ] },
      { type: "choose", tag: "NSAID", q: "eGFR 48, on furosemide, age 74. NSAID?", sec: "drugs",
        teach: "NSAID at anti-inflammatory dose, short course. Oral glucocorticoids useful when NSAIDs and colchicine are unsuitable. STANDARD (not in chapter): NSAIDs risk kidney injury in older people with CKD on diuretics.",
        options: [
          { t: "Avoid NSAID; joint injection or oral steroid instead", ok: true, why: "CKD and diuretic make NSAIDs risky. STANDARD (not in chapter)." },
          { t: "High-dose indomethacin for 6 weeks", ok: false, harm: 25, pit: "nsaid", why: "Short course only and risky with CKD." },
          { t: "Two NSAIDs together", ok: false, harm: 25, pit: "nsaid", why: "Two NSAIDs together double the harm." },
          { t: "No treatment", ok: false, harm: 15, why: "The flare needs treatment." }
        ] },
      { type: "choose", tag: "Cause", scene: "<p>A <b>45-year-old</b> also has chondrocalcinosis and pseudogout.</p>", q: "Screen for?", sec: "populations",
        teach: "Associations: hyperparathyroidism, haemochromatosis, low magnesium, hypophosphatasia, Gitelman. Young: check PTH, iron, Mg. Treat underlying disease. No treatment removes the crystals. Recurrent flares: colchicine 0.6 mg once or twice daily.",
        options: [
          { t: "Calcium/PTH, iron studies, magnesium", ok: true, why: "Young CPPD needs a metabolic screen.", ref: "CPPD chapter (Merck)" },
          { t: "Nothing — it's age", ok: false, harm: 15, why: "Young age suggests metabolic disease." },
          { t: "Drugs to dissolve the crystals", ok: false, harm: 15, why: "No treatment removes the crystals." },
          { t: "Colchicine 6 mg daily", ok: false, harm: 30, why: "Tenfold the 0.6 mg prevention dose." }
        ] }
    ],
    debrief: `<ul><li>Older person, hot knee or wrist after surgery/illness: <b>CPPD vs sepsis</b>.</li>
      <li><b>Exclude infection first</b>; crystals and sepsis can coexist.</li>
      <li>Drain + intra-articular steroid (e.g. 40 mg), NSAID, colchicine, or oral steroid.</li>
      <li>Young: PTH, iron, Mg. Recurrent: colchicine 0.6 mg once–twice daily.</li></ul>`
  });

  /* ===================== 2. Pott's ===================== */
  add({
    id: "potts-samtse-gibbus-leg-weakness", chapter: "potts-adult", chapterTitle: "Spinal & Bone/Joint Tuberculosis (Pott's Disease)",
    title: "Back pain, evening fevers, and weak legs", teaser: "A 35-year-old in Samtse has 4 months of thoracic back pain, evening fevers and weight loss. A small bump has appeared on his back, and for 5 days his legs have been weak. He was given NSAIDs and physiotherapy twice.", specialty: "Orthopaedics / Infectious disease", hue: 25, level: 3, diff: 5, band: 6,
    badge: "Gibbus Means TB", diagnosis: "Spinal TB (Pott's disease) with cord compression",
    patient: "Man, 35, 52 kg", setting: "Orthopaedic ward, JDWNRH",
    vitals: { Temp: "37.8 (evening)", Weight: "52 kg", ESR: "88", Power: "legs 3/5" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Cord compression progresses to permanent paraplegia." },
    objectives: [
      { t: "Recognise and image", stages: [3, 4] },
      { t: "Treat and decompress", stages: [5, 6] },
      { t: "Care and children", stages: [7] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying surgery with a deficit." },
      { id: "short", t: "Too-short TB treatment." }
    ],
    intro: "<p>A 35-year-old with <b>4 months back pain</b>, evening fever, <b>gibbus</b>, <b>new leg weakness</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain pattern, fevers, weight, TB contact, bladder, livestock", a: "<b>Night pain, evening fevers, 7 kg weight loss; brother had TB; urinary hesitancy for 2 days; no livestock exposure.</b>", k: "key", min: 1, why: "Insidious pain, night sweats, weight loss; bladder symptoms with deficit.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Spine, neurology, groin", a: "<b>Gibbus at T10; legs 3/5, brisk reflexes, sensory level T11; no psoas mass.</b>", k: "key", min: 1, why: "Gibbus and neurological deficit.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ESR, FBC, HIV, CXR, MRI spine, image-guided biopsy for Xpert", tier: 3, tat: 240, a: "<b>ESR 88; HIV negative; CXR clear; MRI: T9–T10 destruction with disc loss, paravertebral abscess, cord compression; biopsy Xpert MTB positive, rifampicin sensitive.</b>", k: "key", why: "MRI best; biopsy for Xpert and histology.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Spinal TB: chronic back pain, night pain, fever, weight loss, gibbus, weakness. MRI: disc and adjacent bodies destroyed, cold abscess. Metastases spare the disc; pyogenic is acute with high fever; brucellosis with livestock.",
        options: [
          { t: "Spinal TB with cord compression", ok: true, why: "Gibbus, abscess, disc destruction, Xpert positive.", ref: "Pott's chapter" },
          { t: "Metastases", ok: false, harm: 10, why: "Disc is destroyed; metastases spare it." },
          { t: "Mechanical back pain", ok: false, harm: 25, why: "Fever, weight loss and deficit are red flags." },
          { t: "Pyogenic discitis", ok: false, harm: 10, why: "Chronic course; Xpert positive." }
        ] },
      { type: "choose", tag: "Image", q: "Best imaging?", sec: "invest",
        teach: "MRI (best); X-ray: disc space loss, vertebral collapse. Confirm with CT/ultrasound-guided biopsy for Xpert and histology. MRI at JDWNRH.",
        options: [
          { t: "MRI spine, then image-guided biopsy", ok: true, why: "MRI is best; biopsy confirms.", ref: "Pott's chapter" },
          { t: "X-ray only", ok: false, harm: 15, why: "MRI shows the cord and abscess." },
          { t: "No imaging — treat empirically", ok: false, harm: 20, why: "A deficit needs MRI to plan surgery." },
          { t: "Ultrasound of the back", ok: false, harm: 10, why: "Ultrasound doesn't show the spinal cord." }
        ] },
      { type: "choose", tag: "Surgery", q: "Legs 3/5 and worsening. Plan?", sec: "manage",
        teach: "Neurological deficit: urgent decompression + ATT. Kyphosis over 30–40° / instability: stabilisation. Pain, no deficit, stable: medical treatment, brace.",
        options: [
          { t: "Start HRZE and refer urgently for decompression", ok: true, why: "Deficit needs decompression plus ATT.", ref: "Pott's chapter" },
          { t: "TB drugs only, review in 3 months", ok: false, harm: 25, pit: "delay", why: "Deficit needs urgent decompression." },
          { t: "Brace and physiotherapy", ok: false, harm: 25, pit: "delay", why: "Brace alone is only for no deficit." },
          { t: "Wait for culture in 6 weeks", ok: false, harm: 25, pit: "delay", why: "Xpert is positive; start now." }
        ] },
      { type: "choose", tag: "Doses", multi: true, q: "ATT for 52 kg — select all correct.", sec: "drugs",
        teach: "HRZE 2 months then HR to complete 12 months (osteoarticular). Isoniazid 5 mg/kg, rifampicin 10 mg/kg, pyrazinamide 25 mg/kg, ethambutol 15 mg/kg. Pyridoxine. NTP drugs free; register as extrapulmonary TB.",
        options: [
          { t: "Rifampicin 10 mg/kg = 520 mg/day (weight-band FDC)", ok: true, why: "10 mg/kg × 52 kg = 520 mg daily.", ref: "Pott's chapter" },
          { t: "Total 12 months: 2HRZE + 10HR", ok: true, why: "Osteoarticular TB needs 12 months.", ref: "Pott's chapter" },
          { t: "Pyridoxine with isoniazid; register as extrapulmonary TB", ok: true, why: "Listed; NTP registration.", ref: "Pott's chapter (Bhutan note)" },
          { t: "6 months total, as for lung TB", ok: false, harm: 25, pit: "short", why: "Osteoarticular TB is 12 months." }
        ] },
      { type: "choose", tag: "Care", scene: "<p>After decompression he is still weak, with a catheter. Also: a <b>4-year-old</b> with spinal TB.</p>", q: "Which statement is right?", sec: "populations",
        teach: "Rest initially, brace, physiotherapy, bladder/pressure care in paraplegia; nutrition. Children: higher risk of progressive kyphosis during growth; spina ventosa; weight-band FDCs (rifampicin 15 mg/kg, isoniazid 10 mg/kg).",
        options: [
          { t: "Bladder and pressure care, nutrition, physiotherapy; children risk progressive kyphosis and use child doses", ok: true, why: "The chapter's rehab and child points.", ref: "Pott's chapter" },
          { t: "Children need no follow-up of kyphosis", ok: false, harm: 20, why: "Kyphosis can progress with growth." },
          { t: "Child rifampicin 150 mg/kg", ok: false, harm: 30, why: "Tenfold the 15 mg/kg child dose." },
          { t: "Pressure care isn't needed", ok: false, harm: 20, why: "Paraplegia needs pressure care." }
        ] }
    ],
    debrief: `<ul><li>Chronic back pain + fever + weight loss + <b>gibbus</b> = spinal TB until proved otherwise.</li>
      <li>MRI best; image-guided biopsy for Xpert.</li>
      <li><b>Deficit → urgent decompression + ATT</b>.</li>
      <li>HRZE 2 months + HR to <b>12 months</b>; pyridoxine; bladder and pressure care.</li></ul>`
  });

  /* ===================== 3. Osteosarcoma ===================== */
  add({
    id: "osteo-teen-knee-night-pain-football", chapter: "bone-tumours", chapterTitle: "Bone and soft-tissue tumours — all ages",
    title: "The football knee that won't settle", teaser: "A 15-year-old boy has had pain above his left knee for 3 months after a football tackle. It now wakes him at night. He has been treated twice for 'sprain' with rest and ibuprofen. His mother says the thigh looks bigger.", specialty: "Orthopaedic oncology", hue: 350, level: 3, diff: 5, band: 6,
    badge: "Night Pain Needs X-ray", diagnosis: "Osteosarcoma of the distal femur",
    patient: "Boy, 15", setting: "Orthopaedic OPD, JDWNRH",
    vitals: { Temp: "37.0", Thigh: "warm, swollen", Veins: "dilated", ESR: "mildly raised" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Each month of 'sprain' lets a sarcoma grow and spread." },
    objectives: [
      { t: "Red flags", stages: [3, 4] },
      { t: "Refer and protect", stages: [5, 6] },
      { t: "Benign and adults", stages: [7] }
    ],
    pitfalls: [
      { id: "injury", t: "Calling persisting pain an injury." },
      { id: "biopsy", t: "Local biopsy or excision before specialist referral." }
    ],
    intro: "<p>A 15-year-old with <b>3 months of knee pain</b> after a tackle, now <b>night pain</b> and swelling.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain pattern, night pain, weight, fever, family cancers", a: "<b>Pain at rest and at night; 3 kg weight loss; no fever; no family history.</b>", k: "key", min: 1, why: "Progressive, night pain, weight loss — red flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mass, warmth, veins, nodes, joint", a: "<b>Firm tender swelling of the distal thigh, warm skin, dilated veins; knee effusion small; no nodes.</b>", k: "key", min: 1, why: "Malignant features: tender, warm skin, dilated veins.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Knee and femur X-ray; FBC", tier: 2, tat: 60, a: "<b>X-ray: mixed lytic/sclerotic distal femoral metaphyseal lesion with Codman triangle and sunburst periosteal reaction. FBC normal.</b>", k: "key", why: "X-ray first; Codman triangle suggests osteosarcoma.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", q: "Which features should have triggered an X-ray earlier?", sec: "glance",
        teach: "Red flags: progressive pain, pain at night or rest, swelling or mass, weight loss, fever, fracture after minor injury, pain not settling after treatment for 'injury'. Commonest reason for delay: not thinking of a tumour.",
        options: [
          { t: "Night pain, rest pain, swelling and pain not settling after 'injury' treatment", ok: true, why: "All are listed red flags.", ref: "Bone tumours chapter [1][2]" },
          { t: "None — sports injury explains it", ok: false, harm: 25, pit: "injury", why: "Pain not settling after injury treatment is a red flag." },
          { t: "Only fever matters", ok: false, harm: 15, why: "Night pain and swelling are red flags too." },
          { t: "Growing pains", ok: false, harm: 20, why: "Growing pains are bilateral with normal examination." }
        ] },
      { type: "choose", tag: "Type", q: "Likely tumour?", sec: "ddx",
        teach: "Osteosarcoma: commonest primary malignant bone tumour; teenagers (growth spurt); around the knee (distal femur > proximal tibia); lytic/sclerotic, Codman triangle. Ewing: diaphysis, onion-skin, fever.",
        options: [
          { t: "Osteosarcoma", ok: true, why: "Teen, distal femur, Codman triangle.", ref: "Bone tumours chapter [2]" },
          { t: "Ewing sarcoma", ok: false, harm: 10, why: "Ewing is diaphyseal with onion-skin periosteum." },
          { t: "Osteochondroma", ok: false, harm: 15, why: "Benign; not painful, destructive or warm." },
          { t: "Osteomyelitis", ok: false, harm: 10, why: "No fever; tumour X-ray signs." }
        ] },
      { type: "choose", tag: "Refer", q: "Next step?", sec: "manage",
        teach: "X-ray suggests sarcoma → specialist within 48 hours (children). STG: malignant lesions — pain relief and refer. Protect a weakened bone from fracture (expert opinion).",
        options: [
          { t: "Specialist sarcoma referral within 48 hours; biopsy by the treating team", ok: true, why: "The chapter's 48-hour rule. STANDARD (not in chapter): biopsy by the treating centre.", ref: "Bone tumours chapter [3]" },
          { t: "Local excision now", ok: false, harm: 30, pit: "biopsy", why: "Excision before specialist planning harms limb salvage. STANDARD (not in chapter)." },
          { t: "Physiotherapy for 6 more weeks", ok: false, harm: 25, pit: "injury", why: "Delay lets the tumour spread." },
          { t: "Review in 3 months", ok: false, harm: 25, pit: "injury", why: "48-hour referral is needed." }
        ] },
      { type: "choose", tag: "Meanwhile", multi: true, q: "While awaiting referral — select all.", sec: "drugs",
        teach: "Pain relief while awaiting referral: paracetamol, ibuprofen, morphine. Protect a weakened bone from fracture (expert opinion). Osteosarcoma: neoadjuvant chemotherapy, resection (limb salvage > 85%), adjuvant chemotherapy; 5-year survival > 65%.",
        options: [
          { t: "Adequate pain relief (paracetamol, ibuprofen, morphine if needed)", ok: true, why: "Listed analgesia while awaiting care.", ref: "Bone tumours chapter [1]" },
          { t: "Protect the limb — crutches, avoid weight bearing", ok: true, why: "Protect weakened bone (expert opinion).", ref: "Bone tumours chapter" },
          { t: "Explain treatment: chemotherapy then limb-sparing surgery; most survive", ok: true, why: "Limb salvage > 85%; survival over 65%.", ref: "Bone tumours chapter [2]" },
          { t: "Return to football", ok: false, harm: 25, why: "Pathological fracture risk." }
        ] },
      { type: "choose", tag: "Adult", scene: "<p>A <b>62-year-old woman</b> has a new painful lytic lesion in her femur.</p>", q: "Most likely?", sec: "populations",
        teach: "Adults over 40: metastases far outnumber primary bone cancers; myeloma and lymphoma behave similarly. Benign tumours with classic X-ray need no further tests unless painful.",
        options: [
          { t: "Metastasis or myeloma — look for the primary; oncology", ok: true, why: "Over 40, metastases are commonest.", ref: "Bone tumours chapter [2]" },
          { t: "Osteosarcoma first", ok: false, harm: 10, why: "Metastases far outnumber primary cancers." },
          { t: "Reassure — benign", ok: false, harm: 25, why: "New painful lytic lesion in an adult." },
          { t: "Growing pains", ok: false, harm: 15, why: "She is 62; growing pains are a child's diagnosis." }
        ] }
    ],
    debrief: `<ul><li><b>Red flags: night/rest pain, swelling, pain not settling after 'injury'</b> → X-ray.</li>
      <li>Teen + distal femur + Codman triangle = osteosarcoma.</li>
      <li>Child with suspected sarcoma → specialist <b>within 48 hours</b>; don't excise locally.</li>
      <li>Over 40: metastases and myeloma far commoner.</li></ul>`
  });

  /* ===================== 4. Scoliosis ===================== */
  add({
    id: "scoliosis-girl-12-rib-hump-cobb-26", chapter: "scoliosis", chapterTitle: "Scoliosis",
    title: "A rib hump on forward bending", teaser: "A 12-year-old girl, periods not yet started, was noticed by her tailor to have one shoulder higher. On forward bending a right rib hump appears. Her aunt says 'it's bad posture, she'll grow out of it'.", specialty: "Paediatric orthopaedics", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Cobb Decides", diagnosis: "Adolescent idiopathic scoliosis, moderate (Cobb 26°)",
    patient: "Girl, 12", setting: "Orthopaedic OPD, regional referral hospital",
    vitals: { Cobb: "26°", Menarche: "not yet", Neuro: "normal", Pain: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Curves progress fastest in the growth spurt." },
    objectives: [
      { t: "Recognise and measure", stages: [3, 4] },
      { t: "Treat by curve", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "posture", t: "Dismissing scoliosis as posture." },
      { id: "redflag", t: "Missing a secondary cause." }
    ],
    intro: "<p>A 12-year-old pre-menarchal girl with <b>uneven shoulders</b> and a <b>right rib hump</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, night pain, weakness, bladder, periods, family", a: "<b>Painless; no night pain, weakness or bladder problems; periods not started; mother had a mild curve.</b>", k: "key", min: 1, why: "Usually painless; growth remaining (pre-menarche) raises progression risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Forward bend, shoulders, waist, legs, neurology, skin", a: "<b>Right rib hump on forward bend; right shoulder higher; waist asymmetry; leg lengths equal; normal neurology and reflexes; no midline skin marks.</b>", k: "key", min: 1, why: "Forward-bend test; exclude neurological signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Standing AP and lateral spine X-ray; Cobb angle", tier: 2, tat: 60, a: "<b>Right thoracic curve, Cobb 26°; vertebrae normally formed.</b>", k: "key", why: "Standing X-ray and Cobb angle.", sec: "invest" }
      ] },
      { type: "choose", tag: "Posture?", q: "Bad posture?", sec: "glance",
        teach: "Idiopathic scoliosis affects 1–3% of children aged 10–16; girls ~10× more likely to progress. Rib hump on forward bend = structural rotation. Postural curve disappears on sitting or with a block under a short leg (STANDARD).",
        options: [
          { t: "No — a rib hump means structural scoliosis", ok: true, why: "Rotation causes the rib hump.", ref: "Scoliosis chapter [1]" },
          { t: "Yes — she'll grow out of it", ok: false, harm: 25, pit: "posture", why: "Curves progress during growth." },
          { t: "Leg-length difference", ok: false, harm: 10, why: "Her leg lengths are equal." },
          { t: "Scheuermann kyphosis", ok: false, harm: 10, why: "That's forward rounding, not sideways." }
        ] },
      { type: "choose", tag: "Severity", q: "Cobb 26° means?", sec: "invest",
        teach: "Cobb angle: < 20° mild, 20–40° moderate, > 40° severe. Typical curve: right thoracic / left lumbar.",
        options: [
          { t: "Moderate (20–40°)", ok: true, why: "A Cobb angle of 26° lies in 20–40°.", ref: "Scoliosis chapter [1]" },
          { t: "Mild", ok: false, harm: 10, why: "Mild scoliosis is under 20°." },
          { t: "Severe — surgery now", ok: false, harm: 20, why: "Severe scoliosis is over 40°." },
          { t: "Normal", ok: false, harm: 20, pit: "posture", why: "26° is a significant curve." }
        ] },
      { type: "choose", tag: "Treat", q: "Moderate curve, still growing. Plan?", sec: "manage",
        teach: "Mild (< 20°): observe with repeat examination/X-ray. Moderate (20–40°): physiotherapy and bracing while growing. Severe (> 40°): spinal fusion. Prompt orthopaedic referral when significant or progressing.",
        options: [
          { t: "Orthopaedic referral for brace and physiotherapy, with X-ray follow-up", ok: true, why: "The chapter's moderate-curve plan.", ref: "Scoliosis chapter [1]" },
          { t: "Spinal fusion now", ok: false, harm: 20, why: "Spinal fusion is for curves over 40°." },
          { t: "Observe only, no follow-up", ok: false, harm: 20, pit: "posture", why: "Moderate curves need bracing while growing." },
          { t: "Painkillers only", ok: false, harm: 15, why: "No drug changes the curve." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "Also — select all.", sec: "populations",
        teach: "Girls before or at the growth spurt have the highest progression risk. Address self-image; counselling if needed. Large thoracic curves may reduce lung function (STANDARD).",
        options: [
          { t: "Explain progression risk is highest during her growth spurt", ok: true, why: "Pre-menarche girls progress most.", ref: "Scoliosis chapter [1]" },
          { t: "Address self-image; counselling if needed", ok: true, why: "Self-image support is listed in management.", ref: "Scoliosis chapter [1]" },
          { t: "Regular follow-up until growth ends", ok: true, why: "Prompt referral when progressing.", ref: "Scoliosis chapter [1]" },
          { t: "Stop all sport and school", ok: false, harm: 15, why: "Stopping sport and school is not required." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>A <b>13-year-old boy</b> has a <b>painful, stiff left thoracic curve</b> with night pain relieved by ibuprofen.</p>", q: "Next?", sec: "ddx",
        teach: "Not idiopathic? Pain, neurological signs, left thoracic curve, rapid progression, young age → MRI; think TB spine, tumour (osteoid osteoma: night pain relieved by NSAIDs), neuromuscular cause (red flags STANDARD).",
        options: [
          { t: "MRI — red flags suggest osteoid osteoma or another secondary cause", ok: true, why: "Painful left thoracic curve with NSAID-relieved night pain.", ref: "Scoliosis chapter (STANDARD red flags)" },
          { t: "Brace and review in a year", ok: false, harm: 25, pit: "redflag", why: "Secondary cause must be excluded." },
          { t: "Reassure — idiopathic", ok: false, harm: 25, pit: "redflag", why: "Idiopathic is usually painless right thoracic." },
          { t: "Physiotherapy only", ok: false, harm: 20, pit: "redflag", why: "Red flags need MRI, not just physiotherapy." }
        ] }
    ],
    debrief: `<ul><li>Rib hump on forward bend = structural scoliosis; standing X-ray + Cobb angle.</li>
      <li><b>&lt; 20° observe, 20–40° brace + physio while growing, &gt; 40° fusion</b>.</li>
      <li>Pre-menarchal girls progress most.</li>
      <li>Painful, left thoracic, neuro signs, rapid → MRI (TB, tumour, syrinx).</li></ul>`
  });

  /* ===================== 5. Stress fracture ===================== */
  add({
    id: "march-fracture-recruit-groin-femoral-neck", chapter: "stress-fractures", chapterTitle: "Stress Fractures",
    title: "The recruit with forefoot pain — and a friend with groin pain", teaser: "A 19-year-old police recruit has forefoot pain after a 20 km march; the 2nd metatarsal shaft is tender and the X-ray is normal. His instructor wants him back marching tomorrow. A second recruit, a woman, has deep groin pain on weight bearing.", specialty: "Orthopaedics / Sports medicine", hue: 100, level: 3, diff: 5, band: 6,
    badge: "Groin Pain Recruit", diagnosis: "2nd metatarsal stress (march) fracture; suspected femoral neck stress fracture in a second recruit",
    patient: "Man, 19 (and woman, 20)", setting: "Orthopaedic OPD, regional referral hospital",
    vitals: { "Foot X-ray": "normal", Tenderness: "2nd MT shaft", "Recruit 2": "groin pain", MRI: "available" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A femoral neck stress fracture can displace." },
    objectives: [
      { t: "Diagnose despite normal X-ray", stages: [3, 4] },
      { t: "Treat the foot", stages: [5, 6] },
      { t: "The hip red flag", stages: [7] }
    ],
    pitfalls: [
      { id: "xray", t: "Normal X-ray taken to exclude a stress fracture." },
      { id: "hip", t: "Missing a femoral neck stress fracture." }
    ],
    intro: "<p>A recruit with <b>forefoot pain after a 20 km march</b>, normal X-ray; a second with <b>groin pain on weight bearing</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Training change, pain pattern, shoes, night pain", a: "<b>Marching distance doubled in 2 weeks with load; pain first after marches, now during and at rest; worn flat shoes; no night pain or fever.</b>", k: "key", min: 1, why: "Sudden training change; pain after, then earlier, then at rest.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Foot tenderness, squeeze, arch", a: "<b>Focal tenderness and swelling over the 2nd metatarsal shaft; pain on foot squeeze; high arch.</b>", k: "key", min: 1, why: "Focal tenderness, swelling, squeeze pain; cavus foot is a risk.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Foot X-ray", tier: 2, tat: 30, a: "<b>Normal.</b>", k: "key", why: "X-ray may be normal for up to 6 weeks.", sec: "invest" }
      ] },
      { type: "choose", tag: "X-ray", q: "Normal X-ray. Stress fracture excluded?", sec: "invest",
        teach: "X-ray may be normal for up to 6 weeks — MRI or bone scan. Where MRI isn't available, treat clinically suspected metatarsal stress fractures and repeat X-ray in 2–3 weeks.",
        options: [
          { t: "No — X-ray can be normal for 6 weeks; treat clinically, repeat X-ray in 2–3 weeks", ok: true, why: "This is the chapter's normal-X-ray rule.", ref: "Stress fractures chapter [1][2]" },
          { t: "Yes — back to marching", ok: false, harm: 25, pit: "xray", why: "Early X-rays are often normal." },
          { t: "CT abdomen", ok: false, harm: 10, why: "CT abdomen is irrelevant to foot pain." },
          { t: "It's shin splints", ok: false, harm: 10, why: "Shin splints are diffuse tibial pain." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Stress fractures: repetitive weight-bearing stress, most often metatarsal shafts (2nd most common). Morton neuroma: burning between toes. Tumour or infection: night pain, fever.",
        options: [
          { t: "2nd metatarsal stress (march) fracture", ok: true, why: "Typical history and focal tenderness.", ref: "Stress fractures chapter [1]" },
          { t: "Morton neuroma", ok: false, harm: 10, why: "There is no burning pain between the toes." },
          { t: "Bone tumour", ok: false, harm: 10, why: "There is no night pain or fever." },
          { t: "Gout", ok: false, harm: 10, why: "Shaft tenderness after marching." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Stop loading; crutches if walking hurts. Supportive shoe or boot rather than a cast (avoids muscle wasting). Typically ~6 weeks; healing 4–12 weeks. Correct training errors, shoes, nutrition. Paracetamol for pain.",
        options: [
          { t: "Stop marching; crutches if walking hurts", ok: true, why: "Stop the loading activity.", ref: "Stress fractures chapter [1][2]" },
          { t: "Supportive shoe or boot, not a cast", ok: true, why: "A boot avoids the muscle wasting of a cast.", ref: "Stress fractures chapter [1]" },
          { t: "Gradual return after about 6 weeks; fix training and shoes", ok: true, why: "Healing 4–12 weeks; correct errors.", ref: "Stress fractures chapter" },
          { t: "Full plaster cast for 3 months", ok: false, harm: 15, why: "Boot preferred; avoids wasting." }
        ] },
      { type: "choose", tag: "Return", q: "Instructor wants him marching tomorrow.", sec: "populations",
        teach: "Stop the loading activity; typically ~6 weeks. Gradual return; correct training errors. Paracetamol for pain.",
        options: [
          { t: "No — off marching about 6 weeks, then graded return", ok: true, why: "Healing takes 4–12 weeks.", ref: "Stress fractures chapter" },
          { t: "Yes, with painkillers", ok: false, harm: 25, why: "Continued loading worsens the fracture." },
          { t: "Yes, with extra load to strengthen", ok: false, harm: 30, why: "Repetitive loading caused the fracture." },
          { t: "Inject steroid and continue", ok: false, harm: 25, why: "Not a treatment for fracture." }
        ] },
      { type: "choose", tag: "Hip", q: "The woman recruit: deep groin pain on weight bearing, periods stopped, low weight.", sec: "ddx",
        teach: "Red flag: groin or thigh pain on weight bearing → femoral neck stress fracture → specialist. Proximal femur: specialist referral. Female athlete triad: amenorrhoea, low energy availability, low bone density — ask about periods and eating.",
        options: [
          { t: "Suspect femoral neck stress fracture — non-weight-bearing, MRI, specialist; address the female athlete triad", ok: true, why: "The chapter's red flag and triad.", ref: "Stress fractures chapter [1]" },
          { t: "Groin strain — keep training", ok: false, harm: 30, pit: "hip", why: "Femoral neck fracture can displace." },
          { t: "Normal X-ray means no fracture", ok: false, harm: 25, pit: "xray", why: "X-ray may be normal for 6 weeks." },
          { t: "Ignore the periods", ok: false, harm: 15, why: "Female athlete triad must be addressed." }
        ] }
    ],
    debrief: `<ul><li>Pain after then during then at rest + focal tenderness = stress fracture.</li>
      <li><b>X-ray normal for up to 6 weeks</b>; treat clinically, repeat in 2–3 weeks or MRI.</li>
      <li>Stop loading, boot not cast, ~6 weeks, fix training and shoes.</li>
      <li><b>Groin pain on weight bearing → femoral neck stress fracture → specialist</b>; ask about periods and eating.</li></ul>`
  });
})();
