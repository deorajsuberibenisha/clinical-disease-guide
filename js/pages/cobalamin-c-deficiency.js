/* Cobalamin C deficiency — NEW (batch N-441, 22 Dec 2026). Related: organic-acidaemias, inborn-errors-metabolism, vitamin-b12-deficiency, pulmonary-hypertension, retinitis-pigmentosa, cortical-blindness, devdelay-child, nystagmus-approach, intellectual-disability-adult, genetic-counselling. Sources (search summaries): GeneReviews Disorders of intracellular cobalamin metabolism NBK1328 (PubMed 20301503 — intramuscular hydroxocobalamin as main treatment without formal dosing guidelines, betaine, folic acid and carnitine added, thromboembolic complications including haemolytic uraemic syndrome and thrombotic microangiopathy treated by starting or increasing hydroxocobalamin and betaine, stabilisation of critically ill patients with parenteral hydroxocobalamin, early injectable treatment improving survival, long-term targets of lowering total homocysteine and methylmalonic acid with normal methionine, review twice a year in children and yearly in adults, ophthalmological, neurological and cardiac evaluation); Huemer et al. E-HOD guideline (10.1007/s10545-010-9161-z and related); PMC4789385, PMC4533284, PMC3479241, PMC5203859. The combined biochemical signature and its contrast with isolated disorders, the early- and late-onset phenotypes including maculopathy, thrombotic microangiopathy and pulmonary hypertension, the normal serum B12 trap, and the rationale for intramuscular rather than oral treatment recalled, marked. Calculator: cblccalc. */
registerPage({
id: "cobalamin-c-deficiency",
title: "Cobalamin C deficiency",
subtitle: "GeneReviews and consensus documents (via search summary): intramuscular hydroxocobalamin is the main treatment but formal dosing guidelines do not exist, and betaine, folic acid and carnitine are often added, with the European E-HOD guideline the most formal consensus document; thromboembolic complications, including haemolytic uraemic syndrome and thrombotic microangiopathy, are treated by starting hydroxocobalamin and betaine or increasing their doses, and critically ill patients should be stabilised with metabolic specialist input, correcting acidosis and starting parenteral hydroxocobalamin; early injectable hydroxocobalamin improves survival and may reduce but not completely prevent primary manifestations; long-term care focuses on lowering total homocysteine and methylmalonic acid while keeping methionine normal, with review at least twice a year in toddlers and school-age children to adjust dosing and yearly in teenagers and adults, and routine ophthalmological, neurological and cardiac evaluations may be appropriate; hydroxocobalamin-related movement disorders have been reported in one infant case. Recalled: this is the commonest inborn error of intracellular cobalamin metabolism, and the crucial feature is that it is the one combined disorder — methylmalonic acid AND homocysteine both rise, while methionine falls, which distinguishes it from isolated methylmalonic acidaemia and from classical homocystinuria where methionine is high; the early-onset form presents in the first year with feeding difficulty, failure to thrive, hypotonia, seizures, microcephaly and developmental delay, with a progressive pigmentary maculopathy that causes the striking bull's-eye or \"salt and pepper\" macular change and nystagmus, and in some a thrombotic microangiopathy producing haemolytic uraemic syndrome or pulmonary hypertension — an important and treatable cause of both in infancy; the late-onset form appears in childhood, adolescence or adult life as subacute combined degeneration, psychosis, cognitive decline, thromboembolism or glomerulopathy, and is very often missed for years because clinicians stop at a normal serum vitamin B12; the practical point is that serum B12 is normal in this disease, so plasma total homocysteine is the test that finds it, and it should be sent in any young person with unexplained thrombosis, retinal degeneration, psychosis with neurological signs, or haemolytic uraemic syndrome; treatment is parenteral hydroxocobalamin, which must be intramuscular rather than oral because absorption and uptake are inadequate, with betaine to remethylate homocysteine, folic acid and carnitine, and a protein-restricted diet is generally not used since methionine is already low.",
age: "Newborns, children and adults", specs: ["paeds","neph","medicine"],
keywords: ["cobalamin c deficiency","mmachc","combined methylmalonic acidaemia and homocystinuria","normal b12 with high homocysteine","maculopathy with nystagmus infant","haemolytic uraemic syndrome metabolic","pulmonary hypertension infant metabolic","hydroxocobalamin betaine"],
related: ["organic-acidaemias","inborn-errors-metabolism","vitamin-b12-deficiency","pulmonary-hypertension","retinitis-pigmentosa","cortical-blindness","devdelay-child","nystagmus-approach","intellectual-disability-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant failing to thrive with hypotonia, nystagmus and a bull's-eye maculopathy, or a young person with unexplained thrombosis, psychosis with neurological signs or haemolytic uraemic syndrome, may have cobalamin C deficiency — serum vitamin B12 is normal, so plasma total homocysteine is the test that finds it; both methylmalonic acid and homocysteine rise while methionine falls, and treatment is intramuscular hydroxocobalamin with betaine, not oral B12.${r(1,2)}</p>
<div class="glance">
<div><h4>Both</h4><p>MMA and homocysteine.</p></div>
<div><h4>B12</h4><p>Normal — a trap.</p></div>
<div><h4>Eyes</h4><p>Bull's-eye macula.</p></div>
<div><h4>Blood</h4><p>Microangiopathy.</p></div>
<div><h4>Give</h4><p>Intramuscular.</p></div>
<div><h4>Add</h4><p>Betaine.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, a normal serum ${dr("vitamin_b12")} does not exclude this disease — plasma total homocysteine is the test, and it should be sent in any young person with unexplained thrombosis, retinal degeneration or haemolytic uraemic syndrome. Treatment must be intramuscular hydroxocobalamin; oral B12 will not work, which is a common and costly misunderstanding ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Commonest disorder of intracellular cobalamin metabolism ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>MMACHC failure blocks processing of cobalamin into both adenosylcobalamin and methylcobalamin, so methylmalonyl-CoA mutase and methionine synthase both fail.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Hydroxocobalamin dosing; no formal guideline exists.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Early onset: feeding difficulty, failure to thrive, hypotonia, seizures, microcephaly, developmental delay.</li><li>Pigmentary maculopathy with nystagmus; thrombotic microangiopathy, haemolytic uraemic syndrome, pulmonary hypertension.</li><li>Late onset: subacute combined degeneration, psychosis, cognitive decline, thrombosis, glomerulopathy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Isolated methylmalonic acidaemia", "Normal homocysteine"],["Classical homocystinuria", "High methionine; lens dislocation"],["Dietary vitamin B12 deficiency", "Low serum B12; dietary history"],["Atypical haemolytic uraemic syndrome", "Complement abnormality; normal homocysteine"],["MTHFR deficiency", "High homocysteine, normal methylmalonic acid"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma total homocysteine, methylmalonic acid, methionine; serum B12 (normal).</li><li>MMACHC sequencing; urine organic acids and acylcarnitines.</li><li>Ophthalmology, echocardiography, renal function and blood film.</li></ul>
` },

{ id: "staging", title: "Cobalamin C tool", html: `
<p>Enter homocysteine, methylmalonic acid and methionine: the tool guides treatment and monitoring.</p>
<div class="calc" data-calc="cblccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Intramuscular hydroxocobalamin, started early and given parenterally in illness.${r(1,2)}</li><li>Betaine to remethylate homocysteine; ${dr("folic_acid")} and carnitine.</li><li>In thrombotic microangiopathy or haemolytic uraemic syndrome, start or increase hydroxocobalamin and betaine.</li><li>Monitor homocysteine and methylmalonic acid while keeping methionine normal; twice-yearly review in children, yearly in adults.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Oral cobalamin is inadequate; a movement disorder after hydroxocobalamin has been reported in one infant.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns: early treatment improves survival but does not prevent everything.</li><li>Adults with late-onset disease: often diagnosed after years of psychiatric or neurological labels.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Haemolytic uraemic syndrome in an infant", "Send homocysteine; this is a treatable metabolic cause"],["Pulmonary hypertension without a cardiac cause", "Consider this diagnosis and treat metabolically"],["Normal serum B12 quoted as reassurance", "It is normal in this disease — measure homocysteine"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Visual loss, renal failure, thromboembolism, pulmonary hypertension, intellectual disability.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Twice yearly in childhood, yearly in adults, with eye, neurological and cardiac review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Unexplained thrombosis, maculopathy or failure to thrive", [F.s("Plasma total homocysteine, methylmalonic acid, methionine"), F.a, F.d("Homocysteine AND methylmalonic acid both raised with low methionine?"), F.b([["Yes", F.e("Cobalamin C deficiency: intramuscular hydroxocobalamin, betaine, folate, carnitine")], ["No", F.e("Isolated methylmalonic acidaemia, homocystinuria or other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on serum B12", "Diagnosis missed", "Measure total homocysteine"],["Prescribing oral B12", "Ineffective", "Use intramuscular hydroxocobalamin"],["Restricting protein", "Methionine is already low", "Do not protein-restrict routinely"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which two metabolites rise?", "Methylmalonic acid and homocysteine.")}
${qa("Intern/MO", "What happens to methionine?", "It falls.")}
${qa("Specialist", "Why intramuscular rather than oral hydroxocobalamin?", "Oral absorption and cellular uptake are inadequate.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Disorders of intracellular cobalamin metabolism (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/20301503" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">E-HOD guideline on remethylation disorders (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s10545-010-9161-z.pdf" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Treatment backbone, management of thrombotic complications, monitoring schedule", "<span class='warn'>Search summary</span>", "GeneReviews/E-HOD"],["Combined biochemical signature, phenotypes including maculopathy and microangiopathy, the normal B12 trap", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "cblccalc"]], "qc")}
` }
]
});
