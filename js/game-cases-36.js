/* Clinical Quest cases, set 36 (17 Dec 2026): Grade-1 BHU cases, seventh set (band 2, diff 2) —
   datura seeds, food anaphylaxis in a child, kerosene in a soft-drink bottle,
   vaginal thrush, anal fissure.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Datura seeds ===================== */
  add({
    id: "datura-children", chapter: "datura-poisoning", chapterTitle: "Datura (thorn apple) poisoning",
    title: "Picking at the air", teaser: "Two brothers ate seeds from a spiky fruit by the road. Now they're hot, flushed, wide-eyed and picking at things that aren't there.", specialty: "Toxicology", hue: 280, level: 2, diff: 2, band: 2,
    badge: "Hot, Dry, Red", diagnosis: "Anticholinergic (datura) poisoning",
    patient: "Boy, 7 years, 22 kg (and his brother)", setting: "Grade 1 BHU",
    vitals: { Pulse: "148", Temp: "38.9 °C", BP: "124/80", RR: "24" }, start: 50, target: 23,
    objectives: [
      { t: "Recognise the anticholinergic toxidrome", stages: [3] },
      { t: "Treat agitation, heat and retention", stages: [4, 5] },
      { t: "Tell it apart from organophosphate", stages: [7] }
    ],
    pitfalls: [
      { id: "give-atropine", t: "Giving atropine to an anticholinergic patient." },
      { id: "restrain", t: "Restraining instead of sedating." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>Two brothers (7 and 9) ate <b>seeds from a spiky fruit</b> near the road 1 hour ago. The 7-year-old (22 kg) is <b>agitated, hallucinating and picking at the air</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What did they eat? Bring the plant", a: "<b>Spiky green fruit with many small seeds.</b>", k: "key", why: "Datura (thorn apple).", sec: "overview" },
        { t: "When?", a: "1 hour ago.", k: "key", why: "Onset 30–60 min; lasts 24–48 h.", sec: "glance" },
        { t: "Urine passed?", a: "Not since.", k: "ok", why: "Retention.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin, pupils", a: "<b>Hot, dry, flushed skin; wide pupils.</b>", k: "key", why: "Anticholinergic signs.", sec: "presentation" },
        { t: "Mental state", a: "<b>Delirious, picking at the air.</b>", k: "key", why: "Central anticholinergic effect.", sec: "presentation" },
        { t: "Bladder, bowel sounds", a: "Full bladder; quiet bowel.", k: "key", why: "Retention and ileus.", sec: "presentation" },
        { t: "Neck", a: "Supple.", k: "ok", why: "Exclude meningitis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>5.9 mmol/L.</b>", k: "key", why: "Exclude hypoglycaemia in delirium.", sec: "invest" },
        { t: "ECG", tier: 2, tat: 30, a: "Sinus tachycardia, narrow QRS.", k: "ok", why: "Broad QRS suggests tricyclics.", sec: "invest" }
      ] },
      { type: "choose", tag: "Toxidrome", q: "Hot, dry, flushed, wide pupils, delirium, tachycardia, retention. What?", sec: "patho",
        teach: "Anticholinergic toxidrome: agitation, hallucinations, seizures, tachycardia, hyperthermia, dilated pupils, dry warm skin, retention, absent bowel sounds. Tropane alkaloids (atropine, scopolamine) block muscarinic receptors.",
        options: [
          { t: "Anticholinergic poisoning from datura seeds", ok: true, why: "Classic toxidrome after eating seeds.", ref: "Bhutan STG; Merck" },
          { t: "Organophosphate poisoning", ok: false, why: "That is wet with pinpoint pupils." },
          { t: "Meningitis", ok: false, why: "Neck is supple; plant history." },
          { t: "Sympathomimetic", ok: false, why: "Sympathomimetics cause sweaty skin." }
        ] },
      { type: "choose", tag: "Calm", q: "He's thrashing and pulling at the drip. What do you do?", sec: "manage", heal: 15,
        teach: "ABCDE, quiet room, continuous observation; diazepam 10 mg IV (child 0.2 mg/kg → 22 kg ≈ 4.4 mg) for agitation or seizures. Physical restraint worsens hyperthermia.",
        options: [
          { t: "Quiet room, diazepam about 4.4 mg IV (0.2 mg/kg), continuous observation", ok: true, why: "Sedation controls delirium and heat production.", ref: "Bhutan STG" },
          { t: "Tie him down", ok: false, harm: 15, pit: "restrain", why: "Struggling raises temperature." },
          { t: "Diazepam 44 mg IV", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 0.2 mg/kg is 4.4 mg." },
          { t: "Atropine", ok: false, harm: 30, pit: "give-atropine", why: "Datura is atropine — it would worsen him." }
        ] },
      { type: "choose", tag: "Supportive", q: "Temperature 38.9, full bladder. What else?", sec: "manage",
        teach: "Cooling; catheter for retention; activated charcoal if early and airway safe; broad QRS → sodium bicarbonate. Lasts 24–48 h — refer for observation.",
        options: [
          { t: "Cool him, relieve retention (catheter), refer for 24–48 h observation", ok: true, why: "Heat and retention are dangerous; effects last a day or two.", ref: "Chapter" },
          { t: "Paracetamol only for the 'fever'", ok: false, harm: 10, why: "Heat is from no sweating — cool physically." },
          { t: "Send home once calm", ok: false, harm: 20, why: "Toxicity lasts 24–48 hours after seeds." },
          { t: "Induce vomiting", ok: false, harm: 15, why: "Aspiration risk in delirium." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is his skin dry and hot?", sec: "patho",
        teach: "Muscarinic block stops sweating → hyperthermia; also tachycardia, mydriasis, ileus, retention, delirium.",
        options: [
          { t: "Blocked muscarinic receptors stop sweating, so heat can't escape", ok: true, why: "Explains physical cooling.", ref: "Merck" },
          { t: "Infection", ok: false, why: "Toxin effect, not infection." },
          { t: "Dehydration only", ok: false, why: "Sweat glands are blocked." },
          { t: "Allergy", ok: false, why: "It's a drug effect, not allergy." }
        ] },
      { type: "choose", tag: "Contrast", q: "How would organophosphate poisoning differ?", sec: "ddx",
        teach: "Organophosphate: pinpoint pupils, secretions, slow pulse (wet). Anticholinergic: wide pupils, dry skin, fast pulse. Atropine treats OP; it poisons the anticholinergic patient.",
        options: [
          { t: "OP is wet with pinpoint pupils and slow pulse; datura is dry with wide pupils and fast pulse", ok: true, why: "Opposite toxidromes, opposite treatments.", ref: "Bhutan STG" },
          { t: "They look the same", ok: false, why: "The two toxidromes are opposites." },
          { t: "Both need atropine", ok: false, harm: 15, pit: "give-atropine", why: "Atropine worsens datura poisoning." },
          { t: "OP causes hot dry skin", ok: false, why: "Organophosphates cause sweating." }
        ] }
    ],
    debrief: `<ul><li><b>Anticholinergic:</b> hot, dry, red, wide pupils, delirium, tachycardia, retention.</li>
      <li><b>Treat:</b> quiet room, diazepam (child 0.2 mg/kg), cooling, catheter; observe 24–48 h.</li>
      <li><b>Never atropine</b> — datura is atropine.</li>
      <li><b>Opposite of organophosphate</b> (wet, pinpoint, slow).</li></ul>`
  });

  /* ===================== 2. Food anaphylaxis in a child ===================== */
  add({
    id: "anaphylaxis-peanut-child", chapter: "anaphylaxis-child", chapterTitle: "Anaphylaxis — Children",
    title: "The birthday biscuit", teaser: "A 5-year-old ate a peanut biscuit, then coughed, vomited, wheezed and came out in hives. She's gone pale and quiet. The dose is small — the delay is deadly.", specialty: "Emergency", hue: 0, level: 2, diff: 2, band: 2,
    badge: "Thigh, Now", diagnosis: "Food (peanut) anaphylaxis",
    patient: "Girl, 5 years, 18 kg", setting: "Grade 1 BHU",
    vitals: { Pulse: "152", RR: "36", SpO2: "92%", CRT: "3 s" }, start: 40, target: 22,
    objectives: [
      { t: "Recognise anaphylaxis in a child", stages: [3] },
      { t: "Give IM adrenaline at the right dose", stages: [4] },
      { t: "Support, observe and plan", stages: [5, 7] }
    ],
    pitfalls: [
      { id: "antihistamine-first", t: "Antihistamine or steroid before adrenaline." },
      { id: "stand-child", t: "Standing or walking the child." },
      { id: "dose-error", t: "Dose errors." },
      { id: "early-home", t: "Sending home too early." }
    ],
    intro: "<p>A 5-year-old (18 kg) ate a <b>biscuit with peanuts</b> at a party 15 minutes ago, then <b>coughed, vomited and wheezed</b>; hives and swollen eyelids. She is <b>pale and quiet</b>.</p>",
    stages: [
      { type: "history", q: "Ask (quickly).", items: [
        { t: "What did she eat, when?", a: "<b>Peanut biscuit, 15 minutes ago.</b>", k: "key", why: "Likely trigger.", sec: "overview" },
        { t: "Asthma?", a: "<b>Mild asthma.</b>", k: "key", why: "Asthma raises risk.", sec: "presentation" },
        { t: "Previous reactions", a: "Lip swelling once with peanuts.", k: "ok", why: "Known allergy.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Airway, voice", a: "Hoarse cough; no stridor.", k: "key", why: "Airway danger signs.", sec: "presentation" },
        { t: "Breathing", a: "<b>Wheeze, RR 36, SpO₂ 92%.</b>", k: "key", why: "Breathing involvement.", sec: "presentation" },
        { t: "Circulation", a: "<b>Pale, cool hands, CRT 3 s, quiet.</b>", k: "key", why: "BP falls late in children.", sec: "overview" },
        { t: "Skin", a: "Hives, swollen eyelids.", k: "ok", why: "Skin signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "None — treat now", tier: 1, tat: 1, a: "<b>Clinical diagnosis.</b>", k: "key", why: "Never delay adrenaline for tests.", sec: "invest" },
        { t: "Wait for a BP reading", tier: 1, tat: 10, a: "BP falls late.", k: "harm", why: "Delays adrenaline.", sec: "overview" }
      ] },
      { type: "choose", tag: "Recognise", q: "Wheeze, SpO₂ 92%, pale and quiet with hives after peanuts. What?", sec: "glance",
        teach: "Anaphylaxis: breathing or circulation affected after a likely trigger. In children low BP is a late sign: tachycardia, poor perfusion, floppiness come first.",
        options: [
          { t: "Anaphylaxis — breathing and circulation involved", ok: true, why: "Give IM adrenaline straight away.", ref: "RCUK 2021; WAO 2020" },
          { t: "Asthma attack", ok: false, harm: 15, why: "Hives and peanuts point to anaphylaxis." },
          { t: "Allergic rash only", ok: false, harm: 20, why: "Wheeze and pallor mean anaphylaxis." },
          { t: "Choking", ok: false, why: "Hives and vomiting after an allergen." }
        ] },
      { type: "choose", tag: "Adrenaline", q: "18 kg. Adrenaline 1 mg/mL IM dose?", sec: "manage", heal: 20,
        teach: "RCUK 2021: 6 months–6 y 0.15 mL; 6–12 y 0.3 mL; over 12 y 0.5 mL; or 0.01 mL/kg (18 kg → 0.18 mL), max 0.5 mL; anterolateral thigh; repeat every 5 minutes. (Bhutan Snakebite Guideline lists lower doses.)",
        options: [
          { t: "0.15 mL (age) or 0.18 mL (0.01 mL/kg) of 1 mg/mL IM into the thigh now; repeat in 5 minutes if needed", ok: true, why: "Small, safe, life-saving dose.", ref: "RCUK 2021; chapter" },
          { t: "1.8 mL of 1 mg/mL", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 0.18 mL." },
          { t: "Cetirizine and hydrocortisone first", ok: false, harm: 20, pit: "antihistamine-first", why: "Adjuncts only; adrenaline first." },
          { t: "IV adrenaline bolus", ok: false, harm: 20, why: "IM is the safe route; IV only as infusion in monitored care." }
        ] },
      { type: "choose", tag: "Support", q: "After adrenaline, what else?", sec: "manage",
        teach: "Lie flat (sit if breathless; don't walk them); high-flow oxygen; IV/IO; 10 mL/kg crystalloid bolus (180 mL), repeat; wheeze: salbutamol 2.5–5 mg nebulised.",
        options: [
          { t: "Lie her down (sit if breathless), oxygen, 180 mL saline bolus (10 mL/kg), nebulised salbutamol for wheeze", ok: true, why: "Supports breathing and circulation.", ref: "RCUK 2021" },
          { t: "Walk her to the ambulance", ok: false, harm: 20, pit: "stand-child", why: "Standing can cause collapse." },
          { t: "1,800 mL bolus", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 10 mL/kg is 180 mL." },
          { t: "Nothing more — adrenaline is enough", ok: false, harm: 10, why: "Oxygen and fluids help as well." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does adrenaline work so well?", sec: "patho",
        teach: "Allergen → mast cell release → airway swelling, bronchospasm, leaky vessels; IM adrenaline reverses all three.",
        options: [
          { t: "It tightens leaky vessels, opens airways and reduces swelling all at once", ok: true, why: "Explains why it comes first.", ref: "Chapter" },
          { t: "It blocks histamine only", ok: false, why: "Blocking histamine is an antihistamine." },
          { t: "It sedates the child", ok: false, why: "Adrenaline is a stimulant, not a sedative." },
          { t: "It's an antibiotic", ok: false, why: "Adrenaline is a hormone, not an antibiotic." }
        ] },
      { type: "choose", tag: "After", q: "She's better after one dose. Plan?", sec: "manage",
        teach: "Observe 6–12 hours; refer to paediatric allergy; anaphylaxis action plan for home and school; cetirizine for itch (2–5 y 2.5 mg twice daily).",
        options: [
          { t: "Refer for 6–12 hour observation, allergy referral, written plan for home and school, avoid peanuts", ok: true, why: "Reactions can recur; a plan saves the next time.", ref: "RCUK 2021" },
          { t: "Home now", ok: false, harm: 20, pit: "early-home", why: "She needs 6–12 hours of observation." },
          { t: "Small amounts of peanut to desensitise", ok: false, harm: 25, why: "Desensitisation is only under specialists." },
          { t: "No follow-up", ok: false, harm: 10, why: "Needs allergy review and a plan." }
        ] }
    ],
    debrief: `<ul><li><b>Anaphylaxis:</b> breathing or circulation affected after a likely trigger — BP falls late in children.</li>
      <li><b>IM adrenaline 1 mg/mL</b> into the thigh: 0.01 mL/kg (max 0.5 mL), or by age (0.15 / 0.3 / 0.5 mL); repeat every 5 min.</li>
      <li><b>Lie flat</b> (sit if breathless), oxygen, 10 mL/kg fluid, salbutamol for wheeze.</li>
      <li><b>Antihistamines and steroids</b> are adjuncts only.</li>
      <li><b>Observe 6–12 h;</b> allergy referral and a written plan.</li></ul>`
  });

  /* ===================== 3. Kerosene in a soft-drink bottle ===================== */
  add({
    id: "kerosene-toddler", chapter: "poisoning-child", chapterTitle: "Poisoning — Children",
    title: "Kerosene in a soft-drink bottle", teaser: "A 2-year-old drank from a soda bottle full of kerosene, coughed and gagged, and now breathes fast. The danger is in the lungs, not the stomach.", specialty: "Toxicology", hue: 40, level: 2, diff: 2, band: 2,
    badge: "Don't Make Him Vomit", diagnosis: "Hydrocarbon (kerosene) aspiration",
    patient: "Boy, 2 years, 12 kg", setting: "Grade 1 BHU, Wangdue",
    vitals: { RR: "50", SpO2: "93%", Pulse: "140", Temp: "37.4 °C" }, start: 50, target: 19,
    objectives: [
      { t: "Understand the lung danger", stages: [3] },
      { t: "Avoid harmful treatments and give oxygen", stages: [4, 5] },
      { t: "Know the small-dose killers and prevention", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "induce-vomit", t: "Inducing vomiting or lavage." },
      { id: "charcoal-hc", t: "Charcoal for kerosene." },
      { id: "early-home", t: "Sending home before 6 hours." }
    ],
    intro: "<p>A 2-year-old drank from a <b>soft-drink bottle of kerosene</b> 30 minutes ago, <b>coughed and gagged</b>, and now breathes at 50 per minute.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What and how much? Bring the bottle", a: "<b>Kerosene, a mouthful or two.</b>", k: "key", why: "Hydrocarbon.", sec: "overview" },
        { t: "Coughing or choking after?", a: "<b>Coughed and gagged straight away.</b>", k: "key", why: "Suggests aspiration.", sec: "presentation" },
        { t: "Other substances?", a: "None.", k: "ok", why: "Mixed ingestion.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Breathing", a: "<b>RR 50, mild indrawing, SpO₂ 93%.</b>", k: "key", why: "Chemical pneumonitis.", sec: "presentation" },
        { t: "Smell, consciousness", a: "Smells of kerosene; alert.", k: "ok", why: "Confirms ingestion.", sec: "presentation" },
        { t: "Mouth", a: "No burns.", k: "ok", why: "Corrosive mimic.", sec: "overview" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "SpO₂ monitoring", tier: 1, tat: 2, a: "<b>93% on air.</b>", k: "key", why: "Guides oxygen and referral.", sec: "manage" },
        { t: "Chest X-ray", tier: 3, tat: 240, a: "At hospital if symptoms persist.", k: "low", why: "Not before stabilising.", sec: "manage" }
      ] },
      { type: "choose", tag: "Danger", q: "Where is the danger with kerosene?", sec: "patho",
        teach: "Hydrocarbons: low viscosity → aspirated into lungs → chemical pneumonitis. The danger is in the lungs, not the stomach.",
        options: [
          { t: "In the lungs — thin kerosene is easily inhaled and causes chemical pneumonitis", ok: true, why: "Explains no vomiting and oxygen.", ref: "Chapter; Bhutan STG" },
          { t: "In the stomach — it must be emptied", ok: false, harm: 20, pit: "induce-vomit", why: "Vomiting causes more aspiration." },
          { t: "In the liver", ok: false, why: "Lungs are the main target." },
          { t: "Nowhere — kerosene is harmless", ok: false, harm: 15, why: "Pneumonitis can be severe." }
        ] },
      { type: "choose", tag: "Don't", q: "His grandmother wants to make him vomit. Your treatment?", sec: "manage", heal: 15,
        teach: "Kerosene: no vomiting, no charcoal, no lavage. Oxygen; observe 6 hours; well at 6 hours with normal SpO₂ = home. Antibiotics only for later pneumonia; no steroids.",
        options: [
          { t: "No vomiting, charcoal or lavage; oxygen; refer for observation as he is breathless", ok: true, why: "Supports the lungs without more aspiration.", ref: "Chapter; Bhutan STG" },
          { t: "Salt water to make him vomit", ok: false, harm: 25, pit: "induce-vomit", why: "Vomiting spreads kerosene into the lungs." },
          { t: "Activated charcoal", ok: false, harm: 15, pit: "charcoal-hc", why: "Doesn't bind kerosene; may cause vomiting." },
          { t: "Steroids and antibiotics now", ok: false, harm: 10, why: "Neither prevents pneumonitis." }
        ] },
      { type: "choose", tag: "Observe", scene: "<p><b>His cousin</b> also sipped kerosene but never coughed; he is well with SpO₂ 99%.</p>", q: "How long to watch him?", sec: "manage",
        teach: "Observe at least 6 hours; well at 6 hours with normal SpO₂ = home with advice to return for cough or fast breathing.",
        options: [
          { t: "Observe 6 hours; if well with normal SpO₂, home with return advice", ok: true, why: "Pneumonitis usually declares itself within 6 hours.", ref: "Chapter" },
          { t: "Home at once", ok: false, harm: 15, pit: "early-home", why: "Symptoms can develop over hours." },
          { t: "Admit for a week", ok: false, why: "Not needed if well at 6 hours." },
          { t: "Antibiotics prophylaxis", ok: false, harm: 5, why: "Only for later pneumonia." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is one adult tablet so dangerous for a toddler?", sec: "patho",
        teach: "Small body, big dose: a single adult tablet is a large mg/kg dose for a 10 kg toddler. Small-dose killers: tricyclics, opioids, sulfonylureas, calcium-channel blockers, clonidine, camphor, methyl salicylate — admit and observe 12–24 h even if well.",
        options: [
          { t: "The dose per kg is huge in a small child — some drugs kill with one or two tablets", ok: true, why: "Admit after small-dose killers even if well.", ref: "Chapter" },
          { t: "Children metabolise faster", ok: false, why: "Dose per kg is the issue." },
          { t: "It isn't", ok: false, harm: 10, why: "Some tablets kill toddlers." },
          { t: "Tablets dissolve faster in children", ok: false, why: "The mg/kg dose is the problem." }
        ] },
      { type: "choose", tag: "Prevent", q: "Prevention advice?", sec: "glance",
        teach: "Common in Bhutan: kerosene and diesel stored in drink bottles, iron-folate tablets from ANC, parents' medicines. Store in labelled original containers out of reach.",
        options: [
          { t: "Never store kerosene in drink bottles; keep fuels and medicines locked, labelled and out of reach", ok: true, why: "Most childhood poisonings are preventable.", ref: "Chapter Bhutan note" },
          { t: "Teach the child kerosene is bad", ok: false, why: "Toddlers can't be relied on." },
          { t: "Keep it under the sink", ok: false, harm: 10, why: "Under the sink is within a toddler's reach." },
          { t: "Nothing can be done", ok: false, why: "Safe storage prevents most poisonings." }
        ] }
    ],
    debrief: `<ul><li><b>Kerosene:</b> the danger is aspiration pneumonitis.</li>
      <li><b>No vomiting, no charcoal, no lavage;</b> oxygen; observe 6 h.</li>
      <li><b>Small-dose killers</b> (tricyclics, opioids, sulfonylureas, CCBs, clonidine, camphor): admit 12–24 h.</li>
      <li><b>Prevent:</b> never store fuel in drink bottles; lock medicines away.</li></ul>`
  });

  /* ===================== 4. Vaginal thrush ===================== */
  add({
    id: "thrush-after-antibiotics", chapter: "vulvovaginal-candidiasis", chapterTitle: "Vulvovaginal Candidiasis (Vaginal Thrush)",
    title: "Itch after the antibiotics", teaser: "A woman finished a course of antibiotics and now has vulval itch and a thick white discharge. Simple — unless she's pregnant, diabetic or keeps getting it.", specialty: "Gynaecology", hue: 300, level: 2, diff: 2, band: 2,
    badge: "Treat Symptoms, Not Swabs", diagnosis: "Uncomplicated vulvovaginal candidiasis",
    patient: "Woman, 29 years", setting: "Grade 1 BHU",
    vitals: { Temp: "36.8 °C", Pulse: "78" }, start: 55, target: 21,
    objectives: [
      { t: "Recognise thrush and its mimics", stages: [3] },
      { t: "Treat by Bhutan STG", stages: [4] },
      { t: "Adjust for pregnancy and recurrence", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "fluconazole-preg", t: "Oral fluconazole in pregnancy." },
      { id: "treat-swab", t: "Treating yeast on a swab without symptoms." },
      { id: "treat-partner", t: "Routinely treating partners." }
    ],
    intro: "<p>A 29-year-old finished <b>amoxicillin</b> for a chest infection a week ago. She now has <b>vulval itch, soreness and a thick white discharge</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Discharge: colour, smell", a: "<b>Thick, white, curdy; no bad smell.</b>", k: "key", why: "Typical thrush.", sec: "presentation" },
        { t: "Pregnant? Diabetes?", a: "<b>Not pregnant; no diabetes known.</b>", k: "key", why: "Complicated cases need different treatment.", sec: "overview" },
        { t: "Episodes this year", a: "First.", k: "key", why: "Recurrent = 3+ a year.", sec: "manage" },
        { t: "New partner, STI risk", a: "Long-term partner.", k: "ok", why: "STI mimics.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Vulva and vagina", a: "<b>Red, swollen vulva, scratch marks, curdy white discharge.</b>", k: "key", why: "Typical signs.", sec: "presentation" },
        { t: "Cervix", a: "Healthy, no pus.", k: "ok", why: "Cervicitis mimic.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Vaginal pH", tier: 1, tat: 2, a: "<b>4.2.</b>", k: "key", why: "pH < 4.5 fits candida (BV and trichomonas are higher).", sec: "invest" },
        { t: "KOH wet mount if available", tier: 2, tat: 30, a: "Yeast and pseudohyphae.", k: "ok", why: "Confirms.", sec: "invest" },
        { t: "Urine glucose", tier: 1, tat: 2, a: "Negative.", k: "ok", why: "Diabetes screen.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Itch, curdy white discharge, pH 4.2, after antibiotics.", sec: "ddx",
        teach: "Thrush: itch, soreness, thick curdy discharge; pH < 4.5. BV: white discharge with fishy odour (pH higher). Trichomonas: yellow-green frothy discharge, red walls. Risks: diabetes, pregnancy, antibiotics, obesity.",
        options: [
          { t: "Vulvovaginal candidiasis after antibiotics", ok: true, why: "Typical symptoms, signs and pH.", ref: "Bhutan STG; CDC" },
          { t: "Bacterial vaginosis", ok: false, why: "BV has a fishy odour and higher pH." },
          { t: "Trichomoniasis", ok: false, why: "That's frothy yellow-green." },
          { t: "Gonorrhoea", ok: false, why: "Her cervix is healthy with no pus." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment (uncomplicated)?", sec: "manage", heal: 15,
        teach: "Bhutan STG: clotrimazole pessary 200 mg nightly × 3 (NEML lists 100 mg — use 2 per night), or fluconazole 150 mg once. No partner treatment.",
        options: [
          { t: "Clotrimazole 200 mg pessary nightly for 3 nights (two 100 mg), or fluconazole 150 mg once", ok: true, why: "Both cure uncomplicated thrush.", ref: "Bhutan STG Table 9.1; CDC" },
          { t: "Fluconazole 1,500 mg once", ok: false, harm: 25, why: "A tenfold error — 150 mg." },
          { t: "Metronidazole", ok: false, harm: 15, why: "That treats BV or trichomonas." },
          { t: "Treat her partner too", ok: false, harm: 10, pit: "treat-partner", why: "Partners aren't treated routinely." }
        ] },
      { type: "choose", tag: "Why?", q: "Why did antibiotics trigger it?", sec: "patho",
        teach: "Candida colonises the vagina; triggers (antibiotics, pregnancy, diabetes) → overgrowth → inflammation.",
        options: [
          { t: "Antibiotics kill protective vaginal bacteria, letting candida overgrow", ok: true, why: "This explains the antibiotic trigger.", ref: "CDC; chapter" },
          { t: "Amoxicillin contains yeast", ok: false, why: "It removes competing bacteria." },
          { t: "It was caught from her partner", ok: false, why: "Not usually sexually spread." },
          { t: "Poor hygiene", ok: false, harm: 5, why: "Overgrowth after antibiotics." }
        ] },
      { type: "choose", tag: "Pregnant", scene: "<p><b>Another woman</b>, 24 weeks pregnant, has the same symptoms.</p>", q: "Treatment?", sec: "manage",
        teach: "Pregnancy: topical azole for 7 days only — no oral fluconazole (CDC).",
        options: [
          { t: "Clotrimazole pessary for 7 nights; no oral fluconazole", ok: true, why: "Topical is safe; oral fluconazole is avoided.", ref: "CDC 2021" },
          { t: "Fluconazole 150 mg once", ok: false, harm: 25, pit: "fluconazole-preg", why: "Avoid oral fluconazole in pregnancy." },
          { t: "3-night pessary course", ok: false, harm: 5, why: "Use a 7-day course in pregnancy." },
          { t: "No treatment in pregnancy", ok: false, harm: 15, why: "Topical treatment is safe." }
        ] },
      { type: "choose", tag: "Recurrent", scene: "<p><b>Another woman</b>: her fourth episode this year.</p>", q: "What now?", sec: "manage",
        teach: "Recurrent (≥3/year): confirm by culture, look for diabetes; induction 7–14 days topical or fluconazole 100–200 mg every 3 days × 3, then weekly for 6 months.",
        options: [
          { t: "Confirm with culture, check for diabetes, induction then weekly fluconazole for 6 months", ok: true, why: "Suppression prevents relapse; diabetes is a key cause.", ref: "CDC 2021" },
          { t: "Another single dose each time", ok: false, harm: 15, why: "Recurrent cases need suppression." },
          { t: "Treat her partner", ok: false, harm: 5, pit: "treat-partner", why: "Partners aren't treated routinely." },
          { t: "Treat the swab without symptoms", ok: false, harm: 5, pit: "treat-swab", why: "Treat symptoms, not swabs." }
        ] }
    ],
    debrief: `<ul><li><b>Thrush:</b> itch, soreness, thick curdy discharge, pH &lt; 4.5; triggers — antibiotics, pregnancy, diabetes.</li>
      <li><b>Uncomplicated:</b> clotrimazole 200 mg × 3 nights (two 100 mg pessaries) or fluconazole 150 mg once.</li>
      <li><b>Pregnancy:</b> topical 7 days; no oral fluconazole.</li>
      <li><b>Recurrent (≥3/yr):</b> culture, check diabetes, induction + 6 months weekly fluconazole.</li>
      <li><b>Treat symptoms, not swabs;</b> partners not treated.</li></ul>`
  });

  /* ===================== 5. Anal fissure ===================== */
  add({
    id: "fissure-thimphu", chapter: "haemorrhoids-adult", chapterTitle: "Haemorrhoids & Anal Fissure",
    title: "Like passing glass", teaser: "Three weeks of severe pain when passing hard stools, with streaks of blood. Is it piles? Look before you put a finger in.", specialty: "Surgery", hue: 15, level: 2, diff: 2, band: 2,
    badge: "Soften the Stool", diagnosis: "Acute posterior anal fissure",
    patient: "Man, 30 years", setting: "Grade 1 BHU, Thimphu",
    vitals: { Pulse: "78", BP: "122/78" }, start: 55, target: 21,
    objectives: [
      { t: "Tell fissure from piles", stages: [3] },
      { t: "Treat the bowel habit and pain", stages: [4] },
      { t: "Know alarm features and referral", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "dre-fissure", t: "Digital rectal exam in acute fissure pain." },
      { id: "miss-cancer", t: "Missing colorectal cancer alarm features." }
    ],
    intro: "<p>A 30-year-old has had <b>severe pain on passing hard stools</b> for 3 weeks, 'like passing glass', with <b>streaks of blood</b> on the paper.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain timing", a: "<b>Sharp during and for an hour after stool.</b>", k: "key", why: "Fissure pain.", sec: "presentation" },
        { t: "Bowel habit", a: "<b>Hard stools; little fibre or water.</b>", k: "key", why: "Hard stool tears the anoderm.", sec: "patho" },
        { t: "Weight loss, change in habit, family history?", a: "None.", k: "key", why: "Alarm features.", sec: "invest" },
        { t: "Lump that comes out?", a: "No.", k: "ok", why: "Prolapsing piles.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine (gently).", items: [
        { t: "Inspect the anus, parting the buttocks", a: "<b>Posterior midline tear.</b>", k: "key", why: "Typical fissure site.", sec: "presentation" },
        { t: "Digital rectal exam", a: "Too painful — deferred.", k: "harm", why: "Not in acute fissure pain.", sec: "invest" },
        { t: "Pallor, abdomen", a: "Normal.", k: "ok", why: "Anaemia, mass.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Inspection is enough", tier: 1, tat: 2, a: "<b>Fissure seen.</b>", k: "key", why: "Clinical diagnosis.", sec: "invest" },
        { t: "Colonoscopy", tier: 3, tat: 2880, a: "Not needed without alarm features.", k: "low", why: "Only for alarm features.", sec: "invest" }
      ] },
      { type: "choose", tag: "Which?", q: "Sharp pain on stool, blood streak, posterior midline tear. Fissure or piles?", sec: "presentation",
        teach: "Fissure: sharp pain during and after stool, streak of blood, posterior midline. Piles: painless bright red bleeding, prolapse, mucus, itch. Thrombosed external pile: sudden painful purple lump.",
        options: [
          { t: "Acute anal fissure", ok: true, why: "Painful stool with a posterior midline tear.", ref: "Bhutan STG 4.2.2" },
          { t: "Haemorrhoids", ok: false, why: "Piles bleed painlessly, without this pain." },
          { t: "Thrombosed pile", ok: false, why: "There is no purple lump at the anus." },
          { t: "Rectal cancer", ok: false, why: "Young, no alarm features, fissure seen." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Fibre 25–30 g/day, fluids, senna (laxative), lignocaine gel, warm sitz baths (STG: dilute potassium permanganate); review in 6–8 weeks.",
        options: [
          { t: "Fibre and water, senna, lignocaine gel, warm sitz baths; review in 6–8 weeks", ok: true, why: "Soft stools let the tear heal; analgesia breaks spasm.", ref: "Bhutan STG 4.2.2" },
          { t: "Anti-haemorrhoid ointment only", ok: false, harm: 5, why: "The bowel habit must change." },
          { t: "Immediate surgery", ok: false, harm: 10, why: "Most acute fissures heal conservatively." },
          { t: "Codeine for pain", ok: false, harm: 10, why: "Constipates, worsening the fissure." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do fissures fail to heal?", sec: "patho",
        teach: "Hard stool tears anoderm → pain → sphincter spasm → poor blood flow → chronic non-healing fissure, sentinel tag.",
        options: [
          { t: "Pain causes sphincter spasm, which cuts blood flow to the tear", ok: true, why: "Explains softening stools and relieving spasm.", ref: "Chapter" },
          { t: "Infection always", ok: false, why: "Spasm and poor flow are the cause." },
          { t: "Too much fibre", ok: false, why: "Fibre helps by softening stools." },
          { t: "They always heal", ok: false, why: "Some fissures become chronic." }
        ] },
      { type: "choose", tag: "Chronic", q: "At 8 weeks it's still there with a skin tag. Next?", sec: "manage",
        teach: "Chronic fissure (over 6–8 weeks): refer (topical GTN/diltiazem or sphincterotomy at hospital).",
        options: [
          { t: "Refer for chronic fissure treatment", ok: true, why: "Needs sphincter-relaxing treatment or surgery.", ref: "Bhutan STG; chapter" },
          { t: "Continue the same for a year", ok: false, harm: 5, why: "Chronic fissure needs specialist care." },
          { t: "Cut off the skin tag", ok: false, harm: 10, why: "Doesn't treat the fissure." },
          { t: "Stop fibre", ok: false, harm: 10, why: "Fibre is still needed for soft stools." }
        ] },
      { type: "choose", tag: "Alarm", scene: "<p><b>A 58-year-old woman</b> has new rectal bleeding mixed with stool, weight loss and anaemia.</p>", q: "What now?", sec: "invest",
        teach: "Refer for colonoscopy: age 50+ with new rectal bleeding; iron-deficiency anaemia, weight loss; change in bowel habit, mass, family history.",
        options: [
          { t: "Refer for colonoscopy — alarm features for colorectal cancer", ok: true, why: "Don't label this bleeding as piles.", ref: "Chapter" },
          { t: "Haemorrhoid ointment", ok: false, harm: 25, pit: "miss-cancer", why: "Alarm features need colonoscopy." },
          { t: "Iron tablets only", ok: false, harm: 20, pit: "miss-cancer", why: "Find the cause of anaemia." },
          { t: "Review in 6 months", ok: false, harm: 20, pit: "miss-cancer", why: "Waiting delays a cancer diagnosis." }
        ] }
    ],
    debrief: `<ul><li><b>Fissure:</b> sharp pain with stool, blood streak, posterior midline — look, don't do a DRE.</li>
      <li><b>Piles:</b> painless bright red bleeding, prolapse.</li>
      <li><b>Treat:</b> fibre, fluids, senna, lignocaine gel, sitz baths; chronic (&gt; 6–8 weeks) → refer.</li>
      <li><b>Alarm:</b> 50+, weight loss, anaemia, change in habit, blood mixed with stool → colonoscopy.</li></ul>`
  });
})();
