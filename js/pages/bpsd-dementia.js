/* Behavioural and psychological symptoms of dementia (BPSD): agitation, aggression, psychosis — NEW (batch N-268, 22 Dec 2026). Related: dementia-adult, lewy-body-dementia, frontotemporal-dementia, delirium-adult, polypharmacy-deprescribing, elder-abuse, falls-older-adults, acute-behavioural-disturbance, parkinsons-adult, circadian-rhythm-sleep-disorders. Sources (search summaries): NICE NG97 (2018) and its patient decision aid on antipsychotics for agitation, aggression and distress in dementia — consider antipsychotics only if at risk of harm to self/others or severe distress, alongside other activities; only risperidone (up to 6 weeks) and haloperidol licensed; longer use off-label; review of dementia-related agitation (PMC5682601): American, British and Canadian geriatric societies recommend non-pharmacological interventions first. DICE framework (Kales 2014), mortality and stroke figures (FDA 2005, Schneider 2005), DLB sensitivity, pain scales and acute management recalled, marked. Calculator: bpsdcalc. */
registerPage({
id: "bpsd-dementia",
title: "Behavioural and psychological symptoms of dementia (BPSD): agitation, aggression, psychosis",
subtitle: "Up to 90% of people with dementia develop BPSD: agitation, aggression, wandering, apathy, depression, anxiety, sleep disturbance, disinhibition, calling out, hallucinations and delusions. These cause distress, carer breakdown, care home admission and inappropriate sedation. Behaviour is often communication of an unmet need. Approach (DICE: Describe, Investigate, Create, Evaluate; recalled): Describe the behaviour (ABC chart: antecedents, behaviour, consequences); Investigate causes: Pain (use the Abbey Pain Scale or PAINAD and a trial of regular paracetamol); Delirium (infection, constipation, urinary retention, dehydration, new drugs); Medication effects (anticholinergics, benzodiazepines); Hunger, thirst, need for the toilet, being too hot or cold, hearing or vision loss; Environment: noise, unfamiliar setting, under- or over-stimulation; Carer approach; depression or anxiety; Create a person-centred plan: Structured activities, music, reminiscence, exercise, outdoor time; Consistent carers; simple communication; Carer training and support; Sleep routine, daylight; Evaluate and adjust; Medicines (NICE NG97): Antipsychotics only when the person is at risk of harming themselves or others, or experiencing severe distress from agitation, hallucinations or delusions, alongside non-drug measures. Discuss benefits and harms; use the lowest effective dose; review every 6 weeks (risperidone is licensed for up to 6 weeks for persistent aggression in Alzheimer's) and attempt withdrawal; Harms: stroke (about threefold), increased mortality (about 1.6–1.7-fold; FDA boxed warning), falls, sedation, parkinsonism, pneumonia; AVOID antipsychotics in Lewy body dementia and Parkinson's disease dementia (severe sensitivity reactions); seek specialist advice (quetiapine or clozapine, low dose); Cholinesterase inhibitors may help neuropsychiatric symptoms in DLB; memantine for agitation is a modest option; Antidepressants for depression (citalopram has some evidence in agitation; QT risk); Avoid benzodiazepines (falls, delirium), except in a short-term crisis; Do not use valproate for agitation; Acute severe aggression: de-escalation first; if rapid tranquillisation is unavoidable, use small oral doses (e.g. lorazepam 0.5 mg, or haloperidol 0.5 mg if not DLB or Parkinson's) and monitor.",
age: "Older adults with dementia", specs: ["psych","medicine"],
keywords: ["behavioural and psychological symptoms of dementia","BPSD","agitation in dementia","aggression dementia","DICE approach","ABC chart behaviour","pain in dementia Abbey PAINAD","antipsychotics dementia stroke mortality","risperidone 6 weeks dementia","Lewy body antipsychotic sensitivity","non drug interventions dementia agitation","sundowning"],
related: ["dementia-adult","lewy-body-dementia","frontotemporal-dementia","delirium-adult","polypharmacy-deprescribing","elder-abuse","falls-older-adults","acute-behavioural-disturbance","parkinsons-adult","circadian-rhythm-sleep-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BPSD is often an unmet need — describe the behaviour, look for pain, delirium, constipation, drugs and environment, create a person-centred non-drug plan; use antipsychotics only for risk of harm or severe distress, at the lowest dose with 6-weekly review (stroke and mortality risk), never in Lewy body/Parkinson's dementia without specialist advice; avoid benzodiazepines.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Meaning</h4><p>Unmet need.</p></div>
<div><h4>Look for</h4><p>Pain, delirium.</p></div>
<div><h4>First</h4><p>Non-drug.</p></div>
<div><h4>Antipsychotic</h4><p>Harm/distress only.</p></div>
<div><h4>Review</h4><p>6 weeks.</p></div>
<div><h4>DLB</h4><p>Avoid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, most people with dementia are cared for at home by family; teach carers to look for pain, constipation and infection when behaviour changes, keep routines, and use familiar music, prayer and religious activities; avoid long-term sedatives ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Person-centred care first; medicines rarely and carefully ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Neurodegeneration of frontal/limbic circuits; reduced threshold to stress; unmet needs.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of citalopram, memantine; antipsychotic duration.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Agitation, aggression, psychosis, apathy, sleep disturbance, sundowning.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Delirium, pain, depression, primary psychosis, drug toxicity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Delirium screen (urine only if symptoms, bloods), bladder scan, bowel review, pain assessment, medication review.</li></ul>
` },

{ id: "staging", title: "BPSD helper", html: `
<p>Tick findings: the tool suggests causes to treat and a plan.</p>
<div class="calc" data-calc="bpsdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>DICE, non-drug interventions, cautious drugs.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("paracetamol")} (pain trial); ${dr("risperidone")} (short-term, specialist review); ${dr("haloperidol")}/${dr("lorazepam")} (crisis only, small doses); avoid in DLB.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Lewy body/Parkinson's dementia: severe antipsychotic sensitivity.</li><li>Frontotemporal dementia: disinhibition — SSRIs or trazodone may help.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New agitation, no bowel opening 6 days", "Constipation — treat"],["Hitting carers, ongoing despite non-drug plan", "Risperidone low dose, review 6 weeks"],["Visual hallucinations, fluctuating, parkinsonism", "DLB — avoid haloperidol, specialist"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Carer burnout, institutionalisation, injuries, drug harms.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review antipsychotics every 6 weeks; withdraw when settled.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Behaviour change in dementia", [F.s("Describe + investigate (pain, delirium, drugs)"), F.a, F.d("Risk of harm or severe distress despite plan?"), F.b([["Yes", F.e("Low-dose antipsychotic (not DLB), 6-week review")], ["No", F.e("Non-drug plan, evaluate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Antipsychotic first", "Stroke, death", "Non-drug first"],["Missing pain", "Ongoing distress", "Pain scale + paracetamol"],["Haloperidol in DLB", "Severe reactions", "Recognise DLB"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "DICE stands for?", "Describe, Investigate, Create, Evaluate.")}
${qa("Intern/MO", "Licensed antipsychotic duration?", "Risperidone up to 6 weeks.")}
${qa("Specialist", "Antipsychotic risks in dementia?", "Stroke, increased mortality, falls.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG97. Dementia: assessment, management and support (2018) (via search summary). <a href="https://www.nice.org.uk/guidance/ng97/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">Dementia-related agitation: non-pharmacological interventions and pharmacotherapy risks (review) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5682601/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">NICE NG97 patient decision aid: antipsychotics in dementia (via search summary). <a href="https://nice.org.uk/guidance/ng97/resources/patient-decision-aid-pdf-4852697005" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Non-drug first, antipsychotic criteria, licensing", "<span class='warn'>Search summary</span>", "NICE NG97, review"],["DICE, risk figures, DLB, crisis doses", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bpsdcalc"]], "qc")}
` }
]
});
