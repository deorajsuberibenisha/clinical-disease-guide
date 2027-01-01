/* Kleefstra syndrome — NEW (batch N-447, 22 Dec 2026). Related: catatonia, developmental-regression, intellectual-disability-adult, devdelay-child, microdeletion-syndromes, psychosis-adult, epilepsy-child, genetic-counselling, floppy-infant, phelan-mcdermid-syndrome. Sources (search summaries): GeneReviews Kleefstra syndrome NBK47079 (PubMed 20945554 — intellectual disability, childhood hypotonia and distinctive facial features; 9q34.3 deletion including EHMT1 or intragenic EHMT1 variant in roughly equal shares; catatonic-like features after puberty; multidisciplinary routine care with monitoring of cardiac and renal or urological abnormalities); Boston Children's Hospital (apathy, regression and catatonic unresponsiveness in some adolescents; evaluation for epilepsy, heart or kidney defects and sleep disorders); MedlinePlus Genetics; Bouman et al., Genet Med 2026 international evidence-based guideline (scope noted; recommendations not retrieved). The facial gestalt, the childhood picture including language profile, cardiac and renal anomalies, the adolescent and adult psychiatric deterioration with its precipitants, the treatability of catatonia and the risk from antipsychotics, and the need to forewarn families recalled, marked. Calculator: kleefcalc. */
registerPage({
id: "kleefstra-syndrome",
title: "Kleefstra syndrome",
subtitle: "GeneReviews and reference sources (via search summary): the syndrome is characterised by intellectual disability, childhood hypotonia and distinctive facial features, with testing looking for a 9q34.3 deletion including EHMT1 or an intragenic EHMT1 variant, the two causes accounting for roughly equal shares of cases at about 50% each; some adolescents may lose interest, described as apathy, lose developmental skills, described as regression, or become unresponsive, described as catatonic, and catatonic-like features after puberty are listed among the features; management is described as ongoing routine care by a multidisciplinary team specialising in the care of children or adults with intellectual disability, with monitoring as needed of cardiac and renal or urological abnormalities, and evaluation for epilepsy, heart or kidney defects and sleep disorders; a 2026 international evidence-based guideline exists, whose treatment recommendations were not retrieved, and the treatment evidence for adult regression and psychosis remains a gap. Recalled: the face is distinctive once seen and is the usual route to the diagnosis in a child who otherwise looks like non-specific intellectual disability — brachycephaly with a flat midface, synophrys or arched eyebrows that meet, hypertelorism, a short upturned nose with anteverted nostrils, a protruding tongue with everted lower lip and prognathism that becomes marked with age; the childhood picture is severe hypotonia with feeding difficulty, severe speech delay with better receptive than expressive language, and a placid, sometimes apathetic temperament, with congenital heart disease in about a quarter, most often septal defects, renal and urological anomalies, recurrent infections and epilepsy in a minority; the feature that transforms adult care, and the one most often missed, is the psychiatric and regressive deterioration that begins in adolescence or early adult life in a substantial minority — apathy deepening into catatonia, loss of speech and self-care, sometimes with psychosis, and often precipitated by an illness, a bereavement or a change of placement — and the crucial point is that this is not inevitable decline but a treatable syndrome in which catatonia responds to benzodiazepines and electroconvulsive therapy while antipsychotics may worsen it, so every person with this syndrome who deteriorates should be assessed by someone who knows the catatonia literature; families need to be told about this risk in advance and given a plan, because the single commonest error is to attribute a young adult's collapse to their underlying disability.",
age: "Newborns, children and adults", specs: ["neuro","psych","paeds"],
keywords: ["kleefstra syndrome","ehmt1 9q34.3 deletion","childhood hypotonia with intellectual disability","synophrys with protruding tongue","adolescent apathy and catatonia","regression in a young adult with disability","antipsychotics may worsen catatonia","severe expressive speech delay"],
related: ["catatonia","developmental-regression","intellectual-disability-adult","devdelay-child","microdeletion-syndromes","psychosis-adult","epilepsy-child","genetic-counselling","floppy-infant","phelan-mcdermid-syndrome"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A hypotonic child with intellectual disability, meeting arched eyebrows, hypertelorism, a short upturned nose and a protruding tongue with prognathism that grows more marked with age, has Kleefstra syndrome; the event that decides adult life is the apathy, regression and catatonia that can begin in adolescence — it is treatable with benzodiazepines and electroconvulsive therapy, antipsychotics may worsen it, and it must never be written off as the underlying disability.${r(1,2)}</p>
<div class="glance">
<div><h4>Brows</h4><p>Meet.</p></div>
<div><h4>Tongue</h4><p>Protrudes.</p></div>
<div><h4>Child</h4><p>Floppy, placid.</p></div>
<div><h4>Teens</h4><p>Apathy, catatonia.</p></div>
<div><h4>Treat</h4><p>Not inevitable.</p></div>
<div><h4>Careful</h4><p>Antipsychotics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, tell families about the risk of adolescent deterioration in advance and give them a plan, because a young adult who becomes mute and immobile is otherwise assumed to be declining because of their disability. Catatonia responds to ${dr("lorazepam")}; antipsychotics can make it worse. Arrange an echocardiogram and renal ultrasound at diagnosis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; 9q34.3 deletion or EHMT1 variant in roughly equal shares ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>EHMT1 haploinsufficiency impairs histone methylation, disturbing neuronal gene regulation and synaptic plasticity.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How to manage adult regression and psychosis; evidence is thin.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe childhood hypotonia with feeding difficulty; intellectual disability with severe expressive speech delay.</li><li>Brachycephaly, flat midface, synophrys, hypertelorism, short upturned nose, protruding tongue, progressive prognathism.</li><li>Congenital heart disease in about a quarter, renal and urological anomalies, epilepsy, recurrent infection; adolescent apathy, regression and catatonia.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Down syndrome", "Karyotype; different facies"],["Pitt-Hopkins syndrome", "Breathing episodes while awake; TCF4"],["Smith-Magenis syndrome", "Inverted melatonin rhythm, self-injury; 17p11.2"],["Phelan-McDermid syndrome", "22q13 deletion; high pain threshold"],["Mucopolysaccharidosis", "Coarsening with organomegaly; urine glycosaminoglycans"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chromosomal microarray for 9q34.3 deletion, then EHMT1 sequencing.</li><li>Echocardiogram and renal ultrasound at diagnosis; EEG if seizures.</li><li>At deterioration: medical screen and formal catatonia assessment.</li></ul>
` },

{ id: "staging", title: "Kleefstra syndrome tool", html: `
<p>Enter age and note features: the tool guides surveillance and the deterioration pathway.</p>
<div class="calc" data-calc="kleefcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Multidisciplinary care by a team experienced in intellectual disability.${r(1,2)}</li><li>Monitor cardiac, renal and urological problems, epilepsy and sleep.</li><li>Forewarn families about adolescent deterioration and give a plan.</li><li>At deterioration: assess for catatonia and treat with benzodiazepines, considering electroconvulsive therapy; use antipsychotics cautiously.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No disease-modifying treatment; catatonia treatment is the intervention that changes outcome.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: hypotonia, feeding and cardiac lesions dominate.</li><li>Young adults: psychiatric deterioration often follows illness, bereavement or a change of placement.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young adult becomes mute and immobile", "Assess for catatonia urgently; do not accept decline"],["Psychosis treated with antipsychotics alone", "These may worsen catatonia — reassess"],["Recurrent infections", "Check immune function and aspiration risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Catatonia with dehydration and thrombosis, permanent skill loss, seizures, cardiac and renal disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual review, with explicit mental state assessment from adolescence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Intellectual disability with distinctive face and childhood hypotonia", [F.s("Chromosomal microarray, then EHMT1 sequencing"), F.a, F.d("9q34.3 deletion or EHMT1 variant found?"), F.b([["Yes", F.e("Kleefstra syndrome: organ surveillance, forewarn about regression, catatonia pathway")], ["No", F.e("Other causes of intellectual disability")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Attributing deterioration to disability", "Treatable catatonia missed", "Assess formally"],["Starting an antipsychotic first", "Catatonia may worsen", "Trial a benzodiazepine and reassess"],["No cardiac or renal imaging", "Anomalies missed", "Image at diagnosis"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "EHMT1 at 9q34.3.")}
${qa("Intern/MO", "What happens in adolescence in some patients?", "Apathy, regression and catatonia.")}
${qa("Specialist", "Which treatment does catatonia respond to?", "Benzodiazepines, and electroconvulsive therapy where available.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Kleefstra syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK47079/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">MedlinePlus Genetics. Kleefstra syndrome (via search summary). <a href="https://medlineplus.gov/genetics/condition/kleefstra-syndrome" target="_blank" rel="noopener">MedlinePlus</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics and proportions, core features, catatonic features after puberty, management framework", "<span class='warn'>Search summary</span>", "GeneReviews"],["Facial gestalt, childhood language profile, precipitants of deterioration, catatonia treatment and antipsychotic caution", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "kleefcalc"]], "qc")}
` }
]
});
