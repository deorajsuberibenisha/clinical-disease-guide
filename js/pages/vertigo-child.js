/* Vertigo and dizziness in children — NEW (batch N-136, 16 Dec 2026). Related: vertigo-adult, headache-child, otitis-child, epilepsy-child, syncope-child, brain-tumour-adult. Sources (search summaries): PMC12863801 single-centre study 2026 (BPVC 71% under 5, vestibular migraine 19%), PMC8623325 update, PMC9327316, PMC9506299, PMC11259007 (BPVC and vestibular migraine leading causes < 10; adolescents vestibular migraine; labyrinthitis; vertiginous epilepsy 8.7× more often in children, staring distinguishing; detailed history and neurological status; young children present as restlessness/nystagmus), ENT bulletin 2022 (BPPV 15–20%, after trauma; orthostasis; audiometry and vestibular tests with developmental delay or hearing loss). Marked: posterior fossa red flags, treatment (expert). No image used. */
registerPage({
id: "vertigo-child",
title: "Dizziness and vertigo in children",
subtitle: "Spinning spells in young children are usually benign paroxysmal vertigo of childhood, an early form of migraine; in teenagers, vestibular migraine. Ear infections, head injury and standing up quickly also cause dizziness. Morning vomiting, worsening headache, unsteady walking or abnormal neurology need urgent imaging.",
age: "Children", specs: ["paeds","ent","neuro"],
keywords: ["vertigo child","dizziness child","benign paroxysmal vertigo of childhood","vestibular migraine child","BPPV child","labyrinthitis child"],
related: ["vertigo-adult","headache-child","otitis-child","epilepsy-child","syncope-child","brain-tumour-adult"],
updated: "16 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Benign paroxysmal vertigo of childhood is commonest under 5; <b>vestibular migraine</b> in older children and teenagers (reviews).${r(1)} Consider labyrinthitis, BPPV after head injury, orthostasis and vertiginous epilepsy (staring); history and neurological exam are key (reviews).${r(1)}</p>
<div class="glance">
<div><h4>< 5 years</h4><p>BPVC.</p></div>
<div><h4>Teens</h4><p>Migraine.</p></div>
<div><h4>Ear</h4><p>Labyrinthitis.</p></div>
<div><h4>Trauma</h4><p>BPPV.</p></div>
<div><h4>Staring</h4><p>Epilepsy?</p></div>
<div><h4>Red flags</h4><p>MRI.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Middle-ear infections are common in Bhutanese children — examine the ears ${LB.loc()}. MRI is at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes (reviews)", html: `
${tbl(["Cause", "Clue"], [["BPVC", "Brief spells, well, < 5"],["Vestibular migraine", "Headache, light sensitivity, family history"],["Labyrinthitis", "Ear infection, days"],["BPPV", "Positional, after trauma"],["Orthostatic", "On standing"],["Epilepsy", "Staring"]])}
` },

{ id: "patho", title: "Migraine link", html: `
<p>BPVC is considered a migraine precursor ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Investigations", html: `
<p>Usually clinical; tests guided by red flags ${LB.exp()}.</p>
` },

{ id: "presentation", title: "History (reviews)", html: `
<ul><li>Duration, triggers, headache, hearing, trauma; young children may only appear restless or show nystagmus.</li></ul>
` },

{ id: "ddx", title: "Red flags", html: `
${tbl(["Feature", "Think"], [["Morning vomiting, ataxia, headache", "Posterior fossa tumour"],["Fever, neck stiffness", "Meningitis"],["Staring/jerks", "Epilepsy"]])}<p>${LB.exp()}</p>
` },

{ id: "invest", title: "Investigations", html: `
<p>Audiometry if hearing concern (ENT); EEG if staring; MRI for red flags ${LB.exp()}.</p>
` },

{ id: "staging", title: "Childhood vertigo tool", html: `
<p>Choose pattern and tick features: the tool suggests the cause (reviews).</p>
<div class="calc" data-calc="vertchild"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>BPVC: reassure (reviews).</li><li>Migraine: lifestyle, ${dr("ibuprofen")}, ${dr("ondansetron")} ${LB.exp()}.</li><li>BPPV: repositioning (ENT).</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>Avoid long-term vestibular sedatives ${LB.exp()}.</p>
` },

{ id: "populations", title: "Adolescents", html: `
<p>Vestibular migraine predominates (reviews).</p>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation","Approach"], [
["3-year-old suddenly frightened, can't stand, fine in minutes", "BPVC"],
["Teen with dizziness and headaches, family migraine", "Vestibular migraine"],
["Morning vomiting, unsteady", "MRI"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, school absence ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review if pattern changes ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with dizziness", [F.s("Red flags?"), F.a, F.b([["Yes", F.e("MRI/neurology")], ["No", F.e("Pattern: BPVC, migraine, ear, BPPV")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake","Why harmful","Prevention"], [
["Missing ear exam", "Labyrinthitis", "Otoscope"],
["Ignoring staring spells", "Epilepsy", "EEG"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause under 5?", "BPVC (reviews).")}
${qa("Intern/MO", "Adolescents?", "Vestibular migraine.")}
${qa("Specialist", "Epilepsy clue?", "Staring (review).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Paediatric vertigo reviews: PMC12863801; PMC8623325; PMC9327316; PMC11259007; ENT Bulletin 2022 — via search summaries.</li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check","Result","Note"], [
["Reviews", "<span class='warn'>Search summaries</span>", "Causes"],
["Red flags, treatment", "<span class='warn'>Expert</span>", "Marked"],
["Calculator", "<span class='pass'>Tested</span>", "vertchild"]], "qc")}
` }
]
});
