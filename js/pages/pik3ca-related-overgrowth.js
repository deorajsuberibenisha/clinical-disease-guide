/* PIK3CA-related overgrowth spectrum (PROS) — NEW (batch N-428, 22 Dec 2026). Related: klippel-trenaunay-syndrome, vascular-malformations, lymphoedema, birthmarks, scoliosis, microcephaly-macrocephaly, epilepsy-child, wilms-tumour, genetic-counselling, naevus-sebaceus. Sources (search summaries): GeneReviews PIK3CA-related overgrowth spectrum NBK153722 (PubMed 23946963, revised 2023 — phenotypes, mosaic diagnosis by deep sequencing of affected tissue, alpelisib 50 mg daily example, sirolimus/sclerotherapy/laser); PIK3CA vascular overgrowth syndromes: an update (PubMed 32692051 — alpelisib benefit, sirolimus promise); PMC8268514 (2021 review, NIH 2013 criteria, "PIK3CA-related disorders"); PMC8459713 (CLOVES treated with alpelisib after poor sirolimus response); ClinicalTrials.gov NCT04285723. Mosaicism and asymmetry, full phenotype list with CLOVES/MCAP/CLAPO features, normal blood testing, complications including Wilms screening and MCAP neurology, multidisciplinary management, counselling recalled, marked. Calculator: proscalc. */
registerPage({
id: "pik3ca-related-overgrowth",
title: "PIK3CA-related overgrowth spectrum (PROS)",
subtitle: "GeneReviews and reviews (via search summary): included phenotypes are MCAP, CLOVES, Klippel–Trénaunay and CLAPO among others; diagnosis is established in a proband with suggestive findings and a heterozygous mosaic (rarely constitutional) activating pathogenic PIK3CA variant; because the variant is somatic, molecular diagnosis is challenging and requires deep sequencing of DNA from affected tissue; the clinical criteria date from an NIH workshop in 2013, and a 2021 review proposes \"PIK3CA-related disorders\" as a broader term; GeneReviews gives an alpelisib dosing example of 50 mg orally with food once daily for those aged 2 to under 18 years with PROS; a 2020 update describes alpelisib as recently trialled with significant clinical benefit; a retrospective chart review of compassionate use (NCT04285723) cites improvement in disease symptoms in all patients receiving alpelisib; depending on the type of vascular malformation, sclerotherapy, laser therapy or oral medications such as sirolimus may be used, and sirolimus has shown promise in vascular anomalies and now PROS; one case report describes poor response to sirolimus and a switch to alpelisib with reduced fibroadipose overgrowth. Recalled: caused by postzygotic (mosaic) activating variants in PIK3CA, so features follow the distribution of the affected cells and are asymmetric; spectrum — isolated macrodactyly, fibroadipose hyperplasia, hemihyperplasia, CLOVES (congenital lipomatous overgrowth, vascular malformations, epidermal naevi, scoliosis/skeletal and spinal anomalies), megalencephaly–capillary malformation (MCAP — macrocephaly, cutis marmorata, syndactyly, developmental delay, seizures, hydrocephalus, risk of cerebellar tonsillar herniation), CLAPO (capillary malformation of the lower lip, lymphatic malformation of face and neck, asymmetry, partial/generalised overgrowth); blood tests are normal — testing must be on affected tissue; complications — thrombosis in venous/lymphatic malformations, pain, functional loss, scoliosis, obstructive sleep apnoea, Wilms tumour risk in some overgrowth phenotypes (abdominal ultrasound screening in CLOVES until mid-childhood in some protocols), neurological complications in MCAP; management — multidisciplinary (genetics, vascular anomalies, orthopaedics, neurology, plastic surgery), debulking and orthopaedic surgery, sclerotherapy, anticoagulation, sirolimus, and alpelisib where available; genetic counselling — not inherited, low recurrence risk for siblings.",
age: "Newborns, children and adults", specs: ["paeds","derm","surg"],
keywords: ["pik3ca related overgrowth","pros syndrome","cloves syndrome","macrodactyly","fibroadipose hyperplasia","megalencephaly capillary malformation","clapo syndrome","alpelisib overgrowth"],
related: ["klippel-trenaunay-syndrome","vascular-malformations","lymphoedema","birthmarks","scoliosis","microcephaly-macrocephaly","epilepsy-child","wilms-tumour","genetic-counselling","naevus-sebaceus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Asymmetric overgrowth from birth — a huge finger or foot, fatty truncal masses with vascular stains, a big head with cutis marmorata, or one side of the body larger than the other — suggests the PIK3CA-related overgrowth spectrum, caused by a mosaic PIK3CA change that blood tests will miss, so diagnosis needs deep sequencing of affected tissue; care is multidisciplinary (surgery, sclerotherapy, orthopaedics, anticoagulation), sirolimus helps some, and alpelisib (from age 2) has produced real benefit where available.${r(1,2)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Asymmetric.</p></div>
<div><h4>Gene</h4><p>Mosaic PIK3CA.</p></div>
<div><h4>Test</h4><p>Affected tissue.</p></div>
<div><h4>Forms</h4><p>CLOVES, MCAP.</p></div>
<div><h4>Drug</h4><p>Alpelisib.</p></div>
<div><h4>Risk</h4><p>Thrombosis.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child with marked asymmetric overgrowth needs early referral for multidisciplinary assessment; alpelisib and sirolimus are not locally available, so the practical priorities are limb function, footwear and mobility aids, skin care, prompt treatment of infection, spine monitoring and ${dr("enoxaparin")} cover around surgery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A spectrum rather than a single disease; not inherited (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A postzygotic activating PIK3CA variant switches on the PI3K–AKT–mTOR pathway in a patch of cells, so only the tissues carrying it overgrow.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Naming and boundaries of the spectrum; access to alpelisib.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Macrodactyly, hemihyperplasia, fibroadipose overgrowth.</li><li>CLOVES: truncal fatty masses, vascular malformations, epidermal naevi, scoliosis.</li><li>MCAP: macrocephaly, cutis marmorata, syndactyly, delay, seizures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Proteus syndrome", "Progressive, cerebriform soles, AKT1"],["Beckwith–Wiedemann", "Macroglossia, omphalocele, 11p15"],["Neurofibromatosis type 1", "Café-au-lait, neurofibromas"],["Parkes Weber syndrome", "Fast-flow arteriovenous fistulas, RASA1"],["Isolated lipomatosis", "No vascular or skeletal features"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI of affected regions; duplex ultrasound of malformations.</li><li>Deep sequencing of affected tissue for PIK3CA (blood is usually normal).</li><li>Spine imaging, brain MRI in MCAP, D-dimer, abdominal ultrasound where tumour screening applies.</li></ul>
` },

{ id: "staging", title: "PROS tool", html: `
<p>Record affected regions and features: the tool suggests the phenotype and management priorities.</p>
<div class="calc" data-calc="proscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary care; function-focused surgery and debulking.${r(1,2)}</li><li>Sclerotherapy or laser for vascular malformations; compression.</li><li>Sirolimus; alpelisib (for example 50 mg daily from age 2) where available.</li><li>Anticoagulation around procedures; orthopaedic and spinal surveillance.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Alpelisib causes hyperglycaemia and rash; monitor glucose.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>MCAP: neurosurgical review for hydrocephalus and tonsillar herniation.</li><li>CLOVES: consider abdominal ultrasound tumour screening in early childhood.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Negative blood genetic test", "Expected — sequence affected tissue"],["Rapid limb growth", "Orthopaedic planning, consider targeted therapy"],["Thrombosis in a malformation", "Anticoagulation, vascular anomalies team"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Disability, thrombosis, bleeding, scoliosis, neurological problems, psychosocial effects.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly multidisciplinary review through growth.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Asymmetric overgrowth from birth", [F.s("MRI, photographs, tissue sequencing"), F.a, F.d("Mosaic PIK3CA variant found?"), F.b([["Yes", F.e("PROS: MDT care, consider sirolimus/alpelisib")], ["No", F.e("Consider Proteus, Beckwith–Wiedemann, NF1")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing blood only", "False negative", "Sequence affected tissue"],["Aggressive early debulking", "Recurrence, poor function", "Function-led staged surgery"],["Forgetting thrombosis risk", "Pulmonary embolism", "D-dimer, anticoagulation cover"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Why is blood testing negative?", "The variant is mosaic, present only in affected tissue.")}
${qa("Intern/MO", "Name two phenotypes.", "CLOVES and megalencephaly–capillary malformation.")}
${qa("Specialist", "Targeted drug?", "Alpelisib (PI3K inhibitor).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. PIK3CA-related overgrowth spectrum (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK153722/pdf/Bookshelf_NBK153722.pdf" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">PIK3CA vascular overgrowth syndromes: an update (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/32692051/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Phenotypes, mosaic diagnosis, alpelisib, sirolimus", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Feature detail, complications, screening, counselling", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "proscalc"]], "qc")}
` }
]
});
