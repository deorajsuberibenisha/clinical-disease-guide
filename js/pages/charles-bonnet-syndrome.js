/* Charles Bonnet syndrome (visual hallucinations with sight loss) — NEW (batch N-305, 22 Dec 2026). Related: macular-degeneration, low-vision, glaucoma, diabetic-retinopathy, lewy-body-dementia, delirium-adult, psychosis-adult, dementia-adult, visual-field-defects, cataract. Sources (search summaries): StatPearls NBK585133 (education, reassurance and visual optimisation foundation; medicines for severe distress); review PMC8330457 (11–15% prevalence; forewarning and pre-emptive questioning; may take years to subside); veterans study (knowledge reassuring); prevalence range reviews (0.4–30%; 1 in 5 low-vision patients). Coping techniques, drug classes, aetiology list recalled, marked. Calculator: cbscalc. */
registerPage({
id: "charles-bonnet-syndrome",
title: "Charles Bonnet syndrome (visual hallucinations with sight loss)",
subtitle: "Simple or complex visual hallucinations (patterns, faces, people, buildings) in cognitively normal people with sight loss (via search summary). Prevalence (via search summary): 11–15% of people with sight loss (range 0.4–30%); risk rises with worse acuity. It is underdiagnosed because patients fear being thought \"mad\". Features (recalled): Insight is preserved; no other sensory modality is involved; Seen with AMD, glaucoma, diabetic retinopathy, cataract and other causes of sight loss; It may persist for years (via search summary); Management (via search summary): education, reassurance and forewarning, plus asking about it in everyone with sight loss; optimise vision (cataract surgery, low-vision aids). Medicines only for severe distress (recalled: antipsychotics, antiepileptics or SSRIs have limited evidence). Coping tips (recalled): change lighting, blink or move the eyes, look away. Exclude delirium, dementia (especially Lewy body), psychosis, migraine, seizures, drugs and posterior circulation stroke.",
age: "Mainly older adults with sight loss", specs: ["eye","psych","medicine"],
keywords: ["Charles Bonnet syndrome","visual hallucinations sight loss","macular degeneration hallucinations","insight preserved hallucinations","elderly visual hallucinations not dementia","reassurance education hallucinations","low vision hallucinations","complex visual hallucinations faces","underdiagnosed fear of madness","eye movements lighting coping","differential Lewy body delirium","glaucoma hallucinations"],
related: ["macular-degeneration","low-vision","glaucoma","diabetic-retinopathy","lewy-body-dementia","delirium-adult","psychosis-adult","dementia-adult","visual-field-defects","cataract"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older person with sight loss who sees vivid patterns, faces or figures but knows they aren't real most likely has Charles Bonnet syndrome — ask about it routinely (patients rarely volunteer it), reassure that it is the brain's response to sight loss and not mental illness, optimise vision, teach coping tricks, and exclude delirium, dementia or psychosis if insight is lost or other senses are involved.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Sight loss.</p></div>
<div><h4>Prevalence</h4><p>11–15%.</p></div>
<div><h4>Insight</h4><p>Preserved.</p></div>
<div><h4>Key</h4><p>Ask &amp; reassure.</p></div>
<div><h4>Vision</h4><p>Optimise.</p></div>
<div><h4>Exclude</h4><p>Delirium, dementia.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, many elderly people with cataract or glaucoma may experience hallucinations without telling anyone — ask gently during eye camps and clinics, and explain it is not a spiritual or mental illness ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common, underreported ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Deafferentation — visual cortex hyperexcitability after reduced input.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic criteria; medication role.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Formed or unformed images, often lilliputian; silent; insight intact.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Delirium, Lewy body dementia, psychosis, migraine aura, occipital seizures, drug effects (levodopa).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Eye exam, cognition screen; neuroimaging only if atypical.</li></ul>
` },

{ id: "staging", title: "CBS check tool", html: `
<p>Tick features: the tool rates likelihood and red flags.</p>
<div class="calc" data-calc="cbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain, reassure, optimise vision, coping strategies.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Rarely needed; specialist only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Recent sudden sight loss: hallucinations common early.</li><li>People living alone: distress — support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["AMD patient sees faces, knows unreal", "Reassure; CBS"],["Hallucinations + confusion", "Delirium screen"],["Hallucinations + parkinsonism + fluctuating cognition", "Lewy body dementia"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Anxiety, social withdrawal, fear of dementia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Low-vision services; support groups.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Visual hallucinations in older adult", [F.s("Sight loss? Insight? Other senses?"), F.a, F.d("Sight loss + insight + visual only?"), F.b([["Yes", F.e("CBS — reassure")], ["No", F.e("Delirium/dementia/psychosis work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Starting antipsychotics", "Harm", "Reassure first"],["Not asking", "Silent distress", "Ask routinely"],["Labelling as dementia", "Stigma", "Check insight/cognition"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Insight?", "Preserved.")}
${qa("Intern/MO", "First-line management?", "Education and reassurance.")}
${qa("Specialist", "Mechanism?", "Deafferentation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Charles Bonnet syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK585133/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">CBS review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8330457/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">CBS prevalence review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5131689/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, management", "<span class='warn'>Search summary</span>", "Reviews"],["Coping, drug classes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cbscalc"]], "qc")}
` }
]
});
