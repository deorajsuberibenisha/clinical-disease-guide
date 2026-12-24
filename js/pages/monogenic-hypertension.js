/* Monogenic hypertension (Liddle, AME, Gordon, GRA) — NEW (batch N-349, 22 Dec 2026). Related: htn-adult, htn-child, resistant-hypertension, potassium-adult, primary-aldosteronism, congenital-adrenal-hyperplasia, renal-artery-stenosis, cushing-syndrome, monogenic-diabetes-mody, inappropriate-sinus-tachycardia. Sources (search summaries): Monogenic hypertension reviews (PMC5009905 — classification by renin/aldosterone; PMC2755789, PMC7499356, PMC6613461; Frontiers Pediatrics 2019 — PRA screening for all inherited hypertension); Pediatr Nephrol 2007 Liddle and Gordon (s00467-007-0537-8 — Liddle suppressed renin/aldosterone, amiloride/triamterene; Gordon hyperkalaemia, acidosis, thiazide); PubMed 21494136; PMC2014421 (GRA/AME mechanisms; glucocorticoid, MR antagonist, amiloride); hyporeninemic hypertension narrative review (mild, electrolytes often normal; Liddle possibly commonest). Liquorice, CAH forms, genetics, family screening recalled, marked. Calculator: monohtncalc. */
registerPage({
id: "monogenic-hypertension",
title: "Monogenic hypertension (Liddle, AME, Gordon, GRA)",
subtitle: "Inherited low-renin hypertension from single-gene defects in renal sodium handling or steroid pathways. Suspect with early-onset, family history, resistant hypertension or potassium abnormalities (via search summary). Via search summary: Screen with renin and aldosterone; Liddle: low renin and low aldosterone, hypokalaemia; treat with amiloride or triamterene; AME: 11β-HSD2 deficiency; Gordon: hyperkalaemia, acidosis; treat with a thiazide; GRA (FH-I): high aldosterone; treat with glucocorticoid or MR antagonist; Often mild, with no electrolyte change; Recalled: Liquorice causes acquired AME; CAH (11β- and 17α-hydroxylase deficiency) also causes it; Genetic testing confirms; Screen family members;",
age: "Children, adolescents and young adults (also older with resistant hypertension)", specs: ["cardio","neph","endo"],
keywords: ["monogenic hypertension","Liddle syndrome","apparent mineralocorticoid excess","Gordon syndrome","pseudohypoaldosteronism type 2","glucocorticoid remediable aldosteronism","low renin hypertension","hypokalaemic hypertension","amiloride","liquorice hypertension","young onset hypertension","familial hyperaldosteronism"],
related: ["htn-adult","htn-child","resistant-hypertension","potassium-adult","primary-aldosteronism","congenital-adrenal-hyperplasia","renal-artery-stenosis","cushing-syndrome","monogenic-diabetes-mody","inappropriate-sinus-tachycardia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Suspect a single-gene cause in hypertension that starts young, runs in the family, resists treatment, or comes with unexplained low or high potassium: check renin and aldosterone — low renin with low aldosterone and low potassium suggests Liddle syndrome (amiloride) or apparent mineralocorticoid excess (ask about liquorice); high potassium with acidosis suggests Gordon syndrome (thiazide); high aldosterone in a young family suggests glucocorticoid-remediable aldosteronism — then confirm with genetic testing and screen relatives.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>Young, family.</p></div>
<div><h4>Screen</h4><p>Renin, aldo.</p></div>
<div><h4>Liddle</h4><p>Amiloride.</p></div>
<div><h4>Gordon</h4><p>Thiazide.</p></div>
<div><h4>GRA</h4><p>Glucocorticoid.</p></div>
<div><h4>Confirm</h4><p>Genetics.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, renin and aldosterone assays and genetic tests are sent abroad; an empirical amiloride trial in young hypokalaemic low-renin hypertension can be informative after specialist discussion ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare overall but under-recognised (via search summary) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Gain of ENaC function (Liddle), cortisol activating MR (AME), WNK pathway (Gordon), ACTH-driven aldosterone (GRA).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Which is commonest.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Early hypertension, family history, stroke at young age (GRA), muscle weakness (hypokalaemia).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary aldosteronism, renovascular disease, CAH, Cushing, liquorice, coarctation.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Electrolytes, renin, aldosterone, bicarbonate; urine steroid profile; genetic testing.</li></ul>
` },

{ id: "staging", title: "Monogenic hypertension tool", html: `
<p>Enter the pattern: the tool suggests likely syndromes.</p>
<div class="calc" data-calc="monohtncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Targeted therapy by syndrome.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Amiloride (Liddle); ${dr("hydrochlorothiazide")} (Gordon); ${dr("spironolactone")} or ${dr("dexamethasone")} low dose (GRA/AME, specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: avoid MR antagonists; amiloride option.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young stroke + hypertension family", "Screen GRA"],["Liquorice use", "Stop and recheck"],["Hyperkalaemia, normal GFR", "Gordon syndrome"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Early stroke, LVH, CKD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>BP and electrolytes every 3–6 months; family screening.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Young/resistant hypertension", [F.s("K, renin, aldosterone"), F.a, F.d("Low renin?"), F.b([["Yes", F.e("Aldo low → Liddle/AME; high → GRA")], ["No", F.e("Other secondary causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Normal K excludes it", "Missed", "Check renin"],["Spironolactone in Liddle", "Ineffective", "Use amiloride"],["Ignoring family", "Missed cases", "Screen relatives"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Liddle treatment?", "Amiloride.")}
${qa("Intern/MO", "Gordon electrolytes?", "High K, acidosis.")}
${qa("Specialist", "Screening test?", "Plasma renin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Monogenic hypertension classification (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5009905/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Liddle and Gordon syndromes (via search summary). <a href="https://link.springer.com/content/pdf/10.1007/s00467-007-0537-8.pdf" target="_blank" rel="noopener">Springer</a></li>
<li id="ref-3">Monogenic hypertension review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7499356/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Classification, treatment", "<span class='warn'>Search summary</span>", "Reviews"],["Liquorice, CAH", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "monohtncalc"]], "qc")}
` }
]
});
