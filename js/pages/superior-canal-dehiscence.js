/* Superior semicircular canal dehiscence syndrome — NEW (batch N-390, 22 Dec 2026). Related: hearing-loss, otosclerosis, tinnitus, hyperacusis-misophonia, vertigo-adult, dizziness-approach, eardrum-perforation-barotrauma, vestibular-migraine, meniere-disease, sudden-sensorineural-hearing-loss. Sources (search summaries): Ward et al., Superior canal dehiscence syndrome: lessons from the first 20 years, Front Neurol 2017 (PubMed 28503164); Bárány Society consensus criteria, J Vestib Res (VES-200004); PMC3578588, PMC5408023, PMC9249274 reviews (symptoms, CT overcall, VEMP, surgery); J Neurol Surg B 2012 (middle fossa plugging series). Mechanism, age, tuning fork and reflex findings, conservative measures recalled, marked. Calculator: scdcalc. */
registerPage({
id: "superior-canal-dehiscence",
title: "Superior semicircular canal dehiscence syndrome",
subtitle: "Bárány Society consensus and reviews (via search summary): symptoms — autophony, inner-ear conductive hearing loss, Hennebert sign, sound-induced vertigo (Tullio phenomenon), bone-conducted sound hypersensitivity, pulsatile tinnitus, hearing own eye movements; diagnosis needs at least one third-window symptom plus physiological evidence (negative low-frequency bone thresholds or enhanced VEMPs) and high-resolution CT with reformats in the canal plane showing dehiscence; CT can overcall; surgery (plugging/resurfacing via middle fossa or transmastoid) only for disabling symptoms; middle fossa plugging relieved autophony and dizziness. Recalled: thin or absent bone over superior canal creates a third mobile window; usually presents in middle age, may be bilateral; often misdiagnosed as otosclerosis or patulous Eustachian tube; tuning fork — Weber to affected ear, bone conduction better than air at low frequencies; acoustic reflexes preserved (absent in otosclerosis); cervical VEMP low threshold, ocular VEMP high amplitude; conservative — reassurance, avoid triggers, ear plugs, treat migraine; avoid stapes surgery; risks of surgery — hearing loss, dizziness.",
age: "Adults (usually 30–60 years); occasionally children", specs: ["ent","neuro"],
keywords: ["superior canal dehiscence","scds","third window","autophony","hearing my eyeballs move","tullio phenomenon","sound induced vertigo","hennebert sign","hearing own heartbeat","semicircular canal dehiscence"],
related: ["hearing-loss","otosclerosis","tinnitus","hyperacusis-misophonia","vertigo-adult","dizziness-approach","eardrum-perforation-barotrauma","vestibular-migraine","meniere-disease","sudden-sensorineural-hearing-loss"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hearing your own voice, footsteps, heartbeat or even eye movements loudly in one ear (autophony), dizziness with loud sounds or straining, and an apparent conductive hearing loss with normal ear drums suggests superior canal dehiscence — a thin or missing bone over the inner-ear canal; confirm with audiometry (bone conduction better than normal), VEMP testing and fine-cut CT, avoid mistaking it for otosclerosis, and reserve surgical plugging for disabling symptoms.${r(1,2)}</p>
<div class="glance">
<div><h4>Hear</h4><p>Own voice, eyes.</p></div>
<div><h4>Dizzy</h4><p>Loud sound, strain.</p></div>
<div><h4>Audio</h4><p>Low-freq air-bone gap.</p></div>
<div><h4>VEMP</h4><p>Enhanced.</p></div>
<div><h4>CT</h4><p>Canal-plane cuts.</p></div>
<div><h4>Treat</h4><p>Plug if disabling.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients with autophony or sound-induced dizziness can be assessed with audiometry by ENT at JDWNRH; high-resolution temporal bone CT is available at JDWNRH, but VEMP testing and surgery usually need referral abroad through the government referral system ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Radiological dehiscence is found in a few percent of temporal bones, but only some people have symptoms (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A gap in the bone over the superior canal creates a "third mobile window": sound and pressure energy escapes into the vestibular system (vertigo, nystagmus in the canal plane) and bone-conducted sound is enhanced (autophony, hearing internal body sounds), while air-conducted sound is partly shunted (apparent conductive loss).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>CT can overcall dehiscence; symptoms can occur with very thin but intact bone, so diagnosis relies on symptoms plus physiological tests, not CT alone.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Autophony; hearing footsteps, heartbeat, chewing or eye movements.</li><li>Sound-induced (Tullio) or pressure-induced (Hennebert, Valsalva, nose-blowing) vertigo or oscillopsia.</li><li>Ear fullness, pulsatile tinnitus, chronic imbalance; brain fog and migraine often coexist.</li><li>Weber lateralises to affected ear; tuning fork heard on ankle or knee.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Otosclerosis", "Absent acoustic reflexes, no vestibular symptoms; VEMP reduced"],["Patulous Eustachian tube", "Autophony of breathing, better lying down"],["Ménière disease", "Episodic vertigo with fluctuating sensorineural loss"],["Perilymph fistula", "After barotrauma or surgery"],["Vestibular migraine", "Headache features, normal CT/VEMP"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pure-tone audiometry: low-frequency air-bone gap with bone thresholds better than 0 dB; acoustic reflexes present.</li><li>Cervical VEMP: low thresholds; ocular VEMP: large amplitudes.</li><li>High-resolution temporal bone CT with reconstructions in Pöschl and Stenvers planes.</li><li>Eye movement recording during sound or pressure.</li></ul>
` },

{ id: "staging", title: "SCD tool", html: `
<p>Enter test results: the tool checks the diagnostic criteria and suggests next steps.</p>
<div class="calc" data-calc="scdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Explain the condition; avoid triggers (loud noise, straining, heavy lifting); ear plugs; treat coexisting migraine.${r(1,2)}</li><li>Surgery for disabling symptoms: plugging or resurfacing of the canal via middle fossa or transmastoid approach (best relief for autophony and sound-induced dizziness).</li><li>Round window reinforcement is used by some centres.</li><li>Never perform stapes surgery for presumed otosclerosis without excluding SCD.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treats the dehiscence; migraine preventives help when migraine coexists; vestibular sedatives only briefly.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bilateral dehiscence: operate on the worse side first; risk of bilateral vestibular loss.</li><li>Children: thin bone may be developmental; observe.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Conductive loss with normal drum, planned stapedotomy", "Check acoustic reflexes and CT first"],["CT shows dehiscence but no symptoms", "No treatment; reassure"],["Symptoms persist after surgery", "Check other side, migraine, incomplete plug"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disabling dizziness, social withdrawal; surgical sensorineural hearing loss, post-operative imbalance, CSF leak (middle fossa).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>ENT review with audiometry; after surgery, vestibular rehabilitation.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Autophony or sound-induced vertigo", [F.s("Audiometry, reflexes"), F.a, F.d("Low-frequency gap with present reflexes?"), F.b([["Yes", F.e("VEMP + canal-plane CT")], ["No", F.e("Consider other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it otosclerosis", "Useless stapes surgery", "Acoustic reflexes, VEMP, CT"],["Diagnosing on CT alone", "Overdiagnosis", "Need symptoms + physiology"],["Dismissing 'hearing my eyes move'", "Missed diagnosis", "Ask about autophony"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Tullio phenomenon?", "Vertigo triggered by loud sound.")}
${qa("Intern/MO", "How to tell from otosclerosis?", "Acoustic reflexes present and VEMP enhanced in SCD.")}
${qa("Specialist", "Diagnostic criteria?", "Third-window symptom + physiological evidence + CT dehiscence.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Ward BK et al. Superior canal dehiscence syndrome: lessons from the first 20 years. Front Neurol 2017 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28503164/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Bárány Society consensus: superior semicircular canal dehiscence syndrome (via search summary). <a href="https://journals.sagepub.com/doi/10.3233/VES-200004" target="_blank" rel="noopener">J Vestib Res</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Symptoms, criteria, CT caveat, surgery", "<span class='warn'>Search summary</span>", "Bárány/reviews"],["Mechanism, audiometry details", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "scdcalc"]], "qc")}
` }
]
});
