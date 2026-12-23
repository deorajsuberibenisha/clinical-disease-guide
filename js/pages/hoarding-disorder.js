/* Hoarding disorder — NEW (batch N-173, 22 Dec 2026). Related: ocd-adult, dementia-adult, depression-adult, elder-abuse, older-people-health, adhd-autism-child, personality-disorders, occupational-health. Sources (search summaries): Merck Manual — Hoarding disorder: DSM-5-TR criteria (persistent difficulty discarding, need to save, clutter compromising use of living areas, clinically significant impairment, not due to other condition); primarily CBT; no high-quality pharmacotherapy studies. Arizona Center on Aging guide: Structured Interview for Hoarding Disorder; HOMES multidisciplinary risk assessment (health, obstacles, mental health, endangerment, structure, safety). Psychiatric Times late-life hoarding: falls, infection, respiratory problems, fire risk and reduced escape; 64% self-care difficulty, 81% physical health risks. CREST (cognitive rehabilitation + exposure therapy) efficacious vs case management (PMC7295124). Clutter Image Rating scale, Diogenes/squalor, animal hoarding, forced clean-out harms recalled, marked. Calculator: hoardcheck. */
registerPage({
id: "hoarding-disorder",
title: "Hoarding disorder",
subtitle: "Hoarding disorder is persistent difficulty discarding possessions, so clutter builds up and stops rooms being used, causing distress or impairment. It is common in older adults and often comes with poor insight, self-neglect and squalor. It brings fire, fall, infection and eviction risks. Assess risk in the home (HOMES), use harm reduction, and offer specialised CBT, with cognitive rehabilitation for older adults. Avoid forced clean-outs without engagement.",
age: "Adults (often older adults)", specs: ["psych","medicine","ph"],
keywords: ["hoarding disorder","hoarding","compulsive hoarding","clutter","squalor","self-neglect","Diogenes syndrome","animal hoarding","CBT for hoarding","HOMES risk assessment","clutter image rating"],
related: ["ocd-adult","dementia-adult","depression-adult","elder-abuse","older-people-health","adhd-autism-child","personality-disorders","occupational-health"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">DSM-5-TR: persistent difficulty discarding with clutter compromising living areas and causing impairment;${r(1)} older adults face fire, fall and sanitation risks;${r(3)} CBT (CREST in older adults) is the main treatment.${r(1,4)}</p>
<div class="glance">
<div><h4>Core</h4><p>Can't discard.</p></div>
<div><h4>Result</h4><p>Unusable rooms.</p></div>
<div><h4>Insight</h4><p>Often poor.</p></div>
<div><h4>Risk</h4><p>Fire, falls.</p></div>
<div><h4>Assess</h4><p>HOMES.</p></div>
<div><h4>Treat</h4><p>CBT, harm reduction.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hoarding often comes to attention through health assistants, neighbours or village leaders; coordinate with community health and social services and the family ${LB.loc()}. Fire risk is high in traditional wooden houses with stored items and open hearths ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~2–6%; starts in adolescence, worsens with age ${LB.exp()}.</p>
` },

{ id: "patho", title: "Clinical features", html: `
<ul><li>Excessive acquisition (buying, collecting free items) in many.</li><li>Distress at discarding; strong attachment/beliefs about need.</li><li>Clutter blocks kitchen, bed, bathroom, exits; squalor and pests in severe cases.${r(3)}</li></ul>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Evidence for treatment in older adults is limited; CREST and case management both help.${r(4)}</p>
` },

{ id: "presentation", title: "Associated conditions", html: `
<p>Depression, anxiety, ADHD, OCD, dementia (especially frontotemporal), psychosis, social isolation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>OCD (hoarding driven by obsessions), dementia, psychosis, depression with apathy, autism, collecting (organised, no impairment).</p>
` },

{ id: "invest", title: "Assessment", html: `
<ul><li>Home visit or photos; Clutter Image Rating ${LB.exp()}; Structured Interview for Hoarding Disorder.${r(2)}</li><li>HOMES risk assessment.${r(2)}</li><li>Cognitive screen, mood, capacity; dependants/animals at risk.</li></ul>
` },

{ id: "staging", title: "Hoarding risk tool", html: `
<p>Tick findings: the tool rates risk and suggests actions.</p>
<div class="calc" data-calc="hoardcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Engage respectfully; motivational interviewing.</li><li>CBT for hoarding (sorting, discarding practice, decision-making); CREST in older adults.${r(4)}</li><li>Harm reduction: clear exits, smoke alarms, remove fire hazards, safe pathways.</li><li>Treat comorbid depression/ADHD; SSRIs have limited evidence.${r(1)}</li><li>Multi-agency involvement when dependants, animals or neighbours are at risk.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>No proven drug; treat comorbidity (e.g. ${dr("fluoxetine")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: falls, fire, self-neglect; consider dementia.${r(3)}</li><li>Children in home: safeguarding.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Older woman, exits blocked, stove covered", "Urgent fire-safety harm reduction with consent; multi-agency"],["Forced clean-out planned", "Avoid without engagement — high relapse, distress"],["Dozens of sick animals", "Animal welfare involvement"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fire death, falls, infection, eviction, family conflict, social isolation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular home reviews; relapse prevention.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Clutter in home", [F.s("Assess hoarding, cognition, mood, risk (HOMES)"), F.a, F.d("Immediate danger (fire, exits, dependants)?"), F.b([["Yes", F.e("Harm reduction now; multi-agency")], ["No", F.e("Engage; CBT; follow-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Forced clear-out", "Trauma, rapid re-accumulation", "Engage, CBT"],["Missing dementia", "Wrong treatment", "Cognitive screen"],["Ignoring fire risk", "Death", "Smoke alarms, exits"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Core feature?", "Persistent difficulty discarding possessions.")}
${qa("Intern/MO", "Risk assessment tool?", "HOMES.")}
${qa("Specialist", "Treatment for older adults?", "CREST (cognitive rehabilitation + exposure).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Hoarding disorder (via search summary). <a href="https://www.merckmanuals.com/en-us/professional/psychiatric-disorders/obsessive-compulsive-and-related-disorders/hoarding-disorder" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-2">University of Arizona Center on Aging. Hoarding disorder guide (via search summary). <a href="https://aging.arizona.edu/sites/default/files/2023-05/Hoarding%20Disorder.pdf" target="_blank" rel="noopener">Arizona</a></li>
<li id="ref-3">Psychiatric Times. Hoarding in late life (via search summary). <a href="https://www.psychiatrictimes.com/view/hoarding-late-life-implications-clinicians" target="_blank" rel="noopener">Psychiatric Times</a></li>
<li id="ref-4">CREST trial for geriatric hoarding (PMC7295124) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7295124" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, risks, CBT/CREST, HOMES", "<span class='warn'>Search summary</span>", "Merck/Psych Times"],["Clutter rating, animal hoarding", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hoardcheck"]], "qc")}
` }
]
});
