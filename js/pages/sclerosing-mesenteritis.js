/* Mesenteric panniculitis (sclerosing mesenteritis) — NEW (batch N-273, 22 Dec 2026). Related: igg4-related-disease, retroperitoneal-fibrosis, non-hodgkin-lymphoma, neuroendocrine-tumours, abdominal-mass-adult, chronic-pancreatitis-adult, adrenal-incidentaloma, weightloss-adult, lymphnode-adult, ibs-adult. Sources: no search run for this topic this batch — content recalled from Sharma P, et al. Sclerosing mesenteritis systematic review (Ann Gastroenterol 2017), Akram S, et al. Mayo Clinic series (Clin Gastroenterol Hepatol 2007: prednisone/tamoxifen), Coulier B. CT criteria for mesenteric panniculitis (JBR-BTR 2011), marked. Calculator: mesentericcalc. */
registerPage({
id: "sclerosing-mesenteritis",
title: "Mesenteric panniculitis (sclerosing mesenteritis)",
subtitle: "Chronic, non-specific inflammation and fibrosis of the mesenteric fat, usually at the root of the small bowel mesentery. Increasingly found incidentally on CT (\"misty mesentery\"; found in up to 1–3% of abdominal CTs), especially in men aged 50–70. A spectrum: mesenteric lipodystrophy (fat necrosis), mesenteric panniculitis (inflammation), and retractile mesenteritis (fibrosis), the most severe. Associations (debated): malignancy (lymphoma, colorectal, prostate, renal cancers), prior abdominal surgery or trauma, autoimmune disease, IgG4-related disease, obesity. Features: most are asymptomatic. Symptomatic patients have recurrent abdominal pain, bloating, nausea, low-grade fever, weight loss, diarrhoea, a palpable mass; rarely bowel obstruction, ischaemia or chylous ascites. CT: increased density of mesenteric fat (misty mesentery) with small nodes, a \"fat ring sign\" (preserved fat around vessels) and a \"tumoural pseudocapsule\". Large nodes (over 10 mm), calcification or a mass suggest lymphoma, carcinoid or desmoid tumour, so further evaluation is needed. Assessment of incidental findings: check for a coexisting cancer (review the CT; age-appropriate screening). Repeat CT at 6–12 months if atypical features. Biopsy if mass-like or large nodes. Management: Asymptomatic: no treatment; consider follow-up imaging if atypical; Symptomatic: corticosteroids (prednisolone) with or without tamoxifen (common combination); alternatives colchicine, azathioprine, cyclophosphamide, thalidomide, low-dose naltrexone, rituximab (IgG4-related); Surgery only for obstruction or diagnostic biopsy (resection is often impossible);",
age: "Adults (usually 50–70 years, men more often)", specs: ["gi","surg"],
keywords: ["mesenteric panniculitis","sclerosing mesenteritis","misty mesentery CT","fat ring sign","retractile mesenteritis","mesenteric lipodystrophy","incidental mesenteric finding","mesenteric panniculitis malignancy lymphoma","prednisolone tamoxifen mesenteritis","IgG4 related mesenteritis","chronic abdominal pain mesentery","mesenteric mass differential"],
related: ["igg4-related-disease","retroperitoneal-fibrosis","non-hodgkin-lymphoma","neuroendocrine-tumours","abdominal-mass-adult","chronic-pancreatitis-adult","adrenal-incidentaloma","weightloss-adult","lymphnode-adult","ibs-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">"Misty mesentery" on CT is usually an incidental, asymptomatic mesenteric panniculitis — check for associated cancer and atypical features (nodes &gt; 10 mm, mass, calcification → lymphoma/carcinoid/desmoid needing work-up); treat only symptomatic disease with prednisolone ± tamoxifen (or colchicine/azathioprine); surgery for obstruction or biopsy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>CT</h4><p>Misty mesentery.</p></div>
<div><h4>Most</h4><p>Incidental.</p></div>
<div><h4>Sign</h4><p>Fat ring.</p></div>
<div><h4>Red flag</h4><p>Nodes &gt; 10 mm.</p></div>
<div><h4>Treat</h4><p>Steroid ± tamoxifen.</p></div>
<div><h4>Surgery</h4><p>Obstruction.</p></div>
</div>
${box("bt", "Bhutan note", `<p>As CT use rises in Bhutan, incidental mesenteric panniculitis will be reported more often — avoid alarm, review for coexisting cancer and lymphadenopathy, and arrange follow-up CT only when features are atypical ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common incidental CT finding ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fat necrosis → inflammation → fibrosis; cause unknown.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Malignancy association; need for follow-up.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; pain, bloating, mass, weight loss in some.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymphoma, carcinoid, desmoid, carcinomatosis, mesenteric oedema, pancreatitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT features; biopsy if atypical; IgG4.</li></ul>
` },

{ id: "staging", title: "Misty mesentery tool", html: `
<p>Tick features: the tool suggests follow-up/treatment.</p>
<div class="calc" data-calc="mesentericcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Observe or immunomodulate.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; tamoxifen; colchicine; azathioprine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Known lymphoma/cancer: may reflect disease — oncology review.</li><li>Children: rare.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental misty mesentery, small nodes", "Reassure; optional 6–12 month CT"],["Nodes 15 mm, weight loss", "Biopsy/PET — exclude lymphoma"],["Recurrent pain, CRP raised", "Prednisolone ± tamoxifen"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Obstruction, ischaemia, chylous ascites (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Imaging if atypical; symptom review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Misty mesentery on CT", [F.s("Atypical features?"), F.a, F.d("Nodes > 10 mm / mass?"), F.b([["Yes", F.e("Biopsy/PET, exclude malignancy")], ["No", F.e("Symptoms? treat; else observe")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Over-investigating typical incidental cases", "Anxiety, radiation", "Apply criteria"],["Missing lymphoma", "Delayed treatment", "Check nodes"],["Surgery for pain", "Ineffective", "Medical therapy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "CT term?", "Misty mesentery.")}
${qa("Intern/MO", "Sign of benign process?", "Fat ring sign.")}
${qa("Specialist", "Common treatment combination?", "Prednisolone + tamoxifen.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Sharma P, et al. Sclerosing mesenteritis: a systematic review (2017) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/28243045/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Akram S, et al. Sclerosing mesenteritis: Mayo Clinic experience (2007) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/17544882/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Coulier B. Mesenteric panniculitis: CT criteria (2011) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/22191281/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CT, associations, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "mesentericcalc"]], "qc")}
` }
]
});
