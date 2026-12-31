/* Dent disease — NEW (batch N-424, 22 Dec 2026). Related: medullary-sponge-kidney, stones-adult, proteinuria-approach, renal-fanconi-syndrome, ckd-child, rickets-child, nephrotic-child, haematuria-child, kidney-transplant-adult, genetic-counselling. Sources (search summaries): Human Genetics 2021 Dent disease review (s00439-020-02219-2 — triad, genes, systematic review of nephrotic proteinuria); Dent disease (PubMed 22876375); Update on Dent disease (PubMed 30454742); GeneReviews NBK99494 (Dent-2 features, carriers, prenatal testing); PMC5579149; NHS Genomics Education (thiazide, supplements, no cure). Inheritance, proximal tubulopathy, LMW markers, albumin:protein mismatch, ESKD rates, steroid avoidance, thiazide cautions, diet, ACEi, rickets therapy, transplant non-recurrence recalled, marked. Calculator: dentcalc. */
registerPage({
id: "dent-disease",
title: "Dent disease",
subtitle: "Reviews and GeneReviews (via search summary): core phenotype — low-molecular-weight (LMW) proteinuria plus hypercalciuria with ≥ 1 of nephrocalcinosis, nephrolithiasis, haematuria, hypophosphataemia or renal insufficiency; triad LMW proteinuria, hypercalciuria and nephrocalcinosis/stones pathognomonic; CLCN5 (Dent-1, 60–65%), OCRL (Dent-2, 10–15%), no mutation in 25–35%; Dent-2 males may have mild intellectual disability, cataracts, raised muscle enzymes; heterozygous females usually asymptomatic; presentation — early rickets, recurrent stones, asymptomatic proteinuria or CKD; nephrotic-range proteinuria and glomerulosclerosis reported; no RCTs; supportive — reduce urinary calcium (diet, thiazides), manage stones/nephrocalcinosis, supplement hypophosphataemia/acidosis; carrier, prenatal and preimplantation testing possible. Recalled: X-linked recessive — boys; proximal tubulopathy (partial Fanconi — glycosuria, aminoaciduria, phosphaturia); LMW proteins — beta-2 microglobulin, alpha-1 microglobulin, retinol-binding protein (very high, e.g. > 100× normal); urine protein:creatinine often 1–3 g/g with normal albumin fraction (mismatch — urine albumin:protein ratio low); CKD to ESKD in 30–80% of males by 30–50 years; misdiagnosis as FSGS/nephrotic syndrome → avoid steroids/immunosuppression; thiazide (hydrochlorothiazide) reduces hypercalciuria but watch hypokalaemia/volume depletion; adequate fluid, normal calcium, low sodium diet; ACE inhibitor role uncertain; rickets — phosphate and calcitriol cautiously (raises calciuria); transplant — disease does not recur.",
age: "Boys and men (X-linked)", specs: ["neph","paeds","uro"],
keywords: ["dent disease","dent's disease","low molecular weight proteinuria","hypercalciuria nephrocalcinosis boy","clcn5","x linked kidney stones boys","beta 2 microglobulin urine high","proteinuria not responding to steroids boy"],
related: ["medullary-sponge-kidney","stones-adult","proteinuria-approach","renal-fanconi-syndrome","ckd-child","rickets-child","nephrotic-child","haematuria-child","kidney-transplant-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A boy with proteinuria made mainly of small proteins (very high beta-2 or alpha-1 microglobulin with relatively little albumin), high urine calcium and nephrocalcinosis or stones — sometimes with rickets or slowly falling kidney function — has Dent disease (X-linked, CLCN5/OCRL) until proven otherwise; avoid labelling it nephrotic syndrome or giving steroids, confirm genetically, reduce urinary calcium with fluids, a low-salt diet and a thiazide (watch potassium), correct phosphate/acidosis, and follow kidney function for life.${r(1,2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Boys.</p></div>
<div><h4>Urine</h4><p>LMW protein.</p></div>
<div><h4>Calcium</h4><p>Hypercalciuria.</p></div>
<div><h4>Kidney</h4><p>Nephrocalcinosis.</p></div>
<div><h4>Avoid</h4><p>Steroids.</p></div>
<div><h4>Treat</h4><p>Thiazide, fluids.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, boys with proteinuria plus kidney stones or nephrocalcinosis should have urine calcium:creatinine and protein studies at JDWNRH; ${dr("hydrochlorothiazide")} with potassium monitoring and generous fluids can be started under paediatric nephrology; genetic confirmation may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare X-linked proximal tubulopathy; affects males mainly (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of the ClC-5 chloride/proton exchanger (or OCRL phosphatase) impairs endosomal acidification and megalin–cubilin endocytosis in proximal tubules, so filtered small proteins, calcium and phosphate are lost; nephrocalcinosis and fibrosis follow.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of thiazides and ACE inhibitors (no trials).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Asymptomatic proteinuria, haematuria.</li><li>Stones, nephrocalcinosis, polyuria.</li><li>Rickets, short stature; CKD in adulthood.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Nephrotic syndrome/FSGS", "Albumin-dominant proteinuria, oedema"],["Lowe syndrome", "Cataracts, intellectual disability (OCRL)"],["Idiopathic hypercalciuria", "No LMW proteinuria"],["Cystinosis", "Severe Fanconi, corneal crystals"],["Medullary sponge kidney", "Imaging pattern, adult"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine beta-2/alpha-1 microglobulin or RBP; protein and albumin:creatinine.</li><li>Urine calcium:creatinine; phosphate, bicarbonate, potassium.</li><li>Renal ultrasound; CLCN5/OCRL genetics.</li></ul>
` },

{ id: "staging", title: "Dent disease tool", html: `
<p>Enter urine calcium:creatinine and eGFR: the tool supports diagnosis and care.</p>
<div class="calc" data-calc="dentcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High fluid intake, low-sodium, normal-calcium diet.${r(1,2)}</li><li>${dr("hydrochlorothiazide")} for hypercalciuria (monitor K, volume).</li><li>Phosphate/bicarbonate supplements if low; cautious ${dr("calcitriol")} for rickets.</li><li>CKD care; transplant (no recurrence).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid steroids/immunosuppression for proteinuria.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Carrier females: usually mild; check urine.</li><li>Dent-2: eye and development review.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Steroid-resistant 'nephrotic' boy", "Check LMW proteins, genetics"],["Thiazide causing hypokalaemia", "Potassium supplement/amiloride"],["Recurrent stones", "Urology, metabolic review"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD/ESKD, stones, rickets, growth failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly renal function, urine calcium, growth.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Boy with proteinuria + hypercalciuria", [F.s("LMW protein, albumin ratio"), F.a, F.d("LMW-dominant proteinuria?"), F.b([["Yes", F.e("Dent disease: genetics, thiazide, fluids")], ["No", F.e("Glomerular disease pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating as nephrotic", "Steroid toxicity", "Check LMW proteins"],["Ignoring urine calcium", "Stones, nephrocalcinosis", "Calcium:creatinine"],["High-dose calcitriol", "More hypercalciuria", "Cautious dosing"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Inheritance?", "X-linked recessive.")}
${qa("Intern/MO", "Type of proteinuria?", "Low-molecular-weight.")}
${qa("Specialist", "Genes?", "CLCN5 (Dent-1), OCRL (Dent-2).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Dent disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK99494/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Dent disease review (Human Genetics 2021, via search summary). <a href="https://link.springer.com/article/10.1007/s00439-020-02219-2" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Phenotype, genes, presentation, supportive care", "<span class='warn'>Search summary</span>", "Reviews/GeneReviews"],["LMW markers, ESKD rates, thiazide cautions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "dentcalc"]], "qc")}
` }
]
});
