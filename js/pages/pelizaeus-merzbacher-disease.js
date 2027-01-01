/* Pelizaeus–Merzbacher disease — NEW (batch N-433, 22 Dec 2026). Related: hereditary-spastic-paraplegia, metachromatic-leukodystrophy, canavan-disease, floppy-infant, cerebral-palsy, nystagmus-approach, spasticity-management, devdelay-child, scoliosis, genetic-counselling. Sources (search summaries): GeneReviews PLP1 disorders NBK1182 (PubMed 20301361 — continuum from Pelizaeus–Merzbacher disease to spastic paraplegia 2, PLP1 null syndrome and HEMS, hemizygous variant in males and heterozygous variant with signs in females, hypomyelination on MRI, raised white matter N-acetylaspartate with duplications mimicking Canavan disease, multidisciplinary management with gastrostomy, antiepileptics and spasticity treatment); MedlinePlus Genetics PLP1 and Pelizaeus–Merzbacher disease (duplication 50–70%, nystagmus typical, deletions under 2%). X-linked inheritance and male predominance, the classic and connatal presentations with pendular nystagmus and titubation, preserved comprehension, the hypomyelination versus demyelination distinction on serial MRI, the need for duplication-specific testing, and the supportive care list recalled, marked. Calculator: pmdcal. */
registerPage({
id: "pelizaeus-merzbacher-disease",
title: "Pelizaeus–Merzbacher disease",
subtitle: "GeneReviews and MedlinePlus (via search summary): PLP1 disorders form a continuum running from Pelizaeus–Merzbacher disease to spastic paraplegia type 2, and the chapter also lists PLP1 null syndrome and hypomyelination of early myelinating structures as included phenotypes; in a male proband diagnosis rests on finding a hemizygous pathogenic PLP1 variant, while in a female it usually depends on neurological signs, family history and a heterozygous variant, and heterozygous females can have mild to moderate signs; a PLP1 duplication accounts for roughly 50 to 70 percent of variants causing Pelizaeus–Merzbacher disease, nystagmus is a typical feature, and whole-gene deletions cause under 2 percent of cases; MRI shows findings consistent with hypomyelination, and PLP1 duplications may show increased white matter N-acetylaspartate, which can mimic Canavan disease; an older translated version of the chapter recommends a multidisciplinary team, gastrostomy for severe dysphagia, antiepileptics for seizures, and spasticity treatments such as baclofen, diazepam, tizanidine and botulinum toxin. Recalled: X-linked recessive, so affected individuals are almost always boys; the classic form presents in the first weeks to months with pendular nystagmus (often the first sign, sometimes present from birth) and head titubation, hypotonia that later becomes spasticity, stridor in some, and delayed or absent motor milestones — many never walk and develop dystonia, ataxia, optic atrophy and progressive spastic quadriparesis, with cognition often better than the motor picture suggests; the connatal form is the most severe, with nystagmus and respiratory difficulty from birth and death in childhood; at the mild end, spastic paraplegia type 2 presents in later childhood or adult life with spasticity and sometimes sensory and autonomic features, and is compatible with a normal lifespan; MRI shows diffuse hypomyelination — white matter that stays with the T2 signal of an unmyelinated newborn rather than losing previously formed myelin, which is why the pattern barely changes over years and why serial scans help distinguish hypomyelination from demyelination; testing must look specifically for duplication (multiplex ligation-dependent probe amplification or array), since sequencing alone misses the commonest cause; management is supportive — physiotherapy and postural care to prevent contractures and scoliosis, spasticity treatment, seizure treatment, feeding and nutrition with gastrostomy where needed, respiratory care and chest physiotherapy, communication aids since comprehension often exceeds expression, and carrier testing and counselling for mothers and sisters.",
age: "Newborns, infants, children and adults", specs: ["neuro","paeds"],
keywords: ["pelizaeus merzbacher","plp1","hypomyelination","pendular nystagmus infant boy","head titubation floppy infant","x-linked leukodystrophy","spastic paraplegia 2","never walked spastic boy"],
related: ["hereditary-spastic-paraplegia","metachromatic-leukodystrophy","canavan-disease","floppy-infant","cerebral-palsy","nystagmus-approach","spasticity-management","devdelay-child","scoliosis","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby boy with pendular nystagmus in the first weeks of life, head nodding and hypotonia that later turns into spasticity, who misses motor milestones while understanding more than he can show, has Pelizaeus–Merzbacher disease; MRI shows white matter that never myelinated rather than myelin that was lost, and because a PLP1 duplication causes most cases, the test must specifically look for copy number change — sequencing alone will miss it.${r(1,2)}</p>
<div class="glance">
<div><h4>Boys</h4><p>X-linked.</p></div>
<div><h4>First sign</h4><p>Nystagmus.</p></div>
<div><h4>Head</h4><p>Titubation.</p></div>
<div><h4>MRI</h4><p>Never myelinated.</p></div>
<div><h4>Test</h4><p>Look for duplication.</p></div>
<div><h4>Mind</h4><p>Better than it looks.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a floppy baby boy with constant to-and-fro eye movements from early infancy should have an MRI and, crucially, a test that detects PLP1 duplication — a normal sequencing result does not exclude the diagnosis. Local care is posture and contracture prevention, feeding support, spasticity treatment with ${dr("baclofen")} or ${dr("diazepam")}, and communication aids ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare X-linked hypomyelinating leukodystrophy; a continuum to spastic paraplegia type 2 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>PLP1 encodes the main myelin protein of the central nervous system; extra copies or abnormal protein overload oligodendrocytes, so myelin is never properly formed.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Phenotype boundaries along the continuum.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pendular nystagmus and head titubation in early infancy.</li><li>Hypotonia becoming spasticity; delayed or absent walking; dystonia and ataxia.</li><li>Milder end: spastic paraplegia type 2 with normal lifespan.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Canavan disease", "Macrocephaly, high urinary N-acetylaspartate"],["Cerebral palsy", "Static, with a perinatal event; MRI differs"],["Congenital nystagmus alone", "No spasticity or white matter change"],["Other hypomyelinating leukodystrophies", "Gene panel needed (e.g. GJC2, TUBB4A)"],["Spinal muscular atrophy", "Denervation, no nystagmus or white matter change"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>PLP1 duplication testing (MLPA or array) plus sequencing.</li><li>MRI brain — hypomyelination unchanged on serial scans.</li><li>Hip and spine review; swallow and respiratory assessment.</li></ul>
` },

{ id: "staging", title: "PLP1 disorders tool", html: `
<p>Enter age and motor level: the tool guides testing and supportive care.</p>
<div class="calc" data-calc="pmdcal"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Physiotherapy and posture care to prevent contractures and scoliosis.${r(1,2)}</li><li>Spasticity treatment; antiseizure medicines if seizures occur.</li><li>Nutrition and gastrostomy for severe dysphagia; chest care.</li><li>Communication aids; carrier testing for mothers and sisters.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying treatment; spasticity and seizure control are the mainstays.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Carrier females: may have mild spasticity later in life.</li><li>Connatal form: respiratory support and palliative planning from birth.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Negative PLP1 sequencing", "Test for duplication before excluding the diagnosis"],["Progressive scoliosis", "Early orthopaedic referral and seating assessment"],["Recurrent chest infection", "Swallow assessment, chest physiotherapy, gastrostomy"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Contractures, scoliosis, aspiration, respiratory failure, epilepsy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly multidisciplinary review including orthopaedics and respiratory care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant boy with pendular nystagmus and hypotonia", [F.s("MRI brain; PLP1 duplication testing and sequencing"), F.a, F.d("PLP1 duplication or pathogenic variant?"), F.b([["Yes", F.e("PLP1 disorder: supportive care, posture, feeding, counselling")], ["No", F.e("Hypomyelination gene panel and other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sequencing only", "Commonest cause missed", "Test for duplication"],["Assuming poor comprehension", "Child left without communication", "Provide aids; assume understanding"],["Labelling as cerebral palsy", "No counselling for the family", "Early MRI in a floppy boy with nystagmus"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "X-linked.")}
${qa("Intern/MO", "Commonest genetic mechanism?", "PLP1 duplication, in 50–70%.")}
${qa("Specialist", "Hypomyelination or demyelination?", "Hypomyelination — myelin is never formed, so serial MRI changes little.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. PLP1 disorders (via search summary). <a href="https://www.pubmed.ncbi.nlm.nih.gov/20301361/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">MedlinePlus Genetics. Pelizaeus–Merzbacher disease (via search summary). <a href="https://medlineplus.gov/genetics/condition/pelizaeus-merzbacher-disease" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["PLP1 continuum, diagnostic basis, duplication frequency, management list", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Clinical course, preserved comprehension, hypomyelination pattern, testing caveat", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pmdcal"]], "qc")}
` }
]
});
