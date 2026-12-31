/* X-linked adrenoleukodystrophy — NEW (batch N-409, 22 Dec 2026). Related: adrenal-insufficiency, developmental-regression, adhd, hereditary-spastic-paraplegia, metachromatic-leukodystrophy, krabbe-disease, lysosomal-storage-disorders, inborn-errors-metabolism, adrenal-function-tests, genetic-counselling. Sources (search summaries): GeneReviews X-ALD (PubMed 20301491); newborn screening reviews (PMC6715319 — C26:0-LPC, window of opportunity; PMC9149921 Nebraska; PMC8788425 Illinois; PMC9869129 Italy algorithm); IJNS 2025 (138,116 screened); PMC7286618, PMC11613678, PMC7455349 (spectrum, HSCT only presymptomatic); Skysona (elivaldogene autotemcel) FDA label summary. Cerebral form features, Loes score threshold, MRI/adrenal surveillance intervals, AMN and carrier features, Lorenzo's oil recalled, marked. Calculator: aldcalc. */
registerPage({
id: "x-linked-adrenoleukodystrophy",
title: "X-linked adrenoleukodystrophy",
subtitle: "GeneReviews and reviews (via search summary): caused by ABCD1 variants impairing peroxisomal oxidation of very long-chain fatty acids (VLCFA); progressive variable spectrum — primary adrenal insufficiency, myelopathy (adrenomyeloneuropathy), cerebral ALD; boys and girls neurologically normal at birth — newborn screening by C26:0-lysophosphatidylcholine in dried blood spots gives a window for treatment (Italian pilot 138,116 newborns feasible); HSCT arrests cerebral ALD only if done before neurological symptoms and advanced damage; elivaldogene autotemcel (lentiviral gene therapy) FDA-approved for boys 4–17 with early active cerebral ALD; newborns/asymptomatic boys need prompt neurology/genetics referral. Recalled: cerebral ALD typically boys 4–10 — school decline, ADHD-like behaviour, visual/hearing problems, gait disturbance, seizures, rapid progression to vegetative state; Loes MRI score (0–34) with gadolinium enhancement marks active disease, HSCT best with Loes < 9 and normal neurology; surveillance MRI every 6–12 months from age 2–3 to 12, then yearly; adrenal function (ACTH, cortisol) every 6–12 months — adrenal insufficiency often first sign (Addison in a boy — test VLCFA); adult men AMN — progressive spastic paraparesis, sphincter, sexual dysfunction from 20s–30s; female carriers often develop myelopathy after 40; Lorenzo's oil not proven; steroid replacement.",
age: "Boys (cerebral form 4–10 years); adult men (AMN); carrier women (> 40)", specs: ["neuro","paeds","endo"],
keywords: ["adrenoleukodystrophy","x-ald","x linked adrenoleukodystrophy","ald","adrenomyeloneuropathy","very long chain fatty acids","vlcfa","abcd1","addison disease boy","school decline boy white matter","lorenzos oil","cerebral ald"],
related: ["adrenal-insufficiency","developmental-regression","adhd","hereditary-spastic-paraplegia","metachromatic-leukodystrophy","krabbe-disease","lysosomal-storage-disorders","inborn-errors-metabolism","adrenal-function-tests","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A boy aged 4–10 with new school decline, attention or behaviour problems, vision or hearing difficulty, or a boy with Addison disease (adrenal insufficiency) should have very long-chain fatty acids measured for X-linked adrenoleukodystrophy; cerebral ALD progresses quickly, and stem cell transplant or gene therapy only helps before symptoms are advanced — so diagnosed boys need regular brain MRI (Loes score) and adrenal testing, steroid replacement, and family screening.${r(1,2)}</p>
<div class="glance">
<div><h4>Gene</h4><p>ABCD1.</p></div>
<div><h4>Test</h4><p>VLCFA.</p></div>
<div><h4>Child</h4><p>Cerebral ALD.</p></div>
<div><h4>Adult</h4><p>AMN.</p></div>
<div><h4>Adrenal</h4><p>Addison.</p></div>
<div><h4>Treat</h4><p>Early HSCT.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any boy with unexplained adrenal insufficiency or school regression with white-matter changes on MRI needs VLCFA testing (sent abroad) and paediatric neurology review at JDWNRH; give ${dr("hydrocortisone_iv")} for adrenal crisis; HSCT/gene therapy requires referral abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest peroxisomal disorder, about 1 in 15,000–20,000 (males and carrier females) (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Defective ALDP transporter prevents VLCFA entry into peroxisomes; VLCFA accumulate in adrenal cortex, myelin and testes, triggering inflammatory demyelination in cerebral ALD.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice between allogeneic HSCT and gene therapy depends on donor availability and access.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Cerebral ALD: behaviour change, learning decline, visual and hearing loss, gait problems, seizures.</li><li>Adrenal insufficiency: fatigue, pigmentation, vomiting, crisis.</li><li>AMN: spastic paraparesis, bladder/bowel and sexual dysfunction.</li><li>Carrier women: later-onset myelopathy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["ADHD", "No regression or MRI change"],["Metachromatic leukodystrophy", "Low ARSA, neuropathy"],["Autoimmune Addison", "Adrenal antibodies, girls/adults"],["Multiple sclerosis", "Relapsing, oligoclonal bands"],["Hereditary spastic paraplegia", "Normal VLCFA"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma VLCFA (C26:0, ratios); ABCD1 genetic testing.</li><li>MRI brain with Loes score and gadolinium; neuropsychology.</li><li>ACTH, cortisol; synacthen test.</li></ul>
` },

{ id: "staging", title: "ALD tool", html: `
<p>Enter Loes score and findings: the tool suggests treatment eligibility and surveillance.</p>
<div class="calc" data-calc="aldcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Presymptomatic/early cerebral ALD: allogeneic HSCT or gene therapy (elivaldogene).${r(1,2)}</li><li>Adrenal insufficiency: hydrocortisone (${dr("prednisolone")} in adults) ± fludrocortisone; sick-day rules.</li><li>AMN: spasticity care (${dr("baclofen")}), physiotherapy, bladder management.</li><li>Cascade family screening.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Stress-dose steroids for illness/surgery; Lorenzo's oil not recommended.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborn screen positive boys: MRI surveillance from age 2.</li><li>Carrier women: neurological review after 40.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Boy with Addison disease", "Test VLCFA"],["Loes rising with enhancement, normal neurology", "Urgent HSCT/gene therapy referral"],["Advanced cerebral disease", "Palliative and supportive care"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, rapid neurological deterioration, death; disability in AMN.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>MRI every 6–12 months (ages 2–12), yearly adrenal tests, lifelong neurology.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Boy with adrenal insufficiency or school decline", [F.s("VLCFA, MRI"), F.a, F.d("Raised VLCFA?"), F.b([["Yes", F.e("Loes score → HSCT if early; steroids")], ["No", F.e("Other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling regression as ADHD", "Transplant window lost", "MRI if decline"],["No VLCFA in boy with Addison", "Missed ALD", "Routine test"],["Missing carrier women", "Untreated myelopathy", "Family screening"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Biochemical marker?", "Raised very long-chain fatty acids.")}
${qa("Intern/MO", "Endocrine feature?", "Primary adrenal insufficiency.")}
${qa("Specialist", "When does HSCT work?", "Early cerebral disease before significant symptoms (low Loes).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. X-linked adrenoleukodystrophy (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301491/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Newborn screening for X-linked adrenoleukodystrophy (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6715319/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Gene, VLCFA, newborn screen, HSCT timing, gene therapy", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Clinical forms, Loes threshold, surveillance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "aldcalc"]], "qc")}
` }
]
});
