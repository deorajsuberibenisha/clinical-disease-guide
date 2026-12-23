/* Bundle branch block (RBBB and LBBB): interpretation — NEW (batch N-244, 22 Dec 2026). Related: ecg-interpretation, arrhythmia-adult, bradycardia-heart-block, acs-adult, hf-adult, syncope-adult, echocardiogram-interpretation, aortic-stenosis, vte-adult, hypertrophic-cardiomyopathy. Sources: no search run for this topic this batch — content recalled from ESC 2023 ACS guideline (LBBB/RBBB with suspected ischaemia), ESC 2021 pacing and CRT guideline (CRT for LBBB QRS ≥ 150 ms, EF ≤ 35%; bifascicular block with syncope), AHA/ACC/HRS 2018 bradycardia guideline, Sgarbossa (NEJM 1996) and Smith-modified Sgarbossa criteria, marked. Calculator: bbbcalc. */
registerPage({
id: "bundle-branch-block",
title: "Bundle branch block (RBBB and LBBB): interpretation",
subtitle: "Bundle branch block is QRS 120 ms or more (complete) with a characteristic morphology. Right bundle branch block (RBBB): rSR' (\"M\") in V1–V2, wide slurred S in I, aVL and V6. Isolated RBBB is common in healthy people; prevalence rises with age; Causes: ASD, right heart strain or PE (new RBBB with tachycardia and hypoxia), IHD, Brugada (coved ST elevation in V1–V2), after cardiac surgery; Asymptomatic isolated RBBB needs no further tests if the examination is normal; Left bundle branch block (LBBB): broad notched R in I, aVL and V5–V6; deep QS or rS in V1; discordant ST-T changes. LBBB is almost always pathological: hypertension, IHD, cardiomyopathy, aortic stenosis, conduction disease; New LBBB: echocardiogram (LV function), plus an ischaemia assessment; Chest pain with LBBB: use the Sgarbossa criteria (concordant ST elevation ≥ 1 mm, concordant ST depression ≥ 1 mm in V1–V3, or excessively discordant ST elevation, modified to an ST/S ratio of -0.25 or less). Unstable patients or those with ongoing ischaemic pain and LBBB: treat as possible STEMI-equivalent (ESC 2023). LBBB alone is no longer an automatic cath-lab trigger in a stable patient without these features; LBBB with HFrEF (EF 35% or less, QRS 150 ms or more, on optimal therapy): cardiac resynchronisation therapy (CRT); Fascicular blocks: left anterior fascicular block (left axis deviation -45° or more), left posterior fascicular block (right axis, exclude RVH). Bifascicular block is RBBB plus LAFB or LPFB. Syncope with bifascicular block or alternating BBB suggests intermittent high-grade AV block. Arrange monitoring or EP study, and consider a pacemaker. Incomplete RBBB (QRS 100–119 ms) is usually normal; consider ASD if there is fixed splitting of S2.",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["bundle branch block","RBBB","LBBB","rSR prime V1","new LBBB echocardiogram","Sgarbossa criteria","modified Sgarbossa","LBBB chest pain STEMI equivalent","bifascicular block syncope","left anterior fascicular block","cardiac resynchronisation therapy QRS 150","incomplete RBBB ASD"],
related: ["arrhythmia-adult","bradycardia-heart-block","acs-adult","hf-adult","syncope-adult","echocardiogram-interpretation","aortic-stenosis","vte-adult","hypertrophic-cardiomyopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">QRS ≥ 120 ms: RBBB (rSR′ V1) is often benign if isolated; LBBB (broad notched R in V6, QS in V1) is usually pathological — echo; chest pain with LBBB → Sgarbossa criteria, and unstable or ongoing ischaemia = treat as STEMI-equivalent; syncope with bifascicular block → monitor/pace; LBBB + EF ≤ 35% + QRS ≥ 150 → CRT.${r(1,2,3)}</p>
<div class="glance">
<div><h4>RBBB</h4><p>Often benign.</p></div>
<div><h4>LBBB</h4><p>Echo.</p></div>
<div><h4>Chest pain</h4><p>Sgarbossa.</p></div>
<div><h4>Syncope</h4><p>Bifascicular → pace?</p></div>
<div><h4>New RBBB</h4><p>Think PE.</p></div>
<div><h4>CRT</h4><p>QRS ≥ 150.</p></div>
</div>
${box("bt", "Bhutan note", `<p>ECG is available at all hospitals; echocardiography at JDWNRH and regional hospitals — refer new LBBB for echo; pacemaker and CRT implantation require referral to JDWNRH or abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Pattern recognition plus clinical context ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Conduction delay in one bundle causes sequential ventricular activation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>LBBB as automatic STEMI equivalent (older guidance) vs criteria-based approach.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually none; symptoms of underlying disease, syncope.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>WPW, ventricular rhythm, hyperkalaemia, paced rhythm, LVH with strain.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, echo, electrolytes.</li><li>Troponin if chest pain; Holter if syncope.</li></ul>
` },

{ id: "staging", title: "BBB tool", html: `
<p>Enter QRS and features: the tool classifies and suggests work-up.</p>
<div class="calc" data-calc="bbbcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; echo for LBBB.${r(1,3)}</li><li>Pacing/CRT when indicated.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Per underlying disease: ${dr("bisoprolol")}, ${dr("enalapril")}, ${dr("aspirin")} for ischaemia.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: incomplete RBBB normal.</li><li>After TAVI: new LBBB common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Chest pain, LBBB, concordant STE V5", "Sgarbossa positive — cath lab"],["New RBBB, tachycardia, hypoxia", "Suspect PE — CTPA"],["Syncope with RBBB + LAFB", "Monitoring, consider pacemaker"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Complete heart block, heart failure, dyssynchrony.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat ECG and echo per cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("QRS ≥ 120 ms", [F.s("RBBB or LBBB?"), F.a, F.d("LBBB?"), F.b([["Yes", F.e("Echo; Sgarbossa if chest pain")], ["No", F.e("RBBB: often benign; PE/ASD if new")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring new LBBB", "Missed cardiomyopathy", "Echo"],["Missing STEMI in LBBB", "Death", "Sgarbossa"],["Discharging syncope + bifascicular block", "Heart block", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "RBBB V1 pattern?", "rSR′.")}
${qa("Intern/MO", "LBBB with chest pain?", "Apply Sgarbossa criteria.")}
${qa("Specialist", "CRT criteria?", "LBBB QRS ≥ 150, EF ≤ 35% on optimal therapy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC 2023 guidelines for acute coronary syndromes (recalled, not searched this batch). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Acute-Coronary-Syndromes-ACS-Guidelines" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ESC 2021 cardiac pacing and CRT guidelines (recalled). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Cardiac-Pacing-and-Cardiac-Resynchronization-Therapy" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">Sgarbossa EB, et al. ECG diagnosis of AMI in LBBB (NEJM 1996) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/8538710/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, Sgarbossa, CRT, pacing", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "bbbcalc"]], "qc")}
` }
]
});
