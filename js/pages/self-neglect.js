/* Self-neglect and Diogenes syndrome — NEW (batch N-347, 22 Dec 2026). Related: hoarding-disorder, dementia-adult, depression-adult, mental-capacity-assessment, elder-abuse, frailty, substance-use-adult, caregiver-burden, loneliness-social-isolation, falls-older-adults. Sources (search summaries): Dong X et al. (JAMA 2009/PMC2585676 — self-neglect nine-year mortality OR 1.7); PMC9544969, PMC3553571; JGIM review (s11606-008-0717-7 — depression OR 2.38; dementia; geriatric syndrome; no strategies available); WHO Kobe manuscript 2018 (definitions vague); Clark 1975 Diogenes syndrome (PubMed 46514); ethics systematic review (refusal of intervention); behavioural programme in dementia. Assessment, capacity, harm reduction, safeguarding recalled, marked. Calculator: selfneglcalc. */
registerPage({
id: "self-neglect",
title: "Self-neglect and Diogenes syndrome",
subtitle: "Failure to meet one's own basic needs (hygiene, nutrition, health, safe home), ranging to Diogenes syndrome (extreme squalor, hoarding, isolation, indifference) (via search summary). Via search summary: Nearly doubles 9-year mortality (OR 1.7); Depression more than doubles risk (OR 2.4); dementia also contributes; Ethical dilemmas when people refuse help; little evidence on treatment; Recalled: Assess for dementia (especially frontal), depression, psychosis, alcohol, sensory and physical disability; Assess decision-specific capacity; Build a relationship and use a harm-reduction, multi-agency approach; Safeguarding if serious risk; respect a capacitous choice;",
age: "Mainly older adults; also people with mental illness or substance use", specs: ["medicine","psych"],
keywords: ["self-neglect","Diogenes syndrome","squalor","hoarding elderly","refuses help","capacity assessment","safeguarding adult","frontal dementia self-care","depression older adult neglect","multi-agency","home visit squalor","harm reduction"],
related: ["hoarding-disorder","dementia-adult","depression-adult","mental-capacity-assessment","elder-abuse","frailty","substance-use-adult","caregiver-burden","loneliness-social-isolation","falls-older-adults"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older person living in squalor, poorly fed and unwashed, refusing help, is at nearly double the risk of death: look for treatable causes (dementia, depression, psychosis, alcohol, sensory loss, physical illness), assess capacity for the specific decision, build trust over repeated visits, use a multi-agency harm-reduction plan, and escalate to safeguarding when risk is serious — while respecting the choices of someone who has capacity.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Risk</h4><p>Mortality ×1.7.</p></div>
<div><h4>Causes</h4><p>Dementia, depression.</p></div>
<div><h4>Assess</h4><p>Capacity.</p></div>
<div><h4>Approach</h4><p>Trust, harm reduction.</p></div>
<div><h4>Team</h4><p>Multi-agency.</p></div>
<div><h4>Serious</h4><p>Safeguarding.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, older people living alone in villages after children migrate to towns are at risk — gewog health staff and local leaders can coordinate support ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest form of elder mistreatment reported to protection services (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Executive dysfunction, low mood, isolation, lifelong traits.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Definitions; geriatric syndrome concept.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Poor hygiene, malnutrition, untreated illness, unsafe home, hoarding, refusal.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Neglect by others (abuse), poverty, hoarding disorder, psychosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cognitive screen, PHQ-9, bloods (B12, TSH, glucose, renal), alcohol, vision/hearing.</li></ul>
` },

{ id: "staging", title: "Self-neglect tool", html: `
<p>Enter details: the tool estimates risk and actions.</p>
<div class="calc" data-calc="selfneglcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat causes; harm reduction; safeguarding when needed.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treat depression (${dr("fluoxetine")}) or psychosis as indicated; review all medicines.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Frontotemporal dementia: lack of insight common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Lacks capacity, high risk", "Best-interests decision, safeguarding"],["Has capacity, refuses", "Respect; harm reduction; keep contact"],["Fire/structural hazard", "Urgent multi-agency"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Infection, falls, malnutrition, fire, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular visits by a named key worker.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Person living in squalor", [F.s("Look for causes; capacity"), F.a, F.d("Serious risk?"), F.b([["Yes", F.e("Safeguarding, multi-agency")], ["No", F.e("Relationship, harm reduction")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled lifestyle choice", "Missed dementia", "Screen"],["Forced clean-up", "Trauma, relapse", "Engage"],["Global capacity judgement", "Wrong", "Decision-specific"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Extreme form?", "Diogenes syndrome.")}
${qa("Intern/MO", "Mortality?", "~1.7× higher.")}
${qa("Specialist", "Capacity?", "Decision-specific.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Self-neglect mortality cohort (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2585676/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Self-neglect geriatric syndrome review (via search summary). <a href="https://link.springer.com/article/10.1007/s11606-008-0717-7" target="_blank" rel="noopener">JGIM</a></li>
<li id="ref-3">WHO Kobe self-neglect manuscript (via search summary). <a href="https://extranet.who.int/kobe_centre/sites/default/files/pdf/Approved_Manuscript_for_Publication_Self_Neglect_21_09_2018.pdf" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mortality, risk factors", "<span class='warn'>Search summary</span>", "Cohorts"],["Capacity, approach", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "selfneglcalc"]], "qc")}
` }
]
});
