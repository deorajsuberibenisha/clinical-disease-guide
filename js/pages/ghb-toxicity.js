/* GHB/GBL intoxication and withdrawal — NEW (batch N-366, 22 Dec 2026). Related: substance-use-adult, benzodiazepine-overdose, alcohol-intoxication, stimulant-toxicity, opioid-overdose, acute-behavioural-disturbance, assault-medicolegal, hallucinogen-dissociative-toxicity, baclofen-toxicity-withdrawal, synthetic-cannabinoid-toxicity. Sources (search summaries): Austin Health Clinical Toxicology GHB guideline Feb 2023 and GHB withdrawal July 2023 (supportive; airway obstruction death in coma > 4 h; aggressive early titrated GABA agonist loading — diazepam + baclofen); UCSF Hospital Handbook GHB overdose and withdrawal (abrupt coma, rapid recovery; flumazenil no role); Curr Addict Rep 2023 s40429-023-00531-1 (withdrawal management — benzodiazepines, baclofen, barbiturates, propofol, dexmedetomidine; antipsychotics not recommended; limited evidence); PMC8843350, PMC7837237; MSD Manual GHB. Clinical signs, screens, assault recalled, marked. Calculator: ghbcalc. */
registerPage({
id: "ghb-toxicity",
title: "GHB/GBL intoxication and withdrawal",
subtitle: "Acute toxicity: abrupt coma with rapid recovery in a few hours. Supportive care; protect the airway. Death is possible from airway obstruction in prolonged coma (over 4 h). Alcohol or benzodiazepines add respiratory depression. Flumazenil has no role (via search summary). Withdrawal in dependent users: Rapid onset, can progress to delirium; Early, aggressive GABA-agonist loading (diazepam) plus baclofen; Refractory: barbiturates, propofol or dexmedetomidine in ICU. Avoid antipsychotics; Evidence is limited; Recalled: Bradycardia, hypothermia, vomiting, myoclonus; Not on routine drug screens; Drug-facilitated sexual assault;",
age: "Adolescents and adults", specs: ["emerg","psych","picu"],
keywords: ["GHB","GBL","gamma-hydroxybutyrate","club drug","sudden coma","rapid awakening","GHB withdrawal","baclofen withdrawal","diazepam loading","delirium withdrawal","drug-facilitated assault","chemsex"],
related: ["substance-use-adult","benzodiazepine-overdose","alcohol-intoxication","stimulant-toxicity","opioid-overdose","acute-behavioural-disturbance","assault-medicolegal","hallucinogen-dissociative-toxicity","baclofen-toxicity-withdrawal","synthetic-cannabinoid-toxicity"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young person who suddenly becomes deeply unconscious at a party, sometimes with slow pulse, low temperature or vomiting, and then wakes abruptly a few hours later suggests GHB or GBL: protect the airway, monitor breathing, consider co-ingested alcohol or drugs, and do not give flumazenil — while regular users who stop can develop a fast, severe withdrawal with agitation, hallucinations and delirium that needs early high-dose diazepam, baclofen and sometimes intensive care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Sudden coma, quick wake.</p></div>
<div><h4>Do</h4><p>Airway, observe.</p></div>
<div><h4>No</h4><p>Flumazenil.</p></div>
<div><h4>Withdrawal</h4><p>Fast, severe.</p></div>
<div><h4>Treat</h4><p>Diazepam + baclofen.</p></div>
<div><h4>Refractory</h4><p>ICU sedation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, GHB use is rarely reported; consider it in unexplained sudden coma in returning travellers or at parties and report suspected drug-facilitated assault to police with consent ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Used recreationally and in chemsex (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>GABA-B and GHB receptor agonist; steep dose-response.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Withdrawal loading regimens.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Euphoria → drowsiness → coma; myoclonus, bradycardia, vomiting.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alcohol, opioids, benzodiazepines, head injury, hypoglycaemia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, ECG, temperature; paracetamol/alcohol levels; CT if head injury suspected.</li></ul>
` },

{ id: "staging", title: "GHB tool", html: `
<p>Enter details: the tool gives the plan.</p>
<div class="calc" data-calc="ghbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive; recovery position; intubate if airway not protected.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("diazepam")} loading for withdrawal; ${dr("baclofen")}; ${dr("atropine")} for symptomatic bradycardia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Chemsex: STI/HIV care, PEP.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["GCS 3, gag present, sats normal", "Recovery position, observe closely"],["Daily GBL user stopped, agitated", "Diazepam loading + baclofen"],["Possible assault", "Forensic samples early, consent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, hypoxia, delirium, seizures in withdrawal.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Addiction services; detox planning.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Sudden coma, suspected GHB", [F.s("Airway, glucose, monitor"), F.a, F.d("Airway protected?"), F.b([["Yes", F.e("Observe until awake")], ["No", F.e("Airway support/intubation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Flumazenil", "No benefit, seizures", "Avoid"],["Under-dosing withdrawal", "Delirium", "Early aggressive loading"],["Antipsychotics in withdrawal", "Worse outcomes", "GABA agonists"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic course?", "Sudden coma, abrupt awakening.")}
${qa("Intern/MO", "Antidote?", "None.")}
${qa("Specialist", "Withdrawal adjunct?", "Baclofen.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Austin Health GHB guideline (via search summary). <a href="https://austin.org.au/Assets/Files/GHB%20Guideline_Feb%202023[1].pdf" target="_blank" rel="noopener">Austin</a></li>
<li id="ref-2">UCSF GHB overdose and withdrawal (via search summary). <a href="https://hospitalhandbook.ucsf.edu/node/626" target="_blank" rel="noopener">UCSF</a></li>
<li id="ref-3">GHB withdrawal review 2023 (via search summary). <a href="https://link.springer.com/article/10.1007/s40429-023-00531-1" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Toxicity, withdrawal", "<span class='warn'>Search summary</span>", "Austin/UCSF"],["Signs, assault", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ghbcalc"]], "qc")}
` }
]
});
