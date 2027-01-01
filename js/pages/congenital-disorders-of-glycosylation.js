/* Congenital disorders of glycosylation — NEW (batch N-436, 22 Dec 2026). Related: inborn-errors-metabolism, devdelay-child, floppy-infant, protein-losing-enteropathy, pericardial-effusion, retinitis-pigmentosa, stroke-child, cerebral-palsy, zellweger-spectrum-disorder, genetic-counselling. Sources (search summaries): GeneReviews PMM2-CDG NBK1110 (PubMed 20301289 — commonest N-glycosylation disorder, diagnosis on type I transferrin isoform analysis with biallelic PMM2 variants or low enzyme activity, dysmorphic features including strabismus, inverted nipples and abnormal fat distribution, multidisciplinary symptomatic care, caution with liver-metabolised drugs, autosomal recessive with carrier and prenatal testing); international clinical guideline for PMM2-CDG, J Inherit Metab Dis 2019 (first systematic review of practice and first guideline); PMC7574589, PMC5960425, PMC6331365. The number of described types, the three clinical phases and mortality, coagulation abnormalities and stroke-like episodes, the strengths and pitfalls of transferrin isoform screening, and the treatable subtypes recalled, marked. Calculator: cdgcalc. */
registerPage({
id: "congenital-disorders-of-glycosylation",
title: "Congenital disorders of glycosylation",
subtitle: "GeneReviews and reviews (via search summary): PMM2-CDG is the most common of a group of disorders of abnormal glycosylation of N-linked oligosaccharides, and its diagnosis rests on type I transferrin isoform analysis plus biallelic pathogenic PMM2 variants, with low phosphomannomutase enzyme activity usable where genetic results are uncertain; the condition was first recognised through careful clinical description, with dysmorphic features including strabismus, inverted nipples and abnormal fat distribution, and excess subcutaneous fat over the buttocks and suprapubic area among the findings; care is multidisciplinary, covering symptomatic treatment in the severe infantile phase, physical and educational support, and immunology input for immune dysfunction, with caution advised for liver-metabolised drugs such as paracetamol where liver insufficiency is present; the main reference is the international clinical guideline for PMM2-CDG covering diagnosis, treatment and follow-up published in the Journal of Inherited Metabolic Disease in 2019, described as the first systematic review of current practice and the first guideline for recognising, diagnosing and managing the condition; inheritance is autosomal recessive, and carrier and prenatal testing are possible once both family variants are identified. Recalled: more than 160 types are now described, but PMM2-CDG accounts for most cases seen; the classic infant has hypotonia, failure to thrive, feeding difficulty and developmental delay with cerebellar hypoplasia on MRI, together with the physical signs that make the diagnosis possible at the cot side — inverted nipples and abnormal fat pads over the buttocks and upper outer thighs; multisystem involvement is the rule, with pericardial effusion, protein-losing enteropathy, liver disease with raised transaminases, coagulopathy from low antithrombin III, protein C and S (hence a real risk of both thrombosis and bleeding), hypoglycaemia, hypothyroidism, hypogonadism and retinitis pigmentosa; stroke-like episodes occur, often triggered by fever or minor trauma, and mortality in the first years is around 20%, after which survivors stabilise into a childhood phase with ataxia, peripheral neuropathy and intellectual disability, and an adult phase with stable disability, kyphoscoliosis and premature ageing; the screening test is serum transferrin isoform analysis (isoelectric focusing or mass spectrometry), which is cheap relative to genomics and abnormal in most N-glycosylation disorders — but it can be normal in some CDG subtypes and falsely abnormal in galactosaemia, fructosaemia and alcohol use; there is no specific treatment for PMM2-CDG, though some other types are treatable (MPI-CDG with mannose, SLC35C1-CDG with fucose, PIGM-CDG with butyrate), which is why subtyping matters.",
age: "Newborns, children and adults", specs: ["paeds","neuro","gi"],
keywords: ["congenital disorders of glycosylation","cdg","pmm2-cdg","transferrin isoform","inverted nipples fat pads infant","cerebellar hypoplasia hypotonia","stroke-like episodes child","antithrombin low"],
related: ["inborn-errors-metabolism","devdelay-child","floppy-infant","protein-losing-enteropathy","pericardial-effusion","retinitis-pigmentosa","stroke-child","cerebral-palsy","zellweger-spectrum-disorder","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A hypotonic infant with failure to thrive, developmental delay and cerebellar hypoplasia who also has inverted nipples and odd fat pads over the buttocks and upper thighs has a congenital disorder of glycosylation until proved otherwise; serum transferrin isoform analysis is the cheap screening test, PMM2-CDG is the commonest type and has no specific treatment, but a few other types respond to simple sugars, which is why subtyping matters.${r(1,2)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Floppy, failing.</p></div>
<div><h4>Look</h4><p>Inverted nipples.</p></div>
<div><h4>Fat</h4><p>Odd pads.</p></div>
<div><h4>Brain</h4><p>Small cerebellum.</p></div>
<div><h4>Test</h4><p>Transferrin isoforms.</p></div>
<div><h4>Some</h4><p>Are treatable.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, undress and examine a floppy infant fully — inverted nipples and fat pads over the buttocks are free diagnostic clues that point to this group of disorders. Check clotting and antithrombin before any procedure, since both bleeding and thrombosis occur. Transferrin isoform analysis needs a referral laboratory but is far cheaper than genomic testing ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Over 160 types; PMM2-CDG the commonest (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective assembly or transfer of N-linked glycans leaves many glycoproteins — clotting factors, hormones, transport and immune proteins — abnormal, giving a multisystem disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which subtypes benefit from dietary sugars.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypotonia, failure to thrive, developmental delay, cerebellar hypoplasia.</li><li>Inverted nipples, abnormal fat pads, strabismus.</li><li>Pericardial effusion, protein-losing enteropathy, liver disease, coagulopathy, stroke-like episodes.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Zellweger spectrum disorder", "Raised very long chain fatty acids"],["Mitochondrial disease", "Lactate, different organ pattern"],["Cerebral palsy", "Static, with a perinatal event"],["Prader–Willi syndrome", "Hyperphagia later, methylation test"],["Galactosaemia or fructosaemia", "Can falsely disturb transferrin isoforms"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum transferrin isoform analysis (isoelectric focusing or mass spectrometry).</li><li>PMM2 sequencing or a CDG gene panel; enzyme activity if needed.</li><li>Clotting with antithrombin III, protein C and S; liver, thyroid, echocardiogram, MRI.</li></ul>
` },

{ id: "staging", title: "Glycosylation disorder tool", html: `
<p>Enter age and albumin, and note features: the tool guides screening and surveillance.</p>
<div class="calc" data-calc="cdgcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary symptomatic care; feeding and nutrition support.${r(1,2)}</li><li>Check clotting and antithrombin before procedures; manage both bleeding and thrombosis risk.</li><li>Caution with liver-metabolised drugs where liver function is impaired.</li><li>Subtype the disorder — mannose, fucose or butyrate help some types.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No specific treatment for PMM2-CDG; treatable subtypes exist and must not be missed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: highest mortality, around 20% in the first years.</li><li>Adults: stable disability with kyphoscoliosis and neuropathy.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Stroke-like episode after fever", "Supportive care, hydration, exclude thrombosis"],["Planned surgery", "Check antithrombin and clotting; plan with haematology"],["Normal transferrin isoforms but strong suspicion", "Some subtypes are missed — proceed to a gene panel"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Early death, thrombosis or bleeding, protein-losing enteropathy, blindness, intellectual disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly multidisciplinary review with liver, thyroid, clotting, eye and cardiac checks.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypotonic infant with delay and unusual fat distribution", [F.s("Transferrin isoform analysis; clotting and antithrombin; MRI"), F.a, F.d("Abnormal transferrin isoforms?"), F.b([["Yes", F.e("CDG: subtype by gene panel; multidisciplinary care")], ["No", F.e("Gene panel anyway if suspicion is high; other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not examining the chest and buttocks", "Free clues missed", "Undress the infant fully"],["Procedures without clotting checks", "Bleeding or thrombosis", "Measure antithrombin, protein C and S"],["Stopping at 'CDG'", "Treatable subtype missed", "Always subtype"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which screening test?", "Serum transferrin isoform analysis.")}
${qa("Intern/MO", "Two physical clues in infancy?", "Inverted nipples and abnormal fat pads.")}
${qa("Specialist", "Name a treatable subtype.", "MPI-CDG, which responds to oral mannose.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. PMM2-CDG (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301289/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">International clinical guideline for PMM2-CDG (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7574589" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Transferrin isoform diagnosis, physical features, multidisciplinary care, guideline", "<span class='warn'>Search summary</span>", "GeneReviews/guideline"],["Number of types, clinical phases and mortality, coagulopathy, treatable subtypes", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cdgcalc"]], "qc")}
` }
]
});
