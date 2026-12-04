/* Tremor — adults (essential tremor vs Parkinson vs others). NEW page (batch N-18, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Tremor' (full review Mar 2026, updated Nov 2026: rest / action (postural, kinetic,
   intention) / complex; physiologic (8–13 Hz; anxiety, fatigue, caffeine, withdrawal, hyperthyroidism, theophylline, beta-agonists, steroids,
   valproate, lithium, antidepressants); essential tremor 4–12 Hz bilateral arms ± head/voice, family history, eased by alcohol; Parkinson 3–6 Hz
   pill-rolling rest, unilateral, bradykinesia, rigidity, latency 8–9 s vs 1–2 s ET; cerebellar intention <4 Hz with ataxia (stroke, MS, alcohol,
   tumour); Holmes; neuropathic; functional (entrainment, distractibility); Wilson in young (ceruloplasmin, urine copper, KF rings); alcohol
   withdrawal 24–72 h; red flags abrupt onset, age <50 without family history, other neuro deficits, tachycardia + agitation; MRI/CT if acute,
   rapid, focal; TSH/T4, calcium/PTH, glucose, urea/ammonia, metanephrines if refractory hypertension; treatment physiologic: avoid triggers,
   propranolol for drug/anxiety tremor, benzodiazepines short term only; ET: propranolol or primidone, then topiramate, gabapentin; alcohol not
   advised; cerebellar: physiotherapy, weighting; parkinsonian: levodopa, avoid anticholinergics in older people; refractory: DBS, thalamotomy,
   focused ultrasound; functional: entrainment retraining, CBT; older adults: lower doses, review amiodarone, metoclopramide, SSRIs, thyroxine).
   Bhutan STG: tremor only as symptom (thyrotoxicosis, alcohol withdrawal, asterixis). NEML 2025: propranolol 40 mg, levodopa-carbidopa,
   gabapentin listed; primidone, topiramate not found. Propranolol/primidone doses not in Merck text — marked. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "tremor-adult",
title: "Tremor — Adults",
subtitle: "When does it shake — at rest, holding a posture, or reaching a target? Rest = Parkinson, posture/action = essential or physiologic, intention = cerebellum; check thyroid, drugs, alcohol",
age: "Adult", specs: ["neuro", "medicine", "rehab"],
keywords: ["tremor", "shaking hands", "essential tremor", "benign familial tremor", "physiological tremor", "enhanced physiologic tremor", "resting tremor", "pill-rolling", "intention tremor", "cerebellar tremor", "postural tremor", "functional tremor", "psychogenic tremor", "drug-induced tremor", "Wilson disease", "propranolol", "primidone", "head tremor", "voice tremor"],
related: ["parkinsons-adult", "thyroid-adult", "alcohol-adult", "ms-adult", "stroke-adult", "neuropathy-adult", "anxiety-adult", "cirrhosis-adult", "hypo-adult", "dementia-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Tremor is an involuntary rhythmic shaking. Classify it by when it happens: at rest, holding a posture, during movement, or worsening near a target. That one question narrows most causes ${r(1)}.</p>
<div class="glance">
<div><h4>Commonest</h4><p>Action/postural: physiologic (enhanced) or essential tremor. Rest: Parkinson disease. Intention: cerebellar ${r(1)}.</p></div>
<div><h4>Always check</h4><p>Drugs, caffeine, alcohol (and withdrawal), thyroid, glucose, anxiety ${r(1)}.</p></div>
<div><h4>Red flags</h4><p>Abrupt onset, age &lt;50 without family history, other neuro signs, tachycardia + agitation ${r(1)}.</p></div>
<div><h4>Treat</h4><p>ET: propranolol or primidone. Parkinson: levodopa. Physiologic: remove trigger ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>The STG mentions tremor only within thyrotoxicosis, alcohol withdrawal and liver failure (asterixis) ${r(2)}. Propranolol 40 mg and levodopa–carbidopa are on the NEML; primidone and topiramate were not found ${r(3)}. Ara (home-brewed alcohol) use is common — ask about alcohol and withdrawal ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Types and causes", html: `
${tbl(["Type", "When", "Main causes " + r(1)], [
["Physiologic (enhanced)", "Posture/action, fine, 8–13 Hz, both hands", "Anxiety, fatigue, caffeine, sleep loss, alcohol/benzo withdrawal, hyperthyroidism, hypoglycaemia; drugs: salbutamol, theophylline, steroids, valproate, lithium, antidepressants"],
["Essential tremor", "Posture/action, 4–12 Hz, both arms ± head, voice", "Often familial; eased by alcohol; progressive"],
["Parkinsonian", "Rest, 3–6 Hz pill-rolling, one side first", "Parkinson disease; drug-induced (antipsychotics, metoclopramide)"],
["Cerebellar (intention)", "Worse approaching target, &lt;4 Hz, one side", "Stroke, MS, alcohol, tumour, trauma, hereditary ataxias"],
["Holmes (rubral)", "Rest + posture + intention, proximal", "Midbrain stroke or MS"],
["Neuropathic", "Postural/intention in weak limb", "Diabetic, inflammatory neuropathies"],
["Functional", "Variable, distractible, entrains", "Functional neurological disorder"],
["Metabolic/toxic", "Action ± asterixis, confusion", "Liver, kidney failure, heavy metals, high/low calcium"],
["Wilson disease", "Variable, proximal arm, young person", "Liver disease, KF rings, psychiatric change"]
])}
` },

{ id: "patho", title: "Pathophysiology", html: `${F.chart("Where tremor comes from", [F.s("Basal ganglia (dopamine loss) → rest tremor"), F.a, F.s("Cerebello-thalamo-cortical loop → essential and intention tremor"), F.a, F.s("Increased adrenergic drive → enhanced physiologic tremor"), F.a, F.e("Target of treatment: dopamine, beta-blockade, thalamic surgery")])} <p>${r(1)} ${LB.exp("CIRCUIT DETAIL SIMPLIFIED")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Alcohol for essential tremor", "Eases tremor but not recommended — misuse risk " + r(1)],
["Benzodiazepines", "Short-term only; long daily use linked to dependence and dementia risk " + r(1)],
["Anticholinergics for parkinsonian tremor", "Sometimes, but avoid in older adults " + r(1) + " " + P("parkinsons-adult", "Parkinson")]
])}
` },

{ id: "presentation", title: "Clinical features", html: `
${tbl(["Feature", "Parkinson disease", "Essential tremor " + r(1)], [
["Tremor type", "Rest", "Postural and action"],
["Age", "Older (&gt;60)", "Any age"],
["Onset", "One side", "Both sides"],
["Tone", "Cogwheel rigidity", "Normal"],
["Face", "Reduced expression", "Normal"],
["Gait", "Shuffling, reduced arm swing", "Normal or mild imbalance (tandem)"],
["Latency when arms held out", "Long (8–9 s) — re-emergent", "Short (1–2 s)"]
])}
<h3>The typical patient</h3>
<p>A 55-year-old man has shaky hands for 5 years, worse when holding a cup or writing, better after a drink; his mother had the same. Both hands shake with arms outstretched, no rigidity or slowness, TSH normal. → Essential tremor: reassure; propranolol if it limits daily life (if no asthma) ${r(1)}.</p>
` },

{ id: "ddx", title: "Differential diagnosis", html: `
${tbl(["Condition", "Clue"], [
["Hyperthyroidism", "Weight loss, heat intolerance, tachycardia, exophthalmos " + P("thyroid-adult", "Thyroid")],
["Alcohol withdrawal", "Agitation, sweating, tachycardia 24–72 h after last drink " + P("alcohol-adult", "Alcohol")],
["Hypoglycaemia", "Sweaty, confused, diabetic on insulin/SU " + P("hypo-adult", "Hypoglycaemia")],
["Hepatic encephalopathy / uraemia", "Asterixis, confusion " + P("cirrhosis-adult", "Cirrhosis")],
["Myoclonus, chorea, tics", "Not rhythmic " + LB.exp("STANDARD")],
["Dystonic tremor", "Abnormal posture, head tilt " + r(1)]
])}
` },

{ id: "invest", title: "Assessment and tests", html: `
<ul>
<li>History: onset (gradual/abrupt), family history, alcohol effect, drugs, caffeine, alcohol, anxiety ${r(1)}.</li>
<li>Exam: tremor at rest (hands in lap), arms outstretched, finger–nose; handwriting/spiral; tone, bradykinesia, gait, cerebellar signs, eyes (KF rings), thyroid ${r(1)}.</li>
<li>Distraction and entrainment (tap with the other hand) for functional tremor ${r(1)}.</li>
<li>Blood tests if cause unclear: TSH/T4, calcium and PTH, glucose/HbA1c, urea, ammonia; ceruloplasmin and urine copper if &lt;40–50 y; metanephrines if refractory hypertension ${r(1)} ${LB.exp("WILSON AGE CUT-OFF APPROXIMATE")}.</li>
<li>CT/MRI if onset acute, rapid progression or focal signs ${r(1)}.</li>
</ul>
` },

{ id: "staging", title: "Tremor classifier", html: `<div class="calc" data-calc="tremorcheck"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Physiologic / drug-induced ${r(1)}</h3>
<ul><li>Remove triggers: caffeine, sleep loss, offending drugs (lowest effective dose of lithium, valproate, SSRIs, thyroxine, amiodarone); treat thyrotoxicosis or withdrawal.</li><li>${dr("propranolol")} for situational/anxiety or drug-enhanced tremor; benzodiazepines short term only.</li></ul>
<h3>Essential tremor ${r(1)}</h3>
<ul>
<li>Treat only if it affects function or confidence.</li>
<li>First line: ${dr("propranolol")} (avoid in asthma, bradycardia) or primidone ${LB.exp("DOSES NOT IN SOURCE — START LOW")}.</li>
<li>Second line: topiramate, ${dr("gabapentin")}; benzodiazepine add-on short term.</li>
<li>Refractory, disabling: thalamic deep brain stimulation, thalamotomy, focused ultrasound (referral).</li>
<li>Practical aids: weighted cutlery, cups with lids, OT ${r(1)}.</li>
</ul>
<h3>Parkinsonian ${r(1)}</h3><ul><li>Levodopa (with carbidopa) is the treatment of choice; stop dopamine blockers if drug-induced ${P("parkinsons-adult", "Parkinson disease")}.</li></ul>
<h3>Cerebellar ${r(1)}</h3><ul><li>No effective drug; physiotherapy, limb weighting, proximal bracing; treat cause (stroke, MS, alcohol).</li></ul>
<h3>Functional ${r(1)}</h3><ul><li>Explain diagnosis positively; entrainment retraining, CBT, multidisciplinary care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use", "NEML 2025"], [
[dr("propranolol"), "ET first line; anxiety/drug tremor " + r(1), "Listed (40 mg) " + r(3)],
["Primidone", "ET first line " + r(1), "Not found " + r(3)],
["Topiramate", "ET second line " + r(1), "Not found " + r(3)],
[dr("gabapentin"), "ET second line " + r(1), "Listed " + r(3)],
["Levodopa–carbidopa", "Parkinsonian tremor " + r(1), "Listed " + r(3)]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older adults:</b> often think tremor is normal ageing; low drug doses can worsen tremor; review amiodarone, metoclopramide, SSRIs, thyroxine; avoid anticholinergics; use OT/physio and aids ${r(1)}.</li>
<li><b>Young person with tremor + liver disease or behaviour change:</b> Wilson disease ${r(1)}.</li>
<li><b>Hospital inpatient, new tremor + agitation day 1–3:</b> alcohol/sedative withdrawal ${r(1)}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Sudden one-sided tremor with clumsiness", "Stroke/structural lesion — urgent CT/MRI " + r(1) + " " + P("stroke-adult", "Stroke")],
["ET patient with asthma", "Avoid propranolol; primidone, topiramate or gabapentin " + r(1) + " " + LB.exp("ASTHMA CONTRAINDICATION STANDARD")],
["Tremor on lithium", "Check lithium level and toxicity; lowest effective dose " + r(1) + " " + LB.exp("LEVEL CHECK STANDARD")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Disability with eating, writing, dressing; social embarrassment and anxiety; falls; side effects of treatment (bradycardia, fatigue with propranolol; sedation with primidone/benzodiazepines) ${r(1)} ${LB.exp("SIDE EFFECTS STANDARD")}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Re-examine for new rigidity, slowness or ataxia — the diagnosis can change (ET–Parkinson overlap) ${r(1)}.</li><li>Review benefit and side effects after dose changes ${LB.exp("STANDARD")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("Tremor", [F.d("Abrupt, focal signs, age &lt;50 without family history?"), F.a, F.b([["Yes", F.s("Imaging + bloods; consider Wilson")], ["No", F.s("Classify: rest / postural / intention")]]), F.a, F.s("Check drugs, caffeine, alcohol, TSH, glucose"), F.a, F.e("Rest → levodopa; postural → propranolol/primidone; intention → physio")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Calling all tremor Parkinson", "Wrong drug, alarm", "Rest vs postural, rigidity, bradykinesia " + r(1)],
["Not asking about drugs/caffeine", "Missed easy fix", "Drug history " + r(1)],
["Long-term daily benzodiazepine", "Dependence, cognitive harm", "Short-term only " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "Rest tremor 3–6 Hz with rigidity — diagnosis?", "Parkinson disease.")}
${qa("Intern/MO", "First-line drugs for essential tremor?", "Propranolol or primidone.")}
${qa("Registrar", "Tremor latency in Parkinson vs ET?", "Parkinson re-emerges after 8–9 s on holding posture; ET appears within 1–2 s.")}
${qa("Specialist", "Hallmark of functional tremor?", "Entrainment and distractibility, variable frequency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Tremor. Full review Mar 2026, last updated Nov 2026. <a href="https://www.merckmanuals.com/professional/neurologic-disorders/movement-and-cerebellar-disorders/tremor" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Ministry of Health, Bhutan. Standard Treatment Guidelines 2024 (tremor as symptom only).</li>
<li id="ref-3">Ministry of Health, Bhutan. National Essential Medicines List 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck tremor", "<span class='pass'>Read</span>", "Nov 2026"], ["Drug doses", "<span class='unv'>Not in source</span>", "Marked"], ["NICE/AAN ET guideline", "<span class='unv'>Not read</span>", "—"]], "qc")}` }
]
});
})();
