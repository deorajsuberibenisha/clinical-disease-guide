/* Cerebrotendinous xanthomatosis — NEW (batch N-432, 22 Dec 2026). Related: hereditary-ataxias, xanthelasma-xanthomas, cataract, congenital-cataract, lipids-adult, chronic-diarrhoea-adult, inborn-errors-metabolism, x-linked-adrenoleukodystrophy, osteoporosis-adult, genetic-counselling. Sources (search summaries): GeneReviews cerebrotendinous xanthomatosis (PubMed 20301583 — classic triad, biallelic CYP27A1 confirmation, cholic acid as an alternative); Cerebrotendinous xanthomatosis: a practice review of pathophysiology, diagnosis and treatment, PMC9816572 (access, cost and late initiation as barriers); J Inherit Metab Dis 10.1007/s10545-017-0093-8 (chenodeoxycholic acid normalises sterols); Orphanet J Rare Dis 10.1186/s13023-014-0179-4 / PMC4264335 (prevalence under 5 per 100,000); PubMed 25424010 (average age 35 at diagnosis, 16-year delay, 750 mg/day); PubMed 15061585. The decades-long gap between early clues and neurology, normal cholesterol with raised cholestanol, xanthoma sites, the dentate nucleus MRI pattern, response depending on stage, and sibling screening and adjuncts recalled, marked. Calculator: ctxcalc. */
registerPage({
id: "cerebrotendinous-xanthomatosis",
title: "Cerebrotendinous xanthomatosis",
subtitle: "Reviews and GeneReviews (via search summary): a rare autosomal recessive bile acid synthesis disorder caused by biallelic CYP27A1 variants, where impaired sterol 27-hydroxylase activity reduces chenodeoxycholic acid production and leads to cholestanol accumulation in tissues, with compensatory upregulation of CYP7A1; features include adult-onset neurological decline with ataxia, dystonia, dementia and neuropathy, together with tendon xanthomas, childhood cataracts, infantile diarrhoea, premature atherosclerosis and osteoporosis, the classic triad being infantile diarrhoea, childhood cataract and adolescent-to-young-adult tendon xanthomas; diagnosis is usually delayed, with one review reporting an average age of 35 at diagnosis and a 16-year diagnostic delay, and confirmation requires suggestive findings plus biallelic CYP27A1 variants, with raised cholestanol and bile alcohols and brain MRI supporting it; chenodeoxycholic acid is the standard of care and normalises sterol, bile acid and cholestanol levels, with long-term treatment typically 750 mg/day improving neurological symptoms and prognosis, cholic acid a reported alternative where chenodeoxycholic acid is not tolerated though evidence is limited, and a 2022 practice review notes that access, cost and late-stage initiation remain barriers; prevalence is estimated under 5 per 100,000 worldwide with wide population variation. Recalled: this is one of the few treatable adult neurodegenerative diseases, so it must not be missed — the earliest clues come decades before the neurology, namely unexplained chronic diarrhoea in infancy and bilateral cataracts in childhood or the teens, long before anyone thinks of a metabolic cause; tendon xanthomas appear typically on the Achilles tendons (also extensor tendons of the hands, elbows, knees) in the late teens to thirties and, unlike familial hypercholesterolaemia, cholesterol is normal or low — the accumulating sterol is cholestanol, which ordinary lipid panels do not measure; neurological disease begins in the twenties to forties with cognitive decline, pyramidal and cerebellar signs, spasticity, seizures, psychiatric symptoms and a peripheral neuropathy; other features — osteoporosis with fractures, premature coronary disease, and in some reports respiratory insufficiency; MRI shows bilateral dentate nucleus hyperintensity with cerebellar and pyramidal tract involvement and later atrophy, a highly suggestive pattern; treatment with chenodeoxycholic acid halts and may partially reverse disease when started early but does little once dementia is established, so sibling screening and early treatment change lives; statins and LDL apheresis have been used as adjuncts.",
age: "Infants, children and adults", specs: ["neuro","medicine","endo"],
keywords: ["cerebrotendinous xanthomatosis","ctx","cyp27a1","cholestanol","achilles tendon swelling young adult","juvenile cataract with diarrhoea","treatable dementia","chenodeoxycholic acid"],
related: ["hereditary-ataxias","xanthelasma-xanthomas","cataract","congenital-cataract","lipids-adult","chronic-diarrhoea-adult","inborn-errors-metabolism","x-linked-adrenoleukodystrophy","osteoporosis-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A young adult with swollen Achilles tendons, cataracts dating from childhood, a history of unexplained infantile diarrhoea and now slowly progressive clumsiness and cognitive decline has cerebrotendinous xanthomatosis — and because the accumulating sterol is cholestanol, the ordinary cholesterol result is normal and gives false reassurance; it is one of the few treatable adult neurodegenerative diseases, since chenodeoxycholic acid halts progression when started early, so the diagnosis must be made before dementia sets in.${r(1,2)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Chronic diarrhoea.</p></div>
<div><h4>Child</h4><p>Cataracts.</p></div>
<div><h4>Young</h4><p>Tendon lumps.</p></div>
<div><h4>Adult</h4><p>Ataxia, dementia.</p></div>
<div><h4>Lipids</h4><p>Normal — test cholestanol.</p></div>
<div><h4>Treat</h4><p>CDCA, early.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, think of this in any young adult with bilateral cataracts operated in childhood who later develops unsteadiness or declining memory — feel the Achilles tendons. Cholestanol testing needs a referral laboratory, but MRI showing bilateral dentate nucleus change at JDWNRH is a strong pointer. Treatment must be arranged through a metabolic service; screen siblings ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Under 5 per 100,000; average diagnosis at 35 with a 16-year delay ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sterol 27-hydroxylase deficiency blocks bile acid synthesis, so intermediates are diverted to cholestanol and bile alcohols, which deposit in brain, tendon and lens.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Optimal dose and the place of statins and apheresis.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile chronic diarrhoea; childhood or juvenile cataracts.</li><li>Tendon xanthomas (Achilles especially) from the late teens.</li><li>Ataxia, spasticity, neuropathy, seizures, cognitive and psychiatric decline.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Familial hypercholesterolaemia", "Xanthomas with high LDL cholesterol"],["Sitosterolaemia", "Xanthomas in childhood, raised plant sterols"],["Hereditary spastic paraplegia", "Pure motor picture, no cataracts or xanthomas"],["Multiple sclerosis", "Relapses, oligoclonal bands, different MRI"],["Adrenoleukodystrophy", "Very long chain fatty acids, adrenal failure"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma cholestanol and urinary bile alcohols; CYP27A1 sequencing.</li><li>MRI brain (bilateral dentate nucleus hyperintensity).</li><li>Lipids (often normal), DEXA, nerve conduction, cardiac assessment.</li></ul>
` },

{ id: "staging", title: "Cerebrotendinous xanthomatosis tool", html: `
<p>Enter age and cholesterol, and note features: the tool scores suspicion and guides treatment.</p>
<div class="calc" data-calc="ctxcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Chenodeoxycholic acid, typically 750 mg/day, lifelong.${r(1,2)}</li><li>Cholic acid if chenodeoxycholic acid is not tolerated (limited evidence).</li><li>Statin and cardiovascular risk management; bone protection.</li><li>Screen siblings and treat them before symptoms appear.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Benefit depends on how early treatment starts — established dementia responds poorly.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with unexplained cataracts and diarrhoea: test early.</li><li>Adults with established disease: treat anyway to prevent further decline.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal cholesterol with tendon xanthomas", "Measure cholestanol, not just lipids"],["Drug unavailable or unaffordable", "Metabolic service referral; consider cholic acid"],["Cognitive decline already advanced", "Treat to stabilise; rehabilitation and carer support"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dementia, disability from spasticity and ataxia, fractures, coronary disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly neurological and metabolic review with cholestanol levels.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Tendon xanthomas with juvenile cataracts or neurological decline", [F.s("Plasma cholestanol, MRI, CYP27A1 testing"), F.a, F.d("Cholestanol raised with biallelic CYP27A1 variants?"), F.b([["Yes", F.e("Start chenodeoxycholic acid and screen siblings")], ["No", F.e("Other sterol or neurodegenerative causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on a normal cholesterol", "Diagnosis missed", "Cholestanol is the relevant sterol"],["Treating cataracts alone in a child", "Decades of avoidable damage", "Ask about infantile diarrhoea; examine tendons"],["Late referral", "Irreversible dementia", "Test early in unexplained young-onset neurology"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which sterol accumulates?", "Cholestanol.")}
${qa("Intern/MO", "Classic triad?", "Infantile diarrhoea, childhood cataract, tendon xanthomas.")}
${qa("Specialist", "Standard treatment?", "Chenodeoxycholic acid, usually 750 mg/day.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Cerebrotendinous xanthomatosis (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301583/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Cerebrotendinous xanthomatosis practice review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9816572/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["CYP27A1 mechanism, triad, diagnostic delay, CDCA dose and alternatives", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Normal cholesterol, xanthoma sites, MRI pattern, stage-dependent response", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ctxcalc"]], "qc")}
` }
]
});
