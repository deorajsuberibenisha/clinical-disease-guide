/* Clinical Quest cases, set 5 (16 Dec 2026): urosepsis with septic shock, pulmonary TB, acute heart failure, COPD exacerbation with CO2 retention.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    tbcxr: { src: "images/tb-cxr-advanced.jpg", cap: "His chest X-ray", by: "CDC Public Health Image Library (PHIL #2543)", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Tuberculosis-x-ray-1.jpg" },
    afb: { src: "images/tb-afb-zneelsen.jpg", cap: "Ziehl–Neelsen stain", by: "CDC / Dr. George P. Kubica (PHIL #5789)", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Mycobacterium_tuberculosis_Ziehl-Neelsen_stain_02.jpg" },
    apo: { src: "images/hf-pulmonary-oedema.jpg", cap: "His chest X-ray", by: "Dr Jeremy Jones, Radiopaedia", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:AP_portable_CXR_of_a_patient_in_acute_pulmonary_oedema.jpg" },
    pitting: { src: "images/hf-pitting-oedema.jpg", cap: "His ankles", by: "James Heilman, MD", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Combinpedal.jpg" },
    hyper: { src: "images/asthma-hyperinflation.jpg", cap: "Her chest X-ray", by: "James Heilman, MD", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Barrowchest.JPG" },
    chula: { src: "images/copd-chula.jpg", cap: "A traditional stove (chula): household air pollution", by: "Cho21", lic: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Rural_Hearth.jpg" }
  };

  /* ===================== 17. Urosepsis with septic shock ===================== */
  add({
    id: "sepsis-kidney", chapter: "sepsis-adult", chapterTitle: "Sepsis & Septic Shock — Adults",
    title: "Flank pain and falling pressure", teaser: "A man with diabetes, three days of fever and flank pain, and now he is drowsy.", specialty: "Emergency", hue: 15, level: 3, diff: 3, band: 4,
    badge: "Hour-One Hero", diagnosis: "Septic shock from an obstructed, infected right kidney",
    patient: "Man, 58 years, diabetes", setting: "District hospital, Trongsa",
    vitals: { Temp: "39.4 °C", Pulse: "124", BP: "82/50", Weight: "70 kg" }, start: 45, target: 80,
    decay: { grace: 75, every: 10, drop: 6, why: "Every hour of delay in treating septic shock costs lives." },
    intro: "<p>A 58-year-old man with diabetes is brought in by his son. He has had <b>fever and right flank pain for three days</b>, and today he is drowsy.</p>",
    stages: [
      { type: "history", q: "Take a quick history from his son.", items: [
        { t: "Where is the pain, and any urinary symptoms?", a: "<b>Right flank pain</b>, burning on passing urine, and very little urine today.", k: "key", why: "Points to the urinary tract; low urine output is organ dysfunction.", sec: "presentation" },
        { t: "Medical conditions and medicines?", a: "<b>Diabetes</b> on metformin; nothing else.", k: "key", why: "Diabetes raises the risk of sepsis.", sec: "overview" },
        { t: "Any drug allergy, especially to penicillin?", a: "None known.", k: "key", why: "Penicillin anaphylaxis changes the antibiotic.", sec: "manage" },
        { t: "Any recent procedure or urinary catheter?", a: "None.", k: "ok", why: "Hospital-acquired infection changes the empirical antibiotic.", sec: "manage" },
        { t: "Field work or travel to the south?", a: "No.", k: "ok", why: "Scrub typhus, leptospirosis and malaria are tropical causes of sepsis.", sec: "ddx" },
        { t: "Any steroids or immunosuppressants?", a: "No.", k: "ok", why: "These raise sepsis risk.", sec: "overview" },
        { t: "Does he like spicy food?", a: "Very much.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Mental state", a: "<b>Drowsy</b>, confused about the day.", k: "key", why: "New confusion is brain dysfunction.", sec: "presentation" },
        { t: "BP, pulse, capillary refill, skin", a: "BP 82/50 (MAP about 61), pulse 124, <b>capillary refill 4 seconds</b>, cold mottled knees.", k: "key", why: "Signs of shock.", sec: "presentation" },
        { t: "Respiratory rate and SpO₂", a: "RR 26, SpO₂ 94% on air.", k: "key", why: "RR 22–25 or more is lung dysfunction.", sec: "presentation" },
        { t: "Renal angles", a: "<b>Very tender right renal angle.</b>", k: "key", why: "Locates the source.", sec: "ddx" },
        { t: "Chest auscultation", a: "Clear.", k: "ok", why: "A baseline before fluids: crackles later mean stop.", sec: "manage" },
        { t: "Skin, wounds and feet", a: "No wounds or foot ulcers.", k: "ok", why: "Skin and diabetic foot are common sources.", sec: "ddx" },
        { t: "Visual acuity", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "choose", tag: "Screening", q: "His NEWS is 14. What does that trigger?", sec: "glance", options: [
        { t: "Sepsis with organ dysfunction: start the hour-1 bundle now", ok: true, why: "NEWS 5 or more activates the 1-hour bundle (Bhutan Quick Guide 2025)." },
        { t: "Review within 24 hours", ok: false, harm: 30, why: "That is for possible sepsis with NEWS under 5." },
        { t: "Oral antibiotics and send home", ok: false, harm: 40, why: "He is in shock." },
        { t: "Wait for a procalcitonin before antibiotics", ok: false, harm: 20, why: "SSC 2026 suggests not using procalcitonin to decide whether to start antibiotics." }
      ] },
      { type: "choose", tag: "Hour-1 bundle", multi: true, q: "Start the bundle. Select everything that belongs.", sec: "manage", heal: 20, options: [
        { t: "Two blood culture sets, before antibiotics but without delaying them", ok: true, why: "For organism and de-escalation." },
        { t: "Lactate", ok: true, why: "Severity and guide to resuscitation." },
        { t: "Ceftriaxone 2 g IV within the hour", ok: true, why: "Community urinary sepsis: ceftriaxone 2 g daily (or ampicillin + gentamicin)." },
        { t: "Ringer's lactate 300–500 mL boluses, reassessing after each", ok: true, why: "He is hypotensive: up to 30 mL/kg in the first 3 hours." },
        { t: "Oxygen to SpO₂ 94–98% and two large cannulas", ok: true, why: "Airway, breathing, access." },
        { t: "Wait for the culture result to choose the antibiotic", ok: false, harm: 30, why: "Antibiotics within 1 hour in septic shock." },
        { t: "Hydroxyethyl starch for volume", ok: false, harm: 10, why: "No starches or gelatin." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Lactate", tier: 2, tat: 15, a: "<b>5.1 mmol/L</b>.", k: "key", why: "Over 4 is severe. Repeat in 2–4 hours if over 2.", sec: "invest" },
        { t: "Blood cultures, 2 sets", tier: 2, tat: 2880, a: "E. coli in both sets, sensitive to ceftriaxone.", k: "key", why: "Identifies organism and sensitivity.", sec: "invest" },
        { t: "Urine dipstick and culture", tier: 1, tat: 5, a: "Leucocytes 3+, nitrite positive; culture sent.", k: "key", why: "Source.", sec: "invest" },
        { t: "CBC, creatinine, electrolytes, glucose", tier: 2, tat: 45, a: "White cells 19, platelets 110,000; <b>creatinine 2.1 mg/dL</b>; glucose 310 mg/dL.", k: "key", why: "Organ dysfunction and baseline.", sec: "invest" },
        { t: "Ultrasound of the kidneys", tier: 2, tat: 30, a: "<b>Dilated right renal pelvis with a stone in the upper ureter</b>: an obstructed kidney.", k: "key", why: "Finds the source and the need for drainage.", sec: "invest" },
        { t: "PT/INR and blood gas", tier: 2, tat: 30, a: "INR 1.3; pH 7.29.", k: "ok", why: "DIC and acidosis.", sec: "invest" },
        { t: "Malaria RDT and scrub typhus test", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "Tropical causes.", sec: "invest" },
        { t: "ECG and troponin", tier: 2, tat: 60, a: "Sinus tachycardia; troponin normal.", k: "ok", why: "Cardiac mimics.", sec: "invest" },
        { t: "Procalcitonin", tier: 3, tat: 120, a: "Raised.", k: "low", why: "Not used to decide whether to start antibiotics." },
        { t: "CT abdomen", tier: 3, tat: 240, a: "Not available here.", k: "low", why: "Ultrasound already answers the question." }
      ] },
      { type: "choose", tag: "Calculation", q: "He weighs 70 kg. What is the most crystalloid in the first 3 hours, and how is it given?", sec: "manage", options: [
        { t: "Up to 2,100 mL (30 mL/kg), as 300–500 mL boluses over 15–30 minutes, reassessing after each", ok: true, why: "Give enough, then stop." },
        { t: "2,100 mL as one fast bolus", ok: false, harm: 10, why: "Boluses with reassessment avoid overload." },
        { t: "500 mL only, then nothing", ok: false, harm: 10, why: "Up to 30 mL/kg if still hypotensive." },
        { t: "6 litres", ok: false, harm: 15, why: "Far beyond 30 mL/kg; overload causes lung failure." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why is his lactate 5.1?", sec: "patho", options: [
        { t: "Tissue hypoperfusion: cells switch to anaerobic metabolism", ok: true, why: "Vasodilatation and capillary leak lower perfusion." },
        { t: "Metformin overdose only", ok: false, why: "Hypoperfusion explains it; he took his usual dose." },
        { t: "The infection produces lactate directly", ok: false, why: "Not the mechanism." },
        { t: "Laboratory error", ok: false, why: "It fits his shock." }
      ] },
      { type: "choose", tag: "Vasopressor", scene: "<p><b>After 1.5 litres</b> his MAP is still 58. Chest clear.</p>", vitals: { BP: "80/48", Pulse: "118" }, q: "What now?", sec: "manage", heal: 15, options: [
        { t: "Start noradrenaline peripherally (single strength 4 mg in 50 mL) into a large vein above the antecubital fossa, 0.05–0.1 µg/kg/min, to MAP 65 or more", ok: true, why: "Do not wait for the full 30 mL/kg before starting." },
        { t: "Wait until all 30 mL/kg is in, then think about pressors", ok: false, harm: 15, why: "Start noradrenaline during fluids if MAP stays under 65." },
        { t: "Dopamine", ok: false, why: "Not recommended (more arrhythmias); only if nothing else is available." },
        { t: "Keep giving fluid until the MAP is 65, whatever the volume", ok: false, harm: 15, why: "Overload; use noradrenaline." }
      ] },
      { type: "choose", tag: "Calculation", q: "Noradrenaline 4 mg in 50 mL is 80 µg/mL. What rate gives 0.1 µg/kg/min for 70 kg?", sec: "manage", options: [
        { t: "5.25 mL/hour", ok: true, why: "0.1 × 70 = 7 µg/min = 420 µg/h ÷ 80 = 5.25 mL/h." },
        { t: "52.5 mL/hour", ok: false, harm: 25, why: "Ten times the dose." },
        { t: "0.5 mL/hour", ok: false, harm: 10, why: "A tenth of the dose." },
        { t: "21 mL/hour", ok: false, harm: 20, why: "Four times the dose." }
      ] },
      { type: "choose", tag: "Source control", q: "The ultrasound shows an obstructed, infected kidney. What is the source control?", sec: "manage", heal: 15, options: [
        { t: "Urgent drainage (nephrostomy or stent), ideally within 6 hours; refer now if not available here", ok: true, why: "Source control (drain pus, relieve obstruction) ideally within 6 hours." },
        { t: "Antibiotics alone for 2 weeks", ok: false, harm: 25, why: "Obstruction must be relieved." },
        { t: "Lithotripsy next month", ok: false, harm: 25, why: "He needs drainage now." },
        { t: "Furosemide to flush the stone", ok: false, harm: 15, why: "Not source control, and he is in shock." }
      ] },
      { type: "choose", tag: "Antibiotic dose", q: "His creatinine is 2.1 mg/dL. Should you reduce the first-day antibiotic dose?", sec: "manage", options: [
        { t: "No: give the full dose for the first 24 hours whatever the kidney function; adjust from day 2", ok: true, why: "The Bhutan Quick Guide rule: full dose for the first 24 hours, then adjust from day 2." },
        { t: "Halve the first dose", ok: false, harm: 15, why: "Full dose in the first 24 hours." },
        { t: "Withhold antibiotics until the creatinine improves", ok: false, harm: 30, why: "Never delay antibiotics in septic shock." },
        { t: "Switch to gentamicin alone", ok: false, harm: 15, why: "Gentamicin needs kidney monitoring and is not used alone here." }
      ] },
      { type: "choose", tag: "Fluids", multi: true, q: "Which findings tell you to STOP giving fluid? Select all that apply.", sec: "manage", options: [
        { t: "SpO₂ falling", ok: true, why: "Overload." },
        { t: "New crackles", ok: true, why: "Pulmonary oedema." },
        { t: "Spreading B-lines on ultrasound", ok: true, why: "Lung water." },
        { t: "Capillary refill under 3 s and urine over 0.5 mL/kg/h", ok: false, why: "These show adequate perfusion, not overload." },
        { t: "A history of diabetes", ok: false, why: "No reason to withhold initial fluids." }
      ] },
      { type: "choose", tag: "Refractory", scene: "<p><b>Five hours later</b>, after drainage, noradrenaline is running at 0.3 µg/kg/min.</p>", q: "What should you add?", sec: "manage", options: [
        { t: "Hydrocortisone 50 mg IV 6-hourly", ok: true, why: "When noradrenaline is 0.25 µg/kg/min or more for at least 4 hours. Vasopressin 0.03 units/min is the next pressor." },
        { t: "Dexamethasone 10 mg", ok: false, why: "The regimen is hydrocortisone 50 mg 6-hourly." },
        { t: "Methylprednisolone 1 g", ok: false, harm: 10, why: "Not the sepsis regimen." },
        { t: "Nothing: steroids are never used in sepsis", ok: false, why: "They are used at high pressor doses." }
      ] },
      { type: "choose", tag: "Recovery", scene: "<p><b>Day 6.</b> He is off pressors and eating, but weak and forgetful.</p>", q: "What should you plan?", sec: "complications", options: [
        { t: "Post-sepsis syndrome: rehabilitation, follow-up and mental health support", ok: true, why: "Weakness, memory and mood problems can last for months." },
        { t: "Nothing: this is normal and will go", ok: false, why: "Survivors need follow-up." },
        { t: "A new course of antibiotics", ok: false, why: "Not an infection." },
        { t: "Long-term steroids", ok: false, why: "Not indicated." }
      ] }
    ],
    debrief: `<ul><li><b>NEWS 5 or more = hour-1 bundle:</b> lactate, 2 blood cultures, antibiotic, 30 mL/kg crystalloid if hypotensive or lactate 4 or more, noradrenaline if MAP under 65.</li>
      <li><b>Fluids as 300–500 mL boluses,</b> reassess each; stop for falling SpO₂, crackles or B-lines.</li>
      <li><b>Noradrenaline early</b>, peripherally at first (4 mg/50 mL = 80 µg/mL). Hydrocortisone 50 mg 6-hourly if 0.25 µg/kg/min or more for 4 h.</li>
      <li><b>Full antibiotic dose in the first 24 h</b> whatever the kidneys.</li>
      <li><b>Source control within 6 hours</b>: drain the obstructed kidney.</li></ul>`
  });

  /* ===================== 18. Pulmonary tuberculosis ===================== */
  add({
    id: "tb-cough", chapter: "tb-adult", chapterTitle: "Tuberculosis — Adults",
    title: "A month of coughing", teaser: "Weight loss, night sweats, and a cough that antibiotics did not touch.", specialty: "Infection", hue: 60, level: 2, diff: 2, band: 3,
    badge: "Last Tablet", diagnosis: "Bacteriologically confirmed, rifampicin-susceptible pulmonary TB in a man with new diabetes",
    patient: "Man, 34 years, farmer", setting: "District hospital with GeneXpert",
    vitals: { Temp: "37.9 °C", Weight: "50 kg", SpO2: "96%" }, start: 75, target: 160,
    intro: "<p>A 34-year-old farmer has <b>coughed for a month</b>. He lost 6 kg and wakes drenched in sweat. A course of amoxicillin from a shop did not help.</p>",
    stages: [
      { type: "history", q: "Take his history.", items: [
        { t: "How long has he coughed, and any blood?", a: "<b>Four weeks.</b> No blood.", k: "key", why: "Cough for 2 weeks or more is a reason to test for TB. Haemoptysis is a red flag.", sec: "glance" },
        { t: "Night sweats, weight loss, fever?", a: "<b>Drenching night sweats; lost 6 kg</b>; evening fevers.", k: "key", why: "The classic triad with the cough.", sec: "presentation" },
        { t: "Has he ever been treated for TB?", a: "<b>Never.</b>", k: "key", why: "Never treated (or under one month) = new: standard 2HRZE/4HR.", sec: "staging" },
        { t: "Who lives with him?", a: "His wife and their <b>3-year-old daughter</b>, in one room.", k: "key", why: "Close contacts sharing an enclosed space at night; young children are at highest risk.", sec: "overview" },
        { t: "Headache, vomiting, neck stiffness, confusion?", a: "None.", k: "key", why: "These would suggest TB meningitis: treat at once.", sec: "presentation" },
        { t: "Smoking and alcohol", a: "Smokes 5 a day; drinks ara at festivals.", k: "ok", why: "Both impair lung defence and adherence.", sec: "overview" },
        { t: "Does he have diabetes?", a: "He does not know.", k: "ok", why: "Diabetes triples the risk of TB.", sec: "overview" },
        { t: "What crops does he grow?", a: "Rice and chillies.", k: "low", why: "Not relevant." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Weight and general look", a: "<b>50 kg</b>, thin.", k: "key", why: "The weight sets the number of FDC tablets.", sec: "manage" },
        { t: "Chest", a: "<b>Crackles at the right apex.</b>", k: "key", why: "Upper-zone disease is the classic adult pattern.", sec: "presentation" },
        { t: "Neck nodes", a: "None.", k: "ok", why: "Lymph nodes are the commonest extrapulmonary site.", sec: "presentation" },
        { t: "Neurological examination", a: "Normal.", k: "ok", why: "Excludes TB meningitis signs.", sec: "presentation" },
        { t: "Feet for sensation", a: "Normal.", k: "ok", why: "Baseline before isoniazid (neuropathy).", sec: "drugs" },
        { t: "Ears", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Xpert MTB/RIF on sputum", tier: 2, tat: 120, a: "<b>MTB detected; rifampicin resistance not detected.</b>", k: "key", why: "The initial test for everyone with presumptive TB in Bhutan (2024). Results in about 2 hours.", sec: "invest" },
        { t: "Chest X-ray", tier: 1, tat: 30, a: "<b>Bilateral infiltrates and a thick-walled cavity at the right apex.</b>", img: IMG.tbcxr, k: "key", why: "With Xpert for everyone. Cavitation means a high bacillary load and high infectivity.", sec: "invest" },
        { t: "HIV test", tier: 1, tat: 20, a: "Negative.", k: "key", why: "Test every TB patient for HIV.", sec: "glance" },
        { t: "Random blood sugar", tier: 1, tat: 5, a: "<b>264 mg/dL.</b>", k: "key", why: "A baseline test; diabetes worsens TB outcomes and must be treated.", sec: "invest" },
        { t: "Liver tests, renal function, CBC, uric acid", tier: 2, tat: 120, a: "All normal.", k: "key", why: "Baseline before treatment.", sec: "invest" },
        { t: "HBsAg and anti-HCV", tier: 2, tat: 120, a: "Negative.", k: "ok", why: "Part of the baseline; liver disease raises DILI risk.", sec: "invest" },
        { t: "Sputum culture", tier: 3, tat: 20160, a: "Sent for surveillance.", k: "ok", why: "Part of the baseline.", sec: "invest" },
        { t: "Two sputum smears for diagnosis", tier: 1, tat: 60, a: "Acid-fast bacilli seen.", img: IMG.afb, k: "low", why: "At GeneXpert sites, smears are used only for follow-up." },
        { t: "CT chest", tier: 3, tat: 1440, a: "Not needed.", k: "low", why: "Xpert and CXR answer the question." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "How do you classify him?", sec: "overview", options: [
        { t: "Bacteriologically confirmed pulmonary TB, new patient, rifampicin-susceptible", ok: true, why: "Xpert positive, never treated, no rifampicin resistance." },
        { t: "Clinically diagnosed TB", ok: false, why: "He is laboratory-confirmed." },
        { t: "MDR-TB", ok: false, why: "Rifampicin resistance was not detected." },
        { t: "Pneumonia: try another antibiotic first", ok: false, harm: 15, why: "Not a trial of antibiotics; the Xpert is positive." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why does TB need several drugs for months?", sec: "overview", options: [
        { t: "The bacillus grows slowly and hides in closed lesions and macrophages: isoniazid kills dividing bacilli, rifampicin and pyrazinamide reach dormant ones", ok: true, why: "It divides about every 15–20 hours." },
        { t: "It is a virus", ok: false, why: "M. tuberculosis is a bacterium." },
        { t: "The drugs are weak", ok: false, why: "It is the organism's biology." },
        { t: "To prevent vomiting", ok: false, why: "Not the reason." }
      ] },
      { type: "choose", tag: "Regimen", q: "Which regimen?", sec: "manage", heal: 15, options: [
        { t: "2HRZE / 4HR daily: two months of isoniazid, rifampicin, pyrazinamide and ethambutol, then four months of isoniazid and rifampicin", ok: true, why: "The standard regimen for new pulmonary TB." },
        { t: "Isoniazid alone for 6 months", ok: false, harm: 25, why: "TB disease needs the four-drug intensive phase, then two drugs." },
        { t: "BPaLM", ok: false, harm: 10, why: "That is a drug-resistant regimen." },
        { t: "The 4-month HPMZ regimen, started today without a specialist", ok: false, why: "It is case by case, after specialist consultation." }
      ] },
      { type: "choose", tag: "Dose", q: "He weighs 50 kg. How many FDC tablets daily?", sec: "manage", options: [
        { t: "3 tablets of 4-FDC in the intensive phase, then 3 tablets of 2-FDC in the continuation phase", ok: true, why: "35–54 kg band." },
        { t: "2 tablets", ok: false, harm: 10, why: "That band is under 35 kg." },
        { t: "4 tablets", ok: false, harm: 10, why: "That band is 55 kg and above." },
        { t: "3 tablets plus extra pyrazinamide 400 mg", ok: false, why: "Extra pyrazinamide is for people over 70 kg." }
      ] },
      { type: "choose", tag: "Neuropathy", q: "His glucose is 264 mg/dL. What do you add for neuropathy prevention?", sec: "drugs", options: [
        { t: "Pyridoxine 25 mg daily, given at least 12 hours apart from the anti-TB drugs", ok: true, why: "Anyone at risk of neuropathy on isoniazid gets pyridoxine; diabetes is a risk. Also start diabetes treatment." },
        { t: "Nothing", ok: false, harm: 10, why: "He is at risk of isoniazid neuropathy." },
        { t: "Stop isoniazid", ok: false, harm: 20, why: "Isoniazid is core; prevent neuropathy instead." },
        { t: "Vitamin C", ok: false, why: "Not the preventive." }
      ] },
      { type: "choose", tag: "Public health", multi: true, q: "What else must happen? Select all that apply.", sec: "glance", options: [
        { t: "Notify: report to the NTCP within 7 days", ok: true, why: "Every case is notifiable." },
        { t: "Start contact investigation within 72 hours, including his daughter", ok: true, why: "Preventive treatment is aimed at recent contacts, especially young children." },
        { t: "Daily DOT, and trace any missed appointment within one day", ok: true, why: "All 60 intensive-phase doses must be completed." },
        { t: "Treat his diabetes", ok: true, why: "Diabetes worsens treatment outcomes." },
        { t: "Isolate him in hospital for the full 6 months", ok: false, why: "Uncomplicated pulmonary TB is treated at the nearest TB centre with daily DOT." }
      ] },
      { type: "choose", tag: "Counselling", multi: true, q: "What do you tell him about side effects? Select all that apply.", sec: "presentation", options: [
        { t: "Orange urine and tears are expected with rifampicin", ok: true, why: "Harmless." },
        { t: "Stop ethambutol and come at once if vision blurs or colours change", ok: true, why: "Optic neuritis." },
        { t: "Come at once with jaundice, vomiting or abdominal pain", ok: true, why: "Drug-induced liver injury." },
        { t: "Stop all tablets once the cough is gone", ok: false, harm: 20, why: "Half-done treatment causes relapse and resistance." }
      ] },
      { type: "choose", tag: "Danger", scene: "<p><b>Week 3.</b> He returns with yellow eyes, vomiting and abdominal pain.</p>", q: "What do you do?", sec: "presentation", heal: 10, options: [
        { t: "Drug-induced liver injury: stop all anti-TB drugs, check liver tests, and refer the same day", ok: true, why: "Pyrazinamide is the most hepatotoxic first-line drug." },
        { t: "Continue the tablets with an antiemetic", ok: false, harm: 30, why: "Continuing can cause liver failure." },
        { t: "Stop only ethambutol", ok: false, harm: 15, why: "For drug-induced liver injury, stop all anti-TB drugs." },
        { t: "Double the dose to finish sooner", ok: false, harm: 30, why: "More drug, more liver injury." }
      ] },
      { type: "choose", tag: "Follow-up", scene: "<p>His liver recovers and the drugs are reintroduced by the specialist. He completes the intensive phase.</p>", q: "When are follow-up sputum smears done on the 6-month regimen?", sec: "manage", options: [
        { t: "At the end of months 2, 4 and 6", ok: true, why: "Still positive at month 4 → repeat at month 5; positive at month 5 = treatment failure." },
        { t: "Every week", ok: false, why: "Not the schedule." },
        { t: "Only at the end of treatment", ok: false, why: "Months 2 and 4 catch problems early." },
        { t: "Never: the Xpert is enough", ok: false, why: "Smears are the follow-up test." }
      ] },
      { type: "choose", tag: "Interruption", scene: "<p>In month 2 (after 6 weeks of treatment) he goes to work in another district and misses <b>3 weeks</b>. His smear is now positive.</p>", q: "What does the guideline say?", sec: "manage", options: [
        { t: "Add one extra month of intensive phase after Xpert excludes rifampicin resistance", ok: true, why: "1–2 months treated, 2–8 weeks interrupted, smear positive." },
        { t: "Just carry on as before", ok: false, harm: 10, why: "A positive smear after an interruption changes the plan." },
        { t: "Start the drug-resistant regimen at once", ok: false, why: "Xpert first; resistance is not proven." },
        { t: "Stop treatment: he failed", ok: false, harm: 25, why: "He needs treatment completed." }
      ] }
    ],
    debrief: `<ul><li><b>Test</b> anyone with cough 2 weeks or more (or with fever, sweats, weight loss, haemoptysis): <b>Xpert MTB/RIF + chest X-ray</b>.</li>
      <li><b>2HRZE/4HR daily;</b> FDC by weight: under 35 kg 2, 35–54 kg 3, 55 kg and above 4 tablets.</li>
      <li><b>HIV test everyone; check glucose;</b> pyridoxine for neuropathy risk.</li>
      <li><b>Notify within 7 days;</b> contacts within 72 hours; daily DOT; trace missed visits within a day.</li>
      <li><b>Jaundice → stop all drugs;</b> vision change → stop ethambutol. Smears at months 2, 4, 6.</li></ul>`
  });

  /* ===================== 19. Acute heart failure ===================== */
  add({
    id: "hf-oedema", chapter: "hf-adult", chapterTitle: "Heart Failure — Adults",
    title: "Drowning at midnight", teaser: "He woke gasping, bringing up pink froth. He stopped his BP tablets two weeks ago.", specialty: "Cardiology", hue: 220, level: 2, diff: 3, band: 4,
    badge: "Four Pillars", diagnosis: "Acute pulmonary oedema from decompensated HFrEF (LVEF 30%), triggered by stopping medicines",
    patient: "Man, 68 years, hypertension and diabetes", setting: "District hospital",
    vitals: { Pulse: "116", BP: "172/100", SpO2: "86%", RR: "34" }, start: 50, target: 90,
    decay: { grace: 80, every: 10, drop: 6, why: "Pulmonary oedema worsened while treatment waited." },
    intro: "<p>A 68-year-old man is helped in at midnight. He woke <b>gasping for breath</b> and is coughing up pink froth.</p>",
    stages: [
      { type: "exam", q: "Examine him fast.", hint: "Each step takes about 1 minute.", items: [
        { t: "Posture and breathing", a: "<b>Sitting bolt upright</b>, RR 34, pink frothy sputum.", k: "key", min: 1, why: "Acute pulmonary oedema is a red flag.", sec: "presentation" },
        { t: "Chest", a: "<b>Crackles to the mid-zones</b> on both sides.", k: "key", min: 1, why: "Pulmonary oedema.", sec: "presentation" },
        { t: "Neck veins", a: "<b>JVP raised</b> to the ear lobe.", k: "key", min: 1, why: "The best bedside sign of congestion.", sec: "presentation" },
        { t: "Ankles", a: "<b>Pitting oedema</b> to mid-shin.", img: IMG.pitting, k: "key", min: 1, why: "Raised JVP, crackles and oedema: the congestive triad.", sec: "ddx" },
        { t: "BP, pulse, perfusion", a: "BP 172/100, pulse 116, <b>warm hands</b>.", k: "key", min: 1, why: "Warm and hypertensive, not in shock: GTN is possible.", sec: "manage" },
        { t: "Heart sounds", a: "A third heart sound.", k: "ok", min: 1, why: "A dilated, failing ventricle.", sec: "presentation" },
        { t: "Fundoscopy", a: "Not attempted.", k: "low", why: "Not now." }
      ] },
      { type: "choose", tag: "First minutes", multi: true, q: "What do you do now? Select all that apply.", sec: "manage", heal: 20, options: [
        { t: "Keep him sitting upright", ok: true, why: "Never lie them flat." },
        { t: "Oxygen to SpO₂ 90% or more", ok: true, why: "88–92% if he had COPD." },
        { t: "Furosemide 40 mg IV", ok: true, why: "Then titrate to urine output." },
        { t: "GTN sublingual, as SBP is over 110", ok: true, why: "Lowers filling pressures." },
        { t: "Lie him flat to examine the abdomen", ok: false, harm: 20, why: "Lying flat worsens lung congestion." },
        { t: "A 1-litre saline bolus", ok: false, harm: 25, why: "He is fluid-overloaded." },
        { t: "Routine IV morphine", ok: false, why: "Morphine is not routine." }
      ] },
      { type: "history", q: "As he settles a little, take the history.", hint: "Each question takes about 1 minute.", items: [
        { t: "Breathlessness before tonight? Pillows?", a: "Breathless on one flight of stairs for months; <b>sleeps on three pillows</b>.", k: "key", min: 1, why: "Orthopnoea: left heart failure.", sec: "presentation" },
        { t: "Any chest pain?", a: "None.", k: "key", min: 1, why: "Acute coronary syndrome is a key trigger.", sec: "manage" },
        { t: "Medicines and adherence", a: "<b>Stopped his BP tablets two weeks ago</b>.", k: "key", min: 1, why: "Non-adherence is a common trigger.", sec: "manage" },
        { t: "Does he use sildenafil?", a: "No.", k: "key", min: 1, why: "GTN must not be given with sildenafil.", sec: "drugs" },
        { t: "Fever or cough before this?", a: "No.", k: "ok", min: 1, why: "Infection is a trigger.", sec: "manage" },
        { t: "Alcohol", a: "Rarely.", k: "ok", min: 1, why: "Alcohol cardiomyopathy.", sec: "overview" },
        { t: "His job before retiring", a: "Teacher.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia, LVH; no acute ST changes.", k: "key", why: "Arrhythmia, ischaemia, hypertrophy.", sec: "invest" },
        { t: "Chest X-ray", tier: 1, tat: 30, a: "<b>Bat-wing shadowing</b> spreading from both hila.", img: IMG.apo, k: "key", why: "The hallmark of cardiogenic pulmonary oedema.", sec: "invest" },
        { t: "Urea, creatinine, electrolytes", tier: 2, tat: 45, a: "Creatinine 1.2 mg/dL, potassium 4.4.", k: "key", why: "Baseline and safety before ACEi/ARNI/MRA.", sec: "invest" },
        { t: "NT-proBNP", tier: 2, tat: 60, a: "<b>4,800 pg/mL.</b>", k: "key", why: "Supports heart failure; under 300 makes it unlikely.", sec: "invest" },
        { t: "Echocardiogram", tier: 3, tat: 1440, a: "<b>LVEF 30%</b>, dilated left ventricle, no major valve disease.", k: "key", why: "The central investigation: the EF chooses the medicines.", sec: "invest" },
        { t: "Troponin", tier: 2, tat: 60, a: "Normal.", k: "ok", why: "Looks for ACS as the trigger.", sec: "invest" },
        { t: "Full blood count and iron studies", tier: 2, tat: 1440, a: "Hb 12.8; iron deficient.", k: "ok", why: "Iron deficiency is common and treatable.", sec: "invest" },
        { t: "Thyroid function", tier: 2, tat: 1440, a: "Normal.", k: "ok", why: "Can mimic or worsen HF.", sec: "invest" },
        { t: "D-dimer", tier: 2, tat: 60, a: "Mildly raised.", k: "low", why: "Non-specific; the picture is clearly cardiac." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview", options: [
        { t: "Acute decompensated heart failure with pulmonary oedema; HFrEF (LVEF 30%), triggered by stopping his medicines", ok: true, why: "Congestive triad, bat-wing CXR, high NT-proBNP, EF 30%." },
        { t: "HFpEF", ok: false, why: "HFpEF is EF 50% or more." },
        { t: "Pneumonia", ok: false, why: "No fever; bilateral bat-wing oedema; raised JVP." },
        { t: "COPD exacerbation", ok: false, why: "No smoke history; raised JVP and oedema." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why do the four pillars reduce death, not just symptoms?", sec: "patho", options: [
        { t: "Each blocks a step in the harmful neurohormonal compensation (RAAS, sympathetic drive, aldosterone) that remodels the heart", ok: true, why: "So they must be used together and titrated up." },
        { t: "They remove fluid", ok: false, why: "That is the diuretic, which relieves symptoms but does not prolong life." },
        { t: "They raise blood pressure", ok: false, why: "Not the mechanism." },
        { t: "They kill bacteria", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Four pillars", multi: true, q: "He is euvolaemic on day 3. Which medicines should he start? Select all that apply.", sec: "manage", heal: 10, options: [
        { t: "An ARNI (sacubitril/valsartan 24/26 mg BD) or, if unavailable, an ACE inhibitor (enalapril 2.5 mg BD)", ok: true, why: "Pillar 1." },
        { t: "Bisoprolol 1.25 mg once daily", ok: true, why: "Pillar 2: start once euvolaemic." },
        { t: "Spironolactone 25 mg once daily", ok: true, why: "Pillar 3, as potassium and kidney function allow." },
        { t: "Dapagliflozin 10 mg once daily", ok: true, why: "Pillar 4, regardless of diabetes." },
        { t: "Sacubitril/valsartan together with enalapril", ok: false, harm: 25, why: "Never with an ACE inhibitor: 36-hour washout (angioedema)." }
      ] },
      { type: "choose", tag: "Switching", q: "He was on enalapril and you want to switch to sacubitril/valsartan. What is the rule?", sec: "drugs", options: [
        { t: "Stop enalapril and wait 36 hours before the first ARNI dose", ok: true, why: "Prevents angioedema." },
        { t: "Give both together for a week", ok: false, harm: 25, why: "Never together." },
        { t: "Switch the same day", ok: false, harm: 15, why: "A 36-hour washout is required." },
        { t: "ARNI cannot be used after an ACE inhibitor", ok: false, why: "It can, after the washout." }
      ] },
      { type: "choose", tag: "Titration", q: "How are the pillars increased?", sec: "manage", options: [
        { t: "Double the dose every 2–4 weeks as tolerated, checking BP, potassium and creatinine", ok: true, why: "Towards targets such as bisoprolol 10 mg, enalapril 10–20 mg BD." },
        { t: "Start at target doses on day 1", ok: false, harm: 10, why: "Start low, titrate." },
        { t: "Never change the starting dose", ok: false, why: "Benefit comes with titration." },
        { t: "Stop them once he feels well", ok: false, harm: 20, why: "Even recovered EF (HFimpEF) continues them." }
      ] },
      { type: "choose", tag: "Kidneys", scene: "<p><b>Day 5.</b> His creatinine has risen from 1.2 to 1.4 mg/dL. He feels well and is no longer congested.</p>", q: "What do you do?", sec: "complications", options: [
        { t: "Accept a small creatinine rise; balance diuretics and perfusion and keep the pillars", ok: true, why: "Cardiorenal syndrome: a small rise is expected." },
        { t: "Stop all four pillars", ok: false, harm: 20, why: "This removes life-saving treatment for a small rise." },
        { t: "Give a fluid bolus", ok: false, harm: 10, why: "He was just decongested." },
        { t: "Start dialysis", ok: false, why: "Not indicated." }
      ] },
      { type: "choose", tag: "Discharge", multi: true, q: "Before discharge? Select all that apply.", sec: "glance", options: [
        { t: "Weigh daily at home", ok: true, why: "Early warning of fluid return." },
        { t: "Replace his iron deficiency", ok: true, why: "Check iron and replace deficiency." },
        { t: "Explain why he must not stop his medicines", ok: true, why: "Non-adherence triggered this admission." },
        { t: "Furosemide alone is enough long-term", ok: false, why: "It relieves symptoms but does not prolong life." }
      ] },
      { type: "choose", tag: "A different patient", scene: "<p><b>A different patient</b> with heart failure is cold and clammy, confused, with BP 82/50 and little urine.</p>", q: "What is this, and what is right?", sec: "manage", options: [
        { t: "Cardiogenic shock: hold the beta-blocker, inotropes or vasopressors, and urgent cardiology referral; no GTN", ok: true, why: "GTN is only for SBP over 110." },
        { t: "GTN and furosemide as usual", ok: false, harm: 30, why: "GTN in shock drops BP further." },
        { t: "Increase the beta-blocker", ok: false, harm: 25, why: "Hold it in cardiogenic shock." },
        { t: "Send home", ok: false, harm: 40, why: "This is an emergency." }
      ] }
    ],
    debrief: `<ul><li><b>Pulmonary oedema:</b> sit up, oxygen to 90% or more, furosemide 40 mg IV, GTN if SBP over 110; CPAP/NIV if distressed. Never lie flat.</li>
      <li><b>Find the trigger:</b> ACS, arrhythmia, non-adherence, infection, valve disease.</li>
      <li><b>Echo EF decides:</b> HFrEF 40% or less → four pillars: ARNI/ACEi/ARB, bisoprolol (once euvolaemic), spironolactone, dapagliflozin.</li>
      <li><b>ARNI never with an ACE inhibitor</b> (36 h washout). Double doses every 2–4 weeks.</li>
      <li><b>Cardiogenic shock:</b> hold the beta-blocker, no GTN, inotropes, cardiology.</li></ul>`
  });

  /* ===================== 20. COPD exacerbation with CO2 retention ===================== */
  add({
    id: "copd-co2", chapter: "copd-adult", chapterTitle: "COPD — Adults",
    title: "Too much oxygen", teaser: "A breathless grandmother arrives on high-flow oxygen, pink and sleepy.", specialty: "Respiratory", hue: 150, level: 3, diff: 4, band: 5,
    badge: "Controlled Oxygen", diagnosis: "Infective COPD exacerbation with hypercapnic respiratory failure worsened by uncontrolled oxygen",
    patient: "Woman, 66 years, never smoked", setting: "District hospital, Haa",
    vitals: { RR: "30", SpO2: "98% on 15 L", Pulse: "108" }, start: 50, target: 50,
    decay: { grace: 45, every: 10, drop: 6, why: "Her CO₂ kept rising while oxygen stayed uncontrolled." },
    intro: "<p>A 66-year-old woman arrives by ambulance on <b>15 L/min oxygen through a non-rebreather mask</b>. She was very breathless at home. Now she is hard to keep awake.</p>",
    stages: [
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Conscious level and hands", a: "<b>Drowsy</b>; flapping tremor; warm hands.", k: "key", min: 1, why: "Drowsiness and a flap suggest CO₂ retention.", sec: "presentation" },
        { t: "Breathing pattern", a: "Pursed lips, accessory muscles, speaks in words.", k: "key", min: 1, why: "Severe exacerbation.", sec: "presentation" },
        { t: "Chest", a: "Wheeze, <b>reduced breath sounds, hyper-resonant</b>; no focal crackles.", k: "key", min: 1, why: "Hyperinflation; no sign of consolidation.", sec: "presentation" },
        { t: "Oxygen saturation on 15 L", a: "<b>98%</b>.", k: "key", min: 1, why: "Far above the 88–92% target.", sec: "manage" },
        { t: "Ankles and JVP", a: "Mild ankle oedema.", k: "ok", min: 1, why: "Cor pulmonale or heart failure.", sec: "presentation" },
        { t: "Temperature", a: "37.9 °C.", k: "ok", min: 1, why: "Infection is the usual trigger.", sec: "presentation" },
        { t: "Abdominal palpation", a: "Soft.", k: "low", why: "Not the priority." }
      ] },
      { type: "choose", tag: "Oxygen", q: "What do you do with the oxygen right now?", sec: "manage", heal: 15, options: [
        { t: "Switch to controlled oxygen: Venturi mask 24–28% (or nasal 1–2 L/min) aiming for SpO₂ 88–92%, and check a blood gas", ok: true, why: "Controlled oxygen reduced deaths in a randomised trial (Austin 2010)." },
        { t: "Keep 15 L: her SpO₂ is perfect", ok: false, harm: 30, why: "High-flow oxygen drives her CO₂ up." },
        { t: "Remove all oxygen", ok: false, harm: 30, why: "She needs oxygen, controlled to 88–92%." },
        { t: "Sedate her so she can rest", ok: false, harm: 30, why: "She is already drowsy from CO₂." }
      ] },
      { type: "history", q: "Ask her daughter.", hint: "Each question takes about 1 minute.", items: [
        { t: "Known lung disease and inhalers?", a: "<b>COPD</b> for 5 years, on tiotropium.", k: "key", min: 1, why: "Known COPD.", sec: "overview" },
        { t: "What changed this week?", a: "Three days of more breathlessness and <b>green sputum</b>.", k: "key", min: 1, why: "More purulent sputum plus more breathlessness: antibiotic indicated.", sec: "manage" },
        { t: "Smoke exposure", a: "<b>Cooked over an open wood fire for 40 years</b>; never smoked.", img: IMG.chula, k: "key", min: 1, why: "Biomass smoke is a major cause in Bhutanese women.", sec: "overview" },
        { t: "Previous hospital admissions for her chest?", a: "One last winter.", k: "ok", min: 1, why: "Exacerbation history sets the GOLD group.", sec: "staging" },
        { t: "Previous TB?", a: "No.", k: "ok", min: 1, why: "Post-TB lung disease mimics COPD.", sec: "ddx" },
        { t: "Her favourite festival", a: "Losar.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Arterial blood gas", tier: 2, tat: 15, a: "<b>pH 7.28, PaCO₂ 68 mmHg</b>, PaO₂ 110 mmHg (on 15 L).", k: "key", why: "Needed when SpO₂ is low, the patient is drowsy, or on oxygen.", sec: "invest" },
        { t: "Chest X-ray", tier: 1, tat: 30, a: "Hyperinflation with flat diaphragms; <b>no consolidation, no pneumothorax</b>.", img: IMG.hyper, k: "key", why: "Excludes pneumonia, pneumothorax, heart failure.", sec: "invest" },
        { t: "CBC with eosinophils", tier: 1, tat: 30, a: "White cells 12.6; eosinophils 250/µL.", k: "ok", why: "Eosinophils guide inhaled steroid use.", sec: "invest" },
        { t: "ECG", tier: 1, tat: 5, a: "Sinus tachycardia; right axis.", k: "ok", why: "Cor pulmonale, AF.", sec: "invest" },
        { t: "Sputum GeneXpert", tier: 2, tat: 120, a: "MTB not detected.", k: "ok", why: "TB mimics COPD.", sec: "invest" },
        { t: "Spirometry", tier: 2, tat: 30, a: "Not possible today.", k: "low", why: "For diagnosis when stable, not in an exacerbation." },
        { t: "CT chest", tier: 3, tat: 240, a: "Not needed.", k: "low", why: "Not for an uncomplicated exacerbation." }
      ] },
      { type: "choose", tag: "Interpretation", q: "What does her gas show?", sec: "patho", options: [
        { t: "Acute hypercapnic respiratory acidosis, made worse by uncontrolled oxygen", ok: true, why: "pH under 7.35 with PaCO₂ over 45, and a PaO₂ far higher than needed." },
        { t: "Metabolic acidosis", ok: false, why: "The CO₂ is high: respiratory." },
        { t: "Normal gas", ok: false, why: "pH 7.28 is acidosis." },
        { t: "Respiratory alkalosis", ok: false, why: "That would need a low CO₂." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why did high-flow oxygen make her drowsy?", sec: "patho", options: [
        { t: "It worsened ventilation–perfusion matching and removed hypoxic drive, so CO₂ rose (CO₂ narcosis)", ok: true, why: "Hence the target of 88–92%." },
        { t: "Oxygen is toxic to the brain within minutes", ok: false, why: "Not the mechanism." },
        { t: "She is allergic to oxygen", ok: false, why: "No." },
        { t: "It caused a pneumothorax", ok: false, why: "The CXR shows none." }
      ] },
      { type: "choose", tag: "Treatment", multi: true, q: "Which treatments now? Select all that apply.", sec: "manage", heal: 15, options: [
        { t: "Salbutamol 2.5–5 mg + ipratropium 500 µg nebulised, driven by air with nasal oxygen alongside", ok: true, why: "In CO₂ retainers, drive nebulisers with air." },
        { t: "Prednisolone 40 mg once daily for 5 days", ok: true, why: "REDUCE trial." },
        { t: "An antibiotic for 5 days (amoxicillin 500 mg TDS or doxycycline 200 mg then 100 mg daily)", ok: true, why: "Purulent sputum plus more breathlessness." },
        { t: "Sit her up", ok: true, why: "Propped-up position (STG)." },
        { t: "Oxygen-driven nebulisers at 8 L/min every hour", ok: false, harm: 15, why: "Oxygen-driven nebulisers push the CO₂ higher." }
      ] },
      { type: "choose", tag: "Ventilation", scene: "<p><b>One hour later</b>, on controlled oxygen and treatment: pH 7.30, PaCO₂ 64 mmHg. Still drowsy but rousable.</p>", vitals: { SpO2: "90%" }, q: "What next?", sec: "manage", heal: 15, options: [
        { t: "Start NIV (BiPAP): pH under 7.35 and PaCO₂ over 45 despite treatment", ok: true, why: "NIV halves the need for intubation and reduces death." },
        { t: "Intubate now", ok: false, why: "Intubation is for NIV failure or contraindication." },
        { t: "Carry on and recheck tomorrow", ok: false, harm: 25, why: "She meets NIV criteria now." },
        { t: "Give 15 L oxygen to wake her", ok: false, harm: 30, why: "More oxygen raises CO₂ further." }
      ] },
      { type: "choose", tag: "Other causes", multi: true, q: "Which other conditions should you look for in an exacerbation? Select all that apply.", sec: "manage", options: [
        { t: "Pneumonia", ok: true, why: "Fever with focal signs." },
        { t: "Heart failure", ok: true, why: "Oedema, crackles, NT-proBNP." },
        { t: "Pulmonary embolism", ok: true, why: "Sudden worsening without infection." },
        { t: "Pneumothorax", ok: true, why: "Sudden breathlessness with bullae." },
        { t: "Appendicitis", ok: false, why: "Nothing points to it." }
      ] },
      { type: "choose", tag: "Maintenance", scene: "<p><b>Day 5.</b> She is off NIV and walking. Eosinophils were 250/µL; this is her second admission in a year (GOLD group E).</p>", q: "Which maintenance inhalers, using what Bhutan's NEML has?", sec: "manage", options: [
        { t: "Tiotropium plus fluticasone–salmeterol (triple therapy), as eosinophils are 100 or more", ok: true, why: "NEML has no LABA–LAMA combination; group E with eosinophils 100 or more → triple." },
        { t: "Salbutamol only, as needed", ok: false, harm: 10, why: "Group E needs maintenance bronchodilators." },
        { t: "Fluticasone–salmeterol alone as the only inhaler", ok: false, why: "Do not use ICS–LABA alone as the COPD inhaler." },
        { t: "Oral prednisolone daily", ok: false, harm: 15, why: "Not maintenance treatment." }
      ] },
      { type: "choose", tag: "Prevention", multi: true, q: "What else prevents the next admission? Select all that apply.", sec: "manage", options: [
        { t: "Reduce wood smoke: chimney stove, outdoor cooking, ventilation, LPG or electricity", ok: true, why: "Stopping the smoke is what changes the course." },
        { t: "Influenza vaccine yearly and pneumococcal vaccine", ok: true, why: "Vaccinate." },
        { t: "Pulmonary rehabilitation", ok: true, why: "Improves breathlessness and quality of life." },
        { t: "Check inhaler technique at every visit", ok: true, why: "With a spacer for metered-dose inhalers." },
        { t: "Home oxygen at 15 L/min", ok: false, harm: 15, why: "Long-term oxygen has criteria (resting SpO₂ 88% or less on two occasions) and is never high-flow uncontrolled." }
      ] }
    ],
    debrief: `<ul><li><b>Controlled oxygen: SpO₂ 88–92%</b> (Venturi 24–28%). High-flow oxygen can cause CO₂ narcosis.</li>
      <li><b>Exacerbation:</b> salbutamol + ipratropium (air-driven in CO₂ retainers), prednisolone 40 mg × 5 days, antibiotic for purulent sputum, sit up.</li>
      <li><b>NIV</b> if pH under 7.35 and PaCO₂ over 45 despite treatment.</li>
      <li><b>Look for</b> pneumonia, heart failure, PE, pneumothorax.</li>
      <li><b>Prevention:</b> stop the smoke (wood fires too), vaccines, rehab, inhaler technique; Bhutan group E → tiotropium + fluticasone–salmeterol.</li></ul>`
  });
})();
