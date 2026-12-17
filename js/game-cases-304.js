/* Clinical Quest cases, set 304 (17 Dec 2026): CONSULTANT band 6, set 304 (session 37d0f154): brain metastasis, bladder and kidney cancer, testicular germ cell tumour, pleural mesothelioma, neuroendocrine tumours.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Brain mass: image, protect, find the primary ===================== */
  add({
    id: "brain-met-haa-smoker", chapter: "brain-tumour-adult", chapterTitle: "Brain Tumours — warning signs & referral",
    title: "Clumsy hand, morning headache", teaser: "A 58-year-old ex-smoker has three weeks of morning headache, a clumsy left hand and today a focal seizure. The consultant decides what to scan, what not to do, where to take tissue from — and when not to scan at all.", specialty: "Neurology / Neurosurgery", hue: 230, level: 3, diff: 5, band: 6,
    badge: "Tissue From the Easy Site", diagnosis: "Single brain metastasis with vasogenic oedema from a lung primary",
    patient: "Woman, 58 years, ex-smoker", setting: "National referral hospital, Thimphu (JDWNRH), referred from Haa",
    vitals: { GCS: "15", Pulse: "80", BP: "142/86", Temp: "36.8 °C" }, start: 65, target: 136,
    decay: { grace: 131, every: 12, drop: 2, why: "Oedema and seizures worsen while the mass is untreated." },
    objectives: [
      { t: "Recognise a progressive deficit and image safely", stages: [3, 4] },
      { t: "Bridge with steroids and seizure control appropriately", stages: [5, 6] },
      { t: "Get tissue from the easiest site and decide with the MDT", stages: [7, 8] },
      { t: "Avoid the local traps and over-imaging", stages: [9, 10, 11, 12] }
    ],
    pitfalls: [
      { id: "lp-mass", t: "Lumbar puncture before imaging when a mass is suspected." },
      { id: "steroid-lymphoma", t: "Steroids before biopsy when lymphoma is possible." },
      { id: "ring-tumour", t: "Calling every ring lesion a tumour in Bhutan." },
      { id: "over-image", t: "Scanning long-standing headaches with a normal examination." }
    ],
    intro: "<p>A <b>58-year-old ex-smoker</b> has had <b>3 weeks of headache on waking</b> and <b>worsening clumsiness of her left hand</b>. Today she had a <b>focal seizure</b> of the left arm.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Time course", a: "<b>Worsening over 3 weeks</b>; headache worse on waking and coughing.", k: "key", min: 1, why: "Progressive sub-acute loss of function and raised-pressure headache are red flags.", sec: "glance" },
        { t: "Smoking, cough, weight, breast lump", a: "<b>30 years of smoking</b> (stopped 2 years ago); cough; 4 kg lost; no breast lump.", k: "key", min: 1, why: "Metastases are the commonest adult brain tumours — lung and breast especially.", sec: "overview" },
        { t: "HIV risk, immunosuppression", a: "None; HIV test negative last year.", k: "key", min: 1, why: "Immunosuppression raises lymphoma and toxoplasmosis.", sec: "invest" },
        { t: "Fever", a: "No fever.", k: "ok", min: 1, why: "Fever would suggest abscess.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Fundi", a: "<b>Papilloedema.</b>", k: "key", min: 1, why: "Raised pressure: no lumbar puncture.", sec: "presentation" },
        { t: "Neurology", a: "<b>Left hand weakness 4/5</b>, pronator drift.", k: "key", min: 1, why: "A focal deficit localises the lesion.", sec: "presentation" },
        { t: "Breasts, nodes, chest", a: "No breast lump; reduced breath sounds right apex.", k: "ok", min: 1, why: "Looks for a primary.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Contrast CT brain (MRI if available)", tier: 3, tat: 60, a: "<b>Single 3-cm ring-enhancing right parietal lesion with oedema</b>; no hydrocephalus.", k: "key", why: "Contrast imaging is the first test.", sec: "invest" },
        { t: "Chest X-ray / CT chest–abdomen", tier: 3, tat: 120, a: "<b>Right upper lobe mass</b> with hilar nodes; liver clear.", k: "key", why: "Search for a primary when metastasis is suspected.", sec: "invest" },
        { t: "Sodium, glucose, FBC, HIV", tier: 2, tat: 60, a: "Normal; HIV negative.", k: "key", why: "Baseline and lymphoma/toxoplasma risk.", sec: "invest" },
        { t: "Lumbar puncture", tier: 2, tat: 60, a: "The registrar stops it.", k: "harm", why: "LP with papilloedema and a mass risks herniation.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the most likely diagnosis?", sec: "overview",
        teach: "In adults, brain metastases are the commonest tumours (lung, breast, melanoma, kidney). A single ring-enhancing lesion with a lung mass in a smoker = metastasis until proven otherwise.",
        options: [
          { t: "Brain metastasis from a lung primary", ok: true, why: "Smoker, lung mass and a ring-enhancing lesion.", ref: "NICE NG99" },
          { t: "Neurocysticercosis", ok: false, harm: 15, pit: "ring-tumour", why: "Possible in Bhutan, but the lung mass makes metastasis far more likely here." },
          { t: "Stroke", ok: false, harm: 15, why: "Onset over weeks, not suddenly." },
          { t: "Migraine with aura", ok: false, harm: 20, why: "Progressive deficit and papilloedema are red flags." }
        ] },
      { type: "choose", tag: "No LP", q: "A junior asks why the LP was stopped.", sec: "pearls",
        teach: "Do not do a lumbar puncture before imaging when a mass is suspected; with papilloedema it risks herniation.",
        options: [
          { t: "Papilloedema with a mass: LP can cause herniation", ok: true, why: "Imaging first; LP is dangerous with raised pressure.", ref: "Chapter" },
          { t: "LP was fine; it was just unnecessary", ok: false, harm: 15, pit: "lp-mass", why: "It is dangerous, not only unnecessary." },
          { t: "LP would have shown the cancer cells", ok: false, harm: 15, pit: "lp-mass", why: "The risk outweighs any yield." },
          { t: "LP is safe if done slowly", ok: false, harm: 20, pit: "lp-mass", why: "Raised pressure makes LP unsafe." }
        ] },
      { type: "choose", tag: "Oedema", q: "She has symptomatic oedema. HIV is negative and the lung mass explains the lesion.", sec: "manage",
        teach: "Dexamethasone for symptomatic oedema (lowest effective dose, with PPI and glucose checks); avoid before biopsy if lymphoma is suspected — here a lung primary makes lymphoma unlikely.",
        options: [
          { t: "Dexamethasone for symptomatic oedema, reduced to the lowest effective dose, with PPI and glucose checks", ok: true, why: "Lymphoma is unlikely; steroids relieve oedema.", ref: "Chapter" },
          { t: "No steroids ever before histology", ok: false, harm: 10, why: "The caution is for suspected lymphoma." },
          { t: "High-dose steroids indefinitely", ok: false, harm: 15, why: "Use the lowest effective dose." },
          { t: "Mannitol daily instead", ok: false, harm: 10, why: "Mannitol is a bridge for impending herniation." }
        ] },
      { type: "choose", tag: "Seizure", q: "Which antiseizure medicine?", sec: "manage",
        teach: "Tumour-related seizures: levetiracetam (fewer interactions) or phenytoin; levetiracetam tablets are on the NEML at district hospitals.",
        options: [
          { t: "Levetiracetam (fewer interactions with cancer drugs)", ok: true, why: "Fewer interactions suit chemotherapy.", ref: "Chapter" },
          { t: "No antiseizure drug after one seizure", ok: false, harm: 15, why: "A structural lesion with a seizure needs treatment." },
          { t: "Phenobarbital and diazepam together", ok: false, harm: 15, why: "Not the tumour seizure choice." },
          { t: "Carbamazepine plus phenytoin", ok: false, harm: 10, why: "Interactions; one agent with few interactions is preferred." }
        ] },
      { type: "choose", tag: "Tissue", q: "Where should tissue come from?", sec: "invest",
        teach: "Suspected metastases: chest/abdomen imaging and biopsy of extracranial disease before the MDT — the easiest safe site.",
        options: [
          { t: "Biopsy the lung lesion (bronchoscopy or image-guided) before the MDT", ok: true, why: "The lung is the safer, easier site and gives the primary type.", ref: "NICE NG99" },
          { t: "Brain biopsy first", ok: false, harm: 15, why: "An extracranial site is easier and safer." },
          { t: "No tissue: treat on imaging", ok: false, harm: 15, why: "Histology guides systemic treatment." },
          { t: "Sputum cytology only", ok: false, harm: 10, why: "A biopsy gives histology and markers." }
        ] },
      { type: "choose", tag: "MDT", q: "Lung adenocarcinoma, single brain metastasis, she walks and cares for herself.", sec: "manage",
        teach: "Single metastasis: surgery or stereotactic radiosurgery; systemic therapy for sensitive tumours. Poor performance status: best supportive care. Radiotherapy usually needs referral to India.",
        options: [
          { t: "MDT: surgery or stereotactic radiosurgery for the single metastasis, with lung cancer treatment", ok: true, why: "Good performance status and a single lesion justify local treatment.", ref: "NICE NG99" },
          { t: "Palliative care only", ok: false, harm: 15, why: "She is fit with a single metastasis." },
          { t: "Whole-brain radiotherapy without discussion", ok: false, harm: 10, why: "The MDT decides; single lesions may get focused treatment." },
          { t: "Wait and rescan in 3 months", ok: false, harm: 20, why: "The lesion is symptomatic now." }
        ] },
      { type: "choose", tag: "Ring lesion", q: "A different patient: a 22-year-old man from a pig-keeping village with seizures and a small ring lesion.", sec: "scenarios",
        teach: "In Bhutan, a ring lesion with seizures in a young man is often neurocysticercosis or TB — think of them first.",
        options: [
          { t: "Think neurocysticercosis or tuberculoma first", ok: true, why: "These are commoner than tumours in young Bhutanese patients.", ref: "Chapter" },
          { t: "Glioblastoma: refer for resection", ok: false, harm: 20, pit: "ring-tumour", why: "Infections are commoner here." },
          { t: "Start dexamethasone and chemotherapy", ok: false, harm: 20, why: "No diagnosis supports that." },
          { t: "No further assessment", ok: false, harm: 15, why: "The lesion needs a diagnosis." }
        ] },
      { type: "choose", tag: "HIV", q: "Another patient with advanced HIV has a periventricular mass.", sec: "populations",
        teach: "HIV: lymphoma vs toxoplasmosis — specialist; avoid steroids before biopsy if lymphoma is possible (they make biopsy non-diagnostic).",
        options: [
          { t: "Lymphoma vs toxoplasmosis: no steroids before a biopsy decision; specialist", ok: true, why: "Steroids can make a lymphoma biopsy non-diagnostic.", ref: "Chapter" },
          { t: "Dexamethasone first, biopsy next month", ok: false, harm: 20, pit: "steroid-lymphoma", why: "Steroids shrink lymphoma and spoil the biopsy." },
          { t: "Treat as metastasis", ok: false, harm: 15, why: "Lymphoma and toxoplasmosis lead the list in HIV." },
          { t: "LP immediately", ok: false, harm: 20, pit: "lp-mass", why: "Imaging and specialist review first." }
        ] },
      { type: "choose", tag: "Child", q: "A 6-year-old has vomited every morning for 2 weeks and keeps falling over.", sec: "scenarios",
        teach: "Children: new cerebellar or other central neurological signs → very urgent referral (within 48 hours) and imaging. Listen to parents' persistent concern.",
        options: [
          { t: "Very urgent referral and imaging within 48 hours", ok: true, why: "Posterior fossa tumours present this way.", ref: "NICE NG12" },
          { t: "Gastroenteritis: ORS and review in a week", ok: false, harm: 25, why: "Morning vomiting with ataxia is a red flag." },
          { t: "Routine paediatric clinic in 2 months", ok: false, harm: 20, why: "This needs referral within 48 hours." },
          { t: "Eye test for glasses", ok: false, harm: 15, why: "New ataxia with morning vomiting needs imaging, not a glasses test." }
        ] },
      { type: "choose", tag: "Over-imaging", q: "A different patient has had similar headaches for 10 years with a normal examination and asks for a CT.", sec: "scenarios",
        teach: "Headache for years with a normal examination: reassure and treat the primary headache; tumours declare themselves by progression.",
        options: [
          { t: "Reassure and treat the primary headache; safety-net for red flags", ok: true, why: "A stable long history with normal examination is not a tumour pattern.", ref: "Chapter" },
          { t: "CT and MRI to be safe", ok: false, harm: 10, pit: "over-image", why: "Imaging adds cost and incidental findings without benefit." },
          { t: "Start dexamethasone", ok: false, harm: 15, why: "There is no mass to treat, so dexamethasone only adds side effects." },
          { t: "Refer to neurosurgery", ok: false, harm: 10, why: "No red flags are present." }
        ] }
    ],
    debrief: "<ul><li>Progressive deficit over weeks, new adult seizure, raised-pressure signs → contrast CT/MRI. No LP with a suspected mass.</li><li>Adult brain metastases are commonest: search for a primary (chest CT, breast exam).</li><li>Dexamethasone for symptomatic oedema at the lowest dose — not before biopsy if lymphoma is possible; levetiracetam for seizures.</li><li>Biopsy the easiest extracranial site; MDT: single metastasis → surgery or radiosurgery.</li><li>In Bhutan, ring lesions in the young: NCC/TB first. Child with ataxia: refer within 48 h. Long-standing headaches with normal exam: no scan.</li></ul>"
  });

  /* ===================== 2. Bladder cancer: haematuria is not a UTI until cultured ===================== */
  add({
    id: "bladder-painter-haematuria", chapter: "bladder-kidney-cancer", chapterTitle: "Bladder and Kidney Cancer — Warning Signs",
    title: "Red urine, no pain, two antibiotic courses", teaser: "A 64-year-old former painter has passed red urine three times. He was given antibiotics twice without a urine culture, and an ultrasound was 'normal'. The consultant must get to cystoscopy, match treatment to the depth of invasion, and plan years of surveillance.", specialty: "Urology / Oncology", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Scope the Bleeding Bladder", diagnosis: "High-grade non-muscle-invasive urothelial bladder cancer (T1 with CIS)",
    patient: "Man, 64 years, ex-smoker, former painter", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "78", BP: "136/84", Temp: "36.7 °C", Hb: "128 g/L" }, start: 70, target: 135,
    decay: { grace: 130, every: 15, drop: 2, why: "Every month of delay lets a superficial tumour invade the muscle." },
    objectives: [
      { t: "Investigate visible haematuria fully", stages: [3] },
      { t: "Treat by depth of invasion with what can be supplied", stages: [4, 5, 6] },
      { t: "Prevent and detect recurrence", stages: [7] },
      { t: "Recognise kidney cancer clues and haematuria in women", stages: [8, 9, 10] }
    ],
    pitfalls: [
      { id: "abx-no-culture", t: "Repeated antibiotics for haematuria without a culture." },
      { id: "us-only", t: "Discharging after a 'normal' ultrasound." },
      { id: "no-surveillance", t: "No surveillance cystoscopy after resection." },
      { id: "fever-ignored", t: "Ignoring unexplained fever or high calcium." }
    ],
    intro: "<p>A <b>64-year-old former painter</b> who <b>smoked for 40 years</b> has passed <b>red urine without pain three times</b> in 2 months. He was given antibiotics twice; no urine culture was sent. A clinic ultrasound was reported as normal.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Haematuria pattern", a: "<b>Painless, visible, three episodes</b>; no clots now.", k: "key", min: 1, why: "Painless visible haematuria is the commonest presentation of bladder cancer.", sec: "presentation" },
        { t: "Smoking and occupation", a: "<b>40 years of smoking; 30 years of house painting.</b>", k: "key", min: 1, why: "Smoking (≥50% of cases) and paint/dye exposure are risk factors.", sec: "overview" },
        { t: "Urinary symptoms and anticoagulants", a: "Mild frequency; no dysuria; no anticoagulants.", k: "ok", min: 1, why: "Irritative symptoms can accompany carcinoma in situ.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen and loins", a: "No mass; no bladder palpable.", k: "key", min: 1, why: "A pelvic or flank mass suggests advanced disease.", sec: "presentation" },
        { t: "Prostate (DRE)", a: "Mildly enlarged, smooth.", k: "ok", min: 1, why: "BPH can coexist but does not explain the haematuria.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Urine culture and microscopy", tier: 2, tat: 60, a: "<b>Culture negative</b>; red cells present.", k: "key", why: "Culture separates UTI from unexplained haematuria.", sec: "invest" },
        { t: "Creatinine, FBC", tier: 2, tat: 60, a: "Normal; Hb 128.", k: "key", why: "Baseline.", sec: "invest" },
        { t: "CT urogram", tier: 3, tat: 120, a: "Upper tracts normal; <b>possible bladder wall irregularity</b>.", k: "key", why: "Images the kidneys, ureters and bladder.", sec: "invest" },
        { t: "Cystoscopy with urine cytology", tier: 3, tat: 120, a: "<b>Papillary tumour on the right wall with velvety red patches</b>; cytology positive.", k: "key", why: "Cystoscopy is needed for visible haematuria; ultrasound can miss bladder tumours.", sec: "invest" },
        { t: "Repeat ultrasound only", tier: 2, tat: 30, a: "Normal again.", k: "low", why: "Ultrasound alone misses bladder tumours.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Referral", q: "What should have happened after the first episode?", sec: "glance",
        teach: "Age ≥45 with unexplained visible haematuria (no UTI, or persisting after a treated UTI): urgent urology referral (NICE). Do not repeatedly treat haematuria as UTI without a culture.",
        options: [
          { t: "Urine culture, then urgent urology referral for unexplained visible haematuria at ≥45", ok: true, why: "He meets the urgent referral criteria.", ref: "NICE NG12" },
          { t: "More antibiotics: it is probably a UTI", ok: false, harm: 20, pit: "abx-no-culture", why: "Antibiotics without culture delay a cancer diagnosis." },
          { t: "A normal ultrasound means no cancer", ok: false, harm: 20, pit: "us-only", why: "Ultrasound can miss bladder tumours." },
          { t: "Wait for a fourth episode", ok: false, harm: 20, why: "One unexplained episode at his age is enough." }
        ] },
      { type: "choose", tag: "Resection", q: "Cystoscopy shows a papillary tumour. What next?", sec: "manage",
        teach: "Complete transurethral resection (TURBT) for diagnosis and staging; a single intravesical mitomycin C or gemcitabine instillation within 24 h; repeat resection in 4–8 weeks if needed.",
        options: [
          { t: "Complete TURBT, with a single intravesical chemotherapy instillation within 24 hours", ok: true, why: "Resection stages the tumour; the instillation reduces recurrence.", ref: "Merck 2026" },
          { t: "Radical cystectomy straight away", ok: false, harm: 20, why: "Depth of invasion must be known first." },
          { t: "Biopsy only and observe", ok: false, harm: 15, why: "Complete resection is needed." },
          { t: "Chemotherapy without resection", ok: false, harm: 15, why: "Resection comes first to stage the depth of invasion." }
        ] },
      { type: "choose", tag: "High grade", q: "Pathology: high-grade T1 with carcinoma in situ; muscle not invaded. Intravesical BCG is needed; the BCG vaccine on the NEML is not the bladder product.", sec: "drugs",
        teach: "High-grade/CIS non-muscle-invasive: intravesical BCG weekly to monthly for 1–3 years, or early cystectomy. The BCG vaccine on the NEML is not the intravesical product — arrange the correct product through referral.",
        options: [
          { t: "Intravesical BCG course (the correct bladder product via referral), or discuss early cystectomy", ok: true, why: "BCG reduces recurrence and progression in high-grade disease.", ref: "Merck 2026" },
          { t: "Use the NEML BCG vaccine in the bladder", ok: false, harm: 20, why: "The vaccine is not the intravesical product." },
          { t: "No further treatment after resection", ok: false, harm: 20, why: "High-grade CIS needs BCG or cystectomy." },
          { t: "Antibiotics for the 'cystitis'", ok: false, harm: 20, pit: "abx-no-culture", why: "This is carcinoma in situ, not infection." }
        ] },
      { type: "choose", tag: "Muscle-invasive", q: "A different patient's tumour invades muscle (T2).", sec: "manage",
        teach: "Muscle-invasive (≥T2): radical cystectomy with urinary diversion after cisplatin-based neoadjuvant chemotherapy, or bladder-sparing radiation with chemotherapy. Stage with CT abdomen/pelvis and chest X-ray.",
        options: [
          { t: "Stage, then neoadjuvant cisplatin chemotherapy and radical cystectomy (or chemoradiation)", ok: true, why: "Muscle-invasive disease needs radical treatment.", ref: "Merck 2026" },
          { t: "Intravesical BCG", ok: false, harm: 20, why: "BCG is for non-muscle-invasive disease." },
          { t: "Repeated TURBT only", ok: false, harm: 20, why: "Resection alone does not control invasive disease." },
          { t: "Observation", ok: false, harm: 25, why: "Muscle-invasive cancer spreads if left untreated." }
        ] },
      { type: "choose", tag: "Recurrence", q: "How is our patient followed?", sec: "followup",
        teach: "Bladder cancer recurs in more than 40%: regular surveillance cystoscopy. Field change makes tumours multifocal and recurrent.",
        options: [
          { t: "Regular surveillance cystoscopy (recurrence >40%)", ok: true, why: "Field change causes recurrence.", ref: "Merck 2026" },
          { t: "Ultrasound once a year", ok: false, harm: 15, pit: "us-only", why: "Ultrasound misses bladder tumours." },
          { t: "Discharge: it was resected", ok: false, harm: 20, pit: "no-surveillance", why: "Recurrence occurs in over 40%, so surveillance is essential." },
          { t: "Cytology alone", ok: false, harm: 10, why: "Cystoscopy is the surveillance test." }
        ] },
      { type: "choose", tag: "Kidney mass", q: "A different patient has an incidental 5-cm renal mass on ultrasound.", sec: "scenarios",
        teach: "Incidental renal mass: contrast CT/MRI and urology. Biopsy only when it changes treatment. Localised RCC: radical or partial nephrectomy.",
        options: [
          { t: "Contrast CT or MRI and urology referral", ok: true, why: "Characterise the mass before deciding on nephrectomy.", ref: "Merck 2026" },
          { t: "Biopsy every renal mass first", ok: false, harm: 10, why: "Biopsy only when it changes treatment." },
          { t: "Repeat ultrasound in 5 years", ok: false, harm: 20, why: "A solid mass needs prompt characterisation." },
          { t: "Antibiotics for a renal abscess", ok: false, harm: 15, why: "No infection features; image it." }
        ] },
      { type: "choose", tag: "Paraneoplastic", q: "Another patient has weeks of unexplained fever, high calcium and a high haemoglobin.", sec: "pearls",
        teach: "Paraneoplastic RCC (20%): polycythaemia or anaemia, hypercalcaemia, thrombocytosis, fever, cachexia — image the kidneys.",
        options: [
          { t: "Image the kidneys: renal cell carcinoma can cause these", ok: true, why: "Fever, hypercalcaemia and polycythaemia are paraneoplastic features of RCC.", ref: "Merck 2026" },
          { t: "Treat as typhoid without imaging", ok: false, harm: 20, pit: "fever-ignored", why: "Unexplained fever with high calcium needs imaging." },
          { t: "Venesect and ignore the calcium", ok: false, harm: 20, pit: "fever-ignored", why: "Venesection ignores the hypercalcaemia; the underlying cause must be found." },
          { t: "Reassure", ok: false, harm: 20, pit: "fever-ignored", why: "This cluster needs investigation." }
        ] },
      { type: "choose", tag: "Women", q: "A 55-year-old woman's haematuria persists after a culture-proven UTI was treated.", sec: "populations",
        teach: "Women's haematuria is often attributed to UTI — get a culture; haematuria persisting after treated UTI → refer.",
        options: [
          { t: "Refer: haematuria persisting after a treated UTI needs urology assessment", ok: true, why: "Persistence means another cause may be present.", ref: "NICE NG12" },
          { t: "Another antibiotic course", ok: false, harm: 15, pit: "abx-no-culture", why: "The infection was treated; the bleeding persists." },
          { t: "Reassure: women often have this", ok: false, harm: 20, why: "Persisting haematuria needs investigation." },
          { t: "Cranberry juice", ok: false, harm: 10, why: "It does not address the cause." }
        ] }
    ],
    debrief: "<ul><li>Visible haematuria at ≥45 without UTI (or persisting after a treated UTI) → urgent urology. Culture before antibiotics.</li><li>Ultrasound can miss bladder tumours: cystoscopy + cytology + CT urogram.</li><li>TURBT + single intravesical chemo within 24 h. High-grade/CIS → intravesical BCG (not the NEML vaccine) or early cystectomy.</li><li>Muscle-invasive → neoadjuvant cisplatin + cystectomy or chemoradiation.</li><li>Recurrence >40%: surveillance cystoscopy.</li><li>Renal mass → contrast CT/MRI; unexplained fever, high Ca or polycythaemia → image the kidneys.</li></ul>"
  });

  /* ===================== 3. Testicular cancer: inguinal, markers first, fertility always ===================== */
  add({
    id: "testis-lump-football-24", chapter: "testicular-cancer", chapterTitle: "Testicular Cancer",
    title: "A lump after a football knock", teaser: "A 24-year-old found a hard lump in his testis after a knock and was given two weeks of antibiotics for 'orchitis'. A surgeon offers a quick scrotal biopsy. The consultant must stop that, get markers first, protect his fertility and pick the least treatment that still cures.", specialty: "Urology / Oncology", hue: 210, level: 3, diff: 5, band: 6,
    badge: "Inguinal, Never Scrotal", diagnosis: "Stage I nonseminomatous germ cell tumour of the left testis (AFP raised)",
    patient: "Man, 24 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "72", BP: "118/72", Temp: "36.6 °C", Lump: "left testis" }, start: 75, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "Germ cell tumours grow and spread quickly while untreated." },
    objectives: [
      { t: "Recognise an intratesticular mass and read the markers", stages: [3] },
      { t: "Operate correctly and protect fertility", stages: [4, 5] },
      { t: "Stage and choose post-orchiectomy management", stages: [6, 7] },
      { t: "Recognise advanced and preventable disease", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "scrotal", t: "Scrotal biopsy or scrotal orchiectomy." },
      { id: "infection-label", t: "Treating a painless testicular lump as infection." },
      { id: "no-markers", t: "Operating without pre-operative markers." },
      { id: "no-sperm", t: "Forgetting sperm banking before chemotherapy or radiotherapy." }
    ],
    intro: "<p>A <b>24-year-old</b> noticed a <b>hard, painless lump in his left testis</b> after a knock in football. He was given <b>2 weeks of antibiotics</b> for orchitis. The lump is unchanged.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "The lump", a: "<b>Painless, hard, unchanged after antibiotics</b>; dull heaviness.", k: "key", min: 1, why: "A painless lump not settling after antibiotics needs ultrasound.", sec: "scenarios" },
        { t: "Undescended testis as a child", a: "<b>Left testis brought down at age 12.</b>", k: "key", min: 1, why: "Undescended testis raises risk, especially if orchiopexy is after 10.", sec: "overview" },
        { t: "Back pain, cough, breathlessness", a: "None.", k: "key", min: 1, why: "These suggest nodal or lung spread.", sec: "presentation" },
        { t: "Children planned", a: "<b>Wants children.</b>", k: "ok", min: 1, why: "Fertility planning before treatment.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Testes", a: "<b>Firm lump within the left testis</b>; right testis normal; does not transilluminate.", k: "key", min: 1, why: "Most intratesticular masses are malignant.", sec: "ddx" },
        { t: "Abdomen and supraclavicular nodes", a: "No mass; no nodes.", k: "key", min: 1, why: "Looks for retroperitoneal and distant spread.", sec: "presentation" },
        { t: "Breasts", a: "No gynaecomastia.", k: "ok", min: 1, why: "hCG-secreting tumours can cause gynaecomastia.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Scrotal ultrasound", tier: 2, tat: 30, a: "<b>Solid intratesticular mass</b>, 2.5 cm.", k: "key", why: "Ultrasound confirms the mass is within the testis.", sec: "invest" },
        { t: "AFP, beta-hCG, LDH (before surgery)", tier: 3, tat: 120, a: "<b>AFP 380 ng/mL</b>; hCG and LDH normal.", k: "key", why: "Markers before orchiectomy give staging information.", sec: "invest" },
        { t: "Chest X-ray", tier: 2, tat: 30, a: "Clear.", k: "key", why: "Looks for lung metastases.", sec: "invest" },
        { t: "Scrotal needle biopsy", tier: 3, tat: 60, a: "Cancelled by the consultant.", k: "harm", why: "Scrotal biopsy seeds tumour and changes lymph drainage.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What does the raised AFP tell you?", sec: "patho",
        teach: "AFP comes from nonseminomatous elements (yolk sac); a raised AFP excludes pure seminoma. Seminoma 40%, nonseminoma 60%.",
        options: [
          { t: "A germ cell tumour with nonseminomatous elements: pure seminoma is excluded", ok: true, why: "AFP is made by nonseminomatous (yolk sac) tissue.", ref: "Merck 2025" },
          { t: "Pure seminoma", ok: false, harm: 15, why: "Pure seminoma does not produce AFP." },
          { t: "Epididymo-orchitis", ok: false, harm: 25, pit: "infection-label", why: "A solid intratesticular mass unchanged after antibiotics is a tumour." },
          { t: "Leydig cell tumour", ok: false, harm: 10, why: "Raised AFP points to a germ cell tumour." }
        ] },
      { type: "choose", tag: "Biopsy?", q: "A surgeon suggests a quick scrotal biopsy 'to be sure'.", sec: "pearls",
        teach: "Never biopsy or operate on a testicular mass through the scrotum — tumour seeding and altered lymph drainage. Radical inguinal orchiectomy with early cord clamping is both diagnosis and treatment.",
        options: [
          { t: "No: radical inguinal orchiectomy is both diagnosis and treatment", ok: true, why: "The inguinal approach avoids seeding and keeps lymph drainage predictable.", ref: "Merck 2025" },
          { t: "Scrotal biopsy first, then decide", ok: false, harm: 30, pit: "scrotal", why: "Scrotal biopsy seeds tumour." },
          { t: "Scrotal orchiectomy is quicker", ok: false, harm: 25, pit: "scrotal", why: "The scrotal route changes lymph drainage." },
          { t: "Inguinal orchiectomy today, before the markers are drawn", ok: false, harm: 20, pit: "no-markers", why: "Markers drawn before orchiectomy are needed for staging and follow-up." }
        ] },
      { type: "choose", tag: "Fertility", q: "Before any chemotherapy or radiotherapy, what do you offer?", sec: "manage",
        teach: "Sperm banking before radiotherapy or chemotherapy. Fertility is often impaired after treatment.",
        options: [
          { t: "Sperm banking before any chemotherapy or radiotherapy (if feasible)", ok: true, why: "Treatment can impair fertility.", ref: "Merck 2025" },
          { t: "Nothing: one testis is enough", ok: false, harm: 25, pit: "no-sperm", why: "Chemotherapy or radiotherapy can still impair fertility." },
          { t: "Delay treatment until he has children", ok: false, harm: 25, why: "Delay risks spread of a curable cancer." },
          { t: "Advise against children forever", ok: false, harm: 15, why: "There is no proven fetal risk if pregnancy occurs." }
        ] },
      { type: "choose", tag: "Staging", q: "After orchiectomy, how is he staged?", sec: "invest",
        teach: "After diagnosis: CT chest, abdomen and pelvis for TNM staging; markers repeated after orchiectomy; pathology reports the type proportions and vascular/lymphatic invasion (which predicts occult spread).",
        options: [
          { t: "CT chest–abdomen–pelvis, repeat markers, and pathology including vascular invasion", ok: true, why: "These define stage and risk.", ref: "Merck 2025" },
          { t: "No staging needed after orchiectomy", ok: false, harm: 20, why: "Nodal and lung spread must be looked for." },
          { t: "PET-CT only", ok: false, harm: 10, why: "CT and markers are the staging tools." },
          { t: "Bone scan for everyone", ok: false, harm: 10, why: "A bone scan is not routine staging for testicular cancer." }
        ] },
      { type: "choose", tag: "Stage I", q: "CT is clear and markers normalise: stage I nonseminoma without vascular invasion.", sec: "conflicts",
        teach: "Stage I: active surveillance (markers, chest X-ray, CT) is preferred. High risk: nonseminoma — RPLND or 1–2 cycles of chemotherapy; seminoma — single-dose carboplatin. Recurrence without treatment ~30% for nonseminoma; relapses remain curable.",
        options: [
          { t: "Active surveillance with markers, chest X-ray and CT", ok: true, why: "Surveillance avoids overtreatment; relapses are still curable.", ref: "Merck 2025" },
          { t: "Three cycles of BEP for everyone", ok: false, harm: 15, why: "That overtreats low-risk stage I disease." },
          { t: "Para-aortic radiotherapy", ok: false, harm: 15, why: "Radiotherapy has no role in nonseminoma." },
          { t: "Discharge without follow-up", ok: false, harm: 25, why: "About 30% relapse and need early detection." }
        ] },
      { type: "choose", tag: "Advanced", q: "A different young man is breathless with many lung nodules and a very high hCG.", sec: "scenarios",
        teach: "Breathless young man with lung nodules and high hCG: choriocarcinoma pattern — urgent oncology; curable even when advanced. Advanced disease: platinum combination (bleomycin, etoposide, cisplatin).",
        options: [
          { t: "Examine the testes and refer urgently to oncology: curable even when advanced", ok: true, why: "Germ cell tumours respond to platinum chemotherapy even when widespread.", ref: "Merck 2025" },
          { t: "Palliative care only: lung metastases mean incurable", ok: false, harm: 25, why: "Advanced germ cell tumours are often curable." },
          { t: "TB treatment for the nodules", ok: false, harm: 25, why: "High hCG points to a germ cell tumour." },
          { t: "Pregnancy test explains the hCG", ok: false, harm: 20, why: "In a man, high hCG means tumour." }
        ] },
      { type: "choose", tag: "Prevent", q: "A mother asks what could lower her 4-year-old son's risk; his testis is undescended.", sec: "populations",
        teach: "Undescended testis raises risk 2.5–20 times; orchiopexy before age 10 reduces or removes the excess risk; teach self-examination later.",
        options: [
          { t: "Orchiopexy well before age 10, then self-examination when older", ok: true, why: "Early orchiopexy lowers the cancer risk.", ref: "Merck 2025" },
          { t: "Wait until puberty", ok: false, harm: 15, why: "Orchiopexy before 10 lowers risk." },
          { t: "Nothing can change the risk", ok: false, harm: 15, why: "Early orchiopexy reduces it." },
          { t: "Remove the testis now", ok: false, harm: 15, why: "Orchiopexy, not removal, is the treatment." }
        ] }
    ],
    debrief: "<ul><li>Painless intratesticular lump (or 'orchitis' not settling) → urgent ultrasound.</li><li>AFP, hCG, LDH and chest X-ray before orchiectomy; raised AFP excludes pure seminoma.</li><li>Radical INGUINAL orchiectomy — never scrotal biopsy or surgery.</li><li>Sperm banking before chemotherapy or radiotherapy.</li><li>Stage with CT and repeat markers; stage I → surveillance preferred.</li><li>Advanced disease (lung nodules, high hCG) is still curable — urgent oncology. Orchiopexy before 10 lowers risk.</li></ul>"
  });

  /* ===================== 4. Mesothelioma: not every bloody effusion is TB ===================== */
  add({
    id: "meso-roofer-bloody-effusion", chapter: "mesothelioma", chapterTitle: "Mesothelioma",
    title: "A roofer's bloody effusion", teaser: "A 68-year-old who spent his working life fixing roofing sheets in India has a large one-sided bloody effusion. Cytology is negative. The consultant must get the diagnosis without endless taps, be honest about what treatment can do, and record the exposure that caused it.", specialty: "Respiratory Medicine / Oncology", hue: 215, level: 3, diff: 5, band: 6,
    badge: "Ask About Asbestos", diagnosis: "Epithelioid pleural mesothelioma (asbestos exposure)",
    patient: "Man, 68 years, retired roofer", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { RR: "26", SpO2: "91%", Pulse: "100", Temp: "36.9 °C" }, start: 65, target: 135,
    decay: { grace: 130, every: 12, drop: 2, why: "The effusion keeps reaccumulating and he grows more breathless." },
    objectives: [
      { t: "Take the occupational history and exclude TB", stages: [3, 4] },
      { t: "Get a tissue diagnosis despite negative cytology", stages: [5, 6] },
      { t: "Control the effusion and plan treatment honestly", stages: [7, 8, 9] },
      { t: "Palliate and document exposure", stages: [10, 11] }
    ],
    pitfalls: [
      { id: "no-occ", t: "Not taking an occupational history." },
      { id: "cytology-trust", t: "Trusting negative cytology." },
      { id: "repeat-taps", t: "Repeated taps without a plan." },
      { id: "all-tb", t: "Treating every exudate as TB." }
    ],
    intro: "<p>A <b>68-year-old retired roofer</b> has <b>3 months of breathlessness and dull left chest pain</b>. Chest X-ray shows a <b>large left effusion</b>. He worked for 25 years fixing roofing sheets on construction sites in India.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Work history (decades back)", a: "<b>25 years cutting and fixing asbestos-cement roofing sheets</b>, ending 30 years ago.", k: "key", min: 1, why: "Asbestos causes mesothelioma 30–50 years later.", sec: "overview" },
        { t: "TB symptoms and contacts", a: "No night sweats or fever; no TB contact.", k: "key", min: 1, why: "TB pleurisy is common in Bhutan and must be excluded.", sec: "ddx" },
        { t: "Smoking", a: "Smoked 20 years.", k: "ok", min: 1, why: "Smoking does not add to mesothelioma risk but matters for lung cancer.", sec: "glance" },
        { t: "Pain character", a: "<b>Dull, constant, non-pleuritic</b> chest pain.", k: "key", min: 1, why: "Dull non-pleuritic pain is typical.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest", a: "<b>Stony dull left base</b>, absent breath sounds.", k: "key", min: 1, why: "Signs of a large effusion.", sec: "presentation" },
        { t: "Weight and general state", a: "Thin; no clubbing; no nodes.", k: "ok", min: 1, why: "Weight loss and fever are uncommon early.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Pleural aspiration: cytology, ADA, AFB, culture, biochemistry", tier: 2, tat: 120, a: "<b>Blood-stained exudate; cytology negative; ADA low; AFB negative.</b>", k: "key", why: "Exclude TB; cytology is usually non-diagnostic in mesothelioma.", sec: "invest" },
        { t: "CT chest", tier: 3, tat: 120, a: "<b>Nodular pleural thickening encasing the left lung</b>; calcified plaques.", k: "key", why: "Nodular pleural rind suggests mesothelioma.", sec: "invest" },
        { t: "Thoracoscopic pleural biopsy", tier: 3, tat: 120, a: "<b>Epithelioid mesothelioma</b> on immunohistochemistry.", k: "key", why: "Biopsy is usually needed for diagnosis.", sec: "invest" },
        { t: "Repeat cytology three more times", tier: 2, tat: 120, a: "Negative each time.", k: "low", why: "Cytology is usually non-diagnostic; repeating it wastes time.", sec: "pearls" }
      ] },
      { type: "choose", tag: "History", q: "Why was the work history the most important question?", sec: "pearls",
        teach: "Ask every patient with a one-sided effusion or pleural thickening about past asbestos work — construction, roofing sheets, insulation, brake linings, work abroad — decades back. It matters for diagnosis and compensation.",
        options: [
          { t: "Asbestos exposure decades ago points to mesothelioma and matters for compensation", ok: true, why: "Mesothelioma appears 30–50 years after asbestos exposure.", ref: "Merck 2026" },
          { t: "It was not relevant", ok: false, harm: 15, pit: "no-occ", why: "Occupational history is central." },
          { t: "Only recent exposure matters", ok: false, harm: 15, pit: "no-occ", why: "Latency is 30–50 years, so old exposure is what counts." },
          { t: "It only matters for lung cancer", ok: false, harm: 10, why: "Asbestos is the main cause of mesothelioma." }
        ] },
      { type: "choose", tag: "TB?", q: "A colleague wants to start TB treatment for the exudate.", sec: "ddx",
        teach: "TB pleurisy (younger, fever, lymphocytic exudate, high ADA) is common in Bhutan, but do not treat every exudate as TB — biopsy if not settling or atypical.",
        options: [
          { t: "No: low ADA, negative AFB and nodular pleura need a biopsy, not empirical TB treatment", ok: true, why: "The picture does not fit TB.", ref: "Chapter" },
          { t: "Start TB treatment and reassess in 2 months", ok: false, harm: 20, pit: "all-tb", why: "Two months of empirical TB treatment would delay the cancer diagnosis." },
          { t: "Antibiotics for empyema", ok: false, harm: 15, why: "There is no fever and no pus, so this is not empyema." },
          { t: "Steroids for pleurisy", ok: false, harm: 15, why: "A bloody exudate with nodular pleura needs a tissue diagnosis, not steroids." }
        ] },
      { type: "choose", tag: "Cytology", q: "Cytology is negative. Is mesothelioma excluded?", sec: "invest",
        teach: "Pleural fluid cytology is usually non-diagnostic; thoracoscopic pleural biopsy with immunohistochemistry is usually needed.",
        options: [
          { t: "No: cytology is usually non-diagnostic — thoracoscopic biopsy", ok: true, why: "Biopsy gives the diagnosis.", ref: "Merck 2026" },
          { t: "Yes: negative cytology excludes it", ok: false, harm: 20, pit: "cytology-trust", why: "Cytology misses most mesotheliomas." },
          { t: "Repeat cytology until positive", ok: false, harm: 15, pit: "repeat-taps", why: "Repeated cytology wastes time." },
          { t: "Tumour markers instead of biopsy", ok: false, harm: 10, why: "Histology with immunohistochemistry is needed; markers cannot replace it." }
        ] },
      { type: "choose", tag: "Diagnosis", q: "Biopsy: epithelioid mesothelioma.", sec: "overview",
        teach: "Epithelioid (about 60%) has a better outlook than sarcomatoid or mixed. Median survival about 6–18 months; 5-year about 10%.",
        options: [
          { t: "Epithelioid pleural mesothelioma (the subtype with the better outlook)", ok: true, why: "Histology defines type and prognosis.", ref: "Merck 2026" },
          { t: "Benign asbestos pleural effusion", ok: false, harm: 20, why: "The biopsy shows malignant mesothelioma, not a benign effusion." },
          { t: "Metastatic adenocarcinoma", ok: false, harm: 10, why: "Immunohistochemistry shows mesothelioma." },
          { t: "Lung cancer", ok: false, harm: 10, why: "The tumour is pleural mesothelioma." }
        ] },
      { type: "choose", tag: "Effusion", q: "The effusion keeps returning after each tap.", sec: "manage",
        teach: "Effusion control: therapeutic aspiration, chest drain, and pleurodesis (chest tube or thoracoscopic) or a long-term drain — not repeated taps without a plan.",
        options: [
          { t: "Pleurodesis (or a long-term drain)", ok: true, why: "A definitive plan avoids repeated taps.", ref: "Merck 2026" },
          { t: "Tap every week indefinitely", ok: false, harm: 15, pit: "repeat-taps", why: "Repeated taps cause discomfort and infection." },
          { t: "Diuretics", ok: false, harm: 15, why: "Diuretics do not control a malignant effusion." },
          { t: "Leave it", ok: false, harm: 20, why: "He is breathless, so the effusion needs a definitive plan." }
        ] },
      { type: "choose", tag: "Treatment", q: "He asks what treatment could do. He is fit; treatment would mean going abroad.", sec: "manage",
        teach: "Nivolumab + ipilimumab: median overall survival 18.1 vs 14.1 months with chemotherapy (CheckMate 743). Cisplatin + pemetrexed (with folic acid and vitamin B12): 12.1 vs 9.3 months. Neither is on the NEML. Discuss prognosis honestly.",
        options: [
          { t: "Explain honestly: immunotherapy or chemotherapy abroad can extend life by months, not cure", ok: true, why: "Honest information lets him choose.", ref: "NCI PDQ 2025" },
          { t: "Promise cure with surgery", ok: false, harm: 25, why: "Surgery is only for selected early disease, and cure is unlikely." },
          { t: "Say nothing can be done", ok: false, harm: 15, why: "Systemic treatment and palliation both help." },
          { t: "Pemetrexed without folic acid and B12", ok: false, harm: 20, why: "Supplements reduce toxicity." }
        ] },
      { type: "choose", tag: "Frail?", q: "If he were frail and unfit for systemic treatment?", sec: "populations",
        teach: "Elderly or frail: symptom-focused care may be best; early palliative care referral.",
        options: [
          { t: "Symptom-focused care with early palliative referral", ok: true, why: "Comfort and breathlessness control matter most.", ref: "Chapter" },
          { t: "Intensive chemotherapy regardless", ok: false, harm: 20, why: "Treatment is matched to fitness." },
          { t: "No palliative referral until terminal", ok: false, harm: 15, why: "Late referral leaves symptoms uncontrolled." },
          { t: "Extrapleural pneumonectomy", ok: false, harm: 25, why: "Radical surgery is not appropriate for a frail patient." }
        ] },
      { type: "choose", tag: "Pain", q: "Months later he has severe chest wall pain.", sec: "scenarios",
        teach: "Severe chest wall pain: opioids (morphine on NEML) and palliative radiotherapy.",
        options: [
          { t: "Regular morphine and palliative radiotherapy", ok: true, why: "Chest wall invasion causes severe pain needing both.", ref: "Chapter" },
          { t: "Paracetamol only", ok: false, harm: 15, why: "Severe pain needs opioids." },
          { t: "Avoid morphine because of breathlessness", ok: false, harm: 15, why: "Morphine also eases breathlessness." },
          { t: "Surgery to remove the chest wall tumour", ok: false, harm: 20, why: "Not appropriate in advanced disease." }
        ] },
      { type: "choose", tag: "Compensation", q: "His son asks about compensation from his former employer.", sec: "scenarios",
        teach: "Document the exposure history clearly; inform about occupational health and compensation routes.",
        options: [
          { t: "Document the exposure history and refer to occupational health/compensation advice", ok: true, why: "Clear documentation supports the family's claim.", ref: "Chapter" },
          { t: "It is not the doctor's business", ok: false, harm: 10, pit: "no-occ", why: "Documenting exposure is part of care." },
          { t: "Advise suing the hospital", ok: false, harm: 10, why: "The exposure was occupational." },
          { t: "Say exposure cannot be proven", ok: false, harm: 10, why: "A clear history is strong evidence." }
        ] }
    ],
    debrief: "<ul><li>One-sided bloody effusion or pleural thickening: ask about asbestos decades back.</li><li>Exclude TB (ADA, AFB, culture), but do not treat every exudate as TB.</li><li>Cytology is usually negative: thoracoscopic biopsy with immunohistochemistry.</li><li>Recurrent effusion: pleurodesis or long-term drain, not repeated taps.</li><li>Nivolumab + ipilimumab (18.1 vs 14.1 months) or cisplatin + pemetrexed with folic acid and B12 — abroad; honest prognosis.</li><li>Early palliative care; morphine and radiotherapy for pain; document exposure for compensation.</li></ul>"
  });

  /* ===================== 5. Neuroendocrine tumours: flushing, crisis prevention and the hypoglycaemic man ===================== */
  add({
    id: "net-flushing-liver-58", chapter: "neuroendocrine-tumours", chapterTitle: "Neuroendocrine Tumours (Carcinoid, Insulinoma, Gastrinoma)",
    title: "Flushing, diarrhoea and a big liver", teaser: "A 58-year-old woman flushes red several times a day, has watery diarrhoea and an enlarged liver. She needs a liver biopsy. Without the right drug beforehand, the biopsy itself could trigger a crisis — and adrenaline would make it worse.", specialty: "Endocrinology / Oncology", hue: 320, level: 3, diff: 5, band: 6,
    badge: "Octreotide Before the Needle", diagnosis: "Metastatic small-intestine (ileal) neuroendocrine tumour with carcinoid syndrome",
    patient: "Woman, 58 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Pulse: "96", BP: "118/72", Temp: "36.8 °C", SpO2: "97%" }, start: 70, target: 136,
    decay: { grace: 131, every: 15, drop: 2, why: "Diarrhoea and flushing persist and the heart valves keep scarring." },
    objectives: [
      { t: "Recognise carcinoid syndrome and test correctly", stages: [3, 4] },
      { t: "Prevent and treat carcinoid crisis", stages: [5, 6] },
      { t: "Control the disease and look for heart involvement", stages: [7, 8] },
      { t: "Diagnose insulinoma and gastrinoma correctly", stages: [9, 10, 11] }
    ],
    pitfalls: [
      { id: "no-diet", t: "Measuring 5-HIAA without diet preparation." },
      { id: "no-octreotide", t: "A procedure without octreotide cover in carcinoid syndrome." },
      { id: "adrenaline-crisis", t: "Treating crisis hypotension with adrenaline or calcium." },
      { id: "gastrin-ppi", t: "Interpreting gastrin while on a PPI without care." }
    ],
    intro: "<p>A <b>58-year-old woman</b> has had <b>episodes of red flushing of the face and neck</b> and <b>watery diarrhoea</b> for 8 months. She was told it was menopause. Her liver is enlarged.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Flushing and diarrhoea", a: "<b>Head-and-neck flushing several times a day; watery diarrhoea with cramps.</b>", k: "key", min: 1, why: "Flushing and diarrhoea are the main features of carcinoid syndrome.", sec: "presentation" },
        { t: "Wheeze, breathlessness, ankle swelling", a: "Mild ankle swelling; occasional wheeze.", k: "key", min: 1, why: "Wheeze and right heart failure occur in carcinoid syndrome.", sec: "presentation" },
        { t: "Diet and medicines", a: "Eats bananas and tomatoes daily; no regular drugs.", k: "key", min: 1, why: "Serotonin-rich foods distort 5-HIAA results.", sec: "invest" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Abdomen", a: "<b>Enlarged, nodular liver.</b>", k: "key", min: 1, why: "Carcinoid syndrome usually means liver metastases.", sec: "patho" },
        { t: "Heart", a: "<b>Pansystolic murmur at the left sternal edge</b>; raised JVP.", k: "key", min: 1, why: "Tricuspid regurgitation suggests carcinoid heart disease.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "24-h urine 5-HIAA after 3 days avoiding serotonin-rich foods", tier: 3, tat: 120, a: "<b>Markedly raised (well over 50 mg/day).</b>", k: "key", why: "Syndrome usually gives >50 mg/day; diet preparation avoids false results.", sec: "invest" },
        { t: "CT abdomen", tier: 3, tat: 120, a: "<b>Ileal mass with mesenteric nodes; multiple liver metastases.</b>", k: "key", why: "Locates the primary and liver disease.", sec: "invest" },
        { t: "Echocardiogram", tier: 3, tat: 120, a: "<b>Thickened tricuspid valve with regurgitation.</b>", k: "key", why: "Carcinoid heart disease affects over a third.", sec: "invest" },
        { t: "Chromogranin A", tier: 3, tat: 120, a: "Raised.", k: "ok", why: "Adds sensitivity with 5-HIAA.", sec: "invest" },
        { t: "5-HIAA collected without stopping bananas and tomatoes", tier: 3, tat: 120, a: "Uninterpretable.", k: "low", why: "Diet must be avoided for 3 days first.", sec: "pearls" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Carcinoid syndrome (flushing, diarrhoea, wheeze, right-heart valve disease) usually means liver metastases, because the liver normally inactivates serotonin. The small-intestine (ileal) NET is the commonest cause.",
        options: [
          { t: "Metastatic ileal neuroendocrine tumour with carcinoid syndrome and heart disease", ok: true, why: "High 5-HIAA, ileal mass, liver metastases and tricuspid disease fit.", ref: "Merck 2026" },
          { t: "Menopausal flushing", ok: false, harm: 20, why: "Menopause does not cause diarrhoea, a nodular liver or high 5-HIAA." },
          { t: "Irritable bowel syndrome", ok: false, harm: 20, why: "IBS has no flushing or liver mass." },
          { t: "Anaphylaxis", ok: false, harm: 15, why: "Recurrent stereotyped flushing over months with high 5-HIAA is not anaphylaxis." }
        ] },
      { type: "choose", tag: "Diet", q: "Why did the first 5-HIAA need repeating?", sec: "pearls",
        teach: "Avoid bananas, tomatoes, plums, avocado, pineapple, eggplant and walnuts for 3 days, and stop guaifenesin, methocarbamol and phenothiazines, before 24-h urine 5-HIAA.",
        options: [
          { t: "Serotonin-rich foods distort the result; avoid them for 3 days first", ok: true, why: "Diet preparation prevents false results.", ref: "Merck 2026" },
          { t: "It did not need repeating", ok: false, harm: 10, pit: "no-diet", why: "The collection was not prepared." },
          { t: "A blood 5-HIAA is always better", ok: false, harm: 10, why: "The 24-h urine test is the one described." },
          { t: "Only chromogranin matters", ok: false, harm: 10, why: "5-HIAA is the main test for the syndrome." }
        ] },
      { type: "choose", tag: "Biopsy", q: "She needs a liver biopsy for histology. What must be given first?", sec: "manage",
        teach: "Carcinoid crisis can be triggered by anaesthesia, surgery or radiological procedures: give octreotide before any procedure (short-acting octreotide is on the NEML).",
        options: [
          { t: "Octreotide before the biopsy", ok: true, why: "Octreotide prevents carcinoid crisis during procedures.", ref: "NCI PDQ 2025" },
          { t: "Nothing special", ok: false, harm: 25, pit: "no-octreotide", why: "Procedures can trigger a crisis." },
          { t: "Adrenaline ready as the main prevention", ok: false, harm: 20, pit: "adrenaline-crisis", why: "Catecholamines worsen crisis." },
          { t: "Cancel the biopsy forever", ok: false, harm: 10, why: "Histology is needed; give octreotide cover." }
        ] },
      { type: "choose", tag: "Crisis", q: "During a different patient's procedure, BP falls to 70/40 with intense flushing.", sec: "manage",
        teach: "Carcinoid crisis: support with octreotide and plasma; avoid calcium and catecholamines — they worsen it.",
        options: [
          { t: "Octreotide and plasma volume support; avoid adrenaline and calcium", ok: true, why: "Catecholamines and calcium release more mediators.", ref: "NCI PDQ 2025" },
          { t: "Adrenaline infusion", ok: false, harm: 30, pit: "adrenaline-crisis", why: "Catecholamines worsen carcinoid crisis." },
          { t: "IV calcium gluconate", ok: false, harm: 25, pit: "adrenaline-crisis", why: "Calcium is avoided in crisis." },
          { t: "Antihistamine alone", ok: false, harm: 15, why: "Octreotide is the specific treatment." }
        ] },
      { type: "choose", tag: "Control", q: "How are her symptoms and tumour growth controlled?", sec: "manage",
        teach: "Somatostatin analogue (octreotide or lanreotide) first line: short-acting octreotide relieves flushing or diarrhoea in about 70%; octreotide LAR 30 mg every 28 days slows progression (PROMID; not on NEML). Liver-directed therapy, PRRT and others for progressive disease.",
        options: [
          { t: "Octreotide (short-acting on NEML; LAR via referral) and an oncology plan for liver disease", ok: true, why: "Somatostatin analogues control symptoms and slow growth.", ref: "Merck 2026; NCI" },
          { t: "Loperamide alone", ok: false, harm: 15, why: "It does not treat the tumour or flushing." },
          { t: "No treatment: NETs are harmless", ok: false, harm: 20, why: "Untreated disease damages the heart and liver." },
          { t: "Immediate liver transplant", ok: false, harm: 15, why: "Transplant is not first-line care for metastatic NET." }
        ] },
      { type: "choose", tag: "Heart", q: "Why did she need an echocardiogram?", sec: "complications",
        teach: "Carcinoid heart disease (tricuspid and pulmonary valve fibrosis) affects more than a third of patients with the syndrome: echo, cardiology, valve surgery in selected patients.",
        options: [
          { t: "Carcinoid heart disease affects the right-sided valves in over a third", ok: true, why: "Serotonin scars the tricuspid and pulmonary valves.", ref: "NCI PDQ 2025" },
          { t: "Routine for every cancer", ok: false, harm: 10, why: "It is specific to carcinoid syndrome here." },
          { t: "To look for mitral stenosis", ok: false, harm: 10, why: "Right-sided valves are affected." },
          { t: "It was unnecessary", ok: false, harm: 15, why: "She has a murmur and raised JVP." }
        ] },
      { type: "choose", tag: "Hypoglycaemia", q: "A different patient: a man without diabetes found confused after fasting, glucose 2.5 mmol/L.", sec: "scenarios",
        teach: "Take insulin, C-peptide and a drug screen at the time of hypoglycaemia; then a supervised 48–72 h fast. Exogenous insulin gives a low C-peptide; sulfonylureas show on the drug screen.",
        options: [
          { t: "Treat with dextrose, but take insulin, C-peptide and a sulfonylurea screen at the time; then a supervised fast", ok: true, why: "Samples at the time separate insulinoma from insulin or drug misuse.", ref: "Merck 2026" },
          { t: "Glucose and discharge", ok: false, harm: 20, why: "Discharging after glucose misses the cause of the hypoglycaemia." },
          { t: "CT pancreas before any blood tests", ok: false, harm: 10, why: "Biochemistry comes first." },
          { t: "Start metformin", ok: false, harm: 20, why: "He is hypoglycaemic, not diabetic." }
        ] },
      { type: "choose", tag: "Insulinoma", q: "The fast confirms insulinoma; EUS finds a single 1.5 cm lesion.", sec: "manage",
        teach: "Insulinoma: surgery cures about 90%. Before surgery: frequent carbohydrate meals, dextrose for hypoglycaemia; diazoxide (not on NEML) if persistent.",
        options: [
          { t: "Surgical removal; frequent meals and dextrose until then", ok: true, why: "Surgery cures about 90% of insulinomas.", ref: "Merck 2026" },
          { t: "Octreotide for life instead of surgery", ok: false, harm: 15, why: "A localised insulinoma is curable surgically." },
          { t: "Insulin injections", ok: false, harm: 30, why: "He is producing too much insulin." },
          { t: "Fasting to lose weight", ok: false, harm: 25, why: "Fasting triggers hypoglycaemia." }
        ] },
      { type: "choose", tag: "Gastrinoma", q: "A different patient has recurrent jejunal ulcers and diarrhoea, on omeprazole.", sec: "scenarios",
        teach: "Gastrinoma: fasting gastrin >150 in all, >1000 pg/mL with acid hypersecretion diagnostic; PPIs raise gastrin — measure off PPI only if safe; check calcium (MEN1). Treat with omeprazole 40 mg twice daily.",
        options: [
          { t: "Fasting gastrin interpreted with care (off PPI only if safe), calcium for MEN1; omeprazole 40 mg twice daily", ok: true, why: "PPIs raise gastrin; MEN1 is common with gastrinoma.", ref: "Merck 2026" },
          { t: "Gastrin on PPI: high, so gastrinoma confirmed", ok: false, harm: 15, pit: "gastrin-ppi", why: "PPIs raise gastrin falsely." },
          { t: "Stop omeprazole abruptly for a week", ok: false, harm: 20, why: "Stopping can cause severe ulceration; only if safe." },
          { t: "Omeprazole 400 mg twice daily", ok: false, harm: 25, why: "This is ten times the 40 mg twice-daily omeprazole dose." }
        ] }
    ],
    debrief: "<ul><li>Flushing + diarrhoea + big liver: carcinoid syndrome usually means liver metastases.</li><li>24-h urine 5-HIAA after 3 days without serotonin-rich foods; CT; echo for right-sided valve disease.</li><li>Octreotide before ANY procedure; in crisis give octreotide and plasma — never adrenaline or calcium.</li><li>Octreotide (short-acting on NEML) for symptoms and growth; LAR and PRRT via referral.</li><li>Fasting hypoglycaemia: insulin, C-peptide, drug screen at the time; insulinoma surgery cures ~90%.</li><li>Gastrinoma: PPIs raise gastrin; check calcium (MEN1); omeprazole 40 mg BD.</li></ul>"
  });
})();
