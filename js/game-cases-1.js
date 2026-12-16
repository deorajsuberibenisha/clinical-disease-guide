/* Clinical Quest cases, set 1 (16 Dec 2026): dengue, scrub typhus, community-acquired pneumonia, inferior STEMI.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Patient names are left out; ages, places and the story follow each chapter's "typical patient". */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {
    tourniquet: { src: "images/tourniquet-test.gif", cap: "Positive tourniquet test", by: "Centers for Disease Control and Prevention", lic: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Positive-tourniquet-test.gif" },
    recoveryRash: { src: "images/dengue-rash-recovery.jpg", cap: "Recovery rash: islands of white in a sea of red", by: "Ranjan Premaratna", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Dengue_recovery_rash_(White_islands_in_red_sea).jpg" },
    aedes: { src: "images/aedes-aegypti.jpg", cap: "Aedes aegypti", by: "John Ragai", lic: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Aedes_aegypti_mosquito.jpg" },
    eschar: { src: "images/scrub-eschar.jpg", cap: "Eschar of scrub typhus", by: "Paula Santibáñez, Ana M. Palomar et al.", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Scrub_typhus_eschar.jpg" },
    scrubRdt: { src: "images/scrub-rdt.jpg", cap: "Scrub typhus rapid test: control and test lines", by: "Ajay Kumar Chaurasiya", lic: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Scrub_Typhus_IgM_Test-Positive.jpg" },
    chigger: { src: "images/chigger-mites.jpg", cap: "Chigger mites (Leptotrombidium)", by: "Michael Wunderli", lic: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Leptotrombidium,_chigger_mites_(14854410979).jpg" },
    rll: { src: "images/pneumonia-rll.jpg", cap: "Lateral chest X-ray: right lower lobe consolidation", by: "James Heilman, MD", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:RLLpneumonia.PNG" },
    gram: { src: "images/spneumoniae-gram.jpg", cap: "Sputum Gram stain", by: "CDC / Arnold Kaufman (PHIL #21340)", lic: "Public domain (CC0)", page: "https://commons.wikimedia.org/wiki/File:Gram_stain_of_Streptococcus_pneumoniae.jpg" },
    stemi: { src: "images/acs-inferior-stemi.jpg", cap: "12-lead ECG on arrival", by: "Glenlarson, via Wikimedia Commons", lic: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:ECG_001.jpg" }
  };

  /* ===================== 1. Dengue: the fever has gone ===================== */
  add({
    id: "dengue-shock", chapter: "dengue-adult", chapterTitle: "Dengue — Adults & Pregnancy",
    title: "The fever has gone", teaser: "Day 4 of fever in Phuentsholing. Today he feels better, but he is dizzy.", specialty: "Infection", hue: 150, level: 2, diff: 3, band: 3,
    badge: "Dengue Defender", diagnosis: "Dengue, critical phase, with compensated shock (Group C)",
    patient: "Man, 26 years, shopkeeper", setting: "General hospital, Phuentsholing · monsoon season",
    vitals: { Pulse: "112", BP: "108/90" }, start: 55, target: 60,
    decay: { grace: 55, every: 10, drop: 6, why: "Time ran on while plasma kept leaking: the shock deepened before fluid was started." },
    intro: "<p>A 26-year-old shopkeeper walks in holding his abdomen. He had a high fever, headache and severe body aches for four days. <b>This morning the fever went away</b>, but he has tummy pain, has vomited three times and feels dizzy when he stands.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "When did the fever start, and is it still there?", a: "Four days ago, high, with a severe headache and aches behind the eyes. It settled this morning.", k: "key", why: "Fever settling around day 3–7 marks the <b>critical phase</b>: plasma leakage starts as the fever falls.", sec: "patho" },
        { t: "Any abdominal pain or vomiting?", a: "Pain in the tummy since this morning; he has vomited three times.", k: "key", why: "Abdominal pain and persistent vomiting are <b>warning signs</b>.", sec: "presentation" },
        { t: "Any bleeding from the gums or nose, or black stools?", a: "No bleeding.", k: "key", why: "Mucosal bleeding is a warning sign; severe bleeding makes it severe dengue.", sec: "presentation" },
        { t: "Any tests done before?", a: "An NS1 test at a clinic on day 2 was positive.", k: "key", why: "NS1 is positive in the first five days. The diagnosis is already made; don't wait for more confirmation to treat.", sec: "invest" },
        { t: "What medicines has he taken?", a: "Paracetamol. A friend suggested ibuprofen for the aches, but he has not taken it yet.", k: "key", why: "Paracetamol only. NSAIDs, aspirin and IM injections cause bleeding in dengue.", sec: "drugs" },
        { t: "Is he passing urine?", a: "Less than usual today.", k: "ok", why: "Urine output is a perfusion marker; aim for about 0.5 mL/kg/h once on fluids.", sec: "manage" },
        { t: "Has he had dengue before?", a: "Not that he knows of.", k: "ok", why: "A second infection with a different serotype raises the risk of severe dengue.", sec: "overview" },
        { t: "Any contact with floodwater or rice fields?", a: "No.", k: "ok", why: "This helps with leptospirosis, a differential.", sec: "ddx" },
        { t: "Does he have long-lasting joint swelling?", a: "No.", k: "low", why: "Points to chikungunya, but it does not change what he needs now.", sec: "ddx" },
        { t: "Any family history of heart disease?", a: "His father has high blood pressure.", k: "low", why: "Not relevant to this acute illness." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Pulse, blood pressure and pulse pressure", a: "Pulse 112/min. BP 108/90: the <b>pulse pressure is 18 mmHg</b>.", k: "key", why: "A normal systolic BP with tachycardia and a pulse pressure of 20 mmHg or less is <b>compensated shock</b>. Narrowing pulse pressure comes before falling BP.", sec: "presentation" },
        { t: "Capillary refill time", a: "3 seconds.", k: "key", why: "Capillary refill over 2 seconds is another sign of compensated shock.", sec: "presentation" },
        { t: "Abdomen and liver", a: "The liver is palpable 3 cm below the costal margin and the abdomen is tender.", k: "key", why: "A liver enlarged more than 2 cm and abdominal tenderness are warning signs.", sec: "presentation" },
        { t: "Chest and breathing", a: "Breathing comfortably; chest clear.", k: "ok", why: "Fluid accumulation with respiratory distress would make this severe dengue on its own.", sec: "presentation" },
        { t: "Search the skin for an eschar", a: "No eschar.", k: "ok", why: "Scrub typhus is the main differential in southern Bhutan; an eschar would favour it.", sec: "ddx" },
        { t: "Tourniquet test", a: "Positive: many petechiae below the cuff.", img: IMG.tourniquet, k: "low", min: 5, why: "It supports dengue, but the diagnosis is already made and he is in shock. Five minutes on a cuff adds nothing now.", sec: "presentation" },
        { t: "Neck stiffness", a: "None.", k: "low", why: "Low yield here." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "CBC with haematocrit", tier: 1, tat: 30, a: "Haematocrit <b>52%</b> (42% on day 2). Platelets <b>38,000</b>.", k: "key", why: "A rising haematocrit shows how much plasma has leaked. The day-2 value is his own baseline.", sec: "invest" },
        { t: "Blood group and cross-match", tier: 2, tat: 30, a: "Group B positive; two units cross-matched.", k: "key", why: "Required for all shocked patients (Group C).", sec: "invest" },
        { t: "Malaria rapid test", tier: 1, tat: 15, a: "Negative.", k: "ok", why: "The Bhutan guideline lists malaria and scrub typhus tests and blood culture as essential in the south.", sec: "invest" },
        { t: "Scrub typhus rapid test", tier: 2, tat: 20, a: "Negative.", k: "ok", why: "Co-infection is common in the south.", sec: "scenarios" },
        { t: "LFT, creatinine, electrolytes, glucose", tier: 2, tat: 60, a: "AST raised more than ALT; creatinine and glucose normal.", k: "ok", why: "Organ involvement; AST higher than ALT is typical.", sec: "invest" },
        { t: "Ultrasound of abdomen and chest", tier: 2, tat: 20, a: "Gallbladder wall oedema and a little free fluid in the abdomen.", k: "ok", why: "Ultrasound shows leakage early.", sec: "invest" },
        { t: "Repeat NS1 antigen", tier: 1, tat: 20, a: "Positive.", k: "low", why: "Already positive on day 2. Never wait for confirmation to start management.", sec: "invest" },
        { t: "Dengue IgM", tier: 2, tat: 60, a: "Positive.", k: "low", why: "It confirms the diagnosis but changes nothing today.", sec: "invest" },
        { t: "CT scan of the abdomen", tier: 3, tat: 180, a: "Ascites and gallbladder wall thickening.", k: "low", why: "No new information over bedside ultrasound, and moving a shocked patient for it is unsafe." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which of these are reasonable differentials for this fever in southern Bhutan?", sec: "ddx", options: [
        { t: "Dengue", ok: true, why: "Fever with aches, an NS1 positive result, a rising haematocrit and falling platelets." },
        { t: "Scrub typhus", ok: true, why: "Common in the south; look for an eschar and test." },
        { t: "Malaria", ok: true, why: "Travel to malarious areas, rigors; rapid test or smear." },
        { t: "Leptospirosis", ok: true, why: "Floodwater, jaundice, kidney injury, calf pain." },
        { t: "Enteric fever", ok: true, why: "Step-ladder fever, abdominal pain; blood culture." },
        { t: "Tension headache", ok: false, why: "It does not explain fever, a narrowing pulse pressure or a rising haematocrit." },
        { t: "Gout", ok: false, why: "Nothing in this picture suggests gout." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is your working diagnosis?", sec: "presentation", heal: 5, options: [
        { t: "Dengue, critical phase, with <b>compensated shock</b> (Group C)", ok: true, why: "Fever gone, warning signs, a pulse pressure of 18 mmHg and capillary refill of 3 seconds: compensated shock." },
        { t: "Dengue with warning signs, no shock (Group B2)", ok: false, harm: 10, why: "He has warning signs, but a pulse pressure of 20 mmHg or less and slow capillary refill mean shock. Treating him as B2 under-treats him." },
        { t: "Dengue with hypotensive shock", ok: false, why: "His systolic pressure is still normal. Hypotensive shock is a falling systolic and diastolic BP." },
        { t: "Recovering dengue: the fever has gone, so he can go home", ok: false, harm: 35, why: "Defervescence is the danger time, not the reassurance. Sending him home on day 4 is how shock develops at home." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why is he getting worse just as the fever settles?", sec: "patho", options: [
        { t: "Endothelial dysfunction causes a capillary plasma leak around defervescence that lasts 24–48 hours", ok: true, why: "Plasma leakage, not bleeding, is the main problem. A rising haematocrit tells you how much has leaked." },
        { t: "Low platelets are causing internal bleeding", ok: false, why: "Thrombocytopenia is universal, but bleeding is usually minor unless shock is prolonged." },
        { t: "The virus count peaks after the fever settles", ok: false, why: "Viraemia belongs to the febrile phase." },
        { t: "He is simply dehydrated from the fever", ok: false, why: "Dehydration matters in the febrile phase; this is plasma leaking into the tissues and cavities." }
      ] },
      { type: "choose", tag: "Definition", q: "Which definition of compensated dengue shock is correct?", sec: "presentation", options: [
        { t: "Normal systolic BP with a fast pulse and pulse pressure 20 mmHg or less, or cold peripheries with capillary refill over 2 seconds", ok: true, why: "The Bhutan guideline definition." },
        { t: "Systolic BP under 90 mmHg", ok: false, why: "That is hypotensive shock, a later stage." },
        { t: "Platelets under 20,000", ok: false, why: "Platelet count does not define shock." },
        { t: "Haematocrit over 45%", ok: false, why: "A rise relative to his own baseline matters, not a fixed number." }
      ] },
      { type: "choose", tag: "Management", multi: true, q: "He weighs 60 kg. What do you do now? Select all that apply.", sec: "manage", heal: 25,
        teach: "Compensated shock: crystalloid 5–10 mL/kg/h for 1 hour, haematocrit before and after, vital signs every 15–30 minutes, hourly urine output, and a cross-match.", options: [
        { t: "Ringer's lactate or 0.9% saline 300–600 mL over the next hour (5–10 mL/kg/h)", ok: true, why: "The first step for compensated shock." },
        { t: "Haematocrit before and after the fluid", ok: true, why: "It guides every change in rate." },
        { t: "Vital signs every 15–30 minutes and hourly urine output", ok: true, why: "Until he is out of shock." },
        { t: "Paracetamol for pain and fever", ok: true, why: "The only analgesic and antipyretic to use (maximum 4 g/day)." },
        { t: "Platelet transfusion because platelets are 38,000", ok: false, harm: 12, why: "A low count without bleeding is not an indication. The adult trial found no benefit and more adverse events." },
        { t: "Ibuprofen for the body aches", ok: false, harm: 20, why: "NSAIDs cause bleeding and gastritis in dengue." },
        { t: "IV dexamethasone", ok: false, harm: 8, why: "Steroids have no proven benefit (Cochrane 2014)." },
        { t: "1,200 mL over 30 minutes (20 mL/kg)", ok: false, harm: 8, why: "That is the bolus for hypotensive shock. In compensated shock it risks fluid overload." }
      ] },
      { type: "choose", tag: "Management", scene: "<p><b>One hour later.</b> Pulse 96, BP 112/82, capillary refill under 2 seconds. Haematocrit 48%.</p>", vitals: { Pulse: "96", BP: "112/82" },
        q: "He is better. What next?", sec: "manage", heal: 10, options: [
        { t: "Step down: 5–7 mL/kg/h for 1–2 h, then 3–5, then 2–3 mL/kg/h, guided by haematocrit and vital signs", ok: true, why: "If better, step down the ladder. Change rates step by step and give the least fluid that keeps good perfusion." },
        { t: "Stop IV fluids now: the shock is over", ok: false, harm: 15, why: "He is still in the critical phase, which lasts 24–48 hours. Stopping now lets the leak cause shock again." },
        { t: "Keep 10 mL/kg/h for the next 24 hours", ok: false, harm: 15, why: "Large fluid for too long floods the lungs when the leak stops." },
        { t: "Increase to 20 mL/kg/h to be safe", ok: false, harm: 15, why: "Never jump rates. Excess fluid causes pulmonary oedema." }
      ] },
      { type: "choose", tag: "Complications", scene: "<p><b>A different turn.</b> Imagine that, six hours later, his pulse rises to 130, his BP falls to 80/60, and the haematocrit has <b>fallen</b> from 52% to 40%.</p>",
        q: "What is happening, and what do you do?", sec: "manage", options: [
        { t: "Suspect bleeding: transfuse packed cells 5 mL/kg or whole blood 10 mL/kg", ok: true, why: "In shock with a falling haematocrit, think bleeding." },
        { t: "The leak is settling: reduce the fluids", ok: false, harm: 20, why: "A falling haematocrit with unstable vital signs means bleeding, not recovery." },
        { t: "Give platelets only", ok: false, harm: 10, why: "Blood loss needs red cells. Platelets alone will not restore the circulation." },
        { t: "Give a 20 mL/kg colloid bolus and wait", ok: false, harm: 10, why: "More fluid dilutes the blood further. A falling haematocrit in shock means look for bleeding and transfuse." }
      ] },
      { type: "choose", tag: "Complications", img: IMG.recoveryRash, scene: "<p><b>Day 7.</b> He has an itchy rash with islands of white in a sea of red, he is passing a lot of urine, and now he is breathless with crackles at both bases. The IV fluid is still running.</p>",
        q: "What do you do?", sec: "complications", options: [
        { t: "Recovery-phase fluid overload: stop IV fluids; furosemide if overloaded and BP is stable", ok: true, why: "Leaked fluid returns to the circulation over 48–72 hours. Continuing IV fluid now causes pulmonary oedema." },
        { t: "A new leak: increase the IV fluid", ok: false, harm: 20, why: "The rash, the diuresis and the slow pulse mark recovery. More fluid worsens pulmonary oedema." },
        { t: "Pneumonia: start IV ceftriaxone", ok: false, why: "The crackles come from fluid overload." },
        { t: "Platelet transfusion", ok: false, why: "Platelets play no part in fluid overload." }
      ] },
      { type: "choose", tag: "Discharge", multi: true, q: "Which of these are required before discharge? Select all that apply.", sec: "manage", options: [
        { t: "No fever for 48 hours", ok: true, why: "Without antipyretics." },
        { t: "Clinical improvement: appetite, urine output, no breathlessness", ok: true, why: "Part of the Bhutan criteria." },
        { t: "A rising platelet count", ok: true, why: "A rising count, not a normal one." },
        { t: "A stable haematocrit without IV fluids", ok: true, why: "The last Bhutan criterion." },
        { t: "Platelets above 150,000", ok: false, why: "A rising trend is enough." },
        { t: "A negative NS1 test", ok: false, why: "Not a discharge criterion." }
      ] },
      { type: "choose", tag: "Causes and prevention", img: IMG.aedes, q: "What spreads dengue, and what should you tell his family?", sec: "followup", options: [
        { t: "The day-biting Aedes mosquito: remove standing water weekly, use nets for daytime sleep, and notify the case through NEWARS", ok: true, why: "Aedes breeds in clean water in containers around homes. Dengue is immediately notifiable." },
        { t: "Night-biting Anopheles: nets at night only", ok: false, why: "Anopheles carries malaria. Aedes bites by day." },
        { t: "Person-to-person spread: isolate the family", ok: false, why: "Dengue spreads by mosquito. Protect the patient from bites so mosquitoes cannot pass it on." },
        { t: "Chigger mites in grass", ok: false, why: "That is scrub typhus." }
      ] }
    ],
    debrief: `<ul><li><b>The fever going is the danger sign.</b> Days 3–7 are the critical phase: review daily with a CBC.</li>
      <li><b>Pulse pressure narrows before BP falls.</b> 20 mmHg or less, or capillary refill over 2 seconds, is shock.</li>
      <li><b>Fluid by numbers:</b> compensated shock, 5–10 mL/kg/h for 1 hour, then step down 5–7 → 3–5 → 2–3 mL/kg/h. Stop by about 48 hours.</li>
      <li><b>Falling haematocrit in shock = bleeding:</b> packed cells 5 mL/kg or whole blood 10 mL/kg.</li>
      <li><b>No platelets for a number, no NSAIDs, no steroids.</b> Paracetamol only.</li></ul>`
  });

  /* ===================== 2. Scrub typhus: amoxicillin did not help ===================== */
  add({
    id: "scrub-eschar", chapter: "scrub-adult", chapterTitle: "Scrub Typhus & Rickettsial Fevers — Adults",
    title: "Amoxicillin did not help", teaser: "Eight days of fever after the cardamom harvest in Dagana.", specialty: "Infection", hue: 95, level: 1, diff: 2, band: 2,
    badge: "Eschar Hunter", diagnosis: "Scrub typhus, mild to moderate",
    patient: "Woman, 45 years, farmer", setting: "District hospital, Dagana · October",
    vitals: { Temp: "39 °C" }, start: 70, target: 95,
    intro: "<p>A 45-year-old woman from Dagana has had <b>fever and headache for eight days</b>. The BHU gave her amoxicillin five days ago, and she is no better.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How long has the fever lasted?", a: "Eight days, with headache and body aches.", k: "key", why: "Fever for 5 days or more (or any duration with an eschar) defines suspected scrub typhus in the Bhutan guideline.", sec: "invest" },
        { t: "What work has she been doing?", a: "Harvesting cardamom for the past two weeks.", k: "key", why: "Cardamom harvesting is the main risk factor in Bhutanese studies.", sec: "overview" },
        { t: "What treatment has she had?", a: "Amoxicillin for five days. No improvement.", k: "key", why: "Failure of a penicillin is a strong clue: Orientia does not respond to beta-lactams.", sec: "patho" },
        { t: "Could she be pregnant?", a: "No. Her last period ended a week ago.", k: "key", why: "Pregnancy changes the drug: azithromycin instead of doxycycline.", sec: "manage" },
        { t: "Any cough, breathlessness, confusion or reduced urine?", a: "None.", k: "key", why: "These would be signs of severe scrub typhus, which changes treatment.", sec: "presentation" },
        { t: "Any travel to malarious areas?", a: "No.", k: "ok", why: "Malaria is a differential.", sec: "ddx" },
        { t: "Contact with floodwater or rice paddies?", a: "No.", k: "ok", why: "Leptospirosis is a differential.", sec: "ddx" },
        { t: "Has she noticed a rash?", a: "A faint, non-itchy rash on her trunk a few days ago, now gone.", k: "ok", why: "The rash starts on the trunk and fades quickly.", sec: "presentation" },
        { t: "Family history of diabetes?", a: "Her mother has diabetes.", k: "low", why: "Not relevant now." }
      ] },
      { type: "exam", q: "Examine her.", items: [
        { t: "Search the whole skin, including the armpits, groin, under the breasts and the waistband", a: "A <b>6 mm painless black scab with a red rim</b> under the right breast. She had not noticed it.", img: IMG.eschar, min: 3, k: "key", why: "An eschar strongly suggests scrub typhus. It is often in hidden places and unnoticed by the patient.", sec: "presentation" },
        { t: "Lymph nodes", a: "A tender lymph node in the right axilla.", k: "key", why: "A tender node near the eschar reflects lymphatic spread.", sec: "presentation" },
        { t: "Breathing, oxygen saturation and chest", a: "Breathing normally, oxygen saturation normal, chest clear.", k: "key", why: "Pneumonitis or ARDS would make this severe.", sec: "presentation" },
        { t: "Blood pressure and pulse", a: "BP normal; pulse 92.", k: "ok", why: "Low BP would be a severe feature." },
        { t: "Neck stiffness and mental state", a: "Alert; no neck stiffness.", k: "ok", why: "Meningoencephalitis is a severe feature." },
        { t: "Tourniquet test", a: "Negative.", k: "low", why: "This is a dengue test; it does not help here." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Scrub typhus rapid test (IgM/IgG)", tier: 2, tat: 20, a: "<b>Positive.</b>", img: IMG.scrubRdt, k: "key", why: "Available at national, regional and district hospitals. A negative test early in illness does not exclude it.", sec: "invest" },
        { t: "CBC", tier: 1, tat: 30, a: "Platelets 98,000; white cells normal.", k: "key", why: "Thrombocytopenia is common.", sec: "invest" },
        { t: "LFT and creatinine", tier: 2, tat: 60, a: "ALT 140; creatinine normal.", k: "key", why: "Transaminitis is common; AKI would be a severe feature.", sec: "invest" },
        { t: "Malaria rapid test", tier: 1, tat: 15, a: "Negative.", k: "ok", why: "Mimics and co-infection.", sec: "invest" },
        { t: "Dengue NS1", tier: 1, tat: 20, a: "Negative.", k: "ok", why: "Mimics and co-infection.", sec: "invest" },
        { t: "Blood culture", tier: 2, tat: 2880, a: "No growth at 48 hours.", k: "low", why: "Reasonable in an unclear fever, but here the eschar makes the diagnosis and the result takes two days." },
        { t: "IgM ELISA at RCDC", tier: 3, tat: 1440, a: "Positive (OD 1.2).", k: "low", why: "Confirms, but the rapid test has already answered the question. Treat on suspicion; don't wait." },
        { t: "Eschar PCR at RCDC", tier: 3, tat: 2880, a: "Orientia tsutsugamushi detected.", k: "low", why: "Useful for confirmation and surveillance, not for today's decision." },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Normal.", k: "low", why: "Indicated if she is breathless; she is not." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which are reasonable differentials before the test results?", sec: "ddx", options: [
        { t: "Scrub typhus", ok: true, why: "Eschar, fever over 5 days, cardamom work, season." },
        { t: "Dengue", ok: true, why: "Retro-orbital pain and a rising haematocrit favour dengue; an eschar favours scrub typhus." },
        { t: "Leptospirosis", ok: true, why: "Doxycycline treats both." },
        { t: "Enteric fever", ok: true, why: "Step-ladder fever; blood culture." },
        { t: "Murine typhus or spotted fever", ok: true, why: "Same treatment." },
        { t: "Rheumatoid arthritis", ok: false, why: "Does not explain an acute fever with an eschar." },
        { t: "Hypothyroidism", ok: false, why: "Does not explain fever." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is your diagnosis?", sec: "staging", options: [
        { t: "Scrub typhus, mild to moderate (no severe features)", ok: true, why: "Eschar, positive rapid test, no organ dysfunction." },
        { t: "Severe scrub typhus", ok: false, why: "No pneumonitis, AKI, liver failure, meningoencephalitis, low BP or DIC." },
        { t: "Dengue", ok: false, why: "NS1 negative, and an eschar favours scrub typhus." },
        { t: "Partly treated bacterial sepsis: switch to ceftriaxone", ok: false, harm: 15, why: "Cephalosporins do not work against Orientia. Switching would let her worsen into week 2 complications." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why did amoxicillin fail?", sec: "patho", options: [
        { t: "Orientia lives inside cells and lacks the usual cell wall, so penicillins, cephalosporins and aminoglycosides do not work", ok: true, why: "That is why the fever kept going for five days of amoxicillin." },
        { t: "The dose was too low", ok: false, why: "No dose of amoxicillin treats scrub typhus." },
        { t: "The organism has acquired resistance", ok: false, why: "The resistance is intrinsic. Beta-lactams never work." },
        { t: "It is a viral illness", ok: false, why: "Orientia tsutsugamushi is an intracellular bacterium." }
      ] },
      { type: "choose", tag: "Causes", img: IMG.chigger, q: "How did she catch it?", sec: "overview", options: [
        { t: "The bite of a larval trombiculid mite (chigger) living in shady, moist vegetation", ok: true, why: "The eschar marks the bite site. Humans are dead-end hosts." },
        { t: "A day-biting mosquito", ok: false, why: "That is dengue." },
        { t: "From another person in her household", ok: false, why: "There is no person-to-person spread." },
        { t: "A tick bite", ok: false, why: "Ticks spread spotted fever rickettsioses, which respond to the same doxycycline." }
      ] },
      { type: "choose", tag: "Treatment", q: "What is the best treatment?", sec: "manage", heal: 20, options: [
        { t: "Doxycycline 100 mg twice daily for 7–10 days", ok: true, why: "Drug of choice (Bhutan 2025; STG gives 7 days). Continue at least 3 days after the fever settles." },
        { t: "Azithromycin 500 mg once daily for 7 days", ok: 0.5, why: "An effective alternative, and the choice in pregnancy, but doxycycline is first line here." },
        { t: "Ceftriaxone 2 g IV daily", ok: false, harm: 20, why: "Cephalosporins do not work against Orientia." },
        { t: "Continue amoxicillin at a higher dose", ok: false, harm: 20, why: "Penicillins do not work. Untreated, scrub typhus causes pneumonitis, AKI and death." },
        { t: "Gentamicin", ok: false, harm: 20, why: "Aminoglycosides do not work." }
      ] },
      { type: "choose", tag: "Counselling", multi: true, q: "What do you tell her about doxycycline? Select all that apply.", sec: "manage", options: [
        { t: "Take it with water, sitting upright, and not at bedtime", ok: true, why: "This prevents oesophageal ulcers." },
        { t: "The fever should settle within about 48 hours", ok: true, why: "If not, rethink the diagnosis." },
        { t: "Keep taking it for at least 3 days after the fever settles", ok: true, why: "The course is 7–10 days." },
        { t: "Stop as soon as the fever goes", ok: false, why: "Too short." },
        { t: "Her family must be isolated", ok: false, why: "There is no person-to-person spread." }
      ] },
      { type: "choose", tag: "Severe disease", scene: "<p><b>A different course.</b> Imagine she had come in on day 12 instead: breathless, oxygen saturation 90%, bilateral infiltrates on X-ray, creatinine rising.</p>",
        q: "What treatment does she need?", sec: "manage", options: [
        { t: "Admit: IV doxycycline plus IV azithromycin, oxygen, conservative fluids", ok: true, why: "Severe scrub typhus: dual therapy (INTREST trial; Bhutan 2025), with organ support. Leaky lungs need conservative fluids." },
        { t: "Oral doxycycline at home", ok: false, harm: 25, why: "Severe disease needs admission and IV dual therapy." },
        { t: "Ceftriaxone plus gentamicin", ok: false, harm: 25, why: "Neither works against Orientia." },
        { t: "IV dual therapy with 3 litres of saline", ok: false, harm: 15, why: "Right drugs, wrong fluids: liberal fluid worsens ARDS." }
      ] },
      { type: "choose", tag: "Special populations", q: "If she had been pregnant, what would you have given?", sec: "manage", options: [
        { t: "Azithromycin 500 mg once daily for 7 days, and involve obstetrics", ok: true, why: "Scrub typhus in pregnancy is linked to miscarriage and preterm birth." },
        { t: "Doxycycline 100 mg twice daily", ok: false, why: "Doxycycline is avoided in pregnancy." },
        { t: "Chloramphenicol", ok: false, why: "An alternative with a risk of marrow suppression; not the pregnancy choice." },
        { t: "Amoxicillin", ok: false, harm: 15, why: "Does not work." }
      ] }
    ],
    debrief: `<ul><li><b>Search the whole skin.</b> The eschar hides in the armpit, groin, under the breasts, at the waistband and behind the ears.</li>
      <li><b>Fever not responding to a penicillin or cephalosporin</b> in the south from June to November: think scrub typhus.</li>
      <li><b>Treat on suspicion:</b> doxycycline 100 mg twice daily for 7–10 days. Pregnancy: azithromycin 500 mg daily for 7 days.</li>
      <li><b>Severe disease:</b> IV doxycycline plus IV azithromycin, with conservative fluids.</li>
      <li><b>No response in 48 hours?</b> Rethink the diagnosis.</li></ul>`
  });

  /* ===================== 3. Community-acquired pneumonia ===================== */
  add({
    id: "cap-smoker", chapter: "pneumonia-adult", chapterTitle: "Pneumonia — Adults",
    title: "Rusty sputum", teaser: "Fever, rigors and right-sided chest pain in a 62-year-old smoker.", specialty: "Respiratory", hue: 200, level: 1, diff: 2, band: 2,
    badge: "Lung Guardian", diagnosis: "Community-acquired pneumonia, right lower lobe, CURB-65 score 0",
    patient: "Man, 62 years, smoker", setting: "District hospital OPD",
    vitals: { Temp: "38.6 °C" }, start: 70, target: 100,
    intro: "<p>A 62-year-old man who smokes has had <b>three days of fever, shaking chills and a cough</b> with rusty sputum. Since yesterday it hurts on the right side when he breathes in.</p>",
    stages: [
      { type: "history", q: "Take a focused history.", items: [
        { t: "How did the illness start?", a: "Suddenly, three days ago: fever with rigors, then a cough with rusty sputum.", k: "key", why: "Abrupt fever, productive cough and rusty sputum are typical of pneumococcal pneumonia.", sec: "presentation" },
        { t: "Describe the chest pain.", a: "Sharp, right-sided, worse on a deep breath.", k: "key", why: "Pleuritic pain comes from pleural inflammation; think of a parapneumonic effusion.", sec: "presentation" },
        { t: "Weeks of cough, night sweats or weight loss?", a: "No. He was well until three days ago.", k: "key", why: "Weeks of cough with night sweats and weight loss would put tuberculosis first.", sec: "ddx" },
        { t: "Any long-term illnesses?", a: "None known: no diabetes, heart, kidney, liver or lung disease.", k: "key", why: "Comorbidity changes the antibiotic choice.", sec: "manage" },
        { t: "Any allergy to penicillin?", a: "No known allergy.", k: "key", why: "Needed before amoxicillin." },
        { t: "Has he been confused?", a: "No.", k: "key", why: "New confusion scores a CURB-65 point.", sec: "staging" },
        { t: "How much does he smoke?", a: "About 20 cigarettes a day for 40 years.", k: "ok", why: "Smoking impairs ciliary clearance. Over 50, he needs a follow-up X-ray.", sec: "overview" },
        { t: "Any recent hospital stay?", a: "No.", k: "ok", why: "A stay of 48 hours or more would make it hospital-acquired, with different organisms.", sec: "overview" },
        { t: "Any leg swelling or recent long journey?", a: "No.", k: "ok", why: "Pulmonary embolism is a differential for pleuritic pain.", sec: "ddx" },
        { t: "Any vaccination history for children in the house?", a: "Not known.", k: "low", why: "Not relevant to his care today." }
      ] },
      { type: "exam", q: "Examine him.", items: [
        { t: "Respiratory rate", a: "24 breaths per minute.", k: "key", why: "A rate of 30 or more scores a CURB-65 point.", sec: "staging" },
        { t: "Oxygen saturation", a: "95% on room air.", k: "key", why: "The single most important bedside test. Under 92% flags severity.", sec: "invest" },
        { t: "Blood pressure", a: "124/76.", k: "key", why: "Systolic under 90 or diastolic 60 or less scores a point.", sec: "staging" },
        { t: "Chest examination", a: "Crackles and bronchial breathing at the right base.", k: "key", why: "Consolidation: air-filled lung has become solid.", sec: "patho" },
        { t: "Mental state", a: "Alert and fully oriented.", k: "key", why: "Confusion scores a point and is often the only sign in older people.", sec: "presentation" },
        { t: "Pulse", a: "104/min.", k: "ok", why: "Tachycardia reflects the systemic response." },
        { t: "Calves", a: "No swelling or tenderness.", k: "ok", why: "Helps with the pulmonary embolism differential." },
        { t: "Thyroid examination", a: "Normal.", k: "low", why: "Not relevant." }
      ] },
      { type: "tests", q: "Choose your investigations.", items: [
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Consolidation of the right lower lobe; no effusion.", img: IMG.rll, k: "key", why: "Confirms the diagnosis and its extent.", sec: "invest" },
        { t: "Urea and creatinine", tier: 2, tat: 60, a: "Urea 5.0 mmol/L; creatinine normal.", k: "key", why: "Urea over 7 mmol/L scores a CURB-65 point.", sec: "staging" },
        { t: "Full blood count", tier: 1, tat: 30, a: "White cells raised, mostly neutrophils.", k: "ok", why: "Supports a bacterial cause; leukopenia would be a severity marker.", sec: "invest" },
        { t: "CRP", tier: 2, tat: 60, a: "Raised.", k: "ok", why: "Supports bacterial infection and helps monitor response.", sec: "invest" },
        { t: "Sputum Gram stain", tier: 2, tat: 60, a: "Gram-positive, lancet-shaped diplococci.", img: IMG.gram, k: "ok", why: "A good-quality sample can guide narrow therapy.", sec: "invest" },
        { t: "Blood cultures", tier: 2, tat: 2880, a: "No growth.", k: "low", why: "Recommended in severe or hospitalised pneumonia, not for a CURB-65 0 outpatient.", sec: "invest" },
        { t: "Xpert MTB/RIF on sputum", tier: 2, tat: 120, a: "Not detected.", k: "low", why: "Right test for weeks of cough with weight loss; this illness is three days old.", sec: "ddx" },
        { t: "Arterial blood gas", tier: 3, tat: 30, a: "PaO₂ mildly low; no CO₂ retention.", k: "low", why: "Indicated if SpO₂ is under 92% or pneumonia is severe.", sec: "invest" },
        { t: "CT chest", tier: 3, tat: 240, a: "Right lower lobe consolidation.", k: "low", why: "For non-resolution, abscess, empyema or suspected cancer.", sec: "invest" }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which differentials should you keep in mind? Select all that apply.", sec: "ddx", options: [
        { t: "Community-acquired pneumonia", ok: true, why: "The leading diagnosis." },
        { t: "Tuberculosis", ok: true, why: "Always in South Asia; acute onset and a quick response to antibiotics argue against it." },
        { t: "Pulmonary embolism with infarction", ok: true, why: "Pleuritic pain and breathlessness." },
        { t: "Lung cancer with post-obstructive pneumonia", ok: true, why: "A smoker; a 6-week X-ray checks for it." },
        { t: "Heart failure", ok: true, why: "Crackles and breathlessness, but no purulent sputum or high fever." },
        { t: "Dengue", ok: false, why: "Nothing here suggests dengue." },
        { t: "Acute asthma", ok: false, why: "No wheeze; focal consolidation." }
      ] },
      { type: "choose", tag: "Classification", q: "How do you classify this pneumonia?", sec: "overview", options: [
        { t: "Community-acquired pneumonia, lobar pattern, most likely pneumococcal", ok: true, why: "Acquired in the community, abrupt onset, lobar consolidation." },
        { t: "Hospital-acquired pneumonia", ok: false, why: "That needs onset 48 hours or more after admission." },
        { t: "Aspiration pneumonia", ok: false, why: "No history of aspiration." },
        { t: "Atypical pneumonia", ok: false, why: "Atypical pneumonia is gradual, with a dry cough and headache." }
      ] },
      { type: "choose", tag: "Severity score", q: "What is his CURB-65 score?", sec: "staging", options: [
        { t: "0", ok: true, why: "No confusion, urea 5.0 (not over 7), RR 24 (not 30), BP 124/76, age 62 (under 65)." },
        { t: "1", ok: false, why: "Recount: none of the five criteria is met." },
        { t: "2", ok: false, why: "Recount: none of the five criteria is met." },
        { t: "3", ok: false, why: "Recount: none of the five criteria is met." }
      ] },
      { type: "choose", tag: "Pathophysiology", q: "Why do patients with pneumonia become hypoxaemic?", sec: "patho", options: [
        { t: "Filled alveoli are perfused but not ventilated, creating a right-to-left shunt", ok: true, why: "That is why oxygen corrects it and why SpO₂ is the key bedside test." },
        { t: "The bacteria consume oxygen in the blood", ok: false, why: "No." },
        { t: "Bronchospasm closes the airways", ok: false, why: "Consolidation, not bronchospasm, is the problem." },
        { t: "Fever increases oxygen demand", ok: false, why: "It adds a little, but the shunt is the main cause." }
      ] },
      { type: "choose", tag: "Treatment", multi: true, q: "Where and how will you treat him? Select all appropriate first choices.", sec: "manage", heal: 15, options: [
        { t: "Treat at home with safety-net advice", ok: true, why: "CURB-65 0–1: home treatment (mortality under 3%)." },
        { t: "Amoxicillin 1 g three times daily", ok: true, why: "ATS/IDSA 2019 for a healthy outpatient. The Bhutan STG gives 500 mg three times daily for 7 days." },
        { t: "Paracetamol for fever and pleuritic pain", ok: true, why: "Supportive care." },
        { t: "Admit for IV ceftriaxone plus a macrolide", ok: false, why: "That is the regimen for severe pneumonia; it is over-treatment here." },
        { t: "Levofloxacin", ok: false, why: "Reserved for outpatients with comorbidity." },
        { t: "No antibiotic: probably viral", ok: false, harm: 15, why: "Lobar consolidation with rusty sputum and neutrophilia is bacterial until proved otherwise." },
        { t: "Prednisolone to settle the inflammation", ok: false, harm: 5, why: "Routine corticosteroids are not recommended." }
      ] },
      { type: "choose", tag: "Treatment", q: "How long should the antibiotic course be?", sec: "manage", options: [
        { t: "At least 5 days; stop when afebrile for 48–72 hours and clinically stable", ok: true, why: "The ATS/IDSA recommendation. The Bhutan STG gives 7 days." },
        { t: "2 days", ok: false, why: "Too short." },
        { t: "21 days", ok: false, why: "Reserved for Legionella, S. aureus bacteraemia, empyema or abscess." },
        { t: "Until the X-ray is normal", ok: false, why: "X-ray clearing lags weeks behind clinical recovery." }
      ] },
      { type: "choose", tag: "Severity score", scene: "<p><b>A different patient.</b> A 70-year-old with the same illness is confused, has a respiratory rate of 32, BP 85/50 and urea 9 mmol/L.</p>",
        q: "What is the score, and what does the patient need?", sec: "staging", options: [
        { t: "CURB-65 of 5: severe pneumonia. Hospital with ICU assessment; ceftriaxone plus a macrolide, oxygen, sepsis care", ok: true, why: "All five criteria are present." },
        { t: "CURB-65 of 3: oral amoxicillin at home", ok: false, harm: 35, why: "Every criterion is met, and septic shock needs hospital care." },
        { t: "CURB-65 of 4: short admission and oral antibiotics", ok: false, harm: 10, why: "Recount: age, confusion, urea, rate and BP all score." },
        { t: "CURB-65 of 5: IV fluids only until cultures return", ok: false, harm: 30, why: "Antibiotics must not wait in severe pneumonia." }
      ] },
      { type: "choose", tag: "Complications", scene: "<p><b>Day 5.</b> He is still febrile, with new dullness at the right base. The X-ray shows an effusion.</p>",
        q: "What do you do?", sec: "complications", options: [
        { t: "Parapneumonic effusion: diagnostic tap for pH; drain if it is an empyema", ok: true, why: "Persistent fever with an effusion needs a tap." },
        { t: "Change the antibiotic and wait", ok: false, why: "A collection must be tapped; antibiotics alone do not clear an empyema." },
        { t: "Add steroids", ok: false, why: "No role." },
        { t: "Discharge: effusions resolve on their own", ok: false, harm: 15, why: "An empyema left undrained causes ongoing sepsis." }
      ] },
      { type: "choose", tag: "Follow-up", q: "What follow-up does he need?", sec: "glance", options: [
        { t: "A repeat chest X-ray at 6 weeks, and help to stop smoking", ok: true, why: "In a smoker over 50, confirm radiographic clearing to exclude an underlying cancer." },
        { t: "None if he feels well", ok: false, why: "Persistent consolidation can hide a cancer." },
        { t: "CT scan every month for a year", ok: false, why: "Not needed." },
        { t: "Long-term antibiotics", ok: false, why: "No." }
      ] }
    ],
    debrief: `<ul><li><b>Check SpO₂ first</b>: the single most important bedside test.</li>
      <li><b>CURB-65:</b> confusion, urea over 7, rate 30 or more, BP under 90 systolic or 60 or less diastolic, age 65 or more. 0–1 home, 2 consider hospital, 3 or more severe.</li>
      <li><b>Healthy outpatient:</b> amoxicillin 1 g three times daily or doxycycline 100 mg twice daily (Bhutan STG: amoxicillin 500 mg three times daily or co-trimoxazole 960 mg twice daily for 7 days).</li>
      <li><b>Severe:</b> ceftriaxone plus a macrolide. At least 5 days in total.</li>
      <li><b>Smoker over 50:</b> repeat the X-ray at 6 weeks.</li></ul>`
  });

  /* ===================== 4. Inferior STEMI at a district hospital ===================== */
  add({
    id: "stemi-inferior", chapter: "acs-adult", chapterTitle: "Acute Coronary Syndromes — Adults",
    title: "Crushing chest pain", teaser: "90 minutes of chest pain and sweating, five hours from the cath lab.", specialty: "Cardiology", hue: 350, level: 3, diff: 4, band: 5,
    badge: "Heart Saver", diagnosis: "Inferior ST-elevation myocardial infarction (STEMI)",
    patient: "Man, 52 years, smoker with diabetes", setting: "District hospital emergency room",
    vitals: { Pulse: "88", BP: "132/80", SpO2: "97%" }, start: 60, target: 25,
    decay: { grace: 20, every: 10, drop: 7, why: "Time is muscle: heart muscle kept dying while the artery stayed shut." },
    intro: "<p>A 52-year-old man who smokes and has diabetes arrives with <b>90 minutes of crushing central chest pain and sweating</b>. The nearest primary PCI centre, the JDWNRH Heart Centre in Thimphu, is about five hours away by road.</p>",
    stages: [
      { type: "history", q: "Take a fast, focused history. Every minute counts.", hint: "Each question takes about 1 minute. The clock is running.", items: [
        { t: "Describe the pain and how long it has lasted.", a: "Crushing, like a weight on the chest, for 90 minutes. It came on at rest.", k: "key", min: 1, why: "More than 20 minutes of pressure-like pain at rest suggests MI or unstable angina.", sec: "presentation" },
        { t: "Any sweating, nausea or breathlessness?", a: "Drenched in sweat and nauseated.", k: "key", min: 1, why: "Sweating with chest pain should be treated as MI until proven otherwise.", sec: "presentation" },
        { t: "Is the pain tearing, and does it go through to the back?", a: "No. It is pressing, not tearing, and not in the back.", k: "key", min: 1, why: "Tearing pain to the back suggests aortic dissection. Never thrombolyse until it is reasonably excluded.", sec: "ddx" },
        { t: "Any bleeding, stroke, recent surgery or head injury?", a: "None.", k: "key", min: 1, why: "Checks for fibrinolysis contraindications before tenecteplase.", sec: "manage" },
        { t: "Has he taken sildenafil in the past days?", a: "No.", k: "ok", min: 1, why: "Nitrates are contraindicated after recent sildenafil.", sec: "manage" },
        { t: "Is it worse lying flat and better sitting forward?", a: "No.", k: "ok", min: 1, why: "That would suggest pericarditis.", sec: "ddx" },
        { t: "What are his risk factors?", a: "Smokes; diabetes for 8 years.", k: "ok", min: 1, why: "Smoking and diabetes are major risk factors. South Asians develop heart disease a decade younger.", sec: "overview" },
        { t: "Any recent viral illness?", a: "No.", k: "low", min: 1, why: "Relevant to myocarditis, but it does not change the next 10 minutes." },
        { t: "Full family and social history", a: "Married with two children; father died at 70 of a stroke.", k: "low", min: 4, why: "Not now. History-taking must not delay the ECG and reperfusion." }
      ] },
      { type: "exam", q: "Examine him quickly.", hint: "Each step takes about 1 minute.", items: [
        { t: "Blood pressure in both arms", a: "132/80 right, 130/78 left: equal.", k: "key", min: 1, why: "A difference between the arms suggests aortic dissection.", sec: "presentation" },
        { t: "Chest: crackles?", a: "Clear lungs. No S3. Killip class I.", k: "key", min: 1, why: "Signs of heart failure set the Killip class, which strongly predicts death.", sec: "presentation" },
        { t: "Heart sounds: new murmur?", a: "No murmur.", k: "ok", min: 1, why: "A new murmur suggests a mechanical complication." },
        { t: "Jugular venous pressure", a: "Not raised.", k: "ok", min: 1, why: "Hypotension with a raised JVP and clear lungs suggests right ventricular infarction." },
        { t: "Full neurological examination", a: "Normal.", k: "low", min: 5, why: "Useful before lysis only if there is a neurological complaint. Five minutes lost." },
        { t: "Abdominal examination", a: "Soft, non-tender.", k: "low", min: 1, why: "Low yield here." }
      ] },
      { type: "tests", q: "Choose your investigations.", hint: "Times show how long each takes. In STEMI you never wait for troponin.", items: [
        { t: "12-lead ECG", tier: 1, tat: 5, a: "<b>ST elevation in II, III and aVF</b>, with ST depression in I and aVL.", img: IMG.stemi, k: "key", why: "Required within 10 minutes of arrival. Inferior ST elevation with reciprocal changes is an inferior STEMI.", sec: "invest" },
        { t: "Right-sided lead V4R", tier: 1, tat: 3, a: "No ST elevation in V4R.", k: "key", why: "With inferior STEMI, record V4R before nitrates. ST elevation there means right ventricular infarction: give fluids and avoid nitrates.", sec: "invest" },
        { t: "Bloods: troponin, FBC, creatinine, electrolytes, glucose (sent, not awaited)", tier: 2, tat: 5, a: "Sent. You do not wait for the results.", k: "ok", why: "Bloods belong in the first 10 minutes, but reperfusion never waits for troponin.", sec: "invest" },
        { t: "Portable chest X-ray", tier: 2, tat: 15, a: "Normal mediastinum; no pulmonary oedema.", k: "ok", why: "Looks for a wide mediastinum and pulmonary oedema.", sec: "invest" },
        { t: "Wait for the troponin result before deciding", tier: 2, tat: 60, a: "Troponin raised, an hour later.", k: "harm", harm: 15, why: "Never delay reperfusion in STEMI to wait for troponin. An hour of muscle has died.", sec: "invest" },
        { t: "Echocardiography", tier: 2, tat: 30, a: "Inferior wall hypokinesia.", k: "low", why: "Essential in shock or a new murmur; here it delays reperfusion.", sec: "invest" },
        { t: "CT aortogram", tier: 3, tat: 300, a: "No dissection.", k: "low", why: "No features of dissection, and transfer for CT would destroy the reperfusion window." },
        { t: "Exercise stress test", tier: 2, tat: 30, a: "Stopped at once: chest pain worsened.", k: "harm", harm: 20, why: "Stress testing during an evolving MI is dangerous." }
      ] },
      { type: "choose", tag: "Differential diagnosis", multi: true, q: "Which chest pains must you not miss here? Select all that apply.", sec: "ddx", options: [
        { t: "Acute coronary syndrome", ok: true, why: "The working diagnosis." },
        { t: "Aortic dissection", ok: true, why: "Can show inferior STEMI if it involves the right coronary artery. Exclude before thrombolysis." },
        { t: "Pulmonary embolism", ok: true, why: "Pleuritic pain, breathlessness, hypoxia." },
        { t: "Acute pericarditis", ok: true, why: "Widespread concave ST elevation without reciprocal changes." },
        { t: "Tension pneumothorax", ok: true, why: "Absent breath sounds, tracheal shift." },
        { t: "Migraine", ok: false, why: "Not a cause of chest pain." },
        { t: "Gout", ok: false, why: "Not a cause of chest pain." }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "invest", heal: 5, options: [
        { t: "Inferior STEMI", ok: true, why: "ST elevation in II, III and aVF with reciprocal depression in I and aVL." },
        { t: "NSTEMI", ok: false, harm: 15, why: "There is persistent ST elevation. Calling it NSTEMI withholds reperfusion." },
        { t: "Acute pericarditis", ok: false, harm: 15, why: "Pericarditis gives widespread ST elevation with PR depression and no reciprocal changes." },
        { t: "Anterior STEMI", ok: false, why: "Anterior means V1–V4." }
      ] },
      { type: "choose", tag: "Anatomy", q: "Which artery is most likely blocked?", sec: "invest", options: [
        { t: "Right coronary artery (sometimes the circumflex)", ok: true, why: "II, III and aVF are the inferior leads." },
        { t: "Left anterior descending artery", ok: false, why: "That gives anterior changes in V1–V4." },
        { t: "Left main stem", ok: false, why: "Left main ischaemia shows widespread ST depression with ST elevation in aVR." },
        { t: "Pulmonary artery", ok: false, why: "Not a coronary artery." }
      ] },
      { type: "choose", tag: "Classification", q: "What separates STEMI, NSTEMI and unstable angina?", sec: "overview", options: [
        { t: "STEMI has persistent ST elevation; NSTEMI has a troponin rise without it; unstable angina has neither ST elevation nor a troponin rise", ok: true, why: "One disease, three labels describing how complete the blockage is and whether muscle has died." },
        { t: "The severity of the pain", ok: false, why: "Pain does not classify ACS." },
        { t: "Age of the patient", ok: false, why: "No." },
        { t: "Whether the chest X-ray is abnormal", ok: false, why: "No." }
      ] },
      { type: "choose", tag: "Immediate care", multi: true, q: "What do you give now? Select all that apply.", sec: "manage", heal: 10, options: [
        { t: "Aspirin 300 mg chewed", ok: true, why: "Unless truly allergic." },
        { t: "Atorvastatin 80 mg (eight 10 mg tablets on NEML)", ok: true, why: "As early as possible." },
        { t: "Sublingual nitrate for pain (SBP over 90 and V4R negative)", ok: true, why: "Avoid in right ventricular infarction or after recent sildenafil." },
        { t: "Cardiac monitor with a defibrillator nearby, and IV access", ok: true, why: "VF is the main cause of early death." },
        { t: "Oxygen by mask for everyone", ok: false, why: "Oxygen only if SpO₂ is below 90%. His is 97%." },
        { t: "Morphine before trying a nitrate", ok: false, why: "Morphine (with metoclopramide) only if pain persists despite nitrates. It slows P2Y12 absorption." }
      ] },
      { type: "choose", tag: "Reperfusion", q: "Primary PCI cannot be done within 120 minutes. How will you open the artery?", sec: "manage", heal: 20, options: [
        { t: "Tenecteplase within 10 minutes of diagnosis, with aspirin, clopidogrel 300 mg and enoxaparin, then transfer to the PCI centre", ok: true, why: "Symptoms under 12 hours and no PCI within 120 minutes: fibrinolysis, then transfer every patient." },
        { t: "Drive five hours for primary PCI without lysis", ok: false, harm: 25, why: "Primary PCI is preferred only when it can be done within 120 minutes of diagnosis." },
        { t: "Heparin only; no reperfusion", ok: false, harm: 30, why: "A blocked artery with transmural injury needs reperfusion now." },
        { t: "Streptokinase", ok: false, why: "NEML 2025 replaced streptokinase with tenecteplase, down to district hospital level." }
      ] },
      { type: "choose", tag: "Drug dose", q: "He is 52 and weighs 70 kg. Which enoxaparin regimen goes with tenecteplase?", sec: "manage", options: [
        { t: "30 mg IV bolus, then 70 mg SC every 12 hours (1 mg/kg)", ok: true, why: "Under 75: 30 mg IV, then 1 mg/kg SC 12-hourly." },
        { t: "0.75 mg/kg SC 12-hourly with no bolus", ok: false, why: "That is the regimen for age 75 or more." },
        { t: "40 mg SC once daily", ok: false, harm: 10, why: "That is a prophylaxis dose; it under-treats ACS." },
        { t: "1 mg/kg SC once daily", ok: false, why: "Once-daily dosing is for creatinine clearance under 30 in NSTE-ACS." }
      ] },
      { type: "choose", tag: "After lysis", scene: "<p><b>90 minutes after tenecteplase</b> the pain continues and the ST elevation has fallen by less than half.</p>",
        q: "What next?", sec: "manage", options: [
        { t: "Failed lysis: rescue PCI immediately. Transfer now", ok: true, why: "Under 50% ST resolution at 60–90 minutes means rescue PCI." },
        { t: "Wait 24 hours and repeat the ECG", ok: false, harm: 25, why: "The artery is still shut." },
        { t: "Repeat the tenecteplase", ok: false, harm: 15, why: "Failed lysis is treated with rescue PCI." },
        { t: "Stop all antithrombotics", ok: false, harm: 20, why: "This invites re-occlusion." }
      ] },
      { type: "choose", tag: "Complications", scene: "<p><b>Day 1.</b> His pulse is 38. He is dizzy, BP 86/50, and the ECG shows complete heart block.</p>",
        q: "What do you do?", sec: "complications", options: [
        { t: "Atropine, and temporary pacing", ok: true, why: "Bradycardia and AV block are common early, especially after inferior MI." },
        { t: "Metoprolol to protect the heart", ok: false, harm: 25, why: "A beta-blocker in heart block and hypotension can be fatal." },
        { t: "Sublingual nitrate", ok: false, harm: 20, why: "Nitrates drop the BP further." },
        { t: "Observe: it always settles", ok: false, harm: 15, why: "Symptomatic block with hypotension needs treatment now." }
      ] },
      { type: "choose", tag: "Complications", scene: "<p><b>Day 4.</b> Sudden severe breathlessness and shock, with a <b>new loud murmur</b>.</p>",
        q: "What is the most likely cause?", sec: "complications", options: [
        { t: "A mechanical complication (papillary muscle rupture or ventricular septal rupture): urgent echo and emergency surgery", ok: true, why: "A new murmur with sudden pulmonary oedema or shock on day 2–7 is a surgical emergency." },
        { t: "Dressler's pericarditis", ok: false, why: "Pericarditis gives positional pain and a rub, not shock with a new murmur." },
        { t: "Anxiety", ok: false, why: "No." },
        { t: "Pneumonia", ok: false, why: "Does not explain a new murmur and shock." }
      ] },
      { type: "choose", tag: "Secondary prevention", multi: true, q: "Which belong in his long-term treatment? Select all that apply.", sec: "manage", options: [
        { t: "Aspirin 75–100 mg daily for life", ok: true, why: "Everyone." },
        { t: "A P2Y12 inhibitor for 12 months", ok: true, why: "Dual antiplatelet therapy for 12 months by default." },
        { t: "Atorvastatin 80 mg", ok: true, why: "High-intensity statin for everyone." },
        { t: "Stop smoking and cardiac rehabilitation", ok: true, why: "Reduces death and readmission." },
        { t: "Stop aspirin after one month", ok: false, why: "Aspirin is lifelong." },
        { t: "NSAIDs such as diclofenac for chest-wall pain", ok: false, why: "Other NSAIDs are avoided early after MI. Even for post-MI pericarditis the chapter uses aspirin, not other NSAIDs." }
      ] }
    ],
    debrief: `<ul><li><b>ECG within 10 minutes.</b> Never wait for troponin in STEMI.</li>
      <li><b>Inferior STEMI: record V4R</b> before a nitrate. ST elevation there means RV infarction: fluids, no nitrates.</li>
      <li><b>Exclude dissection</b> (tearing pain to the back, unequal arm BPs) before thrombolysis.</li>
      <li><b>No PCI within 120 minutes?</b> Tenecteplase within 10 minutes of diagnosis, with aspirin, clopidogrel 300 mg and enoxaparin, then transfer.</li>
      <li><b>Failed lysis</b> (pain continuing, ST resolution under 50% at 60–90 minutes): rescue PCI.</li></ul>`
  });
})();
