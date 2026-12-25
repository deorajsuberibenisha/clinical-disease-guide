/* Clinical Quest cases, set 236 (18 Dec 2026, session f75a768b): CONSULTANT band 6 — chest and neuromuscular judgement.
   Incidental lung nodule (Fleischner, TB-endemic setting), ABPA in poorly controlled asthma, myotonic dystrophy and
   anaesthetic risk, motor neurone disease planning, transient global amnesia vs stroke. Every finding, threshold and
   dose is taken from the named chapter (js/pages/<chapter>.js) and its references; EXPERT OPINION / STANDARD labelled. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Lung nodule ===================== */
  add({
    id: "nodule-smoker-9mm-spiculated", chapter: "pulmonary-nodule", chapterTitle: "Lung nodule (solitary or incidental pulmonary nodule)",
    title: "A 9 mm nodule found by chance", teaser: "A 62-year-old smoker had a CT for kidney stones. It shows a 9 mm spiculated solid nodule in the right upper lobe. His brother suggests a 'trial of antibiotics'; a colleague suggests TB treatment. Neither is right.", specialty: "Respiratory", hue: 160, level: 3, diff: 5, band: 6,
    badge: "Old Films First", diagnosis: "Suspicious solid pulmonary nodule > 8 mm",
    patient: "Man, 62", setting: "Chest clinic, JDWNRH",
    vitals: { SpO2: "96%", HR: "78", "Pack-years": "35", Weight: "stable" }, start: 55, target: 65,
    decay: { grace: 65, every: 5, drop: 3, why: "A growing cancer may become incurable while the wrong path is followed." },
    objectives: [
      { t: "Assess the nodule", stages: [3, 4] },
      { t: "Choose the pathway", stages: [5, 6] },
      { t: "Small nodules", stages: [7] }
    ],
    pitfalls: [
      { id: "abx-trial", t: "Antibiotic or TB trial for a nodule." },
      { id: "ignore", t: "No follow-up for a > 8 mm nodule." }
    ],
    intro: "<p>A 62-year-old smoker has an incidental <b>9 mm spiculated solid nodule</b> in the right upper lobe.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Smoking, cancer, TB, symptoms, old films", a: "<b>35 pack-years; no previous cancer; no TB history or symptoms; no cough, weight loss or night sweats; no old images.</b>", k: "key", min: 1, why: "Smoking and age raise risk; TB history matters in Bhutan; old films decide stability.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Clubbing, nodes, skin, breasts", a: "<b>No clubbing, nodes or skin lesions.</b>", k: "key", min: 1, why: "Look for metastatic sources and lung cancer signs.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Review CT features, compare old imaging, sputum if symptomatic", tier: 3, tat: 60, a: "<b>Solid, 9 mm, spiculated, upper lobe; no calcification or fat; no prior films.</b>", k: "key", why: "Spiculation and upper lobe are worrying; no benign calcification.", sec: "patho" }
      ] },
      { type: "choose", tag: "Features", q: "Which features worry you?", sec: "patho",
        teach: "Benign: central, laminated or popcorn calcium; fat; smooth edge; stable ≥ 2 years. Cancer: spiculated/irregular edge; growth; upper lobe; growing solid part. Nodule ≤ 3 cm; larger is a mass.",
        options: [
          { t: "Spiculated edge, upper lobe, solid > 8 mm, smoker", ok: true, why: "These raise malignancy probability.", ref: "Lung nodule chapter [1] (Merck)" },
          { t: "Benign because it is small", ok: false, harm: 20, pit: "ignore", why: "9 mm spiculated in a smoker is not reassuring." },
          { t: "It's a mass — over 3 cm", ok: false, harm: 10, why: "It is 9 mm, so it is a nodule." },
          { t: "Popcorn calcification", ok: false, harm: 15, why: "No calcification is described." }
        ] },
      { type: "choose", tag: "Old films", q: "First step in any nodule?", sec: "manage",
        teach: "Compare with previous imaging. Benign calcification or stable for 2 years → discharge.",
        options: [
          { t: "Look for old imaging — stable 2 years or benign calcification = discharge", ok: true, why: "Old films can end the work-up.", ref: "Lung nodule chapter [1] (Merck)" },
          { t: "Biopsy every nodule at once", ok: false, harm: 15, why: "Check old imaging and risk first." },
          { t: "Ignore incidental findings", ok: false, harm: 25, pit: "ignore", why: "Every nodule needs a follow-up plan." },
          { t: "Repeat CT tomorrow", ok: false, harm: 10, why: "Old films first; growth takes weeks." }
        ] },
      { type: "choose", tag: "Pathway", q: "Solid > 8 mm, no old films. Fleischner?", sec: "manage",
        teach: "Fleischner (age ≥ 35, no cancer, not immunocompromised; EXPERT OPINION): solid > 8 mm → CT at 3 months, PET-CT or tissue. High probability and fit → thoracic surgery; otherwise biopsy.",
        options: [
          { t: "CT at 3 months, PET-CT or tissue sampling; thoracic surgery if high probability and fit", ok: true, why: "Fleischner pathway for solid > 8 mm.", ref: "Lung nodule chapter (Fleischner, EXPERT OPINION; Merck)" },
          { t: "No follow-up", ok: false, harm: 30, pit: "ignore", why: "> 8 mm needs active work-up." },
          { t: "CT in 2 years", ok: false, harm: 25, pit: "ignore", why: "Too late for a suspicious nodule." },
          { t: "Annual chest X-ray", ok: false, harm: 20, why: "Use CT, PET-CT or tissue instead." }
        ] },
      { type: "choose", tag: "Trials", multi: true, q: "Which are correct — select all.", sec: "drugs",
        teach: "No medicines treat a nodule. Do not give a 'trial of antibiotics' for an asymptomatic nodule. Treat TB only with microbiological or strong clinical evidence. Exclude active TB in symptomatic patients. Advise smoking cessation.",
        options: [
          { t: "No antibiotic 'trial' for an asymptomatic nodule", ok: true, why: "Antibiotics don't treat nodules and delay diagnosis.", ref: "Lung nodule chapter" },
          { t: "TB treatment only with microbiological or strong clinical evidence", ok: true, why: "Empirical TB therapy delays cancer diagnosis." },
          { t: "Smoking cessation advice", ok: true, why: "Cessation is advised for all smokers." },
          { t: "Start TB treatment because TB is common", ok: false, harm: 25, pit: "abx-trial", why: "TB treatment needs evidence of TB." }
        ] },
      { type: "choose", tag: "Small", scene: "<p>A <b>40-year-old non-smoker</b> has a <b>4 mm solid nodule</b>, no cancer history.</p>", q: "Plan?", sec: "manage",
        teach: "Solid single < 6 mm, low risk: no follow-up (EXPERT OPINION); high risk: optional CT at 12 months. Overall malignancy < 1% for incidental nodules.",
        options: [
          { t: "Low risk, < 6 mm: no routine follow-up", ok: true, why: "Fleischner low-risk < 6 mm needs no follow-up.", ref: "Lung nodule chapter (EXPERT OPINION)" },
          { t: "PET-CT", ok: false, harm: 15, why: "Not indicated for < 6 mm low risk." },
          { t: "Biopsy", ok: false, harm: 20, why: "Biopsy risk outweighs any benefit." },
          { t: "CT every 3 months for 5 years", ok: false, harm: 15, why: "That is unnecessary radiation." }
        ] }
    ],
    debrief: `<ul><li><b>Old films first:</b> stable 2 years or benign calcification → discharge.</li>
      <li><b>Worrying:</b> spiculated, upper lobe, growing, solid part ≥ 6 mm.</li>
      <li><b>Solid &gt; 8 mm</b> → CT 3 months, PET-CT or tissue; &lt; 6 mm low risk → no follow-up.</li>
      <li><b>No antibiotic/TB 'trials'</b>; TB only with evidence.</li></ul>`
  });

  /* ===================== 2. ABPA ===================== */
  add({
    id: "abpa-asthma-brown-plugs-ige", chapter: "abpa", chapterTitle: "Allergic Bronchopulmonary Aspergillosis (ABPA)",
    title: "Asthma, brown plugs, shifting shadows", teaser: "A 38-year-old farmer with asthma is getting worse despite inhalers. He coughs up brown rubbery plugs and his X-ray shadows move from month to month. He's been started on TB treatment twice with negative sputum. Check his IgE.", specialty: "Respiratory", hue: 85, level: 3, diff: 5, band: 6,
    badge: "Check the IgE", diagnosis: "Allergic bronchopulmonary aspergillosis",
    patient: "Man, 38", setting: "Chest clinic, JDWNRH",
    vitals: { SpO2: "94%", PEFR: "55% predicted", Eos: "1.1 ×10⁹/L", "Total IgE": "2400 IU/mL" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Untreated ABPA causes bronchiectasis and fibrosis." },
    objectives: [
      { t: "Suspect ABPA", stages: [3] },
      { t: "Confirm", stages: [4] },
      { t: "Treat", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "tb", t: "Treating as TB without evidence." },
      { id: "stop-asthma", t: "Stopping asthma treatment." }
    ],
    intro: "<p>A 38-year-old with <b>worsening asthma</b>, <b>brown mucus plugs</b> and <b>fleeting X-ray shadows</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Plugs, exposures, TB tests", a: "<b>Brown rubbery plugs; turns compost and works in a damp barn; two TB courses with negative sputum.</b>", k: "key", min: 1, why: "Brown plugs and mould exposure suggest ABPA; negative TB tests.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chest", a: "<b>Widespread wheeze; coarse crackles at upper zones.</b>", k: "key", min: 1, why: "Asthma plus possible central bronchiectasis.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Total IgE, Aspergillus-specific IgE, CT chest, sputum AFB/Xpert", tier: 3, tat: 1440, a: "<b>Total IgE 2400 IU/mL; Aspergillus IgE positive; central bronchiectasis; AFB and Xpert negative.</b>", k: "key", why: "IgE > 417 IU/mL with Aspergillus IgE supports ABPA.", sec: "glance" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "glance",
        teach: "Poorly controlled asthma with brown mucus plugs, fleeting CXR shadows or bronchiectasis → check total IgE and Aspergillus IgE. ~11% of adults with asthma. ABPA causes CXR shadows — test sputum for TB too.",
        options: [
          { t: "ABPA", ok: true, why: "Asthma, brown plugs, fleeting shadows, central bronchiectasis.", ref: "ABPA chapter [1] (Merck)" },
          { t: "Smear-negative TB — third course", ok: false, harm: 25, pit: "tb", why: "Sputum is negative and the picture fits ABPA." },
          { t: "Simple severe asthma", ok: false, harm: 15, why: "IgE 2400 is markedly raised." },
          { t: "EGPA", ok: false, harm: 10, why: "There are no vasculitis features." }
        ] },
      { type: "choose", tag: "IgE", q: "Which total IgE supports ABPA?", sec: "glance",
        teach: "Total IgE > 1000 ng/mL (> 417 IU/mL) supports ABPA.",
        options: [
          { t: "> 417 IU/mL (> 1000 ng/mL)", ok: true, why: "His 2400 IU/mL is well above the threshold.", ref: "ABPA chapter [1] (Merck)" },
          { t: "> 41.7 IU/mL", ok: false, harm: 20, why: "Tenfold too low — many asthmatics exceed it." },
          { t: "> 4170 IU/mL", ok: false, harm: 20, why: "Tenfold too high — would miss most cases." },
          { t: "IgE is irrelevant", ok: false, harm: 20, why: "IgE is central to diagnosis." }
        ] },
      { type: "choose", tag: "Treat", q: "Treatment?", sec: "drugs",
        teach: "Prednisolone once daily for 2–4 weeks, then taper over 4–6 months; low-to-moderate dose (ISHAM 2024). Itraconazole twice daily for 16 weeks — alternative or steroid-sparing (not on NEML).",
        options: [
          { t: "Oral prednisolone daily 2–4 weeks, then taper over 4–6 months", ok: true, why: "Listed first-line; prednisolone is on the NEML.", ref: "ABPA chapter [1][2] (Merck; ISHAM 2024)" },
          { t: "TB treatment", ok: false, harm: 25, pit: "tb", why: "There is no evidence of TB." },
          { t: "Antibiotics only", ok: false, harm: 20, why: "ABPA is a hypersensitivity disease." },
          { t: "Prednisolone for 3 days only", ok: false, harm: 15, why: "2–4 weeks then a 4–6 month taper." }
        ] },
      { type: "choose", tag: "Also", multi: true, q: "Also — select all.", sec: "manage",
        teach: "Continue asthma treatment; reduce mould exposure (compost, mouldy buildings, farming). Combined steroid + itraconazole for recurrent exacerbations. Biologics — specialist.",
        options: [
          { t: "Continue asthma inhalers", ok: true, why: "Asthma treatment continues.", ref: "ABPA chapter (Liu 2026)" },
          { t: "Reduce mould exposure (compost, damp barn)", ok: true, why: "Mould exposure drives ABPA." },
          { t: "Itraconazole (special procurement) if relapsing or steroid-dependent", ok: true, why: "Itraconazole is the steroid-sparing option." },
          { t: "Stop inhaled steroids now he is on prednisolone", ok: false, harm: 20, pit: "stop-asthma", why: "Continue asthma treatment." }
        ] },
      { type: "choose", tag: "Untreated", q: "Why not leave it?", sec: "overview",
        teach: "Untreated: bronchiectasis, pulmonary fibrosis.",
        options: [
          { t: "Untreated ABPA leads to bronchiectasis and fibrosis", ok: true, why: "It causes permanent lung damage.", ref: "ABPA chapter (Merck)" },
          { t: "It always resolves alone", ok: false, harm: 20, why: "Untreated ABPA progresses." },
          { t: "Only cosmetic", ok: false, harm: 20, why: "It causes real lung damage." },
          { t: "It becomes TB", ok: false, harm: 15, why: "ABPA does not turn into TB." }
        ] }
    ],
    debrief: `<ul><li><b>Poor asthma + brown plugs + fleeting shadows/bronchiectasis</b> → ABPA.</li>
      <li><b>Total IgE &gt; 417 IU/mL</b> + Aspergillus IgE; exclude TB.</li>
      <li><b>Prednisolone 2–4 weeks,</b> taper 4–6 months; itraconazole steroid-sparing.</li>
      <li><b>Continue asthma treatment;</b> reduce mould exposure.</li></ul>`
  });

  /* ===================== 3. Myotonic dystrophy ===================== */
  add({
    id: "dm1-grip-cataract-anaesthetic", chapter: "myotonic-dystrophy", chapterTitle: "Myotonic dystrophy and myotonia congenita",
    title: "Can't let go of the handshake — booked for surgery", teaser: "A 40-year-old man booked for cataract surgery can't release your hand after shaking it. He has ptosis, frontal balding, a long thin face and foot drop. His ECG shows PR 230 ms. Sedation could kill him.", specialty: "Neurology / anaesthesia", hue: 240, level: 3, diff: 5, band: 6,
    badge: "Anaesthetic Risk", diagnosis: "Myotonic dystrophy type 1 with conduction disease",
    patient: "Man, 40", setting: "Pre-op clinic, JDWNRH",
    vitals: { HR: "54", PR: "230 ms", QRS: "110 ms", FVC: "68% predicted" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Conduction block and sedation risk sudden death." },
    objectives: [
      { t: "Recognise DM1", stages: [3] },
      { t: "Heart and anaesthesia", stages: [4, 5] },
      { t: "Surveillance and symptoms", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "sedation", t: "Routine sedation or opioids." },
      { id: "mexil", t: "Mexiletine with heart block." }
    ],
    intro: "<p>A 40-year-old booked for <b>cataract surgery</b> has <b>grip myotonia</b>, <b>ptosis</b>, foot drop; ECG <b>PR 230 ms</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Grip, sleepiness, swallowing, family", a: "<b>Hands stiff after gripping; very sleepy by day; chokes on food; constipated; mother had cataracts at 45 and a pacemaker.</b>", k: "key", min: 1, why: "Multisystem features and family history suggest DM1.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Grip, face, distal power", a: "<b>Grip and percussion myotonia; ptosis; facial weakness; frontal balding; distal weakness, foot drop.</b>", k: "key", min: 1, why: "Classic DM1 pattern: distal weakness and myotonia.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "ECG, FVC sitting/supine, HbA1c, TSH, DNA test", tier: 3, tat: 1440, a: "<b>PR 230, QRS 110, rate 54; FVC 68%; HbA1c raised; CTG repeat expansion (sent to India).</b>", k: "key", why: "Conduction disease, respiratory weakness and diabetes are multisystem features.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "ddx",
        teach: "Grip myotonia, ptosis, facial/distal weakness, frontal balding; cataract, conduction block, sleepiness, dysphagia = DM1 (CTG repeat, DMPK). Myotonia congenita: stiffness, hypertrophy, no multisystem.",
        options: [
          { t: "Myotonic dystrophy type 1", ok: true, why: "Myotonia, distal weakness, cataract, conduction disease.", ref: "Myotonic dystrophy chapter [1][3]" },
          { t: "Myasthenia gravis", ok: false, harm: 15, why: "Myotonia and multisystem features don't fit." },
          { t: "Myotonia congenita", ok: false, harm: 15, why: "That has no multisystem involvement." },
          { t: "Duchenne", ok: false, harm: 15, why: "Duchenne is proximal with calf hypertrophy." }
        ] },
      { type: "choose", tag: "Heart", q: "PR 230, QRS 110, rate 54.", sec: "invest",
        teach: "ECG yearly; PR > 200 ms, QRS > 100 ms, rate < 50 → cardiology (pacemaker/ICD). STANDARD (not in chapter): rate-slowing drugs worsen conduction block.",
        options: [
          { t: "Cardiology referral before surgery (pacemaker/ICD assessment)", ok: true, why: "PR > 200 and QRS > 100 meet referral criteria.", ref: "Myotonic dystrophy chapter [3]" },
          { t: "Normal for his age", ok: false, harm: 25, why: "Conduction disease predicts sudden death." },
          { t: "Recheck in 5 years", ok: false, harm: 25, why: "Refer now rather than waiting." },
          { t: "Start a beta-blocker", ok: false, harm: 25, why: "Worsens conduction block." }
        ] },
      { type: "choose", tag: "Anaesthesia", multi: true, q: "Anaesthetic plan — select all.", sec: "manage",
        teach: "Sedatives/opioids dangerous even in mild cases; cataract surgery with anaesthetic planning; NIV for respiratory failure; oxygen only with NIV. Write 'myotonic dystrophy — anaesthetic risk' on the patient's book.",
        options: [
          { t: "Specialist anaesthetic planning; minimise sedatives and opioids", ok: true, why: "Serious events occur even in mild cases.", ref: "Myotonic dystrophy chapter [3]" },
          { t: "Write 'myotonic dystrophy — anaesthetic risk' in his book", ok: true, why: "It warns every future anaesthetic team." },
          { t: "Post-op respiratory monitoring; oxygen only with NIV", ok: true, why: "Oxygen without ventilation support can worsen CO₂ retention." },
          { t: "Routine IV midazolam sedation", ok: false, harm: 30, pit: "sedation", why: "Sedatives are dangerous in DM1." }
        ] },
      { type: "choose", tag: "Myotonia", q: "Disabling myotonia. Mexiletine?", sec: "drugs",
        teach: "Mexiletine for disabling myotonia only after a cardiology check; not with heart block. Carbamazepine and lamotrigine can worsen a conduction block too: not without the cardiologist.",
        options: [
          { t: "Not with his conduction disease, and no carbamazepine either: cardiology first (ECG, 24-hour ECG, pacemaker?); warm hands, avoid cold", ok: true, why: "Mexiletine is avoided with heart block.", ref: "Myotonic dystrophy chapter [1]" },
          { t: "Start mexiletine now", ok: false, harm: 30, pit: "mexil", why: "Mexiletine is avoided with heart block." },
          { t: "Quinine", ok: false, harm: 15, why: "Quinine is not a listed option here." },
          { t: "Nothing helps myotonia", ok: false, harm: 10, why: "Drug options for myotonia exist." }
        ] },
      { type: "choose", tag: "Surveillance", q: "Long-term surveillance?", sec: "invest",
        teach: "ECG annually/biennially; FVC, cough flow; slit lamp, HbA1c, TSH, LFT; modafinil for sleepiness; AFO for foot drop.",
        options: [
          { t: "Annual ECG and FVC; slit lamp, HbA1c, TSH; AFO for foot drop", ok: true, why: "Listed surveillance and supports.", ref: "Myotonic dystrophy chapter [1][3]" },
          { t: "No follow-up after surgery", ok: false, harm: 25, why: "Multisystem disease needs surveillance." },
          { t: "Only neurology review", ok: false, harm: 15, why: "Heart, lungs, eyes and endocrine need checks." },
          { t: "Annual CT brain", ok: false, harm: 10, why: "Not a listed surveillance test." }
        ] }
    ],
    debrief: `<ul><li><b>Grip myotonia + ptosis + distal weakness + cataract</b> = DM1.</li>
      <li><b>ECG:</b> PR &gt; 200, QRS &gt; 100, rate &lt; 50 → cardiology.</li>
      <li><b>Sedatives/opioids dangerous;</b> mark 'anaesthetic risk'.</li>
      <li><b>Mexiletine not with heart block;</b> annual ECG, FVC, eyes, HbA1c, TSH.</li></ul>`
  });

  /* ===================== 4. MND ===================== */
  add({
    id: "mnd-lhuentse-hand-tongue-fasc", chapter: "mnd-adult", chapterTitle: "Motor Neurone Disease (MND / ALS)",
    title: "Wasting hand, twitching tongue, brisk reflexes", teaser: "A 61-year-old farmer from Lhuentse has 8 months of right hand weakness and now trips on his left foot. Wasted hands, fasciculating tongue, brisk reflexes, normal sensation. He's had two neck X-rays and physiotherapy. Name it, then plan.", specialty: "Neurology / palliative", hue: 215, level: 3, diff: 5, band: 6,
    badge: "Plan Early", diagnosis: "Motor neurone disease (ALS)",
    patient: "Man, 61", setting: "Neurology OPD, JDWNRH",
    vitals: { SpO2: "95%", FVC: "72% predicted", Weight: "lost 6 kg", HR: "80" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "Late gastrostomy and NIV decisions carry more risk." },
    objectives: [
      { t: "Recognise MND", stages: [3] },
      { t: "Refer and plan", stages: [4, 5] },
      { t: "Symptoms and breathing", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "late-peg", t: "Leaving gastrostomy discussion until late." },
      { id: "o2", t: "Missing respiratory failure." }
    ],
    intro: "<p>A 61-year-old with <b>hand wasting, foot drop, tongue fasciculation</b>, <b>brisk reflexes</b> and <b>normal sensation</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Weakness, speech, swallowing, breathing, sleep", a: "<b>Weak right hand 8 months; trips on left foot; cramps; voice slurred lately; coughs on water; morning headaches; sleepy by day.</b>", k: "key", min: 1, why: "Limb and bulbar onset with breathing symptoms (morning headache, sleepiness).", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Wasting, fasciculation, reflexes, sensation, eyes", a: "<b>Wasted hands; fasciculation in arms and tongue; brisk reflexes; normal sensation; eye movements normal.</b>", k: "key", min: 1, why: "UMN + LMN signs with normal sensation = MND pattern.", sec: "glance" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "FVC, CK, TSH, MRI cervical spine, nerve conduction (neurology)", tier: 3, tat: 1440, a: "<b>FVC 72%; CK mildly raised; TSH normal; MRI no compression; NCS no conduction block.</b>", k: "key", why: "Exclude myelopathy, multifocal motor neuropathy and thyroid disease.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "Weakness, wasting, fasciculations and brisk reflexes together, with normal sensation = MND. Not typical: sensory loss, early bladder, eye movement weakness. Mimics: cervical myelopathy, MG, multifocal motor neuropathy (treatable).",
        options: [
          { t: "Motor neurone disease (ALS)", ok: true, why: "Mixed UMN and LMN signs, normal sensation, bulbar involvement.", ref: "MND chapter [1]" },
          { t: "Cervical spondylosis — more physiotherapy", ok: false, harm: 20, why: "Tongue fasciculation and normal sensation are not cervical." },
          { t: "Myasthenia gravis", ok: false, harm: 15, why: "No fatigability or eye involvement; wasting present." },
          { t: "Peripheral neuropathy", ok: false, harm: 15, why: "Sensation is normal and reflexes brisk." }
        ] },
      { type: "choose", tag: "Refer", q: "Referral?", sec: "glance",
        teach: "Refer to neurology without delay, naming MND in the letter. Riluzole for ALS where obtainable (neurologist; not on NEML).",
        options: [
          { t: "Neurology without delay, naming MND in the letter", ok: true, why: "Speeds diagnosis and planning.", ref: "MND chapter [1]" },
          { t: "Routine referral without mentioning MND", ok: false, harm: 15, why: "Name MND in the letter to avoid delay." },
          { t: "Wait for more symptoms", ok: false, harm: 20, why: "Refer now rather than waiting." },
          { t: "Orthopaedics", ok: false, harm: 15, why: "Neurology is the right referral." }
        ] },
      { type: "choose", tag: "Plan", multi: true, q: "Early planning — select all.", sec: "manage",
        teach: "Discuss gastrostomy early and repeatedly; late gastrostomy carries more risk. Swallow assessment. Speech therapy and communication aids. Advance care planning including NIV and gastrostomy wishes and place of death.",
        options: [
          { t: "Discuss gastrostomy early and repeatedly", ok: true, why: "Late gastrostomy carries more risk.", ref: "MND chapter [1]" },
          { t: "Swallow assessment and texture-modified food", ok: true, why: "He already coughs on water." },
          { t: "Advance care planning with family (NIV, gastrostomy, place of death)", ok: true, why: "Planning greatly improves life." },
          { t: "Wait until he can't swallow before discussing gastrostomy", ok: false, harm: 25, pit: "late-peg", why: "Late gastrostomy is riskier." }
        ] },
      { type: "choose", tag: "Breathing", q: "Morning headaches, sleepy, FVC falling.", sec: "manage",
        teach: "Breathing: morning headache, daytime sleepiness, poor cough. Offer NIV for respiratory impairment — improves symptoms and prolongs life; urgent NIV if worsening. STANDARD (not in chapter): sedatives worsen hypoventilation.",
        options: [
          { t: "Offer non-invasive ventilation (referral hospital)", ok: true, why: "NIV improves symptoms and prolongs life.", ref: "MND chapter [1]; Bhutan note" },
          { t: "Oxygen alone at home", ok: false, harm: 25, pit: "o2", why: "The problem is ventilation, not oxygenation." },
          { t: "Sleeping tablets", ok: false, harm: 25, why: "Sedatives worsen hypoventilation." },
          { t: "Nothing can be done", ok: false, harm: 20, why: "NIV helps and prolongs life." }
        ] },
      { type: "choose", tag: "Symptoms", q: "Cramps at night?", sec: "drugs",
        teach: "Cramps: quinine first; then baclofen; then tizanidine, dantrolene or gabapentin. Drooling: antimuscarinic. Breathlessness: morphine; lorazepam if anxiety.",
        options: [
          { t: "Quinine first; baclofen next", ok: true, why: "Listed order for MND cramps.", ref: "MND chapter [1]" },
          { t: "Morphine first-line for cramps", ok: false, harm: 15, why: "Morphine is for breathlessness." },
          { t: "Pyridostigmine", ok: false, harm: 15, why: "Pyridostigmine is not for MND cramps." },
          { t: "No treatment exists", ok: false, harm: 15, why: "Quinine and baclofen help." }
        ] }
    ],
    debrief: `<ul><li><b>Weakness + wasting + fasciculation + brisk reflexes, normal sensation</b> = MND.</li>
      <li><b>Refer naming MND;</b> exclude myelopathy and MMN.</li>
      <li><b>Gastrostomy early, NIV</b> (prolongs life), advance care planning.</li>
      <li><b>Cramps:</b> quinine → baclofen; breathlessness: morphine.</li></ul>`
  });

  /* ===================== 5. TGA ===================== */
  add({
    id: "tga-cold-river-repeats-questions", chapter: "transient-global-amnesia", chapterTitle: "Transient global amnesia (TGA)",
    title: "Same question, every two minutes", teaser: "A 62-year-old woman bathed in a cold river during a pilgrimage, then kept asking 'Where are we? What day is it?' every few minutes. She knows her name and can make tea. Her family fears a stroke — or a spirit. Check carefully, then reassure.", specialty: "Neurology", hue: 180, level: 3, diff: 5, band: 6,
    badge: "Check, Then Reassure", diagnosis: "Transient global amnesia",
    patient: "Woman, 62", setting: "Emergency, Punakha",
    vitals: { BP: "148/86", HR: "82", Glucose: "6.1 mmol/L", GCS: "15" }, start: 55, target: 8,
    decay: { grace: 8, every: 5, drop: 3, why: "A missed stroke or seizure would need urgent treatment." },
    objectives: [
      { t: "Recognise TGA", stages: [3] },
      { t: "Exclude mimics", stages: [4, 5] },
      { t: "Explain and follow up", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "miss-focal", t: "Ignoring focal signs." },
      { id: "over-treat", t: "Thrombolysing or starting antiepileptics for typical TGA." }
    ],
    intro: "<p>A 62-year-old <b>repeats the same questions</b> after a <b>cold river bath</b>; knows her name; no focal deficit noted.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Witness account, trigger, head injury, seizure features", a: "<b>Witnessed by family; started after cold river bath; repeats questions; knows who she is; no head injury, jerking or tongue biting; history of migraine.</b>", k: "key", min: 1, why: "Witnessed amnesia, trigger, intact identity, no seizure or head injury.", sec: "glance" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Full neurological exam during the attack", a: "<b>Alert; attention normal; no focal signs; fields, speech and power normal.</b>", k: "key", min: 1, why: "Any focal sign means stroke/seizure work-up instead.", sec: "invest" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Glucose", tier: 1, tat: 5, a: "<b>Glucose 6.1.</b>", k: "key", why: "Exclude hypoglycaemia.", sec: "invest" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "Witnessed amnesia, repetitive questions, identity intact, no focal signs; mostly 1–8 h, must end < 24 h; triggers (exertion, emotion, hot/cold water) in 89%; migraine raises risk.",
        options: [
          { t: "Transient global amnesia", ok: true, why: "Witnessed, repetitive questions, identity intact, cold-water trigger, no focal signs.", ref: "TGA chapter [1]" },
          { t: "Posterior circulation stroke", ok: false, harm: 15, why: "There are no focal signs." },
          { t: "Dissociative amnesia", ok: false, harm: 15, why: "She still knows her own identity." },
          { t: "Delirium", ok: false, harm: 15, why: "Her attention is normal, unlike delirium." }
        ] },
      { type: "choose", tag: "Mimics", multi: true, q: "What would change the diagnosis — select all.", sec: "ddx",
        teach: "Any criterion not met → investigate for stroke/seizure. Head injury excludes TGA. Loss of identity → dissociative. Focal signs → TIA/stroke. Short/recurrent or epileptic features → EEG.",
        options: [
          { t: "Any focal neurological sign", ok: true, why: "Focal signs mean stroke work-up.", ref: "TGA chapter [1]" },
          { t: "Recent head injury", ok: true, why: "Head injury excludes TGA." },
          { t: "Recurrent short episodes or seizure features", ok: true, why: "Suggests transient epileptic amnesia; EEG." },
          { t: "Repeating questions", ok: false, harm: 15, pit: "miss-focal", why: "Repetitive questioning is typical of TGA." }
        ] },
      { type: "choose", tag: "Treatment", q: "Treatment?", sec: "drugs",
        teach: "Observe until resolved; reassure patient and family; no specific treatment.",
        options: [
          { t: "Observe until resolved; no drug treatment", ok: true, why: "TGA is self-limiting without drugs.", ref: "TGA chapter [1]" },
          { t: "Thrombolysis", ok: false, harm: 30, pit: "over-treat", why: "No stroke signs; thrombolysis carries bleeding risk." },
          { t: "Start levetiracetam", ok: false, harm: 20, pit: "over-treat", why: "There are no seizure features." },
          { t: "Sedate her", ok: false, harm: 20, why: "Sedation obscures assessment." }
        ] },
      { type: "choose", tag: "Explain", q: "Her family fears a spirit or stroke.", sec: "populations",
        teach: "A calm explanation that memory returns and the brain is not damaged helps (LOCAL ADAPTATION). Benign; recurrence ~6–8%; permanent gap for the episode.",
        options: [
          { t: "Explain: memory returns, brain not damaged, she won't recall the episode; recurrence uncommon", ok: true, why: "Benign; recurrence ~6–8%.", ref: "TGA chapter [1][2]; Bhutan note" },
          { t: "Tell them it's a mini-stroke", ok: false, harm: 20, why: "TGA is not a stroke at all." },
          { t: "Tell them she will lose memory permanently", ok: false, harm: 20, why: "Only the episode is lost." },
          { t: "Admit for a week", ok: false, harm: 15, why: "Observe only until it resolves." }
        ] },
      { type: "choose", tag: "Imaging", q: "When to image?", sec: "invest",
        teach: "CT/MRI if atypical; DWI hippocampal dots at 24–48 h. EEG if short/recurrent or epileptic features. Must end < 24 h.",
        options: [
          { t: "Image if atypical (or lasting > 24 h); EEG if recurrent/epileptic features", ok: true, why: "Typical TGA needs no routine imaging.", ref: "TGA chapter [1][2]" },
          { t: "Emergency CT angiogram for everyone", ok: false, harm: 10, why: "Imaging only if atypical features." },
          { t: "Never image", ok: false, harm: 15, why: "Atypical features need imaging." },
          { t: "Lumbar puncture", ok: false, harm: 15, why: "Lumbar puncture is not indicated." }
        ] }
    ],
    debrief: `<ul><li><b>Witnessed amnesia + repeated questions + identity intact + no focal signs + trigger</b> = TGA.</li>
      <li><b>Focal signs, head injury, seizure features</b> → investigate instead.</li>
      <li><b>No treatment;</b> observe until resolved (&lt; 24 h).</li>
      <li><b>Reassure:</b> benign, recurrence ~6–8%.</li></ul>`
  });
})();
