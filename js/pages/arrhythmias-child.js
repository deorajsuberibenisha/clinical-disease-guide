/* Arrhythmias and palpitations in children (SVT in infants and children) — NEW (batch N-356, 22 Dec 2026). Related: supraventricular-tachycardia, wpw-syndrome, palpitations-approach, inherited-arrhythmia-syndromes, chd-child, syncope-child, chest-pain-child, ecg-interpretation, kawasaki-child, sepsis-child. Sources (search summaries): RCH Melbourne Clinical Practice Guideline Supraventricular tachycardia; NECTAR/Newcastle SVT pathway 2022; Scottish paediatric SVT protocol (SNPRS v2); PMC10949262, PMC6904811 table (vagal → adenosine 0.1 → 0.2 → 0.3 mg/kg every 2 min; cardioversion 1–2 J/kg unstable); neonatal adenosine 0.1–0.3 mg/kg central-ish access; long-term digoxin, propranolol, amiodarone; EMRA paediatric SVT. Rate thresholds, ice in infants, verapamil caution, sinus tachycardia distinction, WPW ECG, ablation, exertional syncope recalled, marked. Calculator: svtchildcalc. */
registerPage({
id: "arrhythmias-child",
title: "Arrhythmias and palpitations in children (SVT in infants and children)",
subtitle: "Supraventricular tachycardia is the commonest significant arrhythmia in children: a narrow-complex, regular tachycardia, usually above 220/min in infants and above 180/min in children (via search summary). Stable child: Vagal manoeuvres first; Then adenosine 0.1 mg/kg rapid IV push with flush, increasing to 0.2–0.3 mg/kg; Unstable child: synchronised cardioversion 1–2 J/kg. Long-term options: propranolol, digoxin, amiodarone (via search summary). Recalled: Infants: ice-water face immersion or bag; Avoid verapamil under 1 year; Sinus tachycardia shows variability with a cause (fever, dehydration); Do an ECG for WPW; Ablation for older children with recurrent SVT; Palpitations with syncope on exertion need cardiology (long QT, HCM, CPVT);",
age: "Neonates to adolescents", specs: ["paeds","cardio","emerg","picu"],
keywords: ["SVT child","supraventricular tachycardia infant","paediatric arrhythmia","palpitations child","adenosine child dose","vagal manoeuvres infant","ice to face","WPW child","synchronised cardioversion child","propranolol SVT","catheter ablation child","exertional syncope"],
related: ["supraventricular-tachycardia","wpw-syndrome","palpitations-approach","inherited-arrhythmia-syndromes","chd-child","syncope-child","chest-pain-child","ecg-interpretation","kawasaki-child","sepsis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or infant with a very fast regular narrow-complex heart rate (usually above 220/min in infants, above 180/min in children, with no beat-to-beat variation) has SVT until proven otherwise: if stable, try vagal manoeuvres (ice-cold water to the face in infants), then rapid IV adenosine 0.1 mg/kg (repeat 0.2 mg/kg); if shocked, synchronised cardioversion 1–2 J/kg — then do a 12-lead ECG in sinus rhythm for WPW and refer to paediatric cardiology; palpitations with exertional fainting need urgent cardiology.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Rate</h4><p>&gt;220 infant.</p></div>
<div><h4>First</h4><p>Vagal/ice.</p></div>
<div><h4>Adenosine</h4><p>0.1→0.2 mg/kg.</p></div>
<div><h4>Unstable</h4><p>DC 1–2 J/kg.</p></div>
<div><h4>After</h4><p>ECG for WPW.</p></div>
<div><h4>Red flag</h4><p>Exertional syncope.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, adenosine is available at referral hospitals; use a large proximal vein and a rapid flush, and discuss infants with the paediatric team at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1 in 250–1000 children (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Re-entry via accessory pathway (AVRT, commonest in infants) or AV node (AVNRT, older children).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of long-term prophylaxis.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Infants: poor feeding, pallor, irritability, heart failure; children: palpitations, chest discomfort.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Sinus tachycardia (fever, dehydration, pain), atrial flutter, VT.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG during and after; electrolytes; echo.</li></ul>
` },

{ id: "staging", title: "SVT tool", html: `
<p>Enter rate and status: the tool suggests treatment.</p>
<div class="calc" data-calc="svtchildcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute termination; prophylaxis/ablation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Adenosine (IV bolus); ${dr("propranolol")} or ${dr("digoxin")} prophylaxis (specialist); ${dr("amiodarone_iv")} for refractory.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: prolonged SVT causes heart failure; avoid verapamil.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Broad complex tachycardia", "Treat as VT"],["Recurs after adenosine", "Cardiology; amiodarone"],["WPW + AF", "Avoid AV nodal blockers; cardioversion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Heart failure, tachycardiomyopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Paediatric cardiology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Fast regular narrow tachycardia", [F.s("Stable?"), F.a, F.d("Shocked?"), F.b([["Yes", F.e("Synchronised DC 1–2 J/kg")], ["No", F.e("Vagal → adenosine")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Slow adenosine push", "Ineffective", "Rapid with flush"],["Verapamil in infant", "Collapse", "Avoid < 1 year"],["No post-conversion ECG", "Missed WPW", "Always ECG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Infant SVT rate?", "> 220/min.")}
${qa("Intern/MO", "Adenosine first dose?", "0.1 mg/kg.")}
${qa("Specialist", "Unstable?", "Synchronised cardioversion.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">RCH SVT guideline (via search summary). <a href="https://www.rch.org.au/clinicalguide/guideline_index/Supraventricular_tachycardia_SVT/" target="_blank" rel="noopener">RCH</a></li>
<li id="ref-2">Scottish paediatric SVT protocol (via search summary). <a href="https://www.snprs.scot.nhs.uk/wp-content/uploads//Paediatric-SVT-v2.pdf" target="_blank" rel="noopener">SNPRS</a></li>
<li id="ref-3">Paediatric SVT review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10949262/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Acute pathway, doses", "<span class='warn'>Search summary</span>", "Guidelines"],["Rates, verapamil, WPW", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "svtchildcalc"]], "qc")}
` }
]
});
