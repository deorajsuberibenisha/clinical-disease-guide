/* Diplopia (double vision): approach — NEW (batch N-239, 22 Dec 2026). Related: ocular-motor-palsies, thyroid-eye-disease, myasthenia-adult, ms-adult, stroke-adult, idiopathic-intracranial-hypertension, sah-adult, giant-cell-arteritis, diabetic-neuropathy, botulism. Sources (search summaries): AAO EyeWiki Basic approach to diplopia: monocular persists with either eye covered, refractive cause improves with pinhole; binocular resolves with either eye closed; cover-uncover test for tropia; pupil-involving third nerve palsy may occur with PComm aneurysm/SAH; VUMC: complete CN3 palsy with dilated pupil needs immediate CTA; pupil-sparing suggests ischaemia; MSD Manual diplopia: image immediately if infection, aneurysm or stroke suggested; isolated pupil-sparing single nerve palsy in older patients with microvascular risk may resolve spontaneously; sixth nerve palsy in diabetes likely ischaemic; intermittent diplopia → consider myasthenia or MS; thyroid infiltrative ophthalmopathy. Papilloedema with sixth nerve palsy, 3-month resolution, GCA, Wernicke, other causes recalled, marked. Calculator: diplcalc. */
registerPage({
id: "diplopia-approach",
title: "Diplopia (double vision): approach",
subtitle: "Diplopia is double vision. First decide whether it is monocular or binocular. Monocular diplopia persists with the other eye covered and often improves with a pinhole. Causes include refractive error, cataract, corneal disease and dry eye. This is not neurological: refer to optometry or ophthalmology. Binocular diplopia disappears when either eye is covered and reflects misalignment. Assess horizontal versus vertical, worse at distance or near, direction of gaze, pupils, ptosis, proptosis, fatigability, and other neurological signs. Causes: Third nerve palsy: down-and-out eye, ptosis. A dilated pupil means compression (posterior communicating aneurysm): EMERGENCY CTA or MRA. Pupil-sparing palsy in an older person with vascular risk is often microvascular; Fourth nerve palsy: vertical diplopia, head tilt; often trauma; Sixth nerve palsy: horizontal diplopia worse at distance and on lateral gaze. Consider raised ICP (check for papilloedema; it is a false localising sign), microvascular disease or a cavernous sinus lesion; Myasthenia gravis: variable, fatigable, with ptosis; pupils always normal; Thyroid eye disease: proptosis, lid retraction, restricted up-gaze; Internuclear ophthalmoplegia (MS, stroke); Orbital fracture, orbital cellulitis; Giant cell arteritis (age over 50, headache, jaw claudication: ESR or CRP); Wernicke encephalopathy (thiamine), botulism, Miller Fisher syndrome, cavernous sinus thrombosis, pituitary apoplexy; Urgent imaging: pupil-involving third nerve palsy, multiple cranial nerves, papilloedema, other neurological signs, age under 50, pain, or no improvement. Isolated pupil-sparing microvascular palsies (diabetes, hypertension) usually resolve within 3 months. Treat with risk-factor control, observation, and occlusion or prisms for symptoms. Image if not improving.",
age: "Adults", specs: ["eye","neuro","emerg"],
keywords: ["diplopia","double vision","monocular vs binocular diplopia","third nerve palsy pupil involving aneurysm","posterior communicating artery aneurysm","sixth nerve palsy raised intracranial pressure","fourth nerve palsy head tilt","microvascular cranial nerve palsy","myasthenia ocular","thyroid eye disease diplopia","internuclear ophthalmoplegia","giant cell arteritis diplopia"],
related: ["ocular-motor-palsies","thyroid-eye-disease","myasthenia-adult","ms-adult","stroke-adult","idiopathic-intracranial-hypertension","sah-adult","giant-cell-arteritis","diabetic-neuropathy","botulism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Cover one eye: monocular (persists) = eye problem; binocular (resolves) = misalignment; pupil-involving third nerve palsy = aneurysm until proven otherwise — CTA now; sixth nerve palsy — check for papilloedema; fatigable with normal pupils = myasthenia; isolated pupil-sparing palsy in a vascular-risk patient usually recovers in 3 months.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cover test</h4><p>Mono vs bino.</p></div>
<div><h4>CN3 + pupil</h4><p>CTA now.</p></div>
<div><h4>CN6</h4><p>Check fundi.</p></div>
<div><h4>Fatigable</h4><p>Myasthenia.</p></div>
<div><h4>Proptosis</h4><p>Thyroid eye.</p></div>
<div><h4>Microvascular</h4><p>3 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Diabetes- and hypertension-related microvascular palsies are common; CT angiography is available at JDWNRH — refer a pupil-involving third nerve palsy immediately; consider Wernicke in alcohol use (give thiamine) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Most cases are benign but a few are emergencies ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Misalignment from nerve, junction, muscle or orbital disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Imaging all isolated palsies vs observing older vascular patients.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Direction, distance/near, variability, pain, ptosis, pupils.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cranial nerve palsies, myasthenia, thyroid eye disease, INO, orbital disease, decompensated phoria.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, BP, ESR/CRP if &gt; 50, TFT, AChR antibodies.</li><li>CTA/MRI by red flags.</li></ul>
` },

{ id: "staging", title: "Diplopia tool", html: `
<p>Tick features: the tool suggests localisation and urgency.</p>
<div class="calc" data-calc="diplcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat cause; urgent imaging for red flags.${r(2,3)}</li><li>Occlusion/prisms symptomatically.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("thiamine")} (Wernicke); pyridostigmine (myasthenia); ${dr("prednisolone")} (GCA, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: always image.</li><li>Diabetes: microvascular common.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Painful ptosis, dilated pupil", "Emergency CTA — PComm aneurysm"],["Headache, papilloedema, bilateral CN6", "Raised ICP — urgent imaging"],["Age 72, jaw claudication, diplopia", "GCA — ESR/CRP, steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>SAH, vision loss (GCA), persistent diplopia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review microvascular palsy at 4–12 weeks; image if not improving.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Double vision", [F.s("Cover one eye"), F.a, F.d("Binocular?"), F.b([["Yes", F.e("Localise; red flags → imaging")], ["No", F.e("Monocular: ophthalmology")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling CN3 with pupil as diabetic", "Aneurysm rupture", "CTA"],["Not checking fundi", "Missed raised ICP", "Fundoscopy"],["Forgetting GCA", "Blindness", "ESR/CRP &gt; 50"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Monocular diplopia cause?", "Refractive/ocular, e.g. cataract.")}
${qa("Intern/MO", "Emergency pattern?", "Pupil-involving third nerve palsy.")}
${qa("Specialist", "Myasthenia pupil?", "Always spared.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">AAO EyeWiki. Basic approach to diplopia (via search summary). <a href="https://eyewiki.aao.org/Basic_Approach_to_Diplopia" target="_blank" rel="noopener">EyeWiki</a></li>
<li id="ref-2">VUMC. Approach to double vision (via search summary). <a href="https://vimbook.vumc.org/ophthalmology/approach-double-vision" target="_blank" rel="noopener">VUMC</a></li>
<li id="ref-3">MSD Manual. Diplopia (via search summary). <a href="https://www.msdmanuals.com/professional/eye-disorders/symptoms-of-ophthalmic-disorders/diplopia" target="_blank" rel="noopener">MSD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Mono/binocular, CN3 pupil, imaging triggers", "<span class='warn'>Search summary</span>", "EyeWiki/MSD"],["Papilloedema, 3-month recovery, other causes", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "diplcalc"]], "qc")}
` }
]
});
