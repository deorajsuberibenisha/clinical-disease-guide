/* Proteus syndrome — NEW (batch N-443, 22 Dec 2026). Related: pik3ca-related-overgrowth, klippel-trenaunay-syndrome, vascular-malformations, naevus-sebaceus, melorheostosis, fibrous-dysplasia, scoliosis, leg-length-discrepancy, genetic-counselling, intellectual-disability-adult. Sources (search summaries): GeneReviews Proteus syndrome NBK99495 (three general criteria of mosaic distribution, sporadic occurrence and progressive course with a clinical score of at least ten points with a mosaic AKT1 variant or fifteen without, cerebriform connective tissue naevus worth five points, the two-to-nine point AKT1-related overgrowth spectrum category, importance of sequencing affected tissue, no inheritance or prenatal testing, management of overgrowth with orthopaedic procedures, rehabilitation, skeletal correction, dermatological care and treatment of thrombosis, pulmonary embolism as a common cause of death); NHGRI FAQ (AKT1 mutation in 26 of 29 patients; 2006 Biesecker criteria); MedlinePlus Genetics (misdiagnosis of other asymmetric overgrowth conditions; PTEN cases now separate); 2023 review in Chinese (surgery partially alleviating symptoms without inhibiting progression; targeted AKT-pathway therapy). The absence of overgrowth at birth and its acceleration, the specificity of the cerebriform naevus, the distorting character of the overgrowth, the thrombosis imperative around surgery, other causes of death and tumour associations, and practical lifelong care recalled, marked.  Calculator: proteuscalc. */
registerPage({
id: "proteus-syndrome",
title: "Proteus syndrome",
subtitle: "GeneReviews and reference sources (via search summary): the diagnosis is established in a proband with all three general criteria — mosaic distribution of lesions, sporadic occurrence and progressive course — together with a clinical score from positive and negative criteria of at least ten points in someone with a mosaic AKT1 variant, while without a detected AKT1 variant the threshold is at least fifteen points, and cerebriform connective tissue naevus is worth five points among the positive criteria; individuals scoring two to nine points with a mosaic AKT1 variant fall into the AKT1-related overgrowth spectrum, and the older 2006 scheme requires all three general criteria plus one category A, two category B or three category C features; testing is tied to mosaicism, with an AKT1 mutation found in 26 of 29 patients in the original series, and sample choice affects detection so sequencing of affected tissue is important, while the condition is not inherited and prenatal testing is not indicated; some individuals with other conditions featuring asymmetric overgrowth have been mistakenly diagnosed with Proteus syndrome, and PTEN-associated cases are now generally considered a separate condition; management covers orthopaedic procedures to slow or halt linear bone growth, rehabilitation, correction of skeletal deformities, dermatological care for cerebriform naevi, surgery for lipomatous overgrowth and treatment of thrombosis, with thromboprophylaxis mattering because pulmonary embolism is a common cause of death; a 2023 review reports that surgery can partially alleviate the clinical symptoms of overgrowth but cannot inhibit progression, and suggests targeted AKT-pathway therapy may be the best option. Recalled: the defining and most misunderstood feature is that the overgrowth is not present at birth — babies look normal or near-normal and the asymmetry appears and then accelerates through early childhood, which is why progression over time is a diagnostic criterion and why a child with stable asymmetry almost certainly has something else; the cerebriform connective tissue naevus, a thickened brain-like plaque most often on the sole of the foot, is the single most specific sign and essentially clinches the diagnosis when present; the overgrowth is grotesquely disproportionate and distorting rather than simply large, affecting bones of the hands, feet, skull and vertebrae, and is accompanied by lipomas and regional fat absence, vascular malformations and epidermal naevi; the clinical imperative is thrombosis — deep vein thrombosis and pulmonary embolism kill these patients, often young, and the risk rises steeply around any surgery, so every operation needs explicit thromboprophylaxis planning and every new breathlessness or leg swelling needs urgent assessment; other causes of death are pneumonia and, rarely, tumours such as ovarian cystadenoma and parotid monomorphic adenoma; care is lifelong multidisciplinary management rather than cure, with epiphysiodesis timed to limit limb length discrepancy, careful debulking where function is threatened, and psychological support for a condition that is visibly disfiguring.",
age: "Children and adults", specs: ["derm","ortho","paeds"],
keywords: ["proteus syndrome","akt1 mosaic","cerebriform connective tissue naevus","progressive asymmetric overgrowth","overgrowth not present at birth","pulmonary embolism overgrowth syndrome","epiphysiodesis limb overgrowth","mosaic overgrowth spectrum"],
related: ["pik3ca-related-overgrowth","klippel-trenaunay-syndrome","vascular-malformations","naevus-sebaceus","melorheostosis","fibrous-dysplasia","scoliosis","leg-length-discrepancy","genetic-counselling","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby who looked normal at birth and whose asymmetry appears and then accelerates through childhood, with a thickened brain-like plaque on the sole of a foot, has Proteus syndrome; the diagnosis needs mosaic distribution, sporadic occurrence and progression plus a scored set of features, and the thing that kills these patients is thrombosis, so every operation needs explicit thromboprophylaxis.${r(1,2)}</p>
<div class="glance">
<div><h4>Birth</h4><p>Looks normal.</p></div>
<div><h4>Then</h4><p>Accelerates.</p></div>
<div><h4>Sole</h4><p>Brain-like plaque.</p></div>
<div><h4>Gene</h4><p>Mosaic AKT1.</p></div>
<div><h4>Danger</h4><p>Pulmonary embolism.</p></div>
<div><h4>Surgery</h4><p>Plan clot cover.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the practical points are that a child with stable, non-progressive asymmetry almost certainly does not have this condition, and that any patient with it who becomes breathless or develops leg swelling needs urgent assessment for pulmonary embolism. Plan ${dr("enoxaparin")} cover explicitly around every operation, including minor procedures ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Extremely rare mosaic overgrowth disorder; sporadic, never inherited ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A post-zygotic activating AKT1 variant drives overgrowth only in the cell lineages that carry it, producing the patchy, asymmetric and progressive pattern.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether AKT-pathway drugs change the course.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Normal or near-normal at birth; progressive, distorting asymmetric overgrowth.</li><li>Cerebriform connective tissue naevus, usually plantar; epidermal naevi.</li><li>Lipomas with regional fat absence; vascular malformations; skeletal deformity.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["PIK3CA-related overgrowth", "Present at birth, less progressive; PIK3CA variant"],["Klippel-Trenaunay syndrome", "Capillary malformation with venous anomaly, not cerebriform naevus"],["PTEN hamartoma syndrome", "Germline PTEN; now a separate condition"],["Neurofibromatosis type 1", "Café-au-lait macules, neurofibromas"],["Hemihyperplasia", "Stable proportionate asymmetry"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Clinical scoring against the general and specific criteria.</li><li>AKT1 sequencing of AFFECTED tissue, not blood alone.</li><li>Imaging of the skeleton and viscera; thrombosis assessment before surgery.</li></ul>
` },

{ id: "staging", title: "Proteus syndrome tool", html: `
<p>Enter age and score features: the tool applies the criteria and flags thrombosis risk.</p>
<div class="calc" data-calc="proteuscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Orthopaedic care including epiphysiodesis to limit linear bone growth and limb length discrepancy.${r(1,2)}</li><li>Debulking of lipomatous overgrowth where function is threatened; dermatological care of cerebriform naevi.</li><li>Explicit thromboprophylaxis planning around every operation; urgent assessment of new breathlessness or leg swelling.</li><li>Rehabilitation, psychological support and lifelong multidisciplinary follow-up.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>No drug is established; AKT-pathway inhibition is proposed but unproven in this condition.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: time epiphysiodesis before deformity becomes fixed.</li><li>Adults: thrombosis and pneumonia dominate mortality.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal blood AKT1 testing", "Sequence affected tissue — the variant is mosaic"],["Planned minor surgery", "Still plan thromboprophylaxis; risk rises around any operation"],["Stable asymmetry without progression", "Reconsider the diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Pulmonary embolism, deep vein thrombosis, pneumonia, fixed deformity, rare tumours.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-12-monthly orthopaedic, dermatological and developmental review, with a thrombosis plan on record.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Progressive asymmetric overgrowth in a child", [F.s("Apply the general criteria; look for a cerebriform naevus; sequence affected tissue"), F.a, F.d("Mosaic, sporadic and progressive with a sufficient score?"), F.b([["Yes", F.e("Proteus syndrome: multidisciplinary care with explicit thrombosis planning")], ["No", F.e("Other overgrowth syndromes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Testing blood only", "Mosaic variant missed", "Sequence affected tissue"],["No thromboprophylaxis plan", "Fatal pulmonary embolism", "Plan cover for every operation"],["Diagnosing stable asymmetry as Proteus", "Wrong label and prognosis", "Require progression"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which gene?", "AKT1, as a mosaic variant.")}
${qa("Intern/MO", "Which sign is most specific?", "Cerebriform connective tissue naevus.")}
${qa("Specialist", "What is a common cause of death?", "Pulmonary embolism.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. Proteus syndrome (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK99495/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">NHGRI. FAQ about Proteus syndrome (via search summary). <a href="https://www.genome.gov/27544873/faq-about-proteus-syndrome" target="_blank" rel="noopener">genome.gov</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnostic criteria and scoring, mosaic testing, management components, mortality", "<span class='warn'>Search summary</span>", "GeneReviews/NHGRI"],["Absence at birth and progression, naevus specificity, peri-operative thrombosis risk", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "proteuscalc"]], "qc")}
` }
]
});
