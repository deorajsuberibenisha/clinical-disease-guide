/* Clinical Quest cases, set 32 (17 Dec 2026): Grade-1 BHU cases, third set (band 2, diff 2) —
   scrub typhus in a child, hornet swarm, leprosy, mad honey, a child who is a TB contact.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Scrub typhus in a child ===================== */
  add({
    id: "scrub-child-sarpang", chapter: "scrub-child", chapterTitle: "Scrub Typhus & Rickettsial Fevers — Children",
    title: "Seven days of fever, a hidden scab", teaser: "A 4-year-old from Sarpang still has fever after amoxicillin. Puffy face, big liver — undress him fully and look under the waistband.", specialty: "Paediatrics", hue: 90, level: 2, diff: 2, band: 2,
    badge: "Undress and Look", diagnosis: "Scrub typhus with eschar",
    patient: "Boy, 4 years, 15 kg", setting: "Grade 1 BHU, Sarpang",
    vitals: { Temp: "39.2 °C", Pulse: "128", RR: "28", SpO2: "97%" }, start: 55, target: 25,
    objectives: [
      { t: "Suspect scrub typhus and find the eschar", stages: [3] },
      { t: "Give doxycycline by weight, whatever the age", stages: [4, 5] },
      { t: "Recognise danger signs and prevent", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "no-doxy-child", t: "Withholding doxycycline because he is a child." },
      { id: "wrong-abx", t: "Relying on amoxicillin, cephalosporins or quinolones." },
      { id: "miss-danger", t: "Keeping a child with danger signs at the BHU." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 4-year-old (15 kg) from a farming family in Sarpang has had <b>fever for 7 days despite amoxicillin</b>. It is September.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Where does he play?", a: "<b>On the grass near the cardamom plot.</b>", k: "key", why: "Chigger exposure.", sec: "overview" },
        { t: "Fever pattern, response to amoxicillin", a: "<b>Daily high fever; no change on amoxicillin.</b>", k: "key", why: "Classic referral story.", sec: "presentation" },
        { t: "Breathing, drowsiness, seizures, urine", a: "None; passing urine well.", k: "key", why: "Danger signs.", sec: "presentation" },
        { t: "Travel to malarious areas", a: "None.", k: "ok", why: "Malaria mimic.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine (undress fully).", items: [
        { t: "Skin folds, waistband, groin, armpits, behind ears", a: "<b>A small black scab under the left waistband.</b>", k: "key", why: "Eschar — often hidden in children.", sec: "glance" },
        { t: "Face, liver, spleen, nodes", a: "<b>Puffy face; liver 4 cm, spleen 2 cm; tender left groin nodes.</b>", k: "key", why: "Typical in children (capillary leak).", sec: "presentation" },
        { t: "SpO₂, perfusion, neck", a: "97%; warm; neck supple.", k: "key", why: "No danger signs.", sec: "presentation" },
        { t: "Red eyes, cracked lips, hand swelling", a: "None.", k: "ok", why: "Kawasaki mimic.", sec: "ddx" }
      ] },
      { type: "tests", q: "What can you do here?", items: [
        { t: "Malaria RDT", tier: 1, tat: 15, a: "Negative.", k: "ok", why: "Mimic.", sec: "invest" },
        { t: "Weigh the child", tier: 1, tat: 2, a: "<b>15 kg.</b>", k: "key", why: "Doxycycline by weight.", sec: "drugs" },
        { t: "Scrub RDT at the district hospital", tier: 3, tat: 240, a: "May be negative in the first week.", k: "low", why: "Don't wait — treat on suspicion.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fever 7 days, eschar, puffy face, hepatosplenomegaly, nodes. What?", sec: "glance",
        teach: "Suspect scrub typhus: fever 5 days or more (any duration with an eschar), nodes, hepatosplenomegaly, facial or leg puffiness, rash; monsoon to autumn. Eschar sites in children: nappy area, groin, armpit, behind ears, scalp, waistband, umbilicus.",
        options: [
          { t: "Scrub typhus — treat on suspicion", ok: true, why: "Eschar plus typical features in season.", ref: "Bhutan Zoonotic Guidelines 2025" },
          { t: "Nephrotic syndrome", ok: false, why: "Fever and eschar point to scrub typhus." },
          { t: "Viral fever — more amoxicillin", ok: false, harm: 15, pit: "wrong-abx", why: "Amoxicillin doesn't treat Orientia." },
          { t: "Kawasaki disease", ok: false, why: "No red eyes or lips; eschar present." }
        ] },
      { type: "choose", tag: "Treat", q: "He weighs 15 kg. Treatment?", sec: "manage", heal: 15,
        teach: "Doxycycline 2.2 mg/kg twice daily (100 mg if over 45 kg) for 5–7 days at any age: 15 kg → 33 mg — disperse a 100 mg tablet in 10 mL water and give 3.3 mL twice daily. Should be afebrile within 2 days. Alternative: azithromycin 10 mg/kg daily.",
        options: [
          { t: "Doxycycline 33 mg (2.2 mg/kg) twice daily — 3.3 mL of a 100 mg tablet in 10 mL — for 5–7 days", ok: true, why: "Short-course doxycycline is safe at any age.", ref: "Bhutan Zoonotic Guidelines 2025" },
          { t: "No doxycycline — he is under 8", ok: false, harm: 20, pit: "no-doxy-child", why: "Short courses don't stain teeth; it's first choice at all ages." },
          { t: "Doxycycline 330 mg twice daily", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 2.2 mg/kg is 33 mg." },
          { t: "Ciprofloxacin", ok: false, harm: 15, pit: "wrong-abx", why: "No fluoroquinolones in children (Bhutan 2025)." }
        ] },
      { type: "choose", tag: "Fear", q: "His mother worries doxycycline will stain his teeth. What do you say?", sec: "drugs",
        teach: "Doxycycline is the drug of choice for all ages with weight-based doses; a short course does not stain teeth. Azithromycin is the alternative.",
        options: [
          { t: "Short courses don't stain teeth; doxycycline is the best treatment at every age", ok: true, why: "Reassurance improves adherence.", ref: "Bhutan Zoonotic Guidelines 2025; AAP" },
          { t: "Agree and give amoxicillin again", ok: false, harm: 15, pit: "wrong-abx", why: "Amoxicillin fails in scrub typhus." },
          { t: "Use chloramphenicol first", ok: false, harm: 10, why: "Last resort only (marrow toxicity)." },
          { t: "Wait for the teeth to come in", ok: false, harm: 15, why: "Delay risks complications." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does scrub typhus cause a puffy face and big liver?", sec: "patho",
        teach: "Mite bite → eschar → nodes; vasculitis → fever, rash, hepatosplenomegaly, capillary leak (puffy face, oedema). Untreated: pneumonitis, myocarditis, meningoencephalitis, AKI, shock.",
        options: [
          { t: "Vasculitis makes vessels leak and enlarges liver and spleen", ok: true, why: "Explains oedema and danger of overload.", ref: "Chapter pathophysiology" },
          { t: "Kidney failure only", ok: false, why: "Capillary leak, not kidney failure." },
          { t: "Allergy to the mite", ok: false, why: "It's an infection, not allergy." },
          { t: "Too much fluid intake", ok: false, why: "Vasculitis, not fluid intake, causes it." }
        ] },
      { type: "choose", tag: "Danger", scene: "<p><b>Another child</b> with scrub typhus: drowsy, SpO₂ 90%, fast breathing, cold hands.</p>", q: "What now?", sec: "presentation",
        teach: "Danger signs — admit: SpO₂ under 94%, fast breathing, indrawing; drowsiness, seizures, neck stiffness; poor perfusion; low urine output, jaundice, bleeding; unable to drink. BHU: doxycycline by weight on suspicion; refer danger signs. Severe: doxycycline + azithromycin 7–10 days.",
        options: [
          { t: "Oxygen, first doxycycline dose, urgent referral for severe scrub typhus", ok: true, why: "Hypoxia, drowsiness and poor perfusion need hospital care.", ref: "Bhutan Zoonotic Guidelines 2025" },
          { t: "Treat at home", ok: false, harm: 25, pit: "miss-danger", why: "Danger signs need admission." },
          { t: "Large fluid boluses before transfer", ok: false, harm: 15, why: "Capillary leak and pneumonitis — avoid overload." },
          { t: "Wait for an RDT", ok: false, harm: 20, pit: "miss-danger", why: "Treat and refer now; don't wait for a test." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention advice for the family?", sec: "glance",
        teach: "Rest babies on a mat rather than on grass; clothing covering arms and legs; clear grass around the home; seek care early for fever.",
        options: [
          { t: "Mats instead of grass for children, covered clothing, early care for fever", ok: true, why: "Reduces chigger bites and delays.", ref: "Bhutan Zoonotic Guidelines 2025" },
          { t: "Weekly doxycycline for the family", ok: false, why: "Not recommended routinely." },
          { t: "Nothing can prevent it", ok: false, why: "Simple measures like mats do help." },
          { t: "Avoid all outdoor play forever", ok: false, why: "Unrealistic; mats and clothing suffice." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect</b> fever ≥5 days (any duration with an eschar), nodes, big liver/spleen, puffy face — June to November.</li>
      <li><b>Undress fully:</b> waistband, groin, armpits, behind ears, nappy area.</li>
      <li><b>Doxycycline 2.2 mg/kg BD × 5–7 days at any age</b>; azithromycin alternative; no quinolones in children.</li>
      <li><b>Danger signs</b> → refer; severe = doxycycline + azithromycin; careful fluids.</li>
      <li><b>Prevent:</b> mats, covered clothing, early care.</li></ul>`
  });

  /* ===================== 2. Hornet swarm ===================== */
  add({
    id: "hornet-swarm-dagana", chapter: "insect-stings", chapterTitle: "Bee, Wasp & Hornet Stings",
    title: "Sixty hornet stings", teaser: "A girl attacked by a hornet swarm while collecting firewood is vomiting and passing cola-coloured urine. Two dangers: allergy and venom load.", specialty: "Emergency", hue: 45, level: 2, diff: 2, band: 2,
    badge: "Two Dangers", diagnosis: "Mass hornet envenomation with rhabdomyolysis/haemolysis",
    patient: "Girl, 9 years, 25 kg", setting: "Grade 1 BHU, Dagana",
    vitals: { Pulse: "118", BP: "100/64", RR: "24", SpO2: "97%" }, start: 50, target: 23,
    objectives: [
      { t: "Separate anaphylaxis from venom toxicity", stages: [3] },
      { t: "Treat mass envenomation and refer", stages: [4, 5] },
      { t: "Treat anaphylaxis and local reactions correctly", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "miss-toxic", t: "Sending home a child with many stings." },
      { id: "late-adrenaline", t: "Delaying IM adrenaline in anaphylaxis." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 9-year-old (25 kg) was <b>attacked by a hornet swarm</b> while collecting firewood 3 hours ago. About <b>60 stings</b>. She is vomiting and her urine is <b>cola-coloured</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "How many stings, when?", a: "<b>About 60, 3 hours ago.</b>", k: "key", why: "Venom load decides toxicity.", sec: "glance" },
        { t: "Hives, lip swelling, wheeze, faint?", a: "<b>None.</b>", k: "key", why: "No anaphylaxis.", sec: "presentation" },
        { t: "Urine colour and amount", a: "<b>Dark; less than usual.</b>", k: "key", why: "Haemolysis/rhabdomyolysis, AKI.", sec: "overview" },
        { t: "Previous sting reactions", a: "None.", k: "ok", why: "Allergy history.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin", a: "<b>Dozens of stings on head, arms and back; no hives.</b>", k: "key", why: "Mass envenomation.", sec: "presentation" },
        { t: "Airway, breathing, BP", a: "No stridor or wheeze; BP 100/64.", k: "key", why: "Exclude anaphylaxis.", sec: "presentation" },
        { t: "Jaundice", a: "Mild scleral yellowing.", k: "ok", why: "Haemolysis.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests here?", items: [
        { t: "Urine dipstick", tier: 1, tat: 2, a: "<b>Blood 3+.</b>", k: "key", why: "Myoglobin or haemoglobin.", sec: "invest" },
        { t: "CK, creatinine, potassium, FBC", tier: 3, tat: 240, a: "At the hospital.", k: "low", why: "Needed but at the referral site.", sec: "invest" }
      ] },
      { type: "choose", tag: "Danger", q: "Many stings, dark urine, no hives or wheeze. Which danger?", sec: "overview",
        teach: "Two dangers: allergy (anaphylaxis — even after one sting; minutes) and venom load (many stings — vomiting, haemolysis, rhabdomyolysis, AKI, myocardial injury over hours–days). About 500 stings can kill an unsensitised adult; far fewer in a child.",
        options: [
          { t: "Venom toxicity from mass stings (haemolysis/rhabdomyolysis)", ok: true, why: "Dark urine and vomiting hours after many stings.", ref: "Merck; chapter" },
          { t: "Anaphylaxis", ok: false, why: "No hives, wheeze or low BP." },
          { t: "Large local reaction only", ok: false, harm: 15, pit: "miss-toxic", why: "Dark urine shows systemic toxicity." },
          { t: "Food poisoning", ok: false, harm: 10, why: "Vomiting follows the stings." }
        ] },
      { type: "choose", tag: "Treat", q: "What now at the BHU?", sec: "manage", heal: 15,
        teach: "Many stings: admit (toxicity can be delayed); remove stingers; IV fluids for good urine output; monitor CK, creatinine, potassium, haemoglobin; treat hyperkalaemia and AKI.",
        options: [
          { t: "Scrape out stingers, IV fluids, refer urgently for CK, creatinine, potassium and urine monitoring", ok: true, why: "Fluids protect the kidneys from pigment injury.", ref: "Chapter; Merck" },
          { t: "Antihistamine and send home", ok: false, harm: 25, pit: "miss-toxic", why: "Toxicity can be delayed and fatal." },
          { t: "Restrict fluids because urine is low", ok: false, harm: 20, why: "Fluids are the treatment." },
          { t: "IM adrenaline", ok: false, harm: 5, why: "Not anaphylaxis; adrenaline isn't needed now." }
        ] },
      { type: "choose", tag: "Stinger", q: "How do you remove a bee stinger?", sec: "manage",
        teach: "Scrape out the bee stinger quickly (card edge, blunt knife). Speed matters more than technique.",
        options: [
          { t: "Scrape it out quickly with a card edge or blunt knife", ok: true, why: "Removing it fast limits venom.", ref: "Merck" },
          { t: "Leave it to fall out", ok: false, why: "Venom keeps entering while it stays in." },
          { t: "Cut the skin around it", ok: false, harm: 10, why: "Cutting the skin is unnecessary injury." },
          { t: "Apply mud", ok: false, harm: 10, why: "Infection risk; doesn't remove it." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do many stings damage the kidneys?", sec: "patho",
        teach: "Large venom dose (melittin, phospholipases) → haemolysis and muscle breakdown → pigment injury to kidneys → AKI, hyperkalaemia.",
        options: [
          { t: "Venom breaks down red cells and muscle; the pigments injure the kidneys", ok: true, why: "Explains fluids and monitoring.", ref: "Chapter pathophysiology" },
          { t: "Allergy antibodies attack the kidneys", ok: false, why: "Direct toxicity, not allergy." },
          { t: "The stings infect the kidneys", ok: false, why: "It is venom toxicity, not infection." },
          { t: "Pain stops urine", ok: false, why: "Pigment injury is the cause." }
        ] },
      { type: "choose", tag: "Anaphylaxis", scene: "<p><b>A farmer</b>, 60 kg, stung once: within minutes generalised hives, lip swelling, wheeze, BP 78/40.</p>", q: "First drug?", sec: "manage",
        teach: "Anaphylaxis: IM adrenaline 1 mg/mL immediately into the outer thigh — 0.01 mg/kg, max 0.5 mg in adults — repeat after 5 minutes if needed; IV fluids, oxygen; antihistamine and steroid are adjuncts only.",
        options: [
          { t: "IM adrenaline 0.5 mg (0.5 mL of 1 mg/mL) into the thigh now; repeat in 5 minutes if needed", ok: true, why: "Adrenaline is the only first-line drug.", ref: "WHO; Resus Council UK 2021; chapter" },
          { t: "Antihistamine and hydrocortisone first", ok: false, harm: 20, pit: "late-adrenaline", why: "Adjuncts only; adrenaline first." },
          { t: "IM adrenaline 5 mL of 1 mg/mL", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 0.5 mL." },
          { t: "Observe for an hour", ok: false, harm: 25, pit: "late-adrenaline", why: "Anaphylaxis kills in minutes." }
        ] },
      { type: "choose", tag: "Local", scene: "<p><b>Another child</b>: stung on the hand yesterday; today the whole forearm is swollen, itchy, no fever, no hives elsewhere.</p>", q: "What is it?", sec: "overview",
        teach: "Large local reaction: swelling peaking at 48 h, may involve a whole limb, lasts about a week; not allergy and not infection. Elevation, ice, antihistamine; antibiotics only if true infection appears later.",
        options: [
          { t: "Large local reaction: elevate, ice, cetirizine; no antibiotics", ok: true, why: "Not allergy or infection.", ref: "Merck; chapter" },
          { t: "Cellulitis — antibiotics", ok: false, harm: 10, why: "Infection starts 1–2 days later with more pain and fever." },
          { t: "Anaphylaxis — adrenaline", ok: false, harm: 10, why: "There are no systemic allergic features." },
          { t: "Refer for surgery", ok: false, harm: 10, why: "It settles by itself in about a week." }
        ] }
    ],
    debrief: `<ul><li><b>Two dangers:</b> anaphylaxis (minutes, even one sting) and venom toxicity (many stings, hours–days).</li>
      <li><b>Many stings:</b> remove stingers, IV fluids, admit; CK, creatinine, potassium, Hb.</li>
      <li><b>Anaphylaxis:</b> IM adrenaline 0.01 mg/kg (max 0.5 mg) first; antihistamine and steroid are adjuncts.</li>
      <li><b>Large local reaction</b> is not allergy or infection.</li>
      <li><b>After anaphylaxis:</b> kit, plan, bracelet, refer for immunotherapy.</li></ul>`
  });

  /* ===================== 3. Leprosy ===================== */
  add({
    id: "leprosy-numb-patches", chapter: "leprosy", chapterTitle: "Leprosy (Hansen disease) — all ages",
    title: "Pale patches that don't feel", teaser: "A farmer has pale patches for a year and burned his hand without noticing. Test sensation — and feel the nerves.", specialty: "Dermatology", hue: 30, level: 2, diff: 2, band: 2,
    badge: "Cotton Wisp", diagnosis: "Multibacillary leprosy",
    patient: "Man, 35 years", setting: "Grade 1 BHU",
    vitals: { Temp: "36.8 °C", Pulse: "76" }, start: 55, target: 26,
    objectives: [
      { t: "Suspect leprosy by testing sensation and nerves", stages: [3] },
      { t: "Classify and treat with MDT", stages: [4, 5] },
      { t: "Prevent disability, manage reactions, trace contacts", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "miss-sensation", t: "Calling it a fungal patch without testing sensation." },
      { id: "stop-mdt", t: "Stopping MDT during a reaction." },
      { id: "stigma", t: "Isolating the patient." }
    ],
    intro: "<p>A 35-year-old farmer has had <b>pale patches</b> on his back and arms for a year. Last month he <b>burned his hand on the stove without feeling it</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Numbness, tingling, weakness?", a: "<b>Numb little and ring fingers; painless burn.</b>", k: "key", why: "Nerve damage.", sec: "presentation" },
        { t: "Itch?", a: "Patches don't itch.", k: "key", why: "Non-itchy patches point away from tinea.", sec: "ddx" },
        { t: "Family with similar patches?", a: "An uncle had 'skin disease' years ago.", k: "ok", why: "Household contact.", sec: "overview" },
        { t: "Eyes", a: "Closes eyes normally.", k: "ok", why: "Facial nerve and eye risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Patches: count and test light touch with a cotton wisp", a: "<b>7 hypopigmented patches; reduced sensation in them.</b>", k: "key", why: "Anaesthetic patches are the cardinal sign.", sec: "glance" },
        { t: "Feel ulnar and common peroneal nerves", a: "<b>Right ulnar nerve thickened and tender.</b>", k: "key", why: "Nerve involvement.", sec: "presentation" },
        { t: "Hand muscles, foot dorsiflexion", a: "Mild weakness of small hand muscles.", k: "key", why: "Disability grading.", sec: "presentation" },
        { t: "Hands and feet", a: "Healing painless burn.", k: "ok", why: "Injury from numbness.", sec: "patho" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Slit-skin smear at a higher centre", tier: 3, tat: 2880, a: "Arranged by referral.", k: "ok", why: "Diagnosis is mainly clinical; smear confirms.", sec: "invest" },
        { t: "Sensation test with pin and cotton", tier: 1, tat: 5, a: "<b>Loss in patches.</b>", k: "key", why: "Bedside diagnosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Suspect", q: "Pale anaesthetic patches, thick tender ulnar nerve. What?", sec: "glance",
        teach: "Suspect leprosy: pale or red patch with reduced sensation; tender thick nerves; weakness of hands, feet or eyelids; painless ulcers. Mimics (pityriasis versicolor, vitiligo, tinea) have normal sensation.",
        options: [
          { t: "Leprosy", ok: true, why: "Anaesthetic patches plus a thickened nerve.", ref: "WHO; Bhutan STG" },
          { t: "Pityriasis versicolor", ok: false, harm: 10, pit: "miss-sensation", why: "Sensation is normal in fungal patches." },
          { t: "Vitiligo", ok: false, harm: 10, pit: "miss-sensation", why: "Vitiligo is chalk-white with normal sensation." },
          { t: "Tinea", ok: false, harm: 10, pit: "miss-sensation", why: "Tinea itches with a scaly edge." }
        ] },
      { type: "choose", tag: "Classify", q: "7 patches and a thickened nerve. Paucibacillary or multibacillary?", sec: "overview",
        teach: "PB: up to 5 lesions, smear negative. MB: 6 or more lesions, nerve involvement or positive smear.",
        options: [
          { t: "Multibacillary (6+ lesions and nerve involvement)", ok: true, why: "Either criterion makes it MB.", ref: "WHO 2018" },
          { t: "Paucibacillary", ok: false, why: "More than 5 lesions and a thick nerve." },
          { t: "Can't classify without a smear", ok: false, why: "Clinical counts classify." },
          { t: "Pure neural", ok: false, why: "He has skin lesions, so not pure neural." }
        ] },
      { type: "choose", tag: "MDT", q: "Treatment?", sec: "manage",
        teach: "MDT (adults, WHO): rifampicin 600 mg + clofazimine 300 mg monthly supervised, dapsone 100 mg + clofazimine 50 mg daily; PB 6 months, MB 12 months. Treatment cures the infection but doesn't reverse established nerve damage.",
        options: [
          { t: "MB-MDT for 12 months: monthly supervised rifampicin + clofazimine, daily dapsone + clofazimine", ok: true, why: "This regimen cures MB leprosy.", ref: "WHO 2018" },
          { t: "MDT for 6 months", ok: false, harm: 10, why: "Six months is the PB course." },
          { t: "Antifungal cream", ok: false, harm: 15, pit: "miss-sensation", why: "These patches are not fungal." },
          { t: "Rifampicin alone", ok: false, harm: 15, why: "Monotherapy breeds resistance." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do people with leprosy get burns and ulcers?", sec: "patho",
        teach: "M. leprae invades skin and Schwann cells → loss of sensation, sweating, muscle power → unnoticed injury and burns → ulcers, infection, deformity.",
        options: [
          { t: "Nerve damage removes pain sensation, so injuries go unnoticed", ok: true, why: "Explains daily self-care.", ref: "Chapter pathophysiology" },
          { t: "Leprosy rots the flesh directly", ok: false, why: "Injury from numbness causes it." },
          { t: "Curse or punishment", ok: false, why: "It is a treatable infection." },
          { t: "Skin is fragile from MDT", ok: false, why: "Nerve damage is the cause." }
        ] },
      { type: "choose", tag: "Reaction", scene: "<p><b>Two months into MDT</b> his patches become red and swollen and the ulnar nerve is very painful; new weakness.</p>", q: "What now?", sec: "staging",
        teach: "Type 1 (reversal) reaction: lesions swell and redden, acute nerve pain or palsy → continue MDT, refer; prednisone 40–60 mg daily then tapered for months.",
        options: [
          { t: "Type 1 reaction: continue MDT, refer for prednisolone to protect the nerve", ok: true, why: "Reactions can damage nerves fast.", ref: "WHO; Merck" },
          { t: "Stop MDT — he's allergic", ok: false, harm: 20, pit: "stop-mdt", why: "Continue MDT through reactions." },
          { t: "Painkillers only", ok: false, harm: 15, why: "Nerve damage progresses without steroids." },
          { t: "Treatment failed — restart", ok: false, harm: 10, why: "It's an immune reaction, not failure." }
        ] },
      { type: "choose", tag: "Community", q: "His family is afraid. What do you advise?", sec: "manage",
        teach: "Leprosy is not contagious once treatment starts; household contact tracing; contacts ≥ 2 years may get single-dose rifampicin after excluding leprosy and TB; daily hand and foot self-care; counsel and protect confidentiality.",
        options: [
          { t: "Not contagious once MDT starts; examine contacts; daily hand and foot care; keep confidential", ok: true, why: "Reduces stigma and finds early cases.", ref: "WHO; chapter" },
          { t: "Isolate him from the family", ok: false, harm: 15, pit: "stigma", why: "Isolation is not needed once treated." },
          { t: "Contacts need nothing", ok: false, harm: 10, why: "Contacts should be examined." },
          { t: "Announce it in the village", ok: false, harm: 15, pit: "stigma", why: "Confidentiality protects him." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect:</b> pale/red patches with reduced sensation, thick tender nerves, weakness, painless burns.</li>
      <li><b>Classify:</b> PB ≤5 lesions, smear negative; MB ≥6 lesions, nerve involvement or positive smear.</li>
      <li><b>MDT:</b> PB 6 months, MB 12 months (rifampicin + clofazimine monthly, dapsone + clofazimine daily).</li>
      <li><b>Reactions:</b> continue MDT, refer for steroids.</li>
      <li><b>Not contagious once treated;</b> trace contacts; self-care; confidentiality.</li></ul>`
  });

  /* ===================== 4. Mad honey ===================== */
  add({
    id: "mad-honey-spring", chapter: "mad-honey-poisoning", chapterTitle: "Mad honey (wild rhododendron honey) poisoning",
    title: "Dizzy after wild honey", teaser: "A man collapsed an hour after eating cliff honey bought at the roadside. Slow pulse, low BP. Ask the right question.", specialty: "Toxicology", hue: 50, level: 2, diff: 2, band: 2,
    badge: "Ask About Honey", diagnosis: "Grayanotoxin (mad honey) poisoning",
    patient: "Man, 45 years", setting: "Grade 1 BHU",
    vitals: { Pulse: "38", BP: "76/48", RR: "16", SpO2: "97%" }, start: 50, target: 23,
    objectives: [
      { t: "Link bradycardia and hypotension to wild honey", stages: [3] },
      { t: "Treat with saline and atropine", stages: [4, 5] },
      { t: "Exclude dangerous mimics", stages: [6] }
    ],
    pitfalls: [
      { id: "miss-mi", t: "Missing an inferior MI." },
      { id: "dose-error", t: "Dose errors." },
      { id: "no-fluids", t: "No IV fluids for hypotension." }
    ],
    intro: "<p>It is spring. A 45-year-old became <b>dizzy, sweaty and fainted</b> an hour after eating several spoons of <b>wild cliff honey</b> bought at the roadside.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What did he eat?", a: "<b>Wild honey, about 3 tablespoons.</b>", k: "key", why: "Grayanotoxin from rhododendron.", sec: "glance" },
        { t: "Chest pain?", a: "<b>None.</b>", k: "key", why: "Inferior MI mimic.", sec: "ddx" },
        { t: "Tingling of mouth, palpitations?", a: "No tingling.", k: "key", why: "Aconite mimic.", sec: "ddx" },
        { t: "Medicines (beta-blockers)?", a: "None.", k: "ok", why: "Beta-blocker overdose mimic.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse, BP, consciousness", a: "<b>Pulse 38, BP 76/48, drowsy but rousable.</b>", k: "key", why: "Grayanotoxin effects.", sec: "overview" },
        { t: "Secretions, pupils", a: "Sweaty; no chest secretions; pupils normal.", k: "ok", why: "OP mimic.", sec: "ddx" },
        { t: "Injuries from the fall", a: "Small scalp bruise.", k: "ok", why: "Falls from syncope.", sec: "complications" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "12-lead ECG", tier: 1, tat: 5, a: "<b>Sinus bradycardia 38; no ST elevation.</b>", k: "key", why: "Rhythm and exclude MI.", sec: "invest" },
        { t: "Bedside glucose", tier: 1, tat: 2, a: "6.0 mmol/L.", k: "ok", why: "Collapse screen.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Bradycardia and hypotension after wild honey in spring. What?", sec: "glance",
        teach: "Grayanotoxin from rhododendron honey: bradycardia, hypotension, AV block, altered consciousness; symptoms minutes to hours after eating. Rhododendrons are abundant in Bhutan; ask about honey in unexplained bradycardia and hypotension.",
        options: [
          { t: "Mad honey (grayanotoxin) poisoning", ok: true, why: "Classic history and findings.", ref: "Reviews; chapter Bhutan note" },
          { t: "Food allergy", ok: false, why: "Allergy causes fast pulse, hives." },
          { t: "Stroke", ok: false, why: "No focal signs; bradycardia explains it." },
          { t: "Just a faint — send home", ok: false, harm: 20, why: "Pulse 38 and BP 76 need treatment." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "IV normal saline; atropine 0.5 mg IV, repeat to 2 mg. Almost always successful; discharge in 18–48 h; temporary pacing rarely for refractory block.",
        options: [
          { t: "IV saline and atropine 0.5 mg IV, repeated up to 2 mg", ok: true, why: "Reverses the muscarinic bradycardia and restores BP.", ref: "Reviews" },
          { t: "Atropine 5 mg IV", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 0.5 mg doses." },
          { t: "No fluids; just observe", ok: false, harm: 20, pit: "no-fluids", why: "A BP of 76 systolic needs fluids." },
          { t: "Beta-blocker", ok: false, harm: 30, why: "A beta-blocker worsens bradycardia." }
        ] },
      { type: "choose", tag: "Why?", q: "How does grayanotoxin cause this?", sec: "patho",
        teach: "Grayanotoxins keep sodium channels open and act on muscarinic receptors — hence bradycardia that responds to atropine.",
        options: [
          { t: "It keeps sodium channels open and stimulates muscarinic (vagal) effects", ok: true, why: "Explains why atropine works.", ref: "Reviews" },
          { t: "It is a sugar overload", ok: false, why: "It is a toxin, not sugar." },
          { t: "It blocks adrenaline receptors", ok: false, why: "Sodium channel and muscarinic effects." },
          { t: "Bacterial contamination", ok: false, why: "It's a plant toxin, not bacteria." }
        ] },
      { type: "choose", tag: "Mimic", scene: "<p><b>Another man</b>: bradycardia and hypotension, no honey, chest pain; ECG ST elevation in II, III, aVF.</p>", q: "What is this?", sec: "ddx",
        teach: "Differential: inferior MI (chest pain, ECG), aconite (tingling, VT), organophosphate (secretions), beta-blocker overdose (drug history).",
        options: [
          { t: "Inferior MI — aspirin and urgent referral for reperfusion", ok: true, why: "Inferior MI causes bradycardia and hypotension.", ref: "Chapter differential" },
          { t: "Mad honey without honey", ok: false, harm: 20, pit: "miss-mi", why: "The ECG shows an inferior MI." },
          { t: "Organophosphate", ok: false, why: "There are no secretions or miosis." },
          { t: "Send home after atropine", ok: false, harm: 25, pit: "miss-mi", why: "An MI needs urgent reperfusion." }
        ] },
      { type: "choose", tag: "Discharge", q: "After 4 hours his pulse is 72 and BP 118/76. Plan?", sec: "glance",
        teach: "Usually recovers within 48 h; discharge in 18–48 h; no modern deaths reported. Advise on wild honey.",
        options: [
          { t: "Observe for at least 18 hours (refer if block persists), then discharge with advice about wild honey", ok: true, why: "Effects can recur before clearing.", ref: "Reviews" },
          { t: "Discharge immediately", ok: false, harm: 10, why: "Observe for 18–48 hours first." },
          { t: "Admit for a week", ok: false, why: "Recovery is usually within 48 h." },
          { t: "Pacemaker for everyone", ok: false, harm: 10, why: "Pacing is only for refractory block." }
        ] }
    ],
    debrief: `<ul><li><b>Ask about wild honey</b> in unexplained bradycardia and hypotension, especially in spring.</li>
      <li><b>Treat:</b> IV saline + atropine 0.5 mg, repeat to 2 mg; pacing rarely.</li>
      <li><b>Mimics:</b> inferior MI (ECG), aconite (tingling, VT), organophosphate (secretions), beta-blockers.</li>
      <li><b>Recovery</b> within 48 h; observe 18–48 h.</li></ul>`
  });

  /* ===================== 5. Child TB contact ===================== */
  add({
    id: "tb-child-contact", chapter: "tb-child", chapterTitle: "Tuberculosis — Children & Adolescents",
    title: "Grandfather's cough", teaser: "Grandfather started TB treatment last month. Now his 3-year-old grandson has coughed for 3 weeks and stopped gaining weight — and there is a baby sister.", specialty: "Paediatrics", hue: 200, level: 2, diff: 2, band: 2,
    badge: "Find the Source", diagnosis: "Non-severe pulmonary TB in a household contact",
    patient: "Boy, 3 years, 13 kg", setting: "Grade 1 BHU",
    vitals: { Temp: "37.9 °C", Pulse: "112", RR: "30", SpO2: "97%" }, start: 55, target: 22,
    objectives: [
      { t: "Suspect TB in a child contact", stages: [3] },
      { t: "Arrange the right tests", stages: [4] },
      { t: "Treat by weight and protect the youngest", stages: [5, 6, 8] }
    ],
    pitfalls: [
      { id: "smear-only", t: "Relying on smear or waiting for sputum." },
      { id: "no-tpt", t: "No preventive treatment for contacts under 5." },
      { id: "miss-meningitis", t: "Missing TB meningitis." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 3-year-old (13 kg) has <b>coughed for 3 weeks</b> with evening fevers and no weight gain. His <b>grandfather started TB treatment</b> last month. His sister is 8 months old.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Contact: who, sputum-positive, how close?", a: "<b>Grandfather, sputum-positive, sleeps in the same room.</b>", k: "key", why: "Close contact is the strongest clue.", sec: "glance" },
        { t: "Fever, cough duration, activity", a: "<b>Fever and cough over 2 weeks; less playful.</b>", k: "key", why: "Suspicion criteria.", sec: "glance" },
        { t: "Headache, vomiting, drowsiness", a: "None.", k: "key", why: "TB meningitis red flag.", sec: "glance" },
        { t: "BCG, HIV status", a: "BCG scar present; mother HIV negative.", k: "ok", why: "Risk factors.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Growth chart", a: "<b>Weight flat for 3 months.</b>", k: "key", why: "Growth faltering.", sec: "glance" },
        { t: "Neck nodes", a: "Small non-tender nodes.", k: "ok", why: "Peripheral node TB.", sec: "overview" },
        { t: "Chest, SpO₂", a: "Few crackles right; SpO₂ 97%.", k: "key", why: "No respiratory distress.", sec: "glance" },
        { t: "Neck stiffness, consciousness", a: "Normal.", k: "ok", why: "Meningitis.", sec: "glance" }
      ] },
      { type: "tests", q: "Which tests (arranged by referral)?", items: [
        { t: "Xpert Ultra on two stool samples or gastric aspirate", tier: 2, tat: 1440, a: "<b>MTB detected, rifampicin resistance not detected.</b>", k: "key", why: "Initial test in children.", sec: "glance" },
        { t: "Chest X-ray", tier: 2, tat: 240, a: "Right hilar nodes, no cavity.", k: "key", why: "Every case; grades severity.", sec: "glance" },
        { t: "Sputum smear only", tier: 2, tat: 1440, a: "Child can't produce sputum.", k: "harm", why: "Smear is no longer an initial test.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Close contact, cough and fever over 2 weeks, flat weight. What?", sec: "glance",
        teach: "Suspect TB: close contact with an infectious case plus any of unremitting fever >2 weeks, persistent cough >2 weeks, weight loss or flattening growth, reduced activity. About 90% of childhood disease develops within a year of exposure.",
        options: [
          { t: "Probable pulmonary TB — refer for Xpert Ultra and chest X-ray", ok: true, why: "Meets suspicion criteria with a close contact.", ref: "Bhutan Paediatric TB Guideline 2024" },
          { t: "Another course of amoxicillin and review in a month", ok: false, harm: 15, why: "This delays diagnosis in a TB contact." },
          { t: "Cough syrup", ok: false, harm: 10, why: "Cough syrup doesn't address TB." },
          { t: "Children don't get TB from grandparents", ok: false, harm: 20, why: "The household adult is the usual source." }
        ] },
      { type: "choose", tag: "Test", q: "Which samples?", sec: "glance",
        teach: "Xpert Ultra is the initial test on sputum, gastric aspirate, nasopharyngeal aspirate or stool (two samples); chest X-ray in every case. Smear is no longer an initial test.",
        options: [
          { t: "Xpert Ultra on two stool samples (or gastric aspirate) plus chest X-ray", ok: true, why: "Stool is easy and sensitive in young children.", ref: "Bhutan Paediatric TB Guideline 2024" },
          { t: "Wait until he can cough up sputum", ok: false, harm: 15, pit: "smear-only", why: "Young children rarely produce sputum." },
          { t: "Smear only", ok: false, harm: 10, pit: "smear-only", why: "Paucibacillary disease is often smear-negative." },
          { t: "No tests; treat on contact alone", ok: false, harm: 5, why: "Test to confirm and grade severity." }
        ] },
      { type: "choose", tag: "Treat", q: "Non-severe pulmonary TB (no cavity), 13 kg. Regimen?", sec: "manage", heal: 15,
        teach: "Non-severe PTB (3 months–<16 years): 2HRZE/2HR (4 months). Dispersible RHZ 75/50/150 + E 100 mg: 12–15 kg → 3 tablets. Severe: 2HRZE/4HR; meningitis 2HRZE/10HR + prednisolone.",
        options: [
          { t: "2HRZE/2HR (4 months): 3 dispersible RHZ tablets + 3 ethambutol 100 mg daily for 2 months, then 3 RH", ok: true, why: "WHO/Bhutan 4-month regimen for non-severe disease.", ref: "Bhutan Paediatric TB Guideline 2024; WHO 2022" },
          { t: "Adult FDC tablets", ok: false, harm: 15, pit: "dose-error", why: "Adult FDC only from 25 kg." },
          { t: "30 dispersible tablets daily", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 3 tablets for 12–15 kg." },
          { t: "6 months of isoniazid alone", ok: false, harm: 20, why: "That is preventive treatment, not disease treatment." }
        ] },
      { type: "choose", tag: "Sister", q: "His 8-month-old sister is well. What does she need?", sec: "glance",
        teach: "Give TPT without testing (after excluding active TB) to children under 5 who are close contacts of pulmonary TB: Bhutan uses 3HR or 6H.",
        options: [
          { t: "Screen her for TB symptoms; if none, preventive treatment (3HR or 6H)", ok: true, why: "Infants have the highest risk of severe TB.", ref: "Bhutan Paediatric TB Guideline 2024" },
          { t: "Nothing — she has no symptoms", ok: false, harm: 20, pit: "no-tpt", why: "Under-5 contacts need TPT." },
          { t: "Full 4-drug treatment", ok: false, harm: 10, why: "Only if active TB is found." },
          { t: "Repeat BCG", ok: false, harm: 5, why: "BCG is not repeated for contacts." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is a TB-infected toddler at higher risk than an older child?", sec: "overview",
        teach: "Very young children, especially infants, have the highest risk of progressing from infection to disease and of severe forms (miliary, meningitis); BCG gives up to about 90% protection against miliary TB and meningitis.",
        options: [
          { t: "Immature immunity lets infection progress to disease, including miliary TB and meningitis", ok: true, why: "Why contacts under 5 get TPT.", ref: "Chapter; WHO" },
          { t: "Toddlers have more bacilli and are very infectious", ok: false, why: "Children are usually paucibacillary and rarely infectious." },
          { t: "BCG prevents all TB", ok: false, why: "BCG doesn't prevent primary infection." },
          { t: "Age makes no difference", ok: false, why: "Under-5s are highest risk." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p><b>Six weeks later</b> another TB-contact child, 2 years old, has headache, vomiting and is drowsy.</p>", q: "What now?", sec: "glance",
        teach: "Red flags: headache, vomiting, drowsiness (meningitis). TB meningitis: 2HRZE/10HR plus prednisolone — refer urgently.",
        options: [
          { t: "Suspect TB meningitis: urgent referral", ok: true, why: "Meningitis needs hospital care and longer treatment with steroids.", ref: "Bhutan Paediatric TB Guideline 2024" },
          { t: "Paracetamol and review next week", ok: false, harm: 25, pit: "miss-meningitis", why: "Drowsiness is a red flag." },
          { t: "Start 4-month regimen at the BHU", ok: false, harm: 20, pit: "miss-meningitis", why: "Meningitis needs a longer regimen and steroids." },
          { t: "Antiemetic only", ok: false, harm: 20, pit: "miss-meningitis", why: "An antiemetic alone misses meningitis." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect TB</b> in a child with a close contact plus fever or cough over 2 weeks, flat growth or reduced activity.</li>
      <li><b>Test:</b> Xpert Ultra (two stool samples or gastric aspirate) and chest X-ray; smear is no longer the initial test.</li>
      <li><b>Non-severe:</b> 2HRZE/2HR; dispersible FDC by weight (12–15 kg → 3 tablets).</li>
      <li><b>TPT</b> (3HR or 6H) for contacts under 5 after excluding disease; find the adult source.</li>
      <li><b>Red flags:</b> headache, vomiting, drowsiness → TB meningitis → refer.</li></ul>`
  });
})();
