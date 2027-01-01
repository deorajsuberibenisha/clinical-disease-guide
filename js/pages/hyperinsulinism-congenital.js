/* Congenital hyperinsulinism — NEW (batch N-442, 22 Dec 2026). Related: neonatal-hypoglycaemia, hypoglycaemia-adult, idm-child, insulinoma, monogenic-diabetes-mody, inborn-errors-metabolism, devdelay-child, epilepsy-child, cerebral-palsy, genetic-counselling. Sources (search summaries): De Leon DD et al. International guidelines for the diagnosis and management of hyperinsulinism, Horm Res Paediatr 2024;97(3):279–298 (PMC10646160, 10.1159/000531766 — committee of 17 including 13 paediatric endocrinologists; diagnosis from metabolic fuels beta-hydroxybutyrate and free fatty acids and hormones measured at a time of hypoglycaemia; high-sensitivity insulin assay; provocative tests with glucose, leucine or protein not useful for diagnosis but may define subtype; evaluation for multi-system syndromes; screening for insulinoma when onset is after age 2); UK national consensus, Front Endocrinol 2023;14:1231043 (diagnosis, feeding, medications, surgery, discharge planning); PMC10330427 (assessing diazoxide responsiveness as the next step). The suppressed-ketone signature, the glucagon test and glucose infusion rate thresholds, the reason for urgency and the target glucose, the genotype–responsiveness relationship, the focal form and 18F-DOPA PET, and the stepwise medical and surgical treatments recalled, marked. Calculator: chicalc. */
registerPage({
id: "hyperinsulinism-congenital",
title: "Congenital hyperinsulinism",
subtitle: "International consensus guideline 2024 and national consensus (via search summary): the guideline by De Leon and colleagues, published in Hormone Research in Paediatrics 2024;97(3):279–298, was written by a committee of 17 members including 13 paediatric endocrinologists and is intended to help specialists, general paediatricians and neonatologists make early diagnoses; it recommends making a specific diagnosis based on measurements, at a time of hypoglycaemia, of metabolic fuels — beta-hydroxybutyrate and free fatty acids — and hormones, that insulin be measured using a high-sensitivity assay, and that provocative stimulation tests with glucose, leucine or protein are not useful for establishing the diagnosis although they may help define the subtype; infants should be evaluated for multi-system syndromes, and all children whose hyperinsulinism occurs after the age of 2 years should be screened for insulinoma; a UK national consensus published in Frontiers in Endocrinology in 2023 covers diagnosis, feeding, medications, surgery and discharge planning, and a 2023 review notes that after the diagnosis has been made the next step is to assess whether diazoxide is effective. Recalled: the defining biochemical signature is hypoglycaemia with inappropriately suppressed ketones and free fatty acids — a baby whose blood glucose is low but whose beta-hydroxybutyrate is also low is hyperinsulinaemic until proved otherwise, and the glucagon test, in which glucose rises by more than about 1.7 mmol/L after intramuscular glucagon given during hypoglycaemia, supports it at the bedside; the glucose infusion rate needed to maintain normoglycaemia is the other practical marker, with a requirement above about 8 mg/kg/min in a newborn strongly suggesting the diagnosis; the brain injury risk is the reason for urgency — prolonged or recurrent hypoglycaemia without ketones starves the brain of both fuels and causes permanent damage, so glucose must be kept above 3.5 mmol/L at all times rather than merely \"in range\"; the commonest genetic cause is an ABCC8 or KCNJ11 mutation affecting the potassium channel, which is typically diazoxide-unresponsive, while other forms including GLUD1 hyperammonaemia-hyperinsulinism, HNF4A and HADH disease usually respond; the focal form, from a paternal mutation with loss of heterozygosity, is curable by removing a small lesion localised on 18F-DOPA PET, which is why genetics and imaging are urgent rather than academic; management is continuous feeds and intravenous glucose through a central line, diazoxide with chlorothiazide as first-line drug therapy, octreotide or long-acting somatostatin analogues second line, glucagon infusion as a bridge, and surgery for focal disease or medically unresponsive diffuse disease, with near-total pancreatectomy leaving diabetes in many.",
age: "Newborns, infants and children", specs: ["endo","paeds","neo"],
keywords: ["congenital hyperinsulinism","hypoglycaemia without ketones","low beta-hydroxybutyrate with low glucose","high glucose infusion rate newborn","abcc8 kcnj11","diazoxide unresponsive","18f-dopa pet focal lesion","glucagon test neonate"],
related: ["neonatal-hypoglycaemia","hypoglycaemia-adult","idm-child","insulinoma","monogenic-diabetes-mody","inborn-errors-metabolism","devdelay-child","epilepsy-child","cerebral-palsy","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A newborn with hypoglycaemia whose ketones are low rather than high, who needs more than about 8 mg/kg/min of glucose to stay normal, has congenital hyperinsulinism; the absence of ketones means the brain has no alternative fuel, so glucose must be kept above 3.5 mmol/L at all times, and urgent genetics with 18F-DOPA PET matters because a focal lesion is curable by removing a few grams of pancreas.${r(1,2)}</p>
<div class="glance">
<div><h4>Glucose</h4><p>Low.</p></div>
<div><h4>Ketones</h4><p>Low too.</p></div>
<div><h4>Need</h4><p>&gt;8 mg/kg/min.</p></div>
<div><h4>Brain</h4><p>No spare fuel.</p></div>
<div><h4>Focal</h4><p>Curable.</p></div>
<div><h4>First</h4><p>Diazoxide.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, measure ketones at the same time as the glucose in any baby with persistent hypoglycaemia — low glucose with low ketones is the finding that changes everything, and a bedside ketone meter is enough. Secure central venous access early if high glucose infusion rates are needed, keep glucose above 3.5 mmol/L, and refer for genetics and imaging, since the focal form is surgically curable ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>The commonest cause of persistent hypoglycaemia in infancy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Unregulated insulin secretion suppresses both glucose production and ketogenesis, removing the brain's alternative fuel as well as its glucose.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of surgery in diffuse disease.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Persistent hypoglycaemia from the first days, often macrosomic at birth.</li><li>Jitteriness, poor feeding, apnoea, seizures; high glucose requirement.</li><li>Syndromic forms; later-onset disease raising the question of insulinoma.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Fatty acid oxidation defect", "Hypoketotic hypoglycaemia with abnormal acylcarnitines"],["Glycogen storage disease", "Hepatomegaly, lactic acidosis, ketosis"],["Cortisol or growth hormone deficiency", "Low cortisol or growth hormone on the critical sample"],["Insulinoma", "Onset after 2 years; localise with imaging"],["Infant of a diabetic mother", "Transient, resolves in days"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Critical sample at the time of hypoglycaemia: beta-hydroxybutyrate, free fatty acids, insulin by high-sensitivity assay, cortisol, growth hormone, ammonia, acylcarnitines.</li><li>Glucagon response test; glucose infusion rate.</li><li>ABCC8, KCNJ11 and wider gene panel; 18F-DOPA PET where focal disease is possible.</li></ul>
` },

{ id: "staging", title: "Congenital hyperinsulinism tool", html: `
<p>Enter glucose, ketones and glucose infusion rate: the tool supports the diagnosis and treatment steps.</p>
<div class="calc" data-calc="chicalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Keep glucose above 3.5 mmol/L with continuous feeds and intravenous ${dr("dextrose")} through central access.${r(1,2)}</li><li>Diazoxide with chlorothiazide first; assess responsiveness early.</li><li>${dr("octreotide")} or a long-acting somatostatin analogue second line; ${dr("glucagon")} infusion as a bridge.</li><li>Surgery for focal disease — potentially curative — or for unresponsive diffuse disease.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>ABCC8 and KCNJ11 disease is usually diazoxide-unresponsive; GLUD1, HNF4A and HADH disease usually responds.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Syndromic infants: assess for Beckwith–Wiedemann and other multi-system syndromes.</li><li>Onset after 2 years: screen for insulinoma.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Glucose 3.0 mmol/L but 'asymptomatic'", "Not acceptable here — without ketones the brain is starving"],["Diazoxide failing", "Assess for focal disease with genetics and PET; move to octreotide"],["After near-total pancreatectomy", "Expect diabetes and exocrine insufficiency; plan follow-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Permanent brain injury, epilepsy, developmental delay, diabetes after surgery.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Frequent glucose profiles and developmental review; lifelong endocrine follow-up after surgery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Persistent neonatal hypoglycaemia", [F.s("Critical sample with ketones and free fatty acids; glucose infusion rate"), F.a, F.d("Low ketones and free fatty acids with high glucose requirement?"), F.b([["Yes", F.e("Congenital hyperinsulinism: keep glucose >3.5, diazoxide trial, genetics and PET")], ["No", F.e("Other causes of hypoglycaemia")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Not measuring ketones", "Diagnosis missed", "Take the critical sample during hypoglycaemia"],["Accepting glucose just above 2.6 mmol/L", "Brain injury", "Target above 3.5 mmol/L"],["Delaying genetics and PET", "A curable focal lesion missed", "Refer early"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What happens to ketones?", "They are inappropriately low.")}
${qa("Intern/MO", "Which glucose infusion rate suggests it?", "Above about 8 mg/kg/min in a newborn.")}
${qa("Specialist", "Which form is curable by surgery?", "Focal disease, localised on 18F-DOPA PET.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">International guidelines for the diagnosis and management of hyperinsulinism, 2024 (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10646160" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">UK national consensus on congenital hyperinsulinism (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/fendo.2023.1231043" target="_blank" rel="noopener">Frontiers</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guideline recommendations on diagnosis, assays, provocative tests and insulinoma screening", "<span class='warn'>Search summary</span>", "2024 consensus"],["Ketone signature, glucagon test and infusion rate, genotype–responsiveness, focal disease", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "chicalc"]], "qc")}
` }
]
});
