/* Acute heart failure: emergency management — NEW (batch N-239, 22 Dec 2026). Related: hf-adult, cardiogenic-shock, acs-adult, af-adult, non-invasive-ventilation, natriuretic-peptide-interpretation, aki-adult, valvular-heart-disease, echocardiogram-interpretation, myocarditis. Sources (search summaries): McDonagh TA, et al. 2021 ESC heart failure guidelines as summarised in AHF reviews (PMC10290873; ESC Heart Failure 2021 protocol paper): IV loop diuretics recommended for all congested AHF (class I, level C); IV dose 1–2 times oral home dose; satisfactory response = urine sodium &gt; 50–70 mEq/L at 2 h and/or urine output &gt; 100–150 mL/h over first 6 h; double loop dose if insufficient; STRONG-HF rapid GDMT up-titration with close follow-up reduced death/HF readmission at 6 months; EJHF 2025 urinary sodium consensus. Nitrate SBP threshold, phenotypes, triggers, morphine advice, shock management, discharge GDMT recalled (not returned by search), marked. Calculator: ahfcalc. */
registerPage({
id: "acute-heart-failure",
title: "Acute heart failure: emergency management",
subtitle: "Acute heart failure (AHF) is a rapid onset or worsening of heart failure symptoms needing urgent treatment. It is either decompensated chronic HF (commonest) or de novo HF from ACS, arrhythmia, hypertensive crisis, valve lesion or myocarditis. Triggers (\"CHAMPIT\"): ACS, hypertension, arrhythmia (AF), mechanical cause (acute MR, VSD), PE, infection, and toxins or non-adherence (salt, NSAIDs, missed diuretics). Phenotypes (ESC 2021): acute decompensated HF (congestion), acute pulmonary oedema, isolated RV failure, cardiogenic shock. Bedside profiles: wet/dry and warm/cold. Assessment: ABCDE, SpO₂, ECG (ACS, AF), troponin, BNP/NT-proBNP (low values make HF unlikely), U&E, FBC, TFT, glucose, lactate. Then CXR, lung ultrasound (B-lines) and echocardiography (urgent if haemodynamically unstable). Treatment: Oxygen if SpO₂ under 90%; CPAP or NIV for pulmonary oedema with respiratory distress; IV loop diuretic for congestion. Furosemide IV at 1–2 times the daily oral dose (or 40 mg if diuretic-naive). Check response at 2 hours (spot urine sodium over 50–70 mmol/L) and 6 hours (urine output over 100–150 mL/h). Double the dose if response is inadequate, then add a thiazide or acetazolamide; IV nitrates (GTN) if SBP is over 110 mmHg, especially hypertensive pulmonary oedema; Avoid routine morphine; Treat the cause: PCI for ACS, rate or rhythm control for AF, urgent valve intervention; Cardiogenic shock (SBP under 90 with hypoperfusion): inotropes or vasopressors (noradrenaline, dobutamine), ICU, mechanical support; VTE prophylaxis; Monitor daily weight, fluid balance and U&E (creatinine rise is acceptable if decongesting); Before discharge: decongested on oral diuretic; start or uptitrate GDMT (ACEi/ARNI, beta-blocker, MRA, SGLT2 inhibitor for HFrEF; SGLT2i also in HFpEF). Arrange early review within 1–2 weeks (STRONG-HF: rapid uptitration reduces death and readmission at 6 months). Give education on salt, fluid, daily weights and when to seek help.",
age: "Adults", specs: ["cardio","medicine","emerg"],
keywords: ["acute heart failure","acute decompensated heart failure","acute pulmonary oedema","IV furosemide dose","diuretic response urine sodium 50-70","urine output 100-150 mL/h","nitrates SBP above 110","CPAP pulmonary oedema","cardiogenic shock inotropes","warm wet cold dry profiles","STRONG-HF early follow-up","GDMT before discharge"],
related: ["hf-adult","cardiogenic-shock","acs-adult","af-adult","non-invasive-ventilation","natriuretic-peptide-interpretation","aki-adult","valvular-heart-disease","echocardiogram-interpretation","myocarditis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Find the trigger (ACS, AF, hypertension, infection, non-adherence); oxygen if SpO₂ &lt; 90%, CPAP for pulmonary oedema; IV furosemide 1–2 × oral dose and check response (urine Na &gt; 50–70 at 2 h, output &gt; 100–150 mL/h); GTN if SBP &gt; 110; shock → ICU and inotropes; start GDMT and review within 2 weeks.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>ACS, AF, BP.</p></div>
<div><h4>Diuretic</h4><p>1–2 × oral.</p></div>
<div><h4>Response</h4><p>UNa, urine output.</p></div>
<div><h4>Nitrate</h4><p>SBP &gt; 110.</p></div>
<div><h4>Shock</h4><p>Inotropes, ICU.</p></div>
<div><h4>Discharge</h4><p>GDMT, early review.</p></div>
</div>
${box("bt", "Bhutan note", `<p>AHF is a frequent medical admission in Bhutan, often from rheumatic valve disease, hypertension and alcohol cardiomyopathy; IV furosemide and GTN are available at district hospitals; refer cardiogenic shock, ACS and valve emergencies to JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>High in-hospital and post-discharge mortality ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Raised filling pressures cause congestion; low output causes hypoperfusion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Starting diuretic dose; role of morphine.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, orthopnoea, crackles, raised JVP, oedema, cold peripheries in low output.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pneumonia, COPD/asthma, PE, ARDS, renal fluid overload.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, troponin, BNP, U&amp;E, CXR, echo.</li><li>Lung ultrasound, lactate.</li></ul>
` },

{ id: "staging", title: "Diuretic response tool", html: `
<p>Enter values: the tool profiles the patient and guides diuretic titration.</p>
<div class="calc" data-calc="ahfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Decongest with IV loop diuretic, titrated to response.${r(1,2)}</li><li>Start GDMT, early follow-up.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; ${dr("gtn")}; ${dr("acetazolamide")}; ${dr("dobutamine")}; ${dr("spironolactone")}; ${dr("dapagliflozin")}; ${dr("bisoprolol")}; ${dr("enalapril")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/peripartum: peripartum cardiomyopathy.</li><li>CKD: higher diuretic doses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BP 200/110, flash pulmonary oedema", "CPAP, high-dose GTN, IV furosemide"],["SBP 80, cold, oliguric", "Cardiogenic shock — ICU, inotrope"],["Poor diuresis at 6 h", "Double dose; add thiazide/acetazolamide"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, hypokalaemia, arrhythmia, readmission, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review within 1–2 weeks; GDMT uptitration; HF nurse.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Acute HF", [F.s("ABCDE, ECG, BNP, find trigger"), F.a, F.d("Hypoperfused (SBP < 90, cold)?"), F.b([["Yes", F.e("Shock: ICU, inotropes")], ["No", F.e("IV diuretic ± GTN, CPAP if needed")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Under-dosing diuretic", "Residual congestion", "Check response"],["Stopping GDMT for mild creatinine rise", "Worse outcome", "Accept if decongesting"],["Discharge without review", "Readmission", "Review ≤ 2 weeks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "IV furosemide dose?", "1–2 × daily oral dose.")}
${qa("Intern/MO", "Good diuretic response?", "Urine Na &gt; 50–70 at 2 h; output &gt; 100–150 mL/h.")}
${qa("Specialist", "STRONG-HF lesson?", "Rapid GDMT uptitration with close follow-up.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Acute heart failure: pharmacological treatment review (PMC10290873) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10290873" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ESC Heart Failure 2021 diuretic protocol (via search summary). <a href="https://ddd.uab.cat/pub/artpub/2021/270217/270217.pdf" target="_blank" rel="noopener">UAB</a></li>
<li id="ref-3">EJHF 2025 urinary sodium consensus (via search summary). <a href="https://documentserver.uhasselt.be/bitstream/1942/45688/1/Urinary%20sodium%20analysis_%20The%20key%20to%20effective%20diuretic%20titration_%20European%20Journal%20of%20Heart%20Failure%20expert%20consensus%20document.pdf" target="_blank" rel="noopener">EJHF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diuretic dosing, response thresholds, STRONG-HF", "<span class='warn'>Search summary</span>", "ESC-based reviews"],["Nitrates, phenotypes, shock, GDMT", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ahfcalc"]], "qc")}
` }
]
});
