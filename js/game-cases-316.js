/* Clinical Quest cases, set 316 (18 Dec 2026): Consultant set 316: dental care in medical patients, dry mouth, burning mouth, parvovirus, plagiocephaly.
   Every finding, threshold and dose below is taken from the named chapter (js/pages/<chapter>.js) and its sources.
   Points a chapter marks NOT VERIFIED are left out. Patient names are left out. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;
  const IMG = {

  };

  /* ===================== 1. Safe dental care for a heart patient ===================== */
  add({
    id: "dental-valve-warfarin-stent", chapter: "systemic-disease-mouth", chapterTitle: "The Mouth in Systemic Disease — and Safe Dental Care for Medical Patients",
    title: "The valve patient with a rotten molar", teaser: "A 46-year-old with a mechanical mitral valve for rheumatic heart disease needs a molar out. He is on warfarin (INR 2.8), and a dentist has told him to stop it for 5 days and has refused to treat him 'because of the heart'. The consultant keeps him safe from bleeding, clots and endocarditis at once — and then fields calls about a new stent, an irradiated jaw and a hairy tongue.", specialty: "Medicine / Oral Medicine", hue: 200, level: 3, diff: 5, band: 6,
    badge: "Don't Stop, Don't Refuse", diagnosis: "Dental extraction in a patient with a mechanical valve on warfarin",
    patient: "Man, 46 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "132/82", Pulse: "78 irregular", INR: "2.8", Temp: "36.8 °C" }, start: 75, target: 43,
    decay: { grace: 38, every: 15, drop: 2, why: "A dental abscess in a valve patient risks endocarditis." },
    objectives: [
      { t: "Plan extraction without stopping warfarin", stages: [3, 4] },
      { t: "Prevent endocarditis and adrenaline harm", stages: [5, 6] },
      { t: "Handle stents and irradiated jaws safely", stages: [7, 8] },
      { t: "Read the mouth for systemic disease", stages: [9] }
    ],
    pitfalls: [
      { id: "stop-warfarin", t: "Stopping warfarin for an outpatient extraction with stable INR." },
      { id: "refuse-dental", t: "Avoiding dental care in valve patients." },
      { id: "stop-clopidogrel", t: "Stopping clopidogrel for an extraction." },
      { id: "extract-irradiated", t: "Extracting after jaw radiotherapy." }
    ],
    intro: "<p>A <b>46-year-old man</b> with a <b>mechanical mitral valve</b> (rheumatic heart disease) and atrial fibrillation needs an <b>infected lower molar removed</b>. He takes <b>warfarin, INR 2.8</b>. A dentist told him to <b>stop warfarin for 5 days</b> — and another refused to treat him 'because of the heart'.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Anticoagulation and INR stability", a: "<b>Warfarin for 8 years; INR stable 2.5–3.0.</b>", k: "key", min: 1, why: "A stable INR below 4 allows extraction without stopping.", sec: "glance" },
        { t: "Valve and endocarditis history", a: "<b>Mechanical mitral valve; no previous endocarditis.</b>", k: "key", min: 1, why: "Prosthetic valves are high endocarditis risk.", sec: "manage" },
        { t: "Other heart issues", a: "No recent MI or stent; BP controlled.", k: "key", min: 1, why: "Recent MI/stent or very high BP would defer elective work.", sec: "manage" },
        { t: "Jaw radiotherapy, bisphosphonates", a: "None.", k: "ok", min: 1, why: "These change extraction risk.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine him.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth", a: "<b>Carious lower molar with a small abscess; gums bleed slightly.</b>", k: "key", min: 1, why: "Chronic dental infection is an endocarditis source.", sec: "pearls" },
        { t: "BP before anaesthetic", a: "132/82.", k: "ok", min: 1, why: "BP is checked before adrenaline-containing anaesthetic.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "INR before the procedure", tier: 2, tat: 30, a: "<b>2.8.</b>", k: "key", why: "Confirms a stable INR below 4.", sec: "glance" },
        { t: "Stop warfarin 5 days before", tier: 1, tat: 5, a: "—", k: "harm", why: "Stopping warfarin risks valve thrombosis and stroke.", sec: "glance" },
        { t: "FBC", tier: 2, tat: 60, a: "Normal platelets.", k: "ok", why: "Excludes thrombocytopenia.", sec: "invest" }
      ] },
      { type: "choose", tag: "Warfarin", q: "Should he stop warfarin for the extraction?", sec: "glance",
        teach: "Do not stop warfarin for outpatient extraction with a stable INR <4; use local haemostasis. Keep aspirin/clopidogrel. Mechanical valve, INR 2.8, needs extraction: continue warfarin; local haemostasis; endocarditis prophylaxis.",
        options: [
          { t: "No: continue warfarin (stable INR 2.8) and use local haemostasis", ok: true, why: "Thrombosis risk outweighs manageable bleeding.", ref: "Merck 2026" },
          { t: "Stop warfarin for 5 days", ok: false, harm: 25, pit: "stop-warfarin", why: "Stopping risks valve thrombosis and stroke." },
          { t: "Give vitamin K to reverse it", ok: false, harm: 25, pit: "stop-warfarin", why: "Reversal is unnecessary and dangerous." },
          { t: "Switch to aspirin for a week", ok: false, harm: 20, pit: "stop-warfarin", why: "Aspirin does not protect a mechanical valve." }
        ] },
      { type: "choose", tag: "Refusal", q: "One dentist refused to treat him. Why is that harmful?", sec: "pearls",
        teach: "Avoiding dental care in valve patients leaves chronic infection → endocarditis. Rheumatic heart disease patients with prosthetic valves should never be denied dental care; complete dental care before valve surgery.",
        options: [
          { t: "Untreated dental infection is itself an endocarditis risk; he must be treated with precautions", ok: true, why: "Avoidance is more dangerous than careful treatment.", ref: "Merck 2026" },
          { t: "Refusal is safest for valve patients", ok: false, harm: 25, pit: "refuse-dental", why: "Chronic infection seeds the valve." },
          { t: "Antibiotics forever instead of treatment", ok: false, harm: 15, why: "The infected tooth must be dealt with." },
          { t: "Wait until symptoms are severe", ok: false, harm: 20, pit: "refuse-dental", why: "Delay increases endocarditis risk." }
        ] },
      { type: "choose", tag: "Endocarditis", q: "What about endocarditis prophylaxis?", sec: "manage",
        teach: "Endocarditis high risk (prosthetic valves, previous endocarditis): prophylaxis before procedures that make gums bleed. Amoxicillin per AHA/ESC regimen. Joint replacements: routine prophylaxis not recommended.",
        options: [
          { t: "Yes: antibiotic prophylaxis before the extraction (prosthetic valve)", ok: true, why: "Prosthetic valves are high risk for endocarditis.", ref: "Merck 2026" },
          { t: "No prophylaxis for any valve patient", ok: false, harm: 20, why: "Prosthetic valves need prophylaxis." },
          { t: "Two weeks of antibiotics afterwards instead", ok: false, harm: 10, why: "Prophylaxis is given before the procedure." },
          { t: "Prophylaxis only for joint replacements", ok: false, harm: 15, why: "Routine prophylaxis for joints is not recommended; valves are." }
        ] },
      { type: "choose", tag: "Adrenaline", q: "How much adrenaline in local anaesthetic for a cardiac patient? (Bhutan cartridges are 1:80,000.)", sec: "drugs",
        teach: "Adrenaline ≤0.04 mg in cardiac patients (2 cartridges of 1:100,000); healthy max 0.2 mg per visit. Bhutanese cartridges are 1:80,000 — each contains more adrenaline, so count carefully. No adrenaline if BP >200/115, uncontrolled arrhythmia, unstable angina, recent MI/stroke, uncontrolled hyperthyroidism, phaeochromocytoma.",
        options: [
          { t: "Keep total adrenaline ≤0.04 mg — fewer than 2 Bhutanese 1:80,000 cartridges", ok: true, why: "Each 1:80,000 cartridge holds more adrenaline than 1:100,000.", ref: "Merck 2026" },
          { t: "Up to 0.2 mg as for healthy patients", ok: false, harm: 20, why: "Cardiac patients are limited to 0.04 mg." },
          { t: "As many cartridges as needed", ok: false, harm: 20, why: "Excess adrenaline causes arrhythmia and ischaemia." },
          { t: "Adrenaline is irrelevant in AF", ok: false, harm: 15, why: "Arrhythmia makes limits more important." }
        ] },
      { type: "choose", tag: "Stent", q: "A different patient has toothache 3 weeks after a drug-eluting stent, on aspirin and clopidogrel.", sec: "scenarios",
        teach: "Recent stent: elective care after 6 months (drug-eluting) or 4–6 weeks (MI/bare-metal); urgent care only, with cardiology; keep antiplatelets. Stopping clopidogrel risks stent thrombosis.",
        options: [
          { t: "Urgent care only, with cardiology; keep both antiplatelets", ok: true, why: "Stent thrombosis is a greater risk than bleeding.", ref: "Merck 2026" },
          { t: "Stop clopidogrel for a week and extract", ok: false, harm: 30, pit: "stop-clopidogrel", why: "Risks fatal stent thrombosis." },
          { t: "Full elective treatment plan now", ok: false, harm: 15, why: "Elective work waits 6 months after a drug-eluting stent." },
          { t: "Refuse all treatment for 6 months", ok: false, harm: 15, why: "Urgent problems still need care." }
        ] },
      { type: "choose", tag: "Irradiated jaw", q: "A head and neck cancer survivor (mandible 70 Gy) has a painful lower tooth.", sec: "scenarios",
        teach: "Avoid extraction after jaw radiotherapy (>65 Gy mandible) — root canal and reduce crown; hyperbaric oxygen 10–20 sessions if extraction is unavoidable. Do dental work before radiotherapy. Osteoradionecrosis is catastrophic.",
        options: [
          { t: "Avoid extraction: root canal and crown reduction; HBO if extraction unavoidable", ok: true, why: "Extraction risks osteoradionecrosis.", ref: "Merck 2026" },
          { t: "Extract it today", ok: false, harm: 25, pit: "extract-irradiated", why: "Extraction after radiation risks osteoradionecrosis." },
          { t: "Antibiotics only, forever", ok: false, harm: 15, why: "The tooth needs definitive treatment." },
          { t: "Leave it untreated", ok: false, harm: 15, why: "Infection in irradiated bone is dangerous." }
        ] },
      { type: "choose", tag: "Mouth clues", multi: true, q: "Which oral findings point to systemic disease? Select all that apply.", sec: "overview",
        teach: "Smooth tongue → iron deficiency; magenta tongue → B12; dark patches → Addison; grey gum line → lead; white vertical folds on the side of the tongue (hairy leukoplakia) → HIV; cobblestone gums → Crohn; gum overgrowth → phenytoin, ciclosporin, calcium-channel blockers.",
        options: [
          { t: "Hairy leukoplakia → test for HIV", ok: true, why: "It signals progressing HIV.", ref: "Merck 2026" },
          { t: "Smooth atrophic tongue → iron deficiency", ok: true, why: "Atrophic glossitis reflects iron deficiency." },
          { t: "Gum overgrowth on phenytoin or nifedipine", ok: true, why: "These drugs cause gingival enlargement." },
          { t: "A normal tongue means no systemic disease", ok: false, harm: 10, why: "Many conditions have no oral sign." }
        ] }
    ],
    debrief: "<ul><li>Warfarin with stable INR <4: don't stop for outpatient extraction — local haemostasis. Never stop clopidogrel after a stent.</li><li>Never deny dental care to valve patients — chronic infection causes endocarditis; give prophylaxis for prosthetic valves.</li><li>Adrenaline ≤0.04 mg in cardiac patients; Bhutan's 1:80,000 cartridges contain more per cartridge.</li><li>Recent drug-eluting stent: urgent care only for 6 months, with cardiology. Irradiated mandible: avoid extraction (root canal; HBO if unavoidable).</li><li>Read the mouth: hairy leukoplakia → HIV; smooth tongue → iron; gum overgrowth → drugs.</li></ul>"
  });

  /* ===================== 2. Dry mouth: blame the drugs, not age ===================== */
  add({
    id: "xerostomia-78-amitriptyline-caries", chapter: "xerostomia", chapterTitle: "Xerostomia (Dry Mouth)",
    title: "Sore dentures and rotting roots at 78", teaser: "A 78-year-old woman's mouth is so dry her dentures hurt and her remaining teeth are decaying at the gum line. She takes amitriptyline, chlorpheniramine and furosemide and sucks sweets to make saliva. Her family says it is old age. The consultant reviews every medicine, protects the teeth, and spots the woman whose dry mouth comes with gritty eyes.", specialty: "Geriatrics / Oral Medicine", hue: 45, level: 3, diff: 5, band: 6,
    badge: "Blame the Drugs, Not Age", diagnosis: "Drug-induced xerostomia with root caries and denture candidiasis",
    patient: "Woman, 78 years", setting: "District hospital, Punakha",
    vitals: { BP: "122/70", Pulse: "74", "Spit test": "0.1 mL/min", Temp: "36.6 °C" }, start: 75, target: 23,
    decay: { grace: 18, every: 15, drop: 2, why: "Rampant caries and candidiasis progress while dryness continues." },
    objectives: [
      { t: "Find the cause of the dry mouth", stages: [3] },
      { t: "Remove or change offending drugs", stages: [4, 5] },
      { t: "Protect teeth and treat candidiasis", stages: [6, 7] },
      { t: "Recognise Sjögren and other causes", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "blame-age", t: "Blaming age for dry mouth." },
      { id: "antihistamine", t: "Antihistamine for mouth discomfort." },
      { id: "sugary-sweets", t: "Sugary sweets to stimulate saliva." },
      { id: "miss-sjogren", t: "Missing Sjögren." }
    ],
    intro: "<p>A <b>78-year-old woman</b> has a <b>very dry mouth</b>. Her <b>dentures are sore</b> and her remaining teeth are <b>decaying at the gum line</b>. She takes <b>amitriptyline</b> for sleep, <b>chlorpheniramine</b> for itch and <b>furosemide</b>. She <b>sucks sugary sweets</b> all day to make saliva. Her family says it is old age.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Medicines", a: "<b>Amitriptyline, chlorpheniramine, furosemide — dryness began after amitriptyline was started.</b>", k: "key", min: 1, why: "Anticholinergic drugs are the commonest cause.", sec: "glance" },
        { t: "Habits", a: "<b>Sucks sugary sweets all day.</b>", k: "key", min: 1, why: "Sugar with dry mouth causes rampant caries.", sec: "pearls" },
        { t: "Dry eyes, joints, rash", a: "No dry eyes or joint pains.", k: "key", min: 1, why: "These would suggest Sjögren.", sec: "presentation" },
        { t: "Diabetes symptoms, mouth breathing", a: "No thirst or polyuria; dryness all day, not just on waking.", k: "ok", min: 1, why: "Other causes of dry mouth.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth", a: "<b>Dry sticky mucosa; tongue blade sticks to the cheek; red patches under the denture; caries at the gum line.</b>", k: "key", min: 1, why: "Signs of severe xerostomia, candidiasis and root caries.", sec: "presentation" },
        { t: "Salivary glands", a: "No gland swelling; little flow on massage.", k: "ok", min: 1, why: "Gland swelling suggests Sjögren or infiltration.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Spit test (unstimulated whole saliva)", tier: 1, tat: 10, a: "<b>0.1 mL/min.</b>", k: "key", why: "0.1 mL/min is significant xerostomia (normal 0.3–0.4).", sec: "invest" },
        { t: "Glucose", tier: 2, tat: 30, a: "Normal.", k: "ok", why: "Excludes uncontrolled diabetes.", sec: "ddx" },
        { t: "Lip biopsy straight away", tier: 3, tat: 120, a: "—", k: "low", why: "Not needed when a clear drug cause is present.", sec: "invest" }
      ] },
      { type: "choose", tag: "Cause", q: "What is the main cause of her dry mouth?", sec: "glance",
        teach: "Commonest cause: medicines — anticholinergics (tricyclics, antihistamines, antipsychotics), diuretics, opioids. About 20% of older adults have dry mouth — because of medicines, not age itself. No further tests if dryness followed a new drug.",
        options: [
          { t: "Her medicines — amitriptyline, chlorpheniramine and furosemide", ok: true, why: "Anticholinergics and diuretics cause dry mouth.", ref: "Merck 2026" },
          { t: "Old age", ok: false, harm: 20, pit: "blame-age", why: "Dry mouth in older people mostly reflects medicines." },
          { t: "Sjögren disease", ok: false, harm: 10, why: "No dry eyes or joint symptoms; clear drug cause." },
          { t: "Dehydration alone", ok: false, harm: 10, why: "The timing points to the drugs." }
        ] },
      { type: "choose", tag: "Itch drug", q: "She asks for more chlorpheniramine because her mouth feels uncomfortable.", sec: "conflicts",
        teach: "Avoid antihistamines and decongestants in dry mouth — they worsen it. Antihistamine for mouth discomfort worsens dryness.",
        options: [
          { t: "Stop the chlorpheniramine — antihistamines worsen dry mouth", ok: true, why: "Chlorpheniramine is part of the cause of her dryness.", ref: "Merck 2026" },
          { t: "Increase chlorpheniramine", ok: false, harm: 20, pit: "antihistamine", why: "More antihistamine worsens the dryness." },
          { t: "Add a decongestant", ok: false, harm: 15, why: "Decongestants also worsen dryness." },
          { t: "Add another antihistamine at night", ok: false, harm: 20, pit: "antihistamine", why: "Night dryness causes more caries." }
        ] },
      { type: "choose", tag: "Amitriptyline", q: "What about the amitriptyline?", sec: "conflicts",
        teach: "Stop or change offending medicines where possible; SSRIs cause less dryness than tricyclics. If a drug must continue, schedule so peak effect is daytime (night dryness causes more caries); moisten mouth before swallowing tablets.",
        options: [
          { t: "Review it: stop or switch (an SSRI dries less), and review the diuretic", ok: true, why: "Removing the anticholinergic restores flow.", ref: "Merck 2026" },
          { t: "Double it for sleep", ok: false, harm: 15, why: "Worsens dryness and falls risk." },
          { t: "Keep everything unchanged", ok: false, harm: 15, pit: "blame-age", why: "Drug review is the main treatment." },
          { t: "Add a second tricyclic", ok: false, harm: 20, why: "More anticholinergic burden." }
        ] },
      { type: "choose", tag: "Saliva", q: "How should she stimulate saliva instead of sugary sweets?", sec: "manage",
        teach: "Sugar-free sips, xylitol gum, sugarless candy; saliva substitutes (CMC, HEC, glycerin); petroleum jelly on lips and under dentures. Oral pilocarpine is not on the NEML (only eye drops). Sugary sweets cause rampant caries.",
        options: [
          { t: "Sips of water, sugar-free or xylitol gum, petroleum jelly on lips and under dentures", ok: true, why: "Moistens without feeding caries.", ref: "Merck 2026" },
          { t: "Keep sucking sugary sweets", ok: false, harm: 20, pit: "sugary-sweets", why: "Sugar with dry mouth causes rampant caries." },
          { t: "Pilocarpine eye drops by mouth", ok: false, harm: 15, why: "Pilocarpine eye drops are not an oral formulation." },
          { t: "Alcohol-based mouthwash", ok: false, harm: 10, why: "Alcohol mouthwash worsens dryness." }
        ] },
      { type: "choose", tag: "Teeth", multi: true, q: "How do you protect her teeth and treat the mouth? Select all that apply.", sec: "manage",
        teach: "Brush and floss including before bed; fluoride toothpaste twice daily; daily fluoride rinse/gel and nightly trays where available; varnish; more frequent dental cleaning; avoid sugary/acidic food near bedtime. Candidiasis: nystatin 100,000 IU/mL 6-hourly for 7–14 days (STG).",
        options: [
          { t: "Fluoride toothpaste twice daily and early dental review", ok: true, why: "Root caries progress quietly.", ref: "Merck 2026" },
          { t: "Nystatin for the denture candidiasis", ok: true, why: "Red patches under the denture are candidiasis." },
          { t: "No sugary or acidic food near bedtime", ok: true, why: "Night-time sugar causes caries." },
          { t: "No dental referral needed", ok: false, harm: 15, why: "Rampant caries needs dental care." }
        ] },
      { type: "choose", tag: "Sjögren", q: "A different woman, 45, has a dry mouth, gritty eyes and joint pains.", sec: "scenarios",
        teach: "Dry mouth with dry eyes, joints, rash (especially in women) → suspect Sjögren: serology, minor salivary gland (lower lip) biopsy, rheumatology. Missing Sjögren leaves lymphoma risk unmonitored.",
        options: [
          { t: "Suspect Sjögren: serology, lip biopsy and rheumatology", ok: true, why: "Dry mouth with dry eyes and joint pain suggests Sjögren.", ref: "Merck 2026" },
          { t: "Drug-induced: no tests", ok: false, harm: 15, pit: "miss-sjogren", why: "Systemic features need investigation." },
          { t: "Antihistamine for the eyes", ok: false, harm: 15, pit: "antihistamine", why: "Antihistamines worsen dryness of mouth and eyes." },
          { t: "Reassure", ok: false, harm: 15, pit: "miss-sjogren", why: "Sjögren carries lymphoma risk." }
        ] },
      { type: "choose", tag: "Other causes", q: "A young man has severe decay out of proportion to his age and grinds his teeth.", sec: "scenarios",
        teach: "Young man with severe decay out of proportion and bruxism: ask about methamphetamine. Other causes: radiotherapy, HIV, diabetes, mouth breathing (worse on waking).",
        options: [
          { t: "Ask sensitively about methamphetamine use", ok: true, why: "Methamphetamine causes dry mouth, rampant decay and bruxism.", ref: "Merck 2026" },
          { t: "Poor brushing only", ok: false, harm: 10, why: "Decay out of proportion suggests another cause." },
          { t: "Old age", ok: false, harm: 15, pit: "blame-age", why: "He is young, so age cannot explain it." },
          { t: "Extract all teeth", ok: false, harm: 20, why: "Find the cause and protect teeth." }
        ] }
    ],
    debrief: "<ul><li>Dry mouth in older people is usually drugs, not age — anticholinergics (tricyclics, antihistamines), diuretics, opioids.</li><li>Stop antihistamines; switch amitriptyline (SSRIs dry less); review diuretics.</li><li>Sips, xylitol/sugar-free gum, petroleum jelly — never sugary sweets.</li><li>Fluoride toothpaste, dental review, no bedtime sugar; nystatin for denture candidiasis.</li><li>Dry mouth + gritty eyes + joint pain = Sjögren (lip biopsy, rheumatology). Young person with rampant decay + bruxism: ask about methamphetamine.</li></ul>"
  });

  /* ===================== 3. Burning mouth: a normal mouth that hurts ===================== */
  add({
    id: "bms-58-tongue-tip-evening", chapter: "burning-mouth-syndrome", chapterTitle: "Burning Mouth Syndrome",
    title: "Her tongue burns but looks normal", teaser: "A 58-year-old woman's tongue tip has burned every day for 6 months, worse by evening and better when she eats. Three clinics found 'nothing' and one told her it was in her head. The consultant takes the pain seriously, hunts for secondary causes first, and treats what is left — while knowing a visible lesion means a different diagnosis.", specialty: "Oral Medicine", hue: 15, level: 3, diff: 5, band: 6,
    badge: "Normal Mucosa, Real Pain", diagnosis: "Burning mouth syndrome (secondary to iron deficiency excluded; primary BMS)",
    patient: "Woman, 58 years", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { BP: "124/78", Pulse: "72", Pain: "6/10 evening", Mood: "anxious" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Untreated chronic pain worsens mood and function." },
    objectives: [
      { t: "Recognise burning mouth syndrome", stages: [3, 4] },
      { t: "Exclude secondary causes first", stages: [5] },
      { t: "Treat primary BMS sensibly", stages: [6, 7] },
      { t: "Recognise what is not BMS", stages: [8, 9] }
    ],
    pitfalls: [
      { id: "no-bloods", t: "Diagnosing BMS without bloods." },
      { id: "alcohol-wash", t: "Alcohol mouthwash for hygiene." },
      { id: "nothing-wrong", t: "Telling the patient 'nothing is wrong'." },
      { id: "ignore-lesions", t: "Ignoring visible lesions." }
    ],
    intro: "<p>A <b>58-year-old woman</b> has had a <b>burning tongue tip every day for 6 months</b>, mild on waking and <b>worse by evening</b>, <b>eased by eating or drinking</b>. Food tastes metallic. Three clinics found 'nothing'; one said it was in her head. She uses an <b>alcohol mouthwash</b> several times a day.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pattern", a: "<b>Daily for 6 months, more than 2 hours a day; worse by evening; eased by eating.</b>", k: "key", min: 1, why: "Typical burning mouth syndrome pattern.", sec: "glance" },
        { t: "Taste and dryness", a: "<b>Metallic taste; mouth feels dry.</b>", k: "key", min: 1, why: "Dysgeusia and subjective dryness often accompany BMS.", sec: "presentation" },
        { t: "Medicines, menopause, mood", a: "<b>Postmenopausal; anxious; enalapril for BP.</b>", k: "key", min: 1, why: "Menopause and some antihypertensives are linked; mood matters.", sec: "ddx" },
        { t: "Betel quid, heartburn", a: "No doma; occasional heartburn.", k: "ok", min: 1, why: "Doma suggests submucous fibrosis; reflux is a secondary cause.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Mouth", a: "<b>Normal mucosa; no white or red patches; normal mouth opening.</b>", k: "key", min: 1, why: "BMS requires normal mucosa.", sec: "presentation" },
        { t: "Tongue edge, teeth", a: "Slight scalloping of the tongue edge.", k: "ok", min: 1, why: "Scalloping suggests tongue thrusting or clenching.", sec: "ddx" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "FBC, ferritin, B12, folate, zinc, glucose/HbA1c, thyroid", tier: 2, tat: 120, a: "<b>All normal.</b>", k: "key", why: "Excludes deficiencies, diabetes and thyroid disease.", sec: "invest" },
        { t: "Oral swab for candida and salivary flow", tier: 2, tat: 60, a: "No candida; flow normal.", k: "key", why: "Excludes candida and true xerostomia.", sec: "invest" },
        { t: "Remove all dental fillings", tier: 3, tat: 120, a: "—", k: "harm", why: "Only after patch testing; metal allergy is uncommon.", sec: "scenarios" }
      ] },
      { type: "choose", tag: "Pattern", q: "What does this pattern suggest?", sec: "glance",
        teach: "BMS: burning, superficial oral pain daily, >2 h/day, >3 months, with normal oral mucosa and no better explanation; mostly postmenopausal women; worse by evening, relieved by eating.",
        options: [
          { t: "Burning mouth syndrome — once secondary causes are excluded", ok: true, why: "Daily burning with normal mucosa for months in a postmenopausal woman.", ref: "Merck 2026" },
          { t: "It is all in her head", ok: false, harm: 20, pit: "nothing-wrong", why: "The pain is real neuropathic pain." },
          { t: "Oral cancer", ok: false, harm: 10, why: "The mucosa is normal, with no lesion to suggest cancer." },
          { t: "Candidiasis", ok: false, harm: 10, why: "No lesions and the swab is negative." }
        ] },
      { type: "choose", tag: "Explain", q: "How do you explain it to her?", sec: "pearls",
        teach: "Telling the patient 'nothing is wrong' — pain is real and distress grows. Explain nerve pain; CBT; address anxiety and depression.",
        options: [
          { t: "Explain it is real nerve pain in the mouth, common and treatable, even though the mouth looks normal", ok: true, why: "Validation reduces distress.", ref: "Merck 2026" },
          { t: "'Nothing is wrong with you'", ok: false, harm: 20, pit: "nothing-wrong", why: "Distress and distrust grow." },
          { t: "'You need a psychiatrist, not a doctor'", ok: false, harm: 15, why: "It is a neuropathic pain disorder." },
          { t: "'It will spread to cancer'", ok: false, harm: 20, why: "Saying it will become cancer is untrue and frightening." }
        ] },
      { type: "choose", tag: "Secondary", multi: true, q: "Which secondary causes must be excluded before calling it primary BMS? Select all that apply.", sec: "ddx",
        teach: "Exclude B12, folate, iron, zinc deficiency; anaemia; diabetes; thyroid; candida; dry mouth; allergy to foods or dental metals; reflux; medicines (antihypertensives); tongue habits. Diagnosing BMS without bloods misses these.",
        options: [
          { t: "Iron, B12, folate and zinc deficiency", ok: true, why: "Correcting deficiency can cure secondary BMS.", ref: "Merck 2026" },
          { t: "Diabetes and thyroid disease", ok: true, why: "Both are secondary causes." },
          { t: "Candida and true dry mouth", ok: true, why: "Candida and true dry mouth both mimic BMS." },
          { t: "Nothing: diagnose on history alone", ok: false, harm: 20, pit: "no-bloods", why: "Treatable causes would be missed." }
        ] },
      { type: "choose", tag: "Mouthwash", q: "She uses an alcohol mouthwash several times a day 'for hygiene'.", sec: "manage",
        teach: "Self-care: cold drinks, ice chips, sugarless gum; avoid tobacco, spicy or acidic foods, alcohol and alcohol-containing mouthwash. Alcohol mouthwash aggravates burning.",
        options: [
          { t: "Stop it: alcohol mouthwash aggravates burning; use cold drinks and ice chips", ok: true, why: "Removing irritants eases symptoms.", ref: "Merck 2026" },
          { t: "Use it more often", ok: false, harm: 15, pit: "alcohol-wash", why: "More alcohol mouthwash worsens the burning." },
          { t: "Switch to a stronger antiseptic", ok: false, harm: 10, why: "Stronger antiseptic irritants worsen BMS." },
          { t: "Hot spicy food to 'desensitise'", ok: false, harm: 10, why: "Spicy food aggravates burning." }
        ] },
      { type: "choose", tag: "Treatment", q: "Tests are normal: primary BMS. What treatment?", sec: "drugs",
        teach: "Psychological: CBT; address anxiety and depression. Medicines (limited evidence): clonazepam (NEML 0.5 mg) — topical (dissolved in the mouth) or systemic; tricyclic (amitriptyline; worsens dry mouth); gabapentin; alpha-lipoic acid; topical capsaicin. Older adults: clonazepam and tricyclics increase falls.",
        options: [
          { t: "Self-care and CBT, with a trial of clonazepam (NEML), reviewing benefit", ok: true, why: "Combined psychological and neuropathic treatment helps.", ref: "Merck 2026" },
          { t: "Long-term opioids", ok: false, harm: 20, why: "Not a recommended treatment." },
          { t: "Antifungals despite a negative swab", ok: false, harm: 10, why: "No candida was found, so antifungals will not help." },
          { t: "No treatment exists", ok: false, harm: 15, pit: "nothing-wrong", why: "Several treatment options exist for primary BMS." }
        ] },
      { type: "choose", tag: "Not BMS", q: "Another patient has burning plus white patches under her denture.", sec: "scenarios",
        teach: "Burning + white lesions under denture: candida — not BMS; antifungal, denture hygiene. Any visible lesion means another diagnosis (candida, lichen planus, OSMF). Betel chewer with burning on spicy food and tight cheeks: oral submucous fibrosis — refer.",
        options: [
          { t: "Candida, not BMS: antifungal and denture hygiene", ok: true, why: "Visible lesions exclude BMS.", ref: "Merck 2026" },
          { t: "BMS: clonazepam", ok: false, harm: 20, pit: "ignore-lesions", why: "BMS needs normal mucosa; visible patches mean another cause." },
          { t: "Alcohol mouthwash", ok: false, harm: 15, pit: "alcohol-wash", why: "Alcohol mouthwash worsens the burning." },
          { t: "Ignore the patches", ok: false, harm: 20, pit: "ignore-lesions", why: "They point to the real cause." }
        ] },
      { type: "choose", tag: "Doma", q: "A doma chewer has burning with spicy food, blanched cheeks and reduced mouth opening.", sec: "glance",
        teach: "Betel-quid chewers with burning on spicy food may have oral submucous fibrosis — look for blanching and reduced mouth opening; refer.",
        options: [
          { t: "Suspect oral submucous fibrosis: refer, and stop doma", ok: true, why: "Blanching and trismus in a chewer point to OSMF.", ref: "Chapter" },
          { t: "Primary BMS", ok: false, harm: 20, pit: "ignore-lesions", why: "Visible changes exclude BMS." },
          { t: "Reassure and continue doma", ok: false, harm: 20, why: "Oral submucous fibrosis is premalignant; doma must stop." },
          { t: "Antifungal only", ok: false, harm: 10, why: "This is submucous fibrosis, not candida." }
        ] }
    ],
    debrief: "<ul><li>Daily burning >3 months with normal mucosa, worse by evening, eased by eating, in a postmenopausal woman = BMS — but only after excluding secondary causes.</li><li>Bloods (FBC, ferritin, B12, folate, zinc, glucose, thyroid), candida swab, salivary flow, drug review.</li><li>Validate the pain; stop alcohol mouthwash and irritants; cold drinks/ice chips.</li><li>CBT plus clonazepam (NEML), TCA or gabapentin; watch falls in the elderly.</li><li>Any visible lesion = not BMS (candida, lichen planus, OSMF in doma chewers).</li></ul>"
  });

  /* ===================== 4. Slapped cheek at school — and the pregnant teacher ===================== */
  add({
    id: "parvo-pregnant-teacher-outbreak", chapter: "roseola-fifth-disease", chapterTitle: "Roseola & Fifth Disease (Parvovirus B19)",
    title: "Slapped cheeks at school, 14 weeks pregnant", teaser: "A primary teacher at 14 weeks of pregnancy calls: several pupils have bright red cheeks and lacy rashes. The headmaster wants the children sent home. The consultant knows who is actually at risk from parvovirus — the fetus, a child with sickle cell, a toddler mislabelled as drug-allergic — and who is not.", specialty: "Paediatrics / Obstetrics", hue: 0, level: 3, diff: 5, band: 6,
    badge: "Protect the Fetus, Not the Classroom", diagnosis: "Maternal parvovirus B19 infection at 14 weeks after a school outbreak",
    patient: "Woman, 29 years, 14 weeks pregnant", setting: "National referral hospital, Thimphu (JDWNRH)",
    vitals: { Temp: "37.2 °C", BP: "110/70", Pulse: "84", "Fetal heart": "present" }, start: 75, target: 134,
    decay: { grace: 129, every: 15, drop: 2, why: "Fetal anaemia can progress to hydrops within weeks." },
    objectives: [
      { t: "Recognise fifth disease and the real risks", stages: [3, 4] },
      { t: "Test and monitor the pregnancy properly", stages: [5, 6] },
      { t: "Protect children with haemolytic anaemia", stages: [7, 8] },
      { t: "Recognise roseola and avoid false labels", stages: [9] }
    ],
    pitfalls: [
      { id: "exclude-school", t: "Excluding a child with slapped cheek from school." },
      { id: "no-pregnancy-ask", t: "Under-monitoring a pregnancy after parvovirus infection." },
      { id: "sickle-pallor", t: "Ignoring pallor in sickle cell during an outbreak." },
      { id: "drug-allergy-label", t: "Calling the roseola rash a drug allergy." }
    ],
    intro: "<p>A <b>29-year-old primary teacher, 14 weeks pregnant</b>, reports that several pupils have <b>bright red cheeks</b> followed by <b>lacy rashes on the arms</b>. She had a mild cold last week and now has <b>sore finger joints</b>. The headmaster wants all children with rashes sent home.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Exposure and gestation", a: "<b>Classroom outbreak; 14 weeks pregnant.</b>", k: "key", min: 1, why: "Risk to the fetus is highest before 20 weeks.", sec: "populations" },
        { t: "Her symptoms", a: "<b>Mild cold a week ago; painful swollen finger joints now.</b>", k: "key", min: 1, why: "Adult parvovirus often causes arthropathy in women.", sec: "presentation" },
        { t: "Previous immunity", a: "Unknown.", k: "key", min: 1, why: "About half of women are already immune.", sec: "manage" },
        { t: "Pupils with sickle cell or anaemia", a: "One pupil has sickle cell disease.", k: "ok", min: 1, why: "Children with haemolytic anaemia risk aplastic crisis.", sec: "populations" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Joints and skin", a: "Mild swelling of small hand joints; faint lacy rash on forearms.", k: "key", min: 1, why: "Consistent with parvovirus.", sec: "presentation" },
        { t: "Obstetric check", a: "Fetal heart present; uterus size matches dates.", k: "ok", min: 1, why: "Baseline fetal wellbeing.", sec: "invest" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Parvovirus IgM and IgG", tier: 3, tat: 120, a: "<b>IgM positive, IgG positive — recent infection.</b>", k: "key", why: "Confirms maternal infection after exposure.", sec: "invest" },
        { t: "Fetal ultrasound with MCA Doppler", tier: 3, tat: 120, a: "<b>No hydrops; MCA-PSV normal.</b>", k: "key", why: "Detects fetal anaemia (MCA-PSV >1.5 MoM).", sec: "invest" },
        { t: "Screen all pregnant women routinely", tier: 2, tat: 60, a: "—", k: "low", why: "Testing is only after exposure or symptoms.", sec: "conflicts" }
      ] },
      { type: "choose", tag: "School", q: "Should the children with slapped cheek rashes be sent home?", sec: "manage",
        teach: "Parvovirus spreads before the rash; once the rash appears the child is unlikely to be infectious — no need to keep the child out of school. Excluding children is past the infectious stage.",
        options: [
          { t: "No: once the rash appears children are unlikely to be infectious", ok: true, why: "Transmission happens before the rash.", ref: "Dittmer 2024" },
          { t: "Yes: exclude until the rash fades", ok: false, harm: 25, pit: "exclude-school", why: "They are already past the infectious stage." },
          { t: "Close the school", ok: false, harm: 25, pit: "exclude-school", why: "Closing the school is unnecessary once rashes appear." },
          { t: "Give all pupils antibiotics", ok: false, harm: 15, why: "Antibiotics have no role." }
        ] },
      { type: "choose", tag: "Who is at risk", multi: true, q: "Who is truly at risk from this outbreak? Select all that apply.", sec: "populations",
        teach: "Main risks: pregnancy (fetal anaemia, hydrops, miscarriage — highest before 20 weeks); haemolytic anaemia (aplastic crisis); immunocompromised (chronic anaemia). Not asking about pregnant contacts misses fetal hydrops.",
        options: [
          { t: "Pregnant women, especially before 20 weeks", ok: true, why: "Fetal anaemia and hydrops risk.", ref: "Dittmer 2024" },
          { t: "The pupil with sickle cell disease", ok: true, why: "Risk of transient aplastic crisis." },
          { t: "Immunocompromised children or staff", ok: true, why: "The immunocompromised risk chronic parvovirus anaemia." },
          { t: "Healthy children with the rash", ok: false, harm: 10, why: "Healthy children recover without harm." }
        ] },
      { type: "choose", tag: "Pregnancy plan", q: "She has recent infection at 14 weeks. What monitoring?", sec: "manage",
        teach: "If infected: refer to obstetrics for fetal ultrasound every 1–2 weeks for 8–12 weeks. Fetal anaemia (MCA-PSV >1.5 MoM) or hydrops: fetal medicine for intrauterine transfusion (18–35 weeks). Before 20 weeks: miscarriage 13%; transmission 17–33%.",
        options: [
          { t: "Fetal ultrasound with MCA Doppler every 1–2 weeks for 8–12 weeks", ok: true, why: "Detects fetal anaemia early enough for transfusion.", ref: "Dittmer 2024" },
          { t: "One scan at 20 weeks only", ok: false, harm: 25, pit: "no-pregnancy-ask", why: "Anaemia can develop over weeks." },
          { t: "Advise termination", ok: false, harm: 20, why: "Most fetuses are unaffected; monitoring is the plan." },
          { t: "Antiviral treatment", ok: false, harm: 15, why: "No antiviral is effective." }
        ] },
      { type: "choose", tag: "Fetal anaemia", q: "At 20 weeks the MCA-PSV is 1.7 MoM with early hydrops.", sec: "manage",
        teach: "MCA-PSV >1.5 MoM suggests fetal anaemia; with hydrops refer to fetal medicine for intrauterine transfusion (18–35 weeks) — available at referral centres (may need referral abroad).",
        options: [
          { t: "Urgent fetal medicine referral for intrauterine transfusion", ok: true, why: "Fetal anaemia with hydrops needs transfusion.", ref: "Dittmer 2024" },
          { t: "Repeat scan in a month", ok: false, harm: 25, why: "Hydrops can progress to fetal death." },
          { t: "Maternal blood transfusion", ok: false, harm: 15, why: "The fetus needs transfusion, not the mother." },
          { t: "Deliver now at 20 weeks", ok: false, harm: 25, why: "Not viable; transfusion is the treatment." }
        ] },
      { type: "choose", tag: "Sickle cell", q: "The pupil with sickle cell disease is pale and tired; her sibling had slapped cheek.", sec: "scenarios",
        teach: "Child with sickle cell disease, pale and tired, sibling has slapped cheek: Hb and reticulocytes urgently — aplastic crisis = very low reticulocytes; transfuse if severe.",
        options: [
          { t: "Urgent Hb and reticulocyte count; transfuse if severe aplastic crisis", ok: true, why: "Parvovirus stops red-cell production.", ref: "Merck 2026" },
          { t: "Tiredness from the virus: rest at home", ok: false, harm: 30, pit: "sickle-pallor", why: "Aplastic crisis can be severe." },
          { t: "Iron tablets", ok: false, harm: 15, why: "The marrow is temporarily shut down." },
          { t: "Antibiotics", ok: false, harm: 15, why: "This is viral marrow suppression." }
        ] },
      { type: "choose", tag: "Recovery", q: "How do you follow the sickle cell child?", sec: "followup",
        teach: "Haemolytic anaemia: repeat Hb and reticulocytes until recovery. Red-cell production stops for about a week.",
        options: [
          { t: "Repeat Hb and reticulocytes until counts recover", ok: true, why: "Recovery is confirmed by reticulocytes returning.", ref: "Chapter" },
          { t: "No follow-up after one transfusion", ok: false, harm: 15, why: "Counts must be seen to recover." },
          { t: "Bone marrow biopsy", ok: false, harm: 10, why: "Not needed for typical aplastic crisis." },
          { t: "Splenectomy", ok: false, harm: 20, why: "Splenectomy is not indicated for aplastic crisis." }
        ] },
      { type: "choose", tag: "Roseola", q: "A toddler had 4 days of 40 °C fever, was started on amoxicillin, and is now afebrile with a pink rash. The parents were told he is 'allergic to penicillin'.", sec: "scenarios",
        teach: "Roseola (HHV-6B): age 6 months–3 years; high fever 3–7 days, then a pink rash as the fever falls (around day 4). Calling it a drug allergy labels the child allergic for life. Stop any antibiotic started for the fever.",
        options: [
          { t: "Roseola: rash as fever settles — remove the penicillin allergy label", ok: true, why: "The rash timing fits roseola, not allergy.", ref: "Merck 2026" },
          { t: "Penicillin allergy for life", ok: false, harm: 30, pit: "drug-allergy-label", why: "A false label limits future treatment." },
          { t: "Measles: isolate", ok: false, harm: 10, why: "No cough, coryza or conjunctivitis; rash after fever." },
          { t: "Continue amoxicillin", ok: false, harm: 10, why: "Viral illness needs no antibiotic." }
        ] }
    ],
    debrief: "<ul><li>Slapped cheeks then lacy limb rash = parvovirus B19; children are not infectious once the rash appears — no school exclusion.</li><li>At risk: pregnant women (esp. <20 weeks), haemolytic anaemia, immunocompromised.</li><li>Exposed pregnant woman: IgM/IgG; if infected, fetal ultrasound + MCA Doppler every 1–2 weeks for 8–12 weeks; MCA-PSV >1.5 MoM/hydrops → intrauterine transfusion.</li><li>Sickle cell child with pallor: urgent Hb and reticulocytes; transfuse aplastic crisis; repeat until recovery.</li><li>Roseola: rash appears as the fever falls — not a drug allergy.</li></ul>"
  });

  /* ===================== 5. Flat head and a tight neck: back to sleep, treat the neck ===================== */
  add({
    id: "plagio-4mo-right-cmt", chapter: "plagiocephaly-torticollis", chapterTitle: "Flat Head (Positional Plagiocephaly) and Infant Torticollis",
    title: "A flat head and a baby who only looks right", teaser: "A 4-month-old's head is flat on the right side at the back; she always looks to the right. Her grandmother wants her to sleep on her tummy to round the head, and helmets are not available in Bhutan. The consultant keeps her safe from sudden infant death, treats the neck that is causing the head, and checks the sutures and hips nobody looked at.", specialty: "Paediatrics / Physiotherapy", hue: 170, level: 3, diff: 5, band: 6,
    badge: "Back to Sleep, Treat the Neck", diagnosis: "Positional plagiocephaly with right congenital muscular torticollis",
    patient: "Girl, 4 months", setting: "Regional referral hospital, Mongar",
    vitals: { HC: "normal", Weight: "6.2 kg", "Neck rotation": "left 50°, right 85°", Hips: "to check" }, start: 75, target: 76,
    decay: { grace: 71, every: 15, drop: 2, why: "Skull growth slows after the first year; early treatment works best." },
    objectives: [
      { t: "Recognise positional plagiocephaly and its cause", stages: [3, 4] },
      { t: "Exclude craniosynostosis and check hips", stages: [5, 6] },
      { t: "Treat with safe positioning and physiotherapy", stages: [7, 8] },
      { t: "Know helmet and referral limits", stages: [9, 10] }
    ],
    pitfalls: [
      { id: "tummy-sleep", t: "Telling parents to put the baby on the tummy to sleep." },
      { id: "ignore-neck", t: "Treating the head and ignoring the neck." },
      { id: "miss-synostosis", t: "Missing craniosynostosis." },
      { id: "wait-12mo", t: "Waiting until after 12 months." }
    ],
    intro: "<p>A <b>4-month-old girl</b> has a <b>flat patch on the right side of the back of her head</b>. She <b>always lies looking to the right</b>. Her grandmother wants her to <b>sleep on her tummy</b> to round the head; a cousin read about helmets, which are not available in Bhutan.</p>",
    stages: [
      { type: "history", q: "Take the history.", hint: "Each step takes about 1 minute.", items: [
        { t: "Head position since birth", a: "<b>Always turns to the right; flattening noticed at 6 weeks.</b>", k: "key", min: 1, why: "A preferred head position causes positional flattening.", sec: "patho" },
        { t: "Birth and risk factors", a: "First baby; assisted (vacuum) delivery.", k: "key", min: 1, why: "First birth and assisted delivery are risk factors.", sec: "overview" },
        { t: "Sleep position and awake time", a: "<b>Sleeps on her back (correctly); little tummy time; long hours in a bouncer.</b>", k: "key", min: 1, why: "Little tummy time and long bouncer use worsen flattening.", sec: "manage" },
        { t: "Development, vision", a: "Smiling, good head control; no squint noticed.", k: "ok", min: 1, why: "Delay or squint would change the picture.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine her.", hint: "Each step takes about 1 minute.", items: [
        { t: "Head from above", a: "<b>Parallelogram: right occiput flat, right ear and forehead forward; eyes and orbits level; no suture ridge.</b>", k: "key", min: 1, why: "Typical positional plagiocephaly, not craniosynostosis.", sec: "presentation" },
        { t: "Neck", a: "<b>Tight right sternocleidomastoid; head tilts right, chin turns left; rotation to the left reduced.</b>", k: "key", min: 1, why: "Congenital muscular torticollis drives the head position.", sec: "presentation" },
        { t: "Hips", a: "Hip abduction slightly reduced on the right.", k: "key", min: 1, why: "Hip dysplasia is associated with torticollis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Order tests.", items: [
        { t: "Measure cranial diagonals", tier: 1, tat: 10, a: "<b>Diagonal difference 10 mm (mild–moderate).</b>", k: "key", why: "Measurement monitors progress.", sec: "invest" },
        { t: "Hip ultrasound", tier: 2, tat: 60, a: "Mild right hip immaturity.", k: "key", why: "Torticollis is associated with hip dysplasia.", sec: "invest" },
        { t: "CT skull", tier: 3, tat: 120, a: "—", k: "low", why: "Imaging is only for suspected craniosynostosis.", sec: "invest" }
      ] },
      { type: "choose", tag: "Diagnosis", q: "What is the diagnosis?", sec: "overview",
        teach: "Positional plagiocephaly: asymmetric flattening without fused sutures; from above a parallelogram (flat occiput, same-side ear and forehead forward); eyes level. Congenital muscular torticollis: tight SCM, head tilt to the affected side, chin to the other.",
        options: [
          { t: "Positional plagiocephaly caused by right congenital muscular torticollis", ok: true, why: "Parallelogram head with a tight right SCM.", ref: "Jung & Yun 2020" },
          { t: "Craniosynostosis", ok: false, harm: 15, why: "No suture ridge; orbits level." },
          { t: "Hydrocephalus", ok: false, harm: 15, why: "Head circumference is normal." },
          { t: "Normal variant: ignore", ok: false, harm: 15, why: "It needs treatment while the skull is growing." }
        ] },
      { type: "choose", tag: "Tummy sleep", q: "The grandmother wants her to sleep on her tummy.", sec: "pearls",
        teach: "Back to sleep always — never advise front or side sleeping to correct head shape (sudden infant death risk). Tummy time only while awake and supervised.",
        options: [
          { t: "Back to sleep always; tummy time only while awake and supervised", ok: true, why: "Front sleeping raises sudden infant death risk.", ref: "Chapter" },
          { t: "Tummy sleeping at night to round the head", ok: false, harm: 30, pit: "tummy-sleep", why: "Risks sudden infant death." },
          { t: "Side sleeping wedged with pillows", ok: false, harm: 25, why: "Pillows in the cot are a suffocation risk." },
          { t: "A head-shaping pillow in the cot", ok: false, harm: 25, why: "Positioners are a suffocation risk." }
        ] },
      { type: "choose", tag: "Sutures", q: "What feature would instead suggest craniosynostosis?", sec: "ddx",
        teach: "Craniosynostosis: palpable ridge over a fused suture, asymmetric orbits (coronal), trapezoid shape (lambdoid), progressive despite care — imaging (X-ray, CT 3D, suture ultrasound) and surgical referral.",
        options: [
          { t: "A suture ridge, asymmetric orbits or worsening despite care", ok: true, why: "These need imaging and neurosurgical referral.", ref: "Merck 2026" },
          { t: "Any flattening at all", ok: false, harm: 10, pit: "miss-synostosis", why: "Positional flattening is common and benign." },
          { t: "Head tilt", ok: false, harm: 10, why: "Head tilt points to torticollis." },
          { t: "Nothing distinguishes them", ok: false, harm: 15, pit: "miss-synostosis", why: "Orbit symmetry and suture ridges distinguish them." }
        ] },
      { type: "choose", tag: "Hips", q: "Why examine the hips?", sec: "populations",
        teach: "Babies with CMT: examine hips (hip dysplasia is associated); watch for plagiocephaly and facial asymmetry. Hip ultrasound under 6 months.",
        options: [
          { t: "Torticollis is associated with hip dysplasia", ok: true, why: "Both arise from intrauterine positioning.", ref: "APTA 2018" },
          { t: "Not relevant", ok: false, harm: 15, why: "Hip dysplasia may be missed." },
          { t: "Only if she limps", ok: false, harm: 15, why: "Dysplasia must be found before walking." },
          { t: "Hips cause the flat head", ok: false, harm: 10, why: "They are associated, not causal." }
        ] },
      { type: "choose", tag: "Neck", multi: true, q: "What is first-choice treatment for the torticollis? Select all that apply.", sec: "manage",
        teach: "APTA first-choice: passive neck stretches (rotation and side-bending) taught to parents; active range of motion (encourage turning to the tight side with toys, feeding, voice); symmetrical movement; environmental adaptations (cot, car seat, feeding side); parent education. The plagiocephaly will not correct while the neck stays tight.",
        options: [
          { t: "Gentle passive neck stretches taught to the parents", ok: true, why: "Stretching lengthens the tight sternocleidomastoid.", ref: "APTA 2018" },
          { t: "Encourage turning to the left with toys, voice and feeding side", ok: true, why: "Active movement strengthens and stretches." },
          { t: "Move the cot so interesting things are on her non-preferred side", ok: true, why: "Environmental adaptation encourages turning." },
          { t: "Treat only the head shape", ok: false, harm: 20, pit: "ignore-neck", why: "The head will not correct while the neck is tight." }
        ] },
      { type: "choose", tag: "Positioning", q: "What repositioning advice for the head?", sec: "manage",
        teach: "Back to sleep; alternate head sides at each sleep; toys and light on the non-preferred side; tummy time when awake several times a day; carry in different positions; limit car seats and bouncers.",
        options: [
          { t: "Alternate head side at each sleep, tummy time when awake, less time in the bouncer", ok: true, why: "Reduces pressure on the flat side.", ref: "Jung & Yun 2020" },
          { t: "Keep her in the bouncer for safety", ok: false, harm: 15, why: "Long bouncer time worsens flattening." },
          { t: "Tummy sleeping", ok: false, harm: 30, pit: "tummy-sleep", why: "Sudden infant death risk." },
          { t: "No changes: it will fix itself", ok: false, harm: 15, why: "Full correction is rare without action." }
        ] },
      { type: "choose", tag: "Timing", q: "The family wants to wait until her first birthday to see.", sec: "patho",
        teach: "About 85% of skull growth happens in the first 12 months, so early correction works and late correction does not. Physiotherapy before 2 months works best; helmet best before 12 months, little effect after 18 months (not available in Bhutan).",
        options: [
          { t: "Start now — most skull growth happens in the first year", ok: true, why: "Waiting loses the window for correction.", ref: "Jung & Yun 2020" },
          { t: "Wait until 12 months", ok: false, harm: 20, pit: "wait-12mo", why: "Little correction is possible later." },
          { t: "Wait until she walks", ok: false, harm: 20, pit: "wait-12mo", why: "Waiting until walking is too late for skull correction." },
          { t: "Surgery at 2 years", ok: false, harm: 20, why: "Surgery is only for craniosynostosis." }
        ] },
      { type: "choose", tag: "Severe", q: "A different 10-month-old has severe asymmetry (diagonal difference 15 mm) still worsening despite care.", sec: "scenarios",
        teach: "Severe: cranial vault asymmetry >12 mm. 10-month-old with severe asymmetry still worsening: refer for specialist assessment (exclude synostosis); helmet only abroad — best before 12 months. Worsening despite care is also a craniosynostosis red flag.",
        options: [
          { t: "Specialist referral to exclude synostosis; helmet only abroad, ideally before 12 months", ok: true, why: "Severe, worsening asymmetry needs specialist review.", ref: "Jung & Yun 2020" },
          { t: "Reassure: it always corrects", ok: false, harm: 20, why: "Full correction is rare, especially when severe and worsening." },
          { t: "Start a helmet at 2 years", ok: false, harm: 15, pit: "wait-12mo", why: "Little effect after 18 months." },
          { t: "Tummy sleeping to fix it", ok: false, harm: 30, pit: "tummy-sleep", why: "Sudden infant death risk." }
        ] }
    ],
    debrief: "<ul><li>Parallelogram head (flat occiput, same-side ear and forehead forward, level orbits) = positional plagiocephaly; look for a tight SCM (torticollis).</li><li>Back to sleep always — never tummy/side sleeping or cot positioners; tummy time awake.</li><li>Suture ridge, asymmetric orbits or worsening despite care → imaging for craniosynostosis. Examine hips in every CMT baby.</li><li>APTA physiotherapy: passive stretches, active turning, symmetrical movement, environment, parent education; alternate head sides; less bouncer time.</li><li>Act early (85% of skull growth in year 1); severe (>12 mm) or worsening → specialist; helmets only abroad, before 12 months.</li></ul>"
  });
})();
