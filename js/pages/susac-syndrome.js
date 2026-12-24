/* Susac syndrome — NEW (batch N-297, 22 Dec 2026). Related: ms-adult, adem-mogad, retinal-artery-occlusion, sudden-sensorineural-hearing-loss, hearing-loss, vasculitis-adult, autoimmune-encephalitis, headache-adult, dementia-adult, psychosis-adult. Sources (search summaries): PMC7746245 / Dick (UCL) Update on Susac's Syndrome (immune endotheliopathy, young women, triad evolves over weeks–months); PubMed 35136969 (13–30% full triad at first evaluation; diagnosis by MRI, fluorescein angiography, audiometry; aggressive early immunosuppression); Brain 2022 review; EyeWiki Susac (high-dose steroids + cyclophosphamide/rituximab acute; don't wait for triad); PMC6325654 (steroids, cyclophosphamide, IVIG, PLEX, rituximab); late diagnosis → dementia, blindness, deafness. Corpus callosum snowballs, Gass plaques, Consortium criteria, aspirin recalled, marked. Calculator: susaccalc. */
registerPage({
id: "susac-syndrome",
title: "Susac syndrome",
subtitle: "A rare immune-mediated endotheliopathy affecting precapillary arterioles of the brain, retina and inner ear, mainly in young women aged 20–40 (via search summary). Triad: Encephalopathy: headache, confusion, memory loss, psychiatric change; Branch retinal artery occlusions (BRAO): visual field defects; fluorescein angiography shows arterial wall hyperfluorescence and Gass plaques (recalled); Sensorineural hearing loss: low-to-mid frequency, with tinnitus and vertigo; Only 13–30% have the full triad at presentation, so the diagnosis is often delayed (via search summary). Do not wait for the full triad. MRI (recalled): central corpus callosum \"snowball\" lesions (pathognomonic; later \"punched-out\" holes), plus deep grey matter and leptomeningeal enhancement. Can mimic MS or ADEM. Diagnosis: brain MRI, retinal fluorescein angiography and audiometry (via search summary). The European Susac Consortium criteria (2016) allow a definite diagnosis with all three features (recalled). Treatment (via search summary): evidence is anecdotal, with no standard guideline. Early, aggressive immunosuppression: High-dose glucocorticoids (IV methylprednisolone, then oral taper); IVIG; Rapid-acting agents for severe disease (cyclophosphamide or rituximab); Maintenance with mycophenolate or azathioprine; Aspirin is often added (recalled); Delay risks irreversible dementia, blindness and deafness. Hearing aids or cochlear implants for hearing loss.",
age: "Young adults (women 20–40)", specs: ["neuro","eye","ent"],
keywords: ["Susac syndrome","branch retinal artery occlusion young woman","encephalopathy hearing loss retinal triad","corpus callosum snowball lesions","immune-mediated endotheliopathy","fluorescein angiography Gass plaques","low frequency sensorineural hearing loss","MS mimic MRI","early aggressive immunosuppression","IVIG methylprednisolone rituximab cyclophosphamide","European Susac Consortium criteria","young woman confusion headache visual field loss"],
related: ["ms-adult","adem-mogad","retinal-artery-occlusion","sudden-sensorineural-hearing-loss","hearing-loss","vasculitis-adult","autoimmune-encephalitis","headache-adult","dementia-adult","psychosis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young woman with headache and confusion, visual field loss from branch retinal artery occlusions and low-frequency hearing loss has Susac syndrome — MRI shows central corpus callosum "snowball" lesions; confirm with fluorescein angiography and audiometry, and start early aggressive immunosuppression (IV steroids, IVIG ± cyclophosphamide or rituximab) without waiting for the full triad.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Brain</h4><p>Encephalopathy.</p></div>
<div><h4>Eye</h4><p>BRAO.</p></div>
<div><h4>Ear</h4><p>SNHL.</p></div>
<div><h4>MRI</h4><p>Callosal snowballs.</p></div>
<div><h4>Triad</h4><p>13–30% at onset.</p></div>
<div><h4>Treat</h4><p>Early, aggressive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, fluorescein angiography and MRI are available at JDWNRH; a young adult with BRAO and hearing loss needs urgent neurology and ophthalmology review — high-dose steroids can begin locally while referral for advanced immunotherapy is arranged ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, under-recognised, treatable ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CD8 T-cell-mediated endothelial injury → microinfarcts.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of second-line agent.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, cognitive change, psychiatric features, scotomas, hearing loss, vertigo.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>MS, ADEM, CNS vasculitis, SLE, migraine, antiphospholipid syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI with sagittal FLAIR, fluorescein angiography, audiometry, CSF (raised protein), autoimmune screen.</li></ul>
` },

{ id: "staging", title: "Susac assessment tool", html: `
<p>Tick features: the tool checks criteria and urgency.</p>
<div class="calc" data-calc="susaccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Steroids, IVIG, cyclophosphamide/rituximab, maintenance.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("ivig")}; ${dr("aspirin")}; cyclophosphamide; rituximab; mycophenolate.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: flares reported.</li><li>Children: rare.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Atypical MS' with hearing loss", "Sagittal FLAIR + FA"],["BRAO in a 28-year-old", "Look for Susac — audiometry, MRI"],["Relapse on taper", "Escalate (rituximab/cyclophosphamide)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dementia, blindness, deafness, steroid toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial MRI, FA, audiometry.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young adult with BRAO or callosal lesions", [F.s("MRI + FA + audiometry"), F.a, F.d("Two or more triad elements?"), F.b([["Yes", F.e("Susac — immunosuppression now")], ["No", F.e("Monitor; consider alternatives")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as MS", "Wrong drugs", "Callosal centre lesions"],["Waiting for triad", "Irreversible damage", "Treat early"],["No audiometry", "Missed", "Test"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Triad?", "Encephalopathy, BRAO, hearing loss.")}
${qa("Intern/MO", "MRI sign?", "Corpus callosum snowballs.")}
${qa("Specialist", "Why treat early?", "Irreversible sequelae.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Susac syndrome review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7746245/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Susac syndrome: challenges in diagnosis and treatment (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/35136969/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">EyeWiki. Susac syndrome (via search summary). <a href="https://eyewiki.aao.org/Susac_Syndrome" target="_blank" rel="noopener">EyeWiki</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Triad, diagnosis, treatment", "<span class='warn'>Search summary</span>", "Reviews, EyeWiki"],["MRI signs, criteria, aspirin", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "susaccalc"]], "qc")}
` }
]
});
