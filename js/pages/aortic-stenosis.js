/* Aortic stenosis — NEW (batch N-182, 22 Dec 2026). Related: valvular-heart-disease, mitral-regurgitation, rhd-adult, hf-adult, syncope-adult, angina-adult, endocarditis-adult, heart-disease-pregnancy, achd-adult, hypertrophic-cardiomyopathy. Sources (search summaries): Vahanian A, et al. 2021 ESC/EACTS Guidelines for the management of valvular heart disease (PubMed 34931612; Eur Heart J ehab395; iris.unict.it PDF; ESC Essential Messages; TCTMD; ESC/ACC comparison 2023 PMC9725093): severe AS needs integrative evaluation of gradients; asymptomatic severe AS intervention "should be considered" (earlier care); severe AS with LV systolic dysfunction of no other cause — intervention IIa; Heart Team for SAVR vs TAVI. Thresholds (Vmax ≥ 4 m/s, mean ≥ 40 mmHg, AVA ≤ 1.0 cm², AVAi ≤ 0.6) and age guidance (SAVR &lt; 65, TAVI ≥ 75) from background knowledge (search summary noted, unverified), marked. Low-flow low-gradient (dobutamine echo, CT calcium score), avoid vasodilators, dental hygiene, echo surveillance intervals, Heyde syndrome, pregnancy recalled, marked. Calculator: ascalc. */
registerPage({
id: "aortic-stenosis",
title: "Aortic stenosis",
subtitle: "Aortic stenosis is the commonest valve disease needing intervention in older adults. Causes are calcific degeneration (over 65), bicuspid valve (40s–60s), and rheumatic disease (with mitral involvement). It presents with exertional breathlessness, angina or syncope, and an ejection systolic murmur radiating to the carotids with a soft S2 and slow-rising pulse. Echo defines severity: Vmax ≥ 4 m/s, mean gradient ≥ 40 mmHg, AVA ≤ 1.0 cm². Once severe AS causes symptoms, prognosis without valve replacement is poor. The heart team chooses SAVR or TAVI by age and risk.",
age: "Over 65 (calcific); 40–60 (bicuspid)", specs: ["cardio","medicine"],
keywords: ["aortic stenosis","AS","calcific aortic valve","bicuspid aortic valve","ejection systolic murmur","TAVI","SAVR","aortic valve replacement","low-flow low-gradient","exertional syncope","angina valve","heart team"],
related: ["valvular-heart-disease","mitral-regurgitation","rhd-adult","hf-adult","syncope-adult","angina-adult","endocarditis-adult","heart-disease-pregnancy","achd-adult","hypertrophic-cardiomyopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe AS needs integrated echo assessment;${r(1)} symptomatic severe AS → valve replacement; 2021 lowers the bar for asymptomatic patients;${r(2)} Heart Team decides SAVR vs TAVI.${r(3)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Dyspnoea, angina, syncope.</p></div>
<div><h4>Murmur</h4><p>ESM to carotids.</p></div>
<div><h4>Echo</h4><p>Vmax, gradient, AVA.</p></div>
<div><h4>Severe</h4><p>≥ 4 m/s, ≥ 40 mmHg.</p></div>
<div><h4>Treat</h4><p>SAVR / TAVI.</p></div>
<div><h4>Caution</h4><p>Vasodilators.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Older adults with exertional syncope or a loud ejection systolic murmur need echo at JDWNRH ${LB.loc()}. Valve replacement (SAVR/TAVI) requires referral abroad — refer symptomatic severe AS promptly as survival falls quickly once symptoms appear ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~3% over 75; symptomatic severe AS untreated: ~50% mortality at 2 years ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Progressive leaflet calcification → pressure overload → LV hypertrophy → diastolic dysfunction, ischaemia (supply–demand), fixed cardiac output.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing in asymptomatic severe AS and TAVI age cut-offs differ between ESC/EACTS and ACC/AHA.${r(3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional dyspnoea, angina, syncope, HF; slow-rising low-volume pulse, narrow pulse pressure, heaving apex, soft/absent A2; GI bleeding (angiodysplasia — Heyde).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>HCM (dynamic murmur), aortic sclerosis (no gradient), MR, VSD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo: Vmax, mean gradient, AVA, LVEF.${r(1)}</li><li>Low-flow low-gradient: dobutamine stress echo or CT calcium score.</li><li>ECG (LVH), BNP; exercise test in asymptomatic (unmask symptoms); coronary angiography/CT pre-intervention.</li></ul>
` },

{ id: "staging", title: "AS severity tool", html: `
<p>Enter echo values: the tool grades severity and suggests action.</p>
<div class="calc" data-calc="ascalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Symptomatic severe AS: valve replacement.${r(1)}</li><li>Asymptomatic severe: intervene if LVEF &lt; 50% without other cause, abnormal exercise test, very severe (Vmax ≥ 5), or rapid progression; otherwise 6-monthly review.${r(2)}</li><li>SAVR (younger, low risk, bicuspid) vs TAVI (older, higher risk, suitable anatomy) — Heart Team.${r(3)}</li><li>Medical: treat hypertension cautiously; diuretics for congestion; no therapy slows progression.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")} (cautious); ${dr("atorvastatin")} for CV risk (not AS progression); anticoagulation after mechanical valve (${dr("warfarin")}).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: severe symptomatic AS is high risk — pre-pregnancy intervention.</li><li>Non-cardiac surgery: severe AS raises risk — assess first.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["80-year-old, exertional syncope, Vmax 4.6", "Symptomatic severe AS — TAVI referral"],["Severe AS, needs hip surgery", "Cardiology/anaesthesia assessment"],["Anaemia, GI bleed, AS", "Heyde syndrome — AVR helps"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HF, sudden death, endocarditis, AF, GI bleeding; post-TAVI pacemaker, stroke, leak.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo: severe 6-monthly, moderate yearly, mild 2–3-yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Ejection systolic murmur", [F.s("Echo"), F.a, F.d("Severe AS?"), F.b([["Symptomatic", F.e("Heart Team → SAVR/TAVI")], ["Asymptomatic", F.e("Exercise test, LVEF; surveillance or intervene")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing symptoms to age", "Death without AVR", "Ask about exertion"],["High-dose vasodilators/nitrates", "Collapse", "Caution"],["Missing low-flow low-gradient AS", "Undertreatment", "Calcium score/DSE"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic triad?", "Exertional dyspnoea, angina, syncope.")}
${qa("Intern/MO", "Severe AS echo criteria?", "Vmax ≥ 4 m/s, mean gradient ≥ 40 mmHg, AVA ≤ 1.0 cm².")}
${qa("Specialist", "Who decides SAVR vs TAVI?", "Heart Team (age, risk, anatomy).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Vahanian A, et al. 2021 ESC/EACTS Guidelines for valvular heart disease (PubMed 34931612) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34931612/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">TCTMD. 2021 ESC/EACTS valve guidelines unveil TAVI/SAVR age cut-offs (via search summary). <a href="https://www.tctmd.com/news/2021-esceacts-valve-guidelines-unveil-tavisavr-age-cutoffs-and-earlier-care" target="_blank" rel="noopener">TCTMD</a></li>
<li id="ref-3">Comparison of ESC/EACTS and ACC/AHA valve guidelines (PMC9725093) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9725093" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Integrative evaluation, asymptomatic IIa, Heart Team", "<span class='warn'>Search summary</span>", "ESC/EACTS 2021"],["Numerical thresholds, age cut-offs", "<span class='warn'>Recalled (unverified in search)</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ascalc"]], "qc")}
` }
]
});
