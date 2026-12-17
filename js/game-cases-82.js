/* Clinical Quest cases, set 82 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   smoke inhalation, ischaemic priapism, warfarin over-anticoagulation, G6PD haemolysis after primaquine, button battery.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Smoke inhalation ===================== */
  add({
    id: "smoke-wooden-house-night", chapter: "smoke-inhalation", chapterTitle: "Smoke inhalation injury",
    title: "Pulled from the burning house", teaser: "A 50-year-old man was dragged from his burning wooden house at night. His saturation reads 99%, but he is hoarse, sooty and confused. Trust the story, not the oximeter.", specialty: "Emergency medicine", hue: 25, level: 3, diff: 3, band: 3,
    badge: "SpO2 Lies in a Fire", diagnosis: "Smoke inhalation: upper airway burn with carbon monoxide poisoning",
    patient: "Man, 50, 65 kg", setting: "District hospital emergency, Punakha",
    vitals: { SpO2: "99%", HR: "116", BP: "122/78", RR: "26", GCS: "13" }, start: 45, target: 145,
    objectives: [
      { t: "Give 100% oxygen whatever the saturation", stages: [3] },
      { t: "Secure the airway early before transfer", stages: [4] },
      { t: "Recognise cyanide and delayed lung injury", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "trust-spo2", t: "Trusting SpO2 after a fire." },
      { id: "late-tube", t: "Waiting for stridor to worsen." },
      { id: "early-home", t: "Discharging enclosed-space exposures early." }
    ],
    intro: "<p>Neighbours pulled a 50-year-old man from his <b>burning wooden house</b> after a bukhari fire at night. He was inside for about 10 minutes. He is <b>hoarse, coughing black sputum</b>, and slow to answer.</p>",
    stages: [
      { type: "history", q: "Ask (oxygen goes on while you ask).", items: [
        { t: "Enclosed space and time inside", a: "<b>Trapped in a closed room about 10 minutes.</b>", k: "key", why: "Enclosed-space fires cause CO and cyanide poisoning and airway burns.", sec: "presentation" },
        { t: "Loss of consciousness", a: "<b>Found collapsed on the floor.</b>", k: "key", why: "Collapse points to CO or cyanide poisoning.", sec: "presentation" },
        { t: "What was burning", a: "Wood, blankets, a foam mattress.", k: "ok", why: "Plastics and foam release cyanide.", sec: "presentation" },
        { t: "Alcohol", a: "Had drunk ara that evening.", k: "low", why: "Common in night fires, but never assume confusion is drink.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Face, nose and mouth", a: "<b>Singed nasal hair, soot in mouth and posterior pharynx, swollen lips.</b>", k: "key", why: "Soot and singed hair are clues to upper airway injury (Bhutan STG).", sec: "presentation" },
        { t: "Voice and breathing", a: "<b>Hoarse voice; soft inspiratory stridor.</b>", k: "key", why: "Hoarseness and stridor mean airway swelling that builds over hours.", sec: "presentation" },
        { t: "Skin burns", a: "Partial-thickness burns to face and hands, about 5%.", k: "ok", why: "Skin burns need care, but fluid overload worsens airway oedema.", sec: "manage" },
        { t: "Chest", a: "Scattered wheeze.", k: "ok", why: "Lower airway irritation from smoke particles.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pulse oximetry", tier: 1, tat: 1, a: "<b>99% — but he is confused.</b>", k: "key", why: "Oximetry reads carboxyhaemoglobin as oxyhaemoglobin and is falsely normal.", sec: "presentation" },
        { t: "Blood gas with lactate", tier: 2, tat: 30, a: "Metabolic acidosis; lactate 4.", k: "ok", why: "Tissue hypoxia from CO or cyanide despite normal SpO2.", sec: "presentation" },
        { t: "Carboxyhaemoglobin level", tier: 3, tat: 1440, a: "Not available here.", k: "low", why: "COHb testing is not generally available in Bhutan; treat on clinical grounds.", sec: "manage" }
      ] },
      { type: "choose", tag: "Oxygen", q: "His SpO2 is 99%. Oxygen?", sec: "pearls", heal: 10,
        teach: "Give 100% oxygen by non-rebreather mask at 15 L/min to everyone rescued from a fire — it treats carbon monoxide, and pulse oximetry reads falsely normal. Where COHb cannot be measured, continue for at least 6 hours.",
        options: [
          { t: "100% oxygen by non-rebreather at 15 L/min, for at least 6 hours", ok: true, why: "Oxygen speeds CO removal; a normal SpO2 is unreliable after a fire.", ref: "Merck; Bhutan note in chapter" },
          { t: "No oxygen — saturation is 99%", ok: false, harm: 35, pit: "trust-spo2", why: "Trusting SpO2 misses CO poisoning; he is confused and acidotic." },
          { t: "Nasal prongs at 2 L/min", ok: false, harm: 20, why: "Low-flow oxygen does not clear CO; give 100% by non-rebreather." },
          { t: "Oxygen for 30 minutes, then stop", ok: false, harm: 20, why: "Continue at least 6 hours where COHb cannot be measured." }
        ] },
      { type: "choose", tag: "Airway", q: "Hoarse, stridor, soot in the pharynx; the referral hospital is 3 hours away. What now?", sec: "manage", heal: 10,
        teach: "Intubate early with a large tube if there is stridor, hoarseness, oedema or soot in the posterior pharynx, reduced consciousness, large facial burns, or before a long transfer (Merck). Swelling builds over hours and makes late intubation impossible.",
        options: [
          { t: "Intubate now with a large tube by the most experienced person, then transfer", ok: true, why: "Early intubation before swelling progresses keeps the airway safe during a long transfer.", ref: "Merck: Smoke inhalation" },
          { t: "Send him in the ambulance and intubate if stridor worsens", ok: false, harm: 40, pit: "late-tube", why: "Waiting for stridor to worsen can make intubation impossible on the road." },
          { t: "Give 2 litres of fluid fast for the burns before anything else", ok: false, harm: 25, why: "Over-resuscitation worsens airway oedema; secure the airway first." },
          { t: "IV dexamethasone instead of intubation", ok: false, harm: 25, why: "Routine steroids are not recommended and do not secure a closing airway." }
        ] },
      { type: "choose", tag: "Cyanide", scene: "<p>His wife, rescued from the same room, is <b>comatose and hypotensive</b> with lactate 9 and very little skin burn.</p>", q: "What is likely and what helps?", sec: "scenarios",
        teach: "Coma, shock, arrhythmia and high lactate after a fire with burning foam or plastic suggest cyanide with CO. Give oxygen and supportive care; hydroxocobalamin 5 g IV over 15 minutes if available (not on NEML).",
        options: [
          { t: "CO plus cyanide: 100% oxygen, airway, supportive care; hydroxocobalamin 5 g IV if available", ok: true, why: "Coma and shock with high lactate and little skin burn point to cyanide.", ref: "Merck: Smoke inhalation" },
          { t: "Hydroxocobalamin 50 g IV", ok: false, harm: 35, why: "Tenfold error: the dose is 5 g IV over 15 minutes." },
          { t: "Drunk and sleeping — let her sleep it off", ok: false, harm: 40, why: "Assuming alcohol misses fatal CO and cyanide poisoning." },
          { t: "Methylene blue", ok: false, harm: 20, why: "Methylene blue is not the treatment for cyanide or CO." }
        ] },
      { type: "choose", tag: "Day 2", scene: "<p>A <b>teenage son</b> who looked well after the fire was sent home. On day 2 he returns <b>breathless with rising oxygen need</b>.</p>", q: "What happened and what is the lesson?", sec: "pearls",
        teach: "Lower airway and lung injury from smoke is often delayed 24 hours or more (bronchospasm, casts, ARDS). Enclosed-space exposures should be observed for several hours with return advice; no prophylactic antibiotics.",
        options: [
          { t: "Delayed lower airway injury/ARDS — ventilatory support; observe enclosed-space exposures and give return advice", ok: true, why: "Lung injury after smoke often appears after 24 hours.", ref: "Merck: Smoke inhalation" },
          { t: "New pneumonia — prophylactic antibiotics should have been given to all", ok: false, harm: 15, why: "Prophylactic antibiotics are not recommended." },
          { t: "Anxiety — reassure and send home again", ok: false, harm: 40, pit: "early-home", why: "Discharging him again risks death from progressing lung injury." },
          { t: "Nebulised salbutamol and discharge", ok: false, harm: 30, why: "Salbutamol helps bronchospasm but rising oxygen need needs admission." }
        ] }
    ],
    debrief: `<ul><li><b>100% oxygen for all</b> — SpO2 is falsely normal in CO; at least 6 h where COHb can't be measured.</li>
      <li><b>Intubate early:</b> hoarseness, stridor, soot in the pharynx, reduced consciousness, before a long transfer.</li>
      <li><b>Cyanide:</b> coma, shock, high lactate; hydroxocobalamin 5 g IV if available.</li>
      <li><b>Lung injury is delayed</b> ≥ 24 h — observe and give return advice.</li></ul>`
  });

  /* ===================== 2. Ischaemic priapism ===================== */
  add({
    id: "priapism-sickle-boy", chapter: "priapism", chapterTitle: "Priapism",
    title: "The erection that won't go away", teaser: "A 12-year-old boy with sickle cell disease has had a painful erection for 6 hours and is too ashamed to say so. Every hour counts.", specialty: "Urology", hue: 230, level: 3, diff: 3, band: 3,
    badge: "Act Within Hours", diagnosis: "Ischaemic (low-flow) priapism in sickle cell disease",
    patient: "Boy, 12, sickle cell disease", setting: "District hospital emergency, Samtse",
    vitals: { HR: "108", BP: "118/72", T: "37.2 °C", Pain: "9/10" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise ischaemic priapism", stages: [3] },
      { t: "Arrange aspiration and phenylephrine without delay", stages: [4] },
      { t: "Tell high-flow from low-flow and counsel on delay", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "wait", t: "Waiting for it to settle." },
      { id: "ice", t: "Trying ice or oral drugs and waiting." }
    ],
    intro: "<p>A <b>12-year-old boy with sickle cell disease</b> is brought by his father with 'stomach pain'. In private he admits his penis has been <b>hard and painful for 6 hours</b>.</p>",
    stages: [
      { type: "history", q: "Ask kindly, in private.", items: [
        { t: "Duration and pain", a: "<b>Painful erection since 4 a.m., 6 hours.</b>", k: "key", why: "An erection lasting more than 4 hours is priapism; pain suggests ischaemic.", sec: "presentation" },
        { t: "Trauma to the groin or penis", a: "<b>None.</b>", k: "key", why: "High-flow priapism usually follows perineal or penile trauma.", sec: "ddx" },
        { t: "Sickle cell history", a: "Two painful crises this year.", k: "ok", why: "Sickle cell is the commonest cause in children (Merck).", sec: "populations" },
        { t: "Medicines", a: "Folic acid only.", k: "low", why: "Psychiatric and erectile drugs are other causes.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Penis", a: "<b>Rigid, tender corpora; soft glans.</b>", k: "key", why: "Rigid painful corpora with a soft glans mean ischaemic priapism.", sec: "presentation" },
        { t: "General", a: "Pale, mildly jaundiced.", k: "ok", why: "Background sickle cell disease.", sec: "populations" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Full blood count, sickle test", tier: 2, tat: 60, a: "Hb 8.1 g/dL; known HbSS.", k: "ok", why: "Confirms the sickle cause (Merck).", sec: "invest" },
        { t: "Cavernosal blood gas", tier: 2, tat: 30, a: "<b>Dark blood; hypoxic and acidotic.</b>", k: "key", why: "Distinguishes ischaemic from high-flow priapism.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "What type is this?", sec: "presentation",
        teach: "A painful, rigid erection lasting more than 4 hours with a soft glans is ischaemic (low-flow) priapism — a urological emergency. Trapped blood becomes hypoxic and acidotic and kills smooth muscle.",
        options: [
          { t: "Ischaemic priapism — a urological emergency", ok: true, why: "Painful, rigid, soft glans, over 4 hours, with hypoxic cavernosal blood.", ref: "Merck; Brahima 2026" },
          { t: "High-flow priapism — routine urology clinic", ok: false, harm: 30, pit: "wait", why: "There is no trauma and it is painful; this is ischaemic." },
          { t: "Normal morning erection — reassure", ok: false, harm: 40, pit: "wait", why: "Six hours of painful erection is an emergency." },
          { t: "Sickle abdominal crisis — analgesia only", ok: false, harm: 30, why: "The real problem is the penis; analgesia alone lets ischaemia continue." }
        ] },
      { type: "choose", tag: "Treat", q: "What now?", sec: "manage", heal: 15,
        teach: "Ischaemic priapism: corporal aspiration and irrigation with intracavernous phenylephrine (Merck), by a trained surgeon following the local urology protocol (NEML phenylephrine 10 mg/mL). Treat the sickle cell crisis too. Surgical shunt if it fails.",
        options: [
          { t: "Analgesia; corporal aspiration and irrigation with intracavernous phenylephrine by the trained surgeon now; sickle care; refer if it fails", ok: true, why: "Aspiration and phenylephrine relieve the ischaemia; delay causes permanent damage.", ref: "Merck: Priapism; Bhutan note" },
          { t: "Ice packs and wait until morning", ok: false, harm: 35, pit: "ice", why: "Ice and waiting let ischaemia continue; aspiration is needed." },
          { t: "Oral medicine and review in 24 hours", ok: false, harm: 35, pit: "ice", why: "Oral drugs and waiting do not stop the ischaemia." },
          { t: "Send to Thimphu by bus without treatment", ok: false, harm: 25, why: "Aspiration can be done in the district hospital by a trained surgeon; refer only if it fails." }
        ] },
      { type: "choose", tag: "High flow?", scene: "<p>Another boy has a <b>painless, partly firm erection</b> two days after <b>falling onto his bicycle bar</b>.</p>", q: "How is he different?", sec: "ddx",
        teach: "Non-ischaemic (high-flow) priapism often follows perineal or penile trauma and is less painful. It needs urology review and Doppler, but it is not an emergency in the same way.",
        options: [
          { t: "High-flow priapism after trauma — urology review and Doppler, not emergency aspiration", ok: true, why: "Trauma and little pain point to high-flow, which is not ischaemic.", ref: "Merck: Priapism" },
          { t: "Same as ischaemic — aspirate with phenylephrine now", ok: false, harm: 20, why: "High-flow priapism is not treated like ischaemic priapism." },
          { t: "Penile fracture — immediate surgery", ok: false, harm: 15, why: "Fracture gives swelling and haematoma, not a persistent erection." },
          { t: "Ignore it", ok: false, harm: 20, why: "He still needs urology review." }
        ] },
      { type: "choose", tag: "Late", scene: "<p>A young man arrives after <b>3 days</b> of painful erection; he was too ashamed to come.</p>", q: "What do you do and say?", sec: "scenarios",
        teach: "Still treat; counsel honestly about the high risk of erectile dysfunction. Delay beyond 48 hours is the strongest predictor of permanent erectile dysfunction (OR 13.7). Surgical shunt if aspiration fails or after about 48 hours.",
        options: [
          { t: "Still treat urgently (shunt likely); counsel about the high risk of erectile dysfunction", ok: true, why: "Treatment is still needed; delay beyond 48 hours raises the risk of permanent dysfunction.", ref: "Brahima 2026; Merck" },
          { t: "Too late — send him home", ok: false, harm: 35, why: "He still needs treatment for pain and ischaemia." },
          { t: "Promise full recovery", ok: false, harm: 15, why: "Honest counselling is needed after 48 hours." },
          { t: "Scold him for coming late", ok: false, harm: 15, why: "Shame causes delay; ask kindly and act fast." }
        ] }
    ],
    debrief: `<ul><li><b>Erection > 4 h, painful, rigid, soft glans</b> = ischaemic priapism, an emergency.</li>
      <li><b>Aspiration + intracavernous phenylephrine</b> by a trained surgeon; shunt if it fails.</li>
      <li><b>Sickle cell</b> is the commonest cause in children — treat the crisis too.</li>
      <li><b>High-flow</b> follows trauma and is less painful.</li>
      <li><b>Delay > 48 h</b> → high risk of erectile dysfunction.</li></ul>`
  });

  /* ===================== 3. Warfarin and high INR ===================== */
  add({
    id: "warfarin-metronidazole-inr", chapter: "warfarin-inr-management", chapterTitle: "Warfarin and high INR",
    title: "Warfarin meets metronidazole", teaser: "A 52-year-old woman with rheumatic mitral disease and AF was given metronidazole for diarrhoea. Her INR is now 11. Then a man on warfarin arrives with melaena and low BP.", specialty: "Haematology", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Reverse to the Right Depth", diagnosis: "Over-anticoagulation (INR 11) from a metronidazole interaction",
    patient: "Woman, 52, RHD with AF, 50 kg", setting: "District hospital OPD, Tsirang",
    vitals: { HR: "88 irregular", BP: "124/76", RR: "16", T: "36.8 °C" }, start: 55, target: 145,
    objectives: [
      { t: "Find the cause of the high INR", stages: [3] },
      { t: "Manage a high INR without bleeding", stages: [4] },
      { t: "Reverse a major bleed with PCC or FFP", stages: [5] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Vitamin K or FFP dose errors." },
      { id: "over-reverse", t: "Full reversal without bleeding." },
      { id: "no-check", t: "Starting an interacting drug without an INR check." }
    ],
    intro: "<p>A 52-year-old woman on <b>warfarin for rheumatic mitral disease and AF</b> comes for her routine INR. Last week a clinic gave her <b>metronidazole</b> for diarrhoea. Her INR is <b>11</b>. She has no bleeding.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "New medicines", a: "<b>Metronidazole for 5 days, finished yesterday.</b>", k: "key", why: "Metronidazole raises the INR; check INR within 3–5 days of a new drug.", sec: "ddx" },
        { t: "Bleeding", a: "<b>No bruising, gum bleeding, blood in urine or black stool.</b>", k: "key", why: "Bleeding decides the depth of reversal.", sec: "presentation" },
        { t: "Diet, illness, tablets", a: "Ate little during the diarrhoea; same tablets.", k: "ok", why: "Illness and less vitamin K in the diet also raise INR.", sec: "ddx" },
        { t: "Valve type", a: "Native valve disease, no mechanical valve.", k: "ok", why: "Target INR 2–3 for AF; a mechanical valve would need care with reversal.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin, gums, fundi", a: "No bruises or bleeding.", k: "key", why: "Confirms no bleeding.", sec: "presentation" },
        { t: "Heart", a: "Irregular, mid-diastolic murmur.", k: "ok", why: "RHD with AF — the reason for warfarin.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Repeat INR", tier: 2, tat: 30, a: "<b>INR 11.</b>", k: "key", why: "Confirms over-anticoagulation.", sec: "invest" },
        { t: "Hb", tier: 2, tat: 30, a: "12.4 g/dL, unchanged.", k: "ok", why: "No hidden blood loss.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "Why did the INR rise?", sec: "ddx",
        teach: "Metronidazole, co-trimoxazole, fluconazole, amiodarone and macrolides raise the INR; rifampicin and carbamazepine lower it. Illness and less dietary vitamin K add to it. Check the INR within 3–5 days of any new drug.",
        options: [
          { t: "Metronidazole interaction plus poor intake — check INR within 3–5 days of a new drug", ok: true, why: "Metronidazole strongly raises INR, and reduced diet adds to it.", ref: "Warfarin chapter (expert opinion)" },
          { t: "She must be taking extra tablets", ok: false, harm: 10, why: "Blaming her ignores a classic drug interaction." },
          { t: "Rifampicin effect", ok: false, harm: 10, why: "Rifampicin lowers the INR." },
          { t: "Lab error — ignore it", ok: false, harm: 30, why: "An INR of 11 must be acted on." }
        ] },
      { type: "choose", tag: "No bleeding", q: "INR 11, no bleeding. Plan?", sec: "manage", heal: 15,
        teach: "INR 5–9 without bleeding: hold 1–2 doses ± oral vitamin K 1–2.5 mg. INR > 8–9: hold warfarin and give oral vitamin K 1–5 mg; recheck INR daily. Oral vitamin K works; SC is less effective. Avoid full reversal in valve patients without bleeding.",
        options: [
          { t: "Hold warfarin; oral vitamin K 1–5 mg; INR daily; restart when in range", ok: true, why: "INR above 8–9 without bleeding needs held doses and low-dose oral vitamin K.", ref: "ACCP 2012; UK algorithms" },
          { t: "IV vitamin K 10 mg and FFP", ok: false, harm: 25, pit: "over-reverse", why: "Full reversal without bleeding risks clots and makes re-anticoagulation hard." },
          { t: "Oral vitamin K 50 mg", ok: false, harm: 30, pit: "dose-error", why: "Tenfold error: 1–5 mg orally is enough." },
          { t: "Carry on warfarin, recheck in 4 weeks", ok: false, harm: 35, why: "INR 11 carries a high bleeding risk; hold and recheck daily." }
        ] },
      { type: "choose", tag: "Major bleed", scene: "<p>The same afternoon a <b>60 kg man on warfarin</b> arrives with <b>melaena and BP 80/50</b>; INR 4. The hospital has <b>no PCC</b>.</p>", q: "Reversal?", sec: "manage", heal: 10,
        teach: "Major bleed: 4-factor PCC 25–50 U/kg + vitamin K 5–10 mg IV. If no PCC: FFP 15 mL/kg. For 60 kg: 15 × 60 = 900 mL FFP. PCC may not be stocked in Bhutan, so FFP is the fallback.",
        options: [
          { t: "Stop warfarin; resuscitate; FFP 15 mL/kg = 900 mL + vitamin K 5–10 mg IV; refer for endoscopy", ok: true, why: "Major bleeding needs full reversal; FFP replaces PCC when it is not stocked.", ref: "ACCP 2012; UK algorithms; Bhutan note" },
          { t: "FFP 90 mL", ok: false, harm: 35, pit: "dose-error", why: "Tenfold under-dose: 15 mL/kg × 60 kg is 900 mL." },
          { t: "Vitamin K 100 mg IV", ok: false, harm: 30, pit: "dose-error", why: "Tenfold error: 5–10 mg IV." },
          { t: "Hold warfarin only; recheck INR tomorrow", ok: false, harm: 40, why: "Major bleeding with shock needs immediate reversal." }
        ] },
      { type: "choose", tag: "Prevent", q: "How do you stop this happening again for her?", sec: "pearls",
        teach: "INR weekly when starting, then every 4–12 weeks when stable, and within 3–5 days of any new drug. Keep green vegetables steady rather than avoiding them.",
        options: [
          { t: "Teach her to tell every prescriber about warfarin; INR within 3–5 days of any new drug; steady greens", ok: true, why: "Starting metronidazole without an INR check caused this bleed risk.", ref: "Warfarin chapter (expert opinion)" },
          { t: "Stop warfarin permanently", ok: false, harm: 25, why: "RHD with AF still needs anticoagulation." },
          { t: "Avoid all green vegetables", ok: false, harm: 10, why: "A steady intake is better than avoidance." },
          { t: "Next time give co-trimoxazole instead without checking INR", ok: false, harm: 25, pit: "no-check", why: "Co-trimoxazole also raises the INR." }
        ] }
    ],
    debrief: `<ul><li><b>Interactions:</b> metronidazole, co-trimoxazole, fluconazole raise INR; rifampicin lowers it.</li>
      <li><b>INR 5–9, no bleed:</b> hold 1–2 doses ± oral vitamin K 1–2.5 mg.</li>
      <li><b>INR > 8–9:</b> oral vitamin K 1–5 mg; INR daily.</li>
      <li><b>Major bleed:</b> PCC 25–50 U/kg or FFP 15 mL/kg (60 kg → 900 mL) + vitamin K 5–10 mg IV.</li>
      <li><b>INR within 3–5 days of any new drug.</b></li></ul>`
  });

  /* ===================== 4. G6PD haemolysis ===================== */
  add({
    id: "g6pd-primaquine-cola-urine", chapter: "g6pd-deficiency", chapterTitle: "G6PD Deficiency",
    title: "Cola urine on day 3", teaser: "A 9-year-old boy treated for vivax malaria with chloroquine and primaquine now has dark urine and pallor. His haemoglobin has fallen from 11 to 6.8.", specialty: "Paediatrics", hue: 345, level: 3, diff: 3, band: 3,
    badge: "Test Before Primaquine", diagnosis: "Acute haemolysis from primaquine in G6PD deficiency",
    patient: "Boy, 9, 25 kg", setting: "District hospital paediatric ward, Gelephu",
    vitals: { HR: "128", BP: "100/62", RR: "26", T: "37.4 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Recognise drug-induced haemolysis", stages: [3] },
      { t: "Stop the trigger and support", stages: [4] },
      { t: "Give a safe radical cure later", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Primaquine dose errors." },
      { id: "false-normal", t: "Trusting a normal G6PD test during haemolysis." },
      { id: "carry-on", t: "Continuing primaquine." }
    ],
    intro: "<p>A 9-year-old boy was treated for <b>vivax malaria</b> with chloroquine and <b>primaquine 0.5 mg/kg daily</b>. On <b>day 3</b> his urine is <b>dark like cola</b> and he is pale and tired.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Medicines and timing", a: "<b>Primaquine started 3 days ago; no G6PD test was done.</b>", k: "key", why: "Haemolysis comes 1–3 days after a trigger; primaquine is the main local trigger.", sec: "presentation" },
        { t: "Urine colour and amount", a: "<b>Cola-coloured, passing less.</b>", k: "key", why: "Haemoglobinuria; watch for AKI.", sec: "presentation" },
        { t: "Family history", a: "An uncle had 'yellow blood' after medicine.", k: "ok", why: "X-linked: mostly males.", sec: "overview" },
        { t: "Fever still present", a: "Settled on day 2.", k: "low", why: "Malaria itself can cause haemolysis, so check parasites.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Colour", a: "<b>Very pale, jaundiced.</b>", k: "key", why: "Pallor and jaundice fit acute haemolysis.", sec: "presentation" },
        { t: "Heart and liver", a: "Tachycardic, flow murmur, no failure.", k: "ok", why: "Severe anaemia can cause heart failure.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, smear, retics", tier: 2, tat: 60, a: "<b>Hb 6.8 g/dL (was 11); bite and blister cells; no parasites.</b>", k: "key", why: "Bite and blister cells are typical of oxidative haemolysis.", sec: "invest" },
        { t: "DAT", tier: 2, tat: 120, a: "Negative.", k: "ok", why: "DAT negative excludes autoimmune haemolysis.", sec: "invest" },
        { t: "Urine dipstick", tier: 1, tat: 5, a: "Blood +++, no red cells on microscopy.", k: "ok", why: "Blood without red cells means haemoglobinuria.", sec: "invest" },
        { t: "Creatinine, potassium", tier: 2, tat: 60, a: "Creatinine normal; K 4.6.", k: "ok", why: "Watch for AKI in severe haemolysis.", sec: "invest" },
        { t: "G6PD screen today", tier: 2, tat: 60, a: "Normal.", k: "low", why: "The test can be falsely normal during haemolysis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "His G6PD screen today is normal. Diagnosis?", sec: "pearls",
        teach: "Haemolysis 1–3 days after primaquine with bite cells and a negative DAT is G6PD deficiency until proven otherwise. The G6PD assay can be falsely normal during and just after haemolysis because young cells have more enzyme — repeat several weeks later.",
        options: [
          { t: "Primaquine-induced haemolysis in G6PD deficiency; repeat the test in several weeks", ok: true, why: "The picture is classic, and a normal test during haemolysis can be false.", ref: "G6PD chapter [1]" },
          { t: "Normal G6PD test — so it is autoimmune haemolysis", ok: false, harm: 20, pit: "false-normal", why: "DAT is negative, and the G6PD test is unreliable during haemolysis." },
          { t: "Blackwater fever from malaria", ok: false, harm: 15, why: "No parasites now and the timing fits primaquine." },
          { t: "Hepatitis", ok: false, harm: 15, why: "Anaemia with bite cells points to haemolysis, not hepatitis." }
        ] },
      { type: "choose", tag: "Treat", q: "Management now?", sec: "manage", heal: 15,
        teach: "Stop the trigger drug; oral or IV fluids to maintain urine output; monitor Hb, urine colour and creatinine; transfuse only for severe or symptomatic anaemia. Give the family a written list of drugs and foods to avoid.",
        options: [
          { t: "Stop primaquine; fluids to keep urine flowing; monitor Hb, urine and creatinine; transfuse if symptomatic", ok: true, why: "Removing the trigger and supporting the kidneys lets the haemolysis settle.", ref: "G6PD chapter [1]" },
          { t: "Continue primaquine to finish the 7 days", ok: false, harm: 40, pit: "carry-on", why: "Continuing the trigger worsens haemolysis and risks AKI." },
          { t: "Restrict fluids to protect the heart", ok: false, harm: 25, why: "Fluids maintain urine output and protect the kidneys." },
          { t: "Steroids for haemolysis", ok: false, harm: 15, why: "This is not immune haemolysis; steroids do not help." }
        ] },
      { type: "choose", tag: "Radical cure", scene: "<p>He recovers. A repeat test 6 weeks later confirms <b>G6PD deficiency</b>. He still needs a vivax radical cure.</p>", q: "Primaquine plan for 25 kg?", sec: "manage",
        teach: "G6PD-deficient vivax: primaquine 0.75 mg/kg once weekly for 8 weeks under supervision (Bhutan malaria guideline). 0.75 × 25 = 18.75 mg weekly. The 7-day 0.5 mg/kg course is only for G6PD-normal patients.",
        options: [
          { t: "Primaquine 0.75 mg/kg = 18.75 mg once weekly × 8 weeks, supervised; stop for dark urine", ok: true, why: "The weekly regimen is the safe radical cure in G6PD deficiency.", ref: "Bhutan malaria guideline" },
          { t: "Primaquine 187.5 mg weekly", ok: false, harm: 40, pit: "dose-error", why: "Tenfold error: 0.75 × 25 kg = 18.75 mg." },
          { t: "Restart 0.5 mg/kg daily for 7 days", ok: false, harm: 35, why: "The daily course caused the haemolysis; it is for G6PD-normal patients only." },
          { t: "No radical cure ever", ok: false, harm: 15, why: "Without radical cure vivax relapses; the weekly regimen is safe." }
        ] },
      { type: "choose", tag: "Avoid", q: "Which list do you give the family?", sec: "drugs",
        teach: "Triggers: infection, primaquine, dapsone, sulfonamides, nitrofurantoin, nalidixic acid, methylene blue, rasburicase, high-dose salicylate, naphthalene (mothballs), fava beans. For a UTI choose cefalexin rather than nitrofurantoin or co-trimoxazole.",
        options: [
          { t: "Avoid primaquine (except supervised weekly), dapsone, sulfonamides, nitrofurantoin, methylene blue, naphthalene, fava beans", ok: true, why: "These oxidant drugs and foods trigger haemolysis.", ref: "G6PD chapter [1]" },
          { t: "Avoid paracetamol and amoxicillin", ok: false, harm: 15, why: "These are not listed triggers." },
          { t: "Co-trimoxazole is safe for his next UTI", ok: false, harm: 25, why: "Sulfonamides trigger haemolysis; cefalexin is preferred." },
          { t: "Methylene blue if he ever turns blue", ok: false, harm: 25, why: "Methylene blue worsens haemolysis in G6PD deficiency." }
        ] }
    ],
    debrief: `<ul><li><b>1–3 days after a trigger:</b> pallor, jaundice, cola urine; bite cells, DAT negative.</li>
      <li><b>G6PD test can be falsely normal</b> during haemolysis — repeat in weeks.</li>
      <li><b>Stop the trigger, fluids, monitor;</b> transfuse only if severe.</li>
      <li><b>Vivax in G6PD deficiency:</b> primaquine 0.75 mg/kg weekly × 8 weeks (25 kg → 18.75 mg).</li>
      <li>Written avoid list: primaquine, dapsone, sulfonamides, nitrofurantoin, methylene blue, naphthalene, fava.</li></ul>`
  });

  /* ===================== 5. Button battery ===================== */
  add({
    id: "button-battery-toddler", chapter: "swallowed-foreign-body", chapterTitle: "Swallowed objects (coins, batteries, magnets)",
    title: "The coin that wasn't a coin", teaser: "A 2-year-old swallowed something from the television remote and is drooling. The X-ray shows a round object in the oesophagus — look closely for the halo.", specialty: "Paediatric surgery", hue: 180, level: 3, diff: 3, band: 3,
    badge: "Look for the Halo", diagnosis: "Button battery impacted in the oesophagus",
    patient: "Girl, 2, 12 kg", setting: "District hospital emergency, Paro",
    vitals: { HR: "130", RR: "28", SpO2: "98%", T: "36.9 °C" }, start: 50, target: 145,
    objectives: [
      { t: "Tell a battery from a coin and the airway from the oesophagus", stages: [3] },
      { t: "Arrange emergency removal", stages: [4] },
      { t: "Manage coins and magnets correctly", stages: [5, 6] }
    ],
    pitfalls: [
      { id: "coin", t: "Assuming a battery is a coin." },
      { id: "magnets", t: "Waiting with two magnets." }
    ],
    intro: "<p>A <b>2-year-old girl</b> was playing with the TV remote. Her mother found the <b>battery cover open</b>. Now she is <b>drooling and refusing to drink</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What and when", a: "<b>Remote battery missing; 2 hours ago.</b>", k: "key", why: "Batteries burn the oesophagus within hours.", sec: "glance" },
        { t: "Cough, choking, noisy breathing", a: "<b>No cough or stridor.</b>", k: "key", why: "Stridor or wheeze suggest an airway foreign body instead.", sec: "ddx" },
        { t: "Swallowing", a: "Drooling, won't drink.", k: "ok", why: "Drooling suggests the object is stuck in the oesophagus.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway and chest", a: "<b>No stridor; clear chest.</b>", k: "key", why: "Points to the oesophagus, not the airway.", sec: "ddx" },
        { t: "Abdomen", a: "Soft.", k: "ok", why: "No sign of perforation.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "X-ray neck to abdomen", tier: 2, tat: 30, a: "<b>Round disc at the upper oesophagus with a double-ring (halo) edge.</b>", k: "key", why: "A halo or double ring marks a button battery rather than a coin.", sec: "invest" },
        { t: "CT chest", tier: 3, tat: 240, a: "Not needed — object seen.", k: "low", why: "CT is for when X-ray is negative.", sec: "invest" }
      ] },
      { type: "choose", tag: "Identify", q: "What is on the X-ray?", sec: "pearls",
        teach: "A round radio-opaque disc with a halo (double-ring) edge is a button battery, not a coin. In the oesophagus it is an emergency because it burns within hours. Stridor or wheeze would suggest the airway.",
        options: [
          { t: "Button battery in the oesophagus — an emergency", ok: true, why: "The halo edge identifies a battery, which burns within hours.", ref: "Merck: Esophageal foreign bodies" },
          { t: "A coin — wait 24 hours", ok: false, harm: 40, pit: "coin", why: "Assuming a battery is a coin allows burns and perforation." },
          { t: "Airway foreign body — bronchoscopy", ok: false, harm: 15, why: "No stridor or wheeze; the disc is in the oesophagus." },
          { t: "Food bolus", ok: false, harm: 20, why: "A metal disc with a halo is a battery." }
        ] },
      { type: "choose", tag: "Act", q: "What now?", sec: "manage", heal: 15,
        teach: "Button batteries and sharp objects in the oesophagus, and complete obstruction, need emergent endoscopy (Merck). Endoscopic removal in children is at JDWNRH and some regional hospitals. Honey before removal in children over 1 year is expert opinion.",
        options: [
          { t: "Immediate referral for emergency endoscopic removal; nil by mouth; honey en route if over 1 year (expert opinion)", ok: true, why: "Emergent endoscopy is needed for a battery in the oesophagus.", ref: "Merck; Bhutan note in chapter" },
          { t: "Observe 24 hours and repeat X-ray", ok: false, harm: 40, pit: "coin", why: "Observation is for blunt objects, not batteries." },
          { t: "Make her vomit", ok: false, harm: 30, why: "Inducing vomiting risks aspiration and more injury." },
          { t: "Give a laxative to push it through", ok: false, harm: 30, why: "A battery stuck in the oesophagus will not pass; it must be removed." }
        ] },
      { type: "choose", tag: "Coin", scene: "<p>Next week a <b>well toddler</b> swallowed a coin; X-ray shows it <b>in the stomach</b>.</p>", q: "Plan?", sec: "manage",
        teach: "More than 80% of objects reaching the stomach pass. Blunt objects in the stomach: wait, X-ray at 48–72 hours then weekly; remove if large (> 2.5 cm wide or > 6 cm long) or retained.",
        options: [
          { t: "Wait; check stools; X-ray in 48–72 hours then weekly if not passed", ok: true, why: "Most coins in the stomach pass on their own.", ref: "Merck: Gastric foreign bodies" },
          { t: "Emergency endoscopy tonight", ok: false, harm: 15, why: "A coin in the stomach of a well child can wait." },
          { t: "Laparotomy", ok: false, harm: 35, why: "Surgery is not needed for a coin that will pass." },
          { t: "No follow-up needed at all", ok: false, harm: 10, why: "Repeat X-ray if the coin is not seen in the stool." }
        ] },
      { type: "choose", tag: "Magnets", scene: "<p>A 6-year-old swallowed <b>two small magnets</b>; X-ray shows them together in the <b>bowel</b>.</p>", q: "Plan?", sec: "scenarios",
        teach: "Two or more magnets can attract through the bowel wall, causing fistula and perforation. Remove; surgical review if in the bowel.",
        options: [
          { t: "Surgical review and removal — magnets can pinch bowel walls together", ok: true, why: "Multiple magnets cause fistula and perforation.", ref: "Merck: Swallowed objects" },
          { t: "Wait for them to pass like a coin", ok: false, harm: 35, pit: "magnets", why: "Waiting with two magnets risks perforation." },
          { t: "Give a laxative and discharge", ok: false, harm: 30, pit: "magnets", why: "Magnets in the bowel need surgical review." },
          { t: "Another magnet to pull them out", ok: false, harm: 25, why: "This makes the danger worse." }
        ] }
    ],
    debrief: `<ul><li><b>Battery has a halo</b> on X-ray — don't call it a coin.</li>
      <li><b>Emergent endoscopy:</b> batteries, sharp objects, complete obstruction.</li>
      <li><b>Coin in the stomach:</b> wait; X-ray 48–72 h.</li>
      <li><b>Two magnets:</b> remove — fistula and perforation.</li>
      <li>Stridor or wheeze → think airway.</li></ul>`
  });
})();
