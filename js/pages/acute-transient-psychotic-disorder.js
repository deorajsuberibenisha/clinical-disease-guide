/* Acute and transient psychotic disorder (brief psychotic disorder) — NEW (batch N-324, 22 Dec 2026). Related: psychosis-adult, schizophrenia, schizoaffective-disorder, postpartum-psychosis, delirium-adult, catatonia, substance-use-adult, cannabis-use, suicide-self-harm, dissociative-disorders. Sources (search summaries): ICD-11 narrowing of ATPD to APPD without schizophrenic symptoms (Fusar-Poli et al.; KCL); meta-analysis of brief psychotic episode recurrence (2021; pooled 19%); APPD diagnostic change 34% at 51 months (18% schizophrenia spectrum); 2023 validation (Eur J Psychiatry; schizophreniform symptoms predict transition); EHR prognostic model (AUC ~0.7); BJPsych Advances review (premature mortality, suicide). Onset definitions, organic workup, acute management, antipsychotic duration recalled, marked. Calculator: atpdcalc. */
registerPage({
id: "acute-transient-psychotic-disorder",
title: "Acute and transient psychotic disorder (brief psychotic disorder)",
subtitle: "An abrupt-onset psychosis (within 2 weeks), often polymorphic and rapidly changing, frequently after stress; full recovery within 1–3 months (recalled ICD; DSM brief psychotic disorder under 1 month). Course (via search summary): ICD-11 narrows the category to acute polymorphic psychosis without schizophrenic symptoms; About 19% recur; About 34% change diagnosis by ~4 years (18% to schizophrenia spectrum); schizophreniform symptoms at onset predict transition; Raised suicide and premature mortality; Recalled: Exclude organic causes: delirium, drugs, epilepsy, infection, thyroid, steroids, postpartum; Safety and supervision; short-term benzodiazepine; Low-dose antipsychotic, often continued for several months after remission then tapered; Follow-up for relapse;",
age: "Young adults; women; LMICs more common", specs: ["psych","emerg"],
keywords: ["acute and transient psychotic disorder","brief psychotic disorder","acute polymorphic psychosis","sudden onset psychosis after stress","ICD-11 psychosis","organic psychosis exclusion","antipsychotic short duration","recurrence psychosis","transition to schizophrenia","first episode psychosis","postpartum onset psychosis","benzodiazepine agitation"],
related: ["psychosis-adult","schizophrenia","schizoaffective-disorder","postpartum-psychosis","delirium-adult","catatonia","substance-use-adult","cannabis-use","suicide-self-harm","dissociative-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A previously well person who becomes psychotic within days — often after a major stress — with rapidly shifting delusions, hallucinations and emotional turmoil may have acute and transient psychosis: exclude organic causes, keep them safe, use a short benzodiazepine and low-dose antipsychotic, expect recovery within weeks to months, and follow up because about 1 in 5 relapse and about a third later change diagnosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Onset</h4><p>&lt; 2 weeks.</p></div>
<div><h4>Picture</h4><p>Polymorphic.</p></div>
<div><h4>First</h4><p>Exclude organic.</p></div>
<div><h4>Treat</h4><p>Low-dose AP.</p></div>
<div><h4>Recur</h4><p>~19%.</p></div>
<div><h4>Change</h4><p>~1/3 diagnosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, acute psychosis is assessed at district hospitals with JDWNRH psychiatry support; families may first seek traditional healers — engage respectfully; haloperidol, olanzapine and lorazepam are available ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>More common in women and in low- and middle-income settings (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Stress-related vulnerability; heterogeneous.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ICD-10 vs ICD-11 vs DSM definitions; treatment duration.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Abrupt delusions, hallucinations, confusion-like perplexity, mood swings.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Delirium, substance-induced psychosis, mania, schizophrenia, epilepsy, encephalitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, U&amp;E, glucose, TSH, calcium, drug screen, HIV/syphilis, CT/MRI and EEG if atypical.</li></ul>
` },

{ id: "staging", title: "ATPD tool", html: `
<p>Enter details: the tool suggests a plan.</p>
<div class="calc" data-calc="atpdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Safety, organic exclusion, short-term drugs.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("olanzapine")}; ${dr("risperidone")}; ${dr("haloperidol")}; ${dr("lorazepam")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Postpartum: treat as emergency (postpartum psychosis).</li><li>Older adults: delirium/dementia until proven otherwise.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Fever, confusion, psychosis", "Delirium/encephalitis workup"],["Symptoms persist > 3 months", "Revise diagnosis (schizophrenia)"],["Second episode", "Longer maintenance"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Suicide, relapse, transition to schizophrenia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weekly early; review at 3, 6, 12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abrupt psychosis", [F.s("Safety; organic workup"), F.a, F.d("Organic cause?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("Low-dose AP; follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No organic screen", "Missed encephalitis", "Bloods ± LP/EEG"],["High-dose antipsychotics", "EPSE", "Low dose"],["No follow-up", "Missed relapse", "Plan"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Onset criterion?", "Within 2 weeks.")}
${qa("Intern/MO", "First step?", "Exclude organic causes.")}
${qa("Specialist", "Recurrence rate?", "~19%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Brief psychotic episode recurrence meta-analysis (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8581951/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ATPD diagnostic stability (via search summary). <a href="https://kclpure.kcl.ac.uk/ws/files/70343768/EURPSY_S_17_00148.pdf" target="_blank" rel="noopener">KCL</a></li>
<li id="ref-3">Acute and transient psychoses review (via search summary). <a href="https://cambridge.org/core/services/aop-cambridge-core/content/view/BF0C03CD18DEEEE0D75C3BE555564307/S2056467800001833a.pdf/acute-and-transient-psychoses-clinical-and-nosological-issues.pdf" target="_blank" rel="noopener">BJPsych Adv</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Course, ICD-11", "<span class='warn'>Search summary</span>", "Meta-analyses"],["Workup, drugs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "atpdcalc"]], "qc")}
` }
]
});
