/* ADNP syndrome (Helsmoortel-Van der Aa syndrome) — NEW (batch N-450, 22 Dec 2026). Related: autism-spectrum-disorder, devdelay-child, intellectual-disability-adult, epilepsy-child, genetic-counselling, microdeletion-syndromes, kleefstra-syndrome, coffin-siris-syndrome, floppy-infant, obesity-child. Sources (search summaries): GeneReviews ADNP-related disorder NBK355518 (hypotonia, speech and motor delay, mild-to-severe intellectual disability and characteristic facial features; common autism features; diagnosis by a heterozygous ADNP pathogenic variant, usually on exome sequencing; professional recommendation of exome or genome sequencing in developmental delay or intellectual disability; management section not retrieved); MedlinePlus (some never able to speak; digestive problems, obesity, seizures and heart abnormalities; 0.17 per cent of autism spectrum disorder, one of the commonest genetic causes); PMC6139063 cohort study (a specific autism subtype with preliminary genotype-phenotype correlation); secondary source on neuropsychiatric, nutritional, ophthalmological and cardiac care. The early primary tooth eruption as the key clinical sign, the facial features, the sociable behavioural phenotype with adolescent difficulties and reports of regression, the frequency and importance of visual problems, and the preliminary status of experimental treatments recalled, marked. Calculator: adnpcalc. */
registerPage({
id: "helsmoortel-van-der-aa-syndrome",
title: "ADNP syndrome (Helsmoortel-Van der Aa syndrome)",
subtitle: "GeneReviews and reference sources (via search summary): the core features are hypotonia, speech and motor delay, mild-to-severe intellectual disability and characteristic facial features, autism features are common, and some affected people are never able to speak, with other reported features including digestive system problems, obesity, seizures and heart abnormalities; the diagnosis is established by identification of a heterozygous ADNP pathogenic variant by molecular genetic testing, exome sequencing being most commonly used, and professional bodies recommend exome or genome sequencing for children with developmental delay or intellectual disability; the condition is estimated to account for 0.17 per cent of all cases of autism spectrum disorder, making it one of the most common genetic causes of that condition, and a cohort study describes a specific autism subtype with preliminary evidence of a correlation between genotype and phenotype; on management the retrieved material was thin, noting that treatments may be needed to address neuropsychiatric features, provide nutritional support and address any ophthalmological and cardiac findings that coexist, with the fuller management section not retrieved. Recalled: the single most useful clinical sign, and the one that should prompt testing, is the early teeth — a strikingly large proportion of these children erupt their primary teeth in the first weeks or months of life, far earlier than normal, which is so unusual that a history of neonatal or very early teeth in a hypotonic child with developmental delay is close to diagnostic, and parents often mention it spontaneously if asked; the facial features are a prominent forehead with a high hairline, a broad nasal bridge, a thin upper lip, downslanting or prominent palpebral fissures and a smooth philtrum, which are subtle and not the route to diagnosis; the behavioural phenotype combines autism with an unusually sociable and affectionate manner in many children, together with mood difficulties, sleep disturbance and severe behavioural problems in adolescence, and there are reports of regression, so loss of skills should be assessed rather than accepted; the practical care that is often overlooked is visual, because refractive error, strabismus and cortical visual impairment are frequent and treating them improves function, while feeding difficulty, constipation and recurrent infections need active attention; there is no disease-modifying treatment, though low-dose ketamine and a peptide derived from the ADNP protein have been trialled, and families frequently ask about them, so it is worth knowing that the evidence remains preliminary.",
age: "Children and adults", specs: ["neuro","paeds","psych"],
keywords: ["adnp syndrome","helsmoortel-van der aa syndrome","early primary tooth eruption","neonatal teeth with developmental delay","common genetic cause of autism","hypotonia with speech delay","regression in a syndromic child","visual impairment in intellectual disability"],
related: ["autism-spectrum-disorder","devdelay-child","intellectual-disability-adult","epilepsy-child","genetic-counselling","microdeletion-syndromes","kleefstra-syndrome","coffin-siris-syndrome","floppy-infant","obesity-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A hypotonic child with speech delay, intellectual disability and autism who erupted teeth in the first weeks or months of life has ADNP syndrome — the very early teeth are the sign that should prompt testing, and parents will mention them if asked; check vision, because refractive error, strabismus and cortical visual impairment are frequent and treating them improves function.${r(1,2)}</p>
<div class="glance">
<div><h4>Teeth</h4><p>Erupt early.</p></div>
<div><h4>Tone</h4><p>Low.</p></div>
<div><h4>Speech</h4><p>Delayed or absent.</p></div>
<div><h4>Autism</h4><p>Common.</p></div>
<div><h4>Eyes</h4><p>Check them.</p></div>
<div><h4>Test</h4><p>Exome.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask every hypotonic child with developmental delay when the first teeth appeared — eruption in the first weeks or months is unusual enough to point straight at this diagnosis. Arrange vision assessment, which is often overlooked, and address feeding, constipation and recurrent infection. If a child loses skills in adolescence, assess it rather than accepting it ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>One of the commonest single-gene causes of autism, about 0.17% of cases ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ADNP encodes activity-dependent neuroprotective protein, part of a chromatin remodelling complex; de novo truncating variants disturb neuronal development.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether experimental treatments help; evidence is preliminary.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypotonia, motor and speech delay, mild-to-severe intellectual disability; some never speak.</li><li>Very early primary tooth eruption, often in the first weeks or months.</li><li>Prominent forehead with high hairline, broad nasal bridge, thin upper lip, smooth philtrum; autism with an often sociable affectionate manner; seizures, obesity, digestive problems, heart abnormalities, visual impairment.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Kleefstra syndrome", "Synophrys, protruding tongue; EHMT1"],["Coffin-Siris syndrome", "Fifth nail hypoplasia; BAF complex"],["Pitt-Hopkins syndrome", "Breathing episodes while awake; TCF4"],["Idiopathic autism", "Exome sequencing normal"],["Prader-Willi syndrome", "Hyperphagia; 15q11 methylation"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Exome or genome sequencing, which is recommended for developmental delay or intellectual disability.</li><li>Vision assessment including refraction, strabismus and cortical visual function; EEG if seizures.</li><li>Echocardiography; feeding, constipation and nutrition review.</li></ul>
` },

{ id: "staging", title: "ADNP syndrome tool", html: `
<p>Enter age and age at first tooth, and note features: the tool flags the diagnostic clue and the care plan.</p>
<div class="calc" data-calc="adnpcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Developmental, speech and occupational therapy with alternative communication.${r(1,2)}</li><li>Treat neuropsychiatric features, sleep disturbance and adolescent behavioural problems; assess any loss of skills rather than accepting it.</li><li>Nutritional support; manage constipation and recurrent infection.</li><li>Address ophthalmological and cardiac findings; counsel that experimental treatments remain preliminary.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying treatment; low-dose ketamine and an ADNP-derived peptide have been trialled with preliminary evidence only.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: hypotonia, feeding and early teeth.</li><li>Adolescents: behavioural difficulty and possible regression.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Loss of skills in adolescence", "Assess formally; do not accept it"],["Family asking about ketamine or peptide treatment", "Evidence is preliminary; be clear"],["Poor engagement in therapy", "Check vision first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, obesity, aspiration and feeding failure, visual impairment, behavioural crisis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly development, behaviour, nutrition, vision and seizure review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypotonic child with speech delay and autism", [F.s("Ask when the first teeth erupted; exome or genome sequencing; vision assessment"), F.a, F.d("ADNP pathogenic variant found?"), F.b([["Yes", F.e("ADNP syndrome: therapies, vision and nutrition care, behavioural support")], ["No", F.e("Other genetic or idiopathic autism")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about tooth eruption", "The best clue missed", "Ask every time"],["Overlooking vision", "Function worse than it need be", "Assess formally"],["Accepting regression", "Treatable causes missed", "Investigate loss of skills"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "ADNP.")}
${qa("Intern/MO", "Which clinical clue should prompt testing?", "Very early primary tooth eruption.")}
${qa("Specialist", "What proportion of autism does it account for?", "About 0.17 per cent.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. ADNP-related disorder (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK355518/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. ADNP syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/adnp-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Core features, diagnosis and testing recommendation, autism proportion, reported associated problems", "<span class='warn'>Search summary</span>", "GeneReviews/MedlinePlus"],["Early tooth eruption as the key clue, facial features, behavioural phenotype and regression, visual problems, preliminary experimental treatments", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "adnpcalc"]], "qc")}
` }
]
});
