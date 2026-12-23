/* Cardiac tumours and masses — NEW (batch N-251, 22 Dec 2026). Related: left-ventricular-thrombus, echocardiogram-interpretation, endocarditis-adult, stroke-adult, pericardial-effusion, retinal-artery-occlusion, patent-foramen-ovale, af-adult, lung-cancer-adult, syncope-adult. Sources: no search run for this topic this batch — content recalled from ESC 2022 cardio-oncology guideline (cardiac tumour imaging), WHO 2021 classification of cardiac tumours, and standard cardiology texts (myxoma features, metastatic vs primary frequency, fibroelastoma surgical criteria), marked. Calculator: cardmasscalc. */
registerPage({
id: "cardiac-tumours",
title: "Cardiac tumours and masses",
subtitle: "Cardiac masses are usually found on echocardiography. Differential: thrombus (commonest: LV after MI, LA appendage in AF), vegetation (endocarditis), tumour, normal variants (Chiari network, Eustachian valve, crista terminalis, lipomatous septal hypertrophy). Secondary (metastatic) tumours are 20–40 times more common than primary: lung, breast, melanoma, lymphoma, renal cell (via the IVC). Often present as pericardial effusion or tamponade. Primary tumours are rare. Benign (about 75%): myxoma is commonest in adults. Left atrium, attached to the interatrial septum; women aged 40–60. Constitutional symptoms (fever, weight loss, raised ESR), embolism (stroke, limb ischaemia), obstruction (positional dyspnoea, syncope, \"tumour plop\"). Carney complex if familial or multiple; Papillary fibroelastoma: valves, embolic stroke; Lipoma; Rhabdomyoma: commonest in children; tuberous sclerosis; often regresses; Fibroma; Malignant (about 25%): angiosarcoma (right atrium, pericardial effusion), other sarcomas, lymphoma; Assessment: TTE then TOE; cardiac MRI characterises tissue (thrombus vs tumour: no enhancement in thrombus); CT; PET for malignancy or metastases. Management: Myxoma: prompt surgical excision (embolic and obstruction risk). Excellent prognosis; annual echo for recurrence; Fibroelastoma: surgery if mobile, 1 cm or more, left-sided, or embolic; Thrombus: anticoagulation; Vegetation: endocarditis management; Malignant: oncology; poor prognosis; Metastatic: treat the primary; drain the pericardial effusion;",
age: "All ages", specs: ["cardio","onc"],
keywords: ["cardiac tumour","cardiac mass echo","atrial myxoma","left atrial myxoma embolism","tumour plop","papillary fibroelastoma","cardiac metastases","cardiac angiosarcoma","rhabdomyoma tuberous sclerosis","cardiac MRI thrombus vs tumour","Carney complex","LV thrombus vs tumour"],
related: ["left-ventricular-thrombus","echocardiogram-interpretation","endocarditis-adult","stroke-adult","pericardial-effusion","retinal-artery-occlusion","patent-foramen-ovale","af-adult","lung-cancer-adult","syncope-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Most cardiac masses are thrombus, vegetation or normal variants; metastases far outnumber primary tumours; left atrial myxoma (septal stalk) causes emboli, obstruction and constitutional symptoms → urgent excision; cardiac MRI separates thrombus from tumour; fibroelastomas cause stroke — remove if mobile or large.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>Thrombus.</p></div>
<div><h4>Tumour</h4><p>Metastasis.</p></div>
<div><h4>Primary</h4><p>Myxoma.</p></div>
<div><h4>Myxoma</h4><p>Excise.</p></div>
<div><h4>Characterise</h4><p>CMR.</p></div>
<div><h4>Valve mass + stroke</h4><p>Fibroelastoma.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Cardiac masses found on echo at regional hospitals should be referred to JDWNRH; cardiac surgery for myxoma requires referral abroad — anticoagulation does not treat a myxoma ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, but myxoma is curable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Benign or malignant neoplasm; metastasis via blood, lymph, direct or venous extension.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgical threshold for small fibroelastomas.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Emboli, dyspnoea, syncope, fever, effusion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Thrombus, vegetation, normal variants, metastasis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TTE, TOE, CMR, CT, PET.</li><li>ESR, cultures if vegetation possible.</li></ul>
` },

{ id: "staging", title: "Cardiac mass tool", html: `
<p>Tick features: the tool suggests the likely type and next step.</p>
<div class="calc" data-calc="cardmasscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Per type.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("warfarin")} or ${dr("apixaban")} for thrombus; antibiotics for vegetations.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rhabdomyoma, tuberous sclerosis.</li><li>Cancer patients: metastasis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman 50, stroke, LA mass on septal stalk", "Myxoma — urgent surgery"],["LV apical mass after anterior MI", "Thrombus — anticoagulate"],["Lung cancer, RA mass, effusion", "Metastasis — oncology, drain"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, obstruction, sudden death, tamponade.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual echo after myxoma excision.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cardiac mass on echo", [F.s("Context: MI/AF, fever, cancer?"), F.a, F.d("Thrombus/vegetation likely?"), F.b([["Yes", F.e("Anticoagulate / endocarditis care")], ["No", F.e("TOE + CMR → tumour pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Anticoagulating a myxoma", "Emboli continue", "CMR/TOE"],["Calling normal variants tumours", "Anxiety", "Expert echo"],["Delaying myxoma surgery", "Stroke, death", "Prompt excision"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest primary adult tumour?", "Myxoma.")}
${qa("Intern/MO", "Thrombus vs tumour imaging?", "Cardiac MRI.")}
${qa("Specialist", "Fibroelastoma surgery?", "Mobile, ≥ 1 cm, left-sided or embolic.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC 2022 cardio-oncology guidelines (recalled, not searched). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Cardio-Oncology-Guidelines" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">WHO classification of thoracic tumours, 5th ed. (recalled). <a href="https://publications.iarc.fr/" target="_blank" rel="noopener">IARC</a></li>
<li id="ref-3">Cardiac tumours review (recalled). <a href="https://www.ncbi.nlm.nih.gov/books/NBK532994/" target="_blank" rel="noopener">StatPearls</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Types, imaging, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "cardmasscalc"]], "qc")}
` }
]
});
