/* Left ventricular hypertrophy (LVH): ECG and echo approach — NEW (batch N-238, 22 Dec 2026). Related: htn-adult, ecg-interpretation, echocardiogram-interpretation, hypertrophic-cardiomyopathy, aortic-stenosis, cardiomyopathy-adult, amyloidosis, hf-adult, cardiovascular-risk-assessment, af-adult. Sources (search summaries): ECG LVH criteria studies (PMC7358819; PMC10337698; PMC4750022 tables; PubMed 31724804; Bacharova/Estes review PubMed 28359515): Sokolow-Lyon SV1+RV5/6 ≥ 35 mm; Cornell RaVL+SV3 ≥ 28 mm men, ≥ 20 mm women; Cornell product 2440 mm·ms; ASE echo LVMI &gt; 115 g/m² men, &gt; 95 women; Sokolow-Lyon, Romhilt and others specificity &gt; 90% but insensitive; Cornell superior discrimination; echo LVH better long-term predictor than ECG LVH (PMC8461736). Causes, HCM thresholds, athlete heart, amyloid low voltage, drug regression and management recalled, marked. Calculator: lvhcalc. */
registerPage({
id: "left-ventricular-hypertrophy",
title: "Left ventricular hypertrophy (LVH): ECG and echo approach",
subtitle: "LVH is an increase in LV mass. It is a marker of target-organ damage and an independent predictor of stroke, heart failure, AF and death. ECG criteria (specific but insensitive, over 90% specificity): Sokolow–Lyon: S V1 + R V5 or V6 ≥ 35 mm; Cornell voltage: R aVL + S V3 ≥ 28 mm (men) or ≥ 20 mm (women). Cornell product ≥ 2440 mm·ms; Strain pattern (ST depression and T inversion in lateral leads) indicates worse prognosis; Voltage criteria are unreliable in thin young people and athletes; Echo (the reference): LV mass index over 115 g/m² (men) or over 95 g/m² (women) (ASE/EACVI). Relative wall thickness separates concentric from eccentric hypertrophy. Wall thickness ≥ 15 mm (≥ 13 mm with family history) suggests HCM. Causes: Hypertension (the commonest); Aortic stenosis; Hypertrophic cardiomyopathy (asymmetric septal; family history; sudden death risk); Athlete's heart (mild, regresses with detraining, normal diastolic function); Infiltrative: cardiac amyloidosis (low ECG voltage despite thick walls), Fabry; Obesity, CKD, coarctation, acromegaly; Management: Control BP. ACEi/ARB and calcium-channel blockers regress LVH most; beta-blockers least; Treat AS (valve replacement when indicated); HCM: specialist care, family screening, SCD risk assessment; Amyloid: specific therapy (tafamidis for ATTR); Treat CV risk factors; Investigate LVH found on ECG with echo, especially in young people, with a murmur, without hypertension, or with syncope.",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["left ventricular hypertrophy","LVH ECG criteria","Sokolow-Lyon 35 mm","Cornell voltage 28 20 mm","LV strain pattern","LV mass index 115 95","concentric hypertrophy","hypertensive heart disease","LVH regression ACE inhibitor ARB","hypertrophic cardiomyopathy vs athlete heart","cardiac amyloidosis low voltage","target organ damage hypertension"],
related: ["htn-adult","echocardiogram-interpretation","hypertrophic-cardiomyopathy","aortic-stenosis","cardiomyopathy-adult","amyloidosis","hf-adult","cardiovascular-risk-assessment","af-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ECG LVH (Sokolow–Lyon ≥ 35 mm, Cornell ≥ 28/20 mm) is specific but insensitive — confirm with echo (LVMI &gt; 115/95 g/m²); commonest cause is hypertension; consider aortic stenosis, HCM, athlete's heart and amyloid; ACEi/ARB/CCB regress LVH.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Sokolow</h4><p>≥ 35 mm.</p></div>
<div><h4>Cornell</h4><p>≥ 28 / 20 mm.</p></div>
<div><h4>Echo</h4><p>&gt; 115 / 95 g/m².</p></div>
<div><h4>Commonest</h4><p>Hypertension.</p></div>
<div><h4>Think</h4><p>AS, HCM, amyloid.</p></div>
<div><h4>Regress</h4><p>ACEi/ARB/CCB.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Uncontrolled hypertension is the main cause of LVH in Bhutan; ECG is widely available and echo at referral hospitals — LVH on ECG should prompt intensified BP control under HEARTS ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A key sign of hypertensive target-organ damage ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Pressure or volume overload, or myocardial disease/infiltration.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best ECG criterion.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often none; heaving apex, S4, features of cause.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypertensive heart disease, AS, HCM, athlete, amyloid, Fabry.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, echo.</li><li>Cardiac MRI for HCM/infiltration; genetic testing in HCM.</li></ul>
` },

{ id: "staging", title: "LVH ECG tool", html: `
<p>Enter ECG voltages and sex: the tool applies criteria.</p>
<div class="calc" data-calc="lvhcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>BP control; treat cause.${r(3)}</li><li>Specialist care for HCM/amyloid.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")}; ${dr("losartan")}; ${dr("amlodipine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: specialist assessment.</li><li>Young with LVH: exclude HCM.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Age 22, voltage LVH only, athlete", "Echo; likely normal variant"],["Thick walls, low ECG voltage", "Suspect amyloid — MRI, scintigraphy"],["LVH + ESM + syncope", "Severe AS — echo urgently"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HF, AF, stroke, sudden death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo after BP control 1–2 years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("LVH on ECG", [F.s("Echo"), F.a, F.d("Hypertension explains?"), F.b([["Yes", F.e("Intensify BP control")], ["No", F.e("AS, HCM, amyloid work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring ECG LVH", "Undertreated HTN", "Treat as TOD"],["Labelling athletes as HCM", "Unnecessary restriction", "Specialist echo/MRI"],["Missing amyloid", "Untreated disease", "Voltage–mass mismatch"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sokolow–Lyon?", "SV1 + RV5/6 ≥ 35 mm.")}
${qa("Intern/MO", "Commonest cause?", "Hypertension.")}
${qa("Specialist", "Amyloid clue?", "Low voltage despite thick walls.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ECG criteria for LVH (PMC7358819) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7358819" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Electrocardiographic criteria for LVH (PubMed 28359515) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28359515/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Echo vs ECG LVH prognosis (PMC8461736) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8461736" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ECG and echo thresholds, accuracy", "<span class='warn'>Search summary</span>", "Studies"],["Causes, HCM, amyloid, drug regression", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lvhcalc"]], "qc")}
` }
]
});
