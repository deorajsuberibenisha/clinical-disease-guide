/* Antipsychotic adverse effects and physical health monitoring — NEW (batch N-216, 22 Dec 2026). Related: schizophrenia, psychosis-adult, neuroleptic-malignant-syndrome, antipsychotic-overdose, hyperprolactinaemia, drug-induced-qt-prolongation, bipolar-adult, obesity-adult, prediabetes, parkinsons-adult. Sources (search summaries): Antipsychotic monitoring sources (CNS Drugs s40263-023-01054-z clozapine monitoring guideline review; PMC6127750; PMC7412922; PMC5956953 World Psychiatry adverse effects review; UW pharmacy antipsychotic adverse effects slides; MHRA drug safety update atypical antipsychotics; PMC5593246; NICE QS102 quality statement 6; PMC7585831): clozapine guidelines often omit myocarditis, constipation, tachycardia, seizures — need comprehensive recommendations and rechallenge policy; myocarditis monitoring varies; seizures, neutropenia, sialorrhoea virtually unique to clozapine; mandatory haematological monitoring; MHRA — some SGAs cause weight gain &gt; 7%, dyslipidaemia, hyperglycaemia, especially clozapine, olanzapine, quetiapine; NICE QS102 monitoring recorded at 12 weeks; monitor metabolic, extrapyramidal and cardiovascular (QT). Specific schedule, prolactin, AIMS, management options recalled, marked. Calculator: apaecalc. */
registerPage({
id: "antipsychotic-adverse-effects",
title: "Antipsychotic adverse effects and physical health monitoring",
subtitle: "Antipsychotics are widely used for schizophrenia, bipolar disorder, depression augmentation, delirium and behavioural symptoms, and their adverse effects drive non-adherence and premature cardiovascular death. Main problems: Metabolic (most with clozapine and olanzapine, then quetiapine and risperidone; least with aripiprazole, lurasidone and ziprasidone): weight gain (> 7% from baseline), dyslipidaemia, hyperglycaemia and diabetes; Extrapyramidal (high-potency first-generation drugs such as haloperidol, and risperidone): acute dystonia (oculogyric crisis), parkinsonism, akathisia, and tardive dyskinesia (late, possibly irreversible; screen with AIMS); Hyperprolactinaemia (risperidone, amisulpride, FGAs): galactorrhoea, amenorrhoea, sexual dysfunction, osteoporosis; Cardiac: QTc prolongation (haloperidol IV, ziprasidone, sertindole), orthostatic hypotension, tachycardia; Anticholinergic: constipation (clozapine-induced gastrointestinal hypomotility can be fatal), urinary retention, sedation; Neuroleptic malignant syndrome; Clozapine-specific: neutropenia and agranulocytosis (mandatory FBC monitoring), myocarditis (first 4–8 weeks: troponin and CRP weekly), seizures, sialorrhoea, constipation; Increased stroke and mortality in older people with dementia; Monitoring (NICE/Maudsley): baseline weight/BMI, waist, BP, pulse, HbA1c or glucose, lipids, prolactin, ECG (if cardiac risk, or inpatient or high-dose use), and a movement assessment. Weight weekly for 6 weeks, then at 12 weeks, 1 year and annually. Glucose and lipids at 12 weeks, 1 year and annually. Management: choose by risk profile, use the lowest effective dose, lifestyle support, switch to a lower-risk drug, metformin for weight gain, and statins. Dystonia: anticholinergic (procyclidine or benztropine); Akathisia: reduce dose, propranolol; Tardive dyskinesia: reduce or switch (clozapine), VMAT2 inhibitors; Prolactin: switch or add aripiprazole;",
age: "Adults (also adolescents)", specs: ["psych","medicine"],
keywords: ["antipsychotic side effects","antipsychotic monitoring","metabolic syndrome antipsychotic","extrapyramidal side effects","tardive dyskinesia","akathisia","acute dystonia","hyperprolactinaemia antipsychotic","clozapine monitoring","clozapine myocarditis","QTc antipsychotic","weight gain olanzapine"],
related: ["schizophrenia","psychosis-adult","neuroleptic-malignant-syndrome","antipsychotic-overdose","hyperprolactinaemia","bipolar-adult","obesity-adult","prediabetes","parkinsons-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Clozapine, olanzapine, quetiapine carry the highest metabolic risk (weight &gt; 7%, lipids, glucose); clozapine uniquely causes neutropenia, seizures, sialorrhoea — mandatory blood monitoring, watch myocarditis and constipation; monitor at baseline and 12 weeks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Metabolic</h4><p>Clozapine, olanzapine.</p></div>
<div><h4>EPS</h4><p>Haloperidol.</p></div>
<div><h4>Prolactin</h4><p>Risperidone.</p></div>
<div><h4>QTc</h4><p>ECG.</p></div>
<div><h4>Clozapine</h4><p>FBC, troponin.</p></div>
<div><h4>Check</h4><p>Baseline, 12 wk, yearly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Risperidone, olanzapine and haloperidol are commonly used — record weight, BP and glucose at each refill visit; trihexyphenidyl is available for acute dystonia ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>People with severe mental illness die 15–20 years earlier, mostly from cardiovascular disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>D2 blockade (EPS, prolactin), H1/5-HT2C (weight), M1 (anticholinergic), α1 (hypotension), hERG (QT).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Clozapine myocarditis monitoring.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Weight gain, stiffness, tremor, restlessness, abnormal movements, galactorrhoea, constipation, fever (NMS/myocarditis).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary Parkinson's, hypothyroidism, catatonia, serotonin syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Weight, BMI, waist, BP, HbA1c, lipids, prolactin, ECG.${r(3)}</li><li>Clozapine: FBC per schedule, troponin/CRP early.</li></ul>
` },

{ id: "staging", title: "Antipsychotic tool", html: `
<p>Enter values: the tool flags adverse effects and monitoring.</p>
<div class="calc" data-calc="apaecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Choose drug by risk profile; lowest dose.</li><li>Lifestyle; metformin for weight gain; statins.</li><li>EPS: anticholinergic/propranolol; switch.</li><li>Clozapine: stop for ANC thresholds or myocarditis.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("trihexyphenidyl")}; ${dr("propranolol")}; ${dr("metformin")}; ${dr("atorvastatin")}; ${dr("risperidone")}; ${dr("olanzapine")}; ${dr("haloperidol")}; clozapine, aripiprazole (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dementia: increased stroke/mortality — avoid where possible.</li><li>Young people: weight gain marked.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clozapine week 3, fever, chest pain", "Troponin/CRP, stop if myocarditis"],["Young man eyes rolled up after haloperidol", "Acute dystonia — anticholinergic"],["Weight +10 kg on olanzapine", "Switch, metformin, lifestyle"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Diabetes, CVD, falls, fractures, aspiration, sudden cardiac death, agranulocytosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual physical health check; clozapine lifelong blood monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Starting antipsychotic", [F.s("Baseline metabolic, ECG, movement"), F.a, F.d("Adverse effect at review?"), F.b([["Yes", F.e("Dose/switch/treat")], ["No", F.e("Monitor 12 wk, yearly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No baseline bloods", "Missed diabetes", "Baseline set"],["Ignoring clozapine constipation", "Fatal ileus", "Ask, laxatives"],["Restlessness labelled agitation", "Akathisia worsened", "Recognise"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Highest metabolic risk?", "Clozapine/olanzapine.")}
${qa("Intern/MO", "Acute dystonia treatment?", "Anticholinergic (procyclidine/trihexyphenidyl).")}
${qa("Specialist", "Clozapine early cardiac risk?", "Myocarditis — troponin/CRP monitoring.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Clozapine monitoring guidelines systematic review (CNS Drugs 2023) (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s40263-023-01054-z.pdf" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-2">MHRA. Atypical antipsychotics drug safety update (via search summary). <a href="https://www.gov.uk/drug-safety-update/atypical-second-generation-antipsychotics" target="_blank" rel="noopener">MHRA</a></li>
<li id="ref-3">NICE QS102 statement 6. Monitoring antipsychotic side effects (via search summary). <a href="https://www.nice.org.uk/guidance/qs102/chapter/Quality-statement-6-Monitoring-for-side-effects-of-antipsychotic-medication" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Clozapine-unique effects, metabolic drugs, 12-week monitoring", "<span class='warn'>Search summary</span>", "MHRA/NICE/reviews"],["Full schedule, EPS/prolactin management", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "apaecalc"]], "qc")}
` }
]
});
