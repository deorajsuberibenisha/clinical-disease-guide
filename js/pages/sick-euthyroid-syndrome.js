/* Sick euthyroid syndrome (non-thyroidal illness) — NEW (batch N-374, 22 Dec 2026). Related: thyroid-function-tests, thyroid-adult, hypopituitarism, sepsis-adult, icu-sedation-analgesia, thyroid-child, adrenal-insufficiency, amiodarone-thyroid-dysfunction, refeeding-syndrome, hf-adult. Sources (search summaries): MSD/Merck Manual Euthyroid sick syndrome (low T3, TSH normal/low then raised in recovery; treat underlying illness; avoid testing); Van den Berghe review PMC6853682 / PMC4979220 (early TSH rise; T3 trials in cardiac surgery; T4 trials no mortality benefit). Mortality correlation, central/primary distinction, TSH > 20 cut-off, repeat timing recalled, marked. Calculator: necalc. */
registerPage({
id: "sick-euthyroid-syndrome",
title: "Sick euthyroid syndrome (non-thyroidal illness)",
subtitle: "Low T3 is the commonest change in acute illness; in sicker or prolonged illness T4 also falls, reverse T3 rises; TSH normal or low, may be slightly raised during recovery; brief early TSH rise in the first hours of critical illness; treat the underlying illness — thyroid hormone replacement not indicated; T3 trials in cardiac surgery improved cardiac indices but not patient outcomes; T4 in acutely ill patients with low T4 did not reduce and may increase mortality; avoid thyroid tests in severe illness unless dysfunction strongly suspected; drugs (iodinated contrast, amiodarone, steroids, dopamine) complicate interpretation (MSD/Merck, reviews PMC6853682, PMC4979220; via search summary). Recalled: low T4 correlates with mortality; differentiate from central hypothyroidism (pituitary disease, low cortisol) and primary hypothyroidism (TSH > 20 suggests true hypothyroidism); repeat TFT 4–6 weeks after recovery;",
age: "Acutely or chronically ill adults and children", specs: ["endo","medicine","picu"],
keywords: ["sick euthyroid syndrome","non-thyroidal illness syndrome","NTIS","low T3 syndrome","euthyroid sick","abnormal thyroid tests ICU","reverse T3","thyroid function in illness","low T4 critical illness","TSH recovery phase"],
related: ["thyroid-function-tests","thyroid-adult","hypopituitarism","sepsis-adult","icu-sedation-analgesia","thyroid-child","adrenal-insufficiency","amiodarone-thyroid-dysfunction","refeeding-syndrome","hf-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">During serious illness (sepsis, heart attack, surgery, starvation, ICU stay) thyroid tests often look abnormal — low T3, sometimes low T4, with a normal or low TSH that may rise a little during recovery — although the thyroid itself is healthy; do not check thyroid tests in very sick patients unless thyroid disease is strongly suspected, do not treat the numbers with thyroxine or T3, treat the illness, and repeat the tests 4–6 weeks after recovery, thinking of pituitary disease if TSH stays low with low T4.${r(1,2)}</p>
<div class="glance">
<div><h4>Pattern</h4><p>Low T3 ± T4.</p></div>
<div><h4>TSH</h4><p>Normal/low.</p></div>
<div><h4>Recovery</h4><p>TSH may rise.</p></div>
<div><h4>Treat</h4><p>The illness.</p></div>
<div><h4>No</h4><p>Thyroxine.</p></div>
<div><h4>Repeat</h4><p>4–6 weeks later.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, thyroid tests are widely requested in admitted patients; avoid ordering them during acute illness unless there are features of thyroid storm or myxoedema, and recheck in clinic after recovery ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Low T3 in up to 70% of hospitalised patients; low T4 in critical illness predicts death (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Cytokines reduce deiodinase 1 activity (less T4→T3), increase reverse T3, suppress hypothalamic TRH; binding proteins fall.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Whether NTIS is adaptive or harmful in prolonged critical illness.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>No specific thyroid features; features of the underlying illness.</li><li>Goitre, previous thyroid disease or classic signs suggest true thyroid disease.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary hypothyroidism (TSH clearly high), central hypothyroidism (pituitary disease), drug effects (steroids, dopamine, amiodarone, heparin artefact), thyroiditis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TSH and free T4 only if clinically indicated.</li><li>Cortisol if central hypothyroidism suspected; repeat TFT after recovery.</li></ul>
` },

{ id: "staging", title: "Thyroid-in-illness tool", html: `
<p>Enter results: the tool interprets the pattern.</p>
<div class="calc" data-calc="necalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat underlying illness; nutrition.${r(1,2)}</li><li>No thyroid hormone replacement for NTIS.</li><li>Repeat TSH/free T4 at 4–6 weeks.</li><li>TSH &gt; 20 or known thyroid disease: treat as hypothyroidism (cautiously).</li><li>Low T4 with low TSH and pituitary features: cortisol first, endocrinology.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>None for NTIS itself; treat hypothyroidism only if confirmed.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children in PICU and after cardiac surgery: same pattern.</li><li>Anorexia/starvation: low T3 — refeed, do not treat.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Septic ICU patient, low T3, TSH 0.8", "NTIS — no treatment"],["TSH 8 during recovery from pneumonia", "Recovery phase — repeat in 6 weeks"],["Low T4, low TSH, hypotension, hyponatraemia", "Consider hypopituitarism — cortisol"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Overtreatment with thyroxine (arrhythmia), missed pituitary or primary thyroid disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat TFTs 4–6 weeks after recovery.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal TFT in sick patient", [F.s("TSH, free T4, drugs, history"), F.a, F.d("TSH > 20 or pituitary features?"), F.b([["Yes", F.e("True thyroid/pituitary disease")], ["No", F.e("NTIS — repeat after recovery")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Starting thyroxine in ICU for low T3", "No benefit, possible harm", "Treat the illness"],["Routine TFTs in acute illness", "Confusing results", "Test only if suspected"],["Missing central hypothyroidism", "Adrenal crisis", "Check cortisol"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest change?", "Low T3.")}
${qa("Intern/MO", "Treatment?", "Treat the illness; no thyroid hormone.")}
${qa("Specialist", "TSH in recovery?", "May rise transiently.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">MSD Manual — Euthyroid sick syndrome (via search summary). <a href="https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/thyroid-disorders/euthyroid-sick-syndrome" target="_blank" rel="noopener">MSD</a></li>
<li id="ref-2">Non-thyroidal illness in critical illness review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6853682/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Pattern, no treatment, trials", "<span class='warn'>Search summary</span>", "MSD, review"],["Cut-offs, repeat timing", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "necalc"]], "qc")}
` }
]
});
