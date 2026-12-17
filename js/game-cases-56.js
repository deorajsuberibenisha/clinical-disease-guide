/* Clinical Quest cases, set 56 (17 Dec 2026, session f75a768b): District MO newborn cases (band 3) —
   preterm/LBW care, apnoea of prematurity, bubble CPAP, ROP screening, PPHN recognition.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Preterm LBW baby ===================== */
  add({
    id: "preterm-deki-33wk", chapter: "preterm-child", chapterTitle: "Preterm & Low-Birth-Weight Newborn",
    title: "1650 grams at 33 weeks", teaser: "Deki is born at 33 weeks, 1650 g, and cries at birth. Warmth, milk and infection control will save her — not machines. Do you keep her here or send her away?", specialty: "Neonatology", hue: 40, level: 3, diff: 3, band: 3,
    badge: "Warm, Fed, Clean", diagnosis: "Moderate preterm, low-birth-weight newborn",
    patient: "Baby girl, 33 weeks, 1650 g, 1 hour old", setting: "District hospital newborn unit, Zhemgang",
    vitals: { Temp: "36.6 °C", HR: "148", RR: "52", Glucose: "55 mg/dL" }, start: 55, target: 145,
    objectives: [
      { t: "Decide where she should be cared for (IMNCI)", stages: [3] },
      { t: "Warmth by KMC and feeds by gestation and weight", stages: [4] },
      { t: "Prevent problems and watch for NEC", stages: [6] }
    ],
    pitfalls: [
      { id: "separate", t: "Separating her from her mother." },
      { id: "dose-error", t: "Feed volume or vitamin K errors." },
      { id: "push-feeds", t: "Feeding through NEC warning signs." }
    ],
    intro: "<p>Deki is born at <b>33 weeks</b>, <b>1650 g</b>, in a district hospital. She cries at birth and is placed skin-to-skin at once with a cap. At 1 hour: <b>36.6 °C</b>, glucose 55 mg/dL.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Antenatal steroids", a: "<b>One dose of dexamethasone before birth.</b>", k: "key", why: "Lowers RDS risk.", sec: "manage" },
        { t: "Membranes, fever", a: "Ruptured 4 hours; no fever.", k: "key", why: "Sepsis risk.", sec: "manage" },
        { t: "Mother's wish to breastfeed", a: "Yes.", k: "ok", why: "Mother's milk for every baby.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Breathing", a: "<b>RR 52, no recession, pink in air.</b>", k: "key", why: "No RDS so far.", sec: "presentation" },
        { t: "Suck", a: "<b>Weak, tires quickly.</b>", k: "key", why: "Determines feeding method.", sec: "manage" },
        { t: "Maturity signs", a: "Soft ears, small breast nodule.", k: "ok", why: "Consistent with dates.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Temperature hourly", tier: 1, tat: 2, a: "<b>36.6 °C.</b>", k: "key", why: "Keep 36.5–37.5 °C.", sec: "glance" },
        { t: "Glucose", tier: 1, tat: 2, a: "55 mg/dL.", k: "ok", why: "Hypoglycaemia risk.", sec: "manage" },
        { t: "Routine chest X-ray", tier: 2, tat: 30, a: "Not needed.", k: "low", why: "She is breathing comfortably.", sec: "manage" }
      ] },
      { type: "choose", tag: "Where?", q: "33 weeks, 1650 g, well.", sec: "glance",
        teach: "Bhutan IMNCI 2024: under 1500 g or under 32 weeks → refer to a NICU. Over 1500 g and 32 weeks → manage at the hospital with paediatric advice; admit any LBW baby under 1800 g.",
        options: [
          { t: "Admit and manage here with paediatric advice (over 1500 g and 32 weeks)", ok: true, why: "Meets IMNCI criteria for local care.", ref: "Bhutan IMNCI 2024" },
          { t: "Transfer to NICU immediately", ok: false, harm: 10, why: "Not required at 1650 g and 33 weeks; transport has risks." },
          { t: "Discharge home today", ok: false, harm: 25, why: "Babies under 1800 g are admitted." },
          { t: "Incubator away from mother for a week", ok: false, harm: 20, pit: "separate", why: "KMC is preferred for stable babies." }
        ] },
      { type: "choose", tag: "Care", q: "1650 g. Warmth and day-1 feeds?", sec: "manage", heal: 15,
        teach: "KMC from birth, 8–24 h a day (WHO strong). Feed method by gestation: 32–34 weeks — tube for 1–3 days, then cup and spoon. Day 1: 60 mL/kg (80 if under 1500 g) → 1650 g ≈ 100 mL/day ≈ 12 mL 3-hourly; increase 20–30 mL/kg/day to 150–180 by day 7. Vitamin K 0.5 mg IM.",
        options: [
          { t: "Continuous KMC; expressed milk by tube ~12 mL 3-hourly (60 mL/kg/day), then cup; vitamin K 0.5 mg IM", ok: true, why: "Warmth, mother's milk and correct volumes.", ref: "Bhutan IMNCI 2024; WHO" },
          { t: "120 mL every 3 hours", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — ~12 mL 3-hourly on day 1." },
          { t: "Formula by bottle", ok: false, harm: 10, why: "Mother's milk; tube then cup at 33 weeks." },
          { t: "Vitamin K 5 mg IM", ok: false, harm: 20, pit: "dose-error", why: "Tenfold — 0.5 mg for a preterm." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do small babies die more often?", sec: "patho",
        teach: "LBW babies are about 15% of births but about 80% of newborn deaths: they lose heat fast, get infections, feed poorly and become hypoglycaemic. Warmth, infection prevention and feeding prevent most deaths.",
        options: [
          { t: "They lose heat, catch infections and can't feed well — all preventable", ok: true, why: "Explains KMC, hygiene and milk.", ref: "Bhutan IMNCI 2024" },
          { t: "Their hearts are always abnormal", ok: false, why: "Heat, infection and feeding problems drive deaths." },
          { t: "Nothing can be done", ok: false, harm: 10, why: "Most deaths are preventable." },
          { t: "Only lungs matter", ok: false, why: "Warmth and feeding matter as much." }
        ] },
      { type: "choose", tag: "Day 4", scene: "<p><b>Day 4</b>: abdominal girth up 3 cm since yesterday; the pre-feed aspirate is 40% of the last feed; she vomited once.</p>", q: "Next feed?", sec: "manage",
        teach: "Before each tube feed: measure girth and aspirate. Girth up more than 2 cm or aspirate over 25% of the last feed → stop feeds and assess for NEC.",
        options: [
          { t: "Stop feeds, assess for NEC (examine, X-ray, sepsis screen), IV fluids, discuss with paediatrician", ok: true, why: "Girth > 2 cm and aspirate > 25% are stop signs.", ref: "Bhutan IMNCI 2024" },
          { t: "Give the feed as scheduled", ok: false, harm: 30, pit: "push-feeds", why: "Feeding through NEC signs is dangerous." },
          { t: "Double the next feed to catch up", ok: false, harm: 30, pit: "push-feeds", why: "Stop feeds when NEC is possible." },
          { t: "Switch to formula", ok: false, harm: 20, why: "Stop feeds; mother's milk protects." }
        ] }
    ],
    debrief: `<ul><li><b>IMNCI:</b> &lt; 1500 g or &lt; 32 weeks → NICU; otherwise manage with paediatric advice; admit &lt; 1800 g.</li>
      <li><b>KMC</b> 8–24 h/day; 36.5–37.5 °C.</li>
      <li><b>Feeds:</b> 60 mL/kg day 1 (80 if &lt; 1500 g), +20–30 mL/kg/day; tube → cup → breast by gestation.</li>
      <li><b>Stop feeds</b> if girth up &gt; 2 cm or aspirate &gt; 25%.</li></ul>`
  });

  /* ===================== 2. Apnoea of prematurity ===================== */
  add({
    id: "apnoea-32wk-caffeine", chapter: "apnoea-child", chapterTitle: "Apnoea of Prematurity",
    title: "The alarm that keeps ringing", teaser: "A 32-week baby, 1.6 kg, has had six spells today where he stops breathing and his heart rate drops. A rub on the back starts him again. Is it just prematurity — and what helps?", specialty: "Neonatology", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Rub, Look for a Cause, Caffeine", diagnosis: "Apnoea of prematurity",
    patient: "Baby boy, 32 weeks, 1.6 kg, day 3", setting: "District hospital newborn unit, Gelephu",
    vitals: { HR: "150 (dips to 80)", RR: "48", SpO2: "95% (dips to 78%)", Temp: "36.9 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Manage a spell and look for a cause", stages: [3] },
      { t: "Load and maintain caffeine by weight", stages: [4] },
      { t: "Escalate to CPAP and plan stopping", stages: [6] }
    ],
    pitfalls: [
      { id: "no-cause", t: "Not looking for a cause." },
      { id: "dose-error", t: "Caffeine dose errors." },
      { id: "high-o2", t: "High unmonitored oxygen." }
    ],
    intro: "<p>A 32-week baby (1.6 kg), day 3, has had <b>six spells today</b>: breathing stops for over 20 seconds, heart rate falls to 80 and SpO₂ to 78%. A back rub starts him again.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "When do spells happen?", a: "<b>After feeds and during sleep.</b>", k: "key", why: "Typical triggers.", sec: "presentation" },
        { t: "Feeding, vomiting, temperature changes", a: "Feeding well; warm.", k: "key", why: "NEC and temperature are causes.", sec: "glance" },
        { t: "Maternal fever, membranes", a: "None.", k: "ok", why: "Sepsis risk.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "General", a: "<b>Pink, active between spells, abdomen soft.</b>", k: "key", why: "Looks well.", sec: "presentation" },
        { t: "Temperature", a: "36.9 °C.", k: "ok", why: "Cold or overheating cause spells.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>70 mg/dL.</b>", k: "key", why: "Low glucose causes apnoea.", sec: "glance" },
        { t: "Blood culture and CRP", tier: 2, tat: 120, a: "<b>CRP normal; culture sent.</b>", k: "key", why: "Sepsis is the key cause.", sec: "manage" },
        { t: "Hb", tier: 1, tat: 10, a: "15 g/dL.", k: "ok", why: "Anaemia.", sec: "glance" }
      ] },
      { type: "choose", tag: "Spell now", q: "During a spell: no breathing, HR 80. Then what?", sec: "manage",
        teach: "Gentle stimulation (rub back or soles), reposition the neck, clear the nose; bag-mask with air if no breathing after stimulation or HR under 60–80. Every first presentation: glucose, temperature, examination, blood culture and CRP — treat sepsis while waiting if unwell.",
        options: [
          { t: "Rub, reposition, clear nose; bag-mask with air if still not breathing; check glucose, temperature, sepsis screen", ok: true, why: "Stops the spell and excludes a cause.", ref: "Bhutan IMNCI 2024; chapter" },
          { t: "Turn oxygen to 100% and leave him", ok: false, harm: 20, pit: "high-o2", why: "Oxygen only if SpO₂ stays low; avoid high oxygen." },
          { t: "It's just prematurity — no tests", ok: false, harm: 20, pit: "no-cause", why: "Look for sepsis, glucose, temperature first." },
          { t: "Shake the baby vigorously", ok: false, harm: 30, why: "Use gentle stimulation only." }
        ] },
      { type: "choose", tag: "Caffeine", q: "Tests normal; still spelling. 1.6 kg.", sec: "manage", heal: 20,
        teach: "Caffeine citrate 20 mg/kg IV over 30 min or orally (1.6 kg → 32 mg = 1.6 mL of 20 mg/mL), then 5 mg/kg once daily from 24 h later (8 mg), up to 10 mg/kg/day if spells continue. Hold if HR over 180.",
        options: [
          { t: "Caffeine citrate 32 mg load (1.6 mL), then 8 mg daily from 24 hours", ok: true, why: "Weight-based load and maintenance.", ref: "WHO; Bhutan IMNCI 2024" },
          { t: "Caffeine citrate 320 mg load", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 20 mg/kg is 32 mg." },
          { t: "Aminophylline 50 mg", ok: false, harm: 20, why: "Caffeine is the drug of choice." },
          { t: "Caffeine 32 mg every 6 hours", ok: false, harm: 25, why: "Maintenance is once daily." }
        ] },
      { type: "choose", tag: "Why?", q: "Why do preterm babies stop breathing?", sec: "patho",
        teach: "The brainstem breathing centre is immature before about 34 weeks: weak response to high CO₂, low oxygen depresses breathing, and the floppy upper airway collapses.",
        options: [
          { t: "An immature brainstem responds poorly to CO₂ and the floppy airway collapses", ok: true, why: "Explains caffeine and CPAP.", ref: "Chapter" },
          { t: "Their lungs are full of fluid", ok: false, why: "Lung fluid isn't the cause; the brainstem is." },
          { t: "Always a sign of meningitis", ok: false, why: "Look for causes, but prematurity is common." },
          { t: "Caused by feeding too slowly", ok: false, why: "Feeding pace isn't the cause; the brainstem is." }
        ] },
      { type: "choose", tag: "Next", q: "Spells continue on caffeine 10 mg/kg/day. And when to stop caffeine?", sec: "manage",
        teach: "Spells continuing on caffeine: CPAP 5–6 cmH₂O; still frequent or severe → NICU. Stop caffeine about 33–34 weeks' corrected age after 5–7 spell-free days; watch 5–7 more days before discharge.",
        options: [
          { t: "Start CPAP 5–6 cmH₂O; refer if still frequent; stop caffeine ~34 weeks after 5–7 spell-free days, watch 5–7 days more", ok: true, why: "Stepwise support and safe stopping.", ref: "Chapter" },
          { t: "Discharge home on caffeine", ok: false, harm: 25, why: "Spells are continuing — not safe yet." },
          { t: "Stop caffeine now", ok: false, harm: 20, why: "Stop at ~34 weeks after spell-free days." },
          { t: "Give caffeine 100 mg/kg/day", ok: false, harm: 30, pit: "dose-error", why: "Maintenance 5–10 mg/kg/day." }
        ] }
    ],
    debrief: `<ul><li><b>Apnoea:</b> &gt; 20 s, or shorter with HR &lt; 100 or SpO₂ &lt; 80–85%.</li>
      <li><b>Rub, reposition, bag-mask with air</b> if needed; look for sepsis, glucose, temperature, NEC, anaemia.</li>
      <li><b>Caffeine citrate 20 mg/kg load, 5–10 mg/kg daily;</b> hold if HR &gt; 180.</li>
      <li><b>CPAP 5–6 cmH₂O</b> if continuing; stop caffeine ~34 weeks after 5–7 spell-free days.</li></ul>`
  });

  /* ===================== 3. Bubble CPAP for bronchiolitis ===================== */
  add({
    id: "cpap-bronchiolitis-3mo", chapter: "cpap-child", chapterTitle: "CPAP Basics (Newborns & Children)",
    title: "Bubbles in a water bottle", teaser: "A 3-month-old with bronchiolitis is breathing at 72 with deep indrawing and SpO₂ 88% on nasal oxygen. Bubble CPAP can save her — if someone checks it every hour.", specialty: "Paediatrics", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Bubbling, Prongs, Watching", diagnosis: "Severe bronchiolitis needing bubble CPAP",
    patient: "Girl, 3 months, 5 kg", setting: "District hospital paediatric ward, Phuentsholing",
    vitals: { RR: "72", HR: "168", SpO2: "88% on 2 L/min", Temp: "37.8 °C" }, start: 40, target: 145,
    objectives: [
      { t: "Recognise when nasal oxygen is not enough", stages: [3] },
      { t: "Set up CPAP correctly", stages: [4] },
      { t: "Troubleshoot, escalate and wean", stages: [6] }
    ],
    pitfalls: [
      { id: "no-monitor", t: "CPAP without close monitoring." },
      { id: "wrong-pressure", t: "Wrong pressure settings." },
      { id: "miss-failure", t: "Missing CPAP failure." }
    ],
    intro: "<p>A 3-month-old with bronchiolitis has <b>RR 72, marked indrawing</b> and <b>SpO₂ 88% on 2 L/min</b> nasal oxygen. She is alert with good perfusion.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Apnoeas", a: "None.", k: "key", why: "Apnoea needs more than CPAP.", sec: "manage" },
        { t: "Feeding", a: "<b>Too breathless to feed.</b>", k: "key", why: "Severity.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Work of breathing", a: "<b>Marked indrawing, nasal flaring.</b>", k: "key", why: "Severe distress.", sec: "glance" },
        { t: "Perfusion, alertness", a: "<b>Good; alert.</b>", k: "key", why: "Not in shock or exhausted.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "SpO₂ on 2 L/min", tier: 1, tat: 2, a: "<b>88%.</b>", k: "key", why: "Below target on maximal prong oxygen.", sec: "glance" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Hyperinflation.", k: "ok", why: "Bronchiolitis.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Decide", q: "Alert, perfused, SpO₂ 88% on 2 L/min, severe indrawing.", sec: "glance",
        teach: "CPAP for infants and young children with severe pneumonia or bronchiolitis needing more than nasal oxygen (IMNCI prong flows up to 2 L/min). Not for apnoea, shock or exhaustion — those need ventilation. Use only with training and close monitoring.",
        options: [
          { t: "Start bubble CPAP with hourly nurse checks", ok: true, why: "Failing nasal oxygen, but alert and perfused.", ref: "Bhutan IMNCI 2024; chapter" },
          { t: "Increase nasal prongs to 6 L/min", ok: false, harm: 15, why: "Prong flow is limited to about 2 L/min in infants." },
          { t: "CPAP on the ward and check in the morning", ok: false, harm: 25, pit: "no-monitor", why: "Unmonitored CPAP raised deaths in Malawi." },
          { t: "Intubate now", ok: false, harm: 10, why: "Alert and perfused — CPAP first." }
        ] },
      { type: "choose", tag: "Set up", q: "Settings?", sec: "presentation", heal: 20,
        teach: "Child: 5–7 cmH₂O (start 6). Pressure = depth of the expiratory tube under water (6 cm = 6 cmH₂O). Flow 5–8 L/min (newborn); blend air and oxygen to SpO₂ above 90% (92–98% often used). Prongs fill the nostrils without blanching; hat; continuous bubbling.",
        options: [
          { t: "Expiratory tube 6 cm under water (6 cmH₂O), flow ~8 L/min, FiO₂ 40% titrated down, check bubbling and prongs", ok: true, why: "Correct pressure and titrated oxygen.", ref: "Chapter" },
          { t: "Tube 60 cm under water", ok: false, harm: 30, pit: "wrong-pressure", why: "A tenfold error — 6 cmH₂O." },
          { t: "100% oxygen with no blender, unmonitored", ok: false, harm: 20, why: "Titrate FiO₂ to target with monitoring." },
          { t: "Prongs pressed tight on the septum", ok: false, harm: 15, why: "Causes nasal injury; fit without pressure." }
        ] },
      { type: "choose", tag: "Why?", q: "How does CPAP help?", sec: "patho",
        teach: "Steady pressure through the breath keeps alveoli open (more lung volume, less work) and splints the upper airway. CPAP does not breathe for the baby.",
        options: [
          { t: "It keeps alveoli open and splints the airway — but does not breathe for her", ok: true, why: "Explains why apnoea needs ventilation.", ref: "Chapter" },
          { t: "It breathes for the baby", ok: false, harm: 10, why: "CPAP does not ventilate the baby." },
          { t: "It clears the virus", ok: false, why: "It supports breathing only." },
          { t: "It only adds oxygen", ok: false, why: "The pressure is the main effect." }
        ] },
      { type: "choose", tag: "Hour 3", q: "SpO₂ 86% now; bubbling stopped; mouth wide open.", sec: "manage",
        teach: "Not improving: check the system first — bubbling, mouth leak (chin strap or pacifier), blocked/wrong prongs, secretions, kinks, water level; then increase pressure by 1 cmH₂O (child up to 8–10). Child failure: SpO₂ below target on FiO₂ ≥ 0.60, worsening work of breathing, drowsiness, shock or apnoea → intubation (PICU).",
        options: [
          { t: "Check the system: close the mouth (pacifier/chin strap), suction, prongs, water level; then raise pressure 1 cmH₂O; escalate if FiO₂ ≥ 0.60 needed", ok: true, why: "Leaks are the commonest failure; escalate when criteria met.", ref: "Chapter" },
          { t: "Turn the pressure to 15 cmH₂O", ok: false, harm: 25, pit: "wrong-pressure", why: "Fix the leak; raise 1 cmH₂O at a time." },
          { t: "Stop CPAP — it isn't working", ok: false, harm: 25, why: "Fix the system first, then reassess." },
          { t: "Ignore — bubbling isn't important", ok: false, harm: 25, pit: "miss-failure", why: "No bubbling means no pressure." }
        ] }
    ],
    debrief: `<ul><li><b>CPAP</b> when nasal oxygen fails in an alert, perfused child — never unmonitored.</li>
      <li><b>Pressure = depth</b> of the expiratory tube: child 5–7 (start 6), newborn 6 (5–8).</li>
      <li><b>No improvement:</b> check bubbling, leak, prongs, secretions, then +1 cmH₂O.</li>
      <li><b>Escalate:</b> child FiO₂ ≥ 0.60, exhaustion, apnoea, shock; newborn FiO₂ &gt; 0.40.</li></ul>`
  });

  /* ===================== 4. ROP screening ===================== */
  add({
    id: "rop-ugyen-oxygen", chapter: "rop-child", chapterTitle: "Retinopathy of Prematurity (ROP)",
    title: "The eye date nobody booked", teaser: "Ugyen was born at 32 weeks, 1650 g, and had oxygen by prongs without a blender for five days. Now she feeds well and her family wants to go home. Her eyes look perfect — that's the trap.", specialty: "Neonatology", hue: 220, level: 3, diff: 3, band: 3,
    badge: "No Discharge Without an Eye Date", diagnosis: "Infant at risk of retinopathy of prematurity",
    patient: "Baby girl, born 32 weeks, 1650 g, day 14", setting: "District hospital newborn unit, Mongar",
    vitals: { Weight: "1780 g", Temp: "36.8 °C", SpO2: "97% in air" }, start: 55, target: 145,
    objectives: [
      { t: "Identify babies who need ROP screening", stages: [3] },
      { t: "Book the exam on time before discharge", stages: [4] },
      { t: "Prevent ROP with controlled oxygen", stages: [6] }
    ],
    pitfalls: [
      { id: "no-date", t: "Discharging without an eye date." },
      { id: "late-exam", t: "Screening too late." },
      { id: "unblended-o2", t: "Unmonitored oxygen." }
    ],
    intro: "<p>Ugyen, born at <b>32 weeks, 1650 g</b>, needed <b>oxygen by prongs for 5 days without a blender</b>. On day 14 she feeds well; the family asks to go home.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Oxygen history", a: "<b>5 days of unblended prong oxygen.</b>", k: "key", why: "Oxygen exposure is a risk.", sec: "presentation" },
        { t: "Sepsis, transfusion", a: "None.", k: "ok", why: "Other risks.", sec: "presentation" },
        { t: "Family's distance from eye services", a: "<b>Two days' travel.</b>", k: "key", why: "Follow-up must be planned.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Eyes", a: "<b>Look normal.</b>", k: "key", why: "ROP causes no visible signs — only found by examination.", sec: "presentation" },
        { t: "Growth", a: "Gaining weight.", k: "ok", why: "Poor growth raises risk.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Dilated retinal exam (ophthalmologist)", tier: 3, tat: 2880, a: "<b>Needs booking.</b>", k: "key", why: "Only way to find ROP.", sec: "glance" }
      ] },
      { type: "choose", tag: "Screen?", q: "32 weeks, 1650 g, oxygen exposure.", sec: "glance",
        teach: "Screen 34 weeks or less, or 2000 g or less at birth (Indian national guidelines); also 34–36 weeks with risk factors (oxygen, sepsis, transfusion). In South Asia bigger, more mature babies develop blinding ROP than in Western countries.",
        options: [
          { t: "Yes — she meets screening criteria (≤ 34 weeks, ≤ 2000 g, oxygen)", ok: true, why: "Eligible on every criterion.", ref: "Indian national guidelines" },
          { t: "No — only babies under 1000 g get ROP", ok: false, harm: 25, why: "Bigger babies get ROP in South Asia." },
          { t: "Only if her eyes look abnormal", ok: false, harm: 25, why: "ROP has no visible signs." },
          { t: "Screen at 1 year", ok: false, harm: 25, pit: "late-exam", why: "One year is too late for treatment." }
        ] },
      { type: "choose", tag: "Timing", q: "When, and what before discharge?", sec: "manage", heal: 15,
        teach: "First examination within 4 weeks of birth (2–3 weeks if under 1200 g or under 28 weeks). If discharged before the exam: written appointment, referral letter and the reason; track attendance. Never discharge an eligible baby without a booked eye date.",
        options: [
          { t: "Book the exam by day 28; written appointment, letter and explanation before discharge; track attendance", ok: true, why: "Type 1 ROP must be treated within 48–72 h.", ref: "Chapter" },
          { t: "Discharge; tell them to come back if her eyes look odd", ok: false, harm: 30, pit: "no-date", why: "ROP can't be seen by parents." },
          { t: "Book at 3 months", ok: false, harm: 25, pit: "late-exam", why: "First exam within 4 weeks of birth." },
          { t: "Keep her in hospital for 3 months", ok: false, harm: 10, why: "Discharge with a booked date." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does oxygen matter?", sec: "patho",
        teach: "Retinal vessels finish growing around term. Phase 1: high oxygen after birth stops vessel growth; the avascular retina becomes hypoxic; phase 2 (~32–34 weeks PMA): VEGF surge → abnormal new vessels.",
        options: [
          { t: "Too much oxygen halts retinal vessel growth; later a VEGF surge grows abnormal vessels", ok: true, why: "Explains blended, targeted oxygen.", ref: "Chapter" },
          { t: "Oxygen burns the eye surface", ok: false, why: "It's about retinal vessel growth." },
          { t: "Light in the nursery", ok: false, why: "Oxygen and prematurity drive it." },
          { t: "Oxygen doesn't matter", ok: false, harm: 10, why: "Swinging/high oxygen is a key risk." }
        ] },
      { type: "choose", tag: "Prevention", q: "Next preterm baby on oxygen in your unit?", sec: "manage",
        teach: "Blender and pulse oximeter for every baby on oxygen; target SpO₂ 90–94% with alarms at 89% and 95%; avoid swings; never leave a preterm baby on unmonitored oxygen.",
        options: [
          { t: "Blended oxygen, SpO₂ 90–94% with alarms at 89% and 95%, wean promptly", ok: true, why: "Controlled oxygen prevents ROP.", ref: "European 2022" },
          { t: "100% oxygen to be safe", ok: false, harm: 25, pit: "unblended-o2", why: "Hyperoxia causes ROP in preterm babies." },
          { t: "Target SpO₂ 100%", ok: false, harm: 20, pit: "unblended-o2", why: "Target SpO₂ is 90–94% in preterms." },
          { t: "Oxygen without an oximeter", ok: false, harm: 25, pit: "unblended-o2", why: "Never unmonitored oxygen." }
        ] }
    ],
    debrief: `<ul><li><b>Screen</b> ≤ 34 weeks or ≤ 2000 g (and 34–36 weeks with risk factors).</li>
      <li><b>First exam within 4 weeks</b> (2–3 weeks if &lt; 1200 g or &lt; 28 weeks).</li>
      <li><b>Never discharge</b> without a booked eye date and an explanation.</li>
      <li><b>Prevent:</b> blended oxygen, SpO₂ 90–94%, alarms 89/95%. Type 1 ROP → treat within 48–72 h.</li></ul>`
  });

  /* ===================== 5. PPHN ===================== */
  add({
    id: "pphn-meconium-dorji", chapter: "pphn-child", chapterTitle: "Persistent Pulmonary Hypertension of the Newborn (PPHN)",
    title: "Blue despite 100% oxygen", teaser: "Dorji was born at 41 weeks through thick meconium. His right hand reads 95% but his foot 84%, and every touch makes it crash. Your instinct to give more oxygen and handle more is wrong.", specialty: "Neonatology", hue: 240, level: 3, diff: 4, band: 3,
    badge: "Calm, Warm, Gentle", diagnosis: "PPHN with meconium aspiration",
    patient: "Baby boy, 41 weeks, 3.4 kg, 6 hours old", setting: "District hospital newborn unit awaiting NICU transfer, Paro",
    vitals: { HR: "164", "SpO₂ right hand": "95%", "SpO₂ foot": "84%", BP: "48/28 (mean 34)" }, start: 35, target: 145,
    objectives: [
      { t: "Recognise PPHN by differential saturations", stages: [3] },
      { t: "Stabilise: oxygen target, minimal handling, BP, glucose, antibiotics", stages: [4] },
      { t: "Know NICU therapies and OI", stages: [6] }
    ],
    pitfalls: [
      { id: "handle", t: "Frequent handling and suction." },
      { id: "hyperoxia", t: "Chasing 100% saturations." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>Dorji, 3.4 kg, born at <b>41 weeks through thick meconium</b>, is breathing fast and blue. <b>Right-hand SpO₂ 95%, foot 84%</b>; saturations fall with every handling.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Birth", a: "<b>Thick meconium; needed brief bag-mask.</b>", k: "key", why: "MAS is a common cause.", sec: "presentation" },
        { t: "Maternal fever", a: "None.", k: "ok", why: "Sepsis cause.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Saturations", a: "<b>Labile; big drops with handling.</b>", k: "key", why: "Typical of PPHN.", sec: "presentation" },
        { t: "Heart", a: "<b>Loud single second sound.</b>", k: "key", why: "High pulmonary pressure.", sec: "presentation" },
        { t: "Abdomen", a: "Not scaphoid.", k: "ok", why: "CDH clue.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Pre- and post-ductal SpO₂", tier: 1, tat: 2, a: "<b>95% vs 84% (difference ≥ 5%).</b>", k: "key", why: "Right-to-left ductal shunt.", sec: "glance" },
        { t: "Glucose, calcium", tier: 1, tat: 10, a: "Glucose 45 mg/dL.", k: "key", why: "Correct low glucose.", sec: "manage" },
        { t: "Echo (NICU)", tier: 3, tat: 240, a: "Arranging.", k: "ok", why: "Confirms; excludes cyanotic heart disease.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Meconium, labile hypoxaemia, right hand 95% vs foot 84%.", sec: "glance",
        teach: "PPHN: severe or labile hypoxaemia; pre-ductal (right hand) SpO₂ ≥ 5% higher than post-ductal (foot). Lung vessels stay tight; blood bypasses the lungs through the duct and foramen ovale. Echo confirms and excludes cyanotic heart disease.",
        options: [
          { t: "Persistent pulmonary hypertension with meconium aspiration — refer to NICU", ok: true, why: "Differential saturations and labile hypoxaemia.", ref: "Chapter" },
          { t: "Transient tachypnoea — observe", ok: false, harm: 25, why: "Differential cyanosis is not TTN." },
          { t: "Normal transitional circulation", ok: false, harm: 25, why: "Not at 6 hours with this gap." },
          { t: "Pulse oximeter error", ok: false, harm: 15, why: "Reproducible differential saturations." }
        ] },
      { type: "choose", tag: "Stabilise", q: "While waiting for the NICU team?", sec: "manage", heal: 15,
        teach: "Minimal handling, quiet, dark, avoid unnecessary suction; normal temperature, glucose and calcium; oxygen to pre-ductal SpO₂ about 90–97% (avoid hypoxia and hyperoxia); BP normal to high-normal (fluid 10 mL/kg if under-filled — 34 mL — then adrenaline); antibiotics for possible sepsis (ampicillin + gentamicin); transfer with an escort.",
        options: [
          { t: "Minimal handling, warmth, correct glucose, pre-ductal SpO₂ 90–97%, 10 mL/kg saline if under-filled, ampicillin + gentamicin, transfer", ok: true, why: "Stress, cold and hypoxia tighten lung vessels.", ref: "Chapter" },
          { t: "Frequent suction and repeated examinations", ok: false, harm: 25, pit: "handle", why: "Handling triggers crashes." },
          { t: "Push SpO₂ to 100% with maximum oxygen", ok: false, harm: 15, pit: "hyperoxia", why: "Hyperoxia makes vessels less responsive." },
          { t: "Fluid bolus 340 mL", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 10 mL/kg is 34 mL." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does handling make him crash?", sec: "patho",
        teach: "Lung vascular resistance stays high after birth; hypoxia, acidosis, cold, pain and stress tighten the lung vessels further, worsening the right-to-left shunt.",
        options: [
          { t: "Stress and hypoxia tighten lung vessels and increase the shunt", ok: true, why: "Explains minimal handling.", ref: "Chapter" },
          { t: "Handling blocks the airway", ok: false, why: "Vessel constriction is the cause." },
          { t: "He is allergic to touch", ok: false, why: "Vasoreactive lung vessels." },
          { t: "Coincidence", ok: false, why: "Stress reliably worsens PPHN." }
        ] },
      { type: "choose", tag: "NICU", scene: "<p><b>At the NICU</b>: FiO₂ 100%, mean airway pressure 14 cmH₂O, post-ductal PaO₂ 45 mmHg.</p>", q: "OI, and therapy in Bhutan?", sec: "manage",
        teach: "OI = FiO₂ (%) × MAP ÷ PaO₂ = 100 × 14 ÷ 45 ≈ 31 (severe, > 25). iNO 20 ppm where available (not in Bhutan); sildenafil (special procurement) oral 0.5–1 mg/kg 6–8-hourly via NG, up to 2 mg/kg 6-hourly — reduced deaths in resource-limited trials. Watch BP.",
        options: [
          { t: "OI ≈ 31 (severe); sildenafil 0.5–1 mg/kg NG 6–8-hourly via special procurement, watching BP", ok: true, why: "iNO is unavailable in Bhutan; sildenafil helps.", ref: "Cochrane; chapter" },
          { t: "OI 3.1 — mild, no change", ok: false, harm: 25, why: "Arithmetic error — 100 × 14 ÷ 45 ≈ 31." },
          { t: "Sildenafil 10 mg/kg 6-hourly", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — up to 2 mg/kg." },
          { t: "Hyperventilate to PaCO₂ 25", ok: false, harm: 20, why: "Target PaCO₂ 40–50; no hyperventilation." }
        ] }
    ],
    debrief: `<ul><li><b>PPHN:</b> labile hypoxaemia; right hand ≥ 5% above foot; echo excludes cyanotic heart disease.</li>
      <li><b>Calm, warm, gentle:</b> minimal handling; correct glucose/calcium; pre-ductal SpO₂ 90–97%.</li>
      <li><b>Support BP</b> (10 mL/kg if under-filled, then adrenaline); antibiotics; treat MAS.</li>
      <li><b>OI = FiO₂ × MAP ÷ PaO₂</b>; &gt; 25 severe. Sildenafil (special procurement) where iNO is unavailable.</li></ul>`
  });
})();
