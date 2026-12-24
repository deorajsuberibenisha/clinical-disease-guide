/* Caregiver (carer) burden — NEW (batch N-347, 22 Dec 2026). Related: dementia-adult, stroke-rehab, palliative-care, frailty, depression-adult, elder-abuse, advance-care-planning, self-neglect, loneliness-social-isolation, falls-older-adults. Sources (search summaries): NICE NG150 Supporting adult carers (published 22 January 2020 — identify carers; confidential conversation about own needs; carer's assessments; practical, emotional, social support and training; end-of-life care; Care Act 2014 carer definition; specific condition guidance elsewhere). Zarit, depression screening, intervention types, safety recalled, marked. Calculator: carercalc. */
registerPage({
id: "caregiver-burden",
title: "Caregiver (carer) burden",
subtitle: "The physical, psychological, social and financial strain on unpaid family carers of people with dementia, stroke, cancer, frailty, disability or mental illness (via search summary). NICE NG150 (2020): actively identify carers, offer a confidential conversation about their own needs, carer's assessment, practical, emotional and social support and training, and end-of-life support. Recalled: Measure with the Zarit Burden Interview (short form) and screen for depression; Effective interventions: multicomponent psychoeducation, skills training, respite, support groups, care coordination and financial advice; Ask carers about their own health and safety (including elder abuse risk);",
age: "Adult carers of any age (including young carers)", specs: ["medicine","psych","pall"],
keywords: ["caregiver burden","carer strain","Zarit Burden Interview","carer assessment","respite care","dementia carer support","young carers","psychoeducation carers","carer depression","NICE NG150","family caregiver","burnout carer"],
related: ["dementia-adult","stroke-rehab","palliative-care","frailty","depression-adult","elder-abuse","advance-care-planning","self-neglect","loneliness-social-isolation","falls-older-adults"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Whenever you see someone with dementia, stroke, cancer, frailty or serious mental illness, ask who cares for them — and ask the carer, privately, how they are coping: screen for strain (Zarit Burden Interview) and depression, give information and skills training, arrange respite and community support, check finances and safety, and review regularly; carer breakdown is a common reason for crisis admissions.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Who is the carer?</p></div>
<div><h4>Private</h4><p>Own needs.</p></div>
<div><h4>Screen</h4><p>Zarit, PHQ-9.</p></div>
<div><h4>Support</h4><p>Psychoeducation.</p></div>
<div><h4>Break</h4><p>Respite.</p></div>
<div><h4>Risk</h4><p>Crisis, abuse.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, family members (often daughters and daughters-in-law) provide almost all long-term care; health assistants, village health workers and Desuups can help identify overwhelmed carers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Carers have higher rates of depression and poorer physical health (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic stress; sleep loss; role conflict; isolation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which interventions work best.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, low mood, irritability, neglect of own health, guilt, family conflict.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Depression, anxiety disorder, physical illness in the carer.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Zarit, PHQ-9/GAD-7; carer's own health check.</li></ul>
` },

{ id: "staging", title: "Carer strain tool", html: `
<p>Enter details: the tool suggests a support plan.</p>
<div class="calc" data-calc="carercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Assessment, education, respite, coordination.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treat carer's depression/insomnia on its merits (e.g. ${dr("fluoxetine")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young carers: school support, safeguarding.</li><li>Older spousal carers: own frailty.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Carer threatens to stop", "Urgent respite/social care"],["Signs of abuse/neglect", "Safeguarding"],["Carer suicidal thoughts", "Urgent mental health assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Carer depression, illness, breakdown of care, abuse.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Every 3–6 months or at transitions.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Patient with high care needs", [F.s("Identify carer; private talk"), F.a, F.d("High strain?"), F.b([["Yes", F.e("Respite, support, screen mood")], ["No", F.e("Information; review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring carer", "Crisis", "Ask routinely"],["Asking in front of patient", "Not honest", "Private time"],["No respite plan", "Burnout", "Plan early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Burden scale?", "Zarit.")}
${qa("Intern/MO", "Guideline?", "NICE NG150.")}
${qa("Specialist", "Key intervention?", "Multicomponent support + respite.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG150 Supporting adult carers (via search summary). <a href="https://www.nice.org.uk/guidance/ng150" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NG150 recommendations (via search summary). <a href="https://www.nice.org.uk/guidance/NG150/chapter/Recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">NG150 context (via search summary). <a href="https://www.nice.org.uk/guidance/NG150/chapter/context" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["NG150 scope", "<span class='warn'>Search summary</span>", "NICE"],["Zarit, interventions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "carercalc"]], "qc")}
` }
]
});
