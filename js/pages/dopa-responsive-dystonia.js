/* Dopa-responsive dystonia — NEW (batch N-441, 22 Dec 2026). Related: dystonia, tyrosine-hydroxylase-deficiency, sepiapterin-reductase-deficiency, cerebral-palsy, aadc-deficiency, devdelay-child, inborn-errors-metabolism, intellectual-disability-adult, genetic-counselling, epilepsy-child. Sources (search summaries): GeneReviews GTP cyclohydrolase 1-deficient dopa-responsive dystonia NBK1508 (diagnosis by heterozygous pathogenic GCH1 variant; biochemical testing where none found); Lee and Jeon review (PMC4061475 — childhood or adolescent onset dystonia with mild parkinsonism, diurnal fluctuation and strong low-dose levodopa response, dopa-responsive dystonia-plus spectrum); Chenbhanich et al. (PMC5435837 — diurnal fluctuation in about 50%; a GCH1 variant alone does not confirm the diagnosis); Wijemanne and Jankovic, Nat Rev Neurol 2015 (levodopa trial, genetic testing, cerebrospinal fluid neurotransmitters and phenylalanine loading test); MDSGene systematic review (dystonia, levodopa responsiveness, early onset and diurnal fluctuation as suggestive features). The classic childhood story and its misdiagnosis as spastic diplegia, the sustained low-dose response without wearing-off, reduced penetrance especially in males with mild manifestations in female relatives, and the rule to trial levodopa in any unexplained childhood dystonia recalled, marked. Calculator: drdcalc. */
registerPage({
id: "dopa-responsive-dystonia",
title: "Dopa-responsive dystonia",
subtitle: "Reviews and GeneReviews (via search summary): reviews describe childhood- or adolescent-onset dystonia, often with mild parkinsonism, diurnal fluctuation and a strong response to low-dose levodopa, with Segawa's first description in 1972 and a wider spectrum including dopa-responsive dystonia-plus; diurnal fluctuation is not universal, appearing in about 50% of patients in one series, some patients lack it, and tyrosine hydroxylase-deficient cases often show parkinsonism without it; GCH1-deficient disease is diagnosed by finding a heterozygous pathogenic GCH1 variant, biochemical testing may be needed when no GCH1 variant is found, and a GCH1 variant alone does not confirm the diagnosis because the syndrome is genetically heterogeneous; a review lists the levodopa trial, genetic testing including whole-exome sequencing, cerebrospinal fluid neurotransmitter analysis and the phenylalanine loading test as tools for early diagnosis; a systematic review identified dystonia, levodopa responsiveness, early age at onset and diurnal fluctuation as features suggesting the diagnosis. Recalled: the classic story is a child of five to ten years who develops a turning-in of one foot and walks on the toes, worse as the day goes on and better in the morning, which progresses over years to involve the other leg and then the arms, with brisk reflexes and sometimes extensor plantars that lead to a confident diagnosis of spastic diplegic cerebral palsy — and the tragedy is that these children are often braced, injected with botulinum toxin and operated on for years before anybody tries levodopa; the response to levodopa is complete and sustained at low doses, without the wearing-off and dyskinesia seen in Parkinson disease, and it is lifelong, so the diagnosis changes a life; inheritance for GCH1 is autosomal dominant with markedly reduced penetrance, much lower in males, so a family history is often absent, and female relatives may have only mild writer's cramp or restless legs; the essential clinical rule is that any child or young adult with unexplained dystonia, unexplained toe-walking or gait disorder, or a diagnosis of cerebral palsy that does not fit, should have a trial of levodopa, started low and continued for at least one to three months at an adequate dose before it is judged; other causes of the same syndrome include tyrosine hydroxylase deficiency, sepiapterin reductase deficiency and recessive GTP cyclohydrolase deficiency, each with a distinct cerebrospinal fluid pattern.",
age: "Children, adolescents and adults", specs: ["neuro"],
keywords: ["dopa-responsive dystonia","segawa disease","gch1","diurnal variation dystonia","toe walking worse in evening","levodopa trial dystonia","cerebral palsy that does not fit","gtp cyclohydrolase deficiency"],
related: ["dystonia","tyrosine-hydroxylase-deficiency","sepiapterin-reductase-deficiency","cerebral-palsy","aadc-deficiency","devdelay-child","inborn-errors-metabolism","intellectual-disability-adult","genetic-counselling","epilepsy-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child whose foot turns in and who walks on the toes, worse by evening and better in the morning, and who has been called spastic diplegic cerebral palsy, should be given a trial of levodopa before any more bracing, botulinum toxin or surgery; in dopa-responsive dystonia the response is complete, sustained and lifelong at low doses, diurnal variation is present in only about half, and a negative GCH1 test does not exclude the diagnosis.${r(1,2)}</p>
<div class="glance">
<div><h4>Child</h4><p>Toe-walking.</p></div>
<div><h4>Evening</h4><p>Worse.</p></div>
<div><h4>Label</h4><p>Often cerebral palsy.</p></div>
<div><h4>Trial</h4><p>Levodopa.</p></div>
<div><h4>Response</h4><p>Complete, lasting.</p></div>
<div><h4>Gene</h4><p>Often negative.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, this is the single most rewarding diagnosis in paediatric neurology because the treatment is cheap, available and transformative. Before a child with dystonia or unexplained toe-walking is braced or referred for surgery, give a levodopa trial at a low dose for at least one to three months. Ask whether symptoms ease after sleep ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Uncommon; GCH1 autosomal dominant with reduced penetrance, lower in males (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced tetrahydrobiopterin, the cofactor for tyrosine hydroxylase, lowers dopamine synthesis without destroying dopaminergic neurons, which is why replacement works indefinitely.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How often diurnal variation is truly present.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Childhood-onset lower limb dystonia, often starting as foot inversion and toe-walking.</li><li>Worse through the day, better after sleep in about half.</li><li>Mild parkinsonism; brisk reflexes that mimic spasticity.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Spastic diplegic cerebral palsy", "Static, perinatal cause, no levodopa response"],["Tyrosine hydroxylase deficiency", "Earlier onset, often without diurnal variation"],["Sepiapterin reductase deficiency", "Abnormal pterins; needs 5-hydroxytryptophan as well"],["Juvenile parkinsonism (PARK2)", "Wearing-off and dyskinesia on levodopa"],["Hereditary spastic paraplegia", "No dystonia or levodopa response"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Trial of levodopa — the central diagnostic tool.</li><li>GCH1 sequencing and deletion analysis; broader gene panel if negative.</li><li>Cerebrospinal fluid neurotransmitters and pterins; phenylalanine loading test in selected cases.</li></ul>
` },

{ id: "staging", title: "Dopa-responsive dystonia tool", html: `
<p>Enter age at onset and weight: the tool plans the levodopa trial and its assessment.</p>
<div class="calc" data-calc="drdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Low-dose levodopa with a decarboxylase inhibitor, continued lifelong.${r(1,2)}</li><li>Trial for at least one to three months at an adequate dose before judging.</li><li>Stop unnecessary bracing, botulinum toxin and surgical plans once the response is clear.</li><li>Offer family assessment — relatives may have mild writer's cramp or restless legs.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Unlike Parkinson disease, there is no wearing-off or dose-related dyskinesia at these doses.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adult-onset cases: may present as parkinsonism and respond equally well.</li><li>Female relatives: mild manifestations are common; penetrance is low in males.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["No GCH1 variant found", "Does not exclude it — the syndrome is genetically heterogeneous"],["Partial response only", "Consider tyrosine hydroxylase or sepiapterin reductase deficiency"],["Child already had surgery", "A levodopa trial is still worthwhile"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fixed deformity and unnecessary surgery if the diagnosis is delayed.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly during titration, then annually; the response is stable for decades.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Childhood dystonia or unexplained toe-walking", [F.s("Ask about diurnal variation; trial levodopa at a low dose"), F.a, F.d("Clear sustained response over 1–3 months?"), F.b([["Yes", F.e("Dopa-responsive dystonia: continue lifelong; test GCH1 and assess family")], ["No", F.e("Reconsider cerebral palsy, other dystonias and pterin defects")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Accepting spastic diplegia", "Years of unnecessary treatment", "Trial levodopa in unexplained childhood dystonia"],["Requiring diurnal variation", "Half of patients lack it", "Trial regardless"],["Stopping the trial early", "False negative", "Continue one to three months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene is commonest?", "GCH1.")}
${qa("Intern/MO", "What confirms the diagnosis in practice?", "A sustained response to low-dose levodopa.")}
${qa("Specialist", "Why is there no wearing-off?", "Dopaminergic neurons are intact; only the cofactor is deficient.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. GTP cyclohydrolase 1-deficient dopa-responsive dystonia (via search summary). <a href="https://https.ncbi.nlm.nih.gov/books/NBK1508" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Dopa-responsive dystonia review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4061475" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Phenotype, diurnal variation frequency, GCH1 testing limits, diagnostic tools", "<span class='warn'>Search summary</span>", "GeneReviews/reviews"],["Classic story and misdiagnosis, sustained low-dose response, penetrance and family findings", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "drdcalc"]], "qc")}
` }
]
});
