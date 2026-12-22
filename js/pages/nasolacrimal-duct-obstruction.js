/* Blocked tear duct in infants (congenital nasolacrimal duct obstruction) — NEW (batch N-145, 22 Dec 2026). Related: neonatal-conjunctivitis, redeye-child, neolocal-child, eyelid-disorders, newborn-examination, refractive-error. Sources (search summaries): PEDIG 6-month observation (PMC3409462): infants 6–&lt;10 months, massage ± antibiotics — 66% resolved in 6 months; office probing success lower with bilateral disease or multiple signs; Olmsted County cohort (JAMA Ophthalmol 2018): resolution highest in first months, plateau after 9 months, probing 9–15 months reasonable, success lower ≥ 15 months (OR 0.11); &gt; 90% respond to conservative care by 12 months; up to 25% do not resolve spontaneously (cohort); Br J Ophthalmol 2022: massage/antibiotics associated with more resolution; StatPearls NBK559267. Prevalence and glaucoma features recalled, marked. Calculator: nldoplan. */
registerPage({
id: "nasolacrimal-duct-obstruction",
title: "Blocked tear duct in infants (congenital nasolacrimal duct obstruction)",
subtitle: "Watery, sticky eye from the first weeks of life with a white, quiet eye. Most resolve by 12 months with lacrimal sac massage; probing is offered if it persists, ideally before 15 months. A swollen red lump at the inner corner (dacryocystitis) or a large, cloudy, light-sensitive eye (congenital glaucoma) needs urgent review.",
age: "Infants and young children", specs: ["eye","paeds","neo"],
keywords: ["blocked tear duct","nasolacrimal duct obstruction","CNLDO","watery eye baby","sticky eye","epiphora","lacrimal massage","probing","dacryocystitis","dacryocystocele"],
related:["neonatal-conjunctivitis","redeye-child","neolocal-child","eyelid-disorders","refractive-error"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">More than 90% resolve with massage by 12 months;${r(1)} resolution plateaus after about 9 months, and probing at 9–15 months works better than after 15 months.${r(2)}</p>
<div class="glance">
<div><h4>White eye</h4><p>Watery, sticky.</p></div>
<div><h4>Massage</h4><p>Several times/day.</p></div>
<div><h4>Antibiotic</h4><p>Only if infected.</p></div>
<div><h4>12 months</h4><p>&gt; 90% resolve.</p></div>
<div><h4>Probe</h4><p>9–15 months.</p></div>
<div><h4>Urgent</h4><p>Lump, cloudy eye.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Paediatric ophthalmology and probing under anaesthesia are available at JDWNRH; district health workers can teach massage ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Definition", html: `
<p>Failure of the lower end of the nasolacrimal duct (valve of Hasner) to open at birth, so tears back up ${LB.exp()}. Common — reported in about 5–20% of newborns ${LB.exp()}.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>A thin membrane at the duct's nasal end usually opens in the first months; stagnant tears become sticky and may become infected.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Older analysis favoured early office probing at 4 months;${r(4)} current practice favours observation and massage to about 9–12 months, then probing before 15 months.${r(2)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Watery eye, increased tear lake, mucous discharge, crusting on waking, from the first weeks.</li><li>White conjunctiva, normal cornea and vision; reflux of mucus on pressing over the sac.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Feature", "Think of"], [["Large cloudy cornea, photophobia, blepharospasm", "Congenital glaucoma — urgent"],["Red eye, swollen lids, purulent in first 2 weeks", "Neonatal conjunctivitis"],["Blue/red swelling below inner canthus at birth", "Dacryocystocele"],["Red, tender swelling, fever", "Acute dacryocystitis"],["Inturned lashes", "Epiblepharon/trichiasis"]])}
<p>Glaucoma features ${LB.exp()}.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical diagnosis; check red reflex, corneal size and clarity.</li><li>Fluorescein dye disappearance test if unsure ${LB.exp()}.</li><li>Swab only if severe purulent discharge.</li></ul>
` },

{ id: "staging", title: "Management plan tool", html: `
<p>Enter age and features: the tool gives the plan (PEDIG/cohort data).</p>
<div class="calc" data-calc="nldoplan"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lacrimal sac (Crigler) massage: clean finger pressing downward over the sac at the inner corner, several times a day.${r(3)}</li><li>Clean with cooled boiled water; topical antibiotic only for infected discharge.${r(3)}</li><li>Persistent at 9–12 months: refer for probing (office or under anaesthesia); aim before 15 months.${r(2)}</li><li>Failed probing: repeat, intubation (stent) or balloon dacryoplasty; DCR rarely.</li><li>Acute dacryocystitis or dacryocystocele: urgent — systemic antibiotics; dacryocystocele may obstruct the nose in a newborn.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("chloramphenicol_eye")} drops for infected discharge; systemic antibiotic (e.g. ${dr("cefalexin")} or IV in neonates) for dacryocystitis ${LB.exp()}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Down syndrome and craniofacial anomalies: more persistent; lower probing success.</li><li>Bilateral disease: lower probing success.${r(1)}</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["3-week-old, watery sticky eye, white", "Massage, cleaning, reassure"],["14 months, still watering daily", "Refer for probing now"],["Newborn with blue swelling at inner corner, noisy breathing", "Dacryocystocele — urgent ophthalmology/ENT"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dacryocystitis, orbital/preseptal cellulitis, skin irritation, rarely amblyopia from anisometropia (association) ${LB.exp()}.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Review at 6–9 months and around 12 months; earlier if red, swollen or cloudy cornea.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Watery sticky eye in an infant", [F.s("Check cornea, red reflex"), F.a, F.d("Cloudy cornea, lump, red swelling?"), F.b([["Yes", F.e("Urgent ophthalmology")], ["No", F.e("Massage, clean; refer at 9–12 months if persists; probe before 15 months")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Repeated antibiotic drops", "No effect on blockage", "Massage; drops only if infected"],["Missing congenital glaucoma", "Blindness", "Check corneal size/clarity, photophobia"],["Waiting past 2 years", "Lower probing success", "Refer by 12 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What is the usual natural history?", "&gt; 90% resolve by 12 months with conservative care.")}
${qa("Intern/MO", "Best age window for probing?", "About 9–15 months.")}
${qa("Specialist", "Which features lower office probing success?", "Bilateral disease, more than one clinical sign.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">PEDIG. Resolution of congenital nasolacrimal duct obstruction with nonsurgical management (PMC3409462) and office probing study (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3409462" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Olmsted County cohort, timing of resolution and probing (PMC6905620) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6905620" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Congenital nasolacrimal duct obstruction. StatPearls (NBK559267) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK559267/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-4">Congenital nasolacrimal duct obstruction: natural history and timing of optimal intervention (1994, PubMed 7714699) (older) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/7714699/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PEDIG/cohort data", "<span class='warn'>Search summary</span>", "Timing"],["Prevalence, glaucoma features", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "nldoplan"]], "qc")}
` }
]
});
