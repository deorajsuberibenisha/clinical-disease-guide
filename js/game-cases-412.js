/* Clinical Quest cases, set 412 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — environmental and
   critical illness in remote Bhutan (batch 3, set 2). Highland postings where sick staff keep climbing, a
   southern construction site that transports heatstroke uncooled, a highland BHU that rubs frostbite by the fire,
   BHUs without oximeters or oxygen plans, and an ED that waits for hypotension to call shock. Every finding,
   threshold and dose is taken from the named chapter (js/pages/<chapter>.js). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Altitude ===================== */
  add({
    id: "hod-altitude-postings-descend-dex-acetazolamide", chapter: "altitude-adult", chapterTitle: "High-Altitude Illness — AMS, HACE and HAPE",
    title: "Pushing on to Lunana", teaser: "As Gasa DHO you review two deaths: a lowland teacher posted to Lunana who kept walking with headache and vomiting and died of HACE, and a trekker with breathlessness at rest treated for 'pneumonia' at 4,200 m who died of HAPE. Laya BHU has no acetazolamide, and an ataxic yak herder was sent down alone and fell.", specialty: "Mountain medicine / Public health / Leadership", hue: 200, level: 3, diff: 5, band: 7,
    badge: "Never Go Higher Ill", diagnosis: "High-altitude illness prevention and response failures",
    patient: "A highland district's altitude-illness response", setting: "Gasa: Laya and Lunana",
    vitals: { "HACE death": "1", "HAPE as pneumonia": "1 death", "Acetazolamide at BHU": "none", "Ataxic patient sent alone": "1 fall" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "HACE and HAPE can kill within hours if ascent continues." },
    objectives: [
      { t: "Recognise and prevent", stages: [3, 4] },
      { t: "HACE and HAPE", stages: [5, 6] },
      { t: "When descent is impossible", stages: [7] }
    ],
    pitfalls: [
      { id: "ascend", t: "Ascending with symptoms or waiting instead of descending." },
      { id: "alone", t: "Mislabelling HAPE or sending patients down alone." }
    ],
    intro: "<p><b>Two altitude deaths</b> in Gasa: continued ascent and HAPE called pneumonia.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The teacher", a: "<b>Flew to Paro, drove up, walked on with headache and vomiting; ataxic on day 3; died.</b>", k: "key", min: 1, why: "Never go higher with symptoms; ataxia means HACE.", sec: "glance" },
        { t: "The trekker", a: "<b>Breathless at rest, cough, low SpO₂ at 4,200 m; antibiotics; stayed high.</b>", k: "key", min: 1, why: "HAPE improves dramatically with descent.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check Laya BHU.", hint: "Each step takes about 1 minute.", items: [
        { t: "Stock", a: "<b>Oxygen concentrator; no acetazolamide, dexamethasone or nifedipine; no hyperbaric bag.</b>", k: "key", min: 1, why: "Acetazolamide is stocked only at district hospitals and above.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Who gets sick?", tier: 1, tat: 60, a: "<b>Lowland staff posted up, pilgrims, returning herders, tourists driving straight up.</b>", k: "key", why: "Targets prevention.", sec: "glance" }
      ] },
      { type: "choose", tag: "AMS", q: "Headache and nausea on day 1 in Laya.", sec: "glance",
        teach: "AMS: headache + nausea, fatigue or dizziness within 6–12 h above 2,500 m (STG from 2,400 m). Rest day; acetazolamide 250 mg BD to treat; reassess. Never go higher ill.",
        options: [
          { t: "AMS — rest where they are, acetazolamide 250 mg twice daily, and no further ascent until better", ok: true, why: "Most resolve in 1–2 days without going higher.", ref: "STG §1.8; altitude-adult chapter" },
          { t: "Push on to Lunana", ok: false, harm: 25, pit: "ascend", why: "Continued ascent caused the HACE death." },
          { t: "Paracetamol and keep walking", ok: false, harm: 20, pit: "ascend", why: "Never go higher with symptoms." },
          { t: "Acetazolamide 2,500 mg", ok: false, harm: 25, why: "That is tenfold the 250 mg acetazolamide dose." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Prevention for postings and treks — select all.", sec: "glance",
        teach: "Above 3,000 m: sleep no more than 500 m higher each night; rest day every 3–4 days. Acetazolamide 125 mg BD to prevent. Carry it on treks (stocked only at DH and above). Trekking group wants to push on: ill person never goes higher; split with an escort.",
        options: [
          { t: "Above 3,000 m, sleep no more than 500 m higher a night with a rest day every 3–4 days", ok: true, why: "Gradual ascent prevents altitude illness.", ref: "altitude-adult chapter" },
          { t: "Acetazolamide 125 mg twice daily to prevent, carried on treks", ok: true, why: "Highland BHUs may not stock acetazolamide.", ref: "altitude-adult chapter" },
          { t: "Split the group so the ill person never goes higher, with an escort", ok: true, why: "Deaths follow continued ascent.", ref: "altitude-adult chapter" },
          { t: "Fly to Paro and drive straight up for a fast start", ok: false, harm: 15, pit: "ascend", why: "Rapid ascent causes altitude illness." }
        ] },
      { type: "choose", tag: "HACE", q: "AMS plus ataxia and confusion.", sec: "glance",
        teach: "HACE: descend now, dexamethasone 8 mg then 4 mg 6-hourly. Descend 300–1,000 m. Waiting for drugs instead of descending: deterioration. Ataxic patient never descends alone — always escort.",
        options: [
          { t: "Descend now with an escort, giving dexamethasone 8 mg then 4 mg 6-hourly on the way", ok: true, why: "Descent is the treatment; drugs bridge it.", ref: "STG §1.8; altitude-adult chapter" },
          { t: "Wait for dexamethasone to work before descending", ok: false, harm: 20, pit: "ascend", why: "Deterioration while waiting." },
          { t: "Send him down alone", ok: false, harm: 20, pit: "alone", why: "Ataxic patients fall or get lost." },
          { t: "Dexamethasone 80 mg", ok: false, harm: 25, why: "That is tenfold the 8 mg dexamethasone dose." }
        ] },
      { type: "choose", tag: "HAPE", q: "Breathless at rest with cough and low SpO₂ at altitude.", sec: "glance",
        teach: "HAPE: descend, oxygen, nifedipine. Calling HAPE pneumonia and staying high: death.",
        options: [
          { t: "HAPE — descend, oxygen and nifedipine", ok: true, why: "HAPE improves dramatically with descent.", ref: "altitude-adult chapter" },
          { t: "Pneumonia — antibiotics and stay", ok: false, harm: 25, pit: "alone", why: "Treating HAPE as pneumonia killed the trekker." },
          { t: "Rest day and reassess tomorrow", ok: false, harm: 20, pit: "ascend", why: "HAPE can kill within hours." },
          { t: "Furosemide and stay high", ok: false, harm: 20, pit: "ascend", why: "Descent and oxygen treat HAPE." }
        ] },
      { type: "choose", tag: "Can't descend", q: "Night, snow, cannot descend; HACE.", sec: "scenarios",
        teach: "Oxygen, dexamethasone, nifedipine, hyperbaric bag; descend at first light — bridge to descent.",
        options: [
          { t: "Oxygen, dexamethasone, hyperbaric bag (nifedipine if HAPE), and descend at first light", ok: true, why: "Bridges until descent is safe.", ref: "altitude-adult chapter" },
          { t: "Walk down in the snow at night alone", ok: false, harm: 20, pit: "alone", why: "Unsafe — falls and exposure." },
          { t: "Nothing until morning", ok: false, harm: 20, pit: "ascend", why: "Treatment bridges the night." },
          { t: "Climb to a higher camp with shelter", ok: false, harm: 25, pit: "ascend", why: "Never go higher while ill." }
        ] }
    ],
    debrief: `<ul><li>AMS: rest, <b>acetazolamide 250 mg BD</b>, never go higher ill. Prevent: ≤500 m/night above 3,000 m, rest days, 125 mg BD; carry it.</li>
      <li>HACE: <b>descend now with an escort</b>, dexamethasone 8 mg then 4 mg 6-hourly.</li>
      <li>HAPE: descend, oxygen, nifedipine — not "pneumonia".</li>
      <li>Can't descend: oxygen, drugs, hyperbaric bag, descend at first light.</li></ul>`
  });

  /* ===================== 2. Heatstroke ===================== */
  add({
    id: "hod-heatstroke-cool-first-39-no-paracetamol", chapter: "heat-illness", chapterTitle: "Heat Illness & Heatstroke",
    title: "Paracetamol in the ambulance", teaser: "A road worker in Gelephu collapsed confused in June heat. He was driven 90 minutes to hospital with paracetamol and no cooling, arrived at 41.8 °C and died of multi-organ failure. Your review also finds sweating used to exclude heatstroke, ice packs as the only cooling, and a cooled patient left in an ice bath until 36 °C.", specialty: "Emergency / Occupational health / Leadership", hue: 20, level: 3, diff: 5, band: 7,
    badge: "Cool First, Transport Second", diagnosis: "Heatstroke response failures",
    patient: "A southern district's heat-illness response", setting: "Gelephu",
    vitals: { "Heatstroke death": "1", "Cooling before transport": "none", "Sweating excludes": "believed", "Over-cooling": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "In heatstroke, minutes of hyperthermia decide survival." },
    objectives: [
      { t: "Recognise", stages: [3] },
      { t: "Cool right", stages: [4, 5] },
      { t: "Support and differentials", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "cool", t: "Transporting before cooling or wrong cooling." },
      { id: "dx", t: "Missing heatstroke or its mimics." }
    ],
    intro: "<p><b>A heatstroke death</b> after 90 minutes of transport without cooling.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The road worker", a: "<b>Confused, staggering, still sweating; paracetamol; driven without cooling; 41.8 °C on arrival.</b>", k: "key", min: 1, why: "Cool first, transport second; sweating may still be present.", sec: "glance" },
        { t: "The over-cooled patient", a: "<b>Left in ice water until 36 °C; shivering and hypothermic.</b>", k: "key", min: 1, why: "Stop cooling at about 39 °C.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check sites and ED.", hint: "Each step takes about 1 minute.", items: [
        { t: "Cooling resources", a: "<b>Ice packs only; no immersion tub; water tanks at road sites.</b>", k: "key", min: 1, why: "Ice packs alone are not enough; immersion works.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Who is affected?", tier: 1, tat: 60, a: "<b>Road and construction workers, soldiers, athletes, elderly — summer, southern foothills.</b>", k: "key", why: "Targets prevention and readiness.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "What defines heatstroke?", sec: "glance",
        teach: "Core temperature over 40 °C with brain dysfunction — confusion, odd behaviour, unsteadiness, seizures, coma — in heat or after exertion; sweating may still be present. 39.5 °C but confused with exposure: treat as heatstroke and look for infection.",
        options: [
          { t: "Core temperature over 40 °C with brain dysfunction after heat or exertion — even if sweating", ok: true, why: "Sweating doesn't exclude heatstroke.", ref: "heat-illness chapter" },
          { t: "Sweating excludes heatstroke", ok: false, harm: 20, pit: "dx", why: "Relying on dry skin causes a missed diagnosis." },
          { t: "Only if temperature is over 42 °C", ok: false, harm: 15, pit: "dx", why: "Brain dysfunction over 40 °C is enough." },
          { t: "Confusion is just dehydration", ok: false, harm: 20, pit: "dx", why: "Confusion with hyperthermia is heatstroke." }
        ] },
      { type: "choose", tag: "Cool", q: "Collapse at a remote road site; no ice.", sec: "scenarios",
        teach: "Cold/ice-water immersion (pond or stream if remote) or tepid spray + fan; target under 39 °C within 30 minutes. Remote site: stream or water tank immersion, or wet sheets + fanning while transporting. Cool first, transport second.",
        options: [
          { t: "Immerse in the water tank or stream, or wet sheets with fanning, cooling before and during transport", ok: true, why: "Cooling within 30 minutes saves lives.", ref: "heat-illness chapter" },
          { t: "Drive straight to hospital first", ok: false, harm: 25, pit: "cool", why: "This killed the road worker." },
          { t: "Paracetamol and transport", ok: false, harm: 20, pit: "cool", why: "Paracetamol doesn't work in heatstroke." },
          { t: "Wait for ice packs", ok: false, harm: 20, pit: "cool", why: "Ice packs alone are inadequate; use water now." }
        ] },
      { type: "choose", tag: "Stop", q: "When should cooling stop?", sec: "glance",
        teach: "Target under 39 °C within 30 minutes; stop at about 39 °C. Cooling started, now 38.5 °C and shivering: stop; monitor for rebound. Overcooling: iatrogenic hypothermia.",
        options: [
          { t: "Stop at about 39 °C and monitor for rebound", ok: true, why: "Prevents iatrogenic hypothermia.", ref: "heat-illness chapter" },
          { t: "Continue until 36 °C", ok: false, harm: 15, pit: "cool", why: "Cooling to 36 °C causes hypothermia." },
          { t: "Stop after 5 minutes regardless", ok: false, harm: 15, pit: "cool", why: "Cool to the target, not the clock." },
          { t: "Stop when the patient wakes", ok: false, harm: 10, pit: "cool", why: "Use temperature, not alertness." }
        ] },
      { type: "choose", tag: "Support", multi: true, q: "Support and drugs — select all.", sec: "glance",
        teach: "Oxygen, isotonic saline, glucose and potassium checks, airway protection if obtunded. Don't give paracetamol/antipyretics or dantrolene.",
        options: [
          { t: "Oxygen, isotonic saline, and glucose and potassium checks", ok: true, why: "Supports organs during cooling.", ref: "heat-illness chapter" },
          { t: "Airway protection if obtunded", ok: true, why: "Airway protection prevents aspiration.", ref: "heat-illness chapter" },
          { t: "No paracetamol or dantrolene", ok: true, why: "They don't treat heatstroke.", ref: "heat-illness chapter" },
          { t: "Dantrolene", ok: false, harm: 10, pit: "cool", why: "Not recommended in heatstroke." }
        ] },
      { type: "choose", tag: "Mimics", q: "A hot, confused patient in Samtse.", sec: "glance",
        teach: "Always consider malaria, meningitis and sepsis in a hot, confused patient.",
        options: [
          { t: "Cool, and test for malaria and consider meningitis and sepsis", ok: true, why: "Mimics are common in the south.", ref: "heat-illness chapter" },
          { t: "Assume heatstroke and skip other tests", ok: false, harm: 15, pit: "dx", why: "Misses malaria, meningitis or sepsis." },
          { t: "Treat for malaria only, no cooling", ok: false, harm: 20, pit: "cool", why: "Cooling is still needed alongside malaria tests." },
          { t: "Antipyretics and observe", ok: false, harm: 15, pit: "cool", why: "Antipyretics don't cool heatstroke." }
        ] }
    ],
    debrief: `<ul><li>Heatstroke = <b>>40 °C + brain dysfunction</b>; sweating may persist.</li>
      <li><b>Cool first, transport second</b>: immersion (stream/tank) or wet sheets + fanning; <39 °C within 30 min.</li>
      <li>Stop at ~39 °C; oxygen, saline, glucose, K⁺; no paracetamol or dantrolene.</li>
      <li>Think malaria, meningitis, sepsis.</li></ul>`
  });

  /* ===================== 3. Hypothermia/frostbite ===================== */
  add({
    id: "hod-hypothermia-frostbite-horizontal-core-warm-water", chapter: "hypothermia-frostbite", chapterTitle: "Hypothermia & Frostbite",
    title: "Warmed by the bukhari", teaser: "At a highland BHU, a yak herder's frozen toes were rubbed and warmed by the bukhari, causing burns; a drunk man found cold on a pass was sat up and walked to the clinic and arrested; an oral thermometer read 'normal' in a hypothermic patient; and a pulseless cold trekker was declared dead without rewarming.", specialty: "Mountain medicine / Emergency / Leadership", hue: 210, level: 3, diff: 5, band: 7,
    badge: "Not Dead Until Warm", diagnosis: "Hypothermia and frostbite care failures",
    patient: "A highland district's cold-injury response", setting: "Highland BHUs",
    vitals: { "Fire-warmed frostbite": "1 burn", "Walked while hypothermic": "1 arrest", "Oral thermometer": "used", "Declared dead cold": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Rough handling, wrong rewarming and early death declarations kill cold patients." },
    objectives: [
      { t: "Measure and handle", stages: [3, 4] },
      { t: "Rewarm", stages: [5, 6] },
      { t: "Frostbite", stages: [7] }
    ],
    pitfalls: [
      { id: "handle", t: "Rough handling, upright position or wrong thermometer." },
      { id: "warm", t: "Wrong rewarming or declaring death too early." }
    ],
    intro: "<p><b>Cold injuries</b> mishandled: fire-warmed frostbite and a hypothermic man walked to the clinic.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The man who arrested", a: "<b>Intoxicated, cold, found on a pass; helped to walk 200 m; collapsed in VF.</b>", k: "key", min: 1, why: "Keep horizontal and move gently — afterdrop and VF.", sec: "glance" },
        { t: "The pulseless trekker", a: "<b>Very cold, no signs of life; declared dead at the BHU without rewarming.</b>", k: "key", min: 1, why: "Not dead until warm and dead.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Check the BHU.", hint: "Each step takes about 1 minute.", items: [
        { t: "Equipment", a: "<b>Oral thermometer only; no low-reading thermometer; no way to warm IV fluid.</b>", k: "key", min: 1, why: "Oral readings miss hypothermia; warm IV saline to 40–42 °C.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Who gets cold injuries?", tier: 1, tat: 60, a: "<b>Herders, trekkers, intoxicated people outdoors, elderly, trauma victims.</b>", k: "key", why: "Targets readiness.", sec: "glance" }
      ] },
      { type: "choose", tag: "Measure", q: "How should temperature be measured?", sec: "glance",
        teach: "Core temperature (oesophageal/epitympanic best; rectal lags; oral unreliable); stage by temperature or consciousness. Hypothermia ≤35 °C.",
        options: [
          { t: "Core temperature (epitympanic or oesophageal; rectal lags), staging by consciousness if none available", ok: true, why: "Oral thermometers miss hypothermia.", ref: "hypothermia-frostbite chapter" },
          { t: "Oral thermometer", ok: false, harm: 15, pit: "handle", why: "Oral readings miss hypothermia." },
          { t: "Feel the forehead", ok: false, harm: 15, pit: "handle", why: "Feeling the forehead is unreliable." },
          { t: "Axillary only", ok: false, harm: 10, pit: "handle", why: "Axillary is not a core temperature." }
        ] },
      { type: "choose", tag: "Handle", multi: true, q: "Handling — select all.", sec: "glance",
        teach: "Remove wet clothes, insulate, keep horizontal, move gently (afterdrop, VF). Rough handling, upright position: VF, afterdrop, collapse.",
        options: [
          { t: "Remove wet clothes and insulate", ok: true, why: "Removing wet clothes stops further heat loss.", ref: "hypothermia-frostbite chapter" },
          { t: "Keep horizontal and move gently", ok: true, why: "Rough handling triggers VF.", ref: "hypothermia-frostbite chapter" },
          { t: "Carry rather than walk the patient", ok: true, why: "Walking causes afterdrop and collapse.", ref: "hypothermia-frostbite chapter" },
          { t: "Help him walk to keep warm", ok: false, harm: 25, pit: "handle", why: "Walking him caused the arrest." }
        ] },
      { type: "choose", tag: "Rewarm", q: "Rewarming method?", sec: "glance",
        teach: "Mild + shivering: passive. Under 32 °C or unstable: active (warm IV fluids 40–42 °C, forced air to chest); under 28 °C: core rewarming. Warm thorax before limbs (rewarming collapse). Failing to rewarm: hypothyroidism, adrenal insufficiency, sepsis.",
        options: [
          { t: "Passive if mild and shivering; active (warm IV saline 40–42 °C, warmth to the chest) if under 32 °C or unstable; core first, not limbs", ok: true, why: "Warming limbs first causes rewarming collapse.", ref: "hypothermia-frostbite chapter" },
          { t: "Hot water bottles on the limbs first", ok: false, harm: 20, pit: "warm", why: "Warming limbs first causes rewarming collapse." },
          { t: "Cold IV fluids", ok: false, harm: 15, pit: "warm", why: "Cold IV fluids worsen hypothermia." },
          { t: "Ignore failure to rewarm", ok: false, harm: 10, why: "Think hypothyroidism, adrenal insufficiency, sepsis." }
        ] },
      { type: "choose", tag: "No signs", q: "Very cold, no signs of life, remote post.", sec: "scenarios",
        teach: "CPR (intermittent if transport), rewarm, evacuate; 'not dead until warm and dead'. Evacuate severe cases early (no iloprost/ECMO locally).",
        options: [
          { t: "CPR (intermittent during transport), rewarm and evacuate — not dead until warm and dead", ok: true, why: "Cold protects the brain; recovery is possible.", ref: "hypothermia-frostbite chapter" },
          { t: "Declare death", ok: false, harm: 25, pit: "warm", why: "Declared too early, while cold." },
          { t: "Stop CPR after 10 minutes", ok: false, harm: 20, pit: "warm", why: "Rewarm before deciding to stop CPR." },
          { t: "Wait for daylight to evacuate", ok: false, harm: 15, pit: "warm", why: "Evacuate severe cases early." }
        ] },
      { type: "choose", tag: "Frostbite", q: "Frozen toes; road is 2 hours away and the patient can be carried.", sec: "glance",
        teach: "Immerse in 37–39 °C water 15–30 min; no fire, no rubbing; don't thaw if it may refreeze (2-day walk: protect and carry); ibuprofen, analgesia, tetanus.",
        options: [
          { t: "Thaw in 37–39 °C water for 15–30 minutes if it won't refreeze, with ibuprofen, analgesia and tetanus — no fire, no rubbing", ok: true, why: "Controlled rewarming limits tissue loss.", ref: "hypothermia-frostbite chapter" },
          { t: "Rub and warm by the bukhari", ok: false, harm: 20, pit: "warm", why: "Fire and rubbing cause burns and more damage." },
          { t: "Thaw, then walk on in snow", ok: false, harm: 20, pit: "warm", why: "Refreezing worsens injury." },
          { t: "Hot water at 60 °C", ok: false, harm: 20, pit: "warm", why: "60 °C water scalds numb tissue." }
        ] }
    ],
    debrief: `<ul><li><b>Core temperature</b> (not oral); keep <b>horizontal</b>, move gently, carry — never walk.</li>
      <li>Passive if mild; active (warm IV 40–42 °C, chest first) if <32 °C; core <28 °C.</li>
      <li>No signs of life: CPR, rewarm, evacuate — <b>not dead until warm and dead</b>.</li>
      <li>Frostbite: 37–39 °C water 15–30 min; no fire, no rubbing; don't thaw if it may refreeze.</li></ul>`
  });

  /* ===================== 4. Oxygen ===================== */
  add({
    id: "hod-oxygen-bhu-oximeter-prongs-cylinder-escalate", chapter: "oxygen-therapy", chapterTitle: "Oxygen Therapy and Ventilation Basics",
    title: "Oxygen by guesswork", teaser: "Your district oxygen review: three BHUs have no pulse oximeter, so oxygen is started by 'looking breathless'; a concentrator stopped in a power cut with no full cylinder; a child's oxygen was stopped without a room-air trial and he desaturated; a COPD patient on 10 L/min became drowsy; and a man was intubated only when exhausted.", specialty: "Critical care / Leadership", hue: 180, level: 3, diff: 5, band: 7,
    badge: "Oximeter at Every BHU", diagnosis: "Oxygen therapy system failures",
    patient: "A district's oxygen services", setting: "District hospital and BHUs",
    vitals: { "BHUs without oximeter": "3", "Power-cut failure": "1", "Child desaturated": "1", "Late intubation": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Guessed oxygen and late escalation cause preventable deaths." },
    objectives: [
      { t: "Targets and tools", stages: [3, 4] },
      { t: "Supply and weaning", stages: [5] },
      { t: "Escalation", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "guess", t: "No oximeter or wrong targets." },
      { id: "late", t: "Late escalation or unsafe weaning." }
    ],
    intro: "<p><b>Oxygen by guesswork</b>: no oximeters, no backup cylinder, late escalation.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The power cut", a: "<b>Concentrator stopped at night; cylinder empty; child desaturated.</b>", k: "key", min: 1, why: "Keep a full cylinder ready.", sec: "scenarios" },
        { t: "The late intubation", a: "<b>RR 36, SpO₂ 85% on high flow for hours; intubated when exhausted.</b>", k: "key", min: 1, why: "Escalate early, not at exhaustion.", sec: "pearls" }
      ] },
      { type: "exam", q: "BHU visits.", hint: "Each step takes about 1 minute.", items: [
        { t: "Equipment", a: "<b>Three BHUs without oximeters; prongs present.</b>", k: "key", min: 1, why: "No oximeter means oxygen is guessed.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Oxygen sources", tier: 1, tat: 60, a: "<b>Concentrators and cylinders; frequent power cuts.</b>", k: "key", why: "Plan for both sources.", sec: "glance" }
      ] },
      { type: "choose", tag: "Targets", q: "Oxygen targets?", sec: "glance",
        teach: "Child: oxygen if SpO₂ under 90% or severe distress; nasal prongs 0.5–2 L/min to keep SpO₂ over 90% (IMNCI 2024). Adult acute: oxygen below 90%, and at once in shock or severe distress; aim for 92–96%. COPD: 88–92%. (≤88% is the limit for oxygen at HOME, not for the acutely ill.) At altitude normal SpO₂ is lower — interpret with usual value and signs (chapter notes not in source). COPD: controlled oxygen.",
        options: [
          { t: "Children: oxygen below 90% via prongs 0.5–2 L/min to keep above 90%; adults below 90% or in severe distress; COPD 88–92%", ok: true, why: "Titrated oxygen avoids under- and over-treatment.", ref: "IMNCI 2024; oxygen-therapy chapter" },
          { t: "Oxygen for everyone who looks breathless", ok: false, harm: 15, pit: "guess", why: "Guessing under- or over-treats." },
          { t: "10 L/min for COPD", ok: false, harm: 20, pit: "guess", why: "High-flow oxygen risks CO₂ narcosis in COPD." },
          { t: "Children's prongs at 10 L/min", ok: false, harm: 15, pit: "guess", why: "Prongs run at 0.5–2 L/min." }
        ] },
      { type: "choose", tag: "Tools", multi: true, q: "Equipment standard — select all.", sec: "glance",
        teach: "Keep a pulse oximeter at every BHU. Concentrators and cylinders — keep a full cylinder ready for power cuts.",
        options: [
          { t: "A pulse oximeter at every BHU", ok: true, why: "Oxygen decisions need measured saturations.", ref: "oxygen-therapy chapter" },
          { t: "A full backup cylinder for every concentrator", ok: true, why: "Power cuts stop concentrators.", ref: "oxygen-therapy chapter" },
          { t: "Prongs and head boxes for children", ok: true, why: "Child delivery devices per IMNCI.", ref: "IMNCI 2024" },
          { t: "Rely on concentrators alone", ok: false, harm: 15, pit: "guess", why: "Power cuts leave patients without oxygen." }
        ] },
      { type: "choose", tag: "Wean", q: "Stopping a child's oxygen?", sec: "pearls",
        teach: "Stopping child's oxygen without a room-air trial causes rebound hypoxaemia — trial off, recheck at 30 minutes.",
        options: [
          { t: "Room-air trial and recheck SpO₂ at 30 minutes", ok: true, why: "Prevents rebound hypoxaemia.", ref: "IMNCI 2024" },
          { t: "Stop when the child looks better", ok: false, harm: 15, pit: "late", why: "This caused the desaturation." },
          { t: "Stop at a fixed time each morning", ok: false, harm: 10, pit: "late", why: "Use a trial, not the clock." },
          { t: "Never stop until discharge", ok: false, harm: 5, why: "Wean when ready with a trial." }
        ] },
      { type: "choose", tag: "Escalate", q: "When to escalate to ventilation?", sec: "glance",
        teach: "RR over 30, SpO₂ not over 90% despite high-flow/NIV, pH under 7.25, PaCO₂ over 50 → ventilation. Child: central cyanosis despite high-flow → refer for assisted ventilation. Escalate early.",
        options: [
          { t: "RR over 30, SpO₂ not above 90% despite high flow or NIV, pH under 7.25 or PaCO₂ over 50 — escalate early", ok: true, why: "Prevents crash intubation.", ref: "oxygen-therapy chapter" },
          { t: "Wait until exhausted", ok: false, harm: 20, pit: "late", why: "Waiting for exhaustion means crash intubation." },
          { t: "Only if SpO₂ under 70%", ok: false, harm: 20, pit: "late", why: "Escalating at SpO₂ 70% is far too late." },
          { t: "Child cyanosed on high-flow prongs: keep observing", ok: false, harm: 20, pit: "late", why: "Needs urgent transfer for ventilation." }
        ] },
      { type: "choose", tag: "COPD", q: "COPD patient drowsy on 10 L/min mask.", sec: "scenarios",
        teach: "Possible CO₂ narcosis — ABG, controlled oxygen, NIV (chapter flags not in source).",
        options: [
          { t: "Suspect CO₂ narcosis: ABG, controlled oxygen and NIV", ok: true, why: "High-flow oxygen causes CO₂ retention in COPD.", ref: "oxygen-therapy chapter (expert view)" },
          { t: "Increase oxygen", ok: false, harm: 20, pit: "guess", why: "More oxygen worsens CO₂ narcosis." },
          { t: "Stop oxygen abruptly", ok: false, harm: 20, pit: "guess", why: "Causes dangerous hypoxia." },
          { t: "Sedate", ok: false, harm: 25, pit: "guess", why: "Worsens respiratory failure." }
        ] }
    ],
    debrief: `<ul><li><b>Oximeter at every BHU</b>; child prongs 0.5–2 L/min to SpO₂ >90%; COPD controlled.</li>
      <li>Full backup cylinder for every concentrator.</li>
      <li>Wean with a room-air trial, recheck at 30 min.</li>
      <li>Escalate early: RR >30, SpO₂ ≤90% on high flow/NIV, pH <7.25, PaCO₂ >50; drowsy COPD → ABG, NIV.</li></ul>`
  });

  /* ===================== 5. Shock ===================== */
  add({
    id: "hod-shock-ed-index-lactate-blood-not-saline-norad", chapter: "shock-adult", chapterTitle: "Shock — Adults",
    title: "BP is normal, so not shocked", teaser: "Your ED shock audit: a confused man with HR 125 and BP 110/70 was called 'not shocked' and arrested 2 hours later; a bleeding trauma patient got 5 L of saline and became coagulopathic; a man with wet lungs got repeated fluid boluses; dopamine is first-line; and a young woman with unexplained shock had no pregnancy test — a ruptured ectopic.", specialty: "Emergency / Critical care / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "Shock Before Hypotension", diagnosis: "Shock recognition and resuscitation failures",
    patient: "An ED's shock care", setting: "Regional referral hospital",
    vitals: { "Normal BP = not shocked": "1 arrest", "5 L saline in bleeding": "1", "Fluids for wet lungs": "1", "Dopamine first": "routine" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Low BP is a late sign; organ damage is already happening." },
    objectives: [
      { t: "Recognise early", stages: [3] },
      { t: "Resuscitate by type", stages: [4, 5] },
      { t: "Vasopressors and causes", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "late", t: "Waiting for low BP or missing causes." },
      { id: "fluid", t: "Wrong fluid or wrong vasopressor." }
    ],
    intro: "<p><b>An ED that waits for hypotension</b> and floods bleeding patients with saline.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The man called 'not shocked'", a: "<b>Confused, HR 125, RR 28, cold peripheries, BP 110/70; lactate not checked.</b>", k: "key", min: 1, why: "Low BP is late; shock index over 0.7, lactate, skin and mental state come first.", sec: "glance" },
        { t: "The trauma patient", a: "<b>5 L saline before blood; INR 2.5, temperature 34.5.</b>", k: "key", min: 1, why: "Saline in bleeding causes dilutional coagulopathy and hypothermia.", sec: "pearls" }
      ] },
      { type: "exam", q: "Resus room check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drugs and kit", a: "<b>Dopamine premixed; noradrenaline locked away; no ultrasound in resus.</b>", k: "key", min: 1, why: "Noradrenaline first; a bedside scan sorts most shock.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Pregnancy tests in shocked women", tier: 1, tat: 60, a: "<b>Done in 30% of women of reproductive age with shock.</b>", k: "key", why: "Ruptured ectopic until proved otherwise.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Recognise", q: "How is shock recognised?", sec: "glance",
        teach: "Ill or confused, HR over 100, RR over 22, lactate over 4 (or base deficit worse than −5), urine under 0.5 mL/kg/h, hypotension over 20 minutes; shock index (HR ÷ SBP) above 0.7. Check glucose in every shocked patient.",
        options: [
          { t: "Confusion, HR over 100, RR over 22, cold skin, lactate over 4, low urine, or shock index over 0.7 — without waiting for low BP", ok: true, why: "Hypotension is a late sign.", ref: "Bhutan EM booklet; shock-adult chapter" },
          { t: "BP over 100 means not shocked", ok: false, harm: 25, pit: "late", why: "The man arrested 2 hours later." },
          { t: "Only lactate matters", ok: false, harm: 10, pit: "late", why: "Lactate alone misleads; use all signs together." },
          { t: "Skip glucose", ok: false, harm: 15, pit: "late", why: "Skipping glucose lets hypoglycaemia be missed." }
        ] },
      { type: "choose", tag: "Resuscitate", q: "Initial resuscitation for a 60 kg man in septic shock?", sec: "glance",
        teach: "Oxygen to SpO₂ over 93%, two large-bore cannulas, crystalloid 20–30 mL/kg in boluses with reassessment (60 kg = 1,200–1,800 mL) — blood, not saline, if bleeding. Fix the cause: antibiotics.",
        options: [
          { t: "Oxygen, two large cannulas, 1,200–1,800 mL crystalloid (20–30 mL/kg) in boluses with reassessment, and antibiotics", ok: true, why: "Restores perfusion while treating the cause.", ref: "shock-adult chapter" },
          { t: "12,000 mL crystalloid", ok: false, harm: 25, pit: "fluid", why: "Tenfold the 20 mL/kg volume." },
          { t: "Fluids without reassessment", ok: false, harm: 15, pit: "fluid", why: "Overload without checking." },
          { t: "Wait for lactate before fluids", ok: false, harm: 15, pit: "late", why: "Waiting for lactate delays resuscitation." }
        ] },
      { type: "choose", tag: "Type", multi: true, q: "Fluids by shock type — select all.", sec: "glance",
        teach: "Bleeding: blood early, permissive BP; no blood: control bleeding, TXA, small boluses, refer. Wet lungs: probably cardiogenic — no more fluid; ECG, echo, dobutamine ± noradrenaline. Check JVP, lungs and scan before each bolus.",
        options: [
          { t: "Bleeding: blood early with permissive BP, not litres of saline", ok: true, why: "Saline causes dilutional coagulopathy.", ref: "shock-adult chapter" },
          { t: "Wet lungs: stop fluids, ECG and echo, dobutamine ± noradrenaline", ok: true, why: "Cardiogenic shock worsens with fluid.", ref: "shock-adult chapter" },
          { t: "Check JVP, lungs and a bedside scan before each bolus", ok: true, why: "Classifies shock and prevents overload.", ref: "shock-adult chapter" },
          { t: "5 L saline for bleeding trauma", ok: false, harm: 20, pit: "fluid", why: "Caused coagulopathy and hypothermia." }
        ] },
      { type: "choose", tag: "Vasopressor", q: "MAP under 65 after fluids.", sec: "glance",
        teach: "Noradrenaline if MAP stays under 65 after fluids. Dopamine first: not recommended; more arrhythmias. Shock persists after 2–3 L: vasopressor; look for bleeding, tamponade, tension, cardiac cause, adrenal crisis.",
        options: [
          { t: "Noradrenaline, and search for bleeding, tamponade, tension pneumothorax, cardiac cause or adrenal crisis", ok: true, why: "Noradrenaline first; persistent shock has a cause.", ref: "SSC; shock-adult chapter" },
          { t: "Dopamine first", ok: false, harm: 15, pit: "fluid", why: "Dopamine causes more arrhythmias." },
          { t: "Another 5 L of fluid", ok: false, harm: 20, pit: "fluid", why: "Overload without benefit." },
          { t: "No vasopressor at a referral hospital", ok: false, harm: 20, pit: "late", why: "Persistent hypotension damages organs." }
        ] },
      { type: "choose", tag: "Women", q: "Unexplained shock in a woman of 26.", sec: "scenarios",
        teach: "Pregnancy test and FAST — ruptured ectopic until proved otherwise. BHU/long transfer: oxygen, fluids, warm, antibiotic, IM adrenaline for anaphylaxis, call ahead, aeromedical retrieval (BEAR).",
        options: [
          { t: "Pregnancy test and FAST scan — ruptured ectopic until proved otherwise", ok: true, why: "Missed ectopics kill young women.", ref: "shock-adult chapter" },
          { t: "Treat as sepsis without a pregnancy test", ok: false, harm: 20, pit: "late", why: "Misses a ruptured ectopic." },
          { t: "Pregnancy test only if married", ok: false, harm: 20, pit: "late", why: "Test every woman of reproductive age." },
          { t: "CT before any test", ok: false, harm: 15, pit: "late", why: "Bedside test and FAST are faster." }
        ] }
    ],
    debrief: `<ul><li>Shock before hypotension: <b>confusion, HR >100, RR >22, lactate >4, shock index >0.7</b>; glucose.</li>
      <li>Crystalloid 20–30 mL/kg (60 kg = 1.2–1.8 L) with reassessment; <b>blood, not saline, in bleeding</b>; no fluid for wet lungs.</li>
      <li><b>Noradrenaline first</b>, not dopamine; persistent shock → bleeding, tamponade, tension, adrenal crisis.</li>
      <li>Shocked woman: pregnancy test + FAST.</li></ul>`
  });
})();
