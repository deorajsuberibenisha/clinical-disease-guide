/* Sick sinus syndrome (sinus node dysfunction) — NEW (batch N-251, 22 Dec 2026). Related: bradycardia-heart-block, pacemaker-devices, ambulatory-ecg-monitoring, syncope-adult, af-adult, arrhythmia-adult, ecg-interpretation, thyroid-adult, osa-adult, falls-older-adults. Sources: no search run for this topic this batch — content recalled from ESC 2021 cardiac pacing and CRT guideline (SND pacing indications, DDD with minimal ventricular pacing), ACC/AHA/HRS 2018 bradycardia guideline (reversible causes, asymptomatic bradycardia), Resuscitation Council UK 2021 bradycardia algorithm, marked. Calculator: sscalc. */
registerPage({
id: "sick-sinus-syndrome",
title: "Sick sinus syndrome (sinus node dysfunction)",
subtitle: "Sick sinus syndrome is degenerative dysfunction of the sinus node, mostly in older adults. Manifestations: Sinus bradycardia; Sinus pauses or arrest; Sinoatrial exit block; Chronotropic incompetence (failure to raise heart rate with exercise); Tachy-brady syndrome: paroxysmal AF or flutter with pauses on termination; Symptoms (dizziness, presyncope, syncope, fatigue, exercise intolerance) must be correlated with the rhythm. Exclude reversible causes: Drugs: beta-blockers, verapamil or diltiazem, digoxin, amiodarone, ivabradine, donepezil, lithium; Hypothyroidism, hyperkalaemia, hypothermia; Raised intracranial pressure; Sleep apnoea (nocturnal pauses); Inferior MI, Lyme disease; Asymptomatic bradycardia, especially in athletes or during sleep, needs no treatment. Diagnosis: ECG, ambulatory monitoring (Holter, event recorder, ILR), exercise test (chronotropic incompetence). Pacing (ESC 2021): Indicated for symptomatic SND with documented symptom–rhythm correlation, tachy-brady syndrome needing rate-control drugs, or syncope with pauses (over 3 seconds, or over 6 seconds asymptomatic); Dual-chamber pacing (DDD with minimal ventricular pacing) is preferred; rate-responsive for chronotropic incompetence; Tachy-brady with AF: anticoagulate per CHA₂DS₂-VA (stroke risk is high). Ablation may avoid pacing in selected patients with long post-conversion pauses. Acute symptomatic bradycardia: atropine 500 µg IV (repeat to 3 mg), isoprenaline or adrenaline infusion, transcutaneous pacing.",
age: "Older adults", specs: ["cardio","medicine"],
keywords: ["sick sinus syndrome","sinus node dysfunction","tachy-brady syndrome","sinus pauses","sinus arrest","chronotropic incompetence","symptom rhythm correlation pacemaker","dual chamber pacing DDD","drug induced bradycardia","ESC 2021 pacing","atropine bradycardia","AF with pauses anticoagulation"],
related: ["bradycardia-heart-block","ambulatory-ecg-monitoring","syncope-adult","af-adult","arrhythmia-adult","thyroid-adult","osa-adult","falls-older-adults"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Older patient with dizziness/syncope and bradycardia, pauses or tachy-brady: correlate symptoms with rhythm (Holter/ILR), stop culprit drugs, check TFT and potassium; pace (dual-chamber) for symptomatic SND or tachy-brady needing rate control; anticoagulate AF; asymptomatic sleep or athletic bradycardia needs nothing.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Correlate</h4><p>Symptoms ↔ rhythm.</p></div>
<div><h4>Drugs</h4><p>Stop culprits.</p></div>
<div><h4>Check</h4><p>TFT, K.</p></div>
<div><h4>Pace</h4><p>DDD.</p></div>
<div><h4>Tachy-brady</h4><p>Anticoagulate.</p></div>
<div><h4>Asleep/athlete</h4><p>Benign.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Permanent pacing is done at JDWNRH (or abroad) — while waiting, review beta-blockers and other rate-slowing drugs; atropine and transcutaneous pacing should be available in emergency departments ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common cause of pacemaker implantation ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Fibrosis of the sinus node and atrial tissue.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pause thresholds for pacing.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Syncope, dizziness, fatigue, palpitations (tachy phase).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>AV block, drug effect, vasovagal, carotid sinus hypersensitivity.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, Holter/ILR, exercise test.</li><li>TFT, U&amp;E, drug review.</li></ul>
` },

{ id: "staging", title: "SND tool", html: `
<p>Tick findings: the tool suggests whether pacing is indicated.</p>
<div class="calc" data-calc="sscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pacing per ESC 2021.${r(1)}</li><li>Acute bradycardia algorithm.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("atropine")}; ${dr("adrenaline_inf")}; ${dr("apixaban")} (AF).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Athletes: physiological bradycardia.</li><li>Elderly on donepezil: drug-induced.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["AF, rapid then 5 s pause, syncope", "Tachy-brady — pacemaker, anticoagulation"],["HR 42 asleep, asymptomatic", "No treatment"],["Bradycardia on bisoprolol + diltiazem", "Stop/reduce drugs first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Syncope injuries, stroke (AF), HF.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pacemaker clinic.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bradycardia/pauses", [F.s("Reversible cause?"), F.a, F.d("Symptoms correlate?"), F.b([["Yes", F.e("Pacemaker (DDD)")], ["No", F.e("Observe; monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Pacing asymptomatic sleep bradycardia", "Unneeded device", "Correlation"],["Rate-control drugs in tachy-brady without pacing", "Pauses", "Pace first"],["Forgetting anticoagulation", "Stroke", "CHA₂DS₂-VA"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Tachy-brady?", "AF with pauses on termination.")}
${qa("Intern/MO", "First check?", "Drugs, TFT, potassium.")}
${qa("Specialist", "Preferred mode?", "DDD with minimal ventricular pacing.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC 2021 guidelines on cardiac pacing and CRT (recalled, not searched). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Cardiac-Pacing-and-Cardiac-Resynchronization-Therapy" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">Kusumoto FM, et al. ACC/AHA/HRS bradycardia guideline (2018) (recalled). <a href="https://www.ahajournals.org/doi/10.1161/CIR.0000000000000628" target="_blank" rel="noopener">AHA</a></li>
<li id="ref-3">Resuscitation Council UK. Adult bradycardia algorithm (recalled). <a href="https://www.resus.org.uk/library/2021-resuscitation-guidelines/adult-advanced-life-support-guidelines" target="_blank" rel="noopener">RCUK</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Indications, causes, acute care", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "sscalc"]], "qc")}
` }
]
});
