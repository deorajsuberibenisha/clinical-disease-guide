/* Clinical Quest cases, set 262 (19 Dec 2026, session f75a768b): CONSULTANT band 6 — the approach chapters.
   A tired farmer with weight loss (TB, not a tonic), a tender liver with fever (amoebic abscess), months of antacids
   with dysphagia (endoscopy now), new clubbing in a smoker (chest X-ray), and hiccups for 5 days with vertigo
   (lateral medullary stroke). Every finding, threshold and dose is taken from the named chapter
   (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Fatigue ===================== */
  add({
    id: "fatigue-farmer-3mo-weightloss-cough-tonic", chapter: "fatigue-approach", chapterTitle: "Tiredness and fatigue (approach)",
    title: "Tired for 3 months — wants a vitamin injection", teaser: "A 45-year-old farmer from Samtse has felt tired for 3 months, has lost 5 kg, sweats at night and coughs a little. He asks for a 'tonic' and vitamin injection like his neighbour got.", specialty: "General medicine", hue: 60, level: 3, diff: 5, band: 6,
    badge: "Red Flags Not Tonics", diagnosis: "Prolonged fatigue with red flags — pulmonary TB",
    patient: "Man, 45", setting: "District hospital OPD",
    vitals: { Weight: "-5 kg", Temp: "37.8", Nodes: "cervical, matted", Hb: "10.8" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Undiagnosed TB progresses and spreads to the family." },
    objectives: [
      { t: "Classify and flag", stages: [3, 4] },
      { t: "Work up", stages: [5, 6] },
      { t: "When no cause", stages: [7] }
    ],
    pitfalls: [
      { id: "tonic", t: "Tonics and vitamin injections without a diagnosis." },
      { id: "flags", t: "Missing red flags." }
    ],
    intro: "<p>Three months of tiredness with <b>weight loss, night sweats and cough</b>; he wants a tonic.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, weight, fever/sweats, cough, sleep, mood, alcohol, drugs", a: "<b>3 months; 5 kg lost; night sweats; dry cough; sleeps well; mood fine; ara at festivals; no medicines; brother treated for TB last year.</b>", k: "key", min: 1, why: "Prolonged fatigue with weight loss, sweats and a TB contact.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine fully.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nodes, thyroid, liver, spleen, chest, skin, neurology", a: "<b>Matted right cervical nodes; thyroid normal; no organomegaly; crackles right apex; neurology normal.</b>", k: "key", min: 1, why: "Full examination including nodes, thyroid, liver, spleen.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, ESR, glucose, creatinine, LFT, TSH, HIV; CXR; sputum GeneXpert", tier: 2, tat: 180, a: "<b>Hb 10.8, ESR 78; glucose, renal, LFT, TSH normal; HIV negative; CXR right upper cavity; GeneXpert MTB detected, rifampicin sensitive.</b>", k: "key", why: "Short panel plus targeted TB work-up.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "Classify the fatigue.", sec: "glance",
        teach: "Recent (< 1 month), prolonged (1–6 months), chronic (> 6 months). Prolonged: diabetes, hypothyroidism, sleep disturbance, cancer.",
        options: [
          { t: "Prolonged (1–6 months)", ok: true, why: "Three months is prolonged fatigue.", ref: "Fatigue chapter (Merck)" },
          { t: "Recent", ok: false, harm: 10, why: "Recent fatigue is under a month." },
          { t: "Chronic fatigue syndrome", ok: false, harm: 20, pit: "flags", why: "Chronic is > 6 months, and red flags exist." },
          { t: "Normal tiredness", ok: false, harm: 20, pit: "flags", why: "Weight loss and sweats are red flags." }
        ] },
      { type: "choose", tag: "Red flags", multi: true, q: "Red flags here — select all.", sec: "ddx",
        teach: "Red flags: weight loss, fever/night sweats, lymphadenopathy, weakness, multisystem disease. Weight loss, sweats, nodes → TB, lymphoma, HIV.",
        options: [
          { t: "Weight loss", ok: true, why: "This is a listed red flag for fatigue.", ref: "Fatigue chapter (Merck)" },
          { t: "Night sweats and fever", ok: true, why: "This is a listed red flag for fatigue.", ref: "Fatigue chapter (Merck)" },
          { t: "Lymphadenopathy", ok: true, why: "A listed red flag pointing to TB, lymphoma, HIV.", ref: "Fatigue chapter (Merck)" },
          { t: "Being a farmer", ok: false, harm: 10, why: "Occupation alone isn't a red flag." }
        ] },
      { type: "choose", tag: "Tonic", q: "His request for a tonic and vitamin injection?", sec: "drugs",
        teach: "Avoid 'tonics' and vitamin injections without deficiency; treat iron deficiency with ferrous, depression with fluoxetine if indicated.",
        options: [
          { t: "Decline — no tonics or vitamin injections without a deficiency; treat the cause", ok: true, why: "The chapter advises against tonics.", ref: "Fatigue chapter (expert opinion)" },
          { t: "Give the injection to keep him happy", ok: false, harm: 20, pit: "tonic", why: "Delays diagnosis and has no benefit." },
          { t: "Multivitamin and review in 6 months", ok: false, harm: 25, pit: "tonic", why: "TB would progress during the delay." },
          { t: "Steroids for energy", ok: false, harm: 30, why: "Steroids would worsen TB." }
        ] },
      { type: "choose", tag: "Bhutan", q: "Which causes should you think of in Bhutan?", sec: "populations",
        teach: "In Bhutan think anaemia (heavy periods, worms), TB, hypothyroidism, diabetes, alcohol, depression. Farmer, 3 months, weight loss, cough → TB work-up.",
        options: [
          { t: "Anaemia, TB, hypothyroidism, diabetes, alcohol, depression", ok: true, why: "The chapter's Bhutan list.", ref: "Fatigue chapter (Bhutan note)" },
          { t: "Only depression", ok: false, harm: 15, why: "Organic causes must be excluded first." },
          { t: "Only vitamin deficiency", ok: false, harm: 15, pit: "tonic", why: "That list is far too narrow." },
          { t: "Only chronic fatigue syndrome", ok: false, harm: 15, why: "That's a diagnosis of exclusion after 6 months." }
        ] },
      { type: "choose", tag: "No cause", scene: "<p>A <b>30-year-old</b> teacher is tired for 6 weeks; no red flags; examination and tests normal.</p>", q: "Plan?", sec: "manage",
        teach: "No cause: sleep hygiene, activity, stress management; CBT/graded activity; review in 4–6 weeks. All tests normal, worried: review, explain. Ask about mood.",
        options: [
          { t: "Explain; sleep hygiene, activity, stress management; ask about mood; review in 4–6 weeks", ok: true, why: "The chapter's no-cause plan.", ref: "Fatigue chapter (Merck; expert opinion)" },
          { t: "CT whole body", ok: false, harm: 15, why: "No red flags to justify it." },
          { t: "Vitamin B12 injections", ok: false, harm: 15, pit: "tonic", why: "Not without a proven deficiency." },
          { t: "Tell him it's all in his head", ok: false, harm: 15, why: "Explain and review instead." }
        ] }
    ],
    debrief: `<ul><li>Classify: recent &lt; 1 m, <b>prolonged 1–6 m</b>, chronic &gt; 6 m.</li>
      <li><b>Red flags: weight loss, sweats, nodes, weakness</b> → TB, lymphoma, HIV.</li>
      <li>Bhutan: anaemia, TB, thyroid, diabetes, alcohol, depression.</li>
      <li><b>No tonics or vitamin injections</b> without deficiency; no cause → explain, activity, review 4–6 weeks.</li></ul>`
  });

  /* ===================== 2. Hepatomegaly ===================== */
  add({
    id: "liver-tender-fever-drinker-amoebic", chapter: "hepatomegaly-approach", chapterTitle: "Approach to an enlarged liver (hepatomegaly)",
    title: "A tender enlarged liver with fever", teaser: "A 40-year-old man who drinks bangchang daily has 10 days of fever and right upper abdominal pain that hurts to breathe. His liver is enlarged and very tender. A clinic said 'alcoholic liver' and told him to stop drinking.", specialty: "General medicine / Surgery", hue: 30, level: 3, diff: 5, band: 6,
    badge: "Tender Liver Fever", diagnosis: "Amoebic liver abscess",
    patient: "Man, 40", setting: "Medical ward, regional referral hospital",
    vitals: { Temp: "39.0", HR: "108", "Liver span": "17 cm, tender", Jaundice: "mild" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "A liver abscess can rupture." },
    objectives: [
      { t: "Examine and pattern", stages: [3, 4] },
      { t: "Confirm and treat", stages: [5, 6] },
      { t: "Other patterns", stages: [7] }
    ],
    pitfalls: [
      { id: "alcohol", t: "Labelling every big liver alcoholic." },
      { id: "hepato", t: "Giving hepatotoxins during work-up." }
    ],
    intro: "<p>A drinker with <b>fever and a very tender, enlarged liver</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Alcohol, fever, diarrhoea, travel, dogs, hepatitis risk, drugs/herbs", a: "<b>Bangchang daily; fever 10 days; bloody diarrhoea a month ago; no dog contact; HBsAg status unknown; took traditional herbs and paracetamol 6 g/day.</b>", k: "key", min: 1, why: "Ask alcohol, hepatitis risk, drugs/herbs, travel, dog contact, fever.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Span by percussion, edge, tenderness, spleen, CLD signs, JVP", a: "<b>Liver span 17 cm, smooth, very tender with intercostal tenderness; no spleen; no spider naevi or ascites; JVP normal; reduced breath sounds right base.</b>", k: "key", min: 1, why: "Normal span ~6–12 cm; tender + fever suggests abscess.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "LFT, FBC, ultrasound abdomen, amoebic serology, HBsAg", tier: 2, tat: 120, a: "<b>WBC 18, ALP raised, bilirubin 2.4; ultrasound: single 8 cm right lobe abscess; amoebic serology positive; HBsAg negative.</b>", k: "key", why: "LFT + ultrasound is the core test.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Pattern", q: "Which pattern fits?", sec: "ddx",
        teach: "Edge: smooth/tender (hepatitis, congestion); hard/irregular (cancer); firm/blunt (cirrhosis). Tender + fever → abscess. Bhutan: alcohol, hepatitis B, amoebic abscess, hydatid.",
        options: [
          { t: "Tender liver with fever → liver abscess (amoebic after dysentery)", ok: true, why: "Tender + fever means abscess.", ref: "Hepatomegaly chapter (Merck; Bhutan note)" },
          { t: "Alcoholic fatty liver only", ok: false, harm: 25, pit: "alcohol", why: "Fever and marked tenderness don't fit." },
          { t: "Cirrhosis", ok: false, harm: 15, why: "A firm blunt edge, not acute tenderness." },
          { t: "Metastases", ok: false, harm: 10, why: "A hard irregular edge, not tender fever." }
        ] },
      { type: "choose", tag: "Hepatotoxins", q: "He takes paracetamol 6 g/day and herbs.", sec: "drugs",
        teach: "Avoid hepatotoxins (excess paracetamol, alcohol, unregulated herbal products) while investigating. STANDARD (not in chapter): adult paracetamol maximum 4 g/day, lower in alcohol use.",
        options: [
          { t: "Stop alcohol and herbs; cut paracetamol well below 4 g/day", ok: true, why: "Avoid hepatotoxins while investigating.", ref: "Hepatomegaly chapter (expert opinion)" },
          { t: "Continue — fever needs it", ok: false, harm: 25, pit: "hepato", why: "6 g/day exceeds the safe maximum." },
          { t: "Increase to 10 g/day", ok: false, harm: 30, pit: "hepato", why: "Dangerous hepatotoxic dose." },
          { t: "Add more herbs", ok: false, harm: 20, pit: "hepato", why: "Unregulated herbs are hepatotoxic." }
        ] },
      { type: "choose", tag: "Treat", multi: true, q: "Management — select all.", sec: "manage",
        teach: "Treat the cause: drain or treat abscess; stop alcohol and hepatotoxic drugs. STANDARD (not in chapter): metronidazole for amoebic abscess, then a luminal agent; aspirate if large or failing.",
        options: [
          { t: "Treat the abscess (metronidazole for amoebic — see abscess chapter)", ok: true, why: "Treat the cause; drug details in the linked chapter.", ref: "Hepatomegaly chapter" },
          { t: "Drain if large, failing to respond or about to rupture", ok: true, why: "The chapter says drain or treat the abscess.", ref: "Hepatomegaly chapter (expert opinion)" },
          { t: "Stop alcohol", ok: true, why: "Stopping alcohol is listed management.", ref: "Hepatomegaly chapter" },
          { t: "Discharge with advice only", ok: false, harm: 25, pit: "alcohol", why: "An 8 cm abscess needs treatment." }
        ] },
      { type: "choose", tag: "Hydatid", q: "His brother, a herder with dogs, has a non-tender large liver with a cyst on ultrasound.", sec: "ddx",
        teach: "Hydatid cyst (dogs, livestock) is an important Bhutan cause; hydatid surgery/albendazole.",
        options: [
          { t: "Suspect hydatid cyst — surgery/albendazole referral", ok: true, why: "Dog and livestock contact with a cyst.", ref: "Hepatomegaly chapter (Bhutan note)" },
          { t: "Simple aspiration at the bedside", ok: false, harm: 20, why: "Not listed; surgical referral." },
          { t: "Amoebic abscess", ok: false, harm: 10, why: "Non-tender cyst with dog contact." },
          { t: "Ignore", ok: false, harm: 15, why: "Hydatid cysts need treatment." }
        ] },
      { type: "choose", tag: "Patterns", q: "Which finding suggests right heart failure as the cause?", sec: "populations",
        teach: "Congestion: right heart failure, constrictive pericarditis, Budd–Chiari. Look for raised JVP. Pulsatile liver: tricuspid regurgitation. Small liver doesn't exclude cirrhosis.",
        options: [
          { t: "Smooth tender liver with raised JVP and oedema", ok: true, why: "Congestion with raised JVP.", ref: "Hepatomegaly chapter (Merck)" },
          { t: "Hard irregular liver", ok: false, harm: 10, why: "A hard irregular edge suggests cancer." },
          { t: "Firm blunt edge with spider naevi", ok: false, harm: 10, why: "A firm blunt edge suggests cirrhosis." },
          { t: "Splenomegaly with fever in a kala-azar area", ok: false, harm: 10, why: "That pattern points to infection." }
        ] }
    ],
    debrief: `<ul><li>Measure span by percussion (~6–12 cm); feel edge and tenderness; look for spleen, CLD signs, JVP.</li>
      <li><b>Tender + fever = abscess</b>; hard irregular = cancer; firm blunt = cirrhosis; raised JVP = congestion.</li>
      <li>Bhutan: alcohol, hepatitis B, amoebic abscess, hydatid.</li>
      <li>Stop hepatotoxins (excess paracetamol, alcohol, herbs) during work-up.</li></ul>`
  });

  /* ===================== 3. Cancer warning ===================== */
  add({
    id: "cancer-chukha-antacids-food-sticks", chapter: "cancer-warning-adult", chapterTitle: "Cancer Warning Signs & Early Referral — Adults",
    title: "Four months of antacids", teaser: "A 58-year-old man from Chukha has taken antacids for 4 months for 'gastritis'. He has lost 6 kg and food now sticks in his chest. His fifth clinic visit is for another antacid prescription.", specialty: "General medicine / Gastroenterology", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Dysphagia Means Scope", diagnosis: "Suspected oesophagogastric cancer — urgent endoscopy",
    patient: "Man, 58", setting: "District hospital OPD",
    vitals: { Weight: "-6 kg", Dysphagia: "solids", Hb: "10.2", Visits: "5th" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Stage advances while symptoms are masked." },
    objectives: [
      { t: "Spot the trigger", stages: [3, 4] },
      { t: "Act at this visit", stages: [5, 6] },
      { t: "Other triggers", stages: [7] }
    ],
    pitfalls: [
      { id: "ppi", t: "Repeating antacids/PPI with alarm features." },
      { id: "delay", t: "Routine instead of urgent referral." }
    ],
    intro: "<p>A 58-year-old with <b>dysphagia and 6 kg weight loss</b> after 4 months of antacids.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Dysphagia, weight, vomiting, bleeding, tobacco, doma, alcohol", a: "<b>Solids stick behind the sternum for 6 weeks; 6 kg lost; no haematemesis; black stools once; smokes, chews doma, drinks ara.</b>", k: "key", min: 1, why: "Dysphagia at any age, weight loss; risk habits.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pallor, nodes, abdomen, liver", a: "<b>Pale; left supraclavicular node; epigastric tenderness; liver not enlarged.</b>", k: "key", min: 1, why: "Look for anaemia, nodes, mass, liver.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Endoscopy with biopsy (same week); FBC", tier: 3, tat: 240, a: "<b>Endoscopy: ulcerated mass at the gastro-oesophageal junction; biopsy adenocarcinoma. Hb 10.2.</b>", k: "key", why: "Dysphagia + age + weight loss: same-week endoscopy with biopsy.", sec: "manage" }
      ] },
      { type: "choose", tag: "Trigger", q: "Which trigger applies?", sec: "glance",
        teach: "Dysphagia at any age, or ≥ 55 with weight loss + dyspepsia/reflux/upper abdominal pain → endoscopy. Stomach and oesophageal cancer are leading cancers in Bhutan.",
        options: [
          { t: "Dysphagia at any age — and he's ≥ 55 with weight loss", ok: true, why: "Both triggers for urgent endoscopy are met.", ref: "Cancer warning chapter [1]" },
          { t: "None — it's gastritis", ok: false, harm: 30, pit: "ppi", why: "Dysphagia and weight loss are alarm features." },
          { t: "Only if haematemesis", ok: false, harm: 20, pit: "delay", why: "Dysphagia alone is a trigger." },
          { t: "Only if under 40", ok: false, harm: 15, why: "The trigger is dysphagia at any age." }
        ] },
      { type: "choose", tag: "Antacid", q: "Another antacid course?", sec: "drugs",
        teach: "Avoid masking: do not give repeated PPI/antacid courses to patients with alarm features without endoscopy. Repeated visits for the same complaint are themselves a warning sign.",
        options: [
          { t: "No — no repeated PPI/antacid courses with alarm features before endoscopy", ok: true, why: "The chapter warns against masking.", ref: "Cancer warning chapter (STANDARD)" },
          { t: "Yes, double dose omeprazole for 3 months", ok: false, harm: 25, pit: "ppi", why: "Masks cancer and delays diagnosis." },
          { t: "H. pylori treatment and review in 2 months", ok: false, harm: 20, pit: "delay", why: "Endoscopy must come first." },
          { t: "Antacids plus a tonic", ok: false, harm: 25, pit: "ppi", why: "This is still masking the symptoms." }
        ] },
      { type: "choose", tag: "Refer", multi: true, q: "At this visit — select all.", sec: "manage",
        teach: "Refer or test at the same visit; write 'suspected cancer' and the trigger on the referral. Explain honestly why you are referring; give a date and contact.",
        options: [
          { t: "Same-week endoscopy referral", ok: true, why: "Refer or test at the same visit.", ref: "Cancer warning chapter [1]" },
          { t: "Write 'suspected cancer' and the trigger on the referral", ok: true, why: "This is the listed local adaptation.", ref: "Cancer warning chapter" },
          { t: "Explain honestly; give a date and contact", ok: true, why: "This is the listed communication step.", ref: "Cancer warning chapter (STANDARD)" },
          { t: "Routine referral in 3 months", ok: false, harm: 25, pit: "delay", why: "Stage advances with delay." }
        ] },
      { type: "choose", tag: "Why early", q: "Why does delay matter so much here?", sec: "patho",
        teach: "Delay: symptom ignored or treated without diagnosis → stage advances → cure becomes palliation. Stomach cancer survival in Bhutan reflects late presentation.",
        options: [
          { t: "Stage advances while treated without a diagnosis — cure becomes palliation", ok: true, why: "This is the chapter's rationale for speed.", ref: "Cancer warning chapter" },
          { t: "It doesn't — all cancers are incurable", ok: false, harm: 15, why: "Early stages can be cured." },
          { t: "Only cost matters", ok: false, harm: 10, why: "Survival, not cost, is the issue." },
          { t: "Delay allows antacids to work", ok: false, harm: 20, pit: "ppi", why: "Antacids don't treat cancer." }
        ] },
      { type: "choose", tag: "Other", q: "Which of these is also a suspected-cancer trigger?", sec: "populations",
        teach: "Haemoptysis ≥ 40; visible haematuria ≥ 45; post-menopausal bleeding ≥ 55; breast lump ≥ 30; mouth ulcer > 3 weeks; ≥ 60 with > 5% weight loss in 6 months; persistent hoarseness ≥ 45.",
        options: [
          { t: "A 47-year-old with unexplained visible haematuria", ok: true, why: "Visible haematuria ≥ 45 is a trigger.", ref: "Cancer warning chapter [1]" },
          { t: "A 25-year-old with a 1-week mouth ulcer", ok: false, harm: 10, why: "The trigger is > 3 weeks." },
          { t: "A 35-year-old with haematuria during a proven UTI that cleared", ok: false, harm: 10, why: "Trigger requires no UTI or persistence after treatment." },
          { t: "A 20-year-old with a cold and hoarseness for 3 days", ok: false, harm: 10, why: "Persistent hoarseness ≥ 45." }
        ] }
    ],
    debrief: `<ul><li><b>Dysphagia at any age</b>, or ≥ 55 + weight loss + dyspepsia → urgent endoscopy.</li>
      <li><b>No repeated antacid/PPI courses with alarm features</b>; repeat visits are a warning sign.</li>
      <li>Refer at the same visit; write "suspected cancer" and the trigger.</li>
      <li>Know the others: haemoptysis ≥ 40, haematuria ≥ 45, PMB ≥ 55, breast lump ≥ 30, mouth ulcer &gt; 3 weeks.</li></ul>`
  });

  /* ===================== 4. Clubbing ===================== */
  add({
    id: "clubbing-smoker-58-cough-weight-cxr", chapter: "clubbing-signs", chapterTitle: "Clubbing and Key Clinical Signs",
    title: "New clubbing in a smoker", teaser: "A 58-year-old smoker with 'COPD' has noticed his fingertips look swollen. He has a cough and has lost weight. He has been on inhalers for years.", specialty: "Respiratory medicine", hue: 200, level: 3, diff: 5, band: 6,
    badge: "COPD Doesn't Club", diagnosis: "New clubbing — lung cancer until proven otherwise",
    patient: "Man, 58", setting: "Medical OPD, JDWNRH",
    vitals: { SpO2: "93%", "Nail angle": "> 180°", Weight: "-7 kg", Smoking: "40 pack-years" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Lung cancer advances; earlier diagnosis widens options." },
    objectives: [
      { t: "Confirm clubbing", stages: [3, 4] },
      { t: "Find the cause", stages: [5, 6] },
      { t: "Other signs", stages: [7] }
    ],
    pitfalls: [
      { id: "copd", t: "Attributing clubbing to COPD." },
      { id: "cyan", t: "Relying on cyanosis to detect hypoxaemia." }
    ],
    intro: "<p>A 58-year-old smoker labelled COPD with <b>new clubbing, cough and weight loss</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Onset of finger change, cough, sputum, haemoptysis, weight, TB history, joint pain", a: "<b>Fingers changed over 3 months; worse cough; streaky blood once; 7 kg lost; no past TB; aching wrists and ankles.</b>", k: "key", min: 1, why: "New clubbing with cough and weight loss; joint pain suggests hypertrophic osteoarthropathy.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nail profile angle, depth ratio, sponginess, chest, nodes", a: "<b>Nail profile angle > 180°; phalangeal depth ratio > 1; spongy nail bed; reduced breath sounds right upper zone; right supraclavicular node.</b>", k: "key", min: 1, why: "Angle > 180°, depth ratio > 1, spongy nail bed confirm clubbing.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray now; sputum (TB, bacteria)", tier: 2, tat: 60, a: "<b>CXR: right upper lobe mass with hilar enlargement. Sputum AFB/GeneXpert negative.</b>", k: "key", why: "Chest X-ray now; sputum for TB.", sec: "invest" }
      ] },
      { type: "choose", tag: "Confirm", q: "Which findings confirm clubbing?", sec: "glance",
        teach: "Nail profile angle > 180°; phalangeal depth ratio > 1; spongy nail bed. Curved nails with a normal angle are not clubbing.",
        options: [
          { t: "Angle > 180°, depth ratio > 1, spongy nail bed", ok: true, why: "The chapter's three criteria.", ref: "Clubbing chapter [1]" },
          { t: "Curved nails with a normal angle", ok: false, harm: 10, why: "Not clubbing — angle preserved." },
          { t: "Blue nails", ok: false, harm: 10, why: "Blue nails indicate cyanosis." },
          { t: "One painful swollen finger", ok: false, harm: 10, why: "One painful finger suggests paronychia." }
        ] },
      { type: "choose", tag: "COPD?", q: "Is it from his COPD?", sec: "ddx",
        teach: "COPD alone does not cause clubbing — look for cancer (NOT IN SOURCE). Lung cancer is the commonest cause. Bhutan: bronchiectasis after TB, lung abscess, lung cancer in smokers, cyanotic CHD.",
        options: [
          { t: "No — COPD alone doesn't club; suspect lung cancer", ok: true, why: "New clubbing in a smoker means look for cancer.", ref: "Clubbing chapter [1] (COPD point flagged NOT IN SOURCE)" },
          { t: "Yes — common in COPD", ok: false, harm: 25, pit: "copd", why: "COPD alone doesn't cause clubbing." },
          { t: "Benign hereditary clubbing", ok: false, harm: 15, why: "Hereditary clubbing is from childhood." },
          { t: "Due to the inhalers", ok: false, harm: 15, why: "Inhalers don't cause clubbing." }
        ] },
      { type: "choose", tag: "Causes", multi: true, q: "Causes of clubbing — select all.", sec: "patho",
        teach: "Lung: cancer (commonest), CF, IPF, chronic suppuration. Heart: cyanotic CHD, infective endocarditis. Gut/liver: IBD, cirrhosis. Other: hypertrophic osteoarthropathy, hereditary.",
        options: [
          { t: "Lung cancer, bronchiectasis, lung abscess, empyema", ok: true, why: "These are the listed lung causes.", ref: "Clubbing chapter [1]" },
          { t: "Cyanotic congenital heart disease, infective endocarditis", ok: true, why: "These are the listed heart causes.", ref: "Clubbing chapter [1]" },
          { t: "Inflammatory bowel disease, cirrhosis", ok: true, why: "These are the listed gut and liver causes.", ref: "Clubbing chapter [1]" },
          { t: "Uncomplicated asthma", ok: false, harm: 10, why: "Uncomplicated asthma is not a cause." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment of the clubbing?", sec: "manage",
        teach: "New clubbing → search for the cause; clubbing itself needs no treatment. No treatment for the sign itself.",
        options: [
          { t: "None for the sign — find and treat the cause (refer for lung cancer work-up)", ok: true, why: "The chapter: treat the cause.", ref: "Clubbing chapter [1]" },
          { t: "Steroids for the fingers", ok: false, harm: 15, why: "No treatment for the sign." },
          { t: "Antibiotics for 2 weeks and see", ok: false, harm: 20, pit: "copd", why: "Delays a cancer diagnosis." },
          { t: "More inhalers", ok: false, harm: 20, pit: "copd", why: "Inhalers won't help clubbing." }
        ] },
      { type: "choose", tag: "Cyanosis", scene: "<p>An <b>anaemic woman (Hb 7)</b> with pneumonia has SpO₂ 84% but no visible cyanosis.</p>", q: "Why?", sec: "populations",
        teach: "Cyanosis needs ≥ 5 g/dL deoxygenated Hb; appears only when saturation is below about 85%; may be absent in anaemia despite hypoxaemia.",
        options: [
          { t: "Cyanosis needs ≥ 5 g/dL deoxygenated Hb — anaemia hides it; trust the oximeter", ok: true, why: "The chapter's cyanosis physiology.", ref: "Clubbing chapter [1]" },
          { t: "She isn't hypoxic", ok: false, harm: 25, pit: "cyan", why: "An SpO₂ of 84% is clear hypoxaemia." },
          { t: "The oximeter must be wrong", ok: false, harm: 20, pit: "cyan", why: "Anaemia explains absent cyanosis." },
          { t: "Cyanosis always appears below 95%", ok: false, harm: 15, pit: "cyan", why: "Cyanosis appears only below about 85%." }
        ] }
    ],
    debrief: `<ul><li>Clubbing: <b>angle &gt; 180°, depth ratio &gt; 1, spongy nail bed</b>.</li>
      <li>Lung cancer is the commonest cause; <b>COPD alone doesn't club</b> → chest X-ray now.</li>
      <li>Treat the cause, not the sign.</li>
      <li>Cyanosis needs ≥ 5 g/dL deoxyHb — absent in anaemia despite hypoxaemia.</li></ul>`
  });

  /* ===================== 5. Hiccups ===================== */
  add({
    id: "hiccups-5day-vertigo-lateral-medulla", chapter: "hiccups", chapterTitle: "Hiccups — Persistent and Intractable",
    title: "Hiccups for 5 days — and the room spins", teaser: "A 66-year-old man with hypertension has had hiccups for 5 days. Since yesterday he has vertigo, hoarseness, difficulty swallowing and numbness of the left face. He was given omeprazole for 'gas'.", specialty: "Neurology / Medicine", hue: 250, level: 3, diff: 5, band: 6,
    badge: "Hiccups Plus Neuro", diagnosis: "Persistent hiccups from a lateral medullary (posterior circulation) stroke",
    patient: "Man, 66", setting: "Emergency department, JDWNRH",
    vitals: { BP: "176/98", Glucose: "8.2", Swallow: "unsafe", Nystagmus: "present" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Posterior circulation stroke can progress; aspiration risk." },
    objectives: [
      { t: "Classify and red flag", stages: [3, 4] },
      { t: "Investigate and manage", stages: [5, 6] },
      { t: "Treat the hiccups", stages: [7] }
    ],
    pitfalls: [
      { id: "reflux", t: "Blaming reflux with neurological signs." },
      { id: "dose", t: "Drug dose error." }
    ],
    intro: "<p>Five days of hiccups with <b>vertigo, hoarseness, dysphagia and facial numbness</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Duration, drugs, alcohol, reflux, neuro symptoms", a: "<b>Hiccups 5 days; no new drugs or steroids; no alcohol; no reflux; vertigo, double vision, hoarse voice, choking on fluids, numb left face since yesterday.</b>", k: "key", min: 1, why: "Any neurological symptom → think brainstem stroke.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Full neurological examination, chest, abdomen", a: "<b>Left facial pain/temperature loss, right body pain/temperature loss; left Horner; nystagmus; left ataxia; weak gag; chest and abdomen normal.</b>", k: "key", min: 1, why: "Full neurological examination is essential.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Electrolytes, urea, creatinine, CXR, ECG; MRI brain", tier: 3, tat: 120, a: "<b>Electrolytes and renal normal; CXR clear; ECG sinus; MRI: acute left lateral medullary infarct.</b>", k: "key", why: "Electrolytes, renal, CXR, ECG; MRI brain if neuro signs.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "Classify and flag.", sec: "glance",
        teach: "Transient: minutes–hours. Persistent: > 2 days (48 h). Intractable: > 1 month (Merck) or 2 months. Red flag: any neurological symptom or sign — brainstem stroke (lateral medulla) or tumour.",
        options: [
          { t: "Persistent hiccups with neurological red flags — brainstem stroke", ok: true, why: "Over 48 hours with neurological signs.", ref: "Hiccups chapter (Merck)" },
          { t: "Transient hiccups from reflux", ok: false, harm: 25, pit: "reflux", why: "Five days long, with neurological signs." },
          { t: "Intractable hiccups", ok: false, harm: 10, why: "Intractable is > 1 month." },
          { t: "Anxiety", ok: false, harm: 20, pit: "reflux", why: "Neurological signs need imaging." }
        ] },
      { type: "choose", tag: "Causes", q: "Which group of causes is relevant here?", sec: "ddx",
        teach: "CNS: posterior fossa stroke or tumour, MS, Parkinson's. Also oesophageal, abdominal, thoracic, metabolic (uraemia, low Na/K/Ca), drugs (dexamethasone, benzodiazepines, opioids, chemotherapy).",
        options: [
          { t: "Central nervous system — posterior fossa stroke", ok: true, why: "MRI confirms a medullary infarct.", ref: "Hiccups chapter (Merck)" },
          { t: "Drugs — dexamethasone", ok: false, harm: 10, why: "He has taken no steroids." },
          { t: "Metabolic — uraemia", ok: false, harm: 10, why: "His renal function is normal." },
          { t: "Oesophageal — reflux", ok: false, harm: 15, pit: "reflux", why: "No reflux, and neurological signs are present." }
        ] },
      { type: "choose", tag: "Manage", multi: true, q: "Immediate management — select all.", sec: "manage",
        teach: "Treat the cause (stroke pathway). STANDARD (not in chapter): keep nil by mouth until swallow assessed; stroke unit care.",
        options: [
          { t: "Stroke pathway care (see stroke chapter)", ok: true, why: "The chapter says treat the cause.", ref: "Hiccups chapter (Merck)" },
          { t: "Nil by mouth until swallow assessed", ok: true, why: "STANDARD (not in chapter): weak gag means aspiration risk." },
          { t: "Treat the hiccups with baclofen (helped after stroke in an RCT)", ok: true, why: "Baclofen 10 mg TDS for 5 days stopped post-stroke hiccups in an RCT.", ref: "Hiccups chapter [3]" },
          { t: "Paper bag rebreathing and send home", ok: false, harm: 30, pit: "reflux", why: "A stroke needs admission and care." }
        ] },
      { type: "choose", tag: "Baclofen", q: "Baclofen dose?", sec: "drugs",
        teach: "Baclofen 5–10 mg three times daily (10 mg TDS for 5 days stopped hiccups after stroke in an RCT). NEML has baclofen 10 mg.",
        options: [
          { t: "Baclofen 5–10 mg three times daily", ok: true, why: "This is the chapter's baclofen dose.", ref: "Hiccups chapter [3]" },
          { t: "Baclofen 100 mg three times daily", ok: false, harm: 30, pit: "dose", why: "Tenfold — sedation and respiratory depression." },
          { t: "Baclofen 10 mg once a month", ok: false, harm: 15, pit: "dose", why: "Monthly dosing is far too infrequent." },
          { t: "Baclofen IV push", ok: false, harm: 20, pit: "dose", why: "Oral tablets (NEML 10 mg)." }
        ] },
      { type: "choose", tag: "Alternatives", q: "If baclofen fails?", sec: "populations",
        teach: "Chlorpromazine orally, or IM/IV for severe hiccups — watch BP and sedation. Alternatives: metoclopramide, gabapentin; empiric PPI. Intractable: specialist phrenic nerve block. Paper bag — never plastic.",
        options: [
          { t: "Chlorpromazine (watch BP and sedation), or metoclopramide/gabapentin", ok: true, why: "The chapter's alternatives.", ref: "Hiccups chapter (Merck)" },
          { t: "Plastic bag rebreathing", ok: false, harm: 25, why: "Never rebreathe into a plastic bag." },
          { t: "Phrenic nerve block first-line", ok: false, harm: 15, why: "Specialist option for intractable cases." },
          { t: "Benzodiazepines", ok: false, harm: 15, why: "Benzodiazepines can cause hiccups." }
        ] }
    ],
    debrief: `<ul><li>Persistent &gt; 48 h; intractable &gt; 1–2 months.</li>
      <li><b>Any neurological sign → brainstem stroke/tumour</b>: MRI, stroke care, swallow check.</li>
      <li>Test electrolytes, renal, CXR, ECG; review drugs (dexamethasone, opioids, benzodiazepines).</li>
      <li>Baclofen 5–10 mg TDS; chlorpromazine (BP, sedation); metoclopramide, gabapentin.</li></ul>`
  });
})();
