/* Atrial flutter — NEW (batch N-198, 22 Dec 2026). Related: af-adult, arrhythmia-adult, palpitations-approach, ecg-interpretation, hf-adult, copd-adult, thyroid-adult, doac-management, stroke-adult, valvular-heart-disease. Sources (search summaries): Joglar JA, et al. 2023 ACC/AHA/ACCP/HRS Guideline for diagnosis and management of AF (PMC11095842 table T62): atrial flutter anticoagulation per same risk profile as AF; continue ≥ 4 weeks after cardioversion/ablation restoring sinus rhythm; prior AF → ongoing OAC post-ablation as for AF; no prior AF, high risk, not anticoagulated → close follow-up and monitoring for silent AF. ESC Textbook of Cardiovascular Medicine: catheter ablation safe, effective, curative for common flutter and option for atypical; anticoagulate per CHA2DS2-VASc. MSD/Merck Manual: guidelines make no distinction AF vs flutter for anticoagulation; isolated flutter thromboembolic risk lower than AF. ESC 2019 SVT guideline (CTI ablation after first symptomatic episode, cardioversion 50–100 J, IC drugs need AV-nodal blocker, amiodarone/ibutilide), ECG features, vagal/adenosine unmask, rate control harder recalled, marked. Calculator: flutcalc. */
registerPage({
id: "atrial-flutter",
title: "Atrial flutter",
subtitle: "Atrial flutter is a macro-re-entrant atrial tachycardia. In typical (cavotricuspid isthmus-dependent) counter-clockwise flutter, the ECG shows sawtooth flutter waves at about 300/min, negative in II, III and aVF, usually with 2:1 block (ventricular rate about 150). It is associated with AF, heart disease, COPD, thyrotoxicosis and post-cardiac surgery. Guidelines anticoagulate by the same risk profile as AF (CHA2DS2-VASc), including for at least 4 weeks after cardioversion or ablation. Rate control is harder than in AF. Synchronised cardioversion at low energy works well. Catheter ablation of the CTI is safe, effective and curative for typical flutter, and is a preferred long-term option, especially when recurrent or symptomatic. Many patients develop AF later, so continue anticoagulation as for AF where risk indicates, and monitor for silent AF. Avoid class IC drugs without an AV-nodal blocker, because of 1:1 conduction.",
age: "Adults", specs: ["cardio","medicine","emerg"],
keywords: ["atrial flutter","typical flutter","cavotricuspid isthmus ablation","sawtooth flutter waves","2:1 flutter rate 150","flutter anticoagulation CHA2DS2-VASc","cardioversion flutter","atypical flutter","1:1 conduction","narrow complex tachycardia 150","CTI ablation","flutter after cardiac surgery"],
related: ["af-adult","arrhythmia-adult","palpitations-approach","hf-adult","copd-adult","thyroid-adult","doac-management","stroke-adult","valvular-heart-disease"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Anticoagulate by same risk profile as AF, ≥ 4 weeks after cardioversion/ablation;${r(1)} CTI ablation is curative for typical flutter;${r(2)} isolated flutter thromboembolic risk is lower than AF but guidelines treat alike.${r(3)}</p>
<div class="glance">
<div><h4>ECG</h4><p>Sawtooth.</p></div>
<div><h4>Rate</h4><p>~150 (2:1).</p></div>
<div><h4>Stroke</h4><p>CHA₂DS₂-VASc.</p></div>
<div><h4>Acute</h4><p>Cardiovert.</p></div>
<div><h4>Cure</h4><p>CTI ablation.</p></div>
<div><h4>Later</h4><p>Watch for AF.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Ablation is not available in Bhutan and requires referral abroad; synchronised cardioversion, rate control and DOAC/warfarin are the mainstays locally ${LB.loc()}. Consider flutter in any regular narrow tachycardia at ~150/min ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Less common than AF; frequently coexists with it ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Re-entry circuit around tricuspid annulus through the cavotricuspid isthmus (typical); scar-related circuits after surgery/ablation (atypical).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Ablation first-line vs after drugs; anticoagulation in isolated flutter.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Palpitations, breathlessness, fatigue, dizziness, heart failure, tachycardia-induced cardiomyopathy; stroke.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>AF, atrial tachycardia, AVNRT/AVRT, sinus tachycardia.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG (vagal manoeuvre/adenosine to unmask flutter waves).</li><li>Echo, TSH, U&E, Mg; Holter.</li></ul>
` },

{ id: "staging", title: "Flutter tool", html: `
<p>Enter details: the tool gives CHA₂DS₂-VASc and management suggestions.</p>
<div class="calc" data-calc="flutcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Unstable: synchronised DC cardioversion (low energy).</li><li>Stable: rate control (beta-blocker, diltiazem, digoxin) or rhythm control (cardioversion, amiodarone).</li><li>Anticoagulation as for AF; ≥ 3 weeks before or TOE before elective cardioversion when &gt; 48 h; ≥ 4 weeks after.${r(1)}</li><li>CTI ablation for recurrent/symptomatic typical flutter.${r(2)}</li><li>Avoid flecainide alone (1:1 conduction).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("bisoprolol")}; ${dr("metoprolol")}; ${dr("diltiazem")}; ${dr("digoxin")}; ${dr("amiodarone_iv")}; ${dr("apixaban")}; ${dr("dabigatran")}; ${dr("warfarin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-cardiac surgery: often transient; rate/rhythm control.</li><li>Congenital heart disease: atypical flutter; specialist.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HR fixed at 150, regular", "Suspect flutter; adenosine to unmask"],["Flutter with 1:1 at 280 on flecainide", "Emergency cardioversion"],["After ablation, CHA₂DS₂-VASc 3", "Continue anticoagulation/monitor for AF"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, tachycardiomyopathy, heart failure, AF.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor for AF; review anticoagulation yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Regular narrow tachycardia ~150", [F.s("ECG ± adenosine"), F.a, F.d("Flutter?"), F.b([["Unstable", F.e("DC cardioversion")], ["Stable", F.e("Rate/rhythm control, anticoagulate, refer ablation")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing hidden flutter waves", "Wrong diagnosis", "Adenosine/vagal"],["No anticoagulation", "Stroke", "Treat as AF"],["IC drug alone", "1:1 conduction", "Add AV-nodal blocker"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Atrial rate in flutter?", "~300/min.")}
${qa("Intern/MO", "Anticoagulation rule?", "Same as AF (CHA₂DS₂-VASc).")}
${qa("Specialist", "Curative treatment for typical flutter?", "Cavotricuspid isthmus ablation.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">2023 ACC/AHA/ACCP/HRS AF guideline — atrial flutter table (PMC11095842) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11095842/table/T62" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ESC Textbook of Cardiovascular Medicine: atrial flutter (via search summary). <a href="https://academic.oup.com/esc/book/35489/chapter/312426758" target="_blank" rel="noopener">OUP</a></li>
<li id="ref-3">MSD Manual Professional. Atrial flutter (via search summary). <a href="https://www.msdmanuals.com/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/atrial-flutter" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Anticoagulation, post-ablation, ablation curative", "<span class='warn'>Search summary</span>", "ACC/AHA 2023, ESC"],["ESC SVT 2019 specifics, energies", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "flutcalc"]], "qc")}
` }
]
});
