/* Overdose of SSRIs, SNRIs and other newer antidepressants — NEW (batch N-281, 22 Dec 2026). Related: tricyclic-overdose, serotonin-syndrome, drug-induced-qt-prolongation, poisoning-adult, suicide-self-harm, depression-adult, antidepressant-discontinuation, first-seizure-adult, poisoning-child, anxiety-adult. Sources: no search run for this topic this batch — content recalled from TOXBASE/UK National Poisons Information Service summaries, Isbister GK, et al. Relative toxicity of SSRIs in overdose (J Toxicol Clin Toxicol 2004), Whyte IM, et al. Venlafaxine toxicity (QJM 2003), Hunter serotonin toxicity criteria (Dunkley 2003), LITFL toxicology summaries, marked. Calculator: ssricalc. */
registerPage({
id: "ssri-snri-overdose",
title: "Overdose of SSRIs, SNRIs and other newer antidepressants",
subtitle: "Overdose of selective serotonin reuptake inhibitors (fluoxetine, sertraline, citalopram, escitalopram, paroxetine), SNRIs (venlafaxine, duloxetine), mirtazapine, bupropion and others. Common, because these are widely prescribed to people at risk of self-harm. Generally much less toxic than tricyclic antidepressants, but important exceptions exist. Toxicity by drug (recalled): SSRIs: usually mild (drowsiness, nausea, tachycardia, tremor); serotonin toxicity, especially with co-ingested serotonergic drugs (tramadol, MAOIs, linezolid, MDMA, lithium); seizures (rare); Citalopram and escitalopram: dose-related QTc prolongation and torsades de pointes (delayed up to about 24 hours) and seizures. Need ECG monitoring; Venlafaxine: the most toxic of the group. Seizures (dose-related; common above about 1–2 g), serotonin toxicity, QRS and QT prolongation, tachycardia, hypotension, rarely cardiomyopathy or rhabdomyolysis. Modified-release forms cause delayed effects; Bupropion: seizures (may be delayed up to 24 hours with modified-release), tachycardia, QRS widening, agitation; Mirtazapine: sedation, usually benign; Management: ABC; check glucose; ECG on arrival and repeat (QRS and QTc); consider paracetamol and salicylate levels (co-ingestion screen); Activated charcoal within 1 hour for significant ingestions (venlafaxine, citalopram, bupropion) if airway protected; Observe for at least 6 hours for most SSRIs (12–24 hours for modified-release venlafaxine or bupropion, or large citalopram ingestions with cardiac monitoring); Seizures: benzodiazepines (lorazepam, diazepam); QTc prolongation or torsades: correct potassium and magnesium; IV magnesium sulfate for torsades; avoid other QT-prolonging drugs; overdrive pacing or isoprenaline if refractory; QRS widening (venlafaxine, bupropion): sodium bicarbonate; Serotonin toxicity (Hunter criteria: clonus, hyperreflexia, agitation, hyperthermia): stop serotonergic drugs, benzodiazepines, cooling; cyproheptadine for moderate cases; intubation and paralysis for severe hyperthermia above 41 °C; Psychiatric risk assessment after every intentional overdose; prescribe smaller quantities;",
age: "Adolescents and adults (also children with accidental ingestion)", specs: ["emerg","psych"],
keywords: ["SSRI overdose","SNRI overdose","venlafaxine overdose seizures","citalopram overdose QT prolongation","escitalopram QTc","bupropion overdose seizures","mirtazapine overdose","serotonin toxicity Hunter criteria","antidepressant overdose ECG","torsades de pointes magnesium","sodium bicarbonate QRS widening","observation 6 hours antidepressant overdose"],
related: ["tricyclic-overdose","poisoning-adult","suicide-self-harm","depression-adult","antidepressant-discontinuation","first-seizure-adult","poisoning-child","anxiety-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Newer antidepressant overdoses are usually mild, but venlafaxine (seizures, QRS/QT, serotonin toxicity), citalopram/escitalopram (QTc, torsades) and bupropion (delayed seizures) can be dangerous — do serial ECGs, give charcoal within 1 hour for significant ingestions, observe ≥ 6 h (longer for modified-release or large citalopram doses), treat seizures with benzodiazepines, torsades with magnesium, QRS widening with bicarbonate, and serotonin toxicity with benzodiazepines/cyproheptadine/cooling.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Usually</h4><p>Mild.</p></div>
<div><h4>Worst</h4><p>Venlafaxine.</p></div>
<div><h4>QTc</h4><p>Citalopram.</p></div>
<div><h4>Seizures</h4><p>Bupropion.</p></div>
<div><h4>ECG</h4><p>Serial.</p></div>
<div><h4>Observe</h4><p>≥ 6 h.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Fluoxetine and other antidepressants are increasingly prescribed in Bhutan — after overdose, do an ECG and observe at the district hospital, refer large venlafaxine or citalopram ingestions for cardiac monitoring, and ensure psychiatric follow-up and suicide prevention support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common self-poisoning ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Serotonin excess; sodium-channel blockade (venlafaxine, bupropion); hERG blockade (citalopram).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Observation duration; cyproheptadine evidence.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Drowsiness, tachycardia, tremor, clonus, seizures, arrhythmia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>TCA overdose, NMS, anticholinergic toxidrome, sepsis, stimulant toxicity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG (QRS, QTc), U&amp;E, Mg, CK, glucose, paracetamol/salicylate levels.</li></ul>
` },

{ id: "staging", title: "Antidepressant overdose risk tool", html: `
<p>Enter drug and dose: the tool flags risks and observation.</p>
<div class="calc" data-calc="ssricalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive, ECG-guided, toxidrome-specific.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("activated_charcoal")}; ${dr("lorazepam")}; ${dr("diazepam")}; ${dr("magnesium_sulfate")}; ${dr("sodium_bicarbonate")}; cyproheptadine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: suicide risk on SSRIs; safety planning.</li><li>Children: accidental small ingestions usually benign (except bupropion/venlafaxine).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Venlafaxine XR 3 g, 2 h ago", "Charcoal, 24 h monitoring, seizure precautions"],["Citalopram 600 mg, QTc 520", "Cardiac monitoring, K/Mg, magnesium if torsades"],["Sertraline + tramadol, clonus, 39.5 °C", "Serotonin toxicity — benzodiazepines, cyproheptadine, cooling"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, torsades, serotonin toxicity, aspiration.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Psychiatric assessment; limited prescriptions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Antidepressant overdose", [F.s("ECG, glucose, co-ingestants"), F.a, F.d("Venlafaxine/citalopram/bupropion or abnormal ECG?"), F.b([["Yes", F.e("Charcoal, monitored bed 12–24 h")], ["No", F.e("Observe ≥ 6 h, psych review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating all SSRIs as benign", "Missed venlafaxine seizures", "Drug-specific risk"],["Single ECG only", "Missed delayed QT", "Serial ECGs"],["Missing co-ingested paracetamol", "Liver failure", "Paracetamol level"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Most toxic in this group?", "Venlafaxine.")}
${qa("Intern/MO", "Citalopram risk?", "QTc prolongation/torsades.")}
${qa("Specialist", "QRS widening treatment?", "Sodium bicarbonate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Isbister GK, et al. Relative toxicity of SSRIs in overdose (2004) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/15362590/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Whyte IM, et al. Venlafaxine toxicity (QJM 2003) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/12788959/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Dunkley EJ, et al. Hunter serotonin toxicity criteria (QJM 2003) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/12925718/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Drug toxicities, management, observation", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "ssricalc"]], "qc")}
` }
]
});
