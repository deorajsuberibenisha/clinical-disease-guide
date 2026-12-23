/* Genetic counselling and family history in clinical practice — NEW (batch N-227, 22 Dec 2026). Related: beta-thalassaemia, sickle-cell-disease, preconception-care, inborn-errors-metabolism, fragile-x-syndrome, down-child, breast-cancer-adult, haemophilia-vwd, recurrent-miscarriage, neurocutaneous-syndromes. Sources (search summaries): NCBI Bookshelf NBK602218 (alpha-thalassaemia — counselling should identify at-risk relatives and support educating them; preconception screening ideal but most couples unaware); Ahmed S, et al. NEJM/Pakistan family-based thalassaemia carrier testing (three-generation pedigree, home testing of relatives, explanation of carrier status, partner testing, prenatal diagnosis; Oxford IMM 610483; PMC2987452); UCL discovery 7166 (counselling offered by treating clinicians, MDT recommended; informed choice re prenatal diagnosis/PGT); UK government sickle cell and thalassaemia counselling resources; Better Health Victoria thalassaemia (1 in 4 risk if both carriers); preprint 202507.2088. Red flags, inheritance figures, first-cousin risk, predictive testing ethics recalled (not confirmed), marked. Calculator: genecalc. */
registerPage({
id: "genetic-counselling",
title: "Genetic counselling and family history in clinical practice",
subtitle: "Genetic counselling helps individuals and families understand and adapt to the medical, psychological and familial implications of genetic contributions to disease, so they can make informed, autonomous (non-directive) choices. The family history and three-generation pedigree are the most useful \"genetic test\". Red flags for a genetic condition: Multiple affected relatives, or early onset (cancer under 50, MI under 55 in men or 65 in women); Bilateral or multifocal disease, or rare tumours (male breast cancer, medullary thyroid cancer); Consanguinity, recurrent miscarriage or stillbirth, congenital anomalies, developmental delay or ID; Sudden unexplained death in the young (cardiac channelopathies); Ethnic background with a known high carrier frequency; Inheritance patterns: autosomal dominant (50% risk to each child), autosomal recessive (both carriers give a 25% risk per pregnancy; thalassaemia, sickle cell, many inborn errors), X-linked (haemophilia, DMD, G6PD), mitochondrial, multifactorial. Consanguinity: first-cousin couples have roughly double the background risk of congenital anomaly (about 4–6% versus 2–3%), mainly from recessive conditions. Offer carrier testing where a family condition is known, rather than discouraging marriage. Carrier screening: thalassaemia (CBC with MCV/MCH, then HbA2) ideally preconception, or early pregnancy with partner testing. If both partners are carriers: counselling, prenatal diagnosis (CVS or amniocentesis) or PGT. Predictive testing (Huntington's, BRCA): pre-test counselling about implications for insurance, family and psychology. Cascade testing of relatives. Incidental findings and variants of uncertain significance in genomic tests. Principles: confidentiality balanced with family duty, informed consent, no testing of children for adult-onset conditions, and cultural sensitivity.",
age: "All ages (couples and families)", specs: ["medicine","obg","paeds"],
keywords: ["genetic counselling","family history pedigree","three-generation pedigree","consanguinity risk","first cousin marriage","carrier screening","thalassaemia carrier","autosomal recessive 25%","predictive genetic testing","cascade testing","BRCA family history","non-directive counselling"],
related: ["beta-thalassaemia","sickle-cell-disease","preconception-care","inborn-errors-metabolism","fragile-x-syndrome","down-child","breast-cancer-adult","haemophilia-vwd","recurrent-miscarriage","neurocutaneous-syndromes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Take a three-generation family history; recognise red flags (early onset, multiple relatives, consanguinity, anomalies, sudden young deaths); explain inheritance risks (AD 50%, AR 25%); offer carrier screening (thalassaemia) preconception; counsel non-directively.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pedigree</h4><p>3 generations.</p></div>
<div><h4>AD</h4><p>50% per child.</p></div>
<div><h4>AR</h4><p>25% if both carriers.</p></div>
<div><h4>Cousins</h4><p>~2× background.</p></div>
<div><h4>Screen</h4><p>Preconception.</p></div>
<div><h4>Choice</h4><p>Non-directive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Thalassaemia (especially HbE/β-thalassaemia) is present in southern Bhutan; offer carrier screening (MCV/MCH, HbA2/HPLC) to couples with a family history or low MCV, and refer at-risk couples for prenatal diagnosis options ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Genetics informs prevention and family care ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mendelian, chromosomal, mitochondrial and multifactorial inheritance.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Directiveness and cascade testing approaches.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Red-flag patterns as above.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Shared environment, chance clustering.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pedigree, carrier tests, targeted genetic tests.</li><li>Prenatal diagnosis/PGT.</li></ul>
` },

{ id: "staging", title: "Inheritance tool", html: `
<p>Select inheritance pattern and carrier status: the tool gives recurrence risk.</p>
<div class="calc" data-calc="genecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk assessment and counselling.${r(2)}</li><li>Testing with consent.</li><li>Cascade and follow-up.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("folic_acid")} preconception (neural tube defects; higher dose if prior affected pregnancy).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: no testing for adult-onset conditions.</li><li>Pregnancy: timely testing windows.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["First-cousin couple asks risk", "~4–6%; carrier testing if family history"],["Both partners thalassaemia carriers, pregnant", "Counsel, offer prenatal diagnosis"],["Patient refuses to tell relatives of BRCA", "Explore, support; confidentiality limits"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anxiety, discrimination, misinterpretation of VUS.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Update family history; refer to genetics services.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Family history concern", [F.s("Draw pedigree"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("Counsel, test, refer genetics")], ["No", F.e("Reassure, population screening")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No family history taken", "Missed risk", "Routine pedigree"],["Directive advice", "Undermines autonomy", "Inform, support choice"],["Over-interpreting VUS", "Harm", "Specialist input"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "AR recurrence if both carriers?", "25% each pregnancy.")}
${qa("Intern/MO", "Thalassaemia carrier screen?", "MCV/MCH then HbA2.")}
${qa("Specialist", "First-cousin offspring anomaly risk?", "About 4–6%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Alpha-thalassaemia (NCBI NBK602218) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK602218/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Family-based thalassaemia carrier testing (PMC2987452) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2987452" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">UK GOV. Sickle cell and thalassaemia counselling resources (via search summary). <a href="https://www.gov.uk/government/publications/sickle-cell-and-thalassaemia-counselling-knowledge-and-skills/additional-resources" target="_blank" rel="noopener">GOV.UK</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Carrier screening, pedigree, 1 in 4, informed choice", "<span class='warn'>Search summary</span>", "NCBI/NEJM"],["Red flags, cousin risk, predictive testing ethics", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "genecalc"]], "qc")}
` }
]
});
