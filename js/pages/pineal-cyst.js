/* Pineal cyst (incidental and symptomatic) — NEW (batch N-421, 22 Dec 2026). Related: headache-adult, hydrocephalus-child, brain-tumour-adult, brain-tumours-child, gaze-palsies-ino, pituitary-apoplexy, renal-cyst-incidental, adrenal-incidentaloma, other-primary-headaches, papilloedema-approach. Sources (search summaries): Prevalence and natural history of pineal cysts in adults (PubMed 21780858 — 151 adults, stable/shrink, not mandatory follow-up); Liverpool repository (UK 12-month MRI advice); Neuroradiology 2017 (s00234-017-1926-8 — paediatric 70/79 not growing, septations); PMC9975529; ACR Incidental Findings white paper (Johns Hopkins entry, 2026); PubMed 19620453 (23% prevalence 1.9T); Incidental pineal cysts surveillance (mdl-26944882, 6% change); PMC8134222, PMC3259367; Radiopaedia. Imaging features, demographics, Parinaud, hydrocephalus, apoplexy, tumour features/markers, surgery recalled, marked. Calculator: pinecalc. */
registerPage({
id: "pineal-cyst",
title: "Pineal cyst (incidental and symptomatic)",
subtitle: "Studies and reviews (via search summary): prevalence ~23% in healthy adults on high-resolution MRI (consistent with autopsy), autopsy up to 40%, ~10% on routine MRI; 151 adults followed 3.4 years — 124 stable, 4 grew, 23 shrank, larger cysts more likely to shrink — follow-up and neurosurgical evaluation not mandatory for asymptomatic adults; 181-patient study — 6% changed size; children — 70/79 did not grow, routine MRI follow-up unnecessary without unusual features or symptoms; UK advice — one follow-up MRI at 12 months then discharge if stable; > 10–12 mm cysts — many advocate follow-up (contentious) because pineal tumours may be cystic; septations normal variant in children; ACR Incidental Findings Committee recommendations (2026). Recalled: benign glial-lined fluid cysts, usually < 10 mm, thin rim enhancement (< 2 mm), no solid nodule; women 20–40 more; symptoms rare — headache (contested link), Parinaud syndrome (upgaze palsy, light-near dissociation, convergence-retraction nystagmus) from tectal compression, obstructive hydrocephalus (aqueduct), pineal apoplexy (sudden haemorrhage — thunderclap headache, collapse); worrying features — nodular/thick enhancement, solid component, growth, calcification pattern in child — pineal tumour (germinoma, pineocytoma, pineoblastoma) — tumour markers (AFP, beta-hCG); management — reassure; symptomatic with hydrocephalus/Parinaud — neurosurgery (endoscopic fenestration, resection, shunt/ETV).",
age: "All ages (mostly adults)", specs: ["neuro","nsurg","paeds"],
keywords: ["pineal cyst","incidental pineal cyst","pineal gland cyst mri","parinaud syndrome cyst","pineal apoplexy","cyst in brain incidental","pineal region lesion","upgaze palsy cyst"],
related: ["headache-adult","hydrocephalus-child","brain-tumour-adult","brain-tumours-child","gaze-palsies-ino","pituitary-apoplexy","renal-cyst-incidental","adrenal-incidentaloma","other-primary-headaches","papilloedema-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A small (under about 10 mm), thin-walled pineal cyst found on a brain scan is common (up to a quarter of adults) and almost always harmless — reassure and do not routinely re-scan; arrange follow-up or specialist review only for large (over 10–12 mm) or atypical cysts (nodular or thick enhancement, solid parts), and urgently for symptoms such as upgaze palsy (Parinaud syndrome), signs of hydrocephalus, or sudden severe headache suggesting pineal apoplexy.${r(1,2)}</p>
<div class="glance">
<div><h4>Common</h4><p>10–23%.</p></div>
<div><h4>Most</h4><p>Stable.</p></div>
<div><h4>Re-scan</h4><p>Not routine.</p></div>
<div><h4>Large</h4><p>&gt; 10–12 mm.</p></div>
<div><h4>Red flag</h4><p>Parinaud.</p></div>
<div><h4>Emergency</h4><p>Apoplexy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients told of an incidental pineal cyst on CT/MRI can usually be reassured; large or atypical cysts, eye-movement problems or hydrocephalus need neurosurgery review at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Frequent incidental finding, women more (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Benign degeneration within the pineal gland creates a fluid cyst lined by glial tissue; rarely enlarges or bleeds, compressing the tectum or aqueduct.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Need for any follow-up imaging; size threshold.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Usually none.</li><li>Parinaud syndrome; headache, vomiting, papilloedema (hydrocephalus).</li><li>Apoplexy: sudden severe headache, reduced consciousness.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pineocytoma", "Solid/nodular enhancement"],["Germinoma", "Young male, raised beta-hCG"],["Pineoblastoma", "Child, aggressive"],["Arachnoid cyst", "CSF signal, outside gland"],["Vein of Galen malformation", "Flow voids, infant"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with contrast if large/atypical.</li><li>Ophthalmology (upgaze, papilloedema) if symptomatic.</li><li>AFP, beta-hCG if solid features.</li></ul>
` },

{ id: "staging", title: "Pineal cyst tool", html: `
<p>Enter cyst size: the tool suggests follow-up.</p>
<div class="calc" data-calc="pinecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Typical &lt; 10 mm, asymptomatic: reassure, discharge.${r(1,2)}</li><li>10–12 mm+ or atypical: one MRI in ~12 months.</li><li>Hydrocephalus/Parinaud/growth: neurosurgery (fenestration, resection, ETV).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Headache treated on its own merits.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: most stable; septations normal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Headache with small cyst", "Treat primary headache; cyst likely incidental"],["Sudden severe headache, known cyst", "Urgent CT — apoplexy"],["Patient anxious", "Explain benign nature"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hydrocephalus, Parinaud, apoplexy (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>None for typical cysts; single MRI for large ones.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Incidental pineal cyst", [F.s("Size, enhancement, symptoms"), F.a, F.d("&gt; 10–12 mm, atypical or symptomatic?"), F.b([["Yes", F.e("MRI follow-up/neurosurgery")], ["No", F.e("Reassure, discharge")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Endless surveillance scans", "Anxiety, cost", "Discharge typical cysts"],["Missing nodular enhancement", "Missed tumour", "Contrast MRI if atypical"],["Not testing upgaze", "Parinaud missed", "Eye movement exam"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How common?", "Up to ~10–23% of adults on MRI.")}
${qa("Intern/MO", "Eye sign of compression?", "Parinaud (upgaze palsy).")}
${qa("Specialist", "Emergency complication?", "Pineal apoplexy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Prevalence and natural history of pineal cysts in adults (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21780858/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Paediatric pineal cysts natural history (via search summary). <a href="https://link.springer.com/doi/10.1007/s00234-017-1926-8" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, natural history, follow-up advice", "<span class='warn'>Search summary</span>", "Studies"],["Imaging features, complications, tumours", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pinecalc"]], "qc")}
` }
]
});
