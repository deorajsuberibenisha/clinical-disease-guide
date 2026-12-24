/* Swollen optic discs (papilloedema): approach — NEW (batch N-353, 22 Dec 2026). Related: idiopathic-intracranial-hypertension, optic-disc-drusen, optic-neuritis, ischaemic-optic-neuropathy, cerebral-venous-thrombosis, brain-tumour-adult, hypertensive-emergency, hypertensive-retinopathy, headache-adult, csf-interpretation. Sources (search summaries): Stanford Neuro-ophthalmology "ED evaluation of bilateral disc edema" (BP first; true vs pseudo-oedema; imaging then LP; SVP absence does not exclude raised ICP); Sydney Eye Hospital/Eye and Ear Bilateral Optic Disc Swelling CPG (MRI + MRV brain/orbits with contrast within 24 h); AAO EyeWiki Papilledema (MRI/MRV optimal; drusen tools — B-scan, OCT, autofluorescence, FA); MSD/Merck Manual (almost always bilateral; LP only after imaging excludes mass); Cleveland Clinic. Visual assessment, same-day referral recalled, marked. Calculator: discswellcalc. */
registerPage({
id: "papilloedema-approach",
title: "Swollen optic discs (papilloedema): approach",
subtitle: "Papilloedema is disc swelling from raised intracranial pressure and is almost always bilateral. Other causes of disc swelling are optic neuritis, ischaemic optic neuropathy and malignant hypertension. Pseudopapilloedema (drusen, crowded discs) is the main mimic (via search summary). Pathway (via search summary): Check blood pressure; Confirm true swelling (OCT, B-scan for drusen); Urgent MRI with MRV within 24 hours (or CT/CTV) to exclude a mass or venous sinus thrombosis; Then lumbar puncture for opening pressure and CSF; Venous pulsations do not exclude raised pressure; Recalled: check visual fields and acuity, and refer the same day.",
age: "All ages", specs: ["eye","neuro","emerg"],
keywords: ["papilloedema","optic disc swelling","raised intracranial pressure","pseudopapilloedema","optic disc drusen","MRI MRV","cerebral venous sinus thrombosis","lumbar puncture opening pressure","idiopathic intracranial hypertension","malignant hypertension","OCT optic nerve","visual field"],
related: ["idiopathic-intracranial-hypertension","optic-disc-drusen","optic-neuritis","ischaemic-optic-neuropathy","cerebral-venous-thrombosis","brain-tumour-adult","hypertensive-emergency","hypertensive-retinopathy","headache-adult","csf-interpretation"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bilateral swollen optic discs are papilloedema until proven otherwise: check blood pressure (malignant hypertension), test acuity and fields, confirm true swelling versus drusen or crowded discs (OCT, ultrasound), arrange same-day MRI brain with venography (CT/CT venogram if MRI unavailable) to exclude a mass or venous sinus thrombosis, and only then perform lumbar puncture with opening pressure — a unilateral swollen disc suggests optic neuritis or ischaemic optic neuropathy instead.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Bilateral</h4><p>Raised ICP.</p></div>
<div><h4>First</h4><p>BP.</p></div>
<div><h4>Mimic</h4><p>Drusen.</p></div>
<div><h4>Image</h4><p>MRI + MRV.</p></div>
<div><h4>Then</h4><p>LP pressure.</p></div>
<div><h4>Unilateral</h4><p>Neuritis, NAION.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, MRI is limited to referral centres; CT with venography at JDWNRH and urgent ophthalmology review are the practical first steps ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Sight- and life-threatening sign (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Raised ICP impairs axoplasmic flow at the optic nerve head.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>CT vs MRI first.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Headache, transient visual obscurations, pulsatile tinnitus, diplopia (VI palsy).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Drusen, crowded discs, optic neuritis, NAION, hypertensive retinopathy, infiltration.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BP, acuity, fields, OCT, B-scan; MRI/MRV; LP opening pressure, CSF.</li></ul>
` },

{ id: "staging", title: "Disc swelling tool", html: `
<p>Enter findings: the tool suggests the pathway.</p>
<div class="calc" data-calc="discswellcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; protect vision.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("acetazolamide")} for IIH after investigation (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: tumours, sinus thrombosis; drusen common.</li><li>Pregnancy: CVT and IIH.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BP > 180/120 + disc swelling", "Hypertensive emergency"],["Fever, neck stiffness", "Meningitis — imaging then LP"],["Rapid vision loss", "Emergency neuro-ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent visual loss, herniation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Visual fields and OCT serially.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Swollen discs", [F.s("BP, acuity, fields"), F.a, F.d("True bilateral swelling?"), F.b([["Yes", F.e("Urgent MRI/MRV → LP")], ["No", F.e("Drusen/unilateral pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["LP before imaging", "Herniation", "Image first"],["Missing BP", "Missed emergency", "Measure"],["SVP reassurance", "False", "Image anyway"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Papilloedema laterality?", "Bilateral.")}
${qa("Intern/MO", "First measurement?", "Blood pressure.")}
${qa("Specialist", "Imaging?", "MRI with MRV.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Stanford bilateral disc oedema ED (via search summary). <a href="https://neuro-ophthalmology.stanford.edu/2016/10/neuro-ophthalmology-question-of-the-week-emergency-department-evaluation-of-bilateral-disc-edema" target="_blank" rel="noopener">Stanford</a></li>
<li id="ref-2">Bilateral optic disc swelling CPG (via search summary). <a href="https://eyeandear.org.au/wp-content/uploads/2021/11/Bilateral-Optic-Disc-Swelling-Clinical-Practice-Guideline.pdf" target="_blank" rel="noopener">Eye and Ear</a></li>
<li id="ref-3">EyeWiki papilledema (via search summary). <a href="https://eyewiki.aao.org/Papilledema" target="_blank" rel="noopener">AAO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pathway", "<span class='warn'>Search summary</span>", "CPG/EyeWiki"],["Visual assessment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "discswellcalc"]], "qc")}
` }
]
});
