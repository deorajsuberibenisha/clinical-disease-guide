/* Gait disorders in adults and older people: approach — NEW (batch N-239, 22 Dec 2026). Related: falls-older-adults, normal-pressure-hydrocephalus, parkinsons-adult, neuropathy-adult, cervical-spondylotic-myelopathy, hereditary-ataxias, muscle-weakness-approach, cord-compression-adult, stroke-adult, dementia-adult. Sources (search summaries): Nutt JG, Marsden CD, Thompson PD. Human walking and higher-level gait disorders, particularly in the elderly (Neurology 1993; PubMed 8437689): hierarchical lower/middle/higher-level classification, many gait disorders are balance disorders; Jahn K, et al. Gait disturbances in old age (Dtsch Arztebl 2010; PMC2872829): Nutt/Marsden classification in wide use; sensory ataxia from polyneuropathy, parkinsonism and frontal gait disorder from subcortical vascular encephalopathy/dementia are among the commonest neurological causes; Pirker W, Katzenschlager R. Gait disorders in adults and the elderly (Wien Klin Wochenschr 2017; PubMed 27770207): observation, history, physical, neurological and orthopaedic examination are basic steps. Prevalence, examination specifics, Romberg, TUG thresholds, investigations, treatment recalled, marked. Calculator: gaitcalc. */
registerPage({
id: "gait-disorder-adult",
title: "Gait disorders in adults and older people: approach",
subtitle: "Gait disorders affect about 1 in 3 people over 70 and are a major cause of falls, loss of independence and death. Most are multifactorial. The Nutt/Marsden hierarchy: Lower level: musculoskeletal (antalgic gait from arthritis, leg length difference) and peripheral sensory (sensory ataxia from neuropathy or B12 deficiency, vestibular, visual); Middle level: spastic (cord, stroke, cervical myelopathy), parkinsonian (shuffling, reduced arm swing, festination, freezing), cerebellar ataxia (wide-based, cannot tandem walk; alcohol, stroke, drugs such as phenytoin), choreic, and steppage gait from foot drop (peroneal palsy, L5 radiculopathy, neuropathy); Higher level: frontal gait disorder, \"magnetic\" gait (small-vessel cerebrovascular disease, normal pressure hydrocephalus, with dementia and urinary incontinence), cautious gait, and functional gait disorder; Examination: observe rising from a chair, gait initiation, step length and height, base, arm swing, turning, tandem walk, Romberg (positive in sensory ataxia, not cerebellar). Also tone, power, reflexes, plantar responses, sensation including vibration and proprioception, cerebellar signs, cognition, vision, feet, BP lying and standing, timed up-and-go (over 12–14 s means falls risk). Investigations by pattern: B12, glucose or HbA1c, TFT, U&E, Ca; MRI brain or cervical spine (myelopathy, NPH ventriculomegaly); nerve conduction studies. Treat causes: Levodopa trial for parkinsonism; B12 replacement; cervical decompression; NPH: CSF tap test, then shunt; Review and stop sedatives and drugs that cause ataxia or parkinsonism (antipsychotics, metoclopramide); Physiotherapy, strength and balance training, walking aids, footwear, foot-drop orthosis, cataract surgery; Falls prevention;",
age: "Adults and older people", specs: ["neuro","rehab","medicine"],
keywords: ["gait disorder","abnormal gait older adults","Nutt Marsden gait classification","sensory ataxia Romberg","cerebellar ataxia wide-based gait","parkinsonian shuffling gait","frontal gait disorder magnetic gait","normal pressure hydrocephalus triad","steppage gait foot drop","spastic gait cervical myelopathy","antalgic gait","timed up and go"],
related: ["falls-older-adults","normal-pressure-hydrocephalus","parkinsons-adult","neuropathy-adult","cervical-spondylotic-myelopathy","hereditary-ataxias","muscle-weakness-approach","cord-compression-adult","stroke-adult","dementia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Watch the patient walk and classify: antalgic, sensory ataxic (Romberg +), cerebellar (wide-based, no tandem), parkinsonian (shuffling, reduced arm swing), spastic, steppage (foot drop) or frontal/magnetic (NPH, small vessel disease); check B12, glucose, TFT; review drugs; physiotherapy and falls prevention for all.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Lower</h4><p>Joints, sensory.</p></div>
<div><h4>Middle</h4><p>Spastic, PD, ataxia.</p></div>
<div><h4>Higher</h4><p>Frontal, NPH.</p></div>
<div><h4>Romberg</h4><p>Sensory ataxia.</p></div>
<div><h4>Drugs</h4><p>Review.</p></div>
<div><h4>Rehab</h4><p>Physiotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Osteoarthritis of the knee, alcohol-related cerebellar and neuropathic gait, and post-stroke spasticity are common causes in Bhutan; physiotherapy is available at district hospitals; MRI only at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Observation is the key diagnostic step ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of musculoskeletal, sensory, motor or higher integrative systems.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Attribution of hierarchical classification (Nutt/Marsden vs Liston).${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Pattern recognition plus associated signs (tremor, spasticity, sensory loss, cognition).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Arthritis, neuropathy, B12, PD, stroke, myelopathy, NPH, cerebellar disease, functional.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>B12, glucose, TFT, U&amp;E.</li><li>MRI brain/spine, NCS by pattern.</li></ul>
` },

{ id: "staging", title: "Gait tool", html: `
<p>Tick findings: the tool suggests gait type and tests.</p>
<div class="calc" data-calc="gaitcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; drug review.${r(2,3)}</li><li>Physiotherapy, aids, falls prevention.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>levodopa trial in parkinsonism; ${dr("vitamin_b12")} for B12; ${dr("thiamine")} in alcohol use.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Very old: multifactorial, cautious gait.</li><li>Alcohol use: cerebellar and neuropathic.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Magnetic gait + incontinence + memory loss", "NPH — CT/MRI, tap test"],["Romberg +, low B12", "Replace B12 urgently"],["Hand clumsiness + spastic gait", "Cervical myelopathy — MRI spine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, fractures, immobility, dependence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Physiotherapy review; reassess falls risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Gait problem", [F.s("Observe gait, Romberg, neuro exam"), F.a, F.d("Focal neurological pattern?"), F.b([["Yes", F.e("Targeted imaging/tests")], ["No", F.e("Musculoskeletal, drugs, rehab")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it 'old age'", "Missed treatable cause", "Classify"],["Missing B12 deficiency", "Irreversible cord damage", "Check B12"],["Ignoring sedatives", "Falls", "Drug review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Romberg positive in?", "Sensory ataxia.")}
${qa("Intern/MO", "NPH triad?", "Gait, cognition, urinary incontinence.")}
${qa("Specialist", "Steppage gait cause?", "Foot drop (peroneal, L5, neuropathy).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Nutt JG, et al. Higher-level gait disorders (Neurology 1993) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/8437689/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Jahn K, et al. Gait disturbances in old age (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/2872829/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Pirker W, Katzenschlager R. Gait disorders in adults and the elderly (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/27770207/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, common causes, examination basis", "<span class='warn'>Search summary</span>", "Nutt/Jahn/Pirker"],["Romberg, TUG, investigations, treatment", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "gaitcalc"]], "qc")}
` }
]
});
