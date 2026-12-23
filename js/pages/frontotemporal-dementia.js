/* Frontotemporal dementia — NEW (batch N-193, 22 Dec 2026). Related: dementia-adult, mild-cognitive-impairment, mnd-adult, progressive-supranuclear-palsy, parkinsons-adult, bipolar-adult, psychosis-adult, depression-adult, palliative-care, ocd-adult. Sources (search summaries): Treatment of bvFTD: narrative review (PMC8485641, table 3): most AD drugs not effective — cholinesterase inhibitors and memantine should be avoided; citalopram, rivastigmine, paroxetine, trazodone reduced symptoms in systematic review (trazodone greatest NPI reduction); ERN-RND expert consensus on pharmacotherapy for behavioural manifestations in FTD (2024; PMC11555005): SSRIs for perseverative somatic complaints, rigidity, hyperphagia, loss of empathy, impulsivity; trazodone for motor unrest; antipsychotic EPS risk and black box warning; expert survey 2024 (PubMed 39607834) atypical antipsychotics 35.1%, SSRIs 31.2%; no consensus, awaiting disease-modifying treatment. Other reviews (PMC5761910; PMC9578563; J Neuropsychiatry 2021; DZNE 2025; UMC Utrecht). Rascovsky 2011 criteria (≥ 3 of 6: disinhibition, apathy, loss of empathy, perseverative/compulsive, hyperorality, dysexecutive profile), Gorno-Tempini PPA variants, genetics, MRI/FDG-PET frontotemporal atrophy, psychiatric misdiagnosis, survival 6–11 years recalled, marked. Calculator: ftdcalc. */
registerPage({
id: "frontotemporal-dementia",
title: "Frontotemporal dementia",
subtitle: "Frontotemporal dementia (FTD) is the second commonest young-onset dementia (onset usually 45–65), from frontal and temporal lobe degeneration (tau, TDP-43 or FUS pathology). About 30–40% are familial (C9orf72, GRN, MAPT). Behavioural-variant FTD (Rascovsky criteria) causes disinhibition, apathy, loss of empathy, compulsive or ritual behaviours, hyperorality and executive dysfunction, with memory relatively spared early. Primary progressive aphasias are semantic or non-fluent variants. It overlaps with motor neurone disease, PSP and corticobasal syndrome. Management is supportive, with no disease-modifying drug. SSRIs and trazodone can help behaviours (ERN-RND 2024 consensus). Cholinesterase inhibitors and memantine are ineffective and should be avoided. Use antipsychotics cautiously. Provide caregiver support, speech therapy, safety and legal planning, and genetic counselling.",
age: "Usually 45–65 years", specs: ["neuro","psych","medicine"],
keywords: ["frontotemporal dementia","FTD","behavioural variant FTD","bvFTD","primary progressive aphasia","semantic dementia","disinhibition apathy","young onset dementia","C9orf72","Rascovsky criteria","FTD-MND","trazodone SSRI FTD"],
related: ["dementia-adult","mild-cognitive-impairment","mnd-adult","progressive-supranuclear-palsy","parkinsons-adult","bipolar-adult","psychosis-adult","depression-adult","palliative-care","ocd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Cholinesterase inhibitors and memantine ineffective — avoid;${r(1)} SSRIs for compulsions, hyperphagia, impulsivity; trazodone for agitation;${r(2)} antipsychotics carry EPS risk and warnings.${r(2,3)}</p>
<div class="glance">
<div><h4>Age</h4><p>45–65.</p></div>
<div><h4>Behaviour</h4><p>Disinhibition, apathy.</p></div>
<div><h4>Language</h4><p>PPA variants.</p></div>
<div><h4>Image</h4><p>Frontotemporal atrophy.</p></div>
<div><h4>Drugs</h4><p>SSRI, trazodone.</p></div>
<div><h4>Avoid</h4><p>ChEI, memantine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>A middle-aged person with new personality change, socially inappropriate behaviour or compulsions may be mislabelled as psychiatric illness or alcohol misuse — consider FTD and refer to neurology/psychiatry at JDWNRH ${LB.loc()}. Families need support and guidance about finances, driving and safety ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~15–22 per 100 000 aged 45–64; median survival 6–11 years from onset ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Frontotemporal lobar degeneration with tau, TDP-43 or FUS inclusions; C9orf72 repeat expansion links FTD and MND.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Antipsychotic use and SSRI choice; lack of RCT evidence.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>bvFTD: disinhibition, apathy, loss of empathy, compulsions, sweet food craving/hyperorality, executive dysfunction, poor insight. PPA: semantic (loss of word meaning) or non-fluent/agrammatic speech. MND signs in some.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alzheimer disease (frontal variant), late-onset bipolar/psychosis, depression, alcohol-related brain damage, tumour, Huntington disease, "phenocopy" syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Collateral history; cognitive testing (ACE-III, executive tests).</li><li>MRI (frontal/anterior temporal atrophy); FDG-PET if unclear.</li><li>Bloods as dementia screen; genetic testing if family history; EMG if MND suspected.</li></ul>
` },

{ id: "staging", title: "FTD tool", html: `
<p>Tick features: the tool applies simplified Rascovsky criteria.</p>
<div class="calc" data-calc="ftdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Diagnosis disclosure, education and caregiver support.</li><li>SSRIs for compulsions, disinhibition, hyperphagia; trazodone for agitation/sleep.${r(2)}</li><li>Avoid cholinesterase inhibitors and memantine.${r(1)}</li><li>Antipsychotics only for severe risk, low dose, monitor EPS.${r(2)}</li><li>Speech and language therapy (PPA), OT, structured routine, diet supervision.</li><li>Legal/financial planning, driving cessation, advance care planning.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("fluoxetine")}; ${dr("risperidone")}; ${dr("olanzapine")} (caution); citalopram, sertraline, trazodone (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>FTD-MND: shorter survival; respiratory and swallowing care.</li><li>Genetic families: counselling for relatives.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["55-year-old, shoplifting, binge eating sweets", "Consider bvFTD: MRI, neuro referral"],["Agitation in bvFTD", "Trazodone; environmental strategies"],["Patient on donepezil worsening", "Stop ChEI"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Risky behaviours, financial loss, carer burnout, aspiration, falls, death from infection/MND.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly neurology/psychiatry; carer review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Midlife behaviour/language change", [F.s("Collateral, cognition, MRI"), F.a, F.d("bvFTD/PPA criteria?"), F.b([["Yes", F.e("Support, SSRI/trazodone, avoid ChEI")], ["No", F.e("Psychiatric/other work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing midlife crisis/psychiatric illness", "Delay", "Consider FTD"],["Prescribing donepezil", "May worsen", "Avoid"],["Relying on MMSE", "Normal early", "Executive tests"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical age?", "45–65.")}
${qa("Intern/MO", "Drugs to avoid?", "Cholinesterase inhibitors and memantine.")}
${qa("Specialist", "Gene linking FTD and MND?", "C9orf72.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Treatment of the behavioural variant of FTD: narrative review (PMC8485641) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8485641/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ERN-RND expert consensus: pharmacotherapy for behaviour in FTD (PMC11555005) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11555005/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Expert survey on FTD pharmacotherapy (PubMed 39607834) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39607834/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SSRI/trazodone, avoid ChEI/memantine, antipsychotic risk", "<span class='warn'>Search summary</span>", "Reviews/ERN-RND"],["Rascovsky criteria, genetics, survival", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ftdcalc"]], "qc")}
` }
]
});
