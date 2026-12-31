/* Vascular dementia and vascular cognitive impairment — NEW (batch N-371, 22 Dec 2026). Related: dementia-adult, mild-cognitive-impairment, stroke-adult, cadasil, delirium-adult, htn-adult, stroke-rehab, post-stroke-depression, af-adult, parkinsons-adult. Sources (search summaries): NICE NG97 Dementia 2018 (NCBI NBK513207 and formulary summary — no routine ChEI/memantine in VaD; mixed dementia by predominant cause); BAP consensus statement (Livingston; no drugs clearly effective in VaD; ChEI benefit in mixed); Patient.info vascular dementia. Clinical features, imaging, risk-factor management, behavioural care recalled, marked. Calculator: vadcalc. */
registerPage({
id: "vascular-dementia",
title: "Vascular dementia and vascular cognitive impairment",
subtitle: "NICE NG97 2018 (via secondary summaries): cholinesterase inhibitors and memantine are not recommended routinely for vascular dementia; consider them only when Alzheimer disease, Parkinson disease dementia or dementia with Lewy bodies is suspected alongside (mixed dementia — treat the predominant cause); BAP consensus: no drug clearly effective in vascular dementia, cholinesterase inhibitors help mixed dementia. Recalled: second commonest dementia; stepwise or gradual decline; executive slowing, apathy, gait disturbance, urinary symptoms more than memory loss early; history of stroke/TIA, hypertension, diabetes, smoking, AF; MRI white matter disease or infarcts; manage vascular risk (BP, statin, antiplatelet if ischaemic stroke, anticoagulate AF, stop smoking); treat depression; avoid antipsychotics where possible; CADASIL if young with family history;",
age: "Older adults (and younger with strong vascular risk or CADASIL)", specs: ["neuro","medicine","psych"],
keywords: ["vascular dementia","multi-infarct dementia","vascular cognitive impairment","subcortical ischaemic vascular disease","post-stroke dementia","stepwise decline","white matter hyperintensities","mixed dementia","small vessel disease brain","Binswanger"],
related: ["dementia-adult","mild-cognitive-impairment","stroke-adult","cadasil","delirium-adult","htn-adult","stroke-rehab","post-stroke-depression","af-adult","parkinsons-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Vascular dementia is the second commonest dementia, caused by strokes and small-vessel disease in the brain; it often shows as slowed thinking, poor planning, apathy, low mood, unsteady walking and urinary urgency rather than early memory loss, sometimes worsening in steps after strokes — confirm with cognitive testing and brain imaging, control blood pressure, diabetes, cholesterol and atrial fibrillation, stop smoking and treat depression, and use dementia drugs only when Alzheimer or Lewy body disease is also present.${r(1,2)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Strokes, small vessels.</p></div>
<div><h4>Pattern</h4><p>Slow, apathetic, gait.</p></div>
<div><h4>Course</h4><p>Stepwise.</p></div>
<div><h4>Image</h4><p>MRI/CT.</p></div>
<div><h4>Treat</h4><p>Vascular risk.</p></div>
<div><h4>Drugs</h4><p>Only if mixed.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, hypertension and stroke are common and elderly care is mostly by family; screen cognition in stroke survivors at follow-up, involve the family in care plans, and use the national NCD programme for BP and diabetes control ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 15–20% of dementia; mixed Alzheimer–vascular pathology is very common in the very old (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Large or strategic infarcts, multiple lacunes, white matter ischaemia, microbleeds; hypertension is the key driver.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Use of cholinesterase inhibitors in pure vascular dementia.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Executive dysfunction, slowed processing, attention problems.</li><li>Apathy, depression, emotional lability.</li><li>Gait disturbance, falls, urinary frequency/urgency, focal neurological signs.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Alzheimer disease, Lewy body dementia, normal pressure hydrocephalus, depression, delirium, B12 deficiency, hypothyroidism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cognitive test (MoCA better for executive deficits than MMSE).</li><li>Bloods: FBC, U&amp;E, glucose/HbA1c, lipids, TSH, B12, folate; syphilis/HIV if risk.</li><li>CT or MRI brain; ECG (AF).</li></ul>
` },

{ id: "staging", title: "Vascular dementia tool", html: `
<p>Enter findings: the tool suggests likely type and management.</p>
<div class="calc" data-calc="vadcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>BP control (individualise in frail elderly), statin, antiplatelet after ischaemic stroke, anticoagulation for AF.${r(1,2)}</li><li>Stop smoking, exercise, diabetes control.</li><li>Cholinesterase inhibitor only if mixed with Alzheimer/Lewy body disease.</li><li>Treat depression; physiotherapy for gait; continence care.</li><li>Behaviour: non-drug approaches first; antipsychotics only for severe distress, lowest dose, short time.</li><li>Advance care planning, carer support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amlodipine")} or other antihypertensives; ${dr("atorvastatin")}; ${dr("clopidogrel")} or aspirin after ischaemic stroke.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young onset with migraine and family history: CADASIL.</li><li>After stroke: one-third develop cognitive impairment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stepwise decline after two strokes", "Vascular dementia — secondary prevention"],["Memory loss first, few vascular lesions", "Alzheimer/mixed — consider ChEI"],["Agitation at night", "Exclude delirium, pain, constipation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Further strokes, falls, incontinence, depression, carer strain.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 6–12 months: cognition, BP, mood, function, carer needs.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cognitive decline + vascular risk", [F.s("MoCA, bloods, CT/MRI"), F.a, F.d("Vascular lesions explain picture?"), F.b([["Yes", F.e("Vascular risk control, support")], ["No/mixed", F.e("Consider ChEI; memory clinic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using MMSE only", "Misses executive deficits", "Use MoCA"],["Missing depression", "Worse function", "Screen mood"],["Routine antipsychotics", "Stroke, death risk", "Non-drug first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical early features?", "Slowness, executive dysfunction, gait change.")}
${qa("Intern/MO", "When to use cholinesterase inhibitor?", "Mixed with Alzheimer/Lewy body disease.")}
${qa("Specialist", "Hereditary small-vessel cause?", "CADASIL (NOTCH3).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG97 Dementia (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK513207/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Vascular dementia, Patient.info (via search summary). <a href="https://patient.info/doctor/mental-health/vascular-dementia" target="_blank" rel="noopener">Patient</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Drug recommendations", "<span class='warn'>Search summary</span>", "NICE NG97 (secondary)"],["Features, risk management", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "vadcalc"]], "qc")}
` }
]
});
