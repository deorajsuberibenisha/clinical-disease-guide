/* Clinical Quest cases, set 35 (17 Dec 2026): Grade-1 BHU cases, sixth set (band 2, diff 2) —
   lime in the eye, fever in a 5-week-old, amoebic dysentery, breastfeeding attachment,
   influenza in a pregnant woman.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Lime in the eye ===================== */
  add({
    id: "lime-eye-mason", chapter: "eye-injury", chapterTitle: "Eye injuries",
    title: "Lime in the eye", teaser: "A mason got slaked lime in his eye while white-washing. He's screwing it shut in pain. Wash first — ask later.", specialty: "Ophthalmology", hue: 180, level: 2, diff: 2, band: 2,
    badge: "Wash Before Words", diagnosis: "Alkali (lime) chemical eye injury",
    patient: "Man, 30 years", setting: "Grade 1 BHU, Punakha",
    vitals: { Pulse: "100", BP: "128/80" }, start: 50, target: 21,
    objectives: [
      { t: "Irrigate immediately", stages: [3, 4] },
      { t: "Assess and refer the damaged eye", stages: [5] },
      { t: "Recognise other eye emergencies", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "delay-wash", t: "Delaying irrigation for history or acuity." },
      { id: "short-wash", t: "Washing briefly without checking pH." },
      { id: "press-globe", t: "Pressing on a possible open globe." }
    ],
    intro: "<p>A 30-year-old mason got <b>slaked lime in his right eye</b> while white-washing a house 20 minutes ago. He is in severe pain with the eye screwed shut.</p>",
    stages: [
      { type: "history", q: "Ask (briefly, while preparing to wash).", items: [
        { t: "What chemical?", a: "<b>Slaked lime (white-wash).</b>", k: "key", why: "Alkali — deep, severe injury.", sec: "patho" },
        { t: "When?", a: "20 minutes ago; splashed with water at the site.", k: "key", why: "Every second of contact adds damage.", sec: "patho" },
        { t: "Goggles?", a: "No.", k: "ok", why: "Prevention.", sec: "presentation" }
      ] },
      { type: "exam", q: "Look (after starting irrigation).", items: [
        { t: "Fornices — evert lids", a: "<b>Lime particles under the upper lid.</b>", k: "key", why: "Retained particles keep burning.", sec: "manage" },
        { t: "Limbus and cornea", a: "<b>White limbus in one quadrant; hazy cornea.</b>", k: "key", why: "Limbal ischaemia = severe.", sec: "presentation" },
        { t: "Visual acuity (after washing)", a: "6/36 right, 6/6 left.", k: "ok", why: "Documented after irrigation.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "pH paper on the conjunctiva after washing", tier: 1, tat: 2, a: "<b>pH 9 after 15 minutes; 7.5 after 30.</b>", k: "key", why: "Wash until pH 7.0–7.5.", sec: "glance" },
        { t: "Full history and acuity before washing", tier: 1, tat: 15, a: "Delays washing.", k: "harm", why: "Wash first in chemical injury.", sec: "presentation" }
      ] },
      { type: "choose", tag: "First", q: "What do you do first?", sec: "glance",
        teach: "Chemical splash: irrigate immediately — tap water, saline or Ringer's lactate — at least 15 minutes and until pH is 7.0–7.5; anaesthetic drop if available; sweep the fornices. Washing comes before history, visual acuity or examination.",
        options: [
          { t: "Lie him down, anaesthetic drop if available, irrigate with saline or Ringer's lactate now", ok: true, why: "Alkali keeps penetrating until washed out.", ref: "Bhutan STG; AJGP 2022" },
          { t: "Check visual acuity first", ok: false, harm: 20, pit: "delay-wash", why: "In chemical injury wash first." },
          { t: "Pad the eye and refer", ok: false, harm: 25, pit: "delay-wash", why: "Every minute of contact adds damage." },
          { t: "Neutralise with vinegar", ok: false, harm: 20, why: "Never neutralise; irrigate with water or saline." }
        ] },
      { type: "choose", tag: "How long", q: "After 15 minutes the pH is still 9. What now?", sec: "manage", heal: 15,
        teach: "Irrigate at least 15 minutes, evert the lids and sweep out lime particles, check pH and repeat until 7.0–7.5.",
        options: [
          { t: "Evert lids, sweep out lime particles, keep irrigating and recheck pH until 7.0–7.5", ok: true, why: "Retained lime keeps the pH high.", ref: "AJGP 2022; chapter" },
          { t: "Stop — 15 minutes is enough", ok: false, harm: 20, pit: "short-wash", why: "Continue until the pH is normal." },
          { t: "Apply steroid drops and stop", ok: false, harm: 15, pit: "short-wash", why: "Irrigation isn't finished." },
          { t: "Patch the eye tightly", ok: false, harm: 15, why: "A tight patch traps lime particles." }
        ] },
      { type: "choose", tag: "Refer", q: "pH 7.5, white limbus in one quadrant, acuity 6/36. Next?", sec: "presentation",
        teach: "Limbal whitening and large epithelial defect after chemical injury = red flag: chloramphenicol ointment, no pad, urgent referral to the eye unit.",
        options: [
          { t: "Chloramphenicol ointment, no pad, urgent referral to the eye unit", ok: true, why: "Limbal ischaemia threatens sight.", ref: "Chapter; STG" },
          { t: "Home with drops", ok: false, harm: 20, why: "Limbal whitening is a red flag." },
          { t: "Tight pressure pad", ok: false, harm: 10, why: "No pad after chemical injury." },
          { t: "Review in a week", ok: false, harm: 20, why: "This eye needs same-day eye care." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is lime worse than acid?", sec: "patho",
        teach: "Alkali dissolves cell membranes and penetrates deeply; acid coagulates surface proteins. Limbal stem cell damage → failed healing, scarring, blindness.",
        options: [
          { t: "Alkali dissolves cell membranes and penetrates deep; acid coagulates the surface", ok: true, why: "Explains urgent, prolonged irrigation.", ref: "AJGP 2022" },
          { t: "Lime is hotter", ok: false, why: "The chemistry, not heat, causes damage." },
          { t: "Acid is always worse", ok: false, why: "Alkalis usually injure more deeply." },
          { t: "Lime is sterile", ok: false, why: "Irrelevant to the damage." }
        ] },
      { type: "choose", tag: "Hammer", scene: "<p><b>Another man</b> was hammering metal on metal; 'something flew in'. Tiny wound, peaked pupil.</p>", q: "What now?", sec: "presentation",
        teach: "Metal on metal → intraocular foreign body; peaked pupil points to the wound. Possible open globe: shield, no pressure, no ointment, nil by mouth, anti-emetic, antibiotic, tetanus, same-day ophthalmology.",
        options: [
          { t: "Possible open globe: rigid shield, no pressure or ointment, nil by mouth, tetanus, same-day referral", ok: true, why: "Pressure can extrude eye contents.", ref: "Bhutan STG; AJGP 2022" },
          { t: "Evert the lid to look", ok: false, harm: 20, pit: "press-globe", why: "Don't evert if open globe possible." },
          { t: "Chloramphenicol ointment and pad", ok: false, harm: 15, pit: "press-globe", why: "No ointment or pressure on an open globe." },
          { t: "Remove it with a needle", ok: false, harm: 25, why: "Intraocular — ophthalmologist only." }
        ] },
      { type: "choose", tag: "Blunt", scene: "<p><b>A boy</b> hit by a ball: blood level in the front of the eye.</p>", q: "Management?", sec: "glance",
        teach: "Hyphaema: head up, shield, paracetamol only — no aspirin or NSAIDs — and refer same day.",
        options: [
          { t: "Hyphaema: head up, shield, paracetamol (no NSAIDs), refer same day", ok: true, why: "Rebleeding and high pressure threaten sight.", ref: "Bhutan STG" },
          { t: "Ibuprofen for pain", ok: false, harm: 15, why: "NSAIDs raise rebleeding risk." },
          { t: "Home, it'll absorb", ok: false, harm: 15, why: "Needs same-day eye review." },
          { t: "Lie flat", ok: false, harm: 10, why: "Head up lets blood settle." }
        ] }
    ],
    debrief: `<ul><li><b>Chemical injury:</b> irrigate first — ≥15 min and until pH 7.0–7.5; evert lids and sweep fornices.</li>
      <li><b>Alkali (lime, fertiliser, cement)</b> penetrates deeper than acid.</li>
      <li><b>White limbus</b> → chloramphenicol, no pad, urgent eye referral.</li>
      <li><b>Open globe:</b> shield, no pressure, no ointment, nil by mouth, tetanus, same day.</li>
      <li><b>Hyphaema:</b> head up, shield, paracetamol only, refer.</li></ul>`
  });

  /* ===================== 2. Fever in a 5-week-old ===================== */
  add({
    id: "febinfant-5-weeks", chapter: "febinfant-child", chapterTitle: "Fever in Young Infants (Under 3 Months)",
    title: "Fever at five weeks", teaser: "A 5-week-old has a temperature of 38.6 °C and is feeding a little less. She looks well — but young infants can't show you where the infection is.", specialty: "Paediatrics", hue: 350, level: 2, diff: 2, band: 2,
    badge: "Every Febrile Infant Counts", diagnosis: "Febrile young infant with probable UTI",
    patient: "Girl, 5 weeks, 4.2 kg", setting: "Grade 1 BHU, Paro",
    vitals: { Temp: "38.6 °C", HR: "168", RR: "48", SpO2: "98%" }, start: 50, target: 24,
    objectives: [
      { t: "Take fever in a young infant seriously", stages: [3] },
      { t: "Check danger signs and act on PSBI", stages: [4, 5] },
      { t: "Know age thresholds and the ill infant", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "home-paracetamol", t: "Sending a febrile young infant home on paracetamol." },
      { id: "dose-error", t: "Dose errors." },
      { id: "miss-ill", t: "Delaying antibiotics in an ill infant." }
    ],
    intro: "<p>A 5-week-old (4.2 kg) has had <b>fever of 38.6 °C for 12 hours</b> and is <b>feeding a little less</b>. She looks well.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Feeding, wet nappies", a: "<b>Feeding a little less; nappies wet.</b>", k: "key", why: "Not feeding = danger sign.", sec: "presentation" },
        { t: "Convulsions, lethargy", a: "None.", k: "key", why: "WHO danger signs.", sec: "presentation" },
        { t: "Vaccines in last 48 h, overwrapping", a: "No recent vaccines; not overwrapped.", k: "ok", why: "Other causes of fever.", sec: "ddx" },
        { t: "Birth, maternal fever", a: "Term, uneventful.", k: "ok", why: "Early-onset risk.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine (undressed).", items: [
        { t: "Appearance: colour, tone, cry, responsiveness", a: "<b>Pink, good tone, alert.</b>", k: "key", why: "Well-appearing.", sec: "presentation" },
        { t: "Breathing, chest indrawing, fontanelle", a: "RR 48, no indrawing, fontanelle flat.", k: "key", why: "Danger signs and meningitis.", sec: "presentation" },
        { t: "Skin, rash, jaundice", a: "Normal.", k: "ok", why: "HSV vesicles, sepsis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests at the BHU.", items: [
        { t: "Urine dipstick (clean catch)", tier: 1, tat: 5, a: "<b>Leucocytes and nitrite positive.</b>", k: "key", why: "UTI is the commonest bacterial cause.", sec: "invest" },
        { t: "Bedside glucose", tier: 1, tat: 2, a: "4.8 mmol/L.", k: "ok", why: "Sick infant screen.", sec: "invest" }
      ] },
      { type: "choose", tag: "Serious?", q: "Why can't you treat this like an older child's fever?", sec: "glance",
        teach: "Young infants cannot localise infection; about 1 in 10 febrile infants has a bacterial infection — mostly UTI, sometimes bacteraemia or meningitis; they progress rapidly.",
        options: [
          { t: "About 1 in 10 has a bacterial infection, often hidden, and can deteriorate fast", ok: true, why: "So every febrile young infant needs assessment and referral.", ref: "AAP 2021; chapter" },
          { t: "Fever in babies is always teething", ok: false, harm: 15, pit: "home-paracetamol", why: "Teething doesn't happen at 5 weeks." },
          { t: "Well-looking infants are safe", ok: false, harm: 15, pit: "home-paracetamol", why: "A well appearance can mislead." },
          { t: "Only temperature over 40 matters", ok: false, harm: 10, why: "Any temperature of 38 °C or more counts." }
        ] },
      { type: "choose", tag: "Danger", q: "Which WHO danger signs define PSBI?", sec: "presentation",
        teach: "WHO danger signs: not feeding, convulsions, fast breathing 60+, severe chest indrawing, temperature 37.5+ or under 35.5, movement only when stimulated.",
        options: [
          { t: "Not feeding, convulsions, RR ≥ 60, severe indrawing, temperature ≥ 37.5 or < 35.5, moving only when stimulated", ok: true, why: "She has fever ≥ 37.5 — that alone is a PSBI sign.", ref: "WHO PSBI; Bhutan IMNCI" },
          { t: "Only convulsions", ok: false, why: "Fever alone counts in young infants." },
          { t: "Rash only", ok: false, why: "A rash alone is not a listed sign." },
          { t: "Crying", ok: false, why: "Crying alone is not a danger sign." }
        ] },
      { type: "choose", tag: "Act", q: "4.2 kg, fever, positive dipstick. What at the BHU?", sec: "manage", heal: 15,
        teach: "PSBI at health centres: pre-referral gentamicin 5 mg/kg IM (4.2 kg → 21 mg) + amoxicillin/ampicillin; refer for urine culture, blood culture, CRP and treatment (29–60 days with UTI: ceftriaxone then oral cefixime 10 days).",
        options: [
          { t: "Pre-referral gentamicin 21 mg (5 mg/kg) IM plus ampicillin/amoxicillin, keep warm and breastfeeding, refer", ok: true, why: "Starts treatment before the journey.", ref: "WHO PSBI; Bhutan IMNCI" },
          { t: "Paracetamol and review tomorrow", ok: false, harm: 25, pit: "home-paracetamol", why: "Febrile young infants need referral." },
          { t: "Gentamicin 210 mg IM", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 5 mg/kg is 21 mg." },
          { t: "Oral amoxicillin at home", ok: false, harm: 20, pit: "home-paracetamol", why: "She needs a hospital work-up." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do young infants progress quickly?", sec: "patho",
        teach: "Immature immunity, maternal-acquired organisms, non-specific signs → rapid progression to sepsis/meningitis.",
        options: [
          { t: "Immature immunity lets infection spread to blood and meninges with few signs", ok: true, why: "Explains low thresholds for action.", ref: "Chapter pathophysiology" },
          { t: "They have more fever receptors", ok: false, why: "Immature immunity is the reason." },
          { t: "Breast milk causes infection", ok: false, why: "Breast milk protects against infection." },
          { t: "They don't", ok: false, why: "They can deteriorate within hours." }
        ] },
      { type: "choose", tag: "Age", q: "At hospital, which infants need a full work-up including LP?", sec: "glance",
        teach: "Under 22 days: full work-up including LP; admit; IV antibiotics (ampicillin + gentamicin). 22–60 days: urine, blood culture, markers; LP by markers. Ill-appearing at any age: full work-up + antibiotics now.",
        options: [
          { t: "Under 22 days, or any ill-appearing infant", ok: true, why: "Highest risk of meningitis.", ref: "AAP 2021" },
          { t: "Only those with a rash", ok: false, why: "Age and appearance decide." },
          { t: "No infant ever", ok: false, harm: 15, why: "Young or ill infants need LP." },
          { t: "Every infant up to 1 year", ok: false, why: "Thresholds are by age and markers." }
        ] },
      { type: "choose", tag: "Ill", scene: "<p><b>Another infant</b>, 10 days old: grey, floppy, not feeding, temperature 35.2 °C.</p>", q: "What now?", sec: "manage",
        teach: "Ill-appearing or under 22 days: full work-up and antibiotics now; hypothermia (under 35.5) is a danger sign. At BHU: pre-referral gentamicin + ampicillin, warmth, urgent referral.",
        options: [
          { t: "Warm, pre-referral ampicillin + gentamicin IM, urgent referral", ok: true, why: "Low temperature and floppiness signal sepsis.", ref: "WHO PSBI" },
          { t: "Wait for fever before treating", ok: false, harm: 25, pit: "miss-ill", why: "Hypothermia is a sepsis sign too." },
          { t: "Paracetamol", ok: false, harm: 25, pit: "miss-ill", why: "She isn't febrile — she's septic." },
          { t: "Formula feed and observe", ok: false, harm: 20, pit: "miss-ill", why: "This infant needs antibiotics now." }
        ] }
    ],
    debrief: `<ul><li><b>Febrile young infants:</b> ~1 in 10 have bacterial infection (UTI most often).</li>
      <li><b>PSBI signs:</b> not feeding, convulsions, RR ≥ 60, severe indrawing, temperature ≥ 37.5 or &lt; 35.5, moves only when stimulated.</li>
      <li><b>BHU:</b> pre-referral gentamicin 5 mg/kg IM + ampicillin/amoxicillin; refer.</li>
      <li><b>Hospital:</b> &lt; 22 days or ill → full work-up with LP and IV antibiotics.</li>
      <li><b>Hypothermia</b> is a danger sign too.</li></ul>`
  });

  /* ===================== 3. Amoebic dysentery ===================== */
  add({
    id: "amoebic-dysentery", chapter: "amoebiasis", chapterTitle: "Amoebiasis (Amoebic Dysentery)",
    title: "Blood and mucus for two weeks", teaser: "A farmer has had bloody, mucusy stools on and off for two weeks with cramps but little fever. Not every bloody diarrhoea is Shigella.", specialty: "Primary care", hue: 120, level: 2, diff: 2, band: 2,
    badge: "Cysts Aren't Disease", diagnosis: "Amoebic colitis",
    patient: "Man, 42 years", setting: "Grade 1 BHU",
    vitals: { Temp: "37.6 °C", Pulse: "88", BP: "120/76" }, start: 55, target: 139,
    objectives: [
      { t: "Tell amoebic from bacterial dysentery", stages: [3] },
      { t: "Treat with metronidazole and a luminal agent", stages: [4, 5] },
      { t: "Recognise liver abscess", stages: [7] }
    ],
    pitfalls: [
      { id: "cysts-equal-disease", t: "Treating cysts alone as disease." },
      { id: "alcohol-metro", t: "Not warning about alcohol with metronidazole." },
      { id: "miss-liver", t: "Missing an amoebic liver abscess." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 42-year-old farmer has had <b>bloody, mucusy stools on and off for 2 weeks</b> with cramps. Little fever. He drinks untreated stream water.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset and fever", a: "<b>Gradual over 2 weeks; mild fever.</b>", k: "key", why: "Amoebic is gradual with less fever than Shigella.", sec: "overview" },
        { t: "Water and food", a: "<b>Untreated stream water.</b>", k: "key", why: "Faecal–oral spread.", sec: "overview" },
        { t: "Right upper pain, shoulder pain?", a: "None.", k: "key", why: "Liver abscess.", sec: "presentation" },
        { t: "Alcohol use", a: "Drinks ara most evenings.", k: "ok", why: "Metronidazole interaction.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Mild lower abdominal tenderness; liver not tender.</b>", k: "key", why: "Colitis; no liver abscess.", sec: "presentation" },
        { t: "Hydration", a: "Mildly dry.", k: "ok", why: "Fluids.", sec: "manage" },
        { t: "Right lower mass", a: "None.", k: "ok", why: "Amoeboma.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Stool microscopy (fresh, repeated)", tier: 2, tat: 120, a: "<b>Trophozoites with ingested red cells; few pus cells.</b>", k: "key", why: "Trophozoites with RBCs suggest E. histolytica.", sec: "invest" },
        { t: "Cysts only on one sample", tier: 2, tat: 120, a: "Can't tell E. histolytica from E. dispar.", k: "low", why: "Cysts alone don't prove disease.", sec: "glance" }
      ] },
      { type: "choose", tag: "Which?", q: "Gradual bloody mucus stools, mild fever, trophozoites with red cells, few pus cells.", sec: "ddx",
        teach: "Shigellosis: acute, high fever, many pus cells. Amoebic: gradual, less fever, stools lack many white cells; trophozoites with RBCs. Only 10–20% infected with E. histolytica become ill; E. dispar (harmless) is ~10× more common — 'cysts seen' ≠ amoebiasis.",
        options: [
          { t: "Amoebic colitis", ok: true, why: "Gradual course, trophozoites with RBCs, few pus cells.", ref: "Merck; CDC; Bhutan STG §8.2.1" },
          { t: "Shigella dysentery", ok: false, why: "Shigella is acute with many pus cells." },
          { t: "Haemorrhoids", ok: false, why: "Mucus and diarrhoea point to colitis." },
          { t: "Ulcerative colitis — start steroids", ok: false, harm: 20, why: "Steroids in amoebic colitis can cause perforation." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 10,
        teach: "Bhutan STG: metronidazole 400 mg 8-hourly × 5 days (500–750 mg TDS × 7–10 days if severe); then a luminal agent (paromomycin, diloxanide) where available to clear cysts. No alcohol with metronidazole.",
        options: [
          { t: "Metronidazole 400 mg 8-hourly for 5 days, no alcohol; luminal agent afterwards where available", ok: true, why: "Kills tissue trophozoites; luminal drug clears cysts.", ref: "Bhutan STG §8.2.1; Merck" },
          { t: "Metronidazole 4,000 mg 8-hourly", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 400 mg." },
          { t: "Metronidazole with his usual ara", ok: false, harm: 15, pit: "alcohol-metro", why: "Disulfiram-like reaction with alcohol." },
          { t: "Loperamide only", ok: false, harm: 15, why: "Never with bloody diarrhoea." }
        ] },
      { type: "choose", tag: "Cysts", scene: "<p><b>A well schoolteacher</b> had a routine stool test: 'amoeba cysts seen'. No symptoms.</p>", q: "What does this mean?", sec: "glance",
        teach: "Microscopy can't tell E. histolytica from harmless E. dispar; most infections are asymptomatic cyst passage. Antigen/PCR distinguishes species.",
        options: [
          { t: "Cysts alone don't prove amoebiasis — likely harmless E. dispar; treat only if E. histolytica confirmed or symptomatic", ok: true, why: "Avoids needless metronidazole.", ref: "CDC; Merck" },
          { t: "Treat with metronidazole for 10 days", ok: false, harm: 10, pit: "cysts-equal-disease", why: "The cysts are probably harmless E. dispar." },
          { t: "Admit for IV treatment", ok: false, harm: 15, pit: "cysts-equal-disease", why: "He's well and needs no admission." },
          { t: "Colonoscopy", ok: false, harm: 10, why: "Colonoscopy is not indicated." }
        ] },
      { type: "choose", tag: "Why?", q: "How does amoeba reach the liver?", sec: "patho",
        teach: "Swallowed cysts → trophozoites in colon; some invade the colon wall (flask-shaped ulcers) → portal vein → liver abscess.",
        options: [
          { t: "Trophozoites invade the colon wall and travel up the portal vein to the liver", ok: true, why: "Explains liver abscess after colitis.", ref: "Merck" },
          { t: "Through the skin", ok: false, why: "Spread is faecal–oral, then portal." },
          { t: "Via the lungs", ok: false, why: "Spread is by the portal vein to the liver." },
          { t: "It can't", ok: false, why: "Liver abscess is the commonest extra-intestinal form." }
        ] },
      { type: "choose", tag: "Liver", scene: "<p><b>A 38-year-old man</b>: fever, sweats, right upper pain spreading to the right shoulder, tender liver; no jaundice.</p>", q: "What do you suspect?", sec: "presentation",
        teach: "Liver abscess: right upper pain → right shoulder, fever, sweats, weight loss, tender liver; jaundice unusual; men 7–9:1. STG: ultrasound (and chest X-ray). Treat with metronidazole; refer.",
        options: [
          { t: "Amoebic liver abscess — refer for ultrasound and metronidazole", ok: true, why: "Classic presentation in a man.", ref: "Merck; Bhutan STG" },
          { t: "Muscle strain", ok: false, harm: 15, pit: "miss-liver", why: "Fever and tender liver point to abscess." },
          { t: "Gallstones — antacid", ok: false, harm: 15, pit: "miss-liver", why: "Misses a treatable abscess." },
          { t: "Viral hepatitis — rest", ok: false, harm: 15, pit: "miss-liver", why: "No jaundice; localised tenderness." }
        ] }
    ],
    debrief: `<ul><li><b>Amoebic colitis:</b> gradual bloody mucus stools, less fever, few pus cells; trophozoites with RBCs.</li>
      <li><b>Cysts alone</b> are usually harmless E. dispar.</li>
      <li><b>Metronidazole 400 mg 8-hourly × 5 days</b> (no alcohol), then a luminal agent if available.</li>
      <li><b>Never steroids</b> before excluding amoebae.</li>
      <li><b>Liver abscess:</b> fever, RUQ → shoulder pain, tender liver → ultrasound, metronidazole, refer.</li></ul>`
  });

  /* ===================== 4. Breastfeeding attachment ===================== */
  add({
    id: "breastfeeding-cracked", chapter: "breastfeeding", chapterTitle: "Breastfeeding Support & Common Problems",
    title: "Cracked nipples and 'no milk'", teaser: "A first-time mother's nipples bleed, her baby has lost 9% of birth weight, and her mother-in-law has started formula. Watch a feed — the answer is in the latch.", specialty: "Obstetrics", hue: 320, level: 2, diff: 2, band: 2,
    badge: "Chin to Breast", diagnosis: "Poor attachment with reduced milk removal",
    patient: "Woman, 23 years, baby 5 days old", setting: "Grade 1 BHU, Paro",
    vitals: { "Baby weight": "-9% of birth weight", "Wet nappies": "4/day" }, start: 55, target: 26,
    objectives: [
      { t: "Assess a breastfeed properly", stages: [3] },
      { t: "Fix attachment and protect supply", stages: [4, 5] },
      { t: "Give correct advice for special situations", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "push-formula", t: "Advising formula top-ups as the fix." },
      { id: "prelacteal", t: "Recommending prelacteal feeds." },
      { id: "miss-weight", t: "Ignoring poor weight gain." }
    ],
    intro: "<p>Pem, a first-time mother, brings her <b>5-day-old</b>: her <b>nipples are cracked and bleeding</b> and she believes she has 'no milk'. Her mother-in-law has started bottles of formula.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "How often does the baby feed? Other drinks?", a: "<b>6 times a day; formula bottles twice.</b>", k: "key", why: "Too few feeds and top-ups reduce supply.", sec: "glance" },
        { t: "Pain during feeds", a: "<b>Severe pain throughout.</b>", k: "key", why: "Pain suggests poor attachment.", sec: "presentation" },
        { t: "Wet nappies", a: "4 a day.", k: "key", why: "Fewer than 6 after day 5 = not enough.", sec: "glance" },
        { t: "Mother's HIV status", a: "Negative at ANC.", k: "ok", why: "Bhutan HIV rule.", sec: "glance" }
      ] },
      { type: "exam", q: "Watch a feed (IMNCI).", items: [
        { t: "Attachment", a: "<b>Small mouth, chin off the breast, more areola below.</b>", k: "key", why: "Poor attachment.", sec: "presentation" },
        { t: "Position", a: "Baby's body turned away; neck twisted.", k: "key", why: "Poor position.", sec: "presentation" },
        { t: "Baby's mouth", a: "No thrush; tongue moves freely.", k: "ok", why: "Thrush or tongue-tie.", sec: "presentation" },
        { t: "Breasts", a: "Cracked nipples; no lumps.", k: "ok", why: "Mastitis check.", sec: "presentation" }
      ] },
      { type: "tests", q: "Measure.", items: [
        { t: "Weigh the baby and plot", tier: 1, tat: 5, a: "<b>9% below birth weight.</b>", k: "key", why: "Should regain birth weight by 10–14 days.", sec: "glance" },
        { t: "Blood tests on the baby", tier: 2, tat: 120, a: "Not needed.", k: "low", why: "The problem is attachment.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Problem", q: "Painful feeds, cracked nipples, small mouth, chin off breast, 6 feeds/day. Cause?", sec: "presentation",
        teach: "Good attachment: mouth wide open, lower lip turned out, chin touching breast, more areola above than below. Poor attachment causes sore nipples, engorgement, unsettled baby, low supply, poor weight gain.",
        options: [
          { t: "Poor attachment and too few feeds reducing milk removal", ok: true, why: "This matches every finding.", ref: "Bhutan IMNCI; WHO" },
          { t: "She truly can't make milk", ok: false, harm: 10, pit: "push-formula", why: "Low supply is usually from poor removal." },
          { t: "Baby allergic to breast milk", ok: false, why: "Not a real condition here." },
          { t: "Normal; pain is expected", ok: false, harm: 10, why: "Breastfeeding shouldn't hurt with good attachment." }
        ] },
      { type: "choose", tag: "Fix", q: "What do you do?", sec: "manage", heal: 15,
        teach: "Help position tummy-to-tummy, head-neck-body in line; wait for a wide mouth, chin into the breast. Feed 8+ times in 24 h (she fed 10–12); expressed milk on nipples; reduce formula gradually; skin-to-skin.",
        options: [
          { t: "Re-position tummy-to-tummy, wide mouth, chin into the breast; feed 8–12 times a day; expressed milk on nipples; taper formula", ok: true, why: "Good attachment ends pain and builds supply.", ref: "Bhutan IMNCI; WHO 2017" },
          { t: "Switch to formula until nipples heal", ok: false, harm: 15, pit: "push-formula", why: "Formula reduces demand and supply." },
          { t: "Nipple cream and same technique", ok: false, harm: 10, why: "Poor attachment is the cause." },
          { t: "Feed every 4 hours by the clock", ok: false, harm: 10, why: "Responsive feeding, 8+ times a day." }
        ] },
      { type: "choose", tag: "Enough?", q: "How will she know the baby is getting enough?", sec: "glance",
        teach: "Feeds 8 or more times in 24 h; 6 or more wet nappies a day after day 5; regains birth weight by 10–14 days.",
        options: [
          { t: "8+ feeds a day, 6+ wet nappies after day 5, back to birth weight by 10–14 days", ok: true, why: "Objective signs reassure and guide.", ref: "Bhutan IMNCI" },
          { t: "Breasts feel full", ok: false, why: "Breast fullness isn't a reliable sign." },
          { t: "Baby sleeps a lot", ok: false, harm: 10, pit: "miss-weight", why: "Sleepy babies may be underfed." },
          { t: "Baby cries less with formula", ok: false, harm: 10, pit: "push-formula", why: "Doesn't measure breastfeeding." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do formula top-ups make 'no milk' worse?", sec: "patho",
        teach: "Baby sucks → prolactin makes milk, oxytocin lets it down; more effective emptying → more milk. Poor attachment, few feeds, formula top-ups, pain or stress → less emptying → less milk.",
        options: [
          { t: "Less sucking and emptying signals the breast to make less milk", ok: true, why: "Milk supply follows demand.", ref: "Chapter" },
          { t: "Formula poisons milk", ok: false, why: "Supply-demand is the mechanism." },
          { t: "It doesn't", ok: false, why: "Formula top-ups reduce supply." },
          { t: "Formula makes babies allergic", ok: false, why: "Not the reason supply falls." }
        ] },
      { type: "choose", tag: "Newborn", q: "Her sister will deliver soon. What should happen in the first hour?", sec: "glance",
        teach: "Skin-to-skin and breastfeed within 1 hour; no prelacteal feeds — no sugar water, honey, butter or water (Bhutan IMNCI, WHO).",
        options: [
          { t: "Skin-to-skin and breastfeed within 1 hour; no honey, butter, sugar water or water", ok: true, why: "Early feeding protects the baby and starts supply.", ref: "WHO 2017; Bhutan IMNCI" },
          { t: "Give honey first for strength", ok: false, harm: 15, pit: "prelacteal", why: "No prelacteal feeds; honey risks botulism." },
          { t: "Butter on the tongue", ok: false, harm: 15, pit: "prelacteal", why: "No prelacteal feeds, including butter." },
          { t: "Wait 3 days for milk to come in", ok: false, harm: 15, why: "Colostrum is the first food." }
        ] },
      { type: "choose", tag: "HIV", scene: "<p><b>Another mother</b> living with HIV asks about breastfeeding.</p>", q: "Bhutan's advice?", sec: "glance",
        teach: "Bhutan HIV rule: mothers living with HIV are advised not to breastfeed; the government supplies formula for 2 years.",
        options: [
          { t: "Bhutan advises not to breastfeed; the government supplies formula for 2 years", ok: true, why: "National policy where safe formula is provided.", ref: "Chapter Bhutan note" },
          { t: "Breastfeed exclusively as usual", ok: false, harm: 10, why: "Bhutan's national policy differs." },
          { t: "Mixed feeding", ok: false, harm: 15, why: "Mixed feeding carries the highest transmission risk." },
          { t: "No advice; it's her choice alone", ok: false, harm: 5, why: "Counsel with national policy." }
        ] }
    ],
    debrief: `<ul><li><b>Watch a feed:</b> wide mouth, lower lip out, chin on breast, more areola above; tummy-to-tummy, head-neck-body in line.</li>
      <li><b>Most problems</b> (sore nipples, 'no milk', poor gain) come from poor attachment or too few feeds.</li>
      <li><b>Enough milk:</b> 8+ feeds, 6+ wet nappies after day 5, birth weight back by 10–14 days.</li>
      <li><b>Formula top-ups reduce supply</b> — fix attachment instead.</li>
      <li><b>First hour:</b> skin-to-skin, breastfeed, no prelacteal feeds. HIV: Bhutan supplies formula.</li></ul>`
  });

  /* ===================== 5. Influenza in pregnancy ===================== */
  add({
    id: "flu-pregnant", chapter: "influenza", chapterTitle: "Influenza (Seasonal Flu)",
    title: "Flu at twenty-eight weeks", teaser: "Sudden fever, aches and dry cough in a pregnant woman during a flu outbreak. Most people get better — she is high risk.", specialty: "Medicine", hue: 200, level: 2, diff: 2, band: 2,
    badge: "Treat the High-Risk", diagnosis: "Seasonal influenza in pregnancy",
    patient: "Woman, 27 years, 28 weeks pregnant", setting: "Grade 1 BHU",
    vitals: { Temp: "38.9 °C", Pulse: "106", RR: "20", SpO2: "97%" }, start: 55, target: 21,
    objectives: [
      { t: "Recognise influenza and high-risk groups", stages: [3, 4] },
      { t: "Give antivirals early via referral when needed", stages: [5] },
      { t: "Spot complications and prevent", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "wait-test", t: "Waiting for a test before antivirals in high-risk patients." },
      { id: "abx-flu", t: "Antibiotics for uncomplicated flu." },
      { id: "miss-pneumonia", t: "Missing pneumonia." }
    ],
    intro: "<p>A 27-year-old at <b>28 weeks</b> has had <b>sudden fever, aches and a dry cough</b> for 1 day. Many people in her village have flu.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Onset and symptoms", a: "<b>Sudden fever, chills, aches, dry cough, headache.</b>", k: "key", why: "Typical influenza.", sec: "presentation" },
        { t: "Breathlessness, chest pain, blood in sputum?", a: "None.", k: "key", why: "Pneumonia.", sec: "presentation" },
        { t: "Flu vaccine this season?", a: "<b>No.</b>", k: "key", why: "Pregnant women are offered it in Bhutan.", sec: "glance" },
        { t: "Fetal movements", a: "Normal.", k: "ok", why: "Fetal wellbeing.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest, SpO₂", a: "<b>Clear; SpO₂ 97%.</b>", k: "key", why: "No pneumonia yet.", sec: "invest" },
        { t: "Neck, rash", a: "Supple; no rash.", k: "ok", why: "Meningitis, dengue mimic.", sec: "ddx" },
        { t: "Fetal heart", a: "148.", k: "ok", why: "Fetal wellbeing.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Rapid antigen test", tier: 2, tat: 30, a: "Negative.", k: "low", why: "Low sensitivity — a negative doesn't exclude flu.", sec: "invest" },
        { t: "Clinical diagnosis in an outbreak", tier: 1, tat: 2, a: "<b>Influenza-like illness during an outbreak.</b>", k: "key", why: "Don't wait for tests in high-risk patients.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Sudden fever, aches, dry cough during an outbreak; antigen test negative.", sec: "presentation",
        teach: "Influenza: sudden fever, chills, prostration, dry cough, headache, aches 1–4 days after exposure. Rapid antigen tests miss cases — a negative doesn't exclude flu.",
        options: [
          { t: "Influenza — a negative rapid antigen test doesn't exclude it", ok: true, why: "Typical illness in an outbreak.", ref: "WHO; Merck" },
          { t: "Common cold", ok: false, why: "Colds are milder, no prostration." },
          { t: "Not flu — the test was negative", ok: false, harm: 15, pit: "wait-test", why: "Antigen tests have low sensitivity." },
          { t: "Bacterial pneumonia", ok: false, why: "Her chest is clear on examination." }
        ] },
      { type: "choose", tag: "Risk", q: "Who is at high risk from influenza?", sec: "glance",
        teach: "High risk: under 5, 65 and over, pregnancy, chronic disease, immunosuppression (WHO).",
        options: [
          { t: "Pregnant women, under-5s, over-65s, chronic disease, immunosuppressed", ok: true, why: "She is high risk because she's pregnant.", ref: "WHO; CDC" },
          { t: "Only the elderly", ok: false, why: "Pregnancy is high risk too." },
          { t: "Only those with pneumonia", ok: false, why: "Risk groups are defined beforehand." },
          { t: "Nobody — flu is mild", ok: false, harm: 10, why: "Hundreds of thousands die yearly." }
        ] },
      { type: "choose", tag: "Antiviral", q: "Oseltamivir isn't stocked at the BHU. What do you do?", sec: "manage", heal: 10,
        teach: "High risk or seriously ill: start oseltamivir as soon as flu is suspected — don't wait for a test or withhold after 48 h (CDC). 75 mg twice daily × 5 days; preferred in pregnancy at the same dose. Oseltamivir is not on NEML 2025 — supply through the programme or referral hospitals.",
        options: [
          { t: "Arrange oseltamivir 75 mg twice daily for 5 days through the programme or referral hospital without waiting for a test; paracetamol and fluids", ok: true, why: "Early antivirals cut complications in pregnancy.", ref: "CDC 2024; chapter" },
          { t: "Wait for a PCR result", ok: false, harm: 15, pit: "wait-test", why: "Don't delay in high-risk patients." },
          { t: "Amoxicillin for flu", ok: false, harm: 10, pit: "abx-flu", why: "Antibiotics don't treat a virus." },
          { t: "Aspirin for fever", ok: false, harm: 10, why: "Paracetamol is the antipyretic in pregnancy." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does flu sometimes become pneumonia?", sec: "patho",
        teach: "Virus infects airway lining; most recover in 1–2 weeks; some develop viral or bacterial pneumonia or ARDS.",
        options: [
          { t: "The virus damages airway lining, allowing viral or bacterial pneumonia", ok: true, why: "Explains watching for worsening.", ref: "Merck" },
          { t: "Cold weather", ok: false, why: "Airway damage is the mechanism." },
          { t: "Flu vaccine", ok: false, why: "Vaccines prevent, not cause." },
          { t: "Fever itself", ok: false, why: "Airway damage and infection." }
        ] },
      { type: "choose", tag: "Worse", scene: "<p><b>Day 5</b>: she was improving, then fever and cough return; breathless, SpO₂ 92%, crackles.</p>", vitals: { SpO2: "92%", RR: "28" }, q: "What now?", sec: "presentation",
        teach: "Bacterial superinfection: fever and cough return after initial improvement. Pneumonia: worsening cough, breathlessness, crackles. Refer for oxygen, chest X-ray, antibiotics and antivirals.",
        options: [
          { t: "Probable secondary pneumonia: oxygen and urgent referral", ok: true, why: "Hypoxia in pregnancy threatens mother and fetus.", ref: "Merck; chapter" },
          { t: "Cough syrup and rest", ok: false, harm: 25, pit: "miss-pneumonia", why: "Hypoxia needs referral, not syrup." },
          { t: "It's just flu — wait", ok: false, harm: 20, pit: "miss-pneumonia", why: "Return of fever after improvement is a warning." },
          { t: "Steroids", ok: false, harm: 10, why: "Steroids are not the treatment." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention?", sec: "glance",
        teach: "Bhutan EPI gives seasonal influenza vaccine to pregnant women, health workers, chronic disease, elderly and others; yearly.",
        options: [
          { t: "Yearly flu vaccine — offered free to pregnant women in Bhutan", ok: true, why: "Protects mother and baby.", ref: "Bhutan EPI; WHO" },
          { t: "Vaccine is unsafe in pregnancy", ok: false, harm: 15, why: "Inactivated flu vaccine is recommended in pregnancy." },
          { t: "Antibiotics every winter", ok: false, harm: 10, pit: "abx-flu", why: "Antibiotics don't prevent flu." },
          { t: "Nothing works", ok: false, why: "Yearly vaccination works." }
        ] }
    ],
    debrief: `<ul><li><b>Flu:</b> sudden fever, aches, dry cough; rapid antigen tests miss cases.</li>
      <li><b>High risk:</b> pregnancy, &lt; 5, ≥ 65, chronic disease, immunosuppressed.</li>
      <li><b>Oseltamivir 75 mg BD × 5 days</b> early for high-risk — don't wait for tests (supply via programme/referral).</li>
      <li><b>Warning:</b> fever returning after improvement, breathlessness → pneumonia → refer.</li>
      <li><b>Yearly vaccine</b> for pregnant women and other risk groups.</li></ul>`
  });
})();
