/* Lysosomal acid lipase deficiency — NEW (batch N-435, 22 Dec 2026). Related: lysosomal-storage-disorders, lipids-adult, cirrhosis-adult, inborn-errors-metabolism, splenomegaly-approach, adrenal-insufficiency, moderate-acute-malnutrition, liver-transplant-recipient, hereditary-fructose-intolerance, genetic-counselling. Sources (search summaries): Lysosomal acid lipase deficiency — an under-recognised cause of dyslipidaemia and liver dysfunction (PubMed 24792990 — diagnostic algorithm based on a blood enzyme test, management in light of sebelipase alfa development); Nutrients 2024 narrative review (quick guide for initial management of infantile-onset disease, diet and enzyme replacement); World J Cardiol 2025 review (PubMed 39770929 — two phenotypes, LIPA variants, under-recognition); PMC5362971, PMC9432115; MedlinePlus Genetics lysosomal acid lipase deficiency. Enzyme biochemistry and the reason for the lipid pattern, the infantile presentation with adrenal calcification, the later-onset picture in general clinics, dried blood spot testing and the exon 8 splice variant, and the management hierarchy including statins, transplantation and historical stem cell transplantation recalled, marked. Calculator: laldcalc. */
registerPage({
id: "lysosomal-acid-lipase-deficiency",
title: "Lysosomal acid lipase deficiency",
subtitle: "Reviews (via search summary): a rare, ultra-rare lysosomal storage disease with two distinct phenotypes, an infantile-onset form (formerly Wolman disease) and a later-onset form (formerly cholesteryl ester storage disease), caused by biallelic pathogenic variants of LIPA that reduce lysosomal acid lipase activity; the infantile form is severe, described as a fulminant subtype with less than 1–2% of normal enzyme activity, with growth failure and liver disease, and infants develop multi-organ failure and severe malnutrition and generally do not survive past one year; the later-onset form usually begins in mid-childhood although it can appear any time up to late adulthood, with raised liver enzymes and high cholesterol often found on routine blood tests and some patients developing atherosclerosis; a 2014 review describes the condition as an under-recognised cause of dyslipidaemia and liver dysfunction and proposes a diagnostic algorithm built on a blood test for lysosomal acid lipase; a 2024 narrative review offers a quick guide for initial management of the infantile-onset form, with diet and enzyme replacement therapy with sebelipase among its keywords; the condition is likely underdiagnosed, since the genetic prevalence of known LIPA variants predicts a higher incidence than is reported. Recalled: the enzyme hydrolyses cholesteryl esters and triglycerides delivered to the lysosome in low-density lipoprotein particles, so they accumulate in liver, spleen, intestine and vessel walls while the cell senses cholesterol starvation and upregulates its own synthesis — which is why low-density lipoprotein cholesterol is high and high-density lipoprotein cholesterol is low; the infantile presentation is within the first weeks with persistent vomiting, explosive diarrhoea and steatorrhoea, failure to thrive, massive hepatosplenomegaly and anaemia, and the classic radiological sign is bilateral adrenal calcification, which is nearly pathognomonic and visible on plain X-ray or ultrasound; the later-onset form is the one that reaches general clinics — a child or adult labelled with \"fatty liver\" and familial hypercholesterolaemia who in fact has microvesicular steatosis progressing to fibrosis and cirrhosis, with hepatomegaly, raised transaminases, high low-density lipoprotein and low high-density lipoprotein cholesterol, and premature vascular disease; diagnosis — dried blood spot lysosomal acid lipase activity is simple and decisive, confirmed by LIPA sequencing (the common exon 8 splice variant accounts for many later-onset cases); management — sebelipase alfa enzyme replacement transformed the infantile form from uniformly fatal to survivable and improves liver and lipid measures in later-onset disease, alongside statins and ezetimibe for lipids (which do not stop liver progression), nutritional support, and liver transplantation for decompensated cirrhosis; haematopoietic stem cell transplantation was used before enzyme therapy.",
age: "Newborns, children and adults", specs: ["gi","paeds","medicine"],
keywords: ["lysosomal acid lipase deficiency","lal-d","wolman disease","cholesteryl ester storage disease","lipa","adrenal calcification infant","fatty liver with high ldl low hdl","sebelipase alfa"],
related: ["lysosomal-storage-disorders","lipids-adult","cirrhosis-adult","inborn-errors-metabolism","splenomegaly-approach","adrenal-insufficiency","moderate-acute-malnutrition","liver-transplant-recipient","hereditary-fructose-intolerance","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with relentless vomiting, diarrhoea, failure to thrive, massive hepatosplenomegaly and bilateral adrenal calcification has the infantile form of lysosomal acid lipase deficiency; the later-onset form is commoner and quietly mislabelled, appearing as "fatty liver" with a high low-density lipoprotein and a low high-density lipoprotein cholesterol in a child or adult — a dried blood spot enzyme assay settles it, and sebelipase alfa has changed the infantile form from uniformly fatal to survivable.${r(1,2)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Vomiting, big liver.</p></div>
<div><h4>X-ray</h4><p>Adrenal calcification.</p></div>
<div><h4>Later</h4><p>Fatty liver.</p></div>
<div><h4>Lipids</h4><p>LDL up, HDL down.</p></div>
<div><h4>Test</h4><p>Blood spot enzyme.</p></div>
<div><h4>Treat</h4><p>Sebelipase alfa.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a plain abdominal X-ray or ultrasound showing calcified adrenals in a wasting infant with a huge liver is nearly diagnostic and costs almost nothing. In adults, think of this when "fatty liver" comes with a high LDL and a low HDL cholesterol that does not fit the lifestyle picture — a dried blood spot can be sent for enzyme assay ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under-diagnosed; infantile and later-onset forms ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cholesteryl esters and triglycerides cannot be hydrolysed in the lysosome, so they accumulate while the cell, sensing cholesterol lack, raises its own synthesis — giving storage plus a high low-density lipoprotein cholesterol.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Long-term liver outcomes on enzyme replacement.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile: vomiting, diarrhoea, failure to thrive, hepatosplenomegaly, adrenal calcification.</li><li>Later-onset: hepatomegaly, raised transaminases, microvesicular steatosis to cirrhosis.</li><li>High low-density and low high-density lipoprotein cholesterol; premature atherosclerosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Familial hypercholesterolaemia", "High LDL without liver storage; normal enzyme"],["Non-alcoholic fatty liver disease", "Metabolic syndrome; normal enzyme"],["Niemann–Pick disease type B", "Sphingomyelinase deficiency"],["Glycogen storage disease", "Fasting hypoglycaemia, lactate"],["Cystic fibrosis", "Sweat test, respiratory disease"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dried blood spot lysosomal acid lipase activity; LIPA sequencing.</li><li>Liver function, lipid profile, ultrasound and elastography.</li><li>Abdominal imaging for adrenal calcification in infants.</li></ul>
` },

{ id: "staging", title: "Lysosomal acid lipase deficiency tool", html: `
<p>Enter age, LDL and HDL cholesterol: the tool guides testing and treatment.</p>
<div class="calc" data-calc="laldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Sebelipase alfa enzyme replacement — urgent in the infantile form.${r(1,2)}</li><li>Nutritional support; low-fat diet in infants under dietetic supervision.</li><li>${dr("atorvastatin")} and ezetimibe for lipids, accepting they do not stop liver progression.</li><li>Liver transplantation for decompensated cirrhosis; monitor fibrosis.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Lipid-lowering alone is insufficient — the liver continues to accumulate substrate.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: treat as an emergency; nutrition and enzyme therapy together.</li><li>Adults: assess cardiovascular risk and liver fibrosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Wasting infant with a huge liver", "Image the adrenals; send a dried blood spot urgently"],["Adult with fatty liver and odd lipids", "Test the enzyme before accepting the usual explanation"],["Progressive fibrosis on therapy", "Hepatology review and transplant assessment"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Malnutrition and death in infancy, cirrhosis, portal hypertension, premature vascular disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly in infants; 6–12-monthly liver and lipid review thereafter.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hepatomegaly with abnormal lipids, or a wasting infant", [F.s("Dried blood spot lysosomal acid lipase activity; imaging"), F.a, F.d("Enzyme activity low?"), F.b([["Yes", F.e("LAL deficiency: LIPA testing and sebelipase alfa")], ["No", F.e("Other causes of dyslipidaemia and liver disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Accepting a fatty liver diagnosis", "Treatable disease missed", "Check the lipid pattern and enzyme"],["Missing adrenal calcification", "Late diagnosis in infancy", "Look specifically for it on imaging"],["Statins alone", "Liver disease progresses", "Enzyme replacement is the treatment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "LIPA.")}
${qa("Intern/MO", "Radiological clue in infants?", "Bilateral adrenal calcification.")}
${qa("Specialist", "Why is LDL cholesterol high?", "The cell senses cholesterol lack and upregulates synthesis despite lysosomal overload.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Lysosomal acid lipase deficiency — an under-recognised cause of dyslipidaemia and liver dysfunction (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/24792990/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Lysosomal acid lipase deficiency review, 2025 (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/39770929/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Two phenotypes, LIPA genetics, enzyme testing algorithm, sebelipase", "<span class='warn'>Search summary</span>", "Reviews"],["Biochemical explanation of the lipid pattern, adrenal calcification, management hierarchy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "laldcalc"]], "qc")}
` }
]
});
