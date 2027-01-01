/* Nager syndrome — NEW (batch N-455, 22 Dec 2026). Related: treacher-collins-syndrome, pierre-robin-sequence, difficult-airway, tracheostomy-care, cleft-child, hearing-loss, congenital-hand-differences, genetic-counselling, scoliosis, intellectual-disability-adult. Sources (search summaries): MedlinePlus Genetics Nager syndrome (more than half caused by SF3B4 variants; preaxial limb involvement; malar hypoplasia and micrognathia from mandibular hypoplasia); NORD and Patient.info (airway usually partially blocked from micrognathia with life-threatening breathing problems; neonatal course dominated by airway obstruction from micrognathia, glossoptosis and trismus; tracheostomy often required in early childhood); UCLouvain anaesthesia summary (nasopharyngeal airway helpful at induction and recovery; fibrescopic intubation through a supraglottic device; partially introduced adult videolaryngoscope blade in two paediatric cases), with the cited airway paper not retrieved; cohort data of 20 of 35 families, 57%, with one of 18 mostly frameshift variants; a reference entry lists autosomal recessive inheritance, conflicting with the autosomal dominant inheritance described elsewhere. The comparison with Treacher Collins syndrome and the worse airway, the rule for delivery and every subsequent anaesthetic, the preaxial limb pattern distinguishing it from Miller syndrome, and the near-universal feeding, hearing and palate problems with normal intelligence recalled, marked. Calculator: nagercalc. */
registerPage({
id: "nager-syndrome",
title: "Nager syndrome",
subtitle: "Reference sources and case-based summaries (via search summary): airway obstruction is the main neonatal danger, with the airway usually partially blocked due to the micrognathia, which can lead to life-threatening breathing problems, and one source describes a neonatal course dominated by airway obstruction from micrognathia, glossoptosis and trismus, while a clinical reference notes that micrognathia often requires the placement of a tracheostomy in early childhood; for anaesthesia, a case-based summary reports that a nasopharyngeal airway is very helpful during induction and recovery, that fibrescopic intubation through a supraglottic device has been used, and that a partially introduced adult videolaryngoscope blade was used in two paediatric cases, though the full text of the cited airway-management paper was not retrieved; more than half of cases are caused by variants in SF3B4, one source reporting 20 of 35 families, or 57%, with one of 18 different variants nearly all of which were frameshifts, while another puts the share lower by saying the variant is not found in over one third of patients tested; most sources describe autosomal dominant inheritance but one reference entry lists autosomal recessive inheritance, which conflicts with the rest; the limb involvement is PREAXIAL, common craniofacial abnormalities include malar hypoplasia and micrognathia from hypoplasia of the mandible, and the retrieved material did not specifically address thumb hypoplasia beyond noting bone abnormalities in the hands and arms. Recalled: the whole chapter turns on the airway, because the face looks like Treacher Collins syndrome — downslanting palpebral fissures, malar hypoplasia, lower eyelid coloboma and ear anomalies — but the mandible is typically SMALLER and the airway consequently worse, and the trismus means the mouth may barely open, so direct laryngoscopy can be impossible and a baby can be lost during an attempted intubation that should never have been attempted; the practical rule is that any delivery of a baby with this facial appearance needs an anaesthetist and a difficult-airway plan present from the first breath, with nasopharyngeal airway, prone positioning and early consideration of tracheostomy, and that every anaesthetic thereafter is planned as a difficult airway with fibreoptic or supraglottic techniques and no muscle relaxant until the airway is secured; the limb difference that names the syndrome is preaxial, on the THUMB side, with absent, hypoplastic or triphalangeal thumbs and radial hypoplasia with radioulnar synostosis limiting forearm rotation, and that is what separates it from Miller syndrome, which has postaxial limb defects on the little finger side; feeding difficulty, conductive hearing loss from middle ear anomaly, and cleft palate are near-universal and need early attention, while intelligence is usually NORMAL, which makes early hearing and speech support particularly worthwhile.",
age: "Newborns, children and adults", specs: ["ent","surg","paeds"],
keywords: ["nager syndrome","sf3b4","preaxial acrofacial dysostosis","micrognathia with trismus","treacher collins-like face with worse airway","absent or triphalangeal thumb","difficult airway from birth","normal intelligence"],
related: ["treacher-collins-syndrome","pierre-robin-sequence","difficult-airway","tracheostomy-care","cleft-child","hearing-loss","congenital-hand-differences","genetic-counselling","scoliosis","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A Treacher Collins-like face with an even SMALLER mandible, trismus and absent or triphalangeal thumbs is Nager syndrome. The airway is the whole problem: direct laryngoscopy may be impossible, so a difficult-airway plan must be present from the first breath, and every later anaesthetic is fibreoptic or supraglottic with no relaxant until the airway is secure. Intelligence is usually normal.${r(1,2)}</p>
<div class="glance">
<div><h4>Face</h4><p>Treacher-like.</p></div>
<div><h4>Jaw</h4><p>Smaller still.</p></div>
<div><h4>Mouth</h4><p>Barely opens.</p></div>
<div><h4>Thumbs</h4><p>Absent side.</p></div>
<div><h4>Airway</h4><p>Plan it.</p></div>
<div><h4>Mind</h4><p>Normal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, if this face is recognised before or at delivery, have an anaesthetist and a difficult-airway plan at the bedside from the first breath: nasopharyngeal airway, prone positioning and early consideration of tracheostomy. Do not attempt blind direct laryngoscopy — trismus and a tiny mandible can make it impossible. Arrange hearing and speech support early, since intelligence is usually normal ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Preaxial acrofacial dysostosis, usually from SF3B4 variants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>SF3B4 is a spliceosome component; its loss affects neural crest-derived facial structures and preaxial limb development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Inheritance is described as autosomal dominant in most sources but recessive in one; SF3B4 detection rates vary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Downslanting palpebral fissures, malar hypoplasia, lower eyelid coloboma, ear anomalies, severe micrognathia, trismus.</li><li>Neonatal airway obstruction from micrognathia, glossoptosis and trismus, often needing tracheostomy.</li><li>PREAXIAL limb defects: absent, hypoplastic or triphalangeal thumbs, radial hypoplasia, radioulnar synostosis; cleft palate, conductive hearing loss, feeding difficulty; intelligence usually normal.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Treacher Collins syndrome", "Similar face, less severe mandible, normal limbs; TCOF1"],["Miller syndrome", "POSTAXIAL limb defects; DHODH"],["Pierre Robin sequence", "Micrognathia with cleft palate, no limb or malar defect"],["Genee-Wiedemann syndrome", "Overlapping acrofacial dysostosis"],["Holt-Oram syndrome", "Radial ray with cardiac disease, normal face"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Airway assessment with flexible laryngoscopy and sleep study; plan before any anaesthetic.</li><li>Audiometry and temporal bone imaging; palate examination; feeding assessment.</li><li>Hand, forearm and shoulder radiographs; SF3B4 sequencing.</li></ul>
` },

{ id: "staging", title: "Nager syndrome tool", html: `
<p>Enter mouth opening and oxygen saturation and note findings: the tool sets the airway plan.</p>
<div class="calc" data-calc="nagercalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Difficult-airway plan from birth: nasopharyngeal airway, prone positioning, early tracheostomy where obstruction persists.${r(1,2)}</li><li>Every anaesthetic planned as a difficult airway, with fibreoptic or supraglottic techniques and no relaxant until the airway is secure.</li><li>Palate repair, feeding support including gastrostomy where needed, hearing aids and speech therapy early.</li><li>Hand and forearm surgery for thumb and radial anomalies; mandibular distraction in selected cases; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug alters the condition; management is airway, surgical and supportive.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: the airway is the immediate and potentially fatal problem.</li><li>Children needing surgery: review the airway plan before each procedure.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Intubation attempted blind", "May be impossible; plan fibreoptic or supraglottic"],["Persistent obstruction", "Consider tracheostomy early"],["Assumed intellectual disability", "Intelligence is usually normal"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fatal airway obstruction, aspiration and feeding failure, deafness, speech delay, limb functional limitation.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Airway, feeding, hearing and speech review through childhood; surgical planning at each stage.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Newborn with a Treacher Collins-like face", [F.s("Examine thumbs and mouth opening; flexible laryngoscopy; audiometry; SF3B4 sequencing"), F.a, F.d("Preaxial limb defect with severe micrognathia and trismus?"), F.b([["Yes", F.e("Nager syndrome: difficult-airway plan, feeding and hearing support, staged surgery")], ["No", F.e("Treacher Collins syndrome or Miller syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating it as Treacher Collins", "The airway is worse", "Check mandible and mouth opening"],["Unplanned intubation attempt", "Can be fatal", "Difficult-airway plan from birth"],["Delaying hearing aids", "Speech delay in a child of normal intelligence", "Fit early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which side of the limb is affected?", "Preaxial — the thumb side.")}
${qa("Intern/MO", "Which gene?", "SF3B4 in more than half.")}
${qa("Specialist", "How does it differ from Miller syndrome?", "Miller syndrome has postaxial limb defects.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Nager syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/nager-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Nager syndrome: anaesthetic considerations (via search summary). <a href="https://sites.uclouvain.be/anesthweekly/MRP_ENG/NagerSyndromeDe.html" target="_blank" rel="noopener">UCLouvain</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Airway danger and tracheostomy, anaesthetic techniques reported, SF3B4 frequencies, preaxial limb involvement, conflicting inheritance statements", "<span class='warn'>Search summary</span>", "Reference sources"],["Comparison with Treacher Collins and the worse airway, the delivery and anaesthetic rule, distinction from Miller syndrome, feeding, hearing and palate problems with normal intelligence", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "nagercalc"]], "qc")}
` }
]
});
