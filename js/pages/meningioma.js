/* Meningioma — NEW (batch N-376, 22 Dec 2026). Related: brain-tumour-adult, neurocutaneous-syndromes, first-seizure-adult, epilepsy-adult, headache-adult, spinal-cord-tumours, ct-head-interpretation, brain-tumours-child, pituitary-disorders, breast-cancer-adult. Sources (search summaries): EANO guideline on diagnosis and management of meningiomas 2021 (Goldbrunner et al., Neuro-Oncology; PMC8563316 — observation, MRI, surgery, radiosurgery, RT by grade); Frontiers Oncol 2020 summary (grade 3 adjuvant RT). Epidemiology, risk factors, symptoms, imaging, steroids, surveillance intervals recalled, marked. Calculator: menincalc. */
registerPage({
id: "meningioma",
title: "Meningioma",
subtitle: "EANO 2021 guideline (Neuro-Oncology; via search summary): observation is the first option for incidental, asymptomatic suspected meningiomas, with MRI as the follow-up gold standard; surgery is first-line when treatment is needed for all WHO grades, aiming for safe gross total resection; radiosurgery an alternative for small tumours in suitable locations; inoperable grade 1 needing treatment — radiosurgery or fractionated radiotherapy; incompletely resected grade 1 without deficits — watch and scan; atypical (grade 2) and recurrent tumours — fractionated radiotherapy; grade 3 — adjuvant radiotherapy. Recalled: commonest primary intracranial tumour; women, older age, radiation exposure, NF2, progesterone/cyproterone use; often incidental; symptoms — headache, seizures, focal deficits, personality change, visual loss (sphenoid/optic sheath), spinal cord compression; dural-based enhancing mass with dural tail; dexamethasone for oedema, antiseizure drugs if seizures; MRI at 3–6 months then yearly for incidental;",
age: "Adults (mostly over 40, women more)", specs: ["neuro","onc","nsurg"],
keywords: ["meningioma","benign brain tumour","incidental brain tumour","dural tail","WHO grade meningioma","atypical meningioma","radiosurgery meningioma","spinal meningioma","NF2 meningioma","parasagittal tumour"],
related: ["brain-tumour-adult","neurocutaneous-syndromes","first-seizure-adult","epilepsy-adult","headache-adult","spinal-cord-tumours","ct-head-interpretation","brain-tumours-child","pituitary-disorders","breast-cancer-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Meningiomas are slow-growing, usually benign tumours of the brain's lining — the commonest brain tumour, often found by chance on a scan in older women; small ones without symptoms are simply watched with MRI, while those causing seizures, headache, weakness, visual loss or swelling are removed surgically, with radiosurgery or radiotherapy for tumours that cannot be fully removed or are higher grade.${r(1,2)}</p>
<div class="glance">
<div><h4>Type</h4><p>Usually benign.</p></div>
<div><h4>Incidental</h4><p>Watch, MRI.</p></div>
<div><h4>Symptoms</h4><p>Seizure, deficit.</p></div>
<div><h4>Treat</h4><p>Surgery.</p></div>
<div><h4>Alternative</h4><p>Radiosurgery.</p></div>
<div><h4>Grade 2–3</h4><p>Radiotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, neurosurgery is available at JDWNRH; MRI and radiosurgery may need referral abroad — incidental small meningiomas can usually be followed with periodic imaging rather than urgent referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About one-third of primary CNS tumours; about 80% WHO grade 1 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arachnoid cap cell tumours; NF2 mutations common; hormone-sensitive (progesterone receptors).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals and when to treat small growing tumours.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often none.</li><li>Headache, seizures, focal weakness, personality change (frontal), visual loss, anosmia.</li><li>Spinal: back pain, cord compression.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Metastasis, schwannoma, haemangiopericytoma, lymphoma, sarcoid, TB granuloma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with contrast (dural tail); CT for calcification/bone.</li><li>Histology for grade.</li></ul>
` },

{ id: "staging", title: "Meningioma tool", html: `
<p>Enter size and features: the tool suggests the approach.</p>
<div class="calc" data-calc="menincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Asymptomatic small: MRI at 6 months, then yearly.${r(1,2)}</li><li>Symptomatic or growing: surgery (gross total resection).</li><li>Radiosurgery for small, deep or inoperable tumours.</li><li>Grade 2 after incomplete resection / grade 3: radiotherapy.</li><li>Dexamethasone for oedema; antiseizure drugs if seizures.</li><li>Stop progestogen therapy where feasible.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")} for oedema; ${dr("levetiracetam")} for seizures.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: may grow; neurosurgical advice.</li><li>NF2/young patients: multiple tumours, genetics.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["15 mm incidental meningioma, age 70", "MRI surveillance"],["Seizure with 4 cm frontal meningioma", "Antiseizure drug, surgery"],["Grade 2, subtotal resection", "Radiotherapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, deficits, recurrence; surgical complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI yearly for 5 years then less often (grade 1); closer for grade 2–3.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Meningioma on scan", [F.s("Symptoms? Size? Oedema?"), F.a, F.d("Symptomatic or growing?"), F.b([["Yes", F.e("Surgery ± RT")], ["No", F.e("MRI surveillance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Urgent surgery for tiny incidental tumour", "Unneeded risk", "Observe"],["No follow-up scan", "Missed growth", "MRI plan"],["Ignoring progestogen use", "Growth", "Review hormones"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Imaging sign?", "Dural tail.")}
${qa("Intern/MO", "Incidental asymptomatic approach?", "Observation with MRI.")}
${qa("Specialist", "Atypical meningioma after surgery?", "Fractionated radiotherapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EANO guideline on meningiomas 2021 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8563316/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">EANO guidelines (Liverpool repository) (via search summary). <a href="https://livrepository.liverpool.ac.uk/3003225/" target="_blank" rel="noopener">Liverpool</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Observation, surgery, RT by grade", "<span class='warn'>Search summary</span>", "EANO 2021"],["Features, surveillance timing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "menincalc"]], "qc")}
` }
]
});
