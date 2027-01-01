/* Glucocorticoid-remediable aldosteronism — NEW (batch N-445, 22 Dec 2026). Related: primary-aldosteronism, monogenic-hypertension, liddle-syndrome, stroke-adult, congenital-adrenal-hyperplasia, adrenal-insufficiency, ckd-adult, genetic-counselling, hypertrophic-cardiomyopathy, dilated-cardiomyopathy. Sources (search summaries): OMIM 103900 and GARD/NORD glucocorticoid-remediable aldosteronism (unequal crossover between CYP11B1 and CYP11B2 creating a hybrid gene with exons 1-4 of CYP11B1 and exons 5-9 of CYP11B2, placing aldosterone synthase under the ACTH-responsive promoter; autosomal dominant; glucocorticoid suppression of aldosterone with prednisone, dexamethasone or hydrocortisone as first-line therapy); Hypertens Res 2021 s41440-021-00685-3, PMC6834635, PMC4765375, PMC7082269, PMC49911 (increased risk of early haemorrhagic cerebrovascular events, intracranial aneurysm and haemorrhagic stroke; dexamethasone suppression test and chimeric gene testing for diagnosis). The proportion of families affected by intracranial bleeding and its timing, the frequency of normal potassium, urinary 18-hydroxycortisol and 18-oxocortisol, the principle of the lowest effective glucocorticoid dose and the harms of over-treatment, alternatives, and the duty to image and test relatives recalled, marked. Calculator: gracalc. */
registerPage({
id: "glucocorticoid-remediable-aldosteronism",
title: "Glucocorticoid-remediable aldosteronism",
subtitle: "Reviews and reference sources (via search summary): also called familial hyperaldosteronism type I, it comes from an unequal crossover between CYP11B1 and CYP11B2 that creates a hybrid gene, the chimeric gene encoding a fused protein consisting of the amino-terminal portion, exons 1 to 4, of CYP11B1 and the carboxyl-terminal part, exons 5 to 9, of CYP11B2, which places aldosterone synthase under the control of the ACTH-responsive CYP11B1 promoter so that expression becomes ACTH responsive, resulting in ACTH-induced aldosterone production; inheritance is autosomal dominant; because the hybrid gene responds to ACTH, suppressing ACTH with glucocorticoids lowers aldosterone output, and standard first-line therapy is a steroid such as prednisone, dexamethasone or hydrocortisone; patients are at higher risk of haemorrhagic stroke, the condition having been associated with increased risk for early haemorrhagic cerebrovascular events, with published reports of intracranial aneurysm and haemorrhagic stroke; the dexamethasone suppression test is one diagnostic approach, and testing for the chimeric gene is also used for confirmation. Recalled: the clinical importance is entirely about the cerebral haemorrhage — roughly a fifth of affected families have a member who suffered an intracranial bleed, often a ruptured aneurysm, frequently before the age of forty and sometimes in pregnancy, so identifying a family is an opportunity to prevent a catastrophic event rather than simply to control blood pressure; the picture is early-onset hypertension, often in childhood, with a strong dominant family history, normal or low potassium — and here too potassium is frequently NORMAL, which is why the condition is missed if hypokalaemia is used as the screening criterion — and a raised aldosterone with suppressed renin, indistinguishable from ordinary primary aldosteronism on standard screening; the distinguishing tests are genetic testing for the chimeric gene, which is definitive and now preferred, and raised urinary 18-hydroxycortisol and 18-oxocortisol, while the classic dexamethasone suppression test showing aldosterone falling to very low levels after a few days of treatment is a functional alternative; treatment is a small dose of a glucocorticoid at night, deliberately the lowest dose that controls blood pressure rather than a dose that suppresses the adrenal axis, because over-treatment causes iatrogenic Cushing syndrome and growth suppression in children, and spironolactone, eplerenone or amiloride are reasonable alternatives or additions; the other clinical duty is cerebral imaging to look for aneurysms in affected family members, and genetic testing of every first-degree relative.",
age: "Children, adolescents and adults", specs: ["endo","cardio","neph"],
keywords: ["glucocorticoid remediable aldosteronism","familial hyperaldosteronism type 1","cyp11b1 cyp11b2 chimeric gene","early hypertension with family history of brain haemorrhage","intracranial aneurysm screening","18-hydroxycortisol","dexamethasone suppression of aldosterone","normal potassium aldosteronism"],
related: ["primary-aldosteronism","monogenic-hypertension","liddle-syndrome","stroke-adult","congenital-adrenal-hyperplasia","adrenal-insufficiency","ckd-adult","genetic-counselling","hypertrophic-cardiomyopathy","dilated-cardiomyopathy"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Early-onset hypertension with a dominant family history, a raised aldosterone with suppressed renin and often a NORMAL potassium, in a family where someone had a brain haemorrhage before forty, is glucocorticoid-remediable aldosteronism; the chimeric CYP11B1/CYP11B2 gene makes aldosterone ACTH-driven, a small night-time glucocorticoid dose controls it, and the real work is aneurysm screening and testing every relative.${r(1,2)}</p>
<div class="glance">
<div><h4>Young</h4><p>Hypertension.</p></div>
<div><h4>Family</h4><p>Brain bleed.</p></div>
<div><h4>Potassium</h4><p>Often normal.</p></div>
<div><h4>Gene</h4><p>Chimeric.</p></div>
<div><h4>Treat</h4><p>Low-dose steroid.</p></div>
<div><h4>Screen</h4><p>Aneurysms.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask every young hypertensive patient whether a relative had a brain haemorrhage or died suddenly young — that history, with a high aldosterone and low renin, points here. Do not use hypokalaemia as the screening criterion, since potassium is often normal. Use the lowest ${dr("dexamethasone")} or ${dr("prednisolone")} dose that controls blood pressure, and consider ${dr("spironolactone")} as an alternative ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant form of familial hyperaldosteronism ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>A chimeric gene puts aldosterone synthase under ACTH control, so aldosterone rises and falls with ACTH rather than with renin and potassium.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether genetic or functional testing should come first.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypertension from childhood or early adult life; strong dominant family history.</li><li>Raised aldosterone with suppressed renin; potassium often normal.</li><li>Intracranial aneurysm and haemorrhagic stroke, often before forty and sometimes in pregnancy.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Sporadic primary aldosteronism", "No family history; not suppressed by dexamethasone"],["Liddle syndrome", "Aldosterone LOW as well as renin"],["Apparent mineralocorticoid excess", "Low aldosterone; abnormal cortisol metabolite ratio"],["Other familial hyperaldosteronism types", "Different genes; no chimeric gene"],["Renovascular hypertension", "Renin high"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Aldosterone to renin ratio; urinary 18-hydroxycortisol and 18-oxocortisol.</li><li>Genetic testing for the chimeric gene — definitive and now preferred.</li><li>Cerebral imaging for aneurysms; genetic testing of all first-degree relatives.</li></ul>
` },

{ id: "staging", title: "Glucocorticoid-remediable aldosteronism tool", html: `
<p>Enter aldosterone, renin, potassium and age: the tool guides testing, treatment and family screening.</p>
<div class="calc" data-calc="gracalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>A small glucocorticoid dose at night — the LOWEST that controls blood pressure.${r(1,2)}</li><li>Spironolactone, eplerenone or amiloride as an alternative or addition.</li><li>Cerebral imaging for aneurysms in affected family members.</li><li>Genetic testing of every first-degree relative, with treatment before damage occurs.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Over-treatment causes iatrogenic Cushing syndrome and growth suppression in children; the target is blood pressure control, not adrenal suppression.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth monitoring is essential on glucocorticoid treatment.</li><li>Pregnancy: haemorrhagic stroke risk rises; plan care with specialists.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal potassium", "Does not exclude it — screen with the aldosterone to renin ratio"],["Cushingoid on treatment", "Reduce to the lowest effective dose or switch to a mineralocorticoid antagonist"],["Newly diagnosed family", "Image for aneurysms and test every first-degree relative"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Intracranial haemorrhage, left ventricular hypertrophy, chronic kidney disease; iatrogenic Cushing syndrome from over-treatment.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly blood pressure, potassium and growth; periodic reassessment of cerebral imaging as advised.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Early hypertension with a family history of brain haemorrhage", [F.s("Aldosterone to renin ratio; urinary 18-oxocortisol; chimeric gene testing"), F.a, F.d("Chimeric CYP11B1/CYP11B2 gene present?"), F.b([["Yes", F.e("Glucocorticoid-remediable aldosteronism: low-dose glucocorticoid, aneurysm imaging, family testing")], ["No", F.e("Sporadic primary aldosteronism or other monogenic hypertension")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Screening only patients with hypokalaemia", "Most cases missed", "Use the aldosterone to renin ratio"],["Giving a full suppressive steroid dose", "Cushing syndrome and growth failure", "Titrate to blood pressure"],["Not screening the family", "Preventable fatal haemorrhage", "Test all first-degree relatives"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which two genes fuse?", "CYP11B1 and CYP11B2.")}
${qa("Intern/MO", "What drives aldosterone here?", "ACTH.")}
${qa("Specialist", "What is the most feared complication?", "Intracranial haemorrhage, often before forty.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">OMIM. Glucocorticoid-remediable aldosteronism (via search summary). <a href="https://ncbi.nlm.nih.gov/omim/103900" target="_blank" rel="noopener">OMIM</a></li>
<li id="ref-2">Familial hyperaldosteronism review (via search summary). <a href="https://www.nature.com/articles/s41440-021-00685-3.pdf" target="_blank" rel="noopener">Hypertension Research</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Chimeric gene mechanism, inheritance, glucocorticoid therapy, stroke association, diagnostic tests", "<span class='warn'>Search summary</span>", "OMIM/reviews"],["Proportion of families with bleeding, normal potassium, urinary metabolites, dosing principle", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "gracalc"]], "qc")}
` }
]
});
