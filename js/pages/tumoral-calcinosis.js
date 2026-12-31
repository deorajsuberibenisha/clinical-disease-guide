/* Tumoral calcinosis (including hyperphosphataemic familial tumoral calcinosis) — NEW (batch N-423, 22 Dec 2026). Related: calcinosis-cutis, ckd-mineral-bone-disorder, hyperparathyroidism, hypercalcaemia, heterotopic-ossification, milwaukee-shoulder, ckd-adult, fibrodysplasia-ossificans-progressiva, soft-tissue-sarcoma, genetic-counselling. Sources (search summaries): Boyce et al. Frontiers Endocrinol 2020 HFTC review (PMC7225339, fendo.2020.00293 — pathogenesis, genes, FGF23 patterns, disability, diaphysitis, no RCTs, surgery variable, research-only FGF23); PMC3233725 (autosomal recessive, renal phosphate reabsorption); AUB CaMOP HFTC; GeneReviews (NBK476672); GALNT3 long-term outcome case (PMC4181413). Sites, onset, ethnicity, biochemistry, dental/eye features, secondary causes, X-ray sedimentation sign, diet/binders/acetazolamide/probenecid/niacinamide, CKD management, complete excision recalled, marked. Calculator: tcalcalc. */
registerPage({
id: "tumoral-calcinosis",
title: "Tumoral calcinosis (including hyperphosphataemic familial tumoral calcinosis)",
subtitle: "Reviews (via search summary): familial tumoral calcinosis — rare autosomal recessive disorder with periarticular/soft-tissue calcium phosphate deposits; hallmark hyperphosphataemia from increased renal phosphate reabsorption; genes — GALNT3 (impaired FGF23 O-glycosylation → cleavage/inactivation), FGF23, KL (FGF23 resistance — intact FGF23 elevated); intact FGF23 low/inappropriately normal in FGF23- and GALNT3-related forms; periarticular calcinosis is main cause of disability (pain, reduced motion, function); inflammatory disease — diaphysitis with cortical hyperostosis; no RCTs — case reports/series only; surgical resection for significant pain/function, variable success; intact FGF23 assays research-only. Recalled: masses around hips, shoulders, elbows (extensor surfaces), painless initially, can ulcerate and drain chalky fluid; onset childhood/adolescence; more in Africa/Middle East; normal or raised calcium, raised phosphate, normal/high 1,25-vitamin D, raised TmP/GFR; dental anomalies, angioid streaks; secondary (non-familial) tumoral-like calcinosis — CKD/dialysis (Ca×PO4), hyperparathyroidism, hypervitaminosis D, milk-alkali; X-ray — lobulated \"cloud-like\" calcified periarticular masses with fluid-calcium levels (\"sedimentation sign\"); management — low-phosphate diet, phosphate binders (sevelamer, lanthanum, aluminium avoided long-term), acetazolamide (phosphaturia), probenecid, niacinamide reported; CKD form — dialysis intensification, parathyroidectomy; surgery — complete excision (incomplete → recurrence).",
age: "Children, adolescents and adults", specs: ["rheum","endo","ortho","neph"],
keywords: ["tumoral calcinosis","hyperphosphataemic familial tumoral calcinosis","periarticular calcified mass","calcified lump around hip","fgf23 deficiency","galnt3","calcium deposits around joints child","uraemic tumoral calcinosis"],
related: ["calcinosis-cutis","ckd-mineral-bone-disorder","hyperparathyroidism","hypercalcaemia","heterotopic-ossification","milwaukee-shoulder","ckd-adult","fibrodysplasia-ossificans-progressiva","soft-tissue-sarcoma","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Large, lobulated, hard calcified masses around the hips, shoulders or elbows in a child or young adult with a high serum phosphate (normal kidneys) suggest hyperphosphataemic familial tumoral calcinosis (FGF23 deficiency or resistance — GALNT3, FGF23, KL); in older patients on dialysis, similar masses reflect a high calcium–phosphate product; check calcium, phosphate, renal function, PTH and vitamin D, treat with a low-phosphate diet, phosphate binders and acetazolamide (specialist), control dialysis/PTH, and reserve complete excision for painful or disabling masses.${r(1,2)}</p>
<div class="glance">
<div><h4>Masses</h4><p>Periarticular.</p></div>
<div><h4>Blood</h4><p>High phosphate.</p></div>
<div><h4>Genes</h4><p>GALNT3/FGF23/KL.</p></div>
<div><h4>CKD</h4><p>Ca×PO4.</p></div>
<div><h4>Treat</h4><p>Diet, binders.</p></div>
<div><h4>Surgery</h4><p>Complete excision.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, periarticular calcified masses on X-ray should prompt calcium, phosphate and creatinine at district level; dialysis patients need phosphate control (${dr("sevelamer")}, ${dr("calcium_carbonate")}) and PTH review at JDWNRH; familial forms need endocrine/genetic referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare familial disease; secondary form in dialysis patients (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of FGF23 action (deficient production, rapid cleavage via GALNT3 loss, or Klotho resistance) increases renal phosphate reabsorption and calcitriol, raising phosphate so calcium phosphate precipitates in periarticular tissues.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Medical therapy efficacy unproven (no trials).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Painless then painful periarticular masses; ulceration with chalky discharge.</li><li>Reduced joint motion.</li><li>Diaphysitis (bone pain), dental anomalies, angioid streaks.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
${tbl(["Condition", "Clue"], [["Uraemic calcinosis", "CKD, dialysis"],["Calcinosis in CTD", "Dermatomyositis/SSc, normal phosphate"],["Heterotopic ossification", "Trabecular bone, trauma"],["Synovial chondromatosis", "Intra-articular loose bodies"],["Soft-tissue sarcoma with calcification", "Solid enhancing mass"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Calcium, phosphate, creatinine, PTH, 1,25-vitamin D, ALP.</li><li>TmP/GFR; genetic testing.</li><li>X-ray/CT (lobulated calcification, fluid levels).</li></ul>
` },

{ id: "staging", title: "Tumoral calcinosis tool", html: `
<p>Enter phosphate and eGFR: the tool separates familial from secondary forms.</p>
<div class="calc" data-calc="tcalcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Low-phosphate diet; binders (${dr("sevelamer")}).${r(1,2)}</li><li>${dr("acetazolamide")} to increase phosphate excretion (specialist).</li><li>CKD: dialysis adequacy, binders, parathyroidectomy if indicated.</li><li>Complete surgical excision for disabling masses.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Avoid calcium/vitamin D supplements unless deficient.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: growth, dental care; family screening.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ulcerated draining mass", "Wound care, antibiotics, excision planning"],["Recurrence after surgery", "Optimise phosphate first"],["Dialysis patient with masses", "Intensify dialysis, PTH control"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Ulceration, infection, joint stiffness, recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Phosphate every 3 months; imaging yearly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Periarticular calcified mass", [F.s("Ca, PO4, creatinine, PTH"), F.a, F.d("High PO4 with normal renal function?"), F.b([["Yes", F.e("Familial (FGF23) — diet, binders, genetics")], ["No", F.e("Secondary: CKD/PTH/vitamin D cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Biopsying as sarcoma", "Unnecessary", "Check phosphate, typical X-ray"],["Partial excision", "Recurrence", "Complete excision"],["Calcium supplements", "Worsens deposition", "Avoid"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key blood finding (familial)?", "Hyperphosphataemia.")}
${qa("Intern/MO", "Hormone deficient/resisted?", "FGF23.")}
${qa("Specialist", "Genes?", "GALNT3, FGF23, KL.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Boyce AM et al. Hyperphosphatemic tumoral calcinosis review (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7225339/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">GeneReviews. Hyperphosphatemic familial tumoral calcinosis (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK476672/" target="_blank" rel="noopener">NCBI</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Genetics, FGF23, disability, no trials", "<span class='warn'>Search summary</span>", "Reviews"],["Sites, biochemistry, binders/acetazolamide, CKD form", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "tcalcalc"]], "qc")}
` }
]
});
