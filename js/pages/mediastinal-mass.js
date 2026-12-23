/* Mediastinal mass: approach — NEW (batch N-238, 22 Dec 2026). Related: thymoma, hodgkin-lymphoma, non-hodgkin-lymphoma, myasthenia-adult, goitre, testicular-cancer, sarcoidosis, lymphnode-adult, oncology-emergencies, lung-cancer-adult. Sources (search summaries): Carter BW, et al. ITMIG classification of mediastinal compartments and multidisciplinary approach to mediastinal masses (RadioGraphics 2017; PubMed 28129068; RSNA rg.2017160095): three compartments — prevascular, visceral, paravertebral — on CT, derived from Japanese JART four-compartment scheme; compartment narrows differential; large masses may span compartments; prevascular lesions: thymic hyperplasia/tumours, germ cell tumours, lymphoma, metastatic adenopathy, intrathoracic goitre; thymoma most common thymic lesion; mature teratoma recognised by fat/fluid/calcium; lymphoma suggested by irregular contour and associated lymphadenopathy; ERS review (errev 30/162); PMC8794420, PMC8794345, PMC9488622. Visceral/paravertebral differentials, tumour markers, anaesthetic airway risk, biopsy strategy, TB context recalled, marked. Calculator: mediacalc. */
registerPage({
id: "mediastinal-mass",
title: "Mediastinal mass: approach",
subtitle: "A mediastinal mass is often found on CXR or CT. Classify it by ITMIG compartment on CT. Prevascular (anterior): Thymic lesions: thymoma (associated with myasthenia gravis), thymic hyperplasia, cyst, carcinoma; Lymphoma (Hodgkin, primary mediastinal B-cell, lymphoblastic in young people); Germ cell tumours: teratoma (fat, fluid, calcium), seminoma, non-seminomatous (raised AFP and β-hCG); Retrosternal goitre; The \"4 Ts\": thymus, teratoma, terrible lymphoma, thyroid; Visceral (middle): lymphadenopathy (TB, sarcoidosis, lymphoma, metastatic lung cancer), bronchogenic or pericardial cysts, oesophageal lesions, aortic aneurysm. Paravertebral (posterior): neurogenic tumours (schwannoma, neurofibroma, neuroblastoma in children), paraspinal abscess (TB spine), extramedullary haematopoiesis, hiatus hernia. Symptoms: often none. Otherwise cough, chest pain, dyspnoea, stridor, dysphagia, hoarseness, Horner syndrome, SVC obstruction, B symptoms, myasthenia features. Work-up: contrast CT chest (key), MRI for cystic or neurogenic lesions. Bloods: FBC, LDH, AFP, β-hCG (men and young people), TFTs, anti-AChR antibodies if thymoma suspected. PET-CT for lymphoma. Tissue diagnosis: CT-guided core biopsy, EBUS-TBNA (middle), mediastinoscopy, or surgical excision. Avoid biopsy of a likely resectable thymoma (seeding); resect directly after MDT discussion. DANGER: large anterior masses can cause airway and cardiovascular collapse with sedation, general anaesthesia or lying flat. Assess orthopnoea, stridor, SVC syndrome, and tracheal compression on CT. Biopsy under local anaesthesia sitting up. Senior anaesthetist and MDT involvement. In South Asia, TB is a common cause of mediastinal lymphadenopathy. Consider TB in young people, but biopsy is still needed to exclude lymphoma.",
age: "Adults and older children", specs: ["onc","resp","surg"],
keywords: ["mediastinal mass","anterior mediastinal mass","ITMIG compartments","prevascular visceral paravertebral","thymoma","mediastinal lymphoma","germ cell tumour AFP hCG","teratoma","retrosternal goitre","neurogenic tumour posterior mediastinum","anterior mediastinal mass anaesthesia risk","mediastinal lymphadenopathy TB"],
related: ["thymoma","hodgkin-lymphoma","non-hodgkin-lymphoma","myasthenia-adult","goitre","testicular-cancer","sarcoidosis","lymphnode-adult","oncology-emergencies","lung-cancer-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Classify by CT compartment: prevascular (thymoma, lymphoma, germ cell, goitre), visceral (nodes — TB, sarcoid, lymphoma, cancer; cysts), paravertebral (neurogenic, TB abscess); check AFP/β-hCG/LDH; large anterior masses can collapse the airway under sedation — assess before any anaesthesia.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Anterior</h4><p>4 Ts.</p></div>
<div><h4>Middle</h4><p>Nodes, cysts.</p></div>
<div><h4>Posterior</h4><p>Neurogenic.</p></div>
<div><h4>Markers</h4><p>AFP, hCG, LDH.</p></div>
<div><h4>Danger</h4><p>Airway collapse.</p></div>
<div><h4>South Asia</h4><p>Think TB.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CT is available at JDWNRH and regional hospitals; tuberculous mediastinal nodes are common in Bhutan, but tissue confirmation is still needed — many patients require referral abroad for EBUS or mediastinoscopy and specialist thoracic care ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Compartment-based reasoning guides work-up ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lesions arise from structures native to each compartment.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Biopsy vs upfront resection for thymoma.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often incidental; compressive symptoms, SVC syndrome, myasthenia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Thymoma, lymphoma, germ cell, goitre, nodes (TB, sarcoid, cancer), cysts, neurogenic tumours, aneurysm.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast CT, MRI, PET-CT.</li><li>AFP, β-hCG, LDH, TFT, AChR antibodies; biopsy route by compartment.</li></ul>
` },

{ id: "staging", title: "Mediastinal mass tool", html: `
<p>Choose compartment and features: the tool suggests differential and tests.</p>
<div class="calc" data-calc="mediacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDT; tissue diagnosis; treat by histology.${r(1,2)}</li><li>Airway safety plan.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Per diagnosis; ${dr("dexamethasone")} only after tissue (may obscure lymphoma) unless airway emergency.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: lymphoblastic lymphoma, neuroblastoma.</li><li>Young men: germ cell tumours.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Anterior mass, orthopnoea, needs biopsy", "Local anaesthesia, sitting, senior team"],["Young man, AFP 900", "Non-seminomatous germ cell tumour — oncology"],["Ptosis + anterior mass", "Thymoma with myasthenia — AChR, resect"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, SVC syndrome, pericardial involvement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per histology; surveillance CT for benign lesions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mediastinal mass", [F.s("Contrast CT: compartment"), F.a, F.d("Airway/SVC compromise?"), F.b([["Yes", F.e("Urgent MDT, avoid GA, LA biopsy")], ["No", F.e("Markers, PET, biopsy/resection")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["GA for biopsy of large anterior mass", "Airway collapse", "Assess, LA"],["Steroids before biopsy", "Non-diagnostic lymphoma", "Tissue first"],["Assuming TB without tissue", "Missed lymphoma", "Biopsy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Anterior mass 4 Ts?", "Thymus, teratoma, lymphoma, thyroid.")}
${qa("Intern/MO", "Thymoma association?", "Myasthenia gravis.")}
${qa("Specialist", "Main anaesthetic risk?", "Airway/cardiovascular collapse.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Carter BW, et al. ITMIG mediastinal compartments (RadioGraphics 2017) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28129068/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">RadioGraphics. ITMIG classification full text (via search summary). <a href="https://pubs.rsna.org/doi/full/10.1148/rg.2017160095" target="_blank" rel="noopener">RSNA</a></li>
<li id="ref-3">ERS. Mediastinal masses review (via search summary). <a href="https://publications.ersnet.org/content/errev/30/162/200309" target="_blank" rel="noopener">ERS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Compartments, prevascular differential", "<span class='warn'>Search summary</span>", "ITMIG"],["Other compartments, markers, airway, biopsy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mediacalc"]], "qc")}
` }
]
});
