/* Inherited arrhythmia syndromes: congenital long QT syndrome and Brugada syndrome. NEW disease (batch N-88, 9 Dec 2026).
   Sources read: Bhutan STG 2024 (no section). NEML 2025: magnesium sulphate 50% injection, propranolol 40 mg, metoprolol.
   Merck Manual Professional, Long QT syndrome and torsades de pointes VT (read directly 9 Dec 2026: long QT congenital, acquired or
   both; normal QTc 0.44–0.45 s men, 0.46–0.47 s women; TdP risk especially QTc > 0.50 s; TdP — magnesium sulfate 2 g IV over 1–2 min,
   repeat in 5–10 min, infusion if renal function normal; correct hypokalaemia; pacing or isoproterenol; unsynchronised shock for VF;
   genetic testing when no reversible cause and in drug-induced TdP). Merck congenital long QT / Brugada (Aug 2026, read earlier this
   session: LQT1 triggers exertion/swimming, LQT2 sudden loud noise, LQT3 sleep; beta-blockers (nadolol preferred), ICD for high risk;
   Brugada ~5/10,000, 80–90% male, type 1 coved ST elevation V1–V2, fever triggers events — treat fever promptly with antipyretics,
   ICD after arrest or arrhythmic syncope, quinidine). */
registerPage({
id: "inherited-arrhythmia-syndromes",
title: "Inherited Arrhythmia Syndromes (Long QT, Brugada)",
subtitle: "Families of gene conditions in which the heart's structure is normal but its electrical recovery is faulty, so a healthy-looking young person can faint or die suddenly. Long QT syndrome shows a prolonged QT interval and can trigger a twisting tachycardia (torsades) during exercise, swimming, a sudden noise or sleep; Brugada syndrome shows a typical ST elevation in V1–V2 and is worse with fever. Beta-blockers, avoiding trigger drugs, treating fever and, for high-risk people, an implanted defibrillator save lives.",
age: "Children, young adults, families", specs: ["cardio", "emerg", "paeds"],
keywords: ["long QT syndrome", "LQTS", "congenital long QT", "torsades de pointes", "QTc", "Brugada syndrome", "coved ST elevation", "channelopathy", "sudden cardiac death young", "inherited arrhythmia", "ICD", "fever Brugada", "drowning unexplained"],
related: ["syncope-adult", "arrhythmia-adult", "arrest-adult", "wpw-syndrome", "epilepsy-adult"],
updated: "9 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Fainting with exercise, swimming, a loud noise or in sleep — or an unexplained young drowning or sudden death in the family — needs a 12-lead ECG for long QT and Brugada. Torsades: magnesium sulfate 2 g IV over 1–2 minutes (Merck).${r(1)}</p>
<div class="glance">
<div><h4>Long QT risk</h4><p>QTc &gt; 0.50 s — high TdP risk (Merck).</p></div>
<div><h4>Triggers</h4><p>LQT1 exercise/swim; LQT2 noise; LQT3 sleep (Merck).</p></div>
<div><h4>Torsades</h4><p>Mg sulfate 2 g IV (Merck).</p></div>
<div><h4>Brugada</h4><p>Coved ST ↑ V1–V2; mostly men (Merck).</p></div>
<div><h4>Fever</h4><p>Brugada trigger — treat promptly (Merck).</p></div>
<div><h4>ICD</h4><p>After arrest or high risk (Merck).</p></div>
</div>
${box("bt", "Bhutan note", `<p>No Bhutan STG section. NEML has magnesium sulphate 50% injection (2 g = 4 mL of 50%), propranolol and metoprolol; nadolol is not listed. ICD implantation and genetic testing need referral abroad. A young person with exercise-related or sleep-related fainting should not be labelled 'epilepsy' or 'faint' until an ECG has been read carefully.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "The disease", html: `
${tbl(["Syndrome", "ECG", "Triggers / features"], [
["Long QT (congenital)", "Prolonged QTc", "LQT1 exertion/swimming, LQT2 loud noise, LQT3 sleep (Merck)"],
["Brugada", "Type 1: coved ST elevation V1–V2", "~5/10,000; 80–90% male; fever (Merck)"]])}
` },

{ id: "patho", title: "What happens", html: `
${F.chart("Channelopathy", [F.s("Gene defect in ion channel"), F.a, F.e("Abnormal repolarisation"), F.a, F.e("Torsades / VF"), F.a, F.b([["Self-terminates", F.e("Syncope, 'seizure'")], ["Persists", F.e("Sudden death")]])])}
` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Point", "Merck", "This guide"], [
["Genetic testing", "Recommended when no reversible cause, and in drug-induced TdP", "Refer where available"]])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Note"], [
["Syncope with exertion, swimming, noise, sleep", "Long QT subtypes (Merck)"],
["Events during sleep or with fever", "Brugada (Merck)"],
["Family history of sudden young death", "Both"],
["Seizure-like episodes", "Arrhythmic syncope mimics epilepsy"]])}
` },

{ id: "ddx", title: "What else it could be", html: `
${tbl(["Condition", "Clue"], [
["Acquired long QT", "Drugs, low potassium/magnesium (Merck)"],
["Epilepsy", "Aura, post-ictal state; ECG normal"],
["Vasovagal syncope", "Prodrome, standing"]])}
` },

{ id: "invest", title: "Investigations", html: `
${tbl(["Test", "Note"], [
["12-lead ECG, QTc", "Normal 0.44–0.45 s men, 0.46–0.47 s women (Merck)"],
["Potassium, magnesium, calcium", "Acquired causes (Merck)"],
["Drug review", "QT-prolonging drugs"],
["Family ECG screening, genetics", "Merck"]])}
` },

{ id: "staging", title: "QTc and risk helper", html: `
<p>Enter QT and heart rate (Bazett) and tick features; the tool calculates QTc and flags risk (Merck).</p>
<div class="calc" data-calc="iasrisk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul>
<li><b>Torsades</b>: Magnesium sulfate 2 g IV over 1–2 min; repeat in 5–10 min if needed; correct potassium; pacing/isoproterenol; unsynchronised shock for VF (Merck).${r(1)}</li>
<li><b>Long QT</b>: beta-blocker (nadolol preferred — Merck; choice of alternative by cardiologist), avoid QT-prolonging drugs, ICD for high risk (Merck).${r(2)}</li>
<li><b>Brugada</b>: treat fever promptly with antipyretics; ICD after arrest or arrhythmic syncope; quinidine (Merck).</li>
</ul>
` },

{ id: "drugs", title: "Medicines", html: `${tbl(["Medicine", "Use (Merck)", "Notes"], [
["Magnesium sulfate", "Torsades: 2 g IV over 1–2 min", "NEML 50% (4 mL = 2 g)"],
["Nadolol", "Congenital long QT (Merck)", "Not on NEML; alternative by cardiologist"],
[dr("paracetamol"), "Fever in Brugada", "Prompt antipyretic"],
["Quinidine", "Brugada", "Specialist; not on NEML"]])}` },

{ id: "populations", title: "Special groups", html: `
${tbl(["Group", "Point"], [
["Children with exercise/swim syncope", "Long QT (LQT1)"],
["Young men, events in sleep or fever", "Brugada"],
["Relatives of sudden death victims", "ECG screening"]])}
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [
["Teenager faints while swimming; QTc 0.52 s", "Long QT — beta-blocker, refer, avoid QT drugs"],
["Torsades on monitor, pulse present", "Magnesium sulfate 2 g IV (Merck)"],
["Febrile man, coved ST V1–V2", "Brugada — antipyretic, monitor, cardiology"]])}
` },

{ id: "complications", title: "Complications", html: `${tbl(["Complication", "Note"], [
["Torsades → VF, sudden death", "Merck"],
["ICD shocks, lead problems", "Specialist follow-up"]])}` },

{ id: "followup", title: "Follow-up", html: `<p>Cardiology follow-up; carry a list of drugs to avoid; screen first-degree relatives (Merck).</p>` },

{ id: "images", title: "Images", html: `
${fig({ title: "Brugada type 1 ECG", src: "images/brugada-type1-ecg.png", mod: "12-lead ECG", ctx: "Brugada syndrome", loc: "V1–V2", find: "Coved ST elevation in V1 and V2 (type 1 pattern), with first-degree AV block and wide S waves laterally", interp: "Type 1 coved ST elevation in V1–V2 is the diagnostic Brugada pattern (Merck)", by: "CardioNetworks ECGpedia", page: "https://commons.wikimedia.org/wiki/File:Brugada_syndrome_type1_example3_(CardioNetworks_ECGpedia).png", lic: "CC BY-SA 3.0" })}
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained syncope in a young person", [F.e("12-lead ECG"), F.a, F.d("Long QTc or coved ST V1–V2?"), F.a, F.b([["Yes", F.e("Cardiology; avoid triggers; consider ICD")], ["No", F.ok("Usual syncope work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling exercise syncope 'epilepsy'", "Missed lethal arrhythmia", "ECG every time"],
["Giving QT-prolonging drugs", "Torsades", "Check QTc"],
["Ignoring fever in Brugada", "VF trigger (Merck)", "Antipyretic early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which long QT type is triggered by swimming?", "LQT1 (Merck).")}
${qa("Intern/MO", "Torsades first drug and dose?", "Magnesium sulfate 2 g IV over 1–2 min (Merck).")}
${qa("Specialist", "Brugada trigger to treat promptly?", "Fever (Merck).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Long QT syndrome and torsades de pointes ventricular tachycardia. 2026. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/long-qt-syndrome-and-torsades-de-pointes-ventricular-tachycardia" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Congenital long QT syndrome; Brugada syndrome. Aug 2026. <a href="https://www.merckmanuals.com/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders" target="_blank" rel="noopener">merckmanuals.com</a></li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [
["Bhutan STG / NEML", "<span class='pass'>Checked</span>", "No section; Mg, propranolol on NEML"],
["Merck (3 pages)", "<span class='pass'>Read directly</span>", "2026"],
["Second independent source", "<span class='unv'>1 source</span>", "Merck only"],
["Calculator", "<span class='pass'>Tested</span>", "iasrisk"]], "qc")}` }
]
});
