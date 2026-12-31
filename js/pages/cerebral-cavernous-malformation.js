/* Cerebral cavernous malformation (cavernoma) — NEW (batch N-383, 22 Dec 2026). Related: cerebral-avm, first-seizure-adult, epilepsy-adult, stroke-adult, headache-adult, unruptured-intracranial-aneurysm, genetic-counselling, neurocutaneous-syndromes, ct-head-interpretation, epilepsy-child. Sources (search summaries): Angioma Alliance consensus guidelines 2017 (PubMed 28387823, PMC5808153); Alliance to Cure 2025 consensus and primary care resource (Akers et al. 2025 — incidental risk 0.08%/person-year, antithrombotics, genes, propranolol); surgical review (PMC11607096 — brainstem, epilepsy workup); UChicago CCM care guidelines. Prevalence, MRI appearance, familial features, symptoms, rebleed risk, DVA, radiosurgery, radiation avoidance, pregnancy recalled, marked. Calculator: ccmcalc. */
registerPage({
id: "cerebral-cavernous-malformation",
title: "Cerebral cavernous malformation (cavernoma)",
subtitle: "Alliance to Cure Cavernous Malformation guidelines 2017 and 2025 (via search summary): 23 consensus recommendations (2017); 2025 updated guidance and primary-care resource — incidental cavernomas have low haemorrhage risk (about 0.08% per person-year for intracranial haemorrhage) so surgery not usually recommended; antithrombotics are not precluded (bleeding risk low); familial disease confirmed by CCM1 (KRIT1), CCM2 or CCM3 (PDCD10) testing; low-dose propranolol safe in familial CCM but efficacy unclear; brainstem lesions behave more aggressively but surgical risk may equal natural history; epilepsy — antiseizure drugs, or surgery after video-EEG workup (ILAE 2013). Recalled: mulberry-like low-flow vascular clusters, 0.2–0.5% prevalence; MRI with susceptibility-weighted imaging (SWI) shows \"popcorn\" lesion with haemosiderin rim; multiple lesions suggest familial form (Hispanic ancestry, CCM1); symptoms — seizures, headache, focal deficits after bleed; prior haemorrhage and brainstem location raise rebleed risk (higher in first 2 years); associated developmental venous anomaly; radiosurgery debated; avoid unnecessary radiation exposure in familial cases; pregnancy not contraindicated;",
age: "Children and adults", specs: ["neuro","nsurg"],
keywords: ["cavernoma","cerebral cavernous malformation","cavernous angioma","CCM","familial cavernous malformation","popcorn lesion MRI","brainstem cavernoma","KRIT1","developmental venous anomaly","haemosiderin rim","cavernoma epilepsy"],
related: ["cerebral-avm","first-seizure-adult","epilepsy-adult","stroke-adult","headache-adult","unruptured-intracranial-aneurysm","genetic-counselling","neurocutaneous-syndromes","ct-head-interpretation","epilepsy-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A cavernoma is a small cluster of abnormal low-pressure blood vessels in the brain or spinal cord, often found by chance on MRI (a "popcorn" lesion with a dark rim); most never cause trouble, but some cause seizures or small bleeds with headache or weakness — incidental ones are simply observed, seizures are treated with antiseizure drugs (or surgery if drug-resistant and accessible), bleeding lesions in safe locations may be removed, and multiple lesions call for genetic testing of the family.${r(1,2)}</p>
<div class="glance">
<div><h4>MRI</h4><p>Popcorn, SWI.</p></div>
<div><h4>Incidental</h4><p>Observe.</p></div>
<div><h4>Seizures</h4><p>Drugs ± surgery.</p></div>
<div><h4>Bled</h4><p>Higher rebleed.</p></div>
<div><h4>Multiple</h4><p>Familial — genes.</p></div>
<div><h4>Blood thinners</h4><p>Allowed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI (with SWI) is available at JDWNRH; incidental cavernomas need no urgent referral, while those with seizures can usually be managed with levetiracetam or carbamazepine; refer for neurosurgical opinion abroad only for recurrent bleeding or drug-resistant epilepsy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Found in about 1 in 200–600 people; familial in about 20% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of CCM protein function disrupts endothelial junctions, causing leaky dilated capillary caverns with repeated micro-bleeds.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgery for brainstem lesions; role of radiosurgery and propranolol.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Seizures (supratentorial), headache.</li><li>Focal deficits after haemorrhage (brainstem — cranial nerve signs).</li><li>Often asymptomatic.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>AVM, haemorrhagic metastasis, amyloid angiopathy microbleeds, DVA alone, calcified granuloma/neurocysticercosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with SWI/GRE (count lesions).</li><li>Genetic testing if multiple lesions or family history.</li><li>EEG for seizures.</li></ul>
` },

{ id: "staging", title: "Cavernoma tool", html: `
<p>Enter features: the tool suggests management.</p>
<div class="calc" data-calc="ccmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Incidental: observe; clinical review, MRI only if symptoms.${r(1,2)}</li><li>Seizures: antiseizure drugs; epilepsy surgery work-up if drug-resistant.</li><li>Symptomatic haemorrhage in accessible site: consider resection.</li><li>Brainstem: specialist centre — balance surgical risk.</li><li>Familial: genetic counselling, screen relatives by MRI if wanted.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("levetiracetam")}; ${dr("carbamazepine")}; ${dr("propranolol")} (familial, unproven efficacy).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: no increased bleeding risk shown; vaginal delivery usually fine.</li><li>Children: familial screening, avoid unnecessary CT radiation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental cavernoma, needs aspirin", "Aspirin allowed"],["Brainstem bleed with diplopia", "Specialist neurovascular centre"],["Drug-resistant seizures from temporal cavernoma", "Epilepsy surgery assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Haemorrhage, epilepsy, deficits.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical review; MRI if new symptoms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cavernoma on MRI", [F.s("Symptoms? bleed? number?"), F.a, F.d("Symptomatic?"), F.b([["Yes", F.e("Seizure drugs ± surgery")], ["No", F.e("Observe; genes if multiple")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping needed anticoagulant", "Thrombosis", "Antithrombotics allowed"],["Routine surgery for incidental lesion", "Unneeded risk", "Observe"],["Missing familial form", "Family risk", "Count lesions on SWI"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "MRI appearance?", "Popcorn lesion with haemosiderin rim.")}
${qa("Intern/MO", "Incidental cavernoma management?", "Observation.")}
${qa("Specialist", "Genes in familial CCM?", "KRIT1 (CCM1), CCM2, PDCD10 (CCM3).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Angioma Alliance CCM guidelines 2017 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28387823/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Alliance to Cure — primary care resource 2025 (via search summary). <a href="https://www.alliancetocure.org/wp-content/uploads/2025/10/PCP-Resource-Akers-et-al-2025.pdf" target="_blank" rel="noopener">Alliance to Cure</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Incidental risk, antithrombotics, genes", "<span class='warn'>Search summary</span>", "2017/2025 guidance"],["MRI, rebleed, pregnancy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ccmcalc"]], "qc")}
` }
]
});
