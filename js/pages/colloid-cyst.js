/* Colloid cyst of the third ventricle — NEW (batch N-383, 22 Dec 2026). Related: hydrocephalus-child, normal-pressure-hydrocephalus, headache-adult, idiopathic-intracranial-hypertension, arachnoid-cyst, brain-tumour-adult, ct-head-interpretation, sah-adult, first-seizure-adult, pituitary-disorders. Sources (search summaries): Colloid cyst reviews (MedLink; PMC12939540, PMC8765367 — sudden death 3–35%, progression 5–15% at 5 years, Colloid Cyst Risk Score, endoscopic outcomes, capsule resection); meta-analysis of 1,278 patients (PubMed 24952223 — microsurgery vs endoscopy); Can J Neurol Sci endoscopic vs microsurgical series. Epidemiology, symptoms, CT appearance, risk features, emergency EVD, surveillance recalled, marked. Calculator: cccalc. */
registerPage({
id: "colloid-cyst",
title: "Colloid cyst of the third ventricle",
subtitle: "Reviews (via search summary): benign slow-growing cysts at the foramen of Monro that can cause sudden death from acute obstructive hydrocephalus — reported risk of sudden deterioration/death 3–35%; incidental cysts managed without surgery have 5–15% risk of progression within 5 years; Colloid Cyst Risk Score stratifies risk; meta-analysis of 1,278 patients — microsurgery achieves more complete resection and fewer recurrences/reoperations but more morbidity than endoscopy; endoscopic surgery has shorter operation and stay and low complication rate with favourable long-term outcomes; capsule resection reduces recurrence. Recalled: 1–2% of intracranial tumours; adults 20–50; symptoms — positional/paroxysmal headache, vomiting, short-term memory loss, gait disturbance, drop attacks, papilloedema; sudden coma; CT — hyperdense round lesion at foramen of Monro with ventricular dilatation; MRI variable signal; risk features — size ≥ 7–10 mm, symptoms, hydrocephalus, FLAIR hyperintensity, location in \"risk zone\"; emergency — external ventricular drain then resection; incidental small without hydrocephalus — MRI follow-up and warn about headache red flags;",
age: "Adults (20–50 years); occasionally children", specs: ["nsurg","neuro","emerg"],
keywords: ["colloid cyst","third ventricle cyst","foramen of Monro","obstructive hydrocephalus adult","positional headache sudden death","drop attacks headache","endoscopic cyst removal","intraventricular cyst","sudden collapse young adult headache","ventricular dilatation"],
related: ["hydrocephalus-child","normal-pressure-hydrocephalus","headache-adult","idiopathic-intracranial-hypertension","arachnoid-cyst","brain-tumour-adult","ct-head-interpretation","sah-adult","first-seizure-adult","pituitary-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A colloid cyst is a small benign cyst in the third ventricle that can suddenly block the flow of brain fluid at the foramen of Monro, causing severe positional headache, vomiting, confusion, collapse or even sudden death in a young adult; any patient with a known cyst and new headache, or CT showing a round bright lesion with enlarged lateral ventricles, needs emergency neurosurgery (drain then removal), while small incidental cysts without hydrocephalus are watched with MRI and clear warning advice.${r(1,2)}</p>
<div class="glance">
<div><h4>Where</h4><p>Foramen of Monro.</p></div>
<div><h4>Danger</h4><p>Sudden hydrocephalus.</p></div>
<div><h4>Symptoms</h4><p>Positional headache.</p></div>
<div><h4>CT</h4><p>Bright, big ventricles.</p></div>
<div><h4>Treat</h4><p>Endoscopic removal.</p></div>
<div><h4>Incidental</h4><p>MRI, warn.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a young adult with severe headache, vomiting and drowsiness with enlarged lateral ventricles on CT needs immediate transfer to neurosurgery at JDWNRH for a ventricular drain; patients with incidental cysts should carry written red-flag advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most incidental cysts remain stable, but deterioration can be abrupt (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Endodermal mucin-filled cyst; ball-valve obstruction of both foramina of Monro causes acute biventricular hydrocephalus.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Endoscopic vs microsurgical resection; treatment of small asymptomatic cysts.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Paroxysmal/positional headache, vomiting.</li><li>Memory impairment, gait disturbance, drop attacks, visual blurring (papilloedema).</li><li>Sudden coma/death.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Migraine, IIH, SAH, other intraventricular tumours (subependymoma, central neurocytoma), cysticercosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT: hyperdense round lesion, dilated lateral ventricles.</li><li>MRI for characterisation and risk features.</li><li>Fundoscopy.</li></ul>
` },

{ id: "staging", title: "Colloid cyst tool", html: `
<p>Enter features: the tool estimates risk and urgency.</p>
<div class="calc" data-calc="cccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute hydrocephalus: emergency EVD and resection.${r(1,2)}</li><li>Symptomatic or hydrocephalus: endoscopic (or microsurgical) resection with capsule removal.</li><li>Small incidental, no hydrocephalus: MRI surveillance, red-flag advice.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug therapy; ${dr("dexamethasone")} not useful for hydrocephalus; analgesia, antiemetics (${dr("ondansetron")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: neurosurgical planning.</li><li>Children: rare; same principles.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Known cyst, sudden headache and vomiting", "Emergency CT and neurosurgery"],["6 mm incidental cyst, normal ventricles", "MRI follow-up, warn"],["Recurrence after endoscopic removal", "Repeat surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden death, memory impairment (fornix injury at surgery), recurrence, shunt dependence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI after resection and for surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Colloid cyst", [F.s("Symptoms? ventricles?"), F.a, F.d("Hydrocephalus or symptoms?"), F.b([["Yes", F.e("Urgent surgery")], ["No", F.e("MRI surveillance, red flags")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling positional headache as migraine", "Sudden death", "Image"],["Discharging incidental cyst without advice", "Missed deterioration", "Written red flags"],["Delay waiting for MRI in drowsy patient", "Herniation", "Neurosurgery now"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Location?", "Third ventricle at the foramen of Monro.")}
${qa("Intern/MO", "Main danger?", "Acute obstructive hydrocephalus and sudden death.")}
${qa("Specialist", "Microsurgery vs endoscopy trade-off?", "More complete resection vs lower morbidity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Endoscopic vs microsurgical resection of colloid cysts: meta-analysis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24952223/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MedLink — Colloid cysts (via search summary). <a href="https://medlink.com/articles/colloid-cysts" target="_blank" rel="noopener">MedLink</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sudden death risk, progression, surgery", "<span class='warn'>Search summary</span>", "Reviews, meta-analysis"],["Symptoms, CT, risk features", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cccalc"]], "qc")}
` }
]
});
