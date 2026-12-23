/* Adrenal function tests: cortisol and synacthen interpretation — NEW (batch N-233, 22 Dec 2026). Related: adrenal-insufficiency, cushing-syndrome, long-term-steroid-therapy, pituitary-disorders, adrenal-incidentaloma, hyperpigmentation-approach, hyponatraemia-adult, sepsis-adult, autoimmune-polyendocrine-syndromes, endocrine-htn. Sources (search summaries): Bornstein SR, et al. Diagnosis and treatment of primary adrenal insufficiency: Endocrine Society guideline (JCEM 2016;101:364; PubMed 26760044; PMC4880116; Würzburg OPUS PDF; endocrine.org): peak cortisol &lt; 500 nmol/L (18 µg/dL) at 30 or 60 min indicates AI (assay dependent); morning cortisol &lt; 140 nmol/L (5 µg/dL) with ACTH as preliminary test when stimulation not feasible; ACTH &gt; 2× ULN consistent with primary AI; Journal of the Endocrine Society 2021 (bvab022): newer assays — cut-off 14–15 µg/dL depending on assay to reduce false positives; ESE/Endocrine Society glucocorticoid-induced AI guideline 2024 (Eur J Endocrinol 190:G25; PMC11180513). Synacthen dose/timing, rule-out values, confounders, GI-AI cortisol bands, Cushing tests recalled, marked. Calculator: adrtcalc. */
registerPage({
id: "adrenal-function-tests",
title: "Adrenal function tests: cortisol and synacthen interpretation",
subtitle: "Testing for adrenal insufficiency (AI): Morning (8–9 am) serum cortisol: under 140 nmol/L (5 µg/dL) with symptoms strongly suggests AI (Endocrine Society 2016: use with ACTH if stimulation testing is not feasible). Above about 400–500 nmol/L makes AI unlikely (assay-dependent); Short synacthen (ACTH stimulation) test: tetracosactide 250 µg IV or IM, cortisol at 0, 30 (and 60) minutes. A peak ≥ 500 nmol/L (18 µg/dL) is the classic normal response. Newer specific immunoassays (Roche Gen II, Abbott, LC-MS/MS) use lower cut-offs of about 400–430 nmol/L (14–15 µg/dL) to avoid false positives — know your assay; ACTH: raised (over 2× ULN) in primary AI with high renin; low or normal in secondary AI; Recent-onset secondary AI (under 4–6 weeks after pituitary insult) may give a normal synacthen result; In suspected adrenal crisis, never delay treatment for tests: draw cortisol and ACTH, then give hydrocortisone 100 mg IV immediately. Confounders: oral oestrogen raises CBG and total cortisol, so stop for 6 weeks or interpret with care. Low albumin or nephrotic syndrome and critical illness lower total cortisol. Glucocorticoids (including inhaled, topical and injected, and prednisolone cross-reacting in assays) suppress the axis. Hydrocortisone must be held for 24 hours before testing. Glucocorticoid-induced AI (ESE/Endocrine Society 2024): test only when tapering to physiological doses (prednisolone ≤ 5 mg). Morning cortisol over 300 nmol/L means the axis has likely recovered; under 150 means continue glucocorticoid; 150–300 means retest or do a synacthen test. Testing for cortisol excess (Cushing's): 1 mg overnight dexamethasone suppression test (cortisol over 50 nmol/L is abnormal), late-night salivary cortisol, 24-hour urinary free cortisol.",
age: "Adults (children noted)", specs: ["endo","medicine"],
keywords: ["adrenal function tests","morning cortisol","short synacthen test","ACTH stimulation test","cortisol cut-off 500 nmol/L","new cortisol assays","adrenal insufficiency diagnosis","glucocorticoid-induced adrenal insufficiency","dexamethasone suppression test","ACTH primary vs secondary","oestrogen CBG cortisol","steroid taper testing"],
related: ["adrenal-insufficiency","cushing-syndrome","long-term-steroid-therapy","pituitary-disorders","adrenal-incidentaloma","hyperpigmentation-approach","hyponatraemia-adult","sepsis-adult","autoimmune-polyendocrine-syndromes","endocrine-htn"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Morning cortisol &lt; 140 nmol/L suggests adrenal insufficiency, &gt; ~450 makes it unlikely; synacthen peak ≥ 500 (≥ ~430 with new assays) is normal; ACTH separates primary from secondary; never delay hydrocortisone in crisis; mind oestrogen, steroids and assay type.${r(1,2,3)}</p>
<div class="glance">
<div><h4>AM cortisol</h4><p>&lt; 140 = AI likely.</p></div>
<div><h4>Synacthen</h4><p>≥ 500 (old assay).</p></div>
<div><h4>New assays</h4><p>~400–430.</p></div>
<div><h4>ACTH</h4><p>High = primary.</p></div>
<div><h4>Crisis</h4><p>Treat first.</p></div>
<div><h4>Oestrogen</h4><p>Falsely high.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Serum cortisol is available at JDWNRH; synacthen testing may need referral — in suspected crisis give IV hydrocortisone immediately after drawing blood, and consider prolonged steroid use (including traditional/unlabelled remedies) as a cause ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Assay-aware interpretation avoids misdiagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>HPA axis: CRH → ACTH → cortisol; exogenous steroids suppress.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Synacthen cut-offs with newer assays.${r(2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, weight loss, hypotension, hyponatraemia, hyperkalaemia, pigmentation (primary).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypothyroidism, depression, malignancy, CKD.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>8–9 am cortisol, ACTH, renin, electrolytes.</li><li>Synacthen test; adrenal antibodies; pituitary MRI if secondary.</li></ul>
` },

{ id: "staging", title: "Cortisol tool", html: `
<p>Enter cortisol values and context: the tool interprets.</p>
<div class="calc" data-calc="adrtcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Confirm AI and type.${r(1)}</li><li>Glucocorticoid replacement, sick-day rules.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydrocortisone_iv")}; hydrocortisone oral, fludrocortisone (plain text); ${dr("prednisolone")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: cortisol and CBG rise.</li><li>Critical illness: random cortisol interpretation difficult.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Shock, Na 124, K 6.2", "Hydrocortisone 100 mg IV now, test later"],["On COCP, cortisol 600 post-synacthen", "CBG raised — repeat off oestrogen or measure free cortisol"],["Tapering prednisolone 5 mg, AM cortisol 220", "Continue, retest in weeks"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Adrenal crisis if missed; over-replacement.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Retest axis recovery when tapering.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected AI", [F.s("8–9 am cortisol + ACTH"), F.a, F.d("Equivocal?"), F.b([["Yes", F.e("Short synacthen test")], ["No", F.e("Low = AI; high = excluded")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Delaying steroids for test", "Death", "Treat first"],["Old cut-off with new assay", "False positive", "Know assay"],["Testing on hydrocortisone", "Uninterpretable", "Hold 24 h"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Primary AI ACTH?", "High.")}
${qa("Intern/MO", "Classic synacthen pass?", "Peak ≥ 500 nmol/L.")}
${qa("Specialist", "Why does oestrogen mislead?", "Raises CBG and total cortisol.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Bornstein SR, et al. Primary adrenal insufficiency guideline (2016) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/26760044/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">J Endocr Soc 2021: cortisol cut-offs with newer assays (via search summary). <a href="https://academic.oup.com/jes/article/5/4/bvab022/6142947" target="_blank" rel="noopener">OUP</a></li>
<li id="ref-3">ESE/Endocrine Society. Glucocorticoid-induced adrenal insufficiency (2024) (via search summary). <a href="https://academic.oup.com/ejendo/article/190/5/G25/7663654" target="_blank" rel="noopener">EJE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["500 nmol/L, 140 nmol/L, ACTH, new assay cut-offs", "<span class='warn'>Search summary</span>", "Endocrine Society/JES"],["Rule-out values, confounders, GI-AI bands, Cushing tests", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "adrtcalc"]], "qc")}
` }
]
});
