/* Parathyroid carcinoma — NEW (batch N-322, 22 Dec 2026). Related: hyperparathyroidism, hypercalcaemia, multiple-endocrine-neoplasia, thyroid-nodule, neck-lump-adult, genetic-counselling, ckd-mineral-bone-disorder, osteoporosis-adult, anaplastic-thyroid-cancer, stones-adult. Sources (search summaries): Parathyroid carcinoma reviews (PMC6896123, PMC6839529, PMC3276344 — en bloc resection; recurrences common after en bloc; CDC73 somatic inactivation; germline testing; cinacalcet and IV bisphosphonates adjuncts; resection of recurrence reduces calcium); StatPearls NBK519038; PubMed 30551989; PMC11677719. Frequency, biochemical thresholds, operative suspicion, FNA avoidance, denosumab, cause of death recalled, marked. Calculator: ptcacalc. */
registerPage({
id: "parathyroid-carcinoma",
title: "Parathyroid carcinoma",
subtitle: "A rare cause of primary hyperparathyroidism (under 1%, recalled). Recalled clues: very high calcium (often over 3.5 mmol/L) and PTH (several times normal); palpable neck mass; concurrent bone and kidney disease. Genetics (via search summary): CDC73 (HRPT2) inactivation is common; germline testing benefits relatives (hyperparathyroidism-jaw tumour syndrome). Management (via search summary): Early complete en bloc resection (with ipsilateral thyroid lobe, avoiding capsular rupture) is the key to survival; Recurrences are common even after en bloc excision; Resecting recurrences lowers calcium for months to years; Cinacalcet and IV bisphosphonates control hypercalcaemia when surgery is not possible; Recalled: suspect pre- or intraoperatively (adherent, firm grey gland); avoid FNA (seeding); death usually from refractory hypercalcaemia; denosumab for resistant hypercalcaemia; lifelong calcium/PTH monitoring.",
age: "Adults (40–60)", specs: ["endo","surg","onc"],
keywords: ["parathyroid carcinoma","very high calcium PTH","palpable neck mass hyperparathyroidism","en bloc parathyroidectomy","CDC73 HRPT2","hyperparathyroidism-jaw tumour syndrome","cinacalcet hypercalcaemia","refractory hypercalcaemia cancer","recurrent hyperparathyroidism","bisphosphonate denosumab calcium","avoid FNA parathyroid","germline testing parathyroid"],
related: ["hyperparathyroidism","hypercalcaemia","multiple-endocrine-neoplasia","thyroid-nodule","neck-lump-adult","genetic-counselling","ckd-mineral-bone-disorder","osteoporosis-adult","anaplastic-thyroid-cancer","stones-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Primary hyperparathyroidism with very high calcium (often > 3.5 mmol/L), markedly raised PTH and a palpable neck lump should raise suspicion of parathyroid carcinoma — avoid FNA, control calcium (fluids, bisphosphonate, cinacalcet), refer to an experienced endocrine surgeon for en bloc resection, test for CDC73, and follow calcium and PTH for life because recurrence is common.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Calcium</h4><p>Very high.</p></div>
<div><h4>PTH</h4><p>Markedly high.</p></div>
<div><h4>Neck</h4><p>Palpable mass.</p></div>
<div><h4>Surgery</h4><p>En bloc.</p></div>
<div><h4>Gene</h4><p>CDC73.</p></div>
<div><h4>Medical</h4><p>Cinacalcet.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, calcium and PTH are available at JDWNRH; severe hypercalcaemia needs IV fluids and zoledronic acid/pamidronate; endocrine surgery may require referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Slow-growing but recurrent ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Loss of parafibromin (CDC73) → uncontrolled parathyroid growth.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Prophylactic neck dissection; adjuvant radiotherapy.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bone pain, fractures, renal stones, polyuria, confusion, neck mass.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Parathyroid adenoma, atypical adenoma, MEN1, malignancy-PTHrP.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Calcium, PTH, renal function, sestamibi/4D-CT, US, DEXA, genetic testing.</li></ul>
` },

{ id: "staging", title: "Parathyroid tool", html: `
<p>Enter values: the tool estimates suspicion.</p>
<div class="calc" data-calc="ptcacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Surgery; calcium control.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>IV fluids; zoledronic acid; cinacalcet; denosumab (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Jaw tumours/family history: HPT-JT syndrome.</li><li>Pregnancy: surgery 2nd trimester.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Calcium 4.0, PTH 10× ULN, neck lump", "Treat calcium; en bloc surgery"],["Recurrence after surgery", "Localise; re-resect"],["Inoperable metastases", "Cinacalcet, bisphosphonate, denosumab"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Hypercalcaemic crisis, renal failure, fractures.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Calcium/PTH 3–6 monthly lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Very high calcium + PTH", [F.s("Treat calcium; imaging"), F.a, F.d("Features of carcinoma?"), F.b([["Yes", F.e("En bloc resection; CDC73")], ["No", F.e("Standard parathyroidectomy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["FNA of mass", "Seeding", "Avoid"],["Simple excision", "Capsule rupture, recurrence", "En bloc"],["Stopping follow-up", "Missed recurrence", "Lifelong"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key biochemical clue?", "Very high calcium and PTH.")}
${qa("Intern/MO", "Surgery type?", "En bloc resection.")}
${qa("Specialist", "Gene?", "CDC73.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Parathyroid carcinoma review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6896123/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">StatPearls parathyroid carcinoma (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK519038/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-3">Parathyroid carcinoma genetics/management (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3276344/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Surgery, CDC73, cinacalcet", "<span class='warn'>Search summary</span>", "Reviews"],["Thresholds, FNA", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "ptcacalc"]], "qc")}
` }
]
});
