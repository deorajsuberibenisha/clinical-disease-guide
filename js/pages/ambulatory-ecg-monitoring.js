/* Ambulatory ECG monitoring (Holter, event recorders, loop recorders) — NEW (batch N-247, 22 Dec 2026). Related: palpitations-approach, syncope-adult, af-adult, arrhythmia-adult, premature-ventricular-complexes, bradycardia-heart-block, inherited-arrhythmia-syndromes, stroke-adult, ecg-interpretation, bundle-branch-block. Sources: no search run for this topic this batch — content recalled from ESC 2024 AF guideline (single-lead/wearable ECG diagnosis, CHA₂DS₂-VA), ESC 2018 syncope guideline (ILR indications, significant pauses), ISHNE-HRS 2017 expert consensus on ambulatory ECG and external cardiac monitoring, ESC 2022 ventricular arrhythmia guideline (PVC burden), marked. Calculator: holtercalc. */
registerPage({
id: "ambulatory-ecg-monitoring",
title: "Ambulatory ECG monitoring (Holter, event recorders, loop recorders)",
subtitle: "Choose the device by symptom frequency: Daily symptoms: 24–48 hour Holter; Weekly: 7–14 day patch monitor or external event or loop recorder; Monthly or rarer, or unexplained syncope: implantable loop recorder (ILR, up to 3 years); Smartwatch or handheld single-lead ECG: a 30-second strip showing AF is diagnostic if confirmed by a physician (ESC 2024 AF guideline); Indications: Palpitations; Syncope of suspected arrhythmic cause; AF detection after cryptogenic stroke (prolonged monitoring, ILR); PVC burden (over 10–20% risks cardiomyopathy); Rate control assessment in AF; Pause or bradycardia evaluation; Inherited arrhythmia surveillance; Interpretation: correlate symptoms with rhythm (a diary is essential). Sinus rhythm during typical symptoms excludes arrhythmia as the cause; Clinically significant findings: AF or flutter, sustained VT (30 seconds or more) or non-sustained VT (3 or more beats at over 100/min), Mobitz II or complete heart block, pauses over 3 seconds awake (or over 6 seconds), symptomatic bradycardia, SVT, PVC burden over 10%; Often benign: sinus pauses under 3 seconds or Mobitz I during sleep (especially young, athletic), isolated ectopics, sinus arrhythmia; Act: anticoagulation assessment for AF (CHA₂DS₂-VA), pacing for symptomatic bradycardia or high-grade block, EP or ablation for SVT, VT or high PVC burden, echo for structural heart disease.",
age: "Adults", specs: ["cardio","medicine"],
keywords: ["Holter monitor","ambulatory ECG","24 hour ECG","event recorder","implantable loop recorder","patch ECG monitor","smartwatch AF detection","symptom rhythm correlation","PVC burden 10%","pause over 3 seconds","non-sustained VT","cryptogenic stroke AF monitoring"],
related: ["palpitations-approach","syncope-adult","af-adult","arrhythmia-adult","premature-ventricular-complexes","bradycardia-heart-block","inherited-arrhythmia-syndromes","stroke-adult","bundle-branch-block"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Match the device to symptom frequency (daily — Holter; weekly — patch/event; rare or syncope — implantable loop recorder); the key is symptom–rhythm correlation; act on AF, VT, high-grade block, long awake pauses, symptomatic bradycardia and PVC burden &gt; 10%; nocturnal Mobitz I and short pauses in the young are usually benign.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Daily</h4><p>Holter.</p></div>
<div><h4>Weekly</h4><p>Patch/event.</p></div>
<div><h4>Rare/syncope</h4><p>ILR.</p></div>
<div><h4>Key</h4><p>Diary.</p></div>
<div><h4>PVC &gt; 10%</h4><p>Echo.</p></div>
<div><h4>Pause &gt; 3 s awake</h4><p>Pace?</p></div>
</div>
${box("bt", "Bhutan note", `<p>Holter monitoring is available at JDWNRH; implantable loop recorders need referral abroad — patient-owned smartphone ECG devices can capture rare events ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Right device, right duration ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Intermittent arrhythmias need prolonged recording to capture.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pause thresholds for pacing.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Palpitations, syncope, presyncope.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Anxiety, sinus tachycardia, ectopics, SVT, AF, VT, bradyarrhythmia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG, echo, TFT, electrolytes.</li><li>Ambulatory monitoring.</li></ul>
` },

{ id: "staging", title: "Monitoring tool", html: `
<p>Enter symptom frequency and findings: the tool suggests a device and interprets results.</p>
<div class="calc" data-calc="holtercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Per rhythm found.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bisoprolol")}; ${dr("apixaban")} (AF per risk); ${dr("diltiazem")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: benign bradycardia.</li><li>Post-stroke: prolonged monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Syncope monthly, Holter normal", "ILR"],["Holter: PVC burden 18%", "Echo; beta-blocker/ablation"],["Nocturnal 2.5 s pause, age 25, asymptomatic", "Benign"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Missed arrhythmia with short monitoring.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Per finding.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Intermittent symptoms", [F.s("Frequency?"), F.a, F.d("Daily?"), F.b([["Yes", F.e("24–48 h Holter")], ["No", F.e("Patch/event; ILR if rare or syncope")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["24 h Holter for monthly symptoms", "Low yield", "Event/ILR"],["No symptom diary", "No correlation", "Diary"],["Over-treating sleep bradycardia", "Unneeded pacing", "Context"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Daily palpitations — test?", "24 h Holter.")}
${qa("Intern/MO", "High PVC burden?", "&gt; 10%.")}
${qa("Specialist", "Rare unexplained syncope?", "Implantable loop recorder.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC 2024 AF guidelines (recalled, not searched). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Atrial-Fibrillation" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">ESC 2018 syncope guidelines (recalled). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Syncope-Guidelines-on-Diagnosis-and-Management-of" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-3">ISHNE-HRS 2017 expert consensus on ambulatory ECG (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/28495301/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Device choice, thresholds", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "holtercalc"]], "qc")}
` }
]
});
