/* Bicuspid aortic valve and aortopathy — NEW (batch N-365, 22 Dec 2026). Related: valvular-heart-disease, aortic-regurgitation, aortic-aneurysm-dissection, achd-adult, sex-chromosome-disorders, endocarditis-adult, marfan-ehlers-danlos, prosthetic-heart-valves, htn-adult, mitral-stenosis. Sources (search summaries): AATS consensus guidelines on BAV-related aortopathy (PMC6384009 — TTE first-line; lifelong surveillance ≥ 4.0 cm by TTE/CT/MRI; first-degree relatives screening IIa/B); 2022 ACC/AHA aortic disease guideline tables (PMC9876736, PMC9860464 — surgery > 5.5 cm class I, 5.0–5.5 with risk factors, growth ≥ 0.5 cm/year IIa); Guideline Central BAV aortopathy; CCJM 2018 85:779 Bicuspid aortic valve basics and beyond (aortic dilation ~40% referral centres; familial ~15%; 20% relatives abnormal, 68% BAV; ACC/AHA screening relatives). Prevalence, valve outcomes, associations recalled, marked. Calculator: bavcalc. */
registerPage({
id: "bicuspid-aortic-valve",
title: "Bicuspid aortic valve and aortopathy",
subtitle: "The commonest congenital heart defect (about 1–2%, recalled). Aortopathy is common: thoracic aortic dilatation in about 40% at referral centres (via search summary). Surveillance: TTE first; lifelong imaging of the root and ascending aorta (TTE, CT or MRI) when 4.0 cm or more, at intervals by size and growth. Surgery on the aorta: Over 5.5 cm (Class I); 5.0–5.5 cm with risk factors; Growth of 0.5 cm or more per year; Screening: echocardiography for first-degree relatives (familial clustering about 15%). Recalled: Valve outcomes: aortic stenosis earlier (age 50–60), aortic regurgitation, endocarditis; Associations: coarctation and Turner syndrome; Control BP;",
age: "Children to older adults; men 3:1", specs: ["cardio"],
keywords: ["bicuspid aortic valve","aortopathy","ascending aorta dilatation","aortic stenosis young","aortic regurgitation","coarctation","Turner syndrome","family screening echo","aortic surgery 5.5 cm","endocarditis","ejection click","lifelong surveillance"],
related: ["valvular-heart-disease","aortic-regurgitation","aortic-aneurysm-dissection","achd-adult","sex-chromosome-disorders","endocarditis-adult","marfan-ehlers-danlos","prosthetic-heart-valves","htn-adult","mitral-stenosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A two-leaflet aortic valve affects about 1–2% of people and tends to narrow or leak decades earlier than a normal valve, while the ascending aorta often enlarges: everyone with a bicuspid valve needs echocardiography at intervals for the valve and lifelong aortic imaging once the aorta reaches 4 cm, good blood pressure control, surgery when the aorta exceeds 5.5 cm (or 5.0 cm with risk factors or fast growth) or the valve becomes severe, and first-degree relatives should be offered an echo.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>1–2%.</p></div>
<div><h4>Valve</h4><p>Early AS/AR.</p></div>
<div><h4>Aorta</h4><p>Dilates ~40%.</p></div>
<div><h4>Image</h4><p>Lifelong if ≥ 4 cm.</p></div>
<div><h4>Operate</h4><p>&gt; 5.5 cm.</p></div>
<div><h4>Family</h4><p>Echo relatives.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, echocardiography follow-up is at JDWNRH and regional referral hospitals; CT aorta is available at JDWNRH, and aortic surgery requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Often asymptomatic until adulthood (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Leaflet fusion; abnormal flow and intrinsic aortic wall weakness.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgical thresholds by body size.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ejection click, systolic murmur, diastolic murmur if AR.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tricuspid aortic stenosis, subaortic membrane, HCM.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TTE; CT/MRI aorta; check for coarctation (arm-leg BP).</li></ul>
` },

{ id: "staging", title: "BAV tool", html: `
<p>Enter aortic size: the tool gives surveillance interval.</p>
<div class="calc" data-calc="bavcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>BP control, surveillance, timed surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Antihypertensives (e.g. ${dr("bisoprolol")} or ARB); endocarditis prophylaxis only if high risk (prosthetic valve).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: aortic risk if > 4.5–5 cm; pre-pregnancy counselling.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Aorta 5.2 cm, family dissection", "Surgical referral"],["Young athlete with BAV", "Grade valve/aorta; sport advice"],["BP 160/100 with BAV", "Treat; check coarctation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AS, AR, endocarditis, aortic dissection (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo 1–5 yearly depending on severity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bicuspid aortic valve", [F.s("Echo valve + aorta"), F.a, F.d("Aorta ≥ 5.5 or severe valve disease?"), F.b([["Yes", F.e("Surgery")], ["No", F.e("Surveillance, BP control, family echo")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Imaging valve only", "Missed aneurysm", "Measure aorta"],["No family screening", "Missed relatives", "Echo first-degree"],["Missing coarctation", "Hypertension", "Arm-leg BP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Associated lesion?", "Coarctation of the aorta.")}
${qa("Intern/MO", "Who else to screen?", "First-degree relatives.")}
${qa("Specialist", "Aortic surgery threshold?", "> 5.5 cm (5.0 with risks).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AATS BAV aortopathy consensus (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6384009/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">2022 ACC/AHA aortic disease guideline (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9876736/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">CCJM BAV basics and beyond (via search summary). <a href="https://www.ccjm.org/content/85/10/779" target="_blank" rel="noopener">CCJM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surveillance, thresholds, screening", "<span class='warn'>Search summary</span>", "AATS/ACC"],["Prevalence, valve outcomes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bavcalc"]], "qc")}
` }
]
});
