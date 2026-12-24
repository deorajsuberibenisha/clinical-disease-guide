/* Late radiation injury of the nervous system (radionecrosis, myelopathy, plexopathy) — NEW (batch N-334, 22 Dec 2026). Related: radiation-therapy-toxicity, brain-tumour-adult, brachial-plexopathy, transverse-myelitis, cord-compression-adult, nasopharyngeal-cancer, breast-cancer-adult, first-seizure-adult, mild-cognitive-impairment, lymphoedema. Sources (search summaries): Pentoxifylline + vitamin E for radiation necrosis radiomic analysis (PMC11435669 — 48 pts, 43.8% improved, 18.8% unchanged, 25% worse; safe, RCTs needed); Cochrane CD011492 (brain radionecrosis interventions — 2 small RCTs; bevacizumab 7/7 oedema reduction; low certainty); paediatric narrative review 2026 (PMC12876104); steroids first-line but limited (PMC6847504); RIBP case report/review (prevention, HBO, steroids, pentoxifylline, vitamin E); PENTOCLO trial NCT01291433. Myelopathy features, plexopathy distinction, recurrence vs necrosis imaging recalled, marked. Calculator: radneurocalc. */
registerPage({
id: "radiation-induced-neurological-injury",
title: "Late radiation injury of the nervous system (radionecrosis, myelopathy, plexopathy)",
subtitle: "Delayed damage months to years after radiotherapy to the brain, spinal cord or brachial plexus (recalled). Recalled: Brain radionecrosis after radiosurgery or high-dose RT; Radiation myelopathy at 6–24 months, typically after head-neck, lung or oesophageal RT: progressive sensory level, weakness, Brown-Séquard picture; Plexopathy after breast or axillary RT: painless progressive arm weakness and lymphoedema, unlike tumour plexopathy which is painful; Treatment (via search summary): Steroids are first line for symptoms; Bevacizumab reduced oedema in a small RCT (Cochrane: low certainty); Pentoxifylline plus vitamin E is safe, with imaging improvement in ~44% (non-randomised); Plexopathy: prevention by dose limits; HBO, steroids, pentoxifylline, vitamin E tried; Recalled: the key distinction is tumour recurrence vs radionecrosis (perfusion MRI, PET, biopsy).",
age: "Adults after radiotherapy", specs: ["neuro","onc"],
keywords: ["radiation necrosis brain","radionecrosis vs tumour recurrence","radiation myelopathy","radiation brachial plexopathy","late effects radiotherapy","bevacizumab radionecrosis","pentoxifylline vitamin E","perfusion MRI pseudoprogression","painless arm weakness after breast radiotherapy","Lhermitte sign after radiotherapy","hyperbaric oxygen radiation injury","steroids radiation oedema"],
related: ["radiation-therapy-toxicity","brain-tumour-adult","brachial-plexopathy","transverse-myelitis","cord-compression-adult","nasopharyngeal-cancer","breast-cancer-adult","first-seizure-adult","mild-cognitive-impairment","lymphoedema"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">New neurological deficits months to years after radiotherapy may be late radiation injury rather than cancer recurrence: brain radionecrosis (enhancing lesion with oedema), myelopathy (progressive cord syndrome within the field) or painless brachial plexopathy after breast RT — image carefully (perfusion MRI/PET, biopsy if needed), give steroids for symptoms, and consider bevacizumab or pentoxifylline-vitamin E for radionecrosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Timing</h4><p>Months–years.</p></div>
<div><h4>Brain</h4><p>Radionecrosis.</p></div>
<div><h4>Cord</h4><p>Myelopathy.</p></div>
<div><h4>Plexus</h4><p>Painless.</p></div>
<div><h4>Key</h4><p>vs recurrence.</p></div>
<div><h4>Treat</h4><p>Steroids, bev.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients receive radiotherapy abroad and return with late effects — keep RT summaries (site, dose, dates); MRI at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Radionecrosis in ~5–25% after radiosurgery (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Endothelial injury, demyelination, fibrosis; dose and fraction size dependent.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best agent for radionecrosis.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, seizures, focal deficits, cognitive decline; sensory level, weakness; arm weakness, paraesthesia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tumour recurrence, metastasis, infection, stroke, cord compression, tumour plexopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with perfusion/spectroscopy, PET, CT; spine MRI; nerve studies; biopsy if uncertain.</li></ul>
` },

{ id: "staging", title: "Radiation injury tool", html: `
<p>Enter details: the tool weighs radiation injury vs recurrence.</p>
<div class="calc" data-calc="radneurocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Confirm diagnosis; steroids; targeted therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")}; bevacizumab (specialist); ${dr("pentoxifylline")} + vitamin E; ${dr("levetiracetam")} for seizures; ${dr("gabapentin")} for neuropathic pain.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: cognitive and endocrine late effects.</li><li>Breast RT survivors: lymphoedema care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Enlarging lesion after radiosurgery", "Perfusion MRI/PET; MDT"],["Progressive cord signs, RT 1 year ago", "MRI; exclude compression/metastasis"],["Painful plexopathy", "Suspect tumour — image"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent deficit, epilepsy, steroid toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial MRI; rehabilitation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New deficit after radiotherapy", [F.s("MRI ± perfusion/PET"), F.a, F.d("Recurrence excluded?"), F.b([["Yes", F.e("Radiation injury: steroids ± bev/PTX-E")], ["No", F.e("Oncology pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assumed recurrence", "Wrong treatment", "Advanced imaging"],["Long high-dose steroids", "Toxicity", "Taper; alternatives"],["No RT history", "Missed diagnosis", "Ask field/dose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Plexopathy pain clue?", "Radiation usually painless.")}
${qa("Intern/MO", "First-line treatment?", "Steroids.")}
${qa("Specialist", "Antibody option?", "Bevacizumab.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Cochrane brain radionecrosis interventions (via search summary). <a href="https://cochranelibrary.com/cdsr/doi/10.1002/14651858.CD011492.pub2" target="_blank" rel="noopener">Cochrane</a></li>
<li id="ref-2">Pentoxifylline + vitamin E radiation necrosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11435669/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Radiation necrosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6847504/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment options", "<span class='warn'>Search summary</span>", "Cochrane/cohort"],["Syndromes, imaging", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "radneurocalc"]], "qc")}
` }
]
});
