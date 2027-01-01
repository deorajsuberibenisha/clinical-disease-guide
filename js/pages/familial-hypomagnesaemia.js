/* Familial hypomagnesaemia with hypercalciuria and nephrocalcinosis — NEW (batch N-438, 22 Dec 2026). Related: magnesium-adult, ckd-adult, renal-fanconi-syndrome, dent-disease, uti-child, rickets-child, nystagmus-approach, kidney-transplant-adult, nephrogenic-diabetes-insipidus, genetic-counselling. Sources (search summaries): PMC4655790, PMC5440500 and PMC8685365 (autosomal recessive tubular disorder with urinary magnesium and calcium loss, bilateral nephrocalcinosis and progressive chronic kidney disease; CLDN16 type 1 and CLDN19 type 2 with severe ocular abnormalities including myopia, nystagmus and macular colobomata; claudins in the thick ascending limb regulating paracellular magnesium and calcium transport; onset in the first months with recurrent urinary tract infections, polyuria and polydipsia, nephrolithiasis or failure to thrive; resistance of hypomagnesaemia to oral supplementation and of hypercalciuria to thiazides; early chronic renal failure with two CLDN16 loss-of-function mutations; hypomagnesaemia easing as filtration falls); PMC7811505, Pediatr Nephrol 10.1007/s00467-008-0968-x; PubMed 36622354. The diagnostic value of low magnesium with high urinary calcium, the presenting complaints, tetany and associated electrolyte findings, the ocular route to diagnosis in type 2, and the practical management including citrate, acidosis treatment and transplantation recalled, marked. Calculator: fhhnccalc. */
registerPage({
id: "familial-hypomagnesaemia",
title: "Familial hypomagnesaemia with hypercalciuria and nephrocalcinosis",
subtitle: "Reviews (via search summary): a rare autosomal recessive tubular disorder characterised by excessive urinary loss of magnesium and calcium, bilateral nephrocalcinosis and progressive chronic kidney disease; type 1 is caused by CLDN16 variants and type 2 by CLDN19 variants, which typically come with severe ocular abnormalities such as myopia, nystagmus and macular colobomata; both proteins sit in the thick ascending limb and play a key role in regulating the paracellular transport of magnesium and calcium; symptoms usually begin in the first few months of life, often as recurrent urinary tract infections, polyuria and polydipsia, nephrolithiasis or failure to thrive; in the original descriptions the hypomagnesaemia was resistant to oral magnesium supplementation and the hypercalciuria resistant to thiazide treatment; renal outcome tracks with genotype, and patients with two loss-of-function mutations in CLDN16 have an early onset of chronic renal failure; hypomagnesaemia can also ease as kidney function declines, because filtered magnesium falls with the glomerular filtration rate. Recalled: the reason this matters in general practice is that the biochemistry is the reverse of what clinicians expect — most causes of magnesium wasting go with low urinary calcium, whereas here urinary calcium is high, and the combination of a low serum magnesium with high urinary calcium and nephrocalcinosis in a child is nearly specific; children present with the consequences rather than the cause, so the referral is usually for stones, repeated urinary infections, polyuria or poor growth; tetany, seizures and muscle cramps occur when the magnesium falls far enough, and an accompanying hypokalaemia and metabolic alkalosis are sometimes present; other features include incomplete distal renal tubular acidosis, hyperuricaemia and raised parathyroid hormone; type 2 should be suspected when a child has both the renal picture and significant eye disease, and the ocular findings may come to attention first, so any child with unexplained severe myopia, nystagmus or macular coloboma deserves a serum magnesium and a renal ultrasound; management — high-dose oral magnesium salts accepting that the serum level rarely normalises and that diarrhoea limits the dose, generous fluid intake, citrate to reduce stone formation, thiazides tried for hypercalciuria although the response is poor, treatment of acidosis and infections, avoidance of nephrotoxic drugs, growth and nutrition support, and planning for kidney replacement therapy, with the renal disease not recurring after transplantation since the defect is renal.",
age: "Infants, children and adults", specs: ["neph","paeds","eye"],
keywords: ["familial hypomagnesaemia with hypercalciuria and nephrocalcinosis","fhhnc","cldn16","cldn19","low magnesium with high urine calcium","nephrocalcinosis child","claudin","magnesium wasting with stones"],
related: ["magnesium-adult","ckd-adult","renal-fanconi-syndrome","dent-disease","uti-child","rickets-child","nystagmus-approach","kidney-transplant-adult","nephrogenic-diabetes-insipidus","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with a low serum magnesium whose urinary calcium is high — the reverse of most magnesium-wasting states — and who has bilateral nephrocalcinosis has this condition; presentations are stones, repeated urinary infections, polyuria or poor growth, magnesium supplements rarely normalise the level and thiazides rarely control the calcium, and severe myopia with nystagmus or macular coloboma marks the CLDN19 form.${r(1,2)}</p>
<div class="glance">
<div><h4>Magnesium</h4><p>Low.</p></div>
<div><h4>Urine calcium</h4><p>High.</p></div>
<div><h4>Kidneys</h4><p>Calcified.</p></div>
<div><h4>Type 2</h4><p>Eye disease.</p></div>
<div><h4>Supplements</h4><p>Rarely enough.</p></div>
<div><h4>End</h4><p>Renal failure.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child with recurrent urinary infections or stones should have a serum magnesium and a renal ultrasound — the combination of low magnesium, high urinary calcium and nephrocalcinosis is nearly specific and is otherwise easily missed. Oral magnesium salts and generous fluids are available locally; warn families that diarrhoea limits the dose and that the level will not normalise ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive tubulopathy; two types by gene ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Claudin-16 and claudin-19 form the paracellular pathway in the thick ascending limb; without them magnesium and calcium cannot be reabsorbed and are lost in urine.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether any treatment slows renal decline.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Onset in the first months: urinary infections, polyuria, stones, failure to thrive.</li><li>Low magnesium with high urinary calcium; bilateral nephrocalcinosis.</li><li>Type 2: severe myopia, nystagmus, macular colobomata.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Gitelman syndrome", "Low urinary calcium; alkalosis and hypokalaemia"],["Bartter syndrome", "Hypercalciuria but normal or low magnesium loss pattern; alkalosis"],["Dent disease", "Low-molecular-weight proteinuria; X-linked"],["Distal renal tubular acidosis", "Acidosis with alkaline urine; nephrocalcinosis"],["Primary hyperoxaluria", "High urinary oxalate; stones"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum magnesium, calcium, potassium, bicarbonate, creatinine, parathyroid hormone, urate.</li><li>Urinary calcium to creatinine ratio; renal ultrasound.</li><li>CLDN16 and CLDN19 sequencing; ophthalmology assessment.</li></ul>
` },

{ id: "staging", title: "Familial hypomagnesaemia tool", html: `
<p>Enter magnesium and urinary calcium ratio: the tool guides diagnosis and treatment.</p>
<div class="calc" data-calc="fhhnccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High-dose oral magnesium salts, accepting incomplete correction and dose-limiting diarrhoea.${r(1,2)}</li><li>Generous fluid intake; citrate to reduce stone formation.</li><li>Thiazides may be tried for hypercalciuria, though response is poor.</li><li>Treat acidosis and infections; avoid nephrotoxic drugs; plan renal replacement.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Magnesium salts are limited by diarrhoea; divide doses and titrate to tolerance.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>CLDN19 disease: ophthalmology may diagnose before nephrology.</li><li>Transplant recipients: the defect is renal, so disease does not recur in the graft.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Magnesium will not rise", "Expected — aim at symptoms, not the number"],["Tetany or seizures", "Intravenous magnesium and correction of calcium and potassium"],["Magnesium rising as creatinine rises", "Falling filtration, not improvement — check renal function"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Chronic kidney disease, stones and obstruction, tetany, visual loss in type 2.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly with electrolytes, creatinine, growth and ultrasound; annual ophthalmology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with stones, urinary infections or poor growth", [F.s("Serum magnesium; urinary calcium to creatinine ratio; ultrasound"), F.a, F.d("Low magnesium with high urinary calcium and nephrocalcinosis?"), F.b([["Yes", F.e("FHHNC: CLDN16 and CLDN19 testing, magnesium, fluids, citrate")], ["No", F.e("Other tubulopathies and stone causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Expecting low urinary calcium", "Diagnosis missed", "Here urinary calcium is high"],["Chasing a normal magnesium level", "Diarrhoea and distress", "Treat symptoms, accept a low level"],["Missing the eye disease", "Avoidable visual loss", "Refer for ophthalmology in all cases"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which two genes?", "CLDN16 and CLDN19.")}
${qa("Intern/MO", "What is unusual about the urinary calcium?", "It is high, unlike most magnesium-wasting states.")}
${qa("Specialist", "Why does magnesium rise later in the disease?", "Filtered magnesium falls as the glomerular filtration rate declines.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Familial hypomagnesaemia with hypercalciuria and nephrocalcinosis review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4655790" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CLDN16 and CLDN19 in FHHNC (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5440500" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics and claudin biology, presentations, treatment resistance, genotype and outcome", "<span class='warn'>Search summary</span>", "Reviews"],["Diagnostic value of the calcium pattern, tetany and associated findings, management detail", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "fhhnccalc"]], "qc")}
` }
]
});
