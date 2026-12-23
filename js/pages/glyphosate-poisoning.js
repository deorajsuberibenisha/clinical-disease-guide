/* Glyphosate-surfactant herbicide poisoning — NEW (batch N-282, 22 Dec 2026). Related: pesticide-poisoning, poisoning-adult, poisoning-child, suicide-self-harm, aki-adult, ards-adult, metabolic-acidosis, potassium-adult, drug-induced-qt-prolongation, caustic-ingestion. Sources (search summaries): Chen YJ, et al. Epidemiology of glyphosate-surfactant herbicide poisoning in Taiwan (Clin Toxicol 2009; PMID 19640238); Taiwan cohort (&gt; 200 mL ingestion and hyperkalaemia predict poor outcome; age &gt; 40; ED predictors respiratory failure, metabolic acidosis, tachycardia, raised creatinine, hyperkalaemia); QTc predicts mortality (153 patients); Roberts DM, et al. Sri Lanka prospective series (mortality 3.2%; plasma glyphosate/AMPA predict severity); tallowamine increases severity (PMID 31169038); French poison-centre POEA aspiration; bicarbonate unproven, haemodialysis case reports; case fatality 1–30%. Clinical features, decontamination and observation recalled, marked. Calculator: glyphosatecalc. */
registerPage({
id: "glyphosate-poisoning",
title: "Glyphosate-surfactant herbicide poisoning",
subtitle: "Glyphosate is the world's most widely used herbicide (e.g. Roundup), increasingly used for self-poisoning in Asia as more toxic pesticides (paraquat, organophosphates) are banned. Toxicity comes largely from the surfactant, polyoxyethylene tallow amine (POEA), as much as from glyphosate itself. Case fatality varies widely: about 1–30% in reports, and 3.2% in a large rural Sri Lankan series. Features (recalled): mild ingestions cause oral and throat irritation, nausea, vomiting, diarrhoea and abdominal pain (mucosal erosions). Severe ingestions cause hypotension and shock (myocardial depression, vasodilation), metabolic acidosis, arrhythmias (QTc prolongation), aspiration pneumonitis and respiratory failure (POEA), acute kidney injury, hyperkalaemia, altered consciousness and seizures. Unlike organophosphates, there is no cholinergic syndrome; unlike paraquat, there is no delayed pulmonary fibrosis. Predictors of severity and death (Taiwan and Sri Lanka cohorts, search summary): ingested volume over 200 mL of concentrate, older age (over 40), respiratory failure, metabolic acidosis, tachycardia, raised creatinine, hyperkalaemia, prolonged QTc, high plasma glyphosate concentrations, and tallowamine-containing formulations. Management (supportive; no antidote): ABC; airway protection if reduced consciousness (aspiration risk); oxygen; Decontamination: activated charcoal is of uncertain benefit (glyphosate is poorly adsorbed); avoid gastric lavage in corrosive ingestions; consider endoscopy if severe oropharyngeal burns or haematemesis; IV fluids for hypotension; vasopressors for refractory shock; monitor ECG (QTc) and correct electrolytes (potassium); Metabolic acidosis: sodium bicarbonate has not been shown to improve mortality but is often used; Haemodialysis: consider early for severe acidosis, hyperkalaemia, AKI or refractory shock (glyphosate is dialysable; evidence from case reports); Observe all intentional ingestions for at least 6–12 hours; ICU for large volumes or any severity marker; Psychiatric assessment and pesticide-access restriction (means restriction);",
age: "Adolescents and adults (self-poisoning); children (accidental)", specs: ["emerg","picu","medicine"],
keywords: ["glyphosate poisoning","Roundup herbicide ingestion","glyphosate surfactant POEA tallowamine","herbicide self-poisoning","glyphosate hypotension metabolic acidosis","glyphosate hyperkalaemia AKI","QTc prolongation glyphosate","ingested volume 200 mL mortality","haemodialysis glyphosate","no antidote herbicide","pesticide suicide means restriction","aspiration pneumonitis surfactant"],
related: ["pesticide-poisoning","poisoning-adult","poisoning-child","suicide-self-harm","aki-adult","ards-adult","metabolic-acidosis","potassium-adult","caustic-ingestion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Glyphosate herbicide ingestion ranges from mild gut irritation to fatal shock — risk rises with volume &gt; 200 mL, age &gt; 40, acidosis, hyperkalaemia, raised creatinine, tachycardia, respiratory failure and prolonged QTc; there is no antidote, so give supportive care (airway, fluids, pressors, ECG and potassium monitoring), consider early haemodialysis for severe acidosis/AKI/hyperkalaemia, observe all intentional ingestions, and address suicide risk and pesticide access.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Toxin</h4><p>Glyphosate + POEA.</p></div>
<div><h4>Severe</h4><p>&gt; 200 mL.</p></div>
<div><h4>Markers</h4><p>Acidosis, K+.</p></div>
<div><h4>Antidote</h4><p>None.</p></div>
<div><h4>Consider</h4><p>Dialysis.</p></div>
<div><h4>Prevent</h4><p>Restrict access.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan has banned many pesticides and promotes organic farming, but glyphosate-containing herbicides may still be found; treat ingestions supportively, refer large or symptomatic cases to JDWNRH ICU, and counsel households on locked pesticide storage ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Growing cause of pesticide self-poisoning ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Surfactant membrane toxicity, mitochondrial uncoupling, myocardial depression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Bicarbonate and dialysis roles.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>GI irritation, shock, acidosis, respiratory failure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Organophosphate, paraquat, other pesticides (check container).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>VBG/ABG, lactate, U&amp;E (K+, creatinine), ECG (QTc), CXR.</li></ul>
` },

{ id: "staging", title: "Glyphosate severity tool", html: `
<p>Enter findings: the tool estimates severity.</p>
<div class="calc" data-calc="glyphosatecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, ICU for severe, dialysis selectively.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("sodium_bicarbonate")} (acidosis, unproven); vasopressors; ${dr("calcium_gluconate")} (hyperkalaemia).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: usually small accidental ingestions — observe.</li><li>Elderly: higher mortality.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drank 300 mL concentrate, BP 85/50", "ICU, fluids, pressors, VBG, consider dialysis"],["Mouthful accidentally, well", "Observe 6 h, symptomatic care"],["K+ 6.8, pH 7.1, oliguria", "Haemodialysis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Shock, AKI, ARDS, arrhythmia, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Psychiatric care; means restriction.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Glyphosate ingestion", [F.s("Volume, vitals, VBG, K+, ECG"), F.a, F.d("Severity markers?"), F.b([["Yes", F.e("ICU, supportive ± haemodialysis")], ["No", F.e("Observe 6–12 h, psych review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Giving atropine (assuming OP)", "Harm", "Identify product"],["Underestimating large volumes", "Death", "ICU early"],["Ignoring QTc", "Arrhythmia", "Serial ECG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main toxic component besides glyphosate?", "Surfactant (POEA).")}
${qa("Intern/MO", "Volume predicting poor outcome?", "> 200 mL.")}
${qa("Specialist", "Elimination therapy?", "Haemodialysis in severe cases.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Chen YJ, et al. Glyphosate-surfactant poisoning in Taiwan (2009) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/19640238/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Increased severity with tallowamine in glyphosate poisoning (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31169038/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Roberts DM, et al. Glyphosate poisoning prospective series (PMC2875113) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2875113/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Predictors, mortality, bicarbonate/dialysis", "<span class='warn'>Search summary</span>", "Cohorts"],["Clinical features, decontamination", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "glyphosatecalc"]], "qc")}
` }
]
});
