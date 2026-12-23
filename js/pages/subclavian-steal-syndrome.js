/* Subclavian steal syndrome — NEW (batch N-175, 22 Dec 2026). Related: pad-adult, stroke-adult, vertigo-adult, syncope-adult, htn-adult, vasculitis-adult, lipids-adult, angina-adult, dialysis-adult. Sources (search summaries): Reviews (PMC3560638, PMC11370707 Cureus 2024, StatPearls NBK470221, Patient.info, MedLink): syndrome when ipsilateral vertebral flow reversal causes symptoms (vertigo, drop attacks, arm claudication); inter-arm SBP difference &gt; 20 mmHg (some &gt; 10; ≥ 10 strongly associated with subclavian stenosis); duplex first-line, confirm by CT/MR angiography (or angiography); conservative first, intervention for refractory symptomatic disease; angioplasty/stenting favoured over bypass; no RCTs comparing. Left more common than right, coronary-subclavian steal with LIMA graft, AV fistula steal, Takayasu in young women, inter-arm difference as CV risk marker, measure BP in higher arm recalled, marked. Calculator: sscheck. */
registerPage({
id: "subclavian-steal-syndrome",
title: "Subclavian steal syndrome",
subtitle: "Subclavian steal is reversed flow in the vertebral artery caused by a stenosis or occlusion of the proximal subclavian artery, usually atherosclerotic. It is often found by chance as a difference in blood pressure between the arms. It becomes a syndrome when arm exercise causes vertebrobasilar symptoms (dizziness, drop attacks, visual disturbance) or arm claudication. Assess with duplex and CT/MR angiography, and manage cardiovascular risk. Angioplasty and stenting are reserved for symptomatic cases.",
age: "Older adults (atherosclerosis); young women (Takayasu)", specs: ["cardio","neuro","surg"],
keywords: ["subclavian steal","subclavian stenosis","vertebral artery flow reversal","inter-arm blood pressure difference","arm claudication","vertebrobasilar insufficiency","coronary subclavian steal","LIMA graft steal","Takayasu subclavian"],
related: ["pad-adult","stroke-adult","vertigo-adult","syncope-adult","htn-adult","vasculitis-adult","lipids-adult","angina-adult","dialysis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Inter-arm SBP difference ≥ 10–20 mmHg is the clue;${r(1,3)} duplex then CT/MR angiography;${r(2)} stenting only for refractory symptoms.${r(1)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Arm BP difference.</p></div>
<div><h4>Side</h4><p>Left commoner.</p></div>
<div><h4>Symptoms</h4><p>Dizzy on arm use.</p></div>
<div><h4>Test</h4><p>Duplex, CTA.</p></div>
<div><h4>Treat</h4><p>Risk factors.</p></div>
<div><h4>Refractory</h4><p>Stent.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Measure blood pressure in both arms at first visit for hypertension and vascular patients; use the higher arm for treatment decisions ${LB.loc()}. Young women with absent pulses: think Takayasu arteritis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Steal phenomenon (asymptomatic reversal) is far more common than the syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Causes", html: `
<p>Atherosclerosis (most), Takayasu/giant cell arteritis, radiation, thoracic outlet compression, congenital arch anomalies, post-surgical (coarctation repair).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BP difference threshold 10 vs 20 mmHg.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; arm fatigue/claudication, cold hand; vertigo, syncope, diplopia, ataxia with arm exercise; angina in patients with LIMA coronary graft (coronary-subclavian steal) ${LB.exp()}.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vertebrobasilar TIA, BPPV, cardiac arrhythmia, thoracic outlet syndrome, cervical radiculopathy.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BP both arms, radial pulse delay, supraclavicular bruit.</li><li>Duplex: vertebral flow reversal (complete/partial), provocation with arm cuff.${r(2)}</li><li>CT/MR angiography to confirm and plan.${r(1)}</li><li>Lipids, glucose, ECG; ESR/CRP if young.</li></ul>
` },

{ id: "staging", title: "Subclavian steal checker", html: `
<p>Enter both arm pressures and tick features: the tool interprets.</p>
<div class="calc" data-calc="sscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antiplatelet, statin, BP control (using higher-arm reading), stop smoking.</li><li>Angioplasty/stenting for disabling symptoms, coronary steal, or before LIMA graft/AV fistula.${r(1,2)}</li><li>Carotid-subclavian bypass if endovascular fails.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("aspirin")}; ${dr("clopidogrel")}; ${dr("atorvastatin")}; ${dr("amlodipine")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CABG patients with LIMA: check subclavian before surgery.</li><li>Dialysis: arm AV fistula may worsen steal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Left arm BP 30 mmHg lower, asymptomatic", "Risk factor control; use right arm readings"],["Dizzy when painting ceiling with left arm", "Duplex + CTA; consider stenting"],["Angina after CABG with LIMA, arm difference", "Coronary-subclavian steal — stent subclavian"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Posterior circulation stroke (rare), arm ischaemia, graft failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cardiovascular risk review; duplex after stenting.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Inter-arm SBP difference ≥ 15 mmHg", [F.s("Ask arm/vertebrobasilar symptoms"), F.a, F.d("Symptomatic?"), F.b([["Yes", F.e("Duplex + CTA; stenting if refractory")], ["No", F.e("CV risk control; higher-arm BP")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Measuring BP in one arm only", "Under-treated hypertension", "Both arms once"],["Stenting asymptomatic steal", "Unneeded risk", "Symptoms guide"],["Ignoring arteritis in young", "Progression", "ESR, CRP"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which vessel's flow reverses?", "Ipsilateral vertebral artery.")}
${qa("Intern/MO", "Bedside clue?", "Inter-arm systolic BP difference.")}
${qa("Specialist", "Preferred intervention?", "Angioplasty and stenting.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Subclavian steal syndrome review (PMC3560638) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3560638/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Subclavian steal syndrome. Cureus 2024 (PMC11370707) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11370707" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Patient.info. Subclavian steal phenomenon (via search summary). <a href="https://patient.info/doctor/Subclavian-Steal-Phenomenon.htm" target="_blank" rel="noopener">Patient.info</a></li>
<li id="ref-4">StatPearls. Subclavian steal syndrome (NBK470221) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK470221/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, BP thresholds, imaging, treatment", "<span class='warn'>Search summary</span>", "PMC/StatPearls"],["LIMA steal, Takayasu, left predominance", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "sscheck"]], "qc")}
` }
]
});
