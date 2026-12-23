/* Heart failure with preserved ejection fraction (HFpEF) — NEW (batch N-251, 22 Dec 2026). Related: hf-adult, cardiac-amyloidosis, echocardiogram-interpretation, natriuretic-peptide-interpretation, af-adult, htn-adult, obesity-adult, osa-adult, aortic-stenosis, iron-deficiency-without-anaemia. Sources (search summaries): 2023 Focused Update of the 2021 ESC HF guidelines (McDonagh et al., Eur Heart J 25 Aug 2023; ACC key points; ESC press release; BJC review): SGLT2 inhibitor (dapagliflozin or empagliflozin) recommended in HFpEF and HFmrEF to reduce HF hospitalisation or CV death (Class I, Level A), based on EMPEROR-Preserved and DELIVER; only Class I-A therapy in HFpEF. Definitions, NP thresholds, H₂FPEF, phenocopies, FINEARTS-HF and STEP-HFpEF recalled, marked. Calculator: h2fpefcalc. */
registerPage({
id: "hfpef-adult",
title: "Heart failure with preserved ejection fraction (HFpEF)",
subtitle: "HFpEF: symptoms and signs of heart failure, LVEF 50% or more, and objective evidence of structural or functional abnormality (LVH, left atrial enlargement, raised E/e′, raised filling pressures) and/or raised natriuretic peptides (BNP 35 pg/mL or more, NT-proBNP 125 or more, non-acute). About half of all HF. Typical patient: older, female, hypertensive, obese, diabetic, AF, CKD. Diagnostic aids: the H₂FPEF score (heavy BMI over 30, 2 or more antihypertensives, AF, pulmonary hypertension, age over 60, E/e′ over 9) and HFA-PEFF. Stress echo or invasive haemodynamics in uncertain cases. Look for specific causes (\"phenocopies\"): Cardiac amyloidosis (ATTR: older men, carpal tunnel, low-voltage ECG with thick walls; technetium scan); Hypertrophic cardiomyopathy, valve disease (aortic stenosis), constrictive pericarditis, high-output states (anaemia, thyrotoxicosis, AV fistula), pulmonary hypertension; Treatment (ESC 2023 focused update, AHA/ACC 2022): SGLT2 inhibitor (dapagliflozin or empagliflozin) for all: Class I, reduces HF hospitalisation or CV death; Diuretics for congestion; Treat comorbidities: BP control, AF (rate or rhythm, anticoagulate), obesity (weight loss; semaglutide improved symptoms in obese HFpEF in STEP-HFpEF), diabetes, iron deficiency, CKD, sleep apnoea, coronary disease; MRA (spironolactone, finerenone: FINEARTS-HF reduced events) or ARNI may be considered, especially at the lower end of the EF range; Exercise training and cardiac rehabilitation; Avoid NSAIDs, glitazones and non-dihydropyridine CCBs if LVEF reduced; Prognosis is similar to HFrEF; many deaths are non-cardiovascular.",
age: "Adults, especially older", specs: ["cardio","medicine"],
keywords: ["HFpEF","heart failure preserved ejection fraction","diastolic heart failure","H2FPEF score","HFA-PEFF","NT-proBNP 125 HFpEF","SGLT2 inhibitor HFpEF class I","dapagliflozin DELIVER","empagliflozin EMPEROR-Preserved","finerenone FINEARTS-HF","cardiac amyloidosis HFpEF","obesity HFpEF semaglutide"],
related: ["hf-adult","cardiac-amyloidosis","echocardiogram-interpretation","natriuretic-peptide-interpretation","af-adult","htn-adult","obesity-adult","osa-adult","aortic-stenosis","iron-deficiency-without-anaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Breathless older hypertensive, obese or AF patient with EF ≥ 50%: confirm with natriuretic peptides and echo (LVH, LA size, E/e′) — H₂FPEF score helps; look for amyloid, HCM, valve and high-output causes; give an SGLT2 inhibitor to all, diuretics for congestion, and treat BP, AF, obesity, diabetes, iron deficiency and sleep apnoea.${r(1,2,3)}</p>
<div class="glance">
<div><h4>EF</h4><p>≥ 50%.</p></div>
<div><h4>NT-proBNP</h4><p>≥ 125.</p></div>
<div><h4>Score</h4><p>H₂FPEF.</p></div>
<div><h4>All</h4><p>SGLT2i.</p></div>
<div><h4>Congestion</h4><p>Diuretic.</p></div>
<div><h4>Phenocopy</h4><p>Amyloid?</p></div>
</div>
${box("bt", "Bhutan note", `<p>Hypertension-related HFpEF is common in Bhutan; dapagliflozin is on the essential list for diabetes and can be used in HF — echo is available at JDWNRH and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Half of heart failure, driven by comorbidities ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Impaired relaxation, stiffness, raised filling pressures; systemic inflammation from comorbidities.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>MRA/ARNI recommendation strength.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional breathlessness, oedema, fatigue.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>COPD, obesity, deconditioning, anaemia, pulmonary hypertension, amyloid.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NT-proBNP, echo, ECG.</li><li>Iron studies, TFT, HbA1c; technetium scan if amyloid suspected.</li></ul>
` },

{ id: "staging", title: "H₂FPEF tool", html: `
<p>Enter features: the tool calculates the H₂FPEF score.</p>
<div class="calc" data-calc="h2fpefcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>SGLT2i, diuretic, comorbidities.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dapagliflozin")}; ${dr("furosemide")}; ${dr("spironolactone")}; ${dr("finerenone")}; ${dr("amlodipine")}/${dr("losartan")} for BP.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older women: commonest group.</li><li>CKD: SGLT2i benefit both.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Old man, HFpEF, carpal tunnel, low voltages", "ATTR amyloid — technetium scan"],["Obese woman, breathless, NT-proBNP 90", "Low NP in obesity — consider stress echo"],["HFpEF + AF", "Anticoagulate, rate control, SGLT2i"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hospitalisation, AF, pulmonary hypertension.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Weight, symptoms, renal function after SGLT2i/diuretic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("HF symptoms, EF ≥ 50%", [F.s("NP + echo"), F.a, F.d("Specific cause?"), F.b([["Yes", F.e("Treat (amyloid, HCM, valve)")], ["No", F.e("SGLT2i, diuretic, comorbidities")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal EF = no HF", "Missed HFpEF", "NP + echo"],["Missing amyloid", "No specific therapy", "Red flags"],["No SGLT2i", "Missed benefit", "Class I"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "HFpEF EF?", "≥ 50%.")}
${qa("Intern/MO", "Class I drug?", "SGLT2 inhibitor.")}
${qa("Specialist", "H₂FPEF components?", "BMI &gt; 30, ≥ 2 antihypertensives, AF, PH, age &gt; 60, E/e′ &gt; 9.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACC. 2023 focused update of ESC HF guidelines — key points (via search summary). <a href="https://acc.org/Latest-in-Cardiology/ten-points-to-remember/2023/08/29/14/58/2023-focused-update-esc-guidelines-hf-esc-2023" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-2">ESC press release: focused update published (via search summary). <a href="https://escardio.org/The-ESC/Press-Office/Press-releases/focused-update-of-esc-heart-failure-guidelines-published-today" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">BJC 2024. The 2023 ESC HF guideline update (via search summary). <a href="https://bjcardio.co.uk/2024/06/the-2023-esc-heart-failure-guideline-update-and-its-implications-for-clinical-practice/" target="_blank" rel="noopener">BJC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SGLT2i Class I-A", "<span class='warn'>Search summary</span>", "ESC 2023"],["Definition, scores, other therapies", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "h2fpefcalc"]], "qc")}
` }
]
});
