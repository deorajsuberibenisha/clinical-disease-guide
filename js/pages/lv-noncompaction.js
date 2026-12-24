/* Left ventricular non-compaction (hypertrabeculation) — NEW (batch N-304, 22 Dec 2026). Related: cardiomyopathy-adult, dilated-cardiomyopathy, hypertrophic-cardiomyopathy, arrhythmogenic-cardiomyopathy, syncope-adult, sudden-cardiac-death-young, af-adult, genetic-counselling, peripartum-cardiomyopathy, chd-child. Sources (search summaries): 2023 ESC Guidelines for the management of cardiomyopathies (Eur Heart J 2023;44:3503 — LVNC no longer a distinct cardiomyopathy; hypertrabeculation trait); PMC10648454 review (no gold standard; echo first, CMR confirm; reversible trabeculation athletes/pregnancy); ESC Heart Failure 2021 anticoagulation strategy (PMC8788052); MSD Manual. Jenni/Petersen thresholds, genetics, ICD/HF management recalled, marked. Calculator: lvnccalc. */
registerPage({
id: "lv-noncompaction",
title: "Left ventricular non-compaction (hypertrabeculation)",
subtitle: "Prominent LV trabeculations with deep intertrabecular recesses and a thin compact layer. Classification (via search summary): the 2023 ESC cardiomyopathy guideline no longer treats it as a separate cardiomyopathy. Hypertrabeculation is a phenotypic trait that may sit alongside normal or abnormal function. It is often benign and reversible in athletes and pregnancy, so beware overdiagnosis. Diagnosis: no gold standard (via search summary). Echocardiography first, then cardiac MRI. Criteria recalled: Jenni echo non-compacted to compacted ratio over 2 in systole; Petersen MRI ratio over 2.3 in diastole. Prognosis is driven by LV function, scar (LGE), arrhythmia and family history, not trabeculation alone. Associations: genetic (sarcomeric genes, e.g. MYH7; TTN), neuromuscular disease, congenital heart disease. Management (recalled; heart failure, arrhythmia and anticoagulation guidance): Treat LV dysfunction with guideline heart failure therapy; ICD by usual criteria; Anticoagulation if AF, prior embolism, LV thrombus, or (some recommend) significant LV dysfunction (via search summary); Family screening and genetic testing when cardiomyopathy is present;",
age: "Children and adults", specs: ["cardio"],
keywords: ["left ventricular non-compaction","hypertrabeculation","non-compacted to compacted ratio","Jenni criteria echo","Petersen criteria MRI 2.3","ESC 2023 cardiomyopathy guideline","trabeculation athletes pregnancy","LV thrombus embolism anticoagulation","heart failure non-compaction","MYH7 sarcomeric gene","family screening cardiomyopathy","late gadolinium enhancement prognosis"],
related: ["cardiomyopathy-adult","dilated-cardiomyopathy","hypertrophic-cardiomyopathy","arrhythmogenic-cardiomyopathy","syncope-adult","sudden-cardiac-death-young","af-adult","genetic-counselling","peripartum-cardiomyopathy","chd-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Prominent LV trabeculations on echo or MRI are common and often benign (athletes, pregnancy) — under the 2023 ESC guideline hypertrabeculation is a trait, not a stand-alone diagnosis: what matters is LV function, scar, arrhythmia and family history; treat heart failure and arrhythmias by usual guidelines, anticoagulate for AF, thrombus or embolism, and screen relatives when cardiomyopathy is present.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Echo</h4><p>NC/C &gt; 2.</p></div>
<div><h4>MRI</h4><p>&gt; 2.3 diastole.</p></div>
<div><h4>Often</h4><p>Benign trait.</p></div>
<div><h4>Prognosis</h4><p>LV function.</p></div>
<div><h4>Clots</h4><p>Anticoagulate if indicated.</p></div>
<div><h4>Family</h4><p>Screen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, echo is available at JDWNRH and regional hospitals; cardiac MRI and genetic testing usually require referral — avoid labelling isolated trabeculation with normal function as disease ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Debated entity ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arrested compaction vs acquired/adaptive trabeculation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Diagnostic thresholds; anticoagulation in LV dysfunction alone.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic, heart failure, arrhythmia, embolism.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>DCM, HCM apical, LV thrombus, athletic heart.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Echo, CMR with LGE, ECG, Holter, family screening, genetics.</li></ul>
` },

{ id: "staging", title: "LVNC risk tool", html: `
<p>Enter findings: the tool suggests management.</p>
<div class="calc" data-calc="lvnccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Function-driven care.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bisoprolol")}; ${dr("enalapril")}; ${dr("spironolactone")}; ${dr("apixaban")} or ${dr("warfarin")} when indicated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes/pregnancy: often reversible.</li><li>Children: higher genetic yield.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Incidental trabeculation, normal EF", "Reassure; no label as cardiomyopathy"],["EF 30% + trabeculation", "HF therapy, anticoagulation discussion, ICD criteria"],["Stroke + LVNC", "Anticoagulate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>HF, VT, embolism, sudden death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo per function; family screening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypertrabeculation on imaging", [F.s("LV function, LGE, symptoms"), F.a, F.d("Abnormal?"), F.b([["Yes", F.e("Cardiomyopathy care + family screening")], ["No", F.e("Likely benign trait")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling athletes", "Disqualification, anxiety", "Context"],["Ignoring LV function", "Missed risk", "Function-based"],["No family screening", "Missed relatives", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Echo ratio threshold?", "NC/C > 2 (systole).")}
${qa("Intern/MO", "Main prognostic factor?", "LV function.")}
${qa("Specialist", "2023 ESC view?", "Trait, not a distinct cardiomyopathy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2023 ESC cardiomyopathy guidelines (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/37622657" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">LVNC diagnosis review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10648454/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Anticoagulation in noncompaction (ESC HF 2021) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8788052/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, diagnosis, anticoagulation", "<span class='warn'>Search summary</span>", "ESC/reviews"],["Thresholds, genetics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lvnccalc"]], "qc")}
` }
]
});
