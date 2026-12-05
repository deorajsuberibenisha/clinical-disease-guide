/* Chest wall pain (costochondritis, chest wall syndrome, Tietze syndrome). NEW disease (batch N-36, 5 Dec 2026).
   Sources read directly: Verdon et al., BMC Fam Pract 2007 (chest wall syndrome cohort in primary care — full text: CWS the commonest cause
   of chest pain in general practice (~44.6% of chest pain), all ages, sex ratio 1:1, well localised, worse with position/movement,
   tender point reproduces pain, benign at 1 year but recurs in half); Bösner et al., CMAJ 2010 (Marburg Heart Score — full text: 5 items,
   score ≤ 2 negative: sensitivity 86.4%, specificity 75.2%, NPV 97.3%); Merck Manual Professional — Chest pain (2026: musculoskeletal
   chest wall pain persistent, worse with movement, tender; clinical evaluation; red flags and serious causes). Bhutan STG 2024: no section;
   NEML 2025: paracetamol, ibuprofen, diclofenac. */
registerPage({
id: "chest-wall-pain",
title: "Chest Wall Pain & Costochondritis",
subtitle: "The commonest cause of chest pain in primary care. Pain that is well localised, worse with movement or breathing, and reproduced by pressing on the chest wall is usually benign — but pressing pain does not rule out the heart. Use the Marburg score and red flags, then reassure, give simple analgesia and explain that it may come back",
age: "Adults and adolescents", specs: ["medicine", "rheum", "emerg"],
keywords: ["chest wall pain", "costochondritis", "chest wall syndrome", "Tietze syndrome", "musculoskeletal chest pain", "rib pain", "sternal pain", "precordial catch", "Marburg heart score", "non-cardiac chest pain", "slipping rib"],
related: ["acs-adult", "angina-adult", "pericarditis-adult", "gerd-adult", "anxiety-adult", "fibromyalgia-adult", "viral-skin", "pneumothorax-adult", "vte-adult"],
updated: "5 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Chest wall syndrome (CWS) was the diagnosis in about 45% of chest pain seen by general practitioners — more common than heart disease. It affects all ages, men and women equally, and is benign, though it recurs in about half (Verdon 2007).${r(1)}</p>
<div class="glance">
<div><h4>Typical</h4><p>Well-localised, sharp or aching, lasts hours to weeks, worse with movement, posture or deep breaths.</p></div>
<div><h4>Key sign</h4><p>Pressing a tender point <b>reproduces the patient's own pain</b>.</p></div>
<div><h4>Rule out heart</h4><p><b>Marburg Heart Score</b> ≤ 2: coronary disease unlikely (NPV 97%) — but act on red flags.</p></div>
<div><h4>Costochondritis</h4><p>Tender costal cartilages (often ribs 2–5), no swelling.</p></div>
<div><h4>Tietze</h4><p>Painful <b>swelling</b> of one upper costal cartilage.</p></div>
<div><h4>Treat</h4><p>Explanation, paracetamol or NSAID, heat, avoid straining activity; recurrences are common.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan STG 2024 has no chest wall pain section. At BHUs and district hospitals, an <b>ECG</b> is available for anyone with risk factors or atypical features, and troponin at referral hospitals. NEML 2025 has paracetamol, ibuprofen and diclofenac. In Bhutan, also think of <b>tuberculosis</b> of the rib or spine and of herpes zoster before the rash. ${LB.bt()}</p>`)}
` },

{ id: "overview", title: "Types", html: `
${tbl(["Type", "Features"], [
["Chest wall syndrome (non-specific)", "Localised tender point(s), pain with movement; commonest"],
["Costochondritis", "Tender costochondral or costosternal junctions, no swelling"],
["Tietze syndrome", "Tender swelling of one upper (2nd–3rd) costal cartilage"],
["Muscle strain / trauma", "After coughing, lifting, sport or a fall; rib fracture if bony tenderness"],
["Precordial catch", "Brief sharp stabs on breathing in, young people"],
["Referred from spine", "Unilateral pain, spine disease, no tender point (Verdon)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Chest wall pain", [F.s("Strain, cough, posture, minor trauma, or unknown"), F.a, F.e("Inflamed or sensitive cartilage, joint or muscle"), F.a, F.e("Local tenderness, pain with movement"), F.a, F.e("Fear of heart disease → anxiety, repeat visits")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Verdon 2007", "Marburg 2010", "This guide"], [
["Role of palpation", "Tender point reproducing pain is key to diagnosis", "'Not reproducible by palpation' scores 1 point for CAD", "Reproducible pain supports CWS but does not exclude ACS"],
["Use of score", "—", "Score ≤ 2 rules out CAD in primary care", "Use with red flags and ECG when in doubt"],
["Follow-up", "Benign at 1 year; recurs in half", "—", "Review if pain changes"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pain usually moderate, well localised, continuous or in bouts from seconds to days, made worse by position or movement (Verdon).${r(1)} Examine: palpate sternum, costal cartilages, ribs and intercostal muscles; check for swelling (Tietze), rash, breast lumps, spine; listen to heart and lungs.</p>
` },

{ id: "ddx", title: "What else it could be — red flags", html: `
${tbl(["Condition", "Clue"], [
["Acute coronary syndrome", "Exertional or pressure-like pain, sweating, breathless, risk factors, ECG changes"],
["Pulmonary embolism", "Sudden breathlessness, pleuritic pain, tachycardia, leg swelling, low SpO₂"],
["Pericarditis", "Sharp pain better sitting forward, friction rub, ECG changes"],
["Pneumothorax", "Sudden pain and breathlessness, reduced breath sounds"],
["Aortic dissection", "Tearing pain to back, BP difference"],
["Herpes zoster", "Band-like burning pain on one side, rash follows (Merck)"],
["Rib metastasis / myeloma / TB", "Night pain, weight loss, fever, focal bony pain (bone scan if persistent — Merck)"],
["Reflux, oesophageal spasm", "Burning, meals, lying down"],
["Fibromyalgia", "Widespread pain, fatigue, poor sleep"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>Typical chest wall pain with a low Marburg score and no red flags needs no tests (clinical evaluation — Merck).${r(3)} Do an <b>ECG</b> if any doubt, age or risk factors; troponin if acute coronary syndrome is possible; chest X-ray for respiratory signs, trauma or weight loss; ESR/CRP and imaging for persistent focal bony pain or fever.</p>
` },

{ id: "staging", title: "Marburg Heart Score and red flags", html: `
<p>Score the five items and tick any red flag.</p>
<div class="calc" data-calc="chestwall"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li><b>Explain</b> the diagnosis clearly; show the tender point; anxiety is common in both patient and doctor (Verdon).${r(1)}</li>
<li>Paracetamol or an NSAID (oral or topical) for 1–2 weeks; local heat.</li>
<li>Reduce aggravating activity (heavy lifting, strenuous upper-body exercise); gentle stretching.</li>
<li>Treat cough if it is the trigger.</li>
<li>Persistent or recurrent: physiotherapy; consider local steroid–anaesthetic injection (specialist); look again for another cause.</li>
<li>Advise to come back if pain becomes exertional, with breathlessness, sweating or fainting.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Medicine (NEML)", "Dose", "Notes"], [
[dr("paracetamol"), "1 g 6-hourly (max 4 g)", "First line"],
[dr("ibuprofen"), "400 mg 8-hourly with food, 1–2 weeks", "Avoid in ulcer, kidney disease, heart failure"],
[dr("diclofenac"), "50 mg 8-hourly with food, short course", "Alternative NSAID"]])}
<p>No source read gives a specific drug trial for chest wall pain; doses are from the drug cards.</p>
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Adolescents", "Common; precordial catch; reassure"],
["Older adults", "Heart disease more likely — ECG; osteoporotic rib fracture after cough"],
["Women", "Breast examination; Marburg age threshold is 65 for women, 55 for men"],
["After cough or pneumonia", "Muscle strain or rib fracture"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Man of 58 with tender sternum but pain on climbing stairs", "Marburg ≥ 3 (age, exercise) — ECG, troponin/stress testing; do not stop at the tender point"],
["Anxious 22-year-old with pain reproduced by pressing rib 3", "Score 0–1: explain, NSAID, no tests"],
["Persistent focal rib pain with weight loss", "X-ray, ESR, bone scan — TB or tumour"]])}
` },

{ id: "complications", title: "Complications", html: `<ul><li>Recurrence (about half at 1 year — Verdon)</li><li>Anxiety, repeated emergency visits</li><li>NSAID side effects</li></ul>` },

{ id: "followup", title: "Follow-up", html: `<p>Review in 2–4 weeks if not settling; reassess for another cause if pain changes character.</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Costal cartilages", src: "images/costal-cartilages.png", mod: "Diagram", ctx: "Anatomy", loc: "Anterior chest", find: "Costal cartilages joining ribs to sternum", interp: "Tender junctions = costochondritis; swollen = Tietze", by: "Anatomography (BodyParts3D)", page: "https://commons.wikimedia.org/wiki/File:Costal_cartilages_frontal.png", lic: "CC BY-SA 2.1 JP" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chest pain in clinic", [F.d("Red flags (unstable vitals, exertional, breathless, sweating, ECG change)?"), F.a, F.b([["Yes", F.e("Emergency pathway (ACS, PE, dissection)")], ["No", F.s("Marburg Heart Score")]]), F.a, F.d("Score ≥ 3?"), F.a, F.b([["Yes", F.e("ECG ± troponin, cardiac assessment")], ["No (≤ 2)", F.ok("Tender point reproduces pain → chest wall pain: reassure, analgesia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Tender chest = not cardiac", "ACS can co-exist", "Score + red flags + ECG"],
["Repeated tests in a low-risk young person", "Anxiety, cost", "Explain; no tests"],
["Missing zoster", "Pain before rash", "Warn; check skin"],
["Missing TB or tumour", "Night pain, weight loss", "Investigate persistent focal pain"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of chest pain in general practice?", "Chest wall syndrome.")}
${qa("Intern/MO", "Five items of the Marburg Heart Score?", "Age/sex (F ≥ 65, M ≥ 55), known vascular disease, pain worse with exercise, pain not reproducible by palpation, patient thinks it is cardiac.")}
${qa("Intern/MO", "Costochondritis vs Tietze?", "Tietze has visible swelling of one upper costal cartilage.")}
${qa("Specialist", "Negative predictive value of Marburg ≤ 2?", "97.3% (Bösner 2010).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Verdon F, Burnand B, Herzig L, et al. Chest wall syndrome among primary care patients: a cohort study. BMC Fam Pract 2007;8:51. <a href="https://doi.org/10.1186/1471-2296-8-51" target="_blank" rel="noopener">doi:10.1186/1471-2296-8-51</a></li>
<li id="ref-2">Bösner S, Haasenritter J, Becker A, et al. Ruling out coronary artery disease in primary care: development and validation of a simple prediction rule. CMAJ 2010;182(12):1295–1300. <a href="https://doi.org/10.1503/cmaj.100212" target="_blank" rel="noopener">doi:10.1503/cmaj.100212</a></li>
<li id="ref-3">Chest pain. Merck Manual Professional Version. 2026. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/symptoms-of-cardiovascular-disorders/chest-pain" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Verdon 2007", "<span class='pass'>Read directly</span>", "Full text (Europe PMC)"],
["Bösner 2010 Marburg", "<span class='pass'>Read directly</span>", "Full text (PMC): items and accuracy"],
["Merck chest pain", "<span class='pass'>Read directly</span>", "Musculoskeletal row and red flags"],
["Tietze/costochondritis distinction", "<span class='unv'>Not read</span>", "Standard teaching; not in sources read"],
["Treatment", "<span class='unv'>Not read</span>", "No trial-based treatment source; standard analgesia"],
["DOIs", "<span class='pass'>Verified</span>", "Crossref"],
["Calculator", "<span class='pass'>Tested</span>", "chestwall"]], "qc")}` }
]
});
