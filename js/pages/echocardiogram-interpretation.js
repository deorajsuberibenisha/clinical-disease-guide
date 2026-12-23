/* Echocardiogram report interpretation — NEW (batch N-170, 22 Dec 2026). Related: hf-adult, valvular-heart-disease, cardiomyopathy-adult, pericarditis-adult, af-adult, pulmonary-hypertension, achd-adult, endocarditis-adult, pocus-basics, takotsubo-cardiomyopathy. Sources (search summaries): HF classification by EF (HFrEF ≤ 40%, HFmrEF 41–49%, HFpEF ≥ 50%; ESC/AHA universal definition). ASE Adult Echo Reporting Standard (2025 draft): report stenosis as mild, moderate or severe; avoid hedged terms. Diastolic function review/table: E/e′ &gt; 15 indicates raised filling pressure; E/A patterns delayed relaxation &lt; 0.8, pseudonormal 0.8–1.5, restrictive ≥ 2; grading I–IV. TAPSE ≥ 17 mm normal. BHF patient guide. AS thresholds (severe: Vmax ≥ 4 m/s, mean gradient ≥ 40 mmHg, AVA &lt; 1.0 cm²), PASP &gt; 35–40 suggestive of PH, LA volume index &gt; 34 recalled from ACC/AHA/ESC, marked. Calculator: echocalc. */
registerPage({
id: "echocardiogram-interpretation",
title: "Echocardiogram report interpretation",
subtitle: "An echo report describes heart structure and function. It gives LV ejection fraction (heart failure categories at ≤ 40%, 41–49% and ≥ 50%), wall motion, diastolic function (E/e′, left atrial size), right ventricular function (TAPSE), pulmonary pressure, valves, and the pericardium. Turn the numbers into a diagnosis and a plan, and compare with previous studies.",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["echocardiogram","echo report","echocardiography interpretation","ejection fraction","LVEF","HFrEF","HFmrEF","HFpEF","diastolic dysfunction","E/e prime","TAPSE","PASP","pulmonary hypertension echo","aortic stenosis echo","regional wall motion"],
related: ["hf-adult","valvular-heart-disease","cardiomyopathy-adult","pericarditis-adult","af-adult","pulmonary-hypertension","achd-adult","endocarditis-adult","pocus-basics","takotsubo-cardiomyopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">HF by EF: ≤ 40% reduced, 41–49% mildly reduced, ≥ 50% preserved;${r(1)} E/e′ &gt; 15 suggests raised filling pressure;${r(2)} TAPSE ≥ 17 mm is normal RV function.${r(2)}</p>
<div class="glance">
<div><h4>LVEF</h4><p>≥ 50% normal.</p></div>
<div><h4>Diastolic</h4><p>E/e′, LA size.</p></div>
<div><h4>RV</h4><p>TAPSE ≥ 17.</p></div>
<div><h4>PASP</h4><p>PH screen.</p></div>
<div><h4>Valves</h4><p>Mild/mod/severe.</p></div>
<div><h4>Pericardium</h4><p>Effusion?</p></div>
</div>
${box("bt", "Bhutan note", `<p>Echocardiography is done at JDWNRH and regional referral hospitals; rheumatic valve disease remains a key finding in young patients ${LB.loc()}. Send the report with the patient on referral and compare with previous studies ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Transthoracic echo (TTE) is first-line; transoesophageal (TOE) for endocarditis, LA appendage thrombus, prosthetic valves ${LB.exp()}.</p>
` },

{ id: "patho", title: "LV systolic function", html: `
${tbl(["LVEF", "Category"], [["≥ 50%", "Normal / HFpEF if HF symptoms"],["41–49%", "Mildly reduced (HFmrEF)"],["≤ 40%", "Reduced (HFrEF)"],["≤ 30%", "Severely reduced"]])}
<p>Regional wall motion abnormalities suggest ischaemia/infarction; global hypokinesia suggests cardiomyopathy.${r(1)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diastolic grading algorithms and normal ranges vary between societies and laboratories.${r(2,3)}</p>
` },

{ id: "presentation", title: "Diastolic function", html: `
<ul><li>E/e′ average &gt; 14–15: raised LV filling pressure.${r(2)}</li><li>LA volume index &gt; 34 mL/m², TR velocity &gt; 2.8 m/s support ${LB.exp()}.</li><li>Grade I (impaired relaxation), II (pseudonormal), III (restrictive).</li></ul>
` },

{ id: "ddx", title: "Right heart and pressures", html: `
<p>TAPSE &lt; 17 mm = RV dysfunction;${r(2)} PASP estimated from TR velocity + RA pressure; &gt; 35–40 mmHg suggests pulmonary hypertension ${LB.exp()}.</p>
` },

{ id: "invest", title: "Valves", html: `
${tbl(["Lesion", "Severe if"], [["Aortic stenosis", "Vmax ≥ 4 m/s, mean gradient ≥ 40 mmHg, AVA &lt; 1.0 cm²"],["Mitral stenosis", "MVA ≤ 1.5 cm²"],["Regurgitation", "Graded by vena contracta, EROA, regurgitant volume"]])}
<p>${LB.exp()}</p>
` },

{ id: "staging", title: "Echo report interpreter", html: `
<p>Enter values: the tool summarises the findings.</p>
<div class="calc" data-calc="echocalc"></div>
` },

{ id: "manage", title: "Acting on results", html: `
<ul><li>HFrEF: start the four pillars (ACEi/ARNI, beta-blocker, MRA, SGLT2i).</li><li>HFpEF: diuretics, SGLT2i, treat BP/AF.</li><li>Severe symptomatic valve disease: cardiology/surgery referral.</li><li>Effusion with tamponade features: urgent drainage.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("bisoprolol")}, ${dr("enalapril")}, ${dr("spironolactone")}, ${dr("dapagliflozin")}, ${dr("furosemide")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: mild physiological changes; peripartum cardiomyopathy.</li><li>Athletes: mild LV dilatation/hypertrophy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["EF 55%, E/e′ 18, LA dilated, breathless", "HFpEF likely"],["Low gradient AS with low EF", "Dobutamine stress echo / CT calcium score"],["PASP 60, normal LV", "Pulmonary hypertension work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misreading normal EF as normal heart; missing HFpEF; overcalling mild regurgitation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat echo after 3 months of HFrEF therapy; valve surveillance intervals by severity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Echo report", [F.s("LVEF + wall motion"), F.a, F.d("EF ≤ 40%?"), F.b([["Yes", F.e("HFrEF — guideline therapy")], ["No", F.e("Check diastolic, valves, RV, pericardium")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal EF = no heart failure", "Missed HFpEF", "Check diastolic indices"],["Ignoring RV/PASP", "Missed PH/PE", "Read the whole report"],["No comparison with old echo", "Missed change", "Compare"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "EF defining HFrEF?", "≤ 40%.")}
${qa("Intern/MO", "E/e′ suggesting high filling pressure?", "&gt; 14–15.")}
${qa("Specialist", "Severe AS peak velocity?", "≥ 4 m/s.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Heart failure classification by ejection fraction (PMC9664574 table) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9664574/table/tbl2" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Echo report interpretation (UCSD anesthesia teaching; NBK2215) (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK2215" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">ASE. Adult echocardiography reporting standard (2025 draft) (via search summary). <a href="https://www.asecho.org/wp-content/uploads/2025/03/Adult-Echo-Reporting-Standard-GL_Public-Comment.pdf" target="_blank" rel="noopener">ASE</a></li>
<li id="ref-4">British Heart Foundation. How to read an echocardiogram report (via search summary). <a href="https://www.bhf.org.uk/informationsupport/heart-matters-magazine/medical/ask-the-experts/how-to-read-an-echocardiogram-report" target="_blank" rel="noopener">BHF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["EF categories, E/e′, TAPSE, reporting", "<span class='warn'>Search summary</span>", "PMC/ASE"],["AS thresholds, PASP, LAVI", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "echocalc"]], "qc")}
` }
]
});
