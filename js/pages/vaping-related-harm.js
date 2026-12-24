/* E-cigarette and vaping-related harm (EVALI, nicotine poisoning) — NEW (batch N-359, 22 Dec 2026). Related: tobacco-dependence, cannabis-use, ards-adult, pneumonia-adult, organising-pneumonia, eosinophilic-lung-disease, poisoning-child, adolescent-health, smoke-inhalation, chronic-cough-adult. Sources (search summaries): CDC For healthcare providers: Outbreak of lung injury associated with e-cigarette use (archive — vitamin E acetate most recognised agent; corticosteroids might help; outpatient steroids caution; strongly advise stopping); NCBI StatPearls EVALI (NBK560656); paediatric EVALI series (PMC7748588 — steroids improved 11/12; abstinence); reviews PMC7599004, PMC7961805, PMC8906560 (empirical antibiotics/antivirals, steroids, supportive care, cessation; diagnosis of exclusion; ARDS-like); Kentucky DPH clinician alert. Nicotine ingestion, battery injury, teen dependence, Cochrane cessation evidence recalled, marked. Calculator: vapecalc. */
registerPage({
id: "vaping-related-harm",
title: "E-cigarette and vaping-related harm (EVALI, nicotine poisoning)",
subtitle: "EVALI is acute lung injury after vaping (often THC products; vitamin E acetate is the most recognised agent). It is a diagnosis of exclusion, with cough, dyspnoea, GI symptoms, fever and bilateral opacities that can mimic ARDS (via search summary). Treatment (via search summary): Empirical antibiotics or antivirals until infection is excluded; Corticosteroids (observational benefit); Supportive care; Stop vaping; Recalled: Nicotine e-liquid ingestion in toddlers: vomiting, then tachycardia, then seizures or bradycardia; observe and give supportive care; Battery burns and explosions; Teen nicotine dependence; E-cigarettes may help adult smokers quit (Cochrane: more effective than NRT, moderate certainty) but are not harmless;",
age: "Adolescents and adults (ingestion in children)", specs: ["resp","emerg","paeds","ph"],
keywords: ["EVALI","vaping lung injury","e-cigarette","vitamin E acetate","THC vaping","nicotine e-liquid poisoning","adolescent vaping","vape cessation","e-cigarette smoking cessation","vaping pneumonitis","nicotine dependence teen","battery explosion"],
related: ["tobacco-dependence","cannabis-use","ards-adult","pneumonia-adult","organising-pneumonia","eosinophilic-lung-disease","poisoning-child","adolescent-health","smoke-inhalation","chronic-cough-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask every young person with cough, breathlessness, chest pain, vomiting or fever whether they vape (including THC cartridges): bilateral lung opacities with no infection suggest EVALI — admit if hypoxic, cover for pneumonia and influenza while testing, consider corticosteroids, and insist on stopping; a toddler who swallows e-liquid can develop vomiting, then fast heart rate and seizures, so needs observation; adults who switch completely from cigarettes to vaping reduce harm and may quit, but non-smokers and teenagers should not start.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Vaping, THC.</p></div>
<div><h4>EVALI</h4><p>Exclusion diagnosis.</p></div>
<div><h4>Treat</h4><p>Steroids + cover.</p></div>
<div><h4>Must</h4><p>Stop vaping.</p></div>
<div><h4>Toddler</h4><p>E-liquid toxic.</p></div>
<div><h4>Adults</h4><p>Quit aid, not harmless.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, sale of tobacco and e-cigarettes is restricted, but smuggled vapes are increasingly used by students — ask about vaping in school health checks and respiratory presentations ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>EVALI peaked in 2019 in the USA (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Lipid-laden macrophages, chemical pneumonitis, organising pneumonia patterns.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>E-cigarettes for cessation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Respiratory, GI and constitutional symptoms over days–weeks.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pneumonia, COVID-19/influenza, eosinophilic pneumonia, hypersensitivity pneumonitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chest X-ray/CT, oxygen saturation, infection tests, urine toxicology.</li></ul>
` },

{ id: "staging", title: "Vaping tool", html: `
<p>Enter findings: the tool suggests disposition.</p>
<div class="calc" data-calc="vapecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, steroids, cessation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")} for EVALI (observational); empirical ${dr("ceftriaxone")} + ${dr("azithromycin")} pending tests.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: confidential HEADSS, nicotine dependence support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SpO2 < 95% + bilateral opacities", "Admit, steroids, cover infection"],["Toddler drank e-liquid, vomiting", "Observe ≥ 6 h, supportive"],["Adult smoker asks about vaping", "Complete switch better than smoking; aim to stop"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, death, nicotine addiction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>1–2 weeks after discharge; spirometry; cessation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vaping + respiratory symptoms", [F.s("Imaging, SpO2, infection tests"), F.a, F.d("Hypoxic or distressed?"), F.b([["Yes", F.e("Admit, steroids, cover infection")], ["No", F.e("Close outpatient review, stop vaping")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about vaping", "Missed diagnosis", "Ask all youth"],["Outpatient steroids unsupervised", "Unclear benefit", "Caution"],["Telling teens vaping is safe", "Addiction", "Clear advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Agent most linked?", "Vitamin E acetate.")}
${qa("Intern/MO", "EVALI treatment?", "Steroids, supportive, stop vaping.")}
${qa("Specialist", "Diagnosis type?", "Exclusion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CDC EVALI guidance (via search summary). <a href="https://archive.cdc.gov/www_cdc_gov/tobacco/basic_information/e-cigarettes/severe-lung-disease/healthcare-providers/index.html" target="_blank" rel="noopener">CDC</a></li>
<li id="ref-2">StatPearls EVALI (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK560656/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Paediatric EVALI series (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7748588/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["EVALI diagnosis, treatment", "<span class='warn'>Search summary</span>", "CDC"],["Nicotine, cessation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vapecalc"]], "qc")}
` }
]
});
