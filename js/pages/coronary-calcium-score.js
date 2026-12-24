/* Coronary artery calcium (CAC) score interpretation — NEW (batch N-358, 22 Dec 2026). Related: cardiovascular-risk-assessment, lipids-adult, familial-hypercholesterolaemia, angina-adult, htn-adult, chest-pain-adult-approach, prediabetes, cardiac-stress-testing, imaging-radiation-safety, echocardiogram-interpretation. Sources (search summaries): 2018 AHA/ACC multisociety cholesterol guideline (CAC to guide statin in intermediate risk when uncertain; CAC 0 → no statin reasonable absent diabetes, smoking, FH premature CHD; reassess 5–10 years) as summarised in PMC8640319, PMC7955488; 2019 ACC/AHA primary prevention guideline (Class IIa CAC for shared decision-making); 2025 review PMC12270811 (CAC 0 defer; > 100 or ≥ 75th centile aggressive LDL lowering); PMC5815027 MESA tables. CAC 1–99 age ≥ 55, symptomatic/low-risk exclusions, radiation, statin effect on score, very high CAC recalled, marked. Calculator: cacalc. */
registerPage({
id: "coronary-calcium-score",
title: "Coronary artery calcium (CAC) score interpretation",
subtitle: "A non-contrast cardiac CT that quantifies calcified coronary plaque (Agatston score) (via search summary). 2018 multisociety cholesterol and 2019 ACC/AHA primary prevention guidance, for intermediate-risk adults (Class IIa) when the statin decision is uncertain: CAC 0: a no-statin approach is reasonable unless diabetes, smoking or a family history of premature CHD; repeat in 5–10 years; CAC 1–99: statin favoured, especially at age 55 or over; CAC 100 or more, or 75th centile or above: statin indicated; Recalled: Not for symptomatic patients (it does not exclude non-calcified plaque or ACS); Not for low-risk people; Radiation is low (about 1 mSv); Statins can raise the score (plaque calcification), so do not use it to monitor; CAC 300 or more or very high scores: consider aspirin discussion and intensive LDL lowering;",
age: "Adults 40–75 (primary prevention)", specs: ["cardio","medicine"],
keywords: ["coronary artery calcium","CAC score","Agatston","calcium score CT","statin decision","intermediate risk","primary prevention","ASCVD risk","zero calcium","CAC percentile","cardiac CT","risk reclassification"],
related: ["cardiovascular-risk-assessment","lipids-adult","familial-hypercholesterolaemia","angina-adult","htn-adult","chest-pain-adult-approach","prediabetes","cardiac-stress-testing","imaging-radiation-safety","echocardiogram-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A coronary calcium score is a tie-breaker for adults at intermediate cardiovascular risk who are unsure about a statin: a score of 0 (without diabetes, smoking or a strong family history) makes deferring a statin reasonable with a recheck in 5–10 years, a score of 1–99 favours a statin (especially from age 55), and 100 or more — or the 75th centile or above for age and sex — means a statin is indicated; it is not a test for chest pain and should not be repeated to monitor statin treatment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Intermediate risk.</p></div>
<div><h4>0</h4><p>Defer statin.</p></div>
<div><h4>1–99</h4><p>Favour statin.</p></div>
<div><h4>≥ 100</h4><p>Statin.</p></div>
<div><h4>Not for</h4><p>Chest pain.</p></div>
<div><h4>Repeat</h4><p>5–10 y if 0.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, CAC scanning has limited availability; global risk scores (WHO SEAR charts) remain the main tool, with statins offered generously to diabetics and smokers ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>CAC strongly predicts events across ethnic groups (MESA, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Calcium marks atherosclerotic plaque burden; zero calcium means very low short-term risk.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>European use more limited.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic adults.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Symptomatic patients need functional test or CT coronary angiography.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Lipids, glucose/HbA1c, BP, risk score before CAC.</li></ul>
` },

{ id: "staging", title: "CAC tool", html: `
<p>Enter score and context: the tool suggests statin decision.</p>
<div class="calc" data-calc="cacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifestyle for all; statin per score.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("atorvastatin")}; ${dr("aspirin")} only after individual bleeding-risk discussion if very high CAC.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young (< 40) with CAC > 0: high relative risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["CAC 0 but diabetic smoker", "Statin anyway"],["Chest pain, CAC 0", "Still investigate symptoms"],["CAC rose on statin", "Expected; continue"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Incidental lung findings, radiation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Reassess 5–10 y if 0.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Intermediate risk, statin uncertain", [F.s("CAC score"), F.a, F.d("CAC = 0 and no enhancers?"), F.b([["Yes", F.e("Defer statin; repeat 5–10 y")], ["No", F.e("Statin (1–99 favour, ≥ 100 indicated)")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["CAC for chest pain", "Misses soft plaque", "Use appropriate test"],["Repeating on statin", "Confusing rise", "Don't monitor"],["CAC in low risk", "Cascade testing", "Select patients"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Score type?", "Agatston.")}
${qa("Intern/MO", "CAC 0 means?", "Statin can be deferred if no enhancers.")}
${qa("Specialist", "Threshold for statin?", "≥ 100 or ≥ 75th centile.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CAC and statin guidance review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8640319/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CAC in primary prevention review 2025 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12270811/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">CAC guideline summary (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7955488/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CAC 0, Class IIa", "<span class='warn'>Search summary</span>", "ACC/AHA"],["1–99, exclusions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cacalc"]], "qc")}
` }
]
});
