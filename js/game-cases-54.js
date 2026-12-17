/* Clinical Quest cases, set 54 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   lung abscess, pneumocystis pneumonia, otogenic brain abscess, glandular fever, scarlet fever.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Lung abscess ===================== */
  add({
    id: "lung-abscess-trashigang", chapter: "lung-abscess-adult", chapterTitle: "Lung abscess — adults",
    title: "Foul sputum after a fit", teaser: "Two weeks after a seizure, a heavy drinker is coughing up foul-smelling sputum and sweating at night. The film shows a cavity with a fluid level. Is it TB — and how long do antibiotics need?", specialty: "Medicine", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Weeks, Not Days", diagnosis: "Aspiration lung abscess",
    patient: "Man, 52 years, heavy drinker", setting: "District hospital, Trashigang",
    vitals: { Temp: "38.9 °C", Pulse: "108", RR: "24", SpO2: "94%" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise an aspiration lung abscess and exclude TB", stages: [3] },
      { t: "Treat with anaerobic cover for long enough", stages: [4] },
      { t: "Know what to do if it doesn't settle", stages: [6] }
    ],
    pitfalls: [
      { id: "short-course", t: "A 7-day course." },
      { id: "assume-tb", t: "Starting TB treatment without evidence." },
      { id: "dose-error", t: "Dose errors." }
    ],
    intro: "<p>A 52-year-old who drinks heavily <b>had a seizure two weeks ago</b>. Since then: fever, night sweats and a cough with <b>foul-smelling sputum</b>. His teeth are poor.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Reason to aspirate", a: "<b>Seizure while drunk two weeks ago.</b>", k: "key", why: "Aspiration of mouth bacteria.", sec: "patho" },
        { t: "Sputum", a: "<b>Large amounts, foul-smelling, sometimes blood-streaked.</b>", k: "key", why: "Anaerobic infection.", sec: "presentation" },
        { t: "TB contact, weight loss", a: "Weight loss 3 kg; no contact.", k: "key", why: "TB is the key mimic.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Teeth", a: "<b>Severe periodontal disease.</b>", k: "key", why: "Source of anaerobes.", sec: "presentation" },
        { t: "Chest", a: "<b>Dull with bronchial breathing at the right base.</b>", k: "key", why: "Consolidation around the abscess.", sec: "presentation" },
        { t: "Fingers", a: "No clubbing.", k: "ok", why: "Chronic suppuration.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>5 cm thick-walled cavity with an air–fluid level, right lower lobe.</b>", k: "key", why: "Confirms an abscess.", sec: "glance" },
        { t: "Sputum AFB and GeneXpert", tier: 2, tat: 240, a: "<b>Negative.</b>", k: "key", why: "Excludes TB as far as possible.", sec: "ddx" },
        { t: "Glucose, HIV", tier: 1, tat: 20, a: "Normal; negative.", k: "ok", why: "Risk factors.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Foul sputum after a seizure, dependent-segment cavity with fluid level, GeneXpert negative.", sec: "glance",
        teach: "A lung abscess usually follows aspiration of mouth bacteria in someone with poor teeth and a reason to aspirate (drink, seizure, stroke, anaesthetic). X-ray: thick-walled cavity with an air–fluid level in a dependent segment. Check sputum AFB and GeneXpert.",
        options: [
          { t: "Aspiration lung abscess (TB tests negative)", ok: true, why: "Classic setting, sputum and X-ray.", ref: "Merck; chapter" },
          { t: "Pulmonary TB — start HRZE", ok: false, harm: 20, pit: "assume-tb", why: "GeneXpert is negative; the picture fits aspiration." },
          { t: "Lung cancer — refer and no antibiotics", ok: false, harm: 20, why: "Treat infection; reimage if not settling." },
          { t: "Simple pneumonia — 5 days of amoxicillin", ok: false, harm: 20, pit: "short-course", why: "A cavity needs weeks of treatment." }
        ] },
      { type: "choose", tag: "Treat", q: "Admitted. Antibiotics and duration?", sec: "manage", heal: 15,
        teach: "Beta-lactam/beta-lactamase inhibitor or Bhutan NEML option: IV ampicillin 1 g 6-hourly + metronidazole 500 mg IV 8-hourly (or ceftriaxone + metronidazole); switch to oral amoxicillin–clavulanate when afebrile and stable; continue until the X-ray shows resolution — usually 3–6 weeks or more. The STG's 7-day course is too short for a cavity.",
        options: [
          { t: "IV ampicillin 1 g 6-hourly + metronidazole 500 mg 8-hourly, then oral coamoxiclav until the X-ray clears (3–6 weeks)", ok: true, why: "Anaerobic cover for long enough to sterilise the wall.", ref: "Merck; chapter" },
          { t: "Seven days of amoxicillin and stop", ok: false, harm: 25, pit: "short-course", why: "Short courses relapse — the wall is poorly perfused." },
          { t: "Metronidazole 5 g IV 8-hourly", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — 500 mg." },
          { t: "Urgent surgical resection first", ok: false, harm: 15, why: "Most settle with antibiotics." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a lung abscess need weeks of antibiotics?", sec: "patho",
        teach: "The abscess wall is thick and poorly perfused, so antibiotics take weeks to sterilise it — short courses relapse.",
        options: [
          { t: "The thick, poorly perfused wall keeps bacteria out of the antibiotic's reach", ok: true, why: "Explains treating until the film clears.", ref: "Merck" },
          { t: "The bacteria are always resistant", ok: false, why: "Penetration, not resistance, is the issue." },
          { t: "It's really TB", ok: false, why: "GeneXpert was negative; aspiration fits." },
          { t: "It doesn't — 5 days is enough", ok: false, harm: 10, why: "Short courses relapse in lung abscess." }
        ] },
      { type: "choose", tag: "Day 10", q: "Day 10: still febrile, cavity unchanged.", sec: "manage",
        teach: "No improvement in 7–10 days: re-image (CT), bronchoscopy, review cultures; think TB, cancer, foreign body, fungi; drain any empyema; consider percutaneous or endoscopic drainage. Refer.",
        options: [
          { t: "Refer for CT and bronchoscopy; repeat cultures; consider empyema, tumour, foreign body or TB; drainage", ok: true, why: "Non-resolution needs a reason.", ref: "Merck; chapter" },
          { t: "Keep the same antibiotics another month", ok: false, harm: 15, why: "Look for a cause at 7–10 days." },
          { t: "Stop antibiotics", ok: false, harm: 25, why: "He is still infected — keep treating." },
          { t: "Start empirical antifungals only", ok: false, harm: 10, why: "Investigate the cause first." }
        ] }
    ],
    debrief: `<ul><li><b>Aspiration + poor teeth</b> → foul sputum; cavity with fluid level in a dependent segment.</li>
      <li><b>Exclude TB</b> (AFB, GeneXpert).</li>
      <li><b>IV ampicillin + metronidazole</b> (or co-amoxiclav), then oral until the film clears — usually 3–6 weeks.</li>
      <li><b>Not settling at 7–10 days:</b> CT, bronchoscopy, think tumour, foreign body, empyema.</li></ul>`
  });

  /* ===================== 2. Pneumocystis pneumonia ===================== */
  add({
    id: "pjp-new-hiv-gelephu", chapter: "pneumocystis-pneumonia", chapterTitle: "Pneumocystis Pneumonia (PJP / PCP)",
    title: "Breathless walking to the toilet", teaser: "A young man has had a dry cough and fever for three weeks. At rest his saturation is 93%; after a short walk it is 84%. His HIV test is positive today. Don't wait for a confirmed diagnosis.", specialty: "Medicine", hue: 260, level: 3, diff: 3, band: 3,
    badge: "Treat on Suspicion", diagnosis: "Pneumocystis pneumonia in newly diagnosed HIV",
    patient: "Man, 34 years, 55 kg", setting: "District hospital, Gelephu",
    vitals: { Temp: "38.2 °C", Pulse: "112", RR: "28", SpO2: "91% (84% on walking)" }, start: 45, target: 145,
    objectives: [
      { t: "Suspect PJP from the setting and exertional desaturation", stages: [3] },
      { t: "Dose co-trimoxazole by weight and add steroids when hypoxic", stages: [4] },
      { t: "Start ART at the right time and prevent recurrence", stages: [6] }
    ],
    pitfalls: [
      { id: "wait-confirm", t: "Waiting for confirmation." },
      { id: "dose-error", t: "Co-trimoxazole dose errors." },
      { id: "no-steroid", t: "No steroids when hypoxic." }
    ],
    intro: "<p>A 34-year-old (55 kg) has 3 weeks of <b>dry cough, fever and worsening breathlessness</b>. His <b>HIV test is positive</b> today; he has oral thrush.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pace of illness", a: "<b>Slowly worse over 3 weeks; now breathless walking to the toilet.</b>", k: "key", why: "Subacute, exertional.", sec: "presentation" },
        { t: "Sputum", a: "<b>Dry cough.</b>", k: "key", why: "Typical of PJP.", sec: "presentation" },
        { t: "Prophylaxis or ART", a: "None — new diagnosis.", k: "ok", why: "At risk.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Mouth", a: "<b>Oral thrush.</b>", k: "key", why: "Marker of low CD4.", sec: "presentation" },
        { t: "Chest", a: "<b>Few crackles; looks worse than he sounds.</b>", k: "key", why: "Signs are often minimal.", sec: "presentation" },
        { t: "Walk test", a: "<b>SpO₂ falls 91% → 84%.</b>", k: "key", why: "Desaturation on walking.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "<b>Bilateral perihilar haze.</b>", k: "key", why: "Typical (normal in 20–30%).", sec: "glance" },
        { t: "CD4", tier: 3, tat: 1440, a: "Pending (likely < 200).", k: "ok", why: "Risk confirmation.", sec: "invest" },
        { t: "Sputum GeneXpert", tier: 2, tat: 240, a: "Negative.", k: "key", why: "TB is the main alternative.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "New HIV, thrush, dry cough, exertional desaturation, perihilar haze, GeneXpert negative.", sec: "glance",
        teach: "Progressive breathlessness, dry cough and fever over days–weeks, with oxygen falling on exertion, in someone with HIV (CD4 < 200), a transplant, blood cancer or long-term steroids = suspect PJP. Start treatment early when suspicion is high — do not wait for confirmation.",
        options: [
          { t: "Pneumocystis pneumonia — treat now", ok: true, why: "Typical setting and exertional desaturation.", ref: "Merck" },
          { t: "Wait for induced sputum confirmation before treating", ok: false, harm: 25, pit: "wait-confirm", why: "Start early when suspicion is high." },
          { t: "Community pneumonia — amoxicillin", ok: false, harm: 20, why: "Doesn't treat Pneumocystis." },
          { t: "Anxiety-related breathlessness", ok: false, harm: 25, why: "He desaturates — this is lung disease." }
        ] },
      { type: "choose", tag: "Treat", q: "55 kg, SpO₂ 91% on air.", sec: "manage", heal: 20,
        teach: "Co-trimoxazole: trimethoprim 15–20 mg/kg/day (+ sulfamethoxazole 75–100 mg/kg/day), divided 6–8-hourly, for 21 days. 55 kg → TMP 825–1,100 mg/day, e.g. two 960 mg tablets (160 mg TMP each) three times daily = 960 mg TMP/day. Steroids (prednisone tapered over 21 days) if PaO₂ < 70 mmHg or SpO₂ < 92% on air. Oxygen.",
        options: [
          { t: "Co-trimoxazole two 960 mg tablets TDS for 21 days + tapering prednisolone + oxygen", ok: true, why: "Weight-based dose; steroids because SpO₂ < 92%.", ref: "Merck; Kim 2026" },
          { t: "Co-trimoxazole 960 mg once daily", ok: false, harm: 25, pit: "dose-error", why: "Only 160 mg trimethoprim a day — far below 15–20 mg/kg/day." },
          { t: "Co-trimoxazole without steroids", ok: false, harm: 15, pit: "no-steroid", why: "SpO₂ < 92% — add steroids." },
          { t: "Treat for 5 days", ok: false, harm: 20, why: "PJP treatment lasts 21 days." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does he desaturate so much on walking?", sec: "patho",
        teach: "Weak cell-mediated immunity lets Pneumocystis multiply in the alveoli; alveolar inflammation impairs gas exchange — hypoxaemia, worse on exertion.",
        options: [
          { t: "Alveolar inflammation blocks gas exchange, unmasked by exercise", ok: true, why: "This explains the walk test.", ref: "Merck" },
          { t: "Anaemia", ok: false, why: "The lungs are the problem." },
          { t: "Airway obstruction", ok: false, why: "The alveoli are affected." },
          { t: "Heart failure", ok: false, why: "Alveolar infection explains it." }
        ] },
      { type: "choose", tag: "ART", q: "Improving on day 5. ART and prevention?", sec: "manage",
        teach: "HIV: start ART within 2 weeks of PJP diagnosis. Co-trimoxazole prophylaxis after treatment (previous PJP, CD4 < 100, or 100–200 with detectable viral load), per the national HIV programme.",
        options: [
          { t: "Start ART within 2 weeks; co-trimoxazole prophylaxis after treatment; link to the HIV programme", ok: true, why: "Restores immunity and prevents recurrence.", ref: "Merck" },
          { t: "Delay ART for 6 months", ok: false, harm: 20, why: "ART should start within 2 weeks." },
          { t: "No prophylaxis after 21 days", ok: false, harm: 20, why: "Secondary prophylaxis prevents recurrence." },
          { t: "Stop co-trimoxazole now that he is better", ok: false, harm: 20, why: "Complete the full 21 days." }
        ] }
    ],
    debrief: `<ul><li><b>Suspect PJP:</b> HIV CD4 &lt; 200, steroids, transplant; dry cough, desaturation on walking.</li>
      <li><b>Treat on suspicion:</b> TMP 15–20 mg/kg/day (co-trimoxazole) 6–8-hourly × 21 days.</li>
      <li><b>Steroids</b> if PaO₂ &lt; 70 or SpO₂ &lt; 92% on air.</li>
      <li><b>ART within 2 weeks;</b> co-trimoxazole prophylaxis afterwards.</li></ul>`
  });

  /* ===================== 3. Brain abscess ===================== */
  add({
    id: "brain-abscess-ear-pemagatshel", chapter: "brain-abscess", chapterTitle: "Brain Abscess — adults & children",
    title: "Years of ear discharge", teaser: "A 15-year-old has had a smelly ear for years. Now ten days of headache and vomiting, and he walks like he's drunk. A lumbar puncture tray is on the trolley — and it could kill him.", specialty: "Paediatrics", hue: 280, level: 3, diff: 3, band: 3,
    badge: "Ear, Headache, Ataxia — Think Abscess", diagnosis: "Otogenic cerebellar abscess",
    patient: "Boy, 15 years, 45 kg", setting: "District hospital, Pemagatshel",
    vitals: { Temp: "37.9 °C", Pulse: "64", BP: "132/84", GCS: "14" }, start: 45, target: 145,
    objectives: [
      { t: "Suspect a brain abscess from the source and signs", stages: [3] },
      { t: "Avoid LP; start ceftriaxone + metronidazole by weight; refer", stages: [4] },
      { t: "Know duration, steroids and seizures", stages: [6] }
    ],
    pitfalls: [
      { id: "lp", t: "Lumbar puncture with a possible mass." },
      { id: "dose-error", t: "Dose errors." },
      { id: "routine-dex", t: "Routine dexamethasone." }
    ],
    intro: "<p>A 15-year-old (45 kg) with <b>years of foul ear discharge</b> has <b>10 days of headache and vomiting</b>. Now he is <b>unsteady</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Ear", a: "<b>Smelly discharge from the right ear for years.</b>", k: "key", why: "Otogenic source.", sec: "presentation" },
        { t: "Headache pattern", a: "<b>Progressive; worse in the morning with vomiting.</b>", k: "key", why: "Raised pressure.", sec: "presentation" },
        { t: "Seizures", a: "None.", k: "ok", why: "Common in abscess.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Cerebellar signs", a: "<b>Right-sided ataxia, nystagmus.</b>", k: "key", why: "Cerebellar lesion — near the ear.", sec: "presentation" },
        { t: "Fundi", a: "<b>Blurred disc margins.</b>", k: "key", why: "Raised intracranial pressure.", sec: "presentation" },
        { t: "Neck", a: "No stiffness.", k: "ok", why: "Ventricular rupture sign.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Contrast CT (referral)", tier: 3, tat: 240, a: "<b>Ring-enhancing right cerebellar lesion.</b>", k: "key", why: "Typical abscess.", sec: "glance" },
        { t: "Blood cultures", tier: 2, tat: 2880, a: "Taken.", k: "key", why: "Before antibiotics.", sec: "manage" },
        { t: "Lumbar puncture", tier: 2, tat: 60, a: "<b>Not done — mass lesion.</b>", k: "harm", why: "LP with a mass risks herniation.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Chronic ear discharge, headache, vomiting, ataxia, papilloedema.", sec: "glance",
        teach: "The classic triad (headache, fever, focal deficit) is present in only some patients; headache is the commonest symptom. Most abscesses spread from ears, sinuses or teeth. No lumbar puncture if a mass is possible.",
        options: [
          { t: "Otogenic cerebellar abscess — no LP; urgent imaging", ok: true, why: "Ear source plus cerebellar signs and raised pressure.", ref: "Merck; chapter" },
          { t: "Meningitis — do an LP now", ok: false, harm: 35, pit: "lp", why: "LP with a mass can cause herniation." },
          { t: "Migraine", ok: false, harm: 20, why: "Ataxia and papilloedema are red flags." },
          { t: "Inner ear infection — antibiotic drops", ok: false, harm: 20, why: "Neurological signs mean the brain is involved." }
        ] },
      { type: "choose", tag: "Treat", q: "45 kg. Antibiotics and plan?", sec: "manage", heal: 15,
        teach: "Community-acquired: ceftriaxone (child 50 mg/kg every 12 h, max 2 g) + metronidazole (child 7.5 mg/kg every 8 h). 45 kg → ceftriaxone 2 g 12-hourly (50 × 45 = 2,250, capped at 2 g); metronidazole about 340 mg 8-hourly. Aspiration or excision whenever feasible; drain the source with ENT — refer to neurosurgery.",
        options: [
          { t: "Ceftriaxone 2 g IV 12-hourly + metronidazole ~340 mg IV 8-hourly; urgent neurosurgery and ENT referral", ok: true, why: "Weight-based doses, capped; surgery treats and diagnoses.", ref: "Merck; chapter" },
          { t: "Ceftriaxone 20 g IV", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — max 2 g per dose." },
          { t: "Ceftriaxone alone", ok: false, harm: 15, why: "Add metronidazole for anaerobes from the ear." },
          { t: "Oral amoxicillin and ear drops", ok: false, harm: 25, why: "Brain abscess needs IV therapy and surgery." }
        ] },
      { type: "choose", tag: "Why?", q: "How did the ear cause this?", sec: "patho",
        teach: "Bacteria reach the brain by contiguous spread (ear, sinus, teeth), blood or trauma; cerebritis over days, then a capsule forms (~2 weeks); mass effect, oedema or rupture into a ventricle follow.",
        options: [
          { t: "Chronic ear infection spread directly to the nearby cerebellum", ok: true, why: "Explains treating the ear too.", ref: "Merck" },
          { t: "Through the bloodstream from the gut", ok: false, why: "Contiguous ear spread fits." },
          { t: "Viral infection", ok: false, why: "It is a bacterial abscess, not a virus." },
          { t: "Coincidence", ok: false, why: "The chronic ear is the source." }
        ] },
      { type: "choose", tag: "Course", q: "After aspiration. Duration and other drugs?", sec: "manage",
        teach: "Duration 6–8 weeks, guided by response and repeat imaging. Dexamethasone only for severe perifocal oedema or impending herniation. Treat seizures (levetiracetam or phenytoin); no routine primary prophylaxis.",
        options: [
          { t: "6–8 weeks guided by imaging; dexamethasone only for severe oedema; treat seizures if they occur", ok: true, why: "Matches chapter guidance.", ref: "Merck" },
          { t: "Two weeks of antibiotics", ok: false, harm: 20, why: "Treatment lasts 6–8 weeks." },
          { t: "Routine dexamethasone for everyone", ok: false, harm: 15, pit: "routine-dex", why: "Only for severe oedema or herniation risk." },
          { t: "Routine seizure prophylaxis", ok: false, harm: 10, why: "No routine primary prophylaxis." }
        ] }
    ],
    debrief: `<ul><li><b>Chronic ear, sinus or tooth infection + headache</b> → think brain abscess.</li>
      <li><b>No LP</b> if a mass is possible; contrast CT/MRI: ring-enhancing lesion.</li>
      <li><b>Ceftriaxone 50 mg/kg 12-hourly (max 2 g) + metronidazole 7.5 mg/kg 8-hourly</b>; aspiration; treat the source.</li>
      <li><b>6–8 weeks;</b> dexamethasone only for severe oedema.</li></ul>`
  });

  /* ===================== 4. Glandular fever ===================== */
  add({
    id: "ebv-student-football", chapter: "infectious-mononucleosis", chapterTitle: "Infectious Mononucleosis (Glandular Fever, EBV)",
    title: "White tonsils and a football final", teaser: "An 18-year-old has a week of fever and the worst sore throat of his life. His strep test is negative, his spleen is palpable, and his team's final is on Saturday.", specialty: "Medicine", hue: 120, level: 3, diff: 3, band: 3,
    badge: "Protect the Spleen", diagnosis: "Infectious mononucleosis (EBV)",
    patient: "Man, 18 years, student", setting: "District hospital OPD, Paro",
    vitals: { Temp: "39.2 °C", Pulse: "100", RR: "16", SpO2: "98%" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise glandular fever", stages: [3] },
      { t: "Supportive care — no antibiotics, steroids or aciclovir", stages: [4] },
      { t: "Protect the spleen", stages: [6] }
    ],
    pitfalls: [
      { id: "amox", t: "Amoxicillin for presumed strep." },
      { id: "routine-steroid", t: "Routine steroids." },
      { id: "contact-sport", t: "Contact sport too soon." }
    ],
    intro: "<p>An 18-year-old student has <b>6 days of fever and a very sore throat</b> with white tonsils. A rapid strep test is negative.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Tiredness", a: "<b>Exhausted.</b>", k: "key", why: "Fatigue peaks in weeks 2–3.", sec: "presentation" },
        { t: "Sport", a: "<b>Football final on Saturday.</b>", k: "key", why: "Splenic rupture risk.", sec: "manage" },
        { t: "HIV risk", a: "None reported.", k: "ok", why: "Acute HIV mimics.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Throat and nodes", a: "<b>Exudative tonsils; tender posterior cervical nodes; palatal petechiae.</b>", k: "key", why: "Typical of EBV.", sec: "presentation" },
        { t: "Abdomen", a: "<b>Spleen tip palpable.</b>", k: "key", why: "Splenomegaly in ~50%.", sec: "presentation" },
        { t: "Airway", a: "Swallowing saliva; no stridor.", k: "key", why: "Airway obstruction needs steroids.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC and film", tier: 2, tat: 60, a: "<b>Lymphocytes 60%, many atypical.</b>", k: "key", why: "Supports EBV.", sec: "invest" },
        { t: "Monospot", tier: 2, tat: 60, a: "<b>Positive.</b>", k: "key", why: "85–90% positive in adults.", sec: "invest" },
        { t: "LFT", tier: 2, tat: 60, a: "ALT 2× normal.", k: "ok", why: "Common.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Fever, exudative tonsils, posterior nodes, spleen tip, atypical lymphocytes, monospot positive.", sec: "glance",
        teach: "Adolescent/young adult: fever, exudative pharyngitis, posterior cervical or generalised nodes, splenomegaly, palatal petechiae, eyelid swelling. FBC (atypical lymphocytes), monospot, EBV serology.",
        options: [
          { t: "Infectious mononucleosis (EBV)", ok: true, why: "Typical picture with positive monospot.", ref: "Merck" },
          { t: "Streptococcal tonsillitis — amoxicillin", ok: false, harm: 15, pit: "amox", why: "Strep test negative; amoxicillin can cause a rash." },
          { t: "Diphtheria", ok: false, harm: 10, why: "No grey membrane; monospot positive." },
          { t: "Lymphoma", ok: false, harm: 10, why: "Acute illness with positive monospot." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "manage", heal: 15,
        teach: "Supportive: rest in the acute phase, fluids, paracetamol or ibuprofen. Prednisolone only for impending airway obstruction, severe thrombocytopenia or haemolytic anaemia. Aciclovir is not recommended. Antibiotics only if strep is proven.",
        options: [
          { t: "Rest, fluids, paracetamol or ibuprofen; no antibiotics, steroids or aciclovir", ok: true, why: "Supportive care is the treatment.", ref: "Merck" },
          { t: "Prednisolone for the sore throat", ok: false, harm: 15, pit: "routine-steroid", why: "Steroids only for airway threat or severe cytopenias." },
          { t: "Aciclovir", ok: false, harm: 10, why: "Aciclovir is not recommended." },
          { t: "Amoxicillin to cover strep", ok: false, harm: 15, pit: "amox", why: "Not needed; rash can occur." }
        ] },
      { type: "choose", tag: "Why?", q: "Why are the spleen and tonsils big?", sec: "patho",
        teach: "EBV infects B lymphocytes; reactive CD8 T cells appear as atypical lymphocytes; lymphoid hyperplasia enlarges tonsils, nodes and spleen.",
        options: [
          { t: "Lymphoid tissue swells as T cells fight EBV-infected B cells", ok: true, why: "Explains the spleen risk.", ref: "Merck" },
          { t: "Bacterial abscess", ok: false, why: "It is viral lymphoid hyperplasia, not pus." },
          { t: "Liver failure", ok: false, why: "The liver is mildly involved; lymphoid tissue swells." },
          { t: "Blood clots", ok: false, why: "Swelling is lymphoid, not from clots." }
        ] },
      { type: "choose", tag: "Football", q: "Can he play on Saturday?", sec: "manage",
        teach: "No heavy lifting or contact sport for 1 month and until the spleen is normal — splenic rupture is most likely days 10–21. Sudden left upper quadrant or shoulder-tip pain with shock = splenic rupture: resuscitate, surgical emergency.",
        options: [
          { t: "No — no contact sport or heavy lifting for at least a month and until the spleen is normal; return if LUQ or shoulder-tip pain", ok: true, why: "Splenic rupture risk peaks days 10–21.", ref: "Merck" },
          { t: "Yes, if the fever has settled", ok: false, harm: 30, pit: "contact-sport", why: "The spleen remains at risk." },
          { t: "Yes, with a spleen guard", ok: false, harm: 25, pit: "contact-sport", why: "Avoid contact sport for at least a month." },
          { t: "Bed rest for 3 months", ok: false, harm: 5, why: "Resume activity as symptoms settle — just no contact sport." }
        ] }
    ],
    debrief: `<ul><li><b>EBV:</b> fever, exudative tonsils, posterior nodes, spleen, atypical lymphocytes; monospot (often negative in young children).</li>
      <li><b>Supportive</b> care — no aciclovir; steroids only for airway threat or severe cytopenias.</li>
      <li><b>No contact sport</b> for 1 month and until the spleen is normal.</li>
      <li><b>LUQ/shoulder-tip pain + shock</b> = splenic rupture.</li></ul>`
  });

  /* ===================== 5. Scarlet fever ===================== */
  add({
    id: "scarlet-fever-school", chapter: "scarlet-fever", chapterTitle: "Scarlet fever (scarlatina)",
    title: "Sandpaper rash", teaser: "A 7-year-old has a sore throat and, since yesterday, a red rash that feels like sandpaper. Her mouth is ringed with pale skin. Ten days of a cheap antibiotic protects her heart.", specialty: "Paediatrics", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Ten Days for the Heart", diagnosis: "Scarlet fever (group A streptococcus)",
    patient: "Girl, 7 years, 22 kg", setting: "District hospital OPD, Dagana",
    vitals: { Temp: "38.8 °C", HR: "118", RR: "22", SpO2: "98%" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise scarlet fever", stages: [3] },
      { t: "Treat with a full 10-day course, dosed by weight", stages: [4] },
      { t: "Advise on school, invasive GAS and complications", stages: [6] }
    ],
    pitfalls: [
      { id: "short-course", t: "Too short a course." },
      { id: "dose-error", t: "Dose errors." },
      { id: "no-safety-net", t: "No safety-net advice." }
    ],
    intro: "<p>A 7-year-old (22 kg) has had a <b>sore throat and fever</b> for 2 days. Since yesterday there is a <b>rash</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Rash onset", a: "<b>Started 24 hours after the sore throat.</b>", k: "key", why: "Rash 12–48 h after pharyngitis.", sec: "presentation" },
        { t: "Classmates", a: "Two with sore throats.", k: "ok", why: "Spread at school.", sec: "manage" },
        { t: "Penicillin allergy", a: "None.", k: "key", why: "Choice of antibiotic.", sec: "drugs" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Skin", a: "<b>Fine, blanching sandpaper papules; Pastia lines; circumoral pallor.</b>", k: "key", why: "Typical scarlet fever.", sec: "presentation" },
        { t: "Mouth", a: "<b>Exudative tonsils; strawberry tongue.</b>", k: "key", why: "Streptococcal pharyngitis.", sec: "presentation" },
        { t: "Perfusion and limbs", a: "Well perfused; no limb pain.", k: "ok", why: "Invasive GAS signs absent.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Rapid strep test / throat swab", tier: 2, tat: 30, a: "Positive.", k: "key", why: "Confirms GAS.", sec: "invest" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "Not needed — well child.", k: "low", why: "Only if invasive disease suspected.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Sore throat, sandpaper rash, Pastia lines, circumoral pallor, strawberry tongue.", sec: "glance",
        teach: "Scarlet fever follows streptococcal pharyngitis with a toxin-producing strain: a diffuse blanching flush with fine sandpaper papules, Pastia lines and circumoral pallor; peeling after the fever. Peak age 5–15.",
        options: [
          { t: "Scarlet fever (group A streptococcus)", ok: true, why: "Classic rash with strep pharyngitis.", ref: "Merck" },
          { t: "Measles", ok: false, harm: 10, why: "No cough/coryza; sandpaper texture and pallor fit scarlet fever." },
          { t: "Drug rash", ok: false, harm: 10, why: "No new drug; strep test positive." },
          { t: "Kawasaki disease", ok: false, harm: 5, why: "Strep positive and typical scarlet signs." }
        ] },
      { type: "choose", tag: "Treat", q: "22 kg. Antibiotic?", sec: "drugs", heal: 15,
        teach: "Antibiotic for 10 days (oral) or single IM benzathine penicillin. Amoxicillin child 15 mg/kg TDS (STG) — 22 kg → 330 mg TDS — or 50 mg/kg once daily (max 1 g) for 10 days. Penicillin allergy: azithromycin 12 mg/kg (max 500 mg) for 5 days. Paracetamol, fluids.",
        options: [
          { t: "Amoxicillin 330 mg TDS (15 mg/kg) for 10 days, paracetamol, fluids", ok: true, why: "A full 10-day course prevents rheumatic fever.", ref: "Bhutan STG; Merck" },
          { t: "Amoxicillin 3.3 g TDS", ok: false, harm: 35, pit: "dose-error", why: "A tenfold error — 330 mg." },
          { t: "Amoxicillin for 3 days until the rash fades", ok: false, harm: 20, pit: "short-course", why: "A full 10 days are needed." },
          { t: "No antibiotic — it's viral", ok: false, harm: 25, why: "Group A strep needs treatment." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does the rash appear, and why treat fully?", sec: "patho",
        teach: "Streptococcal pyrogenic exotoxins act as superantigens and cause the erythema; the same strains can cause invasive disease (iGAS) and post-streptococcal rheumatic fever and glomerulonephritis.",
        options: [
          { t: "Strep toxins cause the rash; full treatment prevents rheumatic fever", ok: true, why: "Rheumatic heart disease is common in Bhutan.", ref: "Merck; Bhutan STG" },
          { t: "Allergy to the throat infection", ok: false, why: "The rash is toxin-mediated." },
          { t: "Viral rash", ok: false, why: "A bacterial toxin causes it." },
          { t: "No complications exist", ok: false, harm: 10, why: "Rheumatic fever and glomerulonephritis follow." }
        ] },
      { type: "choose", tag: "Advice", q: "School and safety-net?", sec: "manage",
        teach: "Keep off school until 24 h of antibiotics; hand and respiratory hygiene. Safety-net for invasive GAS: worsening, limb pain or swelling, breathlessness, drowsiness. Peeling of hands and feet after the fever is expected.",
        options: [
          { t: "Off school until 24 h of antibiotics; return if worse, limb pain, breathless or drowsy; peeling is expected", ok: true, why: "Limits spread and catches invasive disease.", ref: "Chapter" },
          { t: "Back to school today", ok: false, harm: 10, why: "Wait 24 h of antibiotics." },
          { t: "Off school for 3 weeks", ok: false, harm: 5, why: "24 h of antibiotics is enough." },
          { t: "No advice", ok: false, harm: 15, pit: "no-safety-net", why: "Invasive GAS needs early return." }
        ] }
    ],
    debrief: `<ul><li><b>Scarlet fever:</b> sandpaper rash, Pastia lines, circumoral pallor, strawberry tongue; peeling later.</li>
      <li><b>Amoxicillin 15 mg/kg TDS × 10 days</b> (or 50 mg/kg once daily, max 1 g) or IM benzathine.</li>
      <li><b>Off school</b> until 24 h of antibiotics.</li>
      <li><b>Safety-net</b> for invasive GAS; full course protects against rheumatic fever.</li></ul>`
  });
})();
