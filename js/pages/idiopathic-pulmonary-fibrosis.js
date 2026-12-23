/* Idiopathic pulmonary fibrosis (IPF) and progressive pulmonary fibrosis — NEW (batch N-207, 22 Dec 2026). Related: ild-adult, hypersensitivity-pneumonitis, sarcoidosis, pneumoconiosis-silicosis, oxygen-therapy, pulmonary-rehab, pulmonary-hypertension, clubbing-signs, gerd-adult, palliative-breathlessness. Sources (search summaries): Raghu G, et al. Idiopathic pulmonary fibrosis (an update) and progressive pulmonary fibrosis in adults: official ATS/ERS/JRS/ALAT clinical practice guideline (Am J Respir Crit Care Med 2022;205:e18–e47; PubMed 35486072; PMC9851481 and table 2; Erasmus, Cornell, Lille, UCSC repositories; Japan MHLW report): updated radiological/histopathological criteria by consensus; IPF = chronic fibrosing interstitial pneumonia of unknown cause with UIP features; PPF = ≥ 2 of 3 (worsening symptoms, radiological progression, physiological progression) in past year without alternative explanation in non-IPF ILD; conditional recommendation nintedanib for PPF, research on pirfenidone; transbronchial cryobiopsy acceptable alternative in experienced centres; no recommendation on genomic classifier; recommends against antacids and antireflux surgery for IPF. Epidemiology, survival 3–5 years, antifibrotics in IPF (2015 guideline), FVC ≥ 10% decline, acute exacerbation, oxygen, rehab, transplant recalled, marked. Calculator: ipfcalc. */
registerPage({
id: "idiopathic-pulmonary-fibrosis",
title: "Idiopathic pulmonary fibrosis (IPF) and progressive pulmonary fibrosis",
subtitle: "Idiopathic pulmonary fibrosis is a chronic, progressive fibrosing interstitial pneumonia of unknown cause, with a usual interstitial pneumonia (UIP) pattern on HRCT or histology. It mainly affects people over 60, especially men, smokers and those with occupational dust exposure or gastro-oesophageal reflux. It presents with progressive exertional breathlessness, dry cough, fine \"velcro\" basal crackles and clubbing. Diagnose by multidisciplinary discussion after excluding known causes: connective tissue disease, hypersensitivity pneumonitis, drugs (amiodarone, methotrexate, nitrofurantoin) and asbestos/silica. HRCT shows a basal, subpleural reticular pattern with honeycombing. Use transbronchial cryobiopsy (an acceptable alternative to surgical biopsy in experienced centres) only if HRCT and clinical features are inconclusive. Untreated median survival is 3–5 years. ATS/ERS/JRS/ALAT 2022 treatment: antifibrotics (nintedanib or pirfenidone) slow FVC decline. Do not use antacids or antireflux surgery to treat IPF itself. Add pulmonary rehabilitation, oxygen for hypoxaemia, smoking cessation, vaccination, management of acute exacerbations and comorbidities, transplant referral, and early palliative care. Progressive pulmonary fibrosis (PPF) in other ILDs means 2 of 3 within a year: worsening symptoms, radiological progression and physiological decline. Nintedanib is suggested for PPF.",
age: "Adults over 50", specs: ["resp","medicine"],
keywords: ["idiopathic pulmonary fibrosis","IPF","usual interstitial pneumonia","UIP pattern","honeycombing","velcro crackles","nintedanib","pirfenidone","antifibrotic","progressive pulmonary fibrosis","interstitial lung disease","FVC decline"],
related: ["ild-adult","hypersensitivity-pneumonitis","sarcoidosis","pneumoconiosis-silicosis","oxygen-therapy","pulmonary-rehab","pulmonary-hypertension","clubbing-signs","gerd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">IPF = fibrosing interstitial pneumonia with UIP features; PPF = 2 of 3 (symptoms, imaging, physiology) in a year;${r(1,2)} nintedanib suggested for PPF; cryobiopsy acceptable in experienced centres; no antacids/antireflux surgery for IPF.${r(1)}</p>
<div class="glance">
<div><h4>Who</h4><p>&gt; 60, men.</p></div>
<div><h4>Signs</h4><p>Velcro crackles.</p></div>
<div><h4>HRCT</h4><p>UIP.</p></div>
<div><h4>Decide</h4><p>MDT.</p></div>
<div><h4>Treat</h4><p>Antifibrotic.</p></div>
<div><h4>Support</h4><p>Rehab, O₂.</p></div>
</div>
${box("bt", "Bhutan note", `<p>HRCT is available at JDWNRH; antifibrotics are not on the national formulary and are very costly — focus on accurate diagnosis (exclude hypersensitivity pneumonitis from bukhari smoke/birds, TB, silicosis), oxygen, rehabilitation and palliative care ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Antifibrotics halve FVC decline but do not reverse fibrosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Repetitive alveolar epithelial injury and aberrant repair → fibroblast proliferation, collagen deposition; genetic (MUC5B, telomere) susceptibility.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pirfenidone in PPF; genomic classifiers.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional dyspnoea, dry cough, basal fine crackles, clubbing, later cyanosis and cor pulmonale.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>CTD-ILD, hypersensitivity pneumonitis, asbestosis, drug-induced ILD, sarcoidosis, heart failure, NSIP.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HRCT; spirometry (restrictive), DLCO, 6-minute walk.</li><li>ANA, RF, anti-CCP, myositis panel; exposure history.</li><li>MDT; cryobiopsy/surgical biopsy if uncertain.${r(1)}</li></ul>
` },

{ id: "staging", title: "IPF tool", html: `
<p>Enter lung function: the tool checks progression and actions.</p>
<div class="calc" data-calc="ipfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antifibrotic (nintedanib or pirfenidone) for IPF; nintedanib for PPF.${r(1)}</li><li>No antacid/antireflux surgery to treat IPF.${r(1)}</li><li>Pulmonary rehabilitation; oxygen if hypoxaemic; vaccination; stop smoking.</li><li>Acute exacerbation: exclude infection/PE/HF; high-dose steroids often used (weak evidence).</li><li>Transplant referral (younger); palliative care for breathlessness and cough.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")} (exacerbations only); ${dr("morphine")} (breathlessness); nintedanib, pirfenidone (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Familial pulmonary fibrosis: genetic counselling.</li><li>Avoid long-term steroids/azathioprine in IPF (harm).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Rapid worsening over 2 weeks", "Acute exacerbation — exclude infection/PE"],["Bird keeper with fibrosis", "Consider chronic HP"],["Unaffordable antifibrotic", "Rehab, oxygen, palliative support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, pulmonary hypertension, lung cancer, acute exacerbation, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>FVC/DLCO every 3–6 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Velcro crackles + breathlessness", [F.s("HRCT, lung function, serology, exposures"), F.a, F.d("UIP without cause?"), F.b([["Yes", F.e("IPF — antifibrotic, rehab")], ["No", F.e("Other ILD; PPF criteria")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Long-term steroids", "Increased mortality", "Avoid"],["Missing HP exposure", "Wrong diagnosis", "Exposure history"],["Late palliative care", "Suffering", "Early referral"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic sign?", "Fine basal velcro crackles.")}
${qa("Intern/MO", "HRCT pattern?", "UIP with honeycombing.")}
${qa("Specialist", "PPF definition?", "2 of 3 (symptoms, imaging, physiology) within a year.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Raghu G, et al. IPF update and PPF guideline 2022 (PubMed 35486072) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35486072/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ATS/ERS/JRS/ALAT 2022 guideline full text (PMC9851481) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/9851481" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PPF definition, nintedanib, cryobiopsy, no antacids", "<span class='warn'>Search summary</span>", "ATS/ERS 2022"],["Epidemiology, antifibrotics in IPF, steroids harm", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ipfcalc"]], "qc")}
` }
]
});
