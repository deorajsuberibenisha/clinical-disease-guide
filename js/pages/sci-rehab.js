/* Rehabilitation and long-term care after spinal cord injury (SCI) — adults. NEW page (batch N-23, 4 Dec 2026).
   Sources read directly 4 Dec 2026: Merck Manual Professional 'Spinal trauma' (last updated Jan 2026: complete vs incomplete; effects by level table —
   cauda equina, conus; ≥C5 respiratory muscles affected, ventilator dependence especially ≥C3; injuries as low as T4 at respiratory risk; arrhythmias, BP
   instability; bowel/bladder dysfunction; immobility → clots, UTI, contractures, atelectasis, pneumonia, pressure ulcers; cardiovascular instability —
   neurogenic shock and autonomic dysreflexia triggered by pain or pressure; MAP ≥85–90 mmHg for 5–7 days acutely; nursing: prevent urinary and
   pulmonary infection and pressure ulcers — turn every 2 h; complete injury — useful return unlikely; long-term: oral baclofen, tizanidine; intrathecal
   baclofen; rehab team led by physiatrist; physio strengthening, passive stretch, braces/walker/wheelchair; teaching control of spasticity, autonomic
   dysreflexia and neurogenic pain; OT fine motor; bladder programme with intermittent catheterisation; bowel regimen with timed laxative stimulation;
   vocational and recreational therapy; emotional care against depression).
   Merck 'Rehabilitation for other disorders' (Dec 2025): SCI rehab depends on level/completeness; immobilise acutely; prevent contractures, pressure
   ulcers, pneumonia, orthostatic hypotension, atelectasis, DVT/PE; tilt table; compression stockings, elastic bandage or abdominal binder.
   Acute autonomic dysreflexia first aid (sit up, loosen clothing, empty bladder, check bowel, treat BP) — standard teaching, NOT in the text read, marked.
   Bhutan: no SCI rehab protocol found; see spinal-injury-adult page for acute care. */
(function () {
const P = (id, t) => `<a href="#/d/${id}">${t}</a>`;
registerPage({
id: "sci-rehab",
title: "Rehabilitation After Spinal Cord Injury",
subtitle: "Turn every 2 hours, catheterise and run a bowel programme, prevent contractures and chest infection, control spasticity, and teach patient and family to recognise autonomic dysreflexia — lifelong team care",
age: "Adult", specs: ["rehab", "nsurg", "ortho", "uro"],
keywords: ["spinal cord injury rehabilitation", "SCI", "paraplegia", "tetraplegia", "quadriplegia", "pressure ulcer prevention", "intermittent catheterisation", "neurogenic bladder", "neurogenic bowel", "bowel programme", "autonomic dysreflexia", "spasticity", "baclofen", "wheelchair", "orthostatic hypotension", "tilt table"],
related: ["spinal-injury-adult", "cord-compression-adult", "potts-adult", "uti-adult", "vte-adult", "depression-adult", "stroke-rehab", "pneumonia-adult", "osteoporosis-adult", "trauma-adult"],
updated: "4 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [

{ id: "glance", title: "At a glance", html: `
<p class="lead">Function after spinal cord injury depends on the level, whether the injury is complete, and on preventing complications — pressure ulcers, chest and urinary infection, contractures and blood clots ${r(1)} ${r(2)}.</p>
<div class="glance">
<div><h4>Every day</h4><p>Turn every 2 h; skin checks; chest physio; passive stretching ${r(1)} ${r(2)}.</p></div>
<div><h4>Bladder/bowel</h4><p>Intermittent catheterisation; timed bowel programme with laxative stimulation ${r(1)}.</p></div>
<div><h4>Danger</h4><p>Autonomic dysreflexia (injury at/above ~T6): pounding headache, very high BP — find the trigger (full bladder, bowel, skin) ${r(1)} ${LB.exp("FIRST AID AND T6 LEVEL NOT IN SOURCE")}.</p></div>
<div><h4>Team</h4><p>Physio, OT, nursing, psychology, vocational rehab, family ${r(1)}.</p></div>
</div>
${box("bt", "Bhutan note", `<p>No national SCI rehabilitation protocol was found. Acute care is in ${P("spinal-injury-adult", "Spinal injury")}. Falls from trees, roofs and roads in hilly terrain are common causes ${LB.loc()}. Wheelchair access at home is often difficult — plan early with the family ${LB.loc()}.</p>`)}
` },

{ id: "overview", title: "Function by level", html: `
${tbl(["Level", "Key issues " + r(1)], [
["C3 and above", "Ventilator dependence likely"],
["C4–C5", "Respiratory muscle weakness; tetraplegia; needs high support " + LB.exp("FUNCTION DETAIL NOT IN SOURCE")],
["C6–C8", "Some arm/hand function; wheelchair, adapted ADLs " + LB.exp("NOT IN SOURCE")],
["T1–T12", "Paraplegia; down to T4 still at respiratory risk"],
["Conus (S3–S5)", "Loss of bowel and bladder control, saddle anaesthesia"],
["Cauda equina", "Areflexic leg weakness, root pain, bowel/bladder loss"]
])}
` },

{ id: "patho", title: "What goes wrong below the injury", html: `${F.chart("Below the lesion", [F.s("Loss of movement and sensation"), F.a, F.s("Loss of autonomic control → BP instability, dysreflexia"), F.a, F.s("Neurogenic bladder and bowel"), F.a, F.e("Immobility → pressure ulcers, DVT, pneumonia, contractures, osteoporosis")])} <p>${r(1)} ${LB.exp("OSTEOPOROSIS NOT IN SOURCE")}</p>` },

{ id: "conflicts", title: "Where guidance differs", html: `
${tbl(["Topic", "Position"], [
["Spasticity", "Oral baclofen/tizanidine; intrathecal baclofen if oral fails " + r(1)],
["Prognosis", "Complete injury: useful return below the level unlikely; incomplete better " + r(1)],
["Regenerative therapies", "Stem cells, scaffolds, epidural stimulation — investigational " + r(1)]
])}
` },

{ id: "presentation", title: "Assessment", html: `
<ul>
<li>Neurological level and completeness; respiratory function (cough, vital capacity) ${r(1)}.</li>
<li>Skin over sacrum, heels, hips; bladder emptying; bowel pattern; spasticity; contractures ${r(1)} ${r(2)}.</li>
<li>Mood, family support, home access, work ${r(1)}.</li>
</ul>
<h3>The typical patient</h3>
<p>A 28-year-old man fell from a tree 6 weeks ago (complete T10 paraplegia). He has a sacral red patch and leaks urine. → Turn 2-hourly and offload sacrum, clean intermittent catheterisation teaching, timed bowel programme, wheelchair skills and transfers, upper-limb strengthening, psychological support ${r(1)} ${r(2)}.</p>
` },

{ id: "ddx", title: "Problems that look similar", html: `
${tbl(["Symptom", "Think of"], [
["Sudden severe headache, flushing above lesion, high BP", "Autonomic dysreflexia — check bladder/bowel/skin " + r(1)],
["Fever", "UTI, pneumonia, pressure ulcer, DVT " + r(1)],
["Swollen leg", P("vte-adult", "DVT")],
["Rising neuro level, new pain", "Syrinx or instability — imaging " + LB.exp("NOT IN SOURCE")]
])}
` },

{ id: "invest", title: "Monitoring", html: `
<ul>
<li>Skin checks twice daily; bladder residuals/renal ultrasound and urine tests as indicated ${LB.exp("NOT IN SOURCE")}.</li>
<li>Lying and sitting BP (orthostatic hypotension) ${r(2)}.</li>
</ul>
` },

{ id: "staging", title: "SCI daily care check", html: `<div class="calc" data-calc="scirehab"></div>` },

{ id: "manage", title: "Management", html: `
<h3>Prevent complications ${r(1)} ${r(2)}</h3>
<ul>
<li>Turn every 2 h; pressure-relieving mattress/cushion; skin inspection.</li>
<li>Chest physio, deep breathing, cough assist — prevent atelectasis and pneumonia.</li>
<li>DVT prevention ${P("vte-adult", "VTE")}; passive stretching against contractures.</li>
<li>Orthostatic hypotension: gradual tilt-table upright training; compression stockings, elastic bandage or abdominal binder.</li>
</ul>
<h3>Bladder and bowel ${r(1)}</h3>
<ul><li>Bladder programme with intermittent catheterisation; bowel regimen with timed stimulation using laxatives.</li></ul>
<h3>Spasticity and pain ${r(1)}</h3><ul><li>Oral baclofen or tizanidine; intrathecal baclofen if refractory; teach strategies for neurogenic pain.</li></ul>
<h3>Function ${r(1)}</h3>
<ul>
<li>Physio: strengthening, passive stretch, braces, walker or wheelchair; transfers.</li>
<li>OT: fine motor skills, adapted ADLs. Vocational and recreational therapy.</li>
<li>Emotional care against depression; involve family ${P("depression-adult", "Depression")}.</li>
</ul>
<h3>Autonomic dysreflexia — first aid ${LB.exp("NOT IN SOURCE READ")}</h3>
<ul><li>Sit upright, loosen tight clothing, check/empty bladder (catheter kinked?), check rectum for faeces, look for skin pressure; if BP stays very high, give a rapid-acting antihypertensive and get senior help.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
${tbl(["Drug", "Use"], [
["Baclofen (oral/intrathecal)", "Spasticity " + r(1)],
["Tizanidine", "Spasticity " + r(1)],
["Laxatives (timed)", "Bowel programme " + r(1)],
["Thromboprophylaxis", "Per VTE page " + P("vte-adult", "VTE")]
])}
` },

{ id: "populations", title: "Special groups", html: `<ul>
<li><b>Older adults:</b> falls are the commonest cause; osteoporotic spine injures at low impact ${r(1)}.</li>
<li><b>Children:</b> see Merck SCI in children ${LB.exp("NOT READ")}.</li>
<li><b>Women:</b> pregnancy after SCI needs specialist care (dysreflexia in labour) ${LB.exp("NOT IN SOURCE")}.</li>
</ul>` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "What to do"], [
["Tetraplegic patient: headache, BP 200/110, sweating above lesion", "Autonomic dysreflexia — sit up, check catheter/bladder, bowel, skin " + LB.exp("NOT IN SOURCE")],
["Sacral ulcer at home", "Offload completely, nutrition, wound care, cushion " + P("wounds", "Wounds")],
["Recurrent UTIs on catheter", "Review catheter technique, residuals " + P("uti-adult", "UTI")]
])}
` },

{ id: "complications", title: "Complications", html: `<p>Pressure ulcers, UTI, pneumonia/atelectasis, DVT/PE, contractures, spasticity, neurogenic pain, orthostatic hypotension, autonomic dysreflexia, depression ${r(1)} ${r(2)}.</p>` },

{ id: "followup", title: "Follow-up", html: `<ul><li>Lifelong: skin, bladder/kidneys, bowel, mood, equipment, work ${r(1)} ${LB.exp("SCHEDULE")}.</li></ul>` },

{ id: "images", title: "Images", html: `<p>No licensed image used.</p>` },

{ id: "flows", title: "Flowchart", html: `
${F.chart("After spinal cord injury", [F.s("Acute: immobilise, perfusion, surgery if needed"), F.a, F.s("Daily: turn 2-hourly, chest care, DVT prevention, stretching"), F.a, F.s("Bladder + bowel programmes"), F.a, F.s("Tilt table → sitting → wheelchair/walking aids"), F.a, F.e("Home, work, lifelong review")])}
` },

{ id: "pearls", title: "Pearls and pitfalls", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [
["Missing 2-hourly turns", "Pressure ulcer within hours", "Turning chart " + r(1)],
["Treating dysreflexia BP without checking the bladder", "Trigger persists", "Find the trigger first " + LB.exp("NOT IN SOURCE")],
["Forgetting mood", "Depression blocks rehab", "Emotional care " + r(1)]
])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Intern/MO", "How often should an immobile SCI patient be turned?", "Every 2 hours.")}
${qa("Intern/MO", "Main bladder method after SCI?", "Intermittent catheterisation.")}
${qa("Registrar", "Commonest trigger of autonomic dysreflexia?", "A full bladder (also bowel, skin pressure, pain).")}
${qa("Specialist", "Options for spasticity after SCI?", "Oral baclofen or tizanidine; intrathecal baclofen if oral fails.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Merck Manual Professional. Spinal trauma. Last updated Jan 2026. <a href="https://www.merckmanuals.com/professional/injuries-poisoning/spinal-trauma/spinal-trauma" target="_blank" rel="noopener">merckmanuals.com</a></li>
<li id="ref-2">Merck Manual Professional. Rehabilitation for other disorders (spinal cord injury). Last updated Dec 2025.</li>
</ol>
` },

{ id: "qc", title: "Quality check and review status", html: `${tbl(["Check", "Result", "Note"], [["Merck spinal trauma + rehab", "<span class='pass'>Read</span>", "2025–2026"], ["Autonomic dysreflexia first aid", "<span class='unv'>Not read</span>", "Marked"], ["Second guideline", "<span class='unv'>Not read</span>", "Merck only"]], "qc")}` }
]
});
})();
