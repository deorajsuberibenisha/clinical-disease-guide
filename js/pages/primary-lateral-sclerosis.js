/* Primary lateral sclerosis (PLS) — NEW (batch N-333, 22 Dec 2026). Related: mnd-adult, hereditary-spastic-paraplegia, cervical-spondylotic-myelopathy, ms-adult, spasticity-management, spinal-bulbar-muscular-atrophy, transverse-myelitis, aphasia-dysarthria, falls-older-adults, vitamin-b12-deficiency. Sources (search summaries): Turner MR et al. Primary lateral sclerosis: consensus diagnostic criteria (J Neurol Neurosurg Psychiatry 2020; PMC7147236 — age ≥ 25; ≥ 2 years progressive UMN symptoms; UMN signs ≥ 2 of 3 regions; no unexplained sensory symptoms; no active LMN degeneration; earlier diagnosis aim; clinical diagnosis after excluding mimics). Clinical evolution, 4-year LMN window, prognosis, specific exclusions, management recalled, marked. Calculator: plscalc. */
registerPage({
id: "primary-lateral-sclerosis",
title: "Primary lateral sclerosis (PLS)",
subtitle: "A rare, slowly progressive upper motor neuron disorder (via search summary). 2020 consensus criteria (via search summary): Age ≥ 25; Progressive UMN symptoms for at least 2 years; UMN signs in at least 2 of 3 regions (legs, arms, bulbar); No unexplained sensory symptoms and no active LMN degeneration; Structural, metabolic and neurodegenerative mimics excluded; Recalled: Typically starts in the legs with spastic gait, then arms and pseudobulbar features (dysarthria, emotional lability); Some cases develop LMN signs within ~4 years, i.e. UMN-predominant ALS; Survival is much longer than ALS; Exclusions: MRI brain and spine, B12, copper, HIV, HTLV-1, VLCFA, hereditary spastic paraplegia genes; Management: spasticity drugs, physiotherapy, SLT; riluzole is not proven;",
age: "Adults (50s)", specs: ["neuro","rehab"],
keywords: ["primary lateral sclerosis","upper motor neuron disease","spastic paraparesis adult","PLS consensus criteria 2020","pseudobulbar affect","UMN predominant ALS","hereditary spastic paraplegia mimic","spasticity baclofen","slowly progressive spastic gait","EMG lower motor neuron","cervical myelopathy mimic","B12 copper HTLV exclusion"],
related: ["mnd-adult","hereditary-spastic-paraplegia","cervical-spondylotic-myelopathy","ms-adult","spasticity-management","spinal-bulbar-muscular-atrophy","transverse-myelitis","aphasia-dysarthria","falls-older-adults","vitamin-b12-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult with slowly worsening stiffness and spastic weakness of the legs over years — later arms and speech — with brisk reflexes but no wasting, fasciculations or sensory loss may have primary lateral sclerosis: exclude myelopathy, MS, B12/copper deficiency, HTLV and hereditary spastic paraplegia, apply the 2020 criteria (≥ 2 years, ≥ 2 regions), watch EMG for LMN signs (ALS), and treat spasticity.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Signs</h4><p>UMN only.</p></div>
<div><h4>Start</h4><p>Legs.</p></div>
<div><h4>Criteria</h4><p>≥ 2 y, 2 regions.</p></div>
<div><h4>Exclude</h4><p>Mimics.</p></div>
<div><h4>Watch</h4><p>LMN → ALS.</p></div>
<div><h4>Treat</h4><p>Spasticity.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI and B12 testing are available at JDWNRH; HTLV and genetic tests may need referral; cervical myelopathy is a far commoner cause of spastic legs ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>&lt; 5% of motor neuron disease (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Degeneration of corticospinal and corticobulbar neurons; TDP-43 pathology in many.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Time threshold for diagnosis.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Spastic gait, stiffness, hyperreflexia, Babinski, dysarthria, emotional lability, urgency.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cervical myelopathy, MS, HSP, B12/copper deficiency, HTLV myelopathy, adrenomyeloneuropathy, ALS.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI brain/spine, EMG, B12, copper, HIV, HTLV, VLCFA, genetics.</li></ul>
` },

{ id: "staging", title: "PLS tool", html: `
<p>Enter details: the tool checks consensus criteria.</p>
<div class="calc" data-calc="plscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptomatic; rehabilitation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("baclofen")}; tizanidine; botulinum toxin for focal spasticity.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Falls risk: physiotherapy, aids.</li><li>Pseudobulbar affect: counselling, specialist drugs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Spastic legs, 1 year", "Too early — reassess; exclude mimics"],["New fasciculations on EMG", "Reconsider ALS"],["Severe spasticity", "Baclofen, botulinum"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, contractures, dysphagia (late), depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology 6–12 monthly; EMG if new wasting.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Progressive spastic paraparesis", [F.s("MRI spine/brain, bloods"), F.a, F.d("Mimic found?"), F.b([["Yes", F.e("Treat cause")], ["No", F.e("PLS criteria; EMG; spasticity care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No spine MRI", "Missed myelopathy", "Image"],["No B12/copper", "Missed treatable", "Check"],["Telling ALS prognosis", "Distress", "Explain slower course"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Neuron type?", "Upper motor neuron.")}
${qa("Intern/MO", "Must exclude first?", "Cervical myelopathy.")}
${qa("Specialist", "Minimum duration (2020)?", "2 years.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PLS consensus criteria (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7147236/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">PLS consensus (Oxford record) (via search summary). <a href="https://www.ndcn.ox.ac.uk/team/martin-turner/publication_modal/1087211" target="_blank" rel="noopener">Oxford</a></li>
<li id="ref-3">PLS consensus (Utrecht record) (via search summary). <a href="https://dspace.library.uu.nl/handle/1874/439416" target="_blank" rel="noopener">Utrecht</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria", "<span class='warn'>Search summary</span>", "2020 consensus"],["Course, management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "plscalc"]], "qc")}
` }
]
});
