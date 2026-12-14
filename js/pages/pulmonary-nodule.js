/* Solitary / incidental pulmonary nodule — NEW (batch N-100, 14 Dec 2026).
   Related: lung-cancer-adult, tb-adult, copd-adult, lung-abscess-adult, bronchiectasis-adult, cancer-warning-adult.
   Sources read: Bhutan STG 2024 — no pulmonary nodule section (grep 0). Merck Manual Professional, Solitary pulmonary nodule: definition
   (round/oval lesion ≤ 3 cm surrounded by lung), causes (granulomas, pneumonia, cysts, primary lung cancer, metastases, hamartoma),
   malignancy probability < 1% for all incidentally found nodules but rising with age, smoking, size, history of cancer, occupational
   exposures; features of malignancy (spiculated/irregular margin, growth with volume-doubling 21–400 days, upper lobe) and benignity
   (central, laminated, popcorn calcification; stable 2 years); imaging recommendations depend on size, solid/part-solid/ground-glass type
   and risk (Fleischner 2017, BTS, Lung-RADS cited); PET-CT for intermediate/high probability, false negative < 8 mm; biopsy options
   (CT-guided needle, bronchoscopy/EBUS, surgical). Fleischner 2017 size/interval table not read directly — marked. Marked: Bhutan TB
   and CT access (local). No image used. */
registerPage({
id: "pulmonary-nodule",
title: "Lung nodule (solitary or incidental pulmonary nodule)",
subtitle: "A round spot in the lung up to 3 cm across, usually found by chance on a chest X-ray or CT. Most are benign — old TB or other granulomas, scars, hamartomas — but some are early lung cancer. Size, shape, calcification, growth and smoking history decide whether it can be ignored, followed with CT, or sampled.",
age: "Adults (≥ 35 years for Fleischner rules)", specs: ["resp", "medicine", "onc"],
keywords: ["pulmonary nodule", "lung nodule", "solitary pulmonary nodule", "SPN", "coin lesion", "incidental nodule", "Fleischner", "ground glass nodule", "part-solid nodule", "subsolid nodule", "granuloma", "tuberculoma", "hamartoma", "lung shadow", "Lung-RADS", "PET-CT nodule"],
related: ["lung-cancer-adult", "tb-adult", "copd-adult", "lung-abscess-adult", "bronchiectasis-adult", "cancer-warning-adult"],
updated: "14 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A nodule is ≤ 3 cm; larger is a <b>mass</b> and probably cancer (Merck).${r(1)} First look at old films — <b>stable solid nodule for 2 years or benign calcification = no follow-up</b>. Otherwise follow the Fleischner rules by size, type (solid, part-solid, ground-glass) and patient risk (Merck citing Fleischner 2017).${r(1)}${r(2)}</p>
<div class="glance">
<div><h4>Nodule</h4><p>≤ 3 cm, surrounded by lung.</p></div>
<div><h4>Most are</h4><p>Benign — granuloma (TB), scar.</p></div>
<div><h4>Solid &lt; 6 mm</h4><p>Low risk: no follow-up ${LB.exp()}.</p></div>
<div><h4>Solid &gt; 8 mm</h4><p>CT at 3 months, PET-CT or biopsy.</p></div>
<div><h4>Benign signs</h4><p>Central/laminated/popcorn calcification, fat.</p></div>
<div><h4>Worrying signs</h4><p>Spiculated, growing, solid part ≥ 6 mm.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No lung-nodule section in the Bhutan STG 2024 ${r(3)}. TB is common in Bhutan, so many nodules are tuberculomas or calcified granulomas — always ask about TB symptoms and send sputum for AFB/GeneXpert when relevant ${LB.loc()}. CT is available at JDWNRH and regional referral hospitals; PET-CT and CT-guided biopsy usually require referral to India ${LB.loc()}. Smoking and indoor wood smoke exposure raise lung-cancer risk.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The condition", html: `
${tbl(["Cause group (Merck)", "Examples"], [
["Infection / granuloma", "Tuberculoma, fungal granuloma, round pneumonia, abscess, hydatid cyst " + LB.loc("hydatid")],
["Benign tumour", "Hamartoma (popcorn calcification, fat)"],
["Malignant", "Primary lung cancer (adenocarcinoma), carcinoid, metastases (breast, colon, kidney, melanoma)"],
["Other", "Intrapulmonary lymph node, AV malformation, rheumatoid nodule, granulomatosis with polyangiitis, scar, bronchogenic cyst"]])}
<p>Overall malignancy probability is under 1% for incidental nodules, but rises with age, smoking, size, previous cancer and asbestos/radon exposure (Merck) ${r(1)}.</p>
` },

{ id: "patho", title: "What raises concern", html: `
${F.chart("Nodule features (Merck)", [F.b([["Suggests benign", F.e("Central, laminated or popcorn calcium; fat; smooth edge; stable ≥ 2 years; young non-smoker")], ["Suggests cancer", F.e("Spiculated/irregular edge; growth (doubling 21–400 days); upper lobe; growing solid part; smoker, older")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Fleischner 2017 (via Merck)", "BTS / Lung-RADS", "This guide"], [
["Use", "Incidental nodules, age ≥ 35, no cancer, not immunosuppressed", "Screening (Lung-RADS); risk models (BTS: Brock, Herder)", "Fleischner for incidental CT findings"],
["Smallest solid size needing follow-up", "6 mm (low risk)", "5 mm or volume-based (BTS)", "Fleischner " + LB.exp()],
["High-TB settings", "Not specifically addressed", "—", "Exclude TB first " + LB.loc()]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul>
<li>Usually no symptoms — found on X-ray or CT done for another reason (Merck) ${r(1)}.</li>
<li>Ask: smoking (pack-years), previous cancer, TB history or contact, cough, haemoptysis, weight loss, fever, night sweats, occupational exposure, autoimmune disease.</li>
<li>Examine for clubbing, lymph nodes, breast lumps, skin lesions (melanoma).</li>
</ul>
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Mimic", "Clue"], [
["Nipple shadow", "Bilateral, symmetrical — repeat with nipple markers"],
["Rib lesion / healed fracture", "On the rib on CT"],
["Skin lesion (mole, wart)", "Examination"],
["Mucus plug, atelectasis", "Changes on repeat imaging"],
["Multiple nodules", "Metastases, septic emboli, miliary TB, sarcoid"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Use"], [
["Old chest films / CT", "Stability for 2 years = benign (solid) (Merck)"],
["Thin-slice CT chest", "Size, type, edge, calcification, fat"],
["Sputum AFB / GeneXpert", "If any TB features " + LB.loc()],
["PET-CT", "Intermediate–high probability nodules ≥ 8 mm; false negatives &lt; 8 mm and in slow tumours; false positives in TB/inflammation (Merck)"],
["CT-guided needle biopsy", "Peripheral nodules (Merck)"],
["Bronchoscopy ± EBUS", "Central lesions; mediastinal staging (Merck)"],
["Surgical resection (VATS)", "High-probability, resectable — diagnostic and curative (Merck)"]])}
` },

{ id: "staging", title: "Nodule follow-up tool", html: `
<p>Choose the nodule type and size, number and patient risk: the tool gives the Fleischner 2017 follow-up interval. Size thresholds are from Fleischner 2017, cited by Merck but not read directly ${LB.exp()}.</p>
<div class="calc" data-calc="spnplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ol>
<li>Compare with previous imaging. Benign calcification or stable for 2 years → discharge (Merck) ${r(1)}.</li>
<li>Exclude active TB in symptomatic patients ${LB.loc()}.</li>
<li>Apply Fleischner (age ≥ 35, no cancer, not immunocompromised) ${LB.exp()}:
${tbl(["Type", "Size", "Low risk", "High risk"], [
["Solid single", "&lt; 6 mm", "No follow-up", "Optional CT at 12 months"],
["Solid single", "6–8 mm", "CT 6–12 months, consider 18–24", "CT 6–12 months and 18–24"],
["Solid single", "&gt; 8 mm", "CT 3 months, PET-CT or tissue", "Same"],
["Ground-glass", "≥ 6 mm", "CT 6–12 months, then every 2 years to 5 years", "Same"],
["Part-solid", "≥ 6 mm", "CT 3–6 months; if solid part &lt; 6 mm, yearly to 5 years", "Solid part ≥ 6 mm = highly suspicious"]])}</li>
<li>High probability and fit for surgery → refer to thoracic surgery; otherwise biopsy (Merck).</li>
<li>Growth on follow-up → treat as cancer until proven otherwise (see lung-cancer-adult).</li>
<li>Advise smoking cessation in all smokers.</li>
</ol>
` },

{ id: "drugs", title: "Medicines", html: `<p>No medicines treat a nodule itself. Do not give a "trial of antibiotics" for an asymptomatic nodule. Treat TB only with microbiological or strong clinical evidence (see tb-adult).</p>` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 35 years", "Cancer rare — infection is the usual cause; Fleischner does not apply (Merck)"],
["Known cancer", "Suspect metastasis — oncology plan"],
["Immunocompromised (HIV, transplant)", "Infection (TB, fungus, nocardia) — investigate actively (see hiv-adult)"],
["Pregnancy", "Defer non-urgent CT where possible; shield"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Non-smoker, 40 years, 4 mm solid nodule on CT for trauma", "No follow-up"],
["Smoker, 62, 9 mm spiculated upper-lobe nodule", "Refer: PET-CT/biopsy/resection"],
["Calcified 1 cm nodule, old TB treated", "Benign granuloma — no follow-up"],
["8 mm nodule, cough 2 months, weight loss", "Sputum GeneXpert first; then CT follow-up/biopsy"],
["Patient anxious about a 5 mm nodule", "Explain low risk; written plan"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Risk", "Source"], [
["Missed or delayed lung cancer", "Merck"],
["Over-investigation: radiation, biopsy pneumothorax, anxiety", "Merck"],
["PET false positives in TB areas", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<ul>
<li>Record the size, type, location and planned date of the next CT in the notes and the patient's book.</li>
<li>Use low-dose thin-slice CT for follow-up.</li>
<li>Stop follow-up when the protocol ends with no growth.</li>
</ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lung nodule found", [F.d("> 3 cm?"), F.a, F.b([["Yes", F.e("Mass — investigate as cancer/TB")], ["No", F.d("Benign calcification / stable 2 y?")]]), F.a, F.b([["Yes", F.e("No follow-up")], ["No", F.e("Fleischner by size, type, risk")]]), F.a, F.e("> 8 mm solid or solid part ≥ 6 mm → PET-CT / biopsy / surgery")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Not finding old films", "Unneeded CTs", "Always compare"],
["Following every 3 mm nodule", "Radiation, anxiety, cost", "Fleischner"],
["Treating a nodule as TB without evidence", "Delayed cancer diagnosis", "Microbiology or biopsy"],
["Losing patients to follow-up", "Missed cancer", "Written dated plan"],
["Trusting a negative PET for a 6 mm nodule", "False negatives &lt; 8 mm", "CT follow-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What size defines a nodule vs a mass?", "Nodule ≤ 3 cm; mass > 3 cm (Merck).")}
${qa("Student", "Name 3 benign calcification patterns.", "Central, laminated (concentric), popcorn (Merck).")}
${qa("Intern/MO", "What stability period suggests a solid nodule is benign?", "2 years (Merck).")}
${qa("Intern/MO", "Plan for a single solid 9 mm nodule in a smoker?", "CT at 3 months, PET-CT or tissue sampling (Fleischner).")}
${qa("Specialist", "Why may PET mislead in Bhutan?", "TB and other granulomas take up FDG — false positives (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional Version. Solitary pulmonary nodule. <a href="https://www.merckmanuals.com/professional/pulmonary-disorders/symptoms-of-pulmonary-disorders/solitary-pulmonary-nodule" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">MacMahon H, et al. Guidelines for management of incidental pulmonary nodules detected on CT images: Fleischner Society 2017. Radiology 2017;284:228–43 (cited by Merck; not read directly).</li>
<li id="ref-3">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (no pulmonary nodule section).</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG", "<span class='pass'>Read</span>", "Not covered"],
["Merck solitary pulmonary nodule", "<span class='pass'>Read directly</span>", "Definition, features, tests"],
["Fleischner size/interval table, TB and CT access in Bhutan", "<span class='warn'>Expert opinion / local</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "spnplan"]], "qc")}` }
]
});
