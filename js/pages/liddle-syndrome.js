/* Liddle syndrome — NEW (batch N-445, 22 Dec 2026). Related: monogenic-hypertension, primary-aldosteronism, ckd-adult, stroke-adult, congenital-adrenal-hyperplasia, glucocorticoid-remediable-aldosteronism, adrenal-insufficiency, genetic-counselling, intellectual-disability-adult, pericardial-effusion. Sources (search summaries): MSD/Merck Manuals professional, Liddle syndrome (resemblance to primary aldosteronism with LOW renin and LOW aldosterone; presentation under 35 years with hypertension, hypokalaemia and metabolic alkalosis; urine sodium below 20 mmol/L with low renin and aldosterone and response to empiric treatment as sufficient confirmation; genetic testing for definitive diagnosis; amiloride and triamterene effective, spironolactone ineffective); Enslow et al., Integr Blood Press Control 2019 (mutations in epithelial sodium channel subunits); PMC6731958 and 10.3390/ijms19030812 (proband distinguished by lack of response to mineralocorticoid synthesis inhibitors and receptor blockers with response to channel blockers). The genes and the PY motif mechanism, autosomal dominant inheritance with early stroke in the family, the clinical trigger, the pitfall of normal potassium in a minority, curability with lifelong treatment and family testing, and the effect of transplantation recalled, marked. Calculator: liddlecalc. */
registerPage({
id: "liddle-syndrome",
title: "Liddle syndrome",
subtitle: "Reviews and reference sources (via search summary): Liddle syndrome resembles primary aldosteronism but both plasma renin and aldosterone levels are low, and patients present at age under 35 years with hypertension and symptoms and signs of hypokalaemia and metabolic alkalosis; low urine sodium below 20 mmol/L, low plasma renin and aldosterone levels, and response to empiric treatment usually are considered sufficient to confirm the diagnosis, while definitive diagnosis can be achieved through genetic testing; the condition is caused by mutations to subunits of the epithelial sodium channel; potassium-sparing diuretics such as amiloride and triamterene reduce channel activity, and spironolactone is ineffective; a reported proband was distinguished from provisional primary hyperaldosteronism by lack of response to mineralocorticoid synthesis inhibitors and receptor blockers and response to the channel blockers triamterene and amiloride. Recalled: the single fact that decides management is that the channel is stuck open independently of aldosterone, so the drug that every clinician reaches for in a young hypertensive with low potassium — spironolactone — does nothing, while amiloride at modest dose often normalises blood pressure and potassium completely; the genes are SCNN1B and SCNN1G, encoding the beta and gamma subunits, with mutations that disrupt the PY motif so the channel is not retrieved from the membrane, and inheritance is autosomal dominant with a strong family history of early hypertension, early stroke and sudden death; the practical trigger for thinking of it is a young person, often a teenager, with hypertension that is difficult to control on standard drugs, a low or low-normal potassium, a metabolic alkalosis and a suppressed renin, especially where a parent or sibling had a stroke in their thirties or forties; a crucial pitfall is that potassium is normal in a substantial minority, so normal potassium does not exclude it and the renin and aldosterone pattern matters more; the condition is one of the genuinely curable causes of hypertension — a low-salt diet with amiloride or triamterene, lifelong, prevents the stroke and renal failure that otherwise follow, and family members should be tested and treated before damage occurs; transplantation cures the renal lesion, since the defect is in the kidney, which is of interest when a patient has already reached end-stage disease.",
age: "Children, adolescents and adults", specs: ["neph","cardio","medicine"],
keywords: ["liddle syndrome","scnn1b scnn1g","epithelial sodium channel","hypertension with low renin and low aldosterone","young hypertension with hypokalaemia","spironolactone does not work","amiloride triamterene","curable hypertension"],
related: ["monogenic-hypertension","primary-aldosteronism","ckd-adult","stroke-adult","congenital-adrenal-hyperplasia","glucocorticoid-remediable-aldosteronism","adrenal-insufficiency","genetic-counselling","intellectual-disability-adult","pericardial-effusion"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A teenager or young adult with hypertension that resists standard drugs, a low or low-normal potassium, a metabolic alkalosis and BOTH renin and aldosterone suppressed has Liddle syndrome; spironolactone does nothing because the sodium channel is stuck open independently of aldosterone, while amiloride or triamterene often normalises everything — and the family needs testing, because early stroke runs through these families.${r(1,2)}</p>
<div class="glance">
<div><h4>Young</h4><p>Hypertensive.</p></div>
<div><h4>Both low</h4><p>Renin, aldosterone.</p></div>
<div><h4>Spiro</h4><p>Useless.</p></div>
<div><h4>Amiloride</h4><p>Works.</p></div>
<div><h4>Family</h4><p>Early stroke.</p></div>
<div><h4>Potassium</h4><p>May be normal.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, measure renin and aldosterone together in any young person with resistant hypertension — BOTH being low points here rather than to primary aldosteronism. ${dr("spironolactone")} will not work. Amiloride is the treatment; where it is unavailable, triamterene serves the same purpose. Test and treat first-degree relatives, because stroke in the thirties is the usual family history ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare autosomal dominant tubular disorder; a curable cause of hypertension ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Mutations in the PY motif of the beta or gamma subunit prevent retrieval of the epithelial sodium channel from the collecting duct membrane, so sodium reabsorption and potassium loss continue regardless of aldosterone.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>How often potassium is normal at presentation.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Hypertension before age 35, often resistant to standard treatment.</li><li>Hypokalaemia with metabolic alkalosis — but potassium is normal in a substantial minority.</li><li>Family history of early hypertension, stroke and sudden death.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Primary aldosteronism", "Aldosterone HIGH with low renin; responds to spironolactone"],["Apparent mineralocorticoid excess", "Abnormal cortisol to cortisone ratio; responds to spironolactone"],["Glucocorticoid-remediable aldosteronism", "Aldosterone high; suppressed by dexamethasone"],["Renal artery stenosis", "Renin HIGH"],["Liquorice or carbenoxolone use", "History of ingestion"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Plasma renin and aldosterone, both low; urine sodium; bicarbonate and potassium.</li><li>SCNN1B and SCNN1G sequencing for definitive diagnosis.</li><li>Response to a trial of amiloride as supporting evidence; assess end-organ damage.</li></ul>
` },

{ id: "staging", title: "Liddle syndrome tool", html: `
<p>Enter potassium, renin and aldosterone: the tool distinguishes the causes and guides treatment.</p>
<div class="calc" data-calc="liddlecalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Amiloride or triamterene, lifelong, with a low-salt diet.${r(1,2)}</li><li>Do not use ${dr("spironolactone")} — it is ineffective here.</li><li>Test and treat first-degree relatives before end-organ damage occurs.</li><li>Monitor blood pressure, potassium and renal function.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Modest doses of amiloride often normalise both blood pressure and potassium; additional agents are rarely needed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: specialist advice on antihypertensive choice.</li><li>End-stage renal disease: transplantation corrects the defect, which lies in the kidney.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal potassium", "Does not exclude it — the renin and aldosterone pattern matters more"],["No response to spironolactone", "That is expected and is itself a clue"],["Family member with early stroke", "Screen relatives and treat before damage"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Stroke, left ventricular hypertrophy, chronic kidney disease, sudden death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>6-monthly blood pressure, potassium and renal function; annual end-organ assessment.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young person with resistant hypertension and hypokalaemia", [F.s("Measure plasma renin AND aldosterone"), F.a, F.d("BOTH renin and aldosterone low?"), F.b([["Yes", F.e("Liddle syndrome or apparent mineralocorticoid excess: trial amiloride, sequence SCNN1B/SCNN1G")], ["No", F.e("Primary aldosteronism, renovascular disease or other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Prescribing spironolactone", "No benefit, diagnosis delayed", "Use amiloride or triamterene"],["Excluding it because potassium is normal", "Diagnosis missed", "Use the renin and aldosterone pattern"],["Not testing relatives", "Preventable strokes", "Screen the family"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "What happens to renin and aldosterone?", "Both are low.")}
${qa("Intern/MO", "Which drugs work?", "Amiloride and triamterene.")}
${qa("Specialist", "Why does spironolactone fail?", "The channel is constitutively open, independent of aldosterone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual Professional. Liddle syndrome (via search summary). <a href="https://www.msdmanuals.com/professional/genitourinary-disorders/renal-transport-abnormalities/liddle-syndrome" target="_blank" rel="noopener">MSD Manuals</a></li>
<li id="ref-2">Liddle's syndrome: mechanisms, diagnosis and management (via search summary). <a href="https://www.dovepress.com/liddles-syndrome-mechanisms-diagnosis-and-management-peer-reviewed-fulltext-article-IBPC" target="_blank" rel="noopener">Dove Press</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Biochemical pattern, diagnostic criteria, drug responsiveness and spironolactone failure", "<span class='warn'>Search summary</span>", "MSD/review"],["Genes and PY motif mechanism, family stroke history, normal potassium pitfall, transplantation", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "liddlecalc"]], "qc")}
` }
]
});
