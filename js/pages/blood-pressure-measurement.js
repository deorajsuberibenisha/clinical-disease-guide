/* Blood pressure measurement: office, home and ambulatory — NEW (batch N-222, 22 Dec 2026). Related: htn-adult, htn-child, resistant-hypertension, hypertensive-emergency, preeclampsia-preg, syncope-adult, older-people-health, obesity-adult, ckd-adult, dm-adult. Sources (search summaries): BP measurement guidance (AAFP 2005 summary of AHA recommendations; PubMed 27051984 How to measure home blood pressure; PMC9904446 ESH 2021 position paper on home BP; PMC8030885 table; AAFP 2018 ACC/AHA guideline summary; PMC8109940 table): home hypertension ≥ 135/85, normal &lt; 130/80, 130–135/80–85 borderline; validated automatic upper-arm device, correct cuff, 5 minutes seated rest; 7 days (minimum 5) morning and evening 2 readings each (Australia), ESH 3–7 days; cuff bladder encircling ≥ 80% of arm; undersized cuffs increase error; office errors avoided by 5 min rest, arm support at heart level, correct cuff; ABPM best out-of-office method, HBPM more practical. ABPM thresholds, orthostatic criteria, office thresholds, children/pregnancy recalled, marked. Calculator: bpmcalc. */
registerPage({
id: "blood-pressure-measurement",
title: "Blood pressure measurement: office, home and ambulatory",
subtitle: "Accurate BP measurement underpins hypertension diagnosis, and errors are common. Office technique (AHA/ESH): Use a validated device; Patient seated with back supported and feet flat, legs uncrossed, after 5 minutes of quiet rest; no caffeine, exercise or smoking for 30 minutes; empty bladder; no talking; Bare arm supported at heart level; Correct cuff size: the bladder encircles 80% of arm circumference. A small cuff overestimates BP; use a large-adult or thigh cuff in obesity; Take 2–3 readings 1–2 minutes apart and average them. Measure both arms at the first visit and use the higher arm thereafter; Measure standing BP in older people, people with diabetes, and those with dizziness (orthostatic hypotension: a fall ≥ 20/10 mmHg within 3 minutes); Out-of-office measurement confirms the diagnosis and detects white-coat hypertension (high office, normal out-of-office) and masked hypertension (normal office, high out-of-office). Home BP (HBPM): validated upper-arm device; 2 readings morning and evening for 3–7 days, discarding day 1. Hypertension is ≥ 135/85; ABPM (the reference standard): hypertension if the 24-hour mean is ≥ 130/80, daytime ≥ 135/85, or night-time ≥ 120/70. It also assesses nocturnal dipping; Thresholds: office ≥ 140/90 (ESH, NICE, WHO) or ≥ 130/80 (ACC/AHA 2017). Children: use age, sex and height percentiles. Pregnancy: ≥ 140/90, with validated devices for pre-eclampsia. Auscultatory method: Korotkoff phase I and V, deflating at 2 mmHg per second. Avoid wrist devices and terminal digit preference.",
age: "Adults (children and pregnancy noted)", specs: ["cardio","medicine","ph"],
keywords: ["blood pressure measurement","BP technique","cuff size","home blood pressure monitoring","HBPM","ambulatory blood pressure monitoring","ABPM","white coat hypertension","masked hypertension","orthostatic hypotension","validated BP device","Korotkoff"],
related: ["htn-adult","htn-child","resistant-hypertension","hypertensive-emergency","preeclampsia-preg","syncope-adult","older-people-health","obesity-adult","ckd-adult","dm-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rest 5 minutes, back and arm supported, correct cuff (bladder ≥ 80% of arm), average 2–3 readings; confirm with home BP (≥ 135/85 = hypertension) or ABPM.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rest</h4><p>5 minutes.</p></div>
<div><h4>Cuff</h4><p>≥ 80% arm.</p></div>
<div><h4>Readings</h4><p>Average 2–3.</p></div>
<div><h4>Home</h4><p>≥ 135/85.</p></div>
<div><h4>ABPM</h4><p>24-h ≥ 130/80.</p></div>
<div><h4>Standing</h4><p>Older/diabetes.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In BHUs and outreach clinics, keep large adult cuffs available, avoid measuring immediately after patients walk uphill to the clinic, and use home or repeat readings before starting lifelong treatment ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Poor technique misclassifies many patients ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>BP varies with posture, activity, stress, time of day.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Office thresholds (130/80 vs 140/90).${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Not applicable — technique.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>White-coat, masked hypertension, pseudohypertension.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HBPM diary, ABPM.</li><li>Standing BP.</li></ul>
` },

{ id: "staging", title: "BP measurement tool", html: `
<p>Enter readings: the tool classifies BP and phenotype.</p>
<div class="calc" data-calc="bpmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Standardise technique.${r(1)}</li><li>Out-of-office confirmation.${r(2)}</li><li>Train staff, calibrate devices.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Not applicable — measurement precedes treatment.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>AF: repeated readings, auscultatory.</li><li>Obesity: large cuff/forearm if needed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Clinic 150/95, home 125/78", "White coat — monitor"],["Clinic 128/80, home 142/90", "Masked hypertension"],["Dizzy older patient", "Standing BP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Over- or under-treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual device check; HBPM for monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised office BP", [F.s("Repeat with correct technique"), F.a, F.d("Still raised?"), F.b([["Yes", F.e("Confirm with HBPM/ABPM")], ["No", F.e("Recheck periodically")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Small cuff", "Overestimation", "Measure arm"],["Single reading", "Misclassification", "Average"],["Talking during measurement", "Raises BP", "Quiet"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Cuff bladder size?", "Encircles ≥ 80% of arm.")}
${qa("Intern/MO", "Home BP threshold?", "≥ 135/85.")}
${qa("Specialist", "Masked hypertension?", "Normal office, raised out-of-office BP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAFP. AHA recommendations for BP measurement (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2005/1001/p1391.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">ESH position paper on home BP monitoring (PMC9904446) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9904446" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">AAFP. ACC/AHA 2017 hypertension guideline summary (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2018/0315/p413.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Technique, cuff, home thresholds and schedule", "<span class='warn'>Search summary</span>", "AHA/ESH"],["ABPM thresholds, orthostatic, children/pregnancy", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bpmcalc"]], "qc")}
` }
]
});
