/* Malignant pleural effusion — NEW (batch N-254, 22 Dec 2026). Related: pleural-effusion-adult, lung-cancer-adult, mesothelioma, breast-cancer-adult, ovarian-cancer, palliative-breathlessness, palliative-care, tb-adult, malignant-ascites, oncology-emergencies. Sources: no search run for this topic this batch — content recalled from BTS Clinical Statement/Guideline on pleural disease (Roberts et al., Thorax 2023), ERS/EACTS 2018 MPE statement, LENT score (Clive et al., Thorax 2014), TIME2 and AMPLE trials (IPC vs talc), marked. Calculator: mpecalc. */
registerPage({
id: "malignant-pleural-effusion",
title: "Malignant pleural effusion",
subtitle: "Malignant pleural effusion (MPE) is most often due to lung cancer, breast cancer, mesothelioma, lymphoma or ovarian cancer. It means advanced disease (median survival 3–12 months, varying by tumour). Diagnosis: Exudate on Light's criteria; cytology is positive in about 60% (higher with repeat or larger volumes); Image-guided or thoracoscopic pleural biopsy if cytology is negative and suspicion persists (mesothelioma); CT thorax with contrast; Exclude TB (common in Bhutan: lymphocytic exudate, ADA); Prognosis: the LENT score (pleural LDH, ECOG, serum neutrophil-to-lymphocyte ratio, tumour type). Management (BTS 2023 pleural guideline, ERS/EACTS 2018): Asymptomatic: observe; Symptomatic: therapeutic aspiration first (up to 1.5 L) to check symptom relief and lung re-expansion; Recurrent symptomatic effusion with an expandable lung: talc pleurodesis (slurry via chest drain, or poudrage at thoracoscopy) OR an indwelling pleural catheter (IPC). Both are reasonable, guided by patient preference. IPC means fewer days in hospital, and can be combined with talc via IPC; Non-expandable (trapped) lung: IPC (pleurodesis will fail); Chemo-sensitive tumours (small cell lung cancer, lymphoma, germ cell, some breast) may respond to systemic therapy; Breathlessness palliation: opioids, fan, positioning; Complications: re-expansion pulmonary oedema (limit drainage, stop if chest discomfort or cough), IPC infection, tract metastasis (mesothelioma).",
age: "Adults", specs: ["resp","onc"],
keywords: ["malignant pleural effusion","pleural fluid cytology","LENT score","talc pleurodesis","indwelling pleural catheter IPC","non-expandable lung trapped lung","therapeutic thoracentesis 1.5 L","re-expansion pulmonary oedema","BTS 2023 pleural guideline","mesothelioma effusion","breast cancer pleural effusion","thoracoscopy pleural biopsy"],
related: ["pleural-effusion-adult","lung-cancer-adult","mesothelioma","breast-cancer-adult","ovarian-cancer","palliative-care","tb-adult","oncology-emergencies"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Exudative effusion in cancer: cytology (± pleural biopsy), exclude TB; LENT score gives prognosis; therapeutic aspiration first (≤ 1.5 L) — if breathlessness recurs and the lung re-expands, choose talc pleurodesis or an indwelling pleural catheter by preference; trapped lung → IPC; palliate breathlessness.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Confirm</h4><p>Cytology/biopsy.</p></div>
<div><h4>Prognosis</h4><p>LENT.</p></div>
<div><h4>First</h4><p>Aspirate ≤ 1.5 L.</p></div>
<div><h4>Recurs</h4><p>Talc or IPC.</p></div>
<div><h4>Trapped lung</h4><p>IPC.</p></div>
<div><h4>Bhutan</h4><p>Exclude TB.</p></div>
</div>
${box("bt", "Bhutan note", `<p>TB pleural effusion is far commoner than malignancy in younger patients in Bhutan — send ADA and AFB/GeneXpert; talc pleurodesis via chest drain can be done at referral hospitals; IPCs may not be available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, symptomatic marker of advanced cancer ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pleural tumour increases permeability and blocks lymphatic drainage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Talc vs IPC as first definitive option.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, cough, chest discomfort, weight loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TB, parapneumonic, heart failure, PE, hypoalbuminaemia, drug-induced.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pleural fluid: protein, LDH, cytology, ADA, culture.</li><li>CT, thoracoscopy.</li></ul>
` },

{ id: "staging", title: "MPE tool", html: `
<p>Enter LENT components: the tool calculates LENT score and suggests management.</p>
<div class="calc" data-calc="mpecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Aspirate, then talc or IPC.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("morphine")} for breathlessness; talc (pleurodesis); analgesia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Poor prognosis: aspiration/IPC, avoid admissions.</li><li>Lymphoma: chemotherapy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Breast cancer, re-accumulates in 2 weeks, lung re-expands", "Talc or IPC"],["Lung does not re-expand after drainage", "Trapped lung — IPC"],["Lymphocytic exudate, young, cytology negative", "Exclude TB (ADA, biopsy)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Re-expansion oedema, infection, loculation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Community IPC drainage; palliative care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Malignant effusion, symptomatic", [F.s("Therapeutic aspiration"), F.a, F.d("Relief + lung re-expands?"), F.b([["Yes", F.e("Talc pleurodesis or IPC")], ["No (trapped)", F.e("IPC")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated aspirations", "Burden, infection", "Definitive plan"],["Talc for trapped lung", "Fails", "Check expansion"],["Draining > 1.5 L at once", "Re-expansion oedema", "Limit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cytology yield?", "~60%.")}
${qa("Intern/MO", "Max volume first aspiration?", "≈ 1.5 L.")}
${qa("Specialist", "Trapped lung option?", "Indwelling pleural catheter.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Roberts ME, et al. BTS guideline for pleural disease (Thorax 2023) (recalled, not searched). <a href="https://thorax.bmj.com/content/78/Suppl_3/s1" target="_blank" rel="noopener">Thorax</a></li>
<li id="ref-2">Bibby AC, et al. ERS/EACTS statement on MPE (2018) (recalled). <a href="https://erj.ersjournals.com/content/52/1/1800349" target="_blank" rel="noopener">ERJ</a></li>
<li id="ref-3">Clive AO, et al. LENT score (Thorax 2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/25100651/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, LENT, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "mpecalc"]], "qc")}
` }
]
});
