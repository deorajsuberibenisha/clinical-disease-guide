/* Troponin interpretation (myocardial injury vs infarction) — NEW (batch N-165, 22 Dec 2026). Related: acs-adult, chest-pain-adult-approach, myocarditis, vte-adult, hf-adult, sepsis-adult, ckd-adult, takotsubo-cardiomyopathy, ecg-interpretation, arrhythmia-adult, pericarditis-adult. Sources (search summaries): Review (PMC10930800): myocardial injury = troponin above 99th percentile URL whatever cause; chronic injury = persistently elevated stable values. PMC5852618: troponin commonly raised in acute non-ACS and chronic conditions; more differentials with sensitive assays. Merck table causes of elevated troponin (demand ischaemia, hypoxia, hypoperfusion, cardiac surgery, cocaine/methamphetamine). CCJM 2023: baseline troponin often raised in CKD; serial testing favoured. PMC5794234: ESC 0/1-h algorithm safe in renal dysfunction but less specific. OAEM 2022: 0/3-h often better in CKD; Elecsys hs-cTnT rule-in ≥ 52 ng/L or 1-h delta ≥ 5 ng/L (assay-specific). Fourth UDMI criteria wording recalled, marked. Calculator: tropcalc. */
registerPage({
id: "troponin-interpretation",
title: "Troponin interpretation (myocardial injury vs infarction)",
subtitle: "A raised troponin means heart muscle injury, not necessarily a heart attack. Myocardial infarction needs a rise and/or fall with symptoms, ECG changes or imaging evidence of ischaemia. Many other conditions raise troponin: sepsis, pulmonary embolism, heart failure, myocarditis, tachyarrhythmia, kidney disease and stroke. Use serial high-sensitivity values against assay-specific thresholds.",
age: "Adults", specs: ["cardio","medicine","emerg"],
keywords: ["troponin","high-sensitivity troponin","hs-troponin","raised troponin","myocardial injury","type 2 MI","0/1 hour algorithm","troponin delta","99th percentile","troponin CKD","chronic troponin elevation"],
related: ["acs-adult","chest-pain-adult-approach","myocarditis","vte-adult","hf-adult","sepsis-adult","ckd-adult","takotsubo-cardiomyopathy","arrhythmia-adult","pericarditis-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Injury = troponin &gt; 99th percentile;${r(1)} infarction needs dynamic change plus ischaemia evidence ${LB.exp()}; many non-ACS causes;${r(2,3)} CKD raises baseline — use serial values.${r(4,5)}</p>
<div class="glance">
<div><h4>Above 99th</h4><p>Injury.</p></div>
<div><h4>Rise/fall</h4><p>Acute.</p></div>
<div><h4>+ ischaemia</h4><p>MI.</p></div>
<div><h4>Stable high</h4><p>Chronic injury.</p></div>
<div><h4>Type 2</h4><p>Supply-demand.</p></div>
<div><h4>Assay</h4><p>Use local cut-offs.</p></div>
</div>
${box("bt", "Bhutan note", `<p>High-sensitivity troponin is available at JDWNRH and some regional hospitals; elsewhere point-of-care qualitative troponin is used — a negative early test does not exclude MI, so repeat after 3–6 hours ${LB.loc()}. Always interpret with ECG ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>High-sensitivity assays detect troponin in most healthy people; sex-specific 99th percentiles apply for some assays ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Troponin is released with myocyte necrosis or stress; acute injury shows a rise/fall, chronic injury stable elevation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>0/1-h vs 0/3-h protocols; performance in CKD.${r(5,6)}</p>
` },

{ id: "presentation", title: "Causes beyond ACS", html: `
${tbl(["Group", "Examples"], [["Cardiac", "Myocarditis, pericarditis, takotsubo, heart failure, tachy/bradyarrhythmia, cardioversion, contusion, cardiac surgery"],["Supply–demand (type 2 MI)", "Sepsis, anaemia, hypotension, hypoxia, severe hypertension, cocaine/methamphetamine"],["Pulmonary", "Pulmonary embolism, pulmonary hypertension"],["Other", "CKD, stroke/SAH, rhabdomyolysis, extreme exercise, chemotherapy, infiltrative disease"]])}
` },

{ id: "ddx", title: "Differential", html: `
<p>Type 1 MI (plaque rupture) vs type 2 MI vs non-ischaemic injury; assay interference (rare).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serial hs-troponin at 0 and 1–3 h (local protocol); ECG at each step; echocardiography for wall motion.</li><li>Look for cause of type 2: Hb, oxygen, BP, cultures, D-dimer/CTPA.</li></ul>
` },

{ id: "staging", title: "Troponin change tool", html: `
<p>Enter two values, the assay cut-off and context: the tool interprets the pattern.</p>
<div class="calc" data-calc="tropcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Type 1 MI: ACS pathway (antiplatelets, anticoagulation, angiography).</li><li>Type 2 MI or non-ischaemic injury: treat the cause; antiplatelets not routine ${LB.exp()}.</li><li>Chronic stable elevation (CKD, HF): compare with baseline; manage underlying condition.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("aspirin_acs")}, ${dr("ticagrelor")}/${dr("clopidogrel")}, ${dr("enoxaparin")} for type 1 MI per ACS page; treat causes of type 2.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CKD: higher baseline; delta matters more; consider 0/3-h protocol.${r(4,6)}</li><li>Elderly: often raised chronically; atypical presentations.</li><li>Women: sex-specific cut-offs reduce under-diagnosis ${LB.exp()}.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Septic, troponin 80 → 95, no chest pain", "Type 2/non-ischaemic injury — treat sepsis"],["Dialysis patient, chest pain, troponin 60 → 120", "Significant delta — treat as ACS"],["Young, viral illness, chest pain, high troponin, normal coronaries", "Myocarditis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Over-diagnosis (unneeded antithrombotics, angiography) or missed MI.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Type 2 MI and injury carry higher mortality — follow up the underlying cause and cardiovascular risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised troponin", [F.s("Above 99th percentile = injury"), F.a, F.d("Rise/fall + ischaemic symptoms/ECG?"), F.b([["Yes", F.e("MI — type 1 (ACS pathway) or type 2 (treat cause)")], ["No", F.e("Non-ischaemic or chronic injury — find cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Every raised troponin = ACS", "Harmful anticoagulation", "Context, delta"],["Single early negative POC test", "Missed MI", "Repeat"],["Ignoring troponin in sepsis/PE", "Prognosis missed", "Treat as marker of severity"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition of myocardial injury?", "Troponin above the 99th percentile upper reference limit.")}
${qa("Intern/MO", "What distinguishes acute from chronic injury?", "A rise and/or fall on serial testing.")}
${qa("Specialist", "Type 2 MI mechanism?", "Oxygen supply–demand imbalance without plaque rupture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Myocardial injury review (PMC10930800) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10930800" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Troponin elevation in non-ACS conditions (PMC5852618) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5852618" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Merck Manual Professional. Causes of elevated troponin levels (via search summary). <a href="https://www.merckmanuals.com/professional/multimedia/table/causes-of-elevated-troponin-levels" target="_blank" rel="noopener">Merck</a></li>
<li id="ref-4">Troponin in CKD. Cleve Clin J Med 2023 (via search summary). <a href="https://www.ccjm.org/content/ccjom/90/8/483.full.pdf" target="_blank" rel="noopener">CCJM</a></li>
<li id="ref-5">ESC 0/1-h algorithm in renal dysfunction (PMC5794234) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5794234" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-6">hs-troponin algorithms review. Open Access Emerg Med 2022 (via search summary). <a href="https://doi.org/10.2147/OAEM.S348378" target="_blank" rel="noopener">OAEM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Injury definition, causes, CKD", "<span class='warn'>Search summary</span>", "PMC/CCJM"],["UDMI wording, sex-specific limits", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "tropcalc"]], "qc")}
` }
]
});
