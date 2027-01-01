/* Malan syndrome — NEW (batch N-448, 22 Dec 2026). Related: sotos-syndrome, weaver-syndrome, tall-stature, devdelay-child, intellectual-disability-adult, genetic-counselling, microdeletion-syndromes, epilepsy-child, scoliosis, floppy-infant. Sources (search summaries): GeneReviews NFIX-related Malan syndrome NBK605494 (diagnosis by heterozygous NFIX pathogenic variant in about 75% or 19p13.2 deletion including NFIX in about 25%; no formal consensus criteria with suspicion at five of eight features; feeding therapy with low threshold for feeding evaluation or radiographic swallowing study and gastrostomy as needed; cancer risk in the same low-risk group as Sotos and Weaver syndromes); Macchiaiolo et al., Orphanet J Rare Dis 2022 (PMC11288048, 10.1186/s13023-024-03288-6 — high risk of childhood fractures, neurological and neurovegetative symptoms, noise sensitivity, Chiari malformation type 1; absence of guidelines; a second neoplasm case); Huynh et al. 2024 adult natural history; original case series PMC4402637 (macrocephaly, skeletal defects, developmental delay, prenatal overgrowth in 15%, common hypotonia, seizures and EEG anomalies commoner with microdeletions). The slender triangular-faced phenotype, prominence of anxiety and autistic features, optic nerve hypoplasia, the risk of misreading fractures as non-accidental injury, and the modest final height recalled, marked. Calculator: malancalc. */
registerPage({
id: "malan-syndrome",
title: "Malan syndrome",
subtitle: "GeneReviews and studies (via search summary): the diagnosis is established in a proband with suggestive findings and either a heterozygous pathogenic NFIX variant, in about 75% of affected individuals, or a heterozygous deletion of 19p13.2 that includes NFIX, in about 25%; there are no formal consensus diagnostic criteria, though the condition should be suspected in individuals with at least five of eight features including postnatal overgrowth, developmental delay or intellectual disability, behavioural problems and distinctive facial features; previously called Sotos syndrome 2, it is an ultrarare overgrowth syndrome with macrocephaly, skeletal defects and developmental delay, in which prenatal overgrowth can occur with birth weight above 2 standard deviations in 15% of cases, hypotonia is common, and seizures and electroencephalogram anomalies are common and more frequently observed among individuals with NFIX microdeletions; a 2022 single-centre surveillance report flagged previously unappreciated features including a high risk of bone fractures in childhood, neurological and neurovegetative symptoms, noise sensitivity and Chiari malformation type 1, and noted that the condition lacks guidelines for diagnosis, management and monitoring of evolving complications; feeding therapy is recommended with a low threshold for clinical feeding evaluation or radiographic swallowing study where there are signs of dysphagia, and a gastrostomy tube as needed; a 2024 adult study notes that an increasing number of individuals reach adult age though the natural history is poorly characterised, and stresses distinguishing this from Sotos syndrome to guide management; with respect to cancer, it appears to be in the same low-risk group as Sotos and Weaver syndromes, though the 2022 report recorded a second neoplasm case. Recalled: the phenotype that separates it from Sotos syndrome at the bedside is a thin, slender build with a triangular face, a prominent forehead and a pointed chin, deep-set eyes with downslanting fissures and often strabismus, and marked anxiety — children are long and thin rather than large and heavy, and the behavioural picture of anxiety, sometimes severe enough to be disabling, with autistic features and noise sensitivity, is far more prominent than in Sotos syndrome; the other features that matter practically are optic nerve hypoplasia and visual impairment, which should prompt early ophthalmological assessment, and the fragility of bone, since unexpected fractures in childhood have been described and are easily misread as non-accidental injury; as in other overgrowth syndromes the final height is less dramatically increased than early growth suggests, and families should be told that.",
age: "Newborns, children and adults", specs: ["paeds","neuro"],
keywords: ["malan syndrome","nfix overgrowth","19p13.2 deletion","sotos syndrome 2","tall thin child with triangular face","severe anxiety with overgrowth","optic nerve hypoplasia with tall stature","childhood fractures in overgrowth syndrome"],
related: ["sotos-syndrome","weaver-syndrome","tall-stature","devdelay-child","intellectual-disability-adult","genetic-counselling","microdeletion-syndromes","epilepsy-child","scoliosis","floppy-infant"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A long, thin child with a triangular face, prominent forehead, pointed chin, deep-set downslanting eyes, macrocephaly, developmental delay and marked anxiety has Malan syndrome, not Sotos syndrome — slender rather than large and heavy, anxious rather than placid; check the optic nerves early, and do not assume childhood fractures are non-accidental.${r(1,2)}</p>
<div class="glance">
<div><h4>Build</h4><p>Long, thin.</p></div>
<div><h4>Face</h4><p>Triangular.</p></div>
<div><h4>Mood</h4><p>Anxious.</p></div>
<div><h4>Eyes</h4><p>Check nerves.</p></div>
<div><h4>Bones</h4><p>Fracture easily.</p></div>
<div><h4>Gene</h4><p>NFIX.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a tall thin child with developmental delay and disabling anxiety is worth testing for NFIX rather than being managed as behavioural difficulty alone. Arrange ophthalmological assessment for optic nerve hypoplasia, assess feeding and swallowing early, and remember that unexpected fractures in this syndrome are a recognised feature, not in themselves evidence of injury ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Ultrarare overgrowth syndrome, formerly called Sotos syndrome 2 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>NFIX haploinsufficiency, by variant or 19p13.2 deletion, disturbs transcriptional control of growth and neural development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No guidelines exist for management or surveillance.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Postnatal overgrowth with macrocephaly in a slender child; prenatal overgrowth in about 15%.</li><li>Developmental delay or intellectual disability, hypotonia, seizures and electroencephalogram anomalies, commoner with microdeletions.</li><li>Triangular face with prominent forehead and pointed chin, deep-set downslanting eyes, strabismus; anxiety, autistic features, noise sensitivity; childhood fractures; Chiari malformation type 1.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sotos syndrome", "Heavier build, long narrow face, less anxiety; NSD1"],["Weaver syndrome", "Camptodactyly, doughy skin, hoarse cry; EZH2"],["Marfan syndrome", "Lens dislocation, aortic root dilatation"],["Tatton-Brown-Rahman syndrome", "DNMT3A; different face"],["Fragile X syndrome", "Large ears and testes; FMR1"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NFIX sequencing and chromosomal microarray for 19p13.2 deletion.</li><li>Ophthalmological assessment for optic nerve hypoplasia and strabismus; EEG if seizures.</li><li>Feeding and swallowing evaluation; MRI for Chiari malformation where symptomatic; bone health review after fractures.</li></ul>
` },

{ id: "staging", title: "Malan syndrome tool", html: `
<p>Enter height Z, head circumference Z and age, and note features: the tool separates it from Sotos syndrome and lists the assessments.</p>
<div class="calc" data-calc="malancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Feeding therapy with a low threshold for swallowing assessment; gastrostomy where needed.${r(1,2)}</li><li>Early ophthalmological and developmental assessment; educational support.</li><li>Active treatment of anxiety, which can be disabling; manage noise sensitivity environmentally.</li><li>Cancer risk is low, as in Sotos and Weaver syndromes — no intensive surveillance.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-specific drug; antiseizure and anxiety treatment as indicated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: hypotonia, feeding and growth dominate.</li><li>Adults: natural history is poorly characterised; follow for anxiety, seizures and spine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Unexpected fracture", "Recognised feature; assess bone health before concluding injury"],["Headache or neck pain", "Consider Chiari malformation type 1"],["Disabling anxiety", "Treat actively rather than accepting it"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures, scoliosis, seizures, visual impairment, feeding failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly growth, development, vision, behaviour and spine review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tall child with macrocephaly and developmental delay", [F.s("NFIX sequencing and microarray; also test NSD1"), F.a, F.d("NFIX variant or 19p13.2 deletion found?"), F.b([["Yes", F.e("Malan syndrome: feeding, vision, anxiety and bone care")], ["No", F.e("Sotos syndrome or another overgrowth disorder")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it Sotos syndrome", "Wrong gene and different problems", "Slender build and anxiety point here"],["Missing optic nerve hypoplasia", "Visual impairment unaddressed", "Assess eyes early"],["Assuming fractures mean injury", "Wrongful accusation", "Know the bone fragility"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "NFIX.")}
${qa("Intern/MO", "What proportion have a 19p13.2 deletion?", "About a quarter.")}
${qa("Specialist", "How does it differ from Sotos syndrome?", "Slender build, triangular face and prominent anxiety.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. NFIX-related Malan syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK605494/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Macchiaiolo et al. Malan syndrome surveillance report (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11288048/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics and proportions, suspicion threshold, core features, feeding guidance, low cancer risk, newly described features", "<span class='warn'>Search summary</span>", "GeneReviews/2022 report"],["Slender triangular phenotype, prominence of anxiety, optic nerve hypoplasia, fracture misinterpretation, final height", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "malancalc"]], "qc")}
` }
]
});
