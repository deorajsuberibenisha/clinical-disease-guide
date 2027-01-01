/* AADC deficiency — NEW (batch N-436, 22 Dec 2026). Related: devdelay-child, dystonia, neoseizure-child, epilepsy-child, inborn-errors-metabolism, developmental-epileptic-encephalopathies, nystagmus-approach, floppy-infant, creatine-deficiency-syndromes, genetic-counselling. Sources (search summaries): Wassenberg T et al. Consensus guideline for the diagnosis and treatment of aromatic l-amino acid decarboxylase deficiency, Orphanet J Rare Dis 2017;12:12 (PubMed 28100251); GeneReviews Aromatic L-amino acid decarboxylase deficiency NBK595821 (PubMed 37824694 — biallelic DDC variants or neurotransmitter profile with markedly reduced plasma enzyme activity, suggestive raised levodopa, 3-O-methyldopa and 5-hydroxytryptophan, approval of eladocagene exuparvovec from 18 months for severe phenotype); EMA Upstaza assessment report; PMC10797739 and Orphanet J Rare Dis 10.1186/s13023-024-03019-x (dried blood spot 3-O-methyldopa, newborn screening, long-term follow-up of 26 patients, open questions after gene therapy). Enzyme biochemistry, the description and timing of oculogyric crises and their misdiagnosis as seizures, autonomic features, cerebrospinal fluid metabolite pattern, and the symptomatic treatment list recalled, marked. Calculator: aadccalc. */
registerPage({
id: "aadc-deficiency",
title: "AADC deficiency",
subtitle: "Consensus guideline, GeneReviews and regulatory documents (via search summary): consensus clinical diagnostic criteria were published by an international working group in Orphanet Journal of Rare Diseases in January 2017; confirmation requires either biallelic DDC variants on molecular testing, or a cerebrospinal fluid or plasma neurotransmitter profile consistent with the disorder together with markedly reduced AADC enzyme activity in plasma; raised levodopa, 3-O-methyldopa and 5-hydroxytryptophan are suggestive findings, but because none is fully specific on its own, more definitive testing is needed; 3-O-methyldopa measured from a dried blood spot is a practical biomarker and newborn screening based on it has been developed; eladocagene exuparvovec was approved in the European Union and United Kingdom for people aged 18 months and older with a confirmed diagnosis and a severe phenotype, meaning they cannot sit, stand or walk, and long-term follow-up of the three trials covering 26 patients reported durable motor benefit and a favourable safety profile; existing consensus guidelines do not give clear recommendations on therapy after gene treatment, so the follow-up plan remains an open question. Recalled: an autosomal recessive defect of the enzyme that converts levodopa to dopamine and 5-hydroxytryptophan to serotonin, so both dopamine and serotonin are deficient; it presents in the first months with hypotonia, developmental delay and — the cardinal feature — oculogyric crises, episodes lasting minutes to hours in which the eyes deviate upwards with irritability, distress, dystonic posturing, sweating and sometimes vomiting, typically worse late in the day and relieved by sleep, which are repeatedly misdiagnosed as seizures and treated with antiseizure drugs that do nothing; other features reflect autonomic failure — ptosis, nasal congestion, excessive sweating, temperature instability and hypoglycaemia; diagnosis rests on cerebrospinal fluid neurotransmitter metabolites showing low homovanillic acid and 5-hydroxyindoleacetic acid with raised 3-O-methyldopa, or the dried blood spot 3-O-methyldopa assay, which is simpler and now used for screening; treatment before gene therapy was symptomatic and often disappointing — dopamine agonists, monoamine oxidase inhibitors, pyridoxine or pyridoxal phosphate, anticholinergics for crises, and supportive feeding, sleep and autonomic care — whereas intraputaminal eladocagene exuparvovec has produced motor gains in children who could not sit; practical points — record a video of the episodes, think of this diagnosis in any infant with hypotonia and \"seizures\" that do not respond to antiseizure drugs, and measure 3-O-methyldopa on a blood spot, which is cheap to post.",
age: "Infants and children", specs: ["neuro","paeds"],
keywords: ["aadc deficiency","aromatic l-amino acid decarboxylase","oculogyric crisis","eyes rolling up episodes baby","hypotonia with ptosis and sweating","3-o-methyldopa","eladocagene exuparvovec","dopamine serotonin deficiency"],
related: ["devdelay-child","dystonia","neoseizure-child","epilepsy-child","inborn-errors-metabolism","developmental-epileptic-encephalopathies","nystagmus-approach","floppy-infant","creatine-deficiency-syndromes","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with hypotonia and developmental delay who has episodes of the eyes rolling upwards for minutes to hours, with distress, dystonic posturing and sweating, worse towards evening and relieved by sleep, is having oculogyric crises — not seizures — and should be tested for AADC deficiency; a dried blood spot for 3-O-methyldopa is cheap and can be posted, and gene therapy with eladocagene exuparvovec is now approved from 18 months for children who cannot sit.${r(1,2)}</p>
<div class="glance">
<div><h4>Eyes</h4><p>Roll up for hours.</p></div>
<div><h4>Not</h4><p>Seizures.</p></div>
<div><h4>Tone</h4><p>Floppy.</p></div>
<div><h4>Autonomic</h4><p>Ptosis, sweating.</p></div>
<div><h4>Test</h4><p>3-OMD blood spot.</p></div>
<div><h4>Now</h4><p>Gene therapy.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask the family to record a video of the episodes on a phone — oculogyric crises are unmistakable once seen and prevent years of fruitless antiseizure treatment. A dried blood spot for 3-O-methyldopa can be posted to a referral laboratory. Gene therapy requires referral abroad, but stopping ineffective drugs and treating autonomic symptoms helps at once ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare autosomal recessive monoamine neurotransmitter disorder ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>AADC converts levodopa to dopamine and 5-hydroxytryptophan to serotonin, so both pathways fail, producing a movement disorder with autonomic dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Follow-up and adjunct therapy after gene treatment.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypotonia, developmental delay, poor head control from the first months.</li><li>Oculogyric crises lasting minutes to hours, worse late in the day.</li><li>Ptosis, nasal congestion, sweating, temperature instability, hypoglycaemia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Epileptic seizures", "EEG changes during events; responds to antiseizure drugs"],["Tyrosine hydroxylase deficiency", "Low homovanillic acid but normal 3-O-methyldopa; levodopa responsive"],["Sepiapterin reductase deficiency", "Pterin abnormalities; responds to levodopa"],["Sandifer syndrome", "Reflux-related posturing, resolves with reflux treatment"],["Mitochondrial disease", "Lactate, multisystem features"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Dried blood spot 3-O-methyldopa; plasma AADC enzyme activity.</li><li>Cerebrospinal fluid neurotransmitter metabolites.</li><li>DDC sequencing; video of the episodes.</li></ul>
` },

{ id: "staging", title: "AADC deficiency tool", html: `
<p>Enter age and motor level: the tool guides testing and treatment options.</p>
<div class="calc" data-calc="aadccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop ineffective antiseizure medicines once the diagnosis is clear.${r(1,2)}</li><li>Dopamine agonists, monoamine oxidase inhibitors, ${dr("pyridoxine")} or pyridoxal phosphate.</li><li>Anticholinergics for crises; feeding, sleep and autonomic support.</li><li>Refer for eladocagene exuparvovec if aged 18 months or more and unable to sit.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Symptomatic drugs often disappoint; gene therapy has produced durable motor gains.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Milder phenotypes: may walk and respond better to drugs.</li><li>Newborn screening using 3-O-methyldopa exists in some programmes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Prolonged distressing crisis", "Anticholinergic or benzodiazepine; quiet environment; sleep helps"],["Repeated normal EEGs", "Reconsider the diagnosis — these are not seizures"],["Temperature instability or hypoglycaemia", "Autonomic care; check glucose during episodes"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe motor disability, feeding difficulty, aspiration, autonomic crises.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly neurology, feeding and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Floppy infant with episodes of upward eye deviation", [F.s("Video the events; dried blood spot 3-O-methyldopa; CSF metabolites"), F.a, F.d("3-O-methyldopa raised or DDC variants found?"), F.b([["Yes", F.e("AADC deficiency: stop antiseizure drugs, treat symptoms, consider gene therapy")], ["No", F.e("Epilepsy and other movement disorder causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Treating crises as epilepsy", "Years of useless drugs", "Recognise oculogyric crises"],["Skipping the blood spot test", "Treatable disease missed", "3-O-methyldopa is simple and postable"],["Not referring for gene therapy", "Lost motor potential", "Refer from 18 months if unable to sit"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme?", "Aromatic L-amino acid decarboxylase.")}
${qa("Intern/MO", "Cardinal episode?", "Oculogyric crisis.")}
${qa("Specialist", "Which blood spot marker?", "3-O-methyldopa.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Consensus guideline for the diagnosis and treatment of AADC deficiency (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/28100251/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">GeneReviews. Aromatic L-amino acid decarboxylase deficiency (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK595821/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria, biomarkers, gene therapy approval and follow-up data", "<span class='warn'>Search summary</span>", "Consensus/GeneReviews/EMA"],["Oculogyric crisis description and misdiagnosis, autonomic features, symptomatic drugs", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "aadccalc"]], "qc")}
` }
]
});
