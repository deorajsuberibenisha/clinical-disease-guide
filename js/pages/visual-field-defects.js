/* Visual field defects: localisation and assessment — NEW (batch N-262, 22 Dec 2026). Related: stroke-adult, stroke-rehab, pituitary-disorders, idiopathic-intracranial-hypertension, glaucoma, optic-neuritis, sudden-vision-loss, driving-medical-fitness, craniopharyngioma, ischaemic-optic-neuropathy. Sources: no search run for this topic this batch — content recalled from standard neuro-ophthalmology texts (Walsh &amp; Hoyt; Miller &amp; Newman), Royal College of Ophthalmologists and DVLA visual standards for driving (120° horizontal, no significant defect within 20° of fixation), stroke rehabilitation guidance (RCP National Clinical Guideline for Stroke 2023: visual field loss), marked. Calculator: fieldcalc. */
registerPage({
id: "visual-field-defects",
title: "Visual field defects: localisation and assessment",
subtitle: "The pattern of field loss localises the lesion along the visual pathway. Test by confrontation (each eye separately, 4 quadrants, red target for central defects) and confirm with perimetry (Humphrey or Goldmann). Patterns: Monocular loss or central scotoma: retina or optic nerve (optic neuritis, ischaemic optic neuropathy, glaucoma: arcuate or nasal step, compression). Relative afferent pupillary defect (RAPD) present; Altitudinal defect (upper or lower half): anterior ischaemic optic neuropathy (AION), branch retinal artery occlusion; Bitemporal hemianopia: optic chiasm (pituitary adenoma: upper quadrants first; craniopharyngioma: lower first; meningioma, aneurysm); Junctional scotoma (central loss in one eye plus a superotemporal defect in the other): lesion at the junction of optic nerve and chiasm; Homonymous hemianopia: behind the chiasm (optic tract, radiation or occipital cortex). Stroke is the commonest cause; also tumour and trauma. Macular sparing suggests occipital (PCA) stroke; incongruous defects suggest the optic tract; Superior homonymous quadrantanopia (\"pie in the sky\"): temporal lobe (Meyer's loop); Inferior homonymous quadrantanopia (\"pie on the floor\"): parietal lobe; Enlarged blind spot: papilloedema (IIH); Constricted (\"tunnel\") fields: glaucoma (advanced), retinitis pigmentosa, vigabatrin, functional (tubular fields that do not widen with distance); Assess: visual acuity, colour vision (Ishihara: optic nerve), pupils (RAPD), fundoscopy (disc swelling, pallor, cupping), full neurological examination; imaging (MRI brain and orbits) for chiasmal or retrochiasmal defects; urgent stroke pathway if sudden homonymous hemianopia. Practical impact: homonymous hemianopia usually bars driving (UK DVLA, most countries: need 120° horizontal field); rehabilitation (scanning training, prisms); falls risk; reading difficulty.",
age: "All ages", specs: ["eye","neuro"],
keywords: ["visual field defects","bitemporal hemianopia pituitary","homonymous hemianopia stroke","quadrantanopia pie in the sky","altitudinal field defect","central scotoma optic neuritis","junctional scotoma","confrontation visual fields","Humphrey perimetry","RAPD","tunnel vision","driving visual field standard"],
related: ["stroke-adult","stroke-rehab","pituitary-disorders","idiopathic-intracranial-hypertension","glaucoma","optic-neuritis","sudden-vision-loss","driving-medical-fitness","craniopharyngioma","ischaemic-optic-neuropathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Field pattern localises the lesion: one eye = retina/optic nerve (RAPD); bitemporal = chiasm (pituitary); homonymous = behind the chiasm (stroke, tumour) — superior quadrant temporal, inferior parietal; enlarged blind spot = papilloedema; confirm with perimetry, image chiasmal/retrochiasmal defects, treat sudden homonymous loss as stroke, and advise on driving.${r(1,2,3)}</p>
<div class="glance">
<div><h4>One eye</h4><p>Nerve/retina.</p></div>
<div><h4>Bitemporal</h4><p>Chiasm.</p></div>
<div><h4>Homonymous</h4><p>Post-chiasm.</p></div>
<div><h4>Upper quadrant</h4><p>Temporal.</p></div>
<div><h4>Lower quadrant</h4><p>Parietal.</p></div>
<div><h4>Blind spot</h4><p>Papilloedema.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Automated perimetry is available at JDWNRH and regional eye units; confrontation testing at district hospitals can detect bitemporal and homonymous defects — refer for MRI; field loss affects driving licence fitness under RSTA rules ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Simple bedside tests localise serious disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Nasal retinal fibres cross at the chiasm; retrochiasmal lesions give homonymous loss.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Driving field standards by country.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bumping into objects, reading difficulty, unnoticed loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Neglect (parietal), functional loss, poor cooperation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Perimetry, OCT, MRI; pituitary hormones if chiasmal.</li></ul>
` },

{ id: "staging", title: "Visual field localisation tool", html: `
<p>Select the pattern: the tool localises the lesion and suggests tests.</p>
<div class="calc" data-calc="fieldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; rehabilitation; driving advice.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cause-specific (e.g. ${dr("methylprednisolone")} for optic neuritis, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: rarely report loss — test if headache/growth failure (craniopharyngioma).</li><li>Pregnancy: pituitary apoplexy, lymphocytic hypophysitis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bitemporal loss, headache, galactorrhoea", "Pituitary MRI, prolactin"],["Sudden right homonymous hemianopia", "Stroke pathway"],["Inferior altitudinal loss, age 70, jaw claudication", "GCA — ESR, steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Falls, accidents, loss of driving and independence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial fields for pituitary/glaucoma; rehab.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Field defect", [F.s("Each eye separately"), F.a, F.d("Respects vertical midline in both eyes?"), F.b([["Yes", F.e("Chiasmal/retrochiasmal → MRI")], ["No", F.e("Retina/optic nerve → eye exam")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing both eyes together", "Miss bitemporal loss", "One eye at a time"],["Ignoring macular sparing", "Wrong localisation", "Note pattern"],["No driving advice", "Accidents", "Advise and document"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Bitemporal hemianopia site?", "Optic chiasm.")}
${qa("Intern/MO", "Pie in the sky?", "Temporal lobe.")}
${qa("Specialist", "Junctional scotoma site?", "Optic nerve–chiasm junction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Visual field defects review (recalled, not searched). <a href="https://www.ncbi.nlm.nih.gov/books/NBK562314/" target="_blank" rel="noopener">StatPearls</a></li>
<li id="ref-2">DVLA. Visual disorders: assessing fitness to drive (recalled). <a href="https://www.gov.uk/guidance/visual-disorders-assessing-fitness-to-drive" target="_blank" rel="noopener">GOV.UK</a></li>
<li id="ref-3">RCP National Clinical Guideline for Stroke (2023) (recalled). <a href="https://www.strokeguideline.org/" target="_blank" rel="noopener">ICSWP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Patterns, localisation, driving", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "fieldcalc"]], "qc")}
` }
]
});
