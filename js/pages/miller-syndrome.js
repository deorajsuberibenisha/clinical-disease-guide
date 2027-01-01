/* Miller syndrome (postaxial acrofacial dysostosis) — NEW (batch N-456, 22 Dec 2026). Related: nager-syndrome, treacher-collins-syndrome, pierre-robin-sequence, difficult-airway, tracheostomy-care, cleft-child, hearing-loss, congenital-hand-differences, genetic-counselling, scoliosis. Sources (search summaries): MedlinePlus Genetics Miller syndrome (biallelic DHODH variants encoding dihydroorotate dehydrogenase in de novo pyrimidine biosynthesis; mechanism not understood; severe micrognathia, cleft lip or palate, downslanting palpebral fissures; postaxial limb involvement; rib or spine defects and less commonly heart, kidney, genital or gastrointestinal anomalies; intelligence typically unaffected with speech delay from hearing impairment; airway narrowing from micrognathia and infant feeding difficulty; testing at specialised laboratories; differential including Treacher Collins and Nager syndromes); NORD; Hum Mol Genet and a 2024 study (PubMed 39430512) describing a milder skeletal phenotype with a specific variant. No management protocols were retrieved. The preaxial versus postaxial distinction from Nager syndrome, the identical airway discipline, the role of early hearing aids in a child of normal intelligence, and DHODH as the target of leflunomide and teriflunomide recalled, marked. Calculator: millercalc. */
registerPage({
id: "miller-syndrome",
title: "Miller syndrome (postaxial acrofacial dysostosis)",
subtitle: "Reference sources and studies (via search summary): this is a rare autosomal recessive disorder caused by biallelic DHODH variants, the gene encoding dihydroorotate dehydrogenase, an enzyme in de novo pyrimidine biosynthesis, and the exact mechanism linking reduced enzyme function to the craniofacial and limb defects is not yet understood, while a 2024 study describes a milder skeletal phenotype linked to a specific variant; the condition mainly affects the face and limbs with severity varying between people, facial findings include severe micrognathia, cleft lip or palate and downward-slanting eye openings, limb involvement centres on the POSTAXIAL elements of the arms and legs, some people also have rib or spine defects and a smaller number have heart, kidney, genital or gastrointestinal abnormalities; intelligence is typically unaffected though speech may be delayed because of hearing impairment, the micrognathia can narrow the airway and cause breathing problems and feeding difficulties are reported in infants; molecular genetic testing can confirm the diagnosis but is available only at specialised laboratories, the differential diagnosis includes Treacher Collins syndrome and Nager acrofacial dysostosis, and no management guidance such as multidisciplinary surgical or airway protocols was retrieved. Recalled: the single distinction that organises this chapter is the SIDE of the limb defect — Nager syndrome affects the preaxial or thumb side, while Miller syndrome affects the POSTAXIAL or little finger side, with absent or hypoplastic fifth digits, incomplete development of the ulna and fibula, and radioulnar synostosis, and since the faces of the two conditions are almost indistinguishable it is the hands and feet that tell them apart; the face is a Treacher Collins face with downslanting fissures, malar hypoplasia, lower eyelid ectropion or coloboma and cup-shaped ears, and as in Nager syndrome the mandible is so small that the airway is at risk from birth, so exactly the same discipline applies — a difficult-airway plan present at delivery, nasopharyngeal airway and prone positioning, early consideration of tracheostomy, and every subsequent anaesthetic planned as a difficult airway with no relaxant until the airway is secure; the conductive hearing loss from middle ear anomaly is the reason speech is delayed in a child whose intelligence is normal, so early hearing aids matter more than anything else for long-term function; and the gene is interesting in its own right because DHODH is the target of leflunomide and teriflunomide, which is a useful hook for remembering the pathway and a reason to note that pyrimidine synthesis is being inhibited in patients taking those drugs, although no teratogenic link to this syndrome is claimed here.",
age: "Newborns, children and adults", specs: ["ent","surg","paeds"],
keywords: ["miller syndrome","postaxial acrofacial dysostosis","dhodh","treacher collins face with postaxial limb defect","absent fifth digits","difficult airway from birth","conductive hearing loss with normal intelligence","distinguishing it from nager syndrome"],
related: ["nager-syndrome","treacher-collins-syndrome","pierre-robin-sequence","difficult-airway","tracheostomy-care","cleft-child","hearing-loss","congenital-hand-differences","genetic-counselling","scoliosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A Treacher Collins face with POSTAXIAL limb defects — absent or hypoplastic fifth digits, incomplete ulna and fibula — is Miller syndrome; Nager syndrome has the same face with preaxial, thumb-side defects, so the hands tell them apart. The mandible is tiny, so the airway needs a plan from birth, and early hearing aids matter most because intelligence is normal.${r(1,2)}</p>
<div class="glance">
<div><h4>Face</h4><p>Treacher-like.</p></div>
<div><h4>Digits</h4><p>Little finger side.</p></div>
<div><h4>Jaw</h4><p>Very small.</p></div>
<div><h4>Airway</h4><p>Plan it.</p></div>
<div><h4>Ears</h4><p>Conductive loss.</p></div>
<div><h4>Mind</h4><p>Normal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, look at the hands to separate this from Nager syndrome: little-finger-side defects mean Miller, thumb-side defects mean Nager. Either way have a difficult-airway plan at the delivery — nasopharyngeal airway, prone positioning, early tracheostomy if obstruction persists. Fit hearing aids early, because speech delay in these children comes from deafness, not from intellect ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive DHODH acrofacial dysostosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Dihydroorotate dehydrogenase is needed for de novo pyrimidine synthesis; how its reduction causes the craniofacial and limb defects is unknown.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No management protocols were retrieved; a milder skeletal phenotype is described with one variant.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Downslanting palpebral fissures, malar hypoplasia, lower eyelid ectropion or coloboma, cup-shaped ears, severe micrognathia, cleft lip or palate.</li><li>POSTAXIAL limb defects: absent or hypoplastic fifth digits, incomplete ulna and fibula, radioulnar synostosis.</li><li>Airway narrowing and feeding difficulty in infancy; conductive hearing loss with speech delay; rib or spine defects; occasional heart, kidney, genital or gastrointestinal anomalies; intelligence typically normal.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Nager syndrome", "PREAXIAL limb defects; SF3B4"],["Treacher Collins syndrome", "Normal limbs; TCOF1"],["Genee-Wiedemann syndrome", "Overlapping acrofacial dysostosis"],["Pierre Robin sequence", "Micrognathia with cleft palate, no limb or malar defect"],["Ulnar-mammary syndrome", "Ulnar ray and breast anomalies; TBX3"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Airway assessment with flexible laryngoscopy and sleep study before any anaesthetic.</li><li>Audiometry and temporal bone imaging; palate and feeding assessment.</li><li>Radiographs of hands, feet, forearms and legs; DHODH sequencing at a specialised laboratory; echocardiogram and renal ultrasound.</li></ul>
` },

{ id: "staging", title: "Miller syndrome tool", html: `
<p>Enter mouth opening and saturation and note the limb pattern: the tool separates it from Nager syndrome and sets the airway plan.</p>
<div class="calc" data-calc="millercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Difficult-airway plan from birth: nasopharyngeal airway, prone positioning, early tracheostomy where obstruction persists.${r(1,2)}</li><li>Every anaesthetic planned as a difficult airway, with no relaxant until the airway is secure.</li><li>Early hearing aids and speech therapy; palate repair; feeding support including gastrostomy where needed.</li><li>Staged limb surgery; genetic counselling about recessive recurrence.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug alters the condition; note that DHODH is the target of leflunomide and teriflunomide.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: the airway is the immediate risk.</li><li>Children with speech delay: check hearing before assuming a cognitive cause.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Uncertain whether Nager or Miller", "Look at the hands: thumb side or little finger side"],["Persistent obstruction", "Consider tracheostomy early"],["Delayed speech", "Audiometry first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Airway obstruction, aspiration and feeding failure, deafness and speech delay, limb functional limitation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Airway, feeding, hearing and speech review through childhood; surgical planning at each stage.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with a Treacher Collins-like face", [F.s("Examine hands and feet; flexible laryngoscopy; audiometry; DHODH sequencing"), F.a, F.d("Postaxial limb defect?"), F.b([["Yes", F.e("Miller syndrome: difficult-airway plan, hearing aids, staged surgery")], ["No", F.e("Nager syndrome (preaxial) or Treacher Collins syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Confusing it with Nager syndrome", "Wrong counselling and inheritance advice", "The limb side distinguishes them"],["Unplanned intubation", "Can be fatal", "Plan every airway"],["Attributing speech delay to intellect", "Hearing loss untreated", "Audiometry early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which limb side is affected?", "Postaxial — the little finger side.")}
${qa("Intern/MO", "Which gene?", "DHODH.")}
${qa("Specialist", "Why is speech delayed?", "Conductive hearing loss, not impaired intellect.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Miller syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/miller-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">DHODH variant with a milder skeletal phenotype (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39430512/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gene and biochemistry, facial and postaxial limb features, associated anomalies, normal intelligence with speech delay, testing availability, differential diagnosis", "<span class='warn'>Search summary</span>", "MedlinePlus"],["Preaxial versus postaxial distinction, identical airway discipline, value of early hearing aids, DHODH as a drug target", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "millercalc"]], "qc")}
` }
]
});
