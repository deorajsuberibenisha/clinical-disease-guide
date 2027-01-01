/* Zellweger spectrum disorder — NEW (batch N-434, 22 Dec 2026). Related: x-linked-adrenoleukodystrophy, inborn-errors-metabolism, floppy-infant, neonatal-cholestasis, hearing-loss, retinitis-pigmentosa, adrenal-insufficiency, devdelay-child, congenital-cataract, genetic-counselling. Sources (search summaries): GeneReviews Zellweger spectrum disorder NBK1448 (PubMed 20301621 — phenotypic continuum, accumulated metabolites, symptomatic treatments including gastrostomy, hearing aids, cataract removal, glasses, fat-soluble vitamins, adrenal replacement, vitamin D and bisphosphonates, annual audiology and ophthalmology, annual liver function, coagulation and imaging, ACTH and cortisol by age one and annually, head MRI, six-monthly dental review); Orphanet J Rare Dis 2015 10.1186/s13023-015-0368-9 (management and supportive options, no curative therapy); MedlinePlus Genetics. PEX gene number and PEX1 predominance, the severe neonatal facial and systemic phenotype with chondrodysplasia punctata, the milder historical entities now seen as one continuum, first-line very long chain fatty acid testing with plasmalogens and phytanic acid, overlap with X-linked adrenoleukodystrophy, and the central role of sensory aids recalled, marked. Calculator: zsdcalc. */
registerPage({
id: "zellweger-spectrum-disorder",
title: "Zellweger spectrum disorder",
subtitle: "GeneReviews and reviews (via search summary): Zellweger spectrum disorder is a phenotypic continuum ranging from severe to mild, and biochemically patients accumulate very long chain fatty acids, phytanic and pristanic acid, C27 bile acid intermediates and pipecolic acid in plasma; listed symptomatic treatments include gastrostomy to provide adequate calories, hearing aids, cataract removal, glasses to correct refractive errors and supplementation of fat-soluble vitamins, with adrenal replacement therapy and vitamin D supplementation and consideration of bisphosphonates for osteopenia; milder forms can involve sensory loss secondary to retinal dystrophy and sensorineural hearing loss, and annual audiology and ophthalmology evaluations are recommended; for the liver, annual monitoring of liver function and coagulation factors and ultrasound and/or fibroscan to evaluate liver architecture are recommended, and in severe cases liver disease can be severe; other surveillance includes ACTH and cortisol levels by age one year and annually thereafter, head MRI for white matter changes, and dental examination every six months; a 2015 Orphanet review focuses on management and supportive therapeutic options, and there is currently no curative therapy. Recalled: caused by biallelic variants in one of at least 13 PEX genes, PEX1 being by far the commonest, which prevent normal peroxisome assembly; the severe end (historically Zellweger syndrome) presents at birth with profound hypotonia, absent or very poor feeding, seizures, and a recognisable facial appearance — high forehead, large anterior fontanelle with wide sutures, flat occiput, epicanthic folds, a broad nasal bridge and a small chin — together with hepatomegaly with cholestatic jaundice and coagulopathy, renal cysts, chondrodysplasia punctata seen as stippled calcification at the patella and hip on X-ray, and usually death within the first year; intermediate and milder forms (historically neonatal adrenoleukodystrophy and infantile Refsum disease, now seen as one continuum) present later with developmental delay, retinal dystrophy causing progressive visual loss, sensorineural deafness, liver disease, adrenal insufficiency, leukodystrophy and peripheral neuropathy, and some survive into adulthood with a progressive course; diagnosis — plasma very long chain fatty acids are the first-line test and are raised, supported by plasmalogens in red cells (low) and phytanic and pipecolic acid, with PEX gene panel for confirmation; practical points — the picture overlaps with X-linked adrenoleukodystrophy, which the very long chain fatty acid profile and inheritance help separate, and a floppy newborn with a large fontanelle, cholestasis and seizures should have this test early; management is entirely supportive, with hearing and vision aids central since sensory loss is the main handicap in survivors.",
age: "Newborns, infants, children and adults", specs: ["neuro","paeds","gi"],
keywords: ["zellweger spectrum","peroxisome biogenesis disorder","pex1","very long chain fatty acids","floppy newborn large fontanelle","neonatal adrenoleukodystrophy","infantile refsum","stippled calcification patella"],
related: ["x-linked-adrenoleukodystrophy","inborn-errors-metabolism","floppy-infant","neonatal-cholestasis","hearing-loss","retinitis-pigmentosa","adrenal-insufficiency","devdelay-child","congenital-cataract","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A profoundly floppy newborn who will not feed, with a high forehead, a very large fontanelle, seizures, cholestatic jaundice and stippled calcification at the knees, has severe Zellweger spectrum disorder; milder forms appear later as developmental delay with progressive retinal dystrophy, deafness, liver disease and adrenal insufficiency, plasma very long chain fatty acids are the first-line test in both, there is no curative treatment, and in survivors hearing aids and vision support matter more than anything else.${r(1,2)}</p>
<div class="glance">
<div><h4>Newborn</h4><p>Very floppy.</p></div>
<div><h4>Face</h4><p>High forehead.</p></div>
<div><h4>Liver</h4><p>Cholestasis.</p></div>
<div><h4>Test</h4><p>VLCFA.</p></div>
<div><h4>Later</h4><p>Eyes, ears fail.</p></div>
<div><h4>Care</h4><p>Supportive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a floppy newborn with a large anterior fontanelle, poor feeding and cholestatic jaundice should have a knee X-ray — stippled calcification is a cheap and striking clue — and plasma very long chain fatty acids sent to a referral laboratory. In survivors, arrange hearing aids and low-vision support early; adrenal function must be checked by the first birthday ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; a continuum from lethal neonatal disease to adult-onset sensory and neurological disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>PEX gene defects prevent peroxisome assembly, so very long chain fatty acids, phytanic acid and bile acid intermediates accumulate while plasmalogens, needed for myelin, are not made.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Surveillance intervals in milder forms.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe: profound hypotonia, seizures, typical facies, cholestasis, renal cysts, chondrodysplasia punctata.</li><li>Milder: developmental delay, retinal dystrophy, deafness, liver disease, adrenal insufficiency.</li><li>Leukodystrophy and peripheral neuropathy in older patients.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["X-linked adrenoleukodystrophy", "Boys, different VLCFA pattern, X-linked"],["Neonatal cholestasis of other cause", "Normal VLCFA"],["Prader–Willi syndrome", "Hypotonia with hyperphagia later, methylation test"],["Congenital myopathy", "Normal metabolites, muscle biopsy"],["Rhizomelic chondrodysplasia punctata", "Short proximal limbs, low plasmalogens, different genes"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma very long chain fatty acids (first line); red cell plasmalogens; phytanic and pipecolic acid.</li><li>PEX gene panel.</li><li>Liver function and clotting, ACTH and cortisol, audiology, ophthalmology, knee X-ray, MRI.</li></ul>
` },

{ id: "staging", title: "Zellweger spectrum tool", html: `
<p>Enter age and note features: the tool guides testing and the surveillance schedule.</p>
<div class="calc" data-calc="zsdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Gastrostomy for feeding; fat-soluble vitamin supplementation.${r(1,2)}</li><li>Hearing aids, cataract surgery, glasses, low-vision support.</li><li>Adrenal replacement if deficient; vitamin D and bone protection.</li><li>Annual liver, adrenal, hearing and eye review; six-monthly dental care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No curative therapy; bile acid and docosahexaenoic acid supplements have uncertain benefit.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Severe neonatal form: palliative care alongside symptom control.</li><li>Adults with mild disease: sensory rehabilitation and adrenal monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bleeding with cholestasis", "Vitamin K and clotting support"],["Progressive visual loss", "Low-vision services, schooling adaptation"],["Unexplained collapse", "Check adrenal function — replacement may be needed"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory failure, liver failure, blindness, deafness, adrenal crisis, fractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual multisystem surveillance as above; more often in infancy.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Floppy newborn with cholestasis, or child with deafness and retinal dystrophy", [F.s("Plasma very long chain fatty acids; plasmalogens; knee X-ray"), F.a, F.d("VLCFA raised?"), F.b([["Yes", F.e("Zellweger spectrum: PEX panel, supportive care and surveillance")], ["No", F.e("Other causes of hypotonia, cholestasis or sensory loss")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing the facial and fontanelle clues", "Late diagnosis", "Examine the head carefully in a floppy newborn"],["Not checking adrenal function", "Avoidable crisis", "ACTH and cortisol by age one, then yearly"],["Neglecting hearing and vision", "Preventable handicap", "Annual audiology and ophthalmology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which organelle?", "The peroxisome.")}
${qa("Intern/MO", "First-line test?", "Plasma very long chain fatty acids.")}
${qa("Specialist", "Commonest gene?", "PEX1.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Zellweger spectrum disorder (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1448/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Management of Zellweger spectrum disorders, Orphanet J Rare Dis 2015 (via search summary). <a href="https://link.springer.com/article/10.1186/s13023-015-0368-9" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Continuum and metabolites, symptomatic treatments, surveillance schedule", "<span class='warn'>Search summary</span>", "GeneReviews/Orphanet"],["PEX genetics, neonatal phenotype, first-line testing, overlap with X-ALD", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "zsdcalc"]], "qc")}
` }
]
});
