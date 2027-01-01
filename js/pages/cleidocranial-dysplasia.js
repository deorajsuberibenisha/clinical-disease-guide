/* Cleidocranial dysplasia — NEW (batch N-440, 22 Dec 2026). Related: tooth-development-anomalies, pycnodysostosis, osteogenesis-imperfecta, achondroplasia, dental-caries, hearing-loss, scoliosis, osteopetrosis, fibrous-dysplasia, genetic-counselling. Sources (search summaries): GeneReviews Cleidocranial dysplasia spectrum disorder (PubMed 20301686 — spectrum from the classic triad of open sutures, clavicle hypoplasia and dental anomalies to isolated dental findings, autosomal dominant, usually RUNX2, about 30% without an identified mutation, delayed loss of primary teeth, delayed eruption of permanent teeth and supernumerary teeth); PMC6079435 (delayed eruption and maxillary contraction, staged approach to recover teeth for occlusion and aesthetics); PMC11613773 2024 systematic review of 569 RUNX2 variants in 453 patients (variable severity, milder dental phenotype from variants outside the main domain); PMC6395362, PMC6280340; MedlinePlus Genetics. The shoulder sign and frequency of absent clavicles, the full skeletal phenotype including coxa vara and the obstetric implication of a narrow pelvis, the reason permanent teeth fail to erupt, the value of an early panoramic radiograph, hearing loss, normal intelligence and life expectancy, and the pycnodysostosis differential recalled, marked. Calculator: ccdcalc2. */
registerPage({
id: "cleidocranial-dysplasia",
title: "Cleidocranial dysplasia",
subtitle: "GeneReviews and reviews (via search summary): the condition is a spectrum, from classic cases with the triad of open sutures, clavicle hypoplasia and dental anomalies down to isolated dental findings; it is autosomal dominant and usually caused by RUNX2 variants, and about 30% of individuals have no RUNX2 mutation found; dental anomalies can include delayed loss of primary teeth, delayed eruption of permanent teeth and supernumerary teeth, and a craniofacial review links supernumerary teeth to overactive dental lamina from RUNX2 dysfunction; treatment is multidisciplinary, with dental correction, orthognathic surgery and cranioplasty as possible components, and reviews stress a staged approach to recover as many teeth as possible, aiming for good occlusion and aesthetics; a 2024 systematic review of 569 RUNX2 variants in 453 patients found that phenotype severity varies even among people with similar variants, and that some variants outside the main functional domain produce a milder, mostly dental phenotype. Recalled: the clinical sign everybody remembers is that the patient can bring their shoulders together in front of the chest because the clavicles are hypoplastic or absent — present in most but not all, and absent clavicles entirely in about 10%; other features are a large head with frontal and parietal bossing, a wide anterior fontanelle that stays open into adult life, wormian bones, midface hypoplasia with a relatively prominent mandible, a high-arched or cleft palate, short stature that is mild, short tapering fingers, brachydactyly, a narrow chest, scoliosis, coxa vara with a risk of slipped upper femoral epiphysis, and a narrow pelvis that matters in obstetrics because caesarean section is often needed; the dental problems dominate life — deciduous teeth are retained for years, permanent teeth fail to erupt because they lack cellular cementum, and multiple supernumerary teeth crowd the jaws, so a panoramic radiograph in a child with retained primary teeth is the investigation that makes the diagnosis and should be done early, since the staged surgical-orthodontic programme to expose and bring down permanent teeth works best when started in childhood; recurrent ear infections and conductive hearing loss are common and deserve audiology; intelligence is normal, and life expectancy is normal; the differential is pycnodysostosis, which also has wormian bones and clavicular hypoplasia but adds osteosclerosis and acro-osteolysis.",
age: "Children and adults", specs: ["dental","ortho","paeds"],
keywords: ["cleidocranial dysplasia","runx2","absent clavicles","shoulders meet in front","supernumerary teeth","retained deciduous teeth","wide open fontanelle adult","wormian bones"],
related: ["tooth-development-anomalies","pycnodysostosis","osteogenesis-imperfecta","achondroplasia","dental-caries","hearing-loss","scoliosis","osteopetrosis","fibrous-dysplasia","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A person who can bring their shoulders together in front of the chest, with a large head, a fontanelle still open in adult life and a mouth full of retained baby teeth, has cleidocranial dysplasia; a panoramic radiograph in any child with retained primary teeth makes the diagnosis, and the staged surgical and orthodontic programme to bring down the permanent teeth works best when it starts in childhood.${r(1,2)}</p>
<div class="glance">
<div><h4>Shoulders</h4><p>Meet in front.</p></div>
<div><h4>Skull</h4><p>Fontanelle open.</p></div>
<div><h4>Teeth</h4><p>Extra, unerupted.</p></div>
<div><h4>Test</h4><p>Panoramic X-ray.</p></div>
<div><h4>Mind</h4><p>Normal.</p></div>
<div><h4>Birth</h4><p>Plan delivery.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask any child with retained baby teeth to bring their shoulders together and feel for the clavicles — the diagnosis costs nothing to suspect. A panoramic dental radiograph confirms it. Women with the condition often need caesarean section because the pelvis is narrow, so note it in the antenatal record early ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant skeletal dysplasia; normal intelligence and lifespan (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>RUNX2 drives osteoblast differentiation and tooth eruption; reduced dosage delays intramembranous ossification and leaves teeth without the cementum needed to erupt.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Why severity varies among identical variants.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypoplastic or absent clavicles; shoulders approximate in front.</li><li>Open fontanelle into adult life, wormian bones, midface hypoplasia.</li><li>Retained deciduous teeth, unerupted permanent teeth, supernumerary teeth; mild short stature.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pycnodysostosis", "Osteosclerosis and acro-osteolysis; autosomal recessive"],["Mandibuloacral dysplasia", "Lipodystrophy and progeroid features"],["Hypophosphatasia", "Low alkaline phosphatase; premature tooth loss rather than retention"],["Osteogenesis imperfecta", "Fractures, blue sclerae"],["Yunis–Varon syndrome", "Severe, with absent thumbs and poor prognosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Panoramic dental radiograph; skull, chest and pelvic radiographs.</li><li>RUNX2 sequencing and deletion analysis.</li><li>Audiometry; pelvimetry or obstetric assessment in pregnancy.</li></ul>
` },

{ id: "staging", title: "Cleidocranial dysplasia tool", html: `
<p>Enter age and number of retained teeth: the tool sets the dental and wider plan.</p>
<div class="calc" data-calc="ccdcalc2"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Staged surgical and orthodontic programme to recover as many permanent teeth as possible.${r(1,2)}</li><li>Orthognathic surgery and cranioplasty where indicated.</li><li>Audiology for recurrent otitis and conductive hearing loss.</li><li>Orthopaedic review for scoliosis and coxa vara; obstetric planning for delivery.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treatment; the work is surgical, dental and supportive.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: start the dental programme early for the best result.</li><li>Pregnant women: caesarean section is often needed.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Adult presenting with retained teeth", "Staged treatment is still possible but results are poorer"],["Head injury with open fontanelle", "Protect the skull; neurosurgical advice"],["Recurrent ear infections", "Audiology and ENT review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dental loss and malocclusion, hearing loss, scoliosis, obstructed labour, slipped upper femoral epiphysis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly dental and orthodontic review in childhood; annual thereafter.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with retained deciduous teeth", [F.s("Panoramic radiograph; examine clavicles and fontanelle"), F.a, F.d("Supernumerary and unerupted teeth with clavicular hypoplasia?"), F.b([["Yes", F.e("Cleidocranial dysplasia: RUNX2 testing, staged dental programme")], ["No", F.e("Other causes of delayed eruption")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Extracting retained teeth without a plan", "Loses the chance of a good dentition", "Refer for a staged programme first"],["Missing the clavicle sign", "Diagnosis delayed", "Ask the patient to bring the shoulders together"],["Forgetting obstetric planning", "Obstructed labour", "Note the narrow pelvis antenatally"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "RUNX2.")}
${qa("Intern/MO", "Which radiograph makes the dental diagnosis?", "A panoramic dental radiograph.")}
${qa("Specialist", "What proportion have no identified RUNX2 mutation?", "About 30%.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Cleidocranial dysplasia spectrum disorder (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301686/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">RUNX2 variants systematic review, 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11613773" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Spectrum and genetics, mutation-negative proportion, dental features and staged treatment", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Shoulder sign, wider skeletal features, obstetric implication, panoramic radiograph, differential", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ccdcalc2"]], "qc")}
` }
]
});
