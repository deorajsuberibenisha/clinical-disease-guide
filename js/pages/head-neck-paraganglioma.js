/* Head and neck paraganglioma (carotid body, glomus tumours) — NEW (batch N-321, 22 Dec 2026). Related: phaeochromocytoma, neck-lump-adult, tinnitus, hearing-loss, salivary-gland-tumours, genetic-counselling, endocrine-htn, carotid-artery-stenosis, thyroid-cancer, brain-tumour-adult. Sources (search summaries): Carotid body paraganglioma SDH study (PMC10182476 — up to two-thirds SDH-deficient; test regardless of age/family); review (Endocrine Society 2014, NANETS 2021 genetic testing in all PPGL; SDH 11% vs 83%); Shamblin and modified Arya classification (PMC9152685); Taïeb et al. SDHD European consensus 2023 (PubMed 37010365 — initial watchful waiting); StatPearls NBK543230, NBK549834; carotid body series (PMC10259325). Presentation, biochemistry, imaging, no biopsy, surgery/RT indications, surveillance recalled, marked. Calculator: hnpglcalc. */
registerPage({
id: "head-neck-paraganglioma",
title: "Head and neck paraganglioma (carotid body, glomus tumours)",
subtitle: "Neuroendocrine tumours of the carotid body, vagus, jugular foramen and middle ear; usually slow-growing and rarely secretory (recalled). Genetics (via search summary): up to two-thirds of carotid body paragangliomas are SDH-deficient; SDH variants are found in 11% without and 83% with a family history. Endocrine Society and NANETS advise genetic testing for all PPGL. Recalled presentation: painless pulsatile neck lump, mobile side to side but not up-down; pulsatile tinnitus or hearing loss (glomus); lower cranial nerve palsies. Recalled workup: plasma/urine metanephrines (including methoxytyramine) and MRI/CT angiography; no biopsy. Management (via search summary; SDHD guideline 2023): initial watchful waiting is often appropriate. Shamblin class (vessel encasement) predicts vascular morbidity. Recalled: surgery for small or growing carotid tumours; radiotherapy for skull base tumours or older patients; lifelong surveillance of mutation carriers.",
age: "Adults (30–60)", specs: ["ent","surg","endo"],
keywords: ["head and neck paraganglioma","carotid body tumour","glomus jugulare tympanicum","pulsatile neck mass","splaying carotid bifurcation","SDH mutation genetic testing","pulsatile tinnitus mass","Shamblin classification","wait and scan paraganglioma","metanephrines methoxytyramine","lower cranial nerve palsy","radiotherapy skull base tumour"],
related: ["phaeochromocytoma","neck-lump-adult","tinnitus","hearing-loss","salivary-gland-tumours","genetic-counselling","endocrine-htn","carotid-artery-stenosis","thyroid-cancer","brain-tumour-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A painless pulsatile lump at the carotid bifurcation (moving sideways but not vertically) or a red pulsatile mass behind the eardrum with pulsatile tinnitus suggests a head and neck paraganglioma — do not biopsy; get MRI/CT angiography and metanephrines, offer genetic (SDH) testing to every patient, and choose between surveillance, surgery and radiotherapy in a specialist team.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Pulsatile lump.</p></div>
<div><h4>Ear</h4><p>Pulsatile tinnitus.</p></div>
<div><h4>Never</h4><p>Biopsy.</p></div>
<div><h4>Tests</h4><p>MRI/CTA, metanephrines.</p></div>
<div><h4>Genetics</h4><p>SDH all.</p></div>
<div><h4>Options</h4><p>Watch, surgery, RT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, carotid body tumours occur at higher rates in high-altitude populations (chronic hypoxia, recalled) — ultrasound/CT at JDWNRH; genetic testing and complex surgery need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Mostly benign; malignancy ~5% (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pseudohypoxic signalling (SDH loss) or chronic hypoxia drives chief-cell proliferation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation vs early surgery for carotid tumours.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Neck lump, bruit, dysphagia, hoarseness, tinnitus, hearing loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymph node, branchial cyst, schwannoma, carotid aneurysm.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Duplex US, MRI/CTA (splaying bifurcation), metanephrines, genetic testing, functional imaging.</li></ul>
` },

{ id: "staging", title: "Paraganglioma tool", html: `
<p>Enter features: the tool suggests a plan.</p>
<div class="calc" data-calc="hnpglcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Individualised; specialist centre.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Alpha-blockade before surgery if secretory.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>SDH carriers: lifelong whole-body surveillance.</li><li>Elderly: observe or radiotherapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pulsatile neck lump planned for FNA", "Stop — imaging first"],["Shamblin III tumour", "Vascular team; consider observation/RT"],["Family member SDHD", "Cascade testing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cranial nerve injury, stroke (surgery), multifocal tumours.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI surveillance; biochemistry; genetics.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pulsatile neck/ear mass", [F.s("MRI/CTA + metanephrines; no biopsy"), F.a, F.d("Growing/symptomatic?"), F.b([["Yes", F.e("Surgery or radiotherapy")], ["No", F.e("Wait and scan; genetics")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsy of pulsatile mass", "Haemorrhage", "Image first"],["No genetic test", "Missed syndrome", "Test all"],["No metanephrines", "Crisis at surgery", "Check"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Lump mobility?", "Sideways not vertical.")}
${qa("Intern/MO", "Investigation to avoid?", "Biopsy.")}
${qa("Specialist", "Gene family?", "SDH.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Carotid body paraganglioma SDH study (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10182476/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">SDHD European consensus 2023 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37010365/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">StatPearls carotid body tumour (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK543230" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, watchful waiting", "<span class='warn'>Search summary</span>", "Consensus/reviews"],["Presentation, imaging", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hnpglcalc"]], "qc")}
` }
]
});
