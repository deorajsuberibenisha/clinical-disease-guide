/* Clinical Quest cases, set 31 (17 Dec 2026): Grade-1 BHU cases, second set (band 2, diff 2) —
   butter-tea scald, organophosphate ingestion, impetigo with scabies in a boarding school,
   urethral discharge, lactational mastitis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Scald from butter tea ===================== */
  add({
    id: "scald-butter-tea", chapter: "burns-child", chapterTitle: "Burns — Children",
    title: "Butter tea over the chest", teaser: "A toddler pulled a cup of hot butter tea onto herself. Cool it, size it with a child's chart, and know when fluids and referral are needed.", specialty: "Paediatrics", hue: 20, level: 2, diff: 2, band: 2,
    badge: "Twenty Minutes of Cool Water", diagnosis: "16% TBSA partial-thickness scald",
    patient: "Girl, 2 years, 12 kg", setting: "Grade 1 BHU",
    vitals: { Pulse: "142", RR: "32", Temp: "36.6 °C", CRT: "2 s" }, start: 55, target: 23,
    objectives: [
      { t: "Give the right first aid", stages: [3] },
      { t: "Size the burn with the child's chart and calculate fluids", stages: [4, 5] },
      { t: "Relieve pain, refer and think safeguarding", stages: [6, 7, 9] }
    ],
    pitfalls: [
      { id: "home-remedy", t: "Toothpaste, butter, ice or no cooling." },
      { id: "adult-chart", t: "Using the adult rule of nines in a toddler." },
      { id: "no-refer", t: "Keeping a burn that meets referral criteria." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 2-year-old (12 kg) pulled a cup of <b>hot butter tea</b> over her chest and right arm <b>1 hour ago</b>. Her mother put toothpaste on it.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What, when, how?", a: "<b>Hot tea from a low table, 1 hour ago; mother saw it happen.</b>", k: "key", why: "Story fits the pattern — against abuse.", sec: "presentation" },
        { t: "First aid so far", a: "<b>Toothpaste; no water.</b>", k: "key", why: "Cooling can still help.", sec: "manage" },
        { t: "Smoke, fire, face?", a: "No fire; face spared.", k: "key", why: "Inhalation and face burns need referral.", sec: "presentation" },
        { t: "Vaccinations", a: "Up to date.", k: "ok", why: "Tetanus status.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Burned area and depth", a: "<b>Blisters over half the front of the trunk and most of the right arm; pink, moist, painful.</b>", k: "key", why: "Partial thickness; needs sizing.", sec: "overview" },
        { t: "Airway, breathing, circulation", a: "Crying, CRT 2 s.", k: "key", why: "ABCDE first.", sec: "presentation" },
        { t: "Pattern: splash marks, glove or stocking pattern?", a: "Irregular splash marks.", k: "ok", why: "Splash marks fit an accident.", sec: "presentation" },
        { t: "Weight", a: "12 kg.", k: "ok", why: "Needed for fluids and doses.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests at the BHU?", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>92 mg/dL.</b>", k: "key", why: "Small children get hypoglycaemic when not fed.", sec: "patho" },
        { t: "Full blood tests", tier: 3, tat: 120, a: "At the referral hospital.", k: "low", why: "Major burn bloods are done where she is treated.", sec: "invest" }
      ] },
      { type: "choose", tag: "First aid", q: "What first aid now?", sec: "glance",
        teach: "First aid: cool running water for 20 minutes (still useful up to 3 hours), keep the child warm, cover with cling film. Remove toothpaste gently.",
        options: [
          { t: "Cool running water for 20 minutes, keep her warm, cover with cling film", ok: true, why: "Cooling limits depth and pain; warmth prevents hypothermia.", ref: "Bhutan STG §1.9; chapter" },
          { t: "Ice packs on the burn", ok: false, harm: 15, pit: "home-remedy", why: "Ice deepens the burn and chills the child." },
          { t: "Leave the toothpaste on", ok: false, harm: 10, pit: "home-remedy", why: "Toothpaste does not cool and hides the wound." },
          { t: "Butter or oil", ok: false, harm: 15, pit: "home-remedy", why: "Traps heat and adds infection." }
        ] },
      { type: "choose", tag: "Size", q: "Half the front of the trunk plus most of the right arm. What % TBSA?", sec: "overview",
        teach: "Lund–Browder: arms 9% each, trunk 18% front at all ages; the head is 17% at 1–4 years and each leg 14.5%. Half the front trunk ≈ 9% + most of an arm ≈ 7% = 16% TBSA. Count blistered and deeper areas, not simple redness.",
        options: [
          { t: "About 16% (9% trunk + 7% arm)", ok: true, why: "Uses the child's chart for trunk and arm.", ref: "Lund–Browder; chapter" },
          { t: "About 4% — it's only one arm", ok: false, harm: 15, why: "Underestimates; fluids would be missed." },
          { t: "About 36% using adult nines for the whole trunk", ok: false, harm: 10, pit: "adult-chart", why: "Only half the front is burned." },
          { t: "Count the red, unblistered skin too", ok: false, harm: 5, why: "Simple redness is not counted." }
        ] },
      { type: "choose", tag: "Fluids", q: "16% TBSA, 12 kg. Fluid plan?", sec: "manage", heal: 10,
        teach: "Children need fluids from 10% TBSA. Parkland 4 mL × kg × %: 4 × 12 × 16 = 768 mL Ringer's lactate in 24 h, half (384 mL) in the first 8 h from the time of the burn, plus maintenance (12 kg → 1100 mL/day) with glucose; urine 1 mL/kg/h.",
        options: [
          { t: "Ringer's lactate 768 mL over 24 h (384 mL by 8 h from the burn) plus maintenance with glucose", ok: true, why: "4 × 12 × 16 = 768 mL; children also need maintenance and glucose.", ref: "Bhutan STG §1.9 (Parkland)" },
          { t: "No IV fluids — burns under 20% don't need them", ok: false, harm: 20, why: "Children need fluids from 10%." },
          { t: "7,680 mL in 24 h", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — recheck the per-kg arithmetic." },
          { t: "Half the volume from the time she arrives", ok: false, harm: 10, why: "Time runs from the burn, not arrival." }
        ] },
      { type: "choose", tag: "Pain", q: "She is screaming. Pain relief?", sec: "drugs",
        teach: "Analgesia early: morphine 0.1 mg/kg (12 kg → 1.2 mg) IV or intranasal opioid, paracetamol 15 mg/kg (180 mg); analgesia before dressings.",
        options: [
          { t: "Paracetamol 180 mg (15 mg/kg) plus morphine 1.2 mg (0.1 mg/kg) titrated", ok: true, why: "Scalds are very painful; opioid early.", ref: "Chapter drugs table" },
          { t: "Morphine 12 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 0.1 mg/kg is 1.2 mg." },
          { t: "No analgesia until the hospital", ok: false, harm: 15, why: "Pain relief before transfer and dressings." },
          { t: "Aspirin", ok: false, harm: 10, why: "Not used for pain in young children." }
        ] },
      { type: "choose", tag: "Refer", q: "Does she need referral?", sec: "glance",
        teach: "Refer: over 10% TBSA in children, full thickness, face, hands, feet, genitals, joints, circumferential, inhalation, electrical (STG); suspected abuse.",
        options: [
          { t: "Yes — over 10% TBSA in a child: refer with IV fluids running, warm, covered", ok: true, why: "Meets the STG child referral threshold.", ref: "Bhutan STG §1.9" },
          { t: "No — dress daily at the BHU", ok: false, harm: 20, pit: "no-refer", why: "Over 10% needs hospital care." },
          { t: "Refer only if blisters burst", ok: false, harm: 15, pit: "no-refer", why: "Burn size, not blistering, decides." },
          { t: "Pop all blisters before transfer", ok: false, harm: 5, why: "Cover and transfer; don't delay." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do children need fluids from a smaller burn than adults?", sec: "patho",
        teach: "Higher surface area to weight → more fluid lost per kg; small glycogen stores → hypoglycaemia when not fed. Hence fluids from 10% plus maintenance with glucose and early feeding.",
        options: [
          { t: "More skin per kg loses more fluid, and small glycogen stores risk low glucose", ok: true, why: "Explains the 10% threshold and glucose.", ref: "Chapter pathophysiology" },
          { t: "Children's blood is thinner", ok: false, why: "Surface area and stores explain it." },
          { t: "Children's burns are always deeper", ok: false, why: "They may deepen, but that isn't why." },
          { t: "They don't — same threshold as adults", ok: false, why: "Children have a lower threshold." }
        ] },
      { type: "choose", tag: "Safeguard", scene: "<p><b>Another child</b>: a sharp-edged scald on both feet like socks, no splash marks; brought 2 days later.</p>", q: "What does this suggest?", sec: "presentation",
        teach: "Glove or stocking scalds, cigarette burns, clear edges without splash marks and delay suggest abuse — treat, document, refer and inform child-protection services.",
        options: [
          { t: "Possible non-accidental injury: treat, document, refer and inform child protection", ok: true, why: "Stocking pattern without splashes plus delay.", ref: "Chapter assessment" },
          { t: "Accident — children step in hot water", ok: false, harm: 15, why: "Stepping causes splash marks, not clean sock edges." },
          { t: "Ignore — it isn't the doctor's role", ok: false, harm: 20, why: "Doctors must protect children." },
          { t: "Accuse the parents publicly", ok: false, harm: 10, why: "Follow the safeguarding pathway." }
        ] }
    ],
    debrief: `<ul><li><b>Cool</b> running water 20 minutes, keep warm, cling film — no ice, butter or toothpaste.</li>
      <li><b>Size with the child's chart</b> (head 17% at 1–4 years; arms 9%; front trunk 18%).</li>
      <li><b>Fluids from 10%:</b> Parkland 4 × kg × % (half by 8 h from the burn) plus maintenance with glucose; urine 1 mL/kg/h.</li>
      <li><b>Pain:</b> morphine 0.1 mg/kg, paracetamol 15 mg/kg.</li>
      <li><b>Refer</b> over 10%, face/hands/feet/genitals/joints, circumferential, inhalation, electrical, or suspected abuse.</li></ul>`
  });

  /* ===================== 2. Organophosphate ingestion ===================== */
  add({
    id: "op-farmer-bhu", chapter: "pesticide-poisoning", chapterTitle: "Pesticide and rat-poison poisoning",
    title: "Wet, pinpoint and slow", teaser: "A young farmer drank pesticide after a quarrel. He is drowning in his own secretions. Atropine until the chest is dry — then refer.", specialty: "Toxicology", hue: 100, level: 2, diff: 2, band: 2,
    badge: "Dry Chest", diagnosis: "Organophosphate poisoning (chlorpyrifos)",
    patient: "Man, 23 years, 60 kg", setting: "Grade 1 BHU",
    vitals: { Pulse: "48", BP: "88/56", RR: "28", SpO2: "86%" }, start: 45, target: 23,
    objectives: [
      { t: "Recognise the cholinergic toxidrome", stages: [3] },
      { t: "Atropinise correctly to the right end-point", stages: [4, 5] },
      { t: "Add pralidoxime, refer and plan for the intermediate syndrome", stages: [6, 8] },
      { t: "Arrange psychiatric care", stages: [9] }
    ],
    pitfalls: [
      { id: "pupil-endpoint", t: "Titrating atropine to pupils." },
      { id: "low-atropine", t: "Too little atropine or not doubling." },
      { id: "early-discharge", t: "Discharging before 72 h." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 23-year-old farmer <b>drank pesticide</b> 40 minutes ago after a family quarrel. He is sweating, drooling and vomiting.</p>",
    stages: [
      { type: "history", q: "Ask the family.", items: [
        { t: "The container", a: "<b>Chlorpyrifos (organophosphate).</b>", k: "key", why: "Decides antidotes.", sec: "presentation" },
        { t: "How much, when?", a: "About a mouthful, 40 minutes ago.", k: "key", why: "Timing for charcoal and monitoring.", sec: "manage" },
        { t: "Other substances (alcohol)?", a: "Some alcohol.", k: "ok", why: "Mixed ingestion.", sec: "ddx" },
        { t: "Previous self-harm", a: "None known.", k: "ok", why: "Psychiatric risk.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine (gloves on).", items: [
        { t: "Chest", a: "<b>Crackles and wheeze throughout — bronchorrhoea.</b>", k: "key", why: "Main killer; atropine end-point.", sec: "presentation" },
        { t: "Pupils, pulse", a: "<b>Pinpoint pupils; pulse 48.</b>", k: "key", why: "Muscarinic signs.", sec: "presentation" },
        { t: "Muscles", a: "<b>Fasciculations in the calves.</b>", k: "key", why: "Nicotinic signs — OP weakness.", sec: "patho" },
        { t: "Axillae, skin, smell", a: "Sweaty; kerosene-like smell.", k: "ok", why: "Solvent smell; dry axillae is an end-point.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "6.1 mmol/L.", k: "key", why: "Exclude hypoglycaemia in altered patients.", sec: "invest" },
        { t: "Cholinesterase level", tier: 3, tat: 240, a: "Not available here.", k: "low", why: "Confirms OP but treatment can't wait.", sec: "invest" }
      ] },
      { type: "choose", tag: "Toxidrome", q: "Wet chest, pinpoint pupils, slow pulse, fasciculations. What?", sec: "patho",
        teach: "Organophosphate/carbamate: wet patient + pinpoint pupils + slow pulse (muscarinic: salivation, bronchorrhoea, bradycardia, miosis, vomiting, diarrhoea, urination, sweating); nicotinic: fasciculations, weakness; CNS: confusion, seizures. Death from respiratory failure.",
        options: [
          { t: "Cholinergic toxidrome from organophosphate", ok: true, why: "Classic muscarinic plus nicotinic signs.", ref: "Bhutan STG 1.4.3; Merck" },
          { t: "Opioid overdose", ok: false, why: "Opioids cause dry miosis, no fasciculations." },
          { t: "Pontine haemorrhage", ok: false, why: "No secretions in pontine bleeds." },
          { t: "Alcohol intoxication", ok: false, harm: 15, why: "Misses a lethal poisoning." }
        ] },
      { type: "choose", tag: "Atropine", q: "What antidote and how?", sec: "manage", heal: 15,
        teach: "ABCDE, oxygen, remove clothes and wash skin (staff gloves). Atropine 2–5 mg IV; double the dose every 5 minutes until the chest is clear, HR over 80, SBP over 80, dry axillae; then infusion of 10–20% of the loading dose per hour.",
        options: [
          { t: "Oxygen, decontaminate, atropine 2–5 mg IV doubling every 5 minutes until the chest is dry", ok: true, why: "Atropine reverses the bronchorrhoea that kills.", ref: "Bhutan STG; Merck" },
          { t: "Atropine 0.5 mg once and wait", ok: false, harm: 20, pit: "low-atropine", why: "Far too little; doubling doses are needed." },
          { t: "Atropine 50 mg IV bolus", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — start 2–5 mg and double." },
          { t: "Induce vomiting with salt water", ok: false, harm: 20, why: "Induced vomiting risks aspiration." }
        ] },
      { type: "choose", tag: "End-point", q: "After 3 doses the pupils are still small but the chest is clear, HR 92, SBP 96. Continue doubling?", sec: "manage",
        teach: "Titrate atropine to secretions (chest clear), HR over 80, SBP over 80, dry axillae — not to pupils. Then infusion; watch for atropine toxicity (confusion, fever, absent bowel sounds, urinary retention).",
        options: [
          { t: "No — end-points met; start an infusion and watch for atropine toxicity", ok: true, why: "Pupils lag; chasing them causes atropine toxicity.", ref: "Merck; Bhutan STG" },
          { t: "Yes — keep going until the pupils dilate", ok: false, harm: 20, pit: "pupil-endpoint", why: "Pupils are not the end-point." },
          { t: "Stop atropine completely", ok: false, harm: 20, pit: "low-atropine", why: "Secretions return without an infusion." },
          { t: "Give naloxone for the pupils", ok: false, harm: 5, why: "This is not an opioid poisoning." }
        ] },
      { type: "choose", tag: "Pralidoxime", q: "Fasciculations and weakness. What else?", sec: "drugs",
        teach: "Pralidoxime 1–2 g IV over 15–30 minutes, then 0.5–1 g/h (child 20–50 mg/kg then 10–20 mg/kg/h) for organophosphates (Bhutan STG). Diazepam for seizures.",
        options: [
          { t: "Pralidoxime 1–2 g IV over 15–30 minutes, then 0.5–1 g/h, as he is transferred", ok: true, why: "Reactivates cholinesterase for nicotinic weakness.", ref: "Bhutan STG 1.4.3" },
          { t: "Pralidoxime 20 g bolus", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Suxamethonium for intubation", ok: false, harm: 20, why: "Avoid suxamethonium in OP poisoning." },
          { t: "No other drug needed ever", ok: false, harm: 5, why: "Pralidoxime is advised for OP weakness." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does organophosphate cause both wet lungs and weakness?", sec: "patho",
        teach: "Acetylcholinesterase is inhibited → acetylcholine accumulates at muscarinic (glands, heart, gut), nicotinic (muscle) and CNS receptors. Atropine blocks only muscarinic effects; pralidoxime helps nicotinic.",
        options: [
          { t: "Acetylcholine builds up at gland and muscle receptors; atropine blocks only the gland and heart effects", ok: true, why: "Explains why both drugs are used.", ref: "Merck" },
          { t: "Pesticide is a corrosive acid", ok: false, why: "That is paraquat; OP is an enzyme inhibitor." },
          { t: "It causes an allergy", ok: false, why: "Enzyme inhibition, not allergy." },
          { t: "Only the solvent is toxic", ok: false, why: "The organophosphate causes the toxidrome." }
        ] },
      { type: "choose", tag: "Day 2", scene: "<p>In hospital on day 2 he is alert but <b>cannot lift his head off the pillow</b>; breathing shallow.</p>", q: "What is this?", sec: "presentation",
        teach: "Intermediate syndrome (1–3 days): weak neck flexion, cranial nerve palsies, proximal and respiratory weakness → ventilate. Observe at least 72 h with 4-hourly neck flexion tests.",
        options: [
          { t: "Intermediate syndrome — check breathing, prepare to ventilate", ok: true, why: "Weak neck flexion warns of respiratory failure.", ref: "Merck; chapter" },
          { t: "He is just tired; discharge", ok: false, harm: 25, pit: "early-discharge", why: "Respiratory failure may follow." },
          { t: "More atropine boluses", ok: false, harm: 10, why: "Atropine does not treat nicotinic weakness." },
          { t: "Guillain–Barré — unrelated", ok: false, harm: 10, why: "Timing after OP points to intermediate syndrome." }
        ] },
      { type: "choose", tag: "After", q: "He recovers. Before discharge?", sec: "manage",
        teach: "Psychiatric assessment for all intentional ingestions; safe storage advice to the family.",
        options: [
          { t: "Psychiatric assessment, safety plan and safe pesticide storage advice to the family", ok: true, why: "Pesticide ingestion is a common method of suicide.", ref: "Chapter; Bhutan STG" },
          { t: "Discharge — he says it was a mistake", ok: false, harm: 15, why: "All intentional ingestions need assessment." },
          { t: "Tell the family to watch him only", ok: false, harm: 10, why: "Needs mental health care." },
          { t: "Report him to the police", ok: false, harm: 10, why: "He needs care, not punishment." }
        ] }
    ],
    debrief: `<ul><li><b>Wet + pinpoint + slow</b> = organophosphate/carbamate.</li>
      <li><b>Atropine 2–5 mg IV, double every 5 min</b> until chest clear, HR &gt; 80, SBP &gt; 80, dry axillae — not pupils; then infusion.</li>
      <li><b>Pralidoxime</b> 1–2 g then 0.5–1 g/h for OP weakness; no suxamethonium.</li>
      <li><b>Intermediate syndrome</b> day 1–3: weak neck flexion → ventilate; observe 72 h.</li>
      <li><b>Psychiatric assessment</b> and safe storage for every intentional ingestion.</li></ul>`
  });

  /* ===================== 3. Impetigo with scabies ===================== */
  add({
    id: "impetigo-boarding-trongsa", chapter: "ssti-child", chapterTitle: "Skin and Soft-Tissue Infections — Children",
    title: "Crusts and night itch", teaser: "A pre-schooler from a boarding school has honey-coloured crusts — and the whole class is scratching at night.", specialty: "Paediatrics", hue: 40, level: 2, diff: 2, band: 2,
    badge: "Treat the Itch Too", diagnosis: "Widespread impetigo on top of scabies",
    patient: "Boy, 4 years, 16 kg", setting: "Grade 1 BHU, Trongsa",
    vitals: { Temp: "36.8 °C", Pulse: "100" }, start: 55, target: 21,
    objectives: [
      { t: "Recognise impetigo and the hidden scabies", stages: [3] },
      { t: "Choose treatment by extent", stages: [4, 5] },
      { t: "Spot the red flags and complications", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "miss-scabies", t: "Treating impetigo but not scabies." },
      { id: "miss-orbital", t: "Missing orbital cellulitis." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 4-year-old (16 kg) from a <b>boarding pre-school</b> has crusted sores around his nose and on both legs for a week. He scratches at night, and his classmates itch too.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Itching at night, others itching?", a: "<b>Yes — classmates and a teacher.</b>", k: "key", why: "Points to scabies.", sec: "presentation" },
        { t: "Fever, unwell?", a: "No.", k: "key", why: "Well child — oral treatment.", sec: "presentation" },
        { t: "Puffy face, dark urine?", a: "No.", k: "ok", why: "Post-streptococcal glomerulonephritis.", sec: "complications" },
        { t: "Allergies", a: "None.", k: "ok", why: "Antibiotic choice.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Sores", a: "<b>Honey-coloured crusts around the nose and on both legs, many lesions.</b>", k: "key", why: "Widespread non-bullous impetigo.", sec: "overview" },
        { t: "Finger webs, wrists", a: "<b>Burrows and papules in the finger webs.</b>", k: "key", why: "Scabies underneath.", sec: "ddx" },
        { t: "Eyes, lymph nodes", a: "No eyelid swelling; small groin nodes.", k: "ok", why: "Red flags.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Weigh the child", tier: 1, tat: 2, a: "<b>16 kg.</b>", k: "key", why: "Dosing.", sec: "drugs" },
        { t: "Skin swab", tier: 2, tat: 2880, a: "Not needed.", k: "low", why: "Only if recurrent or not responding.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Honey crusts plus night itch with burrows in a boarding school. What?", sec: "overview",
        teach: "Non-bullous impetigo: honey-coloured crusts around nose, mouth, limbs. Itchy impetigo often hides scabies: treat both, and contacts.",
        options: [
          { t: "Widespread impetigo on top of scabies", ok: true, why: "Crusts plus burrows and itchy contacts.", ref: "Chapter; Bhutan STG §16.1.2" },
          { t: "Impetigo only", ok: false, harm: 10, pit: "miss-scabies", why: "Burrows and itchy classmates mean scabies." },
          { t: "Chickenpox", ok: false, why: "No vesicles of different stages." },
          { t: "Eczema", ok: false, why: "Burrows and contacts point to scabies." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Many lesions, well child, 16 kg, at a BHU. Treatment?", sec: "manage", heal: 10,
        teach: "Soak off crusts with soap and water twice daily, cut nails. Few lesions: mupirocin 5 days. Widespread or bullous: cloxacillin 15 mg/kg 6-hourly (max 500 mg) or cefalexin 25 mg/kg 12-hourly for 5 days. Cloxacillin syrup reaches PHC; cefalexin is at referral hospitals. 16 kg → cloxacillin 240 mg 6-hourly.",
        options: [
          { t: "Clean the crusts, oral cloxacillin 240 mg (15 mg/kg) 6-hourly for 5 days", ok: true, why: "Widespread impetigo needs oral treatment; cloxacillin is at the BHU.", ref: "Chapter; Bhutan STG §16.1.2" },
          { t: "Mupirocin alone", ok: false, harm: 5, why: "Topical is for a few lesions only." },
          { t: "Cloxacillin 2,400 mg 6-hourly", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 15 mg/kg is 240 mg." },
          { t: "No treatment; it heals", ok: false, harm: 10, why: "Spreads to classmates; risk of nephritis." }
        ] },
      { type: "choose", tag: "Scabies", q: "And the scabies?", sec: "manage",
        teach: "Treat scabies in the child and all close contacts at the same time (boarding schools, monastic schools and nunneries spread it fast); wash bedding and clothes.",
        options: [
          { t: "Treat him and all close contacts at once; wash bedding; inform the school", ok: true, why: "Treating one child alone leads to reinfection.", ref: "Chapter Bhutan note" },
          { t: "Treat only him", ok: false, harm: 10, pit: "miss-scabies", why: "Classmates will reinfect him." },
          { t: "Antibiotics treat scabies", ok: false, harm: 10, pit: "miss-scabies", why: "Scabies needs a scabicide." },
          { t: "Shave his head", ok: false, why: "Not a treatment for scabies." }
        ] },
      { type: "choose", tag: "School", q: "When can he go back to school?", sec: "manage",
        teach: "Back to school after 48 hours of antibiotics or once lesions crust over; separate towels.",
        options: [
          { t: "After 48 hours of antibiotics (or once lesions have crusted over)", ok: true, why: "Then he is no longer infectious.", ref: "Chapter management" },
          { t: "Tomorrow", ok: false, why: "Still infectious before 48 hours." },
          { t: "After 1 month", ok: false, why: "A month off is unnecessary absence." },
          { t: "Only when all scars fade", ok: false, why: "Waiting for scars to fade is not needed." }
        ] },
      { type: "choose", tag: "Kidneys", scene: "<p><b>Three weeks later</b> his face is puffy and his urine is dark; BP 128/84.</p>", q: "What now?", sec: "complications",
        teach: "Post-streptococcal glomerulonephritis 1–3 weeks after impetigo: puffy face, dark urine, high BP → urine dipstick and BP; refer.",
        options: [
          { t: "Suspect post-streptococcal glomerulonephritis: dipstick, BP, refer", ok: true, why: "Classic timing after impetigo.", ref: "Chapter pathophysiology" },
          { t: "Allergy — give antihistamine", ok: false, harm: 15, why: "Dark urine and high BP mean nephritis." },
          { t: "Repeat the antibiotic course", ok: false, harm: 10, why: "Immune complication, not active infection." },
          { t: "Review in a month", ok: false, harm: 15, why: "Hypertension needs care now." }
        ] },
      { type: "choose", tag: "Eye", scene: "<p><b>Another child</b>, 7 years, after a cold: swollen red eyelid, pain on moving the eye, the eye pushed forward.</p>", q: "What now?", sec: "glance",
        teach: "Preseptal: eye moves fully, vision normal → oral co-amoxiclav or cefalexin, review 24 h. Orbital (pain on eye movement, proptosis, reduced vision/movement): IV ceftriaxone + metronidazole, urgent referral, CT.",
        options: [
          { t: "Orbital cellulitis: urgent referral for IV antibiotics and CT", ok: true, why: "Can cause blindness and cavernous sinus thrombosis.", ref: "Chapter" },
          { t: "Oral antibiotics and review in a week", ok: false, harm: 25, pit: "miss-orbital", why: "Red flags need IV treatment now." },
          { t: "Warm compress only", ok: false, harm: 20, pit: "miss-orbital", why: "Misses orbital infection." },
          { t: "Antihistamine for allergy", ok: false, harm: 20, pit: "miss-orbital", why: "Pain on eye movement is not allergy." }
        ] }
    ],
    debrief: `<ul><li><b>Impetigo:</b> honey crusts; few → clean + mupirocin; widespread → cloxacillin 15 mg/kg 6-hourly × 5 days.</li>
      <li><b>Itchy impetigo hides scabies</b> — treat child and contacts together.</li>
      <li><b>School</b> after 48 h of antibiotics.</li>
      <li><b>Glomerulonephritis</b> 1–3 weeks later: puffy face, dark urine, high BP.</li>
      <li><b>Orbital red flags</b> (pain on eye movement, proptosis, vision) → IV and urgent referral.</li></ul>`
  });

  /* ===================== 4. Urethral discharge ===================== */
  add({
    id: "urethral-discharge-pling", chapter: "sti-adult", chapterTitle: "Sexually Transmitted Infections — Adults",
    title: "Pus and burning", teaser: "A young man with 3 days of urethral pus after unprotected sex. Treat two infections today, test for two more, and treat the partner.", specialty: "Primary care", hue: 280, level: 2, diff: 2, band: 2,
    badge: "Same-Day Syndromic Care", diagnosis: "Urethral discharge syndrome (gonorrhoea/chlamydia)",
    patient: "Man, 24 years", setting: "Grade 1 BHU, Chukha",
    vitals: { Temp: "36.9 °C", Pulse: "80" }, start: 55, target: 39,
    objectives: [
      { t: "Recognise the syndrome", stages: [3] },
      { t: "Treat gonorrhoea and chlamydia the same day", stages: [4] },
      { t: "Test, counsel and treat partners", stages: [5, 6] },
      { t: "Manage a genital ulcer", stages: [8] }
    ],
    pitfalls: [
      { id: "one-bug", t: "Treating only one infection." },
      { id: "no-partner", t: "Not treating the partner." },
      { id: "no-hiv-test", t: "Not testing for HIV and syphilis." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 24-year-old has <b>3 days of burning and pus from the urethra</b> after unprotected sex with a new partner.</p>",
    stages: [
      { type: "history", q: "Ask (privately).", items: [
        { t: "Last sexual contact, partners, condom use", a: "<b>One new female partner 1 week ago, no condom.</b>", k: "key", why: "Partner notification.", sec: "presentation" },
        { t: "Testicular pain, ulcers, rash?", a: "None.", k: "key", why: "Epididymitis, ulcer syndrome, secondary syphilis.", sec: "overview" },
        { t: "HIV status, previous STIs", a: "Never tested.", k: "key", why: "Offer HIV and syphilis tests.", sec: "invest" },
        { t: "Drug allergy", a: "None.", k: "ok", why: "Ceftriaxone and doxycycline.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Urethra", a: "<b>Yellow pus at the meatus.</b>", k: "key", why: "Urethral discharge syndrome.", sec: "presentation" },
        { t: "Testes", a: "Normal, non-tender.", k: "ok", why: "Exclude epididymitis and torsion.", sec: "ddx" },
        { t: "Genitals, nodes, mouth, palms, soles", a: "No ulcer, no rash.", k: "ok", why: "Ulcers and secondary syphilis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Choose tests.", items: [
        { t: "HIV test and syphilis RDT", tier: 1, tat: 20, a: "<b>Both negative.</b>", k: "key", why: "Every STI patient.", sec: "invest" },
        { t: "Urine dipstick", tier: 1, tat: 2, a: "Leucocytes; nitrite negative.", k: "ok", why: "UTI is a mimic.", sec: "ddx" },
        { t: "Wait for Gram stain from a distant lab before treating", tier: 2, tat: 2880, a: "Delay.", k: "harm", why: "Syndromic care treats the same day.", sec: "manage" }
      ] },
      { type: "choose", tag: "Syndrome", q: "Urethral pus after unprotected sex. Which infections do you cover?", sec: "overview",
        teach: "Urethral discharge (men): N. gonorrhoeae, C. trachomatis; also M. genitalium, T. vaginalis. Treat both gonorrhoea and chlamydia.",
        options: [
          { t: "Gonorrhoea and chlamydia together", ok: true, why: "They often coexist and can't be told apart clinically.", ref: "Bhutan STG ch. 9; WHO 2021" },
          { t: "Gonorrhoea only", ok: false, harm: 15, pit: "one-bug", why: "Chlamydia would be left untreated." },
          { t: "A simple UTI", ok: false, harm: 10, why: "Urethral pus is an STI syndrome." },
          { t: "Candida", ok: false, why: "Not a cause of urethral pus in men." }
        ] },
      { type: "choose", tag: "Treat", q: "Which treatment today?", sec: "manage", heal: 10,
        teach: "Ceftriaxone 1 g IM once (WHO 2024; STG prints 250 mg + azithromycin 1 g) plus doxycycline 100 mg twice daily for 7 days. Return if not better in 7 days.",
        options: [
          { t: "Ceftriaxone IM once plus doxycycline 100 mg twice daily for 7 days", ok: true, why: "Covers gonorrhoea and chlamydia in one visit.", ref: "WHO 2024; Bhutan STG 2024" },
          { t: "Ciprofloxacin tablets", ok: false, harm: 15, pit: "one-bug", why: "Gonorrhoea is widely resistant; chlamydia not covered." },
          { t: "Doxycycline 1,000 mg twice daily", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 100 mg twice daily." },
          { t: "Amoxicillin for 3 days", ok: false, harm: 15, pit: "one-bug", why: "Does not treat either reliably." }
        ] },
      { type: "choose", tag: "Every patient", q: "What else does every STI patient get?", sec: "glance",
        teach: "Every patient: HIV and syphilis tests, condoms, partner notification and treatment, follow-up. No sex until 7 days after both are treated and symptoms have gone.",
        options: [
          { t: "HIV and syphilis testing, condoms, partner slip, no sex until 7 days after both treated", ok: true, why: "Breaks the chain of transmission.", ref: "Bhutan STG ch. 9" },
          { t: "Nothing else", ok: false, harm: 15, pit: "no-hiv-test", why: "Misses HIV, syphilis and reinfection." },
          { t: "Tell him not to inform his partner", ok: false, harm: 15, pit: "no-partner", why: "Partners must be treated." },
          { t: "Sex is fine tomorrow", ok: false, harm: 10, why: "Wait 7 days after both are treated." }
        ] },
      { type: "choose", tag: "Partner", q: "His partner has no symptoms. What should she get?", sec: "patho",
        teach: "Half of gonococcal infections in women are asymptomatic; untreated it ascends → PID, infertility, ectopic pregnancy. Treat partners.",
        options: [
          { t: "Treatment as for vaginal discharge (gonorrhoea, chlamydia) plus HIV and syphilis tests", ok: true, why: "Women are often silent carriers.", ref: "Chapter; WHO" },
          { t: "Nothing — no symptoms", ok: false, harm: 15, pit: "no-partner", why: "Silent infection still damages and spreads." },
          { t: "Treat only if she becomes pregnant", ok: false, harm: 15, pit: "no-partner", why: "Treat her now, not later." },
          { t: "Fluconazole", ok: false, harm: 5, why: "Candida isn't the concern." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does untreated STI matter beyond symptoms?", sec: "patho",
        teach: "Silent cervical or urethral infection ascends (PID, epididymitis); ulcers raise HIV transmission; infertility, ectopic pregnancy, congenital syphilis, neonatal conjunctivitis.",
        options: [
          { t: "It ascends to cause infertility and ectopic pregnancy, and raises HIV transmission", ok: true, why: "Why same-day treatment matters.", ref: "Chapter pathophysiology" },
          { t: "It doesn't — it always resolves", ok: false, why: "Complications are common." },
          { t: "Only cosmetic", ok: false, why: "Serious reproductive harm." },
          { t: "Only men are affected", ok: false, why: "Women bear most complications." }
        ] },
      { type: "choose", tag: "Ulcer", scene: "<p><b>Another man</b>: a single painless clean ulcer on the penis; syphilis RDT positive.</p>", q: "Treatment?", sec: "manage",
        teach: "Genital ulcer: treat syphilis and herpes the same day if tests are unavailable. Early syphilis: benzathine penicillin 2.4 MU IM once (split between buttocks). Painful grouped vesicles = herpes; painless clean ulcer = syphilis.",
        options: [
          { t: "Benzathine penicillin 2.4 MU IM once (split between buttocks); test and treat partners", ok: true, why: "Primary syphilis; one dose cures.", ref: "Bhutan STG ch. 9" },
          { t: "Benzathine penicillin 24 MU", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — recheck the dose arithmetic." },
          { t: "Aciclovir only", ok: false, harm: 15, pit: "one-bug", why: "Painless ulcer with positive RDT is syphilis." },
          { t: "Steroid cream", ok: false, harm: 15, why: "Steroid cream does not treat syphilis." }
        ] }
    ],
    debrief: `<ul><li><b>Urethral discharge:</b> treat gonorrhoea + chlamydia the same day — ceftriaxone IM (WHO 2024 1 g; STG 250 mg + azithromycin 1 g) + doxycycline 100 mg BD × 7 days.</li>
      <li><b>Every patient:</b> HIV and syphilis tests, condoms, partner notification, follow-up.</li>
      <li><b>Partners</b> are often silent — treat them.</li>
      <li><b>Ulcer:</b> painless = syphilis (benzathine penicillin 2.4 MU IM); painful vesicles = herpes (aciclovir).</li></ul>`
  });

  /* ===================== 5. Lactational mastitis ===================== */
  add({
    id: "mastitis-gelephu", chapter: "mastitis-preg", chapterTitle: "Lactational Mastitis & Breast Abscess",
    title: "A hot red breast", teaser: "Four weeks after birth, a red tender wedge in the right breast and fever for 36 hours. Keep feeding — and know when it needs antibiotics or a needle.", specialty: "Obstetrics", hue: 340, level: 2, diff: 2, band: 2,
    badge: "Keep Breastfeeding", diagnosis: "Bacterial lactational mastitis",
    patient: "Woman, 26 years, 4 weeks postpartum", setting: "Grade 1 BHU, Gelephu",
    vitals: { Temp: "38.8 °C", Pulse: "102", BP: "112/70" }, start: 55, target: 23,
    objectives: [
      { t: "Tell inflammatory from bacterial mastitis", stages: [3] },
      { t: "Treat without stopping breastfeeding", stages: [4, 5] },
      { t: "Recognise abscess and when to refer", stages: [7, 8] }
    ],
    pitfalls: [
      { id: "stop-feeding", t: "Advising her to stop breastfeeding." },
      { id: "hard-massage", t: "Hard massage of the breast." },
      { id: "miss-abscess", t: "Missing an abscess." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 26-year-old, <b>4 weeks after birth</b>, has a red tender area in the right breast and <b>fever for 36 hours</b> despite feeding.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "How long, feeding on that side?", a: "<b>36 hours; still feeding but painful.</b>", k: "key", why: "Not improving at 24 h → bacterial.", sec: "staging" },
        { t: "Fever, chills, flu-like?", a: "<b>Yes.</b>", k: "key", why: "Systemic features.", sec: "presentation" },
        { t: "Massage, pumping?", a: "Her mother massages it hard.", k: "key", why: "Hard massage worsens inflammation.", sec: "manage" },
        { t: "Baby feeding and weight", a: "Good.", k: "ok", why: "Keep feeding.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Breast", a: "<b>Hot, red, tender wedge in the outer right breast; no fluctuant lump.</b>", k: "key", why: "Mastitis without abscess.", sec: "presentation" },
        { t: "Sepsis signs", a: "Pulse 102, BP normal, alert.", k: "key", why: "Sepsis needs IV antibiotics.", sec: "staging" },
        { t: "Nipple", a: "Cracked.", k: "ok", why: "Entry point; check latch.", sec: "patho" }
      ] },
      { type: "tests", q: "Tests?", items: [
        { t: "Breast ultrasound at the district hospital", tier: 3, tat: 240, a: "Only if a lump persists.", k: "low", why: "For suspected abscess.", sec: "invest" },
        { t: "Temperature and pulse chart", tier: 1, tat: 2, a: "<b>38.8 °C; 102.</b>", k: "key", why: "Severity.", sec: "staging" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Red tender wedge, fever 36 hours despite feeding, no lump. Which stage?", sec: "staging",
        teach: "Spectrum (ABM 2022): engorgement; ductal narrowing; inflammatory mastitis (red tender ± fever); bacterial mastitis (systemic, not improving in 24 h); abscess (fluctuant mass).",
        options: [
          { t: "Bacterial mastitis — fever and not better after 24 hours", ok: true, why: "Bacterial mastitis needs antibiotics.", ref: "ABM Protocol 36, 2022" },
          { t: "Engorgement", ok: false, why: "Engorgement affects both breasts without a red wedge." },
          { t: "Breast abscess", ok: false, why: "There is no fluctuant lump yet." },
          { t: "Breast cancer", ok: false, harm: 10, why: "Acute, febrile, lactating — mastitis." }
        ] },
      { type: "choose", tag: "Antibiotic", q: "Antibiotic?", sec: "drugs", heal: 10,
        teach: "Bacterial mastitis: cefalexin or cloxacillin 500 mg four times daily for 10–14 days (Staph aureus).",
        options: [
          { t: "Cloxacillin (or cefalexin) 500 mg four times daily for 10–14 days", ok: true, why: "Covers Staphylococcus aureus.", ref: "Chapter; NEML" },
          { t: "Cloxacillin 5,000 mg four times daily", ok: false, harm: 25, pit: "dose-error", why: "A tenfold error — 500 mg." },
          { t: "3 days of antibiotics", ok: false, harm: 10, why: "10–14 days prevents relapse and abscess." },
          { t: "No antibiotics despite fever at 36 h", ok: false, harm: 15, why: "Bacterial mastitis needs them." }
        ] },
      { type: "choose", tag: "Feeding", q: "Her mother says to stop feeding from that breast. Your advice?", sec: "manage",
        teach: "Breastfeed on demand from both sides; don't over-pump. Ice, ibuprofen/paracetamol, supportive bra; gentle lymphatic massage only. Don't stop breastfeeding or massage hard.",
        options: [
          { t: "Keep breastfeeding from both sides; ice, ibuprofen, supportive bra; only gentle massage", ok: true, why: "Draining the breast speeds recovery; milk is safe for the baby.", ref: "ABM 2022" },
          { t: "Stop feeding from the right breast", ok: false, harm: 15, pit: "stop-feeding", why: "Milk stasis worsens mastitis and risks abscess." },
          { t: "Deep hard massage to break the lump", ok: false, harm: 15, pit: "hard-massage", why: "Hard massage worsens tissue damage." },
          { t: "Stop breastfeeding altogether", ok: false, harm: 20, pit: "stop-feeding", why: "Harms the baby and the breast." }
        ] },
      { type: "choose", tag: "Why?", q: "How does mastitis develop?", sec: "patho",
        teach: "Oversupply/poor drainage → ductal inflammation → bacterial infection (Staph aureus) → abscess.",
        options: [
          { t: "Poor drainage inflames ducts, then Staph aureus infects and can form an abscess", ok: true, why: "Explains drainage plus antibiotics.", ref: "ABM 2022" },
          { t: "The baby's saliva is toxic", ok: false, why: "Drainage and Staph explain it." },
          { t: "Cold weather", ok: false, why: "Cold weather is not the mechanism." },
          { t: "Too much feeding", ok: false, why: "Poor drainage is the issue." }
        ] },
      { type: "choose", tag: "Abscess", scene: "<p><b>Five days later</b>: a fluctuant tender lump persists despite antibiotics.</p>", q: "What now?", sec: "manage",
        teach: "Abscess: ultrasound-guided needle aspiration (repeat as needed) or incision; continue breastfeeding (from the other side if incision near nipple). Ultrasound at district hospitals; aspiration at hospitals with surgeons.",
        options: [
          { t: "Refer for ultrasound and needle aspiration; continue antibiotics and breastfeeding", ok: true, why: "The pus needs draining by needle.", ref: "Chapter; ABM 2022" },
          { t: "Change antibiotic and wait 2 weeks", ok: false, harm: 15, pit: "miss-abscess", why: "An abscess needs drainage, not waiting." },
          { t: "Stop breastfeeding", ok: false, harm: 15, pit: "stop-feeding", why: "Continue, from the other side if needed." },
          { t: "Hot compresses only", ok: false, harm: 15, pit: "miss-abscess", why: "Hot compresses don't drain pus." }
        ] },
      { type: "choose", tag: "Not settling", scene: "<p><b>Another woman</b>: a red, thickened breast with peau d'orange that hasn't settled after two courses of antibiotics.</p>", q: "What do you think of?", sec: "ddx",
        teach: "Not resolving, peau d'orange → inflammatory breast cancer; refer for imaging and biopsy.",
        options: [
          { t: "Inflammatory breast cancer — refer for imaging and biopsy", ok: true, why: "Mastitis that won't settle needs cancer excluded.", ref: "Chapter differential" },
          { t: "Third antibiotic course", ok: false, harm: 15, why: "Delays a cancer diagnosis." },
          { t: "Galactocele", ok: false, why: "That is a milk cyst, not peau d'orange." },
          { t: "Reassure", ok: false, harm: 20, why: "Peau d'orange is a red flag for cancer." }
        ] }
    ],
    debrief: `<ul><li><b>Spectrum:</b> engorgement → inflammatory → bacterial (fever, no better at 24 h) → abscess.</li>
      <li><b>Keep breastfeeding</b> both sides; ice, ibuprofen, supportive bra; no hard massage.</li>
      <li><b>Antibiotics:</b> cloxacillin or cefalexin 500 mg QDS 10–14 days.</li>
      <li><b>Fluctuant lump</b> → ultrasound and aspiration.</li>
      <li><b>Not settling, peau d'orange</b> → exclude inflammatory breast cancer.</li></ul>`
  });
})();
