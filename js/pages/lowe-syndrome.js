/* Lowe syndrome — NEW (batch N-438, 22 Dec 2026). Related: renal-fanconi-syndrome, dent-disease, cataract, glaucoma, devdelay-child, rickets-child, ckd-adult, epilepsy-child, intellectual-disability-adult, genetic-counselling. Sources (search summaries): GeneReviews Lowe syndrome NBK1480 (PubMed 20301653 — diagnosis in a male with typical findings and a hemizygous OCRL variant, rare in heterozygous females, suspicion from bilateral dense congenital cataracts with infantile hypotonia, developmental delay and Fanconi-type tubular dysfunction; early cataract removal with postoperative glasses, glaucoma management, early infant therapy, preschool intervention, individualised education plan, behaviour modification, anticonvulsants); Pediatr Nephrol 10.1007/s00467-016-3343-3 (no lens implants, avoid contact lenses for keloid risk, Dent-2 as a milder OCRL phenotype); Eur J Ophthalmol survey (PubMed 32340490 — aqueous tube shunts best for glaucoma); MedlinePlus Genetics; MedGen (end-stage renal disease in the second to fourth decades). Carrier lens opacities, the neurological and behavioural phenotype, the detail of the tubulopathy and its treatment, platelet dysfunction before surgery, and the day-to-day management list recalled, marked. Calculator: lowecalc. */
registerPage({
id: "lowe-syndrome",
title: "Lowe syndrome",
subtitle: "GeneReviews and reviews (via search summary): the diagnosis is established in a male with typical clinical and laboratory findings plus a hemizygous pathogenic OCRL variant, and is rare but possible in females with a heterozygous variant; suspicion is raised by bilateral dense congenital cataracts, infantile hypotonia and developmental delay together with Fanconi-type proximal tubular dysfunction; eye management comprises early cataract removal with postoperative glasses and glaucoma management, lens implants are not recommended and contact lenses should be avoided because of keloid risk, and a 2020 survey found aqueous tube shunts had the best outcomes for glaucoma, with trabeculectomy and goniotomy also used; the management section also lists early infant therapy, preschool intervention, an individualised education plan, behaviour modification and anticonvulsants if seizures occur; renal Fanconi syndrome commonly develops and the kidneys fail to reabsorb key nutrients, with glomerulosclerosis usually leading to end-stage renal disease between the second and fourth decades; many patients with Dent disease type 2 have mild extra-renal features, suggesting Dent-2 may be a milder form of the same OCRL spectrum. Recalled: X-linked, so affected individuals are boys, and the cataracts are present at birth and dense enough to be visible on inspection, which makes this one of the few metabolic diagnoses that can be suspected in the delivery room; carrier mothers show characteristic fine lenticular opacities on slit lamp examination, a useful and cheap family test; the neurological picture is profound neonatal hypotonia with absent or reduced reflexes, delayed motor milestones with most walking late or not at all, intellectual disability of variable degree, and a striking behavioural phenotype with stereotypies, tantrums and obsessive behaviour that families find harder than the physical disability; seizures occur in about half; the renal picture is a proximal tubulopathy with low-molecular-weight proteinuria, aminoaciduria, phosphate wasting with rickets, bicarbonate wasting with acidosis, hypercalciuria and nephrocalcinosis, and these are what need treatment day to day; other features include growth failure, cryptorchidism, dental cysts, joint problems and a bleeding tendency with platelet dysfunction that matters before surgery; management — cataract surgery in the first weeks, lifelong glaucoma surveillance, phosphate, bicarbonate and vitamin D replacement with careful monitoring, potassium as needed, growth and nutrition support, physiotherapy and behavioural support, seizure treatment, and renal follow-up towards eventual replacement therapy.",
age: "Newborns, children and adults", specs: ["eye","neph","paeds"],
keywords: ["lowe syndrome","oculocerebrorenal syndrome","ocrl","congenital cataract with hypotonia","dense cataracts newborn boy","fanconi syndrome with cataract","dent disease type 2","lenticular opacities carrier mother"],
related: ["renal-fanconi-syndrome","dent-disease","cataract","glaucoma","devdelay-child","rickets-child","ckd-adult","epilepsy-child","intellectual-disability-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn boy with dense bilateral cataracts who is profoundly hypotonic, and who later shows low-molecular-weight proteinuria, phosphate and bicarbonate wasting and rickets, has Lowe syndrome; his mother's slit lamp examination will usually show fine lenticular opacities, cataracts need removing in the first weeks without a lens implant, glaucoma must be watched for life, and day-to-day work is replacing phosphate, bicarbonate and vitamin D.${r(1,2)}</p>
<div class="glance">
<div><h4>Birth</h4><p>Dense cataracts.</p></div>
<div><h4>Tone</h4><p>Very floppy.</p></div>
<div><h4>Kidney</h4><p>Fanconi.</p></div>
<div><h4>Mother</h4><p>Lens opacities.</p></div>
<div><h4>Eye</h4><p>No lens implant.</p></div>
<div><h4>Later</h4><p>Kidney failure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, examine the red reflex in every newborn — dense bilateral cataracts with marked floppiness should prompt urine testing for protein and glucose and a referral the same week. A slit lamp examination of the mother is a cheap confirmatory step. Phosphate, bicarbonate and ${dr("calcitriol")} replacement prevents the rickets that otherwise disables these boys ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare X-linked disorder; affects boys ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>OCRL encodes a phosphatidylinositol phosphatase needed for endosomal trafficking; its loss disrupts lens, brain and proximal tubule.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best glaucoma procedure; how far Dent-2 overlaps.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Bilateral dense congenital cataracts; later glaucoma.</li><li>Profound neonatal hypotonia, developmental delay, behavioural difficulty, seizures in about half.</li><li>Renal Fanconi syndrome with rickets, acidosis, nephrocalcinosis; later glomerulosclerosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Dent disease type 2", "Same gene, milder, fewer extra-renal features"],["Galactosaemia", "Cataracts with liver disease; reducing substances"],["Cystinosis", "Corneal crystals, Fanconi syndrome, no congenital cataract"],["Congenital rubella", "Cataract with deafness and heart disease; serology"],["Other congenital cataract syndromes", "Normal urine and tone"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>OCRL sequencing; slit lamp examination of the mother.</li><li>Urine protein, amino acids, glucose; bicarbonate, phosphate, calcium, creatinine.</li><li>Renal ultrasound for nephrocalcinosis; intraocular pressure; EEG if seizures.</li></ul>
` },

{ id: "staging", title: "Lowe syndrome tool", html: `
<p>Enter bicarbonate, phosphate and age: the tool guides replacement and surveillance.</p>
<div class="calc" data-calc="lowecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cataract surgery in the first weeks with postoperative glasses; no lens implant, avoid contact lenses.${r(1,2)}</li><li>Lifelong glaucoma surveillance; aqueous tube shunts have the best reported outcomes.</li><li>Phosphate, bicarbonate, ${dr("calcitriol")} and potassium replacement with monitoring.</li><li>Physiotherapy, education plan, behavioural support, antiseizure drugs; renal follow-up.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Replacement needs frequent adjustment as growth and tubular losses change.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Carrier females: usually only lens opacities, but counselling is needed.</li><li>Adults: end-stage renal disease commonly between the second and fourth decades.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Surgery planned", "Check platelet function and clotting — bleeding tendency is described"],["Severe behavioural outbursts", "Behavioural programme; families find this harder than physical disability"],["Worsening rickets despite treatment", "Recheck phosphate dose, adherence and acidosis control"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, glaucoma, rickets and fractures, end-stage renal disease, seizures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly renal and growth review; annual or more frequent ophthalmology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn boy with dense cataracts and hypotonia", [F.s("Urine protein and glucose; electrolytes; slit lamp of mother"), F.a, F.d("Proximal tubulopathy present?"), F.b([["Yes", F.e("Lowe syndrome: OCRL testing, cataract surgery, replacement therapy")], ["No", F.e("Other congenital cataract causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating cataracts in isolation", "Renal disease missed", "Test the urine"],["Inserting a lens implant", "Poor outcome", "Aphakic correction with glasses"],["Forgetting glaucoma", "Avoidable blindness", "Lifelong pressure checks"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "OCRL.")}
${qa("Intern/MO", "Which three systems?", "Eye, brain and kidney.")}
${qa("Specialist", "What does the carrier mother's slit lamp show?", "Fine lenticular opacities.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Lowe syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1480/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Ophthalmic presentations and management in Lowe syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32340490/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria, eye and developmental management, renal course", "<span class='warn'>Search summary</span>", "GeneReviews/survey"],["Carrier lens opacities, behavioural phenotype, tubulopathy detail, bleeding tendency", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lowecalc"]], "qc")}
` }
]
});
