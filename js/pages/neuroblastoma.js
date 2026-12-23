/* Neuroblastoma — NEW (batch N-180, 22 Dec 2026). Related: childhood-solid-tumours, wilms-tumour, cord-compression-adult, neurocutaneous-syndromes, palliative-child, febrile-neutropenia, cancer-survivorship, squint-amblyopia. Sources (search summaries): INRG classification reviews (PMC6406722, PMC4567703, PMC6352222, PMC8785544, PMC6162495; PubMed 33058692 Irwin/Pinto JCO risk-group tailoring): INRG from &gt; 8,800 patients (1990–2002); pretreatment risk groups (very low, low, intermediate, high) from INRG stage, age, histology, differentiation, MYCN, 11q, ploidy; all MYCN-amplified high risk; metastatic ≥ 18 months high risk irrespective of MYCN; INRGSS image-defined risk factors; Cochrane — autologous transplant improves EFS; next-generation genomic classification. VMA/HVA, MIBG, opsoclonus–myoclonus (anti-neuronal antibodies, good tumour prognosis but neuro sequelae), MS stage infant regression, anti-GD2 immunotherapy, isotretinoin maintenance recalled, marked. Calculator: nbcheck. */
registerPage({
id: "neuroblastoma",
title: "Neuroblastoma",
subtitle: "Neuroblastoma is the commonest extracranial solid tumour of childhood and the commonest cancer in infants. It arises from neural crest tissue in the adrenal gland or sympathetic chain. It presents as an abdominal mass that crosses the midline, with \"raccoon eyes\", bone pain, opsoclonus–myoclonus, Horner syndrome, or cord compression. Urinary catecholamines (VMA/HVA) are raised. INRG risk group (stage, age, histology, MYCN, 11q, ploidy) decides care. Some infant tumours regress on their own, while high-risk disease needs intensive multimodal therapy.",
age: "Children under 5 (median ~18 months)", specs: ["paeds","onc"],
keywords: ["neuroblastoma","adrenal mass child","raccoon eyes","periorbital ecchymosis","opsoclonus myoclonus","VMA HVA","urinary catecholamines","MYCN amplification","INRG risk","MIBG","stage MS","spontaneous regression"],
related: ["childhood-solid-tumours","wilms-tumour","cord-compression-adult","neurocutaneous-syndromes","palliative-child","febrile-neutropenia","cancer-survivorship","squint-amblyopia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">INRG risk from stage, age, histology, MYCN, 11q, ploidy;${r(1)} any MYCN amplification = high risk;${r(2)} metastatic ≥ 18 months = high risk.${r(2)}</p>
<div class="glance">
<div><h4>Site</h4><p>Adrenal.</p></div>
<div><h4>Signs</h4><p>Midline mass, raccoon eyes.</p></div>
<div><h4>Urine</h4><p>VMA/HVA.</p></div>
<div><h4>Scan</h4><p>MIBG.</p></div>
<div><h4>Key gene</h4><p>MYCN.</p></div>
<div><h4>Infant</h4><p>May regress.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Periorbital bruising without trauma in a toddler: think neuroblastoma (and leukaemia) as well as abuse ${LB.loc()}. MIBG scans and high-risk therapy require referral abroad; low/intermediate risk may be managed regionally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~7% of childhood cancers but ~15% of childhood cancer deaths; outcome ranges from &gt; 95% (low risk) to ~50% (high risk) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Embryonal sympathoadrenal tumour; MYCN amplification, 11q loss and ALK mutations drive aggressiveness.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Risk-group cut-offs evolving to genomic classification.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Abdominal mass (firm, irregular, crosses midline), raccoon eyes/proptosis, bone pain/limp, irritability, fever, pallor (marrow), "blueberry muffin" skin nodules and hepatomegaly (infant MS), Horner syndrome (cervical), paraplegia (dumbbell tumour), opsoclonus–myoclonus–ataxia, VIP diarrhoea, hypertension.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Wilms tumour, leukaemia, NAI (periorbital bruising), rhabdomyosarcoma, hepatoblastoma, Ewing sarcoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinary VMA/HVA (spot creatinine ratio).</li><li>Ultrasound, CT/MRI (image-defined risk factors), MIBG scan, bone marrow aspirates/trephines.</li><li>Biopsy: histology, MYCN, 11q, ploidy, ALK.${r(1)}</li></ul>
` },

{ id: "staging", title: "Neuroblastoma risk tool", html: `
<p>Enter age and tick features: the tool gives a simplified INRG risk group.</p>
<div class="calc" data-calc="nbcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Very low/low: observation (infant adrenal masses, MS) or surgery alone.${r(1)}</li><li>Intermediate: moderate chemotherapy + surgery.</li><li>High: induction chemotherapy, surgery, high-dose chemotherapy with autologous transplant, RT, anti-GD2 immunotherapy, isotretinoin.${r(3)}</li><li>Cord compression: urgent chemotherapy (or neurosurgery) with dexamethasone.</li><li>Opsoclonus–myoclonus: steroids/ACTH, IVIG, rituximab.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")}; ${dr("ivig")}; chemotherapy (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with stage MS: high spontaneous regression rate.</li><li>Survivors: hearing loss, endocrine, growth late effects.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Toddler, raccoon eyes, limp, pallor", "Urgent FBC, VMA/HVA, imaging"],["Infant with blueberry muffin rash and hepatomegaly", "Stage MS — often observe"],["Sudden leg weakness", "Cord compression — emergency"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cord compression, respiratory compromise (hepatomegaly in infants), relapse, treatment late effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Catecholamines, imaging; late-effects clinic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with abdominal mass/raccoon eyes", [F.s("VMA/HVA, imaging, MIBG, marrow"), F.a, F.d("Neuroblastoma confirmed?"), F.b([["Yes", F.e("Biopsy + MYCN → INRG risk → treat")], ["No", F.e("Consider Wilms, leukaemia, NAI")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling periorbital bruising as abuse only", "Missed cancer", "FBC/catecholamines"],["Ignoring opsoclonus", "Missed tumour", "Image chest/abdomen"],["Over-treating infant MS", "Toxicity", "Risk-based"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Urine marker?", "VMA/HVA (catecholamine metabolites).")}
${qa("Intern/MO", "Paraneoplastic eye sign?", "Opsoclonus–myoclonus.")}
${qa("Specialist", "Strongest high-risk marker?", "MYCN amplification.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Neuroblastoma INRG classification review (PMC6406722) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6406722" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Irwin MS, et al. Tailoring therapy for children with neuroblastoma based on risk group (PubMed 33058692) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33058692/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">High-risk neuroblastoma treatment review (PMC6162495) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6162495" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["INRG factors, MYCN, high risk, transplant", "<span class='warn'>Search summary</span>", "Reviews"],["Catecholamines, OMS, immunotherapy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "nbcheck"]], "qc")}
` }
]
});
