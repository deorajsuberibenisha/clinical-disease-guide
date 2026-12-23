/* The athlete's ECG and cardiac screening — NEW (batch N-250, 22 Dec 2026). Related: hypertrophic-cardiomyopathy, arrhythmogenic-cardiomyopathy, inherited-arrhythmia-syndromes, ecg-interpretation, syncope-adult, myocarditis, marfan-ehlers-danlos, sports-concussion, bundle-branch-block, echocardiogram-interpretation. Sources (search summaries): Drezner JA, et al. International criteria for electrocardiographic interpretation in athletes: consensus statement (2017; PubMed 28258178): expert recommendations linking ECG abnormalities to secondary evaluation; T-wave inversion abnormal (≥ 1 mm in ≥ 2 contiguous leads excluding aVR, III, V1); normal findings include TWI V1–V3 under 16 and Black athlete repolarisation (ST elevation with TWI V1–V4); MSD table of international standards; ACC 2026 article on IC25 summit update (Sept 2025) focusing on borderline category. SCD incidence, causes, other abnormal/normal items, ESC 2020 participation recalled, marked. Calculator: athecgcalc. */
registerPage({
id: "athlete-cardiac-screening",
title: "The athlete's ECG and cardiac screening",
subtitle: "Sudden cardiac death in young athletes is rare (about 1 in 50,000–80,000 per year) but devastating. Causes: hypertrophic cardiomyopathy, arrhythmogenic cardiomyopathy, coronary anomalies, myocarditis, channelopathies (long QT, Brugada, WPW), aortic dissection (Marfan), and commotio cordis. In older athletes, coronary disease predominates. Screening: History (exertional chest pain, syncope, palpitations, family history of sudden death under 50 or cardiomyopathy) and examination (murmur, Marfan features, BP); A 12-lead ECG is added in Europe (ESC) and many elite programmes. US AHA: ECG is not mandated; Interpreting the athlete's ECG uses the International Criteria (2017; updated by the 2025 summit, IC25). Normal training-related findings: Sinus bradycardia 30 bpm or more, sinus arrhythmia, first-degree AV block, Mobitz I; Isolated QRS voltage for LVH or RVH; Incomplete RBBB; Early repolarisation; In Black athletes: ST elevation with T-wave inversion in V1–V4 (preceded by J-point elevation); Juvenile T-wave inversion V1–V3 under age 16; Abnormal findings needing investigation: T-wave inversion of 1 mm or more in 2 or more contiguous leads (excluding aVR, III, V1), especially lateral leads: HCM until proven otherwise; ST depression; Pathological Q waves; Complete LBBB, QRS 140 ms or more; Epsilon wave; Ventricular pre-excitation (WPW); Long QT (QTc 470 ms or more in men, 480 or more in women) or short QT; Brugada type 1; Profound bradycardia under 30, Mobitz II or complete heart block; 2 or more PVCs per tracing, ventricular arrhythmias, atrial tachyarrhythmias; Borderline findings (left or right axis deviation, atrial enlargement, complete RBBB): investigate only if 2 or more are present. Work-up: echo, then CMR, Holter, exercise test, genetic testing as indicated. Sports cardiology referral. Symptoms during exercise (syncope, chest pain): stop sport until evaluated. Sports participation (ESC 2020): shared decision-making; many conditions now allow participation after evaluation.",
age: "Adolescents and adults", specs: ["cardio","emerg"],
keywords: ["athlete ECG","international criteria athlete ECG","pre-participation cardiac screening","sudden cardiac death athletes","training related ECG changes","T wave inversion athlete HCM","early repolarisation athlete","Black athlete repolarisation","athlete heart vs HCM","exertional syncope athlete","ESC 2020 sports cardiology","IC25 update"],
related: ["hypertrophic-cardiomyopathy","arrhythmogenic-cardiomyopathy","inherited-arrhythmia-syndromes","syncope-adult","myocarditis","marfan-ehlers-danlos","sports-concussion","bundle-branch-block","echocardiogram-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Athletes' ECGs often show bradycardia, LVH voltage, early repolarisation and incomplete RBBB (normal); investigate T-wave inversion (lateral = HCM until proven otherwise), ST depression, Q waves, LBBB, WPW, long QT, Brugada, epsilon waves and arrhythmias; exertional syncope or chest pain stops sport until assessed.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Bradycardia</h4><p>Normal ≥ 30.</p></div>
<div><h4>LVH voltage</h4><p>Normal alone.</p></div>
<div><h4>Lateral TWI</h4><p>HCM?</p></div>
<div><h4>WPW</h4><p>Investigate.</p></div>
<div><h4>Exertional syncope</h4><p>Stop sport.</p></div>
<div><h4>Update</h4><p>IC25.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Archery, football and running are popular in Bhutan; screen national-team athletes with history, examination and ECG — echocardiography at JDWNRH for abnormal findings ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Separate physiological adaptation from disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Training increases vagal tone and chamber size; cardiomyopathies cause pathological changes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Universal ECG screening (ESC) vs history/exam only (AHA).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Exertional syncope, chest pain, palpitations, family history.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Athlete's heart vs HCM, DCM, ARVC, LVNC.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, echo, CMR, Holter, exercise test.</li></ul>
` },

{ id: "staging", title: "Athlete ECG tool", html: `
<p>Tick findings: the tool classifies them per international criteria.</p>
<div class="calc" data-calc="athecgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Investigate abnormal findings; shared participation decisions.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Per diagnosis — ${dr("bisoprolol")} (long QT, HCM symptoms).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: juvenile T-wave pattern.</li><li>Masters athletes: coronary disease.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Footballer, TWI V4–V6", "Echo + CMR — HCM?"],["HR 38, LVH voltage, no symptoms", "Normal adaptation"],["Syncope mid-race", "Stop sport, full evaluation"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden death; unnecessary disqualification.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial imaging for grey-zone cases.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Athlete ECG", [F.s("Classify findings"), F.a, F.d("Any abnormal (or ≥ 2 borderline)?"), F.b([["Yes", F.e("Echo, CMR, Holter, cardiology")], ["No", F.e("Normal — participate")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling lateral TWI 'athletic'", "Missed HCM", "Investigate"],["Disqualifying for bradycardia", "Harm", "Know normal"],["Ignoring exertional syncope", "Death", "Stop and assess"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Normal athlete finding?", "Sinus bradycardia, LVH voltage.")}
${qa("Intern/MO", "Abnormal TWI?", "≥ 1 mm, ≥ 2 contiguous leads (not aVR, III, V1).")}
${qa("Specialist", "Black athlete repolarisation?", "STE with TWI V1–V4 — normal variant.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Drezner JA, et al. International criteria for ECG interpretation in athletes (2017) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28258178/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">ACC. 2026 international criteria for ECG interpretation in athletes (IC25) (via search summary). <a href="https://www.acc.org/Latest-in-Cardiology/Articles/2026/10/29/11/45/2026-International-Criteria-For-ECG-Interpretation-in-Athletes" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">ESC 2020 guidelines on sports cardiology (recalled). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Sports-Cardiology-and-Exercise-in-Patients-with-Cardiovascular-Disease" target="_blank" rel="noopener">ESC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["TWI definition, normal variants, IC25", "<span class='warn'>Search summary</span>", "2017 criteria/ACC"],["SCD causes, other criteria, ESC 2020", "<span class='warn'>Recalled</span>", "Check IC25 document"],["Calculator", "<span class='pass'>Tested</span>", "athecgcalc"]], "qc")}
` }
]
});
