/* Asbestos-related disease — NEW (batch N-256, 22 Dec 2026). Related: mesothelioma, pneumoconiosis-silicosis, occupational-health, lung-cancer-adult, ild-adult, pleural-effusion-adult, lung-function-tests, tobacco-dependence, malignant-pleural-effusion, cancer-screening-adult. Sources: no search run for this topic this batch — content recalled from ATS 2004 statement on non-malignant asbestos-related disease, Helsinki criteria (2014 update), BTS statement on asbestos-related disease, IARC Monograph 100C (asbestos carcinogenicity), WHO elimination policy, and INBUILD (nintedanib in progressive fibrosis), marked. Calculator: asbestoscalc. */
registerPage({
id: "asbestos-related-disease",
title: "Asbestos-related disease",
subtitle: "Asbestos exposure is common in construction, shipbuilding, insulation, brake linings and demolition, and second-hand in families washing work clothes. Diseases appear after a long latency (10–40 years or more). Diseases: Pleural plaques: commonest. Discrete calcified parietal plaques (diaphragm, lateral chest wall). Asymptomatic; a marker of exposure, not premalignant. Reassure; Benign asbestos pleural effusion: within 10–20 years; exudative, often bloody. Exclude mesothelioma; Diffuse pleural thickening: restriction, breathlessness. Rounded atelectasis can mimic a tumour; Asbestosis: interstitial fibrosis (UIP-like, lower zones) after heavy exposure. Crackles, clubbing, restriction, low DLCO. Asbestos bodies in BAL or tissue; Lung cancer: risk multiplied by smoking (synergistic: about 50-fold with both); Malignant mesothelioma (pleural, peritoneal): see the mesothelioma page; Also laryngeal and ovarian cancer (IARC); Assessment: detailed occupational history; CXR; HRCT; full lung function; pleural biopsy for effusions or thickening. Management: Smoking cessation (essential); Lung cancer screening eligibility (LDCT per age and smoking criteria); Asbestosis: supportive (oxygen, rehabilitation, vaccination); antifibrotics (nintedanib) may be considered for progressive fibrosis; Advise on compensation and industrial injury schemes where available; Prevention: banning use (Bhutan and many countries; WHO calls for elimination), safe removal by licensed contractors, PPE;",
age: "Adults", specs: ["resp","ph"],
keywords: ["asbestos related disease","pleural plaques","asbestosis","benign asbestos pleural effusion","diffuse pleural thickening","rounded atelectasis","asbestos lung cancer smoking synergy","mesothelioma asbestos","occupational history asbestos","asbestos bodies","nintedanib progressive fibrosis","asbestos ban WHO"],
related: ["mesothelioma","pneumoconiosis-silicosis","occupational-health","lung-cancer-adult","ild-adult","pleural-effusion-adult","lung-function-tests","tobacco-dependence","malignant-pleural-effusion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Past asbestos work plus pleural plaques = exposure marker only (reassure); diffuse thickening and asbestosis cause restriction and breathlessness; effusions need mesothelioma excluded; smoking multiplies lung cancer risk — stop smoking and consider screening; support, compensation advice and prevention.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Plaques</h4><p>Benign marker.</p></div>
<div><h4>Effusion</h4><p>Exclude meso.</p></div>
<div><h4>Asbestosis</h4><p>Lower-zone fibrosis.</p></div>
<div><h4>Smoking</h4><p>Synergy.</p></div>
<div><h4>Latency</h4><p>10–40 y.</p></div>
<div><h4>Prevent</h4><p>Ban, PPE.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older buildings and imported roofing sheets in Bhutan may contain asbestos; workers doing demolition or renovation need PPE — take an occupational history in any pleural or fibrotic disease, including work abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Persistent legacy of past exposure ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fibres persist, provoke inflammation, fibrosis and DNA damage.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Exposure thresholds for attribution (Helsinki).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, crackles, clubbing, chest pain, effusion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>IPF, other pneumoconioses, metastatic pleural disease, TB pleurisy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR, HRCT, PFTs (TLC, DLCO), pleural biopsy.</li></ul>
` },

{ id: "staging", title: "Asbestos tool", html: `
<p>Tick findings: the tool classifies the disease and advises.</p>
<div class="calc" data-calc="asbestoscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; smoking cessation; surveillance.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Smoking cessation (nicotine replacement, varenicline); nintedanib (specialist); oxygen.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Family members: domestic exposure.</li><li>Smokers: highest cancer risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental calcified plaques", "Reassure; smoking cessation"],["New unilateral effusion, ex-lagger", "Pleural biopsy — exclude mesothelioma"],["Lower-zone fibrosis, 20 yr exposure", "Asbestosis — PFTs, supportive"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, cancer, mesothelioma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Symptom-led; PFTs in asbestosis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Asbestos exposure + chest finding", [F.s("CXR/HRCT"), F.a, F.d("Effusion or nodular thickening?"), F.b([["Yes", F.e("Biopsy — exclude malignancy")], ["No", F.e("Plaques/asbestosis — supportive")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Alarming patients about plaques", "Anxiety", "Benign marker"],["Missing occupational history", "Missed diagnosis/compensation", "Ask"],["Not stopping smoking", "Huge cancer risk", "Cessation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest manifestation?", "Pleural plaques.")}
${qa("Intern/MO", "Plaques premalignant?", "No.")}
${qa("Specialist", "Smoking interaction?", "Multiplicative lung cancer risk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ATS. Diagnosis and initial management of non-malignant asbestos disease (2004) (recalled, not searched). <a href="https://www.atsjournals.org/doi/10.1164/rccm.200310-1436ST" target="_blank" rel="noopener">ATS</a></li>
<li id="ref-2">Helsinki criteria update (2014) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/25599211/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">IARC Monograph 100C: asbestos (recalled). <a href="https://monographs.iarc.who.int/" target="_blank" rel="noopener">IARC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Disease spectrum, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "asbestoscalc"]], "qc")}
` }
]
});
