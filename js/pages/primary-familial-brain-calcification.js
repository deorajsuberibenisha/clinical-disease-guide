/* Primary familial brain calcification (Fahr disease) — NEW (batch N-398, 22 Dec 2026). Related: hypoparathyroidism, parkinsons-adult, dystonia, dementia-adult, epilepsy-adult, neurocysticercosis, psychosis-adult, hereditary-ataxias, ckd-adult, vitamin-d-deficiency. Sources (search summaries): GeneReviews PFBC (NBK1421 — criteria, blood tests, AD inheritance, genes; last revised 2014); StatPearls Fahr syndrome (NBK560857 — secondary causes); Magrinelli et al., Practical Neurology (Fahr disease definition, nomenclature); PMC10474788, PMC7717628, PMC5771904, Frontiers Neurol 2023 (calcification prevalence by age, genetic testing). CT preference, distribution, clinical features detail, treatment issues and other secondary causes recalled, marked. Calculator: pfbccalc. */
registerPage({
id: "primary-familial-brain-calcification",
title: "Primary familial brain calcification (Fahr disease)",
subtitle: "GeneReviews NBK1421, StatPearls NBK560857, Practical Neurology and reviews (via search summary): diagnosis needs bilateral basal ganglia calcification on imaging, progressive neurological dysfunction and no metabolic, infectious, toxic or traumatic cause; blood work-up — calcium, phosphate, magnesium, alkaline phosphatase, calcitonin, PTH, plus metabolic/inflammatory/infectious screening; secondary causes (Fahr syndrome) — hypoparathyroidism (commonest, including after neck surgery), pseudohypoparathyroidism, chronic hypocalcaemia (vitamin D deficiency, renal failure), hypomagnesaemia, hyperphosphataemia; usually autosomal dominant (50% risk to children); genes SLC20A2 (commonest), PDGFRB, PDGFB, XPR1, MYORG (recessive); heterogeneous movement disorders, neuropsychiatric symptoms, cognitive decline; basal ganglia calcification seen in about 1% of young people and over 20% of elderly on imaging — interpret cautiously; term \"primary brain calcification\" proposed. Recalled: CT is best for calcification; also dentate nuclei, thalamus, white matter; parkinsonism, dystonia, chorea, ataxia, seizures, migraine, depression, psychosis, dementia; many carriers asymptomatic; no disease-modifying treatment — symptomatic (levodopa response often poor, antipsychotic sensitivity), treat seizures; correct hypocalcaemia in secondary forms (may stabilise); other causes — mitochondrial disease, Aicardi–Goutières, congenital infections (CMV, toxoplasma), TB, cysticercosis, radiation, methotrexate, lead/carbon monoxide.",
age: "Adults (symptoms typically 30–60 years); secondary causes at any age", specs: ["neuro","endo","psych"],
keywords: ["fahr disease","fahr syndrome","primary familial brain calcification","basal ganglia calcification","idiopathic basal ganglia calcification","brain calcification ct","slc20a2","calcified basal ganglia parkinsonism","bilateral striopallidodentate calcinosis"],
related: ["hypoparathyroidism","parkinsons-adult","dystonia","dementia-adult","epilepsy-adult","neurocysticercosis","psychosis-adult","hereditary-ataxias","ckd-adult","vitamin-d-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Symmetrical calcium deposits in both basal ganglia on CT, in someone with parkinsonism, abnormal movements, seizures, mood change, psychosis or memory decline, should first prompt a search for treatable causes — above all low calcium from hypoparathyroidism (check calcium, phosphate, magnesium, PTH, vitamin D and kidney function); when these are normal and the condition runs in the family, it is primary familial brain calcification (Fahr disease), usually dominant (SLC20A2 and others), treated symptomatically; small calcifications are common and harmless in older people.${r(1,2)}</p>
<div class="glance">
<div><h4>CT</h4><p>Basal ganglia Ca.</p></div>
<div><h4>First</h4><p>Check Ca, PTH.</p></div>
<div><h4>Commonest</h4><p>Hypoparathyroidism.</p></div>
<div><h4>Signs</h4><p>Movement, psychiatric.</p></div>
<div><h4>Genetic</h4><p>Dominant.</p></div>
<div><h4>Elderly</h4><p>Often incidental.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, basal ganglia calcification is often seen on CT done for headache or seizures; check calcium, phosphate, PTH and vitamin D (and ask about past thyroid surgery), consider neurocysticercosis and TB, and refer movement or psychiatric symptoms to the medicine/psychiatry teams at JDWNRH; genetic testing is done abroad ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>True prevalence uncertain; many gene carriers have calcification without symptoms (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Genes affecting phosphate transport (SLC20A2, XPR1), pericyte/blood–brain barrier function (PDGFB, PDGFRB) and MYORG lead to calcium-phosphate deposition around small vessels in the basal ganglia, dentate nuclei and white matter.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Nomenclature is changing (Fahr disease vs PFBC vs primary brain calcification); significance of calcification in older adults is uncertain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Movement disorders: parkinsonism, dystonia, chorea, tremor, ataxia.</li><li>Neuropsychiatric: depression, anxiety, psychosis, apathy, cognitive decline.</li><li>Seizures, headache/migraine, speech problems.</li><li>Asymptomatic in many.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Hypoparathyroidism / pseudohypoparathyroidism", "Low calcium, high phosphate, PTH low or high"],["Neurocysticercosis", "Scattered nodular calcifications"],["Congenital CMV/toxoplasma", "Periventricular calcification in children"],["Mitochondrial disease", "Lactate, multisystem features"],["Age-related calcification", "Small globus pallidus calcification, no symptoms"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Non-contrast CT (best for calcification); MRI for other changes.</li><li>Calcium, phosphate, magnesium, PTH, vitamin D, alkaline phosphatase, kidney function.</li><li>If unexplained: genetic panel (SLC20A2, PDGFRB, PDGFB, XPR1, MYORG); family history and CT of relatives if appropriate.</li></ul>
` },

{ id: "staging", title: "Brain calcification tool", html: `
<p>Enter results: the tool suggests secondary causes or primary disease.</p>
<div class="calc" data-calc="pfbccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat secondary causes: correct calcium and vitamin D (${dr("calcium_vitd")}, ${dr("calcitriol")} in hypoparathyroidism).${r(1,2)}</li><li>Symptomatic: parkinsonism (levodopa trial), dystonia, seizures (${dr("levetiracetam")}), psychiatric care (caution — antipsychotic sensitivity).</li><li>Genetic counselling for families.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid high-potency antipsychotics where possible; use low doses and monitor for extrapyramidal effects.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Post-thyroidectomy patients: check calcium if calcification found.</li><li>Children: consider congenital infection and genetic syndromes.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Calcification on CT done for headache in 70-year-old", "Likely incidental — check calcium only"],["Young woman with psychosis and dense calcification", "Calcium/PTH, genetic testing"],["Seizures with low calcium after thyroid surgery", "Treat hypocalcaemia (Fahr syndrome)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Progressive disability, falls, dementia, psychiatric crises, seizures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Neurology and psychiatry follow-up; calcium monitoring in secondary forms.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Basal ganglia calcification on CT", [F.s("Ca, PO₄, Mg, PTH, vit D, renal"), F.a, F.d("Metabolic cause found?"), F.b([["Yes", F.e("Treat cause (e.g. hypoparathyroidism)")], ["No", F.e("PFBC — genetics, symptomatic care")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not checking calcium/PTH", "Missed treatable cause", "Always check"],["Over-calling small calcification in elderly", "Anxiety, needless tests", "Correlate with symptoms"],["High-dose antipsychotics", "Severe parkinsonism", "Low doses, monitor"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest secondary cause?", "Hypoparathyroidism.")}
${qa("Intern/MO", "Best imaging for calcification?", "Non-contrast CT.")}
${qa("Specialist", "Commonest gene in PFBC?", "SLC20A2.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Primary familial brain calcification (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1421/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">StatPearls. Fahr syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK560857/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria, work-up, secondary causes, genetics, age prevalence", "<span class='warn'>Search summary</span>", "GeneReviews/StatPearls"],["Clinical detail, treatment cautions", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "pfbccalc"]], "qc")}
` }
]
});
