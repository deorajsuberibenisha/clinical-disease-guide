/* Neck lump in adults: approach — NEW (batch N-229, 22 Dec 2026). Related: lymphnode-adult, thyroid-nodule, goitre, salivary-gland-disorders, oral-cancer, oropharyngeal-cancer, nasopharyngeal-cancer, hodgkin-lymphoma, tb-adult, deep-neck-infection. Sources (search summaries): Pynnonen MA, et al. Clinical Practice Guideline: Evaluation of the Neck Mass in Adults (AAO-HNSF, Otolaryngol Head Neck Surg Sept 2017; PubMed 28891406; entnet.org guideline pages, Bulletin, EVMS PDF, EurekAlert release, Weill Cornell record): increased risk if mass ≥ 2 weeks without significant fluctuation or uncertain duration without infectious history; do not routinely prescribe antibiotics unless signs of bacterial infection; FNA instead of open biopsy for increased-risk patients; contrast CT/MRI for increased-risk; examination of upper aerodigestive tract under anaesthesia before open biopsy if FNA non-diagnostic; applies to ≥ 18 years. Risk features, causes, TB, South Asian context recalled, marked. Calculator: neckcalc. */
registerPage({
id: "neck-lump-adult",
title: "Neck lump in adults: approach",
subtitle: "A neck mass in an adult should be considered malignant until proven otherwise when risk factors are present (AAO-HNS 2017). Increased risk: mass present ≥ 2 weeks without fluctuation or of uncertain duration, without a clear infectious cause; or any of the following: Fixed, firm, ulcerated or larger than 1.5 cm; Age over 40, tobacco, betel or areca and alcohol use, HPV; Hoarseness, dysphagia, odynophagia, otalgia, unilateral nasal obstruction or epistaxis, weight loss, night sweats; Common causes: Reactive or infective lymphadenopathy, the commonest overall (usually under 1–1.5 cm, tender, resolving in 2–6 weeks); TB lymphadenitis (common in South Asia: matted nodes, cold abscess, sinus); Thyroid nodule or goitre (moves on swallowing); Salivary gland disease; Congenital cysts (thyroglossal cyst moves on tongue protrusion; branchial cyst at the anterior border of sternocleidomastoid); Metastatic squamous cell carcinoma from the upper aerodigestive tract (including HPV oropharyngeal and nasopharyngeal), lymphoma, and metastasis from below the clavicle (left supraclavicular Virchow node); Approach: full head and neck examination including oral cavity, oropharynx and nasopharynx (flexible endoscopy), thyroid and skin. Do not give antibiotics routinely unless there are signs of bacterial infection, and if given, re-assess within 2 weeks. For increased-risk patients: Contrast CT or MRI of the neck; Ultrasound-guided FNA, not open biopsy (cytology, HPV p16, flow cytometry, AFB and GeneXpert where TB is suspected); If FNA is non-diagnostic, repeat FNA or core biopsy; Examination under anaesthesia of the upper aerodigestive tract before any open biopsy; Educate the patient and track to diagnosis; do not lose to follow-up.",
age: "Adults", specs: ["ent","surg","onc"],
keywords: ["neck lump","neck mass adult","cervical lymphadenopathy","AAO-HNS neck mass guideline","FNA neck","TB lymphadenitis","metastatic squamous cell neck","thyroglossal cyst","branchial cyst","Virchow node","avoid antibiotics neck mass","head and neck cancer red flags"],
related: ["lymphnode-adult","thyroid-nodule","goitre","salivary-gland-disorders","oral-cancer","oropharyngeal-cancer","nasopharyngeal-cancer","hodgkin-lymphoma","tb-adult","deep-neck-infection"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Persistent (≥ 2 weeks) adult neck mass = cancer until proven otherwise; examine upper aerodigestive tract; no routine antibiotics; contrast CT/MRI + FNA (not open biopsy) for increased risk (AAO-HNS 2017); think TB in South Asia.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Duration</h4><p>≥ 2 weeks.</p></div>
<div><h4>Antibiotics</h4><p>Not routine.</p></div>
<div><h4>Imaging</h4><p>Contrast CT/MRI.</p></div>
<div><h4>Tissue</h4><p>FNA first.</p></div>
<div><h4>Exam</h4><p>Scope pharynx.</p></div>
<div><h4>Local</h4><p>TB nodes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Doma (betel/areca) chewing and smoking increase oral and pharyngeal cancer risk in Bhutan, and TB lymphadenitis is common — send FNA for cytology and GeneXpert, and refer persistent lumps to ENT/oncology at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Avoid delay in head and neck cancer diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lymphatic drainage maps primary site to nodal level.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration threshold 2 vs 3 weeks; ultrasound vs CT first.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Site, size, consistency, mobility, tenderness, movement with swallowing.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lymphadenitis, TB, thyroid, salivary, cysts, lipoma, carotid body tumour, metastasis, lymphoma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>US ± FNA; contrast CT/MRI; flexible nasendoscopy.</li><li>FBC, TFT, HIV, chest X-ray; p16/EBV on cytology.</li></ul>
` },

{ id: "staging", title: "Neck lump tool", html: `
<p>Tick features: the tool estimates risk and next steps.</p>
<div class="calc" data-calc="neckcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Risk-stratify.${r(1)}</li><li>Imaging and FNA.${r(2)}</li><li>Track to diagnosis.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antibiotics only if bacterial infection (e.g. ${dr("amoxicillin")}); anti-TB therapy when confirmed (${dr("isoniazid")}, ${dr("rifampicin")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young adults: lymphoma, TB, infectious mononucleosis.</li><li>HIV: TB, lymphoma, Kaposi.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Smoker, 55, 3 cm level II node 4 weeks", "Contrast CT, FNA, ENT scope"],["FNA shows SCC, no primary seen", "PET-CT, EUA, tonsillectomy/biopsies"],["Matted nodes with sinus", "FNA for AFB/Xpert"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Delayed cancer diagnosis; seeding from open biopsy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 2 weeks for low-risk masses.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult neck mass", [F.s("History + full head/neck exam"), F.a, F.d("Increased risk?"), F.b([["Yes", F.e("CT/MRI + FNA, ENT")], ["No", F.e("Reassess in 2 weeks")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotics", "Delay", "Not routine"],["Open biopsy first", "Seeding, compromises surgery", "FNA"],["Not examining pharynx", "Missed primary", "Endoscopy"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Mass moving on tongue protrusion?", "Thyroglossal cyst.")}
${qa("Intern/MO", "Tissue diagnosis first-line?", "FNA.")}
${qa("Specialist", "Before open biopsy?", "Examination of upper aerodigestive tract under anaesthesia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Pynnonen MA, et al. Evaluation of the neck mass in adults (AAO-HNSF 2017) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28891406/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AAO-HNS. Neck mass guideline page (via search summary). <a href="https://www.entnet.org/quality-practice/quality-products/clinical-practice-guidelines/evaluation-of-the-neck-mass-in-adults/" target="_blank" rel="noopener">ENTnet</a></li>
<li id="ref-3">AAO-HNS Bulletin. Evaluation of neck mass in adults (via search summary). <a href="https://bulletin.entnet.org/article/clinical-practice-guidelineevaluation-of-neck-mass-in-adults/" target="_blank" rel="noopener">Bulletin</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Duration criterion, antibiotics, FNA, imaging, EUA", "<span class='warn'>Search summary</span>", "AAO-HNS"],["Causes, TB, local context", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "neckcalc"]], "qc")}
` }
]
});
