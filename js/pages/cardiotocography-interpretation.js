/* Intrapartum CTG (fetal heart rate monitoring) interpretation — NEW (batch N-261, 22 Dec 2026). Related: labour-preg, intrapartum-emergencies, reduced-fetal-movements, induction-prolonged-pregnancy, fetal-growth-restriction, preeclampsia-preg, asphyxia-child, assisted-vaginal-birth, caesarean-section, prelabour-rupture-of-membranes. Sources (search summaries): NICE NG229 Fetal monitoring in labour (December 2022; context, recommendations, rationale pages): CTG is a tool giving guidance on fetal condition, not a standalone diagnostic tool; interpret with antenatal and intrapartum risk factors; reduced variability combined with other amber/red features needs urgent review; if concerns confirmed, summon help and use continuous CTG; review risk factors when pattern changes. Exact numerical thresholds, deceleration features, 3-6-9-12-15 bradycardia rule and fetal blood sampling position recalled from NG229/FIGO 2015, marked. Calculator: ctgcalc. */
registerPage({
id: "cardiotocography-interpretation",
title: "Intrapartum CTG (fetal heart rate monitoring) interpretation",
subtitle: "CTG is a screening tool for fetal hypoxia in labour. It is NOT a stand-alone diagnostic test (NICE NG229, 2022): interpret it with the whole clinical picture (antenatal and intrapartum risk factors, progress of labour, maternal observations). Who needs continuous CTG: high-risk pregnancies (pre-eclampsia, FGR, meconium, sepsis, oxytocin, epidural, previous caesarean section, bleeding, abnormal intermittent auscultation, fever). Low-risk labour: intermittent auscultation every 15 minutes in the first stage, and every 5 minutes or after each contraction in the second stage. Features (NICE 2022 categories; recalled): Baseline: 110–160 bpm is reassuring. 100–109 or 161–180 is non-reassuring (amber). Under 100 or over 180 is abnormal (red); Variability: 5–25 bpm is reassuring. Under 5 for 30–50 minutes, or over 25 for up to 10 minutes, is non-reassuring. Under 5 for over 50 minutes, over 25 for over 10 minutes, or a sinusoidal pattern, is abnormal; Decelerations: none, early, or variable without concerning features are reassuring. Repetitive variable decelerations with concerning features (lasting over 60 seconds, reduced variability within the deceleration, failure to return to baseline, biphasic shape, no shouldering) for over 30 minutes, or late decelerations, are concerning. A prolonged deceleration (over 3 minutes) is an emergency; Accelerations: reassuring. Their absence in an otherwise normal CTG is of uncertain significance; Look at the trend over time (rising baseline, falling variability), the contraction frequency (over 5 in 10 minutes is tachysystole), and the intrapartum context (meconium, fever, bleeding, slow progress). Actions: Conservative measures: change position (left lateral), IV fluids if hypotensive, stop or reduce oxytocin if tachysystole (consider tocolysis, e.g. terbutaline), check maternal pulse to exclude recording it, treat fever; Escalate to a senior obstetrician; Fetal blood sampling is no longer recommended routinely (NICE 2022). Use clinical judgement; Prolonged bradycardia (under 100 for over 3 minutes, or a deceleration over 3 minutes): urgent help. If not recovering by 9 minutes, expedite birth (category 1 caesarean section or instrumental, aiming for birth by about 15 minutes); prepare neonatal resuscitation; Fresh eyes or buddy review every hour; document;",
age: "Pregnant women in labour", specs: ["obg"],
keywords: ["CTG interpretation","cardiotocography","fetal heart rate monitoring labour","NICE NG229 fetal monitoring","baseline 110-160","variability 5-25","late decelerations","variable decelerations concerning features","prolonged deceleration 3 minutes","sinusoidal pattern","tachysystole oxytocin","intermittent auscultation"],
related: ["labour-preg","intrapartum-emergencies","reduced-fetal-movements","induction-prolonged-pregnancy","fetal-growth-restriction","preeclampsia-preg","asphyxia-child","assisted-vaginal-birth","caesarean-section","prelabour-rupture-of-membranes"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Interpret the CTG with the whole picture: baseline 110–160, variability 5–25, accelerations reassuring; watch for late or concerning variable decelerations, rising baseline, falling variability and tachysystole; correct reversible causes (position, fluids, stop oxytocin), escalate early, and for a prolonged deceleration &gt; 3 min follow the 3-6-9-12-15 rule to expedite birth.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Baseline</h4><p>110–160.</p></div>
<div><h4>Variability</h4><p>5–25.</p></div>
<div><h4>Late decels</h4><p>Concerning.</p></div>
<div><h4>Tachysystole</h4><p>&gt; 5/10 min.</p></div>
<div><h4>Bradycardia</h4><p>3-6-9-12-15.</p></div>
<div><h4>Always</h4><p>Whole picture.</p></div>
</div>
${box("bt", "Bhutan note", `<p>CTG machines are available at JDWNRH and regional/district hospitals with obstetric units; in smaller facilities use intermittent auscultation with a Doppler/Pinard and refer early if abnormal — transport times on mountain roads make early decisions vital ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most CTG-related harm is from misinterpretation and delayed escalation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hypoxia → chemoreceptor/baroreceptor responses: late decelerations, rising baseline, then loss of variability.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>NICE vs FIGO categories; fetal blood sampling.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Trace features + maternal and labour context.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Maternal heart rate recording, fetal arrhythmia, drugs (opioids reduce variability), fetal sleep.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Maternal pulse, temperature, BP; contraction count; vaginal exam.</li></ul>
` },

{ id: "staging", title: "CTG assessment tool", html: `
<p>Enter baseline, variability and decelerations: the tool classifies features and suggests action.</p>
<div class="calc" data-calc="ctgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Conservative measures, escalation, expedite birth if needed.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop/reduce ${dr("oxytocin")}; terbutaline (tocolysis); IV fluids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Preterm: different baseline/variability norms.</li><li>Previous CS: watch for scar rupture (sudden bradycardia).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Baseline 170, variability 4 for 40 min, maternal fever", "Treat sepsis, senior review, consider expediting"],["Deceleration to 80 for 4 min", "Emergency — prepare birth by 15 min if no recovery"],["Oxytocin, 6 contractions/10 min, late decels", "Stop oxytocin, tocolysis, reassess"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed hypoxia → HIE, stillbirth; over-intervention → unnecessary CS.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cord gases after concerning trace; debrief.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CTG in labour", [F.s("Baseline, variability, decels, contractions"), F.a, F.d("Prolonged decel > 3 min?"), F.b([["Yes", F.e("Emergency: 3-6-9-12-15")], ["No", F.e("Classify, correct causes, escalate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Recording maternal pulse", "False reassurance", "Check maternal HR"],["Ignoring rising baseline", "Missed evolving hypoxia", "Trend review hourly"],["Continuing oxytocin", "Hypoxia", "Stop in tachysystole"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal baseline?", "110–160 bpm.")}
${qa("Intern/MO", "Normal variability?", "5–25 bpm.")}
${qa("Specialist", "Prolonged deceleration rule?", "3-6-9-12-15 minutes.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE NG229. Fetal monitoring in labour (2022) (via search summary). <a href="https://www.nice.org.uk/guidance/ng229/chapter/recommendations" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">NICE NG229 rationale and impact (via search summary). <a href="https://www.nice.org.uk/guidance/ng229/chapter/rationale-and-impact" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">FIGO consensus guidelines on intrapartum fetal monitoring (2015) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/26433401/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Principles, escalation", "<span class='warn'>Search summary</span>", "NICE NG229"],["Numerical thresholds, 3-6-9-12-15", "<span class='warn'>Recalled</span>", "Check NG229 tables"],["Calculator", "<span class='pass'>Tested</span>", "ctgcalc"]], "qc")}
` }
]
});
