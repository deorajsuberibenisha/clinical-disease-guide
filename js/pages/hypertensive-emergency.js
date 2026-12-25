/* Hypertensive emergency and severe hypertension — NEW (batch N-198, 22 Dec 2026). Related: htn-adult, htn-child, hypertensive-retinopathy, pres, aortic-aneurysm-dissection, stroke-adult, acs-adult, hf-adult, preeclampsia-preg, phaeochromocytoma. Sources (search summaries): van den Born BJH, et al. ESC Council on hypertension position document on management of hypertensive emergencies (ESC 365): very high BP with acute organ damage; type of organ damage determines drug, target BP, timeframe; without acute HMOD not an emergency — oral agents, observation, discharge. McEvoy JW, et al. 2024 ESC Guidelines for elevated BP and hypertension (Eur Heart J 2024;45:3912–4018; OUP 45/44/4682). MSD/Merck Manual Professional Hypertensive emergencies: urgency SBP &gt; 180 without TOD; MAP 20–25% reduction over 1–2 h; IV nitroprusside, fenoldopam, nicardipine, labetalol, clevidipine, esmolol; avoid labetalol in asthma; urgency 2 oral agents, outpatient follow-up. Latin American guideline table (PMC10069676): encephalopathy 20–25% MAP immediately; malignant HTN over several hours; repisalud document. Dissection SBP &lt; 120 within 20 min, stroke thresholds, pre-eclampsia &lt; 160/110, TMA, oral regimens, secondary causes recalled, marked. Calculator: hecalc. */
registerPage({
id: "hypertensive-emergency",
title: "Hypertensive emergency and severe hypertension",
subtitle: "A hypertensive emergency is severe hypertension, usually above 180/110, with acute hypertension-mediated organ damage (HMOD). That damage can be encephalopathy, stroke or intracranial haemorrhage, acute coronary syndrome, acute pulmonary oedema, aortic dissection, AKI, malignant hypertension with retinal haemorrhages or papilloedema, thrombotic microangiopathy, eclampsia, or catecholamine crisis. Severe hypertension without acute organ damage (\"urgency\") needs oral treatment and early review, not rapid IV lowering. In emergencies, the ESC position document says the type of organ damage determines the drug, target and pace. A general aim is to reduce mean arterial pressure by 20–25% over 1–2 hours with titratable IV agents (labetalol, nicardipine, GTN, nitroprusside), with exceptions. In aortic dissection, aim for systolic < 120 within 20 minutes. In pre-eclampsia, aim for < 160/110. Ischaemic stroke has its own thresholds (thrombolysis < 185/110). Look for secondary causes and non-adherence.",
age: "Adults", specs: ["cardio","emerg","medicine","neph"],
keywords: ["hypertensive emergency","hypertensive urgency","malignant hypertension","hypertensive crisis","acute hypertension-mediated organ damage","hypertensive encephalopathy","IV labetalol","nicardipine","GTN infusion","severe hypertension 180/120","papilloedema hypertension","BP reduction 25%"],
related: ["htn-adult","htn-child","hypertensive-retinopathy","pres","aortic-aneurysm-dissection","stroke-adult","acs-adult","hf-adult","preeclampsia-preg","phaeochromocytoma"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Organ damage type determines drug, target and timeframe;${r(1)} no acute HMOD = oral treatment and discharge after observation;${r(1,2)} usual target MAP ↓ 20–25% over 1–2 h.${r(2)}</p>
<div class="glance">
<div><h4>BP</h4><p>&gt; 180/110.</p></div>
<div><h4>Key</h4><p>Organ damage.</p></div>
<div><h4>Emergency</h4><p>IV, ICU.</p></div>
<div><h4>Urgency</h4><p>Oral.</p></div>
<div><h4>Target</h4><p>MAP ↓ 20–25%.</p></div>
<div><h4>Dissection</h4><p>SBP &lt; 120.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NEML 2025 lists IV labetalol 5 mg/mL (20 mL vial) at national, regional and district hospitals, hydralazine injection 20 mg/mL down to PHC, and sodium nitroprusside 50 mg powder at national and regional referral hospitals. Nicardipine is not listed; check stock ${LB.loc()}. In BHUs give oral amlodipine/nifedipine SR for urgency and refer emergencies; do not use sublingual nifedipine capsules ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1–2% of hypertensive patients develop an emergency; non-adherence is common ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failure of autoregulation leads to endothelial injury, fibrinoid necrosis, natriuresis and volume depletion, and further vasoconstriction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pace of reduction by organ; drug preference.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, confusion, seizures, visual loss, chest/back pain, dyspnoea, oliguria; fundal haemorrhages/exudates/papilloedema.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pain/anxiety-related BP rise, white-coat, drug use (cocaine, amphetamine), withdrawal (clonidine, alcohol).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Fundoscopy, ECG, troponin, U&E, urinalysis (blood/protein), FBC/smear (TMA), LDH.</li><li>CXR; CT head if neurological signs; CT aorta if dissection suspected.</li><li>Pregnancy test; later: secondary hypertension screen.</li></ul>
` },

{ id: "staging", title: "Hypertensive emergency tool", html: `
<p>Enter BP and tick organ damage: the tool classifies and gives targets.</p>
<div class="calc" data-calc="hecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emergency: HDU/ICU, arterial line, titratable IV agent; MAP ↓ 20–25% in 1–2 h, then to 160/100 over 2–6 h, normal over 24–48 h.${r(2)}</li><li>Dissection: beta-blocker first, SBP &lt; 120, HR &lt; 60.</li><li>Pulmonary oedema/ACS: GTN (+ diuretic in oedema).</li><li>Pre-eclampsia: labetalol, nifedipine, hydralazine; magnesium.</li><li>Urgency: oral agents, recheck within days.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("labetalol")}; ${dr("hydralazine")}; ${dr("gtn")}; ${dr("nifedipine")}; ${dr("amlodipine")}; ${dr("furosemide")}; ${dr("magnesium_sulfate")}; nicardipine, nitroprusside, esmolol (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: treat ≥ 160/110 within 1 hour.</li><li>Phaeochromocytoma: alpha-blockade (phentolamine) before beta.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BP 210/120, asymptomatic, normal tests", "Urgency: oral drugs, review 1–3 days"],["BP 220/130 + confusion + papilloedema", "Encephalopathy: IV labetalol, ICU"],["Ischaemic stroke, BP 200/110, not for lysis", "Do not lower unless &gt; 220/120"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, MI, renal failure, blindness; also from over-rapid lowering (watershed ischaemia).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Close outpatient follow-up; adherence; secondary causes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("BP &gt; 180/110", [F.s("Look for acute organ damage"), F.a, F.d("Organ damage?"), F.b([["Yes", F.e("IV titratable agent; organ-specific target")], ["No", F.e("Oral treatment, early review")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Rapid lowering in urgency", "Stroke/MI", "Oral, gradual"],["Sublingual nifedipine", "Precipitous fall", "Avoid"],["Missing dissection", "Death", "Pulse/BP both arms, CT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Defines emergency vs urgency?", "Acute organ damage.")}
${qa("Intern/MO", "Initial target?", "MAP fall 20–25% over 1–2 h.")}
${qa("Specialist", "Dissection target?", "SBP &lt; 120 within 20 minutes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC Council on hypertension position document on hypertensive emergencies (via search summary). <a href="https://esc365.escardio.org/journal/54668" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">MSD Manual Professional. Hypertensive emergencies (via search summary). <a href="https://www.msdmanuals.com/professional/cardiovascular-disorders/hypertension/hypertensive-emergencies" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-3">2024 ESC Guidelines for elevated BP and hypertension (via search summary). <a href="https://academic.oup.com/eurheartj/article/45/44/4682/7823549" target="_blank" rel="noopener">EHJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, organ-guided, oral for urgency, MAP 20–25%", "<span class='warn'>Search summary</span>", "ESC/MSD"],["Organ-specific targets", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hecalc"]], "qc")}
` }
]
});
