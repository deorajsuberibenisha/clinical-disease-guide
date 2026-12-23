/* Mitral regurgitation — NEW (batch N-182, 22 Dec 2026). Related: valvular-heart-disease, aortic-stenosis, rhd-adult, hf-adult, af-adult, endocarditis-adult, acs-adult, dilated-cardiomyopathy, heart-disease-pregnancy, palpitations-approach. Sources (search summaries): 2021 ESC/EACTS VHD guideline (iris.unict.it PDF; PubMed 34931612; ESC Working Group on Cardiovascular Surgery comment; EMJ review; table PMC9725093 T3/T7/T15): severe MR EROA ≥ 40 mm² (secondary ≥ 30 mm² if elliptical), RVol ≥ 60 mL, RF ≥ 50%; LVESD ≥ 40 mm structural marker; symptomatic primary MR — surgery Class I, repair preferred when durable; asymptomatic with LV dysfunction (LVESD ≥ 40 mm and/or LVEF ≤ 60%) Class I (cut-off lowered from 45 mm); IIa when LVESD &lt; 40 and LVEF &gt; 60 with AF or pulmonary hypertension; secondary severe MR symptomatic despite GDMT ± CRT — surgery/intervention Class I; TEER indication added (class unverified). Acute MR (papillary rupture, endocarditis) emergency, SPAP &gt; 50, LA dilatation, rheumatic MR, MVP benign course recalled, marked. Calculator: mrcalc. */
registerPage({
id: "mitral-regurgitation",
title: "Mitral regurgitation",
subtitle: "Mitral regurgitation is either primary or secondary. Primary (degenerative) MR comes from leaflet or chordal disease such as prolapse, flail leaflet, rheumatic disease or endocarditis. Secondary (functional) MR comes from LV or atrial dilatation. It causes breathlessness, fatigue, AF, and a pansystolic murmur radiating to the axilla. Severe MR is EROA ≥ 40 mm² (≥ 30 mm² if the orifice is elliptical in secondary MR), regurgitant volume ≥ 60 mL, or regurgitant fraction ≥ 50%. Surgery, preferably repair, is indicated for symptoms or for LVESD ≥ 40 mm or LVEF ≤ 60%. Secondary MR is treated with heart-failure therapy, then intervention or TEER.",
age: "Adults (degenerative &gt; 50; rheumatic younger)", specs: ["cardio","medicine"],
keywords: ["mitral regurgitation","MR","mitral valve prolapse","flail leaflet","pansystolic murmur","primary mitral regurgitation","secondary functional MR","mitral valve repair","TEER","MitraClip","acute mitral regurgitation","papillary muscle rupture"],
related: ["valvular-heart-disease","aortic-stenosis","rhd-adult","hf-adult","af-adult","endocarditis-adult","acs-adult","dilated-cardiomyopathy","heart-disease-pregnancy","palpitations-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe MR: EROA ≥ 40 mm², RVol ≥ 60 mL, RF ≥ 50%;${r(1)} surgery (repair) for symptoms or LVESD ≥ 40 mm/LVEF ≤ 60%;${r(2)} secondary MR: GDMT first, then intervention.${r(1)}</p>
<div class="glance">
<div><h4>Murmur</h4><p>Pansystolic to axilla.</p></div>
<div><h4>Type</h4><p>Primary vs secondary.</p></div>
<div><h4>Echo</h4><p>EROA, RVol, LV size.</p></div>
<div><h4>Surgery</h4><p>Repair preferred.</p></div>
<div><h4>Secondary</h4><p>HF therapy, TEER.</p></div>
<div><h4>Acute</h4><p>Emergency.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rheumatic MR remains important in Bhutan — continue secondary penicillin prophylaxis and refer severe MR for surgery before LV function fails ${LB.loc()}. Echo surveillance at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest valve lesion in community surveys; degenerative MR most common in high-income settings, rheumatic in LMICs ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Volume overload → LA and LV dilatation → AF, pulmonary hypertension, LV dysfunction (LVEF overestimates function).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>LVESD threshold now 40 mm (was 45); TEER class for secondary MR.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Dyspnoea, fatigue, palpitations (AF); pansystolic murmur at apex to axilla, displaced apex, S3; acute MR — sudden pulmonary oedema, shock, soft murmur.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Tricuspid regurgitation, VSD, AS, HCM.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Transthoracic echo: mechanism, EROA, RVol, LVESD, LVEF, SPAP; TOE for repair planning.${r(1)}</li><li>ECG (AF), BNP; exercise echo; coronary assessment pre-surgery.</li></ul>
` },

{ id: "staging", title: "MR severity tool", html: `
<p>Enter echo values: the tool gives severity and indication.</p>
<div class="calc" data-calc="mrcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Primary severe MR: surgery (repair) if symptomatic, LVESD ≥ 40 mm, LVEF ≤ 60%; consider if AF or SPAP &gt; 50 mmHg.${r(1,2)}</li><li>Secondary MR: GDMT (ARNI/ACEi, beta-blocker, MRA, SGLT2i), CRT; then surgery or TEER if still symptomatic.${r(1)}</li><li>Acute MR: vasodilators, diuretics, IABP; emergency surgery.</li><li>AF: anticoagulate.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; ${dr("sacubitril")}; ${dr("bisoprolol")}; ${dr("spironolactone")}; ${dr("dapagliflozin")}; ${dr("warfarin")} for rheumatic MR with AF.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Mitral valve prolapse: mostly benign; watch for flail leaflet and arrhythmia.</li><li>Pregnancy: MR usually well tolerated.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Sudden pulmonary oedema 4 days after MI, new murmur", "Papillary muscle rupture — emergency surgery"],["Asymptomatic severe MR, LVESD 42 mm", "Refer for repair"],["Dilated cardiomyopathy with severe MR", "Optimise GDMT; then TEER/surgery"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AF, HF, pulmonary hypertension, endocarditis, irreversible LV dysfunction.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo 6–12-monthly for severe asymptomatic; yearly moderate.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Pansystolic murmur at apex", [F.s("Echo — mechanism and severity"), F.a, F.d("Primary or secondary?"), F.b([["Primary severe", F.e("Symptoms/LVESD ≥ 40/LVEF ≤ 60 → repair")], ["Secondary", F.e("GDMT ± CRT → surgery/TEER")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for symptoms when LV dilating", "Irreversible LV dysfunction", "Use LVESD/LVEF"],["Missing acute MR (soft murmur)", "Death", "Echo in shock"],["Stopping rheumatic prophylaxis", "Recurrence", "Continue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Murmur of MR?", "Pansystolic at apex radiating to axilla.")}
${qa("Intern/MO", "Severe MR EROA?", "≥ 40 mm².")}
${qa("Specialist", "Asymptomatic surgical triggers?", "LVESD ≥ 40 mm and/or LVEF ≤ 60%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2021 ESC/EACTS Guidelines for valvular heart disease (full text, iris.unict.it) (via search summary). <a href="https://www.iris.unict.it/retrieve/1507293c-1b87-4213-8fa6-eb53af52bfcc/2021%20ESC%20EACTS%20Guidelines.pdf" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ESC Working Group on Cardiovascular Surgery. Comment on 2021 ESC/EACTS guidelines (via search summary). <a href="https://escardio.org/Working-groups/Working-Group-on-Cardiovascular-Surgery/Publications/comment-on-2021-esc-eacts-guidelines-for-the-management-of-valvular-heart-disease" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">EMJ. Outlining the 2021 ESC Guidelines for VHD (via search summary). <a href="https://www.emjreviews.com/cardiology/news/outlining-the-2021-esc-guidelines-for-the-management-of-valvular-heart-disease/" target="_blank" rel="noopener">EMJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Severity thresholds, surgical triggers, secondary MR", "<span class='warn'>Search summary</span>", "ESC/EACTS 2021"],["Acute MR, GDMT details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mrcalc"]], "qc")}
` }
]
});
