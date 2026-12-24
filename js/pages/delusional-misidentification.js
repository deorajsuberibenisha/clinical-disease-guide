/* Delusional misidentification syndromes (Capgras and related) — NEW (batch N-293, 22 Dec 2026). Related: delusional-disorder, lewy-body-dementia, dementia-adult, schizophrenia, psychosis-adult, bpsd-dementia, headinjury-adult, parkinsons-adult, delirium-adult, stroke-adult. Sources: no search run this batch — recalled from Darby R, Caplan D. Cognitive neuroscience of delusional misidentification (2016), Josephs KA (Capgras in Lewy body disease), Oxford Textbook of Neuropsychiatry, NICE NG97 dementia (antipsychotic caution in DLB), marked. Calculator: dmscalc. */
registerPage({
id: "delusional-misidentification",
title: "Delusional misidentification syndromes (Capgras and related)",
subtitle: "Delusional belief that a person, place or object has been replaced or altered (recalled; standard neuropsychiatry texts). Capgras: a familiar person (spouse, relative) has been replaced by an identical impostor. This is the commonest form; Fregoli: different people are the same persecutor in disguise; Intermetamorphosis; Subjective doubles; Reduplicative paramnesia: a place has been duplicated; Mirrored-self misidentification; Causes: Neurodegenerative, especially dementia with Lewy bodies (common), Alzheimer's and Parkinson's disease dementia; Primary psychiatric: schizophrenia, schizoaffective, psychotic depression; Acquired brain injury: right hemisphere and frontal lesions, stroke, TBI, delirium, encephalitis, epilepsy, metabolic and drug causes (including dopaminergic drugs); Risk: aggression toward the \"impostor\" (who is often the carer), and absconding. Carer distress is high. Assessment: cognitive testing, delirium screen, medication review, neurological exam, imaging (CT/MRI), bloods; consider EEG. Management: Treat the cause (delirium, drugs); Non-pharmacological approaches: avoid confrontation, carer education; Lewy body dementia: cholinesterase inhibitors (rivastigmine, donepezil); AVOID typical antipsychotics because of severe sensitivity. If essential, use low-dose quetiapine or clozapine; Primary psychosis: antipsychotic; Risk assessment for violence; safeguarding of carers;",
age: "Older adults (any age)", specs: ["psych","neuro"],
keywords: ["Capgras syndrome impostor delusion","Fregoli syndrome","delusional misidentification","reduplicative paramnesia","Lewy body dementia Capgras","right hemisphere lesion misidentification","carer replaced by impostor","violence toward carer delusion","antipsychotic sensitivity Lewy","cholinesterase inhibitor hallucinations","schizophrenia misidentification","delirium screen psychosis elderly"],
related: ["delusional-disorder","lewy-body-dementia","dementia-adult","schizophrenia","psychosis-adult","bpsd-dementia","headinjury-adult","parkinsons-adult","delirium-adult","stroke-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient who insists their spouse is an impostor (Capgras) or that strangers are a persecutor in disguise (Fregoli) needs a search for the cause — Lewy body or other dementia, delirium, right-hemisphere brain lesions or primary psychosis; screen for delirium and drugs, image the brain, assess the risk of violence to the carer, and in Lewy body dementia use cholinesterase inhibitors and avoid typical antipsychotics.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Capgras</h4><p>Impostor.</p></div>
<div><h4>Fregoli</h4><p>Disguised persecutor.</p></div>
<div><h4>Cause</h4><p>DLB, lesions, psychosis.</p></div>
<div><h4>Screen</h4><p>Delirium, drugs.</p></div>
<div><h4>Risk</h4><p>Carer violence.</p></div>
<div><h4>DLB</h4><p>No haloperidol.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, families may seek traditional healers for belief that a relative has been "replaced" — explain that this is a brain symptom, check for delirium and dementia, and support carers through community health workers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but distressing, with safety implications ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Disconnection between face recognition and emotional familiarity (affective response) plus impaired belief evaluation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Two-factor theory of delusion formation.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fixed misidentification, hostility, avoidance of the "impostor".</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Prosopagnosia, visual agnosia, delirium, simple confusion.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cognitive screen, bloods, drug review, CT/MRI, EEG if fluctuating.</li></ul>
` },

{ id: "staging", title: "Misidentification cause and risk tool", html: `
<p>Tick features: the tool suggests likely cause and safety steps.</p>
<div class="calc" data-calc="dmscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-specific; caution with antipsychotics.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Rivastigmine/donepezil (DLB); quetiapine low dose; ${dr("risperidone")}/${dr("olanzapine")} (primary psychosis, not DLB).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-stroke: often transient.</li><li>Parkinson's on dopaminergics: dose review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wife called 'impostor', husband threatening", "Risk assessment, safeguarding, cause search"],["Visual hallucinations + Capgras + parkinsonism", "DLB — rivastigmine; avoid haloperidol"],["Acute onset in hospital", "Delirium work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Violence, carer breakdown, institutionalisation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Memory clinic; carer support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Misidentification delusion", [F.s("Acute or chronic?"), F.a, F.d("Acute/fluctuating?"), F.b([["Yes", F.e("Delirium work-up")], ["No", F.e("Dementia/lesion/psychosis assessment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Haloperidol in DLB", "Severe reactions", "Avoid"],["Ignoring carer risk", "Harm", "Risk assessment"],["Arguing with patient", "Escalation", "Validate feelings"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Capgras belief?", "Familiar person replaced by impostor.")}
${qa("Intern/MO", "Commonest neurodegenerative cause?", "Dementia with Lewy bodies.")}
${qa("Specialist", "Drug to avoid in DLB?", "Typical antipsychotics.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Darby R, Caplan D. Delusional misidentification (2016) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Josephs KA. Capgras syndrome and Lewy body disease (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NICE NG97. Dementia (recalled). <a href="https://www.nice.org.uk/guidance/ng97" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dmscalc"]], "qc")}
` }
]
});
