/* Brain metastases — NEW (batch N-254, 22 Dec 2026). Related: brain-tumour-adult, lung-cancer-adult, breast-cancer-adult, uveal-melanoma, first-seizure-adult, epilepsy-adult, palliative-care, oncology-emergencies, headache-adult, brain-abscess. Sources: no search run for this topic this batch — content recalled from EANO–ESMO 2021 guidelines on brain metastases (Le Rhun et al., Ann Oncol 2021), ASCO–SNO–ASTRO 2022 guideline (Vogelbaum), QUARTZ trial (Mulvenna, Lancet 2016), NRG CC001 (hippocampal avoidance + memantine), and GPA (Sperduto), marked. Calculator: brainmetcalc. */
registerPage({
id: "brain-metastases",
title: "Brain metastases",
subtitle: "Brain metastases are the commonest intracranial tumours in adults, occurring in 20–40% of people with cancer. Common primaries: lung (especially small cell and EGFR- or ALK-positive NSCLC), breast (HER2-positive, triple negative), melanoma, renal, colorectal. Presentation: headache, focal deficit, seizures, cognitive or personality change, raised ICP. Imaging: contrast MRI (multiple lesions at the grey–white junction with ring enhancement and oedema). CT if MRI is unavailable. Differential: abscess, primary glioma, lymphoma, demyelination. Biopsy if there is no known primary or there is doubt. Prognosis: graded by GPA (Graded Prognostic Assessment), using age, KPS, number of metastases, extracranial disease and molecular markers. Management (EANO-ESMO 2021, ASCO-SNO-ASTRO 2022): Dexamethasone only if symptomatic oedema (4–8 mg/day, taper to the lowest dose; PPI cover; monitor glucose). Avoid in suspected lymphoma before biopsy; Antiseizure medicine (levetiracetam) only after a seizure, not prophylactically; Single or limited (1–4, often up to 10) metastases: stereotactic radiosurgery (SRS). Surgical resection for a large, symptomatic lesion with mass effect, or diagnostic need, followed by cavity SRS; Whole-brain radiotherapy (WBRT) for many lesions: memantine and hippocampal avoidance reduce cognitive decline. Avoid WBRT in poor-prognosis patients (QUARTZ: no survival benefit in poor PS NSCLC); Systemic therapy with CNS activity: osimertinib (EGFR), alectinib or lorlatinib (ALK), tucatinib or T-DXd (HER2), ipilimumab plus nivolumab (melanoma) may defer radiotherapy; Best supportive care for poor performance status (KPS under 50 to 70); VTE prophylaxis; driving restrictions after seizure or craniotomy; palliative care input;",
age: "Adults", specs: ["onc","neuro"],
keywords: ["brain metastases","cerebral metastases","stereotactic radiosurgery SRS","whole brain radiotherapy WBRT","hippocampal avoidance memantine","dexamethasone cerebral oedema","levetiracetam seizure metastases","graded prognostic assessment GPA","QUARTZ trial","osimertinib CNS","ring enhancing lesions","EANO ESMO brain metastases"],
related: ["brain-tumour-adult","lung-cancer-adult","breast-cancer-adult","uveal-melanoma","first-seizure-adult","epilepsy-adult","palliative-care","oncology-emergencies","headache-adult","brain-abscess"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Cancer patient with headache, focal signs, seizure or confusion → contrast MRI; dexamethasone only for symptomatic oedema (lowest dose), levetiracetam only after a seizure; SRS for limited metastases, surgery for large symptomatic lesions, WBRT (hippocampal-sparing + memantine) for many — but not in poor performance status; CNS-active targeted therapy for EGFR/ALK/HER2/melanoma.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Image</h4><p>MRI.</p></div>
<div><h4>Oedema</h4><p>Dexamethasone.</p></div>
<div><h4>Seizure</h4><p>Levetiracetam.</p></div>
<div><h4>Few</h4><p>SRS.</p></div>
<div><h4>Large</h4><p>Surgery.</p></div>
<div><h4>Poor PS</h4><p>Supportive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Radiotherapy and neurosurgery for brain metastases require referral (radiotherapy abroad) — dexamethasone, levetiracetam and palliative care are available locally; prognosis (performance status) guides whether referral is in the patient's interest ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Increasingly common as cancer survival improves ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Haematogenous spread; vasogenic oedema from leaky tumour vessels.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>SRS lesion-number limits; role of WBRT.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, deficits, seizures, cognitive change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Abscess, glioma, lymphoma, stroke, radiation necrosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with contrast; staging CT/PET; biopsy if no primary.</li></ul>
` },

{ id: "staging", title: "Brain metastases tool", html: `
<p>Enter KPS, number of lesions and features: the tool suggests a treatment category.</p>
<div class="calc" data-calc="brainmetcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Local and systemic therapy by prognosis.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dexamethasone")}; ${dr("levetiracetam")}; ${dr("omeprazole")} with steroids; memantine with WBRT.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>EGFR/ALK lung cancer: TKI first.</li><li>Elderly, poor PS: supportive care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Single 4 cm cerebellar met, hydrocephalus", "Urgent surgery + cavity SRS"],["NSCLC, KPS 40, multiple mets", "Steroids, best supportive care"],["EGFR+, 3 small asymptomatic mets", "Osimertinib, close MRI"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Herniation, seizures, radiation necrosis, steroid side effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI every 2–3 months after treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Brain metastases on MRI", [F.s("Steroid if oedema; KPS, GPA"), F.a, F.d("Good PS, limited lesions?"), F.b([["Yes", F.e("SRS ± surgery; systemic")], ["No", F.e("WBRT or supportive care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prophylactic antiseizure drugs", "Side effects, no benefit", "Only after seizure"],["High-dose steroids indefinitely", "Myopathy, diabetes", "Taper"],["WBRT in poor PS", "No benefit", "Supportive care"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest primary?", "Lung.")}
${qa("Intern/MO", "When dexamethasone?", "Symptomatic oedema.")}
${qa("Specialist", "Reduce WBRT cognitive harm?", "Hippocampal avoidance + memantine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Le Rhun E, et al. EANO–ESMO brain metastases guidelines (2021) (recalled, not searched). <a href="https://www.annalsofoncology.org/article/S0923-7534(21)04372-8/fulltext" target="_blank" rel="noopener">Ann Oncol</a></li>
<li id="ref-2">Vogelbaum MA, et al. ASCO–SNO–ASTRO brain metastases guideline (2022) (recalled). <a href="https://ascopubs.org/doi/10.1200/JCO.21.02314" target="_blank" rel="noopener">JCO</a></li>
<li id="ref-3">Mulvenna P, et al. QUARTZ trial (Lancet 2016) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/27604504/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Management, trials", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "brainmetcalc"]], "qc")}
` }
]
});
