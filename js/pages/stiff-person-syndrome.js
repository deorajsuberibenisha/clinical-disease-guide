/* Stiff person syndrome (GAD antibody spectrum) — NEW (batch N-172, 22 Dec 2026). Related: autoimmune-encephalitis, epilepsy-adult, hereditary-ataxias, tetanus-adult, dm-adult, thyroid-adult, breast-cancer-adult, lung-cancer-adult, anxiety-adult, functional-neurological-disorder. Sources (search summaries): Dalakas MC. Stiff-person syndrome and GAD antibody-spectrum disorders (PMC9274902 / Neurotherapeutics 2022): spectrum includes cerebellar ataxia, autoimmune epilepsy, limbic encephalitis; very high serum GAD titres often with CSF intrathecal synthesis; low titres seen in type 1 diabetes; no gold standard test; GAD antibodies' pathogenicity unproven. Nat Rev Neurol 2020 review; PMC10525659: GABAergic drugs pillar of symptomatic treatment; benzodiazepine cognitive risks; original description excellent diazepam response. Paraneoplastic amphiphysin SPS with breast cancer/SCLC, GAD usually absent. EMG continuous motor unit activity, IVIG RCT evidence, baclofen, rituximab, falls, misdiagnosis as functional/anxiety recalled, marked. Calculator: spscheck. */
registerPage({
id: "stiff-person-syndrome",
title: "Stiff person syndrome (GAD antibody spectrum)",
subtitle: "Stiff person syndrome is a rare autoimmune disorder of central inhibitory (GABAergic) pathways. It causes fluctuating trunk and leg stiffness with painful spasms triggered by noise, touch or emotion, and patients often fear falling. Very high anti-GAD antibody titres support the diagnosis, and amphiphysin antibodies suggest a paraneoplastic cause (breast or small cell lung cancer). Treat with GABAergic drugs (diazepam, baclofen) and immunotherapy (IVIG).",
age: "Adults", specs: ["neuro","medicine"],
keywords: ["stiff person syndrome","stiff man syndrome","anti-GAD antibodies","GAD antibody spectrum","amphiphysin","progressive encephalomyelitis rigidity myoclonus","PERM","muscle stiffness spasms","glycine receptor antibody"],
related: ["autoimmune-encephalitis","epilepsy-adult","hereditary-ataxias","tetanus-adult","dm-adult","thyroid-adult","breast-cancer-adult","lung-cancer-adult","anxiety-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Very high anti-GAD titres (± CSF antibodies) support diagnosis;${r(1)} amphiphysin = paraneoplastic (breast, SCLC);${r(1)} GABAergic drugs are the symptomatic mainstay.${r(3)}</p>
<div class="glance">
<div><h4>Stiffness</h4><p>Trunk, legs.</p></div>
<div><h4>Spasms</h4><p>Startle-triggered.</p></div>
<div><h4>Antibody</h4><p>High-titre GAD.</p></div>
<div><h4>Cancer</h4><p>Amphiphysin.</p></div>
<div><h4>Drugs</h4><p>Diazepam, baclofen.</p></div>
<div><h4>Immune</h4><p>IVIG.</p></div>
</div>
${box("bt", "Bhutan note", `<p>GAD antibody testing is sent abroad; diazepam and baclofen are available locally ${LB.loc()}. Do not dismiss stiffness with fear of falling as anxiety or functional disorder without considering SPS ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often associated with type 1 diabetes, thyroid disease, vitiligo, pernicious anaemia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<ul><li>Axial and proximal leg rigidity, exaggerated lumbar lordosis.</li><li>Painful spasms triggered by noise, touch, emotion; task-specific phobia, falls.</li><li>Variants: stiff limb, PERM (with encephalomyelitis, myoclonus), cerebellar ataxia.${r(1)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria remain informal; antibody pathogenicity is debated.${r(1)}</p>
` },

{ id: "presentation", title: "Differential", html: `
<p>Tetanus, dystonia, Parkinsonism, spinal cord lesion, myotonia, functional neurological disorder, anxiety.</p>
` },

{ id: "ddx", title: "Investigations", html: `
<ul><li>Serum GAD65 antibody titre (very high); CSF GAD antibodies/oligoclonal bands.${r(1)}</li><li>Amphiphysin, glycine receptor antibodies; cancer screen if paraneoplastic suspected.</li><li>EMG: continuous motor unit activity in agonist and antagonist muscles ${LB.exp()}.</li><li>Glucose/HbA1c, thyroid tests, B12.</li></ul>
` },

{ id: "invest", title: "Diagnostic and differential factors", html: `
<p>GAD titres in SPS are usually much higher than in type 1 diabetes; a low titre is non-specific.${r(1)}</p>
` },

{ id: "staging", title: "SPS checker", html: `
<p>Tick features: the tool suggests probability and next steps.</p>
<div class="calc" data-calc="spscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Diazepam (titrated, often high dose), baclofen, gabapentin.${r(3)}</li><li>IVIG for disabling symptoms; rituximab/plasma exchange in refractory cases ${LB.exp()}.</li><li>Paraneoplastic: treat the tumour.</li><li>Physiotherapy, walking aids, fall prevention, psychological support.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("diazepam")}; ${dr("baclofen")}; ${dr("gabapentin")}; ${dr("ivig")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: benzodiazepine risks — specialist plan.</li><li>Surgery/anaesthesia: avoid abrupt benzodiazepine/baclofen withdrawal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman with T1DM, stiff back, falls with startle", "GAD titre, EMG — SPS"],["Stiffness + breast lump, GAD negative", "Amphiphysin; cancer work-up"],["Severe spasms, ICU", "IV benzodiazepines, exclude tetanus"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, fractures, respiratory compromise in spasms, sudden death (autonomic crises), benzodiazepine dependence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology; titrate drugs; monitor diabetes and autoimmune associations.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Axial stiffness + spasms", [F.s("GAD titre, EMG"), F.a, F.d("High-titre GAD?"), F.b([["Yes", F.e("SPS — diazepam/baclofen, IVIG")], ["No", F.e("Amphiphysin/glycine receptor Ab; cancer screen; other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it functional/anxiety", "Delay", "Test GAD, EMG"],["Low GAD titre = SPS", "Overdiagnosis", "Titre matters"],["Abrupt benzodiazepine stop", "Spasm crisis", "Taper"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Antibody most associated?", "Anti-GAD65.")}
${qa("Intern/MO", "First-line symptomatic drug?", "Diazepam.")}
${qa("Specialist", "Paraneoplastic antibody?", "Amphiphysin (breast cancer, SCLC).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Dalakas MC. Stiff-person syndrome and GAD antibody-spectrum disorders. Neurotherapeutics 2022 (PMC9274902) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9274902" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">GAD antibody spectrum review. Nat Rev Neurol 2020 (via search summary). <a href="https://www.nature.com/articles/s41582-020-0359-x.pdf" target="_blank" rel="noopener">Nat Rev Neurol</a></li>
<li id="ref-3">Treatment of stiff-person spectrum disorders (PMC10525659) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10525659" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Spectrum, titres, amphiphysin, GABAergic", "<span class='warn'>Search summary</span>", "Dalakas/PMC"],["EMG, IVIG, complications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "spscheck"]], "qc")}
` }
]
});
