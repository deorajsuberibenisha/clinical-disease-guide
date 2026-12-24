/* Congenital myasthenic syndromes (CMS) — NEW (batch N-313, 22 Dec 2026). Related: myasthenia-adult, myasthenic-crisis, neuromuscular-child, ptosis, spinal-muscular-atrophy, apnoea-child, lambert-eaton, limb-girdle-muscular-dystrophy, genetic-counselling, feeding-difficulties-child. Sources (search summaries): CMS reviews (PMC6735524; Springer Curr Neurol Neurosci Rep 2018 s11940-018-0520-7 — pyridostigmine first-line but avoid in DOK7, AChE deficiency, slow-channel; same drug effective/ineffective/harmful; β2 agonists; no immunotherapy); 2019 systematic review of pharmacological treatment (207 studies, >1000 patients, stratified by gene); CMS update (PubMed 23995276). Clinical features, specific drug-gene pairings, apnoea plans recalled, marked. Calculator: cmsyncalc. */
registerPage({
id: "congenital-myasthenic-syndromes",
title: "Congenital myasthenic syndromes (CMS)",
subtitle: "Inherited (non-autoimmune) defects of neuromuscular transmission causing fatigable weakness, usually from birth or childhood but sometimes presenting in adults (recalled). Features (recalled): ptosis, ophthalmoparesis, feeding difficulty, weak cry, episodic apnoea with infection (CHAT, RAPSN), limb-girdle fatigable weakness (DOK7, GFPT1). Repetitive nerve stimulation shows decrement; AChR and MuSK antibodies are negative. Treatment depends on the gene (via search summary): the same drug can help, fail or harm in different types. Pyridostigmine is usually first-line but avoided in DOK7, acetylcholinesterase deficiency and slow-channel CMS; β2-agonists (salbutamol, ephedrine) are used in DOK7 and others (recalled specifics); Slow-channel: fluoxetine or quinidine (recalled); 3,4-diaminopyridine for some presynaptic/AChR deficiency (recalled); No role for immunotherapy; Recalled: apnoea plans and home monitoring for at-risk genotypes.",
age: "Infants to adults", specs: ["neuro","paeds"],
keywords: ["congenital myasthenic syndrome","seronegative myasthenia child","ptosis fatigable weakness infant","episodic apnoea CHAT RAPSN","DOK7 limb-girdle myasthenia","slow-channel syndrome fluoxetine","pyridostigmine harmful DOK7","salbutamol ephedrine CMS","repetitive nerve stimulation decrement","AChR antibody negative","genetic neuromuscular junction","no immunotherapy CMS"],
related: ["myasthenia-adult","myasthenic-crisis","neuromuscular-child","ptosis","spinal-muscular-atrophy","apnoea-child","lambert-eaton","limb-girdle-muscular-dystrophy","genetic-counselling","feeding-difficulties-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child (or adult) with lifelong fatigable ptosis, weakness or episodic apnoea, decrement on repetitive nerve stimulation and negative myasthenia antibodies may have a congenital myasthenic syndrome — obtain genetic diagnosis before choosing drugs, because pyridostigmine helps some types but worsens DOK7, AChE-deficiency and slow-channel CMS (which respond to salbutamol/ephedrine or fluoxetine), and immunotherapy has no role.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Clue</h4><p>Seronegative, early.</p></div>
<div><h4>EMG</h4><p>Decrement.</p></div>
<div><h4>Risk</h4><p>Episodic apnoea.</p></div>
<div><h4>Genetics</h4><p>Guides drugs.</p></div>
<div><h4>Harmful</h4><p>Pyridostigmine in DOK7.</p></div>
<div><h4>No</h4><p>Immunotherapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, repetitive nerve stimulation may be available at JDWNRH; genetics requires referral — do not start immunosuppression for seronegative childhood myasthenia without specialist review ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare (~1 in 100,000, recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Presynaptic, synaptic or postsynaptic defects (AChR, rapsyn, DOK7, ChAT, AChE, glycosylation).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Drug choice by genotype.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Ptosis, ophthalmoparesis, bulbar weakness, apnoea, limb weakness, scoliosis.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Autoimmune MG, SMA, congenital myopathy, mitochondrial disease, botulism.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>AChR/MuSK antibodies, RNS, single-fibre EMG, genetic panel.</li></ul>
` },

{ id: "staging", title: "CMS tool", html: `
<p>Enter genotype: the tool suggests drugs.</p>
<div class="calc" data-calc="cmsyncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Genotype-directed drugs; supportive.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")}; ${dr("fluoxetine")} (slow-channel); pyridostigmine (selected).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: apnoea monitoring.</li><li>Pregnancy: may worsen; plan delivery.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Worse on pyridostigmine", "Consider DOK7/slow-channel"],["Apnoea with fever", "ICU; CHAT/RAPSN"],["Adult 'seronegative MG' since childhood", "CMS genetics"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Respiratory crises, feeding failure, scoliosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Respiratory function, growth, drug response.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Early-onset fatigable weakness", [F.s("Antibodies + RNS"), F.a, F.d("Seronegative + decrement?"), F.b([["Yes", F.e("Genetic panel → genotype-directed drug")], ["No", F.e("Autoimmune MG/other")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Immunosuppression", "No benefit, harm", "Antibody-negative + family history"],["Pyridostigmine for all", "Worsening", "Genotype first"],["No apnoea plan", "Death", "Monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Autoimmune?", "No.")}
${qa("Intern/MO", "Drug harmful in DOK7?", "Pyridostigmine.")}
${qa("Specialist", "Slow-channel treatment?", "Fluoxetine (or quinidine).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">CMS review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6735524/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">CMS treatment review 2018 (via search summary). <a href="https://link.springer.com/article/10.1007/s11940-018-0520-7" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">CMS update (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/23995276/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Drug principles", "<span class='warn'>Search summary</span>", "Reviews"],["Gene-drug specifics", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cmsyncalc"]], "qc")}
` }
]
});
