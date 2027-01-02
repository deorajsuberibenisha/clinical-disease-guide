/* Clinical Quest cases, set 427 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — trauma and
   orthopaedics (batch 4, set 7). Head injuries blamed on alcohol, hip fractures waiting days in traction, fight bites
   sutured, dog bites referred unwashed while the dog is 'watched', and electrocuted linemen judged by their small
   skin burns. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js); the STG's
   SpO₂-under-90% oxygen threshold and the absence of tranexamic acid from the STG head-injury section are flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Head injury ===================== */
  add({
    id: "hod-headinjury-ct-rule-txa-3h-no-alcohol-blame-transfer", chapter: "headinjury-adult", chapterTitle: "Head Injury — Adults",
    title: "'Just drunk'", teaser: "A man found on the road at night with GCS 10 and alcohol on his breath was left to 'sleep it off' in your ED; by morning he had a blown pupil and an extradural haematoma. Your review also finds a patient transferred over the mountains with no airway control who aspirated, dextrose drips for head injuries, and nobody giving tranexamic acid.", specialty: "Emergency / Neurosurgery / Leadership", hue: 15, level: 3, diff: 5, band: 7,
    badge: "CT Rule Not Reflex", diagnosis: "Head injury care failures",
    patient: "An emergency and transfer service", setting: "Regional referral hospital",
    vitals: { "Alcohol blamed": "1 EDH", "Unsecured transfer": "1 aspiration", "Dextrose fluids": "used", "TXA given": "never" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Hypoxia, hypotension and delayed surgery kill brain." },
    objectives: [
      { t: "Prevent secondary injury", stages: [3, 4] },
      { t: "CT and TXA", stages: [5, 6] },
      { t: "Herniation and transfer", stages: [7] }
    ],
    pitfalls: [
      { id: "sec", t: "Hypoxia, hypotension or wrong fluids." },
      { id: "miss", t: "Blaming alcohol, missing CT or unsafe transfer." }
    ],
    intro: "<p><b>A drunk man left to sleep</b> with an extradural haematoma.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The EDH", a: "<b>GCS 10, alcohol smell; observed overnight; blown pupil by morning.</b>", k: "key", min: 1, why: "Never attribute low GCS to alcohol — scan.", sec: "scenarios" },
        { t: "The transfer", a: "<b>GCS 7 sent by road; no airway control; aspirated.</b>", k: "key", min: 1, why: "Secure the airway before transfer.", sec: "pearls" }
      ] },
      { type: "exam", q: "ED check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fluids and records", a: "<b>Dextrose drips; GCS recorded as a total only.</b>", k: "key", min: 1, why: "0.9% saline; record components and pupils.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Capacity", tier: 1, tat: 60, a: "<b>CT and neurosurgery mainly at the national referral hospital.</b>", k: "key", why: "Early, well-prepared transfer is essential.", sec: "glance" }
      ] },
      { type: "choose", tag: "Targets", q: "Secondary injury targets.", sec: "glance",
        teach: "SpO₂ 94–98%, systolic BP 100 or more (110 if 15–49 or over 70), head up 30°, normal CO₂, glucose 6–10. STG gives oxygen only if SpO₂ under 90% — flag. No hypotonic/glucose fluids; no steroids.",
        options: [
          { t: "SpO₂ 94–98%, systolic at least 100–110, head up 30°, normal CO₂ and 0.9% saline (flag the STG's 90% oxygen trigger)", ok: true, why: "Prevents secondary brain injury.", ref: "BTF 2016; NICE NG232" },
          { t: "Oxygen only below 90%", ok: false, harm: 15, pit: "sec", why: "Any hypoxia worsens outcome." },
          { t: "5% dextrose fluids", ok: false, harm: 20, pit: "sec", why: "Hypotonic fluid swells the brain." },
          { t: "Steroids for head injury", ok: false, harm: 20, pit: "sec", why: "Higher mortality (CRASH)." }
        ] },
      { type: "choose", tag: "Alcohol", q: "GCS 10, smells of alcohol.", sec: "scenarios",
        teach: "Scan; do not attribute to alcohol (missed haematoma). Talks then deteriorates: treat as extradural. Check glucose; protect the cervical spine.",
        options: [
          { t: "Check glucose, protect the neck and arrange CT — don't blame alcohol", ok: true, why: "Alcohol hides haematomas.", ref: "headinjury-adult chapter" },
          { t: "Let him sleep it off", ok: false, harm: 25, pit: "miss", why: "Missed extradural haematoma." },
          { t: "CT only if GCS falls below 3", ok: false, harm: 20, pit: "miss", why: "Waiting for GCS 3 is far too late." },
          { t: "Sedate for agitation without imaging", ok: false, harm: 20, pit: "miss", why: "Sedation masks deterioration." }
        ] },
      { type: "choose", tag: "CT", multi: true, q: "CT head if — select all.", sec: "glance",
        teach: "Canadian CT Head Rule / NICE: GCS under 15 at 2 h, skull fracture signs, vomiting twice, seizure, focal deficit, age 65+, anticoagulants.",
        options: [
          { t: "GCS under 15 at 2 hours, or signs of skull fracture", ok: true, why: "High risk of intracranial injury.", ref: "Canadian CT Head Rule" },
          { t: "Vomiting twice, seizure or focal deficit", ok: true, why: "Suggests intracranial injury.", ref: "NICE NG232" },
          { t: "Age 65 or over, or on anticoagulants", ok: true, why: "Their bleeding risk is higher.", ref: "NICE NG232" },
          { t: "Every scalp laceration with GCS 15", ok: false, harm: 5, pit: "miss", why: "Use the rule, not reflex." }
        ] },
      { type: "choose", tag: "TXA", q: "GCS 12, injured 90 minutes ago.", sec: "glance",
        teach: "Tranexamic acid 1 g IV over 10 min, then 1 g over 8 h, within 3 hours for GCS 9–15 or CT bleed (CRASH-3); not after 3 hours. STG doesn't mention it — flag.",
        options: [
          { t: "Tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours, as he's within 3 hours", ok: true, why: "CRASH-3 benefit within 3 hours.", ref: "CRASH-3" },
          { t: "Tranexamic acid 10 g", ok: false, harm: 25, pit: "sec", why: "That is tenfold the 1 g dose." },
          { t: "Give TXA at 6 hours", ok: false, harm: 10, pit: "sec", why: "No benefit after 3 hours." },
          { t: "Never give TXA in head injury", ok: false, harm: 10, pit: "sec", why: "CRASH-3 shows benefit early." }
        ] },
      { type: "choose", tag: "Herniation", q: "Falling GCS, blown pupil, BP rising and pulse slowing; CT is hours away.", sec: "glance",
        teach: "Herniation: 3% saline 250 mL (3–5 mL/kg) over 10–20 min (preferred if hypotensive) or mannitol 20% 0.5–1 g/kg; urgent neurosurgery. Secure airway before transfer; burr holes only by trained surgeons when transfer impossible.",
        options: [
          { t: "Secure the airway, give 3% saline 250 mL or mannitol 0.5–1 g/kg, and transfer urgently for neurosurgery", ok: true, why: "Buys time for decompression.", ref: "headinjury-adult chapter" },
          { t: "Transfer without securing the airway", ok: false, harm: 20, pit: "miss", why: "Aspiration and hypoxia en route." },
          { t: "Mannitol 5–10 g/kg", ok: false, harm: 25, pit: "sec", why: "That is tenfold the 0.5–1 g/kg dose." },
          { t: "Wait for CT before treating", ok: false, harm: 20, pit: "miss", why: "Herniation needs treatment now." }
        ] }
    ],
    debrief: `<ul><li>Targets: <b>SpO₂ 94–98%</b> (STG &lt;90% — flagged), SBP ≥100–110, head up 30°, 0.9% saline; no steroids.</li>
      <li><b>Never blame alcohol</b>; Canadian CT Head Rule.</li>
      <li><b>TXA 1 g within 3 h</b> for GCS 9–15 (CRASH-3).</li>
      <li>Herniation: 3% saline or mannitol; secure airway, then transfer.</li></ul>`
  });

  /* ===================== 2. Hip fracture ===================== */
  add({
    id: "hod-hipfx-36h-fascia-iliaca-no-traction-bone-falls", chapter: "hipfx-adult", chapterTitle: "Hip Fracture in Older Adults",
    title: "Four days in traction", teaser: "Older patients with hip fractures in your orthopaedic ward wait in skin traction for 4–6 days while 'minor issues' are optimised. Pain is treated with intramuscular tramadol; many become delirious; a woman on warfarin waited a week; and nobody starts bone protection or a falls assessment before discharge.", specialty: "Orthopaedics / Geriatrics / Leadership", hue: 30, level: 3, diff: 5, band: 7,
    badge: "Theatre Within 36 Hours", diagnosis: "Hip fracture care failures",
    patient: "An orthopaedic ward", setting: "Regional referral hospital",
    vitals: { "Median time to surgery": "4–6 days", "Traction": "routine", "Delirium": "common", "Bone protection": "never" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Every day of delay raises mortality and complications." },
    objectives: [
      { t: "Recognise and relieve pain", stages: [3, 4] },
      { t: "Surgery within 36 hours", stages: [5, 6] },
      { t: "After surgery", stages: [7] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying surgery or using traction." },
      { id: "care", t: "Poor analgesia, delirium or no secondary prevention." }
    ],
    intro: "<p><b>Four to six days in traction</b> before hip surgery.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The delay", a: "<b>Surgery postponed for minor issues; warfarin patient waited a week.</b>", k: "key", min: 1, why: "Operate within 36 h; reverse warfarin with vitamin K.", sec: "pearls" },
        { t: "Delirium", a: "<b>Many delirious on IM opioids.</b>", k: "key", min: 1, why: "Paracetamol and nerve block; delirium prevention.", sec: "glance" }
      ] },
      { type: "exam", q: "Ward check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Traction", a: "<b>Skin traction for all.</b>", k: "key", min: 1, why: "NICE: no traction.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Outcomes", tier: 1, tat: 60, a: "<b>About 1 in 10 die within 30 days.</b>", k: "key", why: "Hip fracture is a high-risk event.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Fall, short externally rotated leg, X-ray normal.", sec: "glance",
        teach: "Short, externally rotated leg; X-ray (repeat or CT if occult).",
        options: [
          { t: "Suspect an occult fracture — repeat X-ray or CT", ok: true, why: "Normal X-ray doesn't exclude it.", ref: "hipfx-adult chapter" },
          { t: "Discharge with analgesia", ok: false, harm: 20, pit: "delay", why: "Discharge misses an occult fracture." },
          { t: "Review in 6 weeks", ok: false, harm: 20, pit: "delay", why: "Delay raises complications." },
          { t: "Physiotherapy to walk it off", ok: false, harm: 20, pit: "care", why: "Walking displaces the fracture." }
        ] },
      { type: "choose", tag: "Pain", q: "Analgesia for a 60 kg woman.", sec: "glance",
        teach: "Paracetamol 1 g 6-hourly + fascia iliaca block with bupivacaine up to 2 mg/kg (120 mg for 60 kg); cautious opioid.",
        options: [
          { t: "Regular paracetamol 1 g 6-hourly plus a fascia iliaca block with bupivacaine up to 120 mg (2 mg/kg)", ok: true, why: "Good analgesia with less delirium.", ref: "NICE CG124" },
          { t: "Bupivacaine 1,200 mg", ok: false, harm: 25, pit: "care", why: "That is tenfold the 2 mg/kg limit." },
          { t: "IM opioids alone", ok: false, harm: 10, pit: "care", why: "More delirium; block is better." },
          { t: "Skin traction for pain", ok: false, harm: 10, pit: "delay", why: "Traction is not recommended." }
        ] },
      { type: "choose", tag: "Timing", q: "Surgery standard.", sec: "pearls",
        teach: "Surgery within 36 h; spinal or general; delaying for minor issues raises mortality. Dementia: operate anyway (best pain relief).",
        options: [
          { t: "Surgery within 36 hours, not delaying for minor issues, including patients with dementia", ok: true, why: "Surgical delay raises mortality.", ref: "NICE CG124" },
          { t: "Optimise for 4–6 days first", ok: false, harm: 20, pit: "delay", why: "Pre-op delay brings higher mortality." },
          { t: "Conservative care for dementia", ok: false, harm: 15, pit: "delay", why: "Surgery is the best pain relief." },
          { t: "Surgery within 360 hours", ok: false, harm: 25, pit: "delay", why: "That is tenfold the 36 hours." }
        ] },
      { type: "choose", tag: "Warfarin", q: "On warfarin, INR 3.2.", sec: "scenarios",
        teach: "Vitamin K to reverse, operate when INR under 1.5–2.",
        options: [
          { t: "Vitamin K to reverse and operate once INR is under 1.5–2", ok: true, why: "Reversal avoids a week-long delay.", ref: "hipfx-adult chapter" },
          { t: "Wait for warfarin to wear off over a week", ok: false, harm: 15, pit: "delay", why: "Waiting a week is a prolonged delay." },
          { t: "Operate at INR 3.2", ok: false, harm: 15, pit: "delay", why: "Operating at INR 3.2 risks bleeding." },
          { t: "Stop warfarin and wait 2 weeks", ok: false, harm: 20, pit: "delay", why: "Two weeks is an unnecessary delay." }
        ] },
      { type: "choose", tag: "After", multi: true, q: "After surgery — select all.", sec: "glance",
        teach: "Full weight-bearing, mobilise day 1, VTE prophylaxis (enoxaparin 40 mg daily), delirium prevention, nutrition. Alendronate 70 mg weekly after vitamin D/calcium repletion; falls review.",
        options: [
          { t: "Full weight-bearing and mobilisation from day 1", ok: true, why: "Prevents pneumonia, clots and dependence.", ref: "NICE CG124" },
          { t: "Enoxaparin 40 mg daily and delirium prevention", ok: true, why: "Prevents VTE and delirium.", ref: "hipfx-adult chapter" },
          { t: "Vitamin D, then alendronate 70 mg weekly, and a falls review", ok: true, why: "Prevents the next fracture.", ref: "hipfx-adult chapter" },
          { t: "Bed rest for 2 weeks", ok: false, harm: 15, pit: "care", why: "Bed rest causes pneumonia, sores and clots." }
        ] }
    ],
    debrief: `<ul><li>Short, rotated leg with normal X-ray → repeat/CT.</li>
      <li><b>Paracetamol + fascia iliaca block</b> (bupivacaine ≤2 mg/kg, never above 150 mg); no traction.</li>
      <li><b>Surgery within 36 h</b>; vitamin K for warfarin (INR &lt;1.5–2).</li>
      <li>Weight-bear day 1, enoxaparin, delirium care; vitamin D + alendronate; falls review.</li></ul>`
  });

  /* ===================== 3. Hand injuries ===================== */
  add({
    id: "hod-hand-fight-bite-open-kanavel-mallet-rotation", chapter: "hand-injuries", chapterTitle: "Hand injuries and hand infections",
    title: "Stitched knuckles", teaser: "Your ED sutures small knuckle wounds from 'hitting a wall'; two returned with septic MCP joints. A farmer's sausage-shaped finger after a thorn prick was given oral antibiotics and sent home; a mallet finger splint was removed daily to wash; and a boxer's fracture with a crossing little finger was splinted without reduction.", specialty: "Orthopaedics / Emergency / Leadership", hue: 40, level: 3, diff: 5, band: 7,
    badge: "Never Close a Fight Bite", diagnosis: "Hand injury care failures",
    patient: "An emergency department", setting: "Regional referral hospital",
    vitals: { "Sutured fight bites": "routine", "Septic joints": "2", "Tenosynovitis sent home": "1", "Rotation missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Closed-space hand infections destroy tendons and joints." },
    objectives: [
      { t: "Bites and infections", stages: [3, 4] },
      { t: "Fractures and tendons", stages: [5, 6] },
      { t: "Prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "inf", t: "Suturing bites or missing tenosynovitis." },
      { id: "frac", t: "Missing rotation or poor splinting." }
    ],
    intro: "<p><b>Sutured fight bites</b> and septic knuckles.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The septic joints", a: "<b>3 mm knuckle cuts 'from a wall'; sutured; septic MCP.</b>", k: "key", min: 1, why: "Fight bite: X-ray, explore, leave open, co-amoxiclav.", sec: "glance" },
        { t: "The thorn", a: "<b>Finger bent, sausage-shaped, painful to straighten; sent home on tablets.</b>", k: "key", min: 1, why: "Kanavel signs: tenosynovitis — IV antibiotics, same-day drainage.", sec: "scenarios" }
      ] },
      { type: "exam", q: "ED check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fist check", a: "<b>Finger cascade not checked in boxer's fractures.</b>", k: "key", min: 1, why: "Any rotation needs reduction.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Local injuries", tier: 1, tat: 60, a: "<b>Farm tools, chaff cutters, dog bites, alcohol-related fights.</b>", k: "key", why: "Common causes in Bhutan.", sec: "glance" }
      ] },
      { type: "choose", tag: "Fight bite", q: "3 mm cut over the 4th knuckle, 2 days, swollen.", sec: "scenarios",
        teach: "Fight bite — X-ray, admit, debridement, IV antibiotics; never suture. Ask directly about punching. Co-amoxiclav 625 mg TDS for bites.",
        options: [
          { t: "X-ray, admit for exploration and debridement, leave it open and give antibiotics", ok: true, why: "Joint penetration causes septic arthritis.", ref: "Merck; hand-injuries chapter" },
          { t: "Suture for appearance", ok: false, harm: 20, pit: "inf", why: "Suturing causes closed-space infection." },
          { t: "Oral antibiotics and discharge", ok: false, harm: 15, pit: "inf", why: "Infected fight bites need admission." },
          { t: "Co-amoxiclav 6,250 mg three times daily", ok: false, harm: 25, pit: "inf", why: "That is tenfold the 625 mg dose." }
        ] },
      { type: "choose", tag: "Kanavel", multi: true, q: "Flexor tenosynovitis — select all.", sec: "glance",
        teach: "Kanavel: finger held bent, sausage swelling, sheath tenderness, pain on extension — surgical emergency: IV antibiotics (cefazolin 1–2 g IV 8-hourly) and same-day drainage. Herpetic whitlow: don't incise.",
        options: [
          { t: "Recognise Kanavel signs as a surgical emergency", ok: true, why: "Tendon destruction follows delay.", ref: "Merck" },
          { t: "IV cefazolin and same-day drainage", ok: true, why: "Drainage saves the tendon.", ref: "hand-injuries chapter" },
          { t: "Don't incise vesicular herpetic whitlow", ok: true, why: "Incision spreads infection.", ref: "hand-injuries chapter" },
          { t: "Oral antibiotics at home for Kanavel signs", ok: false, harm: 20, pit: "inf", why: "Tenosynovitis needs IV and drainage." }
        ] },
      { type: "choose", tag: "Mallet", q: "Fingertip droops after a cricket ball.", sec: "glance",
        teach: "Mallet: DIP splint straight 6–8 weeks continuously; slide-on technique to wash; restart the count if it bends. X-ray for fragment.",
        options: [
          { t: "X-ray, then a DIP splint kept straight for 6–8 weeks without a single bend", ok: true, why: "Any flexion re-ruptures the tendon.", ref: "Merck" },
          { t: "Remove the splint daily to wash", ok: false, harm: 15, pit: "frac", why: "Any bend re-ruptures the tendon." },
          { t: "Splint for 6–8 days", ok: false, harm: 15, pit: "frac", why: "Too short; 6–8 weeks needed." },
          { t: "No treatment", ok: false, harm: 10, pit: "frac", why: "Untreated, the droop is permanent." }
        ] },
      { type: "choose", tag: "Boxer's", q: "5th metacarpal neck fracture 30°; finger crosses in a fist.", sec: "scenarios",
        teach: "Boxer's under 45°: splint only — but any rotation needs reduction; refer. Check the finger cascade in a fist.",
        options: [
          { t: "Rotation needs reduction — refer, despite the angle being under 45°", ok: true, why: "Rotation causes permanent overlap.", ref: "Merck" },
          { t: "Splint only since under 45°", ok: false, harm: 15, pit: "frac", why: "Splinting alone ignores rotation." },
          { t: "No splint", ok: false, harm: 10, pit: "frac", why: "The fracture needs immobilisation." },
          { t: "Accept rotation under 450°", ok: false, harm: 15, pit: "frac", why: "Any rotation needs reduction." }
        ] },
      { type: "choose", tag: "Prevention", q: "Department standard.", sec: "pearls",
        teach: "Ask directly about punching; leave bites open; prophylactic antibiotics for hand bites; refer early when tendon, nerve or joint involved; check tetanus.",
        options: [
          { t: "Ask directly about punching, leave bites open with antibiotics, check tetanus and refer tendon, nerve or joint injuries early", ok: true, why: "Prevents missed joint penetration and infection.", ref: "hand-injuries chapter" },
          { t: "Accept 'hit a wall'", ok: false, harm: 15, pit: "inf", why: "Missed joint penetration." },
          { t: "Suture hand punctures", ok: false, harm: 15, pit: "inf", why: "Suturing punctures traps infection." },
          { t: "Skip tetanus", ok: false, harm: 10, pit: "inf", why: "Missing tetanus risks a preventable death." }
        ] }
    ],
    debrief: `<ul><li><b>Fight bite</b>: X-ray, explore, leave open, co-amoxiclav; never suture.</li>
      <li><b>Kanavel signs</b>: IV antibiotics and same-day drainage.</li>
      <li>Mallet: DIP straight 6–8 weeks continuously.</li>
      <li>Boxer's &lt;45° splint — but <b>any rotation → reduce</b>.</li></ul>`
  });

  /* ===================== 4. Animal bites ===================== */
  add({
    id: "hod-bite-wash-15min-erig-infiltrate-pep-now-coamox", chapter: "animal-bite-wounds", chapterTitle: "Animal and human bite wounds",
    title: "Waiting to see if the dog dies", teaser: "Your BHUs refer dog-bite victims unwashed; one hospital delays rabies vaccine 'to watch the dog'; ERIG is given only intramuscularly; hand punctures are sutured; and every bite gets antibiotics while a cat-bitten hand that swelled overnight was sent home. A child died of rabies after a category III bite last year.", specialty: "Emergency / Public health / Leadership", hue: 20, level: 3, diff: 5, band: 7,
    badge: "Wash Fifteen Minutes", diagnosis: "Bite wound care failures",
    patient: "A district bite-care pathway", setting: "District hospital and BHUs",
    vitals: { "Washed at first contact": "rarely", "PEP delayed to watch dog": "yes", "ERIG IM only": "yes", "Rabies death": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Rabies is fatal once symptoms start." },
    objectives: [
      { t: "Wash and close", stages: [3, 4] },
      { t: "Rabies PEP", stages: [5, 6] },
      { t: "Antibiotics and tetanus", stages: [7] }
    ],
    pitfalls: [
      { id: "rab", t: "Delaying or under-giving PEP." },
      { id: "wound", t: "No washing, wrong closure or antibiotic use." }
    ],
    intro: "<p><b>Unwashed bites and delayed rabies vaccine</b> — and a child's rabies death.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The death", a: "<b>Category III bite; PEP delayed to watch the dog; ERIG IM only.</b>", k: "key", min: 1, why: "Start PEP now; infiltrate RIG into the wound.", sec: "pearls" },
        { t: "First contact", a: "<b>Referred without washing.</b>", k: "key", min: 1, why: "Wash 15 minutes with soap and water at first contact.", sec: "glance" }
      ] },
      { type: "exam", q: "Wound check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Closure", a: "<b>Hand punctures sutured.</b>", k: "key", min: 1, why: "Leave hand, puncture and human bites open.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Supply", tier: 1, tat: 60, a: "<b>Intradermal vaccine and ERIG free at designated PEP centres.</b>", k: "key", why: "Free PEP removes the cost barrier.", sec: "glance" }
      ] },
      { type: "choose", tag: "Wash", q: "First contact at a BHU.", sec: "glance",
        teach: "Wash every bite with soap and running water for 15 minutes — most effective against infection and rabies.",
        options: [
          { t: "Wash with soap and running water for 15 minutes before anything else", ok: true, why: "Most effective prevention of rabies and infection.", ref: "WHO; Merck" },
          { t: "Refer unwashed", ok: false, harm: 20, pit: "wound", why: "Rabies and infection risk." },
          { t: "Wipe with spirit for 15 seconds", ok: false, harm: 15, pit: "wound", why: "A spirit wipe is inadequate cleaning." },
          { t: "Wash for 150 minutes", ok: false, harm: 5, pit: "wound", why: "Tenfold the 15 minutes; delays PEP." }
        ] },
      { type: "choose", tag: "Close", multi: true, q: "Wound closure — select all.", sec: "glance",
        teach: "Leave open human bites, punctures and hand, foot or genital wounds; facial dog bites can be closed (clean limb wounds too).",
        options: [
          { t: "Leave hand, foot, puncture and human bites open", ok: true, why: "Closing these wounds traps infection.", ref: "Merck" },
          { t: "Close facial dog bites after washing and RIG", ok: true, why: "Good blood supply; cosmesis matters.", ref: "Merck" },
          { t: "Leave genital bites open", ok: true, why: "Genital bites carry high infection risk.", ref: "animal-bite-wounds chapter" },
          { t: "Suture all hand punctures", ok: false, harm: 15, pit: "wound", why: "Suturing punctures traps infection." }
        ] },
      { type: "choose", tag: "PEP", q: "Stray dog bit a child's cheek, bleeding; the dog has run off.", sec: "scenarios",
        teach: "Category III: wash, ERIG 40 IU/kg infiltrated into the wound, vaccine, close face, co-amoxiclav. Start PEP now; stop if dog healthy at 10 days (WHO).",
        options: [
          { t: "Wash, infiltrate ERIG 40 IU/kg into the wound, start vaccine today, close the face and give co-amoxiclav", ok: true, why: "Category III needs RIG and vaccine now.", ref: "WHO; national rabies guideline" },
          { t: "Wait to see if the dog dies", ok: false, harm: 25, pit: "rab", why: "Rabies is fatal; PEP can't wait." },
          { t: "ERIG intramuscularly only", ok: false, harm: 20, pit: "rab", why: "IM-only RIG leaves the wound unprotected." },
          { t: "ERIG 400 IU/kg", ok: false, harm: 25, pit: "rab", why: "That is tenfold the 40 IU/kg dose." }
        ] },
      { type: "choose", tag: "Category", q: "Owner's vaccinated dog, minor nibble; monkey scratch with broken skin.", sec: "scenarios",
        teach: "Category II: vaccine; may stop if dog healthy at 10 days. Monkey scratch with broken skin: category III — full PEP; consider herpes B advice.",
        options: [
          { t: "Vaccine for the nibble (stop if the dog is well at 10 days); full PEP with RIG for the monkey scratch", ok: true, why: "PEP matched to exposure category.", ref: "WHO" },
          { t: "No PEP for vaccinated dog", ok: false, harm: 10, pit: "rab", why: "Category II still gets vaccine." },
          { t: "Monkey scratches need nothing", ok: false, harm: 20, pit: "rab", why: "Broken skin is category III exposure." },
          { t: "RIG for the minor nibble", ok: false, harm: 5, pit: "rab", why: "RIG is only for category III." }
        ] },
      { type: "choose", tag: "Antibiotics", q: "Who gets antibiotics?", sec: "glance",
        teach: "Co-amoxiclav 625 mg TDS for 3 days to hand, cat, monkey, human and deep bites (5–7 days if infected; admit if hand). Doxycycline + metronidazole if penicillin allergic. Check tetanus every bite.",
        options: [
          { t: "Co-amoxiclav for 3 days for hand, cat, monkey, human or deep bites; 5–7 days and admission for an infected hand; tetanus every time", ok: true, why: "This targets the high-risk bites.", ref: "Merck" },
          { t: "Antibiotics for every bite", ok: false, harm: 5, pit: "wound", why: "Only high-risk bites need them." },
          { t: "Send home a swollen cat-bitten hand", ok: false, harm: 20, pit: "wound", why: "Needs X-ray, admission, antibiotics." },
          { t: "Forget tetanus", ok: false, harm: 15, pit: "wound", why: "Missing tetanus risks a preventable death." }
        ] }
    ],
    debrief: `<ul><li><b>Wash 15 minutes with soap and water</b> at first contact.</li>
      <li>Leave open hand, puncture, human, genital bites; close facial dog bites.</li>
      <li>Category III: <b>ERIG 40 IU/kg infiltrated into wound + vaccine now</b>; don't wait for the dog.</li>
      <li>Co-amoxiclav 3 days for high-risk bites; tetanus every time.</li></ul>`
  });

  /* ===================== 5. Electrical injury ===================== */
  add({
    id: "hod-electrical-switch-off-ck-urine-output-reverse-triage", chapter: "electrical-injury", chapterTitle: "Electrical & Lightning Injury",
    title: "A small burn on a lineman's hand", teaser: "A hydropower lineman with an 11 kV contact and a small hand burn was treated as a minor burn in your ED; his forearm developed compartment syndrome and dark urine. A rescuer was shocked touching a victim still on a live wire; at a lightning strike, the 'dead' were left until last; and a toddler with a cord bite at the lip corner bled at home a week later.", specialty: "Emergency / Burns / Leadership", hue: 55, level: 3, diff: 5, band: 7,
    badge: "Reverse Triage the Struck", diagnosis: "Electrical injury care failures",
    patient: "An emergency service", setting: "Regional referral hospital",
    vitals: { "High voltage treated as minor": "1", "Second victim": "1", "Lightning 'dead' last": "yes", "Lip bleed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Deep injury and arrhythmia hide behind small burns." },
    objectives: [
      { t: "Scene safety and triage", stages: [3, 4] },
      { t: "High-voltage injury", stages: [5, 6] },
      { t: "Low-voltage and special cases", stages: [7] }
    ],
    pitfalls: [
      { id: "scene", t: "Unsafe rescue or wrong triage." },
      { id: "deep", t: "Missing deep injury or wrong fluids." }
    ],
    intro: "<p><b>A lineman's small burn</b> hiding muscle necrosis.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The lineman", a: "<b>11 kV; small hand burn; compartment syndrome and dark urine later.</b>", k: "key", min: 1, why: "High voltage: ECG, CK, urine myoglobin, compartments.", sec: "scenarios" },
        { t: "The rescuer", a: "<b>Touched victim on a live wire.</b>", k: "key", min: 1, why: "Switch off first — second victim.", sec: "pearls" }
      ] },
      { type: "exam", q: "Protocol check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fluids", a: "<b>Parkland formula by burn area.</b>", k: "key", min: 1, why: "Titrate to urine instead: more while it is dark.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Risk groups", tier: 1, tat: 60, a: "<b>Linemen, construction workers, children with cords, farmers in monsoon lightning.</b>", k: "key", why: "Targets prevention and preparedness.", sec: "glance" }
      ] },
      { type: "choose", tag: "Scene", q: "Victim still touching a fallen line.", sec: "glance",
        teach: "Turn the power off first. Do not touch someone in contact with a live wire or power line.",
        options: [
          { t: "Get the power switched off before anyone touches the victim", ok: true, why: "Prevents a second victim.", ref: "Merck" },
          { t: "Pull them off with bare hands", ok: false, harm: 25, pit: "scene", why: "This creates a second victim." },
          { t: "Use a wet stick", ok: false, harm: 20, pit: "scene", why: "A wet stick conducts current." },
          { t: "Start CPR while they touch the line", ok: false, harm: 25, pit: "scene", why: "The rescuer gets electrocuted." }
        ] },
      { type: "choose", tag: "Lightning", q: "Four farmers struck; two not breathing.", sec: "scenarios",
        teach: "Reverse triage: start CPR/AED on the non-breathing first — many are saveable (asystole or VF at the strike). Lightning: cautious fluids unless shock.",
        options: [
          { t: "Reverse triage — CPR and AED for the two not breathing first", ok: true, why: "Many apparently dead lightning victims are saveable.", ref: "Merck" },
          { t: "Treat the conscious first", ok: false, harm: 25, pit: "scene", why: "The 'dead' are often saveable." },
          { t: "Declare the non-breathing dead", ok: false, harm: 25, pit: "scene", why: "Many recover with prompt CPR." },
          { t: "Large-volume fluids for all", ok: false, harm: 10, pit: "deep", why: "Lightning fluids are cautious (brain oedema)." }
        ] },
      { type: "choose", tag: "High voltage", multi: true, q: "Lineman after 11 kV — select all.", sec: "scenarios",
        teach: "High voltage over 500 V: deep burns, muscle necrosis, rhabdomyolysis, compartment syndrome, falls. ECG, CK, urine myoglobin, compartment checks, burn unit.",
        options: [
          { t: "ECG and cardiac monitoring", ok: true, why: "High voltage carries arrhythmia risk.", ref: "Merck" },
          { t: "CK and urine myoglobin", ok: true, why: "These detect rhabdomyolysis.", ref: "electrical-injury chapter" },
          { t: "Repeated compartment checks and burn unit referral", ok: true, why: "Current causes deep muscle injury.", ref: "electrical-injury chapter" },
          { t: "Judge severity by the skin burn", ok: false, harm: 20, pit: "deep", why: "The skin burn hides deep injury." }
        ] },
      { type: "choose", tag: "Fluids", q: "Fluids for a 70 kg lineman with dark urine.", sec: "glance",
        teach: "Not by burn area formulas: titrate to urine. DARK urine (muscle pigment): 1–1.5 mL/kg/h = about 75–100 mL/h until it clears, watching potassium and overload. Clear urine: 0.5–1 mL/kg/h (35–70 mL/h for 70 kg). Alkalinisation may help in myoglobinuria (specialist).",
        options: [
          { t: "Titrate fluids to a urine output of about 75–100 mL/hour until the urine is clear, then 35–70 mL/hour", ok: true, why: "Burn formulas under-resuscitate, and muscle pigment blocks the kidneys.", ref: "Merck; pigment target STANDARD (burn-unit protocols)" },
          { t: "Parkland formula alone", ok: false, harm: 15, pit: "deep", why: "Parkland alone under-resuscitates." },
          { t: "Target urine 750–1,000 mL/hour", ok: false, harm: 20, pit: "deep", why: "That is tenfold the target." },
          { t: "Restrict fluids", ok: false, harm: 20, pit: "deep", why: "Myoglobin causes kidney failure." }
        ] },
      { type: "choose", tag: "Low voltage", q: "Toddler bit a charger cord; pregnant woman shocked by kettle at 28 weeks.", sec: "scenarios",
        teach: "Toddler: wound care; warn about late labial artery bleed; refer. Pregnant: fetal monitoring and obstetric review. Can go home: brief household shock, no symptoms, normal exam, not pregnant, no heart disease.",
        options: [
          { t: "Warn the family about a late lip artery bleed and teach pressure; fetal monitoring and obstetric review for the pregnant woman", ok: true, why: "Both carry delayed risks.", ref: "electrical-injury chapter" },
          { t: "Send both home without advice", ok: false, harm: 20, pit: "deep", why: "Arterial bleed and fetal risk." },
          { t: "Pregnant woman is fine if she feels well", ok: false, harm: 15, pit: "deep", why: "Fetal monitoring is still needed." },
          { t: "Suture the toddler's lip burn immediately", ok: false, harm: 10, pit: "deep", why: "It needs wound care and referral." }
        ] }
    ],
    debrief: `<ul><li><b>Switch off first</b>; lightning → <b>reverse triage</b> (CPR the non-breathing first).</li>
      <li>High voltage: ECG, CK, urine myoglobin, compartments, burn unit — don't judge by the skin.</li>
      <li>Fluids to <b>urine 75–100 mL/h while it is dark, then 0.5–1 mL/kg/h</b>, not Parkland.</li>
      <li>Cord bite: warn of late lip bleed; pregnancy: fetal monitoring.</li></ul>`
  });
})();
