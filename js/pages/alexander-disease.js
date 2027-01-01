/* Alexander disease — NEW (batch N-433, 22 Dec 2026). Related: canavan-disease, metachromatic-leukodystrophy, krabbe-disease, x-linked-adrenoleukodystrophy, microcephaly-macrocephaly, epilepsy-child, cerebral-palsy, hereditary-ataxias, oropharyngeal-dysphagia, genetic-counselling. Sources (search summaries): GeneReviews Alexander disease NBK1172 (heterozygous GFAP variant with suggestive findings, MRI criteria with four of five features and frontal preponderance, age-related patterns, infantile/juvenile/adult grouping, autosomal dominant mostly de novo, supportive multidisciplinary management, variable late-onset survival); adult-onset Alexander disease with tadpole brainstem atrophy, case report and literature review PMC2873320; PMC3179649, PMC8028392; Diagnosing Alexander disease in adults (UCL). Infantile, juvenile and adult clinical pictures and their mimics, palatal myoclonus and autonomic features, the astrocytopathy concept, the reduced need for biopsy, and the practical management list recalled, marked. Calculator: alexcalc. */
registerPage({
id: "alexander-disease",
title: "Alexander disease",
subtitle: "GeneReviews and reviews (via search summary): diagnosis is established in a proband with suggestive clinical and neuroimaging findings plus a heterozygous pathogenic GFAP variant on molecular testing; a 2001 survey of 217 patients with leukoencephalopathy proposed MRI criteria in which four of five features establish an imaging-based diagnosis, one being extensive cerebral white matter abnormality with a frontal preponderance, and expected patterns vary by age — basal ganglia or thalamic involvement is most marked in neonates and less common in juvenile and adult cases; phenotypes are usually grouped as infantile (under 2), juvenile (2 to 12) and adult (over 12), with juvenile disease generally milder than infantile, and adult disease often presenting with bulbar signs, ataxia and autonomic dysfunction, with a distinctive \"tadpole\" appearance from marked atrophy of the medulla oblongata; Rosenthal fibres are protein aggregates in astrocyte cytoplasm arising from altered and overexpressed GFAP and remain a differential diagnostic criterion; inheritance is autosomal dominant with most cases de novo, though familial adult cases exist, and prenatal and preimplantation testing are possible once a variant is known; treatment is supportive with multidisciplinary care including antiseizure medication, physical and occupational therapy and nutritional care, and survival in late-onset forms is variable and can reach 30 years and more. Recalled: the infantile form presents in the first two years with macrocephaly, developmental delay or regression, seizures that are often difficult to control, spasticity and feeding difficulty, and was historically fatal within a few years; the juvenile form presents with bulbar and pseudobulbar signs — difficulty swallowing, slurred speech, vomiting, poor weight gain — with ataxia and spasticity and relatively preserved cognition, so it is often mistaken for brainstem tumour or myasthenia; the adult form can mimic multiple sclerosis or motor neurone disease, with palatal myoclonus, sleep apnoea, autonomic symptoms including urinary disturbance and orthostatic hypotension, and disproportionate medullary and upper cervical cord atrophy — the \"tadpole\" sign — sometimes with little cerebral white matter change at all; astrocytes, not oligodendrocytes, are the primary target, which is why the disease is called an astrocytopathy; brain biopsy is rarely needed now that GFAP testing is available; management — antiseizure medicines, gastrostomy for dysphagia and aspiration, treatment of spasticity, respiratory support including assessment for sleep apnoea in adults, physiotherapy and communication support, and genetic counselling emphasising the de novo nature of most cases.",
age: "Newborns, children and adults", specs: ["neuro","paeds"],
keywords: ["alexander disease","gfap","rosenthal fibres","macrocephaly with seizures infant","frontal white matter leukodystrophy","tadpole brainstem atrophy","bulbar signs child leukodystrophy","astrocytopathy"],
related: ["canavan-disease","metachromatic-leukodystrophy","krabbe-disease","x-linked-adrenoleukodystrophy","microcephaly-macrocephaly","epilepsy-child","cerebral-palsy","hereditary-ataxias","oropharyngeal-dysphagia","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An infant with a large head, regression and hard-to-control seizures, a child with swallowing difficulty, vomiting and slurred speech, or an adult with ataxia, palatal myoclonus and a strikingly thin medulla on MRI — the "tadpole" sign — may all have Alexander disease, a dominant GFAP astrocytopathy; MRI with frontal-predominant white matter change in the young, or disproportionate brainstem atrophy in adults, points to it, GFAP testing confirms it without biopsy, and care is supportive.${r(1,2)}</p>
<div class="glance">
<div><h4>Gene</h4><p>GFAP.</p></div>
<div><h4>Cell</h4><p>Astrocyte.</p></div>
<div><h4>Infant</h4><p>Big head, fits.</p></div>
<div><h4>Child</h4><p>Bulbar signs.</p></div>
<div><h4>Adult</h4><p>Tadpole medulla.</p></div>
<div><h4>Care</h4><p>Supportive.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, an adult with unexplained ataxia, swallowing difficulty and a thin medulla on MRI is often investigated for multiple sclerosis or motor neurone disease — look at the brainstem proportions before settling on either. For children, frontal-predominant white matter change with macrocephaly should prompt referral for GFAP testing rather than brain biopsy ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; three age-based phenotypes; mostly de novo dominant variants ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutant GFAP accumulates in astrocytes as Rosenthal fibres, impairing astrocyte function and secondarily damaging myelin — hence "astrocytopathy" rather than a primary oligodendrocyte disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prognostic boundaries between phenotypes.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Infantile: macrocephaly, regression, refractory seizures, spasticity.</li><li>Juvenile: bulbar and pseudobulbar signs, vomiting, ataxia, relatively preserved cognition.</li><li>Adult: ataxia, palatal myoclonus, autonomic and sleep-disordered breathing, medullary atrophy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Canavan disease", "Macrocephaly with raised N-acetylaspartate"],["Megalencephalic leukoencephalopathy", "Large head, subcortical cysts, milder course"],["Multiple sclerosis", "Relapses, oligoclonal bands, no medullary atrophy"],["Brainstem glioma", "Mass lesion, enhancement"],["Motor neurone disease", "Denervation on EMG, no white matter change"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>MRI brain and spine (frontal white matter; brainstem and cord atrophy).</li><li>GFAP sequencing.</li><li>Swallow assessment, EEG, sleep study in adults.</li></ul>
` },

{ id: "staging", title: "Alexander disease tool", html: `
<p>Enter age and note findings: the tool frames the phenotype and supportive priorities.</p>
<div class="calc" data-calc="alexcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Antiseizure medicines for seizures.${r(1,2)}</li><li>Gastrostomy for dysphagia and recurrent aspiration.</li><li>Spasticity treatment, physiotherapy and communication support.</li><li>Sleep apnoea assessment and respiratory care in adults; genetic counselling.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying treatment; antisense approaches remain investigational.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infantile form: early palliative planning alongside active care.</li><li>Adults: autonomic symptoms often respond to simple measures.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Repeated chest infections", "Swallow study, gastrostomy, chest physiotherapy"],["Unexplained adult ataxia", "Measure brainstem proportions on MRI; test GFAP"],["Refractory infantile seizures", "Specialist epilepsy input; avoid polypharmacy drift"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, refractory epilepsy, respiratory failure, immobility.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3–6-monthly multidisciplinary review, more often in infants.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Leukodystrophy or unexplained bulbar/ataxic syndrome", [F.s("MRI brain and spine; assess frontal white matter and medulla"), F.a, F.d("Suggestive pattern?"), F.b([["Yes", F.e("Send GFAP testing; supportive multidisciplinary care")], ["No", F.e("Pursue other leukodystrophies or acquired causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Brain biopsy first", "Unnecessary risk", "GFAP testing is diagnostic"],["Ignoring the brainstem in adults", "Years of wrong diagnosis", "Look for the tadpole sign"],["Delaying feeding support", "Aspiration pneumonia", "Early swallow assessment"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "GFAP.")}
${qa("Intern/MO", "Histological hallmark?", "Rosenthal fibres in astrocytes.")}
${qa("Specialist", "Adult MRI sign?", "Tadpole-like medullary and upper cervical cord atrophy.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Alexander disease (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1172" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">Adult-onset Alexander disease with tadpole brainstem atrophy (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2873320/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["GFAP diagnosis, MRI criteria, phenotypes, supportive management", "<span class='warn'>Search summary</span>", "GeneReviews"],["Clinical pictures and mimics, astrocytopathy concept, practical care", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "alexcalc"]], "qc")}
` }
]
});
