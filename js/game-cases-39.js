/* Clinical Quest cases, set 39 (17 Dec 2026): Grade-1 BHU cases, tenth set (band 2, diff 2) —
   painful ear after river bathing, bleeding gums in a diabetic smoker, a thriving toddler with
   loose stools, malaria at 20 weeks, a jaundiced schoolchild.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Otitis externa ===================== */
  add({
    id: "otitis-externa-river", chapter: "otitis-adult", chapterTitle: "Otitis Externa and Otitis Media — Adults",
    title: "It hurts when I touch it", teaser: "A farmer's ear itched after bathing in the river; now it's so painful he can't lie on it, and pulling the ear makes it worse. Drops, not tablets — usually.", specialty: "ENT", hue: 25, level: 2, diff: 2, band: 2,
    badge: "Clean Then Drop", diagnosis: "Acute otitis externa",
    patient: "Man, 38 years", setting: "Grade 1 BHU",
    vitals: { Temp: "37.1 °C", Pulse: "80" }, start: 55, target: 24,
    objectives: [
      { t: "Tell outer from middle ear infection", stages: [3] },
      { t: "Treat with cleaning and topical therapy", stages: [4] },
      { t: "Spot dangerous ear disease", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "tablets-only", t: "Oral antibiotics without cleaning or drops." },
      { id: "miss-malignant", t: "Missing malignant otitis externa." },
      { id: "miss-mastoid", t: "Missing mastoiditis." }
    ],
    intro: "<p>A 38-year-old farmer's right ear <b>itched after bathing in the river</b> a week ago; now it is <b>very painful</b>, worse when he chews or lies on it.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Itch then pain? Water, cotton buds, matchsticks?", a: "<b>Itch first; cleans with a matchstick.</b>", k: "key", why: "Classic otitis externa triggers.", sec: "presentation" },
        { t: "Recent cold, deep throbbing pain?", a: "No cold.", k: "key", why: "Otitis media follows a cold.", sec: "presentation" },
        { t: "Diabetes?", a: "<b>No.</b>", k: "key", why: "Diabetes → malignant otitis externa risk.", sec: "glance" },
        { t: "Discharge", a: "Scanty, white.", k: "ok", why: "Debris.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pull pinna, press tragus", a: "<b>Very painful.</b>", k: "key", why: "Otitis externa sign.", sec: "presentation" },
        { t: "Canal", a: "<b>Swollen, red, with debris.</b>", k: "key", why: "Otitis externa.", sec: "presentation" },
        { t: "Behind the ear", a: "Normal.", k: "key", why: "Exclude mastoiditis.", sec: "presentation" },
        { t: "Facial nerve", a: "Normal.", k: "ok", why: "VII palsy = malignant OE.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Clinical diagnosis", tier: 1, tat: 1, a: "<b>Otoscopy findings sufficient.</b>", k: "key", why: "No tests needed.", sec: "presentation" },
        { t: "Blood glucose", tier: 1, tat: 2, a: "5.6 mmol/L.", k: "ok", why: "Diabetes screen in severe cases.", sec: "glance" }
      ] },
      { type: "choose", tag: "Which?", q: "Itch then pain, worse pulling the pinna, swollen canal.", sec: "presentation",
        teach: "Otitis externa: itch then pain worse on moving pinna or pressing tragus; swollen red canal, debris. AOM: deep earache after a cold, fever, red bulging drum.",
        options: [
          { t: "Acute otitis externa", ok: true, why: "Tragal pain and a swollen canal.", ref: "Bhutan STG ch.14" },
          { t: "Acute otitis media", ok: false, why: "No cold; pain is from the canal." },
          { t: "Wax impaction", ok: false, why: "Canal is inflamed, not just blocked." },
          { t: "Mastoiditis", ok: false, why: "Behind the ear is normal." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Clean the canal (dry mopping or gentle suction); chloramphenicol 1% ointment (STG) or antibiotic–steroid drops for 7 days; wick if swollen shut; analgesia; review 1–2 days. Oral antibiotics only if spreading cellulitis, diabetes or immunosuppression.",
        options: [
          { t: "Clean the canal, chloramphenicol 1% ointment (or drops) for 7 days, analgesia, review in 1–2 days, keep water out", ok: true, why: "Topical treatment reaches the infection; tablets don't.", ref: "Bhutan STG ch.14" },
          { t: "Oral amoxicillin only", ok: false, harm: 15, pit: "tablets-only", why: "Doesn't cover Pseudomonas; needs topical care." },
          { t: "Keep cleaning with a matchstick", ok: false, harm: 15, why: "Scratching the canal caused it." },
          { t: "Steroid tablets", ok: false, harm: 10, why: "Steroid tablets are not indicated." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do water and scratching cause it?", sec: "patho",
        teach: "Wet or scratched skin loses its wax barrier → bacteria (Pseudomonas, S. aureus) and fungi invade → swelling narrows the canal.",
        options: [
          { t: "Wet, scratched skin loses its wax barrier so bacteria invade", ok: true, why: "Explains keeping the ear dry.", ref: "Chapter" },
          { t: "Water carries worms", ok: false, why: "Barrier loss lets bacteria in." },
          { t: "Cold air", ok: false, why: "Barrier loss and infection." },
          { t: "Middle ear spread", ok: false, why: "The infection is in the outer canal." }
        ] },
      { type: "choose", tag: "Diabetic", scene: "<p><b>A 68-year-old diabetic</b> has severe night ear pain for 3 weeks, granulation in the canal floor and a drooping face.</p>", q: "What now?", sec: "glance",
        teach: "Malignant (necrotising) otitis externa: Pseudomonas in diabetics/immunosuppressed; severe night pain, granulation tissue, cranial nerve palsy (VII) → refer urgently.",
        options: [
          { t: "Suspect malignant otitis externa — refer urgently", ok: true, why: "Skull-base infection needs IV antipseudomonal therapy.", ref: "Chapter" },
          { t: "Ear drops and review in a week", ok: false, harm: 25, pit: "miss-malignant", why: "Facial palsy shows bone involvement." },
          { t: "Bell's palsy — steroids", ok: false, harm: 20, pit: "miss-malignant", why: "Ear disease explains the palsy." },
          { t: "Painkillers only", ok: false, harm: 25, pit: "miss-malignant", why: "Life-threatening infection." }
        ] },
      { type: "choose", tag: "Behind", scene: "<p><b>A man</b> with a recent ear infection now has a red, tender swelling behind the ear and the ear pushed forward.</p>", q: "What now?", sec: "presentation",
        teach: "Swelling, redness, protruding ear: mastoiditis — refer now. Facial weakness, vertigo with vomiting, severe headache, neck stiffness, drowsiness → urgent.",
        options: [
          { t: "Mastoiditis — refer now", ok: true, why: "Mastoiditis can spread to the brain.", ref: "Chapter" },
          { t: "Oral amoxicillin at home", ok: false, harm: 25, pit: "miss-mastoid", why: "Needs IV antibiotics and ENT." },
          { t: "Hot compress", ok: false, harm: 20, pit: "miss-mastoid", why: "A hot compress delays treatment." },
          { t: "Lance it at the BHU", ok: false, harm: 20, pit: "miss-mastoid", why: "This needs ENT, not lancing at a BHU." }
        ] }
    ],
    debrief: `<ul><li><b>Otitis externa:</b> itch → pain on pulling the pinna; swollen canal.</li>
      <li><b>Treat:</b> clean, chloramphenicol 1% ointment/drops 7 days, analgesia, review 1–2 days; keep dry.</li>
      <li><b>AOM:</b> after a cold; analgesia; amoxicillin 500 mg TDS if severe or not settling.</li>
      <li><b>Refer urgently:</b> diabetic with severe pain/VII palsy (malignant OE); swelling behind the ear (mastoiditis).</li></ul>`
  });

  /* ===================== 2. Periodontitis ===================== */
  add({
    id: "periodontitis-diabetic", chapter: "gum-disease", chapterTitle: "Gum Disease — Gingivitis and Periodontitis",
    title: "A loose front tooth", teaser: "A diabetic smoker has had bleeding gums for years. Now a lower front tooth is loose. Antibiotics won't fix it — what will?", specialty: "Dental", hue: 0, level: 2, diff: 2, band: 2,
    badge: "Scale, Stop Smoking", diagnosis: "Periodontitis",
    patient: "Man, 48 years", setting: "Grade 1 BHU",
    vitals: { "HbA1c": "9.5%", BP: "132/84" }, start: 60, target: 49,
    objectives: [
      { t: "Tell gingivitis from periodontitis", stages: [3] },
      { t: "Treat the cause and refer", stages: [4] },
      { t: "Recognise necrotising disease", stages: [6] }
    ],
    pitfalls: [
      { id: "abx-routine", t: "Routine antibiotics instead of scaling." },
      { id: "miss-hiv", t: "Missing HIV in necrotising gum disease." }
    ],
    intro: "<p>A 48-year-old smoker with type 2 diabetes (HbA1c 9.5%) has <b>bleeding gums for years</b>, bad breath, and now a <b>loose lower front tooth</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Smoking, doma chewing", a: "<b>20 cigarettes a day; doma.</b>", k: "key", why: "Major risk factors.", sec: "glance" },
        { t: "Diabetes control", a: "<b>Poor.</b>", k: "key", why: "Diabetes worsens periodontitis.", sec: "glance" },
        { t: "Brushing habits", a: "Once a day; no floss.", k: "ok", why: "Plaque control.", sec: "manage" },
        { t: "Fever, severe pain", a: "None.", k: "ok", why: "Necrotising disease.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Gums", a: "<b>Red, receded, bleed on touch; plaque and calculus.</b>", k: "key", why: "Periodontitis.", sec: "presentation" },
        { t: "Teeth", a: "<b>Loose lower incisor.</b>", k: "key", why: "Bone loss.", sec: "presentation" },
        { t: "Swelling of face or neck", a: "None.", k: "ok", why: "Spreading infection.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pocket probing (dental)", tier: 2, tat: 30, a: "<b>6 mm pockets.</b>", k: "key", why: "> 4 mm = periodontitis.", sec: "overview" },
        { t: "Blood glucose", tier: 1, tat: 2, a: "12.4 mmol/L.", k: "ok", why: "Diabetes control.", sec: "glance" }
      ] },
      { type: "choose", tag: "Which?", q: "Bleeding receded gums, 6 mm pockets, loose tooth.", sec: "overview",
        teach: "Gingivitis: red swollen bleeding gums, no bone loss, reversible. Periodontitis: pockets > 4 mm, attachment and bone loss, recession, loose teeth.",
        options: [
          { t: "Periodontitis", ok: true, why: "Deep pockets and loose tooth mean bone loss.", ref: "Merck; chapter" },
          { t: "Simple gingivitis", ok: false, why: "Gingivitis has no bone loss." },
          { t: "Necrotising gingivitis", ok: false, why: "No ulceration, fever or severe pain." },
          { t: "Scurvy", ok: false, why: "Risk factors point to periodontitis." }
        ] },
      { type: "choose", tag: "Treat", q: "Management?", sec: "manage", heal: 15,
        teach: "Control risk factors (stop smoking, control diabetes); scaling and root planing; home care (brush twice, floss); chlorhexidine; re-evaluate at 3 weeks. Amoxicillin 500 mg TDS × 10 days only for persistent deep pockets.",
        options: [
          { t: "Refer for scaling and root planing, stop smoking and doma, tighten diabetes control, brush twice and floss", ok: true, why: "Removing plaque and risks stops progression.", ref: "Merck; Bhutan STG" },
          { t: "Amoxicillin for 10 days only", ok: false, harm: 35, pit: "abx-routine", why: "Antibiotics are only for persistent pockets." },
          { t: "Pull out all teeth", ok: false, harm: 35, why: "Treat first; extraction only if advanced." },
          { t: "Mouthwash only", ok: false, harm: 30, why: "Hard calculus needs scaling." }
        ] },
      { type: "choose", tag: "Why?", q: "How does plaque loosen teeth?", sec: "patho",
        teach: "Plaque and calculus at and below the gum → gingivitis → anaerobes in deep pockets → cytokines and enzymes destroy ligament, cementum and bone.",
        options: [
          { t: "Bacteria in deep pockets trigger inflammation that destroys ligament and bone", ok: true, why: "Explains scaling as the key treatment.", ref: "Chapter" },
          { t: "Sugar dissolves roots", ok: false, why: "Inflammation destroys bone." },
          { t: "Age alone", ok: false, why: "Plaque and risk factors drive it." },
          { t: "Teeth grinding", ok: false, why: "Grinding is not the main mechanism." }
        ] },
      { type: "choose", tag: "Necrotic", scene: "<p><b>A 27-year-old</b> has painful, bleeding, ulcerated 'punched-out' gums with fever and foul breath.</p>", q: "What do you think and do?", sec: "glance",
        teach: "Necrotising gingivitis/periodontitis: painful ulcerated punched-out papillae, bleeding; HIV/immunosuppression; can progress to noma. Treat: debridement, chlorhexidine, metronidazole 250 mg TDS × 14 days; test HIV.",
        options: [
          { t: "Necrotising gum disease: metronidazole, chlorhexidine, dental referral, and test for HIV", ok: true, why: "It signals immunosuppression.", ref: "Merck; chapter" },
          { t: "Ordinary gingivitis — brush more", ok: false, harm: 40, pit: "miss-hiv", why: "Necrotising disease is serious." },
          { t: "Painkillers only", ok: false, harm: 40, pit: "miss-hiv", why: "Needs treatment and HIV test." },
          { t: "Steroid gel", ok: false, harm: 35, why: "Steroids worsen infection." }
        ] }
    ],
    debrief: `<ul><li><b>Gingivitis</b> bleeds but is reversible; <b>periodontitis</b> has pockets &gt; 4 mm, bone loss, loose teeth.</li>
      <li><b>Treat:</b> stop smoking/doma, control diabetes, scaling and root planing, brushing and flossing.</li>
      <li><b>Antibiotics</b> only for persistent deep pockets, abscess or necrotising disease.</li>
      <li><b>Necrotising gums</b> → metronidazole, HIV test.</li></ul>`
  });

  /* ===================== 3. Toddler's diarrhoea ===================== */
  add({
    id: "toddler-diarrhoea-juice", chapter: "toddler-diarrhoea", chapterTitle: "Toddler's diarrhoea and chronic loose stools in young children",
    title: "Carrots in the nappy", teaser: "A 2-year-old has had loose stools with bits of food in them for two months. He's growing well, drinks a lot of packet juice, and his mother is worried. Check the growth chart first.", specialty: "Paediatrics", hue: 90, level: 2, diff: 2, band: 2,
    badge: "The Four Fs", diagnosis: "Toddler's diarrhoea (after Giardia excluded)",
    patient: "Boy, 2 years, 12.5 kg", setting: "Grade 1 BHU",
    vitals: { Weight: "On 50th centile", Temp: "36.8 °C" }, start: 60, target: 139,
    objectives: [
      { t: "Check growth and red flags", stages: [3] },
      { t: "Exclude common local causes", stages: [4] },
      { t: "Give the right diet advice", stages: [5] }
    ],
    pitfalls: [
      { id: "antidiarrhoeal", t: "Antidiarrhoeals or restrictive diets." },
      { id: "miss-organic", t: "Missing organic disease." }
    ],
    intro: "<p>A 2-year-old has had <b>4–6 loose stools a day for 2 months</b>, often with undigested vegetables. He is playful and drinks <b>3–4 packets of fruit juice a day</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Blood, night stools, weight loss?", a: "<b>None.</b>", k: "key", why: "Red flags for organic disease.", sec: "presentation" },
        { t: "Diet: juice, fat, milk", a: "<b>Lots of juice; low-fat diet.</b>", k: "key", why: "Fluids and low fat drive it.", sec: "patho" },
        { t: "Onset after wheat or gastroenteritis?", a: "Started after a tummy bug.", k: "ok", why: "Coeliac or post-infectious.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Plot weight and height", a: "<b>Both on the 50th centile.</b>", k: "key", why: "Thriving is the key sign.", sec: "glance" },
        { t: "Pallor, distension, wasting", a: "None.", k: "key", why: "Organic disease.", sec: "presentation" },
        { t: "Perianal area", a: "Normal.", k: "ok", why: "IBD, worms.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool microscopy for Giardia and worms", tier: 2, tat: 120, a: "<b>Negative × 3.</b>", k: "key", why: "Common in Bhutan; exclude before labelling.", sec: "glance" },
        { t: "Colonoscopy", tier: 3, tat: 4320, a: "Not indicated.", k: "low", why: "Thriving child.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Thriving", q: "Why does his growth matter so much?", sec: "glance",
        teach: "A thriving toddler with loose stools and undigested food likely has toddler's diarrhoea; organic chronic diarrhoea usually causes weight loss. Red flags: blood, weight loss.",
        options: [
          { t: "Normal growth makes serious disease unlikely; poor growth or blood would need work-up", ok: true, why: "Growth separates functional from organic.", ref: "Merck" },
          { t: "Growth doesn't matter", ok: false, harm: 25, pit: "miss-organic", why: "Poor growth signals disease." },
          { t: "Weight gain means overfeeding", ok: false, why: "Normal growth reassures, not alarms." },
          { t: "Only stools matter", ok: false, harm: 20, why: "Growth is the key sign here." }
        ] },
      { type: "choose", tag: "Exclude", q: "Before labelling it toddler's diarrhoea in Bhutan, what do you check?", sec: "invest",
        teach: "In Bhutan, Giardia and worms are common — stool microscopy first. Treat specific causes (metronidazole for Giardia, albendazole for worms).",
        options: [
          { t: "Stool microscopy for Giardia and worms (done: negative)", ok: true, why: "Common treatable causes here.", ref: "Chapter Bhutan note" },
          { t: "Nothing", ok: false, harm: 20, pit: "miss-organic", why: "Giardia and worms are common." },
          { t: "Blind metronidazole", ok: false, harm: 20, why: "Test the stool first, then treat." },
          { t: "Endoscopy", ok: false, harm: 20, why: "Not needed in a thriving child." }
        ] },
      { type: "choose", tag: "Diet", q: "Advice?", sec: "manage", heal: 15,
        teach: "Four Fs: normal fat, more fibre, limit fluids (especially fruit juice/sweet drinks); avoid restrictive diets and antidiarrhoeals; reassure — outgrown by school age.",
        options: [
          { t: "Cut juice and sweet drinks, normal fat, more fibre; reassure it is harmless and outgrown", ok: true, why: "Slows transit and reduces fermentation.", ref: "Merck" },
          { t: "Loperamide", ok: false, harm: 35, pit: "antidiarrhoeal", why: "Antidiarrhoeals are dangerous in toddlers." },
          { t: "Low-fat, rice-only diet", ok: false, harm: 25, pit: "antidiarrhoeal", why: "Restrictive diets harm growth." },
          { t: "More juice for hydration", ok: false, harm: 25, why: "Excess juice is the cause." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does juice cause loose stools?", sec: "patho",
        teach: "Low fat (slows gastric emptying) + high fructose/sorbitol juice → rapid small bowel transit, colonic fermentation → loose stools with undigested food.",
        options: [
          { t: "Sugars in juice ferment in the colon and speed transit, especially on a low-fat diet", ok: true, why: "This explains the diet fix.", ref: "Chapter" },
          { t: "Juice contains germs", ok: false, why: "Sugar and transit are the issue." },
          { t: "It's an allergy", ok: false, why: "This is not an allergic reaction." },
          { t: "Juice is healthy, so not the cause", ok: false, why: "Excess juice is what causes it." }
        ] }
    ],
    debrief: `<ul><li><b>Toddler's diarrhoea:</b> thriving child, loose stools with undigested food, high juice, low fat.</li>
      <li><b>In Bhutan</b> exclude Giardia and worms first.</li>
      <li><b>Four Fs:</b> fat, fibre, limit fluids (juice); no antidiarrhoeals or restrictive diets.</li>
      <li><b>Red flags:</b> blood, weight loss, night stools → investigate.</li></ul>`
  });

  /* ===================== 4. Malaria in pregnancy ===================== */
  add({
    id: "malaria-pregnant-sarpang", chapter: "malaria-pregnancy", chapterTitle: "Malaria in pregnancy",
    title: "Fever at twenty weeks", teaser: "A pregnant woman back from work across the border has fever and rigors. In pregnancy, malaria hits harder — and not every malaria drug is safe.", specialty: "Obstetrics", hue: 150, level: 2, diff: 2, band: 2,
    badge: "Test Every Fever", diagnosis: "Uncomplicated falciparum malaria in pregnancy",
    patient: "Woman, 24 years, 20 weeks pregnant", setting: "Grade 1 BHU, Sarpang",
    vitals: { Temp: "39.2 °C", Pulse: "112", BP: "106/68", RR: "20" }, start: 50, target: 38,
    objectives: [
      { t: "Test fever in pregnancy for malaria", stages: [3] },
      { t: "Treat safely in pregnancy", stages: [4, 5] },
      { t: "Recognise severe malaria and vivax rules", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "primaquine-preg", t: "Primaquine in pregnancy." },
      { id: "miss-severe", t: "Missing severe malaria." },
      { id: "no-test", t: "Treating fever without testing." }
    ],
    intro: "<p>A 24-year-old at <b>20 weeks</b> returned from work in India a week ago. She has <b>fever, rigors, headache and vomiting</b> for 2 days.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Travel", a: "<b>Worked in an Indian border district.</b>", k: "key", why: "Most Bhutan cases are imported or southern.", sec: "glance" },
        { t: "Confusion, fits, breathlessness, dark urine?", a: "None.", k: "key", why: "Severe malaria signs.", sec: "presentation" },
        { t: "Bed net use", a: "No.", k: "ok", why: "Prevention.", sec: "manage" },
        { t: "Loin pain, urinary symptoms", a: "None.", k: "ok", why: "Pyelonephritis mimic.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Consciousness, jaundice, breathing", a: "<b>Alert, no jaundice, normal breathing.</b>", k: "key", why: "Uncomplicated.", sec: "presentation" },
        { t: "Pallor", a: "Mild.", k: "ok", why: "Anaemia.", sec: "manage" },
        { t: "Fetal heart", a: "152.", k: "ok", why: "Fetal wellbeing.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Malaria RDT and smear", tier: 1, tat: 20, a: "<b>P. falciparum positive; low parasitaemia.</b>", k: "key", why: "Confirms species.", sec: "invest" },
        { t: "Blood glucose", tier: 1, tat: 2, a: "<b>4.2 mmol/L.</b>", k: "key", why: "Hypoglycaemia risk in pregnancy.", sec: "glance" },
        { t: "Hb", tier: 1, tat: 10, a: "9.8 g/dL.", k: "ok", why: "Anaemia.", sec: "manage" }
      ] },
      { type: "choose", tag: "Test", q: "Why test every fever in pregnancy from a malaria area?", sec: "patho",
        teach: "Reduced immunity in pregnancy; falciparum sequesters in the placenta → severe malaria, anaemia, hypoglycaemia; miscarriage, preterm, low birth weight, stillbirth.",
        options: [
          { t: "Pregnancy lowers immunity and the parasite hides in the placenta — risks to mother and baby", ok: true, why: "Early testing and treatment protect both.", ref: "WHO; chapter" },
          { t: "Fever in pregnancy is always UTI", ok: false, harm: 15, pit: "no-test", why: "Malaria must be tested for." },
          { t: "Treat without testing", ok: false, harm: 10, pit: "no-test", why: "Confirm the species first." },
          { t: "Malaria is milder in pregnancy", ok: false, harm: 15, why: "Malaria is more severe in pregnancy." }
        ] },
      { type: "choose", tag: "Treat", q: "Uncomplicated falciparum at 20 weeks. Treatment?", sec: "manage", heal: 15,
        teach: "Falciparum: artemether–lumefantrine 3 days in all trimesters (WHO 2022; Bhutan 2024); drugs from the programme; notify VDCP; treat anaemia; ITN. No primaquine in pregnancy.",
        options: [
          { t: "Artemether–lumefantrine 3-day course with food, paracetamol, notify VDCP; no primaquine", ok: true, why: "AL is safe in all trimesters.", ref: "WHO 2022; Bhutan 2024" },
          { t: "Add primaquine", ok: false, harm: 25, pit: "primaquine-preg", why: "Primaquine is contraindicated in pregnancy." },
          { t: "Chloroquine for falciparum", ok: false, harm: 20, why: "Chloroquine is for vivax." },
          { t: "Antibiotics only", ok: false, harm: 25, why: "Antibiotics don't treat malaria." }
        ] },
      { type: "choose", tag: "Watch", q: "What do you monitor?", sec: "glance",
        teach: "Severe signs: confusion, convulsions, jaundice, respiratory distress; hypoglycaemia; anaemia; fetal wellbeing.",
        options: [
          { t: "Glucose, consciousness, breathing, Hb and fetal heart; refer if any severe sign", ok: true, why: "Pregnant women deteriorate fast.", ref: "Chapter" },
          { t: "Nothing — home", ok: false, harm: 15, pit: "miss-severe", why: "Monitor for deterioration." },
          { t: "Only temperature", ok: false, harm: 10, why: "Glucose and consciousness matter." },
          { t: "Weekly review", ok: false, harm: 10, why: "A week is too late if she worsens." }
        ] },
      { type: "choose", tag: "Severe", scene: "<p><b>Next day</b>: she is confused; glucose 2.6 mmol/L.</p>", vitals: { Temp: "39.8 °C" }, q: "What now?", sec: "manage",
        teach: "Severe malaria: IV artesunate 2.4 mg/kg at 0, 12, 24 h then daily (all trimesters); correct hypoglycaemia; refer.",
        options: [
          { t: "Treat hypoglycaemia (IV dextrose), IV artesunate 2.4 mg/kg, urgent referral", ok: true, why: "Severe malaria; artesunate is safe in pregnancy.", ref: "WHO" },
          { t: "Continue oral AL", ok: false, harm: 25, pit: "miss-severe", why: "Severe malaria needs IV artesunate." },
          { t: "Artesunate 24 mg/kg", ok: false, harm: 30, why: "A tenfold error — 2.4 mg/kg." },
          { t: "Wait and see", ok: false, harm: 30, pit: "miss-severe", why: "Mother and baby are both at risk." }
        ] },
      { type: "choose", tag: "Vivax", scene: "<p><b>Another pregnant woman</b> has P. vivax.</p>", q: "Treatment?", sec: "manage",
        teach: "Vivax in pregnancy: chloroquine, then weekly chloroquine until the baby is 6 months; no primaquine in pregnancy — give after (Bhutan protocol D).",
        options: [
          { t: "Chloroquine, then weekly chloroquine until the baby is 6 months; primaquine only after that", ok: true, why: "Prevents relapse without primaquine in pregnancy.", ref: "Bhutan protocol D" },
          { t: "Chloroquine plus primaquine now", ok: false, harm: 25, pit: "primaquine-preg", why: "No primaquine in pregnancy." },
          { t: "No treatment", ok: false, harm: 20, why: "Vivax harms pregnancy too." },
          { t: "Primaquine only", ok: false, harm: 25, pit: "primaquine-preg", why: "Contraindicated in pregnancy." }
        ] }
    ],
    debrief: `<ul><li><b>Test every fever</b> in pregnancy from malaria areas.</li>
      <li><b>Falciparum:</b> artemether–lumefantrine 3 days in all trimesters; notify VDCP.</li>
      <li><b>Severe:</b> IV artesunate 2.4 mg/kg; watch glucose.</li>
      <li><b>Vivax:</b> chloroquine then weekly until baby 6 months; <b>no primaquine</b> in pregnancy.</li></ul>`
  });

  /* ===================== 5. Hepatitis A in a child ===================== */
  add({
    id: "hepatitis-a-school", chapter: "hepatitis-child", chapterTitle: "Viral Hepatitis — Children & Neonates",
    title: "Yellow eyes at school", teaser: "A 9-year-old has yellow eyes after a week of fever and vomiting; three classmates have the same. Most recover — know which one won't.", specialty: "Paediatrics", hue: 55, level: 2, diff: 2, band: 2,
    badge: "Check the INR Child", diagnosis: "Acute hepatitis A",
    patient: "Girl, 9 years, 26 kg", setting: "Grade 1 BHU",
    vitals: { Temp: "37.6 °C", Pulse: "96", "Glucose": "5.1 mmol/L" }, start: 55, target: 24,
    objectives: [
      { t: "Recognise acute viral hepatitis", stages: [3] },
      { t: "Supportive care and safe analgesia", stages: [4] },
      { t: "Prevent spread and spot danger", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "nsaid-herbal", t: "NSAIDs or herbal remedies." },
      { id: "miss-failure", t: "Missing liver failure." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 9-year-old (26 kg) had <b>fever, vomiting and tummy pain for a week</b>; now her <b>eyes are yellow and urine dark</b>. Three classmates are sick too.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Others ill, water source", a: "<b>Three classmates jaundiced; school water tank.</b>", k: "key", why: "Hepatitis A/E outbreak.", sec: "overview" },
        { t: "Drowsiness, bleeding, confusion?", a: "<b>None.</b>", k: "key", why: "Liver failure signs.", sec: "presentation" },
        { t: "Medicines, herbal remedies", a: "Grandmother wants a herbal remedy.", k: "key", why: "Hepatotoxic remedies.", sec: "manage" },
        { t: "Stools", a: "Pale.", k: "ok", why: "Cholestasis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Jaundice, liver", a: "<b>Yellow eyes; tender liver.</b>", k: "key", why: "Acute hepatitis.", sec: "presentation" },
        { t: "Alertness, bruising", a: "<b>Alert; no bruising.</b>", k: "key", why: "Encephalopathy, coagulopathy.", sec: "presentation" },
        { t: "Hydration", a: "Mild dehydration.", k: "ok", why: "Fluids.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests (refer sample).", items: [
        { t: "INR and LFT", tier: 2, tat: 240, a: "<b>INR 1.1; ALT 1,450.</b>", k: "key", why: "INR is the key test.", sec: "presentation" },
        { t: "Anti-HAV IgM, HBsAg", tier: 2, tat: 1440, a: "Anti-HAV IgM positive.", k: "ok", why: "STG tests.", sec: "invest" },
        { t: "Glucose", tier: 1, tat: 2, a: "5.1 mmol/L.", k: "key", why: "Hypoglycaemia in failure.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fever, vomiting then jaundice, school outbreak, ALT high, INR normal.", sec: "presentation",
        teach: "Hepatitis A: commonest acute hepatitis; older children have anorexia, dark urine, pale stools, yellow eyes, tender liver; recovery 2–6 weeks; outbreaks in schools.",
        options: [
          { t: "Acute hepatitis A, no liver failure", ok: true, why: "Outbreak, jaundice, normal INR.", ref: "Bhutan STG §12.4.10" },
          { t: "Malaria", ok: false, why: "Outbreak with hepatitis picture." },
          { t: "Biliary atresia", ok: false, why: "Biliary atresia is in young infants." },
          { t: "Liver failure", ok: false, why: "INR is normal and she's alert." }
        ] },
      { type: "choose", tag: "Care", q: "Care at home?", sec: "manage", heal: 15,
        teach: "Home if alert, drinking and INR normal: fluids, normal diet, rest; paracetamol 10–15 mg/kg up to 4 times a day for a few days only (26 kg → 260–390 mg); no NSAIDs, herbal or traditional remedies; review LFT/INR in a few days.",
        options: [
          { t: "Fluids, normal diet, paracetamol about 260–390 mg up to 4 times a day for a few days, no herbal remedies or NSAIDs, review in a few days", ok: true, why: "Supportive care is all she needs.", ref: "Chapter; STG" },
          { t: "Paracetamol 2,600 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 10–15 mg/kg." },
          { t: "Grandmother's herbal remedy", ok: false, harm: 20, pit: "nsaid-herbal", why: "Herbal remedies can harm the liver." },
          { t: "Ibuprofen", ok: false, harm: 15, pit: "nsaid-herbal", why: "Avoid NSAIDs in hepatitis." }
        ] },
      { type: "choose", tag: "Spread", q: "School and family advice?", sec: "manage",
        teach: "Exclude from school until 7 days after jaundice (STG: from 2 weeks before to 7 days after); handwashing after toilet; safe water; report outbreak.",
        options: [
          { t: "Off school until 7 days after jaundice; handwashing; safe water; report the outbreak", ok: true, why: "Stops faecal–oral spread.", ref: "Bhutan STG §12.4.10" },
          { t: "Back to school tomorrow", ok: false, harm: 15, why: "She's still infectious to others." },
          { t: "Antibiotics for classmates", ok: false, harm: 10, why: "It's viral; hygiene prevents spread." },
          { t: "Nothing", ok: false, harm: 15, why: "A school outbreak needs action." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does hepatitis B at birth become chronic but hepatitis A doesn't?", sec: "patho",
        teach: "Newborn immune tolerance: ~90% of infected newborns become chronic; adults < 5%. Hepatitis A is acute only. Birth dose within 24 h + HBIG for HBsAg-positive mothers.",
        options: [
          { t: "A newborn's immune system tolerates hepatitis B, so it persists; hepatitis A never becomes chronic", ok: true, why: "Explains the birth-dose vaccine.", ref: "WHO; chapter" },
          { t: "Hepatitis A is worse", ok: false, why: "Hepatitis A is acute only." },
          { t: "Both become chronic", ok: false, why: "Only hepatitis B (and C) become chronic." },
          { t: "Age doesn't matter", ok: false, why: "Age at infection decides." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p><b>A classmate</b>: drowsy, irritable, vomiting; glucose 2.9 mmol/L, bruises.</p>", q: "What now?", sec: "presentation",
        teach: "Acute liver failure: drowsiness, irritability, bleeding, vomiting, hypoglycaemia; INR ≥ 1.5 with encephalopathy or ≥ 2 without. Urgent transfer; glucose hourly (10% dextrose); vitamin K 0.3 mg/kg IV (max 10 mg); avoid sedatives.",
        options: [
          { t: "Suspected liver failure: 10% dextrose, vitamin K, no sedatives, urgent transfer to a PICU", ok: true, why: "Hypoglycaemia and bleeding can kill.", ref: "Chapter" },
          { t: "Diazepam for irritability", ok: false, harm: 25, pit: "miss-failure", why: "Avoid sedatives in liver failure." },
          { t: "Home with fluids", ok: false, harm: 30, pit: "miss-failure", why: "Liver failure needs PICU." },
          { t: "Recheck in 3 days", ok: false, harm: 30, pit: "miss-failure", why: "Deterioration in liver failure is rapid." }
        ] }
    ],
    debrief: `<ul><li><b>Hepatitis A:</b> fever, vomiting then jaundice; outbreaks; recovers in 2–6 weeks.</li>
      <li><b>Care:</b> fluids, diet, paracetamol 10–15 mg/kg ≤ 4×/day briefly; no NSAIDs or herbal remedies.</li>
      <li><b>Exclude from school</b> until 7 days after jaundice; handwashing.</li>
      <li><b>Liver failure:</b> drowsy, bleeding, low glucose, INR ≥ 1.5–2 → dextrose, vitamin K, PICU.</li>
      <li><b>Hepatitis B:</b> birth dose within 24 h (+ HBIG if mother HBsAg+).</li></ul>`
  });
})();
