/* Clinical Quest cases, set 259 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — teeth and mouth.
   A dental abscess spreading to the floor of the mouth, pericoronitis with trismus, a numb chin over a jaw lesion,
   a red velvety patch in a doma chewer, and major aphthous ulcers with genital ulcers. Every finding, threshold and
   dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Periapical abscess → Ludwig ===================== */
  add({
    id: "abscess-lower-molar-floor-mouth-ludwig", chapter: "pulpitis-periapical", chapterTitle: "Pulpitis and Periapical Abscess",
    title: "Toothache, then a swollen floor of mouth", teaser: "A 38-year-old man with a rotten lower molar had severe toothache that suddenly stopped a week ago. Now his jaw and the floor of his mouth are swollen, his tongue is pushed up, he can barely open his mouth and he is drooling. A health worker gave amoxicillin and sent him home yesterday.", specialty: "Oral surgery / Emergency", hue: 10, level: 3, diff: 5, band: 6,
    badge: "Floor of Mouth Emergency", diagnosis: "Periapical abscess of a lower molar spreading as Ludwig angina",
    patient: "Man, 38", setting: "Emergency department, regional referral hospital",
    vitals: { Temp: "38.9", HR: "116", SpO2: "95%", Voice: "muffled" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Floor-of-mouth swelling can close the airway." },
    objectives: [
      { t: "Read the tooth story", stages: [3, 4] },
      { t: "Airway and admission", stages: [5, 6] },
      { t: "Simple toothache", stages: [7] }
    ],
    pitfalls: [
      { id: "home", t: "Sending a spreading infection home on oral antibiotics." },
      { id: "dose", t: "Analgesic or antibiotic dose error." }
    ],
    intro: "<p>Severe toothache that <b>suddenly stopped</b>, then <b>floor-of-mouth swelling, raised tongue, trismus, drooling</b> and fever.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Tooth history, pain pattern, swallowing, breathing", a: "<b>Decayed lower right molar; weeks of lingering pain, then pain stopped suddenly a week ago; 2 days of swelling; painful swallowing, drooling, slight breathlessness lying flat.</b>", k: "key", min: 1, why: "Pain that stops suddenly = pulp necrosis; lower molars drain to floor-of-mouth spaces.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Airway, floor of mouth, trismus, neck, eyes, nerves", a: "<b>Muffled voice; brawny swelling of both submandibular areas and the floor of mouth; tongue raised; trismus 1 cm; no stridor yet; eyes and cranial nerves normal.</b>", k: "key", min: 1, why: "Floor-of-mouth swelling and trismus are red flags for Ludwig angina.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT neck (once airway secure); FBC, glucose", tier: 3, tat: 60, a: "<b>CT: bilateral submandibular and sublingual space infection from the lower right molar; airway narrowed. WBC 19; glucose 6.1.</b>", k: "key", why: "Red flags → admit, CT/MRI, IV antibiotics.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Story", q: "Why did the pain stop a week ago?", sec: "glance",
        teach: "Pulp necrosis: dead pulp — pain may stop for hours to weeks; no response to hot or cold. Then apical periodontitis and abscess; spread to space infections, mediastinum.",
        options: [
          { t: "The pulp died (necrosis); infection then spread from the root tip", ok: true, why: "Sudden relief of severe pain is the chapter's sign of necrosis.", ref: "Pulpitis chapter [1][2]" },
          { t: "The tooth healed", ok: false, harm: 20, why: "Pulp necrosis is not healing." },
          { t: "The amoxicillin cured it", ok: false, harm: 15, why: "Pain stopped before antibiotics." },
          { t: "Reversible pulpitis", ok: false, harm: 15, why: "Reversible pain stops within seconds of a stimulus." }
        ] },
      { type: "choose", tag: "Red flags", q: "What makes this an emergency?", sec: "ddx",
        teach: "Red flags: fever, headache, floor-of-mouth swelling, trismus, eye signs or cranial nerve palsy → Ludwig angina or cavernous sinus thrombosis: admit, CT/MRI, IV antibiotics.",
        options: [
          { t: "Floor-of-mouth swelling, trismus, fever, drooling — Ludwig angina", ok: true, why: "These are the chapter's red flags for Ludwig angina.", ref: "Pulpitis chapter [2]" },
          { t: "Nothing — routine dental abscess", ok: false, harm: 30, pit: "home", why: "Floor-of-mouth swelling threatens the airway." },
          { t: "Only the fever", ok: false, harm: 15, why: "Trismus and floor swelling matter more." },
          { t: "Cavernous sinus thrombosis", ok: false, harm: 10, why: "No eye signs or cranial nerve palsy." }
        ] },
      { type: "choose", tag: "Admit", multi: true, q: "Now — select all.", sec: "manage",
        teach: "Admit, CT/MRI, IV antibiotics. Abscess: incise and drain; remove the source (extraction) — definitive. STANDARD (not in chapter): airway assessment by the most experienced anaesthetist; prepare for a difficult airway.",
        options: [
          { t: "Admit; secure the airway with senior anaesthesia (difficult airway)", ok: true, why: "STANDARD (not in chapter): the airway is the immediate threat." },
          { t: "IV antibiotics", ok: true, why: "Listed for red-flag spread.", ref: "Pulpitis chapter [2]" },
          { t: "Surgical drainage and extraction of the source tooth", ok: true, why: "Removing the source is definitive.", ref: "Pulpitis chapter [2]" },
          { t: "Home on oral amoxicillin", ok: false, harm: 30, pit: "home", why: "Spreading infection needs admission." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "When are antibiotics indicated for dental pain?", sec: "drugs",
        teach: "Give for necrotic pulp with abscess, cellulitis or systemic signs (fever), especially when same-day dental care is unavailable. Not routinely for irreversible pulpitis alone. STG: amoxicillin 250–500 mg 8-hourly for 5 days.",
        options: [
          { t: "Abscess, cellulitis or fever — not for irreversible pulpitis alone", ok: true, why: "The chapter's antibiotic indications.", ref: "Pulpitis chapter [1][2]" },
          { t: "Every toothache", ok: false, harm: 15, why: "Benefit is unclear for pulpitis alone." },
          { t: "Never", ok: false, harm: 20, why: "Abscess with fever needs antibiotics." },
          { t: "Amoxicillin 5,000 mg 8-hourly", ok: false, harm: 30, pit: "dose", why: "Tenfold the 500 mg STG dose." }
        ] },
      { type: "choose", tag: "Simple", scene: "<p>A <b>25-year-old</b> has pain with cold drinks that stops within 2 seconds; a small cavity.</p>", q: "Treatment?", sec: "populations",
        teach: "Reversible pulpitis: pain with cold or sweet that stops within 1–2 seconds → remove decay and fill; pulp survives. Pain relief: paracetamol 250–1000 mg as needed (STG).",
        options: [
          { t: "Reversible pulpitis: remove decay and fill; paracetamol if needed", ok: true, why: "Pain that stops within seconds means the pulp can survive.", ref: "Pulpitis chapter [1]" },
          { t: "Root canal or extraction now", ok: false, harm: 15, why: "The pulp is still vital and can survive." },
          { t: "Antibiotics for 2 weeks", ok: false, harm: 15, why: "No infection; antibiotics don't help." },
          { t: "Paracetamol 10 g", ok: false, harm: 30, pit: "dose", why: "Tenfold the 1 g maximum dose." }
        ] }
    ],
    debrief: `<ul><li>Lingering pain = irreversible pulpitis; <b>pain that suddenly stops = necrosis</b> — infection may spread.</li>
      <li><b>Floor-of-mouth swelling, trismus, fever = Ludwig angina</b>: admit, secure airway, IV antibiotics, CT, drain, extract.</li>
      <li>Antibiotics for abscess/cellulitis/fever, not pulpitis alone.</li>
      <li>Reversible pulpitis: fill the tooth.</li></ul>`
  });

  /* ===================== 2. Pericoronitis ===================== */
  add({
    id: "pericoron-student-wisdom-flap-trismus", chapter: "impacted-teeth-pericoronitis", chapterTitle: "Impacted Wisdom Teeth and Pericoronitis",
    title: "Pain behind the last molar — second time", teaser: "A 22-year-old student has throbbing pain behind his lower left last molar, a swollen red gum flap with pus, a bad taste and pain radiating to his ear. It's the second episode this year. A pharmacy gave him 10 days of ciprofloxacin last time.", specialty: "Oral surgery", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Flap Over the Wisdom", diagnosis: "Recurrent pericoronitis of a partly erupted lower third molar",
    patient: "Man, 22", setting: "Dental department, JDWNRH",
    vitals: { Temp: "37.2", Trismus: "2.5 cm", Nodes: "left submandibular", Swallowing: "normal" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Recurrent pericoronitis can spread to deep spaces." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Local care, antibiotics only if needed", stages: [5, 6] },
      { t: "Prevent and escalate", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "Antibiotics instead of local care." },
      { id: "dose", t: "Dose error." }
    ],
    intro: "<p>A 22-year-old with a <b>swollen red flap over a partly erupted lower wisdom tooth</b> — second episode.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, radiation, biting, fever, swallowing, breathing", a: "<b>Throbbing pain behind the last molar radiating to the ear, worse on biting; bad taste; no fever, no difficulty swallowing or breathing; second episode.</b>", k: "key", min: 1, why: "Typical pericoronitis; spread warnings are fever, dysphagia, marked trismus.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Flap, pus, opposing tooth, nodes, trismus, floor of mouth", a: "<b>Red swollen operculum over a partly erupted lower left third molar, pus on pressure, ulcerated by the upper third molar; one-sided submandibular node; trismus 2.5 cm; floor of mouth soft.</b>", k: "key", min: 1, why: "Flap, pus, opposing tooth trauma; one-sided nodes; check floor of mouth.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Panoramic X-ray (OPG)", tier: 2, tat: 30, a: "<b>Mesioangular partially impacted lower left third molar; roots near the canal.</b>", k: "key", why: "OPG for position and root–canal relation.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "ddx",
        teach: "Pericoronitis: 95% lower third molar; peak 20–29 years; trismus common (unusual in other dental infections). Periapical abscess: tooth tender to tapping, deep cavity. Quinsy: uvula deviated.",
        options: [
          { t: "Pericoronitis of a partly erupted lower third molar", ok: true, why: "Swollen flap, pus, trismus, young adult.", ref: "Pericoronitis chapter [2]" },
          { t: "Peritonsillar abscess", ok: false, harm: 10, why: "No unilateral throat swelling or uvula deviation." },
          { t: "TMJ disorder", ok: false, harm: 10, why: "Gum swelling and pus point to the flap." },
          { t: "Periapical abscess", ok: false, harm: 10, why: "No deep cavity; the flap is inflamed." }
        ] },
      { type: "choose", tag: "Local", multi: true, q: "First-line care — select all.", sec: "manage",
        teach: "Irrigate under the flap (saline, chlorhexidine), debride, drain pus; relieve bite trauma (smooth/extract upper third molar); hot salt-water mouthfuls 3–4 glasses a day or chlorhexidine 0.12–0.2% 1 min BD; ibuprofen ± paracetamol.",
        options: [
          { t: "Irrigate and clean under the flap; drain pus", ok: true, why: "Local care is first-line.", ref: "Pericoronitis chapter [2]" },
          { t: "Hot salt-water or chlorhexidine 0.12–0.2% rinses", ok: true, why: "These rinses are the listed home care.", ref: "Pericoronitis chapter [1][2]" },
          { t: "Ibuprofen (analgesic of choice) ± paracetamol", ok: true, why: "Ibuprofen ± paracetamol is the listed analgesia.", ref: "Pericoronitis chapter [2]" },
          { t: "10 days of ciprofloxacin alone", ok: false, harm: 20, pit: "abx", why: "Antibiotics don't replace local care." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Antibiotics needed today?", sec: "drugs",
        teach: "Antibiotics only for spread or systemic signs (fever, spreading swelling, bilateral nodes, trismus, dysphagia): metronidazole 400 mg TDS and/or amoxicillin 500 mg TDS up to 5 days.",
        options: [
          { t: "Only if spread or systemic signs — then metronidazole 400 mg TDS and/or amoxicillin 500 mg TDS up to 5 days", ok: true, why: "The chapter's antibiotic rule and doses.", ref: "Pericoronitis chapter [2]" },
          { t: "Metronidazole 4,000 mg TDS", ok: false, harm: 30, pit: "dose", why: "This is tenfold the 400 mg dose." },
          { t: "Always for 3 weeks", ok: false, harm: 15, pit: "abx", why: "Up to 5 days, and only with spread." },
          { t: "Metronidazole with alcohol is fine", ok: false, harm: 15, why: "Avoid alcohol with metronidazole." }
        ] },
      { type: "choose", tag: "Prevent", q: "Second episode — prevent recurrence?", sec: "manage",
        teach: "Prevent recurrence: extraction after a second episode (or a severe first) or operculectomy. Relieve bite trauma.",
        options: [
          { t: "Plan extraction of the lower third molar (± the traumatising upper one)", ok: true, why: "Extraction after a second episode.", ref: "Pericoronitis chapter [2]" },
          { t: "Antibiotics every month", ok: false, harm: 20, pit: "abx", why: "Prophylactic antibiotics aren't the answer." },
          { t: "Nothing — it'll erupt", ok: false, harm: 15, why: "Recurrent episodes need definitive care." },
          { t: "Extract all molars", ok: false, harm: 20, why: "Only the offending teeth." }
        ] },
      { type: "choose", tag: "Escalate", q: "Which finding means hospital admission?", sec: "populations",
        teach: "Hospital: significant trismus, swollen floor of mouth, difficulty breathing or swallowing (Ludwig angina): raised tongue, drooling.",
        options: [
          { t: "Swollen floor of mouth, raised tongue, drooling, breathing or swallowing difficulty", ok: true, why: "These signal Ludwig angina.", ref: "Pericoronitis chapter [1][2]" },
          { t: "A bad taste", ok: false, harm: 10, why: "Bad taste is typical and not an emergency." },
          { t: "One-sided node", ok: false, harm: 10, why: "A one-sided node is usual in pericoronitis." },
          { t: "Pain to the ear", ok: false, harm: 10, why: "Radiation to the ear is typical." }
        ] }
    ],
    debrief: `<ul><li>Young adult, swollen flap over partly erupted lower wisdom tooth, trismus = pericoronitis.</li>
      <li><b>Local care first</b>: irrigate, drain, rinses, ibuprofen; fix bite trauma.</li>
      <li>Antibiotics only with spread/systemic signs: metronidazole 400 mg TDS ± amoxicillin 500 mg TDS ≤ 5 days.</li>
      <li>Extract after a second episode; floor-of-mouth swelling → hospital.</li></ul>`
  });

  /* ===================== 3. Jaw lesion ===================== */
  add({
    id: "jaw-numb-chin-loose-teeth-biopsy", chapter: "jaw-tumours-cysts", chapterTitle: "Jaw Tumours and Cysts",
    title: "A numb chin and loose teeth", teaser: "A 55-year-old woman has had two lower teeth extracted for 'gum disease' in 3 months; the socket hasn't healed, the neighbouring teeth are loose, and her lower lip and chin on that side are numb. X-ray: an ill-defined lucency.", specialty: "Oral & maxillofacial surgery", hue: 280, level: 3, diff: 5, band: 6,
    badge: "Numb Chin Biopsy", diagnosis: "Malignant jaw lesion (suspected SCC/metastasis) — biopsy",
    patient: "Woman, 55", setting: "Oral surgery OPD, JDWNRH",
    vitals: { "Lip sensation": "reduced", Socket: "non-healing", Teeth: "mobile", Weight: "-3 kg" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Every extraction near a cancer delays diagnosis and spreads it." },
    objectives: [
      { t: "Red flags", stages: [3, 4] },
      { t: "Biopsy and refer", stages: [5, 6] },
      { t: "Benign lesions", stages: [7] }
    ],
    pitfalls: [
      { id: "extract", t: "Extracting more teeth instead of biopsy." },
      { id: "benign", t: "Calling a red-flag lesion a cyst." }
    ],
    intro: "<p>A 55-year-old with a <b>non-healing socket, loose teeth and a numb chin</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Course, numbness, weight, habits, past cancer", a: "<b>Teeth loosened over 3 months; lip and chin numb for 4 weeks; 3 kg weight loss; chews doma 20 years; breast cancer treated 6 years ago.</b>", k: "key", min: 1, why: "Unexplained mobility, numb lip/chin, non-healing socket are red flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Socket, mucosa, mobility, sensation, neck", a: "<b>Non-healing socket with friable tissue; adjacent teeth mobile; reduced sensation of right lower lip and chin; firm right submandibular node.</b>", k: "key", min: 1, why: "Numb chin and non-healing socket need biopsy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Panoramic X-ray; biopsy", tier: 3, tat: 240, a: "<b>OPG: ill-defined, ragged lucency with bone destruction. Biopsy: squamous cell carcinoma.</b>", k: "key", why: "Panoramic radiograph and biopsy are available at the national referral hospital.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", q: "Gum disease?", sec: "glance",
        teach: "Red flags: unexplained tooth mobility, numb lip/chin, rapid growth, ulcer, non-healing socket → biopsy. Malignant: SCC via sockets, osteosarcoma, myeloma, metastases.",
        options: [
          { t: "No — numb chin, loose teeth and a non-healing socket mean malignancy until biopsy says otherwise", ok: true, why: "These are the chapter's red flags.", ref: "Jaw tumours chapter [1]" },
          { t: "Yes — extract the loose teeth", ok: false, harm: 30, pit: "extract", why: "More extraction delays diagnosis." },
          { t: "Radicular cyst", ok: false, harm: 20, pit: "benign", why: "Cysts don't usually numb the chin or destroy bone raggedly." },
          { t: "Torus", ok: false, harm: 15, why: "Tori are smooth bony lumps." }
        ] },
      { type: "choose", tag: "Differential", multi: true, q: "Possible causes — select all.", sec: "ddx",
        teach: "Malignant: SCC via sockets; osteosarcoma, Ewing, giant cell tumour, myeloma, metastases. Gum ulcer with bone loss: SCC. Exposed bone after extraction on antiresorptives: osteonecrosis.",
        options: [
          { t: "Squamous cell carcinoma (doma chewer)", ok: true, why: "SCC can invade via sockets.", ref: "Jaw tumours chapter [1]" },
          { t: "Metastasis (past breast cancer)", ok: true, why: "Metastases are listed malignant causes.", ref: "Jaw tumours chapter [1]" },
          { t: "Osteonecrosis if she had antiresorptive drugs", ok: true, why: "Listed for exposed bone after extraction.", ref: "Jaw tumours chapter" },
          { t: "Normal healing", ok: false, harm: 20, why: "Sockets heal within weeks without numbness." }
        ] },
      { type: "choose", tag: "Teeth", q: "The dentist wants to extract the other loose teeth.", sec: "manage",
        teach: "Malignant: oncology; extract teeth near a carcinoma only as part of definitive treatment.",
        options: [
          { t: "No — extract teeth near a carcinoma only as part of definitive treatment", ok: true, why: "The chapter's rule on teeth near cancer.", ref: "Jaw tumours chapter [1]" },
          { t: "Yes, all of them now", ok: false, harm: 25, pit: "extract", why: "Extraction before treatment spreads disease." },
          { t: "Yes, and close with sutures", ok: false, harm: 25, pit: "extract", why: "This is still the wrong order of care." },
          { t: "Antibiotics and extract", ok: false, harm: 25, pit: "extract", why: "Biopsy-proven cancer needs oncology." }
        ] },
      { type: "choose", tag: "Refer", q: "Next step?", sec: "manage",
        teach: "Malignant: oncology; same as bone tumours elsewhere. Stop areca nut and tobacco.",
        options: [
          { t: "Head and neck oncology for staging and treatment; stop doma", ok: true, why: "Malignant lesions go to oncology.", ref: "Jaw tumours chapter [1]" },
          { t: "Mouthwash and review in 3 months", ok: false, harm: 30, why: "Delay lets the cancer progress." },
          { t: "Enucleate as a cyst", ok: false, harm: 25, pit: "benign", why: "Biopsy shows carcinoma, not a cyst." },
          { t: "Dentures", ok: false, harm: 20, why: "Treat the cancer before any dentures." }
        ] },
      { type: "choose", tag: "Benign", scene: "<p>A <b>9-year-old</b> has a missing lower premolar; X-ray shows a well-defined cyst around the crown of the unerupted tooth.</p>", q: "Likely and plan?", sec: "populations",
        teach: "Dentigerous cyst: around the crown of an unerupted tooth; 0–9 y commonest paediatric cyst; enucleation with tooth, or marsupialisation/decompression in children to save the tooth. Ameloblastoma: soap-bubble, wide excision.",
        options: [
          { t: "Dentigerous cyst — decompression may save the tooth in a child", ok: true, why: "The chapter's paediatric approach.", ref: "Jaw tumours chapter [3][2]" },
          { t: "Ameloblastoma — wide excision", ok: false, harm: 15, why: "Ameloblastoma is soap-bubble, not a follicular cyst." },
          { t: "Leave it forever", ok: false, harm: 15, why: "Dentigerous cysts need removal or decompression." },
          { t: "Oncology referral", ok: false, harm: 10, why: "A well-defined follicular cyst is benign." }
        ] }
    ],
    debrief: `<ul><li><b>Numb chin, unexplained mobility, non-healing socket, rapid growth → biopsy.</b></li>
      <li>Think SCC (doma), metastasis, myeloma, osteonecrosis.</li>
      <li>Don't extract teeth near a carcinoma except as part of treatment.</li>
      <li>Benign: radicular cyst (dead tooth), dentigerous (unerupted tooth), ameloblastoma (soap-bubble).</li></ul>`
  });

  /* ===================== 4. Oral premalignant ===================== */
  add({
    id: "oral-red-patch-doma-erythroplakia", chapter: "oral-lesions", chapterTitle: "Mouth ulcers, oral thrush and oral cancer",
    title: "A red velvety patch in a doma chewer", teaser: "A 50-year-old woman who has chewed doma for 30 years has a red velvety patch on the inside of her cheek for 6 weeks, a stiff mouth and burning with chilli. A clinic gave nystatin for 'thrush' twice.", specialty: "Oral medicine", hue: 350, level: 3, diff: 5, band: 6,
    badge: "Red Patch Biopsy", diagnosis: "Erythroplakia on a background of oral submucous fibrosis",
    patient: "Woman, 50", setting: "Dental department, regional referral hospital",
    vitals: { "Mouth opening": "2.5 cm", Patch: "red, velvety", Duration: "6 weeks", Nodes: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Erythroplakia has high malignant potential." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Biopsy and habit", stages: [5, 6] },
      { t: "Thrush and ulcers", stages: [7] }
    ],
    pitfalls: [
      { id: "thrush", t: "Treating a premalignant patch as thrush." },
      { id: "habit", t: "Not addressing doma and tobacco." }
    ],
    intro: "<p>A 30-year doma chewer with a <b>red velvety patch</b>, <b>stiff mouth</b>, burning with chilli.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Habits, duration, pain, swallowing, weight", a: "<b>Doma with tobacco since age 20; patch 6 weeks; burning with spicy food; mouth opening reduced over years; no weight loss or swallowing problem.</b>", k: "key", min: 1, why: "Areca nut and tobacco cause submucous fibrosis, leukoplakia and cancer.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine the whole mouth and neck.", hint: "Each step takes about 1 minute.", items: [
        { t: "Patch, wipe test, mucosa, opening, nodes", a: "<b>2 cm red velvety patch on the right buccal mucosa, not wiped off; blanched stiff mucosa with fibrous bands; opening 2.5 cm; no neck nodes.</b>", k: "key", min: 1, why: "Look at the whole mouth with good light; feel for lumps and nodes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "KOH smear; biopsy", tier: 3, tat: 240, a: "<b>KOH negative for candida; biopsy: erythroplakia with moderate dysplasia.</b>", k: "key", why: "KOH smear if unsure; biopsy any lesion persisting more than a few weeks.", sec: "invest" }
      ] },
      { type: "choose", tag: "Thrush?", q: "Thrush?", sec: "ddx",
        teach: "Thrush: creamy white patches that wipe off. Erythroplakia: red velvety patch — higher malignant potential. Leukoplakia: white, can't be wiped off. Submucous fibrosis: blanching, stiff mouth, from areca nut.",
        options: [
          { t: "No — a red velvety non-wiping patch is erythroplakia, with submucous fibrosis", ok: true, why: "Erythroplakia carries the highest malignant risk.", ref: "Oral lesions chapter [3]" },
          { t: "Yes — more nystatin", ok: false, harm: 25, pit: "thrush", why: "It doesn't wipe off and KOH is negative." },
          { t: "Aphthous ulcer", ok: false, harm: 10, why: "Aphthae are round ulcers with a red rim." },
          { t: "Normal mucosa", ok: false, harm: 20, why: "Red velvety patches are abnormal." }
        ] },
      { type: "choose", tag: "Refer", q: "Which rule applies?", sec: "invest",
        teach: "Lump or red/red-white patch → urgent dental assessment; unexplained ulcer > 3 weeks or persistent neck lump → suspected cancer pathway. Biopsy any lesion persisting more than a few weeks.",
        options: [
          { t: "Red patch → urgent assessment and biopsy", ok: true, why: "The chapter's red-patch rule.", ref: "Oral lesions chapter [5][4]" },
          { t: "Review in 6 months", ok: false, harm: 25, pit: "thrush", why: "Red patches need urgent biopsy." },
          { t: "Only biopsy if it bleeds", ok: false, harm: 20, why: "Persistence alone justifies biopsy." },
          { t: "No referral without a neck node", ok: false, harm: 20, why: "A red patch alone is enough." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Premalignant: stop tobacco and areca nut; remove sharp teeth/denture irritation; refer for biopsy. Submucous fibrosis: supplements (vitamins A, C, iron), mouth-opening physiotherapy, refer. STG: stress quitting, self-examination, dental screening.",
        options: [
          { t: "Stop doma and tobacco completely", ok: true, why: "Stopping the habit is the key intervention.", ref: "Oral lesions chapter [3]" },
          { t: "Mouth-opening physiotherapy and vitamin/iron supplements", ok: true, why: "Listed for submucous fibrosis.", ref: "Oral lesions chapter [3]" },
          { t: "Oral surgery follow-up for the dysplastic patch; teach self-examination", ok: true, why: "Referral and self-examination are listed.", ref: "Oral lesions chapter [3][6]" },
          { t: "Switch to 'mild' doma", ok: false, harm: 20, pit: "habit", why: "Any areca nut drives the disease." }
        ] },
      { type: "choose", tag: "Thrush", scene: "<p>A <b>45-year-old with diabetes</b> has white patches that wipe off, under her dentures.</p>", q: "Treatment?", sec: "drugs",
        teach: "Oral thrush: remove causes; nystatin 100,000 units 6-hourly (STG); severe or immunocompromised: fluconazole 150 mg daily for 7 days and refer. Disinfect dentures; remove at night. Glucose and HIV test in recurrent thrush.",
        options: [
          { t: "Nystatin 100,000 units 6-hourly; disinfect dentures, remove at night; check glucose control", ok: true, why: "The chapter's thrush management.", ref: "Oral lesions chapter [2]" },
          { t: "Biopsy first", ok: false, harm: 10, why: "Wipeable white plaques are thrush." },
          { t: "Fluconazole 1,500 mg daily", ok: false, harm: 30, why: "This is tenfold the 150 mg dose." },
          { t: "Sleep with dentures in", ok: false, harm: 15, why: "Dentures should be removed at night." }
        ] },
      { type: "choose", tag: "Ulcer", q: "Which mouth ulcer needs the cancer pathway?", sec: "populations",
        teach: "Unexplained oral ulceration lasting more than 3 weeks — suspected cancer pathway. Cancer: painless, indurated, non-healing. Traumatic ulcer heals when the sharp edge is removed.",
        options: [
          { t: "A painless, indurated ulcer not healing after 3 weeks", ok: true, why: "The chapter's 3-week rule.", ref: "Oral lesions chapter [5][6]" },
          { t: "A small painful round ulcer healing in 10 days", ok: false, harm: 10, why: "That's a minor aphthous ulcer." },
          { t: "Clustered vesicles in a feverish child", ok: false, harm: 10, why: "That's herpes gingivostomatitis." },
          { t: "An ulcer that healed after a sharp tooth was smoothed", ok: false, harm: 10, why: "Traumatic ulcers heal once the cause is removed." }
        ] }
    ],
    debrief: `<ul><li>Thrush wipes off; <b>leukoplakia (white) and erythroplakia (red, highest risk) don't</b>.</li>
      <li>Doma + stiff blanched mouth = submucous fibrosis.</li>
      <li><b>Red patch → urgent biopsy</b>; ulcer &gt; 3 weeks → cancer pathway.</li>
      <li>Stop doma and tobacco; thrush: nystatin, denture care, check glucose.</li></ul>`
  });

  /* ===================== 5. Recurrent aphthous stomatitis ===================== */
  add({
    id: "ras-major-ulcers-genital-eye-behcet", chapter: "recurrent-aphthous-stomatitis", chapterTitle: "Recurrent Aphthous Stomatitis (Mouth Ulcers)",
    title: "Mouth ulcers that scar — and genital ulcers", teaser: "A 26-year-old man has had painful mouth ulcers since his teens. Now they are over 1 cm, last for weeks and leave scars. He also has genital ulcers and a red painful eye last month. He has been given acyclovir and steroid paste repeatedly.", specialty: "Oral medicine / Rheumatology", hue: 320, level: 3, diff: 5, band: 6,
    badge: "Scarring Ulcers Plus", diagnosis: "Major aphthous ulcers — Behçet disease suspected",
    patient: "Man, 26", setting: "Medical OPD, JDWNRH",
    vitals: { Ulcer: "> 1 cm, scarring", Genital: "ulcers", Eye: "recent red painful eye", HIV: "negative" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated Behçet uveitis can blind." },
    objectives: [
      { t: "Type and red flags", stages: [3, 4] },
      { t: "Treat and refer", stages: [5, 6] },
      { t: "Simple aphthae", stages: [7] }
    ],
    pitfalls: [
      { id: "viral", t: "Treating aphthae as herpes." },
      { id: "steroid", t: "Steroid dose error." }
    ],
    intro: "<p>A 26-year-old with <b>major scarring mouth ulcers, genital ulcers and a recent red eye</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ulcer pattern, blisters, genital, eye, gut, HIV risk", a: "<b>Ulcers since 15, now > 1 cm lasting 4–6 weeks; no blisters before; recurrent genital ulcers; red painful blurred eye last month; no diarrhoea or weight loss; HIV negative.</b>", k: "key", min: 1, why: "No vesicles (not herpes); genital and eye symptoms are referral flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Ulcers, scars, genitals, eyes, skin", a: "<b>Two deep 1.5 cm ulcers on the soft palate with scars from old ones; scrotal ulcer scars; eye now quiet; papulopustular skin lesions.</b>", k: "key", min: 1, why: "Major ulcers scar; look for genital, eye and skin lesions.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, iron, folate, B12, coeliac screen; ophthalmology review", tier: 2, tat: 120, a: "<b>Haematinics normal; coeliac negative; slit lamp: signs of recent anterior uveitis.</b>", k: "key", why: "Exclude deficiencies, coeliac/IBD; check the eye.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Type", q: "Which type of aphthous ulcer?", sec: "glance",
        teach: "Minor (85%): < 8 mm, heal in 10 days. Major (10%): > 1 cm, weeks–months, scar; fever, dysphagia. Herpetiform (5%): many tiny ulcers, not herpesvirus.",
        options: [
          { t: "Major aphthous ulcers (> 1 cm, weeks, scarring)", ok: true, why: "Size, duration and scarring define major ulcers.", ref: "RAS chapter [1]" },
          { t: "Minor", ok: false, harm: 10, why: "Minor ulcers are < 8 mm and heal in 10 days." },
          { t: "Herpetiform", ok: false, harm: 10, why: "Herpetiform ulcers are many tiny ones." },
          { t: "Recurrent herpes", ok: false, harm: 15, pit: "viral", why: "No vesicles; non-keratinised sites." }
        ] },
      { type: "choose", tag: "Behçet", q: "Genital ulcers, uveitis, skin lesions?", sec: "ddx",
        teach: "Behçet disease: genital ulcers, uveitis, skin lesions, pathergy. Refer: genital/eye/gut symptoms, HIV risk, continuous or major ulcers. Herpes: vesicles first, keratinised mucosa.",
        options: [
          { t: "Suspect Behçet disease — rheumatology and ophthalmology", ok: true, why: "Oral + genital ulcers + uveitis + skin lesions.", ref: "RAS chapter [1]" },
          { t: "Herpes — more acyclovir", ok: false, harm: 25, pit: "viral", why: "No vesicles; acyclovir has failed." },
          { t: "Only a mouth problem", ok: false, harm: 25, why: "Eye involvement risks sight." },
          { t: "Coeliac disease", ok: false, harm: 10, why: "Coeliac screen negative; no gut symptoms." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Ulcer treatment now — select all.", sec: "drugs",
        teach: "Topical steroid (triamcinolone 0.1% oral paste) several times daily up to 2 weeks; if topical fails: oral prednisone 40 mg once daily for up to 5 days. Lignocaine 2% gel for comfort. Watch for candidiasis. Severe/continuous: specialist (immunosuppressants).",
        options: [
          { t: "Oral prednisolone 40 mg daily for up to 5 days (topical failed)", ok: true, why: "The chapter's step-up after topical failure.", ref: "RAS chapter [1]" },
          { t: "Lignocaine 2% gel for comfort", ok: true, why: "Listed for symptom relief (NEML).", ref: "RAS chapter [1][3]" },
          { t: "Specialist for systemic immunosuppression", ok: true, why: "Severe or continuous RAS goes to a specialist.", ref: "RAS chapter [1]" },
          { t: "Prednisolone 400 mg daily", ok: false, harm: 30, pit: "steroid", why: "This is tenfold the 40 mg dose." }
        ] },
      { type: "choose", tag: "Viral", q: "Why was steroid paste plus acyclovir a mixed message?", sec: "manage",
        teach: "STG: avoid topical steroids for viral ulcers. Topical steroids are the mainstay for aphthae. Primary herpes: child, fever, vesicles, gingiva.",
        options: [
          { t: "Steroids help aphthae but should be avoided in viral ulcers — decide which it is", ok: true, why: "The STG warns against steroids in viral ulcers.", ref: "RAS chapter [2]" },
          { t: "Both are always given together", ok: false, harm: 15, why: "They target different diseases." },
          { t: "Acyclovir treats aphthae", ok: false, harm: 15, pit: "viral", why: "Aphthae aren't caused by herpes." },
          { t: "Steroids cause aphthae", ok: false, harm: 10, why: "Topical steroids treat aphthae." }
        ] },
      { type: "choose", tag: "Minor", scene: "<p>A <b>19-year-old</b> gets 2–3 small painful ulcers before exams, healing in 10 days.</p>", q: "Plan?", sec: "populations",
        teach: "Minor RAS: triamcinolone 0.1% paste from the prodrome; B vitamins, folate, iron, zinc if deficient; alcohol-free mouthwash; avoid acidic/spicy food; stress management; chlorhexidine adjunct. Refer if not healed in 2 weeks.",
        options: [
          { t: "Triamcinolone paste from the tingling stage; avoid acidic/spicy food; stress management; refer if not healed in 2 weeks", ok: true, why: "The chapter's minor RAS plan.", ref: "RAS chapter [1][2]" },
          { t: "Biopsy every ulcer", ok: false, harm: 10, why: "Typical minor aphthae don't need biopsy." },
          { t: "Long-term oral steroids", ok: false, harm: 20, why: "Oral steroids are not for minor ulcers." },
          { t: "Acyclovir", ok: false, harm: 15, pit: "viral", why: "Aphthous ulcers aren't viral." }
        ] }
    ],
    debrief: `<ul><li>Minor (&lt; 8 mm, 10 days), <b>major (&gt; 1 cm, weeks, scarring)</b>, herpetiform.</li>
      <li>No vesicles = not herpes; avoid steroids in viral ulcers.</li>
      <li><b>Genital ulcers + eye + skin → Behçet</b> — rheumatology and ophthalmology.</li>
      <li>Triamcinolone paste early; prednisolone 40 mg ≤ 5 days if failing.</li></ul>`
  });
})();
