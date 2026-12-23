/* Chronic thromboembolic pulmonary hypertension (CTEPH) — NEW (batch N-256, 22 Dec 2026). Related: pulmonary-hypertension, vte-adult, cor-pulmonale, echocardiogram-interpretation, antiphospholipid-syndrome, breathlessness-approach, hypoxaemia-approach, inherited-thrombophilia, natriuretic-peptide-interpretation, pulmonary-rehab. Sources (search summaries): 2022 ESC/ERS Guidelines for PH (Humbert et al., Eur Heart J 2022 / ERJ 2023;61:2200879; ACC key points; ESC page): CTEPD defined by mismatched perfusion defects on V/Q and chronic fibrotic clots on CTPA/DSA after ≥ 3 months therapeutic anticoagulation; multimodal treatment (surgery, PH drugs, BPA); lifelong therapeutic anticoagulation recommended. Incidence, risk factors, haemodynamic thresholds, riociguat and BPA specifics recalled, marked. Calculator: ctephcalc. */
registerPage({
id: "cteph",
title: "Chronic thromboembolic pulmonary hypertension (CTEPH)",
subtitle: "CTEPH is PH group 4: organised, fibrotic thrombi obstructing pulmonary arteries, plus a secondary small-vessel arteriopathy. It occurs after about 2–4% of acute PEs, and many patients have no known prior PE. Suspect it with persistent or new breathlessness, exercise intolerance or right heart failure 3 or more months after PE despite anticoagulation, or in unexplained PH. Risk factors: recurrent or unprovoked PE, large perfusion defects, splenectomy, ventriculoatrial shunts or infected pacemaker leads, antiphospholipid syndrome, non-O blood group, inflammatory bowel disease, cancer, thyroid replacement. Diagnosis (ESC/ERS 2022): Echo for PH probability; V/Q scan is the screening test of choice (a normal scan excludes CTEPH; it is more sensitive than CTPA); Mismatched perfusion defects persisting after at least 3 months of therapeutic anticoagulation, plus CTPA, DSA or MR angiography showing chronic clots (webs, bands, stenoses, occlusions); Right heart catheterisation: mPAP over 20 mmHg, PAWP 15 or less, PVR over 2 WU; CTEPD without PH: symptomatic chronic clot without resting PH; Management (multidisciplinary CTEPH centre: surgeon, BPA interventionist, PH physician, radiologist): Lifelong therapeutic anticoagulation for all (VKA preferred in antiphospholipid syndrome); Pulmonary endarterectomy (PEA) is the treatment of choice for operable (proximal) disease and is potentially curative (deep hypothermic circulatory arrest); Balloon pulmonary angioplasty (BPA) for inoperable or distal disease, or residual PH after PEA; Riociguat (soluble guanylate cyclase stimulator) for inoperable or persistent or recurrent PH; macitentan or treprostinil are alternatives. Multimodal combinations are common; Supportive: diuretics, oxygen, rehabilitation, vaccination; Untreated prognosis is poor; after PEA, survival is excellent.",
age: "Adults", specs: ["cardio","resp"],
keywords: ["CTEPH","chronic thromboembolic pulmonary hypertension","group 4 pulmonary hypertension","CTEPD","V/Q scan screening CTEPH","persistent breathlessness after PE","pulmonary endarterectomy","balloon pulmonary angioplasty","riociguat","lifelong anticoagulation CTEPH","antiphospholipid CTEPH VKA","ESC ERS 2022 CTEPH"],
related: ["pulmonary-hypertension","vte-adult","cor-pulmonale","echocardiogram-interpretation","antiphospholipid-syndrome","breathlessness-approach","hypoxaemia-approach","inherited-thrombophilia","natriuretic-peptide-interpretation","pulmonary-rehab"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Still breathless 3 months after PE (or unexplained PH)? Echo, then V/Q scan (normal excludes CTEPH); confirm chronic clot on CTPA and PH on right heart catheter; refer to a CTEPH centre — pulmonary endarterectomy if operable (potentially curative), balloon angioplasty and riociguat if not; lifelong anticoagulation for all.${r(1,2,3)}</p>
<div class="glance">
<div><h4>When</h4><p>≥ 3 mo after PE.</p></div>
<div><h4>Screen</h4><p>V/Q scan.</p></div>
<div><h4>Confirm</h4><p>CTPA + RHC.</p></div>
<div><h4>Operable</h4><p>PEA.</p></div>
<div><h4>Inoperable</h4><p>BPA, riociguat.</p></div>
<div><h4>All</h4><p>Lifelong anticoagulation.</p></div>
</div>
${box("bt", "Bhutan note", `<p>V/Q scanning, PEA and BPA require referral abroad — echo at JDWNRH can identify raised PA pressure after PE; continue anticoagulation and refer early, as PEA outcomes are best before severe RV failure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-recognised, treatable (often curable) form of PH ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Failed clot resolution → fibrotic obstruction + small-vessel remodelling.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening of all PE survivors vs symptomatic only.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional dyspnoea, fatigue, syncope, RV failure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Deconditioning, other PH groups, pulmonary artery sarcoma, vasculitis, fibrosing mediastinitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo, V/Q, CTPA, RHC, NT-proBNP; thrombophilia (APS).</li></ul>
` },

{ id: "staging", title: "CTEPH tool", html: `
<p>Enter findings: the tool assesses probability and next steps.</p>
<div class="calc" data-calc="ctephcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anticoagulation, PEA, BPA, riociguat.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("warfarin")} (VKA, APS); ${dr("apixaban")} or other DOAC; riociguat (specialist); ${dr("furosemide")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>APS: warfarin, not DOAC.</li><li>Pregnancy: very high risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Breathless 4 months after PE, echo high TR velocity", "V/Q scan, refer CTEPH centre"],["Inoperable distal disease", "BPA + riociguat"],["Triple-positive APS with CTEPH", "Lifelong warfarin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>RV failure, death; PEA complications (reperfusion oedema).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Specialist centre; functional class, echo, NT-proBNP.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dyspnoea ≥ 3 months after PE", [F.s("Echo"), F.a, F.d("V/Q mismatched defects?"), F.b([["Yes", F.e("CTPA + RHC → CTEPH centre")], ["No", F.e("CTEPH excluded; other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on CTPA alone", "Missed CTEPH", "V/Q scan"],["Stopping anticoagulation", "Progression", "Lifelong"],["Late referral", "Worse surgical outcome", "Early CTEPH centre"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "PH group?", "Group 4.")}
${qa("Intern/MO", "Screening test?", "V/Q scan.")}
${qa("Specialist", "Curative treatment?", "Pulmonary endarterectomy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2022 ESC/ERS PH guidelines (ERJ) (via search summary). <a href="https://publications.ersnet.org/content/erj/61/1/2200879" target="_blank" rel="noopener">ERS</a></li>
<li id="ref-2">ACC. 2022 ESC/ERS PH guidelines — key points (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2022/08/30/19/11/2022-esc-guidelines-for-pulmonary-hypertension-esc-2022" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">ESC. Pulmonary hypertension guidelines page (via search summary). <a href="https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/pulmonary-hypertension/" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CTEPD definition, multimodal Rx, lifelong anticoagulation", "<span class='warn'>Search summary</span>", "ESC/ERS 2022"],["Incidence, risk factors, haemodynamics, drugs", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ctephcalc"]], "qc")}
` }
]
});
