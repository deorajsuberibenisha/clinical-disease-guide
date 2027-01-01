/* Insulin autoimmune syndrome — NEW (batch N-460, 22 Dec 2026). Related: hypoglycaemia-adult, insulinoma, hypoglycaemia-unawareness, hypoglycaemic-agent-overdose, thyroid-adult, multiple-endocrine-neoplasia, insulin-therapy-adult, zollinger-ellison-syndrome, hyperinsulinism-congenital, neuroendocrine-tumours. Sources (search summaries): PMC6174196 and PMC7354712 (hyperinsulinaemic hypoglycaemia with high insulin autoantibodies and no prior insulin exposure; Hirata's 1970 description; methimazole and alpha-lipoic acid as commonest triggers with alpha-lipoic acid recognised in Japan in 2003; onset a few weeks after sulfhydryl-containing drugs; a case beginning a week after stopping alpha-lipoic acid); PMC11438554 case report (methimazole during treatment for thyroid storm as a risk factor); JAFES single-centre series (2-hourly complex carbohydrate meals with acarbose and withdrawal of alpha-lipoic acid); case series listing corticosteroids, rituximab, azathioprine, cyclophosphamide and plasmapheresis for severe cases and noting self-resolution in many, distinguishing it from late dumping syndrome and from insulinoma and type B insulin resistance, with postprandial rather than fasting hypoglycaemia. Sources are case reports and small series, not trials. The imperative not to operate and to ask about drugs first, the biochemical signature and the hyperglycaemia-then-hypoglycaemia pattern, the specific drugs including over-the-counter alpha-lipoic acid, the conservative management and good prognosis, and the HLA association explaining East Asian predominance recalled, marked. Calculator: iascalc. */
registerPage({
id: "insulin-autoimmune-syndrome",
title: "Insulin autoimmune syndrome",
subtitle: "Case reports and series (via search summary): the syndrome involves hyperinsulinaemic hypoglycaemia, high insulin autoantibody levels and NO prior insulin exposure, and was first described by Yukimasa Hirata in 1970; methimazole and alpha-lipoic acid are the most commonly reported drug triggers, alpha-lipoic acid first recognised as a potential cause in Japan in 2003, and one case report describes the syndrome in a patient treated for thyroid storm, noting that methimazole use is a risk factor; a review notes that in most cases the syndrome appears a few weeks after taking drugs containing a sulfhydryl group, and in one case symptoms began a week after discontinuation of alpha-lipoic acid, so stopping the drug does not always stop the episodes immediately; a single-centre series reported a patient started on 2-hourly frequent complex carbohydrate meals along with acarbose, with alpha-lipoic acid stopped, and a case series lists dietary management and acarbose first with corticosteroids, rituximab, azathioprine, cyclophosphamide and plasmapheresis for more severe cases, noting that the syndrome is self-resolving in many cases, which distinguishes it from late dumping syndrome; it must be distinguished from insulinoma and from type B insulin resistance, hypoglycaemia here being typically POSTPRANDIAL whereas insulinoma hypoglycaemia tends to be fasting; the sources are mostly case reports and small case series, so management advice is not trial-based. Recalled: the reason this diagnosis matters out of all proportion to its rarity is that it is the one cause of hyperinsulinaemic hypoglycaemia that must not be operated on, and patients have had pancreatic surgery or partial pancreatectomy for a presumed insulinoma that was never there, so in any patient with hypoglycaemia and a high insulin the question to ask before imaging is what DRUGS they are taking; the biochemical signature that gives it away is an insulin level that is absurdly high, often far higher than any insulinoma produces, with a C-peptide that is raised but out of proportion to the insulin, and the explanation is that antibodies bind insulin after meals and then release it unpredictably, which both inflates the measured total insulin and causes the characteristic pattern of postprandial HYPERGLYCAEMIA followed hours later by hypoglycaemia; the drugs to ask about are those containing a sulfhydryl group, above all carbimazole or methimazole given for thyrotoxicosis and alpha-lipoic acid taken as a supplement for neuropathy or as a slimming aid, which is widely available without prescription and is therefore not volunteered unless asked about by name; the management is conservative and the prognosis good — stop the drug, give small frequent low-glycaemic-index meals, add acarbose to blunt the postprandial glucose surge, and reserve corticosteroids and immunosuppression for the severe or persistent — with most cases remitting within weeks to months; and the association with particular HLA types explains why the condition is reported far more often in Japanese and other East Asian populations, which is worth knowing where a patient of such background presents.",
age: "Adults", specs: ["endo","medicine"],
keywords: ["insulin autoimmune syndrome","hirata disease","postprandial hypoglycaemia","absurdly high insulin","ask about alpha-lipoic acid and carbimazole","sulfhydryl drugs","do not operate","acarbose and small frequent meals"],
related: ["hypoglycaemia-adult","insulinoma","hypoglycaemia-unawareness","hypoglycaemic-agent-overdose","thyroid-adult","multiple-endocrine-neoplasia","insulin-therapy-adult","zollinger-ellison-syndrome","hyperinsulinism-congenital","neuroendocrine-tumours"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">The one cause of hyperinsulinaemic hypoglycaemia that must NOT be operated on. Before imaging the pancreas, ask what drugs the patient takes — carbimazole or methimazole, and alpha-lipoic acid bought without prescription. The insulin is absurdly high, higher than any insulinoma, and the pattern is postprandial HYPERGLYCAEMIA followed hours later by hypoglycaemia.${r(1,2)}</p>
<div class="glance">
<div><h4>Ask</h4><p>Which drugs?</p></div>
<div><h4>Insulin</h4><p>Absurdly high.</p></div>
<div><h4>Timing</h4><p>After meals.</p></div>
<div><h4>Never</h4><p>Operate.</p></div>
<div><h4>Give</h4><p>Acarbose, meals.</p></div>
<div><h4>Outlook</h4><p>Remits.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask by name about alpha-lipoic acid, which is sold as a supplement for neuropathy and for weight loss and is not volunteered, and about carbimazole given for thyrotoxicosis. A patient with hypoglycaemia and a very high insulin on either of these needs the drug stopped and small frequent meals, not pancreatic imaging or surgery. Most remit within weeks to months ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Insulin autoantibodies causing hypoglycaemia without prior insulin exposure ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Antibodies bind insulin after meals and release it unpredictably, inflating measured total insulin and producing postprandial hyperglycaemia followed by hypoglycaemia; particular HLA types confer susceptibility.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Management rests on case reports and small series, not trials.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>POSTPRANDIAL hypoglycaemia, often hours after a meal, sometimes preceded by hyperglycaemia.</li><li>No prior insulin exposure; recent use of a sulfhydryl-containing drug, typically methimazole or carbimazole, or alpha-lipoic acid.</li><li>Very high insulin with a raised but disproportionate C-peptide, and positive insulin autoantibodies.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Insulinoma", "FASTING hypoglycaemia; insulin high but not extreme; no antibodies"],["Exogenous insulin administration", "C-peptide SUPPRESSED"],["Sulphonylurea use", "Drug screen positive; C-peptide raised"],["Late dumping syndrome", "Gastric surgery; does not self-resolve in the same way"],["Type B insulin resistance", "Insulin receptor antibodies; often hyperglycaemia and acanthosis"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Paired glucose, insulin and C-peptide during a symptomatic episode; insulin autoantibodies.</li><li>Sulphonylurea screen; HLA typing where available.</li><li>Resist pancreatic imaging until the drug history and antibodies are known.</li></ul>
` },

{ id: "staging", title: "Insulin autoimmune tool", html: `
<p>Enter glucose, insulin and C-peptide and note the drugs: the tool separates it from insulinoma.</p>
<div class="calc" data-calc="iascalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>STOP the causative drug; note that episodes may continue for a week or more afterwards.${r(1,2)}</li><li>Small frequent low-glycaemic-index meals, described as 2-hourly complex carbohydrate meals in one series.</li><li>Acarbose to blunt the postprandial glucose surge.</li><li>${dr("prednisolone")} or other immunosuppression including ${dr("azathioprine")}, rituximab, cyclophosphamide or plasmapheresis for severe or persistent disease; most cases remit within weeks to months.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("dextrose")} for acute hypoglycaemia; review every supplement the patient takes.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Patients of Japanese or other East Asian background: reported far more often, reflecting HLA associations.</li><li>Patients on carbimazole for thyrotoxicosis: a recognised trigger.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Pancreatic surgery being planned", "Stop and check insulin autoantibodies first"],["Episodes continue after stopping the drug", "Expected — continue dietary measures"],["Insulin far higher than expected", "That itself suggests antibodies, not a tumour"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Severe or recurrent hypoglycaemia, seizures, unnecessary pancreatic surgery, complications of immunosuppression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Monitor symptoms and glucose; recheck antibodies; document the drug as a cause.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hyperinsulinaemic hypoglycaemia", [F.s("Take a full drug and supplement history; measure paired glucose, insulin and C-peptide and insulin autoantibodies; screen for sulphonylureas"), F.a, F.d("Postprandial hypoglycaemia with very high insulin and positive antibodies?"), F.b([["Yes", F.e("Insulin autoimmune syndrome: stop the drug, small frequent meals, acarbose, immunosuppression if severe")], ["No", F.e("Investigate for insulinoma or another cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Imaging the pancreas first", "Leads to needless surgery", "Take the drug history and check antibodies"],["Not asking about supplements", "Alpha-lipoic acid is not volunteered", "Ask by name"],["Expecting fasting hypoglycaemia", "The pattern is postprandial", "Time the episodes to meals"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "When does the hypoglycaemia occur?", "After meals, not fasting.")}
${qa("Intern/MO", "Which two drugs are classic triggers?", "Methimazole or carbimazole, and alpha-lipoic acid.")}
${qa("Specialist", "Why is the insulin so high?", "Antibodies bind and release insulin, inflating the measured total.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Insulin autoimmune syndrome: review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6174196" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Insulin autoimmune syndrome caused by methimazole (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11438554/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definition and Hirata's description, drug triggers and sulfhydryl association, delayed onset after stopping, dietary and acarbose management, immunosuppressive options, self-resolution, postprandial versus fasting distinction", "<span class='warn'>Search summary</span>", "Case reports/series"],["Imperative not to operate, biochemical signature and glucose pattern, over-the-counter alpha-lipoic acid, conservative management and prognosis, HLA and East Asian predominance", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "iascalc"]], "qc")}
` }
]
});
