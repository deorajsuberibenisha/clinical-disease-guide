/* Catecholaminergic polymorphic ventricular tachycardia (CPVT) — NEW (batch N-411, 22 Dec 2026). Related: inherited-arrhythmia-syndromes, syncope-child, sudden-cardiac-death-young, arrhythmias-child, short-qt-syndrome, wpw-syndrome, ecg-interpretation, athlete-cardiac-screening, epilepsy-child, post-cardiac-arrest-care. Sources (search summaries): Arrhythm Electrophysiol Rev 2022 (aer-11-e20 — definition, syncope); PMC12645809 (2025 review — > 150 RYR2 variants); Frontiers Cardiovasc Med 2019 (fcvm.2019.00092 — gain-of-function, nadolol 1–2 mg/kg); Frontiers Physiol 2022 (30% incomplete beta-blocker response, flecainide 76%); PMC8959698 (flecainide mechanism); PubMed 31380394; Europace 2012 (PubMed 21893508 — LCSD, ICD); PMC4939313, PMC10971616, PMC9820193. Age, presentations, CASQ2, exercise test pattern, epinephrine challenge, cascade screening, sport, ICD storms, adherence, AED recalled, marked. Calculator: cpvtcalc. */
registerPage({
id: "catecholaminergic-polymorphic-vt",
title: "Catecholaminergic polymorphic ventricular tachycardia (CPVT)",
subtitle: "Reviews (via search summary): inherited arrhythmia with structurally normal heart and normal resting ECG; bidirectional or polymorphic VT during catecholamine surge (exercise, emotion); syncope typical; > 150 RYR2 variants (mostly gain-of-function) destabilise the channel causing triggered activity; beta-blockers cornerstone — nadolol preferred at 1–2 mg/kg/day; ~30% respond incompletely; flecainide added for arrhythmias despite optimal beta-blockade (direct RYR2 effect; control in ~76% pooled); left cardiac sympathetic denervation and ICD as adjuncts. Recalled: presents in childhood/adolescence (mean ~10 years) with exercise- or emotion-triggered syncope, seizures (often misdiagnosed epilepsy), drowning or sudden death; CASQ2 recessive form; exercise stress test key — ventricular ectopy increasing with heart rate (couplets → bidirectional VT) above ~110–120 bpm; Holter; epinephrine challenge; genetic testing and cascade screening of relatives (high penetrance); avoid competitive sport and strenuous exertion; ICD alone can trigger electrical storm (shock → pain → catecholamines) — always with maximal medical therapy, program long detection; adherence to beta-blocker critical (missed doses → events); AED access at school/home.",
age: "Children and adolescents (mean onset ~10 years); young adults", specs: ["cardio","paeds","emerg"],
keywords: ["cpvt","catecholaminergic polymorphic ventricular tachycardia","bidirectional vt","exercise syncope child","syncope during swimming","ryr2","emotional stress syncope child","exercise induced ventricular tachycardia","sudden death young normal heart"],
related: ["inherited-arrhythmia-syndromes","syncope-child","sudden-cardiac-death-young","arrhythmias-child","short-qt-syndrome","wpw-syndrome","ecg-interpretation","athlete-cardiac-screening","epilepsy-child","post-cardiac-arrest-care"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child or teenager who faints or has a "seizure" during exercise, swimming or strong emotion, with a normal resting ECG and normal heart on echo, may have CPVT — a genetic arrhythmia that can kill suddenly; an exercise test showing ventricular ectopics that increase with heart rate and become bidirectional VT is diagnostic; start a non-selective beta-blocker (nadolol, or propranolol) without delay, add flecainide if breakthrough, restrict strenuous sport, and test family members.${r(1,2)}</p>
<div class="glance">
<div><h4>Trigger</h4><p>Exercise, emotion.</p></div>
<div><h4>ECG</h4><p>Normal at rest.</p></div>
<div><h4>Test</h4><p>Exercise test.</p></div>
<div><h4>Rhythm</h4><p>Bidirectional VT.</p></div>
<div><h4>Treat</h4><p>Nadolol ± flecainide.</p></div>
<div><h4>Family</h4><p>Screen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, exertional syncope in a child must never be dismissed as vasovagal or epilepsy without ECG and cardiology review at JDWNRH; ${dr("propranolol")} can be started while arranging exercise testing and genetic testing abroad; schools need AED access ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 10,000; high mortality untreated (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Leaky RYR2 (or CASQ2 defects) release calcium from sarcoplasmic reticulum during adrenergic stimulation, causing delayed afterdepolarisations and triggered ventricular arrhythmias.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role and timing of ICD vs sympathetic denervation vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Exercise/emotion-induced palpitations, syncope, seizures.</li><li>Sudden cardiac arrest, drowning.</li><li>Normal examination and resting ECG (sometimes bradycardia).</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Long QT syndrome", "Prolonged QTc"],["Vasovagal syncope", "Standing, prodrome, not during exercise"],["Epilepsy", "EEG changes, not exertional"],["HCM/ARVC", "Structural changes on echo/MRI"],["Andersen–Tawil syndrome", "Periodic paralysis, dysmorphism"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>12-lead ECG, echocardiography, cardiac MRI (normal).</li><li>Exercise stress test, Holter; epinephrine challenge if unable to exercise.</li><li>RYR2/CASQ2 genetic testing; family screening.</li></ul>
` },

{ id: "staging", title: "CPVT tool", html: `
<p>Enter exercise test findings: the tool suggests diagnosis and therapy.</p>
<div class="calc" data-calc="cpvtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Non-selective beta-blocker: nadolol 1–2 mg/kg/day or ${dr("propranolol")}.${r(1,2)}</li><li>Flecainide if ectopy/VT persists on beta-blocker.</li><li>Left cardiac sympathetic denervation if refractory/intolerant.</li><li>ICD after cardiac arrest or refractory VT, with maximal medical therapy.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid stopping beta-blockers; avoid sympathomimetics (e.g. salbutamol excess, stimulants) where possible.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Relatives with variant: treat even if asymptomatic.</li><li>Pregnancy: continue beta-blocker.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Child fainted while swimming", "ECG, exercise test, cardiology"],["Electrical storm with ICD", "Sedation, IV beta-blocker, avoid adrenaline"],["Missed doses before event", "Adherence counselling"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Sudden death, ICD storms, hypoxic brain injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Exercise test after dose changes; yearly cardiology review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Exertional/emotional syncope, normal ECG", [F.s("Echo, exercise test"), F.a, F.d("Ectopy increasing with rate → bidirectional VT?"), F.b([["Yes", F.e("CPVT: nadolol ± flecainide, genetics")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelled epilepsy", "Sudden death", "Ask about triggers; ECG/exercise test"],["Selective beta-blocker under-dosed", "Breakthrough", "Nadolol/propranolol, adequate dose"],["Adrenaline in arrest storm", "Worsens VT", "Beta-blockade, sedation"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical trigger?", "Exercise or emotional stress.")}
${qa("Intern/MO", "Characteristic arrhythmia?", "Bidirectional ventricular tachycardia.")}
${qa("Specialist", "Add-on drug after beta-blocker?", "Flecainide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CPVT review (Arrhythmia &amp; Electrophysiology Review, via search summary). <a href="https://openaccess.sgul.ac.uk/115141/1/aer-11-e20.pdf" target="_blank" rel="noopener">AER</a></li>
<li id="ref-2">Antiarrhythmic mechanisms of flecainide in CPVT (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8959698/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition, RYR2, nadolol, flecainide, LCSD/ICD", "<span class='warn'>Search summary</span>", "Reviews"],["Presentation, exercise test, ICD storms", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cpvtcalc"]], "qc")}
` }
]
});
