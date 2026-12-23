/* Phaeochromocytoma and paraganglioma — NEW (batch N-183, 22 Dec 2026). Related: endocrine-htn, htn-adult, adrenal-incidentaloma, primary-aldosteronism, von-hippel-lindau, neurocutaneous-syndromes, neuroendocrine-tumours, thyroid-cancer, anxiety-adult. Sources (search summaries): Lenders JW, et al. Pheochromocytoma and paraganglioma: Endocrine Society Clinical Practice Guideline 2014 (PubMed 24893135; richtlijnendatabase PDF; press release): initial testing with plasma free or urinary fractionated metanephrines; consider genetic testing in all patients (accredited labs); SDHx testing for paraganglioma, SDHB for metastatic; all functional PPGLs need preoperative blockade. Reviews (PMC7486815, PMC8807163, PMC8655649, PMC10259326, PMC8905338): genetic testing all patients regardless of age/family history; alpha blockade + modern anaesthesia reduced morbidity; ESH position statement updates. Doxazosin vs phenoxybenzamine (PRESCRIPT), 7–14 days, high-salt/fluids, beta-blocker only after alpha, avoid metoclopramide/glucocorticoids/beta-blockers first, supine sampling, 3× ULN, CT/MRI, postoperative hypoglycaemia/hypotension, lifelong surveillance recalled, marked. Calculator: pheocheck. */
registerPage({
id: "phaeochromocytoma",
title: "Phaeochromocytoma and paraganglioma",
subtitle: "Phaeochromocytomas (adrenal) and paragangliomas (extra-adrenal) are catecholamine-secreting neuroendocrine tumours. They cause paroxysmal headache, sweating and palpitations with labile or sustained hypertension, and some present as an adrenal incidentaloma or a hypertensive crisis triggered by anaesthesia, beta-blockers, metoclopramide or steroids. Diagnose with plasma free or urinary fractionated metanephrines. All functional tumours need preoperative alpha-blockade before surgery. Up to 40% are hereditary, so genetic testing should be considered for everyone.",
age: "Adults 30–50; children with hereditary syndromes", specs: ["endo","medicine","surg"],
keywords: ["phaeochromocytoma","pheochromocytoma","paraganglioma","PPGL","metanephrines","catecholamine crisis","paroxysmal hypertension","headache sweating palpitations","alpha blockade","phenoxybenzamine","doxazosin","MEN2 von Hippel-Lindau SDH"],
related: ["endocrine-htn","htn-adult","adrenal-incidentaloma","primary-aldosteronism","von-hippel-lindau","neurocutaneous-syndromes","neuroendocrine-tumours","thyroid-cancer","anxiety-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Test with plasma free or urinary fractionated metanephrines;${r(1)} all functional PPGLs need preoperative blockade;${r(1)} genetic testing for all.${r(2)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Headache, sweats, palpitations.</p></div>
<div><h4>Test</h4><p>Metanephrines.</p></div>
<div><h4>Image</h4><p>CT/MRI.</p></div>
<div><h4>Prep</h4><p>Alpha-block first.</p></div>
<div><h4>Never</h4><p>Beta-blocker alone.</p></div>
<div><h4>Genes</h4><p>Test all.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Young patients with paroxysmal hypertension and spells, or any adrenal incidentaloma, need metanephrines before biopsy or surgery ${LB.loc()}. Never give a beta-blocker first in suspected phaeochromocytoma; surgery needs an experienced team, often abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~0.1–0.6% of hypertensive patients; ~5% of adrenal incidentalomas; ~10–15% metastatic ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chromaffin tumour secreting noradrenaline/adrenaline/dopamine; hereditary syndromes: MEN2 (RET), VHL, NF1, SDHx.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of alpha-blocker (phenoxybenzamine vs doxazosin) and newer ESH updates.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Spells: headache, sweating, palpitations, pallor, anxiety; hypertension (paroxysmal or sustained), orthostatic hypotension, hyperglycaemia, weight loss; crisis — cardiomyopathy, pulmonary oedema, stroke.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Panic disorder, thyrotoxicosis, hypoglycaemia, drug withdrawal (clonidine), stimulant use, carcinoid, menopause.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma free metanephrines (supine) or 24-h urinary fractionated metanephrines.${r(1)}</li><li>&gt; 3× upper limit strongly suggests PPGL; borderline — repeat/clonidine suppression.</li><li>CT/MRI abdomen; functional imaging (Ga-DOTATATE PET) for paraganglioma/metastases; genetic testing.${r(2)}</li></ul>
` },

{ id: "staging", title: "Phaeo tool", html: `
<p>Enter values and tick features: the tool interprets and gives preparation steps.</p>
<div class="calc" data-calc="pheocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Preoperative alpha-blockade 7–14 days (doxazosin or phenoxybenzamine), high-salt diet and fluids; add beta-blocker only after alpha-blockade for tachycardia.${r(1)}</li><li>Laparoscopic adrenalectomy (cortical-sparing in hereditary bilateral disease).</li><li>Crisis: IV phentolamine or nitroprusside/labetalol after alpha cover; ICU.</li><li>Metastatic: MIBG/PRRT, chemotherapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Doxazosin, phenoxybenzamine (plain text); ${dr("labetalol")} (after alpha-blockade); ${dr("nifedipine")} add-on.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: high maternal/fetal risk — alpha-blockade, surgery in 2nd trimester or at caesarean.</li><li>Children: usually hereditary.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BP 240/130 at anaesthetic induction for incidental adrenal mass", "Abort surgery, alpha-blockade, metanephrines"],["Spells after metoclopramide", "Suspect PPGL"],["Incidentaloma before biopsy", "Metanephrines first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypertensive crisis, catecholamine cardiomyopathy, arrhythmia, postoperative hypotension/hypoglycaemia, recurrence/metastasis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Metanephrines 2–6 weeks after surgery, then yearly lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Spells / resistant HTN / incidentaloma", [F.s("Plasma or urine metanephrines"), F.a, F.d("&gt; 3× ULN?"), F.b([["Yes", F.e("Imaging, genetics, alpha-blockade → surgery")], ["Borderline", F.e("Repeat properly; clonidine test")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Beta-blocker before alpha", "Unopposed alpha — crisis", "Alpha first"],["Biopsy of adrenal mass", "Crisis", "Metanephrines first"],["No genetics", "Missed syndrome", "Test all"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Headache, sweating, palpitations.")}
${qa("Intern/MO", "Best first test?", "Plasma free or urinary fractionated metanephrines.")}
${qa("Specialist", "Preoperative preparation?", "Alpha-blockade 7–14 days, then beta-blocker if needed.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lenders JW, et al. Pheochromocytoma and paraganglioma: Endocrine Society guideline (PubMed 24893135) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24893135/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">PPGL genetics review (PMC8807163) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8807163" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">ESH position statement on PPGL (PMC10259326) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10259326" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Metanephrines, blockade, genetics", "<span class='warn'>Search summary</span>", "Endocrine Society 2014"],["Drug choice, crisis, pregnancy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "pheocheck"]], "qc")}
` }
]
});
