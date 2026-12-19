/* Clinical Quest cases, set 274 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — teeth and mouth 2.
   Irreversible pulpitis in a patient demanding antibiotics, a child's one-sided smelly nose (halitosis from a foreign
   body), gum swelling in a young man that is leukaemia (not phenytoin), a tongue laceration after a seizure, and
   bleeding after extraction on warfarin followed by a dry socket. Every finding, threshold and dose is taken from the
   named chapter (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Toothache ===================== */
  add({
    id: "toothache-lingering-pulpitis-no-antibiotic", chapter: "toothache", chapterTitle: "Toothache and dental infection — all ages",
    title: "He wants antibiotics for his tooth", teaser: "A 32-year-old man has 3 days of throbbing pain in a lower molar that lingers long after cold drinks and keeps him awake. No swelling or fever. He took amoxicillin left over from his wife and wants a full course. The dentist can see him tomorrow.", specialty: "Dental / Primary care", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Antibiotics Don't Fix Pulp", diagnosis: "Irreversible pulpitis",
    patient: "Man, 32", setting: "BHU / district hospital OPD",
    vitals: { Temp: "36.8 °C", Swelling: "none", Trismus: "none", "Tap test": "mildly tender" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Pain persists until definitive dental treatment; unnecessary antibiotics add resistance." },
    objectives: [
      { t: "Classify the pain", stages: [3, 4] },
      { t: "Right treatment", stages: [5, 6] },
      { t: "When antibiotics", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "Unneeded antibiotics." },
      { id: "redflag", t: "Missing a red flag." }
    ],
    intro: "<p>Throbbing molar pain that <b>lingers after cold</b>, no swelling or fever; <b>wants antibiotics</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain pattern, triggers, swelling, fever, swallowing, breathing", a: "<b>Spontaneous throbbing, wakes him; cold pain lingers for minutes; no swelling, fever, trismus or difficulty swallowing or breathing.</b>", k: "key", min: 1, why: "Lingering or spontaneous pain = irreversible pulpitis; check red flags.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Teeth, gums, swelling, trismus, floor of mouth", a: "<b>Deep caries in lower right first molar; mildly tender to tap; no gum swelling or fluctuance; no trismus; floor of mouth soft.</b>", k: "key", min: 1, why: "Examine teeth, gums, swelling, trismus, floor of mouth.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Dental X-ray by the dental team", tier: 2, tat: 60, a: "<b>Deep caries near the pulp; no periapical abscess.</b>", k: "key", why: "Dental X-ray is done by the dental team.", sec: "invest" }
      ] },
      { type: "choose", tag: "Type", q: "Which cause?", sec: "glance",
        teach: "Reversible pulpitis: brief pain with cold/sweets, stops when stimulus removed. Irreversible pulpitis: pain lingers after stimulus, or spontaneous, throbbing. Abscess: constant, tender to tap, swelling.",
        options: [
          { t: "Irreversible pulpitis", ok: true, why: "Lingering and spontaneous throbbing pain.", ref: "Toothache chapter [2]" },
          { t: "Reversible pulpitis", ok: false, harm: 10, why: "Reversible pain stops when the stimulus is removed." },
          { t: "Periapical abscess with cellulitis", ok: false, harm: 15, pit: "abx", why: "No swelling, fluctuance or fever." },
          { t: "Maxillary sinusitis", ok: false, harm: 10, why: "That affects several upper teeth." }
        ] },
      { type: "choose", tag: "Antibiotics?", q: "A full amoxicillin course?", sec: "manage",
        teach: "Antibiotics only for infection beyond the pulp (abscess, cellulitis) or when the dentist cannot see the patient soon; definitive care: drainage, root canal or extraction — antibiotics do not cure a dead tooth.",
        options: [
          { t: "No — pulpitis needs the dentist (root canal or extraction), not antibiotics", ok: true, why: "Antibiotics don't treat pulpitis.", ref: "Toothache chapter [2]" },
          { t: "Yes, amoxicillin for 2 weeks", ok: false, harm: 20, pit: "abx", why: "No infection beyond the pulp." },
          { t: "Metronidazole plus amoxicillin", ok: false, harm: 20, pit: "abx", why: "Antibiotics won't cure the pulp." },
          { t: "Continue his wife's leftovers", ok: false, harm: 20, pit: "abx", why: "Unprescribed, unneeded antibiotics." }
        ] },
      { type: "choose", tag: "Pain", multi: true, q: "Tonight's pain relief — select all.", sec: "drugs",
        teach: "Analgesia: paracetamol (STG 250–1,000 mg as needed), ibuprofen; warm salt-water rinses; cold compress for swelling; dental nerve block by trained staff for severe pain.",
        options: [
          { t: "Paracetamol (up to 1,000 mg per dose) and/or ibuprofen", ok: true, why: "The STG analgesic advice.", ref: "Toothache chapter [1][2]" },
          { t: "Warm salt-water rinses", ok: true, why: "Listed self-care in the STG.", ref: "Toothache chapter [1]" },
          { t: "Dental nerve block by trained staff if severe", ok: true, why: "A nerve block is listed for severe pain.", ref: "Toothache chapter [1][2]" },
          { t: "Paracetamol 10,000 mg", ok: false, harm: 30, why: "Tenfold the 1,000 mg maximum dose." }
        ] },
      { type: "choose", tag: "Definitive", q: "Why must he see the dentist tomorrow?", sec: "patho",
        teach: "Caries reaches the pulp → pulpitis → necrosis → periapical abscess → spread (facial cellulitis, Ludwig, neck spaces, sinus, cavernous sinus).",
        options: [
          { t: "Untreated pulpitis progresses to necrosis, abscess and spreading infection", ok: true, why: "The chapter's path of spread.", ref: "Toothache chapter" },
          { t: "It always resolves alone", ok: false, harm: 15, why: "Pulpitis progresses without treatment." },
          { t: "Only cosmetic reasons", ok: false, harm: 10, why: "Infection risk is the reason." },
          { t: "The dentist will prescribe more antibiotics", ok: false, harm: 15, pit: "abx", why: "Definitive treatment is dental." }
        ] },
      { type: "choose", tag: "Red flags", scene: "<p>Two days later his <b>jaw is swollen, he has fever 38.6 °C, the floor of his mouth is raised and he struggles to swallow</b>.</p>", q: "Now?", sec: "ddx",
        teach: "Red flags: fever, floor-of-mouth swelling (Ludwig angina), trismus, cavernous sinus signs, difficulty breathing/swallowing → emergency admission, airway, IV antibiotics, surgery.",
        options: [
          { t: "Emergency — Ludwig angina: airway, IV antibiotics, surgery", ok: true, why: "Floor-of-mouth swelling with fever is an emergency.", ref: "Toothache chapter [2]" },
          { t: "Oral amoxicillin and review in a week", ok: false, harm: 30, pit: "redflag", why: "Airway risk needs emergency care." },
          { t: "Salt-water rinses", ok: false, harm: 30, pit: "redflag", why: "Misses a life-threatening infection." },
          { t: "Book a routine dental filling", ok: false, harm: 30, pit: "redflag", why: "This is now an emergency." }
        ] }
    ],
    debrief: `<ul><li>Reversible pulpitis: brief pain; <b>irreversible: lingering or spontaneous throbbing</b>.</li>
      <li><b>Antibiotics don't cure pulpitis or a dead tooth</b> — dentist: root canal or extraction.</li>
      <li>Antibiotics (amoxicillin 8-hourly 5 days, STG) only for spread beyond the pulp or if a dentist is unavailable.</li>
      <li>Red flags: fever, floor-of-mouth swelling, trismus, eye signs, airway → emergency.</li></ul>`
  });

  /* ===================== 2. Halitosis ===================== */
  add({
    id: "halitosis-child-one-nostril-foreign-body", chapter: "halitosis", chapterTitle: "Halitosis — Bad Breath",
    title: "A 4-year-old with terrible breath", teaser: "A mother brings her 4-year-old because his breath smells foul for 3 weeks despite brushing. She noticed a smelly green discharge from his right nostril only. Two antibiotic courses for 'sinusitis' haven't helped. Her own mother, 66, smokes and drinks and has bad breath with a sore on the side of her tongue.", specialty: "ENT / Paediatrics", hue: 150, level: 3, diff: 5, band: 6,
    badge: "Smell Nose vs Mouth", diagnosis: "Nasal foreign body (grandmother: suspected oral cancer)",
    patient: "Boy, 4 (and grandmother, 66)", setting: "ENT OPD, regional referral hospital",
    vitals: { Discharge: "right only, green", Fever: "none", "Breath": "worse from nose", Teeth: "clean" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A retained foreign body (especially a battery) causes damage; a cancer grows." },
    objectives: [
      { t: "Locate the source", stages: [3, 4] },
      { t: "Treat", stages: [5, 6] },
      { t: "Red flags", stages: [7] }
    ],
    pitfalls: [
      { id: "abx", t: "More antibiotics without a cause." },
      { id: "cancer", t: "Missing oral cancer." }
    ],
    intro: "<p>Foul breath with <b>one-sided green nasal discharge</b> in a 4-year-old.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, discharge side, objects, cough, fever", a: "<b>3 weeks; right nostril only; plays with beads; no cough or fever; two antibiotic courses failed.</b>", k: "key", min: 1, why: "One-sided purulent nasal discharge in a child suggests a foreign body.", sec: "presentation" }
      ] },
      { type: "exam", q: "Smell test and examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth breath vs nose breath; nose, tonsils, teeth", a: "<b>Odour worse from the nose than the mouth; right nostril: foul discharge with a bead visible; teeth and tonsils healthy.</b>", k: "key", min: 1, why: "Worse from nose → nose/sinus source.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Anterior rhinoscopy", tier: 1, tat: 10, a: "<b>Plastic bead in right nasal cavity.</b>", k: "key", why: "Nasal foreign body is a listed nose cause in children.", sec: "invest" }
      ] },
      { type: "choose", tag: "Source", q: "Where is the odour from?", sec: "glance",
        teach: "Smell mouth breath then nose breath. Worse from mouth → oral; worse from nose → nose/sinus; both → systemic or lung. ~85% oral overall. Nose: sinusitis, nasal foreign body (children), nasopharyngeal cancer.",
        options: [
          { t: "Nose — nasal foreign body", ok: true, why: "Worse from the nose with one-sided discharge.", ref: "Halitosis chapter (Merck)" },
          { t: "Tongue coating", ok: false, harm: 10, why: "Odour is worse from the nose." },
          { t: "Diabetic ketoacidosis", ok: false, harm: 10, why: "DKA smells sweet and fruity." },
          { t: "Lung abscess", ok: false, harm: 10, why: "There is no cough or fever." }
        ] },
      { type: "choose", tag: "Treat", q: "Next?", sec: "manage",
        teach: "Treat the cause: remove a nasal foreign body.",
        options: [
          { t: "Remove the foreign body", ok: true, why: "Treat the cause, as the chapter advises.", ref: "Halitosis chapter (Merck)" },
          { t: "A third antibiotic course", ok: false, harm: 20, pit: "abx", why: "Antibiotics don't remove the bead." },
          { t: "Mouthwash", ok: false, harm: 15, pit: "abx", why: "The odour source is the nose." },
          { t: "Tooth brushing advice only", ok: false, harm: 15, why: "His teeth are healthy and clean." }
        ] },
      { type: "choose", tag: "Oral", multi: true, q: "For oral halitosis in adults — select all correct.", sec: "drugs",
        teach: "About 85% oral: tongue coating most common, gingivitis, periodontitis. Dentist; brushing, flossing, tongue cleaning; chlorhexidine, cetylpyridinium or zinc rinses as extras (chlorhexidine stains teeth brown). Stop smoking and doma.",
        options: [
          { t: "Tongue coating is the commonest source", ok: true, why: "Tongue coating was 43% in the Belgian series.", ref: "Halitosis chapter (Bollen 2012)" },
          { t: "Brush, floss, and clean the back of the tongue daily", ok: true, why: "The chapter's daily hygiene routine.", ref: "Halitosis chapter" },
          { t: "Chlorhexidine rinse as an extra (stains teeth brown)", ok: true, why: "Listed rinse with its side effect.", ref: "Halitosis chapter (Bollen)" },
          { t: "Mouthwash alone without brushing is enough", ok: false, harm: 10, why: "Benefit is limited without brushing." }
        ] },
      { type: "choose", tag: "Systemic", q: "A mousy musty breath odour suggests?", sec: "ddx",
        teach: "DKA: sweet fruity; liver failure: mousy, musty (foetor hepaticus); kidney failure: urine/ammonia; trimethylaminuria: fishy.",
        options: [
          { t: "Liver failure (foetor hepaticus)", ok: true, why: "The chapter's systemic odour table.", ref: "Halitosis chapter" },
          { t: "Kidney failure", ok: false, harm: 10, why: "Kidney failure smells of urine or ammonia." },
          { t: "DKA", ok: false, harm: 10, why: "DKA smells sweet and fruity." },
          { t: "Trimethylaminuria", ok: false, harm: 10, why: "Trimethylaminuria smells fishy." }
        ] },
      { type: "choose", tag: "Grandmother", q: "The grandmother's bad breath with a tongue sore?", sec: "populations",
        teach: "Red flags: fever; purulent discharge or sputum; visible or palpable mouth lesion. Necrotic oral cancer — older smoker or drinker. Ulcer not healing in 2 weeks → biopsy.",
        options: [
          { t: "Red flag — examine and refer for biopsy (possible oral cancer)", ok: true, why: "A mouth lesion in an older smoker-drinker is a red flag.", ref: "Halitosis chapter (Merck)" },
          { t: "Mouthwash and review in 6 months", ok: false, harm: 30, pit: "cancer", why: "Mouthwash delays cancer diagnosis." },
          { t: "Antifungal only", ok: false, harm: 20, pit: "cancer", why: "Doesn't address a possible cancer." },
          { t: "Reassure — common in older people", ok: false, harm: 25, pit: "cancer", why: "A visible lesion needs assessment." }
        ] }
    ],
    debrief: `<ul><li>~85% oral (tongue coating commonest). <b>Smell mouth vs nose</b> to locate the source.</li>
      <li>Child with <b>one-sided foul discharge = nasal foreign body</b> — remove it.</li>
      <li>Brush, floss, clean tongue; rinses as extras; stop smoking and doma.</li>
      <li>Red flags: fever, purulent discharge/sputum, <b>visible mouth lesion</b>.</li></ul>`
  });

  /* ===================== 3. Gingival enlargement ===================== */
  add({
    id: "gums-20y-bleeding-fever-leukaemia", chapter: "gingival-enlargement", chapterTitle: "Gingival Enlargement (Gum Overgrowth)",
    title: "Swollen bleeding gums and bruises", teaser: "A 20-year-old man on phenytoin for epilepsy has 3 weeks of swollen, painful, bleeding gums, fever, tiredness and bruises on his legs. A clinic blamed phenytoin and advised better brushing.", specialty: "Haematology / Dental", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Gums Can Show Leukaemia", diagnosis: "Acute leukaemia with gingival infiltration",
    patient: "Man, 20", setting: "Medical OPD, JDWNRH",
    vitals: { Temp: "38.2 °C", Pallor: "marked", Bruises: "legs", Gums: "engorged, bleeding" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Acute leukaemia with fever can kill quickly from sepsis or bleeding." },
    objectives: [
      { t: "Don't blame the drug", stages: [3, 4] },
      { t: "Act", stages: [5, 6] },
      { t: "Drug-induced", stages: [7] }
    ],
    pitfalls: [
      { id: "drug", t: "Blaming phenytoin." },
      { id: "delay", t: "Delay." }
    ],
    intro: "<p>Engorged, <b>painful, bleeding gums</b> with <b>fever, pallor and bruising</b> — on phenytoin.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset, pain, bleeding, fever, bruising, drug duration", a: "<b>Rapid onset over 3 weeks; painful bleeding gums; fevers; tired; bruises; phenytoin unchanged for 4 years with no prior gum problem.</b>", k: "key", min: 1, why: "Leukaemia: swollen painful bleeding gums with fever, pallor, bruising; may be first sign.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Gums, mucosa, skin, nodes, spleen", a: "<b>Engorged, oedematous, bleeding gums; oral petechiae; pallor; leg bruises; cervical nodes; spleen tip palpable.</b>", k: "key", min: 1, why: "Engorged oedematous painful bleeding gums differ from firm pale drug overgrowth.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC and blood film urgently", tier: 1, tat: 60, a: "<b>WBC 86 ×10⁹/L with blasts; Hb 7.1; platelets 18.</b>", k: "key", why: "Exclude leukaemia urgently.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Drug or disease?", sec: "ddx",
        teach: "Drug-induced: diffuse, firm, relatively avascular, painless, little inflammation, starts at papillae. Leukaemic infiltration: engorged, oedematous, painful, bleeding — may be first sign.",
        options: [
          { t: "Leukaemic gum infiltration — painful, bleeding, with fever and bruising", ok: true, why: "Engorged painful bleeding gums with systemic signs.", ref: "Gingival chapter [2]" },
          { t: "Phenytoin overgrowth", ok: false, harm: 30, pit: "drug", why: "Drug overgrowth is firm, pale and painless." },
          { t: "Plaque gingivitis", ok: false, harm: 20, pit: "drug", why: "Doesn't explain fever, bruises and spleen." },
          { t: "Scurvy", ok: false, harm: 10, why: "Blasts on the film confirm leukaemia." }
        ] },
      { type: "choose", tag: "Act", q: "Next?", sec: "manage",
        teach: "Systemic: treat leukaemia. STANDARD (not in chapter): febrile leukaemia → urgent haematology admission.",
        options: [
          { t: "Urgent admission under haematology (fever, low platelets)", ok: true, why: "STANDARD (not in chapter): febrile acute leukaemia is an emergency." },
          { t: "Better brushing and review in a month", ok: false, harm: 30, pit: "delay", why: "Delay risks sepsis or bleeding." },
          { t: "Gingivectomy", ok: false, harm: 30, pit: "delay", why: "Surgery with platelets 18 is dangerous." },
          { t: "Stop phenytoin", ok: false, harm: 25, pit: "drug", why: "Risks seizures; doesn't treat leukaemia." }
        ] },
      { type: "choose", tag: "Systemic", multi: true, q: "Systemic causes of gum enlargement not to miss — select all.", sec: "glance",
        teach: "Leukaemia, scurvy (bleeding gums, petechiae), Crohn (cobblestone), uncontrolled diabetes.",
        options: [
          { t: "Leukaemia", ok: true, why: "May be the first sign of leukaemia.", ref: "Gingival chapter [2]" },
          { t: "Scurvy", ok: true, why: "Bleeding gums with petechiae in scurvy.", ref: "Gingival chapter [2]" },
          { t: "Crohn disease (cobblestone)", ok: true, why: "Granulomatous gums during Crohn flares.", ref: "Gingival chapter [2]" },
          { t: "Myopia", ok: false, harm: 10, why: "Not a cause of gum enlargement." }
        ] },
      { type: "choose", tag: "Drugs", q: "Which medicines cause gum overgrowth?", sec: "drugs",
        teach: "Phenytoin, valproate, ciclosporin, nifedipine and other calcium channel blockers, high-dose oral contraceptives.",
        options: [
          { t: "Phenytoin, valproate, ciclosporin, calcium channel blockers, high-dose OCP", ok: true, why: "The chapter's list of causative drugs.", ref: "Gingival chapter [1]" },
          { t: "Paracetamol", ok: false, harm: 10, why: "Not a cause of gum overgrowth." },
          { t: "Amoxicillin", ok: false, harm: 10, why: "Not a listed causative drug." },
          { t: "Metformin", ok: false, harm: 10, why: "Not a listed causative drug." }
        ] },
      { type: "choose", tag: "Drug-induced", scene: "<p>A <b>58-year-old on nifedipine</b> has firm, pale, painless gum overgrowth starting at the papillae; bloods normal.</p>", q: "Plan?", sec: "populations",
        teach: "Drug-induced: substitute the drug where possible (with the prescriber); else improved home care and cleaning at least every 3 months; gingivectomy if function/hygiene affected; recurrence if drug and plaque persist.",
        options: [
          { t: "Ask the prescriber to switch drug; scaling, strict hygiene, cleaning at least 3-monthly", ok: true, why: "The chapter's drug-induced plan.", ref: "Gingival chapter [1][2]" },
          { t: "Stop nifedipine yourself without replacement", ok: false, harm: 20, why: "Change with the prescriber to keep BP controlled." },
          { t: "Gingivectomy alone and continue as before", ok: false, harm: 15, why: "Recurs if drug and plaque persist." },
          { t: "Urgent bone marrow biopsy", ok: false, harm: 10, why: "Bloods are normal; classic drug pattern." }
        ] }
    ],
    debrief: `<ul><li>Drug overgrowth (phenytoin, valproate, ciclosporin, CCBs, high-dose OCP): <b>firm, pale, painless</b>, starts at papillae.</li>
      <li><b>Engorged, painful, bleeding gums + fever/pallor/bruising = leukaemia</b> — may be the first sign; urgent FBC/film.</li>
      <li>Others: scurvy, Crohn, diabetes, pregnancy tumour.</li>
      <li>Drug-induced: switch with prescriber, scaling, 3-monthly cleaning, gingivectomy if needed.</li></ul>`
  });

  /* ===================== 4. Tongue laceration ===================== */
  add({
    id: "tongue-seizure-gaping-laceration-repair", chapter: "tongue-disorders", chapterTitle: "Tongue Disorders — Colour Changes, Sore Tongue and Tongue Injury",
    title: "A bitten tongue after a seizure", teaser: "A 19-year-old had a generalised seizure and bit her tongue. There is a 2.5 cm gaping laceration on the side of the tongue, oozing. She is now alert and breathing comfortably. Her mother asks whether it needs stitches.", specialty: "Emergency / Oral surgery", hue: 340, level: 3, diff: 5, band: 6,
    badge: "Gaping Over 2 cm", diagnosis: "Tongue laceration needing repair",
    patient: "Woman, 19", setting: "Emergency department, regional referral hospital",
    vitals: { Laceration: "2.5 cm, gaping", Bleeding: "oozing", Airway: "clear", GCS: "15" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Large tongue wounds bleed and heal poorly without repair." },
    objectives: [
      { t: "Assess", stages: [3, 4] },
      { t: "Repair", stages: [5, 6] },
      { t: "Other tongue clues", stages: [7] }
    ],
    pitfalls: [
      { id: "airway", t: "Ignoring airway risk." },
      { id: "wrong", t: "Wrong repair decisions." }
    ],
    intro: "<p>A <b>2.5 cm gaping</b> lateral tongue laceration after a seizure.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Seizure, airway, bleeding, other injuries, immunity", a: "<b>Known epilepsy, missed doses; bleeding slowing; breathing fine; no other injuries; not immunocompromised.</b>", k: "key", min: 1, why: "Major tongue wounds threaten the airway; immunocompromise changes antibiotic need.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wound size, shape, depth, bleeding, teeth", a: "<b>2.5 cm gaping lateral laceration, not through-and-through; oozing; teeth intact; floor of mouth normal.</b>", k: "key", min: 1, why: "Size, gaping, flap, bleeding guide repair.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Clinical assessment", tier: 1, tat: 5, a: "<b>Meets repair criteria: gaping and > 2 cm.</b>", k: "key", why: "Repair criteria come from the examination.", sec: "invest" }
      ] },
      { type: "choose", tag: "Repair?", q: "Stitch it?", sec: "manage",
        teach: "Most heal by secondary intention. Repair if: avulsion/partial amputation, persistent bleeding, bisecting/gaping/U-shaped/large flap, > 2 cm (smaller if the tip is split).",
        options: [
          { t: "Yes — gaping and over 2 cm", ok: true, why: "Meets the chapter's repair criteria.", ref: "Tongue chapter [3]" },
          { t: "No — all tongue wounds heal alone", ok: false, harm: 20, pit: "wrong", why: "Gaping wounds over 2 cm need repair." },
          { t: "Only if over 10 cm", ok: false, harm: 15, pit: "wrong", why: "The repair threshold is 2 cm." },
          { t: "Glue it", ok: false, harm: 15, pit: "wrong", why: "Not the described technique." }
        ] },
      { type: "choose", tag: "Bleeding", q: "Major bleeding with airway risk would mean?", sec: "ddx",
        teach: "Compress bleeding with gauze; major bleeding or airway risk → operating room.",
        options: [
          { t: "Operating room repair with airway protection", ok: true, why: "The chapter's rule for major bleeding.", ref: "Tongue chapter [3]" },
          { t: "Repair in the waiting area", ok: false, harm: 25, pit: "airway", why: "Airway risk needs theatre." },
          { t: "Send home with gauze", ok: false, harm: 30, pit: "airway", why: "Major bleeding risks the airway." },
          { t: "Ignore", ok: false, harm: 30, pit: "airway", why: "Airway compromise can be fatal." }
        ] },
      { type: "choose", tag: "Technique", multi: true, q: "Repair technique — select all.", sec: "drugs",
        teach: "Assistant holds tongue with gauze; lidocaine 1–2% with epinephrine infiltration or nerve block; irrigate < 100 mL saline avoiding aspiration; excise devitalised tissue. Soft diet, rinse after meals, review ~48 h; antibiotics only if contaminated or immunocompromised.",
        options: [
          { t: "Lidocaine 1–2% with epinephrine infiltration or nerve block", ok: true, why: "The chapter's anaesthesia.", ref: "Tongue chapter [3]" },
          { t: "Irrigate with less than 100 mL saline, avoiding aspiration", ok: true, why: "This is the listed irrigation limit.", ref: "Tongue chapter [3]" },
          { t: "Soft diet, rinse after meals, review at about 48 h", ok: true, why: "This is the listed aftercare.", ref: "Tongue chapter [3]" },
          { t: "Routine antibiotics for everyone", ok: false, harm: 15, pit: "wrong", why: "Only if contaminated or immunocompromised." }
        ] },
      { type: "choose", tag: "Seizure", q: "What else does she need?", sec: "populations",
        teach: "Bite marks after seizure. STANDARD (not in chapter): review antiepileptic adherence.",
        options: [
          { t: "Review her epilepsy treatment and adherence", ok: true, why: "STANDARD (not in chapter): missed doses caused the seizure." },
          { t: "Nothing else", ok: false, harm: 15, why: "The seizure cause should be addressed." },
          { t: "Stop all antiepileptics", ok: false, harm: 25, why: "Would cause more seizures." },
          { t: "Pull her teeth to prevent future bites", ok: false, harm: 25, why: "Pulling teeth is grossly inappropriate." }
        ] },
      { type: "choose", tag: "Colour", q: "A child with fever and a strawberry tongue?", sec: "glance",
        teach: "Strawberry tongue with fever in a child: scarlet fever, Kawasaki, MIS-C. Pale smooth: iron/B12. Magenta: B12. Persistent white/red patch or non-healing ulcer > 2 weeks: biopsy.",
        options: [
          { t: "Think scarlet fever, Kawasaki or MIS-C", ok: true, why: "The chapter's strawberry tongue causes.", ref: "Tongue chapter [1]" },
          { t: "Iron deficiency", ok: false, harm: 10, why: "Iron deficiency gives a pale smooth tongue." },
          { t: "Geographic tongue — reassure", ok: false, harm: 15, why: "Fever with strawberry tongue needs assessment." },
          { t: "Amalgam tattoo", ok: false, harm: 10, why: "That's a focal blue-black mark." }
        ] }
    ],
    debrief: `<ul><li>Most tongue wounds heal alone; <b>repair if avulsion, persistent bleeding, gaping/bisecting/flap, &gt; 2 cm</b>.</li>
      <li>Major bleeding/airway risk → theatre.</li>
      <li>Lidocaine with epinephrine; irrigate &lt; 100 mL; soft diet; review 48 h; antibiotics only if contaminated/immunocompromised.</li>
      <li>Strawberry tongue + fever: scarlet fever, Kawasaki, MIS-C; persistent white/red patch → biopsy.</li></ul>`
  });

  /* ===================== 5. Post-extraction ===================== */
  add({
    id: "extraction-warfarin-ooze-then-dry-socket", chapter: "postextraction-problems", chapterTitle: "Problems After Tooth Extraction — Bleeding, Swelling, Dry Socket",
    title: "Bleeding after the extraction", teaser: "A 60-year-old woman on warfarin for atrial fibrillation had a lower molar removed this morning. The socket is still oozing tonight with a large loose clot. She has been spitting and rinsing repeatedly. She asks whether to stop warfarin.", specialty: "Dental / Medicine", hue: 10, level: 3, diff: 5, band: 6,
    badge: "Bite for an Hour", diagnosis: "Post-extraction bleeding on warfarin (later: dry socket)",
    patient: "Woman, 60", setting: "Emergency department, district hospital",
    vitals: { Bleeding: "oozing", Clot: "large, loose", BP: "138/82", INR: "to check" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Ongoing bleeding or stopping warfarin each carry risk." },
    objectives: [
      { t: "Stop the bleeding", stages: [3, 4] },
      { t: "Warfarin and advice", stages: [5, 6] },
      { t: "Dry socket", stages: [7] }
    ],
    pitfalls: [
      { id: "warfarin", t: "Stopping warfarin wrongly." },
      { id: "rinse", t: "Wrong aftercare." }
    ],
    intro: "<p>Oozing socket with a <b>loose 'liver clot'</b> on <b>warfarin</b>; repeated spitting and rinsing.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Time, medicines, INR, aftercare, other bleeding", a: "<b>Extraction this morning; warfarin for AF, last INR 2.6 a month ago; spitting and rinsing; no other bleeding; no liver disease.</b>", k: "key", min: 1, why: "Review anticoagulants, INR; spitting and rinsing dislodge clots.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Socket, clot, other sites", a: "<b>Large loose clot over the socket with oozing beneath; no other bleeding.</b>", k: "key", min: 1, why: "A large loose liver clot sits over an oozing socket.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "INR", tier: 1, tat: 30, a: "<b>INR 2.8 (in her target range).</b>", k: "key", why: "INR if on warfarin.", sec: "invest" }
      ] },
      { type: "choose", tag: "First", q: "First step?", sec: "manage",
        teach: "Remove excess loose clot; folded gauze or moistened tea bag; bite firmly 1 hour without checking; repeat 2–3 times. Still bleeding: LA with adrenaline, curette, irrigate, suture, haemostatic (oxidised cellulose, gelatin, collagen).",
        options: [
          { t: "Clear the loose clot, folded gauze, bite firmly for 1 hour without checking", ok: true, why: "The chapter's first-line pressure method.", ref: "Postextraction chapter [1]" },
          { t: "Give vitamin K straight away", ok: false, harm: 20, pit: "warfarin", why: "Local measures first; INR is in range." },
          { t: "Check the socket every 2 minutes", ok: false, harm: 15, pit: "rinse", why: "Bite for 1 hour without checking." },
          { t: "Rinse vigorously", ok: false, harm: 15, pit: "rinse", why: "Rinsing dislodges the clot." }
        ] },
      { type: "choose", tag: "Still bleeding", q: "Still oozing after 3 rounds of pressure?", sec: "manage",
        teach: "Still bleeding: local anaesthetic with adrenaline, curette the clot, irrigate with saline, suture; pack haemostatic agent.",
        options: [
          { t: "LA with adrenaline, curette, irrigate, suture and pack a haemostatic agent", ok: true, why: "This is the chapter's next step.", ref: "Postextraction chapter [1]" },
          { t: "Stop warfarin for a week", ok: false, harm: 20, pit: "warfarin", why: "Local measures control minor procedure bleeding." },
          { t: "Send home to keep biting", ok: false, harm: 15, why: "Persistent bleeding needs suturing." },
          { t: "Fresh frozen plasma at once", ok: false, harm: 15, pit: "warfarin", why: "Not needed when local measures work." }
        ] },
      { type: "choose", tag: "Warfarin", q: "Should she stop warfarin?", sec: "drugs",
        teach: "Continue anticoagulants/antiplatelets for minor procedures; decide with prescriber for major surgery.",
        options: [
          { t: "No — continue warfarin for minor dental procedures", ok: true, why: "The chapter advises continuing anticoagulants.", ref: "Postextraction chapter [1]" },
          { t: "Stop it for 2 weeks", ok: false, harm: 25, pit: "warfarin", why: "Raises stroke risk in AF." },
          { t: "Double the dose", ok: false, harm: 25, pit: "warfarin", why: "Doubling would worsen the bleeding." },
          { t: "Switch to aspirin", ok: false, harm: 20, pit: "warfarin", why: "Aspirin is not a suitable switch in AF." }
        ] },
      { type: "choose", tag: "Aftercare", multi: true, q: "Aftercare advice — select all.", sec: "manage",
        teach: "No spitting, rinsing, smoking or alcohol for 24 h; head raised; ice pack. Ice 25 min every 1–2 h on day 1. Swelling still increasing after day 3 → infection, see dentist.",
        options: [
          { t: "No spitting, rinsing, smoking or alcohol for 24 h", ok: true, why: "The STG aftercare advice.", ref: "Postextraction chapter [2]" },
          { t: "Head raised; ice pack on the cheek", ok: true, why: "Listed aftercare measures.", ref: "Postextraction chapter [1][2]" },
          { t: "Return if swelling still increases after day 3", ok: true, why: "Rising swelling after day 3 suggests infection.", ref: "Postextraction chapter [1]" },
          { t: "Smoke to calm her nerves", ok: false, harm: 20, pit: "rinse", why: "Smoking suction dislodges the clot." }
        ] },
      { type: "choose", tag: "Dry socket", scene: "<p>On <b>day 3</b> she returns with throbbing pain radiating to the ear, foul taste and an empty grey socket; no fever.</p>", q: "Diagnosis and treatment?", sec: "populations",
        teach: "Dry socket: pain from day 2–3 radiating to the ear, bad taste, empty socket; lower molars; smokers, OCP. Saline irrigation, medicated dressing (eugenol/anaesthetic) changed every 1–3 days, NSAID, review 24 h.",
        options: [
          { t: "Dry socket — saline irrigation, medicated dressing changed every 1–3 days, analgesic, review in 24 h", ok: true, why: "The chapter's dry-socket care.", ref: "Postextraction chapter [1]" },
          { t: "Osteomyelitis — long-term antibiotics", ok: false, harm: 15, why: "Osteomyelitis is weeks later with fever." },
          { t: "Ludwig angina — emergency", ok: false, harm: 10, why: "No floor-of-mouth swelling." },
          { t: "Pack the socket and never review", ok: false, harm: 15, why: "Dressings need changing every 1–3 days." }
        ] }
    ],
    debrief: `<ul><li>Bleeding: clear loose clot, gauze/tea bag, <b>bite 1 hour without checking</b> ×2–3; then LA + suture + haemostatic.</li>
      <li><b>Continue warfarin</b> for minor procedures; check INR.</li>
      <li>No spitting, rinsing, smoking or alcohol 24 h; ice; rising swelling after day 3 = infection.</li>
      <li>Dry socket day 2–3: irrigate, medicated dressing every 1–3 days, analgesia, review 24 h.</li></ul>`
  });
})();
