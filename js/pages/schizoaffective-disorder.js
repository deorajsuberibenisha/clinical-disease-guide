/* Schizoaffective disorder — NEW (batch N-292, 22 Dec 2026). Related: schizophrenia, psychosis-adult, bipolar-adult, depression-adult, antipsychotic-adverse-effects, treatment-resistant-depression, postpartum-psychosis, mental-capacity-assessment, personality-disorders, suicide-self-harm. Sources (search summaries): Oral paliperidone review (PubMed 21649452; first FDA-approved 2009); PMC2951750/PMC4685865 (no established/accepted treatment guidelines; mood stabiliser and antidepressant co-prescribing rates); StatPearls NBK541012 (clozapine for refractory cases; mood stabilisers if manic history); paliperidone palmitate LAI relapse prevention. DSM-5 criteria, prevalence and NICE CG178 principles recalled, marked. Calculator: sadcalc. */
registerPage({
id: "schizoaffective-disorder",
title: "Schizoaffective disorder",
subtitle: "An uninterrupted illness in which a major mood episode (depressive or manic) occurs together with the active-phase symptoms of schizophrenia, AND delusions or hallucinations persist for at least 2 weeks without mood symptoms. Mood symptoms are present for the majority of the total illness duration (DSM-5, recalled). Types: bipolar type (mania) and depressive type. Lifetime prevalence is about 0.3% (recalled); onset is usually in early adulthood; prognosis lies between schizophrenia and mood disorders. Diagnostic stability is low: re-evaluate over time. Exclude: substances, medical causes, schizophrenia with brief mood symptoms, and bipolar or depressive disorder with psychotic features (psychosis only during mood episodes). Treatment: There are no widely accepted specific guidelines (via search summary), so follow schizophrenia and bipolar principles (NICE CG178 psychosis, recalled); Antipsychotic for all: paliperidone was the first FDA-approved drug (2009); the long-acting injectable paliperidone palmitate is used for relapse prevention; Bipolar type: add a mood stabiliser (lithium or valproate; avoid valproate in women of childbearing potential); Depressive type: antidepressant alongside the antipsychotic; Clozapine for treatment resistance and suicidality; Plus: CBT for psychosis, family intervention, supported employment, physical health monitoring (metabolic, ECG), and suicide risk assessment (high risk);",
age: "Adolescents and adults", specs: ["psych"],
keywords: ["schizoaffective disorder","bipolar type depressive type","psychosis with mood episodes","DSM-5 two weeks psychosis without mood","paliperidone FDA schizoaffective","long-acting injectable antipsychotic","mood stabiliser lithium valproate","clozapine treatment resistant","suicide risk psychosis","metabolic monitoring antipsychotic","family intervention CBTp","diagnostic stability re-evaluate"],
related: ["schizophrenia","psychosis-adult","bipolar-adult","depression-adult","antipsychotic-adverse-effects","treatment-resistant-depression","postpartum-psychosis","mental-capacity-assessment","personality-disorders","suicide-self-harm"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Psychosis plus major mood episodes for most of the illness, with at least 2 weeks of psychosis without mood symptoms, is schizoaffective disorder — treat with an antipsychotic (paliperidone is licensed; consider a long-acting injectable), add a mood stabiliser for the bipolar type or an antidepressant for the depressive type, use clozapine for resistance or suicidality, and add psychosocial therapy and physical health monitoring.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Core</h4><p>Psychosis + mood.</p></div>
<div><h4>Key</h4><p>2 wk psychosis alone.</p></div>
<div><h4>All</h4><p>Antipsychotic.</p></div>
<div><h4>Bipolar</h4><p>+ Mood stabiliser.</p></div>
<div><h4>Resistant</h4><p>Clozapine.</p></div>
<div><h4>Risk</h4><p>Suicide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, psychiatric care is centred at the JDWNRH Psychiatry Department with district mental health focal persons — long-acting injectable antipsychotics help adherence for patients living far from services; involve family closely ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Sits between schizophrenia and bipolar disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Shared genetic liability with schizophrenia and bipolar disorder.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Validity of diagnosis; lack of specific guidelines.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Delusions, hallucinations, disorganisation plus depression or mania.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Bipolar with psychotic features, psychotic depression, schizophrenia, substance-induced psychosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Drug screen, FBC, U&amp;E, LFT, TFT, glucose/HbA1c, lipids, ECG; imaging if atypical.</li></ul>
` },

{ id: "staging", title: "Schizoaffective diagnosis and treatment tool", html: `
<p>Enter durations: the tool checks criteria and suggests treatment.</p>
<div class="calc" data-calc="sadcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antipsychotic ± mood stabiliser/antidepressant; psychosocial care.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Paliperidone; ${dr("risperidone")}; ${dr("olanzapine")}; ${dr("haloperidol")}; lithium; ${dr("valproate")}; ${dr("fluoxetine")}; clozapine.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid valproate; specialist perinatal care.</li><li>Adolescents: careful diagnosis, metabolic risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Poor adherence, relapses", "Long-acting injectable"],["Suicidal, failed 2 antipsychotics", "Clozapine"],["Woman of childbearing age, bipolar type", "Lithium or antipsychotic alone; avoid valproate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Suicide, metabolic syndrome, unemployment, substance use.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review; annual physical health check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Psychosis + mood episode", [F.s("Timeline"), F.a, F.d("Psychosis ≥ 2 weeks without mood?"), F.b([["Yes", F.e("Schizoaffective — antipsychotic + mood treatment")], ["No", F.e("Mood disorder with psychotic features")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing mood component", "Undertreated", "Timeline"],["Valproate in young women", "Teratogenic", "Avoid"],["Ignoring physical health", "Early death", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key timeline criterion?", "≥ 2 weeks psychosis without mood symptoms.")}
${qa("Intern/MO", "First FDA-approved drug?", "Paliperidone.")}
${qa("Specialist", "Treatment-resistant option?", "Clozapine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Oral paliperidone in schizoaffective disorder (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/21649452/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Schizoaffective disorder treatment review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4685865/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">StatPearls. Schizoaffective disorder (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK541012/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment evidence", "<span class='warn'>Search summary</span>", "Reviews"],["DSM-5 criteria, prevalence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sadcalc"]], "qc")}
` }
]
});
