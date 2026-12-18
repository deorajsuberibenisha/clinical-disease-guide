/* Clinical Quest cases, set 225 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — the surgical and hospital patient.
   Perioperative risk and postoperative orders, prescribing in kidney and liver disease (Cockcroft–Gault arithmetic),
   multimodal postoperative analgesia, pressure injuries, refeeding syndrome. Every finding, threshold and dose is taken from
   the named chapter (js/pages/<chapter>.js) and its references; EXPERT OPINION points are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Perioperative care ===================== */
  add({
    id: "periop-colectomy-rcri3-day1", chapter: "perioperative-care", chapterTitle: "Perioperative Care — Before and After Surgery",
    title: "RCRI 3 before a colectomy", teaser: "A 70-year-old man with insulin-treated diabetes and a previous MI is booked for open colectomy. Score his risk, optimise him — and on day 1 he hasn't passed urine for 8 hours and is confused.", specialty: "Surgery / anaesthesia", hue: 150, level: 3, diff: 5, band: 6,
    badge: "Find It, Fix It, Prevent It", diagnosis: "Perioperative risk assessment and postoperative complications",
    patient: "Man, 70", setting: "Surgical ward, JDWNRH",
    vitals: { BP: "146/88", HR: "68", SpO2: "96%", Glucose: "11 mmol/L" }, start: 60, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Unoptimised risk and missed postoperative problems compound." },
    objectives: [
      { t: "Assess risk", stages: [3] },
      { t: "Optimise and order", stages: [4, 5] },
      { t: "Postoperative problems", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "routine-tests", t: "Unfocused routine tests or stopping the beta-blocker." },
      { id: "miss-retention", t: "Missing urinary retention or delirium causes." }
    ],
    intro: "<p>A <b>70-year-old</b> with <b>insulin-treated diabetes</b> and a <b>previous MI</b> is booked for <b>open colectomy</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Heart, medicines, anaesthetic history", a: "<b>MI 4 years ago, no angina now; bisoprolol, insulin, aspirin; no anaesthetic problems.</b>", k: "key", min: 1, why: "RCRI factors, anticoagulants/antiplatelets, active cardiac symptoms.", sec: "glance" },
        { t: "Cough, smoking", a: "Ex-smoker; no current infection.", k: "ok", min: 1, why: "Treat active respiratory infection first.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Heart failure signs, hydration", a: "<b>No HF signs; well hydrated.</b>", k: "key", min: 1, why: "Decompensated HF would delay surgery.", sec: "glance" }
      ] },
      { type: "tests", q: "Targeted tests.", items: [
        { t: "ECG, creatinine, HbA1c, glucose", tier: 2, tat: 60, a: "<b>Old Q waves; creatinine 1.1; HbA1c 7.8%.</b>", k: "key", why: "Targeted to his diseases, not routine panels.", sec: "glance" }
      ] },
      { type: "choose", tag: "Risk", q: "RCRI?", sec: "presentation",
        teach: "RCRI 3 (coronary disease, insulin, intraperitoneal surgery) → ~5.4% cardiac risk; optimise BP, glucose, continue beta-blocker.",
        options: [
          { t: "RCRI 3 (CAD, insulin, intraperitoneal) — about 5.4% cardiac risk", ok: true, why: "He has three RCRI factors.", ref: "Perioperative chapter [1]" },
          { t: "RCRI 0 — no risk", ok: false, harm: 20, why: "He has three RCRI factors, not none." },
          { t: "Cancel surgery", ok: false, harm: 20, why: "Optimise, don't cancel; no active cardiac condition." },
          { t: "RCRI 1 — only the MI counts", ok: false, harm: 15, why: "Insulin and intraperitoneal surgery also count." }
        ] },
      { type: "choose", tag: "Optimise", q: "Before surgery?", sec: "manage",
        teach: "Optimise BP and glucose; continue beta-blocker. Tests are not routine in healthy patients.",
        options: [
          { t: "Continue bisoprolol; optimise BP and glucose; plan VTE prophylaxis", ok: true, why: "Continue beta-blocker; optimise disease.", ref: "Perioperative chapter [1]" },
          { t: "Stop bisoprolol the day before", ok: false, harm: 25, pit: "routine-tests", why: "Continue the beta-blocker." },
          { t: "Order every test available", ok: false, harm: 10, pit: "routine-tests", why: "Order targeted tests only, not every test." },
          { t: "Ignore glucose", ok: false, harm: 20, why: "Glucose must be optimised before surgery." }
        ] },
      { type: "choose", tag: "Orders", multi: true, q: "Postoperative orders — select all.", sec: "manage",
        teach: "Capillary glucose every 1–4 h until eating; VTE prophylaxis and early walking; incentive spirometry; multimodal analgesia; leave theatre dressing 24–48 h.",
        options: [
          { t: "Capillary glucose every 1–4 h until eating", ok: true, why: "He has insulin-treated diabetes.", ref: "Perioperative chapter [2]" },
          { t: "VTE prophylaxis and early walking", ok: true, why: "Major abdominal surgery raises VTE risk." },
          { t: "Incentive spirometry (ex-smoker)", ok: true, why: "Incentive spirometry prevents atelectasis." },
          { t: "Stimulant laxative straight after bowel surgery", ok: false, harm: 15, why: "Stimulant laxatives are not used after GI surgery." }
        ] },
      { type: "choose", tag: "Retention", q: "Day 1: no urine for 8 hours, bladder palpable.", sec: "presentation",
        teach: "No urine for 6–8 h or distended bladder: catheterise. Low urine output: hypovolaemia, retention, AKI.",
        options: [
          { t: "Catheterise; then reassess fluids and kidney function", ok: true, why: "No void in 6–8 h with a distended bladder.", ref: "Perioperative chapter [2]" },
          { t: "Furosemide", ok: false, harm: 25, pit: "miss-retention", why: "Obstruction, not oliguria." },
          { t: "Fluid bolus only", ok: false, harm: 15, pit: "miss-retention", why: "His bladder is full; fluid won't empty it." },
          { t: "Wait until morning", ok: false, harm: 20, pit: "miss-retention", why: "Catheterise when no void for 6–8 h." }
        ] },
      { type: "choose", tag: "Delirium", q: "He is now confused. Causes to check?", sec: "ddx",
        teach: "Delirium: older, dementia, opioids, anticholinergics, hypoxia; avoid anticholinergics, orientate, mobilise, correct electrolytes. Hypoxic dyspnoea: atelectasis, overload, PE.",
        options: [
          { t: "Check oxygen, glucose, electrolytes, retention, opioids and anticholinergics", ok: true, why: "Common reversible causes of delirium.", ref: "Perioperative chapter [2]" },
          { t: "Haloperidol and nothing else", ok: false, harm: 20, pit: "miss-retention", why: "Find the cause of delirium first." },
          { t: "Restrain him", ok: false, harm: 25, why: "Find and fix causes; orientate." },
          { t: "Add hyoscine for secretions", ok: false, harm: 20, why: "Anticholinergics worsen delirium." }
        ] }
    ],
    debrief: `<ul><li><b>RCRI</b>: CAD + insulin + intraperitoneal = 3 (~5.4%).</li>
      <li><b>Continue beta-blocker;</b> optimise BP and glucose; targeted tests.</li>
      <li><b>After:</b> glucose 1–4-hourly, VTE prophylaxis, spirometry, multimodal analgesia.</li>
      <li><b>No void 6–8 h</b> → catheterise; delirium → hypoxia, glucose, drugs, retention.</li></ul>`
  });

  /* ===================== 2. Prescribing in kidney disease ===================== */
  add({
    id: "renal-dosing-78f-50kg-cr14", chapter: "prescribing-renal-hepatic", chapterTitle: "Prescribing in kidney and liver disease",
    title: "Creatinine 1.4 doesn't look bad", teaser: "A 78-year-old woman, 50 kg, creatinine 1.4 mg/dL, is admitted with a DVT and a UTI. She takes metformin, gabapentin and ibuprofen. Her creatinine 'looks almost normal' — calculate her clearance before you prescribe anything.", specialty: "Internal medicine", hue: 100, level: 3, diff: 5, band: 6,
    badge: "Calculate, Don't Guess", diagnosis: "Drug dosing in reduced kidney function",
    patient: "Woman, 78, 50 kg", setting: "Medical ward, Punakha",
    vitals: { BP: "128/74", HR: "92", T: "37.9 °C", Creatinine: "1.4 mg/dL" }, start: 60, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Accumulating drugs cause toxicity day by day." },
    objectives: [
      { t: "Estimate clearance", stages: [3] },
      { t: "Adjust each drug", stages: [4, 5] },
      { t: "Toxicity and liver disease", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "full-dose", t: "Full doses ignoring clearance." },
      { id: "nephrotox", t: "Nephrotoxic drugs continued." }
    ],
    intro: "<p>A <b>78-year-old woman, 50 kg, creatinine 1.4 mg/dL</b>, has a <b>DVT</b> and a <b>UTI</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Medicines including herbal", a: "<b>Metformin, gabapentin, ibuprofen; a herbal tonic.</b>", k: "key", min: 1, why: "Metformin, NSAIDs and herbal medicines are common causes of harm.", sec: "glance" },
        { t: "Drowsiness, falls", a: "Drowsy; fell last week.", k: "ok", min: 1, why: "Gabapentin accumulation causes drowsiness and falls.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Weight, hydration", a: "<b>50 kg; mildly dry.</b>", k: "key", min: 1, why: "Weight is needed for Cockcroft–Gault.", sec: "patho" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Creatinine, electrolytes, urine culture", tier: 2, tat: 60, a: "<b>Creatinine 1.4 mg/dL; K 5.0.</b>", k: "key", why: "Recalculate when creatinine changes.", sec: "manage" }
      ] },
      { type: "choose", tag: "CrCl", q: "Cockcroft–Gault: (140 − age) × weight ÷ (72 × Cr) × 0.85 for women.", sec: "overview",
        teach: "Estimate creatinine clearance (Cockcroft–Gault). Renal clearance at 80 is about half that at 30. (140 − 78) × 50 ÷ (72 × 1.4) × 0.85 = 3100 ÷ 100.8 × 0.85 ≈ 26 mL/min.",
        options: [
          { t: "About 26 mL/min — severe impairment", ok: true, why: "62 × 50 = 3100; ÷ 100.8 = 30.8; × 0.85 ≈ 26.", ref: "Renal/hepatic prescribing chapter (Merck; Cockcroft–Gault)" },
          { t: "Normal — creatinine 1.4 is near normal", ok: false, harm: 25, pit: "full-dose", why: "Creatinine misleads in small older women." },
          { t: "About 260 mL/min", ok: false, harm: 20, why: "Tenfold arithmetic error." },
          { t: "About 62 mL/min", ok: false, harm: 15, why: "Forgot weight and creatinine in the formula." }
        ] },
      { type: "choose", tag: "Adjust", multi: true, q: "CrCl ≈ 26. Select all correct changes.", sec: "drugs",
        teach: "Metformin: reduce at CrCl 30–45; stop < 30. Nitrofurantoin: avoid < 45. Enoxaparin: 1 mg/kg once daily if < 30. Gabapentin: reduce. Avoid NSAIDs.",
        options: [
          { t: "Stop metformin (CrCl < 30)", ok: true, why: "Metformin at CrCl < 30 risks lactic acidosis.", ref: "Renal/hepatic prescribing chapter" },
          { t: "Enoxaparin 50 mg once daily (1 mg/kg) for the DVT", ok: true, why: "1 mg/kg once daily if CrCl < 30." },
          { t: "Stop ibuprofen; reduce gabapentin", ok: true, why: "NSAIDs harm kidneys; gabapentin accumulates." },
          { t: "Nitrofurantoin for the UTI", ok: false, harm: 25, pit: "full-dose", why: "Avoid nitrofurantoin below 45." }
        ] },
      { type: "choose", tag: "Enoxaparin", q: "A junior writes enoxaparin 50 mg twice daily.", sec: "manage",
        teach: "Enoxaparin 1 mg/kg once daily if CrCl < 30 (instead of twice daily).",
        options: [
          { t: "Change to 50 mg once daily", ok: true, why: "Twice daily accumulates and bleeds at CrCl < 30.", ref: "Renal/hepatic prescribing chapter" },
          { t: "Keep twice daily", ok: false, harm: 30, pit: "full-dose", why: "Bleeding risk at CrCl 26." },
          { t: "500 mg once daily", ok: false, harm: 40, why: "Tenfold error: the dose is 50 mg." },
          { t: "Stop anticoagulation", ok: false, harm: 25, why: "The DVT still needs treatment." }
        ] },
      { type: "choose", tag: "Gentamicin", scene: "<p>She becomes septic and a colleague wants <b>gentamicin</b>.</p>", q: "If gentamicin is used?", sec: "ddx",
        teach: "Gentamicin: extend interval; levels. Toxicity: deafness, AKI. Avoid nephrotoxic combinations (NSAID + ACEi + diuretic).",
        options: [
          { t: "Extend the dosing interval and monitor levels; avoid other nephrotoxins", ok: true, why: "Gentamicin accumulates — deafness, AKI.", ref: "Renal/hepatic prescribing chapter (EXPERT OPINION)" },
          { t: "Usual 8-hourly dosing", ok: false, harm: 30, pit: "full-dose", why: "Extend the gentamicin dosing interval." },
          { t: "No levels needed", ok: false, harm: 25, why: "Gentamicin levels guide dosing." },
          { t: "Add ibuprofen for fever", ok: false, harm: 25, pit: "nephrotox", why: "Gentamicin plus an NSAID is nephrotoxic." }
        ] },
      { type: "choose", tag: "Liver", scene: "<p>A man with <b>cirrhosis</b> needs analgesia and something for sleep.</p>", q: "Safest?", sec: "manage",
        teach: "Liver: paracetamol max 2–3 g/day; avoid sedatives (encephalopathy) and NSAIDs (bleeding, renal failure); lactulose if encephalopathy risk.",
        options: [
          { t: "Paracetamol up to 2–3 g/day; no benzodiazepines or NSAIDs", ok: true, why: "Sedatives precipitate encephalopathy; NSAIDs cause bleeding.", ref: "Renal/hepatic prescribing chapter (EXPERT OPINION)" },
          { t: "Diazepam at night", ok: false, harm: 30, why: "Precipitates encephalopathy." },
          { t: "Ibuprofen", ok: false, harm: 25, pit: "nephrotox", why: "Bleeding and renal failure." },
          { t: "Paracetamol 6 g/day", ok: false, harm: 30, why: "Max 2–3 g/day in liver disease." }
        ] }
    ],
    debrief: `<ul><li><b>Calculate CrCl</b> (Cockcroft–Gault): 78 y, 50 kg, Cr 1.4, female ≈ 26 mL/min.</li>
      <li><b>Metformin stop &lt; 30; nitrofurantoin avoid &lt; 45; enoxaparin 1 mg/kg once daily &lt; 30.</b></li>
      <li><b>Gentamicin:</b> extend interval, levels; avoid NSAIDs.</li>
      <li><b>Liver:</b> paracetamol ≤ 2–3 g/day; no sedatives or NSAIDs.</li></ul>`
  });

  /* ===================== 3. Postoperative pain ===================== */
  add({
    id: "postop-pain-laparotomy-im-pethidine", chapter: "acute-postoperative-pain", chapterTitle: "Acute postoperative pain",
    title: "IM pethidine as needed", teaser: "A 45-year-old, 60 kg, is day 1 after laparotomy. His chart says 'IM pethidine PRN'. He can't cough or walk for pain. Rewrite the plan — and spot the pain that is out of proportion.", specialty: "Surgery", hue: 25, level: 3, diff: 5, band: 6,
    badge: "Scheduled, Multimodal, Oral", diagnosis: "Inadequate postoperative analgesia",
    patient: "Man, 45, 60 kg", setting: "Surgical ward, Mongar",
    vitals: { HR: "104", BP: "142/88", RR: "22", SpO2: "93%" }, start: 60, target: 10,
    decay: { grace: 10, every: 5, drop: 3, why: "Uncontrolled pain causes pneumonia and VTE." },
    objectives: [
      { t: "Assess properly", stages: [3] },
      { t: "Build a multimodal plan", stages: [4, 5] },
      { t: "Safety and red flags", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "prn-im", t: "PRN IM opioid only." },
      { id: "no-monitor", t: "Opioids without monitoring or laxative." }
    ],
    intro: "<p>Day 1 after <b>laparotomy</b>, a 60 kg man on <b>IM pethidine PRN</b> cannot cough or walk.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain at rest and on movement", a: "<b>4/10 at rest, 9/10 on coughing.</b>", k: "key", min: 1, why: "Score at rest and on movement.", sec: "presentation" },
        { t: "Kidney disease, ulcers, asthma", a: "None.", k: "ok", min: 1, why: "Contraindications to NSAIDs.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wound, abdomen, sedation, RR", a: "<b>Clean wound; soft abdomen; alert; RR 22, shallow breathing.</b>", k: "key", min: 1, why: "Exclude leak; monitor sedation and RR.", sec: "invest" }
      ] },
      { type: "tests", q: "Check.", items: [
        { t: "Sedation score, SpO₂", tier: 1, tat: 5, a: "<b>Sedation 0; SpO₂ 93%.</b>", k: "key", why: "Sedation and RR with opioids.", sec: "invest" }
      ] },
      { type: "choose", tag: "Why", q: "Why does this matter?", sec: "patho",
        teach: "Uncontrolled pain → poor coughing, pneumonia, immobility, VTE, chronic pain. Goal: cough, walk.",
        options: [
          { t: "He can't cough or walk — risk of pneumonia and VTE", ok: true, why: "Function is the goal of analgesia.", ref: "Postop pain chapter (EXPERT OPINION)" },
          { t: "Pain after surgery is expected — no change", ok: false, harm: 20, pit: "prn-im", why: "Pain that stops coughing needs treatment." },
          { t: "He just needs more pethidine", ok: false, harm: 20, pit: "prn-im", why: "Scheduled multimodal works better." },
          { t: "Only rest pain matters", ok: false, harm: 15, why: "Score pain on movement too." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "New plan — select all.", sec: "manage",
        teach: "Paracetamol regularly; ibuprofen unless contraindicated; oral IR morphine for moderate–severe pain titrated to function; PCA if not oral; senna with opioids.",
        options: [
          { t: "Regular oral paracetamol", ok: true, why: "Base of multimodal analgesia.", ref: "Postop pain chapter [1] (NICE NG180)" },
          { t: "Regular ibuprofen (no contraindication)", ok: true, why: "Combine analgesic classes." },
          { t: "Oral IR morphine for moderate–severe pain, with senna", ok: true, why: "Titrate to function; laxative with opioids." },
          { t: "Continue IM pethidine PRN alone", ok: false, harm: 25, pit: "prn-im", why: "Scheduled multimodal works better." }
        ] },
      { type: "choose", tag: "Route", q: "On day 2 he is vomiting and can't take tablets; pain severe.", sec: "manage",
        teach: "Oral IR morphine for moderate–severe pain; PCA if not oral; ketamine single dose for severe pain.",
        options: [
          { t: "Morphine PCA with monitoring of sedation and RR", ok: true, why: "PCA if he cannot take oral.", ref: "Postop pain chapter [1] (NICE)" },
          { t: "IM pethidine 4-hourly", ok: false, harm: 20, pit: "prn-im", why: "PCA preferred if not oral." },
          { t: "No analgesia until he can swallow", ok: false, harm: 30, why: "Severe pain needs treatment." },
          { t: "PCA without any monitoring", ok: false, harm: 25, pit: "no-monitor", why: "Monitor sedation and respiratory rate." }
        ] },
      { type: "choose", tag: "Toxicity", q: "Day 3: RR 8, sedation score 3, pinpoint pupils.", sec: "drugs",
        teach: "Naloxone for opioid toxicity; monitor sedation and RR.",
        options: [
          { t: "Stop opioid, oxygen, naloxone; review dose", ok: true, why: "This is opioid toxicity; reverse it.", ref: "Postop pain chapter (EXPERT OPINION)" },
          { t: "Continue PCA", ok: false, harm: 35, pit: "no-monitor", why: "He is opioid toxic; stop the PCA." },
          { t: "Give tramadol instead", ok: false, harm: 25, why: "Still an opioid; treat toxicity first." },
          { t: "Let him sleep", ok: false, harm: 35, pit: "no-monitor", why: "A respiratory rate of 8 is dangerous." }
        ] },
      { type: "choose", tag: "Red flag", scene: "<p>Another patient, day 1 after a <b>tibial fracture fixation</b>, has <b>pain out of proportion</b>, worse on passive stretch, despite morphine.</p>", q: "Think?", sec: "ddx",
        teach: "Pain out of proportion: compartment syndrome (limb), anastomotic leak (fever, peritonism), ischaemia (cold limb).",
        options: [
          { t: "Compartment syndrome — urgent surgical review", ok: true, why: "Pain out of proportion in a limb.", ref: "Postop pain chapter (EXPERT OPINION)" },
          { t: "More morphine", ok: false, harm: 30, why: "Find the cause before more opioid." },
          { t: "Drug-seeking", ok: false, harm: 25, why: "This is red-flag pain, not drug-seeking." },
          { t: "Elevate high and wait", ok: false, harm: 20, why: "This needs urgent surgical review." }
        ] }
    ],
    debrief: `<ul><li><b>Goal:</b> cough and walk; score at rest and on movement.</li>
      <li><b>Regular paracetamol + ibuprofen;</b> oral IR morphine for moderate–severe; PCA if not oral.</li>
      <li><b>Senna</b> with opioids; monitor sedation/RR; naloxone for toxicity.</li>
      <li><b>Pain out of proportion</b> → compartment syndrome, leak, ischaemia.</li></ul>`
  });

  /* ===================== 4. Pressure injuries ===================== */
  add({
    id: "pressure-sacrum-82f-norton8", chapter: "pressure-ulcer", chapterTitle: "Pressure Injuries (Bedsores) — Prevention and Care",
    title: "A red patch that won't blanch", teaser: "An 82-year-old woman with dementia, bed-bound after a stroke and incontinent, has a 3 cm non-blanching red area over the sacrum. Norton 8. Stop it going deeper — and handle the deep one in the next bed.", specialty: "Geriatrics / nursing", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Pressure Off", diagnosis: "Stage 1 pressure injury, high risk",
    patient: "Woman, 82", setting: "Medical ward, Trongsa",
    vitals: { T: "36.8 °C", HR: "82", BP: "128/72", Norton: "8" }, start: 60, target: 10,
    decay: { grace: 10, every: 5, drop: 3, why: "Necrosis can form within 3–4 hours of unrelieved pressure." },
    objectives: [
      { t: "Stage and score", stages: [3] },
      { t: "Off-load and protect", stages: [4, 5] },
      { t: "Deep ulcers and families", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "no-turn", t: "No turning schedule." },
      { id: "abx", t: "Antibiotics without infection." }
    ],
    intro: "<p>An <b>82-year-old</b>, bed-bound after stroke, incontinent, has a <b>3 cm non-blanching sacral redness</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mobility, continence, intake", a: "<b>Bed-bound, urinary incontinence, eats little.</b>", k: "key", min: 1, why: "Immobile, incontinent, undernourished = high risk.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine all bony points.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sacrum, heels, hips", a: "<b>Sacrum: intact non-blanching redness 3 cm; heels red but blanching.</b>", k: "key", min: 1, why: "Inspect all bony points daily.", sec: "presentation" }
      ] },
      { type: "tests", q: "Risk.", items: [
        { t: "Norton score", tier: 1, tat: 5, a: "<b>Norton 8.</b>", k: "key", why: "Norton < 14 = high risk.", sec: "glance" }
      ] },
      { type: "choose", tag: "Stage", q: "Stage?", sec: "overview",
        teach: "Stage 1: intact skin, non-blanchable redness. Stage 2: partial-thickness. Stage 3: into fat. Stage 4: muscle/tendon/bone. Norton < 14 high risk.",
        options: [
          { t: "Stage 1, high risk (Norton 8)", ok: true, why: "Intact non-blanching redness; Norton < 14.", ref: "Pressure injury chapter [1]" },
          { t: "Stage 3", ok: false, harm: 15, why: "The skin is intact, so not stage 3." },
          { t: "Moisture rash only", ok: false, harm: 15, why: "Non-blanching over a bony point." },
          { t: "Low risk", ok: false, harm: 20, pit: "no-turn", why: "A Norton score of 8 is high risk." }
        ] },
      { type: "choose", tag: "Off-load", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Turn ≥ 2-hourly with written schedule, 30° tilt, head of bed low, lift not drag; foam/gel/air overlay; float heels; barrier cream; incontinence care; nutrition.",
        options: [
          { t: "Written 2-hourly turning, 30° tilt, lift with sheet", ok: true, why: "Relieves pressure and shear.", ref: "Pressure injury chapter [1]" },
          { t: "Foam overlay; float heels", ok: true, why: "Support surface for stage 1." },
          { t: "Barrier cream and prompt incontinence care", ok: true, why: "Moisture from incontinence worsens injury." },
          { t: "Head of bed raised high all day", ok: false, harm: 15, why: "Causes shear — keep it low." }
        ] },
      { type: "choose", tag: "Nutrition", q: "Albumin is 30. Nutrition?", sec: "presentation",
        teach: "Nutrition by history and examination (albumin alone unreliable); correct undernutrition, protein supplements.",
        options: [
          { t: "Assess intake clinically; protein supplements and feeding help", ok: true, why: "Albumin alone is unreliable.", ref: "Pressure injury chapter [1]" },
          { t: "Albumin infusion", ok: false, harm: 15, why: "Treat nutrition, not the number." },
          { t: "Nothing — albumin is fine", ok: false, harm: 15, why: "Albumin alone is unreliable." },
          { t: "Fast her to reduce incontinence", ok: false, harm: 25, why: "Undernutrition worsens ulcers." }
        ] },
      { type: "choose", tag: "Deep", scene: "<p>Next bed: a man with spinal injury has a <b>stage 4 sacral ulcer</b> with slough and exposed bone, no cellulitis.</p>", q: "Management?", sec: "manage",
        teach: "Stage 3–4: alternating-air or low-air-loss surface; debride dead tissue; keep moist; antibiotics only for infection/cellulitis/osteomyelitis; surgery (flap) for advanced ulcers.",
        options: [
          { t: "Alternating-air mattress, debridement, moist dressing; surgical (flap) referral", ok: true, why: "This is the plan for an advanced ulcer.", ref: "Pressure injury chapter [1]" },
          { t: "Routine antibiotics", ok: false, harm: 15, pit: "abx", why: "Only for infection/osteomyelitis." },
          { t: "Dry it with a heat lamp", ok: false, harm: 20, why: "Keep wounds moist; heat harms tissue." },
          { t: "Same 2-hourly turning only", ok: false, harm: 15, why: "Stage 4 needs debridement and a specialist surface." }
        ] },
      { type: "choose", tag: "Heel", q: "A stable dry black eschar on a diabetic heel?", sec: "manage",
        teach: "Debride dead tissue — except stable dry heel eschar.",
        options: [
          { t: "Leave the stable dry heel eschar; off-load; check circulation", ok: true, why: "Stable heel eschar is not debrided.", ref: "Pressure injury chapter [1]" },
          { t: "Sharp debridement now", ok: false, harm: 20, why: "Stable dry heel eschar is left alone." },
          { t: "Antibiotics", ok: false, harm: 15, pit: "abx", why: "There is no sign of infection." },
          { t: "Ignore it", ok: false, harm: 15, why: "Off-load the heel and monitor it." }
        ] }
    ],
    debrief: `<ul><li><b>Stage 1</b> = intact non-blanching redness; Norton &lt; 14 high risk.</li>
      <li><b>Turn ≥ 2-hourly</b> (30° tilt), support surface, float heels, barrier cream, nutrition.</li>
      <li><b>Stage 3–4:</b> alternating-air, debride, flap; antibiotics only for infection.</li>
      <li><b>Stable dry heel eschar</b> — leave it.</li></ul>`
  });

  /* ===================== 5. Refeeding syndrome ===================== */
  add({
    id: "refeeding-45kg-pancreatitis-po4", chapter: "nutrition-adult", chapterTitle: "Enteral & Parenteral Nutrition",
    title: "Two weeks without food", teaser: "A 45 kg man with alcohol-related pancreatitis has eaten little for 2 weeks; BMI 17, phosphate 0.6 mmol/L. The junior wants full feeds and TPN today. Feed him — slowly — through the gut.", specialty: "Clinical nutrition", hue: 90, level: 3, diff: 5, band: 6,
    badge: "Start Low, Go Slow", diagnosis: "High refeeding risk in pancreatitis",
    patient: "Man, 48, 45 kg", setting: "Medical ward, JDWNRH",
    vitals: { HR: "98", BP: "112/70", T: "37.2 °C", BMI: "17" }, start: 60, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Refeeding errors cause arrhythmia and heart failure within days." },
    objectives: [
      { t: "Recognise refeeding risk", stages: [3] },
      { t: "Choose route and rate", stages: [4, 5] },
      { t: "Monitor and troubleshoot", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "fast-feed", t: "Feeding too fast." },
      { id: "pn-first", t: "PN when the gut works." }
    ],
    intro: "<p>A <b>45 kg</b> man with <b>alcohol-related pancreatitis</b> has eaten little for <b>2 weeks</b>; <b>phosphate 0.6</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Intake, alcohol, weight loss", a: "<b>Little food for 2 weeks; heavy alcohol; lost 6 kg.</b>", k: "key", min: 1, why: "Starvation and alcohol deplete K, PO₄, Mg, thiamine.", sec: "patho" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Swallow, abdomen, gut function", a: "<b>Safe swallow but early satiety; bowel sounds present; tolerating sips.</b>", k: "key", min: 1, why: "Gut works → enteral.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "K, PO₄, Mg, glucose", tier: 1, tat: 60, a: "<b>K 3.2, PO₄ 0.6, Mg 0.6.</b>", k: "key", why: "Baseline before feeding.", sec: "invest" }
      ] },
      { type: "choose", tag: "Risk", q: "Assessment?", sec: "patho",
        teach: "Refeeding: starvation depletes K, PO₄, Mg, thiamine; carbohydrate → insulin → intracellular shift → hypophosphataemia, arrhythmia, heart failure, Wernicke.",
        options: [
          { t: "High refeeding risk", ok: true, why: "BMI 17, 2 weeks of little intake, low PO₄/K/Mg, alcohol.", ref: "Nutrition chapter [1]" },
          { t: "Low risk — start full feeds", ok: false, harm: 30, pit: "fast-feed", why: "He is high risk; start feeding slowly." },
          { t: "No feeding until pancreatitis resolves", ok: false, harm: 25, why: "Enteral feeding is used in pancreatitis." },
          { t: "Only an IV dextrose drip", ok: false, harm: 25, why: "Dextrose without thiamine risks Wernicke and refeeding." }
        ] },
      { type: "choose", tag: "Route", q: "Route?", sec: "glance",
        teach: "Gut works → enteral (oral supplements, NG). Gut fails > 7 days → PN. Pancreatitis (tolerating) → NG/NJ.",
        options: [
          { t: "Enteral — NG feeding", ok: true, why: "Gut works; enteral is safer and cheaper.", ref: "Nutrition chapter [1]" },
          { t: "TPN via central line today", ok: false, harm: 25, pit: "pn-first", why: "PN when gut works is a pitfall." },
          { t: "Nil by mouth for 2 weeks", ok: false, harm: 25, why: "He is already starved for 2 weeks." },
          { t: "Peripheral PN", ok: false, harm: 20, pit: "pn-first", why: "His gut works, so use it." }
        ] },
      { type: "choose", tag: "Rate", multi: true, q: "Starting regimen — select all.", sec: "manage",
        teach: "Start 10 kcal/kg (5 if extreme); thiamine 200–300 mg/day; replace K, PO₄, Mg; increase over 4–7 days. 45 kg → 450 kcal/day.",
        options: [
          { t: "NG feeds at 450 kcal/day (10 kcal/kg)", ok: true, why: "10 kcal/kg × 45 kg = 450 kcal/day.", ref: "Nutrition chapter [1]" },
          { t: "Thiamine 300 mg/day before feeding", ok: true, why: "Thiamine prevents Wernicke encephalopathy." },
          { t: "Replace phosphate, potassium and magnesium", ok: true, why: "His electrolytes are already low." },
          { t: "Full 30 kcal/kg (1350 kcal) from day 1", ok: false, harm: 30, pit: "fast-feed", why: "Start at 10 kcal/kg, not full feeds." }
        ] },
      { type: "choose", tag: "Monitor", q: "Monitoring?", sec: "invest",
        teach: "Daily weight, fluid balance, glucose 4–6-hourly; K, PO₄, Mg daily for 1 week, then twice weekly.",
        options: [
          { t: "K, PO₄, Mg daily for a week; glucose 4–6-hourly; daily weight and fluid balance", ok: true, why: "Refeeding shifts appear in days.", ref: "Nutrition chapter [1]" },
          { t: "Electrolytes weekly", ok: false, harm: 25, pit: "fast-feed", why: "Daily for the first week." },
          { t: "No monitoring once feeding", ok: false, harm: 30, why: "Electrolytes fall on refeeding." },
          { t: "Only glucose", ok: false, harm: 20, why: "PO₄, K and Mg matter most." }
        ] },
      { type: "choose", tag: "NG check", q: "Before the first feed, how to confirm NG position?", sec: "ddx",
        teach: "Misplaced NG tube: confirm with pH under 5.5 or X-ray before feeding. Head up 30°.",
        options: [
          { t: "Aspirate pH under 5.5, or X-ray; head up 30°", ok: true, why: "Prevents feeding into the lung.", ref: "Nutrition chapter" },
          { t: "Whoosh test with air", ok: false, harm: 25, why: "Unreliable; use pH or X-ray." },
          { t: "He's not coughing, so it's fine", ok: false, harm: 25, why: "Confirm with pH or X-ray." },
          { t: "Feed flat to avoid displacement", ok: false, harm: 20, why: "Feed with the head up 30°." }
        ] }
    ],
    debrief: `<ul><li><b>Starvation + low PO₄/K/Mg + alcohol</b> = high refeeding risk.</li>
      <li><b>Gut works → enteral</b>; PN only if the gut fails &gt; 7 days.</li>
      <li><b>10 kcal/kg</b> (45 kg = 450 kcal), thiamine 200–300 mg, replace electrolytes, increase over 4–7 days.</li>
      <li><b>Electrolytes daily for a week;</b> NG position by pH &lt; 5.5 or X-ray.</li></ul>`
  });
})();
