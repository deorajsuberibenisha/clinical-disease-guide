/* Left ventricular thrombus — NEW (batch N-191, 22 Dec 2026). Related: acs-adult, dilated-cardiomyopathy, takotsubo-cardiomyopathy, stroke-adult, hf-adult, doac-management, warfarin-inr-management, echocardiogram-interpretation, af-adult, pad-adult. Sources (search summaries): Levine GN, et al. Management of patients at risk for and with LV thrombus: AHA scientific statement (Circulation Sept 2022, doi 10.1161/CIR.0000000000001092; ACC ten points; AHA commentary Q&amp;A and top things to know; ACP IM Matters; Guideline Central): DOAC reasonable alternative to warfarin (supportive but underpowered RCTs); not extrapolated to low-dose DOACs; after MI, if OAC started, duration 1–3 months depending on bleeding risk; typical 3 months; insufficient data for indefinite OAC; CMR when echo with ultrasound-enhancing agent non-diagnostic or high suspicion; insufficient data in DCM duration. Incidence post-anterior STEMI ~5–15% (lower with PCI), prophylactic anticoagulation not routine, triple therapy short then dual (OAC + clopidogrel), repeat imaging at 3 months, stop OAC if resolved and EF improved, ESC 2023 ACS similar recalled, marked. Calculator: lvtcalc. */
registerPage({
id: "left-ventricular-thrombus",
title: "Left ventricular thrombus",
subtitle: "Left ventricular thrombus forms in akinetic or aneurysmal myocardium, typically after a large anterior STEMI (especially with delayed reperfusion), and in dilated or Takotsubo cardiomyopathy and LV non-compaction. It carries a high risk of stroke and systemic embolism. Diagnose with echocardiography (with a contrast agent when needed). Use cardiac MRI if echo is non-diagnostic or suspicion remains high. The 2022 AHA scientific statement says anticoagulation is warranted, with DOACs a reasonable alternative to warfarin. Treat for about 3 months (1–3 months depending on bleeding risk), then re-image. This is usually combined with antiplatelet therapy after MI, keeping triple-therapy duration short.",
age: "Adults after MI or with cardiomyopathy", specs: ["cardio","medicine"],
keywords: ["left ventricular thrombus","LV thrombus","mural thrombus","anterior STEMI complication","LV aneurysm","cardioembolic stroke","anticoagulation after MI","DOAC LV thrombus","warfarin LV thrombus","contrast echocardiography","cardiac MRI thrombus","triple antithrombotic therapy"],
related: ["acs-adult","dilated-cardiomyopathy","takotsubo-cardiomyopathy","stroke-adult","hf-adult","doac-management","warfarin-inr-management","echocardiogram-interpretation","af-adult","pad-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">DOAC is a reasonable alternative to warfarin;${r(1)} anticoagulate ~3 months (1–3 by bleeding risk) after MI, then re-image;${r(1,2)} CMR if echo non-diagnostic or high suspicion.${r(3)}</p>
<div class="glance">
<div><h4>Setting</h4><p>Anterior STEMI.</p></div>
<div><h4>Detect</h4><p>Contrast echo.</p></div>
<div><h4>Confirm</h4><p>Cardiac MRI.</p></div>
<div><h4>Treat</h4><p>DOAC/warfarin.</p></div>
<div><h4>Duration</h4><p>~3 months.</p></div>
<div><h4>Risk</h4><p>Stroke.</p></div>
</div>
${box("bt", "Bhutan note", `<p>After an anterior MI, look for LV thrombus on pre-discharge echo at JDWNRH; warfarin with INR monitoring or a DOAC are options ${LB.loc()}. On NEML 2025 the only DOAC is apixaban (2.5 mg tablet, 5 mg = 2 tablets); dabigatran is not listed. Keep triple therapy (aspirin + clopidogrel + anticoagulant) as short as possible and give a PPI ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Embolic risk highest in first months; mobile/protruding thrombi riskier ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Virchow triad: stasis in akinetic segment, endocardial injury, post-MI hypercoagulability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal duration and DOAC vs warfarin; prophylaxis in high-risk anterior MI.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually silent; detected on imaging; or presents with stroke, limb ischaemia, mesenteric or renal infarction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>LV trabeculation/false tendon, tumour (myxoma), artefact, papillary muscle.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Transthoracic echo (with contrast agent if suboptimal) after large anterior MI.${r(3)}</li><li>CMR (LGE) — most sensitive.</li><li>Baseline FBC, renal function, INR; bleeding risk.</li></ul>
` },

{ id: "staging", title: "LV thrombus tool", html: `
<p>Tick features: the tool suggests antithrombotic plan.</p>
<div class="calc" data-calc="lvtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Anticoagulate: DOAC (full dose) or warfarin (INR 2–3).${r(1)}</li><li>Post-PCI: short triple therapy (≤ 1 week–1 month) then OAC + clopidogrel; PPI.</li><li>Duration ~3 months then repeat imaging; stop if resolved and LV function recovered.${r(1,2)}</li><li>Optimise HF therapy (remodelling).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("apixaban")}; ${dr("dabigatran")}; ${dr("warfarin")}; ${dr("heparin_ufh")}; ${dr("enoxaparin")}; ${dr("clopidogrel")}; ${dr("aspirin")}; ${dr("omeprazole")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Recent stroke: timing of anticoagulation with neurology.</li><li>Mechanical valve/antiphospholipid: warfarin.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Day 3 after anterior STEMI, apical thrombus", "Anticoagulate + clopidogrel; short aspirin"],["Thrombus persists at 3 months", "Continue OAC, reassess"],["High bleeding risk", "Shorter course (1–3 months), PPI"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, systemic embolism, bleeding on therapy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat echo/CMR at ~3 months; HF clinic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Large anterior MI / cardiomyopathy", [F.s("Echo ± contrast; CMR if unclear"), F.a, F.d("LV thrombus?"), F.b([["Yes", F.e("OAC ~3 months + antiplatelet plan → re-image")], ["No", F.e("Standard therapy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prolonged triple therapy", "Bleeding", "Short course"],["Low-dose DOAC", "Undertreated", "Full dose"],["No repeat imaging", "Indefinite OAC", "Re-image at 3 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest setting?", "Large anterior MI.")}
${qa("Intern/MO", "Typical treatment duration?", "About 3 months, then re-image.")}
${qa("Specialist", "Most sensitive imaging?", "Cardiac MRI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACC. Management of patients at risk for and with LV thrombus: key points (2022) (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2022/09/23/13/56/management-of-patients-at-risk" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-2">AHA. The challenge of managing LV thrombus: Q&amp;A (via search summary). <a href="https://professional.heart.org/en/science-news/management-of-patients-at-risk-for-and-with-left-ventricular-thrombus/commentary" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-3">ACP IM Matters. AHA statement on LV thrombus (via search summary). <a href="https://immattersacp.org/weekly/archives/2022/09/20/4.htm" target="_blank" rel="noopener">ACP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DOAC alternative, duration, CMR role", "<span class='warn'>Search summary</span>", "AHA 2022"],["Incidence, triple therapy details", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lvtcalc"]], "qc")}
` }
]
});
