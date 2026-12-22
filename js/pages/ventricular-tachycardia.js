/* Broad complex tachycardia and ventricular tachycardia — NEW (batch N-160, 22 Dec 2026). Related: arrhythmia-adult, palpitations-approach, arrest-adult, ecg-interpretation, drug-induced-qt-prolongation, inherited-arrhythmia-syndromes, acs-adult, cardiomyopathy-adult, pacemaker-devices, takotsubo-cardiomyopathy. Sources (search summaries): Resuscitation Council UK adult tachyarrhythmia algorithm (2025; V3 March 2026): unstable (shock, syncope, ischaemia, heart failure) — synchronised shock up to 3 attempts, then amiodarone 300 mg IV over 10–20 min (or procainamide) and repeat shock; regular broad complex stable — treat as VT (amiodarone 300 mg over 20–60 min then 900 mg/24 h); suspected SVT with aberrancy — adenosine, if ineffective treat as VT; polymorphic VT/torsades — magnesium 8 mmol (2 g) IV over 10 min, avoid amiodarone; AF with BBB — rate control. UK military CGO: commonest cause of regular BCT is VT. QLD ambulance CPG. Brugada/morphology criteria and long-term (ICD) recalled, marked. Calculator: bctplan. */
registerPage({
id: "ventricular-tachycardia",
title: "Broad complex tachycardia and ventricular tachycardia",
subtitle: "A regular broad complex tachycardia (QRS 120 ms or more) is ventricular tachycardia until proven otherwise, especially with known heart disease. If the patient is unstable, give synchronised DC cardioversion. If stable, give IV amiodarone and get expert help. Polymorphic VT with long QT (torsades) needs magnesium, not amiodarone.",
age: "Adults", specs: ["cardio","emerg","medicine"],
keywords: ["ventricular tachycardia","VT","broad complex tachycardia","wide complex tachycardia","torsades de pointes","polymorphic VT","synchronised cardioversion","SVT with aberrancy","ICD"],
related: ["arrhythmia-adult","palpitations-approach","arrest-adult","inherited-arrhythmia-syndromes","acs-adult","cardiomyopathy-adult","takotsubo-cardiomyopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Regular BCT = VT until proven otherwise.${r(2)} Unstable → synchronised shock ×3, then amiodarone 300 mg IV.${r(1)} Torsades → magnesium 2 g, avoid amiodarone.${r(1)}</p>
<div class="glance">
<div><h4>Pulse?</h4><p>No → arrest algorithm.</p></div>
<div><h4>Adverse?</h4><p>Shock, syncope, ischaemia, HF.</p></div>
<div><h4>Unstable</h4><p>Sync DC shock.</p></div>
<div><h4>Stable VT</h4><p>Amiodarone.</p></div>
<div><h4>Torsades</h4><p>Magnesium.</p></div>
<div><h4>After</h4><p>Echo, K/Mg, ICD?</p></div>
</div>
${box("bt", "Bhutan note", `<p>Defibrillators with synchronised mode are in emergency departments of district and referral hospitals; IV amiodarone is on the essential list ${LB.loc()}. ICD implantation is not available in Bhutan — referral abroad is arranged for selected patients ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most regular BCT in adults with structural heart disease (prior MI, cardiomyopathy) is VT.${r(2)} Other causes: SVT with bundle branch block or aberrancy, pre-excited AF, hyperkalaemia, sodium-channel blocker poisoning, paced rhythm.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Re-entry around scar (monomorphic VT), triggered activity with long QT (torsades), idiopathic outflow tract VT in structurally normal hearts.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Stable VT: amiodarone (UK) vs procainamide (some guidelines) ${LB.exp()}; cardioversion energies vary by device.</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Palpitations, chest pain, breathlessness, syncope, shock, or found in arrest.</li><li>Haemodynamic stability does not exclude VT.</li></ul>
` },

{ id: "ddx", title: "VT vs SVT with aberrancy", html: `
<ul><li>Favour VT: prior MI/cardiomyopathy, age &gt; 35, AV dissociation, capture/fusion beats, very broad QRS (&gt; 160 ms), extreme axis, concordance across chest leads ${LB.exp()}.</li><li>If in doubt, treat as VT.</li></ul>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG during tachycardia (if stable), K, Mg, Ca, troponin, drug levels/toxicology, echo.</li></ul>
` },

{ id: "staging", title: "BCT action tool", html: `
<p>Answer the questions: the tool follows the Resuscitation Council algorithm.</p>
<div class="calc" data-calc="bctplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>No pulse: cardiac arrest algorithm (shock VF/pVT).</li><li>Adverse features: sedation, synchronised shock up to 3, then amiodarone 300 mg IV over 10–20 min, repeat shock.${r(1)}</li><li>Stable regular BCT: amiodarone 300 mg IV over 20–60 min then 900 mg over 24 h; adenosine only if known SVT with aberrancy.${r(1)}</li><li>Torsades: magnesium 2 g IV, correct K, stop QT drugs, overdrive pacing/isoprenaline if recurrent ${LB.exp()}.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("amiodarone_iv")}; ${dr("magnesium_sulfate")}; ${dr("lidocaine_iv")} (ischaemic VT alternative); ${dr("midazolam")} for sedation before cardioversion.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Hyperkalaemia: calcium first — broad sine-wave rhythm.</li><li>TCA poisoning: sodium bicarbonate (see tricyclic-overdose).</li><li>Pregnancy: cardioversion is safe.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stable BCT, 'probably SVT'", "Treat as VT unless known aberrancy"],["Recurrent torsades, HR 45", "Magnesium, raise heart rate (isoprenaline/pacing)"],["Irregular BCT, delta waves (pre-excited AF)", "Cardioversion; avoid AV-node blockers"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrest, heart failure, recurrence (VT storm), ICD shocks.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Echo, ischaemia testing; specialist review for ICD (secondary prevention after VT with structural disease), ablation, anti-arrhythmics ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Broad complex tachycardia", [F.d("Pulse?"), F.b([["No", F.e("Arrest algorithm")], ["Yes", F.d("Adverse features?")]]), F.a, F.b([["Yes", F.e("Sync shock ×3 → amiodarone → shock")], ["No", F.e("Regular: amiodarone; torsades: magnesium; expert help")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Verapamil for BCT", "Collapse if VT", "Never give for BCT"],["Amiodarone in torsades", "Prolongs QT", "Magnesium"],["Assuming stable = SVT", "Mistreated VT", "Treat as VT"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of regular BCT?", "Ventricular tachycardia.")}
${qa("Intern/MO", "Unstable VT treatment?", "Synchronised DC cardioversion up to 3 times, then amiodarone.")}
${qa("Specialist", "Torsades treatment?", "Magnesium 2 g IV, correct K, stop QT drugs, increase heart rate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Resuscitation Council UK. Adult tachyarrhythmia algorithm (2025; V3 March 2026) (via search summary). <a href="https://www.resus.org.uk/sites/default/files/2026-03/Adult%20tachyarrhythmia%20algorithm%20V3%20March%202026.pdf" target="_blank" rel="noopener">Resus UK</a></li>
<li id="ref-2">UK Defence CGO. Tachyarrhythmia (via search summary). <a href="https://cgo.mod.uk/clinical-guidelines-for-operations/resuscitation-guidelines/tachyarrhythmia/" target="_blank" rel="noopener">CGO</a></li>
<li id="ref-3">Queensland Ambulance Service. CPG broad complex tachycardia (via search summary). <a href="https://ambulance.qld.gov.au/__data/assets/pdf_file/0017/219023/cpg_tachycardia_broad-complex.pdf" target="_blank" rel="noopener">QAS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Algorithm steps, doses", "<span class='warn'>Search summary</span>", "Resus UK 2025/26"],["VT vs SVT criteria, ICD", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "bctplan"]], "qc")}
` }
]
});
