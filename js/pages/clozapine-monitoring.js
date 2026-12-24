/* Clozapine: starting, monitoring and managing adverse effects — NEW (batch N-366, 22 Dec 2026). Related: schizophrenia, antipsychotic-adverse-effects, neutropenia-approach, febrile-neutropenia, myocarditis, constipation-adult, epilepsy-adult, tobacco-dependence, psychosis-adult, metabolic-syndrome. Sources (search summaries): FDA Drug Safety Communication — FDA removes REMS for clozapine (effective June 13, 2025; announced February 2025; ANC monitoring per prescribing information continues; severe neutropenia risk greatest in first several months/18 weeks but never zero; boxed warning, Medication Guide); Psychiatric Times 2025 (monitoring still crucial, weekly blood work early, continue long term); NCPA 2025. Indications, schedule, myocarditis protocol, constipation, seizures, levels, smoking, re-titration recalled, marked. Calculator: clozcalc. */
registerPage({
id: "clozapine-monitoring",
title: "Clozapine: starting, monitoring and managing adverse effects",
subtitle: "The US FDA removed the clozapine REMS in 2025, but ANC monitoring per the label continues (via search summary). Severe neutropenia risk is greatest in the first 18 weeks and never reaches zero. Recalled: Clozapine is the only drug proven for treatment-resistant schizophrenia (two failed antipsychotics); Neutrophils: weekly for 18 weeks, then fortnightly, then monthly. Benign ethnic neutropenia has separate thresholds; Myocarditis: troponin and CRP weekly for the first 4 weeks; fever, tachycardia, chest pain; Constipation and ileus can be fatal: prophylactic laxatives; Also: seizures (dose-related), hypersalivation, metabolic effects, orthostatic hypotension; Levels: smoking cessation raises them (CYP1A2), as do infection and fluvoxamine; Re-titrate after more than 48 h missed;",
age: "Adults (and adolescents) with treatment-resistant schizophrenia", specs: ["psych","medicine"],
keywords: ["clozapine","treatment-resistant schizophrenia","neutropenia ANC","agranulocytosis","REMS removed","myocarditis clozapine","constipation ileus","clozapine level","smoking cessation clozapine","hypersalivation","seizure threshold","re-titration"],
related: ["schizophrenia","antipsychotic-adverse-effects","neutropenia-approach","febrile-neutropenia","myocarditis","constipation-adult","epilepsy-adult","tobacco-dependence","psychosis-adult","metabolic-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Clozapine is the most effective treatment for schizophrenia that has not responded to two other antipsychotics, but it needs careful monitoring even now that the US registration scheme has ended: check neutrophils weekly for the first 18 weeks and then less often, troponin and CRP weekly for the first month (myocarditis), treat constipation from day one because bowel obstruction can kill, review levels when someone stops or starts smoking, and re-titrate from a low dose after more than 48 hours of missed doses.${r(1,2,3)}</p>
<div class="glance">
<div><h4>For</h4><p>Treatment-resistant.</p></div>
<div><h4>Blood</h4><p>Weekly × 18 w.</p></div>
<div><h4>Heart</h4><p>Troponin/CRP × 4 w.</p></div>
<div><h4>Bowel</h4><p>Laxatives early.</p></div>
<div><h4>Smoking</h4><p>Stopping ↑ levels.</p></div>
<div><h4>Missed 48 h</h4><p>Re-titrate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, clozapine is initiated by psychiatrists at JDWNRH; FBC monitoring can be done at district hospitals, and families should know to seek help for fever, sore throat or constipation ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-used despite superior efficacy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Broad receptor profile; idiosyncratic neutropenia; hypersensitivity myocarditis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Monitoring frequency after REMS.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sedation, hypersalivation, tachycardia, weight gain, constipation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fever: infection, myocarditis, NMS, benign clozapine fever.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Baseline FBC, ECG, troponin, CRP, lipids, glucose/HbA1c, weight; level if toxicity or non-response.</li></ul>
` },

{ id: "staging", title: "Clozapine tool", html: `
<p>Enter results: the tool gives action.</p>
<div class="calc" data-calc="clozcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Slow titration, monitoring schedule, side-effect management.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Clozapine (specialist); laxatives (e.g. ${dr("senna")}, ${dr("lactulose")}); avoid anticholinergic stacking.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Benign ethnic neutropenia: adjusted ANC thresholds.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, troponin rising week 3", "Stop; cardiology — myocarditis"],["ANC 0.8", "Hold clozapine; haematology"],["Stopped smoking, now drowsy, myoclonus", "Level; reduce dose"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Agranulocytosis, myocarditis, ileus, seizures, metabolic syndrome, aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Bloods per schedule; metabolic review 3-monthly then yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Clozapine patient unwell", [F.s("FBC, troponin, CRP, bowel history"), F.a, F.d("ANC low or troponin raised?"), F.b([["Yes", F.e("Hold; urgent specialist")], ["No", F.e("Treat cause; check level")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring constipation", "Fatal ileus", "Ask, prescribe laxatives"],["Restarting at full dose", "Collapse, seizures", "Re-titrate"],["Forgetting smoking change", "Toxicity", "Adjust dose"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Indication?", "Treatment-resistant schizophrenia.")}
${qa("Intern/MO", "Early cardiac risk?", "Myocarditis (first 4 weeks).")}
${qa("Specialist", "Smoking cessation effect?", "Levels rise (CYP1A2).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">FDA removes clozapine REMS (via search summary). <a href="https://www.fda.gov/drugs/drug-safety-and-availability/fda-removes-risk-evaluation-and-mitigation-strategy-rems-program-antipsychotic-drug-clozapine" target="_blank" rel="noopener">FDA</a></li>
<li id="ref-2">Psychiatric Times — monitoring still crucial (via search summary). <a href="https://www.psychiatrictimes.com/view/removal-of-the-rems-requirement-for-clozapine-appropriate-monitoring-still-crucial" target="_blank" rel="noopener">Psychiatric Times</a></li>
<li id="ref-3">NCPA clozapine REMS ended (via search summary). <a href="https://ncpa.org/newsroom/qam/2025/03/31/clozapine-rems-has-ended" target="_blank" rel="noopener">NCPA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["REMS, neutropenia risk", "<span class='warn'>Search summary</span>", "FDA"],["Schedules, myocarditis, constipation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "clozcalc"]], "qc")}
` }
]
});
