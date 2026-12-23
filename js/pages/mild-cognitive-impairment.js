/* Mild cognitive impairment — NEW (batch N-193, 22 Dec 2026). Related: dementia-adult, frontotemporal-dementia, depression-adult, delirium-adult, thyroid-adult, anaemia-adult, osa-adult, polypharmacy-deprescribing, parkinsons-adult, hearing-loss. Sources (search summaries): Petersen RC, et al. Practice guideline update summary: Mild cognitive impairment — AAN (Neurology 2018;90:126; PMC5772157; PubMed 29282327; AAN press release 1609; Cleveland Clinic co-author takeaways; MDedge; Healio; Medical News Today; Psychology Today): no high-quality evidence for pharmacologic treatment; clinicians may choose not to offer cholinesterase inhibitors, and if offered must discuss lack of evidence; twice-weekly exercise (Level B; two Class II 6-month studies); cognitive training Level C (insufficient evidence for individual strategies); assess for MCI with appropriate tools; evaluate for modifiable risk factors; serial assessment over time — patients may improve, remain stable or progress. Prevalence (6.7% 60–64 to 25.2% 80–84), cumulative 2-year dementia incidence 14.9% for &gt; 65, MoCA cut-off 26, blood tests (B12, TSH, glucose, calcium, renal, FBC), MRI, Lancet risk factors (hearing, hypertension), anti-amyloid antibodies (lecanemab/donanemab) for MCI due to AD in specialist settings recalled, marked. Calculator: mcicalc. */
registerPage({
id: "mild-cognitive-impairment",
title: "Mild cognitive impairment",
subtitle: "Mild cognitive impairment (MCI) is an objective decline in one or more cognitive domains, greater than expected for age, with largely preserved independence in daily activities. It affects about 6–7% of people in their 60s and up to 25% by 80–84. It is amnestic (often prodromal Alzheimer disease) or non-amnestic. Annual progression to dementia is about 5–15%, but many patients stay stable or improve. The 2018 AAN guideline advises assessment for MCI when memory concerns arise, a search for reversible causes (drugs, depression, sleep apnoea, B12, thyroid, alcohol), and regular exercise twice weekly (Level B). Cognitive training may help (Level C). Cholinesterase inhibitors are not proven: if offered, discuss the lack of evidence. Monitor cognition over time.",
age: "Adults > 60", specs: ["neuro","medicine","psych","rehab"],
keywords: ["mild cognitive impairment","MCI","memory complaints","amnestic MCI","prodromal Alzheimer","cognitive screening MoCA","subjective cognitive decline","exercise cognition","cognitive training","cholinesterase inhibitor MCI","reversible causes cognitive","dementia risk"],
related: ["dementia-adult","frontotemporal-dementia","depression-adult","delirium-adult","thyroid-adult","anaemia-adult","osa-adult","polypharmacy-deprescribing","parkinsons-adult","hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Twice-weekly exercise (Level B);${r(1)} no high-quality evidence for drugs — if offering cholinesterase inhibitors, discuss lack of evidence;${r(1,2)} monitor cognition over time — patients may improve, stay stable or progress.${r(1)}</p>
<div class="glance">
<div><h4>Define</h4><p>Function preserved.</p></div>
<div><h4>Screen</h4><p>MoCA.</p></div>
<div><h4>Reversible</h4><p>Drugs, mood, B12.</p></div>
<div><h4>Exercise</h4><p>2×/week.</p></div>
<div><h4>Drugs</h4><p>Not proven.</p></div>
<div><h4>Review</h4><p>Yearly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Memory complaints in older people are often attributed to ageing — screen with a short tool, check for depression, hearing loss, alcohol and anticholinergic drugs ${LB.loc()}. Encourage walking, social activities and community engagement; review annually at the BHU/hospital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Not all MCI progresses; about 14–38% revert to normal on follow-up ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Early neurodegeneration (Alzheimer, vascular, Lewy, FTD) or reversible contributors; cognitive reserve modifies expression.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of biomarkers and anti-amyloid therapies in MCI.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Forgetfulness for recent events, repeating questions, word-finding, executive slips; independence preserved (may need more effort).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Normal ageing, subjective cognitive decline, depression ("pseudodementia"), delirium, mild dementia, medication effects, sleep apnoea, hearing/vision impairment.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>History from informant; cognitive test (MoCA/ACE-III/MMSE).</li><li>Bloods: FBC, B12/folate, TSH, glucose, calcium, renal/liver function; syphilis/HIV if risk.</li><li>Brain imaging (CT/MRI); depression screen; medication review.</li></ul>
` },

{ id: "staging", title: "MCI tool", html: `
<p>Enter scores and tick features: the tool classifies and suggests steps.</p>
<div class="calc" data-calc="mcicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat reversible factors; deprescribe anticholinergics/sedatives.</li><li>Regular exercise twice weekly.${r(1)}</li><li>Cognitive training/stimulation; social engagement.${r(1)}</li><li>Manage vascular risk, hearing loss, sleep, mood.</li><li>Cholinesterase inhibitors not recommended routinely.${r(1)}</li><li>Plan ahead (finances, advance care planning); reassess yearly.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No approved routine drug; anti-amyloid antibodies only in specialist settings (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young onset (&lt; 65): specialist memory clinic.</li><li>Parkinson disease: PD-MCI common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["MoCA 23, independent, on oxybutynin", "Stop anticholinergic, retest"],["Low mood + memory complaints", "Treat depression, reassess"],["Family wants donepezil", "Explain lack of evidence"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progression to dementia, driving/financial risks, anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cognitive testing every 6–12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Memory concern", [F.s("Informant history, cognitive test"), F.a, F.d("Function preserved?"), F.b([["Yes", F.e("MCI: reversible causes, exercise, follow-up")], ["No", F.e("Dementia work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling MCI as dementia", "Distress", "Check function"],["Missing depression", "Treatable", "Screen"],["No follow-up", "Missed progression", "Review yearly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key difference from dementia?", "Preserved independence.")}
${qa("Intern/MO", "Recommended intervention?", "Exercise twice weekly.")}
${qa("Specialist", "AAN view on cholinesterase inhibitors?", "Not proven; discuss lack of evidence if offered.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Petersen RC, et al. AAN practice guideline update summary: MCI (PMC5772157) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5772157" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AAN press release: exercise recommended for MCI (via search summary). <a href="https://www.aan.com/PressRoom/Home/PressRelease/1609" target="_blank" rel="noopener">AAN</a></li>
<li id="ref-3">Cleveland Clinic. AAN guideline update on MCI: co-author takeaways (via search summary). <a href="https://consultqd.clevelandclinic.org/aan-guideline-update-on-mild-cognitive-impairment-a-co-author-shares-takeaways" target="_blank" rel="noopener">Cleveland Clinic</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Exercise, training, ChEI stance, serial assessment", "<span class='warn'>Search summary</span>", "AAN 2018"],["Prevalence, conversion, work-up", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mcicalc"]], "qc")}
` }
]
});
