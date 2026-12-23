/* Dementia with Lewy bodies — NEW (batch N-222, 22 Dec 2026). Related: dementia-adult, parkinsons-adult, frontotemporal-dementia, delirium-adult, antipsychotic-adverse-effects, older-people-health, frailty, syncope-adult, advance-care-planning, psychosis-adult. Sources (search summaries): McKeith IG, et al. Diagnosis and management of dementia with Lewy bodies: fourth consensus report of the DLB Consortium (Neurology 2017;89:88–100; PMC5496518; UCL/Cambridge/Macquarie/VUMC repository records); PMC6341685 table; PMC6987529: clinical features and biomarkers distinguished; core features visual hallucinations, fluctuations, parkinsonism (one or more of bradykinesia, rest tremor, rigidity) with increased weighting for REM sleep behaviour disorder and MIBG scintigraphy; probable DLB = ≥ 2 core features, or 1 core + indicative biomarker; possible = 1 core without biomarker or biomarker only; dementia essential; DLB when dementia before or concurrent with parkinsonism. Antipsychotic sensitivity, DaTscan, cholinesterase inhibitors, management recalled, marked. Calculator: dlbcalc. */
registerPage({
id: "lewy-body-dementia",
title: "Dementia with Lewy bodies",
subtitle: "Dementia with Lewy bodies (DLB) is the second commonest neurodegenerative dementia (about 5–10% of cases). It is caused by α-synuclein Lewy body pathology and is closely related to Parkinson's disease dementia (the \"one-year rule\": dementia before or within 1 year of parkinsonism means DLB). Diagnosis (4th DLB Consortium, McKeith 2017): progressive dementia, the essential feature, with early attention, executive and visuospatial deficits; memory may be relatively preserved early. Core clinical features: fluctuating cognition and alertness; recurrent well-formed visual hallucinations; REM sleep behaviour disorder (often years before); parkinsonism (bradykinesia, rest tremor or rigidity); Supportive features: severe sensitivity to antipsychotics, postural instability and falls, syncope, autonomic dysfunction, hypersomnia, hyposmia, delusions, depression and anxiety; Indicative biomarkers: reduced dopamine transporter uptake (DaTscan SPECT or PET), low uptake on MIBG myocardial scintigraphy, polysomnography-confirmed REM sleep without atonia; Probable DLB: ≥ 2 core features, or 1 core feature plus ≥ 1 indicative biomarker; Management: Cholinesterase inhibitors (rivastigmine, donepezil) help cognition, hallucinations and fluctuations, often more than in Alzheimer's; memantine is an alternative; Avoid typical antipsychotics and avoid haloperidol, which can cause severe, potentially fatal reactions. If unavoidable for distressing psychosis, use quetiapine or clozapine cautiously at low dose with specialist input; Levodopa for parkinsonism at the lowest effective dose (may worsen hallucinations); Treat RBD (melatonin, clonazepam with caution) and make the bedroom safe; Manage orthostatic hypotension (fluids, salt, stocking, midodrine or fludrocortisone), constipation and falls; Support carers and plan ahead;",
age: "Older adults", specs: ["neuro","psych","medicine"],
keywords: ["dementia with Lewy bodies","DLB","Lewy body dementia","visual hallucinations dementia","fluctuating cognition","REM sleep behaviour disorder","antipsychotic sensitivity","DaTscan","rivastigmine","Parkinson's disease dementia","McKeith criteria","alpha-synuclein"],
related: ["dementia-adult","parkinsons-adult","frontotemporal-dementia","delirium-adult","antipsychotic-adverse-effects","older-people-health","frailty","syncope-adult","psychosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">McKeith 2017: dementia plus core features — fluctuations, visual hallucinations, REM sleep behaviour disorder, parkinsonism; probable DLB with ≥ 2 core features (or 1 + biomarker); cholinesterase inhibitors help; avoid antipsychotics like haloperidol.${r(1,2)}</p>
<div class="glance">
<div><h4>Fluctuation</h4><p>Core.</p></div>
<div><h4>Hallucinations</h4><p>Visual, well-formed.</p></div>
<div><h4>RBD</h4><p>Acts out dreams.</p></div>
<div><h4>Parkinsonism</h4><p>Core.</p></div>
<div><h4>Treat</h4><p>Rivastigmine/donepezil.</p></div>
<div><h4>Avoid</h4><p>Haloperidol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Visual hallucinations in older people may be attributed to spiritual causes — ask about fluctuations, dream enactment and parkinsonism; never use haloperidol for agitation in suspected DLB ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>DLB is under-diagnosed and often mistaken for Alzheimer's or delirium ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cortical and brainstem α-synuclein Lewy bodies; cholinergic and dopaminergic deficits.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Core feature weighting (RBD upgraded 2017).${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fluctuations, hallucinations, RBD, parkinsonism, falls, autonomic failure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alzheimer's, PDD, delirium, Creutzfeldt–Jakob, vascular dementia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cognitive assessment, bloods (reversible causes), MRI.</li><li>DaTscan, polysomnography, MIBG where available.</li></ul>
` },

{ id: "staging", title: "DLB tool", html: `
<p>Tick features: the tool applies the 2017 criteria.</p>
<div class="calc" data-calc="dlbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cholinesterase inhibitor.</li><li>Avoid antipsychotics; cautious levodopa.</li><li>Autonomic, sleep, falls care; carer support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Rivastigmine, donepezil, memantine, quetiapine (cautious), melatonin (plain text); avoid ${dr("haloperidol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Hospital admission: delirium risk, flag antipsychotic sensitivity.</li><li>Anaesthesia: avoid dopamine antagonists (metoclopramide).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Agitated DLB patient in ED", "Non-drug measures; avoid haloperidol"],["Hallucinations on levodopa", "Reduce levodopa, add ChEI"],["Dizziness on donepezil", "Bradycardia — check ECG"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, aspiration, neuroleptic reactions, rapid decline.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular memory/neurology review; advance care planning.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dementia with hallucinations", [F.s("Check core features"), F.a, F.d("≥ 2 core (or 1 + biomarker)?"), F.b([["Yes", F.e("Probable DLB — ChEI, avoid antipsychotics")], ["No", F.e("Possible DLB / other dementia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Haloperidol for hallucinations", "Severe reactions", "Avoid"],["Labelling fluctuations as delirium only", "Missed DLB", "Look for pattern"],["Ignoring RBD history", "Missed clue", "Ask bed partner"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Core features?", "Fluctuation, visual hallucinations, RBD, parkinsonism.")}
${qa("Intern/MO", "Drug to avoid?", "Haloperidol/typical antipsychotics.")}
${qa("Specialist", "One-year rule?", "Dementia before/within 1 year of parkinsonism = DLB.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">McKeith IG, et al. Fourth consensus report of the DLB Consortium (Neurology 2017) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5496518" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">DLB consensus report repository record (Cambridge) (via search summary). <a href="https://www.repository.cam.ac.uk/handle/1810/264965" target="_blank" rel="noopener">Cambridge</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Core features, probable/possible criteria", "<span class='warn'>Search summary</span>", "McKeith 2017"],["Supportive features, biomarkers, management", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dlbcalc"]], "qc")}
` }
]
});
