/* Antiplatelet therapy: indications, DAPT duration and bleeding — NEW (batch N-264, 22 Dec 2026). Related: acs-adult, angina-adult, stroke-adult, transient-ischaemic-attack, pad-adult, periprocedural-anticoagulation, ugib-adult, doac-management, af-adult, cardiovascular-risk-assessment. Sources: no search run for this topic this batch — content recalled from 2023 ESC ACS guidelines, 2024 ESC chronic coronary syndromes guidelines, 2021 AHA/ASA secondary stroke prevention (CHANCE/POINT/THALES), USPSTF 2022 aspirin primary prevention, ESC 2020/2024 AF guidelines (OAC + PCI), ARC-HBR consensus (2019), NICE NG185, marked. Calculator: dapitcalc. */
registerPage({
id: "antiplatelet-therapy",
title: "Antiplatelet therapy: indications, DAPT duration and bleeding",
subtitle: "Aspirin (COX-1 inhibitor) and P2Y12 inhibitors (clopidogrel, prasugrel, ticagrelor) prevent arterial thrombosis. Main indications: Secondary prevention: established coronary, cerebrovascular or peripheral arterial disease. Aspirin 75–100 mg daily lifelong, or clopidogrel 75 mg if aspirin is not tolerated; Primary prevention: aspirin is generally NOT recommended (bleeding outweighs benefit; ASPREE, ARRIVE, ASCEND). Possible exception: very high-risk patients with low bleeding risk (individualised); Pre-eclampsia prevention: aspirin 75–150 mg from 12 weeks in high-risk pregnancy; Dual antiplatelet therapy (DAPT: aspirin plus a P2Y12 inhibitor): ACS (ESC 2023): 12 months by default (ticagrelor or prasugrel preferred over clopidogrel if PCI and low bleeding risk). Shorten to 1–3 months then single P2Y12 or aspirin if high bleeding risk (HBR, e.g. PRECISE-DAPT 25 or more, ARC-HBR criteria). Extend beyond 12 months in high ischaemic, low bleeding risk; Elective PCI for chronic coronary syndrome: aspirin plus clopidogrel for 6 months (1–3 months if HBR); Minor stroke (NIHSS 3 or less) or high-risk TIA: aspirin plus clopidogrel for 21 days (CHANCE, POINT), or ticagrelor plus aspirin for 30 days (THALES), then single agent; On an oral anticoagulant (e.g. AF) plus PCI: triple therapy only briefly (up to 1 week, longer up to 30 days if high thrombotic risk), then OAC plus clopidogrel to 12 months (6 months in CCS), then OAC alone. Bleeding prevention: PPI with DAPT (or aspirin in high GI risk: age over 65, previous ulcer, steroids, anticoagulant, NSAID); test and eradicate H. pylori in ulcer history; avoid NSAIDs. Surgery: continue aspirin for most procedures (stop for intracranial, spinal, posterior eye, prostate surgery as advised); stop clopidogrel or ticagrelor 5 days and prasugrel 7 days before elective surgery if needed. Never stop DAPT early after recent stents without cardiology advice (stent thrombosis risk is highest in the first 1–3 months; postpone elective surgery). Interactions: clopidogrel is a pro-drug (CYP2C19: poor metabolisers, common in East Asians; avoid omeprazole and esomeprazole, use pantoprazole); ticagrelor causes dyspnoea and bradyarrhythmia, avoid strong CYP3A4 inhibitors; prasugrel is contraindicated after stroke or TIA (avoid if age 75 or over or under 60 kg, or use reduced dose).",
age: "Adults", specs: ["cardio","neuro"],
keywords: ["antiplatelet therapy","dual antiplatelet therapy DAPT duration","aspirin primary prevention not recommended","clopidogrel ticagrelor prasugrel","DAPT after ACS 12 months","high bleeding risk PRECISE-DAPT","aspirin clopidogrel minor stroke 21 days","triple therapy AF PCI","PPI with DAPT","stopping antiplatelets before surgery","CYP2C19 clopidogrel omeprazole","stent thrombosis"],
related: ["acs-adult","angina-adult","stroke-adult","transient-ischaemic-attack","pad-adult","periprocedural-anticoagulation","ugib-adult","doac-management","af-adult","cardiovascular-risk-assessment"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Aspirin for secondary prevention, not for routine primary prevention; DAPT for 12 months after ACS (shorter if high bleeding risk), 6 months after elective PCI, 21 days after minor stroke/high-risk TIA; on anticoagulation keep triple therapy to ≤ 1 week then OAC + clopidogrel; add a PPI; never stop DAPT early after a recent stent without cardiology advice.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Secondary</h4><p>Aspirin lifelong.</p></div>
<div><h4>Primary</h4><p>Not routine.</p></div>
<div><h4>ACS</h4><p>DAPT 12 months.</p></div>
<div><h4>Minor stroke</h4><p>DAPT 21 days.</p></div>
<div><h4>OAC + PCI</h4><p>Triple ≤ 1 week.</p></div>
<div><h4>GI</h4><p>Add PPI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Aspirin and clopidogrel are on Bhutan's essential medicines list; ticagrelor availability varies — patients returning after PCI abroad need a clear DAPT stop date written in their records; check for H. pylori in those with ulcer history ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Right drug, right duration, right protection ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Platelet activation via TXA2 (aspirin) and ADP–P2Y12 pathways.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>DAPT durations; de-escalation strategies.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Indications and bleeding risk factors.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>When anticoagulants are needed instead (AF, VTE, LV thrombus).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>FBC, renal function; bleeding-risk scoring.</li></ul>
` },

{ id: "staging", title: "Antiplatelet planner", html: `
<p>Enter indication and risks: the tool proposes regimen and duration.</p>
<div class="calc" data-calc="dapitcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Indication-based regimen; PPI; peri-operative plan.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("aspirin")}; ${dr("clopidogrel")}; ${dr("ticagrelor")}; ${dr("prasugrel")}; pantoprazole/${dr("omeprazole")} (avoid omeprazole with clopidogrel).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older/HBR: shorter DAPT.</li><li>Pregnancy: low-dose aspirin only.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stent 4 weeks ago, needs hernia repair", "Postpone elective surgery"],["AF + PCI", "Triple ≤ 1 week then OAC + clopidogrel"],["Healthy 60-year-old wants aspirin", "Not recommended for primary prevention"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>GI bleeding, intracranial haemorrhage, stent thrombosis if stopped early.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at DAPT stop date; bleeding check.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Antiplatelet indication", [F.s("Secondary prevention? ACS/PCI/stroke?"), F.a, F.d("On anticoagulant?"), F.b([["Yes", F.e("Minimise triple, OAC + clopidogrel")], ["No", F.e("Aspirin ± P2Y12 for set duration")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No DAPT stop date", "Indefinite bleeding risk", "Document end date"],["Stopping DAPT early for minor procedure", "Stent thrombosis", "Cardiology advice"],["Aspirin for all elderly", "Bleeding", "Secondary only"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Aspirin mechanism?", "Irreversible COX-1 inhibition.")}
${qa("Intern/MO", "DAPT after ACS?", "12 months default.")}
${qa("Specialist", "Prasugrel contraindication?", "Prior stroke/TIA.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Byrne RA, et al. 2023 ESC Guidelines for ACS (recalled, not searched). <a href="https://academic.oup.com/eurheartj/article/44/38/3720/7243210" target="_blank" rel="noopener">EHJ</a></li>
<li id="ref-2">Kleindorfer DO, et al. 2021 AHA/ASA secondary stroke prevention (recalled). <a href="https://www.ahajournals.org/doi/10.1161/STR.0000000000000375" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-3">USPSTF. Aspirin for primary prevention of CVD (2022) (recalled). <a href="https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/aspirin-to-prevent-cardiovascular-disease-preventive-medication" target="_blank" rel="noopener">USPSTF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, durations, peri-op", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dapitcalc"]], "qc")}
` }
]
});
