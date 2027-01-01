/* Bardet–Biedl syndrome — NEW (batch N-436, 22 Dec 2026). Related: retinitis-pigmentosa, obesity-child, obesity-adult, ckd-adult, devdelay-child, intellectual-disability-adult, wolfram-syndrome, hirschsprung-child, type-1-diabetes-adult, genetic-counselling. Sources (search summaries): Bardet-Biedl syndrome: a clinical overview focusing on diagnosis and outcomes, Diabetes Obes Metab 2024 (Shoemaker); PMC9526427 and PMC11576898 (classic four major or three major plus two minor criteria, low sensitivity in young children, 2024 European Reference Networks consensus incorporating genetics, >90% variant detection, BBS1 and BBS10 40–50% in Europe, rod–cone dystrophy 90–100%, obesity ~80% onset 2–5 years, electroretinography, multidisciplinary care, renal follow-up per CKD guidelines); NICE HST31 setmelanotide guidance (from age 6, starting 6–17 years) and FDA approval from age 2; EyeWiki; Orphanet J Rare Dis 10.1186/s13023-022-02602-4. The six classic major features, polydactyly as a forgotten early clue, the timing of night blindness and blindness, renal pathology and its role in mortality, the wider feature list, differential and practical management recalled, marked. Calculator: bbscalc. */
registerPage({
id: "bardet-biedl-syndrome",
title: "Bardet–Biedl syndrome",
subtitle: "Reviews, consensus and NICE (via search summary): diagnosis is clinical, the classic approach needing four major features or three major plus two minor, and because presentations vary so widely the sensitivity of clinical criteria may be low, especially in young children; a 2024 European Reference Networks consensus revises the criteria to incorporate genetic results alongside primary and secondary features; among patients meeting clinical criteria the detection rate of pathogenic variants is above 90%, and in Europe about 40–50% of pathogenic variants are in BBS1 and BBS10, with over 20 genes implicated (NICE cites 22); rod–cone dystrophy is present in roughly 90–100% of patients and obesity in about 80% with typical onset at 2–5 years; electroretinography can support the diagnosis where retinal examination findings are not yet apparent; setmelanotide was approved by the FDA for weight management in people with the syndrome who are overweight from age 2, while NICE recommends it for genetically confirmed disease from age 6 with treatment starting between 6 and 17 years under a commercial arrangement; the consensus calls for multidisciplinary care from early life, and renal follow-up should be adapted according to current chronic kidney disease guidelines. Recalled: an autosomal recessive ciliopathy; the six classic major features are rod–cone dystrophy, postaxial polydactyly, truncal obesity, learning difficulties, hypogonadism or genitourinary anomalies, and renal abnormalities; the polydactyly is often the first sign and may have been \"corrected\" in infancy and forgotten, so ask about extra digits and look for scars on the hands and feet of any obese child with failing night vision; night blindness usually begins around 7–8 years with visual field loss and legal blindness commonly by the late teens or twenties, which is the feature families find hardest; renal disease is the main cause of early death — calyceal clubbing and cysts, a dysplastic or \"fetal lobulated\" kidney on ultrasound, and progression to chronic kidney disease, so creatinine, blood pressure and ultrasound belong in every review; other features — developmental delay that is usually mild, speech delay, behavioural difficulty, anosmia, diabetes, dyslipidaemia, hepatic fibrosis, dental crowding, brachydactyly, situs abnormalities and congenital heart disease; differential — Alström syndrome (no polydactyly, has deafness and cardiomyopathy), Prader–Willi syndrome, McKusick–Kaufman syndrome, other ciliopathies; management — weight management with diet, activity and setmelanotide where funded, annual ophthalmology with low-vision services and early registration, renal surveillance, diabetes and lipid screening, educational support, and genetic counselling.",
age: "Newborns, children and adults", specs: ["paeds","eye","neph"],
keywords: ["bardet-biedl syndrome","ciliopathy","extra fingers with obesity","rod cone dystrophy child","night blindness obese child","postaxial polydactyly","setmelanotide","bbs1 bbs10"],
related: ["retinitis-pigmentosa","obesity-child","obesity-adult","ckd-adult","devdelay-child","intellectual-disability-adult","wolfram-syndrome","hirschsprung-child","type-1-diabetes-adult","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">An obese child who is starting to stumble in the dark, with learning difficulty and either extra digits or small scars where they were removed in infancy, has Bardet–Biedl syndrome until proved otherwise — rod–cone dystrophy appears in almost all and obesity in about 80%, genetic testing confirms it in over 90% of those meeting clinical criteria, and renal disease is what shortens life, so creatinine, blood pressure and ultrasound matter as much as the eyes.${r(1,2)}</p>
<div class="glance">
<div><h4>Eyes</h4><p>Rod–cone dystrophy.</p></div>
<div><h4>Hands</h4><p>Extra digits or scars.</p></div>
<div><h4>Weight</h4><p>Obesity from 2–5.</p></div>
<div><h4>Kidneys</h4><p>Main threat.</p></div>
<div><h4>Learning</h4><p>Usually mild.</p></div>
<div><h4>Drug</h4><p>Setmelanotide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask every obese child with night vision problems whether they were born with extra fingers or toes, and examine for surgical scars — the polydactyly is often removed in infancy and not mentioned again. Renal ultrasound, creatinine and blood pressure are available locally and are the tests that change outcome. Setmelanotide is not available here ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive ciliopathy; over 20 genes (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>BBS proteins form the BBSome, needed for transport within the primary cilium, so ciliated tissues — retina, kidney, hypothalamus, limb bud — are all affected.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Criteria now that genetic testing is available; access to setmelanotide.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Rod–cone dystrophy with night blindness from about 7–8 years.</li><li>Postaxial polydactyly, truncal obesity, learning difficulty.</li><li>Renal anomalies and chronic kidney disease; hypogonadism.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Alström syndrome", "Deafness and cardiomyopathy, no polydactyly"],["Prader–Willi syndrome", "Neonatal hypotonia, hyperphagia, methylation test"],["McKusick–Kaufman syndrome", "Hydrometrocolpos, no retinal dystrophy"],["Other ciliopathies", "Overlapping renal and retinal features; gene panel"],["Simple obesity with myopia", "Normal electroretinogram"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>BBS gene panel; electroretinography and retinal imaging.</li><li>Creatinine, blood pressure, urinalysis, renal ultrasound.</li><li>Glucose, HbA1c, lipids, liver function; developmental assessment.</li></ul>
` },

{ id: "staging", title: "Bardet–Biedl tool", html: `
<p>Enter age and note features: the tool applies the criteria and sets out surveillance.</p>
<div class="calc" data-calc="bbscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Weight management with diet and activity; setmelanotide where available.${r(1,2)}</li><li>Annual ophthalmology with low-vision services and early registration.</li><li>Renal surveillance as for chronic kidney disease; treat blood pressure.</li><li>Screen for diabetes and dyslipidaemia; educational and genetic support.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Setmelanotide targets hyperphagia; access rules differ between regulators.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Young children: clinical criteria are insensitive — test genetically if suspicion is high.</li><li>Adults: renal replacement planning and vision rehabilitation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Obese child, normal fundus", "Electroretinography may show dysfunction first"],["Rising creatinine", "Follow chronic kidney disease pathways; nephrology referral"],["Hyperphagia dominating family life", "Structured behavioural plan; consider setmelanotide"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Blindness, chronic kidney disease, diabetes, obesity complications.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual ophthalmology, renal, metabolic and developmental review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Obese child with night blindness", [F.s("Look for polydactyly or scars; electroretinography; renal tests"), F.a, F.d("Criteria met or BBS variant found?"), F.b([["Yes", F.e("Bardet–Biedl syndrome: multidisciplinary surveillance")], ["No", F.e("Other causes of obesity with retinal disease")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not asking about extra digits", "Key clue missed", "Ask and look for scars"],["Focusing only on the eyes", "Renal failure missed", "Check creatinine and ultrasound"],["Waiting for full criteria in a toddler", "Late diagnosis", "Test genetically"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which six major features?", "Rod–cone dystrophy, polydactyly, obesity, learning difficulty, hypogonadism, renal anomaly.")}
${qa("Intern/MO", "Which organ determines survival?", "The kidney.")}
${qa("Specialist", "Which genes are commonest in Europe?", "BBS1 and BBS10.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Bardet-Biedl syndrome clinical overview, 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11576898" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">NICE HST31. Setmelanotide for obesity and hyperphagia in Bardet-Biedl syndrome (via search summary). <a href="https://www.nice.org.uk/guidance/hst31" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria and their sensitivity, gene frequencies, feature rates, setmelanotide rules", "<span class='warn'>Search summary</span>", "Reviews/NICE"],["Classic features, polydactyly clue, visual timeline, renal pathology", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "bbscalc"]], "qc")}
` }
]
});
