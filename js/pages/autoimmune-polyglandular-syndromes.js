/* Autoimmune polyglandular syndromes (APS-1 and APS-2) — NEW (batch N-307, 22 Dec 2026). Related: adrenal-insufficiency, hypoparathyroidism, type-1-diabetes-adult, thyroid-adult, vitiligo, coeliac-malabsorption, adrenal-function-tests, thyroid-child, vitamin-b12-deficiency, premature-ovarian-insufficiency. Sources (search summaries): APECED reviews (Frontiers Pediatrics 2021, fped.2021.723532; Frontiers Immunology 2021 — AIRE AR, triad, non-endocrine features, population prevalence); PMC6309421 (APS-2 = Addison + ATD/T1D); 21-hydroxylase antibodies reliable marker; StatPearls APS. Screening intervals, thyroxine-before-steroid warning, APS-2 demographics recalled, marked. Calculator: apscalc. */
registerPage({
id: "autoimmune-polyglandular-syndromes",
title: "Autoimmune polyglandular syndromes (APS-1 and APS-2)",
subtitle: "Clustering of autoimmune endocrine (and non-endocrine) diseases. APS-1/APECED (via search summary): rare, autosomal recessive AIRE mutations. Classic triad: chronic mucocutaneous candidiasis, hypoparathyroidism, Addison disease, typically in that order from childhood. Also gastritis, B12 deficiency, vitiligo, alopecia, keratitis, hepatitis, T1D, enamel hypoplasia and early non-endocrine signs (urticaria-like rash, gut dysfunction). Commoner in Finns, Sardinians and Persian Jews. APS-2/Schmidt (via search summary): Addison disease plus autoimmune thyroid disease and/or type 1 diabetes. Commoner, adult onset (often women 20–40; recalled), polygenic (HLA). Screening (recalled except where marked): In Addison disease: TSH, glucose/HbA1c, B12, coeliac serology periodically; In T1D or thyroid disease with unexplained hypoglycaemia, fatigue or hyperpigmentation: consider Addison disease. 21-hydroxylase antibodies are a reliable marker (via search summary); morning cortisol and ACTH; Key danger: starting thyroxine before glucocorticoids in untreated Addison disease can precipitate adrenal crisis. Treat cortisol deficiency first (recalled).",
age: "Children (APS-1) and adults (APS-2)", specs: ["endo","paeds"],
keywords: ["autoimmune polyglandular syndrome","APECED AIRE gene","mucocutaneous candidiasis hypoparathyroidism Addison","Schmidt syndrome Addison thyroid","type 1 diabetes Addison disease","21-hydroxylase antibodies","adrenal crisis thyroxine before hydrocortisone","recurrent hypoglycaemia type 1 diabetes Addison","vitiligo pernicious anaemia autoimmune","coeliac screening autoimmune endocrine","enamel hypoplasia candidiasis child","autoimmune endocrine clustering"],
related: ["adrenal-insufficiency","hypoparathyroidism","type-1-diabetes-adult","thyroid-adult","vitiligo","coeliac-malabsorption","adrenal-function-tests","thyroid-child","vitamin-b12-deficiency","premature-ovarian-insufficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with chronic oral thrush, low calcium (hypoparathyroidism) or Addison disease, or an adult with Addison disease plus thyroid disease or type 1 diabetes, has an autoimmune polyglandular syndrome — screen for the other components (cortisol/ACTH and 21-hydroxylase antibodies, calcium, TSH, glucose, B12, coeliac), and always treat cortisol deficiency before starting thyroxine.${r(1,2,3)}</p>
<div class="glance">
<div><h4>APS-1</h4><p>AIRE, childhood.</p></div>
<div><h4>Triad</h4><p>Candida, PTH, Addison.</p></div>
<div><h4>APS-2</h4><p>Addison + thyroid/T1D.</p></div>
<div><h4>Marker</h4><p>21-OH antibodies.</p></div>
<div><h4>Danger</h4><p>Thyroxine first.</p></div>
<div><h4>Screen</h4><p>Periodically.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, morning cortisol, calcium, TSH and HbA1c are available at JDWNRH; ACTH and 21-hydroxylase antibodies may need referral — in T1D with recurrent unexplained hypoglycaemia, check cortisol ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>APS-1 rare; APS-2 more common ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>AIRE failure → loss of central tolerance (APS-1); HLA-linked polygenic autoimmunity (APS-2).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Screening intervals.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Candidiasis, tetany, fatigue, hyperpigmentation, hypoglycaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Isolated autoimmune endocrinopathy, IPEX, chronic candidiasis from immunodeficiency.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cortisol/ACTH, 21-OH Ab, calcium/PTH, TSH/TPO, glucose/HbA1c, B12, tTG, AIRE genetics.</li></ul>
` },

{ id: "staging", title: "APS tool", html: `
<p>Tick conditions: the tool classifies and lists screening.</p>
<div class="calc" data-calc="apscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Treat each deficiency; screen for new components.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydrocortisone_iv")} (crisis); ${dr("thyroxine")} (after steroids); ${dr("calcitriol")}; ${dr("fluconazole")}; ${dr("vitamin_b12")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children with candidiasis: think APS-1.</li><li>Pregnancy: adjust steroid/thyroid doses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["T1D with falling insulin needs + hypos", "Check cortisol — Addison"],["Hypothyroid + fatigue + low Na", "Check cortisol before thyroxine"],["Child with thrush + tetany", "APS-1 work-up"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis, hypocalcaemic seizures, oral cancer (APS-1 candidiasis).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual screening for new components.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("One autoimmune endocrinopathy", [F.s("Look for others"), F.a, F.d("Addison present?"), F.b([["Yes", F.e("Screen thyroid/T1D/B12; steroids first")], ["No", F.e("Periodic screening if symptoms")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Thyroxine before steroids", "Adrenal crisis", "Cortisol first"],["Missing Addison in T1D", "Death", "Check cortisol"],["Treating thrush repeatedly without thinking", "Missed APS-1", "Consider APECED"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "APS-1 gene?", "AIRE.")}
${qa("Intern/MO", "APS-1 triad?", "Candidiasis, hypoparathyroidism, Addison.")}
${qa("Specialist", "Treat which first?", "Cortisol deficiency before thyroxine.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">APECED review (Front Pediatr 2021) (via search summary). <a href="https://www.frontiersin.org/articles/10.3389/fped.2021.723532/full" target="_blank" rel="noopener">Frontiers</a></li>
<li id="ref-2">APS review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6309421/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">APECED immunology review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7953157/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, features, marker", "<span class='warn'>Search summary</span>", "Reviews"],["Screening, warnings", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "apscalc"]], "qc")}
` }
]
});
