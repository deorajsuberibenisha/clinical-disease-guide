/* Spinal dural arteriovenous fistula — NEW (batch N-312, 22 Dec 2026). Related: dural-arteriovenous-fistula, spinal-cord-infarction, cervical-spondylotic-myelopathy, cord-compression-adult, spinal-cord-tumours, cerebral-avm, mnd-adult, gbs-adult, stroke-adult, primary-angiitis-cns. Sources (search summaries): SDAVF reviews (PMC10969075, PMC10516273 — progressive myelopathy mistaken for stenosis; multisegmental T2 + flow voids pathognomonic; flow voids may be absent; spinal angiography definitive; surgery treatment of choice or embolisation); 22-year series (MRI changes post-treatment do not predict outcome); ASIA-MS study (Spinal Cord Ser Cases 2017). Epidemiology, symptom pattern, steroid harm, outcomes recalled, marked. Calculator: sdavfcalc. */
registerPage({
id: "spinal-dural-avf",
title: "Spinal dural arteriovenous fistula",
subtitle: "The commonest spinal vascular malformation: a fistula in the dural sleeve of a nerve root that drains into the perimedullary veins, causing venous hypertension and congestive myelopathy (recalled). Typical patient (recalled): a man aged 50–70 with slowly progressive, often stepwise, leg weakness, sensory disturbance, sphincter dysfunction and erectile dysfunction, worse with exercise or posture. It is frequently mistaken for spinal stenosis or neuropathy (via search summary), and diagnosis is often delayed by more than a year. Imaging (via search summary): T2 cord hyperintensity over several segments, often conus, with perimedullary flow voids. Flow voids may be subtle or absent. Spinal angiography confirms and localises. Treatment (via search summary): close the fistula by microsurgical disconnection of the draining vein (often preferred, definitive) or endovascular embolisation. MRI change after treatment does not predict outcome. Recalled: corticosteroids can acutely worsen myelopathy and should be avoided; gait improves in about two-thirds; outcome depends on pretreatment disability.",
age: "Older men (50–70)", specs: ["neuro","nsurg"],
keywords: ["spinal dural arteriovenous fistula","congestive venous myelopathy","progressive leg weakness older man","T2 cord oedema flow voids","perimedullary dilated veins","spinal angiography fistula","Foix-Alajouanine syndrome","misdiagnosed lumbar stenosis","steroids worsen myelopathy","microsurgical disconnection draining vein","embolisation spinal fistula","sphincter erectile dysfunction myelopathy"],
related: ["dural-arteriovenous-fistula","spinal-cord-infarction","cervical-spondylotic-myelopathy","cord-compression-adult","spinal-cord-tumours","cerebral-avm","mnd-adult","gbs-adult","stroke-adult","primary-angiitis-cns"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An older man with slowly progressive leg weakness, numbness and bladder/erectile dysfunction, and long-segment T2 cord swelling with dilated surface veins on MRI, has a spinal dural AV fistula until proven otherwise — avoid steroids, get catheter spinal angiography, and close the fistula promptly (surgery or embolisation), since outcome depends on disability at treatment.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Men 50–70.</p></div>
<div><h4>Course</h4><p>Progressive myelopathy.</p></div>
<div><h4>MRI</h4><p>T2 cord + flow voids.</p></div>
<div><h4>Confirm</h4><p>Spinal angiography.</p></div>
<div><h4>Rx</h4><p>Surgery/embolisation.</p></div>
<div><h4>Avoid</h4><p>Steroids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI at JDWNRH can suggest SDAVF; catheter spinal angiography and treatment require referral abroad — avoid empirical steroids for 'transverse myelitis' in older men ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~5–10 per million/year (recalled); treatable cause of myelopathy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arteriovenous shunt → venous hypertension → reduced cord perfusion → oedema → ischaemia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surgery vs embolisation first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Leg weakness, sensory level, claudication-like symptoms, sphincter dysfunction.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Spinal stenosis, transverse myelitis, cord tumour, MND, B12 deficiency.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI spine with contrast/MRA, catheter spinal angiography, B12.</li></ul>
` },

{ id: "staging", title: "SDAVF tool", html: `
<p>Enter findings: the tool estimates likelihood.</p>
<div class="calc" data-calc="sdavfcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Fistula closure; rehabilitation.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying drugs; avoid steroids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-steroid deterioration: think SDAVF.</li><li>Post-lumbar surgery: misattributed symptoms.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["'Transverse myelitis' worse after steroids", "Spinal angiography"],["MRI oedema, no flow voids", "MRA/angiography anyway"],["Recurrence after embolisation", "Surgical disconnection"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Paraplegia, incontinence, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Clinical + angiographic confirmation of closure.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Progressive myelopathy, older man", [F.s("MRI: T2 cord + flow voids?"), F.a, F.d("Suggestive?"), F.b([["Yes", F.e("Spinal angiography → closure")], ["No", F.e("Other myelopathy work-up")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids for 'myelitis'", "Worsening", "Consider SDAVF"],["Blaming lumbar stenosis", "Delay", "Cord MRI"],["No angiography when MRI subtle", "Missed fistula", "Angiography"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical patient?", "Older man.")}
${qa("Intern/MO", "MRI signs?", "T2 cord oedema + flow voids.")}
${qa("Specialist", "Drug to avoid?", "Corticosteroids.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">SDAVF review 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10969075/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">SDAVF imaging review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10516273/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">SDAVF outcomes (via search summary). <a href="https://www.nature.com/articles/scsandc201724" target="_blank" rel="noopener">Nature</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["MRI, angiography, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Epidemiology, steroids", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "sdavfcalc"]], "qc")}
` }
]
});
