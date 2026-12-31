/* Fuchs endothelial corneal dystrophy — NEW (batch N-416, 22 Dec 2026). Related: cataract, cataract-surgery-aftercare, corneal-transplant-care, keratitis, glaucoma, low-vision, redeye-adult, corneal-abrasion, keratoconus, thygeson-keratitis. Sources (search summaries): PubMed 31525145 (FECD clinical, genetic, pathophysiologic and therapeutic aspects); PMC6571125 (500 cells/mm² pump failure, TCF4); Ophthalmol Ther 2020 (s40123-020-00293-3 — DSO vs EK); PMC7708572, PMC7648733 (DSAEK most common, DMEK 10 µm, better acuity, ultrathin DSAEK); PMC8204469, PMC8285186 (ROCK inhibitors, cell therapy, gene therapy); PMC11034696 (2024 nonsurgical review); PMC4762439. Demographics, slit-lamp signs, morning blur, specular microscopy/pachymetry thresholds, cataract surgery risk/triple procedure, conservative measures, DSO + ripasudil, rejection signs recalled, marked. Calculator: fecdcalc. */
registerPage({
id: "fuchs-endothelial-dystrophy",
title: "Fuchs endothelial corneal dystrophy",
subtitle: "Reviews (via search summary): most common endothelial dystrophy and leading indication for corneal transplantation in the USA; endothelium keeps cornea deturgesced — below ~500 cells/mm² pump fails and cornea becomes oedematous; TCF4 (CTG repeat) leading genetic factor (GWAS SNPs); DSAEK most performed endothelial keratoplasty in USA; DMEK transplants only Descemet membrane and endothelium (~10 µm), needs more skill, gives better acuity and faster recovery than PK/DSAEK; ultrathin DSAEK not superior to DMEK; newer options — Descemet stripping only (DSO), Rho-kinase (ROCK) inhibitors, cultivated endothelial cells, bioengineered grafts, gene therapy. Recalled: women more, onset 40s–50s, bilateral asymmetric, autosomal dominant tendency; central guttae (beaten-metal endothelium) on slit lamp → stromal oedema → epithelial bullae; symptoms — glare, haloes, morning blurring improving through the day (overnight lid closure reduces evaporation), later constant blur, pain from ruptured bullae; specular microscopy (cell count, guttae), pachymetry (central thickness > ~640 µm suggests decompensation), Scheimpflug imaging; cataract surgery may decompensate cornea — counsel, protect endothelium, combine with DMEK (\"triple\"); conservative — hypertonic saline 5% drops/ointment, hairdryer at arm's length in morning, bandage contact lens for bullae, lower IOP; DSO + ROCK inhibitor (ripasudil) for central guttae with healthy periphery; graft rejection signs (redness, sensitivity, vision, pain).",
age: "Adults 40+ (women more)", specs: ["eye"],
keywords: ["fuchs endothelial corneal dystrophy","fuchs dystrophy","corneal guttae","morning blurred vision","corneal oedema older adult","bullous keratopathy","dmek","dsaek","beaten metal endothelium"],
related: ["cataract","cataract-surgery-aftercare","corneal-transplant-care","keratitis","glaucoma","low-vision","redeye-adult","corneal-abrasion","keratoconus","thygeson-keratitis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An adult over 40 (often a woman) with glare and blurred vision that is worst on waking and clears during the day, with "beaten-metal" droplets (guttae) on the back of the cornea, has Fuchs endothelial dystrophy; measure corneal thickness and endothelial cell count; hypertonic saline drops help early swelling, warn about decompensation before cataract surgery, and refer for endothelial keratoplasty (DMEK/DSAEK) or newer Descemet stripping when vision is persistently poor.${r(1,2)}</p>
<div class="glance">
<div><h4>Sign</h4><p>Guttae.</p></div>
<div><h4>Symptom</h4><p>Morning blur.</p></div>
<div><h4>Measure</h4><p>Pachymetry.</p></div>
<div><h4>Early</h4><p>5% saline.</p></div>
<div><h4>Surgery</h4><p>DMEK.</p></div>
<div><h4>Cataract</h4><p>Counsel risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, patients with guttae should be identified before cataract surgery at JDWNRH/regional eye units and counselled; endothelial keratoplasty depends on donor corneas and is often done abroad; hypertonic saline drops and bandage lenses can be used locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Guttae present in ~4% of people over 40 (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Endothelial cells deposit abnormal Descemet membrane (guttae) and die (TCF4 repeat toxicity, oxidative stress); pump failure leads to stromal then epithelial oedema.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>DMEK vs DSAEK vs DSO choice depends on surgeon and disease pattern.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Glare, haloes, reduced contrast; morning blur.</li><li>Progressive constant blur; painful bullae.</li><li>Guttae, stromal haze, epithelial microcysts.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pseudophakic bullous keratopathy", "After cataract surgery, no guttae before"],["Posterior polymorphous dystrophy", "Vesicles/bands, younger"],["Herpetic endotheliitis", "Keratic precipitates, unilateral"],["Acute angle closure", "High IOP, pain, shallow AC"],["Cataract alone", "No corneal oedema"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Slit lamp; specular microscopy.</li><li>Pachymetry; Scheimpflug tomography.</li><li>IOP; cataract assessment.</li></ul>
` },

{ id: "staging", title: "Fuchs tool", html: `
<p>Enter cell count and thickness: the tool assesses stage and plan.</p>
<div class="calc" data-calc="fecdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Early: 5% sodium chloride drops/ointment; morning air drying.${r(1,2)}</li><li>Bullae: bandage contact lens, lubricants, ${dr("timolol")} to lower IOP if needed.</li><li>Visual decline: DMEK or DSAEK; DSO ± ROCK inhibitor for central disease.</li><li>Cataract + FECD: combined DMEK and cataract surgery if cornea thick.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Topical steroids after keratoplasty — IOP monitoring.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pre-cataract surgery: specular count and pachymetry.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Cataract needed, cornea 650 µm", "Combined DMEK + cataract"],["Painful bullae, poor vision potential", "Bandage lens, consider PK/flap"],["Red painful grafted eye", "Rejection — urgent steroids, ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Corneal decompensation, bullous keratopathy, infection, graft rejection/failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual pachymetry/specular microscopy; post-graft lifelong review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Guttae with blurred vision", [F.s("Pachymetry, cell count"), F.a, F.d("Oedema affecting vision?"), F.b([["Yes", F.e("Endothelial keratoplasty")], ["No", F.e("Saline drops, monitor")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No corneal check before cataract", "Decompensation", "Specular count"],["Blaming cataract for morning blur", "Wrong surgery", "Ask timing"],["Ignoring graft red eye", "Graft failure", "Rejection advice"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Slit-lamp sign?", "Guttae.")}
${qa("Intern/MO", "Why worse in morning?", "Overnight corneal oedema.")}
${qa("Specialist", "Preferred transplant?", "DMEK.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Fuchs endothelial corneal dystrophy: clinical, genetic, pathophysiologic and therapeutic aspects (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/31525145/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">FECD review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6571125" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Prevalence of transplants, cell threshold, TCF4, DMEK/DSAEK", "<span class='warn'>Search summary</span>", "Reviews"],["Signs, conservative care, cataract planning", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fecdcalc"]], "qc")}
` }
]
});
