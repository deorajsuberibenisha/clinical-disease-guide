/* Late-life psychosis (very-late-onset schizophrenia-like psychosis) — NEW (batch N-333, 22 Dec 2026). Related: psychosis-adult, schizophrenia, delirium-adult, dementia-adult, lewy-body-dementia, bpsd-dementia, charles-bonnet-syndrome, hearing-loss, antipsychotic-adverse-effects, older-people-health. Sources (search summaries): International Late-Onset Schizophrenia Group consensus (Am J Psychiatry 2000 — VLOSLP onset > 60); Current Psychiatry review (female:male 2.2–22.5:1; hearing/vision loss; about half antipsychotic dose; few RCTs); PMC6796200 (adverse effects, very high TD risk); Int Psychogeriatr 2023 overview; systematic review of LOP/VLOSLP. Phenomenology, exclusions, sensory correction, specific drugs, dementia antipsychotic risk and later dementia recalled, marked. Calculator: llpcalc. */
registerPage({
id: "late-life-psychosis",
title: "Late-life psychosis (very-late-onset schizophrenia-like psychosis)",
subtitle: "Psychosis that first appears in older age (via search summary). Very-late-onset schizophrenia-like psychosis (VLOSLP) is defined by onset after 60 (via search summary): Strong female predominance; Associated with hearing and visual impairment; Responds to about half the antipsychotic dose used in younger adults; High tardive dyskinesia risk; few trials; Recalled: Persecutory \"partition\" delusions (neighbours entering the home) and auditory hallucinations; personality and cognition preserved; no formal thought disorder; First exclude delirium, dementia (Lewy body, Alzheimer's), depression with psychosis, drugs (dopaminergic, steroids, anticholinergics), alcohol and medical causes; Correct hearing and vision; Low-dose risperidone or amisulpride with monitoring; antipsychotics raise stroke and mortality risk in dementia; Higher later dementia risk;",
age: "Older adults (60+); women", specs: ["psych","medicine"],
keywords: ["late onset psychosis","very late onset schizophrenia like psychosis","paraphrenia","persecutory delusions elderly","partition delusions","hearing impairment psychosis","psychosis in dementia","Lewy body hallucinations","low dose antipsychotic elderly","tardive dyskinesia older adults","delirium versus psychosis","antipsychotic stroke risk dementia"],
related: ["psychosis-adult","schizophrenia","delirium-adult","dementia-adult","lewy-body-dementia","bpsd-dementia","charles-bonnet-syndrome","hearing-loss","antipsychotic-adverse-effects","older-people-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">New persecutory delusions or hallucinations in someone over 60 need a careful search for delirium, dementia (especially Lewy body), depression, drugs and medical illness before diagnosing very-late-onset schizophrenia-like psychosis — then correct hearing and vision, build trust, and use the lowest effective antipsychotic dose (about half the usual adult dose), monitoring for falls, movement side effects and cognitive decline.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Onset</h4><p>&gt; 60.</p></div>
<div><h4>Who</h4><p>Women.</p></div>
<div><h4>Exclude</h4><p>Delirium, dementia.</p></div>
<div><h4>Fix</h4><p>Hearing, vision.</p></div>
<div><h4>Dose</h4><p>Half usual.</p></div>
<div><h4>Watch</h4><p>TD, cognition.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, older adults with new psychosis can be assessed at the JDWNRH psychiatry department; hearing aids and cataract surgery may reduce symptoms; involve family ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~0.1–0.5% of over-65s (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sensory deprivation, social isolation, subtle neurodegeneration, cerebrovascular disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of sensory deficits.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Persecutory delusions, auditory hallucinations, preserved personality.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Delirium, DLB, Alzheimer's, psychotic depression, Charles Bonnet, drugs.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cognitive testing, FBC, U&E, calcium, TFT, B12, glucose, urine, drug review, CT/MRI brain, hearing/vision tests.</li></ul>
` },

{ id: "staging", title: "Late-life psychosis tool", html: `
<p>Enter details: the tool flags alternative causes.</p>
<div class="calc" data-calc="llpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Exclude causes; low-dose antipsychotic; psychosocial.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("risperidone")} low dose; amisulpride; avoid typical agents; review anticholinergics.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Lewy body dementia: severe antipsychotic sensitivity.</li><li>Parkinson's: review dopaminergic drugs.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Hallucinations + fluctuations + parkinsonism", "Suspect DLB — avoid antipsychotics"],["Sudden onset, confused", "Delirium workup"],["Deaf woman, neighbour delusions", "Hearing aid; low-dose antipsychotic"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, TD, stroke risk, social conflict, later dementia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly early; annual cognitive review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("New psychosis > 60 years", [F.s("Exclude delirium, dementia, drugs"), F.a, F.d("Primary psychosis?"), F.b([["Yes", F.e("Sensory correction + low-dose antipsychotic")], ["No", F.e("Treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Full adult dose", "Side effects", "Halve dose"],["Missing DLB", "Severe reaction", "Ask about fluctuations"],["Ignoring deafness", "Worse symptoms", "Hearing aids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "VLOSLP onset?", "After 60.")}
${qa("Intern/MO", "Must exclude?", "Delirium and dementia.")}
${qa("Specialist", "Dose principle?", "About half usual dose.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">International consensus on late-onset schizophrenia (via search summary). <a href="https://ajp.psychiatryonline.org/doi/10.1176/appi.ajp.157.2.172" target="_blank" rel="noopener">AJP</a></li>
<li id="ref-2">Late-onset schizophrenia review (via search summary). <a href="https://www.mdedge.com/currentpsychiatry/article/59680/schizophrenia-other-psychotic-disorders/late-onset-schizophrenia/page/0/1" target="_blank" rel="noopener">Current Psychiatry</a></li>
<li id="ref-3">Late-life psychosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6796200/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, sex, dose", "<span class='warn'>Search summary</span>", "Consensus/review"],["Exclusions, drugs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "llpcalc"]], "qc")}
` }
]
});
