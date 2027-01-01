/* Alpha-mannosidosis — NEW (batch N-437, 22 Dec 2026). Related: lysosomal-storage-disorders, inborn-errors-metabolism, hearing-loss, gm1-gangliosidosis, devdelay-child, intellectual-disability-adult, splenomegaly-approach, scoliosis, cataract, genetic-counselling. Sources (search summaries): GeneReviews Alpha-mannosidosis NBK1396 (PubMed 20301570 — diagnosis by deficient acid alpha-mannosidase in leukocytes or nucleated cells and/or biallelic MAN2B1 variants, autosomal recessive, no clear genotype–phenotype correlation); FDA approval announcement for Lamzede (velmanase alfa) for non-CNS manifestations, weekly dosing; PMC7149402, PMC7463052, PMC11667663 (velmanase alfa well tolerated and regarded as standard treatment, enzyme replacement, haematopoietic stem cell transplantation and supportive care, transplantation preventing neurocognitive decline in young severely affected patients, up to 12 years of follow-up, need for lifelong therapy); NICE HST29 committee papers. The clinical phenotype including facial and skeletal features, the triad of immune deficiency, hearing loss and intellectual disability, psychiatric episodes, arthropathy and eye findings, urinary oligosaccharide screening, and the practical management list recalled, marked. Calculator: amancalc. */
registerPage({
id: "alpha-mannosidosis",
title: "Alpha-mannosidosis",
subtitle: "GeneReviews, regulatory documents and reviews (via search summary): diagnosis is established in a proband by identification of deficiency of the lysosomal enzyme acid alpha-mannosidase in leukocytes or other nucleated cells and/or by identification of biallelic pathogenic or likely pathogenic variants in MAN2B1 on molecular genetic testing, inheritance is autosomal recessive, and there is no clear correlation between genotype and phenotype; velmanase alfa is the main targeted therapy, has been very well tolerated and is now regarded as a standard treatment, with management options comprising enzyme replacement therapy, haematopoietic stem cell transplantation and comprehensive supportive care, and transplantation may prevent neurocognitive decline and early death in young, severely affected patients; the FDA approved velmanase alfa for the non-central nervous system manifestations and the European approval covers long-term treatment of non-neurological manifestations in mild and moderate forms, with United States dosing of 1 mg/kg once every week; follow-up of up to 12 years indicates continued benefit with a favourable safety profile and no significant immunogenicity concerns, and because the disease is progressive the authors stress the need for lifelong enzyme replacement. Recalled: an oligosaccharidosis rather than a mucopolysaccharidosis, but it looks like one — coarse facial features, a large head, prominent forehead, flattened nasal bridge, widely spaced teeth and a thickened tongue, with dysostosis multiplex, hepatosplenomegaly and umbilical or inguinal hernias; the three features that should prompt testing are the combination of recurrent infections in infancy from an antibody deficiency that improves with age, sensorineural hearing loss which is almost universal and often the earliest objective finding, and slowly progressive intellectual disability with speech far more affected than comprehension; other features include ataxia from cerebellar atrophy, hydrocephalus in some, psychiatric episodes in adolescence and adulthood with confusion, anxiety and hallucinations that are transient and often follow stress, destructive arthropathy and knee deformity, corneal and lens opacities, and muscle weakness; the urinary oligosaccharide screen is a cheap first test and is abnormal, with confirmation by white-cell enzyme assay and MAN2B1 sequencing; management — enzyme replacement for non-neurological disease, consideration of transplantation early in severely affected young children before neurological damage, hearing aids from early childhood, grommets for recurrent otitis, immunisation and prompt treatment of infection, orthopaedic and physiotherapy input, hydrocephalus surveillance, and educational support that accounts for better understanding than speech suggests.",
age: "Infants, children and adults", specs: ["paeds","ent","medicine"],
keywords: ["alpha-mannosidosis","man2b1","oligosaccharidosis","coarse features with deafness","urinary oligosaccharides","velmanase alfa","recurrent infections and hearing loss child","dysostosis multiplex"],
related: ["lysosomal-storage-disorders","inborn-errors-metabolism","hearing-loss","gm1-gangliosidosis","devdelay-child","intellectual-disability-adult","splenomegaly-approach","scoliosis","cataract","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with coarse features and dysostosis who has had repeated infections in infancy, has sensorineural hearing loss, and speaks far less than they understand has alpha-mannosidosis; urinary oligosaccharides are a cheap screen, white-cell enzyme assay confirms it, velmanase alfa now treats the non-neurological disease, and stem cell transplantation early in severely affected young children may prevent neurocognitive decline.${r(1,2)}</p>
<div class="glance">
<div><h4>Face</h4><p>Coarse, big head.</p></div>
<div><h4>Ears</h4><p>Deaf, infected.</p></div>
<div><h4>Speech</h4><p>Worse than sense.</p></div>
<div><h4>Screen</h4><p>Urine sugars.</p></div>
<div><h4>Drug</h4><p>Velmanase alfa.</p></div>
<div><h4>Early</h4><p>Consider transplant.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, hearing assessment is the single most useful step in a child with coarse features and repeated ear infections — the deafness is almost universal and hearing aids change schooling. A urinary oligosaccharide screen can be sent to a referral laboratory. Enzyme replacement is not available here, so plan around hearing, infections, orthopaedics and education ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive oligosaccharidosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Acid alpha-mannosidase deficiency leaves mannose-rich oligosaccharides undigested in lysosomes throughout bone, brain, immune cells and connective tissue.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>When to choose transplantation over enzyme replacement.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Coarse features, macrocephaly, dysostosis multiplex, hernias, hepatosplenomegaly.</li><li>Recurrent infections in infancy; near-universal sensorineural hearing loss.</li><li>Slow intellectual decline with speech worse than comprehension; ataxia; episodic psychiatric disturbance.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Mucopolysaccharidoses", "Raised urinary glycosaminoglycans"],["GM1 gangliosidosis", "Beta-galactosidase deficiency, cherry-red spot"],["Aspartylglucosaminuria", "Different urinary oligosaccharide pattern"],["Hypothyroidism", "Thyroid tests; reversible"],["Primary immunodeficiency", "No skeletal or facial features"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinary oligosaccharide screen.</li><li>Leukocyte acid alpha-mannosidase activity; MAN2B1 sequencing.</li><li>Audiometry, skeletal survey, MRI, immunoglobulins.</li></ul>
` },

{ id: "staging", title: "Alpha-mannosidosis tool", html: `
<p>Enter age and hearing threshold: the tool sets out treatment and surveillance.</p>
<div class="calc" data-calc="amancalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Velmanase alfa weekly for non-neurological manifestations, lifelong.${r(1,2)}</li><li>Consider haematopoietic stem cell transplantation early in severely affected young children.</li><li>Hearing aids from early childhood; grommets for recurrent otitis; immunisation.</li><li>Orthopaedic and physiotherapy input; hydrocephalus surveillance; educational support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Enzyme replacement does not cross into the central nervous system, which is why transplantation is considered for neurological disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: infections dominate and improve with age.</li><li>Adolescents and adults: transient psychiatric episodes, often after stress.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Acute confusion and hallucinations", "Usually transient; supportive care, exclude infection"],["Repeated otitis with poor speech", "Grommets and hearing aids; reassess speech after"],["Deciding on transplantation", "Best before neurocognitive damage; specialist discussion"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Deafness, intellectual disability, arthropathy, hydrocephalus, recurrent infection.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly multidisciplinary review with audiology, orthopaedics and development.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Coarse features with deafness and recurrent infection", [F.s("Urinary oligosaccharides; leukocyte enzyme assay"), F.a, F.d("Acid alpha-mannosidase low?"), F.b([["Yes", F.e("Alpha-mannosidosis: MAN2B1 testing, enzyme replacement or transplant, hearing care")], ["No", F.e("Mucopolysaccharidoses and other storage disorders")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Missing the hearing loss", "Speech and schooling suffer", "Audiometry early and annually"],["Assuming poor understanding", "Education pitched too low", "Comprehension exceeds speech"],["Delaying transplant discussion", "Irreversible decline", "Decide early in severe disease"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme?", "Acid alpha-mannosidase.")}
${qa("Intern/MO", "Which cheap screening test?", "Urinary oligosaccharides.")}
${qa("Specialist", "Why is transplantation considered despite enzyme therapy?", "Enzyme replacement does not treat central nervous system disease.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Alpha-mannosidosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/sites/books/NBK1396/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">FDA approves first enzyme replacement therapy for alpha-mannosidosis (via search summary). <a href="https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-first-enzyme-replacement-therapy-rare-alpha-mannosidosis" target="_blank" rel="noopener">FDA</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Enzyme and genetic diagnosis, velmanase alfa indication and dosing, transplant role", "<span class='warn'>Search summary</span>", "GeneReviews/FDA/reviews"],["Clinical phenotype, hearing and immune features, psychiatric episodes, urine screening", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "amancalc"]], "qc")}
` }
]
});
