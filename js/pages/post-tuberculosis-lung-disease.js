/* Post-tuberculosis lung disease (PTLD) — NEW (batch N-286, 22 Dec 2026). Related: tb-adult, bronchiectasis-adult, chronic-pulmonary-aspergillosis, copd-adult, haemoptysis-adult, pulmonary-rehab, cor-pulmonale, spirometry-interpretation, pulmonary-hypertension, drug-resistant-tb. Sources (search summaries): Migliori GB, et al. Clinical standards for the assessment, management and rehabilitation of post-TB lung disease (IJTLD 2021;25(10):797–813; PubMed 34615577) — definition from 1st International Post-TB Symposium (Stellenbosch 2019), every patient completing treatment evaluated, essential tests: history/exam, CXR, PFT, 6MWT, pulmonary rehabilitation; Post-TB health and wellbeing clinical statement (IJTLD 2023; PMC10094053) — severity table not detected/mild/moderate/severe. Prevalence, management specifics and Xpert caveat recalled, marked. Calculator: ptldcalc. */
registerPage({
id: "post-tuberculosis-lung-disease",
title: "Post-tuberculosis lung disease (PTLD)",
subtitle: "Evidence of chronic respiratory abnormality, with or without symptoms, attributable at least in part to previous TB (First International Post-TB Symposium, 2019). It is common: up to half of TB survivors have persistent lung function impairment. Patterns: Airway disease: bronchiectasis, TB-associated obstructive lung disease, tracheobronchial stenosis; Parenchymal disease: fibrosis, cavities, destroyed lung; Pleural fibrosis; Vascular: pulmonary hypertension; Complications: chronic pulmonary aspergillosis (aspergilloma) and haemoptysis; Assessment at the end of TB treatment (clinical standards, Migliori 2021, via search summary): history and examination, chest X-ray, spirometry or pulmonary function tests, and the 6-minute walk test. Look for recurrence of TB (sputum Xpert or culture; note that Xpert can stay positive from dead bacilli, so culture is needed); chronic pulmonary aspergillosis (Aspergillus IgG, CT); smoking; and other comorbidities. Severity (2023 post-TB clinical statement): graded from not detected through mild, moderate and severe, by lung function and imaging. Management (recalled): Smoking cessation; vaccination (influenza, pneumococcal, COVID-19); Pulmonary rehabilitation (improves exercise capacity and quality of life); Inhaled bronchodilators for obstruction (treat like COPD; inhaled corticosteroids only for an asthma-like or eosinophilic pattern, given the TB/NTM risk); Bronchiectasis care: airway clearance, exacerbation antibiotics, macrolides for frequent exacerbations; Haemoptysis: tranexamic acid; bronchial artery embolisation for major bleeding; surgery for localised destroyed lung or aspergilloma; Long-term oxygen for chronic hypoxaemia; manage pulmonary hypertension; Do not repeat TB treatment without microbiological evidence (\"treating the X-ray\"); Psychosocial and economic support, because post-TB disability affects work;",
age: "Adults (TB survivors)", specs: ["resp","id","rehab"],
keywords: ["post-tuberculosis lung disease","PTLD","post-TB bronchiectasis","TB-associated obstructive lung disease","destroyed lung tuberculosis","chronic pulmonary aspergillosis post TB","haemoptysis previous TB","end of TB treatment assessment spirometry 6MWT","pulmonary rehabilitation TB survivors","Xpert false positive previous TB","clinical standards post-TB 2021","post-TB health wellbeing"],
related: ["tb-adult","bronchiectasis-adult","chronic-pulmonary-aspergillosis","copd-adult","haemoptysis-adult","pulmonary-rehab","cor-pulmonale","spirometry-interpretation","pulmonary-hypertension","drug-resistant-tb"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">TB cure is not the end — many survivors have bronchiectasis, obstruction, fibrosis or destroyed lung; assess every patient at treatment end (symptoms, CXR, spirometry, 6MWT), exclude TB recurrence by culture (Xpert may stay positive) and chronic aspergillosis, then manage like chronic lung disease: stop smoking, vaccinate, rehabilitate, bronchodilate, clear airways, and embolise major haemoptysis — never re-treat TB on X-ray alone.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Assess</h4><p>At TB completion.</p></div>
<div><h4>Tests</h4><p>CXR, PFT, 6MWT.</p></div>
<div><h4>Recurrence</h4><p>Culture.</p></div>
<div><h4>Aspergillus</h4><p>IgG, CT.</p></div>
<div><h4>Treat</h4><p>Rehab, inhalers.</p></div>
<div><h4>Don't</h4><p>Treat the X-ray.</p></div>
</div>
${box("bt", "Bhutan note", `<p>With a substantial TB burden in Bhutan, many patients with "COPD" or haemoptysis are TB survivors — at the end of treatment record spirometry and a 6-minute walk where possible, refer for physiotherapy and pulmonary rehabilitation, and send sputum culture (not Xpert alone) before re-treating ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Large hidden burden after TB ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cavitation, fibrosis, airway destruction, MMP-mediated matrix damage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Number of standards; ICS role.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Cough, sputum, breathlessness, haemoptysis, recurrent infections.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TB relapse, NTM, aspergillosis, lung cancer, COPD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR/CT, spirometry, 6MWT, sputum culture, Aspergillus IgG, SpO₂.</li></ul>
` },

{ id: "staging", title: "PTLD assessment tool", html: `
<p>Enter spirometry and 6MWT: the tool grades impairment and actions.</p>
<div class="calc" data-calc="ptldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rehabilitation, inhalers, airway clearance, haemoptysis care.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("tiotropium")}; ${dr("azithromycin")} (frequent exacerbations); ${dr("tranexamic_acid")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>MDR-TB survivors: more severe damage.</li><li>HIV: higher NTM risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Xpert positive 2 years after cure", "Culture before re-treatment"],["Recurrent haemoptysis, cavity with fungal ball", "Aspergilloma — CT, IgG, embolisation/surgery"],["FEV1 45%, breathless", "Bronchodilators, rehab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, cor pulmonale, massive haemoptysis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual spirometry; vaccinations.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Completed TB treatment", [F.s("Symptoms, CXR, spirometry, 6MWT"), F.a, F.d("Impairment?"), F.b([["Yes", F.e("Exclude recurrence/CPA → rehab, inhalers")], ["No", F.e("Smoking cessation, vaccines, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Re-treating on X-ray", "Toxicity, no benefit", "Culture"],["Labelling all as COPD", "Missed aspergillosis/bronchiectasis", "CT, IgG"],["No rehab", "Disability", "Refer"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Define PTLD?", "Chronic lung abnormality attributable to past TB.")}
${qa("Intern/MO", "Essential tests at TB completion?", "CXR, PFT, 6MWT.")}
${qa("Specialist", "Why culture not Xpert?", "Xpert detects dead bacilli.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Migliori GB, et al. Clinical standards for PTLD (IJTLD 2021) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34615577/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Post-TB health and wellbeing statement (IJTLD 2023) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10094053" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Post-TB lung disease review (PMC8327676) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8327676/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, assessment, rehab", "<span class='warn'>Search summary</span>", "Clinical standards 2021"],["Treatment specifics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ptldcalc"]], "qc")}
` }
]
});
