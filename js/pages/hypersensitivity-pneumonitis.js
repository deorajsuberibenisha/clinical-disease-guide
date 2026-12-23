/* Hypersensitivity pneumonitis (extrinsic allergic alveolitis) — NEW (batch N-200, 22 Dec 2026). Related: ild-adult, sarcoidosis, asthma-adult, copd-adult, occupational-health, abpa, pneumonia-adult, eosinophilic-lung-disease, pulmonary-hypertension, pulmonary-rehab. Sources (search summaries): Raghu G, et al. Diagnosis of hypersensitivity pneumonitis in adults: an official ATS/JRS/ALAT clinical practice guideline (Am J Respir Crit Care Med 2020; PubMed 32706311; PMC7397797; EurekAlert; Heidelberg, Lille, SUNY, Charles University records): non-fibrotic vs fibrotic phenotypes with separate recommendations; thorough history and validated questionnaire (to be developed); serum IgG testing against potential antigens suggested; BAL lymphocyte analysis recommended in non-fibrotic HP; surgical lung biopsy in non-fibrotic only when other testing non-diagnostic; transbronchial cryobiopsy suggested in fibrotic HP; diagnostic confidence from exposure, HRCT, BAL, histopathology; real-life performance study (PMC10377863). CHEST 2021 guideline, common antigens, HRCT features, BAL &gt; 20–30% lymphocytes, steroids for non-fibrotic, MMF/azathioprine, nintedanib for progressive fibrosis (INBUILD), prognosis recalled, marked. Calculator: hpcheck. */
registerPage({
id: "hypersensitivity-pneumonitis",
title: "Hypersensitivity pneumonitis (extrinsic allergic alveolitis)",
subtitle: "Hypersensitivity pneumonitis is an immune-mediated interstitial lung disease caused by inhaled antigens: birds (pigeon or budgerigar feathers and droppings, feather duvets), mouldy hay (\"farmer's lung\"), mould in homes, humidifiers and hot tubs, and chemicals (isocyanates). ATS/JRS/ALAT 2020 classifies it as non-fibrotic or fibrotic, which matters for prognosis. Diagnostic confidence combines exposure history (structured questionnaire, serum IgG to suspected antigens), HRCT pattern (centrilobular nodules, ground glass, mosaic attenuation with air trapping, \"three-density\" sign), BAL lymphocytosis (recommended in non-fibrotic HP), and histology when needed. Cryobiopsy is suggested in fibrotic HP. Antigen identification and strict avoidance are the cornerstone. Non-fibrotic HP often responds to corticosteroids. Fibrotic HP may need mycophenolate or azathioprine, and antifibrotics (nintedanib) if progressive. Refer to an ILD multidisciplinary team.",
age: "Adults (children rarely)", specs: ["resp","medicine","ph"],
keywords: ["hypersensitivity pneumonitis","extrinsic allergic alveolitis","bird fancier's lung","farmer's lung","pigeon breeder lung","fibrotic hypersensitivity pneumonitis","antigen avoidance","BAL lymphocytosis","mosaic attenuation","three-density sign","feather duvet lung","occupational lung disease"],
related: ["ild-adult","sarcoidosis","asthma-adult","copd-adult","occupational-health","abpa","pneumonia-adult","eosinophilic-lung-disease","pulmonary-hypertension","pulmonary-rehab"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Classify as non-fibrotic or fibrotic;${r(1)} diagnosis integrates exposure, HRCT, BAL and histology; BAL lymphocytes recommended in non-fibrotic HP;${r(1,2)} cryobiopsy suggested in fibrotic HP.${r(1)}</p>
<div class="glance">
<div><h4>Antigen</h4><p>Birds, mould.</p></div>
<div><h4>CT</h4><p>Mosaic, nodules.</p></div>
<div><h4>BAL</h4><p>Lymphocytes.</p></div>
<div><h4>Key</h4><p>Avoidance.</p></div>
<div><h4>Drug</h4><p>Steroids.</p></div>
<div><h4>Fibrotic</h4><p>Worse.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ask about pigeons, poultry, feather bedding, mouldy hay or stored grain, and damp homes heated by bukhari in winter ${LB.loc()}. HRCT is available at JDWNRH; BAL and specialist ILD review may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Accounts for ~2–15% of ILD cases; antigen not found in up to 50% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Type III and IV hypersensitivity to inhaled organic antigens; lymphocytic alveolitis, poorly formed granulomas, bronchiolitis; chronic exposure leads to fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Serum IgG and lymphocyte proliferation tests; treatment of fibrotic HP.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Acute: fever, chills, cough, breathlessness 4–8 h after exposure. Chronic: progressive dyspnoea, cough, weight loss, crackles, clubbing (fibrotic).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>IPF, NSIP, sarcoidosis, infection, drug-induced ILD, eosinophilic pneumonia, asthma.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Exposure history; serum IgG to relevant antigens.</li><li>HRCT; spirometry/DLCO; 6MWT.</li><li>BAL lymphocyte count; cryobiopsy/surgical biopsy if needed.${r(1)}</li></ul>
` },

{ id: "staging", title: "HP check", html: `
<p>Tick findings: the tool estimates diagnostic confidence.</p>
<div class="calc" data-calc="hpcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Identify and avoid antigen (remove birds, change bedding, remediate mould, respiratory protection).</li><li>Non-fibrotic symptomatic: prednisolone (e.g. 0.5 mg/kg) tapered over months.</li><li>Fibrotic: steroid-sparing (mycophenolate, azathioprine); nintedanib if progressive.</li><li>Oxygen, rehab, vaccination; transplant referral if advanced.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("azathioprine")}; mycophenolate, nintedanib (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Occupational: notify, workplace modification.</li><li>Children: rare; bird exposure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Refuses to give up pigeons", "Explain fibrosis risk; strict separation/masks inadequate"],["No antigen found, fibrotic pattern", "MDT; treat as fibrotic ILD"],["Progressive despite avoidance", "Antifibrotic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pulmonary fibrosis, respiratory failure, pulmonary hypertension.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Lung function every 3–6 months; HRCT as needed.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("ILD with exposure", [F.s("HRCT, IgG, BAL"), F.a, F.d("HP?"), F.b([["Non-fibrotic", F.e("Avoid + steroids")], ["Fibrotic", F.e("Avoid + MMF/antifibrotic; MDT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about feather duvets", "Missed antigen", "Detailed history"],["Steroids without avoidance", "Relapse", "Avoid antigen"],["Calling it IPF", "Wrong prognosis/therapy", "BAL/MDT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Farmer's lung antigen?", "Thermophilic actinomycetes in mouldy hay.")}
${qa("Intern/MO", "Main treatment?", "Antigen avoidance.")}
${qa("Specialist", "BAL finding?", "Lymphocytosis.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Raghu G, et al. ATS/JRS/ALAT HP guideline 2020 (PMC7397797) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7397797" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ATS/JRS/ALAT HP guideline (PubMed 32706311) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32706311/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Real-life performance of HP guidelines (PMC10377863) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10377863/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Phenotypes, BAL, IgG, cryobiopsy, criteria", "<span class='warn'>Search summary</span>", "ATS/JRS/ALAT 2020"],["Treatment doses, antifibrotics", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hpcheck"]], "qc")}
` }
]
});
