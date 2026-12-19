/* Clinical Quest cases, set 284 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — mouth, teeth, lids and skin.
   A red velvety palate under a denture worn day and night (and an edge ulcer that won't heal), a painful lid lump vs a
   child with lid swelling, fever and painful eye movements, a 2-year-old sleeping with a bottle of sweet milk tea
   (rice-grain toothpaste), "chicken skin" on a teenager's arms (and phrynoderma in a malnourished child), and a
   10-year-old with protruding incisors from thumb sucking (and a bite that changed after a fall). Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js); points not in it are labelled
   STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Dentures ===================== */
  add({
    id: "denture-24h-red-palate-nystatin-reline", chapter: "dental-appliances-dentures", chapterTitle: "Dentures, Bridges and Implants — Problems and Care",
    title: "A red palate under the denture", teaser: "A 72-year-old woman wears her complete upper denture day and night. Her palate under it is red and velvety, though not very painful. The denture is loose and 12 years old. She also has a sore at the edge of the lower denture that has not healed in 3 weeks despite adjustment.", specialty: "Dental / Oral medicine", hue: 340, level: 3, diff: 5, band: 6,
    badge: "Out at Night", diagnosis: "Denture stomatitis (and a non-healing denture-edge ulcer — biopsy)",
    patient: "Woman, 72", setting: "Dental department, district hospital",
    vitals: { Palate: "red, velvety, denture-outlined", Denture: "loose, 12 years", "Edge ulcer": "3 weeks", Glucose: "to check" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Continued 24-hour wear maintains inflammation; a cancer may be missed." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "wear", t: "Allowing 24-hour wear / skipping refit." },
      { id: "miss", t: "Missing cancer." }
    ],
    intro: "<p>Red velvety palate <b>outlined by a denture worn 24 hours a day</b>; loose old denture.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wear pattern, cleaning, age of denture, pain, diabetes, smoking", a: "<b>Never removes it, even at night; rinses only; 12 years old and loose; mild discomfort; diabetic; non-smoker.</b>", k: "key", min: 1, why: "Main cause is 24-hour wear; poor fit, hygiene; systemic factors.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Palate, ridges, denture fit, corners, edge ulcer", a: "<b>Red velvety palate outlined by the denture; loose denture; angular cheilitis; 8 mm ulcer at the lower denture edge, firm base.</b>", k: "key", min: 1, why: "Stomatitis outline, fit, angular cheilitis, edge ulcers.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "KOH smear; glucose; biopsy of edge ulcer", tier: 2, tat: 240, a: "<b>Candida hyphae; HbA1c 8.8%; biopsy sent.</b>", k: "key", why: "KOH for candida; systemic causes; biopsy ulcer > 2 weeks after adjustment.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "The palate?", sec: "glance",
        teach: "Denture stomatitis: red velvety mucosa under the denture, often painless; main cause wearing 24 h/day; candida, poor fit, poor hygiene.",
        options: [
          { t: "Denture stomatitis", ok: true, why: "Red velvety denture-outlined palate with 24-hour wear.", ref: "Dentures chapter [1]" },
          { t: "Erythroplakia", ok: false, harm: 10, why: "Erythroplakia lies outside the denture area or persists after treatment." },
          { t: "Burning mouth syndrome", ok: false, harm: 10, why: "That has no visible lesion." },
          { t: "Leukoplakia", ok: false, harm: 10, why: "Leukoplakia is a white, not red, patch." }
        ] },
      { type: "choose", tag: "Why", q: "Why does 24-hour wear cause it?", sec: "patho",
        teach: "A denture covering palate day and night traps plaque and Candida against mucosa, deprives it of saliva's cleansing, and rubs when loose.",
        options: [
          { t: "It traps plaque and Candida, blocks saliva and rubs when loose", ok: true, why: "This is the mechanism the chapter gives.", ref: "Dentures chapter [1]" },
          { t: "Allergy to acrylic in most cases", ok: false, harm: 10, why: "24-hour wear and candida are the main causes." },
          { t: "Vitamin C deficiency", ok: false, harm: 10, why: "That is not the mechanism involved." },
          { t: "A virus", ok: false, harm: 10, why: "Candida and denture trauma are the cause." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Remove at night; brush denture and soak in cleanser; brush gums/tongue; nystatin suspension on fitting surface (STG 100,000 IU/mL 6-hourly 7–14 days); fluconazole if local fails; refit or new denture almost always improves it.",
        options: [
          { t: "Leave the denture out at night; brush and soak it in cleanser", ok: true, why: "This removes the main cause.", ref: "Dentures chapter [1]" },
          { t: "Nystatin 100,000 IU/mL 6-hourly for 7–14 days, also on the fitting surface", ok: true, why: "This is the Bhutan STG antifungal regimen.", ref: "Dentures chapter (STG)" },
          { t: "Reline or make a new well-fitting denture", ok: true, why: "Refitting almost always improves it.", ref: "Dentures chapter [1]" },
          { t: "Keep wearing it day and night", ok: false, harm: 20, pit: "wear", why: "24-hour wear is the main cause." }
        ] },
      { type: "choose", tag: "Diabetes", q: "Her HbA1c 8.8%?", sec: "populations",
        teach: "Persistent inflammation: biopsy and look for systemic causes — diabetes, immunosuppression, nutritional deficiency.",
        options: [
          { t: "Improve diabetes control — it contributes to persistent candida", ok: true, why: "Systemic causes include diabetes.", ref: "Dentures chapter [1]" },
          { t: "Irrelevant", ok: false, harm: 15, why: "Poorly controlled diabetes contributes." },
          { t: "Stop all diabetes medicines", ok: false, harm: 25, why: "Dangerous; improve control." },
          { t: "Antibiotics", ok: false, harm: 10, why: "Candida needs antifungals." }
        ] },
      { type: "choose", tag: "Edge ulcer", q: "The lower edge ulcer, 3 weeks after adjustment?", sec: "ddx",
        teach: "Ulcer at denture edge > 2 weeks after adjustment → squamous cell carcinoma — biopsy.",
        options: [
          { t: "Biopsy — exclude squamous cell carcinoma", ok: true, why: "Non-healing > 2 weeks after adjustment needs biopsy.", ref: "Dentures chapter [3]" },
          { t: "Adjust again and wait 3 months", ok: false, harm: 25, pit: "miss", why: "Biopsy is due after 2 weeks." },
          { t: "Nystatin only", ok: false, harm: 20, pit: "miss", why: "A non-healing ulcer isn't candida." },
          { t: "Steroid paste indefinitely", ok: false, harm: 20, pit: "miss", why: "This only delays a cancer diagnosis." }
        ] }
    ],
    debrief: `<ul><li>Denture stomatitis: <b>red velvety palate under the denture</b>, often painless; main cause 24-hour wear.</li>
      <li>Out at night, brush and soak, nystatin (STG 100,000 IU/mL 6-hourly 7–14 days), <b>reline or new denture</b>.</li>
      <li>Persistent: biopsy; check diabetes, immunosuppression, nutrition.</li>
      <li><b>Edge ulcer &gt; 2 weeks after adjustment → biopsy (SCC)</b>.</li></ul>`
  });

  /* ===================== 2. Eyelid ===================== */
  add({
    id: "lid-stye-vs-child-orbital-cellulitis", chapter: "eyelid-disorders", chapterTitle: "Stye, chalazion, pterygium and subconjunctival haemorrhage",
    title: "A red lump on the eyelid", teaser: "A 25-year-old has a painful red bump pointing at the margin of his upper lid for 3 days; vision is normal. Later, a 6-year-old arrives with a swollen red eyelid, fever 39 °C, pain on moving the eye, and the eye pushed forward.", specialty: "Ophthalmology / Emergency", hue: 10, level: 3, diff: 5, band: 6,
    badge: "Warm Compress", diagnosis: "External hordeolum (child: orbital cellulitis — emergency)",
    patient: "Man, 25 (and child, 6)", setting: "Eye OPD / emergency, regional referral hospital",
    vitals: { Vision: "normal", Lid: "tender margin bump", Fever: "none", Child: "39 °C, proptosis" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Delay in orbital cellulitis threatens sight and brain." },
    objectives: [
      { t: "Lid lumps", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Emergency", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "Overtreating a simple stye." },
      { id: "miss", t: "Missing orbital cellulitis." }
    ],
    intro: "<p>A <b>tender red bump at the lid margin</b>, normal vision.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, vision, fever, eye movement, recurrence", a: "<b>Painful for 3 days; vision normal; no fever; eye moves freely; first episode.</b>", k: "key", min: 1, why: "Check vision, pain, fever, eye movement and proptosis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Lid, spread, eye movements, proptosis", a: "<b>Tender red swelling pointing at the lash margin; no diffuse lid redness; full painless movements; no proptosis.</b>", k: "key", min: 1, why: "Stye points at lid margin; exclude cellulitis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None needed", tier: 1, tat: 10, a: "<b>Clinical diagnosis.</b>", k: "key", why: "Usually no investigations.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Stye (hordeolum): painful red bump at lid margin from infected lash follicle. Chalazion: painless firm lump from blocked oil gland. Pterygium: fleshy triangle onto cornea. Subconjunctival haemorrhage: painless red patch.",
        options: [
          { t: "External hordeolum (stye)", ok: true, why: "Painful margin bump from a lash follicle.", ref: "Eyelid chapter [1][2]" },
          { t: "Chalazion", ok: false, harm: 10, why: "Chalazion is painless and firm." },
          { t: "Pterygium", ok: false, harm: 10, why: "That grows on the conjunctiva onto the cornea." },
          { t: "Sebaceous carcinoma", ok: false, harm: 10, why: "Consider in recurrent same-site lumps in older adults." }
        ] },
      { type: "choose", tag: "Cause", q: "Why do lid lumps form?", sec: "patho",
        teach: "Lid lumps come from oil glands and lash follicles: stye = infected follicle/gland; chalazion = blocked meibomian gland, sterile granuloma.",
        options: [
          { t: "Infection of a lash follicle or gland (stye) or a blocked oil gland (chalazion)", ok: true, why: "This is the mechanism the chapter gives.", ref: "Eyelid chapter [2]" },
          { t: "Sun damage", ok: false, harm: 10, why: "That causes pterygium and pinguecula." },
          { t: "Fragile vessels", ok: false, harm: 10, why: "That's subconjunctival haemorrhage." },
          { t: "Allergy", ok: false, harm: 10, why: "Not the mechanism of a stye." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Warm compresses 5–10 min 2–3×/day and gentle massage; STG chloramphenicol ointment once daily for 5 days; amoxicillin 500 mg tds 5 days for severe; antibiotics only if severe or lid cellulitis.",
        options: [
          { t: "Warm compresses 5–10 minutes, 2–3 times a day", ok: true, why: "Warm compresses are first-line care.", ref: "Eyelid chapter [1][2]" },
          { t: "STG chloramphenicol ointment once daily for 5 days", ok: true, why: "Bhutan STG stye treatment.", ref: "Eyelid chapter (STG)" },
          { t: "Gentle massage; don't squeeze", ok: true, why: "Massage is listed with compresses.", ref: "Eyelid chapter [1][2]" },
          { t: "Oral antibiotics for every stye", ok: false, harm: 15, pit: "abx", why: "Only if severe or with cellulitis." }
        ] },
      { type: "choose", tag: "Severe/chalazion", q: "A stye not responding with spreading redness, or a chalazion persisting for weeks?", sec: "drugs",
        teach: "Severe stye: amoxicillin 500 mg three times daily for 5 days (STG); preseptal cellulitis: oral antibiotics (doxycycline/erythromycin, Merck). Chalazion persisting: incision and curettage or intralesional triamcinolone.",
        options: [
          { t: "Severe stye: amoxicillin 500 mg three times daily for 5 days; persistent chalazion: incision and curettage", ok: true, why: "The chapter's escalation plan.", ref: "Eyelid chapter (STG; [2])" },
          { t: "Amoxicillin 5 g three times daily", ok: false, harm: 30, why: "This is tenfold the 500 mg dose." },
          { t: "Steroid eye drops for a stye", ok: false, harm: 20, why: "Steroid drops are not the treatment." },
          { t: "Leave a persistent chalazion forever", ok: false, harm: 10, why: "Incision and curettage is offered." }
        ] },
      { type: "choose", tag: "Child", q: "The 6-year-old with fever, painful eye movements and proptosis?", sec: "populations",
        teach: "Orbital cellulitis: fever, painful eye movements, proptosis, reduced vision — emergency. Children with lid swelling and fever — consider orbital cellulitis. Preseptal: diffuse lid swelling — oral antibiotics.",
        options: [
          { t: "Orbital cellulitis — emergency admission, IV antibiotics, urgent ophthalmology/imaging", ok: true, why: "Painful movements and proptosis mean orbital involvement.", ref: "Eyelid chapter (expert opinion)" },
          { t: "Warm compresses", ok: false, harm: 30, pit: "miss", why: "An emergency, not a stye." },
          { t: "Oral antibiotics and home", ok: false, harm: 25, pit: "miss", why: "That's for preseptal cellulitis only." },
          { t: "Chloramphenicol ointment", ok: false, harm: 25, pit: "miss", why: "Inadequate for orbital cellulitis." }
        ] }
    ],
    debrief: `<ul><li><b>Stye</b>: painful margin bump; <b>chalazion</b>: painless firm lid lump; pterygium: UV growth onto cornea; SCH: painless red patch.</li>
      <li>Warm compresses 5–10 min 2–3×/day; STG chloramphenicol ointment daily 5 days; amoxicillin 500 mg tds 5 days if severe.</li>
      <li>Persistent chalazion: incision and curettage or triamcinolone; recurrent in older adult → biopsy.</li>
      <li><b>Fever, painful eye movements, proptosis = orbital cellulitis — emergency</b>.</li></ul>`
  });

  /* ===================== 3. Fluoride ===================== */
  add({
    id: "fluoride-2y-bottle-sweet-tea-rice-grain", chapter: "fluoride-dental-child", chapterTitle: "Fluoride and Preventive Dental Care in Children",
    title: "Brown marks on her front teeth", teaser: "A 2-year-old girl has brown marks on her upper front teeth. She sleeps with a bottle of sweet milk tea and no one brushes her teeth. Her 5-year-old brother swallows a big blob of adult toothpaste and has white streaks on his new teeth.", specialty: "Paediatrics / Dental", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Grain of Rice", diagnosis: "Early childhood caries (brother: fluorosis risk from swallowed toothpaste)",
    patient: "Girl, 2 (and boy, 5)", setting: "Child clinic, BHU",
    vitals: { Teeth: "brown upper incisors", Swelling: "none", Fever: "none", Brother: "white streaks" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Decay progresses to pain and abscess." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Prevent", stages: [5, 6] },
      { t: "Right amount", stages: [7] }
    ],
    pitfalls: [
      { id: "sugar", t: "Ignoring night bottle/sugar." },
      { id: "dose", t: "Wrong toothpaste amount." }
    ],
    intro: "<p>Brown upper front teeth; <b>night bottle of sweet milk tea</b>; no brushing.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bottle, sugar, brushing, toothpaste, snacks", a: "<b>Sweet milk tea in a bottle at night; sweets between meals; nobody brushes; brother uses adult paste and swallows it.</b>", k: "key", min: 1, why: "Diet, brushing, toothpaste amount.", sec: "presentation" }
      ] },
      { type: "exam", q: "Lift the lip.", hint: "Each step takes about 1 minute.", items: [
        { t: "Teeth, gums, swelling", a: "<b>Brown cavities on upper incisors; white chalky spots on others; no swelling.</b>", k: "key", min: 1, why: "White chalky spots (early, reversible) → brown cavities.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Dental referral", tier: 2, tat: 240, a: "<b>Early childhood caries.</b>", k: "key", why: "Professional care for cavities.", sec: "manage" }
      ] },
      { type: "choose", tag: "Stage", q: "What do the white chalky spots mean?", sec: "glance",
        teach: "White chalky spots near the gum line: early, reversible → brown/black cavities → pain, swelling. Fluorosis: white streaks/mottling from too much fluoride while teeth form (under ~8 years).",
        options: [
          { t: "Early, reversible decay that fluoride can remineralise", ok: true, why: "The chapter's early-decay sign.", ref: "Fluoride chapter [1]" },
          { t: "Fluorosis", ok: false, harm: 10, why: "Fluorosis is streaks/mottling from excess fluoride." },
          { t: "Healthy teeth", ok: false, harm: 15, why: "They're early, reversible lesions." },
          { t: "An abscess", ok: false, harm: 10, why: "There is no swelling or fever." }
        ] },
      { type: "choose", tag: "How", q: "How does the sweet tea cause decay?", sec: "patho",
        teach: "Plaque forms within ~24 h; bacteria (S. mutans) ferment sugars → acid; enamel demineralises; fluoride helps remineralise; cavity → pain, abscess.",
        options: [
          { t: "Plaque bacteria ferment the sugar into acid that dissolves enamel", ok: true, why: "This is the mechanism the chapter gives.", ref: "Fluoride chapter [1]" },
          { t: "Milk is acidic", ok: false, harm: 10, why: "Sugar fermentation is the cause." },
          { t: "Teeth are weak by birth", ok: false, harm: 10, why: "Diet and plaque cause decay." },
          { t: "Tea stains only", ok: false, harm: 10, why: "These are cavities, not stains." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention — select all.", sec: "manage",
        teach: "Stop night bottle and sugar in drinks; brush twice daily with fluoride toothpaste, parent brushes/supervises, spit not rinse/swallow; fewer sugary snacks; fluoride varnish and sealants professionally; mother's oral health.",
        options: [
          { t: "Stop the night bottle and sugar in drinks", ok: true, why: "This removes the main cause.", ref: "Fluoride chapter [1]" },
          { t: "Parent brushes twice daily with fluoride toothpaste", ok: true, why: "Young children need supervised brushing.", ref: "Fluoride chapter [2]" },
          { t: "Fluoride varnish at the dental unit", ok: true, why: "Varnish is professional prevention.", ref: "Fluoride chapter [1][2]" },
          { t: "Rinse well with water after brushing", ok: false, harm: 10, why: "The advice is spit, don't rinse." }
        ] },
      { type: "choose", tag: "Amount", q: "Toothpaste amount for the 2-year-old?", sec: "drugs",
        teach: "Under 3 years: a grain of rice (smear); 3–6 years: pea-size; spit, don't swallow. Too much fluoride while teeth form causes fluorosis.",
        options: [
          { t: "A grain-of-rice smear", ok: true, why: "The chapter's under-3 amount.", ref: "Fluoride chapter [2]" },
          { t: "A full brush-length", ok: false, harm: 20, pit: "dose", why: "Too much fluoride risks fluorosis." },
          { t: "Pea-size", ok: false, harm: 10, pit: "dose", why: "Pea-size is for 3–6 years." },
          { t: "No toothpaste until 6", ok: false, harm: 15, pit: "dose", why: "Fluoride toothpaste for all ages." }
        ] },
      { type: "choose", tag: "Brother", q: "The 5-year-old swallowing adult paste with white streaks?", sec: "populations",
        teach: "3–6 years: pea-size; spit, don't swallow; fluorosis: white streaks/mottling from too much fluoride while teeth form (under ~8). Oral supplements only where water is low in fluoride.",
        options: [
          { t: "Pea-size amount, supervised, spit not swallow — risk of fluorosis", ok: true, why: "Swallowing too much fluoride causes fluorosis.", ref: "Fluoride chapter [2]" },
          { t: "Add fluoride tablets", ok: false, harm: 20, pit: "dose", why: "He already gets too much." },
          { t: "Stop brushing", ok: false, harm: 15, pit: "dose", why: "Brush with the right amount." },
          { t: "Use more paste to whiten the streaks", ok: false, harm: 20, pit: "dose", why: "More fluoride worsens fluorosis." }
        ] }
    ],
    debrief: `<ul><li>Decay: plaque bacteria ferment sugar → acid; <b>white chalky spots are early and reversible</b>.</li>
      <li>Stop night bottles and sugary drinks; parent brushes twice daily; spit, don't rinse.</li>
      <li><b>Under 3: grain of rice; 3–6: pea-size</b>; too much → fluorosis.</li>
      <li>Varnish, sealants, silver diamine fluoride professionally; supplements only where water fluoride is low.</li></ul>`
  });

  /* ===================== 4. Keratosis pilaris ===================== */
  add({
    id: "kp-teen-arms-sandpaper-vs-phrynoderma", chapter: "keratosis-pilaris", chapterTitle: "Keratosis Pilaris ('Chicken Skin')",
    title: "Sandpaper bumps on her arms", teaser: "A 15-year-old girl with eczema has rough, pointed tiny bumps on the backs of her upper arms and thighs, worse in winter. She is embarrassed and has been scrubbing hard. A malnourished 8-year-old has similar bumps plus night blindness.", specialty: "Dermatology", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Chicken Skin", diagnosis: "Keratosis pilaris (second child: phrynoderma — vitamin A deficiency)",
    patient: "Girl, 15 (and child, 8)", setting: "Skin OPD, district hospital",
    vitals: { Papules: "follicular, rough", Site: "upper arms, thighs", Comedones: "none", Child: "night blindness" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Harsh scrubbing irritates; a deficiency is missed." },
    objectives: [
      { t: "Recognise", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Mimic", stages: [7] }
    ],
    pitfalls: [
      { id: "harsh", t: "Harsh or unneeded treatment." },
      { id: "miss", t: "Missing vitamin A deficiency." }
    ],
    intro: "<p>Rough <b>follicular sandpaper bumps</b> on upper arms and thighs, worse in winter, with eczema.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, season, family, atopy, diet, vision", a: "<b>Since childhood; worse in cold dry winter; mother has the same; eczema and allergic rhinitis; good diet; normal night vision.</b>", k: "key", min: 1, why: "Associations: eczema, rhinitis, ichthyosis; family; season; diet.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Papules, sites, comedones, pustules", a: "<b>Small pointed skin-coloured and pink follicular papules on outer upper arms and thighs; no comedones or pustules.</b>", k: "key", min: 1, why: "Acne has comedones; folliculitis pustules.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "None needed", tier: 1, tat: 10, a: "<b>Clinical diagnosis.</b>", k: "key", why: "Diagnosis is clinical.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Diagnosis?", sec: "glance",
        teach: "Keratosis pilaris: horny plugs fill follicle openings; tiny rough pointed bumps, sandpaper; outer upper arms, thighs, buttocks; associated eczema, dry skin, ichthyosis, rhinitis; worse in winter; harmless.",
        options: [
          { t: "Keratosis pilaris", ok: true, why: "Sandpaper follicular papules on arms and thighs with atopy.", ref: "Keratosis pilaris chapter (Merck)" },
          { t: "Acne", ok: false, harm: 10, why: "No comedones; arms and thighs." },
          { t: "Folliculitis", ok: false, harm: 10, why: "There are no tender pustules." },
          { t: "Scabies", ok: false, harm: 10, why: "No burrows or itch pattern." }
        ] },
      { type: "choose", tag: "Why", q: "What causes the bumps?", sec: "patho",
        teach: "Inherited tendency (often autosomal dominant) + dry skin → excess keratin plugs follicle openings → rough pointed papules ± redness.",
        options: [
          { t: "Inherited tendency plus dry skin: keratin plugs the follicle openings", ok: true, why: "This is the mechanism the chapter gives.", ref: "Keratosis pilaris chapter (Merck)" },
          { t: "Dirty skin", ok: false, harm: 15, pit: "harsh", why: "Not hygiene; scrubbing irritates." },
          { t: "Infection", ok: false, harm: 10, why: "Keratosis pilaris is not infective." },
          { t: "Food allergy", ok: false, harm: 10, why: "It is a disorder of keratinisation." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Treatment — select all.", sec: "manage",
        teach: "Reassure; optional; emollient daily — petrolatum and water 1:1, or petrolatum with 3% salicylic acid; keratolytics (lactic acid, urea, 6% salicylic) — not in young children; retinoids; mild steroid short course for redness; continue to maintain; months to improve.",
        options: [
          { t: "Reassure — harmless; treatment optional", ok: true, why: "Reassurance is the main treatment.", ref: "Keratosis pilaris chapter (Merck)" },
          { t: "Daily emollient — white soft paraffin and water 1:1, or with 3% salicylic acid", ok: true, why: "The chapter's emollient options.", ref: "Keratosis pilaris chapter (Merck; NEML)" },
          { t: "Continue treatment; improvement takes months and recurs if stopped", ok: true, why: "Ongoing maintenance is needed.", ref: "Keratosis pilaris chapter (MedlinePlus)" },
          { t: "Scrub hard with a brush daily", ok: false, harm: 15, pit: "harsh", why: "Harsh scrubbing irritates." }
        ] },
      { type: "choose", tag: "Strength", q: "Salicylic acid strength in a young child?", sec: "drugs",
        teach: "Keratolytics: 6% salicylic acid gel — not in young children (stinging); 3% salicylic with petrolatum emollient. Hydrocortisone 1% short course for redness.",
        options: [
          { t: "Avoid stronger keratolytics in young children; use emollient", ok: true, why: "Stronger keratolytics sting young children.", ref: "Keratosis pilaris chapter (Merck; MedlinePlus)" },
          { t: "60% salicylic acid", ok: false, harm: 30, pit: "harsh", why: "Tenfold the 6% strength — burns." },
          { t: "Oral isotretinoin", ok: false, harm: 25, pit: "harsh", why: "Isotretinoin is not indicated here." },
          { t: "Potent steroid for months", ok: false, harm: 20, pit: "harsh", why: "Mild steroid short course only." }
        ] },
      { type: "choose", tag: "Mimic", q: "The malnourished 8-year-old with bumps and night blindness?", sec: "populations",
        teach: "Phrynoderma (vitamin A deficiency): malnutrition, night blindness — check diet.",
        options: [
          { t: "Phrynoderma — vitamin A deficiency; assess nutrition and treat", ok: true, why: "Night blindness with follicular bumps in malnutrition.", ref: "Keratosis pilaris chapter (ddx)" },
          { t: "Keratosis pilaris — emollient only", ok: false, harm: 25, pit: "miss", why: "Night blindness points to vitamin A deficiency." },
          { t: "Acne treatment", ok: false, harm: 15, pit: "miss", why: "These follicular bumps are not acne." },
          { t: "Reassure", ok: false, harm: 25, pit: "miss", why: "A nutritional emergency for the eyes." }
        ] }
    ],
    debrief: `<ul><li>Keratosis pilaris: <b>rough follicular sandpaper bumps</b> on upper arms, thighs; atopy; worse in winter; harmless.</li>
      <li>Reassure; emollient (paraffin:water 1:1, or 3% salicylic); keratolytics/retinoids; months, maintain.</li>
      <li>Avoid strong keratolytics in young children; no harsh scrubbing.</li>
      <li><b>Bumps + night blindness in malnutrition = phrynoderma (vitamin A)</b>.</li></ul>`
  });

  /* ===================== 5. Malocclusion ===================== */
  add({
    id: "maloccl-10y-thumb-overjet-vs-fall-step", chapter: "malocclusion", chapterTitle: "Malocclusion (Bad Bite, Crooked Teeth)",
    title: "Protruding front teeth", teaser: "A 10-year-old girl still sucks her thumb at night and her upper front teeth stick out; she is teased. Her baby molar was pulled early for decay. Her cousin, 14, fell off a bike and now says her teeth don't meet properly, with a step in the jaw.", specialty: "Dental / Orthodontics", hue: 270, level: 3, diff: 5, band: 6,
    badge: "Close on the Back Teeth", diagnosis: "Malocclusion from thumb sucking and early tooth loss (cousin: jaw fracture)",
    patient: "Girl, 10 (and cousin, 14)", setting: "Dental department, JDWNRH",
    vitals: { Incisors: "protruding", Thumb: "night sucking", "Baby molar": "lost early", Cousin: "step deformity" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Habits and drift worsen the bite; a jaw fracture is missed." },
    objectives: [
      { t: "Assess", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "After trauma", stages: [7] }
    ],
    pitfalls: [
      { id: "exam", t: "Wrong examination or plan." },
      { id: "miss", t: "Missing a fracture." }
    ],
    intro: "<p><b>Protruding incisors</b>, night thumb sucking, early loss of a baby molar.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Habits, tooth loss, chewing, speech, teasing, jaw pain", a: "<b>Night thumb sucking; baby molar extracted early for decay; bites her lip; teased at school; no jaw pain.</b>", k: "key", min: 1, why: "Thumb sucking, early baby tooth loss, function and psychological effects.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Occlusion with cheeks retracted, closing on back teeth", a: "<b>Large overjet; crowding where the molar drifted into the gap; no caries now.</b>", k: "key", min: 1, why: "Retract cheeks; close on the back teeth — 'bite' closes on incisors and looks falsely abnormal.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Orthodontic assessment", tier: 2, tat: 240, a: "<b>Class II pattern with drift; interceptive treatment suitable.</b>", k: "key", why: "Orthodontists use Angle class and overjet/overbite.", sec: "invest" }
      ] },
      { type: "choose", tag: "Exam", q: "How should you ask her to close?", sec: "glance",
        teach: "Retract each cheek and ask the patient to close on the back teeth — 'bite' makes them close on the incisors and looks falsely abnormal.",
        options: [
          { t: "'Close on your back teeth', with cheeks retracted", ok: true, why: "Avoids a false pseudo-malocclusion.", ref: "Malocclusion chapter [1]" },
          { t: "'Bite!'", ok: false, harm: 10, pit: "exam", why: "Makes patients close on their incisors." },
          { t: "Open wide only", ok: false, harm: 10, pit: "exam", why: "Occlusion needs the teeth together." },
          { t: "Don't examine — X-ray only", ok: false, harm: 10, pit: "exam", why: "Clinical occlusion check is primary." }
        ] },
      { type: "choose", tag: "Cause", multi: true, q: "Contributors in her — select all.", sec: "patho",
        teach: "Causes: jaw–tooth size mismatch (commonest); thumb sucking, tongue thrusting; lost teeth not replaced; early loss of baby teeth (molars drift). Teeth held in balance of tongue, lips, cheeks.",
        options: [
          { t: "Persistent thumb sucking pushing incisors forward", ok: true, why: "Thumb sucking is a listed habit cause.", ref: "Malocclusion chapter [1]" },
          { t: "Early loss of a baby molar letting teeth drift", ok: true, why: "Listed cause; space maintainers prevent it.", ref: "Malocclusion chapter [1]" },
          { t: "Possible jaw–tooth size mismatch", ok: true, why: "The commonest cause overall.", ref: "Malocclusion chapter [1]" },
          { t: "Eating too much rice", ok: false, harm: 10, why: "Rice intake is not a cause." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage",
        teach: "Address prolonged thumb sucking; space maintainers; interceptive appliances in children may avoid later surgery; braces/aligners later; retainers full-time then nights 2–3 years; extra hygiene with fluoride toothpaste.",
        options: [
          { t: "Help her stop thumb sucking; interceptive appliance; space management", ok: true, why: "The chapter's prevention and interceptive approach.", ref: "Malocclusion chapter [1]" },
          { t: "Jaw surgery now", ok: false, harm: 20, pit: "exam", why: "Surgery is for discrepancies too great for orthodontics." },
          { t: "Extract all front teeth", ok: false, harm: 25, why: "Extracting front teeth is grossly inappropriate." },
          { t: "Nothing until adulthood", ok: false, harm: 15, why: "Interceptive treatment may avoid surgery." }
        ] },
      { type: "choose", tag: "Retainers", q: "After braces, how long are retainers worn?", sec: "drugs",
        teach: "Retainers: fixed wire, or removable — full time at first, then nights for 2–3 years. Aligners: each moves teeth up to 0.3 mm, worn ~2 weeks each.",
        options: [
          { t: "Full time at first, then at night for 2–3 years", ok: true, why: "The chapter's retainer regimen.", ref: "Malocclusion chapter [1]" },
          { t: "Not needed", ok: false, harm: 15, why: "Teeth relapse without retainers." },
          { t: "One week only", ok: false, harm: 15, why: "Retainers are worn nightly for 2–3 years." },
          { t: "Aligners move 3 cm each", ok: false, harm: 10, why: "Each aligner moves teeth up to 0.3 mm." }
        ] },
      { type: "choose", tag: "Cousin", q: "The cousin's changed bite and step after a fall?", sec: "ddx",
        teach: "STG 17.9.1: after facial injury a step deformity, asymmetry or painful/restricted jaw movement means a jaw fracture — radiograph and refer. Sudden change in bite after trauma → tooth displacement, alveolar or jaw fracture.",
        options: [
          { t: "Suspect jaw fracture — radiograph and refer to maxillofacial surgery", ok: true, why: "Step and changed bite after trauma = fracture.", ref: "Malocclusion chapter (STG 17.9.1)" },
          { t: "Orthodontic braces", ok: false, harm: 25, pit: "miss", why: "Fracture must be excluded first." },
          { t: "Painkillers and review in a month", ok: false, harm: 25, pit: "miss", why: "Needs radiograph and referral." },
          { t: "Reassure", ok: false, harm: 25, pit: "miss", why: "A step deformity is a fracture sign." }
        ] }
    ],
    debrief: `<ul><li>Examine with cheeks retracted: <b>"close on your back teeth"</b>, not "bite".</li>
      <li>Causes: jaw–tooth mismatch, <b>thumb sucking</b>, tongue thrust, <b>early baby-tooth loss</b> (space maintainers), unreplaced teeth.</li>
      <li>Interceptive appliances in children; braces/aligners; <b>retainers full time then nights 2–3 years</b>.</li>
      <li><b>Changed bite + step after trauma = jaw fracture</b> — radiograph and refer.</li></ul>`
  });
})();
