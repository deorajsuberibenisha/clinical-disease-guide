/* Superior vena cava obstruction (SVCO) — NEW (batch N-285, 22 Dec 2026). Related: oncology-emergencies, lung-cancer-adult, mediastinal-mass, non-hodgkin-lymphoma, central-venous-catheter, vte-adult, palliative-care, hodgkin-lymphoma, upper-airway-obstruction-adult, palliative-breathlessness. Sources: no search run for this topic this batch — content recalled from Wilson LD, et al. SVC syndrome with malignant causes (NEJM 2007), Yu JB, et al. SVC syndrome classification (J Thorac Oncol 2008), UK acute oncology SVCO pathways and Rachapalli V, Boucher LM. Superior vena cava syndrome: role of the interventionalist (2014), marked. Calculator: svccalc. */
registerPage({
id: "superior-vena-cava-syndrome",
title: "Superior vena cava obstruction (SVCO)",
subtitle: "Obstruction of SVC flow by external compression, tumour invasion or thrombosis. Causes: malignancy in about 60–85% (lung cancer, especially small-cell; non-Hodgkin lymphoma; germ cell tumours; thymoma; metastases) and benign causes, which are increasingly common (thrombosis from intravascular devices such as central lines, pacemaker leads and dialysis catheters; fibrosing mediastinitis from TB or histoplasmosis; goitre). Features (develop over weeks): facial and neck swelling (worse lying down or bending forward), dyspnoea, cough, arm swelling, distended neck and chest wall veins, facial plethora, headache, and Pemberton's sign (facial plethora when the arms are raised). Life-threatening features: stridor or laryngeal oedema (airway), cerebral oedema (confusion, reduced consciousness), haemodynamic compromise. The Yu grading system runs from 0 (radiographic only) to 5 (fatal). Assessment: contrast-enhanced CT chest (site, extent, cause, thrombus); obtain tissue diagnosis BEFORE steroids or radiotherapy where possible (steroids can obscure the histology of lymphoma), unless life-threatening. Management (recalled; UK acute oncology/NICE metastatic spinal cord compression-era pathways and reviews): Sit upright; oxygen; treat airway compromise urgently; Endovascular stenting gives rapid relief (within 24–72 hours) for severe symptoms, recurrent disease or radio- and chemo-resistant tumours; it can be done before histology in emergencies. Anticoagulation after stenting per protocol; Treat the underlying cancer: chemotherapy for chemosensitive tumours (SCLC, lymphoma, germ cell); radiotherapy for others; Dexamethasone: for lymphoma or thymoma, or for airway oedema during radiotherapy; avoid before biopsy if lymphoma is suspected; Catheter-related thrombosis: anticoagulation, with or without removal of the line or catheter-directed thrombolysis; Malignant SVCO in advanced disease: palliative stenting, symptom control, advance care planning;",
age: "Adults (rare in children: lymphoma, mediastinal masses)", specs: ["onc","emerg","resp","cardio"],
keywords: ["superior vena cava obstruction","SVCO SVC syndrome","facial swelling dilated chest veins","Pemberton sign","lung cancer small cell SVCO","lymphoma mediastinal mass","central venous catheter thrombosis SVC","endovascular SVC stent","biopsy before steroids lymphoma","Yu grading SVC syndrome","stridor cerebral oedema emergency","radiotherapy chemotherapy SVCO"],
related: ["oncology-emergencies","lung-cancer-adult","mediastinal-mass","non-hodgkin-lymphoma","central-venous-catheter","vte-adult","palliative-care","hodgkin-lymphoma","upper-airway-obstruction-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Facial and arm swelling, distended chest veins and dyspnoea worse lying flat suggest SVCO — usually lung cancer or lymphoma, increasingly central-line thrombosis; get contrast CT and tissue before steroids (unless life-threatening), sit up, stent urgently for stridor, cerebral oedema or severe symptoms, then treat the cause (chemo for SCLC/lymphoma/germ cell, radiotherapy otherwise; anticoagulate catheter thrombosis).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Facial swelling.</p></div>
<div><h4>Cause</h4><p>Lung/lymphoma.</p></div>
<div><h4>Image</h4><p>Contrast CT.</p></div>
<div><h4>Tissue</h4><p>Before steroids.</p></div>
<div><h4>Severe</h4><p>Stent.</p></div>
<div><h4>Line</h4><p>Anticoagulate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients with SVCO need referral to JDWNRH for CT and biopsy; endovascular stenting and radiotherapy usually require referral abroad — discuss early, keep the patient upright, and avoid steroids before biopsy unless the airway is threatened ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Usually subacute; emergency when airway or brain affected ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Venous hypertension in head, neck and arms; collateral formation over weeks.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Stent-first versus treat-cause-first.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Facial/arm swelling, dyspnoea, veins, plethora, headache.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Angioedema, heart failure, cervical lymphadenopathy, cellulitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Contrast CT; biopsy (EBUS, node); bloods; echocardiogram if pericardial disease.</li></ul>
` },

{ id: "staging", title: "SVCO severity tool", html: `
<p>Tick features: the tool grades severity and actions.</p>
<div class="calc" data-calc="svccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stent, cause-directed therapy, anticoagulation.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")} (selected); ${dr("enoxaparin")} for thrombosis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: mediastinal lymphoma — anaesthesia risk.</li><li>Dialysis patients: catheter-related stenosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stridor with mediastinal mass", "Airway team, urgent stent, steroids"],["Swelling with central line", "Doppler/CT, anticoagulate"],["Suspected lymphoma, stable", "Biopsy before steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, cerebral oedema, thrombosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom recurrence; stent patency.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected SVCO", [F.s("Airway/brain compromise?"), F.a, F.d("Yes?"), F.b([["Yes", F.e("Urgent stent ± steroids")], ["No", F.e("CT + tissue → cause-directed therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids before biopsy", "Lymphoma diagnosis obscured", "Biopsy first"],["Lying flat for procedures", "Airway collapse", "Upright"],["Ignoring line thrombosis", "Progression", "Anticoagulate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Lung cancer.")}
${qa("Intern/MO", "Pemberton's sign?", "Facial plethora on raising arms.")}
${qa("Specialist", "Rapid relief option?", "Endovascular stenting.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Wilson LD, et al. SVC syndrome with malignant causes (NEJM 2007) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/17476012/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Yu JB, et al. SVC syndrome grading (2008) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/18670307/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Rachapalli V, Boucher LM. Role of the interventionalist (2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, features, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "svccalc"]], "qc")}
` }
]
});
