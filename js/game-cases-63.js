/* Clinical Quest cases, set 63 (17 Dec 2026, session f75a768b): District MO cases (band 3) —
   paediatric Crohn's with growth failure, haemophilia head injury, viral myocarditis, IIH, BPPV vs central vertigo.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Paediatric Crohn's ===================== */
  add({
    id: "crohns-short-teen", chapter: "ibd-child", chapterTitle: "Inflammatory Bowel Disease (Crohn's and UC) — Children and Adolescents",
    title: "Falling off the height chart", teaser: "A 13-year-old boy has had belly pain and loose stools on and off for a year. His height has slipped two centiles and puberty hasn't started. Growth may be the loudest symptom he has.", specialty: "Paediatrics", hue: 30, level: 3, diff: 3, band: 3,
    badge: "Growth Is a Symptom", diagnosis: "Paediatric Crohn's disease with growth failure",
    patient: "Boy, 13, 32 kg", setting: "District hospital paediatric OPD, Gelephu",
    vitals: { Temp: "37.4 °C", HR: "96", BP: "104/66", "Height centile": "50th → 9th" }, start: 50, target: 145,
    objectives: [
      { t: "Suspect IBD from growth and gut symptoms", stages: [3] },
      { t: "Induce remission with exclusive enteral nutrition", stages: [4] },
      { t: "Recognise acute severe colitis", stages: [6] }
    ],
    pitfalls: [
      { id: "worms", t: "Calling it worms only." },
      { id: "dose-error", t: "Steroid dose errors." },
      { id: "no-tb", t: "Immunosuppressing without TB screening." }
    ],
    intro: "<p>A 13-year-old (32 kg) has had <b>abdominal pain and loose stools on and off for a year</b>. His <b>height has dropped from the 50th to the 9th centile</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Stools", a: "<b>Loose 3–4 times a day, sometimes at night; occasional blood.</b>", k: "key", why: "Nocturnal diarrhoea is organic.", sec: "glance" },
        { t: "Puberty", a: "<b>No signs yet.</b>", k: "key", why: "Delayed puberty.", sec: "glance" },
        { t: "TB contact", a: "Grandfather treated for TB last year.", k: "key", why: "Screen before immunosuppression.", sec: "scenarios" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Perianal", a: "<b>Skin tags and a healed fissure.</b>", k: "key", why: "Perianal disease suggests Crohn's.", sec: "glance" },
        { t: "Mouth", a: "Two aphthous ulcers.", k: "ok", why: "Extra-intestinal sign.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FBC, CRP, albumin, ferritin", tier: 2, tat: 120, a: "<b>Hb 9.8, CRP 34, albumin 29, low ferritin.</b>", k: "key", why: "Inflammation and malnutrition.", sec: "glance" },
        { t: "Stool microscopy and culture", tier: 2, tat: 2880, a: "No parasites or pathogens.", k: "key", why: "Exclude infection.", sec: "glance" },
        { t: "Faecal calprotectin (referral)", tier: 3, tat: 4320, a: "Markedly raised.", k: "ok", why: "Gut inflammation.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Year of diarrhoea, falling height, delayed puberty, perianal tags, anaemia.", sec: "glance",
        teach: "A child with chronic diarrhoea, pain, weight loss, falling height centiles, delayed puberty, anaemia, mouth ulcers, perianal tags or fistula needs IBD work-up; endoscopy with biopsies confirms.",
        options: [
          { t: "Probable Crohn's disease — refer for endoscopy and biopsies", ok: true, why: "Growth failure plus perianal disease.", ref: "ECCO–ESPGHAN 2020" },
          { t: "Worms — albendazole and reassure", ok: false, harm: 25, pit: "worms", why: "Stool is clear; growth failure needs work-up." },
          { t: "Constitutional short stature", ok: false, harm: 20, why: "Height is falling across centiles." },
          { t: "Irritable bowel", ok: false, harm: 20, why: "Night stools, anaemia and CRP are organic." }
        ] },
      { type: "choose", tag: "Induce", q: "Crohn's confirmed. Induction?", sec: "manage", heal: 15,
        teach: "Exclusive enteral nutrition (formula only) for 6–8 weeks — as effective as steroids, better for healing and growth. Prednisolone 1 mg/kg (max 40 mg) if EEN fails or is refused: 32 kg → 32 mg. Screen for TB before immunosuppression.",
        options: [
          { t: "Exclusive enteral nutrition 6–8 weeks; TB screening; dietitian; growth monitoring", ok: true, why: "Heals and restores growth.", ref: "ECCO–ESPGHAN 2020" },
          { t: "Prednisolone 320 mg daily", ok: false, harm: 35, pit: "dose-error", why: "Tenfold — 1 mg/kg is 32 mg (max 40)." },
          { t: "Formula plus usual meals", ok: false, harm: 15, why: "EEN works only if exclusive." },
          { t: "Start azathioprine without TB screen", ok: false, harm: 25, pit: "no-tb", why: "Household TB contact — screen first." }
        ] },
      { type: "choose", tag: "Why?", q: "Why has he stopped growing?", sec: "patho",
        teach: "Inflammation (IL-6, TNF) causes growth-hormone resistance and low IGF-1; less food in (pain, fear of eating); more lost (malabsorption, protein-losing gut). Controlling inflammation before puberty ends is the only way to recover height.",
        options: [
          { t: "Inflammation blocks growth hormone, while intake falls and losses rise", ok: true, why: "Explains why EEN restores growth.", ref: "Chapter" },
          { t: "Genetic short stature", ok: false, why: "Height was normal before." },
          { t: "Steroid side effects", ok: false, why: "He has had no steroids yet." },
          { t: "Thyroid disease", ok: false, why: "Inflammation drives it, not the thyroid." }
        ] },
      { type: "choose", tag: "Another child", scene: "<p><b>A 12-year-old girl with UC</b>: 10 bloody stools a day, night stools, severe pain, PUCAI 70.</p>", q: "Now?", sec: "manage",
        teach: "Acute severe colitis — PUCAI 65 or more: admit, methylprednisolone 1–1.5 mg/kg/day IV (max 60 mg), enoxaparin in adolescents with risk factors, PUCAI daily; day 3 over 45 → plan rescue; day 5 over 65 → rescue.",
        options: [
          { t: "Admit; IV methylprednisolone 1–1.5 mg/kg/day (max 60 mg); stool infection screen; daily PUCAI; specialist", ok: true, why: "Acute severe colitis needs IV steroid and monitoring.", ref: "ESPGHAN–ECCO 2018" },
          { t: "Oral mesalazine at home", ok: false, harm: 30, why: "PUCAI ≥ 65 needs admission." },
          { t: "Loperamide", ok: false, harm: 30, why: "Loperamide risks toxic megacolon." },
          { t: "Methylprednisolone 600 mg", ok: false, harm: 30, pit: "dose-error", why: "A tenfold error — the maximum is 60 mg/day." }
        ] }
    ],
    debrief: `<ul><li><b>Falling height,</b> delayed puberty, perianal tags, anaemia → think Crohn's.</li>
      <li><b>EEN 6–8 weeks</b> = steroids for remission, better for growth.</li>
      <li><b>Prednisolone 1 mg/kg (max 40 mg)</b> if EEN fails; screen TB first.</li>
      <li><b>PUCAI ≥ 65:</b> admit, IV methylprednisolone (max 60 mg), daily PUCAI.</li></ul>`
  });

  /* ===================== 2. Haemophilia head injury ===================== */
  add({
    id: "haemophilia-bench-fall", chapter: "haemophilia-vwd", chapterTitle: "Haemophilia and von Willebrand Disease",
    title: "Factor before the scan", teaser: "A 7-year-old with severe haemophilia A fell off a bench and hit his head. Hours later he has headache and vomiting. The CT can wait 20 minutes; the factor can't.", specialty: "Haematology", hue: 350, level: 3, diff: 3, band: 3,
    badge: "Factor First", diagnosis: "Suspected intracranial bleed in severe haemophilia A",
    patient: "Boy, 7, 22 kg, severe haemophilia A", setting: "District hospital emergency, Punakha",
    vitals: { HR: "88", BP: "112/70", GCS: "14", Temp: "36.9 °C" }, start: 30, target: 145,
    objectives: [
      { t: "Treat serious bleeds before tests", stages: [3] },
      { t: "Calculate the factor VIII dose", stages: [4] },
      { t: "Manage without concentrate and avoid NSAIDs", stages: [6] }
    ],
    pitfalls: [
      { id: "ct-first", t: "CT before factor." },
      { id: "dose-error", t: "Factor dose errors." },
      { id: "nsaid", t: "NSAIDs for pain." }
    ],
    intro: "<p>A 7-year-old (22 kg) with <b>severe haemophilia A</b> fell off a bench and hit his head. Now <b>headache and vomiting</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Severity", a: "<b>Severe (factor VIII < 1%); on-demand treatment.</b>", k: "key", why: "Severe disease bleeds after trivial knocks.", sec: "patho" },
        { t: "Inhibitors", a: "None known.", k: "ok", why: "Inhibitors need bypassing agents.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Neuro", a: "<b>GCS 14, drowsy; pupils equal.</b>", k: "key", why: "Possible intracranial bleed.", sec: "presentation" },
        { t: "Scalp", a: "Boggy swelling.", k: "ok", why: "Site of impact.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT head", tier: 3, tat: 120, a: "<b>After factor: small subdural haematoma.</b>", k: "key", why: "Confirms — factor first.", sec: "glance" },
        { t: "Inhibitor screen", tier: 3, tat: 2880, a: "Sent.", k: "ok", why: "If poor response.", sec: "manage" }
      ] },
      { type: "choose", tag: "First", q: "Head injury, headache, vomiting in severe haemophilia.", sec: "glance",
        teach: "Suspected serious bleed (head injury, headache, neck/tongue, abdomen, big joint) in known haemophilia → give factor before tests or CT.",
        options: [
          { t: "Give factor VIII immediately, then CT", ok: true, why: "Factor first saves the brain.", ref: "WFH 2020" },
          { t: "CT first, factor if bleed seen", ok: false, harm: 30, pit: "ct-first", why: "Give factor before imaging." },
          { t: "Observe overnight", ok: false, harm: 35, why: "ICH after minor knocks kills." },
          { t: "Fresh frozen plasma first when concentrate is available", ok: false, harm: 15, why: "Concentrate is preferred when available." }
        ] },
      { type: "choose", tag: "Dose", q: "Target ~100%. 22 kg. Factor VIII dose?", sec: "manage", heal: 15,
        teach: "Factor VIII: 1 unit/kg raises ~2%; 50 units/kg → ~100%. 22 kg → 1,100 units, then every 8–12 h, keep trough ~100% for 7 days. Factor IX: 1 unit/kg raises ~1%.",
        options: [
          { t: "Factor VIII 1,100 units (50 units/kg), then 8–12-hourly; admit", ok: true, why: "Raises the level to about 100%.", ref: "WFH 2020" },
          { t: "Factor VIII 110 units", ok: false, harm: 30, pit: "dose-error", why: "Tenfold too low — only ~10%." },
          { t: "Factor VIII 2,200 units (factor IX maths)", ok: false, harm: 15, pit: "dose-error", why: "That's IX maths; VIII raises 2% per unit/kg." },
          { t: "Desmopressin only", ok: false, harm: 25, why: "Not for severe haemophilia A." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does he bleed after a small knock?", sec: "patho",
        teach: "Low factor VIII → poor thrombin burst → unstable clot → deep tissue, joint and brain bleeding, often delayed hours.",
        options: [
          { t: "Low factor VIII means no thrombin burst and an unstable clot", ok: true, why: "Explains delayed deep bleeds.", ref: "Chapter" },
          { t: "Low platelets", ok: false, why: "Platelets are normal in haemophilia." },
          { t: "Fragile vessels", ok: false, why: "Clotting factor deficiency." },
          { t: "Vitamin K deficiency", ok: false, why: "PT is normal; factor VIII is low." }
        ] },
      { type: "choose", tag: "Other bleeds", q: "Which is right?", sec: "manage",
        teach: "No concentrate in a district hospital with severe bleed: cryoprecipitate (haemophilia A, VWD) or FFP (haemophilia B); refer. Joint bleed: factor early, RICE, physiotherapy. Pain: paracetamol; avoid NSAIDs and aspirin. Tranexamic acid for mouth bleeding.",
        options: [
          { t: "If no concentrate: cryoprecipitate for A, FFP for B, and refer; paracetamol for pain, no NSAIDs", ok: true, why: "Correct fallback and analgesia.", ref: "WFH 2020" },
          { t: "Ibuprofen for joint pain", ok: false, harm: 25, pit: "nsaid", why: "Avoid NSAIDs and aspirin." },
          { t: "IM injections for pain", ok: false, harm: 20, why: "IM injections cause haematomas." },
          { t: "Aspirin for headache", ok: false, harm: 30, pit: "nsaid", why: "Aspirin worsens bleeding." }
        ] }
    ],
    debrief: `<ul><li><b>Serious bleed in haemophilia → factor before CT.</b></li>
      <li><b>Factor VIII:</b> 1 unit/kg raises ~2% (50 units/kg → 100%); factor IX 1 unit/kg raises ~1%.</li>
      <li><b>No concentrate:</b> cryoprecipitate (A, VWD), FFP (B); refer.</li>
      <li><b>No NSAIDs, aspirin or IM injections.</b></li></ul>`
  });

  /* ===================== 3. Viral myocarditis ===================== */
  add({
    id: "myocarditis-after-flu", chapter: "myocarditis", chapterTitle: "Myocarditis",
    title: "Chest pain a week after flu", teaser: "A 22-year-old footballer has chest pain a week after flu. His ECG shows ST elevation and troponin is high. It may well be myocarditis — but you don't get to assume that.", specialty: "Cardiology", hue: 0, level: 3, diff: 3, band: 3,
    badge: "No Sport for Months", diagnosis: "Acute viral myocarditis",
    patient: "Man, 22, footballer", setting: "District hospital emergency, Thimphu",
    vitals: { HR: "110", BP: "118/72", SpO2: "97%", Temp: "37.6 °C" }, start: 45, target: 145,
    objectives: [
      { t: "Suspect myocarditis and exclude coronary disease", stages: [3] },
      { t: "Admit, monitor, treat by LV function", stages: [4] },
      { t: "Advise on sport and recognise fulminant disease", stages: [6] }
    ],
    pitfalls: [
      { id: "no-acs", t: "Not excluding ACS." },
      { id: "nsaid-lv", t: "NSAIDs with low LVEF." },
      { id: "early-sport", t: "Early return to sport." }
    ],
    intro: "<p>A 22-year-old footballer has had <b>chest pain since this morning</b>, a <b>week after a flu-like illness</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Recent illness", a: "<b>Fever and body aches a week ago.</b>", k: "key", why: "Viral trigger.", sec: "glance" },
        { t: "Palpitations, breathlessness", a: "Palpitations.", k: "ok", why: "Arrhythmia risk.", sec: "presentation" },
        { t: "Drugs", a: "None.", k: "ok", why: "Drug causes (clozapine, checkpoint inhibitors).", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Heart", a: "Tachycardic; no murmur.", k: "ok", why: "Baseline.", sec: "presentation" },
        { t: "Signs of heart failure", a: "<b>None; lungs clear.</b>", k: "key", why: "Decides treatment path.", sec: "manage" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG", tier: 1, tat: 10, a: "<b>Diffuse ST elevation.</b>", k: "key", why: "ST elevation in 20–60%.", sec: "glance" },
        { t: "Troponin", tier: 2, tat: 60, a: "<b>Raised.</b>", k: "key", why: "Myocardial injury.", sec: "glance" },
        { t: "Echo", tier: 2, tat: 120, a: "<b>LVEF 55%, mild wall motion change.</b>", k: "key", why: "Echo first.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Chest pain after flu, ST elevation, troponin up, LVEF 55%.", sec: "glance",
        teach: "Myocarditis: chest pain, breathlessness, palpitations after a viral illness; raised troponin; ST elevation in 20–60% but a normal ECG doesn't exclude it. Echo first; cardiac MRI; exclude coronary disease.",
        options: [
          { t: "Probable myocarditis — exclude ACS by risk (angiography/CT) and confirm with MRI", ok: true, why: "Fits, but coronary disease must be excluded.", ref: "ESC 2025; Merck" },
          { t: "Assume myocarditis; no ACS work-up needed", ok: false, harm: 20, pit: "no-acs", why: "ST elevation needs ACS excluded." },
          { t: "Musculoskeletal pain", ok: false, harm: 25, why: "Raised troponin is heart injury." },
          { t: "Anxiety", ok: false, harm: 25, why: "ECG and troponin are abnormal." }
        ] },
      { type: "choose", tag: "Manage", q: "Preserved LVEF. Plan?", sec: "manage", heal: 15,
        teach: "Admit with cardiac monitoring if troponin raised or ECG/echo abnormal. Chest pain with preserved LV function: NSAID (ibuprofen) or colchicine; avoid NSAIDs if LVEF is reduced. Reduced LVEF: enalapril, beta-blocker, spironolactone, furosemide.",
        options: [
          { t: "Admit with cardiac monitoring; ibuprofen for pain (LVEF preserved); repeat echo", ok: true, why: "Monitors arrhythmia; NSAID safe with normal LVEF.", ref: "Merck" },
          { t: "Discharge — he's young and fit", ok: false, harm: 30, why: "Arrhythmia risk — admit and monitor." },
          { t: "Thrombolysis for ST elevation", ok: false, harm: 30, pit: "no-acs", why: "Confirm ACS before thrombolysis." },
          { t: "Heavy NSAIDs whatever the LVEF", ok: false, harm: 20, pit: "nsaid-lv", why: "Avoid NSAIDs if LVEF is reduced." }
        ] },
      { type: "choose", tag: "Why?", q: "What makes myocarditis dangerous?", sec: "patho",
        teach: "Virus/drug/immune injury inflames heart muscle; most heal, but pump failure (heart failure, shock), electrical problems (arrhythmia, heart block, sudden death) or chronic dilated cardiomyopathy can follow.",
        options: [
          { t: "Inflamed muscle can fail as a pump or trigger fatal arrhythmias", ok: true, why: "Explains monitoring and sport ban.", ref: "Chapter" },
          { t: "It always heals harmlessly", ok: false, why: "Arrhythmia and failure can occur." },
          { t: "It only affects valves", ok: false, why: "It affects the heart muscle." },
          { t: "It's a coronary blockage", ok: false, why: "It is muscle inflammation, not a blockage." }
        ] },
      { type: "choose", tag: "Later", q: "He wants to play next week. And what if LVEF falls to 25% with falling BP?", sec: "manage",
        teach: "Avoid strenuous activity and competitive sport for 3–6 months; return guided by MRI, Holter and exercise ECG. Fulminant (LVEF 25%, BP falling): dobutamine, ICU, urgent transfer for mechanical support; temporary pacing for heart block.",
        options: [
          { t: "No sport for 3–6 months and until tests are normal; if fulminant: dobutamine, ICU, urgent transfer", ok: true, why: "Prevents sudden death; escalates shock.", ref: "Merck; ESC 2025" },
          { t: "Play next week if pain-free", ok: false, harm: 30, pit: "early-sport", why: "Sudden death risk — 3–6 months." },
          { t: "Light training only, starting tomorrow", ok: false, harm: 20, pit: "early-sport", why: "No strenuous activity for 3–6 months." },
          { t: "Fluids only for shock", ok: false, harm: 25, why: "Cardiogenic shock needs inotropes and transfer." }
        ] }
    ],
    debrief: `<ul><li><b>Chest pain after viral illness + troponin</b> → myocarditis; normal ECG doesn't exclude.</li>
      <li><b>Exclude ACS;</b> echo first; MRI.</li>
      <li><b>Admit and monitor;</b> NSAID only if LVEF preserved; HF therapy if reduced.</li>
      <li><b>No sport 3–6 months;</b> fulminant → dobutamine, ICU, transfer.</li></ul>`
  });

  /* ===================== 4. IIH ===================== */
  add({
    id: "iih-greyouts-woman", chapter: "idiopathic-intracranial-hypertension", chapterTitle: "Idiopathic Intracranial Hypertension (Pseudotumour Cerebri)",
    title: "Vision greying on standing", teaser: "A 28-year-old has daily headaches, a whooshing in her ears and her vision greys out for seconds when she stands. Both optic discs are swollen. Her acuity is 6/6 — don't let that reassure you.", specialty: "Neurology", hue: 280, level: 3, diff: 3, band: 3,
    badge: "Image Before the Needle", diagnosis: "Idiopathic intracranial hypertension",
    patient: "Woman, 28, BMI 34", setting: "District hospital OPD, Samtse",
    vitals: { BP: "124/80", HR: "78", BMI: "34", Acuity: "6/6 both" }, start: 50, target: 145,
    objectives: [
      { t: "Recognise IIH and image before LP", stages: [3] },
      { t: "Protect vision and treat the cause", stages: [4] },
      { t: "Recognise progression and medication overuse", stages: [6] }
    ],
    pitfalls: [
      { id: "lp-first", t: "LP before imaging." },
      { id: "acuity", t: "Trusting acuity alone." },
      { id: "opioid", t: "Opioids for the headache." }
    ],
    intro: "<p>A 28-year-old with <b>recent weight gain</b> has <b>daily headaches</b>, <b>whooshing pulsatile tinnitus</b> and <b>brief greying of vision on standing</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Visual symptoms", a: "<b>Seconds of dimming on standing; occasional double vision.</b>", k: "key", why: "Transient obscurations, sixth nerve.", sec: "presentation" },
        { t: "Drugs", a: "<b>Doxycycline for acne for 3 months.</b>", k: "key", why: "Tetracyclines are associated.", sec: "invest" },
        { t: "Analgesic use", a: "Paracetamol most days.", k: "ok", why: "Medication overuse.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Fundi", a: "<b>Bilateral papilloedema.</b>", k: "key", why: "Raised pressure.", sec: "presentation" },
        { t: "Eye movements", a: "<b>Partial left sixth-nerve palsy.</b>", k: "key", why: "False localising sign.", sec: "presentation" },
        { t: "Rest of neuro", a: "Normal.", k: "ok", why: "Otherwise normal.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "MRI brain + venography (referral)", tier: 3, tat: 1440, a: "<b>No mass; no venous thrombosis; narrowed transverse sinuses.</b>", k: "key", why: "Exclude mass and sinus thrombosis first.", sec: "invest" },
        { t: "LP after imaging", tier: 3, tat: 120, a: "<b>Opening pressure 34 cm CSF; normal CSF.</b>", k: "key", why: "> 25 cm with normal contents.", sec: "invest" },
        { t: "Formal visual fields", tier: 3, tat: 1440, a: "<b>Enlarged blind spots, early nasal loss.</b>", k: "key", why: "Fields reveal what acuity hides.", sec: "invest" }
      ] },
      { type: "choose", tag: "Order", q: "Papilloedema with headache. What first?", sec: "invest",
        teach: "Urgent MRI brain (CT if MRI not available within 24 h) plus venography to exclude tumour and venous sinus thrombosis; then LP: opening pressure > 25 cm CSF with normal CSF.",
        options: [
          { t: "Urgent imaging with venography, then LP if normal", ok: true, why: "Excludes mass and sinus thrombosis first.", ref: "Mollan 2018 (IIH UK)" },
          { t: "LP now in clinic", ok: false, harm: 30, pit: "lp-first", why: "Image first — a mass makes LP dangerous." },
          { t: "Migraine — triptan", ok: false, harm: 25, why: "Papilloedema is never migraine." },
          { t: "Acuity 6/6 so reassure", ok: false, harm: 25, pit: "acuity", why: "Acuity alone isn't enough." }
        ] },
      { type: "choose", tag: "Treat", q: "IIH confirmed. Plan?", sec: "manage", heal: 15,
        teach: "Weight loss (the only disease-modifying therapy); stop causative drugs (tetracyclines); acetazolamide 250–500 mg twice daily, titrated (NEML 250 mg); formal fields, acuity, pupils and fundi at every review.",
        options: [
          { t: "Stop doxycycline; weight-management referral; acetazolamide 250 mg twice daily titrated; formal fields at each review", ok: true, why: "Treats the cause and protects sight.", ref: "Mollan 2018 (IIH UK)" },
          { t: "Acetazolamide 2,500 mg twice daily to start", ok: false, harm: 30, why: "Tenfold — start 250–500 mg twice daily." },
          { t: "Codeine daily for headache", ok: false, harm: 20, pit: "opioid", why: "Avoid opioids; overuse headache." },
          { t: "Shunt for headache alone", ok: false, harm: 15, why: "Shunting isn't for headache alone." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does pressure stay high?", sec: "patho",
        teach: "Mechanism not fully known; narrowed transverse sinuses may create a vicious cycle: raised CSF pressure compresses the sinuses, which further impairs venous drainage and CSF absorption.",
        options: [
          { t: "Raised pressure narrows the venous sinuses, which further impairs CSF drainage", ok: true, why: "The vicious cycle in IIH.", ref: "Chapter" },
          { t: "A hidden brain tumour", ok: false, why: "Imaging is normal — no tumour." },
          { t: "Infection of the CSF", ok: false, why: "The CSF contents are entirely normal." },
          { t: "High blood pressure", ok: false, why: "Her blood pressure is normal." }
        ] },
      { type: "choose", tag: "Review", q: "6 weeks: acuity still 6/6 but fields shrinking.", sec: "scenarios",
        teach: "Acuity 6/6 but fields shrinking = progression — acuity is not sensitive; escalate. Declining vision is a surgical emergency: CSF shunt or optic nerve sheath fenestration; lumbar drain as bridge.",
        options: [
          { t: "Progression — urgent neuro-ophthalmology/neurosurgery referral", ok: true, why: "Lost vision rarely returns.", ref: "Mollan 2018 (IIH UK)" },
          { t: "Acuity normal — continue", ok: false, harm: 30, pit: "acuity", why: "The fields show progression." },
          { t: "Stop acetazolamide", ok: false, harm: 20, why: "Escalate treatment; don't stop it." },
          { t: "Review in 6 months", ok: false, harm: 25, why: "Sight-threatening progression." }
        ] }
    ],
    debrief: `<ul><li><b>Headache, obscurations, pulsatile tinnitus, papilloedema</b> in obese women → IIH.</li>
      <li><b>Image with venography before LP;</b> LP opening pressure &gt; 25 cm.</li>
      <li><b>Weight loss,</b> stop tetracyclines, acetazolamide 250–500 mg BD.</li>
      <li><b>Formal fields</b> — acuity alone misses progression; falling vision = surgical emergency.</li></ul>`
  });

  /* ===================== 5. BPPV vs central vertigo ===================== */
  add({
    id: "bppv-rolling-in-bed", chapter: "vertigo-adult", chapterTitle: "Vertigo and Dizziness — Adults",
    title: "Spinning when she rolls over", teaser: "A 62-year-old spins for 20 seconds every time she turns right in bed. Tablets won't fix it; a manoeuvre will. The next patient spins too — but can't walk at all.", specialty: "ENT", hue: 190, level: 3, diff: 3, band: 3,
    badge: "Epley, Not Tablets", diagnosis: "Right posterior-canal BPPV",
    patient: "Woman, 62", setting: "District hospital OPD, Trashigang",
    vitals: { BP: "132/80", HR: "74", Glucose: "6.0 mmol/L", SpO2: "98%" }, start: 60, target: 145,
    objectives: [
      { t: "Recognise BPPV with Dix-Hallpike", stages: [3] },
      { t: "Treat with repositioning, not drugs", stages: [4] },
      { t: "Recognise central vertigo", stages: [6] }
    ],
    pitfalls: [
      { id: "cinnarizine", t: "Long-term vestibular suppressants." },
      { id: "miss-stroke", t: "Missing stroke." },
      { id: "no-manoeuvre", t: "No repositioning." }
    ],
    intro: "<p>A 62-year-old <b>spins for 20 seconds each time she turns to the right in bed</b>. Hearing is normal.</p>",
    stages: [
      { type: "history", q: "Ask.", items: [
        { t: "Trigger and duration", a: "<b>Rolling over, looking up; under a minute.</b>", k: "key", why: "Triggered, seconds = BPPV.", sec: "glance" },
        { t: "Hearing, tinnitus", a: "None.", k: "key", why: "Hearing loss points elsewhere.", sec: "glance" },
        { t: "Headache, diplopia, weakness", a: "None.", k: "ok", why: "Central red flags.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", items: [
        { t: "Right Dix-Hallpike", a: "<b>After 5 s, torsional upbeating nystagmus fading in 20 s.</b>", k: "key", why: "Right posterior-canal BPPV.", sec: "presentation" },
        { t: "Gait", a: "Normal.", k: "ok", why: "Can walk.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "CT head", tier: 3, tat: 240, a: "Not needed.", k: "low", why: "Classic BPPV.", sec: "glance" },
        { t: "Glucose", tier: 1, tat: 2, a: "<b>6.0.</b>", k: "key", why: "Exclude hypoglycaemia in dizziness.", sec: "glance" }
      ] },
      { type: "choose", tag: "Diagnose", q: "Brief positional vertigo, positive right Dix-Hallpike.", sec: "glance",
        teach: "BPPV: rolling in bed, looking up; < 60 s; Dix-Hallpike positive (torsional upbeating nystagmus after a few seconds' delay, fading). Commonest cause of recurrent otogenic vertigo.",
        options: [
          { t: "Right posterior-canal BPPV", ok: true, why: "Classic trigger and positive Dix-Hallpike.", ref: "AAO-HNS BPPV" },
          { t: "Ménière disease", ok: false, harm: 10, why: "No hearing loss or hours-long attacks." },
          { t: "Vestibular neuritis", ok: false, harm: 10, why: "Neuritis is continuous for days." },
          { t: "Stroke", ok: false, harm: 10, why: "Brief positional vertigo with normal neuro." }
        ] },
      { type: "choose", tag: "Treat", q: "Plan?", sec: "manage", heal: 15,
        teach: "Epley manoeuvre (posterior canal) or Semont; avoid neck flexion/extension for 1–2 days; repeat if needed; Brandt-Daroff at home. No routine medicines.",
        options: [
          { t: "Epley manoeuvre now; teach home exercises; no routine drugs", ok: true, why: "Repositions the loose otoconia.", ref: "AAO-HNS BPPV" },
          { t: "Cinnarizine for months", ok: false, harm: 20, pit: "cinnarizine", why: "Suppressants delay compensation." },
          { t: "Betahistine only", ok: false, harm: 15, pit: "no-manoeuvre", why: "Repositioning is the treatment." },
          { t: "Bed rest for a week", ok: false, harm: 10, why: "Repositioning, then normal activity." }
        ] },
      { type: "choose", tag: "Why?", q: "Why does head position trigger it?", sec: "patho",
        teach: "Loose otoconia in a semicircular canal move with head position, giving asymmetric vestibular input — brief vertigo and nystagmus.",
        options: [
          { t: "Loose ear crystals roll in a canal when the head moves", ok: true, why: "This explains why repositioning works.", ref: "Chapter" },
          { t: "Low blood flow to the brain", ok: false, why: "It is otoconia in the canal." },
          { t: "Ear infection", ok: false, why: "It is loose otoconia, not infection." },
          { t: "Neck arthritis", ok: false, why: "The cause is inner-ear crystals." }
        ] },
      { type: "choose", tag: "Next patient", scene: "<p><b>A 70-year-old hypertensive man</b>: acute continuous vertigo, cannot walk, normal head impulse test.</p>", q: "Now?", sec: "glance",
        teach: "Any central HINTS sign (including a normal head impulse in acute continuous vertigo), new headache, neck pain, diplopia, dysarthria, limb ataxia or inability to walk → emergency stroke work-up.",
        options: [
          { t: "Central until proven otherwise — stroke pathway, urgent imaging", ok: true, why: "Normal head impulse plus can't walk = central.", ref: "Chapter; HINTS" },
          { t: "Vestibular neuritis — prochlorperazine and home", ok: false, harm: 35, pit: "miss-stroke", why: "Normal head impulse points to stroke." },
          { t: "BPPV — Epley", ok: false, harm: 25, pit: "miss-stroke", why: "Continuous vertigo, not positional." },
          { t: "Betahistine and review in a week", ok: false, harm: 30, pit: "miss-stroke", why: "Stroke needs urgent work-up." }
        ] }
    ],
    debrief: `<ul><li><b>Triggered, seconds:</b> BPPV — Dix-Hallpike, Epley; no routine drugs.</li>
      <li><b>Continuous, days:</b> neuritis/labyrinthitis — do HINTS.</li>
      <li><b>Attacks, hours</b> with hearing loss: Ménière.</li>
      <li><b>Can't walk, normal head impulse, neuro signs</b> → stroke pathway.</li></ul>`
  });
})();
