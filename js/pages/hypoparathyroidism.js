/* Hypoparathyroidism — NEW (batch N-228, 22 Dec 2026). Related: calcium-adult, pseudohypoparathyroidism, hyperparathyroidism, thyroid-cancer, goitre, autoimmune-polyendocrine-syndromes, vitamin-d-deficiency, magnesium-adult, drug-induced-qt-prolongation, stones-adult. Sources (search summaries): Khan AA, Bilezikian JP, et al. Evaluation and management of hypoparathyroidism: summary statement and guidelines from the Second International Workshop (J Bone Miner Res 2022; PubMed 36054621; Society for Endocrinology hosted JBMR 4691 PDF; Birmingham, Oxford, McMaster records); 2025 best-practice recommendations (Khan et al., Metabolism vol 171; Yonsei repository; SciELO review): post-surgical HypoPT permanent if &gt; 12 months; PTH within 12–24 h after total thyroidectomy, &gt; 10 pg/mL (1.05 pmol/L) virtually excludes long-term HypoPT; conventional therapy first line; target calcium lower half of normal or just below; avoid hypercalciuria; palopegteriparatide PTH replacement when conventional therapy inadequate or not tolerated. Causes, features, acute IV calcium, doses, Ca×P product, monitoring recalled, marked. Calculator: hypoptcalc. */
registerPage({
id: "hypoparathyroidism",
title: "Hypoparathyroidism",
subtitle: "Hypoparathyroidism (HypoPT) is low or inappropriately normal PTH with hypocalcaemia. Causes: Post-surgical, about 75% (after total thyroidectomy, parathyroidectomy or neck surgery). Transient in up to 30%; permanent if it persists beyond 12 months; Autoimmune (isolated or APS-1); Genetic: DiGeorge (22q11.2 deletion), activating CaSR mutations (autosomal dominant hypocalcaemia), HDR syndrome; Infiltrative (haemochromatosis, Wilson's, metastases), radiation; Magnesium deficiency or excess, which is reversible; Features of hypocalcaemia: perioral and digital paraesthesia, muscle cramps, tetany, carpopedal spasm (Trousseau's sign), Chvostek's sign, seizures, laryngospasm, prolonged QTc, heart failure. Chronic: basal ganglia calcification, cataracts, renal stones or nephrocalcinosis, reduced quality of life. Diagnosis: low albumin-adjusted or ionised calcium, low or inappropriately normal PTH, high or normal phosphate; check Mg, vitamin D, creatinine and 24-hour urine calcium. Differentiate from pseudohypoparathyroidism (high PTH) and vitamin D deficiency (high PTH). After total thyroidectomy, PTH at 12–24 hours above 10 pg/mL (1.05 pmol/L) virtually excludes long-term HypoPT. Management (Second International Workshop 2022): Acute symptomatic or severe hypocalcaemia (corrected Ca under 1.9 mmol/L or ECG changes): IV calcium gluconate 10% 10–20 mL over 10 minutes, then infusion; correct magnesium; Chronic conventional therapy: oral calcium (calcium carbonate or citrate) plus active vitamin D (calcitriol 0.25–1 µg/day or alfacalcidol), plus cholecalciferol to keep 25(OH)D replete; Targets: serum calcium in the lower half of normal or just below, asymptomatic; phosphate normal; calcium–phosphate product under 4.4 mmol²/L²; avoid hypercalciuria (thiazide may help); PTH replacement (palopegteriparatide, a once-daily prodrug) for inadequate control, or recombinant PTH(1–84); Monitor calcium, phosphate, Mg and creatinine every 3–6 months; 24-hour urine calcium annually; renal imaging; eye checks. Pregnancy needs close monitoring because requirements change.",
age: "Adults (children noted)", specs: ["endo","surg","medicine"],
keywords: ["hypoparathyroidism","post-thyroidectomy hypocalcaemia","low PTH","tetany","Chvostek sign","Trousseau sign","calcitriol","calcium gluconate IV","palopegteriparatide","PTH replacement","DiGeorge hypocalcaemia","hypercalciuria"],
related: ["calcium-adult","pseudohypoparathyroidism","hyperparathyroidism","thyroid-cancer","goitre","autoimmune-polyendocrine-syndromes","vitamin-d-deficiency","magnesium-adult","stones-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Mostly post-thyroidectomy; low Ca with low/inappropriate PTH; IV calcium gluconate for severe or symptomatic cases; chronic oral calcium + calcitriol targeting low-normal calcium without hypercalciuria; PTH replacement (palopegteriparatide) if inadequate (2022 international guidelines).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>Neck surgery ~75%.</p></div>
<div><h4>Predict</h4><p>PTH &gt; 10 pg/mL = safe.</p></div>
<div><h4>Acute</h4><p>IV Ca gluconate.</p></div>
<div><h4>Chronic</h4><p>Ca + calcitriol.</p></div>
<div><h4>Target</h4><p>Low-normal Ca.</p></div>
<div><h4>Permanent</h4><p>&gt; 12 months.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Goitre surgery is common in Bhutan — check calcium (and PTH if available) the day after total thyroidectomy, discharge with clear tetany warning signs, and ensure supply of calcitriol and calcium for those with permanent hypoparathyroidism ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A lifelong condition when permanent ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>No PTH → reduced renal calcium reabsorption, low calcitriol, high phosphate.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Calcium targets and role of PTH therapy.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Paraesthesia, tetany, seizures, long QT; chronic calcifications.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Vitamin D deficiency, pseudohypoparathyroidism, hypomagnesaemia, hungry bone syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Adjusted Ca, PTH, phosphate, Mg, 25(OH)D, creatinine, ECG.</li><li>24-h urine calcium, renal US.</li></ul>
` },

{ id: "staging", title: "HypoPT tool", html: `
<p>Enter calcium and PTH: the tool grades severity and suggests treatment.</p>
<div class="calc" data-calc="hypoptcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Acute IV calcium.${r(3)}</li><li>Chronic conventional therapy.${r(1)}</li><li>PTH replacement if needed.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("calcium_gluconate")}; ${dr("calcium_carbonate")}; ${dr("calcitriol")}; ${dr("calcium_vitd")}; ${dr("magnesium_sulfate")}; ${dr("hydrochlorothiazide")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/lactation: requirements change — monthly calcium.</li><li>Children: genetic causes, growth.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Tingling day 1 after thyroidectomy, Ca 1.85", "IV calcium gluconate, start calcitriol"],["Recurrent stones on therapy", "Lower Ca target, thiazide, consider PTH"],["Resistant hypocalcaemia", "Check magnesium"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Seizures, laryngospasm, arrhythmia, nephrocalcinosis, CKD, cataracts.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Bloods 3–6-monthly; annual urine calcium.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Hypocalcaemia", [F.s("Check PTH, Mg, vitamin D"), F.a, F.d("PTH low/inappropriate?"), F.b([["Yes", F.e("Hypoparathyroidism — treat")], ["No", F.e("Vitamin D deficiency/PTH resistance")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Aiming for high-normal Ca", "Hypercalciuria, stones", "Low-normal target"],["Ignoring magnesium", "Refractory", "Correct Mg"],["Plain vitamin D alone", "Ineffective without PTH", "Active vitamin D"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "Neck (thyroid) surgery.")}
${qa("Intern/MO", "Acute treatment?", "IV calcium gluconate 10%.")}
${qa("Specialist", "When is post-surgical HypoPT permanent?", "&gt; 12 months.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Khan AA, et al. Evaluation and management of hypoparathyroidism: Second International Workshop (2022) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/36054621/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Society for Endocrinology. JBMR hypoparathyroidism guideline PDF (via search summary). <a href="https://www.endocrinology.org/media/txbkbhvb/jbmr_4691.pdf" target="_blank" rel="noopener">SfE</a></li>
<li id="ref-3">SciELO. Hypoparathyroidism review (via search summary). <a href="https://www.scielo.br/j/aem/a/6cVBB4Ykv4b5MGFcnrZtFRG/?lang=en" target="_blank" rel="noopener">SciELO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Permanence, PTH prediction, targets, PTH replacement", "<span class='warn'>Search summary</span>", "2022 guideline"],["Causes, acute dosing, Ca×P, monitoring", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hypoptcalc"]], "qc")}
` }
]
});
