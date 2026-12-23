/* Frailty in older people — NEW (batch N-204, 22 Dec 2026). Related: older-people-health, sarcopenia, polypharmacy-deprescribing, delirium-adult, dementia-adult, malnutrition-older, osteoporosis-adult, palliative-care, elder-abuse, adult-immunisation. Sources (search summaries): Dent E, et al. ICFSR international clinical practice guidelines for identification and management of frailty (PMC6800406): clinical assessment for all screening positive; comprehensive care plan addressing polypharmacy, sarcopenia, treatable weight loss, causes of exhaustion (depression, anaemia, hypotension, hypothyroidism, B12) — strong; pharmacological treatment not recommended. RACGP Silver Book frailty: resistance and aerobic exercise, early physiotherapy, calorie/protein support; review and stop unneeded medicines. BGS CGA frailty status page (CFS validated, predicts institutionalisation/mortality). NHS England best practice guide for frailty pathways: CFS 5+ target population; frailty case lists, record status. Review (PMC11634188): CFS &lt; 5 min, ≥ 5 indicates frailty; CGA reference standard; geriatrician shortage. Glasgow eprints 382501; PMC12378884; BC guidelines frailty; PMC10903644 (eFI, exercise in moderate frailty). Prevalence, Fried criteria, gait speed 0.8 m/s, PRISMA-7, perioperative use recalled, marked. Calculator: cfscalc. */
registerPage({
id: "frailty",
title: "Frailty in older people",
subtitle: "Frailty is a state of reduced physiological reserve and increased vulnerability to stressors. Minor events (infection, new drug, surgery) cause disproportionate decline: delirium, falls, immobility, incontinence and loss of independence. It affects about 10% of people over 65 and 25–50% over 85. Identify it with the Clinical Frailty Scale (Rockwood CFS 1–9; ≥ 5 frail, takes < 5 minutes), the Fried phenotype (weight loss, exhaustion, weakness, slow gait, low activity), gait speed (< 0.8 m/s), PRISMA-7 or an electronic frailty index. Anyone screening positive should have a Comprehensive Geriatric Assessment (CGA), the reference standard. CGA is a multidisciplinary review of medical, functional, psychological, social and environmental needs with a personalised care plan. ICFSR recommends a care plan addressing polypharmacy (deprescribing), sarcopenia (progressive resistance exercise), treatable weight loss (protein and calorie support) and causes of exhaustion (depression, anaemia, hypotension, hypothyroidism, B12 deficiency). Drug treatment of frailty itself is not recommended. Also use frailty to guide decisions on surgery, intensive care and advance care planning.",
age: "Older adults", specs: ["medicine","rehab","ph"],
keywords: ["frailty","Clinical Frailty Scale","Rockwood","comprehensive geriatric assessment","Fried frailty phenotype","gait speed","electronic frailty index","deprescribing","sarcopenia","resistance exercise older","frailty surgery","advance care planning"],
related: ["older-people-health","polypharmacy-deprescribing","delirium-adult","dementia-adult","osteoporosis-adult","palliative-care","elder-abuse","adult-immunisation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">CFS ≥ 5 indicates frailty (&lt; 5 minutes, no equipment);${r(1)} CGA for everyone screening positive; care plan addressing polypharmacy, sarcopenia, weight loss and exhaustion causes;${r(2)} exercise and protein; no drug treatment for frailty itself.${r(2,3)}</p>
<div class="glance">
<div><h4>Screen</h4><p>CFS ≥ 5.</p></div>
<div><h4>Assess</h4><p>CGA.</p></div>
<div><h4>Exercise</h4><p>Resistance.</p></div>
<div><h4>Diet</h4><p>Protein.</p></div>
<div><h4>Drugs</h4><p>Deprescribe.</p></div>
<div><h4>Plan</h4><p>ACP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's population is ageing; village health workers and the Health Flying Squad reach housebound older people ${LB.loc()}. Use the CFS on admission to guide decisions and involve family early in care planning ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Frailty predicts mortality, institutionalisation and post-operative complications better than age ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cumulative multi-system decline: sarcopenia, inflammation, endocrine change, multimorbidity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening tool choice; population screening.${r(1,4)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Weight loss, fatigue, weakness, slow gait, falls, delirium, fluctuating disability.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Depression, hypothyroidism, anaemia, malignancy, heart failure, Parkinson's, drug adverse effects.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CFS; gait speed; grip strength; cognitive screen.</li><li>FBC, U&E, TSH, B12, vitamin D, albumin; medication review.</li></ul>
` },

{ id: "staging", title: "CFS tool", html: `
<p>Choose descriptors: the tool estimates the CFS and actions.</p>
<div class="calc" data-calc="cfscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>CGA and personalised care plan.${r(2,4)}</li><li>Progressive resistance and balance exercise; physiotherapy.${r(3)}</li><li>Protein/calorie supplementation; treat weight loss causes.</li><li>Deprescribing (STOPP/START).${r(3)}</li><li>Treat depression, anaemia, hypothyroidism, B12 deficiency, hypotension.${r(2)}</li><li>Falls prevention, vision/hearing, continence, vaccination, advance care planning.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cholecalciferol")}; ${dr("calcium_vitd")}; avoid anticholinergics/sedatives.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pre-operative: frailty predicts complications — prehabilitation, shared decisions.</li><li>Severe frailty (CFS 7–9): palliative focus.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CFS 7, pneumonia, family requests ICU", "Shared decision; ceiling of care"],["10 medications, falls", "Deprescribe"],["Weight loss, low mood", "Treat depression, nutrition"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, fractures, delirium, hospitalisation, care home admission, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular review in primary care; update frailty status.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older adult", [F.s("CFS / gait speed"), F.a, F.d("Frail?"), F.b([["Yes", F.e("CGA, exercise, nutrition, deprescribe, ACP")], ["No", F.e("Healthy ageing advice")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using age not frailty", "Wrong decisions", "CFS"],["Bed rest in hospital", "Deconditioning", "Early mobilisation"],["Ignoring polypharmacy", "Falls, delirium", "Review drugs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "CFS score indicating frailty?", "≥ 5.")}
${qa("Intern/MO", "Reference standard assessment?", "Comprehensive geriatric assessment.")}
${qa("Specialist", "Best intervention for sarcopenia?", "Progressive resistance exercise + protein.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Frailty identification review (PMC11634188) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/11634188/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ICFSR frailty guidelines (PMC6800406) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/6800406" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">RACGP Silver Book: frailty (via search summary). <a href="https://www.racgp.org.au/clinical-resources/clinical-guidelines/guidelines-by-topic/aged-care/silver-book-part-a/part-a/frailty" target="_blank" rel="noopener">RACGP</a></li>
<li id="ref-4">NHS England. Best practice guide for frailty pathways (via search summary). <a href="https://www.england.nhs.uk/long-read/best-practice-guide-for-nhs-frailty-pathways/" target="_blank" rel="noopener">NHS England</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CFS, CGA, ICFSR care plan, exercise, deprescribing", "<span class='warn'>Search summary</span>", "ICFSR/RACGP/NHSE"],["Prevalence, Fried, gait speed", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cfscalc"]], "qc")}
` }
]
});
