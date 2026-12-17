/* Clinical Quest cases, set 37 (17 Dec 2026): Grade-1 BHU cases, eighth set (band 2, diff 2) —
   scorpion sting in a child, painful swollen scrotum, giardiasis, acid ingestion,
   aconite root mistaken for medicine.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Scorpion sting in a child ===================== */
  add({
    id: "scorpion-samtse-child", chapter: "scorpion-sting", chapterTitle: "Scorpion sting",
    title: "Stung in the night", teaser: "A 5-year-old in Samtse was stung on the foot while sleeping. Now she's sweating, vomiting and her hands are cold. This is more than local pain.", specialty: "Toxicology", hue: 30, level: 2, diff: 2, band: 2,
    badge: "Cold Hands, Hot Storm", diagnosis: "Scorpion envenoming with autonomic storm",
    patient: "Girl, 5 years, 18 kg", setting: "Grade 1 BHU, Samtse",
    vitals: { Pulse: "150", BP: "130/90", RR: "30", SpO2: "96%" }, start: 50, target: 28,
    objectives: [
      { t: "Grade the sting", stages: [3] },
      { t: "Act on autonomic signs and refer", stages: [4, 5] },
      { t: "Avoid harmful treatments", stages: [7] }
    ],
    pitfalls: [
      { id: "atropine-scorpion", t: "Atropine for sweating and salivation." },
      { id: "home-early", t: "Sending a symptomatic child home." },
      { id: "cut-tourniquet", t: "Incision or tourniquet." }
    ],
    intro: "<p>A 5-year-old (18 kg) was <b>stung on the foot by a scorpion</b> while asleep 1 hour ago. She is crying with pain, <b>sweating, vomiting</b>, and her hands feel cold.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What stung her? Seen?", a: "<b>A reddish scorpion, killed and brought.</b>", k: "key", why: "Southern foothills; dangerous species nearby.", sec: "glance" },
        { t: "When?", a: "1 hour ago.", k: "key", why: "Timing of autonomic storm.", sec: "presentation" },
        { t: "Breathlessness, cough?", a: "None yet.", k: "key", why: "Pulmonary oedema.", sec: "presentation" },
        { t: "Tetanus vaccines", a: "Up to date.", k: "ok", why: "Tetanus cover.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin and limbs", a: "<b>Sweating, cold hands and feet.</b>", k: "key", why: "Autonomic (grade 2).", sec: "presentation" },
        { t: "Pulse, BP", a: "<b>Pulse 150, BP 130/90.</b>", k: "key", why: "Adrenergic storm.", sec: "presentation" },
        { t: "Chest", a: "Clear.", k: "key", why: "No pulmonary oedema yet.", sec: "presentation" },
        { t: "Sting site", a: "Little swelling; very painful.", k: "ok", why: "Local grade-1 sign.", sec: "presentation" }
      ] },
      { type: "tests", q: "Monitor.", items: [
        { t: "Repeated pulse, BP, SpO₂", tier: 1, tat: 5, a: "<b>Recorded every 15–30 minutes.</b>", k: "key", why: "Watch at least 6 hours in children.", sec: "invest" },
        { t: "Glucose", tier: 1, tat: 2, a: "9.2 mmol/L.", k: "ok", why: "Hyperglycaemia is common.", sec: "invest" }
      ] },
      { type: "choose", tag: "Grade", q: "Sweating, vomiting, cold limbs, tachycardia, high BP. Grade?", sec: "presentation",
        teach: "Grade 1 local pain; grade 2 autonomic: sweating, salivation, vomiting, cold extremities, priapism, hypertension/tachycardia; grade 3 pulmonary oedema, shock; grade 4 agitation, spasms, convulsions. Serious stings are commonest in children.",
        options: [
          { t: "Grade 2 — autonomic storm", ok: true, why: "Sweating, vomiting, cold limbs and high BP define it.", ref: "Merck; chapter" },
          { t: "Grade 1 — local only", ok: false, harm: 15, pit: "home-early", why: "She has systemic autonomic signs." },
          { t: "Anaphylaxis", ok: false, why: "No hives or wheeze; autonomic picture." },
          { t: "Food poisoning", ok: false, why: "The sting explains the vomiting." }
        ] },
      { type: "choose", tag: "Act", q: "What do you do at the BHU?", sec: "manage", heal: 15,
        teach: "Autonomic signs: prazosin 30 µg/kg orally (expert dose; 18 kg ≈ 540 µg), repeat 3-hourly by response — not on NEML, check stock. Refer early for monitoring; paracetamol and cold pack for pain; tetanus cover.",
        options: [
          { t: "Pain relief, cold pack, and urgent referral with monitoring; prazosin by protocol if stocked", ok: true, why: "Autonomic storm can progress to pulmonary oedema.", ref: "Merck; chapter Bhutan note" },
          { t: "Paracetamol and home", ok: false, harm: 25, pit: "home-early", why: "Grade 2 needs monitoring and treatment." },
          { t: "Prazosin 5.4 mg", ok: false, harm: 25, why: "A tenfold error — about 540 µg." },
          { t: "Wait 24 hours to see", ok: false, harm: 20, pit: "home-early", why: "Deterioration can be rapid." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the venom cause sweating then high BP?", sec: "patho",
        teach: "Buthid venoms open sodium channels in nerves → massive release of catecholamines and acetylcholine: early cholinergic then adrenergic (hypertension, myocarditis, pulmonary oedema).",
        options: [
          { t: "Venom opens nerve sodium channels, flooding the body with acetylcholine and adrenaline", ok: true, why: "Explains the autonomic storm.", ref: "Merck; chapter" },
          { t: "It's an allergy", ok: false, why: "It's a direct venom effect." },
          { t: "Fear only", ok: false, why: "The venom itself drives the storm." },
          { t: "Infection at the site", ok: false, why: "Onset within hours fits venom, not infection." }
        ] },
      { type: "choose", tag: "Avoid", q: "A relative says to give atropine for the sweating and to cut the wound. Your reply?", sec: "manage",
        teach: "Avoid atropine (worsens adrenergic storm) and incision/tourniquet. Tetanus prophylaxis.",
        options: [
          { t: "No atropine, no cutting or tourniquet; tetanus cover", ok: true, why: "Atropine worsens the adrenergic storm.", ref: "Chapter" },
          { t: "Give atropine", ok: false, harm: 25, pit: "atropine-scorpion", why: "It worsens tachycardia and hypertension." },
          { t: "Incise and suck the wound", ok: false, harm: 15, pit: "cut-tourniquet", why: "Cutting the wound is harmful and useless." },
          { t: "Tourniquet on the leg", ok: false, harm: 15, pit: "cut-tourniquet", why: "A tourniquet is harmful and useless here." }
        ] },
      { type: "choose", tag: "Worse", scene: "<p><b>On the way</b> she coughs frothy sputum; SpO₂ 88%, crackles.</p>", vitals: { SpO2: "88%", RR: "44" }, q: "What now?", sec: "presentation",
        teach: "Grade 3: pulmonary oedema — oxygen, sit up, treatment as cardiogenic oedema; ventilation if needed; antivenom if available.",
        options: [
          { t: "Grade 3 pulmonary oedema: oxygen, sit her up, speed transfer", ok: true, why: "Life-threatening; needs hospital care now.", ref: "Chapter" },
          { t: "IV fluid bolus", ok: false, harm: 20, why: "Fluids worsen pulmonary oedema." },
          { t: "Lay her flat", ok: false, harm: 15, why: "Sitting up eases her breathing." },
          { t: "Cough syrup", ok: false, harm: 20, why: "This is pulmonary oedema." }
        ] }
    ],
    debrief: `<ul><li><b>Scorpion grades:</b> 1 local; 2 autonomic (sweating, vomiting, cold limbs, high BP); 3 pulmonary oedema/shock; 4 neurological.</li>
      <li><b>Children</b> get the most venom per kg — watch ≥ 6 h.</li>
      <li><b>Prazosin</b> (expert dosing, not on NEML) for autonomic signs; refer early.</li>
      <li><b>No atropine,</b> no cutting or tourniquet; tetanus cover.</li></ul>`
  });

  /* ===================== 2. Painful swollen scrotum ===================== */
  add({
    id: "epididymitis-karma", chapter: "epididymo-orchitis", chapterTitle: "Epididymo-orchitis",
    title: "A swollen, painful scrotum", teaser: "A 23-year-old has had burning on passing urine for a week and now a painful swollen testis for two days. First question: could this be torsion?", specialty: "Urology", hue: 210, level: 2, diff: 2, band: 2,
    badge: "Torsion First", diagnosis: "Acute epididymo-orchitis (probable chlamydia/gonorrhoea)",
    patient: "Man, 23 years", setting: "Grade 1 BHU",
    vitals: { Temp: "38.0 °C", Pulse: "96", BP: "122/78" }, start: 55, target: 26,
    objectives: [
      { t: "Exclude torsion first", stages: [3, 7] },
      { t: "Treat presumptively", stages: [4] },
      { t: "Partners, tests and review", stages: [5] }
    ],
    pitfalls: [
      { id: "miss-torsion", t: "Missing testicular torsion." },
      { id: "no-partner", t: "Not treating partners." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>Karma, 23, has had <b>burning on passing urine for a week</b> and now a <b>painful swollen left scrotum for 2 days</b>, with fever.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset — sudden or gradual?", a: "<b>Gradual over 2 days.</b>", k: "key", why: "Torsion is sudden.", sec: "ddx" },
        { t: "Urethral discharge, dysuria", a: "<b>Burning for a week; scanty discharge.</b>", k: "key", why: "STI cause.", sec: "overview" },
        { t: "Vomiting?", a: "No.", k: "key", why: "Vomiting suggests torsion.", sec: "ddx" },
        { t: "Partners in 60 days", a: "One girlfriend.", k: "ok", why: "Partner treatment.", sec: "manage" },
        { t: "Mumps swelling recently?", a: "No.", k: "ok", why: "Mumps orchitis.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Testis position", a: "<b>Normal lie; not high-riding.</b>", k: "key", why: "Abnormal lie suggests torsion.", sec: "ddx" },
        { t: "Epididymis", a: "<b>Swollen, tender behind the testis.</b>", k: "key", why: "Epididymitis.", sec: "presentation" },
        { t: "Cremasteric reflex", a: "Present.", k: "ok", why: "Absent in torsion.", sec: "ddx" },
        { t: "Groin", a: "Can get above the swelling.", k: "ok", why: "Excludes hernia.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "First-void urine dipstick", tier: 1, tat: 5, a: "<b>Leucocyte esterase positive.</b>", k: "key", why: "Supports epididymitis.", sec: "invest" },
        { t: "HIV and syphilis rapid tests", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "For all STI patients.", sec: "invest" },
        { t: "Wait for an ultrasound before deciding", tier: 3, tat: 1440, a: "Not here.", k: "low", why: "Must not delay exploration if torsion suspected.", sec: "invest" }
      ] },
      { type: "choose", tag: "Torsion?", q: "Gradual onset, dysuria, discharge, normal lie, tender epididymis, reflex present. Torsion?", sec: "ddx",
        teach: "Torsion: sudden severe pain, vomiting, under 30, high-riding horizontal testis, absent cremasteric reflex, no urinary symptoms → exploration within 4–6 h. Epididymitis: gradual, urinary symptoms, tender epididymis, normal lie.",
        options: [
          { t: "Epididymo-orchitis; torsion unlikely (gradual, urinary symptoms, normal lie, reflex present)", ok: true, why: "Features fit infection, not torsion.", ref: "CDC 2021; EAU 2026" },
          { t: "Torsion — refer for surgery", ok: false, why: "Features point to infection; but refer if any doubt." },
          { t: "Hernia", ok: false, why: "You can get above the swelling." },
          { t: "Tumour", ok: false, why: "Acute tender swelling with fever." }
        ] },
      { type: "choose", tag: "Treat", q: "Probably chlamydia/gonorrhoea. Treatment?", sec: "manage", heal: 15,
        teach: "CDC 2021: ceftriaxone 500 mg IM once + doxycycline 100 mg BD × 10 days. Bhutan STG syndromic: ceftriaxone 250 mg IM + azithromycin 1 g (or doxycycline 7 days). Support: rest, scrotal support, ice, ibuprofen 400 mg 8-hourly.",
        options: [
          { t: "Ceftriaxone IM once (500 mg CDC; STG 250 mg) + doxycycline 100 mg twice daily for 10 days, scrotal support, ibuprofen", ok: true, why: "Covers both STIs; support eases pain.", ref: "CDC 2021; Bhutan STG" },
          { t: "Doxycycline 1,000 mg twice daily", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 100 mg." },
          { t: "Amoxicillin for 5 days", ok: false, harm: 15, why: "Amoxicillin doesn't cover chlamydia." },
          { t: "Ibuprofen only", ok: false, harm: 15, why: "Infection needs antibiotics." }
        ] },
      { type: "choose", tag: "Partners", q: "What else?", sec: "manage",
        teach: "No sex until both treated; notify and treat partners from the last 60 days; condoms; HIV and syphilis tests. No better in 72 h → re-examine (abscess, infarction, tumour, TB).",
        options: [
          { t: "Treat his partner, no sex until both treated, condoms, review in 72 hours", ok: true, why: "Prevents reinfection; catches complications.", ref: "CDC 2021" },
          { t: "No partner treatment", ok: false, harm: 15, pit: "no-partner", why: "An untreated partner will reinfect him." },
          { t: "Review in a month", ok: false, harm: 5, why: "Review if not better in 72 hours." },
          { t: "Antibiotics for his friends", ok: false, why: "Only sexual partners need treatment." }
        ] },
      { type: "choose", tag: "Why?", q: "How does urethritis reach the epididymis?", sec: "patho",
        teach: "Infection ascends from urethra or bladder up the vas deferens → tail of epididymis → testis; untreated: abscess, infarction.",
        options: [
          { t: "Organisms travel up the vas deferens from the urethra", ok: true, why: "Explains why the tail of the epididymis is affected first.", ref: "Chapter" },
          { t: "Through the blood", ok: false, why: "Infection ascends the vas deferens." },
          { t: "From the skin", ok: false, why: "It ascends from the urethra." },
          { t: "Mumps only", ok: false, why: "STIs cause it in young men." }
        ] },
      { type: "choose", tag: "Torsion", scene: "<p><b>A 14-year-old</b> woke with sudden severe left testis pain and vomiting; testis high and horizontal; no reflex.</p>", q: "What now?", sec: "ddx",
        teach: "Torsion: sudden severe pain, vomiting, under 30, high-riding horizontal testis, absent cremasteric reflex → urgent surgical exploration within 4–6 h; ultrasound must not delay it.",
        options: [
          { t: "Suspected torsion: urgent referral for surgical exploration within hours", ok: true, why: "The testis dies within hours.", ref: "EAU 2026; Merck" },
          { t: "Antibiotics for epididymitis", ok: false, harm: 30, pit: "miss-torsion", why: "Sudden pain and vomiting = torsion." },
          { t: "Wait for ultrasound tomorrow", ok: false, harm: 30, pit: "miss-torsion", why: "Never delay surgery for an ultrasound." },
          { t: "Painkillers and review", ok: false, harm: 30, pit: "miss-torsion", why: "Torsion is a surgical emergency." }
        ] }
    ],
    debrief: `<ul><li><b>Torsion first:</b> sudden pain, vomiting, high horizontal testis, absent reflex → surgery within 4–6 h.</li>
      <li><b>Epididymitis &lt; 35:</b> ceftriaxone IM + doxycycline 10 days (STG syndromic: 250 mg + azithromycin).</li>
      <li><b>Support:</b> rest, scrotal support, ice, NSAID.</li>
      <li><b>Partners</b> from 60 days; HIV and syphilis tests; review at 72 h.</li></ul>`
  });

  /* ===================== 3. Giardiasis ===================== */
  add({
    id: "giardia-trekker", chapter: "giardiasis", chapterTitle: "Giardiasis",
    title: "Burps that smell of eggs", teaser: "A trek guide has had watery, foul-smelling diarrhoea, bloating and sulphurous burps for ten days. No blood. He drank from streams.", specialty: "Primary care", hue: 140, level: 2, diff: 2, band: 2,
    badge: "Boil the Stream", diagnosis: "Giardiasis",
    patient: "Man, 34 years", setting: "Grade 1 BHU, Bumthang",
    vitals: { Temp: "36.9 °C", Pulse: "84", BP: "116/74" }, start: 55, target: 139,
    objectives: [
      { t: "Recognise Giardia", stages: [3] },
      { t: "Treat by Bhutan STG", stages: [4] },
      { t: "Handle persistent symptoms and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "abx-blind", t: "Treating as bacterial dysentery." },
      { id: "alcohol-metro", t: "Not warning about alcohol." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 34-year-old trek guide has had <b>watery, foul-smelling diarrhoea for 10 days</b>, with bloating, wind and sulphurous burps. <b>No blood.</b> He drank from streams.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Blood in stool?", a: "<b>None.</b>", k: "key", why: "Giardia has no blood.", sec: "presentation" },
        { t: "Water source", a: "<b>Untreated stream water.</b>", k: "key", why: "Water is the main source.", sec: "glance" },
        { t: "Bloating, burping, greasy stools", a: "<b>Yes.</b>", k: "key", why: "Typical of Giardia.", sec: "presentation" },
        { t: "Weight loss", a: "2 kg.", k: "ok", why: "Malabsorption.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Hydration", a: "Mild dehydration.", k: "key", why: "Treat dehydration first.", sec: "manage" },
        { t: "Abdomen", a: "Mild tenderness, distension.", k: "ok", why: "Typical.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool microscopy (repeat if negative)", tier: 2, tat: 120, a: "<b>Giardia cysts seen.</b>", k: "key", why: "Shedding is intermittent — repeat.", sec: "invest" },
        { t: "Blood culture", tier: 3, tat: 2880, a: "Not indicated.", k: "low", why: "Not an invasive infection.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Watery foul diarrhoea > 1 week, bloating, burps, no blood, stream water.", sec: "ddx",
        teach: "Giardia: watery diarrhoea with bloating, foul wind and burping, > 1 week, no blood or pus cells. Amoebiasis: blood and mucus. Bacterial: shorter, fever.",
        options: [
          { t: "Giardiasis", ok: true, why: "Classic features after stream water.", ref: "Merck; Bhutan STG §8.2.2" },
          { t: "Amoebic dysentery", ok: false, harm: 5, why: "There is no blood or mucus." },
          { t: "Shigella", ok: false, why: "There is no blood or fever." },
          { t: "Cholera", ok: false, why: "Not profuse rice-water; 10 days." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Bhutan STG: treat dehydration (ORS); metronidazole 400 mg 8-hourly × 5 days; no alcohol. Alternatives not on NEML: tinidazole 2 g once.",
        options: [
          { t: "ORS, metronidazole 400 mg 8-hourly for 5 days, no alcohol", ok: true, why: "STG regimen; alcohol causes a reaction.", ref: "Bhutan STG §8.2.2" },
          { t: "Metronidazole 4 g 8-hourly", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 400 mg." },
          { t: "Ciprofloxacin", ok: false, harm: 15, pit: "abx-blind", why: "Ciprofloxacin doesn't treat Giardia." },
          { t: "Metronidazole with a drink to celebrate", ok: false, harm: 15, pit: "alcohol-metro", why: "Disulfiram-like reaction." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are stools fatty and bloating so marked?", sec: "patho",
        teach: "Trophozoites attach to the duodenum/jejunum → malabsorption of fat and sugar.",
        options: [
          { t: "Giardia coats the upper small bowel, stopping fat and sugar absorption", ok: true, why: "Explains greasy stools and gas.", ref: "Merck" },
          { t: "It invades the colon", ok: false, why: "Colonic invasion is what amoebae do." },
          { t: "It makes a toxin like cholera", ok: false, why: "Mechanism is malabsorption." },
          { t: "Stress", ok: false, why: "It's infection, not stress." }
        ] },
      { type: "choose", tag: "Still", scene: "<p><b>Three weeks later</b>: stool now negative, but bloating and loose stools after milk tea.</p>", q: "Likely cause?", sec: "ddx",
        teach: "Lactose intolerance can last weeks to months after cure. Persisting symptoms: retest — treatment failure occurs.",
        options: [
          { t: "Post-Giardia lactose intolerance — reduce milk for a while; retest if symptoms persist", ok: true, why: "This is common and temporary.", ref: "Merck" },
          { t: "Repeat metronidazole for a month", ok: false, harm: 15, why: "The stool is now negative." },
          { t: "Coeliac — refer now", ok: false, why: "Consider only if it persists." },
          { t: "Antibiotics", ok: false, harm: 10, why: "This is not ongoing infection." }
        ] },
      { type: "choose", tag: "Prevent", q: "Advice for his trekking groups?", sec: "glance",
        teach: "Cysts resist chlorination; boil water, wash hands, food safety.",
        options: [
          { t: "Boil drinking water; handwashing; safe food", ok: true, why: "Cysts survive chlorine but not boiling.", ref: "Bhutan STG; Merck" },
          { t: "Chlorine tablets are always enough", ok: false, harm: 10, why: "Cysts resist chlorination." },
          { t: "Antibiotics before each trek", ok: false, harm: 15, why: "Prophylaxis isn't recommended." },
          { t: "Clear streams are safe", ok: false, harm: 5, why: "Cysts live in clear water." }
        ] }
    ],
    debrief: `<ul><li><b>Giardia:</b> watery, foul diarrhoea, bloating, burps, > 1 week, no blood.</li>
      <li><b>Stool microscopy:</b> repeat (intermittent shedding); antigen better.</li>
      <li><b>Metronidazole 400 mg 8-hourly × 5 days</b>, ORS, no alcohol.</li>
      <li><b>After cure:</b> lactose intolerance may persist.</li>
      <li><b>Boil water</b> — cysts resist chlorine.</li></ul>`
  });

  /* ===================== 4. Acid ingestion ===================== */
  add({
    id: "acid-ingestion-youth", chapter: "caustic-ingestion", chapterTitle: "Caustic (acid or alkali) ingestion",
    title: "Battery acid", teaser: "A young man drank battery acid after a fight with his family. He's drooling and can't swallow. Everyone wants to make him vomit.", specialty: "Toxicology", hue: 60, level: 2, diff: 2, band: 2,
    badge: "Nothing Comes Back Up", diagnosis: "Caustic (acid) ingestion",
    patient: "Man, 19 years", setting: "Grade 1 BHU",
    vitals: { Pulse: "112", BP: "118/76", RR: "22", SpO2: "97%" }, start: 50, target: 26,
    objectives: [
      { t: "Avoid harmful first aid", stages: [3] },
      { t: "Protect airway and refer for endoscopy", stages: [4] },
      { t: "Assess suicide risk", stages: [6] }
    ],
    pitfalls: [
      { id: "induce-vomit", t: "Inducing vomiting, lavage or neutralising." },
      { id: "oral-fluids", t: "Giving drinks to a drooling patient." },
      { id: "skip-risk", t: "Not assessing self-harm risk." }
    ],
    intro: "<p>A 19-year-old drank <b>battery acid</b> 30 minutes ago after a family argument. He is <b>drooling and can't swallow</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What and how much? Bottle", a: "<b>Battery acid, a mouthful.</b>", k: "key", why: "Acid vs alkali.", sec: "overview" },
        { t: "Intent", a: "<b>Wanted to die.</b>", k: "key", why: "Self-harm.", sec: "glance" },
        { t: "Other tablets or alcohol?", a: "Denies.", k: "ok", why: "Co-ingestion.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Voice, stridor", a: "<b>No stridor; hoarse.</b>", k: "key", why: "Airway burn.", sec: "ddx" },
        { t: "Mouth", a: "White burns on lips and tongue; drooling.", k: "key", why: "Burns; but absence doesn't exclude oesophageal injury.", sec: "presentation" },
        { t: "Chest, abdomen", a: "Epigastric tenderness; no peritonism.", k: "key", why: "Perforation signs.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests at the BHU?", items: [
        { t: "Observations, SpO₂", tier: 1, tat: 5, a: "<b>Stable.</b>", k: "key", why: "Airway and shock.", sec: "manage" },
        { t: "Vomiting test", tier: 1, tat: 5, a: "Never.", k: "harm", why: "Re-exposes oesophagus.", sec: "glance" }
      ] },
      { type: "choose", tag: "Don't", q: "His uncle wants to give salt water to make him vomit. Your answer?", sec: "glance",
        teach: "No vomiting, lavage, charcoal or neutralisation — vomiting re-burns the oesophagus, neutralising releases heat; charcoal is contraindicated.",
        options: [
          { t: "No vomiting, no charcoal, no neutralising", ok: true, why: "Each makes the burn worse.", ref: "Merck" },
          { t: "Make him vomit", ok: false, harm: 25, pit: "induce-vomit", why: "Vomiting re-burns the oesophagus." },
          { t: "Give baking soda to neutralise", ok: false, harm: 20, pit: "induce-vomit", why: "Heat release worsens injury." },
          { t: "Activated charcoal", ok: false, harm: 15, why: "Contraindicated in caustics." }
        ] },
      { type: "choose", tag: "Act", q: "He's drooling and can't swallow. What now?", sec: "manage", heal: 15,
        teach: "Dilute with water/milk only if no drooling, nausea, stridor or perforation signs. Airway; nil by mouth if symptomatic; IV fluids, analgesia; refer — endoscopy even without mouth burns (JDWNRH and regional referral hospitals).",
        options: [
          { t: "Nil by mouth, IV fluids, analgesia, watch the airway, refer urgently for endoscopy", ok: true, why: "Drooling means significant injury.", ref: "Merck; chapter Bhutan note" },
          { t: "Glass of milk to dilute", ok: false, harm: 20, pit: "oral-fluids", why: "Not when drooling — aspiration risk." },
          { t: "Steroids and antibiotics", ok: false, harm: 10, why: "Neither is recommended (Merck)." },
          { t: "Home if he can talk", ok: false, harm: 25, why: "He needs endoscopy at a referral hospital." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does alkali (e.g. drain cleaner) injure more deeply than acid?", sec: "patho",
        teach: "Alkali: liquefaction necrosis, deep; acid: coagulation necrosis, often stomach. Damage continues until diluted.",
        options: [
          { t: "Alkali liquefies tissue and penetrates; acid coagulates the surface", ok: true, why: "Both still need endoscopy.", ref: "Merck" },
          { t: "Acid is always worse", ok: false, why: "Alkali penetrates deeper." },
          { t: "No difference", ok: false, why: "The mechanisms of injury differ." },
          { t: "Alkali is harmless", ok: false, harm: 10, why: "Alkali causes deep burns." }
        ] },
      { type: "choose", tag: "Risk", q: "He drank it to die. What else must happen?", sec: "glance",
        teach: "Deliberate ingestion occurs in self-harm; assess suicide risk, keep safe, involve family and mental health services.",
        options: [
          { t: "Keep him supervised, assess suicide risk, involve mental health care and family", ok: true, why: "Self-harm needs care beyond the burn.", ref: "Chapter Bhutan note" },
          { t: "Scold him", ok: false, harm: 10, pit: "skip-risk", why: "Scolding increases the risk." },
          { t: "It's just a family fight", ok: false, harm: 15, pit: "skip-risk", why: "He intended to die — take it seriously." },
          { t: "Leave him alone to rest", ok: false, harm: 15, pit: "skip-risk", why: "He needs constant supervision." }
        ] }
    ],
    debrief: `<ul><li><b>Never</b> vomiting, lavage, charcoal or neutralising.</li>
      <li><b>Drooling, stridor, pain</b> → nil by mouth, IV fluids, analgesia, airway watch.</li>
      <li><b>Endoscopy</b> even without mouth burns (JDWNRH/regional referral).</li>
      <li><b>No steroids or prophylactic antibiotics.</b></li>
      <li><b>Self-harm:</b> supervise and refer for mental health care.</li></ul>`
  });

  /* ===================== 5. Aconite ===================== */
  add({
    id: "aconite-root-herder", chapter: "aconite-poisoning", chapterTitle: "Aconite (monkshood) poisoning",
    title: "The wrong root", teaser: "A yak herder boiled a root he thought was medicinal. Now his mouth and hands tingle, he's vomiting, and his pulse is slow and irregular.", specialty: "Toxicology", hue: 260, level: 2, diff: 2, band: 2,
    badge: "Tingling Then Arrhythmia", diagnosis: "Aconite (monkshood) poisoning",
    patient: "Man, 45 years", setting: "Grade 1 BHU, Gasa",
    vitals: { Pulse: "44, irregular", BP: "86/54", RR: "20", SpO2: "95%" }, start: 45, target: 29,
    objectives: [
      { t: "Recognise aconite", stages: [3] },
      { t: "Treat bradycardia and refer for monitoring", stages: [4] },
      { t: "Prolonged resuscitation", stages: [6] }
    ],
    pitfalls: [
      { id: "home-aconite", t: "Sending home after early improvement." },
      { id: "short-cpr", t: "Stopping CPR early." }
    ],
    intro: "<p>A 45-year-old yak herder <b>boiled and ate a root</b> he thought was medicinal 1 hour ago. His <b>mouth and hands tingle</b>, he is vomiting, and his pulse is slow and irregular.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What root? Bring it", a: "<b>Alpine plant root, boiled.</b>", k: "key", why: "Aconitum grows in alpine zones.", sec: "glance" },
        { t: "Timing of symptoms", a: "<b>Tingling 20 minutes after.</b>", k: "key", why: "Onset minutes to 2 h.", sec: "glance" },
        { t: "Honey eaten?", a: "No.", k: "ok", why: "Mad honey mimic.", sec: "ddx" },
        { t: "Medicines (digoxin)?", a: "None.", k: "ok", why: "Digoxin mimic.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse and BP", a: "<b>44, irregular; BP 86/54.</b>", k: "key", why: "Bradycardia, hypotension.", sec: "presentation" },
        { t: "Neuro", a: "Perioral and limb paraesthesia; weakness.", k: "key", why: "Typical.", sec: "presentation" },
        { t: "Pupils, secretions", a: "Normal pupils; no secretions.", k: "ok", why: "Not organophosphate.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 2, tat: 10, a: "<b>Sinus bradycardia with ventricular ectopics.</b>", k: "key", why: "Arrhythmia risk.", sec: "invest" },
        { t: "Glucose", tier: 1, tat: 2, a: "5.6 mmol/L.", k: "ok", why: "Routine.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Tingling mouth and limbs, vomiting, bradycardia with ectopics after a root.", sec: "presentation",
        teach: "Aconite: tingling (oral/limb), GI symptoms, arrhythmia — the triad; onset minutes–2 h. Aconitine opens sodium channels in heart and nerves.",
        options: [
          { t: "Aconite poisoning", ok: true, why: "Tingling + GI + arrhythmia after an alpine root.", ref: "Merck; chapter" },
          { t: "Organophosphate", ok: false, why: "No secretions or small pupils." },
          { t: "Food poisoning", ok: false, why: "Arrhythmia and tingling point to aconite." },
          { t: "Anxiety", ok: false, harm: 10, why: "Bradycardia and ectopics are real." }
        ] },
      { type: "choose", tag: "Treat", q: "Pulse 44, BP 86/54. What do you do?", sec: "manage", heal: 15,
        teach: "No antidote; atropine for bradycardia; IV fluids; resuscitation area, ECG monitoring 24 h; VT: amiodarone (refractory common). Charcoal if early (expert). Refer urgently.",
        options: [
          { t: "Atropine for bradycardia, IV fluids, monitor, urgent referral for 24-hour ECG monitoring", ok: true, why: "Arrhythmias can turn to VT/VF.", ref: "Merck; chapter" },
          { t: "Observe 1 hour then home", ok: false, harm: 25, pit: "home-aconite", why: "Needs 24 h ECG monitoring." },
          { t: "Make him vomit", ok: false, harm: 15, why: "Aspiration risk; not helpful." },
          { t: "Antidote injection", ok: false, harm: 10, why: "There is no antidote for aconite." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does aconite cause both tingling and arrhythmia?", sec: "patho",
        teach: "Aconitine opens voltage-gated sodium channels → persistent depolarisation of heart and nerves.",
        options: [
          { t: "It holds sodium channels open in nerves and heart muscle", ok: true, why: "Explains paraesthesia and arrhythmia together.", ref: "Chapter" },
          { t: "It blocks calcium", ok: false, why: "Aconite acts on sodium channels." },
          { t: "Allergy", ok: false, why: "It's a direct toxin effect." },
          { t: "It's cholinergic", ok: false, why: "There are no secretions or miosis." }
        ] },
      { type: "choose", tag: "Arrest", scene: "<p><b>On transfer</b> he goes into VF.</p>", q: "What now?", sec: "manage",
        teach: "Arrest: prolonged CPR — ventricular arrhythmias often refractory; amiodarone for VT; continue resuscitation longer than usual.",
        options: [
          { t: "Defibrillate, CPR, amiodarone — continue resuscitation longer than usual", ok: true, why: "The toxin wears off; prolonged CPR can succeed.", ref: "Chapter; Merck" },
          { t: "Stop after 5 minutes", ok: false, harm: 30, pit: "short-cpr", why: "Prolonged CPR is advised in aconite." },
          { t: "Atropine only", ok: false, harm: 20, why: "VF needs defibrillation, not atropine." },
          { t: "Wait for a doctor", ok: false, harm: 25, pit: "short-cpr", why: "Start CPR now; don't wait." }
        ] }
    ],
    debrief: `<ul><li><b>Aconite triad:</b> tingling, GI symptoms, arrhythmia — minutes to 2 h after an alpine root or traditional preparation.</li>
      <li><b>No antidote:</b> atropine for bradycardia, fluids, 24 h ECG monitoring; amiodarone for VT.</li>
      <li><b>Arrest:</b> long CPR.</li>
      <li><b>Mimics:</b> mad honey, organophosphate, digoxin.</li></ul>`
  });
})();
