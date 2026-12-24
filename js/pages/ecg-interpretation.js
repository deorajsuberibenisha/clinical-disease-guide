/* ECG interpretation — NEW (batch N-154, 22 Dec 2026, session fac334e4). Sources (search summaries): University of Utah ECG learning centre lessons 2–3 (method — measurements, rhythm, conduction, waveform, interpretation, comparison with previous; normal PR 0.12–0.20 s, QRS 0.06–0.10 s, axis −30° to +90°, Bazett QTc = QT/√RR; sinus P upright in I and II; R-wave progression V1→V5); WSU tips (PR 120–200 ms; QRS < 100 normal, 100–120 borderline, > 120 wide; QTc < 450 men, < 470 women; pathological Q ≥ 40 ms or ≥ 1/3 R height); WikiDoc ECG survival guide (rate 60–100; irregularly irregular suggests AF; long PR > 200 ms first-degree block; P ≤ 2.5 mm, < 0.12 s); Rule of Fours slide set (rate = QRS count in 10-s strip × 6); Springer chapter (five elements rate, rhythm, axis, intervals, waveform). Bhutan STG: no section. Marked: STEMI voltage criteria, hyperkalaemia sequence and LVH criteria (expert, standard teaching). */
registerPage({
id: "ecg-interpretation",
title: "ECG Interpretation — A Systematic Approach",
subtitle: "Read every ECG the same way: details and calibration, rate, rhythm, axis, intervals (PR, QRS, QT), then P, QRS, ST and T morphology, and compare with an old tracing. A routine stops you missing the dangerous finding hidden behind the obvious one.",
age: "Adults (child values differ)", specs: ["cardio","medicine","emerg"],
keywords: ["ECG interpretation","how to read an ECG","electrocardiogram","12 lead ECG","heart rate ECG","axis","PR interval","QRS duration","QTc","Bazett","ST elevation","T wave inversion","left bundle branch block","LVH"],
related: ["acs-adult","arrhythmia-adult","potassium-adult","pericarditis-adult","wpw-syndrome","drug-induced-qt-prolongation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Order: <b>details → rate → rhythm → axis → intervals → waveforms → compare</b>.${r(1,2)} Normal adult values: rate 60–100, <b>PR 120–200 ms</b>, <b>QRS &lt; 120 ms</b> (&lt; 100 normal), axis <b>−30° to +90°</b>, <b>QTc &lt; 450 ms (men) / &lt; 470 ms (women)</b>.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rate</h4><p>300 ÷ big squares, or QRS × 6.</p></div>
<div><h4>Rhythm</h4><p>P before every QRS?</p></div>
<div><h4>Axis</h4><p>Leads I and aVF.</p></div>
<div><h4>PR</h4><p>120–200 ms.</p></div>
<div><h4>QRS</h4><p>&lt; 120 ms.</p></div>
<div><h4>QTc</h4><p>&lt; 450/470 ms.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. ECG machines are available at most hospitals; where a cardiologist is not on site, a photo of the full 12-lead ECG with patient details can be shared with the referral hospital for advice ${LB.loc()}. Always write the time and symptoms on the tracing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Paper basics", html: `
<p>At 25 mm/s: 1 small square = 40 ms, 1 large square = 200 ms; a standard 12-lead shows 10 seconds.${r(4,5)} Check name, date, time, calibration (10 mm = 1 mV) and lead placement first ${LB.exp()}.</p>
` },

{ id: "patho", title: "What each wave means", html: `
${tbl(["Part", "Represents"], [["P wave", "Atrial depolarisation"],["PR interval", "Atrial depolarisation + AV node delay"],["QRS", "Ventricular depolarisation"],["ST/T", "Ventricular repolarisation"],["QT", "Total ventricular electrical activity"]])}
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Normal QRS", "< 100 ms (WSU) vs 60–100 ms (Utah); wide > 120 ms", "< 120 ms; 100–120 = incomplete block/borderline"],["QTc upper limit", "≤ 440 ms (older) vs 450/470 ms", "450 men, 470 women"],["Normal rate", "60–90 (Utah) vs 60–100", "60–100"]])}
` },

{ id: "presentation", title: "When to get an ECG", html: `
<ul><li>Chest pain, palpitations, syncope, breathlessness, shock, stroke, electrolyte disturbance, overdose, before QT-prolonging drugs ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Key patterns", html: `
${tbl(["Finding", "Think of"], [["ST elevation in contiguous leads", "STEMI (check reciprocal depression); pericarditis (diffuse, PR depression)"],["Irregularly irregular, no P waves", "Atrial fibrillation"],["Wide QRS, M in V6, broad S in V1", "Left bundle branch block"],["Peaked T, wide QRS, flat P", "Hyperkalaemia"],["Short PR + delta wave", "WPW"],["Tall R in V5–6 + deep S in V1", "LVH"],["Long QTc", "Drugs, low K/Mg/Ca, congenital"]])}
<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Supporting tests", html: `
<p>Troponin, potassium, magnesium, calcium, previous ECGs, echocardiography ${LB.exp()}.</p>
` },

{ id: "staging", title: "ECG measurement tool", html: `
<p>Enter the intervals and rate (or RR): the tool calculates QTc (Bazett) and flags abnormal values.</p>
<div class="calc" data-calc="ecgcheck"></div>
` },

{ id: "manage", title: "Step-by-step read", html: `
<ol><li><b>Details</b>: patient, time, calibration, speed.</li><li><b>Rate</b>: 300 ÷ large squares between R waves (regular) or QRS in 10 s × 6 (irregular).${r(5)}</li><li><b>Rhythm</b>: regular? P before each QRS? Sinus P upright in I and II.${r(1)}</li><li><b>Axis</b>: I and aVF both positive = normal.${r(1)}</li><li><b>Intervals</b>: PR, QRS, QTc.${r(2)}</li><li><b>Waveforms</b>: P, Q waves (pathological ≥ 40 ms), R progression, ST, T, U.${r(2)}</li><li><b>Compare</b> with old ECG; write a conclusion and act.${r(1)}</li></ol>
` },

{ id: "drugs", title: "Drugs that change the ECG", html: `
<p>Digoxin (scooped ST), QT-prolonging drugs (see drug-induced-qt-prolongation), beta-blockers/calcium blockers (bradycardia, long PR) ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<p>Children: faster rates, right axis and T inversion in V1–V3 can be normal ${LB.exp()}. Athletes: sinus bradycardia, early repolarisation ${LB.exp()}.</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Chest pain, ECG normal", "Repeat ECG every 15–30 min if pain continues; troponin " + LB.exp()],["New LBBB with chest pain", "Treat as possible MI; seek advice"],["Wide QRS in dialysis patient", "Check potassium urgently; calcium gluconate if hyperkalaemia"]])}
` },

{ id: "complications", title: "Errors", html: `
<p>Lead reversal (negative P in I), wrong paper speed, missed posterior MI ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>File the ECG; compare at the next visit ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("12-lead ECG", [F.s("Rate, rhythm"), F.a, F.s("Axis, intervals"), F.a, F.s("P, QRS, ST, T"), F.a, F.e("Compare, conclude, act")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Trusting the machine report", "Errors common", "Read it yourself"],["Stopping after the first abnormality", "Missed second finding", "Complete the routine"],["No comparison", "Old vs new change missed", "Find previous ECG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal PR interval?", "120–200 ms.")}
${qa("Intern/MO", "Bazett formula?", "QTc = QT ÷ √RR (seconds).")}
${qa("Specialist", "Pathological Q wave?", "≥ 40 ms wide or ≥ 1/3 of the R height.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">University of Utah ECG learning centre, lessons 2–3 — summary.</li>
<li id="ref-2">Washington State University: Tips for reading ECGs — summary.</li>
<li id="ref-3">WikiDoc: ECG resident survival guide — summary.</li>
<li id="ref-4">J Nucl Med Technol 2015 ECG primer — summary.</li>
<li id="ref-5">Rule of Fours ECG teaching slides — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Normal values", "<span class='warn'>Search summaries</span>", "Utah, WSU"],["Pattern criteria", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ecgcheck"]], "qc")}
` }
]
});
