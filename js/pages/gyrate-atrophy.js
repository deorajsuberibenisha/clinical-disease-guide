/* Gyrate atrophy of the choroid and retina — NEW (batch N-435, 22 Dec 2026). Related: retinitis-pigmentosa, cataract, inborn-errors-metabolism, retinal-detachment, hereditary-ataxias, corneal-transplant-care, muscle-weakness-approach, lysosomal-storage-disorders, devdelay-child, genetic-counselling. Sources (search summaries): A review of treatment modalities in gyrate atrophy of the choroid and retina, Mol Genet Metab 2021 (Leiden repository — protein-restricted diets lowering ornithine by 16.0–91.2%, pyridoxine responsiveness in 30% of mutations, lysine supplementation lowering ornithine by 21–34%, evidence primarily case reports); Int J Inherit Metab Dis 2004 26-year follow-up (PubMed 15159649 — semisynthetic low-arginine diet most used, natural low-protein diet as alternative, slowed loss on electroretinography and visual fields); Univ of Wisconsin ophthalmology review 2022; MedLink hyperornithinaemia; PMC3063262; Eur J Ophthalmol narrative review. Enzyme deficiency and retinal toxicity of ornithine, the childhood course with night blindness, myopia and cataract, the scalloped fundus appearance and timing of central vision loss, the value of a simple plasma amino acid test, myopathy with tubular aggregates, neonatal hyperammonaemia in offspring, and the practical management list recalled, marked. Calculator: gacalc. */
registerPage({
id: "gyrate-atrophy",
title: "Gyrate atrophy of the choroid and retina",
subtitle: "Reviews (via search summary): treatment currently depends on lifelong dietary modification including restriction of the amino acid arginine, and except for a few cases that respond to vitamin B6 the treatment is strict protein restriction with supplementation of an arginine-free amino acid mixture; a 2021 review of treatment modalities reported that protein-restricted diets lowered ornithine levels by 16.0–91.2%, that pyridoxine responsiveness was reported in 30% of included mutations, and that lysine supplementation decreased ornithine levels by 21–34%, concluding that the evidence is based primarily on case reports; response to vitamin B6 is genotype-dependent, patients responsive to vitamin B6 supplementation have a good prognosis though they may have minor ocular symptoms, and one case report recommends that high-dose vitamin B6 treatment should be tried in all cases; a 2004 report found that a low-protein and especially an arginine-restricted diet slows loss of function as measured by electroretinography and visual field change, and a 26-year follow-up judged the semisynthetic low-arginine diet the regimen most commonly used, suggesting a completely natural low-protein diet as an alternative for patients who refuse it. Recalled: an autosomal recessive deficiency of ornithine aminotransferase (OAT), so ornithine accumulates in plasma, urine and aqueous humour to ten or more times normal and is toxic to the retinal pigment epithelium; onset is in childhood with night blindness and progressive loss of peripheral vision, with myopia, often high, and posterior subcapsular cataract appearing in the teens; the fundus is distinctive — sharply demarcated, scalloped circular patches of chorioretinal atrophy in the mid-periphery that enlarge and coalesce over years, leaving a scalloped edge that spreads towards the macula, with central vision typically lost between the fourth and sixth decades; the disease is commonest in Finland; the diagnosis is made by measuring plasma ornithine, which is a simple, cheap amino acid test — so any child with unexplained night blindness and a scalloped fundus should have plasma amino acids sent rather than being labelled with retinitis pigmentosa; some patients have mild proximal myopathy with tubular aggregates on biopsy, and neonates of affected mothers can present with hyperammonaemia; management — an arginine-restricted diet with an arginine-free amino acid mixture aiming to lower plasma ornithine, a trial of high-dose pyridoxine in every case since a third of genotypes respond and the outlook for responders is good, creatine supplementation for the myopathy, lysine supplementation as an adjunct, and ophthalmic care including cataract surgery, refraction and low-vision support; diet adherence is difficult and the evidence rests on case series, but slowing the disease is the only option available.",
age: "Children and adults", specs: ["eye","medicine","paeds"],
keywords: ["gyrate atrophy","ornithine aminotransferase deficiency","high plasma ornithine","scalloped chorioretinal atrophy","night blindness child with myopia","arginine restricted diet","pyridoxine responsive retinal disease","oat gene"],
related: ["retinitis-pigmentosa","cataract","inborn-errors-metabolism","retinal-detachment","hereditary-ataxias","corneal-transplant-care","muscle-weakness-approach","lysosomal-storage-disorders","devdelay-child","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with night blindness, high myopia and sharply scalloped circular patches of chorioretinal atrophy in the mid-periphery should have plasma amino acids sent before being labelled with retinitis pigmentosa: a plasma ornithine ten or more times normal makes the diagnosis of gyrate atrophy, an arginine-restricted diet slows the loss of visual field, and a trial of high-dose pyridoxine is worthwhile in every case because about a third of genotypes respond and responders do well.${r(1,2)}</p>
<div class="glance">
<div><h4>Child</h4><p>Night blind.</p></div>
<div><h4>Eyes</h4><p>Myopia, cataract.</p></div>
<div><h4>Fundus</h4><p>Scalloped patches.</p></div>
<div><h4>Blood</h4><p>Ornithine high.</p></div>
<div><h4>Diet</h4><p>Low arginine.</p></div>
<div><h4>Try</h4><p>High-dose B6.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, plasma amino acids are the one test that separates this from retinitis pigmentosa, and it matters because treatment exists. Start a trial of high-dose ${dr("pyridoxine")} while awaiting results — it is cheap and safe at monitored doses. An arginine-restricted diet needs dietetic support and is hard to sustain, so set expectations with the family ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; commonest in Finland; central vision usually lost in the fourth to sixth decade (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Ornithine aminotransferase deficiency lets ornithine accumulate to toxic levels in plasma and aqueous humour, damaging the retinal pigment epithelium and choriocapillaris.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Best diet regimen; whether to trial pyridoxine in all cases.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Night blindness and peripheral field loss from childhood.</li><li>High myopia, posterior subcapsular cataract in the teens.</li><li>Scalloped chorioretinal atrophy enlarging towards the macula; mild myopathy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Retinitis pigmentosa", "Bone spicule pigment, normal ornithine"],["Choroideremia", "X-linked, diffuse atrophy, CHM gene"],["Pathological myopia", "No scalloped atrophy, normal amino acids"],["Bietti crystalline dystrophy", "Crystals in retina and cornea"],["Ornithine transcarbamylase deficiency", "Hyperammonaemia, no retinal disease"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma amino acids (ornithine markedly raised).</li><li>OAT gene sequencing.</li><li>Fundus photography, fields, electroretinography, optical coherence tomography.</li></ul>
` },

{ id: "staging", title: "Gyrate atrophy tool", html: `
<p>Enter plasma ornithine and age: the tool guides diet, pyridoxine and eye care.</p>
<div class="calc" data-calc="gacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Arginine-restricted diet with an arginine-free amino acid mixture.${r(1,2)}</li><li>Trial of high-dose ${dr("pyridoxine")} in every patient; continue if ornithine falls.</li><li>Creatine supplementation for myopathy; lysine as an adjunct.</li><li>Refraction, cataract surgery, low-vision support and genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Pyridoxine response is genotype-dependent; responders have a notably better prognosis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: earliest treatment gives the best field preservation.</li><li>Newborns of affected mothers: watch for hyperammonaemia.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Family cannot follow the semisynthetic diet", "A natural low-protein diet is an alternative"],["Ornithine unchanged on pyridoxine", "Non-responder genotype — rely on diet"],["Rapid central vision loss", "Check for macular oedema and cataract, both treatable"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progressive field loss, blindness, cataract, myopic complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6–12-monthly ophthalmology with fields; regular plasma ornithine and dietetic review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with night blindness and scalloped retinal atrophy", [F.s("Plasma amino acids for ornithine"), F.a, F.d("Ornithine markedly raised?"), F.b([["Yes", F.e("Gyrate atrophy: arginine-restricted diet and pyridoxine trial")], ["No", F.e("Retinitis pigmentosa and other dystrophies")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling as retinitis pigmentosa", "Treatable disease missed", "Send plasma amino acids"],["Not trialling pyridoxine", "A third of genotypes respond", "Trial it in everyone"],["Abandoning diet entirely", "Faster field loss", "Offer a natural low-protein alternative"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which amino acid accumulates?", "Ornithine.")}
${qa("Intern/MO", "Which simple test makes the diagnosis?", "Plasma amino acids.")}
${qa("Specialist", "What proportion of genotypes respond to pyridoxine?", "About 30% in the reviewed reports.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">A review of treatment modalities in gyrate atrophy of the choroid and retina (via search summary). <a href="https://scholarlypublications.universiteitleiden.nl/handle/1887/3274164" target="_blank" rel="noopener">Leiden</a></li>
<li id="ref-2">Gyrate atrophy 26-year follow-up of dietary treatment (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15159649/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diet and pyridoxine data, ornithine reduction figures, evidence quality", "<span class='warn'>Search summary</span>", "Reviews"],["Enzyme defect, clinical course, fundus appearance, diagnostic test, myopathy", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gacalc"]], "qc")}
` }
]
});
