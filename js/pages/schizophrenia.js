/* Schizophrenia — NEW (batch N-196, 22 Dec 2026). Related: psychosis-adult, bipolar-adult, delusional-disorder, depression-adult, cannabis-use, antipsychotic-overdose, neuroleptic-malignant-syndrome, catatonia, substance-use-adult, delirium-adult. Sources (search summaries): NICE CG178 Psychosis and schizophrenia in adults: prevention and management (nice.org.uk/guidance/cg178; recommendations chapter; research recommendations; NHS Scotland Right Decisions copy; 2023 surveillance to update add-on therapies for antipsychotic-induced weight gain): adults with onset before 60; early intervention services offering full range of pharmacological, psychological, social, occupational and educational interventions; do not initiate regular combined antipsychotics except short periods (e.g. switching); comprehensive physical health checks; support for families and carers. Antipsychotic choice shared by side-effect profile, CBTp (≥ 16 sessions) and family intervention (≥ 10 sessions), clozapine after 2 adequate trials (incl. ≥ 1 non-clozapine SGA), clozapine ANC monitoring and myocarditis/constipation risk, depots for adherence, baseline ECG/weight/HbA1c/lipids/prolactin, 6-week trial at adequate dose, relapse 80% within 5 years if stopped, suicide risk ~5%, ICD-11 duration ≥ 1 month, mhGAP recalled, marked. Calculator: sczcheck. */
registerPage({
id: "schizophrenia",
title: "Schizophrenia",
subtitle: "Schizophrenia affects about 1 in 100 people over a lifetime, usually starting in late adolescence or early adulthood. Positive symptoms are delusions, hallucinations (often third-person voices), thought disorder and passivity phenomena. Negative symptoms are apathy, blunted affect, alogia and social withdrawal, with cognitive impairment. Diagnosis (ICD-11/DSM-5) needs symptoms lasting ≥ 1 month (ICD-11), or 6 months including prodrome (DSM-5), after excluding substances, organic disease and mood disorders. NICE CG178 advises early intervention services, oral antipsychotics chosen together with the patient by side-effect profile, CBT for psychosis and family intervention, and avoiding routine antipsychotic combinations. Clozapine is for treatment resistance (no response to two adequate antipsychotic trials). Do regular comprehensive physical health checks (weight, glucose, lipids, BP, smoking), because life expectancy is 15–20 years shorter.",
age: "Onset 15–35 years", specs: ["psych","medicine"],
keywords: ["schizophrenia","psychosis","first episode psychosis","auditory hallucinations","delusions","negative symptoms","antipsychotic","clozapine treatment-resistant","depot antipsychotic","early intervention psychosis","CBT for psychosis","metabolic monitoring antipsychotic"],
related: ["psychosis-adult","bipolar-adult","delusional-disorder","depression-adult","cannabis-use","antipsychotic-overdose","neuroleptic-malignant-syndrome","catatonia","substance-use-adult","delirium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Early intervention services offer drug, psychological, social and occupational care;${r(1)} avoid routine combined antipsychotics;${r(1,2)} comprehensive physical health checks are essential.${r(1)}</p>
<div class="glance">
<div><h4>Onset</h4><p>15–35 years.</p></div>
<div><h4>Positive</h4><p>Voices, delusions.</p></div>
<div><h4>Negative</h4><p>Apathy, withdrawal.</p></div>
<div><h4>Drug</h4><p>One antipsychotic.</p></div>
<div><h4>Therapy</h4><p>CBTp, family.</p></div>
<div><h4>Resistant</h4><p>Clozapine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Psychiatric care is centred at the JDWNRH psychiatry department with community follow-up through district mental health focal persons; risperidone, olanzapine, haloperidol and fluphenazine depot are available ${LB.loc()}. Involve family early; address cannabis and alcohol use, and stigma within the community ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Lifetime prevalence ~0.7–1%; ~20% recover well, many have relapsing course ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neurodevelopmental vulnerability (genetic loading, obstetric complications) plus stressors (cannabis, urbanicity, migration, trauma); mesolimbic dopamine excess for positive symptoms.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Duration criterion (ICD-11 1 month vs DSM-5 6 months); first-line agent choice.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Prodrome (withdrawal, decline in function), then hallucinations, delusions (persecutory, reference, control), thought disorder, negative symptoms, cognitive deficits; poor insight.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Substance-induced psychosis, bipolar/psychotic depression, schizoaffective disorder, delusional disorder, organic psychosis (epilepsy, encephalitis, tumour, SLE, HIV, B12, thyroid), delirium, autism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>History incl. collateral; MSE; risk assessment (suicide, violence, self-neglect).</li><li>FBC, U&E, LFT, TSH, glucose/HbA1c, lipids, prolactin, urine drug screen, HIV/syphilis; ECG before antipsychotic.</li><li>Brain imaging/EEG if atypical, neurological signs or late onset.</li></ul>
` },

{ id: "staging", title: "Schizophrenia tool", html: `
<p>Tick features: the tool supports diagnosis and treatment stage.</p>
<div class="calc" data-calc="sczcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Refer to early intervention/specialist mental health services.${r(1)}</li><li>Single oral antipsychotic chosen with patient (risperidone, olanzapine, aripiprazole, haloperidol); adequate dose 4–6 weeks.</li><li>Avoid regular combined antipsychotics.${r(1)}</li><li>CBT for psychosis, family intervention, supported employment.</li><li>Treatment resistance (2 adequate trials): clozapine with blood monitoring.</li><li>Depot/long-acting injectables if adherence poor or preferred.</li><li>Physical health: weight, glucose, lipids, BP, smoking cessation, yearly.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("risperidone")}; ${dr("olanzapine")}; ${dr("haloperidol")}; ${dr("chlorpromazine")}; ${dr("metformin")} (weight gain); aripiprazole, clozapine, fluphenazine depot (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: continue effective antipsychotic; avoid valproate.</li><li>Older onset: exclude organic causes; low doses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Relapse after stopping medication", "Restart; consider depot; family work"],["No response to risperidone then olanzapine", "Clozapine"],["Weight gain 10 kg on olanzapine", "Lifestyle, switch/metformin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Suicide, substance misuse, metabolic syndrome, cardiovascular disease, homelessness, tardive dyskinesia, NMS.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review; metabolic monitoring at baseline, 12 weeks, then yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected psychosis", [F.s("Exclude organic/substance causes; risk"), F.a, F.d("Schizophrenia?"), F.b([["Yes", F.e("Antipsychotic + CBTp + family; physical checks")], ["Resistant", F.e("Clozapine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Polypharmacy of antipsychotics", "Side effects", "Monotherapy"],["Ignoring physical health", "Early death", "Annual checks"],["Delaying clozapine", "Prolonged illness", "After 2 trials"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Positive symptoms?", "Delusions, hallucinations, thought disorder.")}
${qa("Intern/MO", "When clozapine?", "After two adequate antipsychotic trials.")}
${qa("Specialist", "Key monitoring for clozapine?", "Neutrophil count (agranulocytosis), myocarditis, constipation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE CG178. Psychosis and schizophrenia in adults (via search summary). <a href="https://www.nice.org.uk/guidance/cg178" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE CG178 recommendations (via search summary). <a href="https://www.nice.org.uk/Guidance/CG178/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NICE guidance summary (NHS Scotland Right Decisions) (via search summary). <a href="https://rightdecisions.scot.nhs.uk/media/1846/nice-guidance-psychosis-and-schizophrenia-in-adults-prevention-and-management.pdf" target="_blank" rel="noopener">NHS Scotland</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["EIS, no combinations, physical checks, carers", "<span class='warn'>Search summary</span>", "NICE CG178"],["CBTp sessions, clozapine criteria, monitoring", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sczcheck"]], "qc")}
` }
]
});
