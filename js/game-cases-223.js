/* Clinical Quest cases, set 223 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — cancer and palliative care.
   Children's end-of-life care, malignant ascites by SAAG, chemotherapy symptoms and neutropenic fever, metastatic cord compression,
   oxygen and escalation to ventilation. Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js)
   and its references; points the chapter marks EXPERT OPINION, STANDARD or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Children's palliative care ===================== */
  add({
    id: "palliative-child-dipg-18kg-home", chapter: "palliative-child", chapterTitle: "Palliative and end-of-life care — infants, children and young people",
    title: "Going home to Haa", teaser: "A 6-year-old, 18 kg, with an inoperable brain tumour is in pain and her parents want to take her home to Haa for her last weeks. Get the morphine right, prepare for seizures and secretions, and plan with the family.", specialty: "Paediatric palliative care", hue: 260, level: 3, diff: 5, band: 6,
    badge: "Comfort, Planned", diagnosis: "End-of-life care for a child with a brain tumour",
    patient: "Girl, 6, 18 kg", setting: "Paediatric ward, JDWNRH",
    vitals: { HR: "112", RR: "24", SpO2: "95%", Pain: "7/10 (FLACC)" }, start: 50, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Uncontrolled pain and unplanned crises cause suffering at home." },
    objectives: [
      { t: "Control pain safely", stages: [3, 4] },
      { t: "Anticipate end-of-life symptoms", stages: [5, 6] },
      { t: "Plan with the family", stages: [7] }
    ],
    pitfalls: [
      { id: "morph-err", t: "Morphine dose error." },
      { id: "no-lax", t: "Opioids without a laxative." }
    ],
    intro: "<p>A 6-year-old, <b>18 kg</b>, with an <b>inoperable brain tumour</b> has headache and pain; her parents want to go home.</p>",
    stages: [
      { type: "history", q: "Ask the child and parents.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain, current medicines", a: "<b>Severe headache despite regular paracetamol; no opioid yet.</b>", k: "key", min: 1, why: "Moderate–severe pain needs morphine.", sec: "manage" },
        { t: "Wishes, place of care", a: "Parents want her at home in Haa; a younger brother at home.", k: "ok", min: 1, why: "Agree preferred place of care and support siblings.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Bladder, bowels, twitching", a: "<b>Not opened bowels 3 days; bladder not palpable; no myoclonus.</b>", k: "key", min: 1, why: "Look for treatable causes of distress: constipation, retention, opioid toxicity.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Only tests that change comfort", tier: 1, tat: 5, a: "<b>No routine bloods needed.</b>", k: "key", why: "Keep tests to those that change comfort or decisions.", sec: "invest" }
      ] },
      { type: "choose", tag: "Start", q: "18 kg, opioid-naive. Starting oral morphine?", sec: "invest",
        teach: "2–11 years: oral morphine 200–300 mcg/kg 4-hourly (max 10 mg/dose). 18 kg → 3.6–5.4 mg 4-hourly. Start lower in children at higher risk.",
        options: [
          { t: "Oral morphine 3.6–5.4 mg (200–300 mcg/kg) 4-hourly, plus regular senna", ok: true, why: "0.2–0.3 mg × 18 kg = 3.6–5.4 mg.", ref: "Palliative child chapter [1]" },
          { t: "Oral morphine 36–54 mg 4-hourly", ok: false, harm: 40, pit: "morph-err", why: "Tenfold error and above the 10 mg max." },
          { t: "Codeine instead", ok: false, harm: 20, why: "Morphine is the opioid for moderate–severe pain." },
          { t: "Morphine without a laxative", ok: false, harm: 20, pit: "no-lax", why: "Always add a regular stimulant laxative." }
        ] },
      { type: "choose", tag: "Convert", scene: "<p>After 3 days she is settled on <b>30 mg oral morphine per 24 h</b> (regular + breakthrough).</p>", q: "Ongoing plan?", sec: "manage",
        teach: "Breakthrough 1/10–1/6 of total daily dose; MR = total ÷ 2 every 12 h; SC infusion = total oral ÷ 3 per 24 h.",
        options: [
          { t: "MR morphine 15 mg 12-hourly; breakthrough 3–5 mg; if she can't swallow, SC 10 mg/24 h", ok: true, why: "30 ÷ 2 = 15; 30 ÷ 10 to ÷ 6 = 3–5; 30 ÷ 3 = 10.", ref: "Palliative child chapter [1]" },
          { t: "MR morphine 30 mg 12-hourly", ok: false, harm: 30, pit: "morph-err", why: "That doubles the daily dose." },
          { t: "SC infusion 30 mg/24 h", ok: false, harm: 35, pit: "morph-err", why: "SC is the oral total ÷ 3 = 10 mg." },
          { t: "Breakthrough 30 mg", ok: false, harm: 35, pit: "morph-err", why: "Breakthrough is 1/10–1/6 = 3–5 mg." }
        ] },
      { type: "choose", tag: "Anticipate", multi: true, q: "Medicines to send home in case — select all.", sec: "manage",
        teach: "Seizures: buccal midazolam 5–9 years 7.5 mg (repeat once after ≥ 10 min). Secretions: glycopyrronium 4 mcg/kg (18 kg ≈ 72 mcg) 3–4 times daily, max 200 mcg/dose. Breathlessness: morphine 25–50% of pain dose.",
        options: [
          { t: "Buccal midazolam 7.5 mg for seizures, repeat once after 10 min", ok: true, why: "7.5 mg is the buccal dose for 5–9 years.", ref: "Palliative child chapter [1]" },
          { t: "Glycopyrronium ~72 mcg (4 mcg/kg) SC 3–4 times daily for secretions", ok: true, why: "4 × 18 = 72 mcg, below 200 mcg max." },
          { t: "Senna daily with the morphine", ok: true, why: "Prevents opioid constipation." },
          { t: "Buccal midazolam 75 mg", ok: false, harm: 40, why: "Tenfold error: the dose is 7.5 mg." }
        ] },
      { type: "choose", tag: "Twitching", q: "A week later she is drowsy with myoclonic twitching.", sec: "ddx",
        teach: "Opioid toxicity: myoclonic twitching, drowsiness — reduce dose. Caution in kidney impairment.",
        options: [
          { t: "Opioid toxicity — reduce the morphine dose and review", ok: true, why: "Twitching and drowsiness signal toxicity.", ref: "Palliative child chapter [1]" },
          { t: "Increase morphine", ok: false, harm: 30, pit: "morph-err", why: "Twitching means too much opioid." },
          { t: "New seizures — add phenytoin", ok: false, harm: 15, why: "Myoclonus with drowsiness is opioid toxicity." },
          { t: "Stop morphine abruptly", ok: false, harm: 20, why: "Reduce, don't stop — pain returns." }
        ] },
      { type: "choose", tag: "Family", q: "Planning with the family?", sec: "populations",
        teach: "Advance Care Plan; preferred place of care and death; support siblings; explain steps after death; bereavement support.",
        options: [
          { t: "Advance Care Plan: place of care and death, who to call, sibling support, what to do after death, bereavement", ok: true, why: "Planning centred on the child and family.", ref: "Palliative child chapter [2]" },
          { t: "Keep her in hospital against their wishes", ok: false, harm: 20, why: "Agree preferred place of care." },
          { t: "Avoid talking about death", ok: false, harm: 20, why: "Explain practical steps after death." },
          { t: "Stop all medicines at discharge", ok: false, harm: 30, why: "Symptom control continues at home." }
        ] }
    ],
    debrief: `<ul><li><b>Oral morphine 200–300 mcg/kg 4-hourly</b> (18 kg: 3.6–5.4 mg) + senna.</li>
      <li><b>Breakthrough 1/10–1/6;</b> MR = total ÷ 2 q12h; SC = oral total ÷ 3.</li>
      <li><b>Anticipate:</b> buccal midazolam (5–9 y 7.5 mg), glycopyrronium 4 mcg/kg.</li>
      <li><b>Myoclonus + drowsiness</b> = opioid toxicity; Advance Care Plan with the family.</li></ul>`
  });

  /* ===================== 2. Malignant ascites ===================== */
  add({
    id: "malignant-ascites-ovary-saag6", chapter: "malignant-ascites", chapterTitle: "Malignant ascites",
    title: "Tense belly, SAAG 6", teaser: "A 55-year-old with ovarian cancer has a tense, painful abdomen and can't eat. Her serum albumin is 30 g/L and ascitic albumin 24 g/L. Diuretics or a drain? The SAAG decides.", specialty: "Palliative oncology", hue: 20, level: 3, diff: 5, band: 6,
    badge: "Let the SAAG Decide", diagnosis: "Malignant ascites from peritoneal carcinomatosis",
    patient: "Woman, 55, ovarian cancer", setting: "Medical ward, JDWNRH",
    vitals: { HR: "102", BP: "118/72", RR: "24", SpO2: "94%" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Tense ascites causes breathlessness and stops eating." },
    objectives: [
      { t: "Calculate and interpret SAAG", stages: [3] },
      { t: "Drain safely", stages: [4] },
      { t: "Other scenarios", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "wrong-rx", t: "Wrong treatment for SAAG." },
      { id: "miss-inf", t: "Missing infected ascites." }
    ],
    intro: "<p>A 55-year-old with <b>ovarian cancer</b> has <b>tense ascites</b>, breathlessness and early satiety.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Symptoms, cancer treatment", a: "<b>Distension, breathlessness, early satiety; last chemotherapy 2 months ago.</b>", k: "key", min: 1, why: "Typical malignant ascites symptoms.", sec: "presentation" },
        { t: "Liver disease, alcohol", a: "None.", k: "ok", min: 1, why: "Cirrhosis causes high-SAAG ascites.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen, JVP, stigmata", a: "<b>Tense ascites; JVP normal; no liver stigmata.</b>", k: "key", min: 1, why: "Excludes heart failure and cirrhosis clues.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Ultrasound; ascitic albumin, cytology, cell count, culture; serum albumin", tier: 2, tat: 120, a: "<b>Serum albumin 30 g/L; ascitic albumin 24 g/L; cytology: adenocarcinoma cells.</b>", k: "key", why: "SAAG and cytology guide management.", sec: "invest" }
      ] },
      { type: "choose", tag: "SAAG", q: "SAAG and meaning?", sec: "patho",
        teach: "SAAG = serum albumin − ascitic albumin. High SAAG (> 11 g/L) = portal hypertension/liver metastases → diuretics. Low SAAG = peritoneal carcinomatosis → drainage.",
        options: [
          { t: "SAAG 6 g/L (30 − 24) — low: peritoneal carcinomatosis; drain", ok: true, why: "30 − 24 = 6 g/L, below the 11 cut-off.", ref: "Malignant ascites chapter (NHS Scotland)" },
          { t: "SAAG 54 — high; diuretics", ok: false, harm: 25, pit: "wrong-rx", why: "SAAG is the difference, not the sum." },
          { t: "SAAG 6 — high; spironolactone", ok: false, harm: 25, pit: "wrong-rx", why: "6 is low; diuretics don't work." },
          { t: "SAAG irrelevant", ok: false, harm: 15, why: "SAAG predicts diuretic response." }
        ] },
      { type: "choose", tag: "Drain", q: "Drainage?", sec: "manage",
        teach: "Paracentesis 1–3 L simple (Japanese guideline); ultrasound-guided at district hospitals; indwelling catheter for frequent drains (not routinely available). Complications: hypotension, infection, leak.",
        options: [
          { t: "Ultrasound-guided paracentesis of 1–3 L; watch for hypotension", ok: true, why: "Simple drainage relieves symptoms.", ref: "Malignant ascites chapter (Japanese guideline)" },
          { t: "Spironolactone and furosemide only", ok: false, harm: 20, pit: "wrong-rx", why: "Low SAAG responds poorly to diuretics." },
          { t: "Fluid restriction alone", ok: false, harm: 15, why: "Drainage relieves symptoms." },
          { t: "Drain 10 L rapidly without monitoring", ok: false, harm: 25, why: "Simple paracentesis is 1–3 L; hypotension risk." }
        ] },
      { type: "choose", tag: "Liver mets", scene: "<p>Another patient with <b>liver metastases</b> has ascites with <b>SAAG 14 g/L</b>.</p>", q: "First line?", sec: "scenarios",
        teach: "Liver metastases, SAAG 14: diuretics (spironolactone ± furosemide).",
        options: [
          { t: "Spironolactone ± furosemide", ok: true, why: "High SAAG responds to diuretics.", ref: "Malignant ascites chapter (EXPERT OPINION)" },
          { t: "Repeated drains only", ok: false, harm: 15, pit: "wrong-rx", why: "Try diuretics first for high SAAG." },
          { t: "Ceftriaxone", ok: false, harm: 15, why: "There is no sign of infection here." },
          { t: "Nothing", ok: false, harm: 20, why: "Diuretics can relieve symptoms." }
        ] },
      { type: "choose", tag: "Fever", q: "After the third drain she has fever and abdominal tenderness.", sec: "drugs",
        teach: "Fever → infection? Ceftriaxone for infected ascites (expert).",
        options: [
          { t: "Tap for cell count and culture; start ceftriaxone for infected ascites", ok: true, why: "Infection is a drainage complication.", ref: "Malignant ascites chapter (EXPERT OPINION)" },
          { t: "Paracetamol only", ok: false, harm: 25, pit: "miss-inf", why: "Fever with tenderness may be infection." },
          { t: "Drain more fluid", ok: false, harm: 20, pit: "miss-inf", why: "Look for infection first." },
          { t: "Increase diuretics", ok: false, harm: 20, pit: "miss-inf", why: "More diuretic doesn't treat infection." }
        ] },
      { type: "choose", tag: "Beyond", multi: true, q: "Longer term — select all.", sec: "populations",
        teach: "Ovarian cancer: chemotherapy may control ascites. Plan drainage frequency; discuss prognosis. Indwelling catheter for frequent drains.",
        options: [
          { t: "Oncology review — chemotherapy may control ovarian ascites", ok: true, why: "Treating the cancer can reduce ascites.", ref: "Malignant ascites chapter" },
          { t: "Plan drainage frequency", ok: true, why: "Anticipate reaccumulation." },
          { t: "Discuss prognosis and goals", ok: true, why: "Malignant ascites signals advanced disease." },
          { t: "Promise the ascites won't return", ok: false, harm: 15, why: "It usually reaccumulates." }
        ] }
    ],
    debrief: `<ul><li><b>SAAG = serum − ascitic albumin;</b> &gt; 11 high.</li>
      <li><b>Low SAAG</b> (carcinomatosis) → paracentesis 1–3 L; <b>high SAAG</b> → spironolactone ± furosemide.</li>
      <li><b>Fever after drains</b> → tap and ceftriaxone.</li>
      <li><b>Oncology,</b> drainage plan, prognosis talk.</li></ul>`
  });

  /* ===================== 3. Chemotherapy symptoms ===================== */
  add({
    id: "chemo-ac-vomiting-day10-fever", chapter: "chemo-symptoms", chapterTitle: "Symptom Care During Chemotherapy",
    title: "Vomiting, then a fever on day 10", teaser: "A 46-year-old from Punakha on AC chemotherapy for breast cancer vomited for 3 days after cycle 1 despite ondansetron alone. Now it's day 10 of cycle 2 and her temperature is 38.4 °C. One problem is planning, the other an emergency.", specialty: "Oncology", hue: 330, level: 3, diff: 5, band: 6,
    badge: "Don't Wait for the Count", diagnosis: "Inadequate HEC prophylaxis; suspected neutropenic sepsis",
    patient: "Woman, 46, breast cancer", setting: "Emergency room, JDWNRH",
    vitals: { T: "38.4 °C", HR: "116", BP: "104/66", RR: "22" }, start: 50, target: 65,
    decay: { grace: 65, every: 4, drop: 4, why: "Neutropenic sepsis can kill within hours." },
    objectives: [
      { t: "Treat neutropenic fever immediately", stages: [3, 4] },
      { t: "Fix the antiemetic plan", stages: [5] },
      { t: "Other chemotherapy problems", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "wait-count", t: "Waiting for the neutrophil count." },
      { id: "weak-cinv", t: "Inadequate antiemetics for HEC." }
    ],
    intro: "<p>A 46-year-old on <b>AC chemotherapy</b> is on <b>day 10 of cycle 2</b> with <b>temperature 38.4 °C</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chemo timing, symptoms", a: "<b>AC cycle 2 ten days ago; rigors this evening; no focus.</b>", k: "key", min: 1, why: "Neutropenic fever usually 7–14 days after chemotherapy; fever may be the only sign.", sec: "presentation" },
        { t: "Cycle 1 vomiting", a: "Vomited 3 days on ondansetron alone.", k: "ok", min: 1, why: "Inadequate HEC prophylaxis.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Line, mouth, chest, skin", a: "<b>Port site clean; mild mucositis; chest clear.</b>", k: "key", min: 1, why: "Look for line infection, pneumonia, mucositis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests (antibiotics must not wait).", items: [
        { t: "Blood cultures, FBC", tier: 1, tat: 60, a: "<b>Neutrophils 0.3 ×10⁹/L.</b>", k: "key", why: "Confirms neutropenia ≤ 0.5.", sec: "manage" }
      ] },
      { type: "choose", tag: "Fever", q: "While the FBC is running?", sec: "glance",
        teach: "Unwell or temperature > 38 °C on chemotherapy → treat as neutropenic sepsis: cultures, IV piperacillin–tazobactam immediately, without waiting for the count.",
        options: [
          { t: "Blood cultures and IV piperacillin–tazobactam now", ok: true, why: "Do not wait for the count.", ref: "Chemo symptoms chapter [2] (NICE)" },
          { t: "Wait for the FBC result", ok: false, harm: 35, pit: "wait-count", why: "Give antibiotics without waiting." },
          { t: "Oral paracetamol and home", ok: false, harm: 35, pit: "wait-count", why: "Neutropenic sepsis is an emergency." },
          { t: "G-CSF instead of antibiotics", ok: false, harm: 30, why: "Antibiotics first; no routine G-CSF." }
        ] },
      { type: "choose", tag: "Confirm", q: "Neutrophils 0.3. What is confirmed?", sec: "manage",
        teach: "Confirm: neutrophils ≤ 0.5 ×10⁹/L with temperature > 38 °C or sepsis signs; risk-stratify — low risk may complete treatment as outpatient.",
        options: [
          { t: "Neutropenic sepsis confirmed; continue IV antibiotics and risk-stratify", ok: true, why: "Neutrophils ≤ 0.5 with fever > 38.", ref: "Chemo symptoms chapter [2]" },
          { t: "Not neutropenic — stop antibiotics", ok: false, harm: 30, why: "0.3 is below the 0.5 threshold." },
          { t: "Discharge on oral ciprofloxacin now", ok: false, harm: 25, why: "She is tachycardic and hypotensive — not low risk." },
          { t: "Start chemotherapy cycle 3", ok: false, harm: 30, why: "Treat the sepsis first; chemo waits." }
        ] },
      { type: "choose", tag: "CINV", q: "Next cycle — antiemetics? (No NK1 antagonist in Bhutan.)", sec: "manage",
        teach: "HEC (AC) without NK1 antagonist: ondansetron + dexamethasone + olanzapine 10 mg before chemotherapy; olanzapine + dexamethasone days 2–4. Olanzapine sedates.",
        options: [
          { t: "Ondansetron + dexamethasone + olanzapine 10 mg before; olanzapine + dexamethasone days 2–4", ok: true, why: "Correct HEC prophylaxis without NK1.", ref: "Chemo symptoms chapter [1] (ASCO)" },
          { t: "Ondansetron alone again", ok: false, harm: 20, pit: "weak-cinv", why: "Failed last time; HEC needs three drugs." },
          { t: "Olanzapine 100 mg", ok: false, harm: 35, why: "Tenfold error: olanzapine is 10 mg." },
          { t: "Aprepitant", ok: false, harm: 10, why: "Aprepitant is not available in Bhutan." }
        ] },
      { type: "choose", tag: "Extravasation", scene: "<p>During a <b>vincristine</b> infusion a patient reports <b>burning and swelling</b> at the cannula.</p>", q: "Action?", sec: "presentation",
        teach: "Extravasation: stop, aspirate, elevate, cold (most) or warm (vinca alkaloids) compress per protocol, oncology review.",
        options: [
          { t: "Stop infusion, aspirate, elevate, warm compress (vinca), call oncology", ok: true, why: "Warm compress for vinca alkaloids.", ref: "Chemo symptoms chapter (STANDARD)" },
          { t: "Continue — it's just a sting", ok: false, harm: 30, why: "Stop the infusion at once." },
          { t: "Flush the cannula hard", ok: false, harm: 25, why: "Flushing spreads the drug into tissue." },
          { t: "Cold compress for vincristine", ok: false, harm: 15, why: "Vinca alkaloids get warm compresses." }
        ] },
      { type: "choose", tag: "Prevent", multi: true, q: "Other supportive measures — select all.", sec: "drugs",
        teach: "Ciprofloxacin prophylaxis when significant neutropenia expected; mouth care with nystatin/fluconazole for thrush; loperamide after infection excluded; senna with vincristine/ondansetron/opioids.",
        options: [
          { t: "Ciprofloxacin prophylaxis when significant neutropenia is expected", ok: true, why: "Fluoroquinolone prophylaxis.", ref: "Chemo symptoms chapter [2] (NICE)" },
          { t: "Mouth care; nystatin or fluconazole for thrush", ok: true, why: "Mouth care treats mucositis and thrush." },
          { t: "Senna with vincristine, ondansetron or opioids", ok: true, why: "Senna prevents drug-induced constipation." },
          { t: "Loperamide before excluding infective diarrhoea", ok: false, harm: 15, why: "Exclude infective diarrhoea first." }
        ] }
    ],
    debrief: `<ul><li><b>Fever &gt; 38 °C on chemo</b> → cultures + IV piperacillin–tazobactam without waiting.</li>
      <li><b>Confirmed</b> if neutrophils ≤ 0.5; risk-stratify.</li>
      <li><b>HEC without NK1:</b> ondansetron + dexamethasone + olanzapine 10 mg.</li>
      <li><b>Vinca extravasation:</b> stop, aspirate, elevate, warm compress.</li></ul>`
  });

  /* ===================== 4. Metastatic cord compression ===================== */
  add({
    id: "mscc-breast-night-pain-legs", chapter: "spinal-cord-tumours", chapterTitle: "Spinal Cord Tumours",
    title: "Night pain, weak legs since yesterday", teaser: "A 52-year-old woman with breast cancer has had thoracic back pain waking her at night for weeks. Since yesterday her legs are weak and she's struggling to pass urine. Hours matter.", specialty: "Oncology", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Dexamethasone Now", diagnosis: "Metastatic spinal cord compression",
    patient: "Woman, 52, breast cancer", setting: "Regional hospital, Gelephu",
    vitals: { HR: "88", BP: "132/80", RR: "16", T: "36.8 °C" }, start: 50, target: 125,
    decay: { grace: 125, every: 4, drop: 4, why: "Deficits may quickly become irreversible." },
    objectives: [
      { t: "Recognise cord compression", stages: [3] },
      { t: "Dexamethasone and MRI", stages: [4, 5] },
      { t: "Other spinal tumour presentations", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "send-home", t: "Sending a patient with leg weakness home." },
      { id: "dex-err", t: "Dexamethasone dose error." }
    ],
    intro: "<p>A 52-year-old with <b>breast cancer</b> has <b>thoracic night pain</b> for weeks and <b>leg weakness since yesterday</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pain pattern, bladder", a: "<b>Thoracic pain waking her, worse straining; hesitancy since yesterday.</b>", k: "key", min: 1, why: "Red-flag pain plus bladder dysfunction.", sec: "presentation" },
        { t: "Cancer history", a: "Breast cancer treated 3 years ago.", k: "ok", min: 1, why: "Known cancer: back pain = metastasis until shown otherwise.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Power, sensory level, bladder", a: "<b>Legs 4/5, brisk reflexes; sensory level T8; bladder palpable.</b>", k: "key", min: 1, why: "Spastic weakness, sensory level and retention = cord compression.", sec: "presentation" }
      ] },
      { type: "tests", q: "Imaging.", items: [
        { t: "MRI whole spine", tier: 3, tat: 120, a: "<b>T8 vertebral metastasis compressing the cord.</b>", k: "key", why: "MRI whole spine is the test.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Assessment?", sec: "presentation",
        teach: "Weakness, sensory level or bladder/bowel loss = cord compression, an emergency. Commonest: extradural metastases (lung, breast, prostate, kidney, thyroid).",
        options: [
          { t: "Metastatic spinal cord compression — emergency", ok: true, why: "Known cancer, night pain, weakness, sensory level, retention.", ref: "Spinal tumours chapter (Merck; NICE NG234)" },
          { t: "Mechanical back pain", ok: false, harm: 30, pit: "send-home", why: "She has red flags and neurological signs." },
          { t: "Guillain–Barré", ok: false, harm: 15, why: "Sensory level and brisk reflexes point to cord." },
          { t: "Review in clinic next week", ok: false, harm: 35, pit: "send-home", why: "Never send new leg weakness home." }
        ] },
      { type: "choose", tag: "Steroid", q: "Dexamethasone?", sec: "drugs",
        teach: "NICE NG234: dexamethasone 16 mg oral (or parenteral equivalent) as soon as possible, then 16 mg daily until surgery or radiotherapy, then reduce gradually to stop.",
        options: [
          { t: "Dexamethasone 16 mg now, then 16 mg daily until definitive treatment, then taper", ok: true, why: "This is the NICE NG234 dose.", ref: "Spinal tumours chapter [2] (NICE NG234)" },
          { t: "Dexamethasone 160 mg", ok: false, harm: 35, pit: "dex-err", why: "Tenfold error: the dose is 16 mg." },
          { t: "Wait for MRI before steroids", ok: false, harm: 25, why: "Give dexamethasone as soon as possible." },
          { t: "Dexamethasone 1.6 mg", ok: false, harm: 25, pit: "dex-err", why: "Tenfold under-dose: 16 mg." }
        ] },
      { type: "choose", tag: "Next", multi: true, q: "Alongside steroids — select all.", sec: "manage",
        teach: "Lie flat if instability suspected until stability assessed; catheterise retention; MRI within 24 h; oncology/spinal surgery for excision and/or radiotherapy.",
        options: [
          { t: "Lie flat until spinal stability is assessed", ok: true, why: "Prevents further damage if unstable.", ref: "Spinal tumours chapter (NICE)" },
          { t: "Catheterise the retained bladder", ok: true, why: "Her bladder is palpable — retention." },
          { t: "Urgent referral for surgery and/or radiotherapy", ok: true, why: "Surgery or radiotherapy is definitive." },
          { t: "Physiotherapy walking exercises today", ok: false, harm: 20, why: "Lie flat until stability assessed." }
        ] },
      { type: "choose", tag: "No cancer", scene: "<p>A <b>60-year-old man</b> has <b>back pain for 2 months waking him</b>; no known cancer, normal neurology.</p>", q: "Next?", sec: "scenarios",
        teach: "Man, 60, back pain 2 months, waking him, no known cancer: MRI; look for primary.",
        options: [
          { t: "MRI spine and look for a primary", ok: true, why: "Night pain is a red flag.", ref: "Spinal tumours chapter (NICE)" },
          { t: "Reassure — mechanical", ok: false, harm: 25, why: "Night pain is biologic pain." },
          { t: "NSAIDs and physiotherapy only", ok: false, harm: 20, why: "Red-flag pain needs imaging." },
          { t: "Dexamethasone 16 mg without imaging", ok: false, harm: 15, why: "No deficit, so image first." }
        ] },
      { type: "choose", tag: "Slow", scene: "<p>A <b>young adult</b> has <b>slowly progressive leg stiffness</b> over a year and a sensory level.</p>", q: "Likely?", sec: "ddx",
        teach: "Young adult, slowly progressive leg stiffness and sensory level: MRI — intramedullary tumour (ependymoma, astrocytoma) or extramedullary meningioma/schwannoma (mostly benign).",
        options: [
          { t: "MRI — intramedullary tumour or extradural/intradural benign tumour (meningioma, schwannoma)", ok: true, why: "Slow progression suggests a primary tumour.", ref: "Spinal tumours chapter (Merck)" },
          { t: "Multiple sclerosis — no imaging needed", ok: false, harm: 20, why: "A sensory level needs MRI." },
          { t: "Functional disorder", ok: false, harm: 20, why: "Sensory level is organic." },
          { t: "Metastases — palliative care only", ok: false, harm: 20, why: "Young, slow — often benign and treatable." }
        ] }
    ],
    debrief: `<ul><li><b>Cancer + night back pain + weakness/sensory level/retention</b> = cord compression.</li>
      <li><b>Dexamethasone 16 mg now,</b> then 16 mg daily; taper after definitive treatment.</li>
      <li><b>MRI whole spine,</b> lie flat, catheter, surgery/radiotherapy.</li>
      <li><b>Never send new leg weakness home.</b></li></ul>`
  });

  /* ===================== 5. Oxygen and escalation ===================== */
  add({
    id: "oxygen-pneumonia-rr34-ph722", chapter: "oxygen-therapy", chapterTitle: "Oxygen Therapy and Ventilation Basics",
    title: "Not enough oxygen", teaser: "A 58-year-old with pneumonia is on a mask at high flow but his SpO₂ is 86%, RR 34, and the gas shows pH 7.22, PaCO₂ 58. At the same hospital a 9-month-old is grunting at SpO₂ 86%. Oxygen is a drug — know when it isn't enough.", specialty: "Critical care", hue: 190, level: 3, diff: 5, band: 6,
    badge: "Escalate Early", diagnosis: "Respiratory failure needing ventilatory support",
    patient: "Man, 58, pneumonia", setting: "Medical ward, JDWNRH",
    vitals: { SpO2: "86% on mask", RR: "34", HR: "124", BP: "108/70" }, start: 50, target: 20,
    decay: { grace: 20, every: 4, drop: 4, why: "Delaying ventilation until he is in extremis raises mortality." },
    objectives: [
      { t: "Recognise failure of oxygen", stages: [3] },
      { t: "Escalate", stages: [4] },
      { t: "Children, COPD and long-term oxygen", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "late", t: "Escalating late." },
      { id: "kid-flow", t: "Wrong paediatric flow." }
    ],
    intro: "<p>A 58-year-old with <b>pneumonia</b> on mask oxygen has <b>SpO₂ 86%, RR 34</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Course, lung disease", a: "<b>Worse over 6 hours; no COPD; increasingly drowsy.</b>", k: "key", min: 1, why: "Rising CO₂ causes drowsiness.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Work of breathing, consciousness", a: "<b>Accessory muscles; confused; cyanosed.</b>", k: "key", min: 1, why: "Adult signs: RR > 30, accessory muscles, confusion, cyanosis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ABG", tier: 2, tat: 15, a: "<b>pH 7.22, PaCO₂ 58 mmHg, PaO₂ 52 mmHg.</b>", k: "key", why: "ABG when ventilation is considered.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Interpretation?", sec: "patho",
        teach: "Escalate when RR > 30, SpO₂ not > 90% despite high-flow/NIV, pH < 7.25, PaCO₂ > 50 → ventilation. Hypoxaemic and ventilatory failure together.",
        options: [
          { t: "Combined hypoxaemic and ventilatory failure — oxygen alone is not enough", ok: true, why: "SpO₂ 86%, RR 34, pH 7.22, PaCO₂ 58.", ref: "Oxygen chapter [3]" },
          { t: "Increase mask flow and recheck tomorrow", ok: false, harm: 30, pit: "late", why: "He meets escalation criteria now." },
          { t: "Anxiety — sedate", ok: false, harm: 35, why: "Sedation worsens ventilatory failure." },
          { t: "Probe error", ok: false, harm: 20, why: "The ABG confirms true hypoxaemia." }
        ] },
      { type: "choose", tag: "Escalate", q: "Now?", sec: "manage",
        teach: "Escalate to high-flow, NIV or intubation when oxygenation/ventilation fail or the airway is at risk — early, not in extremis. Confused with high CO₂ → intubation likely.",
        options: [
          { t: "Call ICU now for NIV/intubation (confusion and pH 7.22 favour intubation)", ok: true, why: "Escalate early, not in extremis.", ref: "Oxygen chapter [3]" },
          { t: "Wait until SpO₂ is below 80%", ok: false, harm: 30, pit: "late", why: "Escalate early, not in extremis." },
          { t: "Nebulised salbutamol only", ok: false, harm: 20, why: "Doesn't treat respiratory failure." },
          { t: "Transfer to general ward bed", ok: false, harm: 25, pit: "late", why: "He needs ICU, not a ward bed." }
        ] },
      { type: "choose", tag: "Child", scene: "<p>A <b>9-month-old</b> with pneumonia at a BHU has <b>RR 68, grunting, SpO₂ 86%</b>.</p>", q: "Oxygen?", sec: "presentation",
        teach: "Child: oxygen if SpO₂ < 90%; nasal prongs (preferred) low 0.5, moderate 0.5–1, high 1–2 L/min to keep SpO₂ > 90%; refer; cyanosed despite high flow → transfer for assisted ventilation.",
        options: [
          { t: "Nasal prongs 1 L/min, titrate to SpO₂ > 90%; refer; transfer for ventilation if still cyanosed on high flow", ok: true, why: "These are the IMNCI flows and target.", ref: "Oxygen chapter [1] (IMNCI 2024)" },
          { t: "Nasal prongs 10 L/min", ok: false, harm: 30, pit: "kid-flow", why: "Child prongs are 0.5–2 L/min." },
          { t: "No oxygen until referral", ok: false, harm: 30, why: "SpO₂ < 90% needs oxygen now." },
          { t: "Target SpO₂ 80%", ok: false, harm: 20, why: "The child target is SpO₂ above 90%." }
        ] },
      { type: "choose", tag: "Pitfalls", multi: true, q: "Oxygen pitfalls — select all true.", sec: "ddx",
        teach: "Carbon monoxide: SpO₂ falsely normal — give oxygen anyway. Cyanotic heart disease: SpO₂ barely rises. Poor probe signal: check waveform. Power cut: switch to cylinder.",
        options: [
          { t: "CO poisoning: SpO₂ falsely normal — give oxygen anyway", ok: true, why: "Oximeter misreads carboxyhaemoglobin.", ref: "Oxygen chapter [2]" },
          { t: "Cyanotic heart disease: SpO₂ barely rises with oxygen", ok: true, why: "A right-to-left shunt limits response." },
          { t: "Power cut: switch to cylinder; keep a full one ready", ok: true, why: "Concentrators need power." },
          { t: "Normal SpO₂ always excludes CO poisoning", ok: false, harm: 25, why: "SpO₂ is falsely normal in CO." }
        ] },
      { type: "choose", tag: "LTOT", scene: "<p>A man with <b>COPD</b> has resting <b>SpO₂ 87%</b> (PaO₂ 54 mmHg) when stable.</p>", q: "Long-term oxygen?", sec: "manage",
        teach: "Long-term oxygen: resting PaO₂ ≤ 55 mmHg or SpO₂ ≤ 88% (or 56–59/89% with cor pulmonale, PH or polycythaemia); ≥ 15 h/day improves survival. No smoking or flames near oxygen.",
        options: [
          { t: "Long-term oxygen ≥ 15 h/day; no smoking or flames", ok: true, why: "PaO₂ ≤ 55 qualifies; ≥ 15 h improves survival.", ref: "Oxygen chapter [2]" },
          { t: "Oxygen only when breathless", ok: false, harm: 15, why: "≥ 15 h/day improves survival." },
          { t: "Not eligible", ok: false, harm: 20, why: "PaO₂ 54 mmHg qualifies for LTOT." },
          { t: "Fine to smoke with oxygen on", ok: false, harm: 30, why: "Smoking near oxygen is a fire risk." }
        ] }
    ],
    debrief: `<ul><li><b>Escalate</b> when RR &gt; 30, SpO₂ not &gt; 90% despite support, pH &lt; 7.25, PaCO₂ &gt; 50 — early.</li>
      <li><b>Child:</b> prongs 0.5–2 L/min, target &gt; 90%; cyanosed on high flow → ventilation.</li>
      <li><b>CO poisoning:</b> SpO₂ falsely normal — oxygen anyway.</li>
      <li><b>LTOT:</b> PaO₂ ≤ 55 / SpO₂ ≤ 88%, ≥ 15 h/day.</li></ul>`
  });
})();
