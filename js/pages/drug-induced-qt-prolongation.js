/* Drug-induced QT prolongation — NEW (batch N-154, 22 Dec 2026, session fac334e4). Sources (search summaries): AHA/ACCF scientific statement 2010 (Drew et al., Prevention of torsade de pointes in hospital settings — hospitalised patients have more risk factors; stop culprit drug and correct hypokalaemia/bradycardia); Am Heart J 2007 review (most TdP patients have risk factors, female sex commonest; treatment immediate defibrillation if unstable, IV magnesium sulfate, keep potassium high-normal, stop all QT-prolonging drugs); PMC3057430 / P&T 2017 (QTc > 500 ms 2–3-fold risk; each 10 ms ≈ 5–7% increase; no threshold of certainty; pause-dependent onset); StatPearls NBK459388 (QTc long > 450 ms men, > 460 ms women); StatPearls 2024 (99th percentile ~470 men, 480 women); Mayo Clin Proc 2020 (modifiable risk factors — hypokalaemia < 3.4, hypomagnesaemia, hypocalcaemia, polypharmacy; CredibleMeds); Br J Clin Pharmacol 2015 (drug examples incl. ondansetron, domperidone). Bhutan STG: no section. Marked: magnesium dose 2 g IV, isoprenaline/overdrive pacing, DR-TB monitoring schedule (expert / national TB guideline). */
registerPage({
id: "drug-induced-qt-prolongation",
title: "Drug-Induced QT Prolongation and Torsades de Pointes",
subtitle: "Many everyday drugs — ondansetron, azithromycin, haloperidol, antimalarials and the new drug-resistant TB medicines — lengthen the QT interval. Risk rises with low potassium or magnesium, slow heart rate and drug combinations. Torsades is treated with IV magnesium and stopping the drug.",
age: "Adults and children", specs: ["cardio","medicine","emerg"],
keywords: ["QT prolongation","long QT","drug-induced long QT","torsades de pointes","TdP","QTc 500","magnesium sulfate torsades","bedaquiline QT","ondansetron QT","azithromycin QT","haloperidol QT","CredibleMeds"],
related: ["ecg-interpretation","arrhythmia-adult","inherited-arrhythmia-syndromes","antipsychotic-overdose","drug-interactions","magnesium-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Risk of torsades rises steeply when <b>QTc &gt; 500 ms</b> (about 2–3-fold).${r(1,2)} Most patients have risk factors: female sex, low K/Mg/Ca, bradycardia, heart disease, several QT drugs.${r(3,4)} Torsades: <b>defibrillate if unstable</b>, give <b>IV magnesium sulfate</b>, keep potassium high-normal, stop all QT drugs.${r(3)}</p>
<div class="glance">
<div><h4>Danger</h4><p>QTc &gt; 500 ms or +60 ms.</p></div>
<div><h4>Risk</h4><p>Female, low K/Mg, slow HR.</p></div>
<div><h4>Common drugs</h4><p>Ondansetron, macrolides, haloperidol.</p></div>
<div><h4>TB</h4><p>Bedaquiline, moxifloxacin, clofazimine.</p></div>
<div><h4>TdP</h4><p>Magnesium IV.</p></div>
<div><h4>Unstable</h4><p>Defibrillate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No STG section. Patients on drug-resistant TB regimens with bedaquiline, delamanid, clofazimine or moxifloxacin need ECG monitoring per the national DR-TB guideline ${LB.loc()}. Check potassium and magnesium before adding ondansetron, azithromycin or haloperidol in ward patients ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Common QT-prolonging drugs", html: `
${tbl(["Group", "Examples"], [["Antiemetics", "Ondansetron, domperidone"],["Antibiotics", "Azithromycin, clarithromycin, erythromycin, levofloxacin, moxifloxacin"],["Antifungals", "Fluconazole"],["Antimalarials", "Chloroquine, quinine, hydroxychloroquine"],["TB drugs", "Bedaquiline, delamanid, clofazimine, moxifloxacin"],["Psychiatric", "Haloperidol, chlorpromazine, citalopram, amitriptyline"],["Cardiac", "Amiodarone, sotalol, quinidine"]])}
<p>${r(5)} ${LB.exp()}</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Drugs block cardiac potassium (hERG) channels, delaying repolarisation; after a pause, early after-depolarisations trigger torsades ${LB.exp()}.${r(2)}</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
${tbl(["Topic", "Position", "This guide"], [["Upper normal QTc", "450/460 (StatPearls) vs 470/480 (99th percentile)", "Concern > 470 men / > 480 women; act at > 500"],["Monitoring", "Risk-based (AHA)", "ECG before and after starting high-risk drugs in at-risk patients"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often silent; palpitations, dizziness, syncope, seizure-like episodes, sudden death.${r(1)}</li><li>Torsades: polymorphic VT twisting around the baseline, often self-terminating, may become VF.${r(1)}</li></ul>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [["Congenital long QT", "Family history, young syncope (see inherited-arrhythmia-syndromes)"],["Polymorphic VT with normal QT", "Ischaemia — treat as ACS"],["Electrolyte disorder alone", "Low K, Mg, Ca"],["Hypothermia, raised ICP", "Context"]])}
` },

{ id: "invest", title: "Investigations", html: `
<p>12-lead ECG with QTc (manual measurement, lead II or V5), potassium, magnesium, calcium, drug list.${r(4)}</p>
` },

{ id: "staging", title: "QT risk tool", html: `
<p>Enter QT and heart rate, tick risk factors: the tool gives QTc and advice.</p>
<div class="calc" data-calc="qtrisk"></div>
` },

{ id: "manage", title: "Management", html: `
<ol><li>QTc &gt; 500 ms or rise &gt; 60 ms: stop/avoid QT drugs, cardiac monitor, correct K (aim high-normal) and Mg ${LB.exp()}.${r(3)}</li><li>Torsades: unstable → defibrillate; ${dr("magnesium_sulfate")} 2 g IV over a few minutes even if Mg normal ${LB.exp()}.${r(3)}</li><li>Recurrent: increase heart rate (temporary pacing or isoprenaline) — specialist ${LB.exp()}.</li><li>Replace ${dr("kcl")} to high-normal.${r(3)}</li></ol>
` },

{ id: "drugs", title: "Drugs", html: `
${tbl(["Drug", "Use"], [[dr("magnesium_sulfate"), "Torsades/prevention"],[dr("kcl"), "Potassium replacement"],[dr("ondansetron"), "QT risk — use lowest dose"],[dr("bedaquiline"), "DR-TB — ECG monitoring"]])}
` },

{ id: "populations", title: "Special groups", html: `
<p>Elderly, women, heart failure, kidney/liver failure, and anorexia/vomiting (low K) are at higher risk ${LB.exp()}.${r(4)}</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [["Vomiting patient on azithromycin, K 3.1", "Avoid ondansetron or check ECG; replace K and Mg"],["DR-TB patient, QTc 520 ms", "Stop QT drugs per TB guideline, correct electrolytes, specialist"],["Recurrent self-terminating polymorphic VT", "Magnesium, monitor, stop QT drugs"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Syncope, ventricular fibrillation, sudden death.${r(1)}</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat ECG after dose changes and when adding drugs; document as drug allergy/alert ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Long QTc", [F.s("> 500 ms?"), F.a, F.b([["Yes", F.e("Stop QT drugs, monitor, K/Mg")], ["No", F.e("Review drugs, repeat ECG")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Trusting machine QTc in AF/wide QRS", "Wrong value", "Measure manually"],["Adding a second QT drug", "Additive risk", "Check drug list"],["Ignoring magnesium", "TdP risk", "Check and replace"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "First drug for torsades?", "IV magnesium sulfate.")}
${qa("Intern/MO", "QTc threshold of high risk?", "> 500 ms.")}
${qa("Specialist", "Commonest risk factor?", "Female sex (with low K/Mg and bradycardia).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls: Torsades de pointes (NBK459388) — summary.</li>
<li id="ref-2">Li M, Ramos LG. P&T 2017 (PMC5481298) — summary.</li>
<li id="ref-3">Am Heart J 2007;153:891–9 — abstract.</li>
<li id="ref-4">Drew BJ et al. AHA/ACCF scientific statement 2010; Mayo Clin Proc 2020 risk table — summary.</li>
<li id="ref-5">Br J Clin Pharmacol 2015 (PMC4767204) — summary.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Sources", "<span class='warn'>Search summaries</span>", "AHA, reviews"],["Doses", "<span class='warn'>Expert</span>", "Mg 2 g"],["Bhutan DR-TB", "<span class='warn'>Local</span>", "National guideline"],["Calculator", "<span class='pass'>Tested</span>", "qtrisk"]], "qc")}
` }
]
});
