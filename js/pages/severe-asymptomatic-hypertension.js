/* Severe asymptomatic hypertension (hypertensive urgency) — NEW (batch N-238, 22 Dec 2026). Related: htn-adult, hypertensive-emergency, blood-pressure-measurement, resistant-hypertension, endocrine-htn, hypertensive-retinopathy, preeclampsia-preg, primary-aldosteronism, cardiovascular-risk-assessment, aki-adult. Sources (search summaries): Gauer R. Severe asymptomatic hypertension: evaluation and treatment (AFP 2017;95:492): ≥ 180/110 without acute target-organ injury, usually outpatient management; immediate diagnostic evaluation not required; testing reserved for symptoms/signs of organ injury; Shayne PH, Pitts SR / AFP 2010;81:470: BP should not be expected to reach target at initial visit, gradual reduction over visits, start oral medication when ≥ 200/120 before discharge; review PMC5507232: oral agents, avoid rapid reduction, target ~160/100, prompt follow-up; ED review: home on oral medicines with outpatient visit; MSD Manual hypertensive emergencies (citing 2025 ACC/AHA): urgency — immediate reduction not required; IV for emergencies. Emergency organ list, drug triggers, follow-up interval, pregnancy thresholds recalled, marked. Calculator: sahcalc. */
registerPage({
id: "severe-asymptomatic-hypertension",
title: "Severe asymptomatic hypertension (hypertensive urgency)",
subtitle: "Severe asymptomatic hypertension is BP ≥ 180/110–120 mmHg without acute target-organ damage. It is very common in OPD and ED, usually in people with poorly controlled or untreated chronic hypertension, or missed doses. First exclude a hypertensive emergency: acute target-organ damage such as encephalopathy, stroke, ACS, acute heart failure or pulmonary oedema, aortic dissection, AKI, grade III/IV retinopathy (papilloedema, haemorrhages), pre-eclampsia or eclampsia, or sympathomimetic crisis. These need ICU/HDU and IV agents. Assessment: repeat BP after 15–30 minutes of rest with the correct cuff size (BP often falls). Ask about symptoms (chest pain, breathlessness, neurological symptoms, visual change) and assess adherence, pain, anxiety, drugs (NSAIDs, decongestants, steroids, stimulants, alcohol withdrawal) and pregnancy. Do fundoscopy, a neurological exam, urinalysis, creatinine, ECG. Extensive tests are not needed if asymptomatic. Management: Do NOT lower BP rapidly. No sublingual nifedipine, no IV agents: risk of stroke, MI and renal injury; Restart or adjust oral medicines (resume missed drugs, add or uptitrate amlodipine, an ACEi/ARB or a thiazide-like diuretic); Aim for gradual reduction over days to weeks (e.g. toward 160/100 in the first days), then to the usual target over weeks to months; Treat pain and anxiety; Follow-up within 1 week (24–72 hours if very high or high risk); Address adherence, salt and alcohol. Screen for secondary hypertension if young, resistant, hypokalaemic or of sudden onset; Discharge from ED is safe if there is no target-organ damage and follow-up is arranged. Pregnancy: BP ≥ 160/110 is a severe hypertension emergency. Treat within 30–60 minutes (oral nifedipine MR, labetalol, IV hydralazine) and assess for pre-eclampsia.",
age: "Adults", specs: ["cardio","medicine","emerg"],
keywords: ["severe asymptomatic hypertension","hypertensive urgency","BP 180/110 no organ damage","do not lower BP rapidly","sublingual nifedipine avoid","hypertensive emergency vs urgency","target organ damage assessment","oral antihypertensive restart","follow-up within 1 week","missed antihypertensives","ED discharge hypertension","severe hypertension pregnancy 160/110"],
related: ["htn-adult","hypertensive-emergency","blood-pressure-measurement","resistant-hypertension","endocrine-htn","hypertensive-retinopathy","preeclampsia-preg","primary-aldosteronism","cardiovascular-risk-assessment","aki-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">BP ≥ 180/110 without organ damage is not an emergency: repeat after rest, look for target-organ damage, restart/adjust oral drugs, lower gradually over days–weeks (no sublingual nifedipine or IV drugs), and review within a week; pregnancy ≥ 160/110 is different — treat urgently.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>≥ 180/110, no TOD.</p></div>
<div><h4>Repeat</h4><p>After rest.</p></div>
<div><h4>Exclude</h4><p>Emergency.</p></div>
<div><h4>Treat</h4><p>Oral, gradual.</p></div>
<div><h4>Avoid</h4><p>SL nifedipine.</p></div>
<div><h4>Review</h4><p>≤ 1 week.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Very high BP readings are common at BHU and OPD visits in Bhutan, often from missed medicines or high salt (suja, ema datshi) intake; restart oral amlodipine/enalapril, counsel on salt, and review within a week through the HEARTS/PEN programme ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Avoid harm from over-aggressive treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Shifted autoregulation in chronic hypertension makes rapid drops dangerous.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Threshold 110 vs 120 diastolic; follow-up timing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic; mild headache common and non-specific.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypertensive emergency, pain/anxiety-related rise, white-coat effect, drug-induced.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fundoscopy, urinalysis, creatinine, ECG.</li><li>Troponin, CT only if symptoms.</li></ul>
` },

{ id: "staging", title: "Severe BP tool", html: `
<p>Enter BP and tick features: the tool separates urgency from emergency.</p>
<div class="calc" data-calc="sahcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral adjustment, gradual lowering.${r(1,3)}</li><li>Early follow-up.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("amlodipine")}; ${dr("enalapril")}; ${dr("losartan")}; ${dr("labetalol")} (pregnancy); ${dr("nifedipine")} MR (not sublingual).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: ≥ 160/110 treat within 30–60 min.</li><li>Older adults: slower reduction.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BP 196/112, ran out of tablets 2 weeks", "Restart, review in 3–7 days"],["BP 210/130 with papilloedema", "Emergency — IV therapy, ICU"],["BP 185/105 with renal colic", "Analgesia, recheck"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Iatrogenic hypotension, stroke, MI from rapid lowering; untreated long-term CVD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Within 1 week; monthly until controlled.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("BP ≥ 180/110", [F.s("Repeat after rest; symptoms?"), F.a, F.d("Acute target-organ damage?"), F.b([["Yes", F.e("Emergency: IV, ICU")], ["No", F.e("Oral adjust, gradual, review ≤ 1 week")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sublingual nifedipine", "Stroke, MI", "Never"],["Admitting all high readings", "Unneeded admission", "Assess TOD"],["No follow-up", "Persistent risk", "Book review"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "≥ 180/110 without acute organ damage.")}
${qa("Intern/MO", "Speed of lowering?", "Gradual, over days–weeks.")}
${qa("Specialist", "Why avoid rapid drop?", "Shifted cerebral autoregulation — ischaemia.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gauer R. Severe asymptomatic hypertension (AFP 2017) (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2017/0415/p492.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-2">AFP 2010. Evaluation and treatment of severe asymptomatic hypertension (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2010/0215/p470.html" target="_blank" rel="noopener">AAFP</a></li>
<li id="ref-3">MSD Manual. Hypertensive emergencies (via search summary). <a href="https://www.msdmanuals.com/professional/cardiovascular-disorders/hypertension/hypertensive-emergencies" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, gradual oral, no tests if asymptomatic", "<span class='warn'>Search summary</span>", "AFP/MSD"],["TOD list, drug triggers, pregnancy, follow-up", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sahcalc"]], "qc")}
` }
]
});
