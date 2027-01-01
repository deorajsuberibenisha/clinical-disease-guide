/* Hereditary xanthinuria — NEW (batch N-427, 22 Dec 2026). Related: stones-adult, haematuria-child, bladder-stones, inborn-errors-metabolism, aprt-deficiency, gout-adult, asymptomatic-hyperuricaemia, renal-fanconi-syndrome, aki-adult, genetic-counselling. Sources (search summaries): MedlinePlus Genetics hereditary xanthinuria (XDH and MOCOS genes, prevalence ~1 in 69,000, many asymptomatic); Urolithiasis 2015 10.1007/s00240-014-0734-4 (three-step diagnosis, types I and II); EBSCO research starter; NORD/rarediseases.org; PMC3509653; MDPI 2813-4583/3/2/9; patient.info. Autosomal recessive inheritance, urate thresholds, presentations including myopathy and ulcers, stone characteristics, differential of hypouricaemia, fluid targets, alkalinisation limits, allopurinol avoidance recalled, marked. Calculator: xanthcalc. */
registerPage({
id: "xanthinuria",
title: "Hereditary xanthinuria",
subtitle: "Reviews (via search summary): rare inherited disorder caused by deficiency of xanthine dehydrogenase/oxidase (XDH/XO), leaving uric acid undetectable and xanthine in excess in serum and urine; type I has only XDH inactive, type II has both XDH and aldehyde oxidase inactive; type I from XDH gene mutations, type II from MOCOS mutations; estimated prevalence about 1 in 69,000 worldwide, and some people have no health problems; a 2015 paper proposed a three-step diagnostic approach — confirm low uric acid with xanthine excess, type the subtype with urinary metabolomics, confirm with molecular genetics; stones visible on ultrasound but not on X-ray support the diagnosis; no cure; management is increased fluid intake, restriction of high-purine foods and surgery for stones; no specific fluid volumes or guideline-level recommendations were found. Recalled: autosomal recessive; serum urate typically < 0.06 mmol/L (often undetectable) with low urinary urate — this hypouricaemia is the key screening clue, usually found incidentally; presentations — radiolucent kidney stones, haematuria, renal colic, urinary tract infection, acute kidney injury from crystal obstruction, rarely crystal myopathy with muscle pain and cramps, and duodenal ulcers in type II; classic xanthine stones are soft, brownish and not seen on plain X-ray; differential of hypouricaemia — renal hypouricaemia (SLC22A12/URAT1 — high fractional excretion of urate, exercise-induced acute kidney injury), Fanconi syndrome, drugs (high-dose salicylate, losartan, fenofibrate, allopurinol overtreatment), SIADH, molybdenum cofactor deficiency (severe neonatal seizures, low urate with high sulphite); management — high fluid intake (aim for generous dilute urine, often 2–3 L/day in adults), low purine diet, urinary alkalinisation is of limited help because xanthine solubility changes little with pH, avoid allopurinol (it blocks the same enzyme), treat stones urologically, monitor renal function; prognosis generally good with hydration, but recurrent stones and rarely chronic kidney disease occur; advise about the risk of severe xanthine nephropathy if a xanthine oxidase inhibitor is ever given.",
age: "Any age (often found in childhood or incidentally)", specs: ["neph","uro","paeds"],
keywords: ["hereditary xanthinuria","xanthine stones","undetectable uric acid","low uric acid cause","radiolucent kidney stone child","xanthine oxidase deficiency","hypouricaemia","stones not seen on x-ray"],
related: ["stones-adult","haematuria-child","bladder-stones","inborn-errors-metabolism","aprt-deficiency","gout-adult","asymptomatic-hyperuricaemia","renal-fanconi-syndrome","aki-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An undetectably low serum uric acid is the clue to hereditary xanthinuria — xanthine dehydrogenase deficiency, which leaves xanthine to form soft, radiolucent stones that ultrasound sees but X-rays miss; it may cause colic, haematuria, obstruction or nothing at all, is confirmed by high urinary xanthine and genetic testing, and is managed with generous fluids and a lower purine intake, never with allopurinol, which blocks the same enzyme and can precipitate severe xanthine nephropathy.${r(1,2)}</p>
<div class="glance">
<div><h4>Clue</h4><p>No uric acid.</p></div>
<div><h4>Stone</h4><p>Radiolucent.</p></div>
<div><h4>See it</h4><p>Ultrasound.</p></div>
<div><h4>Treat</h4><p>Fluids.</p></div>
<div><h4>Never</h4><p>Allopurinol.</p></div>
<div><h4>Types</h4><p>I and II.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a very low or absent serum uric acid on a routine panel should not be ignored — repeat it and, if confirmed, arrange renal ultrasound for stones. Advise generous fluid intake and avoid ${dr("allopurinol")}; specialist metabolic confirmation needs referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 69,000; many people never have symptoms ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Without xanthine dehydrogenase, hypoxanthine and xanthine cannot become uric acid; xanthine is poorly soluble and crystallises in urine, tubules and rarely muscle.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fluid targets; value of urinary alkalinisation.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Often asymptomatic, found on a low urate.</li><li>Renal colic, haematuria, infection, obstruction.</li><li>Rarely muscle pain (crystal myopathy); duodenal ulcer in type II.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Renal hypouricaemia (URAT1)", "High fractional urate excretion, exercise-induced AKI"],["Fanconi syndrome", "Glycosuria, aminoaciduria, acidosis"],["Drugs (salicylate, losartan, fenofibrate)", "Drug history"],["Molybdenum cofactor deficiency", "Neonatal seizures, high sulphite"],["APRT deficiency", "Radiolucent stones but normal urate"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum and urine urate; urinary xanthine and hypoxanthine.</li><li>Renal ultrasound (X-ray-negative stones); stone analysis.</li><li>XDH/MOCOS genetic testing; creatinine.</li></ul>
` },

{ id: "staging", title: "Xanthinuria tool", html: `
<p>Enter serum urate and fluid intake: the tool interprets hypouricaemia and guides prevention.</p>
<div class="calc" data-calc="xanthcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>High fluid intake (commonly 2–3 L/day in adults; weight-based in children).${r(1,2)}</li><li>Reduce high-purine foods.</li><li>Avoid xanthine oxidase inhibitors (${dr("allopurinol")}, febuxostat).</li><li>Urological treatment of stones; monitor renal function.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Alkalinisation helps little, as xanthine solubility is barely pH-dependent.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: fluid plan by weight, growth monitoring.</li><li>Relatives: check serum urate.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Obstructing stone", "Urology — drainage, removal"],["Muscle pain and cramps", "Consider crystal myopathy"],["Any future gout-like presentation", "Never use allopurinol"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Recurrent stones, obstruction, acute kidney injury, rarely CKD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual creatinine and ultrasound; review fluid habits.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Undetectable serum uric acid", [F.s("Repeat urate; urinary urate and xanthine"), F.a, F.d("Low urinary urate with high xanthine?"), F.b([["Yes", F.e("Xanthinuria: fluids, ultrasound, genetics")], ["No", F.e("Renal hypouricaemia or drug cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring a low urate", "Missed diagnosis", "Repeat and investigate"],["Relying on plain X-ray", "Stones invisible", "Use ultrasound"],["Giving allopurinol", "Severe xanthine nephropathy", "Record the contraindication"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key blood finding?", "Very low or undetectable uric acid.")}
${qa("Intern/MO", "Why are stones missed on X-ray?", "Xanthine stones are radiolucent.")}
${qa("Specialist", "Which drug must be avoided?", "Allopurinol (and other xanthine oxidase inhibitors).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MedlinePlus Genetics. Hereditary xanthinuria (via search summary). <a href="https://medlineplus.gov/genetics/condition/hereditary-xanthinuria" target="_blank" rel="noopener">MedlinePlus</a></li>
<li id="ref-2">Diagnosis and typing of hereditary xanthinuria (via search summary). <a href="https://www.doi.org/10.1007/S00240-014-0734-4" target="_blank" rel="noopener">Urolithiasis</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Enzyme defect, types, prevalence, diagnosis, management", "<span class='warn'>Search summary</span>", "Reviews"],["Urate thresholds, presentations, differential, drug caution", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "xanthcalc"]], "qc")}
` }
]
});
