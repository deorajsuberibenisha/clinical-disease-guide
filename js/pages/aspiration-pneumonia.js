/* Aspiration pneumonia and aspiration pneumonitis — NEW (batch N-160, 22 Dec 2026). Related: pneumonia-adult, hospital-acquired-pneumonia, lung-abscess-adult, stroke-adult, achalasia-dysphagia, dementia-adult, parkinsons-adult, enteral-tube-feeding, alcohol-intoxication, chest-xray-interpretation. Sources (search summaries): ATS/IDSA 2019 CAP guideline (via Healio pharmacology consult, UCSF hospital handbook, UCSF IDMP): routine anaerobic coverage not recommended for suspected aspiration pneumonia; add only for empyema or lung abscess; amoxicillin-clavulanate, ampicillin-sulbactam, moxifloxacin have anaerobic activity. UCSF/AHRQ one-pager: pneumonitis is chemical, does not benefit from antibiotics; fever, leucocytosis, infiltrates do not distinguish; prophylactic antibiotics after aspiration not helpful. 2023 systematic review (PMC10004249): insufficient data on anaerobic coverage. Dysphagia screening, oral care, positioning recalled, marked. Calculator: aspplan. */
registerPage({
id: "aspiration-pneumonia",
title: "Aspiration pneumonia and aspiration pneumonitis",
subtitle: "Aspiration pneumonitis is chemical lung injury after inhaling gastric contents; it often settles in 24–48 hours and does not need antibiotics. Aspiration pneumonia is infection after aspirating oropharyngeal bacteria, usually in people with swallowing problems or reduced consciousness. Treat it like community- or hospital-acquired pneumonia; extra anaerobic cover is only needed for abscess or empyema.",
age: "Adults and older children", specs: ["resp","medicine","emerg"],
keywords: ["aspiration pneumonia","aspiration pneumonitis","Mendelson syndrome","dysphagia pneumonia","stroke pneumonia","anaerobic coverage","right lower lobe pneumonia","silent aspiration"],
related: ["pneumonia-adult","hospital-acquired-pneumonia","lung-abscess-adult","stroke-adult","achalasia-dysphagia","dementia-adult","parkinsons-adult","enteral-tube-feeding","chest-xray-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Pneumonitis: no antibiotics initially, reassess at 48 h;${r(2,3)} pneumonia: standard CAP/HAP antibiotics; anaerobic cover only for abscess/empyema.${r(1,2)}</p>
<div class="glance">
<div><h4>Pneumonitis</h4><p>Witnessed vomit, chemical.</p></div>
<div><h4>Pneumonia</h4><p>Dysphagia, days.</p></div>
<div><h4>CXR</h4><p>Dependent segments.</p></div>
<div><h4>Antibiotics</h4><p>As CAP/HAP.</p></div>
<div><h4>Anaerobes</h4><p>Abscess/empyema.</p></div>
<div><h4>Prevent</h4><p>Swallow screen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Swallow screening after stroke can be done at the bedside by nurses before oral intake ${LB.loc()}. Speech and language therapy is limited — rehabilitation units at JDWNRH can advise on texture-modified diets ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Risk factors: stroke, dementia, Parkinson, reduced consciousness (alcohol, seizures, sedation), vomiting, tube feeding, poor oral hygiene, oesophageal disease.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Pneumonitis: acid injury (Mendelson) within hours. Pneumonia: oropharyngeal flora (streptococci, Gram-negatives in hospital, anaerobes with poor dentition) reach the lung.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence on anaerobic coverage is limited;${r(4)} some clinicians still choose agents with anaerobic activity (amoxicillin-clavulanate).${r(1)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Pneumonitis: witnessed vomiting/aspiration, abrupt hypoxia, wheeze within 2 h.</li><li>Pneumonia: gradual cough, fever, purulent sputum over days in at-risk patient.</li><li>Infiltrate: right lower lobe (upright), posterior upper lobe/superior lower lobe (supine).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>CAP, pulmonary oedema, PE, ARDS, lung abscess.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CXR, oxygen saturation/gas, FBC, CRP, cultures; CT if abscess/empyema suspected.</li><li>Swallow assessment; consider cause (seizure, stroke, overdose).</li></ul>
` },

{ id: "staging", title: "Treatment tool", html: `
<p>Answer the questions: the tool suggests whether antibiotics are needed and which approach.</p>
<div class="calc" data-calc="aspplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pneumonitis: suction, oxygen, supportive care; antibiotics only if not improving at 48 h, or small bowel obstruction/immunosuppression ${LB.exp()}.</li><li>Pneumonia: CAP regimen (community) or HAP regimen (hospital/recent antibiotics) for 5–7 days.</li><li>Abscess/empyema: add anaerobic cover, drain empyema.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("coamoxiclav")} or ${dr("ceftriaxone")} (community); ${dr("piptazo")} (hospital); ${dr("metronidazole")} added only for abscess/empyema.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Stroke: nil by mouth until swallow screen.</li><li>Tube-fed patients: tube feeding does not prevent aspiration of saliva.</li><li>End of life (dementia): discuss goals; comfort feeding.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Vomited during seizure, hypoxic, CXR clear", "Pneumonitis — supportive, watch 48 h"],["Nursing home, dysphagia, 3 days fever", "Aspiration pneumonia — CAP/HAP regimen"],["Foul sputum, cavity", "Lung abscess — anaerobic cover"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Lung abscess, empyema, ARDS, recurrent pneumonia, death.</p>
` },

{ id: "followup", title: "Prevention", html: `
<p>Swallow screening, upright positioning (30–45°), oral care, minimise sedatives, texture-modified diet, treat reflux ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected aspiration", [F.d("Witnessed, &lt; 48 h, chemical?"), F.b([["Yes", F.e("Pneumonitis: supportive, reassess 48 h")], ["No", F.e("Pneumonia: CAP/HAP antibiotics; anaerobes only for abscess/empyema")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antibiotics for every aspiration", "Resistance, C. difficile", "Wait for 48 h in pneumonitis"],["Routine metronidazole", "Unneeded", "Only abscess/empyema"],["No swallow assessment", "Recurrence", "Screen and treat cause"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest lobe in upright aspiration?", "Right lower lobe.")}
${qa("Intern/MO", "Antibiotics for pneumonitis?", "Not initially; reassess at 48 h.")}
${qa("Specialist", "When add anaerobic cover?", "Lung abscess or empyema.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">To treat or not to treat anaerobes in aspiration pneumonia. Healio 2020 (via search summary). <a href="https://www.healio.com/news/infectious-disease/20200318/to-treat-or-not-to-treat-anaerobes-in-aspiration-pneumonia" target="_blank" rel="noopener">Healio</a></li>
<li id="ref-2">UCSF Hospital Handbook. Aspiration pneumonitis and pneumonia (via search summary). <a href="https://hospitalhandbook.ucsf.edu/node/3016" target="_blank" rel="noopener">UCSF</a></li>
<li id="ref-3">AHRQ. Aspiration pneumonitis antibiotic stewardship one-pager (via search summary). <a href="https://ahrq.gov/sites/default/files/wysiwyg/antibiotic-use/best-practices/asp-pneumonitis-one-page.pdf" target="_blank" rel="noopener">AHRQ</a></li>
<li id="ref-4">Anaerobic coverage in aspiration pneumonia: systematic review (PMC10004249) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10004249/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Antibiotic approach", "<span class='warn'>Search summary</span>", "ATS/IDSA via secondary"],["Prevention", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aspplan"]], "qc")}
` }
]
});
