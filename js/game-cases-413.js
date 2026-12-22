/* Clinical Quest cases, set 413 (22 Dec 2026, session fac334e4): HEAD OF DEPARTMENT band 7 — paediatric acute care
   2 (batch 3, set 3). A paediatric DKA pathway that boluses insulin and floods non-shocked children, a newborn unit
   that separates small babies into incubators, an anaemia programme that ignores milk and altitude, a children's ED
   that waits for hypotension and copies the EM booklet's adrenaline misprint, and an AKI ward that misses valves
   and gives ibuprofen. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js);
   the booklet's adrenaline error and the STG's 20 mL/kg DKA bolus are flagged. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Paediatric DKA ===================== */
  add({
    id: "hod-child-dka-10ml-no-bolus-1h-mannitol-first", chapter: "dka-child", chapterTitle: "Diabetic Ketoacidosis (DKA) — Children and Adolescents",
    title: "Treated as gastroenteritis", teaser: "A 9-year-old treated for three days as 'gastroenteritis' arrived in DKA, got two 20 mL/kg boluses though not shocked, an insulin bolus in the first hour, and later complained of headache. Staff waited for a CT and she herniated. Your audit also finds insulin drips stopped when glucose fell and routine bicarbonate.", specialty: "Paediatrics / Endocrinology / Leadership", hue: 55, level: 3, diff: 5, band: 7,
    badge: "Headache in DKA Is the Brain", diagnosis: "Paediatric DKA pathway failures",
    patient: "A paediatric DKA pathway", setting: "JDWNRH and regional referral hospitals",
    vitals: { "Missed as gastroenteritis": "common", "20 mL/kg boluses unshocked": "routine", "Insulin bolus": "yes", "Cerebral oedema death": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Most DKA deaths in children are from cerebral oedema, low potassium and delay." },
    objectives: [
      { t: "Diagnose early", stages: [3] },
      { t: "Fluids and insulin", stages: [4, 5] },
      { t: "Cerebral oedema", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "fluid", t: "Over-bolusing, insulin bolus or early insulin." },
      { id: "brain", t: "Missing cerebral oedema or waiting for CT." }
    ],
    intro: "<p><b>A death from cerebral oedema</b> after big boluses, an insulin bolus and a wait for CT.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The missed diagnosis", a: "<b>Vomiting, deep fast breathing, weight loss; treated as gastroenteritis for 3 days; no glucose check.</b>", k: "key", min: 1, why: "Check glucose in every sick vomiting child breathing fast with a clear chest.", sec: "pearls" },
        { t: "The deterioration", a: "<b>Headache at 6 hours, slowing pulse; CT requested; mannitol after the scan.</b>", k: "key", min: 1, why: "Headache in DKA is cerebral oedema; mannitol before any scan.", sec: "pearls" }
      ] },
      { type: "exam", q: "Check the ward protocol.", hint: "Each step takes about 1 minute.", items: [
        { t: "Current orders", a: "<b>20 mL/kg boluses for all; insulin bolus 0.1 unit/kg; hourly neuro checks not done.</b>", k: "key", min: 1, why: "Measured correction and hourly neuro checks save lives.", sec: "glance" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Severity at diagnosis", tier: 1, tat: 60, a: "<b>Most new type 1 diabetes diagnosed in DKA.</b>", k: "key", why: "Earlier recognition prevents severe DKA.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Diagnostic rule?", sec: "glance",
        teach: "Glucose over 200 mg/dL + pH under 7.3 or bicarbonate under 18 + ketones (blood ≥3 or urine 2+). Fast breathing with a clear chest is DKA, acidosis or poisoning until proven otherwise. Blood ketone meters scarce: urine ketones with venous gas or bicarbonate.",
        options: [
          { t: "Finger-prick glucose and urine dip in every sick vomiting child breathing fast with a clear chest", ok: true, why: "The diagnosis needs only these two tests.", ref: "ISPAD 2022; dka-child chapter" },
          { t: "Treat vomiting as gastroenteritis for 3 days first", ok: false, harm: 20, pit: "brain", why: "Delay leads to late, severe DKA." },
          { t: "Fast breathing means pneumonia", ok: false, harm: 15, pit: "brain", why: "Clear chest points to acidosis." },
          { t: "Only test children with known diabetes", ok: false, harm: 20, pit: "brain", why: "Most are diagnosed in DKA." }
        ] },
      { type: "choose", tag: "Fluids", q: "20 kg child in DKA, not shocked. First fluid?", sec: "glance",
        teach: "Shock: 0.9% saline 20 mL/kg, reassess. No shock: 10 mL/kg (to 20) over 20–60 min — 20 kg = 200 mL. Deficit 5–10% replaced over 24–48 h with maintenance. STG 5.4 starts 20 mL/kg — right if shocked; flag that non-shocked children get 10 mL/kg.",
        options: [
          { t: "200 mL (10 mL/kg) over 20–60 minutes, then deficit over 24–48 hours — noting the STG's 20 mL/kg suits only shocked children", ok: true, why: "Measured correction reduces cerebral oedema risk.", ref: "ISPAD 2022; ICMR 2022" },
          { t: "Two 20 mL/kg boluses routinely", ok: false, harm: 20, pit: "fluid", why: "Fluid overload without shock." },
          { t: "2,000 mL bolus", ok: false, harm: 25, pit: "fluid", why: "Tenfold the 200 mL bolus." },
          { t: "No fluids until insulin is running", ok: false, harm: 15, pit: "fluid", why: "Fluids come first, before insulin." }
        ] },
      { type: "choose", tag: "Insulin", q: "Insulin rules?", sec: "glance",
        teach: "Soluble insulin 0.05–0.1 unit/kg/h (20 kg = 1–2 units/h), started at least 1 hour after fluids, no bolus, only once K⁺ above 3.3. Glucose under 70: 10% dextrose 2 mL/kg; don't stop insulin. Bicarbonate only in extremis. Dilute U-40 for small doses.",
        options: [
          { t: "1–2 units/hour (0.05–0.1 unit/kg/h), no bolus, at least 1 hour after fluids, once K⁺ is above 3.3", ok: true, why: "Early or bolus insulin raises cerebral oedema risk.", ref: "ISPAD 2022" },
          { t: "Insulin bolus 0.1 unit/kg at once", ok: false, harm: 20, pit: "fluid", why: "An insulin bolus raises cerebral oedema risk." },
          { t: "10–20 units/hour", ok: false, harm: 25, pit: "fluid", why: "Tenfold the 1–2 units/hour dose." },
          { t: "Stop insulin when glucose falls", ok: false, harm: 20, pit: "fluid", why: "Persistent ketoacidosis — add dextrose instead." }
        ] },
      { type: "choose", tag: "Brain", multi: true, q: "Cerebral oedema — select all.", sec: "glance",
        teach: "Headache, slowing pulse, rising BP, falling GCS, incontinence: mannitol 0.5–1 g/kg (20 kg = 10–20 g) or 3% saline 2.5–5 mL/kg at once, before any scan. Falling corrected sodium: review fluids; increase neuro checks.",
        options: [
          { t: "Hourly neuro checks; headache or slowing pulse is cerebral oedema until proven otherwise", ok: true, why: "Early recognition saves the brain.", ref: "dka-child chapter" },
          { t: "Mannitol 10–20 g (0.5–1 g/kg) or 3% saline 50–100 mL at once, before any scan", ok: true, why: "Waiting for CT allows herniation.", ref: "ISPAD 2022" },
          { t: "Watch a falling corrected sodium and review fluids", ok: true, why: "It signals cerebral oedema risk.", ref: "dka-child chapter" },
          { t: "CT first, then mannitol", ok: false, harm: 25, pit: "brain", why: "Waiting for CT led to herniation." }
        ] },
      { type: "choose", tag: "Bicarbonate", q: "pH 7.05 at 4 hours; child stable.", sec: "pearls",
        teach: "Routine bicarbonate: cerebral oedema, hypokalaemia — only in extremis. Acidosis not improving after 6–8 h: check insulin preparation, line, dose, sepsis, hyperchloraemia.",
        options: [
          { t: "No bicarbonate; check insulin, line and dose if acidosis isn't improving by 6–8 hours", ok: true, why: "Bicarbonate worsens cerebral oedema and hypokalaemia.", ref: "ISPAD 2022" },
          { t: "Bicarbonate infusion", ok: false, harm: 20, pit: "brain", why: "Cerebral oedema and hypokalaemia." },
          { t: "Double the fluid rate", ok: false, harm: 15, pit: "fluid", why: "Overload and oedema risk." },
          { t: "Insulin bolus", ok: false, harm: 20, pit: "fluid", why: "Raises cerebral oedema risk." }
        ] }
    ],
    debrief: `<ul><li>Glucose + urine dip in <b>every sick vomiting child breathing fast with a clear chest</b>.</li>
      <li>Not shocked: <b>10 mL/kg</b> (20 kg = 200 mL), deficit over 24–48 h (STG 20 mL/kg only if shocked — flagged).</li>
      <li>Insulin <b>0.05–0.1 unit/kg/h, no bolus, ≥1 h after fluids</b>, K⁺ >3.3; don't stop when glucose falls.</li>
      <li>Headache = cerebral oedema: <b>mannitol 0.5–1 g/kg before any scan</b>; no routine bicarbonate.</li></ul>`
  });

  /* ===================== 2. Preterm ===================== */
  add({
    id: "hod-preterm-kmc-colostrum-feed-by-skill-refer-1500", chapter: "preterm-child", chapterTitle: "Preterm & Low-Birth-Weight Newborn",
    title: "Separated into incubators", teaser: "Your newborn unit puts every small baby in an incubator away from the mother, gives formula before colostrum, feeds by weight not by sucking skill, runs oxygen without oximeters, and discharged a 1,600 g baby who wasn't feeding well — readmitted cold and septic. A 1,200 g baby born at a district hospital was sent by ambulance without the mother.", specialty: "Neonatology / Leadership", hue: 330, level: 3, diff: 5, band: 7,
    badge: "Kangaroo From Birth", diagnosis: "Preterm and low-birth-weight care failures",
    patient: "A newborn unit", setting: "Regional referral hospital",
    vitals: { "KMC": "rare", "Formula before colostrum": "routine", "Oxygen unmonitored": "yes", "Early discharge readmission": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Low-birth-weight babies account for about 80% of newborn deaths." },
    objectives: [
      { t: "Where and warmth", stages: [3, 4] },
      { t: "Feeding and fluids", stages: [5] },
      { t: "Breathing and discharge", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "kmc", t: "Separating babies or wrong referral." },
      { id: "feed", t: "Feeding or oxygen errors, early discharge." }
    ],
    intro: "<p><b>A newborn unit</b> separating small babies, giving formula and discharging too early.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The readmitted baby", a: "<b>1,600 g, poor sucking, discharged on day 3; returned hypothermic and septic.</b>", k: "key", min: 1, why: "Discharge needs over 1,800 g, good breastfeeding and follow-up.", sec: "glance" },
        { t: "The 1,200 g transfer", a: "<b>Sent alone in an incubator; mother stayed behind; cold on arrival.</b>", k: "key", min: 1, why: "Transfer in KMC with the mother.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Walk the unit.", hint: "Each step takes about 1 minute.", items: [
        { t: "Practice", a: "<b>Incubators for all; formula on day 1; oxygen without SpO₂ monitoring.</b>", k: "key", min: 1, why: "KMC, colostrum and monitored oxygen save lives.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Burden", tier: 1, tat: 60, a: "<b>LBW about 15% of births but 80% of newborn deaths.</b>", k: "key", why: "Warmth, infection prevention and feeding prevent most deaths.", sec: "glance" }
      ] },
      { type: "choose", tag: "Where", q: "Which babies go to a NICU?", sec: "glance",
        teach: "Under 1,500 g or under 32 weeks: refer to a NICU (ideally mother before birth). Over 1,500 g and 32 weeks: manage at hospital with paediatric advice. Admit any LBW under 1,800 g, unable to feed, or sick. Under 1,500 g at a BHU/DH: KMC, cap, blanket, glucose, antibiotics if sick, call NICU, transfer in KMC with mother.",
        options: [
          { t: "Under 1,500 g or 32 weeks to a NICU — ideally the mother before birth — transferred in KMC with the mother", ok: true, why: "KMC keeps the baby warm during transfer.", ref: "Bhutan IMNCI 2024 §7" },
          { t: "Send the baby alone in an incubator", ok: false, harm: 20, pit: "kmc", why: "Sent alone, the baby arrived cold." },
          { t: "Keep every small baby locally", ok: false, harm: 15, pit: "kmc", why: "Very small babies need NICU care." },
          { t: "Refer only after a week", ok: false, harm: 15, pit: "kmc", why: "Early referral of tiny babies is safer." }
        ] },
      { type: "choose", tag: "KMC", q: "Warmth standard?", sec: "glance",
        teach: "Keep 36.5–37.5 °C. KMC from birth, 8–24 h a day (WHO strong); at least 90 minutes skin-to-skin then 24-hour KMC (EM booklet). Separating a stable baby for an incubator loses KMC's mortality benefit.",
        options: [
          { t: "Kangaroo mother care from birth, 8–24 hours a day, keeping 36.5–37.5 °C", ok: true, why: "KMC cuts mortality in small babies.", ref: "WHO 2022; IMNCI 2024" },
          { t: "Incubators for every small baby", ok: false, harm: 15, pit: "kmc", why: "Loses the mortality benefit of KMC." },
          { t: "Bath on day 1", ok: false, harm: 10, pit: "kmc", why: "Bathing a small baby causes hypothermia." },
          { t: "KMC only after discharge", ok: false, harm: 15, pit: "kmc", why: "KMC should start from birth." }
        ] },
      { type: "choose", tag: "Feed", multi: true, q: "Feeding and fluids — select all.", sec: "glance",
        teach: "Mother's milk from day 1 (express colostrum within hours). Under 32 weeks: tube; 32–34: cup and spoon; over 34: breast — by gestation and observed sucking. Advance by up to 30 mL/kg/day; check girth and aspirates. Day 1 fluids 60 mL/kg (80 if under 1,500 g) rising to 150–180 by day 7 — a 1,200 g baby gets about 96 mL on day 1.",
        options: [
          { t: "Express colostrum within hours; no formula or prelacteal feeds", ok: true, why: "Prevents infection and NEC.", ref: "preterm-child chapter" },
          { t: "Choose tube, cup or breast by gestation and observed sucking", ok: true, why: "Feeding by weight causes aspiration or slow progress.", ref: "IMNCI 2024" },
          { t: "Day 1 fluids 80 mL/kg for a 1,200 g baby (about 96 mL), advancing feeds by up to 30 mL/kg/day with girth checks", ok: true, why: "Matches needs and catches NEC early.", ref: "IMNCI 2024; WHO" },
          { t: "Formula on day 1 while milk comes in", ok: false, harm: 15, pit: "feed", why: "Early formula raises infection and NEC risk." }
        ] },
      { type: "choose", tag: "Breathing", q: "Breathing support and supplements?", sec: "glance",
        teach: "CPAP for RDS; caffeine for apnoea and under 34 weeks; no CPAP: prongs, KMC, caffeine, glucose, early referral. Unmonitored oxygen: retinopathy — SpO₂ 90–94%. Vitamin K 0.5 mg IM at birth; vitamin D 400 IU from 2 weeks; iron 2 mg/kg/day from 4 weeks to 1 year. Vaccinate by chronological age.",
        options: [
          { t: "CPAP for RDS, caffeine under 34 weeks, oxygen titrated to SpO₂ 90–94%, vitamin K 0.5 mg IM at birth", ok: true, why: "Prevents apnoea, retinopathy and bleeding.", ref: "preterm-child chapter" },
          { t: "Oxygen without monitoring", ok: false, harm: 15, pit: "feed", why: "Retinopathy of prematurity." },
          { t: "Vitamin K 5 mg IM", ok: false, harm: 20, pit: "feed", why: "Tenfold the 0.5 mg preterm dose." },
          { t: "Delay vaccines until 2.5 kg", ok: false, harm: 10, why: "Vaccinate by chronological age." }
        ] },
      { type: "choose", tag: "Discharge", q: "Discharge criteria?", sec: "glance",
        teach: "Discharge stable babies over 1,800 g who breastfeed well with close follow-up; weekly weights and home visits; show danger signs. Not gaining after 2 weeks: check volume, warmth, infection, anaemia; increase to 180–200 mL/kg/day.",
        options: [
          { t: "Stable, over 1,800 g, breastfeeding well — with weekly weights, home visits and danger-sign teaching", ok: true, why: "Early discharge causes readmission and death.", ref: "IMNCI 2024" },
          { t: "Discharge at 1,600 g if family wants", ok: false, harm: 20, pit: "feed", why: "This baby returned septic." },
          { t: "Discharge on day 3 regardless", ok: false, harm: 20, pit: "feed", why: "Discharge by criteria, not by days." },
          { t: "No follow-up needed", ok: false, harm: 15, pit: "feed", why: "Weekly weights catch problems." }
        ] }
    ],
    debrief: `<ul><li><1,500 g or <32 weeks → NICU (mother before birth); <b>transfer in KMC with the mother</b>.</li>
      <li><b>KMC from birth</b>, 8–24 h/day; 36.5–37.5 °C.</li>
      <li>Colostrum within hours; tube/cup/breast by gestation and sucking; day 1 fluids 60 (80 if <1,500 g) mL/kg.</li>
      <li>CPAP, caffeine, SpO₂ 90–94%, vitamin K 0.5 mg; discharge >1,800 g breastfeeding well.</li></ul>`
  });

  /* ===================== 3. Child anaemia ===================== */
  add({
    id: "hod-child-anaemia-milk-iron-3mgkg-altitude-thal", chapter: "anaemia-child", chapterTitle: "Anaemia — Children & Adolescents",
    title: "Two litres of cow's milk", teaser: "Your child anaemia programme: a 2-year-old drinking 2 litres of milk a day was given tonic syrup; Thimphu children are judged by sea-level cut-offs; iron is stopped when Hb normalises; a child with jaundice and a big spleen got months of iron for 'anaemia'; and a severely malnourished child was given iron on admission.", specialty: "Paediatrics / Nutrition / Leadership", hue: 0, level: 3, diff: 5, band: 7,
    badge: "How Much Milk Does He Drink?", diagnosis: "Child anaemia programme failures",
    patient: "A child anaemia programme", setting: "District hospital and MCH clinics",
    vitals: { "Milk history taken": "rarely", "Altitude adjustment": "none", "Iron stopped at normal Hb": "routine", "Thalassaemia missed": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "Iron deficiency in early childhood slows learning, sometimes permanently." },
    objectives: [
      { t: "Define and find causes", stages: [3, 4] },
      { t: "Treat and transfuse", stages: [5, 6] },
      { t: "Spot something else", stages: [7] }
    ],
    pitfalls: [
      { id: "cause", t: "Missing milk, worms or altitude." },
      { id: "treat", t: "Wrong iron dose, duration or use." }
    ],
    intro: "<p><b>A child anaemia programme</b> missing milk histories, altitude and thalassaemia.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The milk-drinking toddler", a: "<b>Hb 72 g/L; 2 litres of cow's milk daily; few solids; given tonic syrup.</b>", k: "key", min: 1, why: "Excess cow's milk causes iron deficiency.", sec: "pearls" },
        { t: "The child with jaundice", a: "<b>Pallor, jaundice, big spleen; iron for 6 months; no improvement.</b>", k: "key", min: 1, why: "Pallor with jaundice is haemolysis; think thalassaemia.", sec: "pearls" }
      ] },
      { type: "exam", q: "Clinic check.", hint: "Each step takes about 1 minute.", items: [
        { t: "Thresholds used", a: "<b>Sea-level cut-offs in Thimphu, Paro and Bumthang.</b>", k: "key", min: 1, why: "Ignoring altitude misses anaemia in highland children.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Prevalence", tier: 1, tat: 60, a: "<b>Anaemia in 42% of children and 29% of adolescent girls (2015).</b>", k: "key", why: "A major public-health problem.", sec: "glance" }
      ] },
      { type: "choose", tag: "Define", q: "Diagnostic thresholds?", sec: "glance",
        teach: "WHO 2024: 6–23 months under 105 g/L; 2–4 years under 110; 5–11 under 115; 12–14 under 120 — plus altitude adjustment.",
        options: [
          { t: "Age-specific WHO 2024 cut-offs with the altitude adjustment", ok: true, why: "Highland children are otherwise under-diagnosed.", ref: "WHO 2024" },
          { t: "Sea-level cut-offs everywhere", ok: false, harm: 15, pit: "cause", why: "Sea-level cut-offs miss highland anaemia." },
          { t: "One cut-off of 100 g/L for all ages", ok: false, harm: 10, pit: "cause", why: "Anaemia thresholds vary by age." },
          { t: "Diagnose by pallor alone", ok: false, harm: 10, pit: "cause", why: "Pallor is unreliable; measure Hb." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Common causes to ask about — select all.", sec: "glance",
        teach: "Low-iron diet, early or excess cow's milk, hookworm, chronic infection, malaria (travel), SAM. Ask how much milk the toddler drinks. Tea and milk away from iron-rich meals (STG).",
        options: [
          { t: "How much cow's milk the toddler drinks", ok: true, why: "Excess milk displaces iron-rich food.", ref: "anaemia-child chapter" },
          { t: "Worms, malaria travel and chronic infection", ok: true, why: "These are common, treatable causes.", ref: "anaemia-child chapter" },
          { t: "Complementary feeding with iron-rich foods from 6 months", ok: true, why: "Low-iron diet is a key cause.", ref: "anaemia-child chapter" },
          { t: "Prescribe a tonic without history", ok: false, harm: 10, pit: "cause", why: "A tonic without history misses the cause." }
        ] },
      { type: "choose", tag: "Iron", q: "A 12 kg child with iron-deficiency anaemia.", sec: "glance",
        teach: "Elemental iron 3 mg/kg/day (up to 6 in severe) — 12 kg = 36 mg/day — for 3 months after Hb normalises; albendazole from 12 months. No rise after a month: adherence, worms, thalassaemia trait.",
        options: [
          { t: "Elemental iron 36 mg a day (3 mg/kg) until 3 months after Hb normalises, with albendazole and milk reduction", ok: true, why: "Stopping at normal Hb causes relapse.", ref: "anaemia-child chapter" },
          { t: "Stop iron when Hb is normal", ok: false, harm: 15, pit: "treat", why: "Stopping at normal Hb causes relapse." },
          { t: "360 mg elemental iron daily", ok: false, harm: 25, pit: "treat", why: "That is tenfold the 36 mg iron dose." },
          { t: "Tonic syrup", ok: false, harm: 10, pit: "treat", why: "Not a treatment for iron deficiency." }
        ] },
      { type: "choose", tag: "Transfuse", q: "When to transfuse?", sec: "glance",
        teach: "Hb under 40 g/L, or under 60 g/L with breathing difficulty, heart failure, shock or severe malaria (WHO). Heart disease: slowly with diuretic. Iron in acute SAM: follow SAM protocol.",
        options: [
          { t: "Hb under 40 g/L, or under 60 with breathing difficulty, heart failure, shock or severe malaria", ok: true, why: "Transfusion is for life-threatening anaemia.", ref: "WHO" },
          { t: "Every child under 80 g/L", ok: false, harm: 15, pit: "treat", why: "Unneeded risk; iron works." },
          { t: "Iron on admission for SAM", ok: false, harm: 15, pit: "treat", why: "Harmful in the acute phase." },
          { t: "Transfuse fast in heart disease", ok: false, harm: 15, pit: "treat", why: "Transfuse slowly with diuretic." }
        ] },
      { type: "choose", tag: "Something else", q: "Pallor with jaundice and a big spleen.", sec: "pearls",
        teach: "Jaundice or big spleen: haemolysis, thalassaemia; low white cells or platelets: marrow; no response to iron. Repeated iron for thalassaemia trait: overload, no benefit — electrophoresis. Neonatal jaundice history: G6PD.",
        options: [
          { t: "Think haemolysis or thalassaemia: blood film, electrophoresis and G6PD — not more iron", ok: true, why: "Iron overload with no benefit otherwise.", ref: "anaemia-child chapter" },
          { t: "Continue iron for another 6 months", ok: false, harm: 15, pit: "treat", why: "Iron overload, no benefit." },
          { t: "Double the iron", ok: false, harm: 20, pit: "treat", why: "Doubling iron worsens overload." },
          { t: "Treat as hepatitis only", ok: false, harm: 10, pit: "cause", why: "Haemolysis is the likely cause." }
        ] }
    ],
    debrief: `<ul><li>WHO 2024 age cut-offs <b>with altitude adjustment</b>.</li>
      <li>Ask <b>how much milk</b>; worms, malaria, diet.</li>
      <li>Iron <b>3 mg/kg/day</b> (12 kg = 36 mg) until 3 months after normal Hb; albendazole; no iron in acute SAM.</li>
      <li>Transfuse <40 g/L (or <60 with distress); jaundice/big spleen → electrophoresis, G6PD.</li></ul>`
  });

  /* ===================== 4. Child shock ===================== */
  add({
    id: "hod-child-shock-crt-bolus-reassess-adrenaline-misprint", chapter: "shock-child", chapterTitle: "Shock — Children",
    title: "The booklet's adrenaline dose", teaser: "Your children's ED review: a febrile child with cold hands and CRT 5 s was 'not shocked' because BP was normal; a malnourished child got fast boluses and developed pulmonary oedema; dextrose saline was used for boluses; and a nurse following the EM booklet's '0.1 mg/kg of 1:10,000' drew up a tenfold adrenaline dose for anaphylaxis.", specialty: "Paediatrics / Emergency / Leadership", hue: 15, level: 3, diff: 5, band: 7,
    badge: "Hands, Refill and Pulse", diagnosis: "Paediatric shock recognition and treatment failures",
    patient: "A children's ED", setting: "Regional referral hospital",
    vitals: { "Normal BP = not shocked": "1", "Fast boluses in SAM": "1 oedema", "Dextrose boluses": "yes", "Adrenaline misprint": "1 near-miss" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "In children, low blood pressure means arrest is near." },
    objectives: [
      { t: "Recognise", stages: [3] },
      { t: "Bolus safely", stages: [4, 5] },
      { t: "Escalate and dose", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "late", t: "Waiting for hypotension or missing glucose." },
      { id: "fluid", t: "Wrong fluid, speed or adrenaline dose." }
    ],
    intro: "<p><b>A children's ED</b> waiting for hypotension and copying a tenfold adrenaline misprint.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The 'not shocked' child", a: "<b>Febrile, cold hands, CRT 5 s, HR 190, BP normal; observed; arrested.</b>", k: "key", min: 1, why: "BP is not needed to diagnose shock in children.", sec: "glance" },
        { t: "The adrenaline near-miss", a: "<b>15 kg child; booklet '0.1 mg/kg of 1:10,000' → 1.5 mg drawn up.</b>", k: "key", min: 1, why: "The booklet table is a tenfold error; use 0.01 mg/kg of 1 mg/mL.", sec: "glance" }
      ] },
      { type: "exam", q: "Resus room.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fluids stocked", a: "<b>Dextrose saline hung for boluses; no IO needles.</b>", k: "key", min: 1, why: "Isotonic crystalloid for boluses; IO if no access in 90 s.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Glucose checks in shocked children", tier: 1, tat: 60, a: "<b>Checked in 25%.</b>", k: "key", why: "Glucose in every child.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "How is shock recognised in a child?", sec: "glance",
        teach: "Cold clammy skin + CRT over 3 s + fast weak pulse (over 180 infants/toddlers, over 160 above 2). BP not needed. Glucose in every child.",
        options: [
          { t: "Cold hands, CRT over 3 seconds and a fast weak pulse — no BP needed — and check glucose", ok: true, why: "Hypotension is a late, pre-arrest sign.", ref: "Hospital IMNCI 2024" },
          { t: "Normal BP excludes shock", ok: false, harm: 25, pit: "late", why: "Relying on BP, the child arrested." },
          { t: "Only lethargy counts", ok: false, harm: 15, pit: "late", why: "Hands, refill and pulse come first." },
          { t: "Skip glucose", ok: false, harm: 15, pit: "late", why: "Hypoglycaemia causes seizures and brain injury." }
        ] },
      { type: "choose", tag: "Bolus", q: "15 kg febrile child, compensated shock, no PICU.", sec: "scenarios",
        teach: "Bolus 10–20 mL/kg RL or saline (15 kg = 150–300 mL): over 5–10 min if hypotensive, 5–20 if compensated, over 60 min if febrile, malnourished or very anaemic. Febrile, impaired perfusion, normal BP, no PICU: bolus over 60 min, reassess often (FEAST). Up to 40 mL/kg without PICU. Stop if liver enlarges or crackles.",
        options: [
          { t: "150–300 mL (10–20 mL/kg) Ringer's lactate over 60 minutes, reassessing often, up to 40 mL/kg without PICU", ok: true, why: "FEAST showed fast boluses harm febrile children without PICU.", ref: "IMNCI 2024; FEAST" },
          { t: "60 mL/kg fast without reassessing", ok: false, harm: 20, pit: "fluid", why: "Fluid overload and death." },
          { t: "1,500–3,000 mL bolus", ok: false, harm: 25, pit: "fluid", why: "That is tenfold the 150–300 mL bolus." },
          { t: "Dextrose saline boluses", ok: false, harm: 15, pit: "fluid", why: "Hyperglycaemia and hyponatraemia." }
        ] },
      { type: "choose", tag: "SAM", q: "Shocked child with severe acute malnutrition.", sec: "pearls",
        teach: "Fast boluses in SAM: heart failure, pulmonary oedema — Chart 7, 15 mL/kg over 1 hour.",
        options: [
          { t: "15 mL/kg over 1 hour (IMNCI Chart 7), watching for overload", ok: true, why: "Malnourished hearts fail with fast boluses.", ref: "IMNCI 2024 Chart 7" },
          { t: "20 mL/kg over 5 minutes", ok: false, harm: 25, pit: "fluid", why: "Fast boluses caused pulmonary oedema." },
          { t: "Repeat boluses to 60 mL/kg", ok: false, harm: 25, pit: "fluid", why: "Large boluses cause heart failure in SAM." },
          { t: "No fluids at all", ok: false, harm: 15, pit: "late", why: "Shock still needs careful fluid." }
        ] },
      { type: "choose", tag: "Escalate", multi: true, q: "Escalation — select all.", sec: "scenarios",
        teach: "No IV access after 90 s: IO proximal tibia. Liver enlarges or crackles: stop fluids, start adrenaline, consider cardiogenic. Shock after 60 mL/kg at DH: adrenaline peripherally or IO; call JDWNRH PICU. Antibiotics within 1 h if septic.",
        options: [
          { t: "Intraosseous access if no IV after 90 seconds", ok: true, why: "Intraosseous access avoids dangerous delay.", ref: "ETAT" },
          { t: "Liver enlarging or crackles: stop fluids and start adrenaline", ok: true, why: "Overload or cardiogenic shock.", ref: "shock-child chapter" },
          { t: "Antibiotics within 1 hour if septic; call PICU early", ok: true, why: "Treats the cause and plans transfer.", ref: "shock-child chapter" },
          { t: "Keep bolusing despite crackles", ok: false, harm: 25, pit: "fluid", why: "Bolusing despite crackles causes pulmonary oedema." }
        ] },
      { type: "choose", tag: "Adrenaline", q: "Anaphylaxis in a 15 kg child. IM adrenaline?", sec: "glance",
        teach: "0.01 mg/kg of 1 mg/mL IM (max 0.5 mg) — 15 kg = 0.15 mg = 0.15 mL. The EM booklet 2018 prints '0.1 mg/kg of 1:10,000' — a tenfold error; flag and correct the booklet.",
        options: [
          { t: "0.15 mL of 1 mg/mL IM (0.01 mg/kg), and report the booklet misprint so it is corrected", ok: true, why: "The booklet's dose is tenfold too high.", ref: "shock-child chapter; RCUK" },
          { t: "Follow the booklet: 1.5 mg", ok: false, harm: 25, pit: "fluid", why: "That is a tenfold adrenaline overdose." },
          { t: "1.5 mL of 1 mg/mL IM", ok: false, harm: 25, pit: "fluid", why: "That is a tenfold adrenaline overdose." },
          { t: "Antihistamine instead", ok: false, harm: 20, pit: "late", why: "Adrenaline comes first in anaphylaxis." }
        ] }
    ],
    debrief: `<ul><li>Shock = <b>cold hands, CRT >3 s, fast weak pulse</b> — BP not needed; glucose in every child.</li>
      <li>Bolus 10–20 mL/kg (15 kg = 150–300 mL); <b>over 60 min if febrile without PICU</b>; ≤40 mL/kg; isotonic only.</li>
      <li>SAM: 15 mL/kg over 1 h. IO after 90 s; crackles/big liver → stop, adrenaline.</li>
      <li>Anaphylaxis: <b>0.01 mg/kg of 1 mg/mL IM</b> (15 kg = 0.15 mL) — booklet "0.1 mg/kg of 1:10,000" is a tenfold misprint.</li></ul>`
  });

  /* ===================== 5. Child AKI ===================== */
  add({
    id: "hod-child-aki-age-creatinine-weight-valves-no-ibuprofen", chapter: "aki-child", chapterTitle: "Acute Kidney Injury — Children & Neonates",
    title: "A normal-looking creatinine", teaser: "Your paediatric AKI review: a toddler's creatinine of 70 µmol/L was called normal; children with bloody diarrhoea got loperamide and one developed HUS; dehydrated children got ibuprofen for fever; a baby boy with febrile UTI and a poor stream had valves missed; oliguric children got standard maintenance fluids; and nobody weighs children daily.", specialty: "Paediatrics / Nephrology / Leadership", hue: 220, level: 3, diff: 5, band: 7,
    badge: "Weigh the Child Every Day", diagnosis: "Paediatric AKI care failures",
    patient: "A paediatric ward's AKI care", setting: "JDWNRH",
    vitals: { "Toddler creatinine 70 'normal'": "1", "Loperamide in bloody diarrhoea": "1 HUS", "Ibuprofen when dehydrated": "common", "Missed valves": "1" }, start: 55, target: 72,
    decay: { grace: 67, every: 5, drop: 4, why: "A few hundred millilitres too much or too little matters in a child." },
    objectives: [
      { t: "Detect", stages: [3, 4] },
      { t: "Fluids and drugs", stages: [5, 6] },
      { t: "Special causes", stages: [7] }
    ],
    pitfalls: [
      { id: "miss", t: "Adult creatinine norms or missed valves." },
      { id: "harm", t: "Nephrotoxins, antimotility drugs or wrong fluids." }
    ],
    intro: "<p><b>Paediatric AKI</b> missed by adult norms and worsened by ibuprofen and loperamide.</p>",
    stages: [
      { type: "history", q: "Review.", hint: "Each step takes about 1 minute.", items: [
        { t: "The toddler", a: "<b>Creatinine 70 µmol/L after diarrhoea; called normal; it was stage 2 AKI.</b>", k: "key", min: 1, why: "Compare creatinine with the child's age.", sec: "pearls" },
        { t: "The HUS", a: "<b>Bloody diarrhoea; loperamide; then pallor, low platelets and anuria.</b>", k: "key", min: 1, why: "Antimotility drugs increase HUS risk.", sec: "pearls" }
      ] },
      { type: "exam", q: "Ward round.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fluid charts", a: "<b>No daily weights; oliguric children on full maintenance; adult BP cuffs.</b>", k: "key", min: 1, why: "Daily weight is the best fluid tool; wrong cuffs mislead.", sec: "pearls" }
      ] },
      { type: "tests", q: "Data.", items: [
        { t: "Causes", tier: 1, tat: 60, a: "<b>Diarrhoea, sepsis, malaria, scrub typhus, HUS, PSGN, nephrotoxins.</b>", k: "key", why: "Shapes prevention.", sec: "glance" }
      ] },
      { type: "choose", tag: "Detect", q: "How is paediatric AKI detected?", sec: "glance",
        teach: "KDIGO: creatinine ≥26.5 µmol/L rise in 48 h, ≥1.5× baseline in 7 days, or urine under 0.5 mL/kg/h for 6 h. Compare with age-normal range — 70 µmol/L may be stage 2 in a toddler. Neonate's day-1 creatinine is the mother's — look at the trend. Daily weight.",
        options: [
          { t: "Compare creatinine with the age-normal range and trend, measure urine output and weigh daily", ok: true, why: "Adult norms hide kidney failure in children.", ref: "KDIGO; aki-child chapter" },
          { t: "Use adult creatinine ranges", ok: false, harm: 20, pit: "miss", why: "Missed the toddler's AKI." },
          { t: "Trust a neonate's day-1 creatinine", ok: false, harm: 10, pit: "miss", why: "It reflects the mother's." },
          { t: "Skip daily weights", ok: false, harm: 10, pit: "miss", why: "The best fluid-balance tool is lost." }
        ] },
      { type: "choose", tag: "Valves", q: "Baby boy with febrile UTI and a poor stream.", sec: "pearls",
        teach: "Ultrasound of bladder and kidneys in every infant boy with febrile UTI and abnormal stream; catheter for retention (think valves).",
        options: [
          { t: "Ultrasound of kidneys and bladder, catheter if retention, and urology referral for possible valves", ok: true, why: "Missed valves cause progressive kidney damage.", ref: "aki-child chapter" },
          { t: "Antibiotics only", ok: false, harm: 20, pit: "miss", why: "Valves were missed this way." },
          { t: "Ultrasound only after a second UTI", ok: false, harm: 15, pit: "miss", why: "Damage progresses meanwhile." },
          { t: "Reassure about the stream", ok: false, harm: 15, pit: "miss", why: "A poor stream is a red flag." }
        ] },
      { type: "choose", tag: "Fluids", q: "Oliguric child, euvolaemic.", sec: "pearls",
        teach: "Standard maintenance in oliguria causes rapid overload — give insensible losses + output. Bolus 10–20 mL/kg only if dry or shocked. SAM: slower, smaller volumes. Refer if overload over 10–15%.",
        options: [
          { t: "Insensible losses plus measured output, with daily weights", ok: true, why: "Standard maintenance overloads oliguric children.", ref: "aki-child chapter" },
          { t: "Full maintenance fluids", ok: false, harm: 20, pit: "harm", why: "Full maintenance causes rapid overload." },
          { t: "Repeated boluses to make urine", ok: false, harm: 20, pit: "harm", why: "Overload without benefit." },
          { t: "No fluids at all", ok: false, harm: 15, pit: "harm", why: "Insensible losses still need replacing." }
        ] },
      { type: "choose", tag: "Drugs", multi: true, q: "Drug safety — select all.", sec: "pearls",
        teach: "Ibuprofen in a dehydrated child triggers AKI — paracetamol only. No loperamide/antimotility in bloody diarrhoea (HUS). Gentamicin in neonates: review at 36–48 h. Stop nephrotoxins. Dilute U-40 insulin for 1–2 unit doses.",
        options: [
          { t: "Paracetamol, not ibuprofen, for fever in dehydrated children", ok: true, why: "Ibuprofen triggers AKI in dehydration.", ref: "aki-child chapter" },
          { t: "No loperamide or antimotility drugs in children with bloody diarrhoea", ok: true, why: "Antimotility drugs increase HUS risk.", ref: "aki-child chapter" },
          { t: "Review neonatal gentamicin at 36–48 hours", ok: true, why: "Prevents nephro- and ototoxicity.", ref: "aki-child chapter" },
          { t: "Ibuprofen for every febrile child", ok: false, harm: 15, pit: "harm", why: "Triggers AKI when dehydrated." }
        ] },
      { type: "choose", tag: "HUS", q: "Bloody diarrhoea, pallor and low platelets.", sec: "glance",
        teach: "Red flags: bloody diarrhoea + pallor + low platelets (HUS); K⁺ over 5.5 with ECG change; overload over 10%; hypertensive encephalopathy. Refer: dialysis indication, HUS, RPGN, neonatal AKI, overload over 10–15%, stage 3. Low C3 normalising by 8 weeks = PSGN.",
        options: [
          { t: "Suspect HUS: blood film, creatinine and K⁺, careful fluids, and refer for possible dialysis", ok: true, why: "HUS often needs dialysis.", ref: "aki-child chapter" },
          { t: "Loperamide and send home", ok: false, harm: 25, pit: "harm", why: "Loperamide worsens HUS risk." },
          { t: "Platelet transfusion routinely", ok: false, harm: 10, why: "Platelet transfusion is not routine in HUS." },
          { t: "Treat as simple gastroenteritis", ok: false, harm: 20, pit: "miss", why: "Misses a dialysis-requiring illness." }
        ] }
    ],
    debrief: `<ul><li>Creatinine against <b>age-normal range</b> (70 µmol/L can be stage 2 in a toddler); <b>weigh daily</b>.</li>
      <li>Infant boy with febrile UTI + poor stream → ultrasound for <b>valves</b>.</li>
      <li>Oliguria: insensible + output only; bolus only if dry/shocked.</li>
      <li>Paracetamol not ibuprofen; <b>no loperamide</b> in bloody diarrhoea; HUS → refer.</li></ul>`
  });
})();
