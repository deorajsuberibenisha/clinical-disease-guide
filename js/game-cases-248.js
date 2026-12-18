/* Clinical Quest cases, set 248 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — symptom approaches.
   Abnormal liver tests in a heavy ara drinker, massive spleen from the southern border, night sweats with cough,
   unintentional weight loss with early satiety, petechiae in a well child. Every finding, threshold and dose is taken
   from the named chapter (js/pages/<chapter>.js); points not in it are labelled STANDARD (not in chapter). */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Abnormal LFTs ===================== */
  add({
    id: "lft-ara-drinker-ast-alt-inr-confused", chapter: "abnormal-lfts", chapterTitle: "Abnormal liver tests and jaundice in adults (approach)",
    title: "AST twice the ALT and a slow brain", teaser: "A 48-year-old man who drinks a bottle of ara daily is yellow and drowsy. AST 180, ALT 70, GGT 410, bilirubin 92, INR 1.8. He has also been taking a herbal 'liver tonic'. The pattern tells you the cause; the INR tells you where he must be.", specialty: "Hepatology", hue: 50, level: 3, diff: 5, band: 6,
    badge: "Read the Ratio", diagnosis: "Alcohol-related liver injury with synthetic failure and encephalopathy",
    patient: "Man, 48", setting: "Medical OPD, district hospital",
    vitals: { AST: "180", ALT: "70", INR: "1.8", GCS: "14" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "INR ≥ 1.5 with encephalopathy needs admission now." },
    objectives: [
      { t: "Read the pattern", stages: [3, 4] },
      { t: "Act on function", stages: [5, 6] },
      { t: "Traps", stages: [7] }
    ],
    pitfalls: [
      { id: "home", t: "Sending home with INR ≥ 1.5 and encephalopathy." },
      { id: "dose", t: "Vitamin K dose error." }
    ],
    intro: "<p>A 48-year-old daily <b>ara</b> drinker, <b>jaundiced and drowsy</b>, AST 180, ALT 70, <b>INR 1.8</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Alcohol units, herbs, drugs, TB treatment, hepatitis risk", a: "<b>A bottle of ara daily for 15 years; herbal 'liver tonic' for 2 weeks; no anti-TB drugs; past transfusion; never tested for hepatitis B.</b>", k: "key", min: 1, why: "Ask about ara/bangchang and herbal or traditional medicines; hepatitis B is common.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Jaundice, stigmata, ascites, spleen, asterixis", a: "<b>Jaundice, spider naevi, mild ascites, spleen tip, flapping tremor, slow to answer.</b>", k: "key", min: 1, why: "Stigmata and encephalopathy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Full LFT, INR, albumin, HBsAg, ultrasound, glucose", tier: 2, tat: 60, a: "<b>ALP 160 (ULN 130), albumin 26, HBsAg negative; ultrasound: coarse liver, no duct dilatation; glucose 5.2.</b>", k: "key", why: "INR and albumin show function; ultrasound for jaundice; check HBV.", sec: "invest" }
      ] },
      { type: "choose", tag: "Pattern", q: "What does AST 180 / ALT 70 suggest?", sec: "patho",
        teach: "AST:ALT > 2 suggests alcohol. ALT > 500 = acute necrosis (viral, drugs/paracetamol, ischaemia). R = (ALT ÷ ULN) ÷ (ALP ÷ ULN): ≥ 5 hepatocellular, ≤ 2 cholestatic.",
        options: [
          { t: "AST:ALT > 2 — alcohol-related injury", ok: true, why: "AST 180 ÷ ALT 70 ≈ 2.6, above 2.", ref: "Abnormal LFT chapter (Merck)" },
          { t: "Acute viral hepatitis (ALT > 500)", ok: false, harm: 10, why: "ALT is only 70, far below 500." },
          { t: "Obstructive jaundice — ERCP", ok: false, harm: 15, why: "Ducts are not dilated; ALP only slightly raised." },
          { t: "Gilbert syndrome", ok: false, harm: 15, why: "Gilbert is isolated bilirubin with normal function." }
        ] },
      { type: "choose", tag: "Where", q: "INR 1.8, flapping tremor. Disposition?", sec: "manage",
        teach: "Urgent admission: INR ≥ 1.5 with encephalopathy, GI bleed, cholangitis (expert opinion). INR changes in hours; albumin in weeks.",
        options: [
          { t: "Admit urgently — INR ≥ 1.5 with encephalopathy", ok: true, why: "The chapter's admission criterion.", ref: "Abnormal LFT chapter (expert opinion)" },
          { t: "Outpatient review in 2 weeks", ok: false, harm: 30, pit: "home", why: "Encephalopathy with high INR is dangerous." },
          { t: "Home with lactulose only", ok: false, harm: 25, pit: "home", why: "He needs admission, not home care." },
          { t: "Repeat LFTs in 3 months", ok: false, harm: 25, pit: "home", why: "Delay with synthetic failure." }
        ] },
      { type: "choose", tag: "Drugs", multi: true, q: "Initial medicines and actions — select all.", sec: "drugs",
        teach: "Thiamine for heavy drinkers. Vitamin K if INR high with cholestasis (Merck: 10 mg corrects PT ≥ 30% in 24 h when synthesis intact). Treat the cause: alcohol cessation, stop suspect drugs.",
        options: [
          { t: "Thiamine (heavy drinker)", ok: true, why: "Listed for heavy drinkers.", ref: "Abnormal LFT chapter [1]" },
          { t: "Stop the herbal tonic and alcohol", ok: true, why: "Stop suspect drugs; alcohol cessation.", ref: "Abnormal LFT chapter" },
          { t: "Vitamin K 10 mg trial (corrects if synthesis is intact)", ok: true, why: "Lack of response suggests synthetic failure.", ref: "Abnormal LFT chapter (Merck)" },
          { t: "Vitamin K 100 mg", ok: false, harm: 25, pit: "dose", why: "That is tenfold the 10 mg dose." }
        ] },
      { type: "choose", tag: "INR", q: "After 10 mg vitamin K, the INR is unchanged. Meaning?", sec: "patho",
        teach: "Vitamin K 10 mg corrects PT ≥ 30% in 24 h when synthesis is intact. Albumin, INR: synthetic function.",
        options: [
          { t: "Liver synthetic failure, not vitamin K deficiency", ok: true, why: "No response means the liver cannot make factors.", ref: "Abnormal LFT chapter (Merck)" },
          { t: "Give 10 times more vitamin K", ok: false, harm: 25, pit: "dose", why: "The issue is synthesis, not dose." },
          { t: "Lab error — ignore", ok: false, harm: 15, why: "It reflects poor synthesis." },
          { t: "Start warfarin", ok: false, harm: 30, why: "Dangerous with a high INR." }
        ] },
      { type: "choose", tag: "Traps", scene: "<p>A <b>25-year-old weightlifter</b> has AST 210, ALT 95 after a heavy training week; no alcohol.</p>", q: "First check?", sec: "populations",
        teach: "Athletes / muscle injury: AST/ALT from muscle — check CK. AST comes from liver, heart, muscle, red cells; rhabdomyolysis and MI raise AST.",
        options: [
          { t: "Check CK — muscle can raise AST and ALT", ok: true, why: "The chapter's athlete trap.", ref: "Abnormal LFT chapter (expert opinion)" },
          { t: "Liver biopsy", ok: false, harm: 20, why: "Check CK first before invasive tests." },
          { t: "Label alcoholic liver disease from the ratio", ok: false, harm: 15, why: "He doesn't drink; muscle explains it." },
          { t: "Start antivirals", ok: false, harm: 15, why: "No evidence of viral hepatitis." }
        ] }
    ],
    debrief: `<ul><li>Pattern first: <b>AST:ALT &gt; 2 → alcohol</b>; ALT &gt; 500 → acute necrosis; R ratio.</li>
      <li><b>INR ≥ 1.5 + encephalopathy → admit.</b></li>
      <li>Thiamine; stop herbs and alcohol; vitamin K 10 mg — no response = synthetic failure.</li>
      <li>Athlete: check CK.</li></ul>`
  });

  /* ===================== 2. Splenomegaly ===================== */
  add({
    id: "spleen-samtse-fever-pancytopenia-kalaazar", chapter: "splenomegaly-approach", chapterTitle: "Approach to an enlarged spleen (splenomegaly)",
    title: "A huge spleen from the border", teaser: "A 30-year-old man from a southern border district has 3 months of fever, weight loss and a spleen reaching his umbilicus. Hb 7.8, WBC 2.1, platelets 60. A colleague suspects CML and wants a marrow before anything else.", specialty: "Infectious disease / Haematology", hue: 35, level: 3, diff: 5, band: 6,
    badge: "Infection First", diagnosis: "Visceral leishmaniasis (kala-azar) with hypersplenism",
    patient: "Man, 30", setting: "Medical ward, regional referral hospital",
    vitals: { Temp: "38.4", Spleen: "14 cm below costal margin", Hb: "7.8", Platelets: "60" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Untreated kala-azar is fatal." },
    objectives: [
      { t: "Approach", stages: [3, 4] },
      { t: "Manage", stages: [5, 6] },
      { t: "Splenectomy safety", stages: [7] }
    ],
    pitfalls: [
      { id: "skipinf", t: "Skipping infection screening in the tropics." },
      { id: "sport", t: "Allowing contact sport with a big spleen." }
    ],
    intro: "<p>A 30-year-old from the <b>southern border</b> with <b>fever, weight loss, massive spleen</b> and <b>pancytopenia</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Residence, travel, fever, weight, bleeding, alcohol", a: "<b>Lives near the border; worked in Bihar last year; fever for 3 months, 8 kg weight loss, darker skin; gum bleeding; little alcohol.</b>", k: "key", min: 1, why: "Malaria persists in southern border districts and kala-azar cases are reported; travel/residence matters.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Spleen from right iliac fossa, liver, nodes, liver stigmata", a: "<b>Firm spleen 14 cm with a notch, moving with breathing; liver 3 cm; no nodes; no stigmata of chronic liver disease.</b>", k: "key", min: 1, why: "Start palpating in the right iliac fossa; notch and dullness confirm spleen.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Malaria test, rK39 or smear, CBC with film, LFT, HIV, ultrasound", tier: 2, tat: 60, a: "<b>Malaria RDT negative; rK39 positive; film: pancytopenia, no blasts; ultrasound: massive splenomegaly; HIV negative.</b>", k: "key", why: "Exclude infection first; CBC, smear, LFT. STANDARD (not in chapter) for rK39 specifics.", sec: "invest" }
      ] },
      { type: "choose", tag: "First", q: "Marrow for CML first?", sec: "ddx",
        teach: "Splenomegaly is almost always secondary. In the tropics the commonest causes are infections — malaria, visceral leishmaniasis, schistosomiasis. Massive: CML, myelofibrosis. Exclude infection first.",
        options: [
          { t: "No — exclude infection first; rK39 points to kala-azar", ok: true, why: "Infections are commonest in the tropics; screen first.", ref: "Splenomegaly chapter (Merck)" },
          { t: "Yes — massive spleen means CML", ok: false, harm: 20, pit: "skipinf", why: "Kala-azar also gives a massive spleen." },
          { t: "Splenectomy for diagnosis", ok: false, harm: 30, why: "Dangerous and unnecessary." },
          { t: "It's cirrhosis", ok: false, harm: 15, why: "No liver stigmata; rK39 positive." }
        ] },
      { type: "choose", tag: "Pancytopenia", q: "Why are all three cell lines low?", sec: "patho",
        teach: "Anaemia, infections, bleeding → hypersplenism/marrow disease. Mechanisms: immune hyperplasia, work hypertrophy, congestion, infiltration.",
        options: [
          { t: "Hypersplenism (and marrow involvement)", ok: true, why: "A large spleen sequesters cells.", ref: "Splenomegaly chapter (Merck)" },
          { t: "Vitamin B12 deficiency alone", ok: false, harm: 10, why: "Hypersplenism with infection explains it." },
          { t: "Lab error", ok: false, harm: 10, why: "Consistent with the clinical picture." },
          { t: "Drug allergy", ok: false, harm: 10, why: "No drug exposure explains it." }
        ] },
      { type: "choose", tag: "Manage", multi: true, q: "Plan — select all.", sec: "manage",
        teach: "Treat the cause: antimalarials, kala-azar therapy, portal hypertension care, haematology referral. Asymptomatic enlargement needs no treatment of the spleen itself. Avoid contact sports and heavy lifting while enlarged.",
        options: [
          { t: "Kala-azar treatment (see the kala-azar chapter)", ok: true, why: "The chapter says treat the cause.", ref: "Splenomegaly chapter (Merck)" },
          { t: "Avoid contact sports and heavy lifting while enlarged", ok: true, why: "An enlarged spleen carries rupture risk.", ref: "Splenomegaly chapter (Merck)" },
          { t: "Notify the vector-borne disease programme", ok: true, why: "STANDARD (not in chapter): kala-azar is notifiable in programme areas." },
          { t: "Play football to stay fit", ok: false, harm: 25, pit: "sport", why: "Contact sport risks rupture." }
        ] },
      { type: "choose", tag: "Pain", scene: "<p>On day 3 he has <b>sudden severe left upper quadrant pain</b>; BP stable.</p>", q: "Think?", sec: "presentation",
        teach: "Early satiety, LUQ fullness; sudden severe pain = infarction; trauma + pain/shock = rupture.",
        options: [
          { t: "Splenic infarction — image and analgesia; rupture if shock or trauma", ok: true, why: "Sudden severe pain = infarction.", ref: "Splenomegaly chapter (Merck)" },
          { t: "Ignore — normal with big spleens", ok: false, harm: 20, why: "Sudden splenic pain needs assessment." },
          { t: "Gastritis — antacid and discharge", ok: false, harm: 20, why: "Sudden severe LUQ pain with a massive spleen is splenic." },
          { t: "Immediate splenectomy", ok: false, harm: 20, why: "Stable infarction doesn't need surgery." }
        ] },
      { type: "choose", tag: "Splenectomy", scene: "<p>Another patient needs <b>elective splenectomy</b> for severe hypersplenism.</p>", q: "Before surgery?", sec: "drugs",
        teach: "Splenectomy for severe hypersplenism or pressure symptoms — vaccinate (pneumococcal, Hib, meningococcal) ≥ 2 weeks before. After splenectomy: lifelong fever plan and vaccines; antibiotic prophylaxis in children.",
        options: [
          { t: "Pneumococcal, Hib and meningococcal vaccines at least 2 weeks before; lifelong fever plan", ok: true, why: "The chapter's splenectomy safety.", ref: "Splenomegaly chapter (expert opinion)" },
          { t: "Vaccinate 1 day before", ok: false, harm: 15, why: "Vaccines need at least 2 weeks before surgery." },
          { t: "No vaccines needed", ok: false, harm: 25, why: "Asplenia risks overwhelming sepsis." },
          { t: "Vaccines only if fever occurs", ok: false, harm: 20, why: "Vaccinate beforehand, not after fever." }
        ] }
    ],
    debrief: `<ul><li>Splenomegaly is almost always secondary; <b>in the tropics, infection first</b> (malaria, kala-azar).</li>
      <li>Massive: CML, myelofibrosis — but kala-azar too.</li>
      <li>No contact sport; sudden pain = infarction; shock/trauma = rupture.</li>
      <li>Splenectomy: vaccines ≥ 2 weeks before; lifelong fever plan.</li></ul>`
  });

  /* ===================== 3. Night sweats ===================== */
  add({
    id: "sweats-cough-weightloss-xpert-not-empirical", chapter: "night-sweats-approach", chapterTitle: "Approach to night sweats",
    title: "Drenched every night", teaser: "A 35-year-old driver changes his shirt twice a night for 6 weeks. He has had a cough for 3 weeks and has lost 5 kg. A friend gave him 'TB tablets' left over from a relative. Night sweats are usually benign — but not with these companions.", specialty: "Internal medicine", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Test, Don't Guess", diagnosis: "Pulmonary tuberculosis presenting with night sweats (HIV to be tested)",
    patient: "Man, 35", setting: "Medical OPD, regional referral hospital",
    vitals: { Temp: "37.9", Weight: "58 kg (was 63)", RR: "20", SpO2: "96%" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untested 'TB tablets' breed resistance while he infects others." },
    objectives: [
      { t: "Red flags", stages: [3, 4] },
      { t: "Investigate properly", stages: [5, 6] },
      { t: "Benign causes", stages: [7] }
    ],
    pitfalls: [
      { id: "empiric", t: "Empirical TB treatment without testing." },
      { id: "hiv", t: "Not testing for HIV." }
    ],
    intro: "<p>A 35-year-old with <b>drenching night sweats</b>, <b>cough 3 weeks</b> and <b>5 kg weight loss</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drenching, cough, weight, fever, lumps, HIV risk, TB contact, drugs", a: "<b>Drenching sweats; cough 3 weeks; 5 kg lost; evening fevers; no lumps or itch; long-distance driver with casual partners; brother had TB; no regular drugs.</b>", k: "key", min: 1, why: "Drenching vs mild; B symptoms; HIV risk; TB contact.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Temperature, weight, nodes, spleen, chest, thyroid, murmurs", a: "<b>Temp 37.9; 8% weight loss; no nodes or spleen; crackles right upper zone; thyroid normal; no murmur.</b>", k: "key", min: 1, why: "Examine temperature, weight, nodes, spleen, chest, thyroid, murmurs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sputum GeneXpert, chest X-ray, HIV test", tier: 2, tat: 120, a: "<b>GeneXpert: MTB detected, rifampicin resistance not detected. CXR: right upper zone cavity. HIV negative.</b>", k: "key", why: "Night sweats + cough ≥ 2 weeks, fever or weight loss → GeneXpert and CXR; HIV testing free.", sec: "invest" }
      ] },
      { type: "choose", tag: "Red flags", q: "Which feature makes these sweats a red flag?", sec: "ddx",
        teach: "Night sweats alone did not reduce life expectancy in primary care; non-specific. Red flags: weight loss, fever. Cough ≥ 2 weeks, weight loss → TB (STG).",
        options: [
          { t: "Cough ≥ 2 weeks with weight loss and fever — think TB", ok: true, why: "The STG TB symptom pattern.", ref: "Night sweats chapter (STG)" },
          { t: "None — night sweats are always benign", ok: false, harm: 20, why: "Weight loss, fever and cough are red flags." },
          { t: "Just a warm room", ok: false, harm: 20, why: "Weight loss and cough are red flags." },
          { t: "Menopause", ok: false, harm: 15, why: "He is a 35-year-old man, not menopausal." }
        ] },
      { type: "choose", tag: "Tablets", q: "He's already taken a few leftover 'TB tablets'. What now?", sec: "drugs",
        teach: "No specific drug for night sweats; avoid empirical TB treatment without testing. Anyone with night sweats plus cough ≥ 2 weeks, fever or weight loss should have sputum GeneXpert and chest X-ray.",
        options: [
          { t: "Stop them; test with GeneXpert and CXR, then a full programme regimen", ok: true, why: "Avoid empirical TB treatment without testing.", ref: "Night sweats chapter (STG; expert opinion)" },
          { t: "Continue the leftover tablets", ok: false, harm: 30, pit: "empiric", why: "Incomplete untested treatment breeds resistance." },
          { t: "Double the leftover dose", ok: false, harm: 30, pit: "empiric", why: "Dangerous and unsupervised." },
          { t: "Antibiotics for pneumonia and review in a year", ok: false, harm: 25, why: "TB must be tested for now." }
        ] },
      { type: "choose", tag: "Work-up", multi: true, q: "Complete the work-up — select all.", sec: "invest",
        teach: "HIV testing is free and confidential. People with HIV: TB, lymphoma, MAC. Lymph nodes, itch, weight loss → lymphoma.",
        options: [
          { t: "Free, confidential HIV test", ok: true, why: "HIV risk; changes management.", ref: "Night sweats chapter (Bhutan note)" },
          { t: "Sputum GeneXpert", ok: true, why: "This is the STG test for TB symptoms.", ref: "Night sweats chapter (STG)" },
          { t: "Chest X-ray", ok: true, why: "This is the STG test for TB symptoms.", ref: "Night sweats chapter (STG)" },
          { t: "Empirical lymphoma chemotherapy", ok: false, harm: 30, why: "No nodes, and TB is confirmed by GeneXpert." }
        ] },
      { type: "choose", tag: "Contacts", q: "His family?", sec: "populations",
        teach: "Treat the cause (TB). STANDARD (not in chapter): household contacts of pulmonary TB are screened.",
        options: [
          { t: "Screen household contacts through the TB programme", ok: true, why: "STANDARD (not in chapter): contact screening." },
          { t: "Give everyone his leftover tablets", ok: false, harm: 25, pit: "empiric", why: "Untested treatment harms." },
          { t: "No action", ok: false, harm: 20, why: "Household contacts need screening." },
          { t: "Quarantine the family for a year", ok: false, harm: 15, why: "Year-long quarantine is not appropriate." }
        ] },
      { type: "choose", tag: "Benign", scene: "<p>A <b>40-year-old woman</b> started <b>sertraline</b> 2 months ago and now has mild night sweats; no weight loss, cough or fever.</p>", q: "Plan?", sec: "manage",
        teach: "Drugs: SSRIs. SSRI-related: change antidepressant or consider an alpha-blocker (review). No red flags: cooler room, light bedding; review in 4–6 weeks.",
        options: [
          { t: "Likely SSRI-related — change antidepressant or consider an alpha-blocker; review in 4–6 weeks", ok: true, why: "The chapter's SSRI advice.", ref: "Night sweats chapter (review)" },
          { t: "Full TB work-up and CT", ok: false, harm: 10, why: "No red flags; drug cause likely." },
          { t: "Stop sertraline abruptly", ok: false, harm: 15, why: "Change it with care. STANDARD (not in chapter)." },
          { t: "Empirical TB treatment", ok: false, harm: 30, pit: "empiric", why: "No testing, no indication." }
        ] }
    ],
    debrief: `<ul><li>Night sweats alone are usually benign; <b>red flags: weight loss, fever, cough ≥ 2 weeks</b>.</li>
      <li>Bhutan: GeneXpert + CXR + free HIV test.</li>
      <li><b>No empirical TB treatment without testing.</b></li>
      <li>SSRI sweats: switch or alpha-blocker.</li></ul>`
  });

  /* ===================== 4. Weight loss ===================== */
  add({
    id: "weightloss-bumthang-farmer-satiety-endoscopy", chapter: "weightloss-adult", chapterTitle: "Unintentional Weight Loss: Approach",
    title: "Seven kilos and full after a few bites", teaser: "A 60-year-old farmer in Bumthang has lost 7 kg in 6 months; he was 64 kg. He feels full after a few mouthfuls. Hb 9.5. His family says it's just age. Is it significant — and what's the fastest test?", specialty: "Gastroenterology", hue: 25, level: 3, diff: 5, band: 6,
    badge: "Scope the Satiety", diagnosis: "Significant unintentional weight loss with alarm features — gastric cancer",
    patient: "Man, 60", setting: "District hospital, Bumthang",
    vitals: { Weight: "57 kg (was 64)", Hb: "9.5", BP: "112/70", MUAC: "23 cm" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Gastric cancer progresses while it is called 'age'." },
    objectives: [
      { t: "Is it significant", stages: [3, 4] },
      { t: "Investigate", stages: [5, 6] },
      { t: "Pitfalls", stages: [7] }
    ],
    pitfalls: [
      { id: "age", t: "Attributing weight loss to age." },
      { id: "delay", t: "Not scoping alarm features." }
    ],
    intro: "<p>A 60-year-old with <b>7 kg loss in 6 months</b>, <b>early satiety</b>, <b>Hb 9.5</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Appetite, dysphagia, vomiting, bleeding, cough, mood, alcohol, drugs", a: "<b>Early satiety, epigastric ache, black stools once; no dysphagia; no cough or night sweats; mood fine; drinks little; no metformin or other drugs; eats salted dried meat and smokes.</b>", k: "key", min: 1, why: "GI alarm symptoms; stomach cancer is a leading cause in Bhutan.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nodes, abdomen, rectal, teeth, mental state", a: "<b>Pale; left supraclavicular node 1 cm; epigastric fullness; rectal: dark stool; teeth fair; mood normal.</b>", k: "key", min: 1, why: "Examine nodes, abdomen, rectal, teeth, mental state.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urgent upper GI endoscopy, ultrasound abdomen, CXR, HIV, TB screen, baseline bloods", tier: 3, tat: 120, a: "<b>Endoscopy: ulcerated mass in the gastric body; biopsy adenocarcinoma. Ultrasound: no liver lesions. CXR clear; HIV negative.</b>", k: "key", why: "Significant weight loss with alarm features: urgent endoscopy, ultrasound, CXR, HIV and TB screen.", sec: "invest" }
      ] },
      { type: "choose", tag: "Significant?", q: "Is 7 kg from 64 kg in 6 months significant?", sec: "glance",
        teach: "Significant: 5%+ of body weight in 6–12 months. 7 ÷ 64 ≈ 11%.",
        options: [
          { t: "Yes — about 11%, well above the 5% threshold", ok: true, why: "7 kg ÷ 64 kg ≈ 11% of body weight.", ref: "Weight loss chapter" },
          { t: "No — under 20%", ok: false, harm: 20, why: "The significance threshold is 5% in 6–12 months." },
          { t: "No — normal at 60", ok: false, harm: 20, pit: "age", why: "Investigate in the elderly too." },
          { t: "Only if over 15 kg", ok: false, harm: 15, why: "The significance threshold is 5% in 6–12 months." }
        ] },
      { type: "choose", tag: "Causes", q: "In Bhutanese adults, which causes lead the list?", sec: "ddx",
        teach: "Malignancy about a third. Stomach cancer, liver cancer, TB and alcohol-related liver disease are leading causes in Bhutanese adults. Low threshold for endoscopy (gastric cancer) and TB testing.",
        options: [
          { t: "Stomach and liver cancer, TB, alcohol-related liver disease", ok: true, why: "The chapter's Bhutan list.", ref: "Weight loss chapter (Bhutan note)" },
          { t: "Only depression", ok: false, harm: 15, why: "Alarm features point to organic disease." },
          { t: "Hyperthyroidism in all cases", ok: false, harm: 10, why: "Hyperthyroidism is one cause among many." },
          { t: "Poverty only", ok: false, harm: 10, why: "Alarm features need investigation." }
        ] },
      { type: "choose", tag: "Tests", multi: true, q: "Baseline tests alongside endoscopy — select all.", sec: "invest",
        teach: "Baseline: FBC, ESR/CRP, glucose, U&E, LFT, Ca, TSH, HIV, urine, CXR. Add endoscopy, ultrasound, CT, colonoscopy, sputum Xpert, stool tests as guided.",
        options: [
          { t: "FBC, ESR/CRP, glucose, U&E, LFT, calcium, TSH", ok: true, why: "Part of the baseline set.", ref: "Weight loss chapter" },
          { t: "HIV test and chest X-ray", ok: true, why: "Part of the baseline set.", ref: "Weight loss chapter" },
          { t: "Urine test", ok: true, why: "Part of the baseline set.", ref: "Weight loss chapter" },
          { t: "Wait 6 months before any test", ok: false, harm: 25, pit: "delay", why: "Alarm features need urgent tests." }
        ] },
      { type: "choose", tag: "Pathway", q: "Biopsy shows adenocarcinoma. Next?", sec: "manage",
        teach: "Treat the cause. Nutrition support: energy-dense meals, supplements, dietitian. Endoscopy available at JDWNRH and regional/district hospitals with gastroenterology services.",
        options: [
          { t: "Refer for staging and surgical/oncology care; start nutrition support", ok: true, why: "Treat the cause and support nutrition.", ref: "Weight loss chapter" },
          { t: "Vitamins and review in a year", ok: false, harm: 30, why: "Cancer needs treatment now." },
          { t: "PPI alone and discharge", ok: false, harm: 25, why: "This is cancer and needs staging." },
          { t: "Appetite stimulant only", ok: false, harm: 20, why: "The chapter says treat the cause." }
        ] },
      { type: "choose", tag: "Pitfall", scene: "<p>An <b>older woman with heart failure</b> has stable weight but thin arms and temples.</p>", q: "Trap?", sec: "populations",
        teach: "Oedema hides weight loss — look at muscle wasting, MUAC. Attributing to age — investigate in the elderly too. Elderly: often multifactorial (depression, dementia, dentition, polypharmacy, isolation).",
        options: [
          { t: "Oedema hides weight loss — assess muscle wasting and MUAC", ok: true, why: "This is the chapter's oedema pitfall.", ref: "Weight loss chapter" },
          { t: "Weight is stable, so nothing is wrong", ok: false, harm: 20, why: "Oedema fluid masks muscle loss." },
          { t: "It's ageing", ok: false, harm: 20, pit: "age", why: "Investigate in the elderly too." },
          { t: "Increase diuretics only", ok: false, harm: 15, why: "Doesn't address the wasting." }
        ] }
    ],
    debrief: `<ul><li><b>Significant = ≥ 5% in 6–12 months</b> (7 of 64 kg ≈ 11%).</li>
      <li>Bhutan: stomach and liver cancer, TB, alcohol liver disease → low threshold for endoscopy and TB tests.</li>
      <li>Alarm features → urgent endoscopy, ultrasound, CXR, HIV, TB.</li>
      <li>Oedema hides weight loss; don't blame age.</li></ul>`
  });

  /* ===================== 5. Easy bruising ===================== */
  add({
    id: "bruise-well-child-petechiae-platelets-12", chapter: "easy-bruising-approach", chapterTitle: "Approach to easy bruising, petechiae and bleeding",
    title: "Spots on a well child", teaser: "A 4-year-old girl has had pinpoint red spots and bruises on her legs for 2 days, 2 weeks after a cold. She is playful and well. Platelets 12, Hb and white cells normal. A nurse is about to give an IM injection for her fever.", specialty: "Paediatric haematology", hue: 350, level: 3, diff: 5, band: 6,
    badge: "Superficial or Deep", diagnosis: "Immune thrombocytopenia (ITP) in a well child",
    patient: "Girl, 4", setting: "Paediatric OPD, regional referral hospital",
    vitals: { Platelets: "12 ×10⁹/L", Hb: "12.1", WBC: "7.4", Temp: "37.6" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "Very low platelets risk serious bleeding; IM injections and NSAIDs make it worse." },
    objectives: [
      { t: "Pattern", stages: [3, 4] },
      { t: "Safe care", stages: [5, 6] },
      { t: "Other bleeding patterns", stages: [7] }
    ],
    pitfalls: [
      { id: "im", t: "IM injections or NSAIDs with low platelets." },
      { id: "blasts", t: "Missing leukaemia." }
    ],
    intro: "<p>A <b>well 4-year-old</b> with <b>petechiae and bruises</b> after a cold; <b>platelets 12</b>, other counts normal.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Sites of bleeding, recent illness, drugs, family, bone pain", a: "<b>Spots and bruises on legs, mild gum bleeding; cold 2 weeks ago; no aspirin or herbs; no family bleeding history; no bone pain, weight loss or fevers.</b>", k: "key", min: 1, why: "Skin/mucosa bleeding = platelets; drugs and herbs; leukaemia features absent.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Petechiae pattern, bruises, joints, spleen, nodes", a: "<b>Petechiae and bruises on legs and arms at different stages; no joint swelling; no spleen, liver or nodes; playful.</b>", k: "key", min: 1, why: "Examine petechiae, bruises (pattern, age), joints, spleen, nodes.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CBC, blood smear, PT, aPTT", tier: 2, tat: 60, a: "<b>Platelets 12, large platelets on film, no blasts; Hb and WBC normal; PT and aPTT normal.</b>", k: "key", why: "CBC, smear, PT, aPTT.", sec: "invest" }
      ] },
      { type: "choose", tag: "Pattern", q: "Most likely?", sec: "ddx",
        teach: "Superficial bleeding (skin, mucosa, petechiae) suggests a platelet or vessel defect; deep bleeding (joints, muscles) suggests coagulation. Petechiae, gum bleeding, isolated low platelets, well child = ITP. Petechiae + anaemia + blasts or pancytopenia = leukaemia, aplastic anaemia.",
        options: [
          { t: "ITP — isolated low platelets in a well child", ok: true, why: "Matches the chapter's ITP pattern.", ref: "Bruising chapter (Merck)" },
          { t: "Leukaemia", ok: false, harm: 15, pit: "blasts", why: "No anaemia, blasts or pancytopenia." },
          { t: "Haemophilia", ok: false, harm: 10, why: "Clotting tests normal; superficial bleeding." },
          { t: "IgA vasculitis", ok: false, harm: 10, why: "That gives palpable purpura with normal platelets." }
        ] },
      { type: "choose", tag: "Safety", multi: true, q: "Safe care — select all.", sec: "manage",
        teach: "Avoid IM injections and NSAIDs/aspirin (expert opinion). Child: think abuse too. STANDARD (not in chapter): most children with ITP and only skin bleeding are observed with haematology advice.",
        options: [
          { t: "No IM injections — give oral paracetamol for fever", ok: true, why: "Avoid IM injections; NSAIDs/aspirin avoided too.", ref: "Bruising chapter (expert opinion)" },
          { t: "Avoid aspirin and NSAIDs", ok: true, why: "Aspirin and NSAIDs are listed to avoid.", ref: "Bruising chapter (expert opinion)" },
          { t: "Paediatric haematology advice and close follow-up", ok: true, why: "STANDARD (not in chapter): specialist plan for ITP." },
          { t: "Ibuprofen for fever", ok: false, harm: 25, pit: "im", why: "NSAIDs impair platelet function." }
        ] },
      { type: "choose", tag: "Abuse", q: "Bruises at different stages. What else must be considered in a child?", sec: "populations",
        teach: "Child: think abuse too. Examine bruises (pattern, age).",
        options: [
          { t: "Non-accidental injury — consider it, even though ITP explains these", ok: true, why: "The chapter says think abuse too in children.", ref: "Bruising chapter" },
          { t: "Never consider abuse if platelets are low", ok: false, harm: 15, why: "ITP and abuse can coexist." },
          { t: "Accuse the parents", ok: false, harm: 20, why: "Consider, assess, don't accuse." },
          { t: "Scurvy", ok: false, harm: 10, why: "No dietary history fits scurvy here." }
        ] },
      { type: "choose", tag: "Deep", scene: "<p>A <b>2-year-old boy</b> has a <b>hot swollen knee</b> after a minor fall; his uncle 'bled a lot'.</p>", q: "Think and test?", sec: "ddx",
        teach: "Haemarthrosis in a boy = haemophilia. Deep bleeding = coagulation defect. Factor assays and von Willebrand testing at JDWNRH only.",
        options: [
          { t: "Haemophilia — aPTT and factor assays (JDWNRH); avoid IM injections", ok: true, why: "Deep joint bleed in a boy with family history.", ref: "Bruising chapter (Merck; Bhutan note)" },
          { t: "Septic arthritis — aspirate and give NSAIDs", ok: false, harm: 25, why: "Think haemophilia first; NSAIDs harmful." },
          { t: "ITP", ok: false, harm: 10, why: "ITP causes superficial, not joint, bleeding." },
          { t: "Sprain — no tests", ok: false, harm: 20, why: "Family history and haemarthrosis need testing." }
        ] },
      { type: "choose", tag: "Warfarin", scene: "<p>An <b>adult on warfarin</b> has a <b>major GI bleed</b>, INR 8.</p>", q: "Reversal?", sec: "drugs",
        teach: "Warfarin bleeding: vitamin K IV ± prothrombin complex (expert opinion). Life-threatening bleeding: resuscitate, transfuse; platelets, FFP/cryo as indicated.",
        options: [
          { t: "Resuscitate; IV vitamin K ± prothrombin complex concentrate", ok: true, why: "The chapter's warfarin reversal.", ref: "Bruising chapter (expert opinion)" },
          { t: "Oral vitamin K and review next week", ok: false, harm: 25, why: "Major bleed needs IV reversal now." },
          { t: "Continue warfarin", ok: false, harm: 30, why: "Continuing warfarin in a major bleed is dangerous." },
          { t: "Tranexamic acid alone", ok: false, harm: 15, why: "Reverse the anticoagulant." }
        ] }
    ],
    debrief: `<ul><li><b>Superficial (skin/mucosa) = platelets/vessels; deep (joints/muscle) = clotting.</b></li>
      <li>Well child, isolated low platelets = ITP; blasts/pancytopenia = leukaemia.</li>
      <li><b>No IM injections, NSAIDs or aspirin</b>; think abuse too.</li>
      <li>Boy with haemarthrosis → haemophilia. Warfarin bleed → IV vitamin K ± PCC.</li></ul>`
  });
})();
