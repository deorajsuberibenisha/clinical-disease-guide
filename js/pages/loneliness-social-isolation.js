/* Loneliness and social isolation — NEW (batch N-347, 22 Dec 2026). Related: depression-adult, anxiety-adult, dementia-adult, hearing-loss, frailty, caregiver-burden, self-neglect, suicide-self-harm, grief-bereavement-adult, gaming-disorder. Sources (search summaries): WHO Commission on Social Connection flagship report "From loneliness to social connection" (30 June 2025 — 1 in 6 lonely; ~871,000 deaths/year 2014–2019; definitions; CVD, T2D, depression, anxiety; interventions from policy to individual; Social Connection Index); WHA resolution May 2025; WHO commentary. UCLA-3, social prescribing, CBT, hearing/mobility recalled, marked. Calculator: lonelycalc. */
registerPage({
id: "loneliness-social-isolation",
title: "Loneliness and social isolation",
subtitle: "Loneliness (the painful gap between desired and actual connection) affects about 1 in 6 people worldwide (via search summary). Social isolation (an objective lack of contacts) raises risk of cardiovascular disease, diabetes, depression, anxiety, dementia and early death. WHO Commission on Social Connection 2025 (via search summary): About 871,000 deaths a year; World Health Assembly resolution adopted May 2025; Interventions range from policy to community programmes and individual support; Recalled: Ask a simple question or use the 3-item UCLA scale; Social prescribing (link worker), group activities, befriending, CBT for maladaptive social cognition; Address hearing loss, mobility and transport;",
age: "All ages; peaks in adolescents/young adults and older adults", specs: ["medicine","psych","ph"],
keywords: ["loneliness","social isolation","social connection","WHO Commission on Social Connection","UCLA loneliness scale","social prescribing","befriending","older adults living alone","youth loneliness","mortality loneliness","depression isolation","hearing loss isolation"],
related: ["depression-adult","anxiety-adult","dementia-adult","hearing-loss","frailty","caregiver-burden","self-neglect","suicide-self-harm","grief-bereavement-adult","gaming-disorder"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Loneliness and social isolation are as harmful as many classic risk factors — about 1 in 6 people are lonely and WHO estimates 871,000 deaths a year: ask about it (a single question or the 3-item UCLA scale), treat contributors such as depression, hearing loss and immobility, and connect people to community groups, befriending or a social-prescribing link worker; consider CBT when negative thinking about others keeps people isolated.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Burden</h4><p>1 in 6.</p></div>
<div><h4>Deaths</h4><p>871,000/year.</p></div>
<div><h4>Ask</h4><p>UCLA-3.</p></div>
<div><h4>Fix</h4><p>Hearing, mobility.</p></div>
<div><h4>Link</h4><p>Social prescribing.</p></div>
<div><h4>Therapy</h4><p>CBT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rural-urban migration leaves older parents alone in villages while young people in towns and abroad may feel isolated; community lhakhang activities and tshogpa networks support connection ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>WHO now treats social connection as a global health priority (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic stress response, inflammation, poor sleep, unhealthy behaviours.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best individual interventions.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Low mood, poor sleep, frequent attendance, unhealthy behaviours.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Depression, social anxiety, autism, dementia, grief.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>UCLA-3; PHQ-9; hearing and cognitive screen as indicated.</li></ul>
` },

{ id: "staging", title: "Loneliness tool", html: `
<p>Enter UCLA-3 answers: the tool scores and suggests actions.</p>
<div class="calc" data-calc="lonelycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Address causes; connect; therapy.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Only for co-existing depression/anxiety (e.g. ${dr("fluoxetine")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Youth: online vs offline connection; bullying.</li><li>Older adults: hearing aids, transport.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Suicidal thoughts", "Urgent risk assessment"],["Housebound", "Befriending, home visits"],["Recent bereavement", "Grief support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Depression, CVD, dementia, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review after linking (6–8 weeks).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Lonely patient", [F.s("UCLA-3; mood"), F.a, F.d("Depression/suicidality?"), F.b([["Yes", F.e("Treat; safety plan")], ["No", F.e("Social prescribing, groups")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking", "Hidden risk", "Routine question"],["Medicalising only", "Root cause missed", "Social prescribing"],["Ignoring hearing", "Isolation persists", "Test hearing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Loneliness vs isolation?", "Subjective vs objective.")}
${qa("Intern/MO", "Screen?", "UCLA-3.")}
${qa("Specialist", "WHO deaths estimate?", "~871,000/year.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">WHO From loneliness to social connection 2025 (via search summary). <a href="https://www.who.int/publications/i/item/978240112360" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-2">WHO news on social connection (via search summary). <a href="https://www.who.int/news/item/30-06-2025-social-connection-linked-to-improved-heath-and-reduced-risk-of-early-death" target="_blank" rel="noopener">WHO</a></li>
<li id="ref-3">WHO Commission on Social Connection (via search summary). <a href="https://www.who.int/groups/commission-on-social-connection" target="_blank" rel="noopener">WHO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Burden, definitions", "<span class='warn'>Search summary</span>", "WHO 2025"],["Screening, interventions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lonelycalc"]], "qc")}
` }
]
});
