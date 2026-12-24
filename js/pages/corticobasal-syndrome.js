/* Corticobasal syndrome (CBS) — NEW (batch N-322, 22 Dec 2026). Related: parkinsons-adult, progressive-supranuclear-palsy, frontotemporal-dementia, lewy-body-dementia, dementia-adult, falls-older-adults, palliative-care, oropharyngeal-dysphagia, multiple-system-atrophy, dystonia. Sources (search summaries): Armstrong MJ et al. Criteria for the diagnosis of corticobasal degeneration (Neurology 2013; PubMed 23359374 — probable/possible CBD; four phenotypes CBS, FBS, naPPA, PSPS; dementia recognised); validation studies (PMC4112495 — non-CBD CBS all met criteria; specificity limited); pathology series (Brain Comms — CBD 33.3%, PSP 29.2%, AD 12.5%). Clinical features, imaging, biomarkers, levodopa, symptomatic therapy, MDT, survival recalled, marked. Calculator: cbsyncalc. */
registerPage({
id: "corticobasal-syndrome",
title: "Corticobasal syndrome (CBS)",
subtitle: "An asymmetric atypical parkinsonian syndrome combining cortical signs (apraxia, cortical sensory loss, alien limb) with basal ganglia signs (rigidity, dystonia, myoclonus) (recalled). Onset is usually in the 60s. Pathology and criteria (via search summary; Armstrong 2013): CBS is one of four phenotypes of corticobasal degeneration (CBD), and dementia can be a presenting feature; Underlying pathology varies: CBD in about 33%, PSP in 29%, Alzheimer's disease in 13%; The criteria have limited specificity; Recalled: MRI shows asymmetric frontoparietal atrophy; Amyloid/tau biomarkers (CSF or PET) identify the Alzheimer's type; Poor or no levodopa response; trial levodopa anyway; Clonazepam or levetiracetam for myoclonus; botulinum toxin for dystonia; Physio, OT, SLT, falls and swallowing care, palliative planning; median survival 6–8 years;",
age: "Adults (50–70)", specs: ["neuro","rehab"],
keywords: ["corticobasal syndrome","corticobasal degeneration","asymmetric parkinsonism apraxia","alien limb phenomenon","cortical sensory loss","levodopa unresponsive rigidity","limb dystonia myoclonus","Armstrong criteria","tauopathy","Alzheimer pathology corticobasal","asymmetric parietal atrophy MRI","atypical parkinsonism"],
related: ["parkinsons-adult","progressive-supranuclear-palsy","frontotemporal-dementia","lewy-body-dementia","dementia-adult","falls-older-adults","palliative-care","oropharyngeal-dysphagia","multiple-system-atrophy","dystonia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A markedly asymmetric, levodopa-unresponsive stiff and clumsy limb with apraxia, cortical sensory loss, myoclonus or alien-limb behaviour suggests corticobasal syndrome — image (asymmetric frontoparietal atrophy), consider amyloid/tau biomarkers because Alzheimer's pathology causes some cases, trial levodopa, treat myoclonus and dystonia, and build a multidisciplinary and palliative plan.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Hallmark</h4><p>Asymmetric.</p></div>
<div><h4>Cortical</h4><p>Apraxia, alien limb.</p></div>
<div><h4>Basal</h4><p>Rigidity, dystonia.</p></div>
<div><h4>Levodopa</h4><p>Poor response.</p></div>
<div><h4>Pathology</h4><p>CBD, PSP, AD.</p></div>
<div><h4>Care</h4><p>MDT, palliative.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, neurology and MRI are at JDWNRH; biomarker testing is not available locally — focus on rehabilitation, family support and palliative planning ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 per 100 000, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>4-repeat tau or other proteinopathies in frontoparietal cortex and basal ganglia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Criteria specificity.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Clumsy limb, rigidity, dystonic posture, jerks, apraxia, language/behaviour change.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Parkinson's disease, PSP, stroke, tumour, CJD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI, DaT scan, CSF/PET amyloid-tau, cognitive testing.</li></ul>
` },

{ id: "staging", title: "CBS tool", html: `
<p>Enter features: the tool checks the pattern.</p>
<div class="calc" data-calc="cbsyncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptomatic; MDT; palliative.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>levodopa trial; clonazepam; ${dr("levetiracetam")}; botulinum toxin; ${dr("baclofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>AD biomarker positive: consider AD pathway.</li><li>Advanced: PEG discussion, advance care planning.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Parkinson's' unresponsive, one arm useless", "Reconsider CBS"],["Hand 'acting on its own'", "Alien limb — OT strategies"],["Rapid progression months", "Exclude CJD"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, dysphagia, aspiration, contractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology + rehab 3–6 monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Asymmetric parkinsonism + cortical signs", [F.s("MRI; levodopa trial"), F.a, F.d("Poor response + apraxia?"), F.b([["Yes", F.e("CBS: biomarkers, MDT")], ["No", F.e("PD/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Escalating levodopa endlessly", "Side effects", "Assess response"],["Missing CJD", "Wrong prognosis", "MRI DWI, EEG"],["No palliative plan", "Crisis care", "Early ACP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key feature?", "Asymmetry.")}
${qa("Intern/MO", "Unusual sign?", "Alien limb.")}
${qa("Specialist", "Commonest pathologies?", "CBD, PSP, AD.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Armstrong criteria for CBD (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23359374/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Validation of CBD criteria (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4112495/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">CBS pathology series (via search summary). <a href="https://academic.oup.com/braincomms/article/7341983" target="_blank" rel="noopener">Brain Comms</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, pathology", "<span class='warn'>Search summary</span>", "Armstrong/series"],["Treatment, survival", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cbsyncalc"]], "qc")}
` }
]
});
