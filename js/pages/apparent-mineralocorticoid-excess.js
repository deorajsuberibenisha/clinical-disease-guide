/* Apparent mineralocorticoid excess — NEW (batch N-447, 22 Dec 2026). Related: monogenic-hypertension, liddle-syndrome, primary-aldosteronism, glucocorticoid-remediable-aldosteronism, ckd-adult, stroke-adult, left-ventricular-hypertrophy, congenital-adrenal-hyperplasia, genetic-counselling, intellectual-disability-adult. Sources (search summaries): J Transl Med 2022 comprehensive overview of molecular genetics (PMC9632093, 10.1186/s12967-022-03698-9 — rare autosomal recessive monogenic hypertension with juvenile resistant low-renin hypertension, marked hypokalaemic alkalosis, low aldosterone and high cortisol to cortisone ratios; 11-beta-hydroxysteroid dehydrogenase type 2 defect; liquorice and glycyrrhetinic acid as an acquired cause; the cortisol to cortisone ratio as the key clue; non-classic form with high urinary ratio and low cortisone; spironolactone blocking mineralocorticoid receptors and amiloride blocking the epithelial sodium channel; salt-limited diet for classic and non-classic disease; unclear long-term outcome in non-classic disease); PubMed 16980198, 11780688, 9683905. The receptor-protection concept, the paediatric presentation with its complications and low birth weight, the value of a liquorice and product history, and the fuller treatment approach including dexamethasone and transplantation recalled, marked. Calculator: amecalc. */
registerPage({
id: "apparent-mineralocorticoid-excess",
title: "Apparent mineralocorticoid excess",
subtitle: "Reviews (via search summary): this is a rare autosomal recessive form of monogenic hypertension typically marked by juvenile resistant low-renin hypertension, marked hypokalaemic alkalosis, low aldosterone levels and high ratios of cortisol to cortisone; the defect is in 11-beta-hydroxysteroid dehydrogenase type 2, which normally converts cortisol to cortisone, and absent or decreased activity results in cortisol-mediated hypermineralocorticoid hypertension, while liquorice is a well-known acquired cause because glycyrrhetinic acid, its active constituent, inhibits the same enzyme; the cortisol-to-cortisone ratio is the key biochemical clue, and unlike primary aldosteronism the condition displays low aldosterone levels in the presence of a high serum or urinary cortisol to cortisone ratio, with the non-classic form mainly characterised by a high urinary cortisol to cortisone ratio and low cortisone level; on treatment, the mineralocorticoid receptor blocker spironolactone could block the hyperactivation of mineralocorticoid receptors while amiloride blocks the epithelial sodium channel, and since this is a kind of salt-sensitive hypertension a salt-limited diet is necessary for both classic and non-classic patients, although details on dosing, comparative efficacy and long-term outcomes were not found and the long-term outcome in non-classic patients remains unclear. Recalled: the concept that makes the condition understandable is that the mineralocorticoid receptor cannot tell cortisol from aldosterone, and is normally protected by an enzyme in the kidney that destroys cortisol locally; when that enzyme fails, the patient's own cortisol, present at far higher concentrations than aldosterone, floods the receptor, so the picture is severe mineralocorticoid hypertension with an aldosterone level that is low rather than high, which is exactly what confuses clinicians screening for primary aldosteronism; the classic presentation is a child, often from a consanguineous family, with failure to thrive, polyuria and polydipsia from hypokalaemic nephropathy, severe hypertension frequently complicated by left ventricular hypertrophy, retinopathy, stroke and nephrocalcinosis before adolescence, and a low birth weight; the single most useful practical point is that the same syndrome is produced by liquorice, by carbenoxolone and by chewing tobacco products containing liquorice, so a dietary and product history costs nothing and explains many cases in adults; treatment is a low-salt diet with spironolactone or eplerenone, with amiloride added or substituted, potassium replacement and careful attention to renal function, while dexamethasone to suppress endogenous cortisol is a second-line option and renal transplantation cures the defect because the enzyme deficiency is renal.",
age: "Children, adolescents and adults", specs: ["neph","endo","cardio"],
keywords: ["apparent mineralocorticoid excess","hsd11b2","high cortisol to cortisone ratio","low renin low aldosterone hypertension","liquorice induced hypertension","hypokalaemic alkalosis in a child","nephrocalcinosis with hypertension","salt sensitive monogenic hypertension"],
related: ["monogenic-hypertension","liddle-syndrome","primary-aldosteronism","glucocorticoid-remediable-aldosteronism","ckd-adult","stroke-adult","left-ventricular-hypertrophy","congenital-adrenal-hyperplasia","genetic-counselling","intellectual-disability-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Severe hypertension with hypokalaemic alkalosis in a child, with renin AND aldosterone both low and a high cortisol-to-cortisone ratio, is apparent mineralocorticoid excess — the kidney has lost the enzyme that normally destroys cortisol, so the patient's own cortisol floods the mineralocorticoid receptor; the same picture is produced by liquorice, so a dietary and product history costs nothing.${r(1,2)}</p>
<div class="glance">
<div><h4>Renin</h4><p>Low.</p></div>
<div><h4>Aldosterone</h4><p>Low too.</p></div>
<div><h4>Culprit</h4><p>Cortisol.</p></div>
<div><h4>Ratio</h4><p>Cortisol:cortisone.</p></div>
<div><h4>Ask</h4><p>About liquorice.</p></div>
<div><h4>Treat</h4><p>Spironolactone.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, ask every young hypertensive patient with a low potassium about liquorice, chewing tobacco products containing liquorice and carbenoxolone — the acquired form is far commoner than the genetic one and stops when the product stops. Where both renin and aldosterone are low in a child, send a urinary cortisol to cortisone ratio and treat with a low-salt diet and ${dr("spironolactone")} ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal recessive; an acquired form from liquorice is commoner (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>The mineralocorticoid receptor cannot distinguish cortisol from aldosterone and is normally protected by renal 11-beta-hydroxysteroid dehydrogenase type 2; when this fails, cortisol, present at far higher concentrations, activates the receptor.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Long-term outcome of the non-classic form.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Severe, often resistant hypertension from childhood, with low birth weight.</li><li>Hypokalaemic metabolic alkalosis; polyuria and polydipsia from hypokalaemic nephropathy; failure to thrive.</li><li>Left ventricular hypertrophy, retinopathy, stroke and nephrocalcinosis, sometimes before adolescence.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Liddle syndrome", "Low cortisol to cortisone ratio; does not respond to spironolactone"],["Primary aldosteronism", "Aldosterone HIGH"],["Glucocorticoid-remediable aldosteronism", "Aldosterone high; suppressed by dexamethasone"],["Liquorice or carbenoxolone ingestion", "Same biochemistry; history of exposure"],["Cushing syndrome", "Cortisol excess with typical clinical features"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma renin and aldosterone, both low; potassium and bicarbonate.</li><li>Urinary or serum cortisol to cortisone ratio — the key test.</li><li>HSD11B2 sequencing; renal ultrasound for nephrocalcinosis; echocardiogram and fundoscopy.</li></ul>
` },

{ id: "staging", title: "Apparent mineralocorticoid excess tool", html: `
<p>Enter potassium, renin, aldosterone and the cortisol-to-cortisone ratio: the tool separates the causes and guides treatment.</p>
<div class="calc" data-calc="amecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Low-salt diet — this is salt-sensitive hypertension.${r(1,2)}</li><li>${dr("spironolactone")} or eplerenone to block the mineralocorticoid receptor; amiloride added or substituted.</li><li>Potassium replacement; monitor renal function and nephrocalcinosis.</li><li>${dr("dexamethasone")} to suppress endogenous cortisol as a second-line option; stop any liquorice-containing product.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Renal transplantation corrects the defect, since the enzyme deficiency is renal.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: end-organ damage can appear before adolescence — treat vigorously.</li><li>Adults with the non-classic form: long-term outcome is unclear; follow closely.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Screening suggests primary aldosteronism but aldosterone is low", "Send the cortisol to cortisone ratio"],["Hypertension improving after stopping a product", "Confirms the acquired form"],["Resistant despite spironolactone", "Add amiloride and consider dexamethasone"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, left ventricular hypertrophy, nephrocalcinosis, chronic kidney disease, retinopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>3-6-monthly blood pressure, potassium and renal function; annual cardiac and eye assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Child or young adult with hypertension and hypokalaemic alkalosis", [F.s("Renin, aldosterone, and urinary cortisol to cortisone ratio; ask about liquorice"), F.a, F.d("Both renin and aldosterone low with a HIGH cortisol to cortisone ratio?"), F.b([["Yes", F.e("Apparent mineralocorticoid excess: low-salt diet, spironolactone, potassium, HSD11B2 testing")], ["No", F.e("Liddle syndrome, primary aldosteronism or other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping at a low aldosterone", "Diagnosis missed", "Send the cortisol to cortisone ratio"],["Not asking about liquorice", "Reversible cause missed", "Take a dietary and product history"],["Under-treating a child", "Stroke and nephrocalcinosis before adolescence", "Treat vigorously and monitor end organs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Which enzyme is deficient?", "11-beta-hydroxysteroid dehydrogenase type 2.")}
${qa("Intern/MO", "Which hormone activates the receptor here?", "Cortisol.")}
${qa("Specialist", "Which acquired exposure causes the same picture?", "Liquorice, through glycyrrhetinic acid.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Apparent mineralocorticoid excess: comprehensive overview of molecular genetics (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9632093/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">11-beta-hydroxysteroid dehydrogenase in apparent mineralocorticoid excess (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/11780688/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Biochemical pattern and enzyme defect, liquorice as a cause, cortisol to cortisone ratio, drug options and salt restriction", "<span class='warn'>Search summary</span>", "2022 review"],["Receptor-protection concept, paediatric presentation and complications, fuller treatment including transplantation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "amecalc"]], "qc")}
` }
]
});
