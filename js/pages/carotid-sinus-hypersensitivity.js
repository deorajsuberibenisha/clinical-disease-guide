/* Carotid sinus hypersensitivity and carotid sinus syndrome — NEW (batch N-275, 22 Dec 2026). Related: syncope-adult, falls-older-adults, bradycardia-heart-block, sick-sinus-syndrome, orthostatic-hypotension-pots, postprandial-hypotension, polypharmacy-deprescribing, pacemaker-devices, transient-ischaemic-attack, carotid-artery-stenosis. Sources (search summaries): 2018 ESC guidelines for diagnosis and management of syncope (Brignole M, et al. Eur Heart J 2018; ACC Ten Points summary): carotid sinus massage in patients &gt; 40 years with syncope of unknown origin compatible with reflex mechanism; pacemaker implantation in older patients with dominant cardioinhibitory forms. Definitions (asystole ≥ 3 s, SBP fall ≥ 50 mmHg), technique, contraindications, prevalence and vasodepressor options recalled, marked. Calculator: cshcalc. */
registerPage({
id: "carotid-sinus-hypersensitivity",
title: "Carotid sinus hypersensitivity and carotid sinus syndrome",
subtitle: "An exaggerated reflex response to carotid sinus stimulation (pressure on the neck at the carotid bifurcation). Carotid sinus hypersensitivity (CSH): an abnormal response on carotid sinus massage (CSM), namely ventricular asystole of 3 seconds or more and/or a fall in systolic BP of 50 mmHg or more, without symptoms; Carotid sinus syndrome (CSS): CSH plus reproduction of spontaneous syncope or near-syncope during CSM, in a patient with otherwise unexplained syncope; Types: cardioinhibitory (asystole), vasodepressor (BP fall), or mixed. Common in older people, especially men over 60; an important cause of unexplained falls and syncope (CSH is found in up to a third of older people with falls). Triggers include tight collars, shaving, head turning or looking up; often no trigger is recognised. Carotid sinus massage (ESC 2018: indicated in patients over 40 with syncope of unknown origin compatible with a reflex mechanism): Done with ECG and continuous beat-to-beat BP monitoring, supine and then upright (tilt table); Firm massage for 5–10 seconds over the point of maximal carotid pulsation, right then left; Contraindications: TIA or stroke in the last 3 months, carotid bruit (unless Doppler excludes significant stenosis), recent MI, history of VT or VF; Neurological complications are rare (about 0.1–0.3%); Management: Explanation; avoid triggers (loose collars, care with head movements); review and stop vasodilators, antihypertensives where possible, and drugs causing bradycardia; fluids; Cardioinhibitory CSS with recurrent unpredictable syncope in older patients: dual-chamber pacemaker (ESC 2018 class IIa) reduces syncope recurrence; Vasodepressor type: pacing is less effective; reduce hypotensive drugs; fludrocortisone or midodrine have limited evidence; Falls prevention assessment (multifactorial);",
age: "Older adults (mainly over 60)", specs: ["cardio","medicine"],
keywords: ["carotid sinus hypersensitivity","carotid sinus syndrome","carotid sinus massage technique","unexplained falls older adults syncope","cardioinhibitory asystole 3 seconds","vasodepressor systolic fall 50 mmHg","ESC 2018 syncope guideline","dual chamber pacemaker carotid sinus syndrome","reflex syncope older people","tight collar shaving syncope","carotid bruit contraindication massage","tilt table testing"],
related: ["syncope-adult","falls-older-adults","bradycardia-heart-block","sick-sinus-syndrome","orthostatic-hypotension-pots","postprandial-hypotension","polypharmacy-deprescribing","transient-ischaemic-attack","carotid-artery-stenosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">In older patients with unexplained syncope or falls, perform carotid sinus massage (ECG + BP, supine and upright; avoid if recent TIA/stroke or bruit): ≥ 3 s asystole and/or SBP fall ≥ 50 mmHg = hypersensitivity, and with reproduced symptoms = carotid sinus syndrome; treat cardioinhibitory CSS with recurrent syncope by dual-chamber pacing, and vasodepressor forms by stopping hypotensive drugs and falls prevention.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Older, falls.</p></div>
<div><h4>Test</h4><p>CSM.</p></div>
<div><h4>Positive</h4><p>≥ 3 s / ≥ 50 mmHg.</p></div>
<div><h4>Avoid CSM</h4><p>Recent TIA, bruit.</p></div>
<div><h4>Cardioinhibitory</h4><p>Pacemaker.</p></div>
<div><h4>Vasodepressor</h4><p>Drug review.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Carotid sinus massage can be performed safely with ECG monitoring at Bhutanese district or referral hospitals in older patients with unexplained falls or syncope; permanent pacemakers are implanted at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Treatable cause of falls and syncope ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Baroreceptor hypersensitivity → vagal bradycardia and sympathetic withdrawal.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Pacing for mixed type; diagnostic thresholds.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Sudden syncope/falls, little warning, sometimes with neck movement.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Orthostatic hypotension, arrhythmia, vasovagal syncope, seizures, postprandial hypotension.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ECG, lying/standing BP, CSM, carotid Doppler if bruit, Holter/loop recorder.</li></ul>
` },

{ id: "staging", title: "CSM interpretation tool", html: `
<p>Enter CSM results: the tool classifies and suggests management.</p>
<div class="calc" data-calc="cshcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Triggers, drug review, pacing.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stop vasodilators/negative chronotropes where possible; midodrine (vasodepressor, limited evidence).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Dementia: falls may be unwitnessed syncope.</li><li>Neck tumours/surgery: secondary CSS.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["82-year-old, recurrent unexplained falls, 5 s asystole on CSM", "Dual-chamber pacemaker"],["Carotid bruit", "Doppler before CSM"],["Vasodepressor CSS on 3 antihypertensives", "Deprescribe"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures, head injury.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Pacemaker clinic; falls review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Older adult, unexplained syncope/falls", [F.s("CSM with ECG/BP"), F.a, F.d("Asystole ≥ 3 s + symptoms?"), F.b([["Yes", F.e("Cardioinhibitory CSS → pacemaker")], ["No", F.e("Vasodepressor/other — drug review, falls care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not doing CSM in older fallers", "Missed treatable cause", "CSM in > 40 with unexplained reflex syncope"],["Supine CSM only", "Misses vasodepressor", "Upright too"],["CSM with recent stroke", "Embolic risk", "Check contraindications"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Positive CSM asystole?", "≥ 3 seconds.")}
${qa("Intern/MO", "BP criterion?", "SBP fall ≥ 50 mmHg.")}
${qa("Specialist", "Treatment for cardioinhibitory CSS?", "Dual-chamber pacing.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Brignole M, et al. 2018 ESC guidelines for syncope (via search summary). <a href="https://boris.unibe.ch/125913/1/ehy037.pdf" target="_blank" rel="noopener">PDF</a></li>
<li id="ref-2">ACC. 2018 ESC syncope guidelines — ten points to remember (via search summary). <a href="https://www.acc.org/latest-in-cardiology/ten-points-to-remember/2018/04/04/14/28/2018-esc-guidelines-for-syncope" target="_blank" rel="noopener">ACC</a></li>
<li id="ref-3">Practical instructions for the 2018 ESC syncope guidelines (via search summary). <a href="https://flore.unifi.it/bitstream/2158/1146557/1/Practical%20instructions%20ESC%20guidelines%20on%20syncope.pdf" target="_blank" rel="noopener">PDF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CSM indication, pacing", "<span class='warn'>Search summary</span>", "ESC 2018"],["Thresholds, technique, contraindications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cshcalc"]], "qc")}
` }
]
});
