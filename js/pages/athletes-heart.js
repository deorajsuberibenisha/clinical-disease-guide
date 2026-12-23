/* Athlete's heart (physiological cardiac remodelling) — NEW (batch N-276, 22 Dec 2026). Related: athlete-cardiac-screening, hypertrophic-cardiomyopathy, arrhythmogenic-cardiomyopathy, left-ventricular-hypertrophy, bradycardia-heart-block, sudden-cardiac-death-young, coronary-artery-anomalies, ecg-interpretation, af-adult, echocardiogram-interpretation. Sources: no search run for this topic this batch — content recalled from Drezner JA, Sharma S, et al. International criteria for ECG interpretation in athletes (Br J Sports Med 2017), Pelliccia A, et al. 2020 ESC guidelines on sports cardiology and exercise, Maron BJ, Pelliccia A. athlete's heart vs HCM (Circulation 2006), marked. Calculator: athletecalc. */
registerPage({
id: "athletes-heart",
title: "Athlete's heart (physiological cardiac remodelling)",
subtitle: "Normal structural, functional and electrical adaptations to regular intense exercise (typically over 4 hours a week of vigorous training). Must be distinguished from cardiomyopathies that cause sudden death. Typical features: ECG (\"normal\" training-related findings, international criteria 2017): sinus bradycardia (30 beats/min or more), sinus arrhythmia, first-degree AV block, Mobitz I (Wenckebach), ectopic atrial or junctional rhythm, isolated voltage criteria for LVH, incomplete RBBB, early repolarisation, and anterior T-wave inversion (V1–V4) with J-point elevation in Black athletes; Structure: mild symmetrical LV wall thickening (rarely over 12–13 mm; up to 15–16 mm in some large Black athletes), enlarged LV cavity, right ventricle and atria, with normal or supranormal diastolic function; Abnormal findings needing investigation (suggest disease): T-wave inversion in lateral or inferolateral leads (HCM, ARVC), ST depression, pathological Q waves, complete LBBB, QRS 140 ms or more, epsilon wave, ventricular pre-excitation, long QT (QTc 470 ms or more in men, 480 ms or more in women), Brugada type 1, profound bradycardia under 30/min, Mobitz II or complete heart block, two or more PVCs on a 10-second ECG. Grey zone (LV wall 13–16 mm): features favouring athlete's heart over HCM include an enlarged LV cavity (over 55 mm), normal diastolic function (e' velocity), symmetrical hypertrophy, VO2 max over 50 mL/kg/min, no family history, no late gadolinium enhancement on MRI, and regression of hypertrophy after 2–3 months of detraining. Genetic testing helps in some. Other overlaps: dilated LV vs dilated cardiomyopathy (normal EF at peak exercise favours physiology); RV enlargement vs ARVC; also coronary artery anomalies and myocarditis. Extreme endurance exercise over decades is associated with higher rates of atrial fibrillation and coronary calcification (usually stable plaque).",
age: "Adolescents and adults engaged in intense training", specs: ["cardio"],
keywords: ["athlete's heart","physiological cardiac remodelling","athlete ECG interpretation international criteria","sinus bradycardia athlete","grey zone LVH athlete HCM","detraining regression hypertrophy","T wave inversion athletes","Black athlete ECG repolarisation","athlete dilated LV versus DCM","ARVC athlete RV enlargement","endurance athletes atrial fibrillation","cardiac MRI athlete late gadolinium"],
related: ["athlete-cardiac-screening","hypertrophic-cardiomyopathy","arrhythmogenic-cardiomyopathy","left-ventricular-hypertrophy","bradycardia-heart-block","sudden-cardiac-death-young","coronary-artery-anomalies","af-adult","echocardiogram-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Trained athletes normally show sinus bradycardia, first-degree/Wenckebach AV block, isolated LVH voltage, incomplete RBBB and early repolarisation, with mildly enlarged, mildly thickened hearts; lateral T-wave inversion, ST depression, Q waves, LBBB, pre-excitation, long QT or Brugada pattern are abnormal — investigate for HCM, ARVC and channelopathies; in the 13–16 mm grey zone use LV cavity size, diastolic function, MRI, VO₂max and detraining.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Normal</h4><p>Bradycardia, LVH voltage.</p></div>
<div><h4>Abnormal</h4><p>Lateral TWI.</p></div>
<div><h4>Grey zone</h4><p>13–16 mm.</p></div>
<div><h4>Favours athlete</h4><p>Big cavity.</p></div>
<div><h4>Tool</h4><p>Detraining.</p></div>
<div><h4>Guide</h4><p>Intl criteria 2017.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutanese national athletes and military recruits may show training-related ECG changes; use the international athlete ECG criteria before labelling disease, and refer abnormal findings for echo (and MRI at JDWNRH or abroad) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Normal adaptation vs disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Volume/pressure load → eccentric/concentric remodelling; increased vagal tone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Grey zone thresholds; ethnic differences.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymptomatic; symptoms (syncope, chest pain) suggest disease.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>HCM, DCM, ARVC, LV non-compaction, channelopathies.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG (international criteria), echo, CPET, MRI, Holter, genetics.</li></ul>
` },

{ id: "staging", title: "Athlete ECG helper", html: `
<p>Tick findings: the tool classifies normal vs abnormal.</p>
<div class="calc" data-calc="athletecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Reassure normal findings; investigate abnormal.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None for physiological changes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Black athletes: anterior TWI with J-point elevation can be normal.</li><li>Adolescents: anterior TWI up to V3 under 16 years can be normal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HR 38, footballer, asymptomatic", "Normal — reassure"],["Lateral TWI in swimmer", "Echo + MRI for HCM"],["LV wall 14 mm, cavity 58 mm, good e'", "Favours athlete; consider detraining"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed cardiomyopathy; unnecessary disqualification.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Grey-zone: repeat imaging after detraining.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Athlete ECG", [F.s("Apply international criteria"), F.a, F.d("Abnormal findings?"), F.b([["Yes", F.e("Echo, MRI, Holter, specialist")], ["No", F.e("Normal athlete's heart")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling bradycardia as disease", "Unneeded tests", "Know normal findings"],["Dismissing lateral TWI", "Missed HCM", "Investigate"],["Ignoring symptoms", "Sudden death", "Symptoms always need work-up"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal athlete ECG feature?", "Sinus bradycardia.")}
${qa("Intern/MO", "Abnormal T-wave finding?", "Lateral/inferolateral TWI.")}
${qa("Specialist", "Test to separate grey zone?", "Detraining with repeat imaging.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Drezner JA, Sharma S, et al. International criteria for ECG interpretation in athletes (2017) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/28069601/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Pelliccia A, et al. 2020 ESC guidelines on sports cardiology (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/32860412/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Maron BJ, Pelliccia A. The heart of trained athletes (Circulation 2006) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/17030696/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ECG criteria, grey zone", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "athletecalc"]], "qc")}
` }
]
});
