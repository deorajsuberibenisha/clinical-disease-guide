/* Clinical Quest cases, set 43 (17 Dec 2026): district hospital cases (band 3) —
   neonatal septic shock, necrotising enterocolitis, amlodipine overdose,
   unstable ankle fracture, post-streptococcal glomerulonephritis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Neonatal septic shock ===================== */
  add({
    id: "neoshock-tashi", chapter: "neoshock-child", chapterTitle: "Neonatal Shock & Fluids",
    title: "Mottled on day four", teaser: "A 34-week baby, 1.8 kg, is suddenly mottled and lethargic with a heart rate of 192. His blood pressure is still 'normal' — in newborns, that comes last.", specialty: "Neonatology", hue: 340, level: 3, diff: 3, band: 3,
    badge: "Ten Per Kilo, Reassess", diagnosis: "Late-onset neonatal septic shock",
    patient: "Baby boy, day 4, 34 weeks, 1.8 kg", setting: "District hospital SNCU",
    vitals: { HR: "192", CRT: "5 s", Temp: "35.6 °C", Glucose: "40 mg/dL" }, start: 40, target: 20,
    objectives: [
      { t: "Recognise neonatal shock", stages: [3] },
      { t: "Glucose, warmth, antibiotics, bolus by weight", stages: [4, 5] },
      { t: "Escalate when fluids fail", stages: [7] }
    ],
    pitfalls: [
      { id: "wait-bp", t: "Waiting for low BP before acting." },
      { id: "dose-error", t: "Dose errors in a 1.8 kg baby." },
      { id: "fluid-overload", t: "Pushing fluid despite overload signs." }
    ],
    intro: "<p>Tashi, born at <b>34 weeks (1.8 kg)</b>, is on day 4. He becomes <b>mottled and lethargic</b>; heart rate 192, CRT 5 s, temperature 35.6 °C.</p>",
    stages: [
      { type: "history", q: "Ask the nurse.", items: [
        { t: "Feeding, temperature trend", a: "<b>Feeding poorly since morning; temperature falling.</b>", k: "key", why: "Late-onset sepsis features.", sec: "overview" },
        { t: "Maternal fever, prolonged rupture of membranes", a: "None.", k: "ok", why: "Early-onset risk factors.", sec: "overview" },
        { t: "Bleeding, scalp swelling", a: "None.", k: "ok", why: "Hypovolaemic causes.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Perfusion", a: "<b>CRT 5 s, cold mottled limbs, weak fast pulse.</b>", k: "key", why: "IMNCI poor perfusion.", sec: "glance" },
        { t: "Femoral pulses, liver", a: "<b>Femorals present; liver 2 cm.</b>", k: "key", why: "Coarctation; overload baseline.", sec: "glance" },
        { t: "Breathing", a: "RR 64, mild recession; SpO₂ 91%.", k: "ok", why: "Oxygen needs.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Bedside glucose", tier: 1, tat: 2, a: "<b>40 mg/dL.</b>", k: "key", why: "Treat under 45 mg/dL.", sec: "glance" },
        { t: "Blood culture before antibiotics", tier: 2, tat: 2880, a: "Taken.", k: "key", why: "Culture then antibiotics within an hour.", sec: "glance" },
        { t: "Lactate", tier: 2, tat: 15, a: "6 mmol/L.", k: "ok", why: "Severity marker.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "BP is 50/30 (normal for him). Is he in shock?", sec: "glance",
        teach: "Newborns compensate with fast heart rate and cold, mottled skin; BP falls only late. Shock: CRT > 3 s, cold limbs, weak fast pulse, mottling, HR > 180 or < 100, lethargy, low urine, acidosis.",
        options: [
          { t: "Yes — septic shock; BP falls late in newborns", ok: true, why: "Perfusion signs define shock, not BP.", ref: "Bhutan IMNCI 2024; SSC 2026" },
          { t: "No — BP is normal", ok: false, harm: 25, pit: "wait-bp", why: "Waiting for low BP loses the window." },
          { t: "Just cold — warm him and observe", ok: false, harm: 20, pit: "wait-bp", why: "Lethargy and CRT 5 s mean shock." },
          { t: "Normal preterm behaviour", ok: false, harm: 20, why: "HR 192 and mottling are not normal." }
        ] },
      { type: "choose", tag: "First 15 min", q: "Glucose 40, 1.8 kg. Orders?", sec: "manage", heal: 15,
        teach: "Warmth; oxygen; IV/IO; 10% dextrose 2 mL/kg (1.8 kg → 3.6 mL); culture then ampicillin 50 mg/kg (90 mg) + gentamicin 4 mg/kg (7.2 mg) (Bhutan IMNCI) within 1 hour; bolus 10 mL/kg (18 mL) over 20–30 min in preterm, reassess.",
        options: [
          { t: "Warm, oxygen, 3.6 mL 10% dextrose, ampicillin 90 mg + gentamicin 7.2 mg, 18 mL saline bolus over 20–30 min", ok: true, why: "Every dose checked against 1.8 kg.", ref: "Bhutan IMNCI 2024" },
          { t: "Gentamicin 72 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 4 mg/kg is 7.2 mg." },
          { t: "180 mL bolus", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 10 mL/kg is 18 mL." },
          { t: "Antibiotics tomorrow after culture result", ok: false, harm: 25, why: "Antibiotics within one hour of recognition." }
        ] },
      { type: "choose", tag: "Reassess", q: "After 18 mL: CRT 4 s, HR 184, liver still 2 cm, no crackles.", sec: "manage",
        teach: "Repeat 10 mL/kg if still shocked and no overload (IMNCI 10–20 mL/kg). Stop if liver enlarges or crackles appear.",
        options: [
          { t: "Give a second 18 mL bolus and reassess liver and chest", ok: true, why: "Still shocked with no overload signs.", ref: "Bhutan IMNCI" },
          { t: "Stop fluids — one bolus is enough", ok: false, harm: 15, why: "He remains shocked without overload." },
          { t: "Give 60 mL/kg fast", ok: false, harm: 25, pit: "fluid-overload", why: "Small boluses with reassessment in newborns." },
          { t: "Start feeds", ok: false, harm: 20, why: "A shocked baby should not be fed." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a newborn's BP fall so late?", sec: "patho",
        teach: "Newborns compensate with tachycardia and vasoconstriction (cold, mottled skin); BP holds until reserves fail — then collapse is sudden.",
        options: [
          { t: "Tachycardia and vasoconstriction hold BP until reserves suddenly fail", ok: true, why: "So act on perfusion signs early.", ref: "Chapter" },
          { t: "Newborn BP cuffs are inaccurate only", ok: false, why: "Compensation is the real reason." },
          { t: "Newborns don't get shock", ok: false, harm: 10, why: "Sepsis shock is common in newborns." },
          { t: "Their blood volume is large", ok: false, why: "Compensation explains it." }
        ] },
      { type: "choose", tag: "Escalate", scene: "<p><b>After 40 mL/kg</b> he is still cold and mottled; liver now 3 cm.</p>", q: "Next?", sec: "manage",
        teach: "Still shocked after 20–40 mL/kg (or overload): start an inotrope — cold shock: adrenaline 0.05–0.3 µg/kg/min or dopamine 5–10 rising to 20 µg/kg/min; peripheral vein or IO acceptable at first (SSC 2026); correct calcium; refer to NICU if refractory.",
        options: [
          { t: "Stop fluids, start adrenaline 0.05–0.3 µg/kg/min (peripheral/IO acceptable), correct calcium, arrange NICU transfer", ok: true, why: "Fluid-refractory cold shock needs an inotrope.", ref: "SSC 2026; IMNCI" },
          { t: "Another 20 mL/kg", ok: false, harm: 25, pit: "fluid-overload", why: "Liver enlarging means overload." },
          { t: "Wait for a central line before inotropes", ok: false, harm: 20, why: "Peripheral start is acceptable." },
          { t: "Furosemide", ok: false, harm: 20, why: "He is in shock, not just overloaded." }
        ] }
    ],
    debrief: `<ul><li><b>Neonatal shock:</b> CRT &gt; 3 s, cold mottled limbs, weak fast pulse, HR &gt; 180 — BP falls late.</li>
      <li><b>First 15 min:</b> warmth, O₂, glucose (10% dextrose 2 mL/kg if &lt; 45 mg/dL), culture, ampicillin 50 + gentamicin 4 mg/kg within 1 h.</li>
      <li><b>Bolus</b> 10 mL/kg, reassess (liver, crackles), repeat to 20–40 mL/kg.</li>
      <li><b>Fluid-refractory:</b> adrenaline 0.05–0.3 µg/kg/min (peripheral/IO acceptable), NICU.</li></ul>`
  });

  /* ===================== 2. NEC ===================== */
  add({
    id: "nec-tshering", chapter: "nec-child", chapterTitle: "Necrotising Enterocolitis (NEC)",
    title: "Green aspirate on day ten", teaser: "A 30-week baby on formula has a swollen belly, green aspirates, apnoeas and blood in his stool. Stop the feeds — and get the doses right for 1.3 kg.", specialty: "Neonatology", hue: 20, level: 3, diff: 3, band: 3,
    badge: "Girth Before Every Feed", diagnosis: "Necrotising enterocolitis",
    patient: "Baby boy, day 10, 30 weeks, 1.3 kg", setting: "District hospital SNCU",
    vitals: { HR: "176", RR: "60", Temp: "36.1 °C", SpO2: "92%" }, start: 45, target: 80,
    objectives: [
      { t: "Recognise NEC early", stages: [3] },
      { t: "Stop feeds, decompress, antibiotics by weight", stages: [4, 5] },
      { t: "Know surgical signs and prevention", stages: [7] }
    ],
    pitfalls: [
      { id: "continue-feeds", t: "Continuing feeds." },
      { id: "dose-error", t: "Dose errors in a 1.3 kg baby." },
      { id: "miss-perforation", t: "Missing perforation." }
    ],
    intro: "<p>Tshering, born at <b>30 weeks (1.3 kg)</b>, is on day 10 and <b>120 mL/kg/day of formula</b>. His girth is 3 cm larger than yesterday, the aspirate is green, he has had two apnoeas and there is blood in his stool.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Feeds and milk type", a: "<b>Formula; mother has had little milk.</b>", k: "key", why: "Formula is a risk factor.", sec: "overview" },
        { t: "Girth and aspirate", a: "<b>Girth +3 cm; green aspirate.</b>", k: "key", why: "IMNCI warning signs.", sec: "glance" },
        { t: "Antenatal steroids", a: "One dose.", k: "ok", why: "Protective.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Abdomen", a: "<b>Distended, tender, shiny; no discolouration.</b>", k: "key", why: "NEC signs; discoloured wall suggests perforation.", sec: "glance" },
        { t: "Perfusion", a: "CRT 3 s.", k: "key", why: "Shock.", sec: "manage" },
        { t: "Stool", a: "Fresh blood.", k: "ok", why: "NEC sign.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Abdominal X-ray", tier: 2, tat: 30, a: "<b>Pneumatosis intestinalis; no free air.</b>", k: "key", why: "Stage II NEC.", sec: "glance" },
        { t: "Platelets, gas, CRP, culture, glucose", tier: 2, tat: 60, a: "Platelets 98; pH 7.28.", k: "key", why: "Severity and sepsis.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Girth up > 2 cm, green aspirate, apnoea, blood in stool, pneumatosis.", sec: "glance",
        teach: "NEC warning signs: girth up > 2 cm or aspirate > 25% of last feed (IMNCI), bile in aspirate, blood in stool, apnoea, lethargy. Commonest GI emergency in preterm babies, usually week 2 after feeds start.",
        options: [
          { t: "Necrotising enterocolitis (stage II)", ok: true, why: "Classic signs with pneumatosis.", ref: "Bhutan IMNCI 2024; chapter" },
          { t: "Feed intolerance — slow the feeds", ok: false, harm: 25, pit: "continue-feeds", why: "Blood and pneumatosis mean NEC." },
          { t: "Constipation", ok: false, harm: 20, why: "Green aspirate and blood are red flags." },
          { t: "Cow's milk allergy", ok: false, harm: 15, why: "Pneumatosis on X-ray means NEC." }
        ] },
      { type: "choose", tag: "Stop", q: "First actions?", sec: "manage", heal: 15,
        teach: "Stop feeds; NG on free drainage, aspirate 4-hourly; 10% dextrose with electrolytes at full volume for day of life plus NG losses; culture then antibiotics; shock: 10 mL/kg bolus.",
        options: [
          { t: "Stop feeds, NG tube on free drainage, IV dextrose fluids plus NG losses, culture, antibiotics", ok: true, why: "Rests and decompresses the bowel.", ref: "Bhutan IMNCI; chapter" },
          { t: "Continue half feeds", ok: false, harm: 25, pit: "continue-feeds", why: "Feeds must stop completely." },
          { t: "Switch to a different formula", ok: false, harm: 25, pit: "continue-feeds", why: "NEC needs nil by mouth, not new milk." },
          { t: "Oral antibiotics", ok: false, harm: 20, why: "NEC needs IV drugs and gut rest." }
        ] },
      { type: "choose", tag: "Doses", q: "Antibiotics for 1.3 kg (Bhutan IMNCI surgical regimen)?", sec: "manage",
        teach: "Ampicillin 50 mg/kg IV (65 mg) 8-hourly after day 7; gentamicin 4 mg/kg (5.2 mg) once daily; metronidazole 15 mg/kg load (19.5 mg) then 7.5 mg/kg (about 9.8 mg) 12-hourly.",
        options: [
          { t: "Ampicillin 65 mg 8-hourly + gentamicin 5.2 mg daily + metronidazole 19.5 mg load then 9.8 mg 12-hourly", ok: true, why: "Every dose checked against 1.3 kg.", ref: "Bhutan IMNCI 2024" },
          { t: "Metronidazole 195 mg load", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 15 mg/kg is 19.5 mg." },
          { t: "Gentamicin 52 mg", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 4 mg/kg is 5.2 mg." },
          { t: "Ampicillin alone", ok: false, harm: 15, why: "Needs gram-negative and anaerobic cover." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does NEC strike preterm formula-fed babies?", sec: "patho",
        teach: "Immature gut barrier and immunity, abnormal bacterial colonisation, formula feeding and poor blood flow → inflammation and death of bowel wall. Mother's milk protects.",
        options: [
          { t: "An immature gut, abnormal bacteria and formula together trigger bowel wall inflammation and necrosis", ok: true, why: "Explains breast milk as prevention.", ref: "Chapter" },
          { t: "Infection from the mother only", ok: false, why: "Gut immaturity is central." },
          { t: "Too little formula", ok: false, why: "Formula increases the risk." },
          { t: "It's genetic", ok: false, why: "Prematurity and feeding drive it." }
        ] },
      { type: "choose", tag: "Surgeon", scene: "<p><b>At 12 hours</b>: X-ray shows free air; abdominal wall bluish.</p>", q: "What now?", sec: "manage",
        teach: "Perforation (free air) or deterioration despite treatment → laparotomy or peritoneal drain. Prevent: mother's own milk (donor if none), slow feed advance, antenatal steroids.",
        options: [
          { t: "Perforation — urgent transfer for surgery (laparotomy or drain)", ok: true, why: "Free air is a surgical emergency.", ref: "Chapter" },
          { t: "Continue antibiotics and repeat X-ray tomorrow", ok: false, harm: 30, pit: "miss-perforation", why: "Free air needs surgery now." },
          { t: "Restart feeds", ok: false, harm: 30, pit: "continue-feeds", why: "He has perforated; feeding is dangerous." },
          { t: "Enema", ok: false, harm: 30, pit: "miss-perforation", why: "Dangerous with perforation." }
        ] }
    ],
    debrief: `<ul><li><b>NEC warning signs:</b> girth up &gt; 2 cm, aspirate &gt; 25% of feed, bile, blood in stool, apnoea.</li>
      <li><b>Stop feeds,</b> NG drainage, IV fluids + losses.</li>
      <li><b>Antibiotics:</b> ampicillin 50 + gentamicin 4 + metronidazole 15 then 7.5 mg/kg.</li>
      <li><b>Free air</b> or deterioration → surgery.</li>
      <li><b>Prevent:</b> mother's own milk, slow feed advance, antenatal steroids.</li></ul>`
  });

  /* ===================== 3. Amlodipine overdose ===================== */
  add({
    id: "amlodipine-overdose", chapter: "beta-blocker-ccb-overdose", chapterTitle: "Beta-blocker and calcium-channel blocker overdose",
    title: "Thirty amlodipine tablets", teaser: "A man swallowed his father's amlodipine strip four hours ago. He looked fine on arrival. Now his BP is 70/40. Fluids alone won't fix this.", specialty: "Toxicology", hue: 240, level: 3, diff: 3, band: 3,
    badge: "Calcium, Insulin, Pressors", diagnosis: "Calcium-channel blocker (amlodipine) overdose",
    patient: "Man, 26 years, 65 kg", setting: "District hospital",
    vitals: { BP: "70/40", Pulse: "112", Glucose: "13.8 mmol/L", RR: "20" }, start: 45, target: 23,
    objectives: [
      { t: "Recognise CCB vs beta-blocker toxicity", stages: [3] },
      { t: "Follow the treatment ladder", stages: [4, 5] },
      { t: "Plan observation and mental health care", stages: [6] }
    ],
    pitfalls: [
      { id: "fluids-only", t: "Fluids alone for refractory hypotension." },
      { id: "early-home", t: "Discharging early after sustained-release tablets." },
      { id: "skip-psych", t: "No self-harm assessment." }
    ],
    intro: "<p>A 26-year-old (65 kg) swallowed <b>30 × amlodipine 5 mg</b> 4 hours ago after an argument. He was well on arrival; now his <b>BP is 70/40</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "What, how many, when", a: "<b>30 × 5 mg amlodipine, 4 hours ago.</b>", k: "key", why: "Long-acting; delayed toxicity.", sec: "glance" },
        { t: "Other tablets, alcohol", a: "None.", k: "ok", why: "Co-ingestion.", sec: "glance" },
        { t: "Intent", a: "Wanted to die.", k: "key", why: "Self-harm care.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Pulse, skin", a: "<b>Fast pulse, warm flushed skin.</b>", k: "key", why: "Dihydropyridine vasodilatory shock.", sec: "glance" },
        { t: "Consciousness", a: "Alert.", k: "ok", why: "Baseline.", sec: "glance" },
        { t: "Chest", a: "Clear.", k: "ok", why: "Before fluids.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 2, a: "<b>13.8 mmol/L (high).</b>", k: "key", why: "CCBs cause hyperglycaemia; BBs hypoglycaemia.", sec: "glance" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia.", k: "key", why: "Conduction block with verapamil/diltiazem.", sec: "glance" },
        { t: "K, calcium", tier: 2, tat: 60, a: "K 3.6; Ca normal.", k: "ok", why: "Baseline for insulin therapy.", sec: "manage" }
      ] },
      { type: "choose", tag: "Recognise", q: "Hypotension, tachycardia, warm skin, high glucose after amlodipine.", sec: "glance",
        teach: "Both cause bradycardia, hypotension, collapse; beta-blockers cause hypoglycaemia, CCBs hyperglycaemia. Dihydropyridines (amlodipine) cause vasodilatory shock, often with reflex tachycardia; verapamil/diltiazem cause bradycardia.",
        options: [
          { t: "Dihydropyridine CCB toxicity — vasodilatory shock with hyperglycaemia", ok: true, why: "Matches amlodipine's profile.", ref: "Merck" },
          { t: "Beta-blocker toxicity", ok: false, why: "Beta-blockers cause low glucose and bradycardia." },
          { t: "Sepsis", ok: false, harm: 10, why: "The overdose explains everything." },
          { t: "Anxiety", ok: false, harm: 20, why: "A BP of 70/40 is real shock." }
        ] },
      { type: "choose", tag: "Ladder", q: "After 1 L fluid BP is 76/44. Next?", sec: "manage", heal: 15,
        teach: "Ladder: airway, IV fluids, atropine for bradycardia; calcium gluconate 10% 30 mL IV, repeat; high-dose insulin with dextrose; glucagon (5–10 mg for CCB) then infusion; adrenaline/noradrenaline; pacing; lipid emulsion if refractory.",
        options: [
          { t: "Calcium gluconate 10% 30 mL IV, then high-dose insulin with dextrose and noradrenaline/adrenaline infusion", ok: true, why: "Follows the CCB treatment ladder.", ref: "Merck" },
          { t: "Another 4 L of saline", ok: false, harm: 25, pit: "fluids-only", why: "Fluids alone don't reverse CCB shock." },
          { t: "Calcium gluconate 300 mL", ok: false, harm: 30, why: "A tenfold error — 30 mL of 10%." },
          { t: "Observe — he's alert", ok: false, harm: 25, why: "The shock will deepen without treatment." }
        ] },
      { type: "choose", tag: "Insulin", q: "Why give high-dose insulin to a man whose glucose is already high?", sec: "patho",
        teach: "CCBs block insulin release and the heart switches to glucose; high-dose insulin improves myocardial glucose use and contractility; dextrose prevents hypoglycaemia.",
        options: [
          { t: "Insulin helps the poisoned heart use glucose and contract; dextrose prevents hypoglycaemia", ok: true, why: "It's inotropic therapy, not glucose control.", ref: "Merck" },
          { t: "To treat diabetes", ok: false, why: "It's for the heart, not diabetes." },
          { t: "To bind amlodipine", ok: false, why: "Insulin doesn't bind the drug." },
          { t: "It isn't used", ok: false, harm: 10, why: "It's a key rung of the ladder." }
        ] },
      { type: "choose", tag: "Plan", q: "BP recovers on infusions. Plan?", sec: "manage",
        teach: "Sustained-release/long-acting tablets: observe at least 24 h; admit toddlers after even one or two tablets of verapamil/diltiazem/propranolol; whole-bowel irrigation for SR (specialist); mental health assessment.",
        options: [
          { t: "Monitored care for at least 24 hours, refer if refractory, mental health assessment before discharge", ok: true, why: "Toxicity is prolonged; self-harm needs care.", ref: "Merck; chapter" },
          { t: "Home once BP normal", ok: false, harm: 25, pit: "early-home", why: "Toxicity can recur for 24 h or more." },
          { t: "Discharge without psychiatric review", ok: false, harm: 20, pit: "skip-psych", why: "He intended to die — assess him." },
          { t: "Stop infusions abruptly", ok: false, harm: 20, why: "Wean infusions with monitoring." }
        ] }
    ],
    debrief: `<ul><li><b>BB vs CCB:</b> both slow and low; BB → hypoglycaemia, CCB → hyperglycaemia; amlodipine → vasodilatory shock.</li>
      <li><b>Ladder:</b> fluids, atropine, calcium gluconate 10% 30 mL, high-dose insulin + dextrose, glucagon, vasopressors, pacing, lipid emulsion.</li>
      <li><b>Observe ≥ 24 h</b>; toddlers admitted after 1–2 tablets.</li>
      <li><b>Self-harm assessment</b> before discharge.</li></ul>`
  });

  /* ===================== 4. Ankle fracture ===================== */
  add({
    id: "ankle-bimalleolar", chapter: "ankle-fractures", chapterTitle: "Ankle fractures",
    title: "Twisted on the stairs", teaser: "A woman inverted her ankle on the stairs. Is it a sprain or a fracture — and if it's broken, is it stable? Ottawa rules first, then the ring.", specialty: "Orthopaedics", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Two Breaks, Unstable", diagnosis: "Unstable bimalleolar ankle fracture",
    patient: "Woman, 44 years", setting: "District hospital",
    vitals: { Pulse: "92", BP: "128/80" }, start: 55, target: 49,
    objectives: [
      { t: "Use the Ottawa rules", stages: [3] },
      { t: "Judge stability and splint", stages: [4] },
      { t: "Treat fracture-dislocation", stages: [6] }
    ],
    pitfalls: [
      { id: "cast-unstable", t: "Treating an unstable fracture in a simple cast." },
      { id: "delay-reduce", t: "Delaying reduction of a dislocation." }
    ],
    intro: "<p>A 44-year-old <b>twisted her ankle</b> on the stairs. She <b>couldn't walk</b> afterwards; the ankle is swollen on both sides.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Could she take 4 steps?", a: "<b>No — not at the time or now.</b>", k: "key", why: "Ottawa criterion.", sec: "glance" },
        { t: "Mechanism", a: "Twisting fall.", k: "ok", why: "Injury pattern.", sec: "glance" },
        { t: "Numbness, colour change in foot", a: "None.", k: "ok", why: "Neurovascular.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Malleoli", a: "<b>Tender at posterior edge of both malleoli.</b>", k: "key", why: "Ottawa criteria.", sec: "glance" },
        { t: "Proximal fibula", a: "Non-tender.", k: "key", why: "Check high up (Maisonneuve).", sec: "glance" },
        { t: "Pulses, skin", a: "Normal; skin intact.", k: "key", why: "Neurovascular and skin.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ankle X-ray", tier: 2, tat: 30, a: "<b>Fractures of both malleoli; slight talar shift.</b>", k: "key", why: "Unstable injury.", sec: "glance" },
        { t: "MRI first", tier: 3, tat: 2880, a: "Not needed.", k: "low", why: "X-ray answers the question.", sec: "glance" }
      ] },
      { type: "choose", tag: "Ottawa", q: "Does she need an X-ray?", sec: "glance",
        teach: "Ottawa: X-ray if malleolar pain and bone tenderness at posterior edge/tip of either malleolus (lower 6 cm) or inability to bear weight 4 steps.",
        options: [
          { t: "Yes — malleolar tenderness and unable to bear weight", ok: true, why: "Meets the Ottawa ankle rules.", ref: "Merck; Ottawa" },
          { t: "No — sprains don't need X-rays", ok: false, harm: 15, why: "She meets the Ottawa criteria." },
          { t: "Only if swelling persists a week", ok: false, harm: 15, why: "X-ray now, by the Ottawa rules." },
          { t: "CT for everyone", ok: false, why: "A plain X-ray is enough here." }
        ] },
      { type: "choose", tag: "Stable?", q: "Both malleoli broken with talar shift. Plan?", sec: "manage", heal: 15,
        teach: "Unstable when ≥ 2 stabilising structures of the ring are disrupted (bi/trimalleolar, talar shift, syndesmosis) → backslab, elevate, ORIF (regional/national referral hospital). Stable isolated → boot or cast ~6 weeks.",
        options: [
          { t: "Unstable: backslab, elevate, analgesia, refer for ORIF", ok: true, why: "Two breaks in the ring with talar shift.", ref: "Merck; Bhutan STG 13.2" },
          { t: "Below-knee cast for 6 weeks and walk", ok: false, harm: 20, pit: "cast-unstable", why: "Unstable fractures need fixation." },
          { t: "Crepe bandage", ok: false, harm: 20, pit: "cast-unstable", why: "Inadequate for a fracture." },
          { t: "Walk on it to strengthen", ok: false, harm: 20, why: "Walking worsens displacement." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does breaking both malleoli make the ankle unstable?", sec: "patho",
        teach: "The ankle is a ring of bones and ligaments; disruption of ≥ 2 structures lets the talus shift, causing arthritis if not fixed.",
        options: [
          { t: "The ankle is a ring; two breaks let the talus shift", ok: true, why: "Explains the need for fixation.", ref: "Merck" },
          { t: "Swelling makes it unstable", ok: false, why: "The ring concept explains it." },
          { t: "Any fracture is unstable", ok: false, why: "Isolated stable fractures exist." },
          { t: "Muscle weakness", ok: false, why: "It is disruption of the bony ring." }
        ] },
      { type: "choose", tag: "Dislocated", scene: "<p><b>Another patient</b>: ankle grossly deformed, foot pale, skin tented over the medial malleolus.</p>", q: "What now?", sec: "manage",
        teach: "Fracture-dislocation threatening skin or circulation: realign under analgesia immediately, splint, recheck pulses.",
        options: [
          { t: "Realign immediately under analgesia, splint, recheck pulses, then X-ray and refer", ok: true, why: "Saves skin and foot circulation.", ref: "Chapter" },
          { t: "X-ray first, reduce later", ok: false, harm: 25, pit: "delay-reduce", why: "Skin and foot are threatened now." },
          { t: "Wait for orthopaedics tomorrow", ok: false, harm: 30, pit: "delay-reduce", why: "Skin necrosis and ischaemia." },
          { t: "Tight bandage", ok: false, harm: 25, pit: "delay-reduce", why: "Doesn't relieve the threat." }
        ] }
    ],
    debrief: `<ul><li><b>Ottawa rules:</b> malleolar bone tenderness or can't bear weight 4 steps → X-ray.</li>
      <li><b>Unstable</b> (≥ 2 ring structures, talar shift): backslab, elevate, ORIF at referral hospital.</li>
      <li><b>Stable:</b> boot or cast ~6 weeks.</li>
      <li><b>Fracture-dislocation</b> threatening skin/circulation: realign now.</li>
      <li><b>Check the proximal fibula.</b></li></ul>`
  });

  /* ===================== 5. Post-streptococcal GN ===================== */
  add({
    id: "psgn-sarpang", chapter: "agn-child", chapterTitle: "Acute Post-Streptococcal Glomerulonephritis",
    title: "Cola urine after scabies", teaser: "An 8-year-old had infected scabies three weeks ago. Now his urine is the colour of cola, his eyes are puffy and his BP is 140/95. The danger is in this first week.", specialty: "Paediatrics", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Salt, Water, Pressure", diagnosis: "Acute post-streptococcal glomerulonephritis",
    patient: "Boy, 8 years, 25 kg", setting: "District hospital, Sarpang",
    vitals: { BP: "140/95", Pulse: "92", RR: "22", Temp: "36.9 °C" }, start: 50, target: 80,
    objectives: [
      { t: "Recognise PSGN", stages: [3] },
      { t: "Restrict, diurese and treat strep by weight", stages: [4] },
      { t: "Handle hypertensive encephalopathy", stages: [6] }
    ],
    pitfalls: [
      { id: "dose-error", t: "Dose errors." },
      { id: "free-fluids", t: "Free fluids and salt." },
      { id: "fast-bp", t: "Lowering BP too fast." }
    ],
    intro: "<p>An 8-year-old (25 kg) had <b>infected scabies 3 weeks ago</b>. Now his urine is <b>cola-coloured</b>, his eyes are <b>puffy</b>, and he passes little urine.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Recent skin or throat infection", a: "<b>Infected scabies 3 weeks ago.</b>", k: "key", why: "3–6 weeks after skin sores.", sec: "glance" },
        { t: "Headache, vomiting, vision", a: "Mild headache.", k: "key", why: "Hypertensive encephalopathy.", sec: "presentation" },
        { t: "Urine volume", a: "Reduced.", k: "ok", why: "Oliguria.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Oedema", a: "<b>Puffy face, mild leg oedema.</b>", k: "key", why: "Salt and water retention.", sec: "presentation" },
        { t: "BP", a: "<b>140/95.</b>", k: "key", why: "Hypertension.", sec: "presentation" },
        { t: "Chest", a: "Clear.", k: "ok", why: "Pulmonary oedema.", sec: "presentation" },
        { t: "Skin", a: "Healing scabies.", k: "ok", why: "Trigger; treat contacts.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick", tier: 1, tat: 5, a: "<b>Blood +++, protein +.</b>", k: "key", why: "Nephritic picture.", sec: "glance" },
        { t: "Creatinine, potassium", tier: 2, tat: 60, a: "Creatinine 88; K 4.9.", k: "key", why: "AKI.", sec: "manage" },
        { t: "C3", tier: 3, tat: 2880, a: "Low.", k: "ok", why: "Recovers by 6–8 weeks.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Cola urine, oedema, hypertension 3 weeks after infected scabies.", sec: "glance",
        teach: "PSGN: 1–2 weeks after sore throat or 3–6 weeks after skin sores; cola urine, oedema, high BP; immune complexes; C3 low.",
        options: [
          { t: "Post-streptococcal glomerulonephritis", ok: true, why: "Classic timing and nephritic features.", ref: "Bhutan STG 12.5.1" },
          { t: "Nephrotic syndrome", ok: false, why: "Haematuria and hypertension point to nephritis." },
          { t: "UTI", ok: false, why: "Oedema and hypertension don't fit." },
          { t: "Malaria", ok: false, why: "No fever; nephritic picture." }
        ] },
      { type: "choose", tag: "Treat", q: "Management for 25 kg?", sec: "manage", heal: 15,
        teach: "Fluid restriction (insensible + urine output), no added salt; furosemide 1–2 mg/kg (25–50 mg); daily weight and BP; penicillin V 250 mg BD for 14 days (STG); treat scabies contacts; refer if severe.",
        options: [
          { t: "Restrict fluid and salt, furosemide 25–50 mg, penicillin V 250 mg twice daily for 14 days, daily weight and BP", ok: true, why: "Controls overload and BP; clears strep.", ref: "Bhutan STG 12.5.1" },
          { t: "Furosemide 250 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 1–2 mg/kg." },
          { t: "Encourage plenty of fluids", ok: false, harm: 20, pit: "free-fluids", why: "Extra fluid worsens overload and BP." },
          { t: "Steroids", ok: false, harm: 15, why: "Steroids are not indicated in PSGN." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does PSGN cause oedema and high BP?", sec: "patho",
        teach: "Strep antigens → immune complexes in glomeruli → inflammation → reduced filtration → salt and water retention → haematuria, oedema, hypertension, oliguria.",
        options: [
          { t: "Immune complexes inflame the glomeruli, reducing filtration so salt and water are retained", ok: true, why: "Explains salt and fluid restriction.", ref: "Chapter" },
          { t: "The kidneys are infected", ok: false, why: "It's post-infectious immune injury." },
          { t: "Heart failure", ok: false, why: "The kidneys retain salt and water." },
          { t: "Low protein", ok: false, why: "That's nephrotic syndrome." }
        ] },
      { type: "choose", tag: "Emergency", scene: "<p><b>Day 2</b>: severe headache, vomiting, a seizure; BP 170/115.</p>", vitals: { BP: "170/115" }, q: "What now?", sec: "manage",
        teach: "Hypertensive encephalopathy: hydralazine 0.15 mg/kg IV (25 kg → 3.75 mg) or labetalol; lower BP by no more than 25% in 8 h; treat seizure; refer.",
        options: [
          { t: "Treat the seizure, hydralazine 3.75 mg IV (0.15 mg/kg), lower BP by ≤ 25% over 8 h, refer", ok: true, why: "Controlled lowering protects the brain.", ref: "Bhutan STG 12.5.1" },
          { t: "Bring BP to normal within 1 hour", ok: false, harm: 25, pit: "fast-bp", why: "Rapid falls cause brain ischaemia." },
          { t: "Hydralazine 37.5 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 0.15 mg/kg." },
          { t: "Paracetamol for headache", ok: false, harm: 25, why: "Encephalopathy needs BP control." }
        ] }
    ],
    debrief: `<ul><li><b>PSGN:</b> 1–2 weeks after throat or 3–6 weeks after skin infection; cola urine, oedema, hypertension.</li>
      <li><b>Treat:</b> fluid and salt restriction, furosemide 1–2 mg/kg, penicillin V 14 days, treat scabies.</li>
      <li><b>Emergency BP:</b> hydralazine 0.15 mg/kg IV; lower ≤ 25% in 8 h.</li>
      <li><b>Most recover;</b> C3 normalises by 6–8 weeks.</li></ul>`
  });
})();
