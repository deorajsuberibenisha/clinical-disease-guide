/* Primary mitochondrial disease (MELAS, MERRF, Leigh, CPEO and others) — NEW (batch N-313, 22 Dec 2026). Related: leber-hereditary-optic-neuropathy, epilepsy-child, developmental-epileptic-encephalopathies, ptosis, monogenic-diabetes-mody, hearing-loss, cardiomyopathy-adult, bradycardia-heart-block, general-anaesthesia, genetic-counselling. Sources (search summaries): Parikh S et al. Patient care standards for primary mitochondrial disease: consensus statement from the Mitochondrial Medicine Society (Genet Med 2017;19 — acute evaluation lactate etc.; IV arginine urgently in MELAS stroke-like episodes; consider oral arginine; emergency care plan; anaesthesia risk; repeat neuroimaging; not enough high-level data); arginine systematic review (PMC9848692 — limited evidence); MELAS review (less mitochondrial-toxic AEDs). Prevalence, red flags, syndromes, valproate/POLG, aminoglycoside, screening recalled, marked. Calculator: mitocalc. */
registerPage({
id: "mitochondrial-disease",
title: "Primary mitochondrial disease (MELAS, MERRF, Leigh, CPEO and others)",
subtitle: "Inherited disorders of oxidative phosphorylation from mtDNA (maternal) or nuclear gene variants (about 1 in 4,300, recalled), affecting high-energy organs. Red flags (recalled): multisystem disease across unrelated organs, such as diabetes plus deafness (m.3243A>G), ptosis/ophthalmoplegia, stroke-like episodes outside vascular territories, myopathy with exercise intolerance, cardiomyopathy or conduction block, short stature, epilepsy, neuropathy, raised lactate and maternal family history. Syndromes (recalled): MELAS, MERRF, Leigh, Kearns-Sayre (CPEO, retinopathy, heart block), LHON, POLG disease (valproate-induced liver failure). Care (via search summary; Mitochondrial Medicine Society 2017 care standards): Acute evaluation: chemistries, glucose, transaminases and lactate; repeat neuroimaging for neurological change; Stroke-like episodes in MELAS m.3243A>G: urgent IV arginine; consider daily oral arginine for prevention (limited evidence); Prefer less mitochondria-toxic antiepileptics; anaesthesia risk; carry an emergency care plan; Recalled: avoid valproate (especially POLG), prolonged fasting and Ringer's lactate in high lactate; aminoglycosides in m.1555A>G; cofactor supplements (CoQ10, riboflavin) are of uncertain benefit; annual cardiac, diabetes, hearing and eye screening.",
age: "Any age", specs: ["neuro","paeds","medicine"],
keywords: ["mitochondrial disease","MELAS stroke-like episodes","m.3243A>G diabetes and deafness","raised lactate multisystem","Kearns-Sayre ophthalmoplegia heart block","chronic progressive external ophthalmoplegia","Leigh syndrome","MERRF myoclonic epilepsy","POLG valproate liver failure","IV arginine MELAS","maternal inheritance mtDNA","mitochondrial anaesthesia risk"],
related: ["leber-hereditary-optic-neuropathy","epilepsy-child","developmental-epileptic-encephalopathies","ptosis","monogenic-diabetes-mody","hearing-loss","cardiomyopathy-adult","bradycardia-heart-block","general-anaesthesia","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Think mitochondrial disease when unrelated organs fail together — diabetes with deafness, ptosis/ophthalmoplegia, stroke-like episodes, myopathy, cardiomyopathy, raised lactate, maternal family history — confirm genetically (blood/urine/muscle mtDNA and nuclear panels), avoid valproate and prolonged fasting, give IV arginine for MELAS stroke-like episodes, and screen heart, glucose, hearing and eyes.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Multisystem.</p></div>
<div><h4>Classic</h4><p>Diabetes + deafness.</p></div>
<div><h4>Lab</h4><p>Lactate.</p></div>
<div><h4>Avoid</h4><p>Valproate.</p></div>
<div><h4>MELAS stroke</h4><p>IV arginine.</p></div>
<div><h4>Inheritance</h4><p>Maternal/nuclear.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, lactate and basic screening are available at JDWNRH; genetic diagnosis requires referral — give each patient a written emergency plan (avoid fasting, avoid valproate) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest inherited metabolic disorders ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective oxidative phosphorylation; heteroplasmy explains variability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Supplement 'cocktails'; arginine prophylaxis.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Myopathy, seizures, strokes, ptosis, deafness, diabetes, cardiomyopathy, GI dysmotility.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Myasthenia, other metabolic disorders, vasculitis, demyelination.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lactate, CK, glucose/HbA1c, ECG/echo, audiometry, MRI/MRS, genetics (blood, urine, muscle).</li></ul>
` },

{ id: "staging", title: "Mito tool", html: `
<p>Enter features: the tool scores suspicion.</p>
<div class="calc" data-calc="mitocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, surveillance, acute care plan.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")} preferred antiepileptic (recalled); IV arginine (specialist); avoid valproate.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: Leigh syndrome, regression with illness.</li><li>Pregnancy: genetic counselling; mitochondrial donation options.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Known MELAS with new hemianopia", "IV arginine urgently; MRI"],["Seizures in POLG", "Avoid valproate"],["Surgery planned", "Anaesthetic plan; avoid fasting"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Strokes, status epilepticus, heart block, liver failure, deafness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual ECG/echo, HbA1c, audiology, ophthalmology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained multisystem disease", [F.s("Lactate, ECG, audiometry, MRI"), F.a, F.d("Red flags?"), F.b([["Yes", F.e("Genetic testing; emergency plan")], ["No", F.e("Other diagnosis")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Valproate in POLG", "Liver failure", "Avoid"],["Treating stroke-like as ischaemic only", "Missed arginine", "Think MELAS"],["Normal lactate excludes", "False reassurance", "Genetics"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance of mtDNA disease?", "Maternal.")}
${qa("Intern/MO", "Diabetes + deafness?", "m.3243A>G.")}
${qa("Specialist", "MELAS stroke-like episode drug?", "IV arginine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MMS patient care standards (via search summary). <a href="https://www.nature.com/articles/gim2017107" target="_blank" rel="noopener">Genet Med</a></li>
<li id="ref-2">Arginine for MELAS systematic review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9848692/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">MMS care guidelines (UCL) (via search summary). <a href="https://discovery.ucl.ac.uk/id/eprint/1568709/" target="_blank" rel="noopener">UCL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Acute care, arginine", "<span class='warn'>Search summary</span>", "MMS 2017"],["Red flags, drugs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mitocalc"]], "qc")}
` }
]
});
