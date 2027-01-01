/* Lysinuric protein intolerance — NEW (batch N-435, 22 Dec 2026). Related: inborn-errors-metabolism, pulmonary-alveolar-proteinosis, haemophagocytic-lymphohistiocytosis, renal-fanconi-syndrome, osteoporosis-adult, splenomegaly-approach, primary-immunodeficiency, hereditary-fructose-intolerance, ckd-adult, genetic-counselling. Sources (search summaries): GeneReviews Lysinuric protein intolerance NBK1361 (PubMed 20301535 — biallelic SLC7A7 variants, long-term protein restriction with citrulline and nitrogen scavengers, avoidance of protein or amino acid boluses, L-lysine-HCl and carnitine, intravenous arginine chloride with sodium benzoate and phenylacetate in crises, monitoring of renal function, lung involvement, LDH and ferritin); J Hum Genet 2019 review 10.1038/s10038-019-0620-6; PubMed 17764084 (SLC7A7 mutation analysis); PMC7590902 (long-term sequelae including alveolar proteinosis, cytopenias and immune dysregulation); MedlinePlus Genetics. Transporter biology and affected populations, onset at weaning with protein aversion, the full systemic picture including the HLH-like presentation, urine and plasma amino acid pattern with orotic aciduria, and the practical regimen and surveillance recalled, marked. Calculator: lpicalc. */
registerPage({
id: "lysinuric-protein-intolerance",
title: "Lysinuric protein intolerance",
subtitle: "GeneReviews and reviews (via search summary): diagnosis is confirmed by identifying biallelic pathogenic variants in SLC7A7; prevention of primary manifestations rests on long-term protein restriction plus citrulline and nitrogen-scavenging drugs, with large boluses of protein or amino acids to be avoided, and the longer-term regimen also includes L-lysine hydrochloride and carnitine supplementation; in acute hyperammonaemic crises, intravenous arginine chloride and nitrogen-scavenger drugs (sodium benzoate, sodium phenylacetate) are given to block ammonia production; current management based on protein restriction and citrulline supplementation ameliorates hyperammonaemia but fails to prevent many long-term sequelae, which include pulmonary alveolar proteinosis, haematological cytopenias and immune dysregulation; recommended monitoring is periodic evaluation of renal function, evaluation of lung involvement, and periodic serum lactate dehydrogenase and ferritin. Recalled: an autosomal recessive defect of the cationic amino acid transporter y+LAT1, which moves lysine, arginine and ornithine across the basolateral membrane of intestinal and renal tubular cells, so these amino acids are lost in the urine and poorly absorbed, starving the urea cycle of arginine and ornithine; the condition is concentrated in Finland, Japan and southern Italy; babies are well while breastfed and become symptomatic at weaning, with vomiting and drowsiness an hour or two after protein-rich feeds, then failure to thrive, hepatosplenomegaly, and an aversion to meat, fish, eggs and milk that is so characteristic that the child effectively self-treats; other features — osteoporosis with fractures, sparse hair, delayed puberty, interstitial lung disease from alveolar proteinosis which may present with cough and breathlessness or be silent, renal involvement with tubular proteinuria progressing in some to renal failure, and a haemophagocytic lymphohistiocytosis-like picture with cytopenias, high ferritin and high lactate dehydrogenase that can be fatal; diagnosis — urine amino acids show massive lysine, arginine and ornithine excretion while plasma levels are low, with raised urinary orotic acid and episodic hyperammonaemia, confirmed by SLC7A7 sequencing; practical management — protein restricted to roughly 1–1.5 g/kg/day in children with oral citrulline (which bypasses the transport defect and refills the urea cycle), lysine and carnitine supplements, nitrogen scavengers, annual lung imaging and function, renal function, ferritin and lactate dehydrogenase, bone density monitoring and vitamin D, and an emergency regimen for illness; never give a protein or amino acid load, including intravenous amino acids, without cover.",
age: "Infants, children and adults", specs: ["paeds","medicine","resp"],
keywords: ["lysinuric protein intolerance","slc7a7","protein aversion child","vomiting after protein feeds","hyperammonaemia with low lysine","alveolar proteinosis metabolic","high ferritin and ldh child","citrulline treatment"],
related: ["inborn-errors-metabolism","pulmonary-alveolar-proteinosis","haemophagocytic-lymphohistiocytosis","renal-fanconi-syndrome","osteoporosis-adult","splenomegaly-approach","primary-immunodeficiency","hereditary-fructose-intolerance","ckd-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child who was well while breastfed and began vomiting and becoming drowsy an hour or two after protein-rich feeds at weaning, who now refuses meat, fish, eggs and milk and has a big liver and spleen, has lysinuric protein intolerance; urine amino acids show massive lysine, arginine and ornithine loss with low plasma levels, treatment is protein restriction with oral citrulline to refill the urea cycle, and the long-term threats are alveolar proteinosis, renal disease and a haemophagocytic picture with high ferritin and lactate dehydrogenase.${r(1,2)}</p>
<div class="glance">
<div><h4>Starts</h4><p>At weaning.</p></div>
<div><h4>Sign</h4><p>Hates protein.</p></div>
<div><h4>Urine</h4><p>Lysine high.</p></div>
<div><h4>Plasma</h4><p>Lysine low.</p></div>
<div><h4>Treat</h4><p>Citrulline.</p></div>
<div><h4>Watch</h4><p>Lungs, ferritin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a child who actively refuses protein foods and vomits after them is usually thought fussy — send urine amino acids before accepting that. Never give an intravenous amino acid load to such a child without cover. Local follow-up should include ferritin, lactate dehydrogenase, renal function and a yearly chest X-ray ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; clustered in Finland, Japan and southern Italy (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective y+LAT1 transport wastes lysine, arginine and ornithine in urine and blocks their absorption, so the urea cycle lacks substrate and ammonia rises after protein.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How to prevent long-term lung and immune complications.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Vomiting, drowsiness and hyperammonaemia after protein; protein aversion.</li><li>Failure to thrive, hepatosplenomegaly, osteoporosis, delayed puberty.</li><li>Alveolar proteinosis, renal involvement, cytopenias with high ferritin and lactate dehydrogenase.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Urea cycle disorders", "No lysine or ornithine urinary loss"],["Hereditary fructose intolerance", "Reacts to fructose, not protein"],["Cystinuria", "Cystine stones; no hyperammonaemia"],["Primary HLH", "No amino acid abnormality; genetic panel"],["Coeliac disease", "Gluten-related, antibodies positive"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine and plasma amino acids; urinary orotic acid; ammonia.</li><li>SLC7A7 sequencing.</li><li>Ferritin, lactate dehydrogenase, blood count, renal function; chest imaging and lung function.</li></ul>
` },

{ id: "staging", title: "Lysinuric protein intolerance tool", html: `
<p>Enter ammonia, ferritin and weight: the tool guides acute and long-term treatment.</p>
<div class="calc" data-calc="lpicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Protein restriction with oral citrulline; add L-lysine and carnitine.${r(1,2)}</li><li>Nitrogen scavengers; intravenous arginine in acute crises.</li><li>Never give protein or amino acid boluses, including intravenous amino acids.</li><li>Annual lung, renal, bone, ferritin and lactate dehydrogenase monitoring.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Citrulline bypasses the transport defect; lysine supplements correct the deficiency the diet creates.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: symptoms begin when breastfeeding stops.</li><li>Pregnancy: high risk of hyperammonaemia — specialist metabolic care.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drowsiness after a protein meal", "Check ammonia; stop protein, give glucose, scavengers and arginine"],["Rising ferritin with cytopenias", "Treat as HLH-like presentation; urgent haematology"],["Breathlessness or cough", "Imaging for alveolar proteinosis; respiratory referral"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hyperammonaemic coma, alveolar proteinosis, renal failure, HLH-like crisis, fractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly dietetic and metabolic review; annual organ surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Vomiting and drowsiness after protein, with protein aversion", [F.s("Ammonia, plasma and urine amino acids, orotic acid"), F.a, F.d("High urinary lysine, arginine, ornithine with low plasma levels?"), F.b([["Yes", F.e("Lysinuric protein intolerance: protein restriction, citrulline, surveillance")], ["No", F.e("Urea cycle and other metabolic causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling protein refusal fussiness", "Years of damage", "Send urine amino acids"],["Giving intravenous amino acids", "Hyperammonaemic crisis", "Avoid boluses; cover with scavengers"],["Skipping lung and ferritin checks", "Late alveolar proteinosis or HLH", "Annual surveillance"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which amino acids are lost?", "Lysine, arginine and ornithine.")}
${qa("Intern/MO", "Which supplement refills the urea cycle?", "Citrulline.")}
${qa("Specialist", "Which two late complications must be watched for?", "Pulmonary alveolar proteinosis and an HLH-like picture.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Lysinuric protein intolerance (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1361/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Lysinuric protein intolerance review, J Hum Genet 2019 (via search summary). <a href="https://www.nature.com/articles/s10038-019-0620-6.pdf" target="_blank" rel="noopener">Nature</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SLC7A7 diagnosis, citrulline and scavenger treatment, monitoring list", "<span class='warn'>Search summary</span>", "GeneReviews"],["Transporter biology, weaning onset and protein aversion, systemic complications", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "lpicalc"]], "qc")}
` }
]
});
