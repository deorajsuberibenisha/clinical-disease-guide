/* Takotsubo syndrome (stress cardiomyopathy) — NEW (batch N-160, 22 Dec 2026). Related: acs-adult, chest-pain-adult-approach, cardiomyopathy-adult, myocarditis, hf-adult, arrhythmia-adult, ecg-interpretation, drug-induced-qt-prolongation. Sources (search summaries): InterTAK diagnostic score (Ghadri 2017/2018 international expert consensus, PMC5991205; PubMed 27928880): female 25, emotional trigger 24, physical trigger 13, absence of ST depression 12, psychiatric disorder 11, neurological disorder 9, QTc prolongation 6; ≤ 70 low–intermediate, &gt; 70 high probability (handling of 70 differs); for non-ST-elevation patients. CMR to exclude myocarditis and confirm; echo + angiography to exclude MI; complications LVOTO, cardiogenic shock, arrhythmia, MR; management supportive, monitored admission, little trial evidence (PMC6950358, AMBOSS). LV thrombus rate, recurrence ~2%/year, avoid inotropes in LVOTO, beta-blocker/ACEi follow-up recalled, marked. Calculator: intertak. */
registerPage({
id: "takotsubo-cardiomyopathy",
title: "Takotsubo syndrome (stress cardiomyopathy)",
subtitle: "An acute, usually reversible weakness of the left ventricle, often after emotional or physical stress, mostly in older women. It looks like a heart attack (chest pain, ECG changes, raised troponin), so coronary angiography is needed to exclude blocked arteries. Treatment is supportive; watch for shock, outflow obstruction, arrhythmia and LV thrombus.",
age: "Adults (mostly postmenopausal women)", specs: ["cardio","medicine","emerg"],
keywords: ["takotsubo","stress cardiomyopathy","broken heart syndrome","apical ballooning","InterTAK","transient LV dysfunction","catecholamine cardiomyopathy"],
related: ["acs-adult","chest-pain-adult-approach","cardiomyopathy-adult","myocarditis","hf-adult","arrhythmia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mimics ACS — angiography is needed.${r(1,2)} InterTAK &gt; 70 suggests high probability in non-STE presentations.${r(1)} Supportive care; watch for LVOTO, shock and arrhythmia.${r(2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older women, stress.</p></div>
<div><h4>ECG</h4><p>ST↑ or deep T↓, long QT.</p></div>
<div><h4>Troponin</h4><p>Mild rise.</p></div>
<div><h4>Echo</h4><p>Apical ballooning.</p></div>
<div><h4>Angio</h4><p>No culprit lesion.</p></div>
<div><h4>Recovery</h4><p>Weeks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Coronary angiography is available only at JDWNRH; patients with suspected STEMI at district hospitals receive thrombolysis per protocol — takotsubo is usually recognised later ${LB.loc()}. Echo is available at referral hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1–2% of suspected ACS; 90% women, mostly postmenopausal ${LB.exp()}. Emotional triggers (grief, fear) or physical triggers (surgery, sepsis, asthma, stroke) are common.${r(1)}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Catecholamine surge causes myocardial stunning and microvascular dysfunction; apical (classic), midventricular, basal or focal patterns.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>InterTAK cut-off: ≤ 70 vs &lt; 70 for low–intermediate probability.${r(1)} No randomised evidence for specific therapy.${r(3)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Chest pain, breathlessness, syncope; sometimes heart failure or shock.</li><li>Often found in ICU or after surgery.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Acute MI (especially LAD), myocarditis, phaeochromocytoma crisis, MINOCA, SAH-related cardiac injury.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, troponin (rise small relative to wall-motion abnormality), BNP high.</li><li>Echo: regional wall motion beyond one coronary territory; LVOT gradient, MR, thrombus.</li><li>Coronary angiography with ventriculography; CMR to exclude myocarditis.${r(2)}</li></ul>
` },

{ id: "staging", title: "InterTAK score", html: `
<p>Probability score for patients without ST elevation.${r(1)}</p>
<div class="calc" data-calc="intertak"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat initially as ACS until angiography; monitor in CCU 48–72 h.</li><li>Heart failure: diuretics, ACE inhibitor; shock with LVOTO — fluids, beta-blocker, avoid inotropes, consider mechanical support ${LB.exp()}.</li><li>LV thrombus: anticoagulate ~3 months ${LB.exp()}.</li><li>Avoid QT-prolonging drugs; treat trigger.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("bisoprolol")} (when stable, not in acute shock without LVOTO), ${dr("enalapril")}, ${dr("furosemide")}; ${dr("warfarin")} or ${dr("apixaban")} for thrombus.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Men: more often physical trigger, worse outcome.</li><li>Neurological triggers (SAH, seizures) common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["STEMI pattern, normal coronaries", "Ventriculogram/echo → takotsubo; CMR"],["Hypotension with LVOT gradient", "Stop inotropes/nitrates, fluids, beta-blocker"],["Apical thrombus on echo", "Anticoagulate"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cardiogenic shock, LVOTO, MR, AF/VT/torsades (QT), LV thrombus and stroke, rupture (rare); in-hospital mortality ~4–5% ${LB.exp()}.${r(2)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat echo at 4–8 weeks to confirm recovery; recurrence ~2% per year; ACE inhibitor may reduce recurrence ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Chest pain, ECG changes, troponin", [F.s("Treat as ACS"), F.a, F.s("Angiography: no culprit, apical ballooning"), F.a, F.e("Takotsubo: monitor, treat complications, echo 4–8 weeks")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Diagnosing takotsubo without angiography", "Missed MI", "Exclude coronary disease"],["Inotropes in LVOTO", "Worsens obstruction", "Echo gradient first"],["No follow-up echo", "Missed alternative diagnosis", "Repeat echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classic echo appearance?", "Apical ballooning with basal hyperkinesis.")}
${qa("Intern/MO", "Investigation needed to exclude MI?", "Coronary angiography.")}
${qa("Specialist", "Shock with LVOTO management?", "Avoid inotropes; fluids, beta-blocker, mechanical support.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ghadri JR, et al. International expert consensus on takotsubo syndrome (InterTAK) (PMC5991205) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/5991205" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AMBOSS. Takotsubo cardiomyopathy (via search summary). <a href="https://www.amboss.com/us/knowledge/Takotsubo_cardiomyopathy" target="_blank" rel="noopener">AMBOSS</a></li>
<li id="ref-3">Takotsubo syndrome management review (PMC6950358) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6950358" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["InterTAK, complications", "<span class='warn'>Search summary</span>", "Consensus"],["Thrombus, recurrence, mortality", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "intertak"]], "qc")}
` }
]
});
