/* Von Hippel–Lindau disease (VHL) — NEW (batch N-169, 22 Dec 2026). Related: neurocutaneous-syndromes, endocrine-htn, bladder-kidney-cancer, brain-tumour-adult, retinal-detachment, htn-adult. Sources (search summaries): MSD Manual VHL (citing International VHL Surveillance Guidelines Consortium/VHL Alliance consensus, Cancer 2023;129:2927); Update on surveillance in VHL (PubMed 40232410; Clin Cancer Res 2025 updated childhood recommendations); ONS VOICE summary: from age 1 annual neuro/hearing/eye/BP checks, retinal exams; annual metanephrines; abdominal MRI from adolescence; ACS schedule differs (hearing tests from 11, IAC MRI 15–20). Haemangioblastomas and phaeochromocytomas occur younger; RCC risk rises with age, lifetime up to ~70%. Belzutifan FDA Aug 2021 for VHL-associated RCC, CNS haemangioblastoma, pNET not needing immediate surgery. Danish guideline 2022 (Binderup). 3 cm renal threshold, CNS MRI from ~11, recalled, marked. Calculator: vhlcheck. */
registerPage({
id: "von-hippel-lindau",
title: "Von Hippel–Lindau disease (VHL)",
subtitle: "Von Hippel–Lindau disease is an autosomal dominant tumour syndrome caused by VHL gene variants. It causes haemangioblastomas of the brain, spine and retina, clear cell renal carcinoma, phaeochromocytoma, pancreatic cysts and neuroendocrine tumours, and endolymphatic sac tumours. Lifelong surveillance from childhood catches tumours early. Belzutifan, a HIF-2α inhibitor, can shrink tumours. Test at-risk relatives.",
age: "All ages (surveillance from childhood)", specs: ["medicine","onc","neuro","paeds"],
keywords: ["von Hippel-Lindau","VHL","haemangioblastoma","hemangioblastoma","retinal haemangioblastoma","clear cell renal carcinoma hereditary","phaeochromocytoma hereditary","belzutifan","endolymphatic sac tumour","pancreatic neuroendocrine tumour"],
related: ["neurocutaneous-syndromes","endocrine-htn","bladder-kidney-cancer","brain-tumour-adult","retinal-detachment","htn-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Autosomal dominant; lifelong surveillance from childhood per VHL Alliance consensus;${r(1,2)} renal cancer lifetime risk up to ~70%;${r(3)} belzutifan for tumours not needing immediate surgery.${r(1)}</p>
<div class="glance">
<div><h4>CNS/retina</h4><p>Haemangioblastoma.</p></div>
<div><h4>Kidney</h4><p>Clear cell RCC.</p></div>
<div><h4>Adrenal</h4><p>Phaeochromocytoma.</p></div>
<div><h4>Pancreas</h4><p>Cysts, NETs.</p></div>
<div><h4>Ear</h4><p>ELST, hearing loss.</p></div>
<div><h4>Family</h4><p>Genetic testing.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Genetic testing is sent abroad; suspected cases (e.g. retinal haemangioblastoma or young RCC/phaeochromocytoma) need referral to JDWNRH for coordinated imaging and family counselling ${LB.loc()}. Use annual BP, eye exam and ultrasound when MRI is limited ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Loss of VHL function stabilises HIF, driving vascular tumours; incidence about 1 in 36 000 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<ul><li>Retinal haemangioblastoma: visual loss, detachment (often first, in childhood).</li><li>Cerebellar/spinal haemangioblastoma: headache, ataxia, myelopathy; polycythaemia.</li><li>Renal cysts and multiple/bilateral clear cell RCC.</li><li>Phaeochromocytoma/paraganglioma: hypertension, episodes.</li><li>Pancreatic cysts, NETs; epididymal/broad ligament cystadenomas; endolymphatic sac tumours (deafness, tinnitus).</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance start ages and intervals differ between the international consensus, Danish and other guidelines.${r(1,2)}</p>
` },

{ id: "presentation", title: "Diagnosis", html: `
<p>Clinical (one VHL tumour with family history, or two tumours without) and germline VHL testing ${LB.exp()}.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sporadic haemangioblastoma or RCC, MEN2, SDH-related paraganglioma, tuberous sclerosis (renal lesions).</p>
` },

{ id: "invest", title: "Surveillance outline", html: `
${tbl(["From", "Test"], [["Age 1", "Annual history, examination, BP, eye exam"],["Childhood", "Annual plasma/urine metanephrines"],["Adolescence", "Brain/spine MRI and abdominal MRI every 2 years (per consensus)"],["Adolescence", "Audiology; IAC MRI once"]])}
<p>${LB.exp()}${r(1,3)}</p>
` },

{ id: "staging", title: "VHL screening checker", html: `
<p>Tick features: the tool suggests whether to test for VHL and surveillance steps.</p>
<div class="calc" data-calc="vhlcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Renal tumours: active surveillance until ~3 cm, then nephron-sparing surgery/ablation ${LB.exp()}.</li><li>Haemangioblastomas: surgery or radiotherapy if symptomatic/growing; retinal laser/cryotherapy.</li><li>Phaeochromocytoma: alpha-blockade before surgery (cortical-sparing adrenalectomy).</li><li>Belzutifan for VHL tumours not needing immediate surgery.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Belzutifan (specialist; causes anaemia, hypoxia; teratogenic). Pre-op phenoxybenzamine or another alpha-blocker, then ${dr("propranolol")} for phaeochromocytoma.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: screen for phaeochromocytoma before/early in pregnancy; haemangioblastomas may grow.</li><li>Children: eye checks from infancy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman 25, cerebellar haemangioblastoma", "Test for VHL; full surveillance"],["Known VHL, 2 cm renal tumour", "Imaging surveillance"],["VHL patient needs surgery, high BP", "Exclude phaeochromocytoma first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, neurological deficits, metastatic RCC, hypertensive crisis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lifelong coordinated VHL clinic; cascade testing of relatives.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("VHL tumour or family history", [F.s("Germline VHL test"), F.a, F.d("Positive?"), F.b([["Yes", F.e("Lifelong surveillance; test relatives")], ["No", F.e("Sporadic — routine care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Surgery without checking metanephrines", "Hypertensive crisis", "Screen first"],["Radical nephrectomy for small tumours", "Renal failure later", "Nephron-sparing, threshold-based"],["No family testing", "Missed relatives", "Cascade testing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance of VHL?", "Autosomal dominant.")}
${qa("Intern/MO", "Main cancer cause of death?", "Clear cell renal carcinoma.")}
${qa("Specialist", "Belzutifan target?", "HIF-2α.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Von Hippel–Lindau disease (via search summary). <a href="https://www.msdmanuals.com/professional/pediatrics/neurocutaneous-syndromes/von-hippel–lindau-disease-vhl" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Update on surveillance in von Hippel–Lindau disease (PubMed 40232410) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40232410/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">American Cancer Society. Von Hippel–Lindau syndrome (via search summary). <a href="https://www.cancer.org/cancer/risk-prevention/genetics/family-cancer-syndromes/von-hippel-lindau-syndrome.html" target="_blank" rel="noopener">ACS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Tumour spectrum, surveillance, belzutifan", "<span class='warn'>Search summary</span>", "MSD/PubMed/ACS — sources differ on ages"],["3 cm rule, incidence", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vhlcheck"]], "qc")}
` }
]
});
