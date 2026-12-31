/* Metachromatic leukodystrophy — NEW (batch N-409, 22 Dec 2026). Related: x-linked-adrenoleukodystrophy, krabbe-disease, lysosomal-storage-disorders, developmental-regression, cerebral-palsy, neuropathy-adult, spasticity-management, inborn-errors-metabolism, genetic-counselling, gallbladder-polyps. Sources (search summaries): GeneReviews Arylsulfatase A deficiency (PubMed 20301309); review PubMed 25987178 (disease spectrum, treatments); OJRD 2023 systematic review (s13023-023-02814-2 — arsa-cel benefit vs natural history/HSCT); NEJM 2025 long-term arsa-cel (PubMed 40267426); Gissen review (UCL); DZNE 2025; Neurology 2025 review (presymptomatic treatment, newborn screening); PMC7606900. Clinical features by form, MRI pattern, NCS, urine sulfatides, pseudodeficiency, gallbladder, saposin B recalled, marked. Calculator: mldcalc. */
registerPage({
id: "metachromatic-leukodystrophy",
title: "Metachromatic leukodystrophy",
subtitle: "GeneReviews and reviews (via search summary): autosomal recessive lysosomal disorder from ARSA variants; low arylsulfatase A causes sulfatide accumulation in central and peripheral nervous system and demyelination; subtypes late-infantile (onset < 30 months), juvenile, adult — course years (late-infantile) to decades (juvenile/adult); late-infantile and early-juvenile most frequent and fastest; allogeneic HSCT can treat CNS disease in pre- or very early-symptomatic juvenile/adult forms, not suitable for rapidly progressive early-onset forms; atidarsagene autotemcel (arsa-cel, autologous gene-modified stem cells) approved (EU, UK, US) for presymptomatic late-infantile and early-juvenile — preserves cognitive and motor development; NEJM 2025 long-term data; HSCT and gene therapy most effective before onset — newborn screening being introduced. Recalled: late-infantile — loss of walking, hypotonia then spasticity, neuropathy with absent reflexes, optic atrophy, seizures, death within ~5 years of onset; juvenile — school/behaviour decline, gait problems; adult — psychiatric (psychosis) and cognitive presentation; MRI — symmetrical periventricular \"tigroid\" white matter changes sparing U-fibres; nerve conduction slow; urine sulfatides raised (distinguishes from ARSA pseudodeficiency); gallbladder involvement (polyps, wall thickening); saposin B deficiency mimic with normal ARSA.",
age: "Toddlers (late-infantile), children (juvenile), adults", specs: ["neuro","paeds"],
keywords: ["metachromatic leukodystrophy","mld","arylsulfatase a deficiency","arsa","sulfatide","leukodystrophy toddler loss of walking","tigroid white matter","atidarsagene","libmeldy","lenmeldy"],
related: ["x-linked-adrenoleukodystrophy","krabbe-disease","lysosomal-storage-disorders","developmental-regression","cerebral-palsy","neuropathy-adult","spasticity-management","inborn-errors-metabolism","genetic-counselling","gallbladder-polyps"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A toddler who learned to walk but then loses it, with floppiness then stiffness, absent reflexes and falls, or an older child or adult with declining school performance, behaviour change or psychosis and symmetrical white-matter disease on MRI, may have metachromatic leukodystrophy; low arylsulfatase A with raised urine sulfatides confirms it; gene therapy (arsa-cel) or stem cell transplant helps only before or very early in symptoms, so diagnose fast and screen siblings.${r(1,2)}</p>
<div class="glance">
<div><h4>Enzyme</h4><p>ARSA low.</p></div>
<div><h4>Urine</h4><p>Sulfatides.</p></div>
<div><h4>MRI</h4><p>Tigroid WM.</p></div>
<div><h4>Nerves</h4><p>Neuropathy.</p></div>
<div><h4>Early</h4><p>Gene therapy.</p></div>
<div><h4>Siblings</h4><p>Test.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with motor regression and white-matter changes on MRI need enzyme testing via referral labs; siblings should be tested quickly because presymptomatic treatment abroad is the only disease-modifying option; supportive care and ${dr("baclofen")} for spasticity locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About 1 in 40,000–160,000 births (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sulfatide storage in oligodendrocytes and Schwann cells causes central and peripheral demyelination; metachromatic granules seen on tissue staining.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>HSCT benefit is clearer for late-onset than early-onset forms.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Late-infantile: gait regression, hypotonia → spasticity, areflexia, optic atrophy, seizures.</li><li>Juvenile: school decline, behaviour change, gait disturbance.</li><li>Adult: psychosis, dementia, later motor signs.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Krabbe disease", "Infant irritability, low GALC"],["X-ALD", "Boys, raised VLCFA, posterior WM"],["Cerebral palsy", "Non-progressive"],["CMT neuropathy", "No CNS involvement"],["Schizophrenia (adult MLD)", "MRI normal"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Leukocyte ARSA activity, urine sulfatides, ARSA genetics.</li><li>MRI brain, nerve conduction, gallbladder ultrasound.</li></ul>
` },

{ id: "staging", title: "MLD tool", html: `
<p>Enter findings: the tool suggests diagnosis and treatment options.</p>
<div class="calc" data-calc="mldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Presymptomatic late-infantile/early-juvenile: atidarsagene autotemcel.${r(1,2)}</li><li>Pre/early-symptomatic juvenile/adult: allogeneic HSCT or gene therapy.</li><li>Symptomatic: spasticity (${dr("baclofen")}), seizures (${dr("levetiracetam")}), nutrition/gastrostomy, palliative care.</li><li>Genetic counselling, sibling testing.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid sedation without airway support in advanced disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Siblings of affected child: urgent enzyme/genetic testing.</li><li>Adults with new psychosis and WM disease: test ARSA.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Low ARSA but normal urine sulfatides", "Pseudodeficiency — genetic testing"],["Symptomatic late-infantile child", "Supportive and palliative care"],["Newborn sibling", "Test and refer immediately"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Loss of all motor skills, aspiration, seizures, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology, rehabilitation, nutrition; post-treatment monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Motor/cognitive regression + WM disease", [F.s("ARSA, urine sulfatides"), F.a, F.d("Low ARSA + high sulfatides?"), F.b([["Yes", F.e("MLD: treatment if presymptomatic, else supportive")], ["No", F.e("Other leukodystrophy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling cerebral palsy", "Missed progressive disease", "Regression = investigate"],["ARSA alone", "Pseudodeficiency confusion", "Urine sulfatides"],["Delayed sibling testing", "Window lost", "Test immediately"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Deficient enzyme?", "Arylsulfatase A.")}
${qa("Intern/MO", "Peripheral nervous sign?", "Neuropathy with absent reflexes.")}
${qa("Specialist", "Approved gene therapy?", "Atidarsagene autotemcel.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Arylsulfatase A deficiency (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301309/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Long-term effects of atidarsagene autotemcel (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/40267426/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Enzyme, forms, HSCT, gene therapy", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Clinical details, MRI, sulfatides", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mldcalc"]], "qc")}
` }
]
});
