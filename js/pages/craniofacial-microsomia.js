/* Craniofacial microsomia (hemifacial microsomia, Goldenhar spectrum) — NEW (batch N-302, 22 Dec 2026). Related: treacher-collins-syndrome, cleft-child, hearing-loss, birthmarks, genetic-counselling, feeding-difficulties-child, speech-language-delay, scoliosis, chd-child, bells-palsy-adult. Sources: no search run this batch — recalled from Birgfeld CB, Heike C (craniofacial microsomia reviews, Semin Plast Surg 2012 / Clin Plast Surg), OMENS-plus classification (Vento 1991; Horgan 1995), Pruzansky–Kaban mandibular classification, AAO/ACPA craniofacial team standards, marked. Calculator: cfmcalc. */
registerPage({
id: "craniofacial-microsomia",
title: "Craniofacial microsomia (hemifacial microsomia, Goldenhar spectrum)",
subtitle: "The second commonest congenital facial anomaly after cleft lip and palate, about 1 in 3,500–5,600 births. It causes asymmetric, usually unilateral underdevelopment of first and second pharyngeal arch structures. Mostly sporadic (recalled; craniofacial literature, Birgfeld & Heike reviews). Features: Mandibular hypoplasia with chin deviation; Microtia or anotia with ear tags; Facial nerve weakness; soft tissue deficiency; macrostomia; Goldenhar variant: epibulbar dermoids and vertebral anomalies; Possible cardiac and renal anomalies; Conductive hearing loss on the affected side (often sensorineural too); OMENS-plus classification: Orbit, Mandible, Ear, Nerve and Soft tissue, plus extracraniofacial anomalies. Pruzansky–Kaban grading of the mandible. Management (multidisciplinary craniofacial team): Airway and feeding in severe or bilateral cases; Hearing assessment (ABR) of both ears; bone-conduction aid if bilateral or for unilateral benefit; Ear tag excision; ear reconstruction (rib cartilage or implant) from about age 6–10; Mandible: distraction osteogenesis or costochondral graft for severe types (Pruzansky III); orthognathic surgery at maturity; Fat grafting or free flaps for soft tissue; eye care for dermoids or exposure; Screen spine, heart and kidneys (echo, renal ultrasound, spine imaging); Speech and psychology support;",
age: "Infants to young adults", specs: ["paeds","surg","ent"],
keywords: ["craniofacial microsomia","hemifacial microsomia","Goldenhar syndrome oculo-auriculo-vertebral","microtia ear tags","mandibular hypoplasia asymmetry","OMENS classification","Pruzansky Kaban mandible","epibulbar dermoid","facial nerve weakness congenital","distraction osteogenesis mandible","ear reconstruction rib cartilage","vertebral cardiac renal anomalies screening"],
related: ["treacher-collins-syndrome","cleft-child","hearing-loss","birthmarks","genetic-counselling","feeding-difficulties-child","speech-language-delay","scoliosis","chd-child","bells-palsy-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with a small jaw on one side, an underdeveloped or absent ear with tags, and facial asymmetry has craniofacial microsomia — classify with OMENS-plus, check hearing in both ears, screen heart, kidneys, spine and eyes (Goldenhar), and plan staged craniofacial-team care (ear reconstruction, mandibular distraction or grafting, soft tissue augmentation).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Common</h4><p>2nd after cleft.</p></div>
<div><h4>Side</h4><p>Usually unilateral.</p></div>
<div><h4>Classify</h4><p>OMENS.</p></div>
<div><h4>Ear</h4><p>Microtia.</p></div>
<div><h4>Screen</h4><p>Heart, kidney, spine.</p></div>
<div><h4>Surgery</h4><p>Staged.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, hearing screening and echo/renal ultrasound can be arranged at JDWNRH; complex craniofacial surgery usually requires referral abroad — ear tag removal can be done locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Common congenital facial anomaly ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Disrupted first/second arch development (vascular, teratogenic, genetic factors).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of mandibular surgery.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Facial asymmetry, ear anomaly, malocclusion, hearing loss.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Treacher Collins (bilateral symmetric), torticollis plagiocephaly, Romberg disease.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABR, CT face/temporal bone, echo, renal US, spine X-ray, ophthalmology.</li></ul>
` },

{ id: "staging", title: "OMENS tool", html: `
<p>Enter grades: the tool totals OMENS and lists screening.</p>
<div class="calc" data-calc="cfmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Staged multidisciplinary reconstruction.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Perioperative ${dr("paracetamol")}; ${dr("ibuprofen")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Bilateral cases: airway risk.</li><li>Adolescents: body image support.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Newborn with ear tags and small mandible", "Hearing test, echo, renal US"],["Pruzansky III mandible", "Costochondral graft/distraction"],["Epibulbar dermoid", "Ophthalmology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malocclusion, hearing loss, psychosocial impact.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Craniofacial team until skeletal maturity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Facial asymmetry + microtia", [F.s("OMENS-plus"), F.a, F.d("Airway/feeding issues?"), F.b([["Yes", F.e("Airway management first")], ["No", F.e("Hearing, screening, staged surgery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing only affected ear", "Missed bilateral loss", "Both ears"],["No systemic screen", "Missed cardiac/renal", "Screen"],["Early ear reconstruction", "Poor result", "Wait to 6–10 years"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest congenital facial anomaly after cleft?", "Craniofacial microsomia.")}
${qa("Intern/MO", "Classification?", "OMENS-plus.")}
${qa("Specialist", "Goldenhar eye finding?", "Epibulbar dermoid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Birgfeld CB, Heike C. Craniofacial microsomia (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">OMENS-plus classification (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">ACPA team standards (recalled). <a href="https://acpacares.org/" target="_blank" rel="noopener">ACPA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["All content", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "cfmcalc"]], "qc")}
` }
]
});
