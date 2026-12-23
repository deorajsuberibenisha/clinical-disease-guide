/* Falls in older adults: assessment and prevention — NEW (batch N-235, 22 Dec 2026). Related: older-people-health, frailty, sarcopenia, orthostatic-hypotension-pots, syncope-adult, osteoporosis-adult, hipfx-adult, delirium-adult, chronic-subdural-adult, fracture-rehab. Sources (search summaries): Montero-Odasso M, et al. World guidelines for falls prevention and management for older adults: a global initiative (Age Ageing 2022;51:afac205; PMC9523684; Greater Manchester CA PDF; Nottingham PRAISED presentation): gait speed main screening test, cut-offs gait speed ≤ 0.8 m/s, TUG ≥ 15 s; risk stratification after opportunistic case finding or presentation with fall; gait/balance impairment alone → intermediate risk; high risk → multifactorial assessment and tailored interventions; Amsterdam UMC/eScholarship falls stratification critiques; 2025 Age Ageing editorial proposing age-based gait speed/TUG cut-offs; RACGP reducing falls; Empendium. High-risk criteria list, assessment components, STOPPFall, exercise dose, vitamin D, hospital measures recalled, marked. Calculator: fallcalc. */
registerPage({
id: "falls-older-adults",
title: "Falls in older adults: assessment and prevention",
subtitle: "Falls affect about 1 in 3 people over 65 each year. They are a leading cause of injury, fractures, loss of independence and death. World Falls Guidelines (WFG) 2022, opportunistic case finding: ask about falls in the past year. High risk is any of: A fall with injury; 2 or more falls; Frailty; A long lie or inability to get up; Suspected syncope; These patients need a multifactorial assessment. Gait or balance impairment alone (gait speed ≤ 0.8 m/s or TUG ≥ 15 s) puts the person at intermediate risk. Multifactorial assessment: history of the fall (syncope or mechanical), medicines (sedatives, antipsychotics, antidepressants, antihypertensives, opioids, anticholinergics, hypoglycaemics; use STOPPFall), orthostatic BP, cardiac (ECG, murmurs), vision, feet and footwear, cognition and delirium, continence, gait and balance (TUG, chair stand), fear of falling, osteoporosis and fracture risk (FRAX), vitamin D, alcohol, home hazards. Interventions: Strength and balance exercise (at least 3 hours a week of progressive training, e.g. Otago or tai chi) for intermediate and high risk; Medication review and deprescribing; Treat orthostatic hypotension; Cataract surgery and avoid multifocal glasses when walking outdoors; Podiatry; Home hazard modification (OT); Manage incontinence and nocturia; Osteoporosis treatment; Pacing for cardioinhibitory carotid sinus hypersensitivity; Hospital: multifactorial interventions, avoid restraints and bedrails misuse, delirium prevention; After a fall: assess for injury (hip fracture, head injury, especially on anticoagulants, CT head), rhabdomyolysis and pressure injury after a long lie, and the cause (infection, stroke, arrhythmia). Teach how to get up from the floor; use alarms. Vitamin D supplements are given to people who are deficient or in care homes. They are not universal for fall prevention.",
age: "Older adults (65+)", specs: ["medicine","rehab"],
keywords: ["falls older adults","World Falls Guidelines 2022","falls risk assessment","timed up and go 15 seconds","gait speed 0.8 m/s","multifactorial falls intervention","strength and balance exercise Otago","STOPPFall deprescribing","orthostatic hypotension falls","fear of falling","long lie","falls in hospital"],
related: ["older-people-health","frailty","orthostatic-hypotension-pots","syncope-adult","osteoporosis-adult","hipfx-adult","delirium-adult","chronic-subdural-adult","fracture-rehab"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Ask every older person about falls; injury, ≥ 2 falls, frailty, long lie or syncope = high risk → multifactorial assessment; gait speed ≤ 0.8 m/s or TUG ≥ 15 s = intermediate → strength and balance exercise; deprescribe, treat orthostatic hypotension, vision, home hazards, osteoporosis.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Falls in last year.</p></div>
<div><h4>High risk</h4><p>Injury, ≥ 2, frail.</p></div>
<div><h4>TUG</h4><p>≥ 15 s.</p></div>
<div><h4>Exercise</h4><p>Strength + balance.</p></div>
<div><h4>Drugs</h4><p>Deprescribe.</p></div>
<div><h4>Bones</h4><p>Treat osteoporosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Steep terrain, wooden stairs, dim lighting and slippery floors increase fall risk in Bhutanese homes; village health workers can deliver simple strength and balance exercises and home hazard advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Falls are preventable with multifactorial care ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Interaction of intrinsic (gait, vision, cognition, drugs) and extrinsic (environment) factors.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fixed vs age-based gait cut-offs.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Recurrent falls, injury, fear of falling, reduced activity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Syncope, seizure, stroke, mechanical fall, delirium.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lying/standing BP, ECG, glucose, FBC, U&amp;E, vitamin D.</li><li>TUG, gait speed; CT head after head injury on anticoagulants.</li></ul>
` },

{ id: "staging", title: "Falls risk tool", html: `
<p>Tick features and enter TUG: the tool stratifies risk.</p>
<div class="calc" data-calc="fallcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stratify; multifactorial intervention.${r(1,2)}</li><li>Exercise programme, deprescribing, home safety.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Deprescribe sedatives; ${dr("alendronate")} or other osteoporosis treatment; ${dr("calcium_vitd")} if deficient.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dementia: supervised exercise, environment.</li><li>Hospital/care homes: tailored programmes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3 falls, on zopiclone and doxazosin", "Deprescribe, orthostatic BP"],["Long lie 8 h", "CK, pressure areas, cause"],["Head injury on apixaban", "CT head"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hip fracture, head injury, rhabdomyolysis, fear of falling.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review exercise adherence and falls at each visit.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older adult", [F.s("Fallen in last year?"), F.a, F.d("High-risk features?"), F.b([["Yes", F.e("Multifactorial assessment + interventions")], ["No", F.e("Gait test: impaired → exercise; normal → education")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about falls", "Missed risk", "Ask routinely"],["Ignoring medications", "Repeat falls", "STOPPFall"],["Missing syncope", "Recurrence", "ECG, history"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "TUG cut-off?", "≥ 15 s.")}
${qa("Intern/MO", "Most effective single intervention?", "Strength and balance exercise.")}
${qa("Specialist", "High-risk criteria?", "Injury, ≥ 2 falls, frailty, long lie, syncope.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Montero-Odasso M, et al. World Falls Guidelines (2022) (via search summary). <a href="https://academic.oup.com/ageing/article/51/9/afac205/6730755" target="_blank" rel="noopener">Age Ageing</a></li>
<li id="ref-2">World Falls Guidelines (PMC9523684) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9523684/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">RACGP. Reducing falls (via search summary). <a href="https://www.racgp.org.au/clinical-resources/clinical-guidelines/guidelines-by-topic/view-all-guidelines-by-topic/chronic-disease/osteoporosis/general-bone-health-maintenance/reducing-falls" target="_blank" rel="noopener">RACGP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gait cut-offs, stratification", "<span class='warn'>Search summary</span>", "WFG 2022"],["High-risk list, assessment, interventions", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fallcalc"]], "qc")}
` }
]
});
