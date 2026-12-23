/* Approach to dizziness in adults — NEW (batch N-284, 22 Dec 2026). Related: vertigo-adult, vestibular-neuritis, meniere-disease, pppd, orthostatic-hypotension-pots, syncope-adult, stroke-adult, falls-older-adults, polypharmacy-deprescribing, arrhythmia-adult. Sources: no search run for this topic this batch — content recalled from Edlow JA, Newman-Toker DE. TiTrATE approach and HINTS (Kattah JC, et al. Stroke 2009; Newman-Toker DE, et al. 2013), Bárány Society definitions (vestibular syndromes, PPPD 2017), ACEP/SAEM GRACE-3 guideline for acute dizziness in the ED (2023), NICE CKS Dizziness, marked. Calculator: dizzycalc. */
registerPage({
id: "dizziness-approach",
title: "Approach to dizziness in adults",
subtitle: "\"Dizziness\" covers vertigo, presyncope, disequilibrium and vague light-headedness. Patients' descriptions are unreliable, so modern approaches (e.g. the TiTrATE framework: Timing, Triggers And Targeted Examination) classify by timing and triggers rather than symptom quality alone. Timing-trigger categories (recalled): Acute vestibular syndrome (continuous dizziness for days, with nausea, nystagmus, unsteadiness): vestibular neuritis versus posterior circulation stroke (about 25% of cases in some ED series). Use HINTS (Head Impulse, Nystagmus, Test of Skew) by trained examiners: a normal head impulse, direction-changing nystagmus or skew deviation suggests stroke. Also check for severe imbalance (unable to walk unaided), new headache or neck pain, and other neurological signs; Triggered episodic (seconds to minutes, brought on by position change): BPPV (Dix–Hallpike or supine roll test, then a repositioning manoeuvre); orthostatic hypotension (lying and standing BP: a fall of 20/10 mmHg or more within 3 minutes); also cardiac arrhythmia; Spontaneous episodic (minutes to hours, no trigger): vestibular migraine; Ménière's disease (hearing loss, tinnitus, aural fullness); TIA (minutes, with neurological features); arrhythmia; panic attacks; hypoglycaemia; Chronic (over 3 months): persistent postural-perceptual dizziness (PPPD), medication side effects, bilateral vestibulopathy, cerebellar or other neurological disease, multifactorial dizziness in older people (sensory deficits, neuropathy, deconditioning, polypharmacy); Assessment: history (timing, triggers, associated symptoms: hearing, headache, neurological, cardiac, syncope); medications (antihypertensives, sedatives, anticonvulsants, aminoglycosides); examination (lying and standing BP, cardiac, nystagmus, HINTS, Dix–Hallpike, gait and Romberg, cranial nerves, cerebellar signs); ECG; glucose and FBC as indicated. Red flags (urgent imaging and stroke assessment): sudden onset with headache, neck pain, new neurological deficit, inability to walk, dangerous HINTS, vascular risk factors with acute continuous dizziness. Cardiac red flags: syncope, palpitations, exertional symptoms, abnormal ECG. Note that CT is insensitive for posterior circulation stroke; MRI with diffusion-weighted imaging is preferred. Management: treat the cause (repositioning manoeuvres for BPPV, vestibular rehabilitation, migraine prophylaxis, medication review, stroke pathway). Limit vestibular suppressants (prochlorperazine, antihistamines) to a few days because they delay compensation.",
age: "Adults (especially older adults)", specs: ["medicine","neuro","emerg","ent"],
keywords: ["dizziness approach","dizzy patient","vertigo presyncope disequilibrium","TiTrATE timing triggers","acute vestibular syndrome HINTS","posterior circulation stroke dizziness","BPPV Dix-Hallpike","orthostatic hypotension lying standing BP","vestibular migraine","Meniere disease","PPPD chronic dizziness","dizziness older adults polypharmacy"],
related: ["vertigo-adult","vestibular-neuritis","meniere-disease","pppd","orthostatic-hypotension-pots","syncope-adult","stroke-adult","falls-older-adults","polypharmacy-deprescribing","arrhythmia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Classify dizziness by timing and triggers, not description: acute continuous (vestibular neuritis vs posterior stroke — HINTS, gait, neuro signs; MRI not CT), triggered episodic (BPPV — Dix–Hallpike and repositioning; orthostatic hypotension — lying/standing BP), spontaneous episodic (vestibular migraine, Ménière's, TIA, arrhythmia) and chronic (PPPD, drugs, multifactorial in older adults); always check BP, ECG and medications, and avoid prolonged vestibular suppressants.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Frame</h4><p>Timing + trigger.</p></div>
<div><h4>Acute</h4><p>HINTS.</p></div>
<div><h4>Positional</h4><p>Dix–Hallpike.</p></div>
<div><h4>Standing</h4><p>Orthostatic BP.</p></div>
<div><h4>Stroke</h4><p>MRI-DWI.</p></div>
<div><h4>Drugs</h4><p>Review list.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, dizziness is a frequent BHU and district complaint — check lying and standing BP, glucose and an ECG, perform Dix–Hallpike and the Epley manoeuvre for BPPV, and refer acute continuous dizziness with neurological signs or inability to walk to hospitals with CT/MRI (JDWNRH) urgently ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common symptom with a dangerous minority ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Vestibular, cardiovascular, neurological, psychological and multisensory causes.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HINTS by non-experts; imaging thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Spinning, light-headedness, unsteadiness, nausea.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>BPPV, vestibular neuritis, stroke, migraine, Ménière's, orthostatic hypotension, arrhythmia, anaemia, hypoglycaemia, drugs, anxiety.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Orthostatic BP, ECG, glucose, FBC; MRI-DWI for suspected stroke; audiometry if hearing symptoms.</li></ul>
` },

{ id: "staging", title: "Dizziness triage tool", html: `
<p>Enter timing and features: the tool suggests the likely category and actions.</p>
<div class="calc" data-calc="dizzycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed; rehabilitation; medication review.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Short-term vestibular suppressant only (e.g. ${dr("promethazine")} for ≤ 3 days); ${dr("aspirin")} per stroke pathway.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: multifactorial, falls risk.</li><li>Vascular risk factors: lower threshold for stroke work-up.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Continuous vertigo 1 day, can't walk, normal head impulse", "Stroke until proven — MRI, stroke team"],["Brief vertigo turning in bed", "Dix–Hallpike, Epley"],["Light-headed on standing, on 3 antihypertensives", "Orthostatic BP, deprescribe"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, missed stroke, anxiety, disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Vestibular rehabilitation; review medications.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Dizziness", [F.s("Timing + triggers"), F.a, F.d("Acute continuous?"), F.b([["Yes", F.e("HINTS, gait, neuro — stroke vs neuritis")], ["No", F.e("Episodic: BPPV/orthostatic/migraine/cardiac; chronic: PPPD/drugs")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on 'spinning vs light-headed'", "Misdiagnosis", "Timing/triggers"],["Normal CT = no stroke", "Missed posterior stroke", "MRI-DWI"],["Long-term betahistine/prochlorperazine", "Delayed compensation", "Short courses"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Test for BPPV?", "Dix–Hallpike.")}
${qa("Intern/MO", "HINTS stroke sign?", "Normal head impulse, direction-changing nystagmus or skew.")}
${qa("Specialist", "Chronic functional dizziness term?", "PPPD.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Edlow JA, et al. GRACE-3 guideline: acute dizziness in the ED (2023) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/37188606/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Kattah JC, et al. HINTS to diagnose stroke (Stroke 2009) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/19762709/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">NICE CKS. Dizziness (recalled). <a href="https://cks.nice.org.uk/" target="_blank" rel="noopener">NICE CKS</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Framework, HINTS, red flags", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "dizzycalc"]], "qc")}
` }
]
});
