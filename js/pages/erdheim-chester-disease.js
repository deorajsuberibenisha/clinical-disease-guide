/* Erdheim–Chester disease — NEW (batch N-304, 22 Dec 2026). Related: langerhans-cell-histiocytosis, haemophagocytic-lymphohistiocytosis, diabetes-insipidus, igg4-related-disease, retroperitoneal-fibrosis, rosai-dorfman-disease, thyroid-eye-disease, pericardial-effusion, hydronephrosis-adult, bone-tumours. Sources (search summaries): Goyal G et al. Consensus guidelines for the diagnosis and clinical management of ECD (Blood 2020, PubMed 32187362 — update of 2014 Diamond et al., PubMed 24850756; BRAF V600E > 50%; vemurafenib approved; clinical, lab, histology, radiology evaluation); ECD Global Alliance. Specific organ features, MEK inhibitor and interferon details recalled, marked. Calculator: ecdcalc. */
registerPage({
id: "erdheim-chester-disease",
title: "Erdheim–Chester disease",
subtitle: "A rare clonal histiocytic neoplasm of CD68+, CD1a-negative foamy histiocytes. BRAF V600E is present in more than half; other MAPK-pathway mutations occur too (via search summary; 2020 consensus guidelines, Goyal et al., Blood). Features (recalled; partly via search summary): Bilateral symmetric long-bone osteosclerosis (diaphyses and metaphyses of the legs), causing bone pain; Perinephric fibrosis (the \"hairy kidney\" on CT; recalled) and retroperitoneal fibrosis with hydronephrosis; Periaortic sheathing (\"coated aorta\"); Cardiac: right atrial pseudotumour, pericardial effusion; Neurological: diabetes insipidus, cerebellar ataxia, orbital masses with exophthalmos; Xanthelasma; pulmonary involvement; Diagnosis: biopsy (CD68+, CD1a−) plus BRAF testing; PET-CT, cardiac MRI and brain MRI for staging. Treatment (via search summary): BRAF inhibitors (vemurafenib, FDA-approved for BRAF-V600 ECD) for mutant disease. Recalled: MEK inhibitors (cobimetinib) for MAPK-mutant or BRAF-wild-type disease; interferon-alpha in non-mutated disease; supportive care.",
age: "Adults (typically 40–70 years)", specs: ["onc","rheum","medicine"],
keywords: ["Erdheim-Chester disease","non-Langerhans histiocytosis","BRAF V600E histiocytic neoplasm","long bone osteosclerosis bone pain","perinephric fibrosis hairy kidney","coated aorta periaortic","right atrial pseudotumour","diabetes insipidus histiocytosis","exophthalmos orbital mass","CD68 positive CD1a negative","vemurafenib cobimetinib","interferon alpha histiocytosis"],
related: ["langerhans-cell-histiocytosis","haemophagocytic-lymphohistiocytosis","diabetes-insipidus","igg4-related-disease","retroperitoneal-fibrosis","rosai-dorfman-disease","thyroid-eye-disease","pericardial-effusion","hydronephrosis-adult","bone-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Symmetrical leg bone pain with sclerotic long bones, perinephric soft tissue ("hairy kidney"), a coated aorta, diabetes insipidus or orbital masses should suggest Erdheim–Chester disease — biopsy (CD68+, CD1a−) with BRAF testing, stage with PET-CT, cardiac and brain MRI, and treat with targeted BRAF or MEK inhibitors at a specialist histiocytosis centre.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cells</h4><p>CD68+/CD1a−.</p></div>
<div><h4>Gene</h4><p>BRAF V600E.</p></div>
<div><h4>Bones</h4><p>Sclerosis legs.</p></div>
<div><h4>Kidney</h4><p>Hairy kidney.</p></div>
<div><h4>Aorta</h4><p>Coated.</p></div>
<div><h4>Treat</h4><p>BRAF/MEK inhibitor.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, suspected ECD needs biopsy and referral abroad for BRAF testing and targeted therapy; diabetes insipidus can be managed locally with desmopressin ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1,500 reported cases historically; recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>MAPK pathway activation in myeloid progenitors → tissue infiltration and fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First-line therapy in BRAF-wild-type disease.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bone pain, DI, ataxia, renal impairment, heart involvement.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>LCH, Rosai–Dorfman, IgG4-related disease, retroperitoneal fibrosis, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Biopsy, BRAF, PET-CT, cardiac/brain MRI, pituitary function.</li></ul>
` },

{ id: "staging", title: "ECD suspicion tool", html: `
<p>Tick features: the tool rates suspicion.</p>
<div class="calc" data-calc="ecdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Targeted therapy; organ-specific support.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Vemurafenib, dabrafenib, cobimetinib (specialist); ${dr("desmopressin")} for DI.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Cardiac involvement: worse prognosis.</li><li>CNS involvement: worse prognosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bilateral hydronephrosis + perinephric rind", "Biopsy; consider ECD"],["DI + leg bone pain", "Bone scan/PET, ECD work-up"],["BRAF wild-type", "NGS for MAPK; MEK inhibitor"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Renal failure, heart failure, neurological decline.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>PET-CT response assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sclerotic long bones + perinephric rind", [F.s("Biopsy CD68/CD1a, BRAF"), F.a, F.d("BRAF V600E?"), F.b([["Yes", F.e("BRAF inhibitor")], ["No", F.e("NGS; MEK inhibitor/IFN")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it idiopathic RPF", "Missed ECD", "Look at bones"],["No cardiac imaging", "Missed RA mass", "Cardiac MRI"],["No BRAF test", "Lost targeted option", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Immunophenotype?", "CD68+, CD1a−.")}
${qa("Intern/MO", "Bone finding?", "Symmetric long-bone osteosclerosis.")}
${qa("Specialist", "Common mutation?", "BRAF V600E.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Goyal G et al. ECD consensus (Blood 2020) (via search summary). <a href="https://www.pubmed.gov/32187362/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Diamond EL et al. ECD consensus (2014) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24850756/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ECD Global Alliance guidelines PDF (via search summary). <a href="https://www.erdheim-chester.org/wp-content/uploads/2020/06/ECD-guidelines_Blood-2020.pdf" target="_blank" rel="noopener">ECD GA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, consensus, vemurafenib", "<span class='warn'>Search summary</span>", "Blood 2020"],["Organ features, other therapy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ecdcalc"]], "qc")}
` }
]
});
