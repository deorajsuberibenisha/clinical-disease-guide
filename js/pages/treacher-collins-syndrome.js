/* Treacher Collins syndrome (mandibulofacial dysostosis) — NEW (batch N-302, 22 Dec 2026). Related: cleft-child, hearing-loss, choanal-atresia, craniofacial-microsomia, osa-adult, tracheostomy-care, feeding-difficulties-child, genetic-counselling, eyelid-malposition, speech-language-delay. Sources (search summaries): StatPearls NBK562230 (TCOF1/POLR1C/POLR1D; AD commonest; specialised MDT); GeneReviews NBK1532 (clinical description); 2019 review (airway priority; positioning, nasal airway); NYSORA/OpenAnesthesia (difficult airway; supraglottic rescue); PMC10817470 systematic review of audiological options (hearing loss 83–96%; implants improve hearing; no general recommendation); 2015 systematic review of evidence-based treatment. Surgical staging and prevalence recalled, marked. Calculator: tcscalc. */
registerPage({
id: "treacher-collins-syndrome",
title: "Treacher Collins syndrome (mandibulofacial dysostosis)",
subtitle: "A bilateral symmetrical craniofacial disorder from TCOF1 (commonest), POLR1C or POLR1D variants. Usually autosomal dominant with variable expressivity, and many cases are de novo (via search summary). About 1 in 50,000 births. Features: Downslanting palpebral fissures, lower eyelid colobomas and missing lashes; Malar and zygomatic hypoplasia; mandibular hypoplasia (micrognathia); Microtia and external auditory canal atresia; Bilateral conductive hearing loss in 83–96%, from middle ear and ossicular anomalies (via search summary); Cleft palate; choanal atresia; dental anomalies; Intelligence is usually normal. Management (multidisciplinary craniofacial team, via search summary): Airway first: upper airway obstruction and obstructive sleep apnoea in neonates. Prone or lateral positioning, nasopharyngeal airway, mandibular distraction or tracheostomy. Expect a difficult airway at anaesthesia; a supraglottic airway is a good rescue device; Feeding support; Hearing: early bone-conduction hearing aids (softband, then implantable devices) for speech development; data are limited; Eye protection for colobomas (lubrication, lid surgery); Staged surgery (recalled): cleft palate repair, zygomatic and orbital reconstruction, mandibular distraction or orthognathic surgery, ear reconstruction; Speech therapy, psychological support, genetic counselling (50% transmission in AD forms; prenatal options);",
age: "Neonates to adults", specs: ["paeds","ent","surg"],
keywords: ["Treacher Collins syndrome","mandibulofacial dysostosis","TCOF1 POLR1C POLR1D","downslanting palpebral fissures lower lid coloboma","malar hypoplasia micrognathia","microtia conductive hearing loss","bone conduction hearing aid softband","neonatal airway obstruction micrognathia","difficult airway anaesthesia supraglottic","mandibular distraction osteogenesis","craniofacial multidisciplinary team","autosomal dominant variable expressivity"],
related: ["cleft-child","hearing-loss","choanal-atresia","craniofacial-microsomia","osa-adult","tracheostomy-care","feeding-difficulties-child","genetic-counselling","eyelid-malposition","speech-language-delay"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with downslanting eyes, lower eyelid notches, flat cheekbones, small jaw and malformed ears has Treacher Collins syndrome — secure the airway first (positioning, nasal airway, mandibular distraction or tracheostomy; expect difficult intubation), fit bone-conduction hearing aids early for speech, protect the eyes, and refer to a craniofacial team for staged reconstruction and genetic counselling.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>TCOF1.</p></div>
<div><h4>Face</h4><p>Malar/mandible hypoplasia.</p></div>
<div><h4>Priority</h4><p>Airway.</p></div>
<div><h4>Hearing</h4><p>Conductive 83–96%.</p></div>
<div><h4>Aid</h4><p>Bone conduction.</p></div>
<div><h4>IQ</h4><p>Usually normal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, neonates with severe micrognathia need NICU care at JDWNRH with an anaesthetist experienced in difficult airways; bone-conduction aids and craniofacial surgery usually require referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare craniofacial syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ribosome biogenesis defect → neural crest cell apoptosis → first/second arch hypoplasia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of distraction vs tracheostomy; hearing device choice.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As above; snoring, feeding difficulty, hearing loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Craniofacial microsomia (asymmetric), Nager syndrome, Pierre Robin sequence, Goldenhar.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Airway assessment, sleep study, audiology (ABR), CT temporal bones, genetics.</li></ul>
` },

{ id: "staging", title: "TCS care tool", html: `
<p>Tick findings: the tool lists priorities.</p>
<div class="calc" data-calc="tcscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Airway, hearing, eyes, staged surgery.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Ocular lubricants; ${dr("paracetamol")} perioperative.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: airway emergencies.</li><li>Pregnancy in affected adults: 50% transmission, prenatal diagnosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Neonate with desaturation supine", "Prone positioning, nasal airway, NICU"],["Planned anaesthesia", "Difficult airway plan, videolaryngoscope, SGA rescue"],["Bilateral atresia, 6 months", "Softband bone-conduction aid"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>OSA, aspiration, speech delay, corneal exposure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Craniofacial team through adulthood.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Neonate with TCS features", [F.s("Airway assessment"), F.a, F.d("Obstruction?"), F.b([["Yes", F.e("Positioning → airway adjunct → distraction/trach")], ["No", F.e("Hearing aid, eyes, feeding, MDT")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Unplanned intubation", "Airway catastrophe", "Difficult airway plan"],["Late hearing aid", "Speech delay", "Early fitting"],["Assuming intellectual disability", "Stigma", "Usually normal IQ"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest gene?", "TCOF1.")}
${qa("Intern/MO", "Main priority?", "Airway.")}
${qa("Specialist", "Hearing management?", "Bone-conduction aid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">StatPearls. Treacher Collins syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK562230/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">GeneReviews. Treacher Collins syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1532/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Audiological options in TCS: systematic review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10817470/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, airway, hearing", "<span class='warn'>Search summary</span>", "Reviews"],["Surgery staging, prevalence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tcscalc"]], "qc")}
` }
]
});
