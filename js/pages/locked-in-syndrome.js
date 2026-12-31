/* Locked-in syndrome — NEW (batch N-372, 22 Dec 2026). Related: stroke-adult, coma-adult, brain-death, mnd-adult, gbs-adult, stroke-rehab, palliative-care, hyponatraemia-adult, oropharyngeal-dysphagia, post-stroke-depression. Sources (search summaries): Locked-in syndrome systematic review of long-term management and prognosis, Cureus 2021 (PMC8402869 — basilar occlusion, poor long-term prognosis, respiratory failure, depression); PMC549115 (communication by vertical gaze, fatigue); Merck Manual Professional (prognosis by cause; lateral eye movements favourable); StatPearls NBK559026. Other causes, acute treatment, care, quality of life recalled, marked. Calculator: liscalc. */
registerPage({
id: "locked-in-syndrome",
title: "Locked-in syndrome",
subtitle: "Common cause is basilar artery occlusion with ventral pontine infarction; patients are fully aware but quadriplegic and mute, communicating by vertical eye movements and blinking (tire quickly); long-term prognosis often poor with respiratory failure and depression as major comorbidities (Cureus 2021 systematic review); prognosis depends on cause — transient or small vertebrobasilar ischaemia may resolve; early return of lateral eye movements is favourable (Merck; via search summary). Recalled: also pontine haemorrhage, central pontine myelinolysis, trauma, GBS/myasthenia (total locked-in); must not be mistaken for coma or vegetative state; urgent CT angiography and thrombectomy/thrombolysis for basilar occlusion; talk to the patient, set up a yes/no code, eye-tracking boards; protect corneas; dysphagia — feeding tube; DVT prophylaxis; many report acceptable quality of life;",
age: "Adults", specs: ["neuro","emerg","rehab"],
keywords: ["locked-in syndrome","basilar artery occlusion","ventral pons infarct","awake but paralysed","communicates by blinking","vertical eye movements","pseudocoma","central pontine myelinolysis","brainstem stroke quadriplegia","eye tracking communication"],
related: ["stroke-adult","coma-adult","brain-death","mnd-adult","gbs-adult","stroke-rehab","palliative-care","hyponatraemia-adult","oropharyngeal-dysphagia","post-stroke-depression"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A patient who seems unresponsive after a brainstem stroke may be fully conscious but unable to move or speak except for blinking and looking up and down — locked-in syndrome, usually from a blocked basilar artery; always ask them to look up or blink to answer, treat basilar occlusion urgently with thrombolysis or thrombectomy, talk to the patient as an aware person, set up a yes/no code, protect the airway, eyes and skin, and plan long-term rehabilitation and communication support.${r(1,2)}</p>
<div class="glance">
<div><h4>Aware</h4><p>Fully conscious.</p></div>
<div><h4>Moves</h4><p>Eyes up/down, blink.</p></div>
<div><h4>Cause</h4><p>Basilar occlusion.</p></div>
<div><h4>Acute</h4><p>CTA, thrombectomy.</p></div>
<div><h4>Talk</h4><p>Yes/no code.</p></div>
<div><h4>Care</h4><p>Airway, eyes, mood.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, thrombectomy is not available locally; recognise basilar stroke early (sudden coma, quadriplegia, abnormal eye movements), give thrombolysis where protocols allow at JDWNRH, and test every "comatose" stroke patient for vertical eye movement commands ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; often missed for weeks — family or nurses frequently notice awareness first (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ventral pontine lesion interrupts corticospinal and corticobulbar tracts; reticular activating system and vertical gaze centres (midbrain) are spared.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Long-term prognosis and quality of life — reported outcomes vary widely.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Quadriplegia, anarthria, preserved consciousness.</li><li>Vertical eye movements and blinking preserved; horizontal gaze often lost.</li><li>Incomplete forms keep some movement; total form has none.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Coma, vegetative state, akinetic mutism, severe GBS, myasthenic crisis, brain death.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CT/CT angiography urgently; MRI brainstem.</li><li>EEG (normal reactivity confirms awareness); sodium history (myelinolysis).</li></ul>
` },

{ id: "staging", title: "Communication tool", html: `
<p>Enter findings: the tool helps confirm awareness and plan.</p>
<div class="calc" data-calc="liscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute basilar occlusion: thrombolysis/thrombectomy per stroke protocol.${r(1,2)}</li><li>Airway: tracheostomy if needed; aspiration prevention; feeding tube.</li><li>Communication: yes/no code (look up = yes), alphabet boards, eye-tracking devices; speech therapy.</li><li>Eye care (lubrication, taping), pressure care, DVT prophylaxis, bowel/bladder care.</li><li>Screen and treat depression and pain; involve family; advance care planning with the patient.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Thrombolysis per stroke protocol; ${dr("enoxaparin")} prophylaxis; antidepressants as needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Over-rapid sodium correction: osmotic demyelination can cause locked-in state.</li><li>Children: rare; similar causes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Comatose' after brainstem stroke", "Ask to look up/blink"],["Patient wants to discuss treatment limits", "Communicate via code; capacity assessment"],["Low mood, crying", "Treat depression; support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, respiratory failure, pressure sores, depression, VTE.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Long-term neurorehabilitation, communication technology, family support.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unresponsive after brainstem stroke", [F.s("Ask: look up, blink twice"), F.a, F.d("Responds with eyes?"), F.b([["Yes", F.e("Locked-in — communicate, rehab")], ["No", F.e("Coma assessment")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Talking over patient as if unaware", "Distress", "Assume awareness"],["Testing only horizontal gaze", "Missed awareness", "Test vertical gaze"],["Fast sodium correction", "Myelinolysis", "Limit rise per day"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Preserved movements?", "Vertical eye movements and blinking.")}
${qa("Intern/MO", "Commonest cause?", "Basilar artery occlusion (ventral pons).")}
${qa("Specialist", "Test confirming awareness?", "EEG with normal reactivity.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Locked-in syndrome systematic review, Cureus 2021 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8402869/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Merck Manual — Locked-in syndrome (via search summary). <a href="https://www.merckmanuals.com/professional/neurologic-disorders/coma-and-impaired-consciousness/locked-in-syndrome" target="_blank" rel="noopener">Merck</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Cause, communication, prognosis", "<span class='warn'>Search summary</span>", "Review, Merck"],["Care details, other causes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "liscalc"]], "qc")}
` }
]
});
