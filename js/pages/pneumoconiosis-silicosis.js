/* Silicosis and other pneumoconioses — NEW (batch N-172, 22 Dec 2026). Related: occupational-health, ild-adult, tb-adult, lung-cancer-adult, mesothelioma, copd-adult, pulmonary-rehab, chest-xray-interpretation, sarcoidosis, oxygen-therapy. Sources (search summaries): Ehrlich R, et al. Silicotuberculosis narrative review. Eur Respir Rev 2024;33:240168: silicotuberculosis = silicosis + active TB and/or post-TB lung disease; substantial problem in high TB burden countries; radiology mimics TB, lung cancer, sarcoidosis. 2022 review (PMC9061058): CXR still recommended with ILO classification despite limitations; B readers; diagnosis on exposure, clinical features, CXR; exclude TB, sarcoidosis, fungal infection. NIOH radiology guide: ILO 2022 revised edition free. 2021 Australian review (PMC8345652): no reliable early detection; surveillance with questionnaires, spirometry, imaging. Chronic/accelerated/acute forms, ~3-fold TB risk, IARC group 1 carcinogen, TPT, lung transplant recalled, marked. Calculator: silicocheck. */
registerPage({
id: "pneumoconiosis-silicosis",
title: "Silicosis and other pneumoconioses",
subtitle: "Pneumoconioses are lung fibrosis from inhaled mineral dust, such as silica (stone cutting, quarrying, mining, construction, engineered stone), coal and asbestos. Silicosis can be chronic, accelerated or acute, and can progress to massive fibrosis. It greatly increases the risk of TB, lung cancer and autoimmune disease. Diagnosis needs an exposure history plus imaging (ILO classification), with TB excluded. There is no cure. Stop exposure, screen for TB, and give preventive TB therapy, vaccines and pulmonary rehabilitation.",
age: "Adults (workers)", specs: ["resp","medicine","ph"],
keywords: ["silicosis","pneumoconiosis","silica dust","stone cutters lung","quarry workers","coal workers pneumoconiosis","progressive massive fibrosis","silicotuberculosis","ILO classification","engineered stone","occupational lung disease","asbestosis","eggshell calcification"],
related: ["occupational-health","ild-adult","tb-adult","lung-cancer-adult","mesothelioma","copd-adult","pulmonary-rehab","chest-xray-interpretation","sarcoidosis","oxygen-therapy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Diagnosis = silica exposure + compatible imaging (ILO classification), excluding TB;${r(1,2)} silicotuberculosis is a major problem where TB is common;${r(1)} no reliable early detection — surveillance with questionnaires, spirometry, imaging.${r(3)}</p>
<div class="glance">
<div><h4>Exposure</h4><p>Stone, mining, quarry.</p></div>
<div><h4>CXR</h4><p>Upper-zone nodules.</p></div>
<div><h4>TB</h4><p>Major risk.</p></div>
<div><h4>Cancer</h4><p>Lung cancer risk.</p></div>
<div><h4>Cure</h4><p>None — prevent.</p></div>
<div><h4>Action</h4><p>Stop exposure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Stone quarrying, crushing, road construction, mining (dolomite, gypsum, coal in the south) and stone carving expose workers to silica — ask occupation in every chronic cough or "smear-negative TB" ${LB.loc()}. Notify suspected cases to occupational health and provide TB screening ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Silicosis remains common worldwide; engineered-stone benchtop cutting causes rapid, severe disease in young workers ${LB.exp()}.</p>
` },

{ id: "patho", title: "Types", html: `
${tbl(["Type", "Exposure", "Features"], [["Chronic simple", "&gt; 10 years", "Small upper-zone nodules, hilar 'eggshell' calcification"],["Progressive massive fibrosis", "Ongoing", "Conglomerate masses &gt; 1 cm, breathlessness, cor pulmonale"],["Accelerated", "5–10 years, heavy", "Rapid progression, autoimmunity"],["Acute silicoproteinosis", "Weeks–years, very heavy", "Alveolar filling, often fatal"]])}
<p>${LB.exp()}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening intervals and use of CT vs CXR for surveillance differ between countries.${r(2,3)}</p>
` },

{ id: "presentation", title: "Other pneumoconioses", html: `
<p>Coal workers' pneumoconiosis (similar nodules, PMF); asbestosis (lower-zone fibrosis, pleural plaques, mesothelioma); berylliosis (sarcoid-like); siderosis (welders, benign).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TB, sarcoidosis, fungal infection, lung cancer, metastases, hypersensitivity pneumonitis.${r(2)}</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Detailed occupational history (job, tasks, duration, dust control).</li><li>CXR (ILO classification), HRCT; spirometry/DLCO.${r(2)}</li><li>TB screening: symptoms, sputum GeneXpert, IGRA/TST for latent TB.${r(1)}</li></ul>
` },

{ id: "staging", title: "Silicosis assessment", html: `
<p>Answer the questions: the tool suggests diagnosis and actions.</p>
<div class="calc" data-calc="silicocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Remove from exposure; workplace dust control (wet cutting, ventilation, respirators).</li><li>Screen and treat TB; TB preventive therapy for latent infection ${LB.exp()}.</li><li>Smoking cessation, influenza/pneumococcal vaccines, pulmonary rehabilitation, oxygen if hypoxic.</li><li>Lung transplant for selected advanced disease.</li><li>Compensation and notification.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("isoniazid")} (TB preventive therapy); bronchodilators such as ${dr("salbutamol")} for airflow limitation.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HIV and silicosis: very high TB risk.</li><li>Young engineered-stone workers: aggressive disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Quarry worker, upper-zone nodules, cough, weight loss", "Exclude TB (GeneXpert) — silicotuberculosis"],["Conglomerate mass, growing", "Exclude lung cancer (CT, biopsy)"],["Silicosis, positive IGRA, no active TB", "TB preventive therapy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>TB, lung cancer, COPD, pneumothorax, cor pulmonale, autoimmune disease (RA, scleroderma), kidney disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual review, spirometry, TB symptom screen, imaging if change.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dust-exposed worker with lung changes", [F.s("Occupational history + CXR (ILO)"), F.a, F.d("Active TB excluded?"), F.b([["Yes", F.e("Silicosis — stop exposure, TPT, rehab, notify")], ["No", F.e("Treat TB (silicotuberculosis), then reassess")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No occupational history", "Missed diagnosis", "Ask every patient"],["Labelling nodules TB without testing", "Wrong treatment", "GeneXpert, history"],["Returning worker to dusty job", "Progression", "Remove from exposure"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic CXR sign of silicosis?", "Upper-zone nodules, eggshell hilar calcification.")}
${qa("Intern/MO", "Main infectious complication?", "Tuberculosis.")}
${qa("Specialist", "Radiograph grading system?", "ILO International Classification of Radiographs of Pneumoconioses.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ehrlich R, et al. Silicotuberculosis: a critical narrative review. Eur Respir Rev 2024 (via search summary). <a href="https://nioh.ac.za/wp-content/uploads/2025/01/Eur_Respir__Rev-2024-Ehrlich-240168.pdf" target="_blank" rel="noopener">ERR</a></li>
<li id="ref-2">Silicosis diagnosis review (PMC9061058) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9061058" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Early detection of silicosis review (PMC8345652) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8345652" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">NIOH. Radiologic features of silicosis and silicotuberculosis (via search summary). <a href="https://nioh.ac.za/?p=8041" target="_blank" rel="noopener">NIOH</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, ILO, silicoTB, surveillance", "<span class='warn'>Search summary</span>", "ERR/PMC"],["Types, complications, TPT", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "silicocheck"]], "qc")}
` }
]
});
