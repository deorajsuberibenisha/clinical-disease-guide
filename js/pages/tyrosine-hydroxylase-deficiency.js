/* Tyrosine hydroxylase deficiency — NEW (batch N-441, 22 Dec 2026). Related: dopa-responsive-dystonia, sepiapterin-reductase-deficiency, aadc-deficiency, dystonia, cerebral-palsy, devdelay-child, floppy-infant, ptosis, inborn-errors-metabolism, genetic-counselling. Sources (search summaries): GeneReviews Tyrosine hydroxylase deficiency NBK1437 (three phenotypes by severity and levodopa responsiveness, onset of the severe form between 3 and 12 months with motor delay, truncal hypotonia and parkinsonism, cerebrospinal fluid pattern of low homovanillic acid and 3-methoxy-4-hydroxyphenylethylene glycol with normal 5-hydroxyindoleacetic acid and normal neopterin, inaccuracy of urinary measurement, almost exclusively missense TH variants, normal MRI in most, very low initial levodopa doses in severe disease); PMC8093927 2021 review (median diagnostic delay of 4 years; cerebrospinal fluid homovanillic acid rising on treatment even without clinical response; monoamine analysis as a solid diagnostic tool); 2010 Brain paper on progressive encephalopathy and dopa-nonresponsive dystonia; PubMed 11134401. The bedside picture including diurnal variation and sleep benefit, the frequent misdiagnosis as cerebral palsy, and the practical rules for a low, slow levodopa trial judged over at least three months recalled, marked. Calculator: thdcalc. */
registerPage({
id: "tyrosine-hydroxylase-deficiency",
title: "Tyrosine hydroxylase deficiency",
subtitle: "GeneReviews and reviews (via search summary): based on severity of symptoms and signs as well as responsiveness to levodopa therapy, clinical phenotypes caused by pathogenic TH variants are divided into three groups — a mild dopa-responsive dystonia form, a severe infantile parkinsonism form with motor delay, and a very severe progressive infantile encephalopathy form; dopa-responsive dystonia responds dramatically, responsiveness in the infantile parkinsonism form is generally not complete, and in the encephalopathy form levodopa therapy is often limited by intolerable dyskinesias; onset for the severe form is typically between 3 and 12 months, with visibly delayed motor development, truncal hypotonia and parkinsonism; the biochemical hallmark is decreased cerebrospinal fluid homovanillic acid and 3-methoxy-4-hydroxyphenylethylene glycol with normal 5-hydroxyindoleacetic acid, and normal total neopterin helps distinguish it from GTP cyclohydrolase 1 deficiency, while urinary measurement of these metabolites is not accurate; the condition is almost exclusively caused by missense mutations in TH and its promoter, brain MRI is normal in most individuals with the dopa-responsive and severe infantile parkinsonism forms, a 2021 review reported a median diagnostic delay of 4 years and found that cerebrospinal fluid homovanillic acid rose with levodopa treatment even without a clear clinical response, concluding that cerebrospinal fluid monoamine analysis is a solid diagnostic tool needing no confirmation; infants with the severe form may be very sensitive to levodopa and require very low initial doses. Recalled: the pattern to recognise is a baby of a few months who stops moving — reduced spontaneous movement, a poverty of facial expression, truncal hypotonia with limb rigidity, ptosis, excessive sweating and drooling, and symptoms that are worse in the evening and better after sleep, a diurnal pattern that is the strongest clue and is easily elicited by asking the parents; the condition is repeatedly diagnosed as cerebral palsy, and since a levodopa trial costs little and can transform the child this is one of the diagnoses that should be considered in every child labelled with dystonic or hypotonic cerebral palsy of unknown cause; the practical rule is to start levodopa at a very low dose, around 0.5–1 mg/kg/day divided, and increase over weeks, because starting at usual doses produces dyskinesias, irritability and vomiting that cause the trial to be abandoned and the diagnosis to be rejected wrongly; improvement may take weeks to months and should be judged over at least three months before calling the trial negative.",
age: "Infants and children", specs: ["neuro","paeds"],
keywords: ["tyrosine hydroxylase deficiency","th gene","infantile parkinsonism","dopa-responsive dystonia","baby who stops moving","ptosis and hypotonia with rigidity","low csf homovanillic acid","levodopa trial cerebral palsy"],
related: ["dopa-responsive-dystonia","sepiapterin-reductase-deficiency","aadc-deficiency","dystonia","cerebral-palsy","devdelay-child","floppy-infant","ptosis","inborn-errors-metabolism","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby of a few months who has stopped moving — little spontaneous movement, an expressionless face, floppy trunk with stiff limbs, ptosis and drooling, worse in the evening and better after sleep — may have tyrosine hydroxylase deficiency rather than cerebral palsy; cerebrospinal fluid shows low homovanillic acid with normal 5-hydroxyindoleacetic acid and normal neopterin, and a levodopa trial must start at a very low dose and run for at least three months before being called negative.${r(1,2)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Stops moving.</p></div>
<div><h4>Face</h4><p>Expressionless.</p></div>
<div><h4>Clue</h4><p>Better after sleep.</p></div>
<div><h4>CSF</h4><p>HVA low only.</p></div>
<div><h4>Start</h4><p>Very low dose.</p></div>
<div><h4>Judge</h4><p>Over months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any child labelled with dystonic or hypotonic cerebral palsy of unknown cause deserves consideration of a levodopa trial — it is cheap and can transform a child. Start very low, increase slowly over weeks, and warn the family that benefit may take months. Ask specifically whether the child is better in the morning after sleep ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive monoamine neurotransmitter disorder; three phenotypes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Tyrosine hydroxylase converts tyrosine to levodopa, the rate-limiting step of dopamine synthesis, so dopamine and noradrenaline fall while serotonin is preserved.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How to treat the encephalopathic form, which tolerates levodopa poorly.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Reduced spontaneous movement, hypomimia, truncal hypotonia with limb rigidity.</li><li>Ptosis, sweating, drooling; diurnal variation with benefit after sleep.</li><li>Severe forms: onset 3–12 months with oculogyric crises and encephalopathy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cerebral palsy", "Static, with a perinatal cause; no diurnal variation"],["AADC deficiency", "Low homovanillic acid AND 5-hydroxyindoleacetic acid; raised 3-O-methyldopa"],["Sepiapterin reductase deficiency", "Abnormal pterins; responds to levodopa with 5-hydroxytryptophan"],["GTP cyclohydrolase 1 deficiency", "Low neopterin and biopterin"],["Spinal muscular atrophy", "Weakness without rigidity; SMN1 testing"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cerebrospinal fluid monoamine metabolites and pterins.</li><li>TH sequencing, including the promoter.</li><li>MRI, usually normal in the milder forms.</li></ul>
` },

{ id: "staging", title: "Tyrosine hydroxylase tool", html: `
<p>Enter weight and age: the tool calculates a safe starting levodopa dose and frames the trial.</p>
<div class="calc" data-calc="thdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Levodopa with a decarboxylase inhibitor, starting very low and increasing over weeks.${r(1,2)}</li><li>Judge the trial over at least three months before calling it negative.</li><li>Anticholinergics and supportive care where levodopa is poorly tolerated.</li><li>Physiotherapy, feeding support and developmental input.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Starting at usual doses causes dyskinesias and vomiting and leads to the trial being abandoned wrongly.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants with the encephalopathic form: extreme levodopa sensitivity.</li><li>Children with the mild form: response can be dramatic and sustained.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Dyskinesia on starting treatment", "Reduce the dose and increase more slowly; do not stop the trial"],["No response after 6 weeks", "Continue to three months before concluding"],["Cerebrospinal fluid testing unavailable", "A carefully conducted levodopa trial is still worthwhile"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fixed motor disability, feeding difficulty, oculogyric crises, drug-induced dyskinesia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly during titration, then 3–6-monthly with motor and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with hypotonia, rigidity and reduced movement", [F.s("Ask about diurnal variation; cerebrospinal fluid monoamines and pterins"), F.a, F.d("Low homovanillic acid with normal 5-HIAA and neopterin?"), F.b([["Yes", F.e("Tyrosine hydroxylase deficiency: very low-dose levodopa, slow increase, TH testing")], ["No", F.e("AADC deficiency, pterin defects or other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Accepting a cerebral palsy label", "Treatable disease missed", "Ask about diurnal variation; consider a levodopa trial"],["Starting levodopa at usual doses", "Dyskinesias abort the trial", "Start at about 0.5–1 mg/kg/day"],["Stopping at six weeks", "False negative", "Judge over three months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme?", "Tyrosine hydroxylase.")}
${qa("Intern/MO", "Which cerebrospinal fluid metabolite is low?", "Homovanillic acid, with normal 5-hydroxyindoleacetic acid.")}
${qa("Specialist", "How does neopterin help?", "It is normal here, unlike in GTP cyclohydrolase 1 deficiency.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Tyrosine hydroxylase deficiency (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK1437/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Cerebrospinal fluid monoamine analysis in tyrosine hydroxylase deficiency, 2021 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8093927" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Three phenotypes and levodopa responsiveness, cerebrospinal fluid pattern, diagnostic delay", "<span class='warn'>Search summary</span>", "GeneReviews/review"],["Bedside picture with diurnal variation, cerebral palsy misdiagnosis, low slow titration rule", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "thdcalc"]], "qc")}
` }
]
});
