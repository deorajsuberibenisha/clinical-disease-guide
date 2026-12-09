/* Langerhans cell histiocytosis (LCH). NEW disease (batch N-93, 9 Dec 2026). Related: pituitary-disorders, seb-napkin-dermatitis, leukaemia-lymphoma.
   Sources read: Bhutan STG 2024 (no section). NEML 2025: specialist chemotherapy not checked — referral.
   Merck Manual Professional, Langerhans cell histiocytosis (read directly 9 Dec 2026: proliferation of Langerhans-type dendritic cells
   infiltrating one or many organs; mostly children; ~5 cases/million children; MAPK pathway activation; BRAF V600E in about two-thirds;
   organs — bone, skin, teeth, gums, ears, endocrine organs, lungs, liver, spleen, nodes, marrow; classification single system (unifocal or
   multifocal) vs multisystem; risk organs liver, spleen, bone marrow; multisystem without risk organ (formerly Hand-Schüller-Christian,
   age 2–5) vs with risk organ (formerly Letterer-Siwe; < 2 years, seborrhoeic/eczematoid/purpuric rash of scalp, ear canals, abdomen,
   neck folds; ear discharge, lymphadenopathy, hepatosplenomegaly, sepsis); eosinophilic granuloma — single-system, older children and young
   adults, peak 5–10 years, bone pain; skull, ribs, pelvis, scapula; proptosis; ADH deficiency (central DI) in 5–50%; short stature in up to
   40% of children with systemic disease; hyperprolactinaemia, hypogonadism; congenital self-healing reticulohistiocytosis in neonates;
   poor prognosis age < 2 with dissemination; diagnosis by biopsy — CD1a, CD207 (langerin), S-100; BRAF V600E and MAPK NGS; treatment —
   supportive care, hormone replacement, chemotherapy for multisystem, single-system multifocal and CNS-risk sites such as skull-base
   lesions; curettage, steroid injection or rarely radiotherapy for single bone; BRAF/MEK inhibitors for refractory disease; adult lung LCH
   not covered (smoking not in source read). Second source: none read (1 source). */
registerPage({
id: "langerhans-cell-histiocytosis",
title: "Langerhans Cell Histiocytosis (LCH)",
subtitle: "A rare condition, mostly of young children, in which a type of immune cell (Langerhans cell) builds up and damages tissues — most often bone (a painful lump on the skull), skin (a stubborn scaly rash in infants), the pituitary gland (excessive thirst and urination) or the lungs. It can affect one spot or many organs; treatment ranges from a minor bone procedure to chemotherapy.",
age: "Mostly children (peak 5–10 for bone); infants with multisystem disease", specs: ["onc", "paeds", "derm"],
keywords: ["Langerhans cell histiocytosis", "LCH", "eosinophilic granuloma", "histiocytosis X", "Letterer-Siwe", "Hand-Schuller-Christian", "lytic skull lesion child", "diabetes insipidus child", "BRAF V600E", "infant seborrhoeic rash purpura"],
related: ["pituitary-disorders", "seb-napkin-dermatitis", "leukaemia-lymphoma", "hearing-loss"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with a painful punched-out skull lesion, a persistent scaly or purpuric scalp/neck-fold rash in infancy, ear discharge, or new excessive thirst and urination = think LCH; confirm by biopsy (CD1a, langerin) (Merck).${r(1)} Liver, spleen or marrow involvement means high risk. Single bone lesions may need only curettage or a steroid injection; multisystem and skull-base disease need chemotherapy.</p>
<div class="glance">
<div><h4>Who</h4><p>Children ~5/million.</p></div>
<div><h4>Bone</h4><p>Skull, ribs, pelvis, scapula.</p></div>
<div><h4>Infant</h4><p>Seborrhoeic/purpuric rash.</p></div>
<div><h4>Endocrine</h4><p>Diabetes insipidus 5–50%.</p></div>
<div><h4>Risk organs</h4><p>Liver, spleen, marrow.</p></div>
<div><h4>Gene</h4><p>BRAF V600E ~⅔.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. Biopsy, immunohistochemistry and chemotherapy require referral. Suspect LCH when an infant's 'seborrhoeic dermatitis' or nappy rash does not respond and has purpura, or when a child has a skull lump or unexplained thirst and polyuria (Merck).</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Form (Merck)", "Typical patient", "Features"], [
["Single-system (eosinophilic granuloma)", "Older children, young adults; peak 5–10 y", "Bone pain, lytic lesion"],
["Multisystem, no risk organ (Hand-Schüller-Christian)", "2–5 years", "Skull/flat bones, proptosis, diabetes insipidus"],
["Multisystem with risk organ (Letterer-Siwe)", "Under 2 years", "Rash, ear discharge, nodes, liver/spleen, cytopenia"],
["Congenital self-healing", "Neonates", "Skin only; resolves"],
["Lung involvement", "Any age", "Unexplained lung infiltrates (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("LCH", [F.s("MAPK pathway mutation (BRAF V600E)"), F.a, F.e("Clonal Langerhans-type cells"), F.a, F.e("Infiltrate bone, skin, pituitary, lung, liver, marrow"), F.a, F.b([["Single site", F.ok("Local treatment")], ["Many/risk organs", F.e("Chemotherapy")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `<p>One source read (Merck). First-line targeted therapy (dabrafenib + trametinib) has been reported but needs larger studies (Merck).</p>` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Source"], [
["Painful bone swelling, often skull", "Merck"],
["Scaly, seborrhoeic or purpuric rash on scalp, ears, neck, groin (infants)", "Merck"],
["Chronic ear discharge", "Merck"],
["Excessive thirst and urination (diabetes insipidus)", "Merck"],
["Bulging eye (proptosis)", "Merck"],
["Gum swelling, loose teeth", "Merck"],
["Short stature", "Merck (up to 40% systemic)"],
["Big liver/spleen, pallor, bleeding", "Merck (risk organs)"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Seborrhoeic dermatitis", "No purpura; responds to treatment — see seb-napkin-dermatitis"],
["Osteomyelitis", "Fever, raised CRP"],
["Leukaemia, neuroblastoma", "Blood film, marrow, imaging"],
["Chronic otitis media", "Normal skull imaging"],
["Other causes of diabetes insipidus", "Pituitary MRI — see pituitary-disorders"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Why (Merck)"], [
["Biopsy of lesion", "CD1a, CD207 (langerin), S-100"],
["BRAF V600E / MAPK NGS", "Targeted therapy option"],
["Skeletal survey or imaging", "Extent"],
["FBC, liver tests", "Risk organs"],
["Urine/serum osmolality", "Diabetes insipidus"],
["Chest imaging", "Lung disease"],
["MRI brain/pituitary", "CNS-risk lesions, DI"]])}
` },

{ id: "staging", title: "LCH extent and risk helper", html: `
<p>Choose age and extent; the tool gives the risk group and treatment direction (Merck).</p>
<div class="calc" data-calc="lchplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Single bone</b>: curettage, steroid injection, or very rarely radiotherapy — specialist (Merck).${r(1)}</li>
<li><b>Chemotherapy</b> for multisystem disease, single-system multifocal disease and CNS-risk sites such as skull-base lesions (Merck).</li>
<li><b>Refractory</b>: BRAF inhibitors (vemurafenib, dabrafenib) ± MEK inhibitor (trametinib) (Merck).</li>
<li>Hormone replacement for pituitary failure, especially ADH deficiency (Merck).</li>
<li>Supportive care: hygiene for ear, skin and dental lesions (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use", "Source"], [
["Systemic chemotherapy", "Multisystem, multifocal, CNS-risk", "Merck (specialist protocol)"],
["Intralesional corticosteroid", "Single bone lesion", "Merck"],
["Hormone replacement", "ADH deficiency (diabetes insipidus), hypopituitarism", "Merck"],
["BRAF/MEK inhibitors", "Refractory", "Merck"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Under 2 with dissemination", "Poorer prognosis (Merck)"],
["Neonates with skin only", "May self-heal (Merck)"],
["Children with DI", "Hormone replacement (Merck)"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Infant, 'cradle cap' with purpura, big liver", "Multisystem high-risk LCH — urgent biopsy, specialist"],
["Boy, 7, tender skull lump; X-ray punched-out lesion", "Eosinophilic granuloma — biopsy; curettage"],
["Child, polyuria and polydipsia, normal glucose", "Diabetes insipidus — consider LCH, MRI"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Source"], [
["Diabetes insipidus", "Merck"],
["Short stature, hypogonadism", "Merck"],
["Hearing loss from temporal bone disease", "Merck (auditory canal obstruction)"],
["Vision loss (orbital disease)", "Merck"],
["Sepsis through damaged skin", "Merck"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Long-term follow-up for relapse and late effects such as diabetes insipidus and growth problems (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Eosinophilic granuloma of the skull", src: "images/lch-skull-eg.jpg", mod: "Skull X-ray, MRI (T1, T2, FLAIR) and ultrasound panel", ctx: "Single-system bone LCH", loc: "Skull vault", find: "A focal defect of the skull vault on plain X-ray with a soft-tissue lesion seen on MRI and ultrasound", interp: "Lytic skull lesion of eosinophilic granuloma (Langerhans cell histiocytosis)", by: "Hellerhoff (Wikimedia Commons)", page: "https://commons.wikimedia.org/wiki/File:Eosinophiles_Granulom_der_Schaedelkalotte_5W_-_MR_CR_US_-_001.jpg", lic: "CC BY-SA 4.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected LCH", [F.s("Biopsy: CD1a/langerin, BRAF"), F.a, F.s("Staging: FBC, liver, imaging, osmolality"), F.a, F.d("Risk organ involved?"), F.a, F.b([["Yes", F.e("High-risk chemotherapy")], ["No", F.d("Single bone, not CNS-risk?")]]), F.a, F.b([["Yes", F.ok("Local treatment")], ["No", F.e("Chemotherapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Treating persistent purpuric 'cradle cap' as seborrhoea", "Missed multisystem LCH", "Biopsy if unusual (Merck)"],
["Missing DI", "Dehydration", "Ask about thirst/urine"],
["Treating skull-base lesion locally", "CNS risk", "Chemotherapy (Merck)"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Markers on biopsy?", "CD1a and CD207 (langerin) (Merck).")}
${qa("Intern/MO", "Risk organs?", "Liver, spleen, bone marrow (Merck).")}
${qa("Specialist", "Commonest mutation?", "BRAF V600E, about two-thirds (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Langerhans cell histiocytosis. <a href="https://www.merckmanuals.com/professional/hematology-and-oncology/histiocytic-syndromes/langerhans-cell-histiocytosis" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section"],
["Merck", "<span class='pass'>Read directly</span>", ""],
["Second source", "<span class='unv'>1 source</span>", "Merck only"],
["Calculator", "<span class='pass'>Tested</span>", "lchplan"]], "qc")}` }
]
});
