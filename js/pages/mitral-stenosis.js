/* Mitral stenosis (mostly rheumatic) — NEW (batch N-365, 22 Dec 2026). Related: rhd-adult, rhd-child, valvular-heart-disease, mitral-regurgitation, af-adult, warfarin-inr-management, hf-adult, endocarditis-adult, prosthetic-heart-valves, pulmonary-hypertension. Sources (search summaries): 2020 ACC/AHA Guideline for the management of valvular heart disease (PubMed 33332149; AHA Top things to know; ACC Key perspectives Part 2 — severe rheumatic MS MVA ≤ 1.5 cm²; PBMC for stage D with favourable morphology and < moderate MR; not for calcific MS; rheumatic MS or mechanical valve + AF → VKA; heart team; pregnancy — intervene before pregnancy if severe, during pregnancy if refractory); Cleveland Clinic mitral perspective. INVICTUS (NEJM 2022) VKA superiority, signs, medical therapy, prophylaxis, Wilkins recalled, marked. Calculator: mitstencalc. */
registerPage({
id: "mitral-stenosis",
title: "Mitral stenosis (mostly rheumatic)",
subtitle: "Covered by the 2020 ACC/AHA valve guideline (via search summary). Severe rheumatic MS: mitral valve area 1.5 cm² or less; Severe symptomatic MS with favourable valve anatomy and less than moderate MR: percutaneous balloon mitral commissurotomy. It does not help calcific MS; AF with rheumatic MS: vitamin K antagonist, not CHA2DS2-VASc-based DOAC (INVICTUS found rivaroxaban inferior; recalled); Pregnancy: intervene before pregnancy if severe; Decisions by a heart team; Recalled: Dyspnoea, AF, haemoptysis, embolism; Opening snap and mid-diastolic rumble; Rate control (beta-blocker) and diuretic; Benzathine penicillin secondary prophylaxis; Wilkins score (8 or less favours balloon valvotomy);",
age: "Adolescents and adults, especially women in endemic regions", specs: ["cardio","medicine"],
keywords: ["mitral stenosis","rheumatic heart disease","mitral valve area","balloon mitral valvotomy","PBMC","Wilkins score","atrial fibrillation warfarin","INVICTUS","opening snap","mitral stenosis pregnancy","benzathine penicillin prophylaxis","haemoptysis valve"],
related: ["rhd-adult","rhd-child","valvular-heart-disease","mitral-regurgitation","af-adult","warfarin-inr-management","hf-adult","endocarditis-adult","prosthetic-heart-valves","pulmonary-hypertension"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mitral stenosis is almost always rheumatic, often in young women: suspect it with breathlessness, palpitations from atrial fibrillation, haemoptysis or a stroke, and a low rumbling diastolic murmur; confirm with echocardiography (severe when valve area is 1.5 cm² or less), give warfarin — not a DOAC — if there is atrial fibrillation, control rate and fluid, continue penicillin prophylaxis, and refer symptomatic severe cases for balloon valvotomy or surgery, ideally before any pregnancy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Rheumatic.</p></div>
<div><h4>Severe</h4><p>MVA ≤ 1.5 cm².</p></div>
<div><h4>AF</h4><p>Warfarin, not DOAC.</p></div>
<div><h4>Fix</h4><p>Balloon valvotomy.</p></div>
<div><h4>Pregnancy</h4><p>Treat before.</p></div>
<div><h4>Prevent</h4><p>Benzathine penicillin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, rheumatic heart disease remains a leading acquired heart disease in young adults; echocardiography is at JDWNRH and regional hospitals, and balloon valvotomy or surgery requires referral to India ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Major cause of heart failure and stroke in young people in LMICs (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Commissural fusion → LA pressure rise → AF, pulmonary hypertension.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of intervention in asymptomatic severe MS.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional dyspnoea, orthopnoea, AF, haemoptysis, malar flush, loud S1, opening snap.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>LA myxoma, cor triatriatum, mitral annular calcification.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG (AF, P mitrale), CXR, echo (MVA, gradient, PASP, Wilkins score), TOE before PBMC.</li></ul>
` },

{ id: "staging", title: "Mitral stenosis tool", html: `
<p>Enter echo values: the tool grades severity.</p>
<div class="calc" data-calc="mitstencalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anticoagulation, rate control, diuretics, intervention.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("warfarin")} (INR 2–3) if AF/thrombus/embolism; ${dr("bisoprolol")} for rate; ${dr("furosemide")}; ${dr("benzathine_pen")} secondary prophylaxis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: beta-blockers, diuretics; PBMC if refractory.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pregnant, severe MS, pulmonary oedema", "Beta-blocker, diuretic; PBMC"],["AF on rivaroxaban", "Switch to warfarin"],["LA thrombus on TOE", "Anticoagulate; delay PBMC"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AF, stroke, pulmonary hypertension, heart failure, endocarditis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo yearly (severe), 3–5 yearly (mild).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Mitral stenosis", [F.s("Echo: MVA, gradient, morphology"), F.a, F.d("Severe + symptoms?"), F.b([["Yes", F.e("PBMC if favourable; else surgery")], ["No", F.e("Monitor; anticoagulate if AF")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["DOAC in rheumatic MS AF", "More strokes", "Warfarin"],["Fast AF untreated", "Pulmonary oedema", "Rate control"],["Stopping penicillin prophylaxis", "Recurrent ARF", "Continue"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Murmur?", "Mid-diastolic rumble with opening snap.")}
${qa("Intern/MO", "AF anticoagulant?", "Warfarin.")}
${qa("Specialist", "Severe MS threshold?", "MVA ≤ 1.5 cm².")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2020 ACC/AHA valve guideline (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/33332149/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AHA Top things to know (via search summary). <a href="https://professional.heart.org/en/science-news/2020-acc-aha-guideline-for-the-management-of-patients-with-valvular-heart-disease/top-things-to-know" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-3">ACC Key perspectives Part 2 (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2020/12/16/22/00/2020-ACC-AHA-VHD-GL-Pt-2-GL-VHD" target="_blank" rel="noopener">ACC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Severity, PBMC, VKA", "<span class='warn'>Search summary</span>", "ACC/AHA 2020"],["INVICTUS, Wilkins", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mitstencalc"]], "qc")}
` }
]
});
