/* Synthetic cannabinoid (spice, K2) toxicity — NEW (batch N-366, 22 Dec 2026). Related: cannabis-use, stimulant-toxicity, acute-behavioural-disturbance, psychosis-adult, rhabdomyolysis, aki-adult, epilepsy-adult, substance-use-adult, ghb-toxicity, hallucinogen-dissociative-toxicity. Sources (search summaries): Tait et al. 2016 systematic review of adverse events from synthetic cannabinoids (PubMed 26567470 — tachycardia, agitation, nausea commonest; stroke, seizures, MI, rhabdomyolysis, AKI, psychosis, hyperemesis less common; symptomatic care with IV fluids, benzodiazepines, antiemetics); Austin Health SCRAs guideline April 2024 (diazepam 5 mg IV every 5 min for agitation/seizures; droperidol 10 mg IM / 2.5–10 mg IV for resistant agitation; renal function; AKI may need dialysis; critical care if ongoing seizures/airway/inotropes); MSD/Merck Synthetic cannabinoids 2025 (admit if hyperthermia, persistent tachycardia/agitation, raised creatinine; not on routine urine screens); CDC healthcare overview (clinical diagnosis, no antidote, IV benzodiazepines; withdrawal seizures). Settings, potency recalled, marked. Calculator: scracalc. */
registerPage({
id: "synthetic-cannabinoid-toxicity",
title: "Synthetic cannabinoid (spice, K2) toxicity",
subtitle: "Common features: tachycardia, agitation, nausea. Serious but less common: seizures, stroke, MI, rhabdomyolysis, AKI (may need dialysis), psychosis, hyperemesis. Not detected on routine urine drug screens (via search summary). Treatment is supportive: IV benzodiazepines for agitation and seizures (diazepam 5 mg IV repeated); droperidol for refractory agitation; IV fluids, antiemetics, check creatinine and electrolytes; Admit for hyperthermia, persistent tachycardia or rising creatinine; Withdrawal after heavy use can cause seizures. Recalled: prisons and homeless populations; potency far exceeds THC.",
age: "Adolescents and adults", specs: ["emerg","psych","neph"],
keywords: ["synthetic cannabinoids","spice","K2","SCRA","agitation seizures","acute kidney injury drug","psychosis drug","urine drug screen negative","benzodiazepines agitation","droperidol","prison drug","cannabinoid hyperemesis"],
related: ["cannabis-use","stimulant-toxicity","acute-behavioural-disturbance","psychosis-adult","rhabdomyolysis","aki-adult","epilepsy-adult","substance-use-adult","ghb-toxicity","hallucinogen-dissociative-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Synthetic cannabinoids ("spice", "K2") are far stronger than cannabis and cause racing heart, severe agitation, vomiting and sometimes seizures, psychosis, heart attack, stroke, muscle breakdown and kidney failure — routine urine drug screens are negative, so diagnosis is clinical: sedate with IV benzodiazepines (droperidol if resistant), give fluids, check creatinine, CK and ECG, and admit anyone with high temperature, persistent tachycardia, seizures or rising creatinine.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>Tachycardia, agitation.</p></div>
<div><h4>Serious</h4><p>Seizures, AKI.</p></div>
<div><h4>Screen</h4><p>Negative.</p></div>
<div><h4>Sedate</h4><p>IV benzodiazepine.</p></div>
<div><h4>Check</h4><p>Creatinine, CK, ECG.</p></div>
<div><h4>Admit</h4><p>Temp, Cr ↑, seizures.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, synthetic cannabinoid use is not well documented, but N-bomb and other designer drugs cross borders — consider them in unexplained severe agitation with a negative screen ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Hundreds of rapidly changing compounds (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Full CB1 agonists, high potency; some with additional receptor effects.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antipsychotic vs benzodiazepine for agitation.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Agitation, tachycardia, hypertension, vomiting, confusion, seizures, psychosis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Stimulant toxicity, serotonin syndrome, anticholinergic, encephalitis, alcohol withdrawal.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, troponin if chest pain, U&E, CK, glucose, temperature.</li></ul>
` },

{ id: "staging", title: "SCRA tool", html: `
<p>Enter findings: the tool gives disposition.</p>
<div class="calc" data-calc="scracalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; sedation; renal monitoring.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("diazepam")} 5 mg IV repeat; ${dr("midazolam")} IM if no access; ${dr("ondansetron")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Prisons: clusters; staff training.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Seizing, temp 39.5", "Benzodiazepines, cooling, ICU"],["Creatinine doubled", "Fluids, nephrology"],["Agitation despite benzodiazepines", "Droperidol; senior help"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, rhabdomyolysis, MI, stroke, psychosis, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Renal function recheck; substance services.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected SCRA toxicity", [F.s("ABC, glucose, temp, ECG"), F.a, F.d("Seizure, hyperthermia, Cr ↑?"), F.b([["Yes", F.e("Admit/ICU, benzodiazepines, fluids")], ["No", F.e("Observe 4–6 h, sedate if needed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Trusting negative screen", "Missed diagnosis", "Clinical diagnosis"],["No creatinine check", "Missed AKI", "U&E"],["Restraint without sedation", "Hyperthermia, death", "Sedate early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Urine screen?", "Usually negative.")}
${qa("Intern/MO", "First-line for agitation?", "IV benzodiazepine.")}
${qa("Specialist", "Renal complication?", "AKI (may need dialysis).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Synthetic cannabinoid adverse events systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26567470/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Austin Health SCRAs guideline 2024 (via search summary). <a href="https://austin.org.au/Assets/Files/SCRAs%20Guideline_April%202024.pdf" target="_blank" rel="noopener">Austin</a></li>
<li id="ref-3">MSD Manual synthetic cannabinoids (via search summary). <a href="https://www.msdmanuals.com/professional/special-subjects/illicit-drugs-and-intoxicants/cannabinoids-synthetic" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Features, treatment, disposition", "<span class='warn'>Search summary</span>", "Review/Austin/MSD"],["Settings, potency", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "scracalc"]], "qc")}
` }
]
});
