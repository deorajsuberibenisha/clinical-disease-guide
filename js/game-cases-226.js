/* Clinical Quest cases, set 226 (17 Dec 2026, session f75a768b): CONSULTANT band 6 — multisystem medicine.
   Amyloidosis after bronchiectasis, sarcoidosis vs TB, scleroderma renal crisis, GPA pulmonary–renal syndrome, myelodysplasia.
   Every finding, threshold and dose is taken from the named chapter (js/pages/<chapter>.js) and its references;
   points the chapter marks STANDARD or LOCAL ADAPTATION are labelled so in the source label. */
(function () {
  if (!window.CDG_GAME) return;
  const add = window.CDG_GAME.add;

  /* ===================== 1. Amyloidosis ===================== */
  add({
    id: "aa-amyloid-bronchiectasis-nephrotic", chapter: "amyloidosis", chapterTitle: "Amyloidosis",
    title: "Nephrotic after years of bronchiectasis", teaser: "A 50-year-old with 20 years of post-TB bronchiectasis now has heavy proteinuria, a big liver, low BP and breathlessness. His echo shows thick walls but his ECG voltages are low. Prove it, type it, and avoid the drugs that will drop him.", specialty: "Nephrology / cardiology", hue: 35, level: 3, diff: 5, band: 6,
    badge: "Thick Walls, Low Voltage", diagnosis: "AA amyloidosis with renal and cardiac involvement",
    patient: "Man, 50", setting: "Medical ward, JDWNRH",
    vitals: { BP: "96/62", HR: "96", SpO2: "94%", Albumin: "19 g/L" }, start: 50, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Untreated inflammation keeps depositing amyloid in kidney and heart." },
    objectives: [
      { t: "Suspect amyloid", stages: [3] },
      { t: "Prove and type it", stages: [4] },
      { t: "Treat cause and support organs", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "bad-cardiac", t: "Giving drugs amyloid hearts don't tolerate." },
      { id: "no-cause", t: "Ignoring the underlying infection." }
    ],
    intro: "<p>A 50-year-old with <b>20 years of post-TB bronchiectasis</b> has <b>nephrotic syndrome</b>, a large liver and breathlessness.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Chronic infection", a: "<b>Daily purulent sputum for 20 years; many antibiotic courses.</b>", k: "key", min: 1, why: "Long-standing infection drives AA amyloid — the commonest local form.", sec: "glance" },
        { t: "Dizziness standing", a: "Light-headed on standing.", k: "ok", min: 1, why: "Orthostatic hypotension in amyloid.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Oedema, liver, tongue, eyes", a: "<b>Anasarca; painless hepatomegaly; no macroglossia or periorbital bruising.</b>", k: "key", min: 1, why: "Kidney and liver involvement; macroglossia suggests AL.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Urine protein, ECG, echo, free light chains", tier: 3, tat: 120, a: "<b>Proteinuria 8 g/day; low-voltage ECG; thick LV walls; light chains normal.</b>", k: "key", why: "Thick walls with low voltage; normal light chains argue against AL.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Suspect", q: "Most likely?", sec: "ddx",
        teach: "Amyloid: thick walls with low voltage (hypertensive/HCM has normal/high voltage). AA: chronic infection/inflammation (TB, bronchiectasis, osteomyelitis, leprosy, RA); kidney, liver, spleen; heart late.",
        options: [
          { t: "AA amyloidosis from bronchiectasis (kidney, liver, heart)", ok: true, why: "Chronic infection, nephrotic, low-voltage thick heart, normal light chains.", ref: "Amyloidosis chapter [1]; Bhutan note" },
          { t: "Hypertensive heart disease", ok: false, harm: 15, why: "Voltage would be normal/high; BP is low." },
          { t: "Minimal change disease", ok: false, harm: 15, why: "Doesn't explain the heart and liver." },
          { t: "AL amyloid — start chemotherapy", ok: false, harm: 20, why: "Free light chains are normal, against AL." }
        ] },
      { type: "choose", tag: "Prove", q: "How to prove it?", sec: "overview",
        teach: "Biopsy with Congo red (apple-green birefringence): fat aspirate first (~80% positive in AL, lower in others), else the involved organ; type with mass spectrometry.",
        options: [
          { t: "Abdominal fat aspirate (or kidney biopsy) with Congo red; type the deposit", ok: true, why: "Apple-green birefringence proves amyloid.", ref: "Amyloidosis chapter [1]" },
          { t: "Diagnose clinically — no biopsy", ok: false, harm: 15, why: "Only a biopsy proves amyloid." },
          { t: "Serum ACE", ok: false, harm: 10, why: "Serum ACE relates to sarcoidosis, not amyloid." },
          { t: "Bone marrow only", ok: false, harm: 10, why: "Fat aspirate or organ biopsy." }
        ] },
      { type: "choose", tag: "Cause", q: "Treatment of AA?", sec: "glance",
        teach: "AA → control the inflammation/infection. The first 'treatment' is treating the underlying disease.",
        options: [
          { t: "Control the bronchiectasis: airway clearance, treat exacerbations, exclude active TB", ok: true, why: "Removing the inflammatory drive stops deposition.", ref: "Amyloidosis chapter [1]; Bhutan note" },
          { t: "Dara-CyBorD", ok: false, harm: 20, why: "Dara-CyBorD treats AL, not AA." },
          { t: "Tafamidis", ok: false, harm: 15, why: "Tafamidis treats ATTR, not AA." },
          { t: "Supportive care only", ok: false, harm: 20, pit: "no-cause", why: "AA needs the underlying cause treated." }
        ] },
      { type: "choose", tag: "Heart", multi: true, q: "Cardiac and renal support — select all correct.", sec: "manage",
        teach: "Cardiomyopathy: salt and fluid restriction + loop diuretic; avoid digoxin, ACEi/ARBs, CCBs, beta-blockers. Nephrotic: salt/fluid restriction + furosemide; don't restrict protein.",
        options: [
          { t: "Salt and fluid restriction with furosemide", ok: true, why: "Mainstay for both heart and kidney.", ref: "Amyloidosis chapter [1]" },
          { t: "Do not restrict protein", ok: true, why: "Nephrotic protein losses." },
          { t: "Avoid digoxin, ACE inhibitors, CCBs and beta-blockers", ok: true, why: "Poorly tolerated in amyloid heart." },
          { t: "Start enalapril for proteinuria", ok: false, harm: 25, pit: "bad-cardiac", why: "Amyloid hearts tolerate ACE inhibitors poorly; BP 96/62." }
        ] },
      { type: "choose", tag: "Postural", q: "Orthostatic hypotension with oedema?", sec: "drugs",
        teach: "Support stockings; midodrine; fludrocortisone only without oedema, anasarca or heart failure.",
        options: [
          { t: "Support stockings and midodrine; no fludrocortisone (he has anasarca)", ok: true, why: "Fludrocortisone worsens oedema.", ref: "Amyloidosis chapter [1]" },
          { t: "Fludrocortisone", ok: false, harm: 25, why: "Contraindicated with anasarca." },
          { t: "IV fluids daily", ok: false, harm: 20, why: "Daily IV fluids worsen anasarca." },
          { t: "Beta-blocker", ok: false, harm: 25, pit: "bad-cardiac", why: "Beta-blockers are poorly tolerated in amyloid." }
        ] }
    ],
    debrief: `<ul><li><b>Thick walls + low voltage + nephrotic + chronic infection</b> → AA amyloid.</li>
      <li><b>Congo red</b> on fat aspirate or organ biopsy; type the deposit.</li>
      <li><b>AA:</b> treat the inflammation; <b>AL:</b> anti-plasma-cell; <b>ATTR:</b> stabiliser.</li>
      <li><b>Avoid digoxin, ACEi/ARB, CCB, beta-blockers;</b> furosemide; no fludrocortisone with oedema.</li></ul>`
  });

  /* ===================== 2. Sarcoidosis ===================== */
  add({
    id: "sarcoid-lofgren-xpert-neg-shins", chapter: "sarcoidosis", chapterTitle: "Sarcoidosis — Adults",
    title: "Red shins and hilar nodes", teaser: "A 34-year-old woman has 2 months of dry cough and tender red shins; her X-ray shows bilateral hilar nodes. In Bhutan, TB looks exactly like this. Exclude it, decide who needs steroids, and screen every organ.", specialty: "Respiratory medicine", hue: 165, level: 3, diff: 5, band: 6,
    badge: "Exclude TB First", diagnosis: "Löfgren syndrome (sarcoidosis stage I)",
    patient: "Woman, 34", setting: "Chest clinic, JDWNRH",
    vitals: { T: "37.6 °C", HR: "84", SpO2: "97%", RR: "16" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Missed TB or missed cardiac sarcoid is dangerous." },
    objectives: [
      { t: "Exclude TB", stages: [3] },
      { t: "Treat appropriately", stages: [4] },
      { t: "Screen and steroid safety", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "steroid-tb", t: "Steroids without excluding TB." },
      { id: "overtreat", t: "Steroids for self-limited disease." }
    ],
    intro: "<p>A 34-year-old woman has <b>dry cough</b>, <b>tender red shins</b> and <b>bilateral hilar lymphadenopathy</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Joints, eyes, TB contacts", a: "<b>Swollen painful ankles; no eye symptoms; no TB contact.</b>", k: "key", min: 1, why: "Erythema nodosum + ankle arthritis + hilar nodes = Löfgren.", sec: "presentation" },
        { t: "Night sweats, weight", a: "Mild fatigue; no weight loss.", k: "ok", min: 1, why: "TB features.", sec: "ddx" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, joints, eyes", a: "<b>Erythema nodosum on shins; ankle periarthritis; eyes white.</b>", k: "key", min: 1, why: "Löfgren features.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Sputum GeneXpert, calcium, ECG, eye exam", tier: 2, tat: 120, a: "<b>Xpert negative; calcium normal; ECG normal; slit lamp clear.</b>", k: "key", why: "TB excluded; organ screen.", sec: "glance" }
      ] },
      { type: "choose", tag: "TB", q: "Why is TB exclusion essential?", sec: "glance",
        teach: "TB is common in Bhutan and gives the same picture (hilar nodes, granulomas, uveitis, erythema nodosum); granulomas need AFB, culture/GeneXpert, fungal stains; check latent TB before immunosuppression.",
        options: [
          { t: "TB mimics sarcoid and steroids would worsen it — Xpert/culture and AFB on any biopsy", ok: true, why: "Same picture, opposite treatment.", ref: "Sarcoidosis chapter [1]; Bhutan note" },
          { t: "Not needed with erythema nodosum", ok: false, harm: 25, pit: "steroid-tb", why: "TB also causes erythema nodosum." },
          { t: "Start empirical TB treatment for everyone", ok: false, harm: 15, why: "Test for TB before treating." },
          { t: "Give steroids and see", ok: false, harm: 30, pit: "steroid-tb", why: "Exclude TB before any steroid." }
        ] },
      { type: "choose", tag: "Treat", q: "Probable Löfgren, TB excluded. Treatment?", sec: "manage",
        teach: "Löfgren: self-limited; NSAIDs (ibuprofen); low relapse. Asymptomatic or mild: no steroid, monitor.",
        options: [
          { t: "NSAID (ibuprofen); review X-ray and lung function — no steroid", ok: true, why: "Löfgren syndrome is self-limited.", ref: "Sarcoidosis chapter [1]" },
          { t: "Prednisolone 40 mg for a year", ok: false, harm: 20, pit: "overtreat", why: "Steroids are not needed for Löfgren." },
          { t: "Methotrexate", ok: false, harm: 20, pit: "overtreat", why: "Methotrexate is not indicated here." },
          { t: "Infliximab", ok: false, harm: 25, pit: "overtreat", why: "For refractory disease only." }
        ] },
      { type: "choose", tag: "Who needs steroids", multi: true, q: "Which features WOULD need prednisolone? Select all.", sec: "manage",
        teach: "Treat: heart, nervous system or eye involvement; renal/hepatic failure; moderate–severe hypercalcaemia; worsening lung function. Prednisolone 20–40 mg/day; higher for heart/brain.",
        options: [
          { t: "Heart block or ventricular arrhythmia", ok: true, why: "Cardiac sarcoid can cause sudden death.", ref: "Sarcoidosis chapter [1]" },
          { t: "Uveitis or facial palsy", ok: true, why: "Eye or nervous system involvement." },
          { t: "Moderate–severe hypercalcaemia", ok: true, why: "Organ-threatening calcium." },
          { t: "Asymptomatic hilar nodes alone", ok: false, harm: 15, pit: "overtreat", why: "Monitor only; most remit untreated." }
        ] },
      { type: "choose", tag: "Steroid safety", scene: "<p>Another patient with <b>cardiac sarcoid</b> starts <b>prednisolone 40 mg</b> for months.</p>", q: "Add?", sec: "drugs",
        teach: "Steroid > 20 mg/day for > 1 month: PJP prophylaxis (co-trimoxazole); alendronate; avoid calcium/vitamin D until serum and urine calcium normal; pacemaker/ICD for block/arrhythmia.",
        options: [
          { t: "Co-trimoxazole PJP prophylaxis, alendronate; pacemaker/ICD as indicated; hold calcium/vitamin D", ok: true, why: "Prevents PJP and bone loss; calcium can rise in sarcoid.", ref: "Sarcoidosis chapter [1]" },
          { t: "Calcium and vitamin D supplements", ok: false, harm: 20, why: "Avoid until calcium is normal." },
          { t: "Nothing else", ok: false, harm: 20, why: "PJP and bone protection needed." },
          { t: "Stop steroids after 1 week", ok: false, harm: 20, why: "Reassess steroids at 6–12 weeks." }
        ] },
      { type: "choose", tag: "Sparing", q: "Steroid-sparing drug if relapsing?", sec: "drugs",
        teach: "Methotrexate 10–15 mg once weekly for a 6-month trial with folic acid 1 mg daily; test HBV/HCV first; FBC and LFT monitoring.",
        options: [
          { t: "Methotrexate 10–15 mg ONCE WEEKLY with folic acid; HBV/HCV first; FBC/LFT", ok: true, why: "Weekly dosing; daily is fatal.", ref: "Sarcoidosis chapter [1]" },
          { t: "Methotrexate 10 mg daily", ok: false, harm: 40, why: "Daily methotrexate is a fatal error." },
          { t: "Methotrexate without blood monitoring", ok: false, harm: 25, why: "FBC and LFT every 2–4 weeks." },
          { t: "Methotrexate 100 mg weekly", ok: false, harm: 35, why: "Tenfold error: 10–15 mg weekly." }
        ] }
    ],
    debrief: `<ul><li><b>Hilar nodes + erythema nodosum + ankles</b> = Löfgren — but <b>exclude TB</b> first.</li>
      <li><b>Löfgren:</b> NSAIDs, no steroid.</li>
      <li><b>Steroids</b> (20–40 mg) for heart, eye, nerve, calcium, kidney or worsening lungs.</li>
      <li><b>&gt; 20 mg &gt; 1 month:</b> co-trimoxazole + alendronate; methotrexate weekly.</li></ul>`
  });

  /* ===================== 3. Scleroderma renal crisis ===================== */
  add({
    id: "ssc-renal-crisis-bp190-creat", chapter: "scleroderma-ctd", chapterTitle: "Systemic Sclerosis and Connective Tissue Diseases",
    title: "Tight skin, BP 190/110", teaser: "A 38-year-old woman has a year of white-then-blue fingers, tight skin now up to her chest, heartburn and breathlessness. Today BP 190/110 and her creatinine is rising. An ACE inhibitor now — and keep the steroids away.", specialty: "Rheumatology", hue: 355, level: 3, diff: 5, band: 6,
    badge: "ACE Inhibitor at Once", diagnosis: "Diffuse systemic sclerosis with scleroderma renal crisis",
    patient: "Woman, 38", setting: "Medical ward, JDWNRH",
    vitals: { BP: "190/110", HR: "98", SpO2: "93%", Creatinine: "2.1 mg/dL" }, start: 50, target: 125,
    decay: { grace: 125, every: 4, drop: 4, why: "Renal crisis destroys kidneys within days without an ACE inhibitor." },
    objectives: [
      { t: "Recognise renal crisis", stages: [3] },
      { t: "Treat and avoid triggers", stages: [4, 5] },
      { t: "Organ screening and other CTDs", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "steroid", t: "High-dose corticosteroids in SSc." },
      { id: "no-acei", t: "Not starting an ACE inhibitor." }
    ],
    intro: "<p>A 38-year-old with <b>Raynaud</b>, <b>tight skin to the chest</b>, reflux and breathlessness has <b>BP 190/110</b> and rising creatinine.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Timeline, medicines", a: "<b>Skin tightening over 1 year; started high-dose prednisolone 2 weeks ago for 'arthritis'.</b>", k: "key", min: 1, why: "High-dose steroids trigger renal crisis in early diffuse SSc.", sec: "glance" },
        { t: "Headache, vision", a: "Headache.", k: "ok", min: 1, why: "Severe hypertension symptoms.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Skin, fingers, chest", a: "<b>Skin thickening to upper arms and chest; digital pitting scars; basal crackles.</b>", k: "key", min: 1, why: "Diffuse cutaneous SSc with possible ILD.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Creatinine, film, urine, Scl-70/RNA pol III", tier: 2, tat: 120, a: "<b>Creatinine 2.1 and rising; fragments on film; RNA polymerase III positive.</b>", k: "key", why: "Haemolysis and rising creatinine; RNA pol III links to renal crisis.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "presentation",
        teach: "Renal crisis: sudden severe hypertension ± haemolysis, rising creatinine in early diffuse SSc (first 4–5 years). Diffuse SSc: Scl-70; RNA polymerase III (renal crisis, cancer).",
        options: [
          { t: "Scleroderma renal crisis in early diffuse SSc", ok: true, why: "Severe hypertension, haemolysis, rising creatinine, RNA pol III.", ref: "SSc chapter [1]" },
          { t: "Essential hypertension", ok: false, harm: 25, pit: "no-acei", why: "Sudden onset with SSc features." },
          { t: "Lupus nephritis — more steroids", ok: false, harm: 30, pit: "steroid", why: "Steroids trigger renal crisis." },
          { t: "TTP — plasma exchange only", ok: false, harm: 20, why: "SSc renal crisis needs ACE inhibitor." }
        ] },
      { type: "choose", tag: "Treat", q: "Immediate treatment?", sec: "manage",
        teach: "Renal crisis: ACE inhibitor immediately (e.g. captopril, enalapril); dialysis if needed. Avoid high-dose corticosteroids.",
        options: [
          { t: "ACE inhibitor now (captopril or enalapril); urgent referral; dialysis if needed", ok: true, why: "ACE inhibitors transformed renal crisis survival.", ref: "SSc chapter [1]" },
          { t: "Avoid ACE inhibitor because creatinine is rising", ok: false, harm: 35, pit: "no-acei", why: "ACE inhibitor is the treatment even with rising creatinine." },
          { t: "IV labetalol alone", ok: false, harm: 25, pit: "no-acei", why: "ACE inhibitor is essential." },
          { t: "Increase prednisolone", ok: false, harm: 35, pit: "steroid", why: "Steroids trigger renal crisis." }
        ] },
      { type: "choose", tag: "Steroid", q: "Her prednisolone?", sec: "manage",
        teach: "Avoid high-dose corticosteroids in SSc (trigger renal crisis).",
        options: [
          { t: "Reduce and avoid high-dose steroids", ok: true, why: "High-dose steroids trigger renal crisis.", ref: "SSc chapter [1]" },
          { t: "Continue high-dose", ok: false, harm: 30, pit: "steroid", why: "Trigger for renal crisis." },
          { t: "Pulse methylprednisolone", ok: false, harm: 35, pit: "steroid", why: "Avoid high-dose steroids." },
          { t: "Stop everything abruptly including ACE inhibitor", ok: false, harm: 30, pit: "no-acei", why: "Keep the ACE inhibitor going." }
        ] },
      { type: "choose", tag: "Screen", multi: true, q: "Organ care — select all.", sec: "manage",
        teach: "Screen at diagnosis: PFT, HRCT, echo; then echo + PFT every 1–2 years. ILD: mycophenolate. Raynaud: keep warm, long-acting nifedipine. Reflux: high-dose PPI.",
        options: [
          { t: "PFT, HRCT and echo now; repeat echo/PFT every 1–2 years", ok: true, why: "ILD and pulmonary hypertension screening.", ref: "SSc chapter [1]" },
          { t: "Mycophenolate if ILD confirmed", ok: true, why: "Mycophenolate treats SSc-related ILD." },
          { t: "High-dose PPI and reflux measures", ok: true, why: "She has oesophageal involvement." },
          { t: "No screening without symptoms", ok: false, harm: 15, why: "Screen even without symptoms." }
        ] },
      { type: "choose", tag: "Myositis", scene: "<p>Another woman, <b>60 kg</b>, can't rise from a chair or lift her head; heliotrope rash; CK high — <b>dermatomyositis</b>, swallowing safely.</p>", q: "Treatment?", sec: "populations",
        teach: "Myositis: prednisolone ~1 mg/kg (max 80 mg) daily; severe (dysphagia, respiratory weakness): methylprednisolone 0.5–1 g IV daily 3–5 days. Dermatomyositis: cancer link.",
        options: [
          { t: "Prednisolone 60 mg daily (1 mg/kg); screen for cancer", ok: true, why: "1 × 60 = 60 mg; dermatomyositis links to cancer.", ref: "SSc/CTD chapter [3]" },
          { t: "Prednisolone 600 mg", ok: false, harm: 35, why: "Tenfold error: the dose is 60 mg." },
          { t: "Avoid steroids — she has a CTD", ok: false, harm: 20, why: "Steroid avoidance is for SSc, not myositis." },
          { t: "Physiotherapy only", ok: false, harm: 20, why: "Dermatomyositis needs immunosuppression." }
        ] }
    ],
    debrief: `<ul><li><b>Early diffuse SSc + sudden severe hypertension + rising creatinine</b> = renal crisis.</li>
      <li><b>ACE inhibitor at once,</b> even as creatinine rises; dialysis if needed.</li>
      <li><b>Avoid high-dose steroids in SSc.</b></li>
      <li><b>Screen</b> PFT/HRCT/echo; myositis → prednisolone 1 mg/kg and cancer screen.</li></ul>`
  });

  /* ===================== 4. GPA ===================== */
  add({
    id: "gpa-crusting-nose-haemoptysis-rpgn", chapter: "vasculitis-adult", chapterTitle: "Systemic Vasculitis — Adults",
    title: "Blocked nose, now coughing blood", teaser: "A 42-year-old man, 70 kg, has had a crusting, bloody nose for 3 months despite antibiotics. Now he coughs blood, his ankles swell, BP 160/100, and his urine shows blood 3+ and protein 2+. This is a pulmonary–renal emergency.", specialty: "Rheumatology / nephrology", hue: 240, level: 3, diff: 5, band: 6,
    badge: "Pulmonary–Renal: Admit", diagnosis: "GPA with pulmonary–renal syndrome",
    patient: "Man, 42, 70 kg", setting: "Emergency, JDWNRH",
    vitals: { BP: "160/100", HR: "104", SpO2: "92%", Creatinine: "3.0 mg/dL" }, start: 50, target: 125,
    decay: { grace: 125, every: 4, drop: 4, why: "Alveolar haemorrhage and RPGN progress within days." },
    objectives: [
      { t: "Recognise vasculitis", stages: [3] },
      { t: "Exclude mimics and induce", stages: [4, 5] },
      { t: "Protect the patient", stages: [6, 7] }
    ],
    pitfalls: [
      { id: "abx-only", t: "More antibiotics only." },
      { id: "dose", t: "Steroid dose error." }
    ],
    intro: "<p>A 42-year-old with <b>3 months of crusting bloody nose</b> now has <b>haemoptysis</b>, oedema and <b>active urine sediment</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nose, ears, systemic", a: "<b>Crusting, epistaxis, ear pain; weight loss; night sweats.</b>", k: "key", min: 1, why: "GPA: sinus, ear, lung, kidney.", sec: "presentation" },
        { t: "Drugs, IV drug use", a: "None.", k: "ok", min: 1, why: "Secondary vasculitis causes.", sec: "manage" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Nose, chest, skin, heart", a: "<b>Nasal crusting; bilateral crackles; palpable purpura; no murmur.</b>", k: "key", min: 1, why: "No murmur argues against endocarditis.", sec: "ddx" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "Fresh urine microscopy, creatinine, CXR, ANCA, sputum TB, blood cultures", tier: 2, tat: 120, a: "<b>Red cell casts; creatinine 3.0; CXR: cavitating nodules; PR3-ANCA positive; Xpert negative; cultures negative.</b>", k: "key", why: "RPGN, cavities, PR3-ANCA; TB and endocarditis excluded.", sec: "glance" }
      ] },
      { type: "choose", tag: "Recognise", q: "Diagnosis?", sec: "glance",
        teach: "GPA: chronic sinusitis, crusting, epistaxis, lung nodules/cavities, haemoptysis, glomerulonephritis. Emergencies: alveolar haemorrhage, RPGN.",
        options: [
          { t: "GPA with pulmonary–renal syndrome — emergency", ok: true, why: "Upper airway, cavitating lung, RPGN, PR3-ANCA.", ref: "Vasculitis chapter [1][2]" },
          { t: "Chronic sinusitis — more antibiotics", ok: false, harm: 30, pit: "abx-only", why: "This is systemic vasculitis, not sinusitis." },
          { t: "Pulmonary TB", ok: false, harm: 20, why: "Xpert negative; RPGN and ANCA." },
          { t: "Endocarditis", ok: false, harm: 15, why: "No murmur, cultures negative." }
        ] },
      { type: "choose", tag: "Mimics", multi: true, q: "Before immunosuppression — select all.", sec: "ddx",
        teach: "Endocarditis (can give positive ANCA), TB (cavities), SLE (ANA, complement); test HBV/HCV; blood cultures.",
        options: [
          { t: "Blood cultures to exclude endocarditis (can be ANCA-positive)", ok: true, why: "Endocarditis mimics vasculitis.", ref: "Vasculitis chapter [1]" },
          { t: "TB tests for cavities", ok: true, why: "TB also causes lung cavities." },
          { t: "HBV/HCV, ANA and complement", ok: true, why: "Secondary vasculitis and SLE." },
          { t: "Skip tests and wait for a biopsy before any treatment", ok: false, harm: 25, why: "Don't delay induction in organ-threatening disease." }
        ] },
      { type: "choose", tag: "Induce", q: "70 kg. Induction?", sec: "manage",
        teach: "Organ- or life-threatening: admit; methylprednisolone 1 g IV daily × 3, then prednisolone 1 mg/kg/day tapered, plus rituximab or cyclophosphamide. 70 kg → 70 mg.",
        options: [
          { t: "Methylprednisolone 1 g IV daily × 3, then prednisolone 70 mg daily, plus rituximab or cyclophosphamide", ok: true, why: "1 mg/kg × 70 kg = 70 mg daily.", ref: "Vasculitis chapter [1][2]" },
          { t: "Prednisolone 700 mg daily", ok: false, harm: 35, pit: "dose", why: "Tenfold error: the dose is 70 mg." },
          { t: "Methylprednisolone 10 g IV", ok: false, harm: 35, pit: "dose", why: "Tenfold error: the dose is 1 g." },
          { t: "Oral prednisolone 10 mg only", ok: false, harm: 25, why: "Organ-threatening disease needs full induction." }
        ] },
      { type: "choose", tag: "Protect", multi: true, q: "Protect him — select all.", sec: "drugs",
        teach: "Pneumocystis prophylaxis (co-trimoxazole) with potent immunosuppression; prednisolone ≥ 7.5 mg/day: calcium, vitamin D, alendronate; stress-dose steroids for surgery/illness.",
        options: [
          { t: "Co-trimoxazole PJP prophylaxis", ok: true, why: "Potent immunosuppression.", ref: "Vasculitis chapter [1]" },
          { t: "Calcium, vitamin D and alendronate", ok: true, why: "Prednisolone ≥ 7.5 mg/day." },
          { t: "Stress-dose steroid advice", ok: true, why: "Long steroid use suppresses the adrenals." },
          { t: "Live vaccines now", ok: false, harm: 25, why: "Avoid live vaccines on immunosuppression." }
        ] },
      { type: "choose", tag: "Maintain", q: "After cyclophosphamide induction (3–6 months)?", sec: "manage",
        teach: "Maintenance: taper steroids; rituximab, methotrexate, azathioprine or mycophenolate for 1 to several years; cyclophosphamide switched after 3–6 months.",
        options: [
          { t: "Switch to azathioprine/methotrexate or rituximab maintenance; taper steroids", ok: true, why: "Limit cyclophosphamide exposure.", ref: "Vasculitis chapter [2]" },
          { t: "Continue cyclophosphamide for years", ok: false, harm: 25, why: "Switch cyclophosphamide after 3–6 months." },
          { t: "Stop all treatment", ok: false, harm: 25, why: "Stopping all treatment risks relapse." },
          { t: "High-dose steroids lifelong", ok: false, harm: 20, why: "Taper steroids to the lowest dose." }
        ] }
    ],
    debrief: `<ul><li><b>Crusting nose + haemoptysis + active urine</b> = GPA pulmonary–renal emergency.</li>
      <li><b>Exclude</b> endocarditis (ANCA+ possible), TB, SLE, hepatitis.</li>
      <li><b>Methylprednisolone 1 g × 3 → prednisolone 1 mg/kg</b> + rituximab/cyclophosphamide.</li>
      <li><b>Co-trimoxazole, bone protection;</b> maintenance after 3–6 months.</li></ul>`
  });

  /* ===================== 5. MDS ===================== */
  add({
    id: "mds-72m-macrocytic-transfusions", chapter: "myelodysplastic-syndromes", chapterTitle: "Myelodysplastic Syndromes (MDS)",
    title: "Macrocytic and not responding", teaser: "A 72-year-old man has macrocytic anaemia (Hb 7.8), platelets 90 and neutrophils 1.1. B12 tablets didn't help. He had chemotherapy for lymphoma 6 years ago. Exclude the mimics before the marrow.", specialty: "Haematology", hue: 345, level: 3, diff: 5, band: 6,
    badge: "Exclude, Then Marrow", diagnosis: "Therapy-related myelodysplastic syndrome",
    patient: "Man, 72", setting: "Haematology OPD, JDWNRH",
    vitals: { Hb: "7.8 g/dL", MCV: "108 fL", Platelets: "90 ×10⁹/L", Neutrophils: "1.1 ×10⁹/L" }, start: 55, target: 125,
    decay: { grace: 125, every: 5, drop: 3, why: "Cytopenias cause infections and bleeding." },
    objectives: [
      { t: "Exclude mimics", stages: [3] },
      { t: "Confirm", stages: [4] },
      { t: "Treat by risk", stages: [5, 6, 7] }
    ],
    pitfalls: [
      { id: "no-exclude", t: "Not excluding B12/folate and drugs." },
      { id: "iron", t: "Iron overload ignored." }
    ],
    intro: "<p>A <b>72-year-old</b> with <b>macrocytic anaemia and low platelets and neutrophils</b>; prior <b>chemotherapy</b>.</p>",
    stages: [
      { type: "history", q: "Ask.", hint: "Each step takes about 1 minute.", items: [
        { t: "Previous treatment, drugs, alcohol", a: "<b>Lymphoma chemotherapy 6 years ago; no methotrexate; no alcohol; no zinc supplements.</b>", k: "key", min: 1, why: "Prior chemotherapy raises MDS risk; drugs, alcohol and zinc mimic it.", sec: "presentation" },
        { t: "Infections, bruising", a: "Two chest infections this year; bruises easily.", k: "ok", min: 1, why: "Neutropenia and thrombocytopenia.", sec: "presentation" }
      ] },
      { type: "exam", q: "Examine.", hint: "Each step takes about 1 minute.", items: [
        { t: "Pallor, bruises, spleen", a: "<b>Pallor; bruises; spleen tip.</b>", k: "key", min: 1, why: "Cytopenia signs; splenomegaly in some.", sec: "presentation" }
      ] },
      { type: "tests", q: "Tests.", items: [
        { t: "B12, folate, copper, film, reticulocytes", tier: 2, tat: 120, a: "<b>B12 and folate normal; copper normal; hypogranular neutrophils, pseudo-Pelger-Huët; low reticulocytes.</b>", k: "key", why: "Excludes deficiency; film shows dysplasia.", sec: "ddx" }
      ] },
      { type: "choose", tag: "Exclude", multi: true, q: "Which mimics must be excluded? Select all.", sec: "glance",
        teach: "Exclude B12 and folate deficiency, copper deficiency, zinc excess, drugs (methotrexate, azathioprine), alcohol, autoimmune disease, aplastic anaemia, PNH.",
        options: [
          { t: "B12 and folate deficiency", ok: true, why: "Common, treatable macrocytosis.", ref: "MDS chapter [1]" },
          { t: "Copper deficiency / zinc excess", ok: true, why: "Copper deficiency and zinc excess mimic MDS." },
          { t: "Drugs and alcohol", ok: true, why: "Methotrexate, azathioprine, alcohol." },
          { t: "Nothing — macrocytosis in old age is MDS", ok: false, harm: 20, pit: "no-exclude", why: "Exclude treatable causes." }
        ] },
      { type: "choose", tag: "Confirm", q: "Next?", sec: "overview",
        teach: "Confirm: film and bone marrow with cytogenetics and mutation testing (marrow at national referral hospital; cytogenetics abroad). Blasts ≥ 20% = AML.",
        options: [
          { t: "Bone marrow with cytogenetics (sent abroad) — therapy-related MDS suspected", ok: true, why: "Marrow confirms and risk-stratifies.", ref: "MDS chapter [1]; Bhutan note" },
          { t: "Treat as B12 deficiency for longer", ok: false, harm: 20, pit: "no-exclude", why: "His B12 level is normal on testing." },
          { t: "Start azacitidine without marrow", ok: false, harm: 25, why: "Confirm and stratify first." },
          { t: "Iron tablets", ok: false, harm: 20, why: "This is not iron deficiency." }
        ] },
      { type: "choose", tag: "Lower risk", q: "Marrow: lower-risk MDS, blasts < 5%. He needs transfusions every month.", sec: "manage",
        teach: "Supportive: transfusions for symptoms; ESA helps 15–20% mainly if not transfusion-dependent with low EPO; chelation if ferritin > 1000.",
        options: [
          { t: "Transfuse for symptoms; check EPO for an ESA trial; monitor ferritin", ok: true, why: "Supportive care is the mainstay.", ref: "MDS chapter [1]" },
          { t: "Stem cell transplant at 72 for lower-risk disease", ok: false, harm: 20, why: "Transplant is for younger, fit, higher-risk patients." },
          { t: "Refuse transfusion", ok: false, harm: 25, why: "Transfuse when symptomatic." },
          { t: "High-dose chemotherapy", ok: false, harm: 25, why: "High-dose chemo is not for lower-risk MDS." }
        ] },
      { type: "choose", tag: "Iron", q: "After 2 years, ferritin 1400 ng/mL.", sec: "drugs",
        teach: "Iron chelation (desferrioxamine) for lower-risk MDS with ferritin > 1000.",
        options: [
          { t: "Iron chelation with desferrioxamine", ok: true, why: "Ferritin > 1000 in lower-risk MDS.", ref: "MDS chapter [1]" },
          { t: "Ignore it", ok: false, harm: 20, pit: "iron", why: "Iron overload damages organs." },
          { t: "Stop all transfusions", ok: false, harm: 25, why: "Chelate iron instead of stopping transfusions." },
          { t: "Iron tablets", ok: false, harm: 30, pit: "iron", why: "He is already iron overloaded." }
        ] },
      { type: "choose", tag: "Fever", q: "He presents with fever 38.6 °C, neutrophils 0.4.", sec: "populations",
        teach: "Treat infections promptly; febrile neutropenia is an emergency.",
        options: [
          { t: "Febrile neutropenia — cultures and immediate IV antibiotics", ok: true, why: "Febrile neutropenia is an emergency in MDS.", ref: "MDS chapter [1]" },
          { t: "Oral antibiotics, review next week", ok: false, harm: 30, why: "Febrile neutropenia is an emergency." },
          { t: "Wait for culture result", ok: false, harm: 30, why: "Give antibiotics now, not after cultures return." },
          { t: "Transfuse platelets only", ok: false, harm: 25, why: "Treat the infection first." }
        ] }
    ],
    debrief: `<ul><li><b>Older + macrocytic cytopenias + prior chemo</b> → MDS.</li>
      <li><b>Exclude</b> B12/folate, copper/zinc, drugs, alcohol; marrow with cytogenetics.</li>
      <li><b>Lower risk:</b> transfusion, ESA, chelation if ferritin &gt; 1000; <b>higher risk:</b> azacitidine; transplant only cure.</li>
      <li><b>Febrile neutropenia</b> = emergency.</li></ul>`
  });
})();
