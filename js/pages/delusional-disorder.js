/* Delusional disorder — NEW (batch N-193, 22 Dec 2026). Related: psychosis-adult, dementia-adult, delirium-adult, bipolar-adult, ocd-adult, personality-disorders, stimulant-toxicity, alcohol-adult, frontotemporal-dementia, depression-adult. Sources (search summaries): DSM-5 subtypes and treatment reviews (Curr Treat Options Psych 2015 s40501-015-0044-7: high pooled response, risperidone most used; somatic subtype better response in 134-patient review; subtypes not clearly linked to response; infestation/jealousy may respond better unproven); Cochrane CD009785 Treatments for delusional disorder (2015): one eligible trial (17 participants, CBT vs supportive therapy with medication) — insufficient evidence; Seventy years of treating DD with antipsychotics (PubMed 36552037, 2022): no guidelines due to lack of robust evidence; response ~32%, FGAs modest superiority; poor adherence major obstacle; PMC10166258; PMC9775530; Carlat Report. Pimozide historical for somatic. DSM-5 criteria (≥ 1 month, functioning not markedly impaired, schizophrenia criterion A never met), prevalence ~0.2%, onset 40s, organic causes, low-dose antipsychotic start, engagement strategies, risk assessment (jealousy → violence), comorbid depression recalled, marked. Calculator: ddcheck. */
registerPage({
id: "delusional-disorder",
title: "Delusional disorder",
subtitle: "Delusional disorder is one or more fixed false beliefs lasting at least 1 month, without the other prominent features of schizophrenia. Functioning is relatively preserved and behaviour is not obviously odd apart from the delusion. DSM-5 subtypes are persecutory (commonest), jealous, erotomanic, somatic (including delusional infestation and dysmorphic beliefs), grandiose, mixed and unspecified. Onset is usually in middle or later life, and insight is poor, so patients often present to dermatologists, surgeons, the police or the courts rather than psychiatry. Exclude organic causes (dementia, delirium, substances, brain lesions). Treatment rests on a trusting therapeutic relationship, antipsychotics (response varies; adherence is the main barrier) and CBT-based approaches, though Cochrane found insufficient trial evidence. Assess risk, especially violence in jealous and persecutory types.",
age: "Usually middle age and older", specs: ["psych","medicine"],
keywords: ["delusional disorder","persecutory delusion","delusional jealousy","Othello syndrome","erotomania","somatic delusion","delusional infestation","delusional parasitosis","paranoid disorder","antipsychotic delusional","pimozide","poor insight"],
related: ["psychosis-adult","dementia-adult","delirium-adult","bipolar-adult","ocd-adult","personality-disorders","stimulant-toxicity","alcohol-adult","frontotemporal-dementia","depression-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Antipsychotics are the mainstay — response modest (~32%), adherence poor;${r(1)} no formal guidelines exist due to limited evidence;${r(1,2)} CBT evidence insufficient (one small trial).${r(3)}</p>
<div class="glance">
<div><h4>Belief</h4><p>Fixed ≥ 1 month.</p></div>
<div><h4>Function</h4><p>Preserved.</p></div>
<div><h4>Commonest</h4><p>Persecutory.</p></div>
<div><h4>Exclude</h4><p>Organic causes.</p></div>
<div><h4>Treat</h4><p>Antipsychotic + alliance.</p></div>
<div><h4>Risk</h4><p>Jealous type.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Patients rarely accept a psychiatric label — engage through their concern (e.g. skin symptoms, sleep, distress) and involve family carefully ${LB.loc()}. Consider cultural beliefs before calling a belief delusional; ask about alcohol and cannabis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~0.2%; chronic course common but some remit ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Unclear; dopaminergic dysregulation, reasoning biases (jumping to conclusions), social isolation, sensory impairment (hearing loss) and immigration are risk factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>First- vs second-generation antipsychotics; subtype-specific response.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Single systematised delusion; mood congruent; tactile/olfactory hallucinations related to delusion possible; otherwise normal behaviour.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Schizophrenia, psychotic depression, bipolar disorder, dementia/delirium, substance-induced psychosis, OCD/body dysmorphic disorder with poor insight, paranoid personality, shared cultural belief.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Full history incl. collateral; MSE; cognitive screen.</li><li>Bloods, drug screen; brain imaging if late onset/neurological signs.</li><li>Risk assessment (violence, stalking, self-harm).</li></ul>
` },

{ id: "staging", title: "Delusional disorder tool", html: `
<p>Tick features: the tool checks criteria and red flags.</p>
<div class="calc" data-calc="ddcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Build alliance; avoid direct confrontation or collusion.</li><li>Antipsychotic at low dose, titrate (e.g. risperidone, olanzapine; pimozide historically for somatic).${r(1,2)}</li><li>CBT for psychosis where available.${r(3)}</li><li>Treat comorbid depression/anxiety.</li><li>Manage risk: jealousy — partner safety; erotomania — stalking.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("risperidone")}; ${dr("olanzapine")}; ${dr("haloperidol")}; aripiprazole, pimozide (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: exclude dementia, sensory loss; low doses.</li><li>Delusional infestation: joint dermatology-psychiatry approach.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Man convinced wife unfaithful, threatening", "Risk assessment, partner safety, antipsychotic"],["Woman with 'insects' in skin, normal exam", "Delusional infestation: alliance, low-dose antipsychotic"],["Refuses medication", "Maintain contact; treat distress"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Violence, legal problems, social isolation, depression, unnecessary procedures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular contact; adherence and risk review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fixed false belief", [F.s("Exclude organic/mood/schizophrenia"), F.a, F.d("Delusional disorder?"), F.b([["Yes", F.e("Alliance + antipsychotic; risk assessment")], ["No", F.e("Treat primary cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Arguing with the delusion", "Disengagement", "Empathic stance"],["Missing organic cause", "Untreated disease", "Cognitive screen, imaging"],["Ignoring violence risk", "Harm", "Assess"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Minimum duration?", "1 month.")}
${qa("Intern/MO", "Commonest subtype?", "Persecutory.")}
${qa("Specialist", "Main treatment barrier?", "Poor adherence/insight.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Seventy years of treating delusional disorder with antipsychotics (PubMed 36552037) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36552037/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Delusional disorder treatment review (Curr Treat Options Psych 2015) (via search summary). <a href="https://link.springer.com/article/10.1007/s40501-015-0044-7/fulltext.html" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">Cochrane CD009785: Treatments for delusional disorder (via search summary). <a href="https://www.cochrane.org/evidence/CD009785_treatments-delusional-disorder" target="_blank" rel="noopener">Cochrane</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Subtypes, antipsychotic response, Cochrane", "<span class='warn'>Search summary</span>", "Reviews/Cochrane"],["DSM criteria details, prevalence", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ddcheck"]], "qc")}
` }
]
});
