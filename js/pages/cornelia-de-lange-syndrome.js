/* Cornelia de Lange syndrome — NEW (batch N-302, 22 Dec 2026). Related: microdeletion-syndromes, genetic-counselling, autism-spectrum-disorder, intellectual-disability-adult, short-stature, feeding-difficulties-child, hearing-loss, cleft-child, microcephaly-macrocephaly, undescended-testis-child. Sources (search summaries): Kline AD et al. Diagnosis and management of CdLS: first international consensus statement (Nat Rev Genet 2018 — 43 participants, Delphi, R1–R68; NGS of all CdLS genes first line; R32 GORD in every individual incl. challenging behaviour; R33 diet + PPI first line; R34 endoscopy if persistent; surgery if failed/airway risk); MedlinePlus Genetics (NIPBL > half). Facial features, other systems, mosaicism, prevalence recalled, marked. Calculator: cdlscalc. */
registerPage({
id: "cornelia-de-lange-syndrome",
title: "Cornelia de Lange syndrome",
subtitle: "A multisystem genetic disorder of the cohesin complex. NIPBL variants cause more than half of cases; SMC1A, SMC3, RAD21, HDAC8 and BRD4 cause others (via search summary). Mostly de novo; about 1 in 10,000–30,000 births (recalled). Features (recalled): Distinctive face: synophrys (joined eyebrows), long eyelashes, short upturned nose, long smooth philtrum, thin upper lip with downturned corners, micrognathia; Prenatal and postnatal growth restriction; microcephaly; Upper limb anomalies (small hands, oligodactyly, absent forearm); hirsutism; Intellectual disability (variable); autistic and self-injurious behaviour; Hearing loss; ptosis and myopia; congenital heart disease; cryptorchidism; Very common gastro-oesophageal reflux and feeding difficulty; malrotation and volvulus risk; Diagnosis (2018 first international consensus, via search summary): clinical scoring of cardinal and suggestive features, plus first-line next-generation sequencing of all CdLS-spectrum genes. Mosaicism is common, so buccal or skin testing may be needed if blood is negative (recalled). Management (via search summary; consensus R1–R68): GORD: suspect in everyone, since it may present as challenging behaviour; diet changes and PPI first line; endoscopy if persistent; fundoplication if medical treatment fails or the airway is at risk; Recalled: feeding and growth monitoring with CdLS growth charts; screening hearing, eyes and heart; renal ultrasound; consider malrotation with acute vomiting; behaviour, communication and educational support; manage self-injury by looking for pain (reflux, dental, otitis); anaesthesia precautions; genetic counselling;",
age: "Children (lifelong)", specs: ["paeds"],
keywords: ["Cornelia de Lange syndrome","NIPBL cohesinopathy","synophrys long eyelashes long philtrum","growth restriction microcephaly","upper limb reduction defect","self-injurious behaviour intellectual disability","gastro-oesophageal reflux challenging behaviour","malrotation volvulus syndrome","international consensus 2018","next-generation sequencing gene panel","hirsutism hearing loss","mosaicism buccal testing"],
related: ["microdeletion-syndromes","genetic-counselling","autism-spectrum-disorder","intellectual-disability-adult","short-stature","feeding-difficulties-child","hearing-loss","cleft-child","microcephaly-macrocephaly","undescended-testis-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with growth restriction, microcephaly, joined eyebrows, long lashes, long philtrum, small hands or limb defects and developmental delay may have Cornelia de Lange syndrome — confirm with a CdLS gene panel (NIPBL in over half; consider mosaicism), assume reflux in everyone (it can present as self-injury), and coordinate feeding, hearing, vision, heart, gut and behavioural care.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Gene</h4><p>NIPBL.</p></div>
<div><h4>Face</h4><p>Synophrys.</p></div>
<div><h4>Growth</h4><p>Restricted.</p></div>
<div><h4>Limbs</h4><p>Upper limb defects.</p></div>
<div><h4>GORD</h4><p>Assume.</p></div>
<div><h4>Behaviour</h4><p>Look for pain.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, genetic testing requires referral abroad; diagnosis is often clinical — feeding support, PPI and hearing screening can be arranged locally through paediatrics at JDWNRH and regional hospitals ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare multisystem syndrome ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cohesin dysfunction alters gene transcription during development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Scoring thresholds.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>As above; spectrum from mild to severe.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Fetal alcohol syndrome, Coffin–Siris, Rubinstein–Taybi, chromosomal disorders.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Gene panel, microarray, echo, renal US, audiology, ophthalmology, growth charts.</li></ul>
` },

{ id: "staging", title: "CdLS score tool", html: `
<p>Tick features: the tool calculates a clinical score.</p>
<div class="calc" data-calc="cdlscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary, GORD management, behaviour support.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("omeprazole")}; analgesia for pain-driven behaviour.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adults: reflux, Barrett's risk, behavioural change.</li><li>Mild (non-classic) forms: easy to miss.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["New self-injury", "Look for reflux, dental pain, otitis"],["Bilious vomiting", "Malrotation/volvulus — urgent surgery"],["Blood gene test negative, classic features", "Buccal/skin mosaic testing"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration, volvulus, Barrett's oesophagus, hearing loss.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular multidisciplinary review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Syndromic growth restriction + dysmorphism", [F.s("Clinical CdLS score"), F.a, F.d("Score ≥ threshold?"), F.b([["Yes", F.e("CdLS gene panel; MDT")], ["No", F.e("Microarray/other syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Behaviour labelled 'part of syndrome'", "Untreated pain", "Look for reflux"],["Ignoring bilious vomiting", "Volvulus", "Urgent imaging"],["Standard growth charts only", "Mislabelling", "CdLS charts"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest gene?", "NIPBL.")}
${qa("Intern/MO", "Very common GI problem?", "Gastro-oesophageal reflux.")}
${qa("Specialist", "Why test buccal cells?", "Mosaicism.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Kline AD et al. CdLS consensus (Nat Rev Genet 2018) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7136165/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MedlinePlus Genetics. CdLS (via search summary). <a href="https://medlineplus.gov/genetics/condition/cornelia-de-lange-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-3">CdLS consensus full text (via search summary). <a href="https://www.nature.com/articles/s41576-018-0031-0" target="_blank" rel="noopener">Nature</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, diagnosis, GORD", "<span class='warn'>Search summary</span>", "Consensus 2018"],["Features, mosaicism", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cdlscalc"]], "qc")}
` }
]
});
