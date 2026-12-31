/* Cystinosis (nephropathic) — NEW (batch N-400, 22 Dec 2026). Related: renal-fanconi-syndrome, rickets-child, ckd-child, inborn-errors-metabolism, short-stature, growth-monitoring, kidney-transplant-adult, polyuria-thirst, sam-child, congenital-hypothyroidism. Sources (search summaries): GeneReviews Cystinosis (NBK1400 — CTNS, leucocyte cystine values, corneal crystals timing, prenatal diagnosis); National Kidney Foundation, Nephropathic cystinosis evaluation and management; Pediatr Nephrol 2025 (s00467-025-06790-6); PMC6394685, PMC4158338 reviews (cysteamine life-saving, eye drops, no effect on Fanconi syndrome, early start improves renal survival, leucocyte cystine monitoring). Forms, features, extra-renal complications, replacement regimen, indometacin, GH, transplant and side effects recalled, marked. Calculator: cystcalc. */
registerPage({
id: "cystinosis",
title: "Cystinosis (nephropathic)",
subtitle: "GeneReviews NBK1400, NKF and reviews (via search summary): caused by biallelic CTNS variants; diagnosed by leucocyte cystine (affected about 3–25 nmol half-cystine/mg protein; heterozygotes up to 1.0) and CTNS testing; corneal crystals on slit lamp usually not before the second year; prenatal diagnosis possible; typical presentation 6–12 months with renal Fanconi syndrome; untreated leads to kidney failure in later childhood; diagnosis often delayed; oral cysteamine lifelong and life-saving — early start greatly improves kidney survival; cysteamine eye drops dissolve corneal crystals over months; cysteamine does not correct the Fanconi syndrome — fluid, electrolyte and mineral replacement needed; leucocyte cystine guides dosing and adherence. Recalled: infantile (most common), juvenile and ocular (adult) forms; polyuria, polydipsia, dehydration, vomiting, failure to thrive, hypophosphataemic rickets, photophobia; fair hair in some; later hypothyroidism, diabetes, myopathy, swallowing problems, male hypogonadism, CNS involvement; replacement — citrate/bicarbonate, potassium, phosphate, vitamin D (calcitriol), salt and water; indometacin sometimes for polyuria; growth hormone; kidney transplant (no recurrence in graft, but extra-renal disease continues); cysteamine side effects — halitosis, GI upset.",
age: "Infants and children (infantile form); adolescents/adults (juvenile, ocular)", specs: ["paeds","neph","eye","endo"],
keywords: ["cystinosis","nephropathic cystinosis","cystine crystals cornea","ctns","cysteamine","fanconi syndrome infant","infantile cystinosis","lysosomal cystine storage","polyuria failure to thrive infant"],
related: ["renal-fanconi-syndrome","rickets-child","ckd-child","inborn-errors-metabolism","short-stature","growth-monitoring","kidney-transplant-adult","polyuria-thirst","sam-child","congenital-hypothyroidism"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant aged 6–12 months with heavy thirst and urination, vomiting, dehydration, poor growth and rickets, and lab signs of renal Fanconi syndrome (low potassium, low phosphate, acidosis, glucose and protein in urine), may have nephropathic cystinosis; confirm by white-cell cystine level and CTNS testing (corneal crystals appear later), replace fluids and electrolytes, and start lifelong cysteamine early — it delays kidney failure and other organ damage; cysteamine eye drops treat the corneal crystals.${r(1,2)}</p>
<div class="glance">
<div><h4>Age</h4><p>6–12 months.</p></div>
<div><h4>Kidney</h4><p>Fanconi.</p></div>
<div><h4>Test</h4><p>WBC cystine.</p></div>
<div><h4>Eye</h4><p>Crystals.</p></div>
<div><h4>Treat</h4><p>Cysteamine.</p></div>
<div><h4>Plus</h4><p>Replace losses.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, infants with polyuria, rickets and failure to thrive should have urine glucose/protein, blood gas, potassium and phosphate checked; confirmation (leucocyte cystine, genetics) and cysteamine require referral abroad through JDWNRH paediatrics; supportive electrolyte replacement can start locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The commonest inherited cause of renal Fanconi syndrome in children; about 1 in 100,000–200,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective cystinosin, the lysosomal cystine transporter, causes cystine to accumulate and crystallise in cells of kidney, eye, thyroid, pancreas, muscle and brain.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of visible corneal crystals and optimal cysteamine formulation vary between sources.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Polyuria, polydipsia, dehydration, vomiting, constipation, failure to thrive.</li><li>Hypophosphataemic rickets, acidosis, hypokalaemia.</li><li>Photophobia from corneal crystals.</li><li>Later: CKD, hypothyroidism, diabetes, myopathy, swallowing difficulty, hypogonadism.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Other Fanconi causes (Lowe, Wilson, galactosaemia, tyrosinaemia)", "Specific features/tests"],["Nephrogenic diabetes insipidus", "Polyuria without Fanconi labs"],["Nutritional rickets", "Normal tubular function"],["Bartter syndrome", "Hypokalaemic alkalosis, not acidosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Blood gas, potassium, phosphate, calcium, ALP, creatinine; urine glucose, protein, phosphate.</li><li>Leucocyte cystine; CTNS genetic testing.</li><li>Slit-lamp examination; thyroid function, glucose.</li></ul>
` },

{ id: "staging", title: "Cystinosis tool", html: `
<p>Enter values: the tool interprets cystine level and replacement needs.</p>
<div class="calc" data-calc="cystcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Oral cysteamine lifelong, started as early as possible; target low leucocyte cystine.${r(1,2)}</li><li>Cysteamine eye drops for corneal crystals.</li><li>Replace losses: water, salt, citrate/bicarbonate, potassium, phosphate, ${dr("calcitriol")}.</li><li>Nutrition (often gastrostomy), growth hormone, ${dr("thyroxine")} for hypothyroidism.</li><li>Kidney transplant at kidney failure.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Cysteamine causes halitosis and GI upset; adherence is the main challenge.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents: adherence often falls — support.</li><li>Ocular form in adults: eye drops only.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Infant with severe dehydration and acidosis", "IV fluids with potassium and bicarbonate"],["Cystine level high on treatment", "Check adherence and dose"],["Post-transplant patient", "Continue cysteamine for extra-renal disease"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Kidney failure, rickets, short stature, blindness, hypothyroidism, diabetes, myopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Leucocyte cystine every 3–6 months, growth, kidney, eye and endocrine review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with Fanconi syndrome", [F.s("Leucocyte cystine, CTNS, slit lamp"), F.a, F.d("Cystinosis?"), F.b([["Yes", F.e("Cysteamine + replacement")], ["No", F.e("Other Fanconi causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating rickets with vitamin D only", "Missed Fanconi", "Check urine and blood gas"],["Waiting for corneal crystals", "Delay", "Leucocyte cystine"],["Stopping cysteamine after transplant", "Extra-renal damage", "Continue lifelong"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Gene?", "CTNS.")}
${qa("Intern/MO", "Typical presentation?", "Renal Fanconi syndrome at 6–12 months.")}
${qa("Specialist", "Does cysteamine reverse Fanconi syndrome?", "No — replacement still required.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Cystinosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1400/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">National Kidney Foundation. Nephropathic cystinosis: evaluation and management (via search summary). <a href="https://www.kidney.org/kidney-topics/nephropathic-cystinosis-evaluation-and-management" target="_blank" rel="noopener">NKF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, diagnosis, cysteamine, Fanconi", "<span class='warn'>Search summary</span>", "GeneReviews/NKF"],["Extra-renal features, replacement regimen", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cystcalc"]], "qc")}
` }
]
});
