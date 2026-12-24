/* Anticipatory (pre-death) grief in carers — NEW (batch N-351, 22 Dec 2026). Related: grief-bereavement-adult, childhood-grief, palliative-care, last-days-of-life, advance-care-planning, breaking-bad-news, caregiver-burden, dementia-adult, depression-adult, loneliness-social-isolation. Sources (search summaries): Coelho A & Barbosa A / Caregiver anticipatory grief: phenomenology, assessment and clinical interventions (2018; PubMed 29206700 — 12.5–38.5% clinically significant; validation, coping, anticipating losses, reframing roles); Nielsen MK et al. 2016 systematic review (PubMed 26796738 — grief work before loss not protective; preparedness improves outcome; 10 definitions); dementia caregivers scoping review 2026 (PubMed 42087776 — acceptance/preparedness interventions); BMC Palliat Care 2022 (s12904-022-01096-y). Risk factors, clinician actions recalled, marked. Calculator: agriefcalc. */
registerPage({
id: "anticipatory-grief",
title: "Anticipatory (pre-death) grief in carers",
subtitle: "Grief felt before an expected death: in families of people with advanced cancer, dementia or other life-limiting illness (via search summary). Via search summary: Clinically significant pre-death grief in 12.5–38.5% of carers; Definitions vary; Grief \"worked through\" before the death does not itself improve bereavement, but preparedness does; Support: validation, coping and self-care, anticipating losses, role reframing, acceptance- and preparedness-focused interventions; Recalled: Risk factors for prolonged grief: low preparedness, depression, high burden, unexpected or traumatic death; Clinician actions: honest prognosis, advance care planning, practical and respite support, screen carer for depression;",
age: "Adult carers and family (also children of dying parents)", specs: ["pall","psych"],
keywords: ["anticipatory grief","pre-death grief","caregiver grief","preparedness for death","palliative family support","dementia caregiver grief","advance care planning","prolonged grief risk","bereavement support","ambiguous loss","carer depression","respite"],
related: ["grief-bereavement-adult","childhood-grief","palliative-care","last-days-of-life","advance-care-planning","breaking-bad-news","caregiver-burden","dementia-adult","depression-adult","loneliness-social-isolation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Families of people with advanced illness or dementia often grieve before the death — sadness, guilt, anger, exhaustion and "losing the person" — and what helps most is preparedness, not "grieving early": give honest information about prognosis and what dying looks like, plan care in advance, validate their feelings, arrange practical and respite support, screen carers for depression, and flag those with low preparedness or high distress for bereavement follow-up.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Burden</h4><p>12–39% significant.</p></div>
<div><h4>Key</h4><p>Preparedness.</p></div>
<div><h4>Do</h4><p>Validate.</p></div>
<div><h4>Inform</h4><p>Prognosis.</p></div>
<div><h4>Support</h4><p>Respite.</p></div>
<div><h4>Flag</h4><p>Follow-up.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, extended family and Buddhist rituals (prayers, lama visits) are major supports before death; ask families what spiritual preparations they want ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common in dementia carers (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cumulative losses, role change, uncertainty.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether the concept is useful.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sadness, anticipatory anxiety, guilt, irritability, exhaustion, sleep loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Major depression, carer burnout, anxiety disorder.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical; PHQ-9 for carer.</li></ul>
` },

{ id: "staging", title: "Anticipatory grief tool", html: `
<p>Enter details: the tool suggests support level.</p>
<div class="calc" data-calc="agriefcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Preparedness, validation, practical support.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Not routinely; treat carer depression if present (e.g. ${dr("fluoxetine")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children of dying parents: age-appropriate honesty.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Carer suicidal", "Urgent assessment"],["Family conflict over treatment", "Family meeting"],["Dementia 'living loss'", "Dementia carer support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Prolonged grief, depression, carer illness.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Bereavement contact 4–8 weeks after death.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Carer of dying patient", [F.s("Preparedness, mood"), F.a, F.d("High distress/depression?"), F.b([["Yes", F.e("Psychological support")], ["No", F.e("Information, respite")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Avoiding prognosis talk", "Low preparedness", "Honest information"],["Ignoring carer", "Hidden depression", "Screen"],["No follow-up", "Missed prolonged grief", "Bereavement contact"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What helps outcomes?", "Preparedness.")}
${qa("Intern/MO", "Prevalence?", "12.5–38.5%.")}
${qa("Specialist", "Does early grieving protect?", "Not shown.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Caregiver anticipatory grief review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29206700/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Nielsen pre-loss grief systematic review (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26796738/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Anticipatory grief in dementia carers (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/42087776/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence, preparedness", "<span class='warn'>Search summary</span>", "Reviews"],["Risk factors", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "agriefcalc"]], "qc")}
` }
]
});
