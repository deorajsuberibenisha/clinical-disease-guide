/* Clinical Quest cases, set 269 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — lumps, birthmarks, genetic skin.
   A changing mole among seborrhoeic keratoses, a growing "lipoma" (sarcoma pathway), a facial port-wine stain (eye and
   brain checks) and Mongolian spots in a child-protection query, a child with albinism and nosebleeds, and new adult
   ichthyosis with night sweats. Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Benign growths vs melanoma ===================== */
  add({
    id: "growths-70-stuck-on-ugly-duckling-abcde", chapter: "benign-skin-growths", chapterTitle: "Benign skin growths (seborrhoeic keratosis, skin tags, moles)",
    title: "Lots of warty spots — and one that changed", teaser: "A 70-year-old man has many brown 'stuck-on' warty spots on his back for years, a few skin tags on his neck and tiny red dots on his chest. One lesion on his calf is new: 8 mm, irregular, black-blue-red, and bled last week. He wants them all frozen.", specialty: "Dermatology", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Ugly Duckling", diagnosis: "Seborrhoeic keratoses, skin tags, cherry angiomas — and a suspected melanoma",
    patient: "Man, 70", setting: "Skin OPD, JDWNRH",
    vitals: { "Calf lesion": "8 mm, irregular, multicolour", Bleeding: "yes", Back: "many SKs", Nodes: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Freezing a melanoma destroys the diagnosis and delays cure." },
    objectives: [
      { t: "Recognise benign lesions", stages: [3, 4] },
      { t: "The odd one out", stages: [5, 6] },
      { t: "Removal safely", stages: [7] }
    ],
    pitfalls: [
      { id: "freeze", t: "Freezing a suspicious lesion." },
      { id: "overtreat", t: "Treating harmless lesions unnecessarily." }
    ],
    intro: "<p>Many benign-looking growths — and <b>one new, irregular, multicoloured, bleeding</b> lesion.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, change, bleeding, itch, skin cancer history", a: "<b>Back spots for 10+ years, unchanged; calf lesion new over 4 months, growing, bled last week; no family skin cancer.</b>", k: "key", min: 1, why: "Change, bleeding and evolution matter most.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine all the skin.", hint: "Each step takes about 1 minute.", items: [
        { t: "Back, neck, chest, calf, palms, soles, nails, nodes", a: "<b>Back: waxy warty stuck-on tan-brown lesions. Neck: soft pedunculated tags. Chest: 1–3 mm red domes. Calf: 8 mm asymmetric, irregular border, black-blue-red, unlike any other lesion. No nodes.</b>", k: "key", min: 1, why: "Look at all the skin; compare with the person's other lesions (ugly duckling).", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Excision biopsy of the calf lesion with margin", tier: 3, tat: 240, a: "<b>Histology: superficial spreading melanoma.</b>", k: "key", why: "Excision with margin for any suspicious lesion; send for histology.", sec: "manage" }
      ] },
      { type: "choose", tag: "Benign", multi: true, q: "Match the benign lesions — select all correct.", sec: "glance",
        teach: "Seborrhoeic keratosis: tan to black, waxy/warty, stuck-on, older adults. Skin tag: soft pedunculated, neck/axilla. Cherry angioma: 1–3 mm bright red papules. Dermatofibroma: firm, dimples on pinching.",
        options: [
          { t: "Back: seborrhoeic keratoses", ok: true, why: "Waxy, warty and stuck-on in an older adult.", ref: "Benign growths chapter (Merck)" },
          { t: "Neck: skin tags", ok: true, why: "Soft pedunculated lesions on the neck.", ref: "Benign growths chapter (Merck)" },
          { t: "Chest: cherry angiomas", ok: true, why: "Small bright red domes that increase with age.", ref: "Benign growths chapter (Merck)" },
          { t: "Calf: dermatofibroma", ok: false, harm: 20, pit: "freeze", why: "It is multicoloured, irregular and bleeding, not a firm dimpling button." }
        ] },
      { type: "choose", tag: "ABCDE", q: "Why is the calf lesion different?", sec: "ddx",
        teach: "ABCDE: Asymmetry, Border irregular, Colour varied (black, blue, red), Diameter > 6 mm, Evolution. Ugly duckling sign. Melanoma: ABCDE, change, bleeding.",
        options: [
          { t: "Asymmetric, irregular border, varied colour, 8 mm, evolving and bleeding — ABCDE positive", ok: true, why: "It meets every ABCDE feature.", ref: "Benign growths chapter (Merck)" },
          { t: "It's just a larger seborrhoeic keratosis", ok: false, harm: 25, pit: "freeze", why: "It doesn't look stuck-on and it has changed." },
          { t: "Bleeding means infection", ok: false, harm: 15, why: "Bleeding plus change is a melanoma warning." },
          { t: "Cherry angioma", ok: false, harm: 15, why: "Cherry angiomas are tiny uniform red domes." }
        ] },
      { type: "choose", tag: "Freeze?", q: "Freeze everything today?", sec: "manage",
        teach: "Excision with margin for any suspicious lesion; send everything for histology. Cryotherapy is for seborrhoeic keratoses and skin tags.",
        options: [
          { t: "No — excise the calf lesion with a margin for histology; benign ones need no treatment", ok: true, why: "Never freeze a suspicious lesion.", ref: "Benign growths chapter (Merck)" },
          { t: "Yes, freeze the calf lesion too", ok: false, harm: 30, pit: "freeze", why: "Freezing destroys the tissue needed for diagnosis." },
          { t: "Shave it off and discard", ok: false, harm: 25, pit: "freeze", why: "Everything removed should go for histology." },
          { t: "Review in a year", ok: false, harm: 25, why: "A changing ABCDE lesion needs prompt excision." }
        ] },
      { type: "choose", tag: "Benign care", q: "He still wants the back spots removed.", sec: "manage",
        teach: "Reassure when typical and benign; no treatment needed. Cryotherapy for SKs and tags if irritated — warn of blistering and pale marks in dark skin.",
        options: [
          { t: "Reassure; cryotherapy only if irritated — warn of blistering and pale marks in dark skin", ok: true, why: "The chapter's benign-lesion advice.", ref: "Benign growths chapter (Merck)" },
          { t: "Excise all of them under general anaesthesia", ok: false, harm: 20, pit: "overtreat", why: "Benign typical lesions need no surgery." },
          { t: "They will become cancer", ok: false, harm: 15, pit: "overtreat", why: "Seborrhoeic keratoses are benign." },
          { t: "Apply acid at home", ok: false, harm: 15, why: "This is not a listed treatment." }
        ] },
      { type: "choose", tag: "Pregnancy", scene: "<p>A <b>pregnant woman</b> has a rapidly growing red friable lump on her gum that bleeds.</p>", q: "Likely and plan?", sec: "populations",
        teach: "Pyogenic granuloma: rapidly growing red friable lump, bleeds; fingers, lips, gums in pregnancy; curettage/cautery or excision; send histology. Lidocaine 1–2% local anaesthesia.",
        options: [
          { t: "Pyogenic granuloma — curettage/cautery or excision with histology", ok: true, why: "The chapter's description and treatment.", ref: "Benign growths chapter (Merck)" },
          { t: "Melanoma — urgent wide excision", ok: false, harm: 15, why: "A bleeding red gum lump in pregnancy is typical of pyogenic granuloma." },
          { t: "Leave it; never send histology", ok: false, harm: 15, why: "Removed tissue should go for histology." },
          { t: "Cherry angioma", ok: false, harm: 10, why: "Cherry angiomas are tiny and don't bleed easily." }
        ] }
    ],
    debrief: `<ul><li>Stuck-on warty = SK; soft stalk = tag; tiny red domes = cherry angioma; dimpling button = dermatofibroma.</li>
      <li><b>ABCDE and the ugly duckling</b> pick out melanoma.</li>
      <li>Suspicious → <b>excise with margin, histology</b> — never freeze.</li>
      <li>Benign: reassure; cryotherapy if irritated (pale marks in dark skin). Pyogenic granuloma: curette + histology.</li></ul>`
  });

  /* ===================== 2. Lipoma vs sarcoma ===================== */
  add({
    id: "lump-thigh-growing-deep-sarcoma-us", chapter: "lumps-lipoma-cyst", chapterTitle: "Lumps and Bumps — Lipoma and Skin Cysts",
    title: "A 'lipoma' that keeps growing", teaser: "A 48-year-old man has a painless lump in his thigh that has doubled in size over 6 months to 7 cm. It feels firm and deep. A clinic called it a lipoma and booked him for excision at the district hospital next week. His wife has a smelly cheesy lump with a central dot on her back that became red and painful.", specialty: "Surgery", hue: 40, level: 3, diff: 5, band: 6,
    badge: "Growing Lump Scan", diagnosis: "Suspected soft-tissue sarcoma (wife: inflamed epidermoid cyst)",
    patient: "Man, 48 (and wife)", setting: "Surgical OPD, regional referral hospital",
    vitals: { Size: "7 cm", Growth: "doubled in 6 months", Depth: "deep, fixed", Nodes: "none" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "An inadequate excision of a sarcoma ruins the chance of cure." },
    objectives: [
      { t: "Spot the red flag", stages: [3, 4] },
      { t: "Right pathway", stages: [5, 6] },
      { t: "Ordinary cysts", stages: [7] }
    ],
    pitfalls: [
      { id: "excise", t: "Excising a suspected sarcoma locally." },
      { id: "cyst", t: "Wrong cyst management." }
    ],
    intro: "<p>A <b>firm, deep 7 cm thigh lump that doubled in 6 months</b>, booked for local excision.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, growth, pain, injury, weight loss, other lumps", a: "<b>Noticed 8 months ago; doubled in 6 months; painless; no injury; no weight loss or night sweats; no other lumps.</b>", k: "key", min: 1, why: "Whether a lump is growing is the key question.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Site, size, consistency, mobility, depth, nodes", a: "<b>7 cm firm mass deep to fascia in the anterior thigh, poorly mobile; skin normal; no inguinal nodes.</b>", k: "key", min: 1, why: "Measure; note consistency, mobility, depth, nodes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urgent ultrasound; MRI and specialist referral", tier: 3, tat: 240, a: "<b>Ultrasound: solid heterogeneous vascular mass deep to fascia — suggestive of sarcoma. Referred to the sarcoma/surgical oncology service.</b>", k: "key", why: "Unexplained growing lump → urgent ultrasound; refer if suggestive or uncertain.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flag", q: "Lipoma?", sec: "glance",
        teach: "Lipoma: soft, rubbery, mobile, normal skin. Red flag: unexplained lump increasing in size → urgent ultrasound (NICE). Hard, fixed, deep, > 5 cm, growing → specialist before biopsy (NOT IN SOURCES).",
        options: [
          { t: "No — a growing, firm, deep lump needs the sarcoma pathway", ok: true, why: "Growth is the chapter's key red flag.", ref: "Lumps chapter (NICE)" },
          { t: "Yes — all thigh lumps are lipomas", ok: false, harm: 25, pit: "excise", why: "Lipomas are soft and mobile, not firm and deep." },
          { t: "Epidermoid cyst", ok: false, harm: 10, why: "No punctum; deep and solid." },
          { t: "Hernia", ok: false, harm: 10, why: "No cough impulse; wrong site." }
        ] },
      { type: "choose", tag: "Excision", q: "The district excision next week?", sec: "manage",
        teach: "Suspected sarcoma: urgent ultrasound → suspected-cancer referral; no incisional biopsy at the first facility (NOT IN SOURCE).",
        options: [
          { t: "Cancel it — urgent ultrasound and specialist referral before any biopsy or excision", ok: true, why: "Specialist care first protects the chance of cure.", ref: "Lumps chapter (NICE; NOT IN SOURCE note)" },
          { t: "Go ahead and shell it out", ok: false, harm: 30, pit: "excise", why: "Shelling out a sarcoma spreads it." },
          { t: "Incisional biopsy at the district hospital", ok: false, harm: 25, pit: "excise", why: "Biopsy should be planned by the specialist." },
          { t: "Wait another 6 months", ok: false, harm: 25, why: "A growing lump needs urgent assessment." }
        ] },
      { type: "choose", tag: "Thresholds", multi: true, q: "Which need urgent imaging? Select all.", sec: "ddx",
        teach: "Adult lump increasing in size → urgent ultrasound. Child/young person with unexplained growing lump → very urgent ultrasound; very urgent referral (48 h). Lump + weight loss, sweats, nodes → cancer warning signs.",
        options: [
          { t: "Adult with a lump increasing in size", ok: true, why: "NICE urgent ultrasound trigger.", ref: "Lumps chapter (NICE)" },
          { t: "Child with an unexplained growing lump (very urgent, 48 h)", ok: true, why: "NICE very urgent trigger for children.", ref: "Lumps chapter (NICE)" },
          { t: "Lump with weight loss, night sweats and nodes", ok: true, why: "These are cancer warning signs.", ref: "Lumps chapter" },
          { t: "Soft 4 cm back lump unchanged for 5 years", ok: false, harm: 10, pit: "excise", why: "That is a typical lipoma: reassure and record." }
        ] },
      { type: "choose", tag: "Lipoma", q: "A typical lipoma (soft, mobile, unchanged 5 years)?", sec: "manage",
        teach: "Lipoma: reassure, measure and record; excise only if bothersome — curative, low recurrence; malignant change exceedingly rare.",
        options: [
          { t: "Reassure, measure and record; excise only if bothersome", ok: true, why: "The chapter's lipoma advice.", ref: "Lumps chapter [1]" },
          { t: "Urgent MRI", ok: false, harm: 10, why: "A typical unchanged lipoma needs no imaging." },
          { t: "Chemotherapy", ok: false, harm: 25, why: "Lipomas are benign fatty lumps." },
          { t: "Excise all lipomas", ok: false, harm: 10, why: "Only if symptomatic or bothersome." }
        ] },
      { type: "choose", tag: "Cyst", q: "His wife's red painful cyst with punctum?", sec: "populations",
        teach: "Ruptured/inflamed epidermoid: incise and drain (will recur unless wall removed later); intralesional triamcinolone if inflamed without infection; excise whole wall once settled. Lignocaine 2% (NEML).",
        options: [
          { t: "Incise and drain now; excise the whole wall later to stop recurrence", ok: true, why: "The chapter's approach to an inflamed cyst.", ref: "Lumps chapter [2]" },
          { t: "Excise immediately while inflamed", ok: false, harm: 15, pit: "cyst", why: "Plan excision once it settles." },
          { t: "Squeeze it at home daily", ok: false, harm: 15, pit: "cyst", why: "Squeezing spreads inflammation." },
          { t: "Drain only, and it will never recur", ok: false, harm: 10, pit: "cyst", why: "It recurs unless the wall is removed." }
        ] }
    ],
    debrief: `<ul><li>Lipoma: soft, mobile; cyst: punctum, cheesy contents.</li>
      <li><b>Growing lump in an adult → urgent ultrasound</b>; child → very urgent (48 h).</li>
      <li>Suspected sarcoma: specialist <b>before</b> any biopsy or excision.</li>
      <li>Inflamed cyst: drain, excise the whole wall later.</li></ul>`
  });

  /* ===================== 3. Birthmarks ===================== */
  add({
    id: "birthmark-v1-portwine-mongolian-police", chapter: "birthmarks", chapterTitle: "Birthmarks (Mongolian spots, salmon patches, port-wine stains, moles)",
    title: "A red face mark — and blue 'bruises'", teaser: "A 2-month-old has a flat red-purple mark over the right forehead and upper eyelid since birth. A nurse at the clinic also notices blue-grey patches on the baby's lower back and buttocks and wonders whether to report suspected abuse.", specialty: "Paediatrics / Dermatology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "V1 Means Eyes", diagnosis: "Facial (V1) port-wine stain — Sturge–Weber screening; Mongolian spots",
    patient: "Baby, 2 months", setting: "Paediatric OPD, regional referral hospital",
    vitals: { Mark: "right V1, flat, red-purple", Back: "blue-grey patches", Seizures: "none", "Eye pressure": "to check" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Missed glaucoma blinds; a false abuse report harms the family." },
    objectives: [
      { t: "Recognise both", stages: [3, 4] },
      { t: "Screen and treat", stages: [5, 6] },
      { t: "Other birthmarks", stages: [7] }
    ],
    pitfalls: [
      { id: "abuse", t: "Mistaking Mongolian spots for bruises." },
      { id: "eye", t: "Missing Sturge–Weber screening." }
    ],
    intro: "<p>A flat red-purple <b>V1 forehead–eyelid mark</b> and <b>blue-grey sacral patches</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Present since birth?, seizures, feeding, development, MCH record", a: "<b>Both marks present since birth; recorded in the MCH handbook at the newborn check; no seizures; feeding and development normal.</b>", k: "key", min: 1, why: "Newborn records document Mongolian spots; ask about seizures and development.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Colour, size, site, eyes, lumbosacral midline, café-au-lait", a: "<b>Flat red-purple patch over right forehead and upper eyelid; blue-grey flat patches over sacrum and buttocks, not tender, no swelling; no midline dimple or hair tuft; no café-au-lait macules.</b>", k: "key", min: 1, why: "Measure, site; V1 → eye pressure, seizures; check lumbosacral midline.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ophthalmology: eye pressure; neurology/development review", tier: 3, tat: 240, a: "<b>Right eye pressure raised — early glaucoma; development normal.</b>", k: "key", why: "V1 facial port-wine stain needs glaucoma testing (Sturge–Weber).", sec: "invest" }
      ] },
      { type: "choose", tag: "Back", q: "The blue-grey patches?", sec: "glance",
        teach: "Dermal melanocytosis (Mongolian spot): blue-grey flat, sacrum/buttocks/back; present in most Bhutanese newborns; fades in childhood; record at newborn check so health workers and police don't mistake them for bruises.",
        options: [
          { t: "Mongolian spots — present from birth, documented; not bruises", ok: true, why: "Very common in Bhutanese babies and recorded at birth.", ref: "Birthmarks chapter (Bhutan note)" },
          { t: "Bruises — report abuse", ok: false, harm: 25, pit: "abuse", why: "Present since birth, flat, non-tender, documented." },
          { t: "Haemangioma", ok: false, harm: 10, why: "Haemangiomas appear in weeks and grow." },
          { t: "Port-wine stains", ok: false, harm: 10, why: "These are blue-grey, not red-purple." }
        ] },
      { type: "choose", tag: "Face", q: "The forehead–eyelid mark?", sec: "ddx",
        teach: "Port-wine stain: red-purple, flat, one side, permanent; capillary malformation; darkens and thickens. Near the eye → glaucoma testing (Sturge–Weber). Salmon patch: pink, eyelids/forehead/nape, fades by ~2 y.",
        options: [
          { t: "V1 port-wine stain — screen for glaucoma and brain involvement (Sturge–Weber)", ok: true, why: "The chapter's rule for V1 port-wine stains.", ref: "Birthmarks chapter (AAFP)" },
          { t: "Salmon patch — will fade", ok: false, harm: 20, pit: "eye", why: "Red-purple, one-sided and permanent is a port-wine stain." },
          { t: "Infantile haemangioma", ok: false, harm: 10, why: "Present at birth and flat; not growing." },
          { t: "Bruise", ok: false, harm: 15, pit: "abuse", why: "It has been present since birth." }
        ] },
      { type: "choose", tag: "Manage", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Port-wine stain: pulsed-dye laser; eye and neurological screening for facial V1. Mongolian spots: reassure; document.",
        options: [
          { t: "Ophthalmology follow-up for the glaucoma", ok: true, why: "Raised pressure needs eye care.", ref: "Birthmarks chapter (AAFP)" },
          { t: "Neurology/development follow-up (seizures)", ok: true, why: "Neurological screening for V1 stains.", ref: "Birthmarks chapter (AAFP; Merck)" },
          { t: "Pulsed-dye laser for the port-wine stain", ok: true, why: "Pulsed-dye laser is the listed treatment.", ref: "Birthmarks chapter (AAFP; Merck)" },
          { t: "Child-protection referral for the back patches", ok: false, harm: 25, pit: "abuse", why: "Mongolian spots are documented birthmarks." }
        ] },
      { type: "choose", tag: "Salmon", q: "A sibling had a pink flat patch on the eyelids and nape at birth. What happens?", sec: "patho",
        teach: "Naevus simplex (salmon patch): pink flat, eyelids, forehead, nape; affects 33% of newborns; harmless; face patches fade by about 2 years; dermal telangiectasia.",
        options: [
          { t: "Salmon patch — harmless; facial patches fade by about 2 years", ok: true, why: "Naevus simplex affects a third of newborns and fades.", ref: "Birthmarks chapter (AAFP)" },
          { t: "Port-wine stain needing laser", ok: false, harm: 15, why: "Pink, symmetrical eyelid/nape patches are salmon patches." },
          { t: "Sturge–Weber screening", ok: false, harm: 10, why: "Salmon patches don't need eye or brain screening." },
          { t: "Propranolol", ok: false, harm: 15, why: "Propranolol is for infantile haemangioma, not salmon patches." }
        ] },
      { type: "choose", tag: "Mole", q: "Another baby has a large hairy dark mole on the back.", sec: "populations",
        teach: "Congenital melanocytic naevus: photograph, measure; large → dermatology/plastic surgery; any change → biopsy. Café-au-lait ≥ 6 → NF1 assessment. Midline lumbosacral → spinal imaging.",
        options: [
          { t: "Photograph and measure; refer large CMN to dermatology/plastics; biopsy any change", ok: true, why: "This is the chapter's plan for CMN.", ref: "Birthmarks chapter (AAFP)" },
          { t: "Reassure — all moles are harmless", ok: false, harm: 20, why: "Large CMN need specialist follow-up." },
          { t: "Freeze it", ok: false, harm: 20, why: "This is not a listed treatment." },
          { t: "Propranolol", ok: false, harm: 15, why: "Propranolol is for haemangiomas." }
        ] }
    ],
    debrief: `<ul><li><b>Mongolian spots</b>: blue-grey, sacral, in most Bhutanese newborns — document; don't mistake for bruises.</li>
      <li>Salmon patch fades; <b>port-wine stain is permanent — V1 → glaucoma and neuro screening</b> (Sturge–Weber); pulsed-dye laser.</li>
      <li>Large CMN → specialist; change → biopsy.</li>
      <li>≥ 6 café-au-lait → NF1; midline lumbosacral marks → spinal imaging.</li></ul>`
  });

  /* ===================== 4. Albinism ===================== */
  add({
    id: "albinism-8y-nosebleeds-hps-sun", chapter: "albinism", chapterTitle: "Albinism",
    title: "A pale child who bruises easily", teaser: "An 8-year-old boy with white hair, very pale skin and wobbly eyes has frequent nosebleeds and bruises easily. He burns badly in the sun at school sports. Classmates tease him and his parents fear a curse.", specialty: "Paediatrics / Dermatology", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Albinism Plus Bleeding", diagnosis: "Oculocutaneous albinism — Hermansky–Pudlak syndrome suspected",
    patient: "Boy, 8", setting: "Paediatric OPD, JDWNRH",
    vitals: { Hair: "white", Eyes: "nystagmus", Vision: "6/36", Bruises: "multiple" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Each sunburn adds skin cancer risk; bleeding disorders can be serious." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Lifelong care", stages: [5, 6] },
      { t: "Family and school", stages: [7] }
    ],
    pitfalls: [
      { id: "bleed", t: "Missing the bleeding syndrome." },
      { id: "sun", t: "Inadequate sun protection." }
    ],
    intro: "<p>Albinism with <b>nosebleeds and easy bruising</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sunburn, vision, bleeding, breathing, bowels, infections, family", a: "<b>Burns in minutes outdoors; poor vision despite glasses; frequent nosebleeds, prolonged bleeding after a tooth extraction; no cough or diarrhoea; no recurrent infections; parents are cousins.</b>", k: "key", min: 1, why: "Bleeding history → Hermansky–Pudlak/Chédiak–Higashi.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, hair, eyes, bruises, sun damage", a: "<b>White hair, pale skin with freckles on the face; nystagmus; light-coloured eyes; bruises on shins; rough sun-damaged spots on nose.</b>", k: "key", min: 1, why: "Typical features; check bruising and sun damage.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Platelet function/bleeding studies; refer haematology", tier: 3, tat: 240, a: "<b>Platelet count normal; abnormal platelet aggregation — consistent with Hermansky–Pudlak.</b>", k: "key", why: "Bleeding history: test for Hermansky–Pudlak and Chédiak–Higashi.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "OCA: very pale skin and hair, nystagmus, photophobia, reduced vision; no/low melanin with normal melanocytes. Hermansky–Pudlak: albinism + bleeding (platelet defect), lung fibrosis, colitis. Chédiak–Higashi: silvery hair, bleeding, severe immunodeficiency.",
        options: [
          { t: "Oculocutaneous albinism with suspected Hermansky–Pudlak syndrome", ok: true, why: "Albinism plus a bleeding tendency.", ref: "Albinism chapter (Merck)" },
          { t: "Vitiligo", ok: false, harm: 15, why: "Vitiligo is acquired patchy loss, not lifelong total pallor with nystagmus." },
          { t: "Leukaemia", ok: false, harm: 10, why: "Lifelong albinism with a platelet function defect." },
          { t: "A curse", ok: false, harm: 20, why: "Albinism is inherited, not a curse." }
        ] },
      { type: "choose", tag: "HPS", q: "Why does Hermansky–Pudlak matter long term?", sec: "ddx",
        teach: "HPS: albinism + bleeding (platelet defect), lung fibrosis, colitis.",
        options: [
          { t: "Bleeding risk with surgery, plus later lung fibrosis and colitis", ok: true, why: "The chapter lists these HPS features.", ref: "Albinism chapter (Merck)" },
          { t: "It causes immunodeficiency only", ok: false, harm: 10, pit: "bleed", why: "Immunodeficiency points to Chédiak–Higashi." },
          { t: "It has no complications", ok: false, harm: 20, pit: "bleed", why: "Bleeding, lung and bowel disease occur." },
          { t: "It restores pigment", ok: false, harm: 10, why: "No condition or medicine restores pigment." }
        ] },
      { type: "choose", tag: "Sun", multi: true, q: "Daily sun protection — select all.", sec: "manage",
        teach: "Avoid direct sunlight, UV-filter sunglasses, UPF 50+ clothing, broad-spectrum SPF 50+ sunscreen on all exposed skin; broad-brimmed hats; regular skin checks (cancers may be non-pigmented).",
        options: [
          { t: "SPF 50+ broad-spectrum sunscreen on all exposed skin every day", ok: true, why: "The chapter's sunscreen standard.", ref: "Albinism chapter (Merck; DermNet)" },
          { t: "Broad-brimmed hat, long sleeves (UPF 50+), UV-filter sunglasses", ok: true, why: "Listed protective clothing.", ref: "Albinism chapter (Merck)" },
          { t: "Regular skin checks — cancers may be non-pigmented", ok: true, why: "This is the listed skin surveillance.", ref: "Albinism chapter (Merck; DermNet)" },
          { t: "Sun exposure to 'build a tan'", ok: false, harm: 25, pit: "sun", why: "No melanin — burning and cancer only." }
        ] },
      { type: "choose", tag: "Eyes", q: "Vision 6/36 despite glasses?", sec: "drugs",
        teach: "Eye care: glasses, low-vision aids; strabismus surgery sometimes. No medicine restores pigment. Normal school with vision support.",
        options: [
          { t: "Low-vision aids, glasses and school vision support", ok: true, why: "This is the chapter's eye care plan.", ref: "Albinism chapter (Merck)" },
          { t: "Eye drops to cure albinism", ok: false, harm: 15, why: "No medicine restores pigment." },
          { t: "Special school only", ok: false, harm: 15, why: "Normal school with vision support." },
          { t: "Nothing helps", ok: false, harm: 10, why: "Low-vision aids and support do help." }
        ] },
      { type: "choose", tag: "Family", q: "The parents' fears and future children?", sec: "populations",
        teach: "Explain albinism is inherited; genetic counselling (1 in 4 risk when both parents carry the gene); carriers 1 in 70; support against stigma.",
        options: [
          { t: "Explain it's inherited, not a curse; 1 in 4 risk if both carry; genetic counselling; anti-stigma support", ok: true, why: "The chapter's family counselling.", ref: "Albinism chapter (DermNet; Merck)" },
          { t: "No risk for future children", ok: false, harm: 15, why: "1 in 4 when both parents carry." },
          { t: "Keep him indoors and away from school", ok: false, harm: 20, why: "Normal school with sun and vision support." },
          { t: "It's caused by the mother's diet", ok: false, harm: 15, why: "It's a genetic condition." }
        ] }
    ],
    debrief: `<ul><li>Pale skin/hair from birth + <b>nystagmus, photophobia, low vision</b> = oculocutaneous albinism.</li>
      <li><b>Bleeding → Hermansky–Pudlak</b> (also lung fibrosis, colitis); Chédiak–Higashi (immunodeficiency).</li>
      <li>SPF 50+, hats, UPF clothing, UV sunglasses, regular skin checks.</li>
      <li>Low-vision support; genetic counselling (1 in 4); fight stigma.</li></ul>`
  });

  /* ===================== 5. Ichthyosis ===================== */
  add({
    id: "ichthyosis-adult-new-scale-sweats-lymphoma", chapter: "ichthyosis", chapterTitle: "Ichthyosis",
    title: "Fish-scale skin starting at 50", teaser: "A 50-year-old man has developed dry, fish-like scaling on his shins and back over 4 months. He never had it before. He has lost 6 kg and has drenching night sweats. A pharmacy sold him a tonic and a cream.", specialty: "Dermatology / Medicine", hue: 90, level: 3, diff: 5, band: 6,
    badge: "New Scale Look Deeper", diagnosis: "Acquired ichthyosis — lymphoma",
    patient: "Man, 50", setting: "Medical OPD, JDWNRH",
    vitals: { Scale: "shins and back", Weight: "-6 kg", Sweats: "drenching", Nodes: "axillary, rubbery" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "The underlying lymphoma progresses while the skin is treated alone." },
    objectives: [
      { t: "Acquired vs inherited", stages: [3, 4] },
      { t: "Find the cause", stages: [5, 6] },
      { t: "Skin care", stages: [7] }
    ],
    pitfalls: [
      { id: "skinonly", t: "Treating only the skin." },
      { id: "child", t: "Keratolytic misuse in small children." }
    ],
    intro: "<p><b>New</b> fish-like scale at 50 with <b>weight loss and night sweats</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, childhood skin, atopy, systemic symptoms, drugs, thyroid", a: "<b>Started 4 months ago; normal skin as a child; no eczema or asthma; 6 kg weight loss, drenching night sweats, itch; no new drugs; no cold intolerance.</b>", k: "key", min: 1, why: "Adult onset → hypothyroid, lymphoma, HIV, drugs.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Scale pattern, flexures, nodes, liver, spleen, thyroid", a: "<b>Fine white scale on shins and back; rubbery axillary and cervical nodes; spleen tip palpable; thyroid normal.</b>", k: "key", min: 1, why: "Look for systemic disease: nodes, spleen, thyroid.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, TSH, HIV, LDH; lymph node biopsy", tier: 3, tat: 240, a: "<b>TSH normal; HIV negative; LDH raised; node biopsy: Hodgkin lymphoma.</b>", k: "key", why: "Find the systemic cause of acquired ichthyosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Inherited or acquired?", sec: "glance",
        teach: "Ichthyosis vulgaris: childhood, fine scale on shins/back sparing flexures, atopy; ~1 in 250; filaggrin. Acquired: adulthood, with systemic disease or drugs — hypothyroid, lymphoma, HIV.",
        options: [
          { t: "Acquired ichthyosis — adult onset with systemic symptoms", ok: true, why: "New scale in adulthood points to systemic disease.", ref: "Ichthyosis chapter (Merck)" },
          { t: "Ichthyosis vulgaris", ok: false, harm: 15, pit: "skinonly", why: "Vulgaris starts in childhood with atopy." },
          { t: "X-linked ichthyosis", ok: false, harm: 10, why: "Starts at birth or infancy." },
          { t: "Just dry winter skin", ok: false, harm: 20, pit: "skinonly", why: "Weight loss and sweats are red flags." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Causes of adult-onset ichthyosis — select all.", sec: "ddx",
        teach: "Adult onset: hypothyroid, lymphoma, HIV; drugs. Acquired: treat the underlying disease — the ichthyosis improves when it's controlled.",
        options: [
          { t: "Lymphoma", ok: true, why: "This is a listed systemic cause.", ref: "Ichthyosis chapter (Merck)" },
          { t: "Hypothyroidism", ok: true, why: "This is a listed systemic cause.", ref: "Ichthyosis chapter" },
          { t: "HIV", ok: true, why: "This is a listed systemic cause.", ref: "Ichthyosis chapter" },
          { t: "Filaggrin mutation starting at 50", ok: false, harm: 10, why: "Filaggrin disease starts in childhood." }
        ] },
      { type: "choose", tag: "Treat", q: "Main treatment?", sec: "manage",
        teach: "Acquired: treat the underlying disease — the ichthyosis improves when it's controlled.",
        options: [
          { t: "Treat the lymphoma (haematology/oncology); the scale improves as it's controlled", ok: true, why: "The chapter's rule for acquired ichthyosis.", ref: "Ichthyosis chapter (Merck)" },
          { t: "Tonic and cream only", ok: false, harm: 25, pit: "skinonly", why: "The lymphoma would progress." },
          { t: "Acitretin alone", ok: false, harm: 20, pit: "skinonly", why: "Retinoids don't treat the cause." },
          { t: "Reassure — it's harmless", ok: false, harm: 25, pit: "skinonly", why: "It signals serious disease." }
        ] },
      { type: "choose", tag: "Skin care", q: "Skin care meanwhile?", sec: "drugs",
        teach: "Moisturise immediately after bathing every day; keratolytics (propylene glycol, urea, lactic acid, 6% salicylic acid gel); avoid factors that worsen dryness.",
        options: [
          { t: "Moisturise straight after bathing daily; urea or lactic acid lotion to thin scale", ok: true, why: "This is the chapter's skin care.", ref: "Ichthyosis chapter (Merck)" },
          { t: "Hot baths with strong soap", ok: false, harm: 15, why: "Hot water and soap worsen dryness." },
          { t: "Potent steroid everywhere", ok: false, harm: 15, why: "Not listed for ichthyosis." },
          { t: "Scrub scales off with a brush", ok: false, harm: 15, why: "Scrubbing damages the skin barrier." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>A <b>2-year-old with ichthyosis vulgaris</b> covering most of the body.</p>", q: "Caution?", sec: "populations",
        teach: "Use caution with keratolytics over large areas in small children — skin absorption is higher. Severe neonatal forms (collodion, harlequin) → NICU at the national referral hospital.",
        options: [
          { t: "Caution with keratolytics (e.g. salicylic acid) over large areas — higher absorption in small children", ok: true, why: "The chapter's paediatric warning.", ref: "Ichthyosis chapter (Merck)" },
          { t: "6% salicylic acid over the whole body twice daily", ok: false, harm: 25, pit: "child", why: "Risk of salicylate toxicity from absorption." },
          { t: "Oral acitretin at home", ok: false, harm: 20, why: "Retinoids are specialist only." },
          { t: "No moisturiser", ok: false, harm: 15, why: "Daily moisturising is the mainstay." }
        ] }
    ],
    debrief: `<ul><li>Vulgaris: childhood, shins/back, flexures spared, atopy (~1 in 250, filaggrin).</li>
      <li><b>New ichthyosis in an adult → look for lymphoma, hypothyroidism, HIV, drugs</b>; treat the cause.</li>
      <li>Moisturise after bathing; urea/lactic/salicylic keratolytics.</li>
      <li>Caution with keratolytics over large areas in small children; collodion/harlequin → NICU.</li></ul>`
  });
})();
