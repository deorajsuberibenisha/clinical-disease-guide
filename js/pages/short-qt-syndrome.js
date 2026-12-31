/* Short QT syndrome — NEW (batch N-411, 22 Dec 2026). Related: inherited-arrhythmia-syndromes, catecholaminergic-polymorphic-vt, sudden-cardiac-death-young, ecg-interpretation, arrhythmia-adult, hypercalcaemia, potassium-adult, af-adult, syncope-adult, athlete-cardiac-screening. Sources (search summaries): ACC 2016 (Gollob score elements, ≥ 4 high probability); CCJM/MDedge (95% validation, Bazett limitations, QT < 340/QTc < 345 with prior AF/VF, non-evidence-based recommendations); MSD/Merck Manual Short QT interval syndromes (QTc < 330–370, genetic yield 20–30%); Nat Rev Cardiol 2011; PMC4711567; Wikipedia (ICD controversy, score not universally adopted). Genes, ECG morphology, presentations, secondary causes, quinidine, ICD oversensing, family screening recalled, marked. Calculator: sqtcalc. */
registerPage({
id: "short-qt-syndrome",
title: "Short QT syndrome",
subtitle: "ACC, MSD Manual and reviews (via search summary): diagnosis mainly 12-lead ECG; Gollob score — points for QTc < 370, < 350, < 330 ms, J-point-to-T-peak < 120 ms, clinical history (arrest, VT/VF, syncope, AF), family history, genotype; score ≥ 4 high probability; identified 95% (58/61) of cases in validation; not universally adopted; Bazett correction performs poorly; with prior AF/VF, QT < 340 ms or QTc < 345 ms usually sufficient; MSD — QTc < 330–370 ms depending on history; genetic yield ~20–30%; ICD controversial without prior life-threatening arrhythmia; recommendations not evidence-based. Recalled: very rare; gain-of-function potassium channel genes (KCNH2, KCNQ1, KCNJ2) or loss of calcium channel; tall peaked T waves, short/absent ST segment; presents with palpitations, AF in young people (even infants), syncope, sudden death; exclude secondary causes — hypercalcaemia, hyperkalaemia, digoxin, acidosis, hyperthermia, testosterone/anabolic steroids, vagal tone/athletes; quinidine prolongs QT and reduces inducibility (hydroquinidine), useful in children or if ICD refused; ICD for secondary prevention; ICD inappropriate shocks from T-wave oversensing; family screening.",
age: "Any age (infants to young adults)", specs: ["cardio","paeds"],
keywords: ["short qt syndrome","short qt interval","qtc short","peaked t waves short st","sqts","atrial fibrillation young person","sudden death short qt","gollob score"],
related: ["inherited-arrhythmia-syndromes","catecholaminergic-polymorphic-vt","sudden-cardiac-death-young","ecg-interpretation","arrhythmia-adult","hypercalcaemia","potassium-adult","af-adult","syncope-adult","athlete-cardiac-screening"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A very short QT interval (QTc below about 330–360 ms) with tall peaked T waves, particularly in a young person with palpitations, atrial fibrillation, syncope, aborted sudden death or a family history of sudden death, suggests short QT syndrome; first exclude causes such as high calcium or potassium, digoxin and acidosis, then use the Gollob score, refer to cardiology for genetic testing and family screening, and consider an ICD (or quinidine) for high-risk patients.${r(1,2)}</p>
<div class="glance">
<div><h4>ECG</h4><p>QTc short.</p></div>
<div><h4>T</h4><p>Tall peaked.</p></div>
<div><h4>Exclude</h4><p>High Ca/K, digoxin.</p></div>
<div><h4>Score</h4><p>Gollob ≥ 4.</p></div>
<div><h4>Risk</h4><p>AF, VF.</p></div>
<div><h4>Treat</h4><p>ICD/quinidine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a short QT on ECG should prompt calcium, potassium and digoxin checks; true short QT syndrome with syncope or family sudden death needs cardiology at JDWNRH and referral for ICD/genetic testing abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Extremely rare; fewer than a few hundred cases reported (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Increased outward potassium current (or reduced inward calcium) shortens action potential and refractoriness, increasing dispersion and re-entry risk in atria and ventricles.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>QTc thresholds and Gollob score use vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Palpitations, AF at young age.</li><li>Syncope, cardiac arrest (often first symptom).</li><li>Family history of sudden death.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Hypercalcaemia", "High calcium"],["Hyperkalaemia", "Peaked T, high K"],["Digoxin effect", "Scooped ST, drug history"],["Athlete/vagal", "Bradycardia, QT normalises with rate correction"],["Acidosis/hyperthermia", "Clinical context"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serial 12-lead ECGs (rate 60–100), electrolytes, calcium, digoxin level.</li><li>Echo, Holter, exercise test (QT fails to shorten normally).</li><li>Genetic testing; family ECGs.</li></ul>
` },

{ id: "staging", title: "Short QT tool", html: `
<p>Enter ECG and history: the tool calculates an approximate Gollob score.</p>
<div class="calc" data-calc="sqtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Correct secondary causes.${r(1,2)}</li><li>ICD for aborted sudden death/sustained VT (secondary prevention).</li><li>Quinidine/hydroquinidine for primary prevention or ICD refusal/children.</li><li>AF: rhythm control (quinidine), anticoagulation per risk.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid QT-shortening drugs where possible; quinidine causes diarrhoea and QT prolongation — monitor.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with AF: think SQTS.</li><li>Relatives: ECG screening.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["QTc 320 found on routine ECG, asymptomatic", "Repeat ECGs, exclude causes, family history"],["AF in a 15-year-old", "Check QT"],["ICD shocks without arrhythmia", "T-wave oversensing — reprogram"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden death, AF/stroke, inappropriate ICD shocks.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cardiology follow-up yearly; ICD checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Short QTc on ECG", [F.s("Exclude Ca/K/digoxin/acidosis"), F.a, F.d("Gollob ≥ 4 or arrest/syncope?"), F.b([["Yes", F.e("Cardiology: ICD/quinidine, genetics")], ["No", F.e("Monitor, family history")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring short QT", "Missed sudden death risk", "Note QTc both ends"],["Bazett at high heart rate", "Misclassification", "Record at 60–100 bpm"],["No calcium check", "Miss secondary cause", "Check electrolytes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ECG T-wave appearance?", "Tall, peaked, symmetrical.")}
${qa("Intern/MO", "Secondary cause to exclude?", "Hypercalcaemia (also hyperkalaemia, digoxin).")}
${qa("Specialist", "Drug that prolongs QT in SQTS?", "Quinidine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ACC. Short QT syndrome (via search summary). <a href="https://acc.org/latest-in-cardiology/articles/2016/10/05/08/06/short-qt-syndrome" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-2">MSD Manual. Short QT interval syndromes (via search summary). <a href="https://www.msdmanuals.com/professional/cardiovascular-disorders/arrhythmogenic-cardiac-disorders/short-qt-interval-syndromes" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gollob score, thresholds, genetic yield, ICD", "<span class='warn'>Search summary</span>", "ACC/MSD/reviews"],["Genes, secondary causes, quinidine", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sqtcalc"]], "qc")}
` }
]
});
