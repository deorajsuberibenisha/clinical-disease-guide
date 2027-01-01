/* Sepiapterin reductase deficiency — NEW (batch N-441, 22 Dec 2026). Related: dopa-responsive-dystonia, tyrosine-hydroxylase-deficiency, aadc-deficiency, dystonia, cerebral-palsy, devdelay-child, floppy-infant, inborn-errors-metabolism, intellectual-disability-adult, genetic-counselling. Sources (search summaries): GeneReviews Sepiapterin reductase deficiency NBK304122 (diagnosis by biallelic SPR variants or characteristic cerebrospinal fluid neurotransmitter and pterin abnormalities, limited availability of fibroblast enzyme and pterin testing, no formal diagnostic criteria, diagnostic algorithm in a 2012 review, levodopa with carbidopa as main therapy with 5-hydroxytryptophan added in some, motor benefit with more refractory cognitive features); MedlinePlus Genetics and NORD (motor and speech delay, axial hypotonia, dystonia, oculogyric crises, diurnal fluctuation and sleep benefit, benefit from added 5-hydroxytryptophan, prompt treatment reducing irreversible damage). The normal blood phenylalanine and consequent escape from newborn screening, the overlap with cerebral palsy and dopa-responsive dystonia, the reason cognitive, behavioural and sleep problems are prominent, the full cerebrospinal fluid pattern, and the combined treatment approach recalled, marked. Calculator: seprcalc. */
registerPage({
id: "sepiapterin-reductase-deficiency",
title: "Sepiapterin reductase deficiency",
subtitle: "GeneReviews and reference summaries (via search summary): diagnosis can be made either by finding biallelic pathogenic SPR variants on molecular genetic testing or by finding characteristic abnormalities in cerebrospinal fluid neurotransmitters and pterins, with confirmation described as high cerebrospinal fluid sepiapterin plus markedly reduced sepiapterin reductase activity in fibroblasts together with SPR gene analysis, although neither fibroblast enzyme activity nor fibroblast pterin testing is widely available; no formal diagnostic criteria have been published and a diagnostic algorithm appears in a 2012 review; levodopa with a peripheral decarboxylase inhibitor such as carbidopa is the main therapy, with 5-hydroxytryptophan added in some cases, levodopa mainly corrects motor problems while cognitive features are more refractory, some individuals benefit from adding 5-hydroxytryptophan, and prompt treatment matters because it may reduce or prevent irreversible neurological damage; motor and speech delay, axial hypotonia, dystonia and oculogyric crises are the most common features, with diurnal fluctuation and sleep benefit, and presentation ranges from mild to severe. Recalled: this is the pterin disorder that is most often missed, for one specific reason — blood phenylalanine is normal, so newborn screening for phenylketonuria does not detect it, unlike most other disorders of tetrahydrobiopterin metabolism, and the only route to diagnosis is to think of it and examine the cerebrospinal fluid; the clinical picture overlaps dopa-responsive dystonia and cerebral palsy, with a child who has motor delay, axial hypotonia with limb dystonia, oculogyric crises, sweating, irritability, sleep disturbance and a diurnal pattern, and who is very often labelled as having cerebral palsy for years; the distinctive point compared with the other dopa-responsive conditions is the prominence of cognitive and behavioural involvement and of sleep and mood disturbance, because serotonin as well as dopamine synthesis fails, which is why levodopa alone corrects the movement disorder but leaves the child with attention, behaviour and sleep problems that improve with 5-hydroxytryptophan; cerebrospinal fluid shows low homovanillic acid and low 5-hydroxyindoleacetic acid with raised sepiapterin and dihydrobiopterin and normal neopterin; treatment is levodopa with carbidopa introduced at low dose and titrated slowly, plus 5-hydroxytryptophan, sometimes with tetrahydrobiopterin and a monoamine oxidase inhibitor, and the earlier it begins the better the long-term outcome.",
age: "Infants, children and adults", specs: ["neuro","paeds"],
keywords: ["sepiapterin reductase deficiency","spr gene","tetrahydrobiopterin disorder with normal phenylalanine","oculogyric crises with dystonia","missed by newborn screening","csf sepiapterin","levodopa with 5-hydroxytryptophan","diurnal dystonia child"],
related: ["dopa-responsive-dystonia","tyrosine-hydroxylase-deficiency","aadc-deficiency","dystonia","cerebral-palsy","devdelay-child","floppy-infant","inborn-errors-metabolism","intellectual-disability-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with motor delay, floppy trunk and dystonic limbs, oculogyric crises and symptoms that ease after sleep, who passed newborn screening because blood phenylalanine is normal, may have sepiapterin reductase deficiency; cerebrospinal fluid shows low homovanillic acid and low 5-hydroxyindoleacetic acid with raised sepiapterin, and because serotonin fails as well as dopamine, levodopa fixes the movements while 5-hydroxytryptophan is needed for behaviour, sleep and attention.${r(1,2)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Misses it.</p></div>
<div><h4>Child</h4><p>Floppy, dystonic.</p></div>
<div><h4>Eyes</h4><p>Oculogyric crises.</p></div>
<div><h4>Sleep</h4><p>Helps.</p></div>
<div><h4>CSF</h4><p>Both low.</p></div>
<div><h4>Give</h4><p>Levodopa plus 5-HTP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, remember that a normal newborn screen and a normal blood phenylalanine do not exclude this condition — it is the pterin disorder that screening misses. In a child labelled with cerebral palsy who has oculogyric crises or clear diurnal variation, a levodopa trial is worthwhile even when cerebrospinal fluid testing is not available, and behaviour and sleep problems may need 5-hydroxytryptophan through a specialist ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Very rare autosomal recessive disorder of tetrahydrobiopterin synthesis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Sepiapterin reductase loss reduces tetrahydrobiopterin in brain only, so both tyrosine and tryptophan hydroxylases fail while liver phenylalanine metabolism stays normal.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>No formal diagnostic criteria exist.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Motor and speech delay, axial hypotonia with limb dystonia.</li><li>Oculogyric crises; diurnal fluctuation with benefit after sleep.</li><li>Cognitive, behavioural, mood and sleep disturbance from serotonin deficiency.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Dopa-responsive dystonia (GCH1)", "Normal serotonin metabolites; responds to levodopa alone"],["Tyrosine hydroxylase deficiency", "Normal 5-hydroxyindoleacetic acid"],["AADC deficiency", "Raised 3-O-methyldopa; low plasma enzyme activity"],["Cerebral palsy", "Static, no diurnal variation"],["Other BH4 disorders", "Raised blood phenylalanine, detected on screening"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cerebrospinal fluid neurotransmitter metabolites and pterins (raised sepiapterin, normal neopterin).</li><li>SPR sequencing.</li><li>Fibroblast enzyme activity where available.</li></ul>
` },

{ id: "staging", title: "Sepiapterin reductase tool", html: `
<p>Enter weight and age: the tool sets starting doses and explains what each drug treats.</p>
<div class="calc" data-calc="seprcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Levodopa with a peripheral decarboxylase inhibitor, introduced at low dose and titrated slowly.${r(1,2)}</li><li>Add 5-hydroxytryptophan for behaviour, sleep, mood and attention.</li><li>Consider tetrahydrobiopterin and a monoamine oxidase inhibitor under specialist care.</li><li>Treat promptly — early treatment may prevent irreversible damage.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Levodopa corrects motor features; cognitive problems are more refractory and need serotonin replacement.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: extreme sensitivity to levodopa — start very low.</li><li>Older children diagnosed late: motor gains are still worthwhile.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Movements improve but behaviour does not", "Add 5-hydroxytryptophan — serotonin deficiency persists"],["Normal newborn screen quoted", "Blood phenylalanine is normal in this disorder"],["Cerebrospinal fluid testing unavailable", "A careful levodopa trial is still reasonable"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fixed motor disability, intellectual and behavioural difficulty, sleep disorder.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-monthly during titration, then 6-monthly with motor, behavioural and sleep review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with dystonia, oculogyric crises and diurnal variation", [F.s("Cerebrospinal fluid neurotransmitters and pterins"), F.a, F.d("Low HVA and 5-HIAA with raised sepiapterin?"), F.b([["Yes", F.e("Sepiapterin reductase deficiency: levodopa plus 5-hydroxytryptophan; SPR testing")], ["No", F.e("Other monoamine and pterin disorders")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on newborn screening", "Diagnosis missed", "Blood phenylalanine is normal here"],["Giving levodopa alone", "Behaviour and sleep remain poor", "Add 5-hydroxytryptophan"],["Starting at usual doses", "Dyskinesia and abandoned treatment", "Start low and titrate slowly"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "SPR.")}
${qa("Intern/MO", "Why does newborn screening miss it?", "Blood phenylalanine is normal.")}
${qa("Specialist", "Which two metabolites are low in cerebrospinal fluid?", "Homovanillic acid and 5-hydroxyindoleacetic acid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Sepiapterin reductase deficiency (via search summary). <a href="https://https.ncbi.nlm.nih.gov/books/NBK304122" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">NORD. Sepiapterin reductase deficiency (via search summary). <a href="https://rarediseases.org/rare-diseases/sepiapterin-reductase-deficiency/" target="_blank" rel="noopener">NORD</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic routes and their availability, treatment with levodopa and 5-hydroxytryptophan, features", "<span class='warn'>Search summary</span>", "GeneReviews/NORD"],["Escape from newborn screening, reason for serotonin-related features, full CSF pattern", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "seprcalc"]], "qc")}
` }
]
});
