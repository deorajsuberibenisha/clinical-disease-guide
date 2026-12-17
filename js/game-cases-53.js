/* Clinical Quest cases, set 53 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   perianal abscess, Ludwig angina, hand infections and fight bite, shoulder dislocation, jaw dislocation.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Perianal abscess ===================== */
  add({
    id: "perianal-tashi-diabetic", chapter: "perianal-abscess", chapterTitle: "Perianal Abscess & Fistula-in-Ano",
    title: "He can't sit down", teaser: "Tashi, a diabetic shopkeeper, has had throbbing pain beside the anus for three days and stands through the consultation. There's a hot swelling. Antibiotics alone won't fix pus.", specialty: "Surgery", hue: 20, level: 3, diff: 3, band: 3,
    badge: "Where There's Pus, Let It Out", diagnosis: "Perianal abscess in a person with diabetes",
    patient: "Man, 42 years, type 2 diabetes", setting: "District hospital, Phuentsholing",
    vitals: { Temp: "38.4 °C", Pulse: "102", BP: "128/80", Glucose: "16 mmol/L" }, start: 50, target: 145,
    objectives: [
      { t: "Diagnose the abscess and exclude Fournier gangrene", stages: [3] },
      { t: "Drain promptly; antibiotics only when indicated", stages: [4] },
      { t: "Plan for fistula and underlying causes", stages: [6] }
    ],
    pitfalls: [
      { id: "abx-only", t: "Antibiotics instead of drainage." },
      { id: "wait-point", t: "Waiting for it to point." },
      { id: "miss-fournier", t: "Missing Fournier gangrene." }
    ],
    intro: "<p>Tashi, 42, has <b>diabetes</b> and <b>three days of throbbing pain beside the anus</b>. He cannot sit. Temperature 38.4 °C.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain pattern", a: "<b>Constant, throbbing, worse sitting and opening bowels.</b>", k: "key", why: "Typical of an abscess.", sec: "presentation" },
        { t: "Diabetes control, steroids, HIV", a: "<b>Poor sugar control; no steroids.</b>", k: "key", why: "Diabetes changes antibiotic need.", sec: "presentation" },
        { t: "Previous abscesses, diarrhoea, weight loss, cough", a: "None.", k: "key", why: "Crohn's, TB clues.", sec: "presentation" },
        { t: "Passing urine", a: "Normal.", k: "ok", why: "Retention can occur.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Perianal inspection", a: "<b>4 cm tender, fluctuant, red swelling at 5 o'clock.</b>", k: "key", why: "Perianal abscess.", sec: "presentation" },
        { t: "Skin colour, crepitus", a: "<b>No black skin, no crepitus.</b>", k: "key", why: "Excludes Fournier gangrene.", sec: "glance" },
        { t: "Rectal exam", a: "Too tender; no internal bulge felt.", k: "ok", why: "Deeper abscess clue.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Blood glucose", tier: 1, tat: 5, a: "<b>16 mmol/L.</b>", k: "key", why: "Diabetes → antibiotics and glucose control.", sec: "manage" },
        { t: "HIV test", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "Immunosuppression.", sec: "presentation" },
        { t: "CT pelvis", tier: 3, tat: 240, a: "Not needed for an obvious perianal abscess.", k: "low", why: "Clinical diagnosis; don't delay drainage.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fluctuant red perianal swelling, fever, no black skin or crepitus.", sec: "glance",
        teach: "Severe constant perianal pain with a hot tender swelling is an anorectal abscess, usually from a blocked anal gland. Spreading black or crackling skin, severe pain and shock = Fournier gangrene — emergency surgery.",
        options: [
          { t: "Perianal abscess — no signs of Fournier gangrene", ok: true, why: "Fluctuant swelling without necrosis or crepitus.", ref: "Merck; ASCRS" },
          { t: "Thrombosed haemorrhoid", ok: false, harm: 15, why: "Fever and a fluctuant swelling point to pus." },
          { t: "Fournier gangrene", ok: false, why: "No black skin, crepitus or shock." },
          { t: "Anal fissure", ok: false, harm: 10, why: "Fissure gives pain on defecation, not a fluctuant mass." }
        ] },
      { type: "choose", tag: "Treat", q: "What now?", sec: "manage", heal: 20,
        teach: "Incision and drainage promptly — do not wait for it to point (ASCRS strong): cruciate or elliptical incision close to the anal verge, break loculations. Antibiotics only with cellulitis, sepsis, diabetes or immunosuppression: ciprofloxacin 500 mg BD + metronidazole 400–500 mg 8-hourly (or coamoxiclav) for 5–7 days. Control glucose.",
        options: [
          { t: "Incision and drainage today near the anal verge; ciprofloxacin + metronidazole 5–7 days (diabetes, cellulitis); glucose control", ok: true, why: "Drainage cures; antibiotics are added because he is diabetic with cellulitis.", ref: "ASCRS; Merck" },
          { t: "Antibiotics and review in a week", ok: false, harm: 25, pit: "abx-only", why: "Pus needs drainage; antibiotics alone fail." },
          { t: "Hot packs until it points", ok: false, harm: 25, pit: "wait-point", why: "Do not wait for it to point." },
          { t: "Ciprofloxacin 5 g twice daily", ok: false, harm: 30, why: "A tenfold error — 500 mg BD." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does this abscess sometimes leave a fistula?", sec: "patho",
        teach: "The infection starts in an anal gland at the dentate line; pus tracks out to the skin. After drainage the track between the gland and skin can persist as a fistula-in-ano. An incision close to the anal verge keeps any later fistula short.",
        options: [
          { t: "Pus tracks from an anal gland to the skin; the track can stay open as a fistula", ok: true, why: "Explains incising close to the anal verge.", ref: "Merck; ASCRS" },
          { t: "Drainage causes the fistula", ok: false, why: "The track exists from the gland infection." },
          { t: "Antibiotics cause fistulas", ok: false, why: "The cause is the gland track." },
          { t: "Fistulas never follow abscesses", ok: false, harm: 10, why: "Some go on to form a fistula." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Six weeks later: recurrent discharge from a small opening near the anus.", sec: "manage",
        teach: "Simple low fistula with normal continence → lay-open fistulotomy (specialist). Complex (high, anterior in women, recurrent, Crohn's, poor continence) → draining seton, flap or LIFT. Recurrent or unusual → send tissue for histology and TB testing.",
        options: [
          { t: "Refer to the surgeon for fistula assessment; histology and TB testing if recurrent or unusual", ok: true, why: "Fistula surgery depends on sphincter involvement.", ref: "ASCRS; chapter" },
          { t: "Repeated courses of antibiotics", ok: false, harm: 15, why: "Antibiotics do not close a fistula." },
          { t: "Lay open any fistula at the bedside", ok: false, harm: 25, why: "Complex tracks risk incontinence — specialist only." },
          { t: "Ignore it", ok: false, harm: 15, why: "Recurrent discharge needs assessment." }
        ] }
    ],
    debrief: `<ul><li><b>Perianal abscess:</b> drain promptly — don't wait for it to point.</li>
      <li><b>Antibiotics only</b> with cellulitis, sepsis, diabetes or immunosuppression (cipro + metronidazole 5–7 days).</li>
      <li><b>Black skin, crepitus, shock</b> → Fournier gangrene: emergency debridement.</li>
      <li><b>Fistula</b> → specialist; think Crohn's, TB, HIV, diabetes.</li></ul>`
  });

  /* ===================== 2. Ludwig angina ===================== */
  add({
    id: "ludwig-molar-mongar", chapter: "deep-neck-infection", chapterTitle: "Deep Neck Infection — Ludwig Angina, Retropharyngeal and Parapharyngeal Abscess",
    title: "Hard swelling under the chin", teaser: "A man with a rotten lower molar now has a board-hard swelling under his chin, is drooling and sits leaning forward. The CT scanner is down the corridor — and so is the danger.", specialty: "Emergency", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Airway Before Scanner", diagnosis: "Ludwig angina from a lower molar",
    patient: "Man, 35 years", setting: "District hospital emergency, Mongar",
    vitals: { Temp: "39 °C", Pulse: "118", RR: "24", SpO2: "95%" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise Ludwig angina and airway danger", stages: [3] },
      { t: "Secure the airway safely and start IV antibiotics", stages: [4] },
      { t: "Drain and remove the source; refer", stages: [6] }
    ],
    pitfalls: [
      { id: "lie-flat", t: "Lying the patient flat or sending him to CT." },
      { id: "sedate", t: "Sedation or blind intubation." },
      { id: "oral-abx", t: "Oral antibiotics and home." }
    ],
    intro: "<p>A 35-year-old has had <b>tooth pain for 3 days</b> from a decayed lower molar. Now there is a <b>hard swelling under the chin on both sides</b>, drooling and a muffled voice. He <b>sits forward</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Dental source", a: "<b>Decayed lower molar.</b>", k: "key", why: "Lower molars are the usual source.", sec: "presentation" },
        { t: "Swallowing saliva, breathing", a: "<b>Can't swallow saliva; noisy breathing lying down.</b>", k: "key", why: "Danger signs.", sec: "presentation" },
        { t: "Chest pain", a: "None.", k: "key", why: "Mediastinitis.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine (gently, sitting up).", items: [
        { t: "Floor of mouth", a: "<b>Board-like submental and sublingual swelling; tongue raised.</b>", k: "key", why: "Ludwig angina.", sec: "presentation" },
        { t: "Trismus, stridor", a: "<b>Trismus; soft inspiratory stridor.</b>", k: "key", why: "Airway is threatened.", sec: "presentation" },
        { t: "Neck", a: "Tender, no fluctuance felt.", k: "ok", why: "Spread.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Contrast CT neck", tier: 3, tat: 120, a: "<b>Not until the airway is safe.</b>", k: "low", why: "Lying flat in a scanner can kill.", sec: "glance" },
        { t: "Blood glucose, FBC", tier: 2, tat: 60, a: "<b>Glucose 7.2; WBC 21,000.</b>", k: "key", why: "Diabetes, sepsis.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Bilateral board-hard floor-of-mouth swelling, drooling, trismus, stridor.", sec: "glance",
        teach: "Deep neck infections spread along fascial spaces from teeth, tonsils and pharynx; Ludwig angina (floor of mouth) can block the airway within hours. Danger: stridor, cannot swallow saliva, chest pain, bleeding.",
        options: [
          { t: "Ludwig angina with a threatened airway", ok: true, why: "Floor-of-mouth swelling plus stridor and drooling.", ref: "Merck; chapter" },
          { t: "Dental abscess — oral antibiotics, home", ok: false, harm: 30, pit: "oral-abx", why: "The airway is threatened." },
          { t: "Mumps", ok: false, harm: 15, why: "Board-like floor of mouth and a dental source." },
          { t: "Angioedema — adrenaline only", ok: false, harm: 10, why: "Fever and a dental source mean infection." }
        ] },
      { type: "choose", tag: "Airway", q: "First actions?", sec: "manage", heal: 15,
        teach: "Sit up; oxygen; call senior anaesthesia + ENT/maxillofacial. Preferred airway: awake fibreoptic nasotracheal intubation in theatre; tracheostomy if needed. Avoid sedation and blind attempts. IV antibiotics covering oral streptococci, staphylococci and anaerobes: ceftriaxone + metronidazole, or high-dose benzylpenicillin + metronidazole (clindamycin not on NEML). No CT until the airway is safe.",
        options: [
          { t: "Keep upright, oxygen, call anaesthesia and ENT, IV ceftriaxone + metronidazole, plan awake airway in theatre", ok: true, why: "Airway first; cover oral aerobes and anaerobes.", ref: "Merck; chapter" },
          { t: "Send him flat to CT first", ok: false, harm: 30, pit: "lie-flat", why: "No CT until the airway is safe." },
          { t: "Sedate with midazolam to calm him", ok: false, harm: 30, pit: "sedate", why: "Sedation can lose a threatened airway." },
          { t: "Rapid blind intubation in the ED", ok: false, harm: 25, pit: "sedate", why: "Avoid blind attempts; awake fibreoptic or tracheostomy." }
        ] },
      { type: "choose", tag: "Why?", q: "Why can a tooth infection close the airway?", sec: "patho",
        teach: "Infection spreads from dental roots into the connected fascial spaces of the floor of the mouth and neck; swelling pushes the tongue up and back. Spread can reach the mediastinum or carotid.",
        options: [
          { t: "Infection spreads through neck spaces and pushes the tongue back", ok: true, why: "Explains airway-first care.", ref: "Chapter" },
          { t: "The tooth itself blocks the throat", ok: false, why: "The spreading infection does." },
          { t: "Allergy to bacteria", ok: false, why: "It is a fascial-space infection." },
          { t: "Only if the patient is diabetic", ok: false, why: "Anyone with a dental source can be affected." }
        ] },
      { type: "choose", tag: "Source", q: "Airway secured in theatre. Then?", sec: "manage",
        teach: "Ludwig: incision and drainage with deep drains; extract the causative tooth. Several days IV after drainage, then oral to complete 10–14 days, guided by culture. Bhutan STG: deep neck infection needs surgery — refer if not available.",
        options: [
          { t: "Drain with deep drains, extract the molar, IV then oral to 10–14 days guided by culture", ok: true, why: "Removes pus and the source.", ref: "Merck; Bhutan STG" },
          { t: "Antibiotics only; keep the tooth", ok: false, harm: 20, why: "The source and pus must be removed." },
          { t: "Extubate immediately after drainage", ok: false, harm: 20, why: "Swelling persists; keep the airway secured." },
          { t: "Three days of antibiotics in total", ok: false, harm: 15, why: "Usually 10–14 days total." }
        ] }
    ],
    debrief: `<ul><li><b>Ludwig angina:</b> board-hard floor of mouth, drooling, trismus, stridor.</li>
      <li><b>Airway first:</b> upright, oxygen, anaesthesia + ENT, awake fibreoptic or tracheostomy; no sedation, no blind attempts, no CT until safe.</li>
      <li><b>IV ceftriaxone/penicillin + metronidazole</b> (clindamycin not on NEML).</li>
      <li><b>Drain and extract</b> the tooth; 10–14 days total.</li></ul>`
  });

  /* ===================== 3. Hand: tenosynovitis and fight bite ===================== */
  add({
    id: "hand-sheath-fightbite", chapter: "hand-injuries", chapterTitle: "Hand injuries and hand infections",
    title: "The sausage finger", teaser: "A farmer pricked his finger on a thorn three days ago. Now it is bent, swollen like a sausage and agony to straighten. Behind him waits a young man with a 'small cut' over a knuckle.", specialty: "Surgery", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Small Wound, Big Hand", diagnosis: "Flexor tenosynovitis; fight bite",
    patient: "Man, 48 years, farmer", setting: "District hospital emergency, Tsirang",
    vitals: { Temp: "37.9 °C", Pulse: "96", BP: "130/82" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise flexor tenosynovitis by Kanavel signs", stages: [3] },
      { t: "Splint, elevate, IV antibiotic and same-day drainage", stages: [4] },
      { t: "Handle a fight bite correctly", stages: [6] }
    ],
    pitfalls: [
      { id: "oral-home", t: "Oral antibiotics and home for tenosynovitis." },
      { id: "suture-bite", t: "Suturing a fight bite." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 48-year-old farmer pricked his <b>right index finger</b> on a thorn 3 days ago. The finger is now <b>swollen, held bent</b> and very painful.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Injury and time", a: "<b>Thorn puncture over the palm side of the finger, 3 days ago.</b>", k: "key", why: "Puncture over the tendon sheath.", sec: "patho" },
        { t: "Dominance, job, tetanus", a: "<b>Right-handed farmer; tetanus unknown.</b>", k: "key", why: "Function and tetanus.", sec: "presentation" },
        { t: "Diabetes", a: "No.", k: "ok", why: "Risk factor.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Kanavel signs", a: "<b>Held bent, fusiform swelling, tender along the sheath, severe pain on passive extension.</b>", k: "key", why: "All four signs.", sec: "glance" },
        { t: "Circulation and sensation", a: "Normal.", k: "ok", why: "Baseline.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Hand X-ray", tier: 2, tat: 30, a: "<b>No retained thorn or bone change.</b>", k: "key", why: "Retained thorn, osteomyelitis.", sec: "manage" },
        { t: "WBC", tier: 2, tat: 60, a: "13,000.", k: "low", why: "Does not change management.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Bent sausage finger, sheath tenderness, pain on extension.", sec: "glance",
        teach: "A finger held bent, swollen like a sausage, tender along the flexor sheath and very painful to straighten (Kanavel signs) is flexor tenosynovitis — a surgical emergency. Pus in the closed sheath causes tendon necrosis and spread to the palm.",
        options: [
          { t: "Flexor tenosynovitis — surgical emergency", ok: true, why: "All four Kanavel signs are present.", ref: "Merck" },
          { t: "Cellulitis — oral antibiotics", ok: false, harm: 25, pit: "oral-home", why: "Sheath infection needs drainage." },
          { t: "Sprain", ok: false, harm: 20, why: "Fever and sheath signs point to infection." },
          { t: "Felon", ok: false, harm: 5, why: "A felon is a tense pulp, not the whole sheath." }
        ] },
      { type: "choose", tag: "Treat", q: "Now?", sec: "manage", heal: 15,
        teach: "Flexor tenosynovitis: elevate, splint, IV cefazolin or cloxacillin (MRSA risk: cotrimoxazole, doxycycline or clindamycin), same-day surgical drainage and irrigation; tetanus prophylaxis.",
        options: [
          { t: "Elevate, splint, IV cloxacillin or cefazolin, same-day drainage and irrigation, tetanus cover", ok: true, why: "Fast drainage saves the tendon.", ref: "Merck" },
          { t: "Oral antibiotics and review in a week", ok: false, harm: 30, pit: "oral-home", why: "Delay risks tendon necrosis." },
          { t: "Steroid injection for swelling", ok: false, harm: 25, why: "Wrong treatment for infection." },
          { t: "Small stab incision in the ED without antibiotics", ok: false, harm: 15, why: "Needs IV antibiotics and formal irrigation." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is a small puncture over the sheath so dangerous?", sec: "patho",
        teach: "The flexor sheath is a closed space; pus under pressure kills the tendon and spreads to the palm.",
        options: [
          { t: "Pus under pressure in a closed sheath destroys the tendon and spreads", ok: true, why: "Explains urgent drainage.", ref: "Merck" },
          { t: "Thorns are poisonous", ok: false, why: "Infection in a closed space is the problem." },
          { t: "It isn't dangerous", ok: false, harm: 10, why: "Tendon necrosis follows delay." },
          { t: "The bone is infected first", ok: false, why: "The sheath is infected first." }
        ] },
      { type: "choose", tag: "Next patient", scene: "<p><b>A 22-year-old</b> has a 5 mm wound over the 3rd knuckle; he admits he punched someone in the mouth last night.</p>", q: "Manage?", sec: "manage",
        teach: "Fight bite: X-ray, explore through the range of movement, irrigate, leave open — never suture. Non-infected → prophylactic coamoxiclav 625 mg three times daily. Infected → debridement, IV antibiotics, splint in the functional position, elevate.",
        options: [
          { t: "X-ray, explore through the range of movement, irrigate, leave open, coamoxiclav 625 mg TDS, review", ok: true, why: "Tooth may have entered the joint; leave open.", ref: "Merck" },
          { t: "Suture the wound neatly", ok: false, harm: 30, pit: "suture-bite", why: "Never suture a fight bite." },
          { t: "Coamoxiclav 6.25 g three times daily", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 625 mg." },
          { t: "Dress it and discharge without antibiotics", ok: false, harm: 20, why: "Human bites over joints need prophylaxis." }
        ] }
    ],
    debrief: `<ul><li><b>Kanavel signs</b> = flexor tenosynovitis: splint, elevate, IV cloxacillin/cefazolin, same-day drainage.</li>
      <li><b>Fight bite:</b> X-ray, explore, irrigate, leave open, coamoxiclav 625 mg TDS — never suture.</li>
      <li><b>Mallet finger:</b> DIP splint straight 6–8 weeks.</li>
      <li><b>Boxer's (5th) &lt; 45°</b> splint only; any rotation → reduce.</li></ul>`
  });

  /* ===================== 4. Shoulder dislocation ===================== */
  add({
    id: "shoulder-archer-paro", chapter: "shoulder-dislocation", chapterTitle: "Shoulder dislocation",
    title: "The archer's shoulder", teaser: "A 24-year-old fell on a steep path after an archery match. He holds his arm with the other hand and his shoulder looks square. Check one patch of skin before you pull.", specialty: "Orthopaedics", hue: 210, level: 3, diff: 3, band: 3,
    badge: "Nerve, X-ray, Gentle Reduction", diagnosis: "Anterior shoulder dislocation",
    patient: "Man, 24 years, 70 kg", setting: "District hospital emergency, Paro",
    vitals: { Pulse: "98", BP: "132/80", Pain: "9/10" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise anterior dislocation and test the axillary nerve", stages: [3] },
      { t: "Analgesia, X-ray, gentle reduction", stages: [4] },
      { t: "After-care; remember posterior dislocation", stages: [6] }
    ],
    pitfalls: [
      { id: "no-nerve-check", t: "No nerve check before reduction." },
      { id: "dose-error", t: "Analgesia dose errors." },
      { id: "miss-posterior", t: "Missing a posterior dislocation." }
    ],
    intro: "<p>A 24-year-old <b>fell on his outstretched arm</b> on a steep path. He supports his right arm with his left; the shoulder has lost its rounded shape.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Mechanism", a: "<b>Arm forced up and backwards.</b>", k: "key", why: "Abduction + external rotation → anterior.", sec: "patho" },
        { t: "Previous dislocation", a: "First time.", k: "ok", why: "Recurrence risk in the young.", sec: "patho" },
        { t: "Seizure or electric shock", a: "No.", k: "key", why: "Those cause posterior dislocation.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Shoulder shape", a: "<b>Squared off; head felt in front.</b>", k: "key", why: "Anterior dislocation.", sec: "presentation" },
        { t: "Deltoid patch sensation", a: "<b>Normal.</b>", k: "key", why: "Axillary nerve — check before and after.", sec: "presentation" },
        { t: "Radial pulse, hand", a: "Normal.", k: "key", why: "Vascular and other nerves.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray AP + Y view", tier: 2, tat: 30, a: "<b>Anterior dislocation; no fracture.</b>", k: "key", why: "Exclude fracture before reduction.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Squared shoulder, head anterior, deltoid sensation normal, no fracture.", sec: "glance",
        teach: "≥ 95% of shoulder dislocations are anterior. Check the axillary nerve (deltoid sensation) and pulses, X-ray (AP + Y view) to exclude fracture, then reduce gently.",
        options: [
          { t: "Anterior shoulder dislocation, axillary nerve intact, no fracture", ok: true, why: "Clinical and X-ray findings agree.", ref: "Merck" },
          { t: "Clavicle fracture", ok: false, harm: 10, why: "The head is out of the joint on X-ray." },
          { t: "Posterior dislocation", ok: false, harm: 10, why: "Head is anterior; mechanism fits anterior." },
          { t: "Reduce first, X-ray later", ok: false, harm: 15, why: "Exclude a fracture first." }
        ] },
      { type: "choose", tag: "Reduce", q: "70 kg. Analgesia and technique?", sec: "manage", heal: 20,
        teach: "IV morphine 0.1 mg/kg titrated (70 kg → up to about 7 mg) or intra-articular lidocaine; sedation only by trained staff. Gentle techniques: external rotation (Hennepin), FARES, Stimson (prone, 2–5 kg for ~30 min). Then sling, recheck nerve and pulses, X-ray.",
        options: [
          { t: "IV morphine titrated to ~7 mg, gentle external-rotation reduction, sling, recheck nerve and X-ray", ok: true, why: "Gentle methods reduce without injury.", ref: "Merck" },
          { t: "Morphine 70 mg IV", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 0.1 mg/kg is 7 mg." },
          { t: "Forceful heel-in-axilla pull without analgesia", ok: false, harm: 20, why: "Use analgesia and gentle techniques." },
          { t: "Reduce without checking the deltoid patch", ok: false, harm: 15, pit: "no-nerve-check", why: "Document nerve function before and after." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do young people re-dislocate?", sec: "patho",
        teach: "The capsule tears and the labrum (Bankart) and humeral head (Hill–Sachs) are damaged; recurrence is commoner in young people — physiotherapy and orthopaedic follow-up.",
        options: [
          { t: "The capsule and labrum tear, leaving the joint unstable", ok: true, why: "Explains orthopaedic follow-up for the young.", ref: "Merck" },
          { t: "Weak bones", ok: false, why: "Soft-tissue damage causes instability." },
          { t: "Poor reduction technique only", ok: false, why: "The tissue damage drives recurrence." },
          { t: "They never re-dislocate", ok: false, harm: 10, why: "Recurrence is common in the young." }
        ] },
      { type: "choose", tag: "Another patient", scene: "<p><b>A 40-year-old</b> after a tonic–clonic seizure: arm locked in internal rotation; the shoulder looks nearly normal from the front.</p>", q: "Think?", sec: "presentation",
        teach: "Posterior dislocation follows seizures or electric shock: arm locked in internal rotation, may look nearly normal — get the Y view.",
        options: [
          { t: "Posterior dislocation — get the AP and Y view", ok: true, why: "Seizure plus locked internal rotation.", ref: "Merck" },
          { t: "Frozen shoulder", ok: false, harm: 15, pit: "miss-posterior", why: "Acute after a seizure — think posterior." },
          { t: "Muscle strain after a fit", ok: false, harm: 20, pit: "miss-posterior", why: "Locked internal rotation is a dislocation." },
          { t: "No X-ray needed", ok: false, harm: 15, pit: "miss-posterior", why: "Posterior ones are easily missed." }
        ] }
    ],
    debrief: `<ul><li><b>≥ 95% anterior;</b> test deltoid sensation and pulses before and after.</li>
      <li><b>AP + Y view</b> to exclude fracture; gentle reduction (external rotation, FARES, Stimson).</li>
      <li><b>Morphine 0.1 mg/kg</b> titrated; sling; physiotherapy.</li>
      <li><b>Seizure or electric shock</b> → think posterior.</li></ul>`
  });

  /* ===================== 5. Jaw dislocation ===================== */
  add({
    id: "jaw-yawn-lhuentse", chapter: "mandibular-dislocation", chapterTitle: "Dislocated Jaw (Mandibular / TMJ Dislocation)",
    title: "Stuck after a yawn", teaser: "A woman arrives drooling, mouth wide open, unable to speak clearly. It happened during a big yawn. It has happened before. The longer you wait, the harder it gets.", specialty: "Emergency", hue: 45, level: 3, diff: 3, band: 3,
    badge: "Down, Then Back", diagnosis: "Anterior bilateral TMJ dislocation",
    patient: "Woman, 38 years", setting: "District hospital emergency, Lhuentse",
    vitals: { Pulse: "92", BP: "124/78", Pain: "7/10" }, start: 55, target: 145,
    objectives: [
      { t: "Diagnose anterior dislocation and exclude fracture", stages: [3] },
      { t: "Reduce correctly and promptly", stages: [4] },
      { t: "Give after-care and know when to refer", stages: [6] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying reduction." },
      { id: "bite", t: "Unprotected thumbs on the teeth." },
      { id: "no-aftercare", t: "No after-care advice." }
    ],
    intro: "<p>A 38-year-old cannot close her mouth after a <b>big yawn</b> 1 hour ago. She is drooling and anxious. It has happened <b>twice before</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Trigger", a: "<b>Yawn; no blow to the face.</b>", k: "key", why: "Non-traumatic → fracture unlikely.", sec: "presentation" },
        { t: "Previous episodes", a: "<b>Twice before.</b>", k: "key", why: "Recurrent dislocation.", sec: "presentation" },
        { t: "Pain", a: "Mostly when trying to close.", k: "ok", why: "Typical.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mouth and chin", a: "<b>Wide open, chin midline.</b>", k: "key", why: "Midline chin → bilateral.", sec: "presentation" },
        { t: "In front of the tragus", a: "<b>Hollow on both sides.</b>", k: "key", why: "Condyles are out of the fossa.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical check only — no imaging", tier: 1, tat: 2, a: "<b>No trauma, recurrent: radiograph not needed.</b>", k: "key", why: "Non-traumatic recurrent dislocation need not be imaged.", sec: "invest" },
        { t: "CT face", tier: 3, tat: 120, a: "Not needed — no trauma.", k: "low", why: "Trauma → CT; recurrent non-traumatic needs no imaging.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Yawn, wide-open mouth, midline chin, preauricular hollows, no trauma.", sec: "glance",
        teach: "Anterior TMJ dislocation: mouth wide open, cannot close after a yawn, big bite or dental work; chin deviates if one-sided. Trauma → CT; non-traumatic recurrent dislocation does not always need a radiograph.",
        options: [
          { t: "Bilateral anterior TMJ dislocation — reduce now", ok: true, why: "Classic non-traumatic dislocation.", ref: "Chapter" },
          { t: "Mandible fracture — CT first", ok: false, harm: 10, why: "No trauma; CT only after a blow." },
          { t: "Tetanus trismus", ok: false, harm: 15, why: "Trismus keeps the mouth shut, not open." },
          { t: "Dystonic reaction — procyclidine only", ok: false, harm: 10, why: "Preauricular hollows show dislocation." }
        ] },
      { type: "choose", tag: "Reduce", q: "Technique?", sec: "manage", heal: 20,
        teach: "Head braced, patient upright; thumbs on the external oblique ridges lateral to the third molars (or gauze-wrapped on the lower molars — bite risk); steady downward pressure at the back, rock the chin up, then push back. If it fails: ~1 mL lidocaine 2% into the joint or procedural sedation.",
        options: [
          { t: "Head braced, thumbs on the external oblique ridges, steady pressure down, chin up, then back", ok: true, why: "Clears the eminence then returns the condyle.", ref: "Chapter" },
          { t: "Bare thumbs on the biting surfaces of the molars", ok: false, harm: 15, pit: "bite", why: "Bite risk — ridges or gauze-wrapped thumbs." },
          { t: "Push the chin straight back", ok: false, harm: 15, why: "Must go down before back over the eminence." },
          { t: "Wait until tomorrow's dental clinic", ok: false, harm: 20, pit: "delay", why: "Spasm worsens with time — reduce promptly." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does it get harder with time?", sec: "patho",
        teach: "The condyle slides forward past the articular eminence and is locked by spasm of the masseter, pterygoid and temporalis; the longer it stays out, the stronger the spasm.",
        options: [
          { t: "Muscle spasm locking the condyle in front of the eminence grows stronger", ok: true, why: "Explains prompt reduction.", ref: "Chapter" },
          { t: "Swelling of the teeth", ok: false, why: "Muscle spasm locks the condyle." },
          { t: "Bone heals in the wrong place", ok: false, why: "No fracture; muscle spasm." },
          { t: "It doesn't get harder", ok: false, harm: 10, why: "It gets harder with time." }
        ] },
      { type: "choose", tag: "After", q: "Reduced; teeth meet normally. Advice?", sec: "manage",
        teach: "Moist heat; ibuprofen if needed; Barton bandage 2–3 days; soft small bites; fist under the chin when yawning; no wide opening 4–6 weeks; OMFS/ENT review in 1–2 days; recurrent cases may need ligament tightening.",
        options: [
          { t: "Soft diet, fist under chin to yawn, no wide opening 4–6 weeks, bandage, review in 1–2 days", ok: true, why: "Reduces recurrence while tissues settle.", ref: "Chapter" },
          { t: "Open wide to test it works", ok: false, harm: 15, why: "Do not open wide to test." },
          { t: "No advice needed", ok: false, harm: 15, pit: "no-aftercare", why: "She is recurrent; advice prevents repeats." },
          { t: "Immediate surgery", ok: false, harm: 10, why: "Surgery is a last resort." }
        ] }
    ],
    debrief: `<ul><li><b>Mouth stuck open after yawn</b> — anterior TMJ dislocation; trauma → CT.</li>
      <li><b>Reduce promptly:</b> thumbs on external oblique ridges, down, chin up, back.</li>
      <li><b>Fails?</b> ~1 mL lidocaine 2% into the joint or sedation.</li>
      <li><b>After:</b> soft diet, fist under chin, no wide opening 4–6 weeks; review 1–2 days.</li></ul>`
  });
})();
