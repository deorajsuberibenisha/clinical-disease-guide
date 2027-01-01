/* CLOVES syndrome — NEW (batch N-443, 22 Dec 2026). Related: pik3ca-related-overgrowth, klippel-trenaunay-syndrome, vascular-malformations, proteus-syndrome, scoliosis, lymphoedema, leg-length-discrepancy, naevus-sebaceus, genetic-counselling, thrombocytopenia-approach. Sources (search summaries): GeneReviews PIK3CA-related overgrowth spectrum NBK153722 (somatic mosaic gain-of-function PIK3CA variants in all but a few, alpelisib 50 mg once daily for ages 2 to under 18 approved for reducing overgrowth, vascular lesions and functional complications with unclear neurological effect, surgical debulking, orthopaedic care for scoliosis and leg-length discrepancy, sclerotherapy, laser or oral agents for vascular lesions, lymphatic malformation care by a vascular anomalies team, haematology input on thrombosis and coagulopathy especially in CLOVES); Venot et al., Nature 2018 (PubMed 29899452 — prevention and improvement of organ dysfunction in a mouse model); PMC8268514, PMC8459713, Front Pediatr 2021 (sirolimus use in trials and off label, switching to alpelisib, case reports of reduced fibroadipose overgrowth and excellent tolerability). The meaning of the acronym, the mass being present at birth as the distinction from Proteus syndrome, the characteristic foot and truncal findings, the thrombosis and paraspinal fast-flow risks, and the need to sequence affected tissue recalled, marked. Calculator: clovescalc. */
registerPage({
id: "cloves-syndrome",
title: "CLOVES syndrome",
subtitle: "GeneReviews and trials (via search summary): CLOVES is part of the PIK3CA-related overgrowth spectrum and comes from somatic mosaic gain-of-function PIK3CA variants, having historically had no specific treatment and a poor survival rate, with all but a few affected individuals showing somatic mosaicism for a PIK3CA pathogenic variant; alpelisib is given at 50 mg once daily for ages 2 to under 18 and has been approved specifically for reducing overgrowth, vascular lesions and other functional complications, although its effect on neurological features is unclear, with the original study showing in a mouse model that inhibition could prevent and improve organ dysfunction and case reports describing less fibroadipose overgrowth and better posture with excellent tolerability; the mTOR inhibitor sirolimus has been used for several years in clinical trials and off label to address symptoms, and some clinicians switch from sirolimus to alpelisib when sirolimus works poorly; supportive care includes surgical debulking for significant lipomatous overgrowth, orthopaedic care for scoliosis and leg-length discrepancy, and treatment of vascular lesions by sclerotherapy, laser or oral agents depending on lesion type, with lymphatic malformations managed by oral medication or careful surgical debulking by a vascular anomalies team, and haematology input on thrombosis and coagulopathy risk advised around surgery, especially in CLOVES; management is multidisciplinary and treatment response is hard to measure objectively. Recalled: the name is an acronym that is also a description — Congenital Lipomatous Overgrowth, Vascular malformations, Epidermal naevi and Spinal or Skeletal anomalies and Scoliosis — and unlike Proteus syndrome the truncal fatty mass is present at birth, which is the single most useful distinguishing point; the characteristic picture is a newborn with a large soft fatty mass over the flank or back, often with an overlying capillary stain, wide splayed feet with a deep sandal gap and large first toes, and a combined low-flow vascular malformation; the two complications that dominate care are thrombosis and paraspinal fast-flow lesions — CLOVES carries a high risk of pulmonary embolism from large dilated truncal veins, so perioperative anticoagulation and caution with central lines are essential, and paraspinal arteriovenous malformations can cause spinal cord infarction, so spinal imaging is part of the initial assessment rather than an afterthought; the other practical advance is that mosaic PIK3CA variants are present at low level and may be undetectable in blood, so affected tissue must be sequenced, preferably by a deep or targeted method; treatment has changed fundamentally with PIK3CA inhibition, which shrinks lesions and improves function without curing, so children now need long-term drug monitoring alongside surgery rather than surgery alone.",
age: "Newborns, children and adults", specs: ["paeds","derm","surg"],
keywords: ["cloves syndrome","pik3ca related overgrowth","congenital lipomatous overgrowth","truncal fatty mass newborn","sandal gap wide feet","paraspinal arteriovenous malformation","alpelisib","pulmonary embolism overgrowth"],
related: ["pik3ca-related-overgrowth","klippel-trenaunay-syndrome","vascular-malformations","proteus-syndrome","scoliosis","lymphoedema","leg-length-discrepancy","naevus-sebaceus","genetic-counselling","thrombocytopenia-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with a large soft fatty mass over the flank or back, a capillary stain over it, wide splayed feet with a deep sandal gap, and a low-flow vascular malformation has CLOVES syndrome — the mass is present at birth, which separates it from Proteus syndrome; spinal imaging for paraspinal fast-flow lesions and a thrombosis plan are part of the first assessment, and PIK3CA inhibition now shrinks lesions and improves function.${r(1,2)}</p>
<div class="glance">
<div><h4>Birth</h4><p>Mass already there.</p></div>
<div><h4>Feet</h4><p>Wide, sandal gap.</p></div>
<div><h4>Veins</h4><p>Large, clot risk.</p></div>
<div><h4>Spine</h4><p>Image it.</p></div>
<div><h4>Gene</h4><p>Mosaic PIK3CA.</p></div>
<div><h4>Drug</h4><p>PI3K inhibition.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, two things matter most in a child with this condition: spinal imaging, because paraspinal fast-flow lesions can cause cord infarction, and thrombosis prevention, because large truncal veins make pulmonary embolism a real risk around any operation or central line. Send affected tissue, not blood, for PIK3CA testing where genetic referral is possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare mosaic PIK3CA overgrowth disorder; sporadic ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A post-zygotic gain-of-function PIK3CA variant activates PI3K-AKT-mTOR signalling in affected tissue, driving fat, vascular and skeletal overgrowth.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Sequencing of sirolimus and alpelisib.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Congenital truncal lipomatous mass, often with an overlying capillary stain.</li><li>Wide feet with a deep sandal gap and large first toes; macrodactyly.</li><li>Combined lymphatic and venous malformations; scoliosis and spinal anomalies; epidermal naevi.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Proteus syndrome", "Normal at birth, progressive; AKT1 variant"],["Klippel-Trenaunay syndrome", "Limb capillary-lymphatic-venous malformation without truncal fatty mass"],["Teratoma", "Mixed tissue mass on imaging and histology"],["Lymphatic malformation alone", "No overgrowth or skeletal features"],["Parkes Weber syndrome", "Fast flow with a bruit and warmth"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI of the lesion and the whole spine, including for paraspinal fast-flow lesions.</li><li>PIK3CA sequencing of AFFECTED tissue with a deep or targeted method.</li><li>Coagulation screen, D-dimer and venous imaging before surgery.</li></ul>
` },

{ id: "staging", title: "CLOVES tool", html: `
<p>Enter age and weight, and note features: the tool guides imaging, clot prevention and treatment.</p>
<div class="calc" data-calc="clovescalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary vascular anomalies team; surgical debulking where function is threatened.${r(1,2)}</li><li>Sclerotherapy, laser or oral agents for vascular lesions according to type.</li><li>Sirolimus, or alpelisib at 50 mg once daily from age 2 in the licensed setting, to reduce overgrowth and vascular lesions.</li><li>Haematology input on thrombosis and coagulopathy around every operation; orthopaedic care for scoliosis and limb length.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>PI3K inhibition improves lesions and function but does not cure; the effect on neurological features is unclear.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: assess the spine and the veins before any procedure.</li><li>Children on targeted therapy: long-term monitoring of growth, glucose and adverse effects.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Blood PIK3CA testing negative", "Sequence affected tissue with a deep method"],["Planned debulking", "Anticoagulation plan and haematology review first"],["New back pain or weakness", "Urgent spinal imaging for a fast-flow lesion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pulmonary embolism, spinal cord infarction, lymphatic leak, scoliosis, functional disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly multidisciplinary review with imaging and growth assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with a truncal fatty mass and vascular stain", [F.s("MRI of lesion and whole spine; PIK3CA on affected tissue; coagulation screen"), F.a, F.d("Congenital lipomatous overgrowth with vascular malformation and skeletal features?"), F.b([["Yes", F.e("CLOVES: vascular anomalies team, thrombosis plan, targeted therapy")], ["No", F.e("Other overgrowth and vascular syndromes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Skipping spinal imaging", "Cord infarction from a paraspinal lesion", "Image the whole spine early"],["Operating without a clot plan", "Pulmonary embolism", "Haematology review first"],["Confusing it with Proteus syndrome", "Wrong gene and prognosis", "The mass is present at birth here"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What does the acronym describe?", "Congenital lipomatous overgrowth, vascular malformations, epidermal naevi and spinal or skeletal anomalies.")}
${qa("Intern/MO", "Which gene?", "PIK3CA, as a mosaic variant.")}
${qa("Specialist", "Which two complications dominate care?", "Thrombosis and paraspinal fast-flow lesions.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. PIK3CA-related overgrowth spectrum (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK153722/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Targeted therapy in PIK3CA-related overgrowth syndrome (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/29899452/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, alpelisib dosing and licence, sirolimus use, supportive care and haematology advice", "<span class='warn'>Search summary</span>", "GeneReviews/Nature"],["Acronym and congenital mass, foot findings, thrombosis and paraspinal risks, tissue sequencing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "clovescalc"]], "qc")}
` }
]
});
