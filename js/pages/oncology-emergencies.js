/* Oncology emergencies: tumour lysis syndrome, hypercalcaemia of malignancy, superior vena cava obstruction, hyperleukocytosis —
   NEW (batch N-100, 14 Dec 2026). Related: febrile-neutropenia, cord-compression-adult, leukaemia-lymphoma, lung-cancer-adult, calcium-adult,
   potassium-adult, aki-adult, myeloma-adult, palliative-care, chemo-symptoms.
   Sources read: Bhutan STG 2024 — no tumour lysis / oncology-emergency section (grep 0). Long B et al. Just the facts: tumour lysis syndrome,
   CJEM 2026 (PMC13658288): Cairo-Bishop laboratory and clinical criteria, risk factors (bulky, high-turnover tumours, high LDH, dehydration,
   CKD), ED tests, IV fluids, avoid K/PO4/Ca in fluids (consensus), hyperkalaemia treatment, calcium only if symptomatic, rasburicase
   (contraindicated in G6PD deficiency, pregnancy, lactation; anaphylaxis), allopurinol for prevention only, no urinary alkalinisation,
   dialysis indications. Merck Manual Professional, Hypercalcaemia: humoral hypercalcaemia of malignancy (low PTH), saline 1–2 L over 2–4 h,
   furosemide only after volume repletion, zoledronic acid 4 mg IV, pamidronate 60–90 mg IV, calcitonin 4–8 IU/kg SC every 12 h, denosumab
   if bisphosphonate-refractory, steroids for vitamin-D-mediated (lymphoma). Merck Lung carcinoma: SVC syndrome features and treatment by
   tumour type. Marked: Cairo-Bishop phosphate cut-offs (table truncated), hyperleukocytosis section and SVCO stent/steroid points
   (expert), Bhutan referral (local). Merck TLS/oncologic-emergency pages returned 404. No image used. */
registerPage({
id: "oncology-emergencies",
title: "Oncology emergencies: tumour lysis, hypercalcaemia, SVC obstruction",
subtitle: "Metabolic and structural emergencies caused by cancer or its treatment. Tumour lysis syndrome follows rapid tumour cell death; hypercalcaemia of malignancy causes confusion, vomiting and kidney failure; superior vena cava obstruction causes face and arm swelling. Spinal cord compression and neutropenic sepsis have their own pages.",
age: "Adults and children", specs: ["onc", "emerg", "medicine"],
keywords: ["tumour lysis syndrome", "tumor lysis syndrome", "TLS", "Cairo-Bishop", "rasburicase", "hyperuricaemia", "hypercalcaemia of malignancy", "hypercalcemia", "zoledronic acid", "SVC obstruction", "superior vena cava syndrome", "SVCO", "hyperleukocytosis", "leukostasis", "oncologic emergency"],
related: ["febrile-neutropenia", "cord-compression-adult", "leukaemia-lymphoma", "lung-cancer-adult", "calcium-adult", "potassium-adult", "aki-adult", "myeloma-adult", "palliative-care", "chemo-symptoms"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead"><b>TLS:</b> ≥ 2 of high urate, potassium, phosphate or low calcium after starting treatment; clinical TLS adds AKI, arrhythmia or seizure — fluids, treat potassium, rasburicase (not allopurinol) for established TLS, dialysis if needed (Long 2026).${r(1)} <b>Hypercalcaemia:</b> saline first, then zoledronic acid (Merck).${r(2)} <b>SVCO:</b> sit up, oxygen, tissue diagnosis before treatment unless airway threatened (Merck).${r(3)}</p>
<div class="glance">
<div><h4>TLS high risk</h4><p>Burkitt, ALL/AML with high WBC, bulky lymphoma.</p></div>
<div><h4>TLS timing</h4><p>3 days before to 7 days after treatment.</p></div>
<div><h4>Never</h4><p>Urine alkalinisation in TLS.</p></div>
<div><h4>Calcium &gt; 3.5</h4><p>Severe — admit, IV saline.</p></div>
<div><h4>Bisphosphonate</h4><p>Takes 2–4 days to work.</p></div>
<div><h4>SVCO</h4><p>Lung cancer and lymphoma — biopsy first.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No oncology-emergency section in the Bhutan STG 2024 ${r(4)}. Rasburicase, zoledronic acid, dialysis and radiotherapy are not available outside the national referral hospital, and radiotherapy is not available in Bhutan — SVCO and cord compression may need referral to India ${LB.loc()}. District hospitals can start fluids, treat hyperkalaemia, give allopurinol and steroids, and refer early ${LB.loc()}. Check G6PD status before rasburicase — G6PD deficiency occurs in Bhutan (see g6pd-deficiency).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The conditions", html: `
${tbl(["Emergency", "Main causes", "Mechanism"], [
["Tumour lysis syndrome", "Burkitt lymphoma, ALL, AML with high count, bulky lymphoma; rarely solid tumours (Long 2026)", "Cell death releases potassium, phosphate, nucleic acids (→ uric acid) → AKI, arrhythmia, low calcium"],
["Hypercalcaemia of malignancy", "Squamous lung, breast, kidney, myeloma, lymphoma (Merck)", "PTHrP (humoral), bone metastases, calcitriol (lymphoma)"],
["SVC obstruction", "Lung cancer (most), lymphoma, thrombosis around lines (Merck)", "Compression/invasion/thrombus of the SVC"],
["Hyperleukocytosis", "AML/ALL/CML with WBC &gt; 100 × 10⁹/L", "Leukostasis in lungs and brain " + LB.exp()],
["Spinal cord compression", "See cord-compression-adult", ""],
["Neutropenic sepsis", "See febrile-neutropenia", ""]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Tumour lysis (Long 2026)", [F.e("Chemotherapy / high cell turnover → mass cell death"), F.a, F.b([["K⁺ release", F.e("Arrhythmia")], ["PO₄ release", F.e("Ca-phosphate precipitates → low Ca, AKI")], ["Nucleic acids", F.e("Uric acid crystals → AKI")]]), F.a, F.e("Oliguric AKI → worse K⁺ and PO₄")])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Source view", "Common practice", "This guide"], [
["Urinary alkalinisation in TLS", "Not recommended (Long 2026)", "Still used in some units", "Do not alkalinise"],
["Allopurinol in established TLS", "Prevention only, unless rasburicase impossible (Long 2026)", "Often only option", "Use if rasburicase unavailable; refer"],
["Steroids in SVCO", "Only for steroid-responsive tumours (lymphoma) or with radiotherapy " + LB.exp(), "Given blind", "Avoid before biopsy if lymphoma possible"],
["Furosemide in hypercalcaemia", "Only after volume repletion (Merck)", "Given early", "Saline first"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Emergency", "Features"], [
["TLS", "Nausea, vomiting, lethargy, oliguria, cramps, tetany, seizures, palpitations/arrhythmia (Long 2026)"],
["Hypercalcaemia", "Thirst, polyuria, constipation, abdominal pain, confusion, drowsiness, short QT; often with known advanced cancer (Merck)"],
["SVCO", "Face/neck/arm swelling, head fullness or headache worse lying/bending, breathlessness when supine, dilated chest/neck veins, plethora; stridor = emergency (Merck)"],
["Hyperleukocytosis", "Breathlessness, hypoxia, confusion, visual change, bleeding " + LB.exp()]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Picture", "Also consider"], [
["AKI in a cancer patient", "Dehydration, sepsis, nephrotoxic drugs, obstruction, contrast (see aki-adult)"],
["High calcium", "Primary hyperparathyroidism (high PTH), vitamin D toxicity, sarcoidosis, TB (see calcium-adult, hyperparathyroidism)"],
["Facial swelling", "Angioedema, nephrotic syndrome, cellulitis, heart failure"],
["Confusion", "Brain metastases, hyponatraemia, sepsis, opioids, hypoglycaemia"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Emergency", "Tests"], [
["TLS", "Urea, creatinine, K⁺, phosphate, calcium, magnesium, urate, LDH, FBC, gas/lactate, ECG; repeat every 6–12 h (Long 2026)"],
["Hypercalcaemia", "Albumin-corrected or ionised calcium, PTH (low in malignancy), phosphate, creatinine, ECG (Merck)"],
["SVCO", "Contrast CT chest; tissue diagnosis (lymph node, sputum, bronchoscopy) before treatment if stable (Merck)"],
["Hyperleukocytosis", "FBC, film, coagulation, TLS tests, avoid falsely low K⁺/O₂ in samples " + LB.exp()]])}
<p>Corrected calcium (mmol/L) = measured + 0.02 × (40 − albumin g/L) ${LB.exp("formula")}.</p>
` },

{ id: "staging", title: "TLS check tool", html: `
<p>Enter the latest results: the tool applies the Cairo-Bishop definition and gives a treatment checklist (Long 2026). Phosphate cut-offs (adult 1.45, child 2.1 mmol/L) are the standard Cairo-Bishop values ${LB.exp()}.</p>
<div class="calc" data-calc="tlscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<h4>Tumour lysis syndrome (Long 2026)</h4>
<ul>
<li><b>Prevention</b> (high risk before chemotherapy): IV fluids 2–3 L/m²/day, ${dr("allopurinol")} 100 mg/m² every 8 h (adult 300 mg/day) from 1–2 days before treatment ${LB.exp("doses")}; monitor bloods 6–12-hourly.</li>
<li><b>Established TLS:</b> cardiac monitor; IV fluids 150–200 mL/h aiming for urine output 80–100 mL/h if not overloaded; no K⁺, PO₄ or Ca in the fluids; avoid thiazides and nephrotoxins.</li>
<li>Hyperkalaemia with ECG changes: ${dr("calcium_gluconate")} IV, ${dr("insulin_soluble")} with ${dr("dextrose")}, ${dr("salbutamol")} nebuliser (see potassium-adult).</li>
<li>Hypocalcaemia: treat only if symptomatic (tetany, seizure, arrhythmia).</li>
<li>Hyperuricaemia: rasburicase 0.2 mg/kg IV ${LB.exp("dose")} — contraindicated in G6PD deficiency, pregnancy, breastfeeding; anaphylaxis risk.</li>
<li><b>No urinary alkalinisation</b> (${dr("sodium_bicarbonate")} worsens calcium-phosphate precipitation).</li>
<li>Dialysis: oliguria/anuria, overload, refractory K⁺/PO₄/urate/acidosis, symptomatic hypocalcaemia, uraemia.</li>
</ul>
<h4>Hypercalcaemia of malignancy (Merck)</h4>
<ul>
<li>0.9% saline 1–2 L over 2–4 h, then 200–300 mL/h to keep urine output ~100–150 mL/h ${LB.exp("rate")}; ${dr("furosemide")} only after volume repletion if overloaded.</li>
<li>Zoledronic acid 4 mg IV over 15 min (reduce in kidney failure) or pamidronate 60–90 mg IV; effect starts in 2–4 days and lasts weeks.</li>
<li>Calcitonin 4–8 IU/kg SC every 12 h for a fast, short effect; denosumab if bisphosphonate-refractory or severe kidney failure.</li>
<li>Lymphoma/myeloma (calcitriol-mediated): ${dr("prednisolone")} 20–40 mg daily (Merck).</li>
<li>Stop calcium, vitamin D, thiazides; treat the cancer; consider palliative goals.</li>
</ul>
<h4>SVC obstruction (Merck)</h4>
<ul>
<li>Sit up, oxygen; stridor or airway compromise → urgent senior/ENT help and ${dr("dexamethasone")} ${LB.exp()}.</li>
<li>Get a tissue diagnosis first if stable — treatment depends on the tumour: chemotherapy (small cell, lymphoma), radiotherapy (non-small cell) or both.</li>
<li>Endovascular stenting gives fast relief where available ${LB.exp()}; anticoagulation if thrombus (line-related).</li>
</ul>
<h4>Hyperleukocytosis ${LB.exp()}</h4>
<ul><li>IV fluids, TLS prevention, hydroxyurea/urgent chemotherapy at the referral centre; avoid red cell transfusion until count falls (raises viscosity); platelets if bleeding.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "Note"], [
[dr("allopurinol"), "TLS prevention", "Reduce dose in kidney failure"],
["Rasburicase", "Established TLS / high urate", "Not in NEML; G6PD test first " + LB.loc()],
[dr("calcium_gluconate") + ", " + dr("insulin_soluble") + ", " + dr("salbutamol"), "Hyperkalaemia", "See potassium-adult"],
["Zoledronic acid / pamidronate", "Hypercalcaemia", "Jaw osteonecrosis, kidney toxicity (Merck)"],
[dr("prednisolone") + " / " + dr("dexamethasone"), "Lymphoma hypercalcaemia; SVCO airway", "After biopsy where possible"],
[dr("furosemide"), "Overload only", "Not first line"]])}
` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children with ALL / Burkitt", "Highest TLS risk — referral centre protocol, hourly urine output"],
["Pregnancy", "Rasburicase contraindicated (Long 2026)"],
["G6PD deficiency", "Rasburicase causes haemolysis and methaemoglobinaemia (Long 2026)"],
["Kidney failure", "Lower allopurinol and zoledronic dose; early dialysis"],
["End of life", "Hypercalcaemia may be a terminal event — discuss goals; treat if it relieves symptoms (see palliative-care)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Child with new ALL, WBC 180, K⁺ 5.8, urate high", "Fluids, allopurinol, cardiac monitor, urgent referral; no potassium in fluids"],
["Known lung cancer, drowsy, calcium 3.6", "Saline, then zoledronic acid; discuss goals of care"],
["Face swelling, raised arm veins, no diagnosis", "Sit up, CT chest, biopsy; avoid blind steroids"],
["Tetany during TLS", "IV calcium gluconate (symptomatic) — then dialysis discussion"],
["Rasburicase unavailable", "Allopurinol, fluids, dialysis referral"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["AKI needing dialysis; arrhythmia; seizures; death (TLS)", "Long 2026"],
["Coma, arrhythmia, AKI (hypercalcaemia)", "Merck"],
["Airway obstruction, cerebral oedema (SVCO)", "Merck"],
["Jaw osteonecrosis (bisphosphonates)", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>TLS bloods 6–12-hourly for 72 h after chemotherapy starts.</li>
<li>Calcium every 1–2 days until stable; repeat bisphosphonate if it recurs (Merck).</li>
<li>Oncology review for definitive cancer treatment or palliative plan.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cancer patient, abnormal bloods", [F.d("Which emergency?"), F.a, F.b([["K⁺/PO₄/urate ↑, Ca ↓", F.e("TLS: fluids, K⁺ treatment, rasburicase, dialysis")], ["Ca ↑", F.e("Saline → zoledronic acid → treat cancer")], ["Swollen face/arms", F.e("SVCO: sit up, CT, biopsy, then treat")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Alkalinising urine in TLS", "Calcium-phosphate precipitation, worse hypocalcaemia", "Fluids only"],
["Giving calcium for asymptomatic low Ca", "Precipitation in kidneys", "Only if symptomatic"],
["Rasburicase without G6PD check", "Haemolysis", "Ask/test first"],
["Furosemide before fluids in hypercalcaemia", "Worse dehydration and calcium", "Saline first"],
["Steroids before biopsy in SVCO", "Lymphoma diagnosis lost", "Biopsy first if stable"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which tumours cause TLS most often?", "High-turnover blood cancers: Burkitt lymphoma, ALL, AML with high count (Long 2026).")}
${qa("Student", "Name the four laboratory changes of TLS.", "High uric acid, high potassium, high phosphate, low calcium (Cairo-Bishop).")}
${qa("Intern/MO", "Why not alkalinise urine in TLS?", "It promotes calcium-phosphate precipitation and lowers calcium further (Long 2026).")}
${qa("Intern/MO", "First step in hypercalcaemia of malignancy?", "IV 0.9% saline 1–2 L over 2–4 h (Merck).")}
${qa("Specialist", "Contraindications to rasburicase?", "G6PD deficiency, pregnancy, lactation (Long 2026).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Long B, et al. Just the facts: tumour lysis syndrome. CJEM 2026. <a href="https://europepmc.org/article/PMC/PMC13658288" target="_blank" rel="noopener">europepmc.org</a></li>
<li id="ref-2">Merck Manual Professional Version. Hypercalcemia. <a href="https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/electrolyte-disorders/hypercalcemia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-3">Merck Manual Professional Version. Lung carcinoma (superior vena cava syndrome). <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/tumors-of-the-lungs/lung-carcinoma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-4">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no oncology-emergency section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read</span>", "Not covered"],
["Long 2026 TLS, Merck hypercalcaemia, Merck lung carcinoma (SVCO)", "<span class='pass'>Read directly</span>", "Criteria, fluids, drugs"],
["Phosphate cut-offs, doses of allopurinol/rasburicase, hyperleukocytosis, SVCO stenting", "<span class='warn'>Expert opinion</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "tlscheck"]], "qc")}` }
]
});
