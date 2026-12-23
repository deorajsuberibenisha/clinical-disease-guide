/* Aortic regurgitation — NEW (batch N-206, 22 Dec 2026). Related: valvular-heart-disease, rhd-adult, aortic-stenosis, mitral-regurgitation, endocarditis-adult, marfan-ehlers-danlos, aortic-aneurysm-dissection, hf-adult, heart-disease-pregnancy, echocardiogram-interpretation. Sources (search summaries): Vahanian A, et al. 2021 ESC/EACTS guidelines for management of valvular heart disease (Eur Heart J 2022;43:561–632; EuroIntervention EIJ-E-21-00009; Catania, Leiden, UCL copies; ESC Essential Messages; PMC9725093): ESC Working Group on Cardiovascular Surgery comment — Class I surgery for asymptomatic severe AR with resting LVEF &lt; 50%, LVESD &gt; 50 mm, or LVESD &gt; 25 mm/m² in small patients. ESC Textbook AR chapter: symptoms, LVEF &lt; 50% or LVESD 50 mm strongest surgical indications (inequality rendering unclear). Causes, signs, echo severity criteria, acute AR, earlier surgery IIb (LVESDi &gt; 20, LVEF ≤ 55) in low-risk, aortic dimension thresholds, vasodilator role, RHD prophylaxis recalled, marked. Calculator: arcalc. */
registerPage({
id: "aortic-regurgitation",
title: "Aortic regurgitation",
subtitle: "Aortic regurgitation (AR) is diastolic backflow from the aorta into the left ventricle through an incompetent valve, or from aortic root dilatation. Causes include rheumatic heart disease (common in South Asia), bicuspid valve, endocarditis, degenerative disease, aortic root dilatation (hypertension, Marfan), dissection and syphilis. Acute severe AR (endocarditis, dissection) causes sudden pulmonary oedema and shock, a surgical emergency. Chronic AR causes progressive volume overload, LV dilatation and eventually dysfunction, often with long asymptomatic periods. Signs are an early diastolic murmur at the left sternal edge, collapsing pulse, wide pulse pressure and a displaced apex. Echo grades severity (vena contracta > 6 mm, regurgitant volume ≥ 60 mL, holodiastolic aortic flow reversal) and measures LV size and function and aortic dimensions. ESC/EACTS 2021: surgery for symptomatic severe AR. In asymptomatic severe AR, operate if LVEF ≤ 50%, LVESD > 50 mm or LVESDi > 25 mm/m², and consider earlier in low-risk patients. Also operate for aortic dilatation thresholds. Vasodilators (ACEi/ARB, dihydropyridine) treat hypertension or symptoms when surgery isn't possible. Give rheumatic fever prophylaxis where indicated and endocarditis advice.",
age: "Adolescents and adults", specs: ["cardio","medicine"],
keywords: ["aortic regurgitation","aortic insufficiency","early diastolic murmur","collapsing pulse","bicuspid aortic valve","aortic root dilatation","acute aortic regurgitation","aortic valve replacement","LVESD 50 mm","rheumatic aortic regurgitation","wide pulse pressure","echo aortic regurgitation"],
related: ["valvular-heart-disease","rhd-adult","aortic-stenosis","mitral-regurgitation","endocarditis-adult","marfan-ehlers-danlos","aortic-aneurysm-dissection","hf-adult","heart-disease-pregnancy","echocardiogram-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Surgery for symptomatic severe AR;${r(1,2)} asymptomatic severe AR: surgery if LVEF &lt; 50%, LVESD &gt; 50 mm or LVESDi &gt; 25 mm/m² (Class I).${r(2)}</p>
<div class="glance">
<div><h4>Murmur</h4><p>Early diastolic.</p></div>
<div><h4>Pulse</h4><p>Collapsing.</p></div>
<div><h4>Echo</h4><p>Severity, LV.</p></div>
<div><h4>Operate</h4><p>Symptoms.</p></div>
<div><h4>Or</h4><p>LVEF &lt; 50, LVESD &gt; 50.</p></div>
<div><h4>Acute</h4><p>Emergency.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Rheumatic heart disease remains the leading cause of AR in Bhutan; continue benzathine penicillin prophylaxis and refer to JDWNRH cardiology for echo surveillance; valve surgery is arranged abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Chronic severe AR may stay asymptomatic for years; once symptoms or LV dysfunction appear, outcome worsens without surgery ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Volume and pressure overload → eccentric hypertrophy → LV dilatation → dysfunction; low diastolic pressure reduces coronary perfusion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>≥ vs &gt; 50 mm thresholds; earlier surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional dyspnoea, palpitations, angina; collapsing pulse, wide pulse pressure, displaced apex, Austin Flint murmur.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pulmonary regurgitation, MS (diastolic murmur), PDA, hyperdynamic states.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo: severity, LVEF, LVESD/LVESDi, aortic root/ascending aorta.</li><li>ECG, CXR; CMR if echo uncertain; CT aorta.</li><li>Blood cultures if endocarditis suspected.</li></ul>
` },

{ id: "staging", title: "AR tool", html: `
<p>Enter echo values: the tool checks surgical thresholds.</p>
<div class="calc" data-calc="arcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute severe AR: urgent surgery; vasodilators/inotropes as bridge; no balloon pump.</li><li>Chronic severe symptomatic: valve replacement/repair.${r(2)}</li><li>Asymptomatic severe: surgery at LV thresholds; otherwise echo every 6–12 months.${r(2)}</li><li>BP control (ACEi/ARB, amlodipine); beta-blockers in Marfan.</li><li>RHD secondary prophylaxis; dental hygiene.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")}; ${dr("losartan")}; ${dr("amlodipine")}; ${dr("furosemide")}; ${dr("benzathine_pen")}; ${dr("bisoprolol")} (Marfan).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: usually tolerated; assess LV function.</li><li>Marfan/bicuspid: aortic dimension surveillance.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Endocarditis, acute pulmonary oedema, AR", "Emergency surgery"],["Asymptomatic, LVESD 52 mm", "Refer for surgery"],["Chest pain + new AR", "Exclude aortic dissection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, arrhythmia, endocarditis, sudden death (rare).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo 6–12-monthly for severe; 1–2-yearly moderate.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Severe AR on echo", [F.s("Symptoms? LV size/function"), F.a, F.d("Symptoms or LV threshold?"), F.b([["Yes", F.e("Valve surgery")], ["No", F.e("Echo surveillance, BP control")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for symptoms", "Irreversible LV damage", "Track LVESD/LVEF"],["Missing dissection", "Death", "CT aorta"],["Beta-blocker in severe AR (non-Marfan)", "Prolongs diastole", "Vasodilators"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Murmur of AR?", "Early diastolic, left sternal edge.")}
${qa("Intern/MO", "Pulse sign?", "Collapsing (water-hammer) pulse.")}
${qa("Specialist", "Asymptomatic surgery thresholds?", "LVEF &lt; 50%, LVESD &gt; 50 mm, LVESDi &gt; 25 mm/m².")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC Textbook. Aortic regurgitation (via search summary). <a href="https://academic.oup.com/esc/book/35489/chapter/499700004" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ESC WG Cardiovascular Surgery. Comment on 2021 ESC/EACTS VHD guidelines (via search summary). <a href="https://escardio.org/Working-groups/Working-Group-on-Cardiovascular-Surgery/Publications/comment-on-2021-esc-eacts-guidelines-for-the-management-of-valvular-heart-disease" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">2021 ESC/EACTS VHD guidelines (EuroIntervention) (via search summary). <a href="https://eurointervention.pcronline.com/doi/10.4244/EIJ-E-21-00009" target="_blank" rel="noopener">EuroIntervention</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgical thresholds", "<span class='warn'>Search summary</span>", "ESC"],["Causes, echo criteria, acute AR", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "arcalc"]], "qc")}
` }
]
});
