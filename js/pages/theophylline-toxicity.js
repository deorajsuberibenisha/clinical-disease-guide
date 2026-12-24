/* Theophylline (aminophylline) toxicity — NEW (batch N-359, 22 Dec 2026). Related: poisoning-adult, poisoning-child, asthma-adult, copd-adult, therapeutic-drug-monitoring, potassium-adult, epilepsy-adult, drug-induced-qt-prolongation, aki-adult, beta-blocker-ccb-overdose. Sources (search summaries): Ghannoum M et al. EXTRIP: Extracorporeal treatment for theophylline poisoning (Clin Toxicol 2015;53:215 — ECTR acute > 100 mg/L [1C], seizures, life-threatening dysrhythmia, shock [1D], rising level/deterioration; chronic > 60 mg/L, > 50 mg/L if < 6 months or > 60 years [2D]; MDAC during ECTR; stop at clinical improvement or < 15 mg/L; low-quality evidence, 143 patients); Utah Poison Control case files (enterohepatic recirculation, MDAC, liberal antiemetics); LITFL theophylline overdose (dialysis thresholds); PMC2398059, PMC6009804. Therapeutic range, causes, features, seizure/potassium/beta-blocker management, serial levels recalled, marked. Calculator: theocalc. */
registerPage({
id: "theophylline-toxicity",
title: "Theophylline (aminophylline) toxicity",
subtitle: "A narrow-therapeutic-index drug (target about 10–20 mg/L). Toxicity can be acute overdose or chronic accumulation (older age, heart or liver failure, interacting drugs such as ciprofloxacin, erythromycin, fluvoxamine) (recalled). Features (recalled): vomiting, tachycardia, hypokalaemia, hyperglycaemia, agitation, seizures, arrhythmias, hypotension. Via search summary: Multiple-dose activated charcoal (enterohepatic circulation), with generous antiemetics; EXTRIP extracorporeal removal (haemodialysis): acute level above 100 mg/L; seizures, life-threatening arrhythmia or shock; rising level or deterioration; chronic level above 60 mg/L (above 50 mg/L if under 6 months or over 60 years); Continue charcoal during dialysis until improved or the level is below 15 mg/L; Recalled: Seizures: benzodiazepines (they may be refractory); Avoid phenytoin; Replace potassium cautiously (shift, not deficit); Beta-blocker (esmolol) for tachyarrhythmia without asthma; Check levels every 2–4 h (sustained-release products peak late);",
age: "Adults and children", specs: ["emerg","medicine","picu"],
keywords: ["theophylline toxicity","aminophylline overdose","theophylline level","multiple dose activated charcoal","haemodialysis theophylline","EXTRIP","seizures overdose","hypokalaemia overdose","sustained release overdose","ciprofloxacin interaction","methylxanthine","chronic theophylline toxicity"],
related: ["poisoning-adult","poisoning-child","asthma-adult","copd-adult","therapeutic-drug-monitoring","potassium-adult","epilepsy-adult","drug-induced-qt-prolongation","aki-adult","beta-blocker-ccb-overdose"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Theophylline poisoning causes relentless vomiting, tachycardia, low potassium, high glucose, agitation and then seizures, arrhythmias and shock: check serial levels every 2–4 hours (sustained-release tablets peak late), give multiple doses of activated charcoal with plenty of antiemetic, treat seizures with benzodiazepines, replace potassium cautiously, and arrange haemodialysis early for levels above 100 mg/L after acute overdose (above 60 mg/L in chronic toxicity, 50 mg/L in the very young or old), seizures, life-threatening arrhythmia or shock.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Range</h4><p>10–20 mg/L.</p></div>
<div><h4>Signs</h4><p>Vomit, ↓K, seizures.</p></div>
<div><h4>Charcoal</h4><p>Multiple doses.</p></div>
<div><h4>Seizure</h4><p>Benzodiazepine.</p></div>
<div><h4>Dialysis</h4><p>&gt;100 acute.</p></div>
<div><h4>Chronic</h4><p>&gt;60 (&gt;50 extremes).</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, oral theophylline and IV aminophylline are still used for COPD and asthma — check for ciprofloxacin or erythromycin co-prescription, and refer severe cases to JDWNRH for dialysis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Chronic toxicity in the elderly is more dangerous at lower levels (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Adenosine antagonism, phosphodiesterase inhibition, catecholamine release, β2-mediated potassium shift.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>MDAC vs early dialysis.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Nausea, vomiting, tremor, tachycardia, SVT/VT, seizures, hypotension.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Caffeine overdose, sympathomimetics, salicylate, thyroid storm.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serial theophylline levels, K, glucose, lactate, ECG, renal function.</li></ul>
` },

{ id: "staging", title: "Theophylline tool", html: `
<p>Enter level and context: the tool suggests treatment.</p>
<div class="calc" data-calc="theocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>MDAC, antiemetic, benzodiazepines, ECTR per EXTRIP.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("activated_charcoal")} repeated; ${dr("ondansetron")}; ${dr("diazepam")} or ${dr("midazolam")} for seizures.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates on caffeine/aminophylline: dose errors.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Refractory seizures", "Benzodiazepine, phenobarbital/propofol, urgent dialysis"],["Level rising despite MDAC", "Bezoar? — dialysis"],["Asthmatic with VT", "Cardioversion; avoid non-selective beta-blocker"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Death from seizures/arrhythmia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review indication and interactions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Theophylline toxicity", [F.s("Level, ECG, K, glucose"), F.a, F.d("EXTRIP criteria?"), F.b([["Yes", F.e("Haemodialysis + MDAC")], ["No", F.e("MDAC, antiemetic, repeat levels")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Single early level", "Missed late peak", "Repeat 2–4 h"],["Phenytoin for seizures", "Ineffective/harmful", "Benzodiazepines"],["Over-replacing K", "Rebound hyperkalaemia", "Cautious"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Therapeutic range?", "10–20 mg/L.")}
${qa("Intern/MO", "Key decontamination?", "Multiple-dose activated charcoal.")}
${qa("Specialist", "Acute ECTR threshold?", "> 100 mg/L.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">EXTRIP theophylline recommendations (via search summary). <a href="https://read.qxmd.com/read/25715736/extracorporeal-treatment-for-theophylline-poisoning-systematic-review-and-recommendations-from-the-extrip-workgroup" target="_blank" rel="noopener">Clin Toxicol</a></li>
<li id="ref-2">Utah Poison Control methylxanthine case files (via search summary). <a href="https://poisoncontrol.utah.edu/news/2025/07/case-files-caffeine-theophylline-toxicity" target="_blank" rel="noopener">Utah PCC</a></li>
<li id="ref-3">LITFL theophylline overdose (via search summary). <a href="https://litfl.com/theophylline-overdose/" target="_blank" rel="noopener">LITFL</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["EXTRIP criteria, MDAC", "<span class='warn'>Search summary</span>", "EXTRIP"],["Features, seizures, K", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "theocalc"]], "qc")}
` }
]
});
