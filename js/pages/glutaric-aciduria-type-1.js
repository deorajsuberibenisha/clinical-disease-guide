/* Glutaric aciduria type 1 — NEW (batch N-441, 22 Dec 2026). Related: organic-acidaemias, inborn-errors-metabolism, dystonia, devdelay-child, epilepsy-child, cerebral-palsy, floppy-infant, cortical-blindness, nonketotic-hyperglycinaemia, genetic-counselling. Sources (search summaries): Boy N et al. Recommendations for diagnosing and managing individuals with glutaric aciduria type 1: third revision, J Inherit Metab Dis 2022/2023 (PubMed 36221165, HAL hal-04743110 — lysine pathway disorder from GCDH variants, accumulation of glutaric, 3-hydroxyglutaric and glutaconic acids and glutarylcarnitine, coverage of diagnosis, management, monitoring, newborn screening and therapy); AWMF S3 guideline 027-018l (dedicated emergency therapy chapter); PubMed 17203377 (2007 guideline — far fewer crises in early-diagnosed treated patients); NCBI 31536184 (acute bilateral striatal injury with later movement disorders; immediate treatment when suspected in a newborn with raised 3-hydroxyglutaric acid); GeneReviews NBK546575. The preventable-but-irreversible nature of the injury, the crisis window and its triggers, macrocephaly and the MRI pattern with its tragic confusion with non-accidental injury, low excretors, and the detail of the diet, carnitine and emergency regimen recalled, marked. Calculator: ga1calc. */
registerPage({
id: "glutaric-aciduria-type-1",
title: "Glutaric aciduria type 1",
subtitle: "International guideline, third revision (via search summary): the 2022 guideline is the third revision of recommendations for glutaric aciduria type 1, published online in November 2022 and in print in 2023 in the Journal of Inherited Metabolic Disease, covering diagnosis, management, monitoring, newborn screening and therapy; the disorder is a lysine-pathway disorder caused by GCDH variants, with accumulation of glutaric acid, 3-hydroxyglutaric acid, glutaconic acid and glutarylcarnitine; crises typically cause acute bilateral striatal injury and later movement disorders, early-diagnosed treated patients have far fewer acute encephalopathic crises, and where the disorder is suspected in a newborn with elevated 3-hydroxyglutaric acid metabolic treatment should begin immediately; the German AWMF version of the guideline has a dedicated emergency therapy chapter. Recalled: the single most important fact is that the brain injury is preventable but not reversible — a well-looking baby who is screened, started on a lysine-restricted diet with carnitine, and given an emergency regimen during every febrile illness will usually develop normally, whereas one who has a single encephalopathic crisis between about 3 and 36 months is left with a severe dystonic movement disorder for life; the crisis is triggered by a banal illness, gastroenteritis, vaccination or surgery, and presents as loss of head control, hypotonia, irritability and then dystonia over hours to days, often misread as encephalitis or a post-infectious encephalopathy; macrocephaly from birth or in the first months is the clue in unscreened populations, and the MRI shows the characteristic widened Sylvian fissures with frontotemporal atrophy and subdural collections that are frequently and wrongly attributed to non-accidental injury — this mistake has destroyed families and must be remembered; other features are a bleeding tendency into subdural spaces, and a small group of low excretors whose urine organic acids can look normal, so the diagnosis must be confirmed by 3-hydroxyglutaric acid, acylcarnitines and GCDH sequencing rather than excluded on a single urine result; management is a lysine-restricted diet with a lysine-free arginine-enriched amino acid mixture in the first six years, oral carnitine lifelong, and an emergency regimen of high-energy carbohydrate feeds every two hours, temporary stopping of natural protein for at most 24 hours, doubled carnitine and prompt hospital admission with intravenous glucose if feeding fails; after age six the diet is relaxed but carnitine and the emergency plan continue.",
age: "Newborns, infants and children", specs: ["paeds","neuro"],
keywords: ["glutaric aciduria type 1","gcdh","glutaryl-coa dehydrogenase","macrocephaly with subdural collections","encephalopathic crisis infant","widened sylvian fissures","mistaken for non-accidental injury","lysine restricted diet carnitine"],
related: ["organic-acidaemias","inborn-errors-metabolism","dystonia","devdelay-child","epilepsy-child","cerebral-palsy","floppy-infant","cortical-blindness","nonketotic-hyperglycinaemia","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby with a large head who, during a simple febrile illness between about 3 and 36 months, loses head control and becomes dystonic over hours to days has had an encephalopathic crisis of glutaric aciduria type 1 — preventable, but not reversible; the MRI shows widened Sylvian fissures and subdural collections that are repeatedly and wrongly attributed to non-accidental injury, and the whole of treatment is a lysine-restricted diet, lifelong carnitine and an emergency regimen used at every illness.${r(1,2)}</p>
<div class="glance">
<div><h4>Head</h4><p>Large early.</p></div>
<div><h4>Window</h4><p>3–36 months.</p></div>
<div><h4>Trigger</h4><p>Any fever.</p></div>
<div><h4>MRI</h4><p>Wide Sylvian fissures.</p></div>
<div><h4>Beware</h4><p>Not abuse.</p></div>
<div><h4>Plan</h4><p>Emergency regimen.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where newborn screening for this is not routine, macrocephaly in an otherwise well infant should prompt urine organic acids and acylcarnitines. If a child with macrocephaly and subdural collections is being investigated for non-accidental injury, send these tests before any safeguarding conclusion is reached. Give every diagnosed family a written emergency plan and a supply of glucose polymer ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal recessive; detectable on newborn screening ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Glutaryl-CoA dehydrogenase deficiency blocks lysine, hydroxylysine and tryptophan breakdown; accumulated glutaric and 3-hydroxyglutaric acids are toxic to the striatum during catabolic stress.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How far to relax the diet after age six.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Macrocephaly from birth or the first months; otherwise well before any crisis.</li><li>Encephalopathic crisis with loss of head control, hypotonia, irritability then dystonia.</li><li>Permanent dystonic movement disorder after a crisis; subdural collections.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Non-accidental injury", "Subdurals without metabolic abnormality; send organic acids first"],["Encephalitis", "Fever with cerebrospinal fluid changes; no striatal pattern"],["Other organic acidaemias", "Acidosis and ketosis more prominent"],["Benign external hydrocephalus", "Macrocephaly without metabolic abnormality"],["Cerebral palsy", "Static, no crisis history"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine organic acids including 3-hydroxyglutaric acid; plasma acylcarnitines.</li><li>GCDH sequencing — needed because low excretors can have near-normal urine.</li><li>MRI brain; newborn screening result where available.</li></ul>
` },

{ id: "staging", title: "Glutaric aciduria tool", html: `
<p>Enter age and weight: the tool sets out diet, carnitine and the emergency regimen.</p>
<div class="calc" data-calc="ga1calc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lysine-restricted diet with a lysine-free, arginine-enriched amino acid mixture to about age six.${r(1,2)}</li><li>Oral carnitine lifelong.</li><li>Emergency regimen in every illness: two-hourly high-energy carbohydrate feeds, natural protein stopped for no more than 24 hours, doubled carnitine.</li><li>Admit for intravenous glucose if feeding fails; start treatment immediately when the diagnosis is suspected.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Carnitine prevents secondary deficiency and helps remove glutaryl groups; there is no drug that reverses striatal injury.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Newborns with a positive screen: treat at once, before confirmation.</li><li>Children past six years: relax diet but keep carnitine and the emergency plan.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Subdural collections in an infant", "Send organic acids and acylcarnitines before concluding abuse"],["Vomiting during an illness", "Admit early for intravenous glucose — the crisis window is short"],["Normal urine organic acids but strong suspicion", "Low excretors exist; sequence GCDH"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dystonic cerebral palsy, feeding failure, aspiration, subdural haemorrhage, early death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monthly dietetic review in infancy, then 3–6-monthly with growth, amino acids and carnitine.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Infant with macrocephaly or acute loss of motor skills", [F.s("Urine organic acids, acylcarnitines, MRI"), F.a, F.d("Glutaric and 3-hydroxyglutaric acid raised, or typical MRI?"), F.b([["Yes", F.e("Glutaric aciduria type 1: diet, carnitine, emergency regimen now")], ["No", F.e("Other causes of macrocephaly or encephalopathy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling the subdurals abuse", "Families destroyed, diagnosis missed", "Test metabolically first"],["Waiting for confirmation to treat", "Irreversible striatal injury", "Start on suspicion"],["No written emergency plan", "Crisis during a simple illness", "Give the plan and the feeds"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme?", "Glutaryl-CoA dehydrogenase.")}
${qa("Intern/MO", "Which MRI finding?", "Widened Sylvian fissures with frontotemporal atrophy.")}
${qa("Specialist", "Why can urine organic acids be normal?", "Low excretors exist — confirm with acylcarnitines and GCDH sequencing.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Recommendations for diagnosing and managing glutaric aciduria type 1: third revision (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36221165/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">AWMF S3 guideline, glutaric aciduria type 1 (via search summary). <a href="https://register.awmf.org/assets/guidelines/027-018l_S3_Diagnostik-Therapie-Management-der-Glutarazidurie-Typ-1_2022-05.pdf" target="_blank" rel="noopener">AWMF</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guideline status and scope, biochemistry, striatal injury, early treatment benefit", "<span class='warn'>Search summary</span>", "2022 guideline"],["Crisis window and triggers, MRI pattern and the abuse confusion, diet and emergency regimen detail", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ga1calc"]], "qc")}
` }
]
});
