/* Neutropenia (low neutrophils): approach in adults — NEW (batch N-232, 22 Dec 2026). Related: febrile-neutropenia, fbc-interpretation, peripheral-blood-film, lymphopenia-approach, pancytopenia-aplastic, myelodysplastic-syndromes, antipsychotic-adverse-effects, thyroid-adult, sle-adult, hiv-adult. Sources (search summaries): Reviews on neutropenia in adults (PMC6702066, PMC8432397, PMC10272056, PMC10837479, PMC9881043, PMC10065839, PMC9979714; Sorbonne HAL European consensus): mild 1000–1500/µL, moderate 500–1000, severe &lt; 500; European guideline LLN 1.8 for Caucasian adults, borderline band; BEN common in African, Middle Eastern and West Indian descent, ANC 1000–1500, no increased infection risk; proposal to rename as Duffy-null associated neutrophil count with Duffy-null-specific ranges; ASH Neutropenia Navigator (DANC can be 0.5–1.0 and consistent with health; still assess other causes); most patients have benign causes; classification by pathophysiology. Drug list incl. clozapine/carbimazole, infection causes, work-up, febrile neutropenia actions, G-CSF recalled (search did not cover drug-induced), marked. Calculator: anccalc. */
registerPage({
id: "neutropenia-approach",
title: "Neutropenia (low neutrophils): approach in adults",
subtitle: "Neutropenia means an absolute neutrophil count (ANC) under 1.5 × 10⁹/L in adults. Severity: mild 1.0–1.5, moderate 0.5–1.0, severe under 0.5 (agranulocytosis under 0.1–0.2). Infection risk rises sharply below 0.5. Most patients presenting for evaluation have benign causes. Duffy-null associated neutrophil count (DANC, formerly \"benign ethnic neutropenia\") is common in people of African, Middle Eastern and West Indian ancestry. ANC is usually 1.0–1.5 (can be 0.5–1.0), stable, with no excess infection and other counts normal. Duffy-null-specific reference ranges are recommended, but still exclude other causes. Causes: Drugs, the most important acquired cause: clozapine, carbimazole and propylthiouracil, sulfasalazine, cotrimoxazole, beta-lactams at high dose, dapsone, antiepileptics, methotrexate, chemotherapy, rituximab (late-onset); Infection: viral (EBV, HIV, hepatitis, influenza, COVID-19), severe sepsis, TB, typhoid, brucellosis, malaria, leishmaniasis, dengue; Nutritional: B12, folate or copper deficiency; Autoimmune: SLE, Felty syndrome, primary autoimmune neutropenia, large granular lymphocyte leukaemia; Hypersplenism; Marrow failure or infiltration: aplastic anaemia, MDS, leukaemia, lymphoma, metastases; Congenital or cyclic neutropenia; Work-up: repeat FBC with film (blasts, dysplasia, LGLs), review the drug list, history of infections, mouth ulcers and family history, examine for spleen and nodes, check B12, folate, HIV, hepatitis serology, ANA, LFTs. Refer for marrow if severe, persistent, unexplained, or with other cytopenias or abnormal film. Management: Fever with ANC under 0.5 (or expected to fall below 0.5) is a medical emergency (febrile neutropenia): empirical broad-spectrum IV antibiotics within 1 hour; Stop suspected drugs (clozapine: follow the monitoring scheme); G-CSF for severe drug-induced agranulocytosis or congenital forms; Infection precautions and safety-netting;",
age: "Adults (children noted)", specs: ["medicine","onc"],
keywords: ["neutropenia","low neutrophils","absolute neutrophil count","ANC severity","Duffy-null associated neutrophil count","benign ethnic neutropenia","drug-induced agranulocytosis","clozapine neutropenia","carbimazole agranulocytosis","autoimmune neutropenia","febrile neutropenia emergency","G-CSF"],
related: ["febrile-neutropenia","fbc-interpretation","peripheral-blood-film","lymphopenia-approach","pancytopenia-aplastic","myelodysplastic-syndromes","antipsychotic-adverse-effects","thyroid-adult","sle-adult","hiv-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ANC &lt; 1.5 (mild 1.0–1.5, moderate 0.5–1.0, severe &lt; 0.5); most cases are benign (DANC, viral, drugs); review drugs (clozapine, carbimazole), repeat with film, refer if severe/persistent/other cytopenias; fever with ANC &lt; 0.5 = emergency antibiotics within 1 hour.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Mild</h4><p>1.0–1.5.</p></div>
<div><h4>Severe</h4><p>&lt; 0.5.</p></div>
<div><h4>DANC</h4><p>Benign, ancestry.</p></div>
<div><h4>Drugs</h4><p>Clozapine, carbimazole.</p></div>
<div><h4>Fever</h4><p>Antibiotics &lt; 1 h.</p></div>
<div><h4>Refer</h4><p>Other cytopenias.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Common local causes include viral infections, typhoid, TB, drugs (cotrimoxazole, carbimazole) and nutritional deficiency; patients on carbimazole should be told to stop it and get an urgent FBC if they develop sore throat or fever ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Separate benign from dangerous neutropenia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced production, increased destruction/consumption, or redistribution.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Lower limit of normal by ancestry.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none; mouth ulcers, recurrent infections, fever.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pseudo-neutropenia (sample delay), pancytopenia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Repeat FBC, film, B12, folate, copper, HIV, hepatitis, ANA.</li><li>Marrow if severe/unexplained.</li></ul>
` },

{ id: "staging", title: "ANC tool", html: `
<p>Enter ANC and tick features: the tool grades and suggests next steps.</p>
<div class="calc" data-calc="anccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause, stop drugs.${r(3)}</li><li>Febrile neutropenia pathway.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop offending drug (e.g. ${dr("cotrimoxazole")}); G-CSF (filgrastim, plain text) per haematology.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: viral neutropenia common, autoimmune neutropenia of infancy.</li><li>Clozapine: ANC monitoring scheme.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["ANC 1.2, African ancestry, well, stable", "Likely DANC — no action beyond review"],["On carbimazole, sore throat, ANC 0.2", "Stop drug, admit, IV antibiotics, G-CSF"],["ANC 0.8 + Hb 9 + plt 80", "Haematology — marrow"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe bacterial and fungal infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat FBC in 2–6 weeks for mild cases.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Low ANC", [F.s("Fever? Severity?"), F.a, F.d("Fever with ANC &lt; 0.5?"), F.b([["Yes", F.e("Febrile neutropenia — antibiotics now")], ["No", F.e("Drugs, film, repeat, causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Investigating DANC extensively", "Anxiety, cost", "Recognise pattern"],["Missing drug cause", "Agranulocytosis", "Medication review"],["Delaying antibiotics in fever", "Sepsis death", "Treat within 1 h"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Severe neutropenia?", "ANC &lt; 0.5 × 10⁹/L.")}
${qa("Intern/MO", "Carbimazole warning symptom?", "Sore throat/fever.")}
${qa("Specialist", "DANC features?", "Stable ANC 1.0–1.5, no infections, Duffy-null.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Review: approach to neutropenia in adults (PMC6702066) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6702066" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ASH. Neutropenia navigator (DANC) (via search summary). <a href="https://www.hematology.org/-/media/hematology/files/education/danc/neutropenia-navigator-infographicscreen-v100-21feb2025.pdf" target="_blank" rel="noopener">ASH</a></li>
<li id="ref-3">European consensus on chronic neutropenia (via search summary). <a href="https://hal.sorbonne-universite.fr/hal-03474412v1/document" target="_blank" rel="noopener">HAL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Grading, DANC, benign majority", "<span class='warn'>Search summary</span>", "Reviews/ASH"],["Drug causes, work-up, G-CSF", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "anccalc"]], "qc")}
` }
]
});
