/* Aspartylglucosaminuria — NEW (batch N-440, 22 Dec 2026). Related: lysosomal-storage-disorders, alpha-mannosidosis, inborn-errors-metabolism, intellectual-disability-adult, devdelay-child, hearing-loss, epilepsy-child, osteoporosis-adult, dental-caries, genetic-counselling. Sources (search summaries): Aspartylglycosaminuria: a review, Orphanet J Rare Dis 2016 (PMC5134220, 10.1186/s13023-016-0544-6 — autosomal recessive lysosomal disease from AGA variants, Finnish founder effect with 98% of 115 patients homozygous for the same changes, carrier rate 1 in 50–60, gene of nine exons on 4q34.3, stem cell transplantation not effective); GeneReviews NBK599378 (sequence analysis first then deletion and duplication analysis; carrier and prenatal testing simplified in Finland); MedlinePlus Genetics (healthy at birth with normal early childhood development, later delay, loss of speech, coarse features, adult psychological disorders and seizures, bone weakness, joint hypermobility, loose skin, poor oral health); PubMed 10571008; OMIM 208400. The misleading normal early course and delayed diagnosis, the subtlety of the facial coarsening, growth and posture, the behavioural and psychiatric trajectory, the other systemic findings, and urinary oligosaccharide screening recalled, marked. Calculator: agucalc. */
registerPage({
id: "aspartylglucosaminuria",
title: "Aspartylglucosaminuria",
subtitle: "GeneReviews and reviews (via search summary): an autosomal recessive lysosomal storage disease caused by variants in AGA, which result in deficiency of the aspartylglucosaminidase enzyme in lysosomes, preventing the normal breakdown of glycoproteins; it is most common in Finland, where screening of 115 patients showed 98% homozygous for the same two nucleotide changes, often described as the C163S Finnish variant, with the gene comprising nine exons on 4q34.3 and a carrier rate estimated at 1 in 50–60 among Finns; infants appear healthy at birth and development is typically normal throughout early childhood, with later features of developmental delay, loss of speech and coarse facial features early in childhood, while adults often have psychological disorders and may develop seizures, and other features include bone weakness, joint hypermobility, loose skin and poor oral health; diagnosis is by sequence analysis of AGA first, to detect missense, nonsense and splice site variants and small intragenic deletions or insertions, followed by deletion and duplication analysis if that finds one or no variant, and carrier and prenatal diagnosis are simplified in Finland because of the common variant; allogeneic stem cell transplantation has not proved effective, and management is symptomatic with genetic counselling. Recalled: the clinical course is the distinguishing feature and is worth knowing because it misleads — these children are genuinely normal for the first years, often learning to speak in sentences, and then slowly regress from school age onwards, so the family and the school see a child who \"stopped progressing\" rather than one who was always delayed, and the diagnosis is frequently delayed by years; the coarsening of the face is gradual and subtle compared with the mucopolysaccharidoses — a broad flat nose, thick lips, sagging cheeks and a short neck — and is often only obvious on comparing photographs over several years; growth is relatively spared in childhood with a growth spurt in adolescence, after which adults are of near-normal height but have a characteristic stooped posture; behavioural change in adolescence with hyperactivity, then apathy and mood disorder in adult life, is the feature families find hardest, and intellectual disability progresses so that most adults need full support; other findings include recurrent respiratory and ear infections in childhood, lens opacities, mild skeletal dysplasia with osteopenia and early osteoarthritis, and seizures in a minority; the screening test is urinary oligosaccharide chromatography, which shows the characteristic aspartylglucosamine band and is cheap, with confirmation by white-cell enzyme assay or AGA sequencing; management is symptomatic — educational and behavioural support, treatment of infections and hearing loss, dental care, physiotherapy for joints, and psychiatric support in adult life.",
age: "Children and adults", specs: ["paeds","neuro","medicine"],
keywords: ["aspartylglucosaminuria","aga gene","aspartylglucosaminidase","finnish disease heritage","normal then regressing child","coarse features slow onset","urinary oligosaccharides","adult psychiatric decline with intellectual disability"],
related: ["lysosomal-storage-disorders","alpha-mannosidosis","inborn-errors-metabolism","intellectual-disability-adult","devdelay-child","hearing-loss","epilepsy-child","osteoporosis-adult","dental-caries","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who developed normally, spoke in sentences and then slowly stopped progressing from school age, whose face has coarsened so gradually that only old photographs show it, has aspartylglucosaminuria; urinary oligosaccharide chromatography is the cheap screening test, the adult picture is intellectual disability with apathy and mood disorder, and treatment is symptomatic — transplantation has not proved effective.${r(1,2)}</p>
<div class="glance">
<div><h4>Early</h4><p>Normal.</p></div>
<div><h4>Then</h4><p>Slow regression.</p></div>
<div><h4>Face</h4><p>Coarsens slowly.</p></div>
<div><h4>Screen</h4><p>Urine sugars.</p></div>
<div><h4>Adult</h4><p>Apathy, mood.</p></div>
<div><h4>Treat</h4><p>Support only.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child who learned to speak and then lost skills over years should have urinary oligosaccharides sent rather than being assumed to have cerebral palsy or a behavioural problem. Ask the family for old photographs — the gradual coarsening of the face is often obvious only on comparison. Care is educational, dental, orthopaedic and psychiatric ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare worldwide; concentrated in Finland with a strong founder effect ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Aspartylglucosaminidase deficiency blocks the final step of glycoprotein degradation, so aspartylglucosamine accumulates in lysosomes throughout the body and brain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether any disease-modifying treatment helps.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Normal early childhood, then slow regression from school age with loss of speech.</li><li>Gradual facial coarsening; joint hypermobility, loose skin, osteopenia.</li><li>Adults: intellectual disability, apathy and mood disorder, sometimes seizures.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Alpha-mannosidosis", "Deafness prominent; different oligosaccharide pattern"],["Mucopolysaccharidoses", "Raised urinary glycosaminoglycans, earlier coarsening"],["Sanfilippo syndrome", "Behavioural regression from toddler years, heparan sulphate"],["Neuronal ceroid lipofuscinosis", "Visual failure, seizures, faster decline"],["Idiopathic intellectual disability", "No regression or oligosacchariduria"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinary oligosaccharide chromatography.</li><li>White-cell aspartylglucosaminidase activity; AGA sequencing, then deletion and duplication analysis.</li><li>Audiometry, eye examination, skeletal and dental assessment.</li></ul>
` },

{ id: "staging", title: "Aspartylglucosaminuria tool", html: `
<p>Enter age and age at first regression: the tool frames the course and the support plan.</p>
<div class="calc" data-calc="agucalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Educational and behavioural support adapted to a declining trajectory.${r(1,2)}</li><li>Treat recurrent infections and hearing loss; dental care.</li><li>Physiotherapy for joints; manage osteopenia and early osteoarthritis.</li><li>Psychiatric support in adolescence and adult life; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying therapy; stem cell transplantation has not proved effective.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Finnish ancestry: one common variant makes carrier and prenatal testing simple.</li><li>Adults: psychiatric symptoms dominate and need active treatment.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["School reports a child who has stopped progressing", "Take regression seriously; send urinary oligosaccharides"],["Apathy and mood change in a young adult", "Expected part of the disease; treat and support, do not dismiss"],["Joint pain in adult life", "Early osteoarthritis and osteopenia — physiotherapy and bone care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progressive intellectual disability, psychiatric illness, seizures, fractures, dental disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly multidisciplinary review through childhood; annual in adult life.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with regression after normal early development", [F.s("Urinary oligosaccharides; compare old photographs"), F.a, F.d("Aspartylglucosamine band present?"), F.b([["Yes", F.e("Aspartylglucosaminuria: enzyme and AGA testing, supportive care")], ["No", F.e("Other storage and neurodegenerative disorders")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Assuming lifelong delay", "Diagnosis missed for years", "Ask whether skills were lost"],["Overlooking slow facial change", "Storage disease not considered", "Compare photographs"],["Treating adult apathy as laziness", "Untreated mood disorder", "Psychiatric assessment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme?", "Aspartylglucosaminidase.")}
${qa("Intern/MO", "Which screening test?", "Urinary oligosaccharide chromatography.")}
${qa("Specialist", "Why is it commonest in Finland?", "A founder variant, with almost all Finnish patients homozygous for it.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Aspartylglycosaminuria: a review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5134220/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">MedlinePlus Genetics. Aspartylglucosaminuria (via search summary). <a href="https://medlineplus.gov/genetics/condition/aspartylglucosaminuria" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["AGA genetics and founder effect, clinical features by age, testing strategy, transplantation", "<span class='warn'>Search summary</span>", "Review/GeneReviews"],["Misleading early course, subtle facial change, psychiatric trajectory, urine screening", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "agucalc"]], "qc")}
` }
]
});
