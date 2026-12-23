/* Tuberculous pleural effusion — NEW (batch N-230, 22 Dec 2026). Related: pleural-effusion-adult, pleural-procedures, tb-adult, tb-child, hiv-tb-coinfection, drug-resistant-tb, lung-cancer-adult, tb-pericarditis, latent-tb-infection, dili-adult. Sources (search summaries): Reviews on tuberculous pleural effusion (PMC7225424, PMC4958858, PMC12039331, PMC3140883, PMC4442328; J Pak Med Assoc 2022 DOAJ Karachi study): ADA &gt; 40 U/L in a lymphocytic effusion is the easiest way to establish diagnosis in high-prevalence areas and most widely accepted cut-off; Karachi study best sensitivity at 30 U/L; false positives in non-TB lymphocytic effusions; closed pleural biopsy yield 51–79%, thoracoscopy up to 100%; biopsy culture positivity higher with ADA &gt; 40. Pathogenesis, microbiology yields, induced sputum, steroids, drainage recalled, marked. Calculator: tbpecalc. */
registerPage({
id: "tb-pleural-effusion",
title: "Tuberculous pleural effusion",
subtitle: "TB pleurisy is a leading cause of exudative pleural effusion in high-burden countries and is commonly seen in young adults. It is a delayed hypersensitivity reaction to mycobacterial antigens in the pleural space, so organisms are few. Presentation: fever, pleuritic chest pain, dry cough and breathlessness over days to weeks; usually a unilateral, moderate effusion. Pleural fluid: exudate (Light's criteria), lymphocyte-predominant (over 50%), straw-coloured; protein high; glucose normal or low. Mesothelial cells are scarce. ADA above 40 U/L supports TB in a lymphocytic exudate in high-prevalence settings (sensitivity and specificity about 90%). False positives occur with empyema, lymphoma and rheumatoid effusion; some studies suggest a lower cut-off (30 U/L). Interferon-gamma in fluid is also useful. Microbiology yield is low: AFB smear under 10%, culture 20–40%, Xpert low sensitivity. Induced sputum is positive in up to half even with a normal parenchyma on X-ray. Closed pleural biopsy shows granulomas in 51–79%, and thoracoscopic biopsy approaches 100%. Biopsy also provides culture and susceptibility. Treatment: the standard 6-month regimen (2HRZE/4HR). Therapeutic aspiration for symptomatic large effusions. Routine steroids are not recommended (no convincing long-term benefit). Tube drainage for loculated or empyema (TB empyema needs specialist care). Residual pleural thickening occurs in some. Exclude malignancy in older patients and smokers. Test for HIV.",
age: "Adolescents and adults", specs: ["resp","id"],
keywords: ["tuberculous pleural effusion","TB pleurisy","pleural ADA","adenosine deaminase 40","lymphocytic exudate","Light's criteria","pleural biopsy TB","thoracoscopy","TB empyema","pleural fluid interferon gamma","extrapulmonary TB pleura","induced sputum"],
related: ["pleural-effusion-adult","pleural-procedures","tb-adult","tb-child","hiv-tb-coinfection","drug-resistant-tb","lung-cancer-adult","tb-pericarditis","latent-tb-infection","dili-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Lymphocytic exudate with ADA &gt; 40 U/L in a young adult in a high-TB setting is TB until proven otherwise; microbiology yield is low, biopsy high; treat 6 months, drain if large; no routine steroids.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Fluid</h4><p>Lymphocytic exudate.</p></div>
<div><h4>ADA</h4><p>&gt; 40 U/L.</p></div>
<div><h4>Smear</h4><p>&lt; 10%.</p></div>
<div><h4>Biopsy</h4><p>51–79% closed.</p></div>
<div><h4>Treat</h4><p>6 months.</p></div>
<div><h4>Steroids</h4><p>Not routine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Pleural ADA testing is available at JDWNRH and some regional hospitals; in young adults with lymphocytic exudates and high ADA, start anti-TB treatment through the NTCP and send fluid for Xpert and culture ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A common, treatable cause of effusion ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Rupture of subpleural focus → hypersensitivity reaction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ADA cut-off 30–40 U/L.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fever, pleuritic pain, dullness, reduced breath sounds.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Parapneumonic, malignancy, lymphoma, rheumatoid, PE, heart failure.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Diagnostic tap: protein, LDH, cells, glucose, ADA, AFB, Xpert, culture, cytology.</li><li>Ultrasound, CXR, induced sputum, HIV.</li></ul>
` },

{ id: "staging", title: "Pleural fluid tool", html: `
<p>Enter fluid values: the tool applies Light's criteria and ADA interpretation.</p>
<div class="calc" data-calc="tbpecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Standard regimen.${r(1)}</li><li>Therapeutic aspiration.</li><li>Biopsy if uncertain.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("isoniazid")}; ${dr("rifampicin")}; ${dr("pyrazinamide")}; ${dr("ethambutol")}; ${dr("pyridoxine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older smokers: exclude malignancy (cytology, CT, biopsy).</li><li>HIV: higher microbiological yield.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lymphocytic exudate, ADA 25", "Biopsy/cytology, consider malignancy"],["Neutrophilic, ADA high, loculated", "Empyema — drain, cultures"],["Effusion enlarging on treatment", "Paradoxical — aspirate, continue"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pleural thickening, trapped lung, empyema, bronchopleural fistula.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CXR at end of treatment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unilateral effusion", [F.s("Diagnostic tap"), F.a, F.d("Lymphocytic exudate, ADA &gt; 40?"), F.b([["Yes", F.e("Treat TB")], ["No", F.e("Further work-up/biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for positive smear", "Delay", "ADA/biopsy"],["Assuming TB in elderly smoker", "Missed cancer", "Cytology, CT"],["Routine steroids", "No benefit", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical fluid?", "Lymphocytic exudate.")}
${qa("Intern/MO", "ADA cut-off?", "&gt; 40 U/L.")}
${qa("Specialist", "Closed biopsy yield?", "51–79%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Review: tuberculous pleural effusion (PMC7225424) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7225424" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Review: pleural TB diagnosis (PMC4958858) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4958858" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">J Pak Med Assoc 2022: ADA cut-off study (via search summary). <a href="https://doaj.org/article/38b6326a2f04425c84d1f8876512f1ee" target="_blank" rel="noopener">DOAJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ADA cut-offs, biopsy yields", "<span class='warn'>Search summary</span>", "Reviews"],["Pathogenesis, microbiology, steroids", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tbpecalc"]], "qc")}
` }
]
});
