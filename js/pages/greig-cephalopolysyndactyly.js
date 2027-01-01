/* Greig cephalopolysyndactyly syndrome — NEW (batch N-456, 22 Dec 2026). Related: pallister-hall-syndrome, congenital-hand-differences, craniosynostosis, genetic-counselling, epilepsy-child, intellectual-disability-adult, bardet-biedl-syndrome, ellis-van-creveld-syndrome, carpenter-syndrome, scoliosis. Sources (search summaries): GeneReviews Greig cephalopolysyndactyly syndrome NBK1446 (PubMed 20301619 — macrocephaly, widely spaced eyes above the 97th centile, preaxial with or without postaxial polydactyly, cutaneous syndactyly; corpus callosum hypoplasia or agenesis in about 20%; seizures and developmental delay rare; clinical-molecular definition requiring typical findings with a heterozygous pathogenic GLI3 variant or a 7p14.1 deletion; variants of uncertain significance neither confirming nor excluding; multigene panel and karyotype options; differential including preaxial polydactyly type 4, acrocallosal, Gorlin, Carpenter and Teebi syndromes; elective polydactyly repair with hand preaxial polydactyly prioritised and foot surgery for cosmesis and shoe fitting; autosomal dominant; prenatal ultrasound reliability unknown); Orphanet J Rare Dis 2008 10.1186/1750-1172-3-10, PMC2397380. The reassurance value of the diagnosis, the preaxial foot and postaxial hand pattern with its syndactyly sites, the genotype distinction from Pallister-Hall syndrome and its clinical consequences, the worse prognosis with callosal agenesis or a larger deletion, and craniosynostosis as the one urgent feature recalled, marked. Calculator: gcpscalc. */
registerPage({
id: "greig-cephalopolysyndactyly",
title: "Greig cephalopolysyndactyly syndrome",
subtitle: "GeneReviews and a review (via search summary): the classic features are macrocephaly, widely spaced eyes with an increased interpupillary distance above the 97th centile, preaxial polydactyly with or without postaxial polydactyly, and cutaneous syndactyly; around 20% of people have corpus callosum hypoplasia or agenesis and serious problems such as seizures or developmental delay are rare; clinical findings are relatively nonspecific so a clinical-molecular definition is used, and a confirmed diagnosis requires typical findings plus a heterozygous pathogenic GLI3 variant or a 7p14.1 deletion involving GLI3, while a GLI3 variant of uncertain significance neither confirms nor excludes the diagnosis, with a multigene panel including GLI3 suggested as a testing option and karyotyping considered if single-gene testing is negative; the differential diagnosis includes preaxial polydactyly type 4, acrocallosal syndrome, Gorlin syndrome, Carpenter syndrome and Teebi syndrome; management is mainly surgical with elective repair of polydactyly recommended, hand preaxial polydactyly given the highest priority, and foot surgery driven by cosmetic benefit and easier shoe fitting, while the full management section was not retrieved; inheritance is autosomal dominant and the reliability of ultrasound for prenatal diagnosis is unknown. Recalled: the practical value of knowing this syndrome is reassurance, because the usual presentation is a baby with a big head, wide-set eyes and extra digits whose family is braced for severe disability, and in fact most affected people have normal intelligence and a normal lifespan, with the polydactyly being the only thing that needs treatment — so the chapter's job is to confirm the diagnosis properly and then stop the unnecessary investigation; the polydactyly is characteristically PREAXIAL in the feet, producing a broad duplicated great toe, with postaxial polydactyly more often in the hands and cutaneous syndactyly typically between the third and fourth fingers and the first and second toes, and that pattern of a broad thumb or great toe with webbing is the physical signature; the same gene, GLI3, causes Pallister-Hall syndrome, and the clinical distinction matters enormously because that condition brings a hypothalamic hamartoma with cortisol deficiency, so a child with central rather than preaxial polydactyly needs brain imaging and a cortisol, whereas this syndrome does not — the genotype differs, with truncating variants in the middle third of GLI3 giving Pallister-Hall and loss of function elsewhere giving Greig; the minority with callosal agenesis or a larger 7p14.1 deletion are the ones with developmental delay and seizures, which is why a deletion found on microarray changes the prognosis and should prompt developmental follow-up; and craniosynostosis is occasionally present and is the only feature that needs urgent surgical attention.",
age: "Newborns, children and adults", specs: ["paeds","ortho","neuro"],
keywords: ["greig cephalopolysyndactyly syndrome","gli3","macrocephaly with wide-set eyes","preaxial polydactyly with syndactyly","broad duplicated great toe","normal intelligence and lifespan","distinguishing it from pallister-hall","7p14.1 deletion"],
related: ["pallister-hall-syndrome","congenital-hand-differences","craniosynostosis","genetic-counselling","epilepsy-child","intellectual-disability-adult","bardet-biedl-syndrome","ellis-van-creveld-syndrome","carpenter-syndrome","scoliosis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Macrocephaly, widely spaced eyes and extra digits — typically a broad duplicated great toe with webbing — is Greig cephalopolysyndactyly syndrome, and the main value of the diagnosis is REASSURANCE: most have normal intelligence and lifespan, and only the polydactyly needs treatment. The same gene causes Pallister-Hall syndrome, so central polydactyly instead needs brain imaging and a cortisol.${r(1,2)}</p>
<div class="glance">
<div><h4>Head</h4><p>Large.</p></div>
<div><h4>Eyes</h4><p>Wide apart.</p></div>
<div><h4>Toe</h4><p>Broad, doubled.</p></div>
<div><h4>Webbing</h4><p>Cutaneous.</p></div>
<div><h4>Outlook</h4><p>Usually good.</p></div>
<div><h4>Beware</h4><p>Deletions.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, this is a diagnosis that should stop investigation rather than start it: once confirmed, tell the family that intelligence and lifespan are usually normal and that the extra digits are the only thing needing surgery. Check the polydactyly pattern first — if it is CENTRAL rather than preaxial, image the brain and send a cortisol, because that is Pallister-Hall syndrome ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Autosomal dominant GLI3 disorder, or a 7p14.1 deletion involving GLI3 ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of one functional GLI3 allele disturbs hedgehog signalling in limb and craniofacial patterning; position of the variant determines the phenotype.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>The full management section was not retrieved and prenatal ultrasound reliability is unknown.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Macrocephaly with widely spaced eyes, interpupillary distance above the 97th centile, broad forehead.</li><li>Preaxial polydactyly, typically a broad duplicated great toe, with or without postaxial polydactyly of the hands; cutaneous syndactyly between third and fourth fingers and first and second toes.</li><li>Corpus callosum hypoplasia or agenesis in about 20%; seizures and developmental delay rare; occasional craniosynostosis.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Pallister-Hall syndrome", "Same gene; MESOAXIAL polydactyly with hypothalamic hamartoma"],["Acrocallosal syndrome", "Callosal agenesis with severe delay; KIF7"],["Carpenter syndrome", "Craniosynostosis with obesity; RAB23"],["Gorlin syndrome", "Jaw keratocysts, basal cell carcinomas; PTCH1"],["Preaxial polydactyly type 4", "Limb findings without macrocephaly"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Examine the polydactyly pattern and measure interpupillary distance; hand and foot radiographs.</li><li>GLI3 sequencing or a multigene panel; chromosomal microarray for a 7p14.1 deletion; karyotype if single-gene testing is negative.</li><li>Brain imaging where there is delay, seizures or an abnormal head shape; developmental assessment.</li></ul>
` },

{ id: "staging", title: "Greig syndrome tool", html: `
<p>Note the findings and enter head circumference centile: the tool confirms the pattern and separates it from Pallister-Hall syndrome.</p>
<div class="calc" data-calc="gcpscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Elective repair of polydactyly, with hand preaxial polydactyly given the highest priority.${r(1,2)}</li><li>Foot surgery for cosmetic benefit and easier shoe fitting.</li><li>Developmental follow-up where there is callosal agenesis or a larger 7p14.1 deletion; urgent surgical referral for craniosynostosis.</li><li>Genetic counselling about autosomal dominant inheritance; reassure about intelligence and lifespan in typical cases.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug treatment; management is surgical and reassurance-based.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients with a chromosomal deletion: expect a greater chance of developmental difficulty.</li><li>Families fearing severe disability: most affected people do well.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Central polydactyly instead", "Think Pallister-Hall: image the brain and check cortisol"],["Variant of uncertain significance", "Neither confirms nor excludes the diagnosis"],["Abnormal head shape", "Exclude craniosynostosis urgently"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Functional and cosmetic limb problems, rarely seizures and developmental delay, complications of craniosynostosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Surgical review around polydactyly repair; developmental review where indicated; otherwise routine care.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Baby with macrocephaly, wide-set eyes and extra digits", [F.s("Examine polydactyly pattern; GLI3 testing and microarray; imaging if delay or abnormal head shape"), F.a, F.d("Preaxial polydactyly with a pathogenic GLI3 variant or 7p14.1 deletion?"), F.b([["Yes", F.e("Greig cephalopolysyndactyly syndrome: elective surgery and reassurance")], ["No", F.e("Pallister-Hall or another polydactyly syndrome")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Investigating endlessly", "Cost and anxiety in a condition with a good outlook", "Confirm, then reassure"],["Missing Pallister-Hall", "Cortisol deficiency untreated", "Check the polydactyly pattern"],["Ignoring a microarray deletion", "Developmental needs missed", "Follow up deletions"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Name the classic features.", "Macrocephaly, widely spaced eyes, preaxial polydactyly and syndactyly.")}
${qa("Intern/MO", "Which gene?", "GLI3.")}
${qa("Specialist", "How is it distinguished from Pallister-Hall syndrome?", "Mesoaxial polydactyly with a hypothalamic hamartoma indicates Pallister-Hall.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Greig cephalopolysyndactyly syndrome (via search summary). <a href="https://ncbi.nlm.nih.gov/books/NBK1446" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">The Greig cephalopolysyndactyly syndrome: review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC2397380/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classic features and centile threshold, callosal frequency, clinical-molecular definition and testing strategy, differential diagnosis, surgical priorities, inheritance", "<span class='warn'>Search summary</span>", "GeneReviews"],["Reassurance value, preaxial foot and postaxial hand pattern, genotype distinction from Pallister-Hall, worse prognosis with deletions, craniosynostosis as the urgent feature", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gcpscalc"]], "qc")}
` }
]
});
