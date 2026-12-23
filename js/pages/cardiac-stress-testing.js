/* Testing for stable chest pain (CCTA and stress tests) — NEW (batch N-247, 22 Dec 2026). Related: angina-adult, chest-pain-adult-approach, acs-adult, ecg-interpretation, echocardiogram-interpretation, troponin-interpretation, lipids-adult, aortic-stenosis, bundle-branch-block, cardiovascular-risk-assessment. Sources (search summaries): 2024 ESC Guidelines for the management of chronic coronary syndromes (Vrints et al., Eur Heart J 2024; PubMed 39210710; ESC press release; ACC key points): risk-factor-weighted clinical likelihood reclassifies more individuals into very-low and low categories where further testing may be unnecessary; initial test choice depends on likelihood, patient factors, local expertise and availability; CCTA preferred to rule out obstructive CAD and detect non-obstructive CAD; functional imaging (stress echo, PET, CMR) to evaluate functional significance of intermediate stenoses. Exercise ECG criteria, Duke score, contraindications and likelihood cut-offs recalled, marked. Calculator: stresstestcalc. */
registerPage({
id: "cardiac-stress-testing",
title: "Testing for stable chest pain (CCTA and stress tests)",
subtitle: "For suspected chronic coronary syndrome (stable angina), ESC 2024 uses a risk-factor-weighted clinical likelihood (age, sex, symptom type, plus risk factors) that places more patients in very-low (5% or less) or low (over 5 to 15%) categories, where testing may be deferred or limited. Choice of first test: CCTA (CT coronary angiography): preferred to rule out obstructive CAD in low to moderate likelihood. Also detects non-obstructive plaque (start a statin). Limitations: heavy calcium, arrhythmia, renal function, contrast allergy; Functional imaging: stress echocardiography, SPECT, stress PET, stress cardiac MRI. Preferred at higher likelihood, with known CAD, or when CCTA shows intermediate stenosis (to assess significance); Exercise ECG: lower sensitivity. ESC no longer recommends it as a diagnostic test where imaging is available, but it remains useful in resource-limited settings for functional capacity and prognosis. Positive: 1 mm or more horizontal or downsloping ST depression. High risk: ischaemia at low workload, hypotension, ventricular arrhythmia. The Duke treadmill score combines exercise time, ST deviation and angina; Invasive angiography directly: very high likelihood, typical angina at low effort, or high-risk non-invasive findings; Contraindications to stress testing: ACS within 48 hours, uncontrolled arrhythmia, severe symptomatic aortic stenosis, acute PE or myocarditis, uncontrolled heart failure. Baseline ECG abnormalities (LBBB, paced rhythm, WPW, digoxin, ST depression of 1 mm or more at rest) make the exercise ECG uninterpretable: use imaging. All patients: optimal medical therapy (aspirin or clopidogrel, statin, antianginal: beta-blocker or CCB, short-acting nitrate) and risk factor control, regardless of the test.",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["stable chest pain testing","chronic coronary syndrome ESC 2024","pre-test likelihood","CT coronary angiography CCTA","stress echocardiography","myocardial perfusion SPECT","stress cardiac MRI","exercise ECG treadmill","Duke treadmill score","positive exercise test ST depression","contraindications stress test","invasive coronary angiography"],
related: ["angina-adult","chest-pain-adult-approach","acs-adult","echocardiogram-interpretation","troponin-interpretation","lipids-adult","aortic-stenosis","bundle-branch-block","cardiovascular-risk-assessment"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Estimate clinical likelihood (age, sex, symptoms, risk factors): very low — defer testing; low–moderate — CCTA; higher or known CAD — functional imaging; very high or high-risk features — invasive angiography; exercise ECG only where imaging is unavailable or for capacity; treat all with optimal medical therapy.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Very low</h4><p>Defer.</p></div>
<div><h4>Low–mod</h4><p>CCTA.</p></div>
<div><h4>Higher</h4><p>Stress imaging.</p></div>
<div><h4>Very high</h4><p>Angiography.</p></div>
<div><h4>Abnormal ECG</h4><p>Imaging.</p></div>
<div><h4>All</h4><p>OMT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Exercise treadmill testing and echocardiography are available at JDWNRH; CCTA and nuclear imaging may require referral abroad — exercise ECG remains a practical first test for capacity and prognosis in Bhutan ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Match the test to likelihood and availability ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Anatomical (plaque, stenosis) vs functional (ischaemia) assessment.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>CCTA vs functional testing first (ESC vs older practice).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Typical (constricting, exertional, relieved by rest/GTN) vs atypical vs non-anginal.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Oesophageal, musculoskeletal, microvascular angina, vasospasm.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, echo, lipids, HbA1c.</li><li>CCTA, stress imaging, exercise ECG, angiography.</li></ul>
` },

{ id: "staging", title: "Test selection tool", html: `
<p>Enter features: the tool estimates likelihood category and suggests a test.</p>
<div class="calc" data-calc="stresstestcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>OMT and risk factors for all.${r(1)}</li><li>Revascularisation for high-risk anatomy or refractory symptoms.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; ${dr("atorvastatin")}; ${dr("bisoprolol")}; ${dr("amlodipine")}; ${dr("gtn")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Women: more microvascular disease.</li><li>Diabetes: silent ischaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Woman 45, atypical pain, no risk factors", "Very low — no test, reassure"],["Man 62, typical angina, smoker, diabetes", "Functional imaging or CCTA"],["Exercise ECG: 2 mm ST depression at stage 1, BP falls", "High risk — angiography"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Contrast nephropathy, radiation, false positives.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review symptoms on OMT.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected stable angina", [F.s("Clinical likelihood"), F.a, F.d("Low–moderate?"), F.b([["Yes", F.e("CCTA")], ["No", F.e("Very low: defer; higher: functional imaging/ICA")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Exercise ECG with LBBB", "Uninterpretable", "Imaging"],["Testing very low likelihood", "False positives", "Estimate likelihood"],["Stopping OMT after negative test", "Missed risk control", "Treat risk factors"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Positive exercise ECG?", "≥ 1 mm horizontal/downsloping ST depression.")}
${qa("Intern/MO", "Preferred rule-out test (ESC 2024)?", "CCTA.")}
${qa("Specialist", "Intermediate stenosis on CCTA?", "Functional imaging.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2024 ESC guidelines for chronic coronary syndromes (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39210710/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ACC. 2024 ESC CCS guidelines — key points (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2024/09/01/15/01/2024-esc-guidelines-for-ccs-esc-2024" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">ESC press release on CCS guidelines (via search summary). <a href="https://www.escardio.org/The-ESC/Press-Office/Press-releases/New-Chronic-Coronary-Syndrome-CCS-Guidelines-expand-diagnostic-tools-and-ways-to-prevent-major-adverse-events-and-enhance-quality-of-life" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Likelihood model, CCTA preference, functional imaging", "<span class='warn'>Search summary</span>", "ESC 2024"],["Exercise ECG criteria, Duke score, contraindications", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "stresstestcalc"]], "qc")}
` }
]
});
