/* Clinical Quest cases, set 73 (17 Dec 2026): RESIDENT band 4, set 3 (session 37d0f154): childhood CKD from posterior urethral valves, lung cancer, TTP and HUS, phaeochromocytoma and primary aldosteronism, primary hyperparathyroidism.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    ckdUs: {src: "images/eskd-ultrasound.jpg",cap: "Small, diffusely echogenic kidney of advanced CKD (adult example image)",by: "Hansen et al., Diagnostics 2016",lic: "CC BY 4.0",page: "https://commons.wikimedia.org/wiki/File:Ultrasonography_of_end-stage_chronic_kidney_disease.jpg"},
    cxr: {src: "images/lung-cancer-cxr.jpg",cap: "Lung mass on chest X-ray (illustrative teaching image)",by: "James Heilman, MD",lic: "CC BY-SA 4.0",page: "https://commons.wikimedia.org/wiki/File:Lung_Cancer_on_Chest_X-Ray.jpg"}
  };

  /* ===================== 1. Childhood CKD from posterior urethral valves ===================== */
  add({
    id: "ckd-valves-boy-4y", chapter: "ckd-child", chapterTitle: "Chronic Kidney Disease — Children & Adolescents",
    title: "Short, thirsty and wetting the bed", teaser: "A 4-year-old boy is referred because he is the smallest in his class. He drinks huge amounts and wets the bed. His creatinine looks 'nearly normal' to an adult eye. It is three times normal for his age.", specialty: "Paediatric Nephrology", hue: 200, level: 3, diff: 4, band: 4,
    badge: "Grow the Child", diagnosis: "CKD G3b from CAKUT (late-presenting posterior urethral valves) with acidosis, salt wasting, anaemia and renal bone disease",
    patient: "Boy, 4 years, 14 kg, 95 cm", setting: "National referral hospital paediatrics, Thimphu (JDWNRH)",
    vitals: { BP: "104/66", Pulse: "102", Temp: "36.7 °C", Height: "95 cm (<3rd centile)" }, start: 70, target: 140,
    decay: { grace: 135, every: 12, drop: 2, why: "Acidosis, salt loss and bone disease keep stunting his growth." },
    objectives: [
      { t: "Calculate eGFR with height and find the cause", stages: [3, 4] },
      { t: "Put growth first: protein, salt, water and bicarbonate", stages: [5, 6] },
      { t: "Dose iron and enalapril by weight and keep him safe when ill", stages: [7, 8, 9] },
      { t: "Plan growth hormone, transplant and adolescence", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "adult-egfr", t: "Reading a child's creatinine against adult ranges." },
      { id: "protein-restrict", t: "Applying adult protein restriction to a child." },
      { id: "fluid-restrict", t: "Restricting salt or water in a polyuric, salt-wasting child." },
      { id: "nsaid", t: "Giving ibuprofen to a child with CKD." }
    ],
    intro: "<p>A <b>4-year-old boy</b> is referred for <b>short stature</b> and <b>bedwetting</b>. His mother says he <b>drinks large amounts of water</b> and needs the toilet constantly. His creatinine at the district hospital was <b>90 µmol/L</b>, reported as 'mildly raised'.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Drinking, urine, growth", a: "Drinks <b>constantly</b>; wets the bed every night; <b>smallest in his class</b>.", k: "key", min: 1, why: "Polyuria and growth failure are typical of CAKUT with a concentrating defect.", sec: "presentation" },
        { t: "Urine stream", a: "<b>Poor, dribbling stream since infancy</b>; strains to pass urine.", k: "key", min: 1, why: "A poor stream in a boy suggests posterior urethral valves.", sec: "ddx" },
        { t: "Antenatal scans and UTIs", a: "Told at 7 months of pregnancy that his <b>kidneys were swollen</b>; no follow-up. Two febrile UTIs.", k: "key", min: 1, why: "Antenatal hydronephrosis and febrile UTIs mark CAKUT.", sec: "overview" },
        { t: "Family history", a: "None known.", k: "ok", min: 1, why: "Family history, deafness or consanguinity suggest a genetic cause.", sec: "overview" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Height and weight on a WHO chart", a: "<b>Height below the 3rd centile, crossing down</b>; weight on the 3rd.", k: "key", min: 1, why: "Falling height is often the first sign and the most treatable problem.", sec: "presentation" },
        { t: "BP with the correct cuff, against the AAP centile table", a: "104/66 — within the normal range for age and height.", k: "key", min: 1, why: "Hypertension is missed with the wrong cuff or adult cut-offs.", sec: "invest" },
        { t: "Wrists and legs", a: "<b>Widened wrists; mild bowing</b> of the legs.", k: "key", min: 1, why: "Renal rickets shows at the growth plates in children.", sec: "presentation" },
        { t: "Abdomen", a: "Palpable bladder.", k: "ok", min: 1, why: "A palpable bladder supports outflow obstruction.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Creatinine, electrolytes, bicarbonate", tier: 2, tat: 60, a: "<b>Creatinine 90 µmol/L</b> (about 30 expected); Na 132; K 4.6; <b>HCO₃⁻ 17 mmol/L</b>.", k: "key", why: "Acidosis and low sodium both slow growth.", sec: "invest" },
        { t: "FBC, ferritin", tier: 2, tat: 60, a: "<b>Hb 9.5 g/dL</b>; ferritin low.", k: "key", why: "Anaemia needs iron first.", sec: "invest" },
        { t: "Calcium, phosphate, ALP, PTH, 25-OH vitamin D", tier: 3, tat: 120, a: "Calcium low-normal; <b>ALP high; PTH raised</b>; vitamin D low.", k: "key", why: "CKD-MBD on growing bones causes rickets.", sec: "invest" },
        { t: "First-morning urine PCR and ACR", tier: 2, tat: 60, a: "PCR 40 mg/mmol.", k: "key", why: "Proteinuria is measured on a first-morning sample.", sec: "invest" },
        { t: "Kidney and bladder ultrasound", tier: 2, tat: 30, a: "<b>Small bright kidneys</b> with bilateral hydronephrosis; <b>thick-walled bladder</b>.", img: IMG.ckdUs, k: "key", why: "Small dysplastic kidneys with a thick bladder suggest valves.", sec: "invest" },
        { t: "MCUG", tier: 3, tat: 120, a: "<b>Dilated posterior urethra</b> with a valve.", k: "key", why: "MCUG shows posterior urethral valves and reflux.", sec: "ddx" }
      ] },
      { type: "choose", tag: "eGFR", q: "Height 95 cm, creatinine 90 µmol/L. What is his bedside Schwartz eGFR?", sec: "invest",
        teach: "Bedside Schwartz eGFR = 0.413 × height (cm) ÷ creatinine (mg/dL), or 36.5 × height ÷ creatinine (µmol/L). 36.5 × 95 ÷ 90 ≈ 39 mL/min/1.73 m² = G3b. A creatinine of 90 is about three times normal for a 4-year-old.",
        options: [
          { t: "About 39 mL/min/1.73 m² (G3b)", ok: true, why: "36.5 × 95 ÷ 90 ≈ 39; always calculate eGFR with height in children.", ref: "Schwartz 2009" },
          { t: "Creatinine 90 is normal: no CKD", ok: false, harm: 30, pit: "adult-egfr", why: "90 µmol/L is about three times normal for his age." },
          { t: "About 0.4 mL/min/1.73 m²", ok: false, harm: 15, why: "That uses 0.413 with creatinine in µmol/L; with µmol/L the constant is 36.5." },
          { t: "About 95 mL/min/1.73 m²", ok: false, harm: 20, pit: "adult-egfr", why: "Height alone is not the eGFR; dividing by creatinine gives about 39." }
        ] },
      { type: "choose", tag: "Cause", q: "What is the diagnosis and the next step?", sec: "ddx",
        teach: "CAKUT causes about half of childhood CKD. A boy with a poor stream, a thick-walled bladder, polyuria and a dilated posterior urethra has posterior urethral valves presenting late: paediatric urology and nephrology.",
        options: [
          { t: "CKD from posterior urethral valves (CAKUT): paediatric urology and nephrology", ok: true, why: "Boy, poor stream, thick bladder, polyuria and a dilated posterior urethra mean valves.", ref: "KDIGO 2024" },
          { t: "Nutritional rickets: vitamin D only", ok: false, harm: 25, why: "Raised creatinine and PTH mean renal rickets." },
          { t: "Diabetes insipidus", ok: false, harm: 15, why: "Polyuria here comes from damaged kidneys." },
          { t: "Constitutional short stature", ok: false, harm: 25, why: "Falling centiles with CKD are disease, not constitution." }
        ] },
      { type: "choose", tag: "Nutrition", q: "The dietitian asks how much protein he should eat.", sec: "manage",
        teach: "Do not restrict protein. Aim for protein and energy at the upper end of normal for age in G2–G5 (KDIGO). Adult advice of 0.8 g/kg does not apply. Infants often need calorie-dense or tube feeds.",
        options: [
          { t: "Upper end of normal for age: no protein restriction", ok: true, why: "Protein restriction stunts growth in children.", ref: "KDIGO 2024" },
          { t: "0.8 g/kg/day as for adults", ok: false, harm: 25, pit: "protein-restrict", why: "Adult protein restriction stunts growth." },
          { t: "A low-protein diet to protect the kidneys", ok: false, harm: 25, pit: "protein-restrict", why: "Children need protein to grow." },
          { t: "Whatever he wants; no dietitian needed", ok: false, harm: 10, why: "A dietitian is involved to reach energy and protein targets." }
        ] },
      { type: "choose", tag: "Salt, water, acid", q: "He is polyuric, sodium 132, bicarbonate 17. He weighs 14 kg. What do you prescribe?", sec: "manage",
        teach: "Polyuric, salt-wasting children need sodium and water, not restriction. Correct acidosis with sodium bicarbonate 1–2 mmol/kg/day in divided doses to keep bicarbonate at 22 mmol/L or more: 14 kg → 14–28 mmol/day. Acidosis on its own stunts growth.",
        options: [
          { t: "Free water and salt; sodium bicarbonate 14–28 mmol/day (1–2 mmol/kg) in divided doses", ok: true, why: "Salt and water replace losses, and 1–2 mmol/kg × 14 kg = 14–28 mmol corrects acidosis.", ref: "KDIGO 2024" },
          { t: "Restrict salt and fluids to protect the kidneys", ok: false, harm: 30, pit: "fluid-restrict", why: "Restricting salt or water worsens growth and kidney function in a polyuric child." },
          { t: "Sodium bicarbonate 140–280 mmol/day", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "No bicarbonate: mild acidosis is harmless", ok: false, harm: 20, why: "Acidosis alone stunts growth." }
        ] },
      { type: "choose", tag: "Iron", q: "Hb 9.5 g/dL with low ferritin. What first?", sec: "drugs",
        teach: "Anaemia: iron first — oral elemental iron 3 mg/kg/day (range 2–6): 14 kg → 42 mg/day. IV iron if deficiency persists; ESA later with an individualised Hb target (specialist).",
        options: [
          { t: "Oral elemental iron 42 mg/day (3 mg/kg)", ok: true, why: "3 mg/kg × 14 kg = 42 mg elemental iron.", ref: "KDIGO 2026" },
          { t: "Elemental iron 420 mg/day", ok: false, harm: 30, why: "This is a tenfold overdose and dangerous." },
          { t: "Start erythropoietin without iron", ok: false, harm: 15, why: "Iron comes first; ESA needs iron stores." },
          { t: "Transfuse to Hb 12", ok: false, harm: 15, why: "Iron is the first step; transfusion is not routine." }
        ] },
      { type: "choose", tag: "BP later", q: "A year later his BP is above the 95th centile. He now weighs 14 kg still. Which treatment?", sec: "manage",
        teach: "Target office SBP at the 50th–75th centile (24-h MAP ≤50th by ABPM; ESCAPE). First line: ACE inhibitor or ARB. Enalapril 0.08 mg/kg once daily: 14 kg → about 1.1 mg. Check creatinine and K⁺ at 1–2 weeks; teach sick-day rules; avoid starting if eGFR under 30.",
        options: [
          { t: "Enalapril about 1.1 mg once daily (0.08 mg/kg); creatinine and K⁺ at 1–2 weeks; sick-day rules", ok: true, why: "0.08 mg/kg × 14 kg ≈ 1.1 mg; an ACE inhibitor slows progression.", ref: "AAP 2017; ESCAPE 2009" },
          { t: "Enalapril 11 mg once daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Treat only above 140/90, the adult cut-off", ok: false, harm: 20, why: "Children use centile tables and tighter targets." },
          { t: "Enalapril without checking creatinine or potassium", ok: false, harm: 15, why: "Creatinine and K⁺ are checked at 1–2 weeks." }
        ] },
      { type: "choose", tag: "Sick day", q: "He develops diarrhoea and vomiting. His mother calls.", sec: "scenarios",
        teach: "Polyuric children cannot reduce urine output, so they dehydrate fast and get AKI on CKD: early ORS, low threshold for IV fluids, hold the ACE inhibitor (sick-day plan). Paracetamol, never ibuprofen.",
        options: [
          { t: "ORS straight away, hold enalapril, see a doctor early; low threshold for IV fluids", ok: true, why: "He dehydrates fast because he cannot concentrate urine.", ref: "Chapter" },
          { t: "Restrict fluids until the vomiting stops", ok: false, harm: 30, pit: "fluid-restrict", why: "Withholding fluid causes AKI on CKD." },
          { t: "Ibuprofen for the fever", ok: false, harm: 25, pit: "nsaid", why: "NSAIDs harm kidneys; paracetamol is safe." },
          { t: "Continue enalapril as usual", ok: false, harm: 20, why: "ACE inhibitors are held during dehydrating illness." }
        ] },
      { type: "choose", tag: "Still short", q: "After 6 months of good nutrition, salt, bicarbonate and bone treatment, he is still short.", sec: "manage",
        teach: "Growth hormone if short stature persists after correcting nutrition, acidosis, salt balance and bone disease (not on the NEML; referral).",
        options: [
          { t: "Refer for growth hormone now that everything else is corrected", ok: true, why: "GH is used once nutrition, acidosis, salt and bone disease are corrected.", ref: "KDIGO 2024" },
          { t: "Accept it: CKD children are always short", ok: false, harm: 15, why: "Growth failure in CKD is largely treatable." },
          { t: "Growth hormone before correcting acidosis", ok: false, harm: 15, why: "Acidosis, salt and bone must be corrected first." },
          { t: "Restrict protein to slow progression", ok: false, harm: 25, pit: "protein-restrict", why: "Protein restriction stunts growth." }
        ] },
      { type: "choose", tag: "Plan ahead", multi: true, q: "His eGFR is falling. What do you plan with the family? Select all that apply.", sec: "manage",
        teach: "Give live vaccines (MR, varicella) before transplant — they cannot be given afterwards. Pre-emptive transplant gives the best growth, schooling and survival; living related donation is common. PD is usually preferred in small children. Plan years ahead.",
        options: [
          { t: "Complete live vaccines (MR, varicella) before any transplant", ok: true, why: "Live vaccines are contraindicated after transplant.", ref: "KDIGO 2024" },
          { t: "Discuss pre-emptive transplant and possible living donors", ok: true, why: "Pre-emptive transplant gives the best outcomes." },
          { t: "Peritoneal dialysis if dialysis is needed while he is small", ok: true, why: "PD is home-based and gentle for small children." },
          { t: "Wait until he needs emergency dialysis to discuss it", ok: false, harm: 15, why: "Plan years ahead, not in the emergency." }
        ] },
      { type: "choose", tag: "Teenager", q: "A different patient: a 15-year-old girl with CKD on enalapril, about to move to adult care.", sec: "manage",
        teach: "Adolescent girls on ACE inhibitors or ARBs: discuss contraception and pregnancy (teratogenic). Transition: start preparing at 11–14 years, see the young person alone for part of each visit, written handover, visit the adult clinic. Monitor more often in puberty.",
        options: [
          { t: "Contraception counselling (ACE inhibitors are teratogenic) and transition planning with time seen alone", ok: true, why: "ACE inhibitors are fetotoxic, and young adults are at high risk of non-adherence.", ref: "KDIGO 2024" },
          { t: "Transfer her next week with a referral letter only", ok: false, harm: 15, why: "Transition is planned over years with a structured handover." },
          { t: "Talk only to her parents", ok: false, harm: 10, why: "Part of each visit is with the young person alone." },
          { t: "Stop monitoring in puberty: she is stable", ok: false, harm: 15, why: "Puberty is a high-risk period for decline." }
        ] }
    ],
    debrief: "<ul><li>Always calculate eGFR with height: 36.5 × 95 ÷ 90 ≈ 39 (G3b). Creatinine 90 is three times normal at 4 years.</li><li>CAKUT (valves: boy, poor stream, thick bladder) is the commonest cause.</li><li>Growth first: no protein restriction; salt and water for polyuric children; bicarbonate 1–2 mmol/kg/day (14–28 mmol at 14 kg).</li><li>Iron 3 mg/kg/day (42 mg). Enalapril 0.08 mg/kg (≈1.1 mg) with creatinine/K⁺ at 1–2 weeks.</li><li>Sick days: early ORS, hold ACE inhibitor, no ibuprofen.</li><li>GH after corrections; live vaccines before transplant; pre-emptive transplant; transition from 11–14 years.</li></ul>"
  });

  /* ===================== 2. Lung cancer: not another TB course ===================== */
  add({
    id: "lungca-samtse-smoker", chapter: "lung-cancer-adult", chapterTitle: "Lung cancer — adults",
    title: "Two antibiotic courses later", teaser: "A 61-year-old who smoked for 40 years has coughed for 3 months and twice brought up blood. Two antibiotic courses did nothing. Someone has suggested a TB trial. The X-ray and the next referral decide his chances.", specialty: "Respiratory Medicine / Oncology", hue: 210, level: 3, diff: 4, band: 4,
    badge: "Tissue Decides", diagnosis: "Squamous non-small cell lung cancer, right hilar, with a mediastinal node (stage 3)",
    patient: "Man, 61 years", setting: "District hospital, Samtse → national referral hospital",
    vitals: { Pulse: "88", BP: "132/80", SpO2: "95%", Weight: "−6 kg" }, start: 70, target: 137,
    decay: { grace: 132, every: 12, drop: 2, why: "Every month of delay allows the tumour to spread beyond cure." },
    objectives: [
      { t: "Recognise suspected lung cancer and refer without empirical TB treatment", stages: [3, 4] },
      { t: "Stage and sample correctly so tissue decides treatment", stages: [5, 6] },
      { t: "Know who needs an urgent X-ray or referral", stages: [7, 8] },
      { t: "Manage SVC obstruction, effusion and symptoms", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "tb-empirical", t: "Starting TB treatment for a mass without positive bacteriology." },
      { id: "abx-repeat", t: "More antibiotic courses for a smoker's persistent cough." },
      { id: "no-ngs", t: "Taking a small biopsy without molecular testing." },
      { id: "morphine-withhold", t: "Withholding morphine for breathlessness or cough." }
    ],
    intro: "<p>A <b>61-year-old man</b> who has <b>smoked 20 cigarettes a day for 40 years</b> has had a <b>cough for 3 months</b> and has <b>twice coughed up streaks of blood</b>. He has lost <b>6 kg</b>. Two antibiotic courses did not help.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Cough and haemoptysis", a: "<b>3 months</b>; streaks of blood twice.", k: "key", min: 1, why: "Unexplained haemoptysis at 40 or over needs urgent referral.", sec: "glance" },
        { t: "Smoking and exposures", a: "<b>40 years</b>, 20 a day; wood-stove kitchen.", k: "key", min: 1, why: "Tobacco is the main cause; household smoke adds risk.", sec: "overview" },
        { t: "Weight, appetite, fatigue", a: "<b>6 kg lost</b>; poor appetite.", k: "key", min: 1, why: "Weight and appetite loss are referral symptoms.", sec: "presentation" },
        { t: "TB symptoms and contacts", a: "No night sweats; no TB contact.", k: "ok", min: 1, why: "TB is common and must be tested for, but cancer and TB can coexist.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Hands, nodes", a: "<b>Clubbing</b>; no cervical or supraclavicular nodes.", k: "key", min: 1, why: "Clubbing and nodes are signs that support referral.", sec: "presentation" },
        { t: "Chest", a: "<b>Reduced breath sounds, right upper zone.</b>", k: "key", min: 1, why: "Signs of collapse or effusion point to a central tumour.", sec: "presentation" },
        { t: "Face, neck veins, voice", a: "No facial swelling; neck veins normal; voice normal.", k: "ok", min: 1, why: "Facial swelling with distended veins would mean SVC obstruction.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Chest X-ray (PA)", tier: 1, tat: 20, a: "<b>5 cm right hilar mass with collapse of the right upper lobe.</b>", img: IMG.cxr, k: "key", why: "A mass on X-ray in a smoker over 40 means urgent referral.", sec: "invest" },
        { t: "Sputum AFB and GeneXpert", tier: 2, tat: 120, a: "<b>Negative.</b>", k: "key", why: "TB is tested for; a negative result with a persistent mass means CT and biopsy.", sec: "manage" },
        { t: "CBC, sodium, calcium, liver tests", tier: 2, tat: 60, a: "Hb 118 g/L; sodium and calcium normal.", k: "key", why: "Baseline and paraneoplastic screen.", sec: "invest" },
        { t: "Contrast CT chest, liver, adrenals and lower neck (referral)", tier: 3, tat: 120, a: "Right hilar mass; <b>subcarinal node 14 mm short axis</b>; liver and adrenals clear.", k: "key", why: "Contrast CT stages the disease before any biopsy.", sec: "invest" },
        { t: "Sputum cytology as the diagnostic test", tier: 2, tat: 120, a: "Atypical cells; not typed.", k: "low", why: "Sputum cytology is only for central tumours when invasive tests are declined or not tolerated.", sec: "invest" }
      ] },
      { type: "choose", tag: "Next step", q: "Sputum GeneXpert is negative. A colleague suggests a 'TB trial'. What do you do?", sec: "pearls",
        teach: "Starting TB treatment without bacteriology for a hilar mass misses cancer. A negative TB test in a smoker with a persistent mass means contrast CT and biopsy. Refer urgently if the X-ray suggests cancer or there is unexplained haemoptysis at 40+.",
        options: [
          { t: "Urgent referral to the chest physician / lung cancer team for CT and tissue", ok: true, why: "The X-ray suggests cancer, and GeneXpert is negative.", ref: "NICE NG12" },
          { t: "Empirical TB treatment for 2 months, then review", ok: false, harm: 30, pit: "tb-empirical", why: "Months are lost and cancer is missed." },
          { t: "A third antibiotic course", ok: false, harm: 25, pit: "abx-repeat", why: "Repeated antibiotics for a smoker's cough lose months." },
          { t: "Repeat X-ray in 3 months", ok: false, harm: 25, why: "A mass with haemoptysis needs urgent referral, not watchful waiting." }
        ] },
      { type: "choose", tag: "Smoking", q: "He asks whether stopping smoking matters now.", sec: "manage",
        teach: "Advise stopping smoking as soon as cancer is suspected, explaining why; do not delay surgery to allow it. Offer support for the family too.",
        options: [
          { t: "Yes: stop now, with support — but no treatment will be delayed while he stops", ok: true, why: "Stopping helps treatment, but surgery is not delayed for it.", ref: "NICE NG122" },
          { t: "No point now that he may have cancer", ok: false, harm: 15, why: "Stopping smoking is advised as soon as cancer is suspected." },
          { t: "Surgery will wait until he has stopped for 6 months", ok: false, harm: 20, why: "Surgery is not delayed to allow smoking cessation." },
          { t: "Switch to chewing tobacco instead", ok: false, harm: 20, why: "Chewing tobacco is still tobacco; all forms are harmful and must stop." }
        ] },
      { type: "choose", tag: "Tissue", q: "CT shows a central hilar mass and a 14 mm subcarinal node. How is tissue obtained?", sec: "invest",
        teach: "Bronchoscopy for central lesions; EBUS-TBNA for enlarged (≥10 mm short axis) or PET-positive nodes when nodal stage changes treatment. Samples must be large enough for subtyping and molecular markers (NGS panel).",
        options: [
          { t: "Bronchoscopy for the mass and EBUS sampling of the node, with enough tissue for subtyping and molecular tests", ok: true, why: "Central tumour → bronchoscopy; a 14 mm node changes staging → EBUS; tissue decides the drug.", ref: "NICE NG122" },
          { t: "Sputum cytology only", ok: false, harm: 15, why: "Cytology is for patients who decline or cannot tolerate invasive tests." },
          { t: "A tiny biopsy for histology only", ok: false, harm: 15, pit: "no-ngs", why: "Small samples without molecular testing lead to the wrong first-line treatment." },
          { t: "No tissue needed: CT is diagnostic", ok: false, harm: 20, why: "Tissue confirms the type and markers that decide treatment." }
        ] },
      { type: "choose", tag: "Stage 3", q: "Biopsy: squamous NSCLC; the node is involved; no distant spread (stage 3). Usual approach?", sec: "staging",
        teach: "NSCLC stage 3 (mediastinal nodes or local invasion): chemoradiotherapy (± surgery in selected 3a N2); radical radiotherapy if chemotherapy is not possible. Stage 1–2: lobectomy if fit. Stage 4: systemic therapy by histology, mutations and PD-L1.",
        options: [
          { t: "Chemoradiotherapy through the specialist team (referral abroad)", ok: true, why: "Stage 3 NSCLC is usually treated with chemoradiotherapy.", ref: "NICE NG122" },
          { t: "Lobectomy alone", ok: false, harm: 15, why: "Mediastinal nodal disease usually needs chemoradiotherapy." },
          { t: "Palliative care only: nothing else helps", ok: false, harm: 20, why: "Stage 3 can be treated with radical intent." },
          { t: "TB treatment while waiting", ok: false, harm: 25, pit: "tb-empirical", why: "There is no TB; tissue shows cancer." }
        ] },
      { type: "choose", tag: "Urgent X-ray", q: "A different patient: a 55-year-old ex-smoker with 4 weeks of cough and tiredness.", sec: "scenarios",
        teach: "NICE NG12: urgent chest X-ray at 40+ with 2 or more unexplained symptoms (cough, fatigue, breathlessness, chest pain, weight or appetite loss), or 1 if they have ever smoked.",
        options: [
          { t: "Urgent chest X-ray", ok: true, why: "Two unexplained symptoms at 40+ (and an ex-smoker) qualify.", ref: "NICE NG12" },
          { t: "Amoxicillin and review in a month", ok: false, harm: 15, pit: "abx-repeat", why: "An X-ray is cheap and available in every hospital." },
          { t: "Low-dose CT screening programme", ok: false, harm: 5, why: "There is no screening programme in Bhutan; symptoms need an X-ray now." },
          { t: "Reassure: smoker's cough", ok: false, harm: 20, why: "He meets the criteria for an urgent X-ray." }
        ] },
      { type: "choose", tag: "Normal X-ray", q: "Another patient: a 45-year-old with one episode of unexplained haemoptysis and a normal chest X-ray.", sec: "scenarios",
        teach: "Unexplained haemoptysis at 40+ → urgent referral, even with a normal X-ray.",
        options: [
          { t: "Urgent referral to the chest physician", ok: true, why: "Unexplained haemoptysis at 40+ is a referral criterion on its own.", ref: "NICE NG12" },
          { t: "Normal X-ray: reassure", ok: false, harm: 20, why: "A normal X-ray does not exclude cancer when there is haemoptysis." },
          { t: "Repeat X-ray in a year", ok: false, harm: 15, why: "Haemoptysis needs urgent referral." },
          { t: "Empirical TB treatment", ok: false, harm: 25, pit: "tb-empirical", why: "TB treatment needs bacteriology." }
        ] },
      { type: "choose", tag: "SVC", q: "A different patient with a known right hilar mass has facial swelling and distended neck veins.", sec: "manage",
        teach: "SVC obstruction: sit up, oxygen, urgent oncology/radiotherapy referral; chemotherapy and radiotherapy by stage; stent for severe symptoms.",
        options: [
          { t: "Sit him up, oxygen, urgent oncology/radiotherapy referral; stent if severe", ok: true, why: "SVC obstruction is treated by stage, with a stent for severe symptoms.", ref: "NICE NG122" },
          { t: "Lie him flat", ok: false, harm: 20, why: "Sitting up eases venous congestion." },
          { t: "Furosemide and discharge", ok: false, harm: 20, why: "SVC obstruction needs urgent oncology review." },
          { t: "Antibiotics for facial cellulitis", ok: false, harm: 20, why: "Distended neck veins with a hilar mass mean SVC obstruction." }
        ] },
      { type: "choose", tag: "Effusion", q: "A patient with advanced cancer is breathless with a large pleural effusion.", sec: "manage",
        teach: "Pleural effusion: aspiration or drainage; talc pleurodesis for lasting benefit if it recurs and helps.",
        options: [
          { t: "Therapeutic aspiration; talc pleurodesis if it recurs and helped", ok: true, why: "Drainage relieves breathlessness; pleurodesis gives lasting benefit.", ref: "NICE NG122" },
          { t: "Do nothing: it is terminal", ok: false, harm: 20, why: "Drainage can relieve breathlessness." },
          { t: "Antibiotics for 'pneumonia'", ok: false, harm: 15, why: "A malignant effusion needs drainage." },
          { t: "High-dose furosemide", ok: false, harm: 15, why: "Diuretics do not clear a malignant effusion." }
        ] },
      { type: "choose", tag: "Symptoms", multi: true, q: "Which symptom treatments are right? Select all that apply.", sec: "manage",
        teach: "Cough: opioids such as codeine or morphine. Breathlessness: breathing control and psychosocial support (low-dose oral morphine, expert opinion). Symptomatic brain metastases: dexamethasone at the lowest effective dose. Painful bone metastases: single-fraction radiotherapy if analgesics are not enough.",
        options: [
          { t: "Codeine or morphine for troublesome cough", ok: true, why: "Opioids such as codeine or morphine relieve troublesome cough.", ref: "NICE NG122" },
          { t: "Breathing control and support for breathlessness", ok: true, why: "Non-drug measures help breathlessness." },
          { t: "Single-fraction radiotherapy for painful bone metastases", ok: true, why: "It relieves pain when analgesics are not enough." },
          { t: "Withhold morphine because it is 'addictive'", ok: false, harm: 20, pit: "morphine-withhold", why: "Withholding opioids causes needless suffering." }
        ] }
    ],
    debrief: "<ul><li>40+ with haemoptysis, or symptoms (any one if ever smoked) → urgent X-ray; mass or haemoptysis → urgent referral.</li><li>GeneXpert negative + persistent mass in a smoker = CT and biopsy, never a TB trial or more antibiotics.</li><li>Contrast CT (chest, liver, adrenals, lower neck) before biopsy; bronchoscopy for central tumours, EBUS for nodes ≥10 mm; enough tissue for molecular tests.</li><li>Stage 3 NSCLC: chemoradiotherapy. Stop smoking without delaying treatment.</li><li>SVC obstruction: sit up, urgent oncology, stent if severe. Effusion: drain, pleurodesis.</li><li>Opioids for cough and breathlessness; radiotherapy for bone pain.</li></ul>"
  });

  /* ===================== 3. TTP: confused with platelets of 12 ===================== */
  add({
    id: "ttp-confused-teacher", chapter: "ttp-hus", chapterTitle: "TTP and HUS (Thrombotic Microangiopathy)",
    title: "Platelets twelve, and confused", teaser: "A 32-year-old teacher has two days of headache and muddled speech. Her platelets are 12. It looks like ITP — until someone looks at the blood film. Untreated, this disease kills more than 90%.", specialty: "Haematology", hue: 340, level: 3, diff: 4, band: 4,
    badge: "Look at the Film", diagnosis: "Acquired thrombotic thrombocytopenic purpura (PLASMIC 7)",
    patient: "Woman, 32 years", setting: "Regional referral hospital, Gelephu (no plasma exchange on site)",
    vitals: { GCS: "14", Pulse: "104", BP: "132/84", Temp: "37.2 °C" }, start: 60, target: 139,
    decay: { grace: 134, every: 10, drop: 3, why: "Microthrombi keep forming in brain, heart and gut until treatment starts." },
    objectives: [
      { t: "Recognise thrombotic microangiopathy and score PLASMIC", stages: [3, 4] },
      { t: "Draw ADAMTS13 first, start treatment without waiting, and transfer", stages: [5, 6, 7] },
      { t: "Separate TTP from HUS and other TMAs", stages: [8, 9, 10, 11] }
    ],
    pitfalls: [
      { id: "itp-label", t: "Calling it ITP without looking at the blood film." },
      { id: "wait-adamts", t: "Waiting for the ADAMTS13 result before treating." },
      { id: "plasma-first", t: "Giving plasma before drawing the ADAMTS13 sample." },
      { id: "hus-abx", t: "Giving antibiotics for STEC-HUS." }
    ],
    intro: "<p>A <b>32-year-old teacher</b> has had <b>headache for 2 days</b>, and today she <b>cannot find her words</b>. The district hospital found <b>platelets 12 × 10⁹/L</b> and sent her with a note saying 'ITP?'.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Neurological symptoms", a: "Headache, <b>word-finding difficulty</b> that comes and goes.", k: "key", min: 1, why: "Confusion, seizures and stroke-like signs are common in TTP.", sec: "presentation" },
        { t: "Diarrhoea before this?", a: "<b>No diarrhoea.</b>", k: "key", min: 1, why: "Bloody diarrhoea a week before points to STEC-HUS.", sec: "overview" },
        { t: "Pregnancy, medicines, cancer, transplant", a: "Last period 2 weeks ago; <b>no medicines</b>; no cancer; no transplant.", k: "key", min: 1, why: "Pregnancy, drugs (quinine, ciclosporin, tacrolimus, mitomycin, gemcitabine), cancer and transplant cause other TMAs and change PLASMIC.", sec: "ddx" },
        { t: "Bleeding", a: "A few petechiae only.", k: "ok", min: 1, why: "Bleeding is uncommon despite low platelets: the problem is clotting.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "GCS and neurology", a: "<b>GCS 14</b>, fluctuating; mild expressive dysphasia.", k: "key", min: 1, why: "Neurological involvement is common in TTP and dangerous.", sec: "presentation" },
        { t: "Skin, conjunctivae", a: "Pale, mild jaundice, scattered petechiae.", k: "key", min: 1, why: "Anaemia and jaundice reflect haemolysis.", sec: "presentation" },
        { t: "Temperature", a: "37.2 °C.", k: "ok", min: 1, why: "Fever is usually absent.", sec: "overview" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "FBC", tier: 2, tat: 30, a: "<b>Hb 78 g/L; platelets 12 × 10⁹/L; MCV 88 fL.</b>", k: "key", why: "Thrombocytopenia with anaemia; MCV counts in PLASMIC.", sec: "invest" },
        { t: "Blood film — look yourself", tier: 2, tat: 20, a: "<b>Many schistocytes</b> (helmet and triangular cells).", k: "key", why: "Schistocytes are the key finding.", sec: "invest" },
        { t: "Reticulocytes, LDH, haptoglobin, bilirubin, direct Coombs", tier: 2, tat: 60, a: "Retics 6%; <b>LDH very high; haptoglobin undetectable</b>; <b>Coombs negative</b>.", k: "key", why: "Coombs-negative haemolysis.", sec: "invest" },
        { t: "PT/INR, APTT, fibrinogen", tier: 2, tat: 60, a: "<b>INR 1.1; APTT and fibrinogen normal.</b>", k: "key", why: "Normal clotting separates TMA from DIC.", sec: "invest" },
        { t: "Creatinine, urinalysis, pregnancy test", tier: 2, tat: 60, a: "Creatinine 1.3 mg/dL (115 µmol/L); trace protein; pregnancy test negative.", k: "key", why: "Severe AKI is rare in TTP and dominant in HUS.", sec: "invest" },
        { t: "ADAMTS13 activity and inhibitor (sample before any plasma)", tier: 3, tat: 120, a: "Sample drawn and sent to the reference lab; result in days.", k: "key", why: "The sample is drawn before plasma exchange or any blood product.", sec: "invest" },
        { t: "Troponin and ECG", tier: 2, tat: 60, a: "Troponin mildly raised; sinus tachycardia.", k: "ok", why: "Myocardial involvement causes arrhythmias.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is this?", sec: "ddx",
        teach: "Thrombocytopenia + Coombs-negative haemolysis with schistocytes + normal PT/APTT/fibrinogen = thrombotic microangiopathy. In an adult with neurological signs and little kidney failure, think TTP. ITP has no schistocytes or haemolysis; DIC prolongs clotting.",
        options: [
          { t: "Thrombotic microangiopathy, most likely TTP", ok: true, why: "Low platelets, Coombs-negative haemolysis, schistocytes and normal clotting define TMA; neurological signs fit TTP.", ref: "Merck 2026" },
          { t: "ITP", ok: false, harm: 30, pit: "itp-label", why: "ITP has no schistocytes or haemolysis." },
          { t: "DIC", ok: false, harm: 20, why: "DIC prolongs PT and APTT and lowers fibrinogen; hers are normal." },
          { t: "Autoimmune haemolysis (Evans)", ok: false, harm: 20, why: "The Coombs test is negative." }
        ] },
      { type: "choose", tag: "PLASMIC", q: "Platelets 12, haptoglobin undetectable, no cancer, no transplant, MCV 88, INR 1.1, creatinine 1.3 mg/dL. PLASMIC score?", sec: "staging",
        teach: "PLASMIC: platelets <30; haemolysis (retics >2.5%, undetectable haptoglobin or indirect bilirubin >2 mg/dL); no active cancer; no transplant; MCV <90; INR <1.5; creatinine <2.0 mg/dL — 1 point each. 6–7 = 62–82% chance of ADAMTS13 <10%; 0–4 = 0–4%.",
        options: [
          { t: "7: high probability (62–82%) of severe ADAMTS13 deficiency", ok: true, why: "She meets all seven items.", ref: "ISTH 2020" },
          { t: "5: intermediate", ok: false, harm: 10, why: "MCV 88 and creatinine 1.3 mg/dL both score, giving 7." },
          { t: "3: low", ok: false, harm: 15, why: "Every one of the seven items is present, so the score is 7, not 3." },
          { t: "Cannot score without ADAMTS13", ok: false, harm: 15, pit: "wait-adamts", why: "PLASMIC is used precisely because ADAMTS13 takes days." }
        ] },
      { type: "choose", tag: "First", q: "What comes first, and when does treatment start?", sec: "manage",
        teach: "Take plasma for ADAMTS13 first, then start daily plasma exchange urgently plus glucocorticoids — do not wait for the result when the picture and PLASMIC fit. Waiting risks death in hours to days.",
        options: [
          { t: "Draw ADAMTS13 first, then start treatment now without waiting for the result", ok: true, why: "The diagnosis is lost if plasma is given first, and waiting can be fatal.", ref: "ISTH 2020" },
          { t: "Wait for the ADAMTS13 result, then decide", ok: false, harm: 30, pit: "wait-adamts", why: "Waiting for ADAMTS13 before treating can cause death in hours to days." },
          { t: "Give plasma now; send ADAMTS13 tomorrow", ok: false, harm: 20, pit: "plasma-first", why: "A sample taken after plasma no longer shows the deficiency." },
          { t: "IVIG for ITP", ok: false, harm: 25, pit: "itp-label", why: "The schistocytes and haemolysis show TTP, not ITP; IVIG is not the treatment." }
        ] },
      { type: "choose", tag: "No exchange", q: "Plasma exchange is not available in Gelephu.", sec: "scenarios",
        teach: "Confused woman, platelets 12, schistocytes, normal clotting, no plasma exchange on site: send the ADAMTS13 sample, start steroids, and transfer urgently to a centre with plasma exchange, guided by a haematologist.",
        options: [
          { t: "Send the ADAMTS13 sample, start steroids, urgent transfer to a plasma exchange centre with haematology advice", ok: true, why: "Steroids start now and plasma exchange is the definitive treatment.", ref: "Chapter" },
          { t: "Keep her here until the ADAMTS13 result returns", ok: false, harm: 30, pit: "wait-adamts", why: "Delay is fatal; she needs plasma exchange." },
          { t: "Discharge with prednisolone and review in a week", ok: false, harm: 30, why: "Untreated TTP is more than 90% fatal." },
          { t: "Antibiotics for meningitis", ok: false, harm: 20, why: "The film and haemolysis explain the confusion." }
        ] },
      { type: "choose", tag: "Add-ons", q: "At the plasma exchange centre, what else is usually added in acquired TTP?", sec: "manage",
        teach: "Rituximab is usually added in adults (more for refractory or relapsing disease). Caplacizumab speeds platelet recovery; consider it if ADAMTS13 results are expected within 72 h; stop if ADAMTS13 is over 20%. Exchange continues until platelets and LDH are normal.",
        options: [
          { t: "Rituximab; consider caplacizumab if ADAMTS13 is expected within 72 h; exchange until platelets and LDH normalise", ok: true, why: "These reduce relapse and speed recovery.", ref: "Merck 2026" },
          { t: "Stop exchange once platelets reach 50", ok: false, harm: 20, why: "Exchange continues until platelets and LDH are normal." },
          { t: "Continue caplacizumab even if ADAMTS13 returns above 20%", ok: false, harm: 15, why: "Caplacizumab is stopped if ADAMTS13 is over 20%." },
          { t: "Splenectomy first", ok: false, harm: 15, why: "Plasma exchange, steroids and rituximab are the first-line treatment." }
        ] },
      { type: "choose", tag: "HUS", q: "A different patient: a 4-year-old had bloody diarrhoea a week ago and is now pale and passing little urine. Platelets 40, schistocytes, creatinine high.", sec: "manage",
        teach: "STEC-HUS (about 90% of childhood HUS): supportive care — fluids, electrolytes, transfusion and BP control as needed — and dialysis when needed. No antibiotics; no plasma exchange or steroids.",
        options: [
          { t: "STEC-HUS: supportive care and dialysis if needed; no antibiotics, plasma exchange or steroids", ok: true, why: "STEC-HUS is managed supportively.", ref: "Merck 2026" },
          { t: "Ciprofloxacin for the E. coli", ok: false, harm: 25, pit: "hus-abx", why: "Antibiotics are not part of STEC-HUS treatment." },
          { t: "Urgent plasma exchange", ok: false, harm: 20, why: "Plasma exchange is not used in STEC-HUS." },
          { t: "High-dose steroids", ok: false, harm: 20, why: "Steroids are not used in STEC-HUS." }
        ] },
      { type: "choose", tag: "Postpartum", q: "Another patient: TMA 3 days after delivery, with high BP and raised liver enzymes.", sec: "populations",
        teach: "Postpartum TMA: pre-eclampsia/HELLP vs TTP vs atypical HUS — they can look identical. Send ADAMTS13 and complement tests.",
        options: [
          { t: "Consider HELLP, TTP and atypical HUS: ADAMTS13 and complement tests", ok: true, why: "TTP can be indistinguishable from HELLP; ADAMTS13 and complement separate them.", ref: "Merck 2026" },
          { t: "It is HELLP: nothing more is needed", ok: false, harm: 20, why: "TTP and atypical HUS can look identical." },
          { t: "Platelet transfusion and discharge", ok: false, harm: 25, why: "A TMA needs a diagnosis and specific treatment." },
          { t: "ITP of pregnancy", ok: false, harm: 20, pit: "itp-label", why: "Schistocytes and haemolysis exclude ITP." }
        ] },
      { type: "choose", tag: "Drug TMA", q: "A different patient developed TMA after starting quinine; ADAMTS13 returns above 20%.", sec: "manage",
        teach: "ADAMTS13 over 20% means not TTP: look for other TMA causes. Drug-induced TMA (quinine, ciclosporin, tacrolimus, mitomycin, gemcitabine): stop the drug; plasma exchange does not help.",
        options: [
          { t: "Drug-induced TMA: stop quinine; plasma exchange does not help", ok: true, why: "The treatment is removing the drug.", ref: "Merck 2026" },
          { t: "Continue quinine and start plasma exchange", ok: false, harm: 25, why: "The drug drives the TMA, and exchange does not help." },
          { t: "Rituximab for TTP", ok: false, harm: 15, why: "ADAMTS13 above 20% is not TTP." },
          { t: "Ignore it: ADAMTS13 is normal", ok: false, harm: 25, why: "Another TMA cause is still present." }
        ] },
      { type: "choose", tag: "Follow-up", q: "Our patient is in remission. What does she need to know?", sec: "complications",
        teach: "TTP relapses in about 40% of antibody-positive patients: platelets and LDH during the steroid taper, ADAMTS13 monitoring in remission, urgent review for any relapse symptoms.",
        options: [
          { t: "Relapse is common: platelets and LDH during the taper, ADAMTS13 checks, urgent review with any symptoms", ok: true, why: "About 40% of antibody-positive patients relapse.", ref: "Merck 2026" },
          { t: "Cured for life; no follow-up", ok: false, harm: 20, why: "Relapse occurs in about 40%." },
          { t: "Daily platelet transfusions at home", ok: false, harm: 20, why: "Monitoring, not routine transfusion, is the plan." },
          { t: "Stop steroids suddenly at discharge", ok: false, harm: 15, why: "Platelets and LDH are watched during a taper." }
        ] }
    ],
    debrief: "<ul><li>Low platelets + Coombs-negative haemolysis + schistocytes + normal clotting = TMA. Look at the film yourself.</li><li>PLASMIC (7 items) 6–7 = 62–82% chance of ADAMTS13 <10%.</li><li>Draw ADAMTS13 first, then plasma exchange + steroids at once; never wait for the result.</li><li>No exchange on site: sample, steroids, urgent transfer. Rituximab ± caplacizumab.</li><li>Child after bloody diarrhoea with AKI: STEC-HUS — supportive, no antibiotics, no exchange.</li><li>ADAMTS13 >20%: other TMA (drugs → stop them). Relapse in ~40%.</li></ul>"
  });

  /* ===================== 4. Phaeochromocytoma, and primary aldosteronism ===================== */
  add({
    id: "phaeo-spells-atenolol", chapter: "endocrine-htn", chapterTitle: "Endocrine Hypertension: Primary Aldosteronism and Phaeochromocytoma",
    title: "Panic attacks with a BP of 210", teaser: "A 28-year-old has spells of pounding headache, sweating and palpitations. He was told they were panic attacks and given atenolol last week. Since then the spells are worse. The order of two drugs is the whole case.", specialty: "Endocrinology", hue: 60, level: 3, diff: 4, band: 4,
    badge: "Alpha Before Beta", diagnosis: "Right adrenal phaeochromocytoma (possible MEN2), worsened by a beta-blocker given alone",
    patient: "Man, 28 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "176/108", Pulse: "112", Temp: "37.0 °C", Glucose: "8.9 mmol/L" }, start: 65, target: 137,
    decay: { grace: 132, every: 12, drop: 2, why: "Each catecholamine surge risks stroke, MI or arrhythmia." },
    objectives: [
      { t: "Suspect phaeochromocytoma and test in the right order", stages: [3] },
      { t: "Stop the beta-blocker and prepare with alpha-blockade first", stages: [4, 5, 6] },
      { t: "Handle crisis, post-operative risks and genetics", stages: [7, 8, 9] },
      { t: "Screen for and treat primary aldosteronism", stages: [10, 11, 12] }
    ],
    pitfalls: [
      { id: "beta-first", t: "Giving a beta-blocker alone in suspected phaeochromocytoma." },
      { id: "panic-label", t: "Labelling spells as panic attacks without metanephrines." },
      { id: "provocative", t: "Using a provocative test." },
      { id: "bilat-surgery", t: "Adrenalectomy for bilateral adrenal hyperplasia." }
    ],
    intro: "<p>A <b>28-year-old man</b> has <b>spells</b> of severe headache, sweating, palpitations and pallor, two or three times a week. A clinic called them <b>panic attacks</b> and started <b>atenolol last week</b>. Since then the spells are <b>worse</b>.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Describe a spell", a: "<b>Pounding headache, drenching sweat, palpitations, pallor</b>, sense of doom; 20 minutes.", k: "key", min: 1, why: "Headache, sweating and palpitations in spells suggest phaeochromocytoma.", sec: "presentation" },
        { t: "Medicines", a: "<b>Atenolol</b> since last week — spells worse since.", k: "key", min: 1, why: "A beta-blocker alone can trigger a crisis through unopposed alpha effect.", sec: "glance" },
        { t: "Family history", a: "Father died of a 'stroke' at 40; <b>uncle had thyroid cancer</b>.", k: "key", min: 1, why: "About half are germline (MEN2, NF1, VHL, SDH); medullary thyroid cancer suggests MEN2.", sec: "overview" },
        { t: "Stimulants, antidepressants", a: "None.", k: "ok", min: 1, why: "TCAs, SSRIs, SNRIs, MAOIs and methyldopa can raise metanephrines; stimulants mimic spells.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "BP lying and standing", a: "<b>176/108 lying, 150/96 standing</b>.", k: "key", min: 1, why: "Hypertension with postural hypotension is typical.", sec: "presentation" },
        { t: "Skin", a: "No café-au-lait spots.", k: "key", min: 1, why: "Café-au-lait spots suggest NF1.", sec: "invest" },
        { t: "Neck", a: "<b>Small thyroid nodule.</b>", k: "ok", min: 1, why: "A thyroid nodule with phaeochromocytoma raises MEN2 (check calcitonin).", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Plasma free metanephrines", tier: 3, tat: 120, a: "<b>Markedly raised normetanephrine.</b>", k: "key", why: "Plasma free metanephrines are up to 99% sensitive.", sec: "invest" },
        { t: "Potassium, glucose, ECG", tier: 2, tat: 30, a: "K normal; <b>glucose 8.9</b>; sinus tachycardia.", k: "key", why: "Catecholamines raise glucose and heart rate.", sec: "presentation" },
        { t: "CT abdomen (after positive biochemistry)", tier: 3, tat: 120, a: "<b>4.5 cm right adrenal mass.</b>", k: "key", why: "Imaging comes only after positive biochemistry.", sec: "invest" },
        { t: "Serum calcitonin and genetic testing", tier: 3, tat: 120, a: "<b>Calcitonin raised</b>; genetic test sent.", k: "key", why: "Genetic testing for all; calcitonin for MEN2.", sec: "invest" },
        { t: "Glucagon provocation test", tier: 3, tat: 60, a: "The endocrinologist refuses.", k: "harm", why: "Provocative tests are never used; they can trigger a crisis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "ddx",
        teach: "Spells with paroxysmal or resistant hypertension in a young patient, worse on a beta-blocker, with raised metanephrines and an adrenal mass = phaeochromocytoma. Measure metanephrines before labelling spells as anxiety. Imaging only after positive biochemistry.",
        options: [
          { t: "Phaeochromocytoma, possibly MEN2", ok: true, why: "Spells, raised metanephrines, an adrenal mass, raised calcitonin and the family history fit.", ref: "Merck 2026" },
          { t: "Panic disorder", ok: false, harm: 25, pit: "panic-label", why: "Metanephrines are raised; spells with BP surges need testing before an anxiety label." },
          { t: "Thyrotoxicosis", ok: false, harm: 15, why: "Raised metanephrines and an adrenal mass point to the adrenal." },
          { t: "Primary aldosteronism", ok: false, harm: 15, why: "Potassium is normal and the picture is of catecholamine spells." }
        ] },
      { type: "choose", tag: "Atenolol", q: "What do you do with the atenolol now?", sec: "manage",
        teach: "Never start a beta-blocker alone in suspected phaeochromocytoma — unopposed alpha effect can cause a crisis. Alpha-blockade first; beta-blocker only afterwards for tachycardia.",
        options: [
          { t: "Stop atenolol and start an alpha-blocker", ok: true, why: "Alpha-blockade must come first; a beta-blocker alone worsens hypertension.", ref: "Merck 2026" },
          { t: "Double the atenolol for the tachycardia", ok: false, harm: 30, pit: "beta-first", why: "More beta-blockade without alpha-blockade risks a crisis." },
          { t: "Add propranolol", ok: false, harm: 30, pit: "beta-first", why: "Another beta-blocker alone is dangerous." },
          { t: "Keep atenolol and send him for surgery tomorrow", ok: false, harm: 30, why: "Surgery without alpha-blockade preparation is dangerous." }
        ] },
      { type: "choose", tag: "Alpha", q: "How do you prepare him?", sec: "manage",
        teach: "Alpha-blockade first: phenoxybenzamine 20–40 mg three times daily or doxazosin 1–32 mg once daily (doxazosin better tolerated); target BP under 130/80; 10–14 days of preparation before surgery.",
        options: [
          { t: "Doxazosin, titrated within 1–32 mg once daily to BP under 130/80, for 10–14 days before surgery", ok: true, why: "This is the alpha-blockade preparation.", ref: "Merck 2026" },
          { t: "Doxazosin 320 mg once daily", ok: false, harm: 30, why: "This is ten times the maximum dose." },
          { t: "Operate this week without preparation", ok: false, harm: 30, why: "10–14 days of alpha-blockade prevent intra-operative crises." },
          { t: "Propranolol 40 mg three times daily first", ok: false, harm: 30, pit: "beta-first", why: "Beta-blockade comes only after alpha-blockade." }
        ] },
      { type: "choose", tag: "Then beta", q: "After a week of doxazosin his pulse is 110. What next?", sec: "manage",
        teach: "Then a beta-blocker for tachycardia: propranolol 20–40 mg three times daily — never before alpha-blockade.",
        options: [
          { t: "Add propranolol 20–40 mg three times daily now that he is alpha-blocked", ok: true, why: "Beta-blockade is safe once alpha-blockade is established.", ref: "Merck 2026" },
          { t: "Propranolol 200–400 mg three times daily", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Stop doxazosin and use propranolol alone", ok: false, harm: 30, pit: "beta-first", why: "Beta-blockade without alpha-blockade risks a crisis." },
          { t: "Accept the tachycardia; no change", ok: false, harm: 10, why: "Beta-blockade controls tachycardia once alpha-blocked." }
        ] },
      { type: "choose", tag: "Crisis", q: "A different patient: BP 240/130 with headache and sweating during induction of anaesthesia for another operation.", sec: "scenarios",
        teach: "Suspect phaeochromocytoma crisis: phentolamine 1–5 mg IV or nitroprusside infusion; stop surgery; do not give a beta-blocker alone.",
        options: [
          { t: "Phentolamine 1–5 mg IV (or nitroprusside); stop surgery; no beta-blocker alone", ok: true, why: "Phentolamine is an alpha-blocker for the crisis.", ref: "Merck 2026" },
          { t: "Phentolamine 10–50 mg IV", ok: false, harm: 25, why: "This is ten times the 1–5 mg phentolamine dose." },
          { t: "IV propranolol", ok: false, harm: 30, pit: "beta-first", why: "A beta-blocker alone worsens the crisis." },
          { t: "Continue the operation and treat later", ok: false, harm: 30, why: "Surgery is stopped during a crisis." }
        ] },
      { type: "choose", tag: "After removal", multi: true, q: "After laparoscopic adrenalectomy, what do you watch for? Select all that apply.", sec: "manage",
        teach: "After removal: watch for hypotension and hypoglycaemia. Bilateral surgery needs hydrocortisone 100 mg IV twice daily cover.",
        options: [
          { t: "Hypotension", ok: true, why: "Catecholamines fall abruptly after removal.", ref: "Merck 2026" },
          { t: "Hypoglycaemia", ok: true, why: "Catecholamine-driven glucose release stops." },
          { t: "Hydrocortisone cover if both adrenals are removed", ok: true, why: "Bilateral adrenalectomy removes cortisol production." },
          { t: "Restart atenolol at discharge", ok: false, harm: 10, why: "There is no indication; BP and glucose are monitored." }
        ] },
      { type: "choose", tag: "Genetics", q: "His calcitonin is raised. What follows?", sec: "followup",
        teach: "Genetic testing for all; calcitonin for MEN2; genetic counselling and screening for family members of germline-positive patients; lifelong annual metanephrines.",
        options: [
          { t: "Genetic result, MEN2 work-up, family counselling and screening, lifelong annual metanephrines", ok: true, why: "About half are germline, and MEN2 has thyroid implications.", ref: "Merck 2026" },
          { t: "No follow-up after surgery", ok: false, harm: 20, why: "Recurrence and germline disease need lifelong surveillance." },
          { t: "Test family members only if they have spells", ok: false, harm: 15, why: "Germline carriers may be symptom-free." },
          { t: "Ignore the calcitonin", ok: false, harm: 20, why: "Raised calcitonin suggests MEN2 with medullary thyroid cancer." }
        ] },
      { type: "choose", tag: "Aldosteronism", q: "A different patient: 38 years, on amlodipine, losartan and hydrochlorothiazide; BP 168/104; potassium 2.9 mmol/L.", sec: "invest",
        teach: "Suspected primary aldosteronism: correct potassium, then morning aldosterone and renin (lab cut-off), a confirmatory test (saline infusion or salt loading), adrenal CT, and adrenal vein sampling to separate adenoma from hyperplasia.",
        options: [
          { t: "Correct potassium, then aldosterone and renin; confirm; CT; adrenal vein sampling", ok: true, why: "Resistant hypertension with low potassium needs this sequence.", ref: "Merck 2026" },
          { t: "Adrenal CT first, then operate on any mass", ok: false, harm: 20, why: "Biochemistry comes before imaging; incidentalomas mislead." },
          { t: "Add a fourth drug and do no tests", ok: false, harm: 15, why: "A curable cause must be looked for." },
          { t: "Plasma metanephrines only", ok: false, harm: 10, why: "Low potassium with resistant hypertension points to aldosteronism." }
        ] },
      { type: "choose", tag: "Bilateral", q: "Adrenal vein sampling shows bilateral hyperplasia.", sec: "manage",
        teach: "Bilateral hyperplasia: surgery not advised (70% stay hypertensive). Spironolactone 50 mg daily, increased over 1–3 months to about 50–100 mg; or amiloride 5–10 mg; or eplerenone (fewer breast and sexual side effects in men). Monitor potassium and creatinine.",
        options: [
          { t: "Spironolactone 50 mg daily, titrated to about 50–100 mg; monitor potassium and creatinine", ok: true, why: "Mineralocorticoid antagonists treat bilateral hyperplasia.", ref: "Merck 2026" },
          { t: "Bilateral adrenalectomy", ok: false, harm: 25, pit: "bilat-surgery", why: "Surgery does not cure bilateral hyperplasia." },
          { t: "Spironolactone 500 mg daily", ok: false, harm: 30, why: "This is ten times the 50 mg starting dose of spironolactone." },
          { t: "Spironolactone without monitoring", ok: false, harm: 15, why: "Potassium and creatinine are monitored." }
        ] },
      { type: "choose", tag: "Unilateral", q: "Another patient's sampling shows a one-sided adenoma.", sec: "manage",
        teach: "Unilateral adenoma: laparoscopic adrenalectomy — potassium normalises and BP falls in all; 50–70% need no antihypertensives afterwards.",
        options: [
          { t: "Laparoscopic adrenalectomy", ok: true, why: "It normalises potassium and often cures the hypertension.", ref: "Merck 2026" },
          { t: "Lifelong spironolactone only", ok: false, harm: 10, why: "A unilateral adenoma is cured by surgery." },
          { t: "Bilateral adrenalectomy", ok: false, harm: 25, why: "Only the affected side is removed." },
          { t: "Beta-blocker alone", ok: false, harm: 15, why: "This does not treat aldosteronism." }
        ] }
    ],
    debrief: "<ul><li>Spells (headache, sweating, palpitations) or paroxysmal/resistant BP in the young → plasma free metanephrines before any 'panic' label.</li><li>Imaging only after positive biochemistry; never provocative tests; genetic testing for all.</li><li>Never a beta-blocker alone: alpha-blockade first (doxazosin 1–32 mg or phenoxybenzamine 20–40 mg TDS) for 10–14 days, then propranolol 20–40 mg TDS.</li><li>Crisis: phentolamine 1–5 mg IV. After removal: hypotension and hypoglycaemia.</li><li>Low K / resistant BP → aldosterone + renin → confirm → CT → AVS.</li><li>Bilateral hyperplasia: spironolactone 50–100 mg; unilateral adenoma: adrenalectomy.</li></ul>"
  });

  /* ===================== 5. Primary hyperparathyroidism ===================== */
  add({
    id: "phpt-stones-bones", chapter: "hyperparathyroidism", chapterTitle: "Hyperparathyroidism (Primary, Secondary, Tertiary)",
    title: "Stones, bones and low mood", teaser: "A 52-year-old with a kidney stone last year, constipation and low mood has a calcium of 2.85. Her PTH is 'within normal limits' on one report and high on another. The PTH should be low.", specialty: "Endocrinology", hue: 45, level: 3, diff: 4, band: 4,
    badge: "PTH Should Be Low", diagnosis: "Primary hyperparathyroidism with hypercalciuria, a kidney stone and osteoporosis",
    patient: "Woman, 52 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "138/86", Pulse: "78", Ca: "2.85 mmol/L", eGFR: "75" }, start: 70, target: 137,
    decay: { grace: 132, every: 12, drop: 2, why: "Untreated PTH excess keeps leaching bone and forming stones." },
    objectives: [
      { t: "Prove the high calcium is PTH-driven and exclude mimics", stages: [3] },
      { t: "Apply surgical criteria and use imaging only to localise", stages: [4, 5, 6] },
      { t: "Confirm cure and manage post-operative calcium", stages: [7, 8] },
      { t: "Manage malignant hypercalcaemia, FHH and secondary disease", stages: [9, 10, 11, 12] }
    ],
    pitfalls: [
      { id: "normal-pth", t: "Accepting a 'normal' PTH with a high calcium." },
      { id: "scan-dx", t: "Using a sestamibi scan to make or reject the diagnosis." },
      { id: "fhh-surgery", t: "Operating on familial hypocalciuric hypercalcaemia." },
      { id: "furosemide-first", t: "Giving furosemide before fluids in hypercalcaemia." },
      { id: "thiazide", t: "Continuing a thiazide in hypercalcaemia." }
    ],
    intro: "<p>A <b>52-year-old woman</b> passed a <b>kidney stone</b> last year. She has <b>constipation, fatigue and low mood</b>. A routine test shows <b>corrected calcium 2.85 mmol/L</b>.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Symptoms of high calcium", a: "Fatigue, <b>constipation</b>, low mood, thirst and passing more urine.", k: "key", min: 1, why: "Fatigue, constipation, polyuria and low mood are features of hypercalcaemia.", sec: "presentation" },
        { t: "Stones and fractures", a: "<b>Renal colic last year</b>; passed a stone. No fractures.", k: "key", min: 1, why: "Stones are a surgical criterion.", sec: "presentation" },
        { t: "Medicines and supplements", a: "<b>Hydrochlorothiazide 25 mg</b> for BP; no lithium; no vitamin D or calcium tablets.", k: "key", min: 1, why: "Thiazides, lithium and vitamin D excess raise calcium.", sec: "ddx" },
        { t: "Weight loss, cough, breast lumps", a: "None.", k: "key", min: 1, why: "Malignancy causes rapid, high hypercalcaemia with suppressed PTH.", sec: "ddx" },
        { t: "Family history of high calcium", a: "None known.", k: "ok", min: 1, why: "FHH runs in families with lifelong mild hypercalcaemia.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "General, breasts, nodes", a: "Well; no masses or nodes.", k: "key", min: 1, why: "Looks for a cancer cause.", sec: "ddx" },
        { t: "Neck", a: "Nothing palpable.", k: "low", min: 1, why: "Parathyroid adenomas are rarely palpable; the diagnosis is biochemical.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Repeat corrected calcium with intact PTH", tier: 3, tat: 120, a: "<b>Ca 2.85 mmol/L; PTH raised.</b>", k: "key", why: "A high or inappropriately normal PTH means PTH-driven hypercalcaemia.", sec: "invest" },
        { t: "Phosphate, ALP, creatinine, 25(OH) vitamin D, magnesium", tier: 2, tat: 60, a: "<b>Phosphate low</b>; eGFR 75; vitamin D adequate.", k: "key", why: "Low phosphate supports PHPT; vitamin D deficiency must be excluded.", sec: "invest" },
        { t: "24-hour urine calcium", tier: 2, tat: 120, a: "<b>High.</b>", k: "key", why: "Low urine calcium suggests FHH; high is a surgical criterion.", sec: "invest" },
        { t: "DXA (spine, hip, distal radius)", tier: 3, tat: 120, a: "<b>T-score −2.7 at the distal radius.</b>", k: "key", why: "T-score ≤ −2.5 is a surgical criterion.", sec: "invest" },
        { t: "Renal ultrasound", tier: 2, tat: 30, a: "Small stone in the left kidney.", k: "ok", why: "Stones and nephrocalcinosis.", sec: "invest" },
        { t: "Sestamibi scan to make the diagnosis", tier: 3, tat: 120, a: "Negative.", k: "low", why: "Imaging localises for surgery; it does not make or exclude the diagnosis.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "Calcium 2.85, PTH raised, phosphate low, urine calcium high. Diagnosis?", sec: "invest",
        teach: "High calcium with a high or inappropriately normal PTH = PTH-driven. Low phosphate supports it; a high 24-h urine calcium excludes FHH. PTH should be suppressed when calcium is high.",
        options: [
          { t: "Primary hyperparathyroidism", ok: true, why: "High calcium with raised PTH, low phosphate and high urine calcium is PHPT.", ref: "Merck 2026" },
          { t: "FHH", ok: false, harm: 15, why: "FHH has low urine calcium; hers is high." },
          { t: "Malignancy", ok: false, harm: 15, why: "Malignant hypercalcaemia suppresses PTH." },
          { t: "Thiazide only: no further action", ok: false, harm: 20, pit: "normal-pth", why: "A raised PTH with high calcium is not explained by a thiazide." }
        ] },
      { type: "choose", tag: "Surgery?", q: "Does she meet criteria for parathyroidectomy?", sec: "manage",
        teach: "Surgery if symptomatic, or calcium >0.25 mmol/L above normal, stones/hypercalciuria, CrCl <60, T-score ≤ −2.5 or vertebral fracture, or age <50. Parathyroidectomy by an experienced surgeon cures most.",
        options: [
          { t: "Yes: stones, hypercalciuria and T-score −2.7 each meet criteria", ok: true, why: "Any one criterion justifies surgery; she has several.", ref: "Merck 2026" },
          { t: "No: watch, she is over 50", ok: false, harm: 20, why: "Age under 50 is only one criterion; stones and osteoporosis also qualify." },
          { t: "Only if calcium exceeds 3.5 mmol/L", ok: false, harm: 20, why: "Stones, hypercalciuria and bone loss are criteria at any calcium." },
          { t: "No: the sestamibi scan was negative", ok: false, harm: 25, pit: "scan-dx", why: "A negative scan does not exclude PHPT or the need for surgery." }
        ] },
      { type: "choose", tag: "Imaging", q: "What is neck imaging for?", sec: "conflicts",
        teach: "Neck ultrasound, sestamibi (± SPECT) or 4D-CT localise the gland for minimally invasive surgery — not to make the diagnosis or decide on surgery.",
        options: [
          { t: "To localise the gland for surgery, after the biochemical diagnosis", ok: true, why: "The diagnosis and surgical decision are biochemical and clinical.", ref: "Merck 2026" },
          { t: "To make the diagnosis", ok: false, harm: 20, pit: "scan-dx", why: "The diagnosis is biochemical." },
          { t: "To decide whether she needs surgery", ok: false, harm: 20, pit: "scan-dx", why: "The criteria decide surgery." },
          { t: "Not needed by anyone", ok: false, harm: 5, why: "Localisation helps minimally invasive surgery." }
        ] },
      { type: "choose", tag: "Thiazide", q: "What about her hydrochlorothiazide?", sec: "ddx",
        teach: "Thiazides raise calcium. Switch to another antihypertensive; patients not operated should avoid thiazides.",
        options: [
          { t: "Switch to another antihypertensive: thiazides raise calcium", ok: true, why: "Thiazides worsen hypercalcaemia.", ref: "Merck 2025" },
          { t: "Double the thiazide to clear calcium", ok: false, harm: 25, pit: "thiazide", why: "Thiazides raise calcium, so more would worsen her hypercalcaemia." },
          { t: "Continue unchanged", ok: false, harm: 15, pit: "thiazide", why: "Thiazides worsen hypercalcaemia." },
          { t: "Add calcium tablets", ok: false, harm: 20, why: "Extra calcium worsens hypercalcaemia." }
        ] },
      { type: "choose", tag: "In theatre", q: "During surgery, how does the surgeon know the adenoma is out?", sec: "manage",
        teach: "Intra-operative PTH fall of 50% or more at 10 minutes confirms removal.",
        options: [
          { t: "PTH falls by 50% or more at 10 minutes", ok: true, why: "PTH has a short half-life; a ≥50% fall confirms removal.", ref: "Merck 2026" },
          { t: "Calcium normal in the recovery room", ok: false, harm: 10, why: "Calcium falls over hours to days; intra-operative PTH is used." },
          { t: "The gland looks big", ok: false, harm: 10, why: "Multigland disease occurs in ~15%; PTH confirms." },
          { t: "A repeat sestamibi scan", ok: false, harm: 10, pit: "scan-dx", why: "Intra-operative PTH, not a scan, confirms removal." }
        ] },
      { type: "choose", tag: "Day 2", q: "Day 2 after surgery: tingling around the mouth and in the fingers; calcium 1.9 mmol/L.", sec: "manage",
        teach: "After surgery: check calcium several times a day for 48–72 h, then weekly to monthly; watch for hungry bone syndrome (prolonged hypocalcaemia). Symptomatic hypocalcaemia: IV calcium gluconate; calcitriol for post-operative hypocalcaemia.",
        options: [
          { t: "Symptomatic hypocalcaemia (possible hungry bones): IV calcium gluconate and calcitriol, frequent calcium checks", ok: true, why: "Calcium gluconate treats symptoms and calcitriol supports calcium after surgery.", ref: "Chapter" },
          { t: "Reassure: normal after surgery", ok: false, harm: 25, why: "Symptomatic hypocalcaemia needs treatment." },
          { t: "Zoledronic acid", ok: false, harm: 30, why: "Bisphosphonates lower calcium further." },
          { t: "Furosemide", ok: false, harm: 25, why: "Loop diuretics lose calcium." }
        ] },
      { type: "choose", tag: "Calcium 3.6", q: "A different patient: calcium 3.6 mmol/L, weight loss, drowsy, dry; PTH suppressed.", sec: "manage",
        teach: "Calcium >3.25 suggests a cause other than PHPT, such as cancer. Symptomatic or moderate (2.9–4.5): IV 0.9% saline 1–2 L over 2–4 h (unless heart failure); furosemide 20–40 mg IV only once volume replete; zoledronic acid 4 mg IV (mainly cancer-associated); calcitonin for rapid short-term effect. Over 4.5 or kidney failure: dialysis.",
        options: [
          { t: "Think cancer; IV saline 1–2 L over 2–4 h, then zoledronic acid 4 mg IV; furosemide only once volume replete", ok: true, why: "Saline restores volume and calcium excretion; zoledronic acid treats cancer-associated hypercalcaemia.", ref: "Merck 2025" },
          { t: "Furosemide 40 mg IV first", ok: false, harm: 25, pit: "furosemide-first", why: "Furosemide before fluids worsens dehydration and calcium." },
          { t: "Zoledronic acid 40 mg IV", ok: false, harm: 30, why: "This is a tenfold overdose." },
          { t: "Parathyroidectomy", ok: false, harm: 25, why: "PTH is suppressed; this is not PHPT." }
        ] },
      { type: "choose", tag: "FHH", q: "Another patient: calcium 2.75, PTH 'normal', lifelong mildly high calcium in her mother, low 24-h urine calcium.", sec: "ddx",
        teach: "FHH: inactivating CASR mutation; lifelong mild high calcium, family history, normal or mildly raised PTH, low urine calcium. Surgery does not help.",
        options: [
          { t: "Familial hypocalciuric hypercalcaemia: no surgery", ok: true, why: "Low urine calcium and family history point to FHH, which surgery does not cure.", ref: "Merck 2025" },
          { t: "Parathyroidectomy", ok: false, harm: 25, pit: "fhh-surgery", why: "Operating on FHH does not cure it." },
          { t: "Normal PTH means nothing is wrong", ok: false, harm: 15, pit: "normal-pth", why: "PTH should be suppressed when calcium is high; here FHH explains it." },
          { t: "Zoledronic acid", ok: false, harm: 15, why: "FHH is benign and needs no calcium-lowering drug." }
        ] },
      { type: "choose", tag: "High PTH, normal Ca", q: "A different patient: high PTH with a normal calcium.", sec: "scenarios",
        teach: "High PTH with normal calcium: check vitamin D and eGFR first — usually secondary hyperparathyroidism. Vitamin D deficiency is common in the region.",
        options: [
          { t: "Check vitamin D and eGFR first: usually secondary", ok: true, why: "Vitamin D deficiency and CKD drive secondary hyperparathyroidism.", ref: "Merck 2026" },
          { t: "Parathyroidectomy for primary disease", ok: false, harm: 25, why: "Secondary causes must be excluded first." },
          { t: "Cinacalcet straight away", ok: false, harm: 15, why: "The cause (vitamin D deficiency or CKD) is found and treated first." },
          { t: "Sestamibi scan", ok: false, harm: 15, pit: "scan-dx", why: "Imaging does not diagnose; vitamin D and eGFR do." }
        ] },
      { type: "choose", tag: "Dialysis", q: "A dialysis patient has a high PTH and high phosphate.", sec: "manage",
        teach: "Secondary HPT in CKD: dietary phosphate restriction; binders (calcium carbonate or acetate, sevelamer, lanthanum — avoid aluminium); calcitriol or paricalcitol with close calcium/phosphate monitoring; cinacalcet; parathyroidectomy if refractory.",
        options: [
          { t: "Phosphate restriction, binders (no aluminium), calcitriol with monitoring, cinacalcet; surgery if refractory", ok: true, why: "This controls secondary hyperparathyroidism in CKD.", ref: "Merck 2026" },
          { t: "Aluminium hydroxide binder long term", ok: false, harm: 20, why: "Aluminium binders are avoided." },
          { t: "Immediate parathyroidectomy", ok: false, harm: 15, why: "Medical treatment first; surgery for refractory disease." },
          { t: "High-phosphate diet", ok: false, harm: 25, why: "Phosphate drives the hyperparathyroidism." }
        ] }
    ],
    debrief: "<ul><li>High calcium + high or 'normal' PTH = PTH-driven (PTH should be low). Low phosphate supports; low urine calcium = FHH (no surgery).</li><li>Surgery if symptomatic, Ca >0.25 above normal, stones/hypercalciuria, CrCl <60, T ≤ −2.5, or age <50.</li><li>Imaging only localises; a negative scan never excludes PHPT. Stop thiazides.</li><li>Intra-operative PTH fall ≥50% at 10 min; watch for hungry bones (IV calcium gluconate, calcitriol).</li><li>Ca >3.25 with suppressed PTH: think cancer; saline 1–2 L first, furosemide only when replete, zoledronic acid 4 mg.</li><li>High PTH, normal Ca → vitamin D and eGFR. CKD: phosphate control, binders, calcitriol, cinacalcet.</li></ul>"
  });
})();
