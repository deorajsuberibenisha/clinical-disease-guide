/* Rubinstein-Taybi syndrome — NEW (batch N-445, 22 Dec 2026). Related: kabuki-syndrome, cornelia-de-lange-syndrome, microdeletion-syndromes, intellectual-disability-adult, devdelay-child, genetic-counselling, short-stature, constipation-child, hearing-loss, epilepsy-child. Sources (search summaries): Lacombe et al., Diagnosis and management in Rubinstein-Taybi syndrome: first international consensus statement, J Med Genet 2024 (PMC11137475 and the Aston/UCL copies — RTS1 CREBBP-related and RTS2 EP300-related; phenotypes differing from the classic form in some variant carriers); GeneReviews NBK1526 (PubMed 20301699 — distinctive facial features, broad often angulated thumbs and halluces, short stature, moderate-to-severe intellectual disability; diagnosis often by chromosomal microarray because many CREBBP variants are large deletions, with exome sequencing as follow-up; surveillance of growth and feeding in the first year, annual eye and hearing evaluation, monitoring for cardiac, renal and dental anomalies); PMC4308897 and 10.1186/S13052-015-0110-1 (age-staged surveillance from six months with blood pressure in adolescence; early intervention, special education, behavioural support, aggressive management of reflux and constipation; symptomatic therapy; over 90% surviving to adulthood with adult care not standardised). The recognisable thumb and facial gestalt, the dangerous features of reflux, apnoea and anaesthetic risk, keloid scarring, tumour risk, and the adult behavioural and mood picture recalled, marked. Calculator: rubtaycalc. */
registerPage({
id: "rubinstein-taybi",
title: "Rubinstein-Taybi syndrome",
subtitle: "International consensus statement 2024 and GeneReviews (via search summary): this is a multisystem disorder with physical, cognitive and behavioural characteristics, which can be caused by variants in two genes that regulate transcription via chromatin remodelling, the 2024 consensus statement defining type 1 as CREBBP-related and type 2 as EP300-related and noting that some people with a CREBBP or EP300 variant have a phenotype that differs from the classic form, which matters for counselling; core features are distinctive facial features, broad and often angulated thumbs and great toes, short stature and moderate-to-severe intellectual disability; since a significant proportion of CREBBP pathogenic variants are large deletions, the condition may be diagnosed by chromosomal microarray performed without prior consideration of the diagnosis, with exome sequencing the usual follow-up test, and a heterozygous pathogenic variant in CREBBP or EP300 confirms the diagnosis if clinical features are inconclusive; surveillance includes monitoring of growth and feeding especially in the first year of life, annual eye and hearing evaluations and routine monitoring for cardiac, renal and dental anomalies, with an age-staged schedule from six months onward adding blood pressure measurement in adolescence; management includes early intervention, special education and behavioural support, standard treatment of eye, hearing, sleep, cardiac, renal and dental problems, and aggressive management of reflux and constipation, therapy being currently only symptomatic; over 90% of individuals survive to adulthood, but adult care is often not standardised. Recalled: the clinical sign that makes the diagnosis across a room is the thumb — broad, often radially angulated, with a broad great toe, in a child with downslanting palpebral fissures, a beaked or convex nose with the columella hanging below the alae, arched eyebrows, long eyelashes and a grimacing smile; the features that matter most in daily care are the ones that are dangerous rather than the ones that are distinctive — severe gastro-oesophageal reflux with aspiration and feeding failure in infancy, obstructive sleep apnoea in a high proportion because of micrognathia and hypotonia, recurrent chest infection, and a genuinely important anaesthetic risk from a difficult airway, obstructive apnoea and a tendency to arrhythmia with some agents, so any operation needs explicit anaesthetic planning; the other practical matters are keloid scarring, which is common and argues against non-essential surgery, a raised risk of benign and some malignant tumours including meningioma and pilomatrixoma, and a behavioural phenotype with a friendly sociable disposition alongside anxiety, repetitive behaviour and, in adults, a recognised risk of mood disorder and of behavioural regression in the twenties and thirties that should be investigated rather than accepted.",
age: "Newborns, children and adults", specs: ["paeds","neuro"],
keywords: ["rubinstein-taybi syndrome","crebbp ep300","broad angulated thumbs and great toes","downslanting palpebral fissures with beaked nose","keloid scarring","difficult airway anaesthetic risk","obstructive sleep apnoea syndrome child","behavioural regression in adulthood"],
related: ["kabuki-syndrome","cornelia-de-lange-syndrome","microdeletion-syndromes","intellectual-disability-adult","devdelay-child","genetic-counselling","short-stature","constipation-child","hearing-loss","epilepsy-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Broad, radially angulated thumbs and broad great toes in a child with downslanting palpebral fissures, a beaked nose and a grimacing smile make Rubinstein-Taybi syndrome recognisable across a room; the features that matter day to day are the dangerous ones — severe reflux with aspiration, obstructive sleep apnoea, a difficult airway that makes every anaesthetic a planned event, keloid scarring and a raised tumour risk.${r(1,2)}</p>
<div class="glance">
<div><h4>Thumbs</h4><p>Broad, angled.</p></div>
<div><h4>Face</h4><p>Beaked nose.</p></div>
<div><h4>Infancy</h4><p>Reflux, feeding.</p></div>
<div><h4>Sleep</h4><p>Apnoea.</p></div>
<div><h4>Theatre</h4><p>Plan the airway.</p></div>
<div><h4>Scars</h4><p>Keloid.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, the two things that change outcome are aggressive treatment of reflux and feeding problems in the first year, and explicit anaesthetic planning before any operation, because the airway is difficult and obstructive apnoea is common. Ask about snoring and daytime sleepiness at every visit. Avoid non-essential surgery, since keloid scarring is common ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare chromatin-remodelling disorder; usually de novo ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>CREBBP or EP300 haploinsufficiency impairs histone acetylation and transcriptional regulation in development, affecting brain, skeleton, heart and kidney.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How to define the non-classic CREBBP and EP300 phenotypes.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Broad, often angulated thumbs and great toes; short stature; microcephaly.</li><li>Downslanting palpebral fissures, arched eyebrows, long lashes, beaked nose, grimacing smile.</li><li>Moderate-to-severe intellectual disability; reflux, constipation, apnoea, cardiac, renal, eye, hearing and dental problems.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Cornelia de Lange syndrome", "Synophrys, limb reduction, growth restriction"],["Kabuki syndrome", "Long palpebral fissures with everted lower lids, fetal finger pads"],["Floating-Harbor syndrome", "Expressive language delay, triangular face, SRCAP"],["Saethre-Chotzen syndrome", "Craniosynostosis, TWIST1"],["Cardio-facio-cutaneous and Noonan syndromes", "RAS-pathway features, pulmonary stenosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Chromosomal microarray first — many CREBBP variants are large deletions — then exome sequencing.</li><li>Echocardiography, renal ultrasound, hearing and vision assessment.</li><li>Sleep study where snoring or apnoea is reported.</li></ul>
` },

{ id: "staging", title: "Rubinstein-Taybi tool", html: `
<p>Enter age and note features: the tool sets out surveillance and risk planning.</p>
<div class="calc" data-calc="rubtaycalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Aggressive treatment of reflux and constipation; close growth and feeding monitoring in the first year.${r(1,2)}</li><li>Annual eye and hearing review; monitoring for cardiac, renal and dental problems; blood pressure from adolescence.</li><li>Early intervention, special education and behavioural support.</li><li>Explicit anaesthetic planning for every operation; avoid non-essential surgery because of keloid scarring.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Treatment is symptomatic; there is no disease-modifying drug.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: aspiration and feeding failure dominate.</li><li>Adults: mood disorder and behavioural regression in the twenties and thirties should be investigated, not accepted.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Operation planned", "Anaesthetic review for difficult airway, apnoea and arrhythmia risk"],["New regression in an adult", "Investigate for depression, apnoea, pain and treatable illness"],["Request for cosmetic surgery", "Warn about keloid scarring"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Aspiration pneumonia, apnoea, keloids, tumours including meningioma and pilomatrixoma, mood disorder.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Age-staged review from six months, annual eye and hearing, blood pressure from adolescence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child with broad thumbs and developmental delay", [F.s("Chromosomal microarray, then exome sequencing; echocardiogram and renal ultrasound"), F.a, F.d("CREBBP or EP300 variant found?"), F.b([["Yes", F.e("Rubinstein-Taybi syndrome: staged surveillance, reflux and apnoea care, anaesthetic planning")], ["No", F.e("Other chromatin and dysmorphic syndromes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Unplanned anaesthesia", "Airway and apnoea complications", "Plan every operation"],["Accepting adult regression as part of the syndrome", "Treatable illness missed", "Investigate it"],["Non-essential surgery", "Keloid scarring", "Weigh the benefit carefully"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which two genes?", "CREBBP and EP300.")}
${qa("Intern/MO", "Which first-line genetic test?", "Chromosomal microarray, because many variants are large deletions.")}
${qa("Specialist", "Why is anaesthesia risky?", "Difficult airway, obstructive apnoea and arrhythmia risk.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Diagnosis and management in Rubinstein-Taybi syndrome: first international consensus statement (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11137475" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">GeneReviews. Rubinstein-Taybi syndrome (via search summary). <a href="https://https.ncbi.nlm.nih.gov/books/NBK1526" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genes and types, core features, testing strategy, surveillance schedule, management and survival", "<span class='warn'>Search summary</span>", "Consensus 2024/GeneReviews"],["Recognisable gestalt, dangerous features and anaesthetic risk, keloids, tumours, adult picture", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "rubtaycalc"]], "qc")}
` }
]
});
