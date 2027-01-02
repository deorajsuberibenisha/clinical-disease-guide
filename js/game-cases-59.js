/* Clinical Quest cases, set 59 (17 Dec 2026, session f75a768b): District MO adult medicine cases (band 3) —
   stable angina, drug-induced liver injury on TB treatment, chronic pancreatitis, adult nephrotic syndrome, urgent dialysis.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Stable angina ===================== */
  add({
    id: "angina-uphill-dorji", chapter: "angina-adult", chapterTitle: "Stable Angina & Chronic Coronary Disease — Adults",
    title: "Heavy chest on the hill", teaser: "A 58-year-old gets a heavy chest walking uphill to the market. It goes after 3 minutes standing still. His ECG at rest is normal — that doesn't mean his heart is.", specialty: "Cardiology", hue: 0, level: 3, diff: 3, band: 3,
    badge: "Two Sprays, Then Call", diagnosis: "Stable angina with diabetes and hypertension",
    patient: "Dorji, 58, retired civil servant", setting: "District hospital OPD, Thimphu",
    vitals: { BP: "148/90", HR: "84", SpO2: "98%", BMI: "28" }, start: 55, target: 145,
    objectives: [
      { t: "Recognise typical stable angina", stages: [3] },
      { t: "Relief, prevention and secondary prevention", stages: [4] },
      { t: "Avoid dangerous combinations and know when to refer", stages: [6] }
    ],
    pitfalls: [
      { id: "normal-ecg", t: "Reassuring on a normal resting ECG." },
      { id: "bb-verapamil", t: "Beta-blocker with verapamil or diltiazem." },
      { id: "nitrate-pde5", t: "Nitrate with sildenafil." }
    ],
    intro: "<p>Dorji, 58, with <b>hypertension and diabetes</b>, gets a <b>heavy feeling in his chest walking uphill</b>. It goes after he stands still for <b>3 minutes</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pattern", a: "<b>Only with effort; gone within 5 minutes of rest; same for 2 months.</b>", k: "key", why: "Typical stable angina.", sec: "glance" },
        { t: "Pain at rest or getting worse", a: "No.", k: "key", why: "Rest or crescendo pain = ACS.", sec: "glance" },
        { t: "Smoking, doma", a: "Chews doma; ex-smoker.", k: "ok", why: "Risk factor to stop.", sec: "manage" },
        { t: "Sildenafil use", a: "<b>Uses sildenafil occasionally.</b>", k: "key", why: "Never with nitrates.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "BP", a: "<b>148/90.</b>", k: "key", why: "Target under 130/80.", sec: "manage" },
        { t: "Heart murmur", a: "None.", k: "ok", why: "Aortic stenosis can cause angina.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Resting ECG", tier: 1, tat: 10, a: "<b>Normal.</b>", k: "key", why: "A normal ECG doesn't exclude angina.", sec: "glance" },
        { t: "Hb, HbA1c, lipids, creatinine", tier: 2, tat: 120, a: "<b>Hb 13.8; HbA1c 8.1%; LDL 3.4 mmol/L.</b>", k: "key", why: "Anaemia and risk factors.", sec: "invest" },
        { t: "Troponin", tier: 2, tat: 60, a: "Not needed for stable pattern.", k: "low", why: "For suspected ACS.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Effort chest heaviness, gone in 3 minutes of rest, stable 2 months, normal ECG.", sec: "glance",
        teach: "Typical angina: tight, squeezing chest pain, may spread to jaw, neck or arm; brought on by effort or emotion; relieved by rest or nitrate within 5 minutes. A normal resting ECG doesn't exclude it.",
        options: [
          { t: "Stable angina", ok: true, why: "Typical effort pattern relieved by rest.", ref: "NICE CG126" },
          { t: "Normal ECG — not cardiac", ok: false, harm: 25, pit: "normal-ecg", why: "A normal resting ECG doesn't exclude angina." },
          { t: "Acute coronary syndrome", ok: false, harm: 5, why: "Pain isn't at rest or crescendo." },
          { t: "Gastritis — omeprazole", ok: false, harm: 20, why: "Effort-related pain relieved by rest is angina." }
        ] },
      { type: "choose", tag: "Plan", q: "Treatment plan?", sec: "manage", heal: 15,
        teach: "Relief: isosorbide dinitrate 5 mg SL (NEML) or GTN — sit, one dose, repeat after 5 minutes; call emergency care if pain not gone 5 minutes after the second. Prevent attacks: bisoprolol 2.5–10 mg daily (target resting HR 55–60) or amlodipine 5–10 mg. Prevent MI: aspirin 75 mg, atorvastatin 40–80 mg (NEML 10 mg tablets: 4 = 40 mg), ACE inhibitor with diabetes; BP < 130/80; stop doma and tobacco.",
        options: [
          { t: "SL nitrate plan; bisoprolol 2.5 mg daily titrated to HR 55–60; aspirin 75 mg; atorvastatin 40 mg; enalapril; stop doma", ok: true, why: "Relief, prevention and secondary prevention together.", ref: "NICE CG126; Bhutan STG" },
          { t: "Aspirin 300 mg daily long term", ok: false, harm: 15, why: "300 mg is the acute dose; 75 mg daily long term." },
          { t: "Atorvastatin 40 tablets of 10 mg", ok: false, harm: 30, why: "Tenfold — 4 tablets of 10 mg = 40 mg." },
          { t: "Nitrate only — nothing else", ok: false, harm: 15, why: "Needs prevention and secondary prevention." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does rest relieve it?", sec: "patho",
        teach: "A plaque narrows a coronary artery; flow is enough at rest; exertion raises oxygen demand (HR, BP) beyond supply → ischaemia → pain. Rest or nitrate lowers demand. Beta-blockers slow the heart; nitrates and CCBs dilate; aspirin and statins stabilise plaque.",
        options: [
          { t: "Effort raises demand beyond what the narrowed artery supplies; rest lowers demand", ok: true, why: "This explains each drug choice.", ref: "Chapter" },
          { t: "Spasm of the oesophagus", ok: false, why: "Coronary supply–demand mismatch." },
          { t: "Artery fully blocked", ok: false, why: "That's MI; flow is enough at rest." },
          { t: "Lung problem", ok: false, why: "Ischaemia from a narrowed artery." }
        ] },
      { type: "choose", tag: "Pitfalls", q: "Which advice is right?", sec: "manage",
        teach: "Never nitrate with sildenafil or tadalafil (severe hypotension). Don't combine a beta-blocker with verapamil or diltiazem in primary care; combine with amlodipine. Symptoms despite two drugs, high-risk test or heart failure → cardiology.",
        options: [
          { t: "No sildenafil with nitrates; if uncontrolled add amlodipine (not verapamil); refer if two drugs fail", ok: true, why: "Safe combination and correct referral.", ref: "NICE CG126" },
          { t: "Add verapamil to bisoprolol", ok: false, harm: 30, pit: "bb-verapamil", why: "Risk of heart block and bradycardia." },
          { t: "Sildenafil is fine with nitrates", ok: false, harm: 35, pit: "nitrate-pde5", why: "The combination causes severe hypotension." },
          { t: "Never refer stable angina", ok: false, harm: 15, why: "Refer if symptoms persist on two drugs." }
        ] }
    ],
    debrief: `<ul><li><b>Typical angina:</b> effort pain relieved by rest/nitrate within 5 min; normal ECG doesn't exclude.</li>
      <li><b>SL nitrate:</b> repeat after 5 min; call if not gone 5 min after the second.</li>
      <li><b>Prevent attacks:</b> bisoprolol (HR 55–60) or amlodipine; combine BB + amlodipine, never verapamil.</li>
      <li><b>Prevent MI:</b> aspirin 75 mg, atorvastatin 40–80 mg, ACE inhibitor in diabetes; no nitrate with sildenafil.</li></ul>`
  });

  /* ===================== 2. DILI on TB treatment ===================== */
  add({
    id: "dili-tb-samtse", chapter: "dili-adult", chapterTitle: "Drug-Induced Liver Injury (DILI)",
    title: "Yellow eyes in week five", teaser: "A woman five weeks into TB treatment is vomiting and her eyes are yellow. Her ALT is 620. Work out the pattern, know which law applies, and decide what to stop.", specialty: "Gastroenterology", hue: 50, level: 3, diff: 3, band: 3,
    badge: "Hy's Law Means Danger", diagnosis: "Hepatocellular DILI with jaundice from anti-TB drugs",
    patient: "Woman, 34, on HRZE for pulmonary TB", setting: "District hospital, Samtse",
    vitals: { BP: "108/70", HR: "96", Temp: "37.0 °C", GCS: "15" }, start: 40, target: 145,
    objectives: [
      { t: "Classify the injury with the R ratio and Hy's law", stages: [3] },
      { t: "Stop drugs, test for viral hepatitis, supportive care", stages: [4] },
      { t: "Recognise liver failure", stages: [6] }
    ],
    pitfalls: [
      { id: "continue", t: "Continuing the drugs." },
      { id: "sedate", t: "Sedating a liver patient." },
      { id: "rechallenge", t: "Restarting all drugs at once." }
    ],
    intro: "<p>A 34-year-old, <b>5 weeks into TB treatment</b>, has <b>vomiting and yellow eyes</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Drugs and herbs", a: "<b>HRZE; no herbal products.</b>", k: "key", why: "Anti-TB drugs are a common culprit.", sec: "glance" },
        { t: "Alcohol", a: "None.", k: "ok", why: "Other liver causes.", sec: "ddx" },
        { t: "Confusion, bleeding", a: "None.", k: "key", why: "Liver failure signs.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Eyes", a: "<b>Jaundiced.</b>", k: "key", why: "Jaundice raises the risk.", sec: "glance" },
        { t: "Flap (asterixis)", a: "Absent.", k: "ok", why: "Encephalopathy.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "LFT, INR", tier: 2, tat: 120, a: "<b>ALT 620 (ULN 40), ALP 140 (ULN 120), bilirubin 4.2 mg/dL, INR 1.3.</b>", k: "key", why: "Calculate R and check Hy's law.", sec: "glance" },
        { t: "HBsAg, anti-HCV, HAV and HEV IgM", tier: 2, tat: 240, a: "<b>All negative.</b>", k: "key", why: "Exclude viral hepatitis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Classify", q: "R = (620/40) ÷ (140/120). Pattern?", sec: "glance",
        teach: "R = (ALT/ULN)/(ALP/ULN): > 5 hepatocellular, < 2 cholestatic, 2–5 mixed. Here 15.5 ÷ 1.17 ≈ 13 → hepatocellular. Hy's law (ALT > 3×ULN + bilirubin > 2.5 mg/dL) carries high mortality.",
        options: [
          { t: "Hepatocellular DILI with jaundice — Hy's law, high risk", ok: true, why: "R ≈ 13 and bilirubin 4.2.", ref: "LiverTox; Bhutan TB guideline" },
          { t: "Cholestatic DILI", ok: false, harm: 10, why: "An R above 5 is hepatocellular." },
          { t: "Mild enzyme rise — continue", ok: false, harm: 30, pit: "continue", why: "ALT 15× ULN with jaundice." },
          { t: "Mixed (R 2–5)", ok: false, harm: 5, why: "R is about 13, well above 5." }
        ] },
      { type: "choose", tag: "Manage", q: "Now?", sec: "manage", heal: 15,
        teach: "Stop the suspect drugs (Bhutan TB stop rule: ALT ≥ 5×ULN, or ≥ 3×ULN with symptoms/jaundice); test for viral hepatitis; admit if vomiting, INR high or confused; fluids, vitamin K for raised INR, avoid sedatives; report. Anti-TB drugs are reintroduced one at a time once LFT recovers (TB page).",
        options: [
          { t: "Stop HRZE, admit, IV fluids, monitor LFT and INR daily, avoid sedatives, report; plan one-at-a-time reintroduction", ok: true, why: "Stop early — most recover.", ref: "Bhutan TB guideline; LiverTox" },
          { t: "Continue HRZE — TB is more dangerous", ok: false, harm: 35, pit: "continue", why: "Stop rule met; risk of liver failure." },
          { t: "Diazepam for vomiting and restlessness", ok: false, harm: 25, pit: "sedate", why: "Avoid sedatives in liver injury." },
          { t: "Restart all four drugs next week together", ok: false, harm: 25, pit: "rechallenge", why: "Reintroduce one at a time after recovery." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does a drug cause this?", sec: "patho",
        teach: "A toxic metabolite or immune reaction causes hepatocyte death (ALT) or blocks bile flow (ALP); severe cases cause jaundice, coagulopathy and encephalopathy.",
        options: [
          { t: "A toxic metabolite or immune reaction kills liver cells", ok: true, why: "Explains the ALT pattern.", ref: "Chapter" },
          { t: "Gallstones", ok: false, why: "Hepatocellular drug injury." },
          { t: "TB has spread to the liver", ok: false, why: "This is drug injury, not TB spread." },
          { t: "Haemolysis", ok: false, why: "ALT 620 is liver cell injury." }
        ] },
      { type: "choose", tag: "Day 3", scene: "<p><b>Day 3:</b> she is drowsy, INR 2.1, with a flap.</p>", q: "Now?", sec: "manage",
        teach: "INR rise or confusion = acute liver failure: transfer to a liver/transplant-capable centre; consider a 3-day acetylcysteine course in DILI liver failure (especially early encephalopathy); vitamin K; avoid sedatives; no lactulose (it is for cirrhosis).",
        options: [
          { t: "Acute liver failure: urgent transfer; consider acetylcysteine; vitamin K; no sedatives", ok: true, why: "Early encephalopathy benefits most.", ref: "AASLD" },
          { t: "Continue observation on the ward", ok: false, harm: 30, why: "Liver failure needs a specialist centre." },
          { t: "Sedate for agitation", ok: false, harm: 30, pit: "sedate", why: "Sedation worsens encephalopathy." },
          { t: "Restart rifampicin", ok: false, harm: 35, pit: "rechallenge", why: "Never during liver failure." }
        ] }
    ],
    debrief: `<ul><li><b>R = (ALT/ULN)/(ALP/ULN):</b> &gt; 5 hepatocellular, &lt; 2 cholestatic.</li>
      <li><b>Hy's law</b> (ALT &gt; 3× + bilirubin &gt; 2.5) = high mortality.</li>
      <li><b>Stop the drug,</b> test viral hepatitis, admit, no sedatives; reintroduce TB drugs one at a time.</li>
      <li><b>INR rise or confusion</b> = liver failure → transfer; consider acetylcysteine.</li></ul>`
  });

  /* ===================== 3. Chronic pancreatitis ===================== */
  add({
    id: "chronic-pancreatitis-ara", chapter: "chronic-pancreatitis-adult", chapterTitle: "Chronic Pancreatitis",
    title: "Oily stools and constant pain", teaser: "A 41-year-old who drinks ara daily has had epigastric pain for three years — now constant — with oily stools and 8 kg weight loss. His amylase is normal. That doesn't rule anything out.", specialty: "Gastroenterology", hue: 35, level: 3, diff: 3, band: 3,
    badge: "Pain, Fat, Sugar", diagnosis: "Chronic calcific pancreatitis (alcohol) with type 3c diabetes",
    patient: "Man, 41, farmer", setting: "District hospital, Trongsa",
    vitals: { BP: "118/74", HR: "82", Weight: "48 kg", BMI: "17.6" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise chronic pancreatitis despite normal amylase", stages: [3] },
      { t: "Treat pain, malabsorption and diabetes", stages: [4] },
      { t: "Plan follow-up and red flags", stages: [6] }
    ],
    pitfalls: [
      { id: "amylase", t: "Excluding it on normal amylase." },
      { id: "opioid", t: "Long-term opioids first." },
      { id: "tight-sugar", t: "Tight glucose targets in a drinker." }
    ],
    intro: "<p>A 41-year-old who <b>drinks ara daily and smokes</b> has had epigastric pain for 3 years, <b>now constant</b>, with <b>oily stools</b> and <b>8 kg weight loss</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Pain", a: "<b>Epigastric, through to the back, eased by leaning forward.</b>", k: "key", why: "Pancreatic pain.", sec: "presentation" },
        { t: "Stools", a: "<b>Greasy, floating, hard to flush.</b>", k: "key", why: "Steatorrhoea.", sec: "presentation" },
        { t: "Thirst, urination", a: "Increased.", k: "ok", why: "Diabetes.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Weight", a: "<b>BMI 17.6; muscle wasting.</b>", k: "key", why: "Malabsorption.", sec: "presentation" },
        { t: "Jaundice", a: "None.", k: "ok", why: "Bile duct obstruction is a complication.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Abdominal X-ray", tier: 2, tat: 30, a: "<b>Pancreatic calcification.</b>", k: "key", why: "Seen in about 30%.", sec: "glance" },
        { t: "Amylase/lipase", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Often normal in chronic disease.", sec: "glance" },
        { t: "HbA1c", tier: 2, tat: 60, a: "<b>8.4%.</b>", k: "key", why: "Type 3c diabetes.", sec: "manage" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Constant pain, steatorrhoea, weight loss, calcification, normal amylase.", sec: "glance",
        teach: "Chronic pancreatitis: pain, malabsorption and diabetes, with higher cancer risk. Amylase/lipase are often normal. X-ray calcification in about 30%; ultrasound, CT or MRCP; faecal elastase.",
        options: [
          { t: "Chronic calcific pancreatitis with type 3c diabetes", ok: true, why: "Pain, steatorrhoea, calcification and diabetes.", ref: "NICE NG104" },
          { t: "Amylase normal — not pancreatic", ok: false, harm: 20, pit: "amylase", why: "Amylase is often normal in chronic disease." },
          { t: "Peptic ulcer only", ok: false, harm: 15, why: "Steatorrhoea and calcification." },
          { t: "Irritable bowel", ok: false, harm: 20, why: "Weight loss and calcification are organic." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Stop alcohol and smoking. Pain: paracetamol first; short courses of tramadol/morphine with caution; amitriptyline or gabapentin for neuropathic pain. Enzymes with every meal: 25,000–50,000 units lipase per meal, half with snacks (not on NEML — private/referral supply). Dietitian; fat-soluble vitamins. Diabetes: avoid tight targets in drinkers (hypoglycaemia).",
        options: [
          { t: "Alcohol and smoking cessation; paracetamol ± short tramadol; enzymes 25,000–50,000 units lipase per meal; dietitian; cautious diabetes targets", ok: true, why: "Covers pain, fat and sugar.", ref: "NICE NG104" },
          { t: "Long-term morphine as first line", ok: false, harm: 25, pit: "opioid", why: "Dependence risk; paracetamol first." },
          { t: "Enzymes 2,500 units per meal", ok: false, harm: 20, why: "Tenfold too low; 25,000–50,000." },
          { t: "Tight HbA1c target with high-dose insulin", ok: false, harm: 25, pit: "tight-sugar", why: "Hypoglycaemia risk (glucagon loss, alcohol)." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is he diabetic and malabsorbing?", sec: "patho",
        teach: "Repeated injury → fibrosis, duct strictures, stones, atrophy → loss of enzyme-producing and islet cells (insulin and glucagon).",
        options: [
          { t: "Scarring destroys both enzyme cells and islets (insulin and glucagon)", ok: true, why: "Explains hypoglycaemia risk too.", ref: "Chapter" },
          { t: "Type 1 autoimmune diabetes", ok: false, why: "Type 3c from pancreatic damage." },
          { t: "Bowel infection", ok: false, why: "It is enzyme loss, not infection." },
          { t: "Liver failure", ok: false, why: "It is pancreatic destruction." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Long-term plan?", sec: "followup",
        teach: "HbA1c every 6 months; nutrition yearly; bone density every 2 years; investigate cancer if pain changes; look for pseudocyst, duct stone, duodenal or bile duct obstruction.",
        options: [
          { t: "HbA1c 6-monthly, nutrition yearly, bone density 2-yearly; image if pain changes, jaundice or weight drops", ok: true, why: "Catches complications and cancer.", ref: "NICE NG104" },
          { t: "No follow-up once pain settles", ok: false, harm: 20, why: "Diabetes, bone and cancer risk persist." },
          { t: "Yearly amylase only", ok: false, harm: 15, why: "Amylase doesn't monitor it." },
          { t: "Ignore new jaundice", ok: false, harm: 25, why: "Bile duct obstruction or cancer." }
        ] }
    ],
    debrief: `<ul><li><b>Pain + steatorrhoea + diabetes;</b> amylase often normal; calcification on X-ray in ~30%.</li>
      <li><b>Stop alcohol and smoking;</b> paracetamol first; opioids short and cautious.</li>
      <li><b>Enzymes 25,000–50,000 units lipase</b> per meal (not on NEML).</li>
      <li><b>Type 3c diabetes:</b> avoid tight targets; HbA1c 6-monthly; image if pain changes.</li></ul>`
  });

  /* ===================== 4. Adult nephrotic syndrome ===================== */
  add({
    id: "nephrotic-adult-wangdue", chapter: "glomerular-adult", chapterTitle: "Nephrotic & Nephritic Syndrome: Approach",
    title: "Frothy urine, swollen legs", teaser: "A 45-year-old has two months of leg swelling and frothy urine. Urine dipstick 4+ protein, albumin 18. His creatinine is normal — for now. Name the syndrome, then protect the kidney and the veins.", specialty: "Nephrology", hue: 200, level: 3, diff: 3, band: 3,
    badge: "Protein Out, Water In", diagnosis: "Adult nephrotic syndrome",
    patient: "Man, 45, teacher", setting: "District hospital, Wangdue",
    vitals: { BP: "146/92", HR: "78", Weight: "+6 kg", SpO2: "98%" }, start: 50, target: 145,
    objectives: [
      { t: "Tell nephrotic from nephritic", stages: [3] },
      { t: "Supportive treatment and referral for biopsy", stages: [4] },
      { t: "Recognise RPGN", stages: [6] }
    ],
    pitfalls: [
      { id: "no-ace", t: "No ACE inhibitor." },
      { id: "dose-error", t: "Dose errors." },
      { id: "miss-rpgn", t: "Missing rapidly rising creatinine." }
    ],
    intro: "<p>A 45-year-old has <b>2 months of leg swelling and frothy urine</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Urine", a: "<b>Frothy; not red.</b>", k: "key", why: "Protein, not blood.", sec: "presentation" },
        { t: "Rash, joint pain, haemoptysis", a: "None.", k: "ok", why: "Systemic clues.", sec: "presentation" },
        { t: "Diabetes", a: "No.", k: "key", why: "Diabetic kidney disease.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Oedema", a: "<b>Pitting to the knees, periorbital.</b>", k: "key", why: "Nephrotic oedema.", sec: "presentation" },
        { t: "Calves", a: "Soft, equal.", k: "ok", why: "DVT risk.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine dipstick + microscopy", tier: 1, tat: 10, a: "<b>4+ protein; no blood; no casts.</b>", k: "key", why: "Nephrotic, not nephritic.", sec: "invest" },
        { t: "UPCR, albumin, creatinine, lipids", tier: 2, tat: 120, a: "<b>UPCR 650 mg/mmol; albumin 18 g/L; creatinine normal; cholesterol high.</b>", k: "key", why: "Meets criteria.", sec: "glance" },
        { t: "HBV, HCV, HIV, glucose", tier: 2, tat: 120, a: "Negative.", k: "ok", why: "Secondary causes.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnose", q: "UPCR 650, albumin 18, oedema, no haematuria.", sec: "glance",
        teach: "Nephrotic: proteinuria > 3.5 g/day (UPCR > 300 mg/mmol) + albumin < 30 + oedema. Nephritic: haematuria with RBC casts + hypertension + rising creatinine ± oliguria.",
        options: [
          { t: "Nephrotic syndrome", ok: true, why: "Meets all three criteria.", ref: "KDIGO 2021" },
          { t: "Nephritic syndrome", ok: false, harm: 10, why: "There is no haematuria and no casts." },
          { t: "Heart failure", ok: false, harm: 15, why: "Massive proteinuria and low albumin." },
          { t: "Liver cirrhosis", ok: false, harm: 15, why: "Protein is lost in the urine." }
        ] },
      { type: "choose", tag: "Treat", q: "Supportive plan?", sec: "manage", heal: 15,
        teach: "ACE inhibitor/ARB (enalapril 2.5–20 mg twice daily) to BP 120–130 systolic and to cut proteinuria; salt < 2 g sodium/day; loop diuretic (high doses often needed); statin for persistent dyslipidaemia; anticoagulation by risk; vaccinate; refer to nephrology (JDWNRH) for biopsy before specific therapy.",
        options: [
          { t: "Enalapril 2.5 mg twice daily titrated; furosemide; salt < 2 g sodium; statin; vaccines; refer for biopsy", ok: true, why: "Reduces proteinuria and oedema; biopsy guides therapy.", ref: "KDIGO 2021" },
          { t: "Diuretic only", ok: false, harm: 15, pit: "no-ace", why: "ACE inhibitor reduces proteinuria." },
          { t: "Enalapril 25 mg twice daily to start", ok: false, harm: 25, pit: "dose-error", why: "Tenfold start — begin 2.5 mg and titrate." },
          { t: "Prednisolone 1 mg/kg without biopsy or referral", ok: false, harm: 15, why: "Adult specific therapy depends on biopsy." }
        ] },
      { type: "choose", tag: "Why?", q: "Why is he swollen and at risk of clots?", sec: "patho",
        teach: "Podocyte injury leaks protein: low albumin → oedema; loss of anticoagulant proteins → thrombosis (renal vein, DVT, PE); infections.",
        options: [
          { t: "Leaky glomeruli lose albumin and anticoagulant proteins", ok: true, why: "Explains oedema and thrombosis.", ref: "Chapter" },
          { t: "Heart pump failure", ok: false, why: "It is a protein leak, not pump failure." },
          { t: "Too much salt only", ok: false, why: "The protein leak drives the oedema." },
          { t: "Kidney infection", ok: false, why: "It is podocyte injury, not infection." }
        ] },
      { type: "choose", tag: "Another patient", scene: "<p><b>A 52-year-old woman:</b> cola urine, BP 170/100, red-cell casts, creatinine 1.1 → 2.4 → 3.8 mg/dL over 5 days, haemoptysis.</p>", q: "Now?", sec: "glance",
        teach: "RPGN: creatinine rising over days → same-day nephrology. Causes: ANCA, anti-GBM, lupus; pulse methylprednisolone 500–1000 mg × 3, cyclophosphamide or rituximab, plasma exchange for anti-GBM (specialist).",
        options: [
          { t: "RPGN — same-day nephrology referral (ANCA, anti-GBM, complement sent)", ok: true, why: "Kidneys are lost within days.", ref: "KDIGO 2021" },
          { t: "Recheck creatinine next month", ok: false, harm: 35, pit: "miss-rpgn", why: "In RPGN, kidneys are lost within days." },
          { t: "Treat as UTI", ok: false, harm: 25, pit: "miss-rpgn", why: "Casts and haemoptysis = RPGN." },
          { t: "Methylprednisolone 5,000 mg", ok: false, harm: 30, pit: "dose-error", why: "Tenfold — 500–1000 mg × 3 by specialist." }
        ] }
    ],
    debrief: `<ul><li><b>Nephrotic:</b> UPCR &gt; 300, albumin &lt; 30, oedema; <b>nephritic:</b> haematuria, casts, hypertension, rising creatinine.</li>
      <li><b>Supportive:</b> ACE inhibitor (start low), salt &lt; 2 g Na, loop diuretic, statin, vaccines.</li>
      <li><b>Biopsy</b> before specific therapy in adults.</li>
      <li><b>RPGN:</b> creatinine rising over days → same-day nephrology.</li></ul>`
  });

  /* ===================== 5. Urgent dialysis ===================== */
  add({
    id: "dialysis-urgent-egfr7", chapter: "dialysis-adult", chapterTitle: "Dialysis — Indications, Access and Complications",
    title: "eGFR 7 and breathless", teaser: "A 56-year-old with diabetic CKD (eGFR 7) has been vomiting and itching for two weeks; now he's breathless, potassium 6.8 despite treatment, bicarbonate 12. Medicine has run out of answers.", specialty: "Nephrology", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Know When to Dialyse", diagnosis: "End-stage diabetic CKD needing urgent haemodialysis",
    patient: "Man, 56, diabetic CKD", setting: "District hospital, Mongar",
    vitals: { BP: "168/96", HR: "98", RR: "28", SpO2: "89%" }, start: 35, target: 145,
    objectives: [
      { t: "Recognise urgent dialysis indications", stages: [3] },
      { t: "Choose access and run a gentle first session", stages: [4] },
      { t: "Protect the fistula arm and plan long term", stages: [6] }
    ],
    pitfalls: [
      { id: "delay", t: "Delaying dialysis." },
      { id: "fistula-arm", t: "Using the fistula arm for needles or BP." },
      { id: "aggressive", t: "Long aggressive first session." }
    ],
    intro: "<p>A 56-year-old with <b>diabetic CKD (eGFR 7)</b> has 2 weeks of <b>vomiting, itching and breathlessness</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Urine output", a: "Reduced.", k: "ok", why: "Fluid overload.", sec: "presentation" },
        { t: "Medical treatment so far", a: "<b>Insulin–dextrose, salbutamol, furosemide given; little effect.</b>", k: "key", why: "Refractory to medical treatment.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Chest", a: "<b>Bilateral crackles.</b>", k: "key", why: "Pulmonary oedema.", sec: "presentation" },
        { t: "Pericardial rub", a: "None.", k: "key", why: "Uraemic pericarditis is an urgent indication.", sec: "presentation" },
        { t: "Asterixis", a: "Mild.", k: "ok", why: "Uraemia.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "K, bicarbonate, urea", tier: 2, tat: 60, a: "<b>K 6.8 mmol/L despite treatment; HCO₃ 12.</b>", k: "key", why: "Refractory hyperkalaemia and acidosis.", sec: "glance" },
        { t: "ECG", tier: 1, tat: 5, a: "Peaked T waves.", k: "key", why: "Cardiac danger from potassium.", sec: "presentation" }
      ] },
      { type: "choose", tag: "Decide", q: "Refractory K 6.8, HCO₃ 12, pulmonary oedema, eGFR 7.", sec: "glance",
        teach: "Urgent dialysis: refractory fluid overload, hyperkalaemia, metabolic acidosis, uraemic pericarditis or encephalopathy, some poisonings. Bhutan STG: dialysis for AKI with hyperkalaemia or pulmonary oedema; refer CKD to a specialist centre.",
        options: [
          { t: "Urgent haemodialysis — three refractory indications", ok: true, why: "Medical treatment has failed.", ref: "Merck; Bhutan STG" },
          { t: "Keep repeating medical treatment for days", ok: false, harm: 30, pit: "delay", why: "Refractory indications need dialysis." },
          { t: "Send home with diuretics", ok: false, harm: 35, pit: "delay", why: "Life-threatening potassium and oedema." },
          { t: "Plan dialysis in 6 months", ok: false, harm: 30, pit: "delay", why: "Indications are urgent now." }
        ] },
      { type: "choose", tag: "Access", q: "How to dialyse today?", sec: "manage", heal: 15,
        teach: "Catheter: right internal jugular preferred; non-tunnelled line lasts 2–6 weeks with strict asepsis; use only for dialysis. Prevent dysequilibrium with short, gentle first sessions. Anticoagulate the circuit (heparin) or saline flushes.",
        options: [
          { t: "Right internal jugular dialysis catheter; short gentle first session; line for dialysis only", ok: true, why: "Fast safe access; avoids dysequilibrium.", ref: "Merck" },
          { t: "Long 5-hour aggressive first session", ok: false, harm: 25, pit: "aggressive", why: "A long first session risks dysequilibrium." },
          { t: "Wait 2–3 months for a fistula to mature", ok: false, harm: 30, pit: "delay", why: "A fistula takes months — too late today." },
          { t: "Use the dialysis line for antibiotics and blood draws", ok: false, harm: 20, why: "Dialysis only — infection risk." }
        ] },
      { type: "choose", tag: "Why?", q: "How does dialysis fix potassium and acid?", sec: "patho",
        teach: "Blood and dialysate are separated by a membrane: diffusion removes urea, creatinine and potassium and adds bicarbonate; filtration removes water. It doesn't replace erythropoietin or activated vitamin D.",
        options: [
          { t: "Diffusion across a membrane removes potassium and adds bicarbonate; filtration removes water", ok: true, why: "This explains each correction.", ref: "Chapter" },
          { t: "It replaces all kidney hormones", ok: false, why: "Anaemia and bone still need drugs." },
          { t: "It filters only water", ok: false, why: "Diffusion clears solutes." },
          { t: "It works like a diuretic", ok: false, why: "It works by membrane exchange." }
        ] },
      { type: "choose", tag: "Long term", q: "Planning after he stabilises?", sec: "manage",
        teach: "AV fistula (matures in 2–3 months) — ideally at least 6 months before need; protect that arm: no BP cuffs, cannulas or blood draws. Hepatitis B vaccination before HD. Anaemia: erythropoietin + IV iron; phosphate binders; diet.",
        options: [
          { t: "AV fistula in the non-dominant arm; protect that arm; hepatitis B vaccine; erythropoietin + iron; diet", ok: true, why: "Fistula is the best long-term access.", ref: "Merck" },
          { t: "Take blood from the fistula arm", ok: false, harm: 20, pit: "fistula-arm", why: "Always protect the fistula arm." },
          { t: "Keep the neck catheter for years", ok: false, harm: 15, why: "Non-tunnelled lines last 2–6 weeks." },
          { t: "Stop erythropoietin — dialysis fixes anaemia", ok: false, harm: 20, why: "Dialysis doesn't replace erythropoietin." }
        ] }
    ],
    debrief: `<ul><li><b>Urgent dialysis:</b> refractory fluid, potassium, acidosis, pericarditis, encephalopathy, some poisons.</li>
      <li><b>Access today:</b> right IJ catheter; short gentle first session.</li>
      <li><b>Fistula:</b> matures 2–3 months; protect that arm.</li>
      <li><b>Dialysis doesn't replace</b> erythropoietin or vitamin D; hepatitis B vaccine.</li></ul>`
  });
})();
