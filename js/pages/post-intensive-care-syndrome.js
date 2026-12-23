/* Post-intensive care syndrome (PICS) and recovery after critical illness — NEW (batch N-267, 22 Dec 2026). Related: icu-acquired-weakness, delirium-adult, ards-adult, sepsis-adult, mechanical-ventilation, icu-sedation-analgesia, ptsd-adult, tracheostomy-care, hospital-discharge-planning, laryngotracheal-stenosis. Sources (search summaries): SCCM 2010 stakeholder conference definition (Needham 2012) — new or worsening physical, cognitive or mental impairment persisting beyond discharge; physical (neuromuscular weakness, ADL dependence), mental (anxiety, depression, PTSD), cognitive (memory, attention, processing speed, problem-solving); PICS-F in families; proposed expansion to employment/social domains (reviews PMC11215031, PubMed 31304024). NICE CG83 (2009) rehabilitation after critical illness, ABCDEF bundle, ICU diaries, screening tools recalled, marked. Calculator: picscalc. */
registerPage({
id: "post-intensive-care-syndrome",
title: "Post-intensive care syndrome (PICS) and recovery after critical illness",
subtitle: "SCCM (2010): new or worsened impairment in physical, cognitive and/or mental health that arises after critical illness and persists beyond hospital discharge. Families are affected too (PICS-F: anxiety, depression, PTSD, complicated grief). It affects up to half or more of ICU survivors, especially after ARDS, sepsis, prolonged ventilation or delirium. Domains: Physical: ICU-acquired weakness (polyneuropathy or myopathy), fatigue, reduced exercise capacity, joint contractures, dysphagia, voice change after intubation, weight loss, breathlessness, pain, sexual dysfunction, hair loss; Cognitive: memory, attention, executive function and processing speed deficits (like mild traumatic brain injury or dementia), often after delirium; Mental health: anxiety, depression, PTSD (nightmares, flashbacks of delusional ICU memories); Social: loss of employment, financial strain, carer burden; Risk factors: pre-existing frailty or mental illness, delirium, long ventilation or ICU stay, sepsis, ARDS, deep sedation, benzodiazepines, hypoxaemia, hypoglycaemia. Prevention in ICU (ABCDEF bundle): Assess and manage pain; Both spontaneous awakening and breathing trials; Choice of sedation (light, avoid benzodiazepines); Delirium monitoring and management; Early mobility and exercise; Family engagement. Also ICU diaries (reduce PTSD), sleep promotion, and nutrition. After ICU (NICE CG83, recalled): Assess before ICU discharge and before hospital discharge, then at 2–3 months (ICU follow-up clinic or primary care): physical, cognitive, mood, swallowing, return-to-work needs; Give an individualised rehabilitation programme with goals, and information for patients and families; Screen with simple tools: HADS (anxiety and depression), IES-R or PCL-5 (PTSD), MoCA (cognition), 6-minute walk test, grip strength; Refer to physiotherapy or a rehabilitation programme, OT, SLT (voice and swallow), psychology (trauma-focused CBT or EMDR for PTSD), and dietetics; Review medicines (stop ICU drugs no longer needed: PPIs, antipsychotics, sedatives); Follow up tracheostomy complications (tracheal stenosis: stridor or breathlessness weeks later); Peer support groups; carer support; Phased return to work or driving;",
age: "Adults (paediatric PICS-p exists)", specs: ["medicine","picu","rehab"],
keywords: ["post intensive care syndrome","PICS","PICS family","ICU survivors","ICU acquired weakness recovery","cognitive impairment after ICU","PTSD after intensive care","ICU diary","ABCDEF bundle","ICU follow-up clinic","rehabilitation after critical illness NICE CG83","delirium long term cognitive"],
related: ["icu-acquired-weakness","delirium-adult","ards-adult","sepsis-adult","mechanical-ventilation","icu-sedation-analgesia","ptsd-adult","tracheostomy-care","hospital-discharge-planning","laryngotracheal-stenosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Many ICU survivors have lasting physical (weakness, fatigue), cognitive (memory, attention) and mental health (anxiety, depression, PTSD) problems — and families suffer too; prevent with the ABCDEF bundle and ICU diaries; assess at ICU and hospital discharge and at 2–3 months; refer for rehabilitation, psychology and SLT; review ICU-started medicines.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Physical</h4><p>Weakness.</p></div>
<div><h4>Cognitive</h4><p>Memory.</p></div>
<div><h4>Mental</h4><p>PTSD.</p></div>
<div><h4>Family</h4><p>PICS-F.</p></div>
<div><h4>Prevent</h4><p>ABCDEF.</p></div>
<div><h4>Follow up</h4><p>2–3 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ICU survivors from JDWNRH and regional ICUs often return to distant villages with no follow-up — a written discharge summary listing ICU problems, a home exercise plan and a primary-care review at 2–3 months (screen mood, memory and swallowing) help; involve family carers early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Survival is the start of recovery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Inflammation, immobility, neuromuscular injury, delirium-related brain injury, traumatic memories.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Value of follow-up clinics (mixed trial evidence).${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As domains above.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pre-existing disease progression, new stroke, depression, hypothyroidism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HADS, PCL-5, MoCA, 6MWT, grip strength; spirometry/ENT if stridor.</li></ul>
` },

{ id: "staging", title: "PICS screening tool", html: `
<p>Enter screening scores: the tool identifies domains needing referral.</p>
<div class="calc" data-calc="picscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary rehabilitation, psychology, carer support.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Deprescribe ICU drugs (PPI, antipsychotic, sedatives); ${dr("fluoxetine")} or other SSRI for depression/PTSD alongside psychological therapy.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older/frail: higher dependence, care needs.</li><li>Children: PICS-p, school reintegration.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Nightmares of being kidnapped in ICU", "PTSD screen, trauma-focused therapy, ICU diary review"],["Breathless and stridor 6 weeks after tracheostomy", "Tracheal stenosis — ENT"],["Wife exhausted and tearful", "PICS-F — carer support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Readmission, unemployment, long-term disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>2–3 months and 12 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("ICU survivor", [F.s("Screen physical, cognitive, mental"), F.a, F.d("Impairment found?"), F.b([["Yes", F.e("Targeted rehab/psychology/SLT")], ["No", F.e("Information, self-management, review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming survivors are 'fine'", "Unmet needs", "Screen all domains"],["Continuing ICU antipsychotics", "Harm", "Medicine review"],["Ignoring family", "PICS-F", "Include carers"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Three PICS domains?", "Physical, cognitive, mental health.")}
${qa("Intern/MO", "What reduces PTSD after ICU?", "ICU diaries.")}
${qa("Specialist", "ICU prevention bundle?", "ABCDEF.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">From ICU to recovery: managing PICS (review) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11215031/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Inoue S, et al. PICS: pathophysiology, prevention and future directions (2019) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31304024/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NICE CG83. Rehabilitation after critical illness in adults (recalled). <a href="https://www.nice.org.uk/guidance/cg83" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, domains, PICS-F", "<span class='warn'>Search summary</span>", "Reviews"],["Bundle, follow-up, tools", "<span class='warn'>Recalled</span>", "Check NICE CG83"],["Calculator", "<span class='pass'>Tested</span>", "picscalc"]], "qc")}
` }
]
});
