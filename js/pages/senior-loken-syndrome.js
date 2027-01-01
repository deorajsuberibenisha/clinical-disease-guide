/* Senior-Loken syndrome — NEW (batch N-454, 22 Dec 2026). Related: nephronophthisis, retinitis-pigmentosa, ckd-child, joubert-syndrome, bardet-biedl-syndrome, nystagmus-approach, genetic-counselling, hearing-loss, short-stature, primary-ciliary-dyskinesia. Sources (search summaries): Otto et al., Nat Genet 2005 10.1038/ng1520 (IQCB1/NPHP5 as the most frequent cause; ciliary expression in photoreceptors and renal epithelia); MedlinePlus Genetics and NORD (pigmentary retinopathy in all patients; no treatment to prevent progression of vision loss; careful management of uraemia and diet); PMC7614377 cohort of 19 (9 of 19, 47.4%, with end-stage renal failure at presentation; 10 with non-syndromic IQCB1 retinopathy and preserved renal function); PMC12294219 Korean cohort of 17 (NPHP1 35.3%, NPHP4 and IQCB1 29.4% each); PMC11752837 (simultaneous renal and ocular evaluation at initial diagnosis; deletion-capable genetic testing because NPHP1 deletion is commonest; renal ultrasound with normal-sized echogenic kidneys and corticomedullary cysts; early diagnosis able to delay progression, with dialysis or transplantation once end-stage). The separation of the two halves between clinics and the resulting delay, the reciprocal testing rule, the severity of early retinal disease amounting to Leber congenital amaurosis, the bland renal presentation, and the practical messages on transplantation and low-vision services recalled, marked. Calculator: slscalc. */
registerPage({
id: "senior-loken-syndrome",
title: "Senior-Loken syndrome",
subtitle: "Reference sources and cohorts (via search summary): IQCB1, also called NPHP5, was identified as the most frequent cause in a 2005 positional cloning study, its protein being expressed in primary cilia, organelles vital for the function of both retinal photoreceptors and renal epithelia, and IQCB1 variants can also cause retinopathy without kidney disease, since in one cohort of 19 patients nine, or 47.4%, had end-stage renal failure at presentation while the other ten had non-syndromic retinopathy and kept normal renal function through last follow-up; the retinal disease is typically pigmentary, with one source stating that all patients have a pigmentary retinopathy and another that all individuals with IQCB1 variants have retinitis pigmentosa; at least ten ciliary genes are implicated including NPHP1, NPHP4, CEP290 and SDCCAG8, and among 17 Korean patients NPHP1 was most common at 35.3%, followed by NPHP4 and IQCB1 at 29.4% each; diagnosis relies on genetic testing and clinical examination, renal ultrasound may show kidneys of normal size with increased echogenicity and corticomedullary cysts, and because kidney function can be normal at first, simultaneous comprehensive evaluations of both renal and ocular function should be performed at the initial diagnosis, with testing able to detect deletions since the commonest variant is a deletion of NPHP1; early diagnosis of nephronophthisis can be managed and delay the progression of kidney failure, though once end-stage kidney disease develops dialysis or transplantation is required, there is currently no treatment to prevent the progression of vision loss, uraemia needs careful management and diet must be carefully monitored. Recalled: the reason this diagnosis is missed is that the two halves present to different clinics years apart — an ophthalmologist sees a child with night blindness and a pigmentary retinopathy and calls it isolated retinitis pigmentosa, while the kidney disease is silent and is found only when the child arrives in renal failure, so the single action that matters is that EVERY child with an early-onset pigmentary retinopathy must have creatinine, urine concentrating ability and a renal ultrasound, and every child with nephronophthisis must have an electroretinogram and retinal examination; the retinal disease is often severe and early, amounting to Leber congenital amaurosis with nystagmus and poor vision from the first months when CEP290 or IQCB1 is responsible, so a blind infant with wandering eyes needs the kidneys checked; the kidney disease is the same nephronophthisis described elsewhere, bland on urinalysis with polyuria, nocturia, secondary enuresis and anaemia out of proportion to the creatinine, and the kidneys are small or normal rather than enlarged; the practical messages are that nothing slows either the retinal or the renal disease, that transplantation works well because nephronophthisis does not recur in the graft, and that a child who will lose vision should have low-vision services and braille teaching arranged early rather than after sight has gone.",
age: "Infants, children and young adults", specs: ["neph","eye","paeds"],
keywords: ["senior-loken syndrome","nephronophthisis with retinitis pigmentosa","iqcb1 nphp5","check kidneys in early retinal dystrophy","blind infant with nystagmus and kidney disease","renal-retinal dysplasia","bland urine with pigmentary retinopathy","no treatment slows either"],
related: ["nephronophthisis","retinitis-pigmentosa","ckd-child","joubert-syndrome","bardet-biedl-syndrome","nystagmus-approach","genetic-counselling","hearing-loss","short-stature","primary-ciliary-dyskinesia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Nephronophthisis with a pigmentary retinopathy — and the two halves reach different clinics years apart, so every child with an early retinal dystrophy needs creatinine and a renal ultrasound, and every child with nephronophthisis needs an electroretinogram. The kidney disease is silent until renal failure; nothing slows either half.${r(1,2)}</p>
<div class="glance">
<div><h4>Eyes</h4><p>Pigmentary.</p></div>
<div><h4>Kidneys</h4><p>Silent.</p></div>
<div><h4>Rule</h4><p>Test both.</p></div>
<div><h4>Gene</h4><p>IQCB1 often.</p></div>
<div><h4>Urine</h4><p>Bland.</p></div>
<div><h4>Graft</h4><p>Works well.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, make it a rule: a child with night blindness or an early pigmentary retinopathy gets creatinine, early morning urine osmolality and a renal ultrasound, and a child with nephronophthisis gets a retinal examination. The kidney disease gives almost no warning, and arranging low-vision services and braille teaching BEFORE sight is lost changes the child's education ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive ciliopathy combining nephronophthisis with retinal dystrophy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ciliary proteins shared by photoreceptor connecting cilia and renal tubular cilia fail, so retina and kidney degenerate together.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Gene frequencies differ by population, and IQCB1 can cause retinopathy alone.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Pigmentary retinopathy, often severe and early, with nystagmus and poor vision from the first months where CEP290 or IQCB1 is responsible.</li><li>Nephronophthisis with polyuria, nocturia, secondary enuresis and anaemia out of proportion to the creatinine, on a bland urinalysis.</li><li>Normal-sized or small echogenic kidneys with corticomedullary cysts; end-stage renal failure at presentation in about half of one cohort.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Isolated retinitis pigmentosa", "Normal renal function on testing"],["Bardet-Biedl syndrome", "Obesity, polydactyly, learning difficulty"],["Joubert syndrome", "Molar tooth sign on imaging"],["Alport syndrome", "Haematuria and hearing loss"],["Cystinosis", "Fanconi syndrome with corneal crystals"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Creatinine, early morning urine osmolality, urine dipstick expected to be bland, renal ultrasound.</li><li>Retinal examination and electroretinogram; visual acuity and fields.</li><li>Genetic testing able to detect deletions, since the commonest variant is an NPHP1 deletion; panel covering IQCB1, NPHP4, CEP290 and SDCCAG8.</li></ul>
` },

{ id: "staging", title: "Senior-Loken tool", html: `
<p>Enter creatinine and age and note the findings: the tool drives the reciprocal testing and planning.</p>
<div class="calc" data-calc="slscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Simultaneous comprehensive renal and ocular evaluation at initial diagnosis, then on a schedule.${r(1,2)}</li><li>Manage chronic kidney disease, anaemia, growth and diet carefully; replace salt and water losses.</li><li>Plan dialysis or transplantation; the disease does not recur in the graft.</li><li>Arrange low-vision services, braille teaching and educational support early — no treatment prevents the progression of vision loss.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug slows either the retinal or the renal disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with Leber congenital amaurosis: check the kidneys.</li><li>Relatives: screen siblings, since kidney disease is silent.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Retinopathy called isolated", "Test renal function anyway"],["Normal renal function today", "It can be normal at first; repeat"],["Genetic test negative", "Ensure the method detects NPHP1 deletions"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>End-stage kidney disease, blindness, growth failure, complications of dialysis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly renal function and growth; annual ophthalmic review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with an early pigmentary retinopathy", [F.s("Creatinine, urine osmolality and dipstick, renal ultrasound; electroretinogram; deletion-capable gene panel"), F.a, F.d("Nephronophthisis features or a pathogenic variant?"), F.b([["Yes", F.e("Senior-Loken syndrome: renal care, transplant planning, low-vision services")], ["No", F.e("Isolated retinal dystrophy — but repeat renal testing")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating the retinopathy as isolated", "Renal failure arrives unannounced", "Test kidneys in every early retinal dystrophy"],["Waiting for symptoms", "The kidney disease is silent", "Screen on schedule"],["Arranging braille after sight is lost", "Education disrupted", "Arrange it early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which two organs are involved?", "Kidney and retina.")}
${qa("Intern/MO", "Which gene is the most frequent cause?", "IQCB1, also called NPHP5.")}
${qa("Specialist", "Does nephronophthisis recur after transplantation?", "No.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Senior-Loken syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/senior-loken-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">IQCB1 cohort and genotype-phenotype data (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7614377" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gene frequencies and cohort figures, imaging findings, simultaneous evaluation advice, deletion-capable testing, absence of treatment for vision loss", "<span class='warn'>Search summary</span>", "MedlinePlus/cohorts"],["Separation between clinics causing delay, reciprocal testing rule, early severe retinal disease, bland renal presentation, practical planning", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "slscalc"]], "qc")}
` }
]
});
