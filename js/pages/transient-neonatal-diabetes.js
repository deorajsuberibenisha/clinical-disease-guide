/* Transient neonatal diabetes — NEW (batch N-442, 22 Dec 2026). Related: monogenic-diabetes-mody, type-1-diabetes-adult, idm-child, neonatal-hypoglycaemia, hyperinsulinism-congenital, inborn-errors-metabolism, genetic-counselling, devdelay-child, epilepsy-child, hypoglycaemia-adult. Sources (search summaries): reviews and case series on 6q24-related transient neonatal diabetes (PMC11482010, PMC7049895, PMC6905511, PMC7024796, PMC4255121, PMC5897580, PMC5900458 — relapse after puberty with median age around 14 years and frequency from about 50% to 80%, relapse often without ketoacidosis, successful sulfonylurea in 11 patients with 4 of 7 needing additional agents in the relapse phase, no trial evidence of superiority and unknown long-term durability, a uniparental disomy case treated over 11 years, frequent misclassification when the neonatal history is not taken, overlap with maturity-onset diabetes of the young especially when small for gestational age, and a 2024 report of improved control, cost-effectiveness and quality of life after transfer); PubMed 15718250 (relapsing diabetes from moderately activating KCNJ11 mutations). The classic neonatal story and timing of remission, the imprinting mechanisms and ZFP57, macroglossia and umbilical hernia, absence of ketoacidosis, the rule to test every child diagnosed under six months, and practical insulin and follow-up management recalled, marked. Calculator: tndmcalc. */
registerPage({
id: "transient-neonatal-diabetes",
title: "Transient neonatal diabetes",
subtitle: "Reviews and case series (via search summary): relapse typically comes after puberty with a median age around 14 years, and estimates of frequency range from about 50% to as high as 80%, with relapsed patients often presenting without ketoacidosis; one review described successful sulfonylurea treatment in 11 patients, although 4 of 7 in the relapse phase also required additional oral agents; a 2020 commentary noted that there is currently no trial evidence of superiority of these drugs over other antidiabetic drugs and that long-term sulfonylurea durability remains unknown; a single case of paternal uniparental disomy of chromosome 6 was treated with oral sulfonylurea for more than 11 years after relapse with excellent long-term results; relapsed patients are often misclassified, which can lead to suboptimal treatment, because a detailed neonatal history may not be routinely taken, and relapsed 6q24 disease can look like maturity-onset diabetes of the young, so it belongs in that differential, especially in those small for gestational age at birth; a 2024 report described a relapsed case moving to sulfonylurea with improved glycaemic control, cost-effectiveness and quality of life and fewer hypoglycaemic episodes. Recalled: the defining story is a baby who is markedly small for gestational age and develops hyperglycaemia with dehydration and failure to thrive in the first week, needing insulin, and whose diabetes then disappears over weeks to months — typically by about 3 to 18 months — leaving everybody to assume the problem has gone, which is why the relapse at puberty is so often missed; the commonest cause is overexpression of imprinted genes at the 6q24 locus, through paternal uniparental disomy of chromosome 6, paternal duplication, or maternal hypomethylation, with ZFP57 mutations causing a multilocus methylation defect; associated features that help are macroglossia in about a quarter and umbilical hernia, and ketoacidosis is usually absent despite high glucose, which is a clue against type 1 diabetes; the other major group is KCNJ11 or ABCC8 potassium channel mutations, which cause permanent rather than transient disease more often but can relapse and remit, and which respond dramatically to high-dose sulfonylurea — so every child diagnosed with diabetes under six months of age should have genetic testing regardless of how typical type 1 diabetes looks, since transferring from insulin to a sulfonylurea transforms daily life; practical management is insulin, usually by continuous subcutaneous infusion in the newborn because doses are tiny, while awaiting genetics, careful weaning as remission begins, then lifelong annual glucose or HbA1c screening with explicit written warning to the family about relapse in adolescence.",
age: "Newborns, children and adults", specs: ["endo","paeds","neo"],
keywords: ["transient neonatal diabetes","6q24","neonatal diabetes under six months","small for gestational age with hyperglycaemia","relapse at puberty","macroglossia umbilical hernia newborn diabetes","sulfonylurea transfer","kcnj11 abcc8"],
related: ["monogenic-diabetes-mody","type-1-diabetes-adult","idm-child","neonatal-hypoglycaemia","hyperinsulinism-congenital","inborn-errors-metabolism","genetic-counselling","devdelay-child","epilepsy-child","hypoglycaemia-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A baby born markedly small for gestational age who develops hyperglycaemia without ketoacidosis in the first week, needs insulin, and then comes off it within months has transient neonatal diabetes, usually from the imprinted 6q24 locus; about half to four-fifths relapse around puberty and are then misdiagnosed because nobody asks about the neonatal history, and every child diagnosed with diabetes under six months must have genetic testing, because potassium channel mutations respond to sulfonylurea instead of insulin.${r(1,2)}</p>
<div class="glance">
<div><h4>Baby</h4><p>Very small.</p></div>
<div><h4>Sugar</h4><p>High, no ketoacidosis.</p></div>
<div><h4>Goes</h4><p>Within months.</p></div>
<div><h4>Returns</h4><p>At puberty.</p></div>
<div><h4>Under 6 months</h4><p>Always test.</p></div>
<div><h4>Maybe</h4><p>Sulfonylurea.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, any baby diagnosed with diabetes in the first six months should be referred for genetic testing, however typical the picture looks — a child who can take ${dr("glipizide")} instead of insulin has a different life. Record the neonatal diagnosis clearly in the child's health book, since the relapse at puberty is otherwise labelled type 1 diabetes and treated with insulin for life ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare; 6q24 imprinting defects commonest, then potassium channel mutations (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Overexpression of imprinted 6q24 genes impairs fetal beta-cell development and insulin secretion; beta-cell mass recovers in infancy but reserve remains limited, so stress at puberty unmasks diabetes again.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Long-term durability of sulfonylurea after relapse.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Marked intrauterine growth restriction; hyperglycaemia and dehydration in the first week.</li><li>Macroglossia in about a quarter; umbilical hernia; ketoacidosis usually absent.</li><li>Remission by about 3–18 months; relapse around puberty in most.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Permanent neonatal diabetes", "Does not remit; often KCNJ11 or ABCC8"],["Type 1 diabetes", "Very rare under six months; autoantibodies"],["Stress hyperglycaemia", "Transient, with sepsis or steroids"],["Maturity-onset diabetes of the young", "Later onset; relapsed 6q24 disease mimics it"],["Wolcott–Rallison syndrome", "Neonatal diabetes with skeletal dysplasia and liver failure"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Glucose, ketones, blood gas; C-peptide and islet autoantibodies.</li><li>Genetic testing for 6q24 methylation defects, ZFP57, KCNJ11 and ABCC8 — in every child diagnosed under six months.</li><li>Annual glucose or HbA1c after remission.</li></ul>
` },

{ id: "staging", title: "Transient neonatal diabetes tool", html: `
<p>Enter birth weight centile, age and glucose: the tool guides testing and follow-up.</p>
<div class="calc" data-calc="tndmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Insulin, usually by continuous subcutaneous infusion in the newborn because doses are tiny.${r(1,2)}</li><li>Genetic testing in parallel; transfer to a sulfonylurea if a potassium channel mutation is found.</li><li>Wean insulin carefully as remission begins.</li><li>Lifelong annual screening, with explicit written warning to the family about relapse in adolescence.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Sulfonylureas work well after relapse in reported series, though some patients still need additional agents.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Adolescents with new diabetes: ask about the neonatal history before labelling type 1.</li><li>Families: recurrence risk depends on the mechanism — counsel accordingly.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Teenager with 'type 1' and a neonatal diabetes history", "Reconsider relapsed 6q24 disease; trial a sulfonylurea"],["Newborn needing tiny insulin doses", "Dilute insulin and use a pump"],["Remission declared", "Do not discharge from follow-up — relapse is common"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Dehydration and growth failure in infancy; missed relapse with chronic hyperglycaemia and unnecessary insulin.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual glucose or HbA1c lifelong, more often through adolescence.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hyperglycaemia in an infant under six months", [F.s("Glucose, ketones, C-peptide, autoantibodies; send genetics"), F.a, F.d("6q24 defect or potassium channel mutation found?"), F.b([["Yes", F.e("Transient neonatal diabetes: treat, plan remission and lifelong screening; consider sulfonylurea")], ["No", F.e("Other neonatal diabetes and secondary causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not testing genetically under six months", "Sulfonylurea-responsive disease treated with insulin", "Test every case"],["Discharging after remission", "Relapse missed at puberty", "Annual screening and a written warning"],["Not asking the neonatal history", "Relapse misclassified as type 1", "Ask in every young person with diabetes"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which locus is commonest?", "6q24.")}
${qa("Intern/MO", "When does relapse usually occur?", "Around puberty, median about 14 years.")}
${qa("Specialist", "Why test every infant diagnosed under six months?", "Potassium channel mutations respond to sulfonylurea instead of insulin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">6q24-related transient neonatal diabetes review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11482010" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Relapsing diabetes from activating KCNJ11 mutations (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/15718250/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Relapse rates and timing, sulfonylurea experience and its evidence gaps, misclassification", "<span class='warn'>Search summary</span>", "Reviews/series"],["Neonatal story and remission timing, imprinting mechanisms, associated features, testing rule", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tndmcalc"]], "qc")}
` }
]
});
