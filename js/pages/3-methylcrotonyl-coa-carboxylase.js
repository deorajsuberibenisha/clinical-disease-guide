/* 3-Methylcrotonyl-CoA carboxylase deficiency — NEW (batch N-442, 22 Dec 2026). Related: organic-acidaemias, inborn-errors-metabolism, biotinidase-deficiency, hypoglycaemia-adult, neonatal-hypoglycaemia, devdelay-child, glutaric-aciduria-type-1, intellectual-disability-adult, cobalamin-c-deficiency, genetic-counselling. Sources (search summaries): PMC5540133 and HRSA newborn screening condition profile (relatively benign disorder with favourable outcome; most cases quite mild); outcome studies from Washington University, Minnesota and Einstein (retrospective series of 35 screened infants with developmental findings unrelated to residual enzyme activity; IBEM-IS report of persisting developmental abnormalities with no predictive biochemical marker; no correlation between screening C5-hydroxycarnitine and outcome; secondary carnitine deficiency in eight neonates and all adults); PubMed 31730530 and Jiangsu cohort of 536,008 infants (none with obvious symptoms over three years; two with mild feeding difficulty and vomiting); PubMed 26566957 Israeli programme (suggesting exclusion from screening); PMC11345313, PMC12733732. The maternal-detection phenomenon, the position in leucine catabolism, the rarity of symptoms, the catabolic presentation and its prevention, the urinary metabolites, and the argument against routine protein restriction recalled, marked. Calculator: mcccalc. */
registerPage({
id: "3-methylcrotonyl-coa-carboxylase",
title: "3-Methylcrotonyl-CoA carboxylase deficiency",
subtitle: "Newborn screening studies and reviews (via search summary): a review of tandem mass spectrometry screening programmes described the condition as a relatively benign disorder with favourable outcome, and a national condition profile states that most cases are quite mild with few signs and symptoms; more than 90% of cases diagnosed by newborn screening appear to remain asymptomatic, and in a study of 536,008 infants in Jiangsu none of the subjects exhibited obvious clinical symptoms during three years of follow-up, with only two children having mild feeding difficulties and vomiting; a United States retrospective series of 35 screened infants found several children with intellectual disability, including one with Down syndrome and one with schizencephaly, and two with autism spectrum disorders, but there was no apparent relationship to residual enzyme activity, and a later report noted that an increase in developmental abnormalities and in traditionally described metabolic symptoms remains apparent although no specific biochemical markers appear predictive of outcome; there is no correlation between the newborn screening C5-hydroxycarnitine level and the presence of metabolic, newborn, later-life or developmental abnormalities, and C5-hydroxycarnitine elevation is not specific, so differential diagnosis and definitive genetic testing are necessary; secondary carnitine deficiency was found in eight neonates and all adults in one cohort; screening policy is debated, with an Israeli programme suggesting the disorder be excluded from newborn screening, a Chinese study asking whether routine screening is necessary, and a 2025 report concluding that screening enabled early identification and management, thereby avoiding severe metabolic decompensation. Recalled: the single most important practical point is that a raised C5-hydroxycarnitine on a baby's newborn screen may reflect the mother rather than the baby — maternal 3-methylcrotonyl-CoA carboxylase deficiency, usually entirely asymptomatic, is detected through the infant's screen, so when the baby's own testing is normal the mother should be tested and told; the defect is in the fourth step of leucine catabolism, it is one of the commonest abnormalities found on expanded newborn screening, and the great majority of people with biallelic MCCC1 or MCCC2 variants never have any symptom at all; the small minority who do present usually do so in the first two years with a catabolic illness producing vomiting, hypoglycaemia, metabolic acidosis, hyperammonaemia and encephalopathy, which responds to glucose and is wholly preventable with an emergency regimen; urine organic acids show 3-hydroxyisovaleric acid and 3-methylcrotonylglycine; management in practice is to avoid over-treating — most need only carnitine if deficient, an emergency regimen for illness and routine developmental follow-up, while routine protein or leucine restriction is not recommended for asymptomatic children and causes needless anxiety and growth risk.",
age: "Newborns, children and adults", specs: ["paeds","medicine"],
keywords: ["3-methylcrotonyl-coa carboxylase deficiency","mccc1 mccc2","c5-hydroxycarnitine","raised newborn screen benign","maternal metabolic disorder found by baby screen","3-hydroxyisovaleric acid","leucine catabolism defect","secondary carnitine deficiency"],
related: ["organic-acidaemias","inborn-errors-metabolism","biotinidase-deficiency","hypoglycaemia-adult","neonatal-hypoglycaemia","devdelay-child","glutaric-aciduria-type-1","intellectual-disability-adult","cobalamin-c-deficiency","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A raised C5-hydroxycarnitine on a newborn screen usually means a condition that will never cause a symptom — more than 90% of screened cases stay asymptomatic — and it may reflect the mother rather than the baby, so if the infant's own testing is normal the mother should be tested; the risk that matters is a catabolic crisis in the first two years, which an emergency regimen prevents, and routine protein restriction is not recommended.${r(1,2)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Often positive.</p></div>
<div><h4>Usually</h4><p>No symptoms.</p></div>
<div><h4>Check</h4><p>The mother.</p></div>
<div><h4>Risk</h4><p>Illness crisis.</p></div>
<div><h4>Give</h4><p>Emergency plan.</p></div>
<div><h4>Avoid</h4><p>Over-treating.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, where expanded newborn screening is limited, the relevance of this condition is mostly in children who present with vomiting, acidosis and hypoglycaemia during an illness — urine organic acids showing 3-hydroxyisovaleric acid make the diagnosis. If a child is identified, the work is an emergency regimen and carnitine if deficient, not a restricted diet, and the mother should be tested ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>One of the commonest findings on expanded newborn screening; usually benign ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The fourth step of leucine catabolism fails, so 3-hydroxyisovaleric acid and 3-methylcrotonylglycine accumulate, mostly without consequence unless catabolic stress is severe.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether it should be screened for at all.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Usually none; detected on newborn screening.</li><li>A minority present in the first two years with vomiting, hypoglycaemia, acidosis, hyperammonaemia and encephalopathy during illness.</li><li>Secondary carnitine deficiency is common.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Biotinidase deficiency", "Low biotinidase activity; rash and alopecia; treatable"],["Holocarboxylase synthetase deficiency", "Multiple carboxylase abnormalities; biotin responsive"],["Maternal 3-MCC deficiency", "Baby's own testing normal; test the mother"],["Other organic acidaemias", "Different organic acid patterns"],["Beta-ketothiolase deficiency", "Ketoacidotic crises with distinct metabolites"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma acylcarnitines (C5-hydroxycarnitine); urine organic acids.</li><li>MCCC1 and MCCC2 sequencing — necessary, since the marker is not specific.</li><li>Free and total carnitine; maternal testing where the infant's own results are normal.</li></ul>
` },

{ id: "staging", title: "3-MCC deficiency tool", html: `
<p>Enter age and carnitine level: the tool sets out what to do and what not to do.</p>
<div class="calc" data-calc="mcccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Emergency regimen for illness: high-energy carbohydrate feeds and early medical review.${r(1,2)}</li><li>Carnitine supplementation only where deficiency is documented.</li><li>Do not impose routine protein or leucine restriction in asymptomatic children.</li><li>Routine developmental follow-up; test and inform the mother when indicated.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Carnitine is the only routine supplement; biotin does not help this isolated deficiency.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Mothers identified through a baby's screen: usually asymptomatic but should know the diagnosis.</li><li>Symptomatic children: investigate for an additional diagnosis, since outcome does not track enzyme activity.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Positive screen, normal infant testing", "Test the mother — maternal disease is a recognised cause"],["Anxious family after a positive screen", "Explain that over 90% remain asymptomatic"],["Developmental delay in an identified child", "Look for another cause; it does not correlate with enzyme activity"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rare metabolic decompensation; otherwise the main harm is over-treatment and anxiety.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual review with carnitine level and development; more often in the first two years.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Raised C5-hydroxycarnitine on newborn screening", [F.s("Repeat acylcarnitines and urine organic acids in the infant"), F.a, F.d("Infant's own testing abnormal?"), F.b([["Yes", F.e("Confirm with MCCC1/MCCC2; emergency regimen, carnitine if deficient, no routine protein restriction")], ["No", F.e("Test the mother for maternal 3-MCC deficiency")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not testing the mother", "Maternal diagnosis missed", "Test when the infant's own results are normal"],["Restricting protein routinely", "Growth risk and anxiety for no benefit", "Reserve diet for symptomatic disease"],["Attributing delay to the condition", "Real cause missed", "Outcome does not track enzyme activity"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which amino acid pathway?", "Leucine catabolism.")}
${qa("Intern/MO", "Which screening marker?", "C5-hydroxycarnitine.")}
${qa("Specialist", "Why may the mother need testing?", "Maternal disease is detected through the infant's screen.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Outcomes of 3-methylcrotonyl-CoA carboxylase deficiency detected by newborn screening (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5540133" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Primary and maternal 3-MCC deficiency: Israel newborn screening programme (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26566957/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Outcome data, lack of correlation with the screening marker, carnitine deficiency, policy debate", "<span class='warn'>Search summary</span>", "Screening studies"],["Maternal detection, pathway position, catabolic presentation, argument against routine restriction", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "mcccalc"]], "qc")}
` }
]
});
