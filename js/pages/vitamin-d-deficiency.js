/* Vitamin D deficiency — NEW (batch N-197, 22 Dec 2026). Related: rickets-child, osteoporosis-adult, hyperparathyroidism, ckd-mineral-bone-disorder, hypercalcaemia, coeliac-malabsorption, obesity-adult, older-people-health, sarcopenia, nutrition-adult. Sources (search summaries): UK local guidelines and summaries — Gloucestershire Hospitals Vitamin D guideline 2020: &lt; 25 nmol/L treat; 25–50 treat with risk factors; Whittington (30 nmol/L cut-off; 40,000 IU daily 7 days &lt; 120 kg); BLMK ICB guideline 2019; GPnotebook: fixed loading ~300,000 IU weekly/daily over 6–10 weeks; maintenance 800–2000 IU daily, start ~1 month after loading; adjusted calcium ~1 month after loading. Australian Prescriber table (PMC9584792): moderate deficiency 12.5–29 nmol/L 3000–5000 IU/day 6–12 weeks then 1000–2000 IU/day. Clin Endocrinol letter table (PMC7361912): one-off dose scaled to level. Rethinking vitamin D review: lack of consensus on thresholds. AAFP FPIN 2013. NICE CKS, Endocrine Society 2024 (no routine testing/empiric high dose in healthy &lt; 75; empiric for children, pregnancy, &gt; 75, prediabetes), avoid annual mega-doses (falls), ergocalciferol less potent recalled, marked. Calculator: vitdcalc. */
registerPage({
id: "vitamin-d-deficiency",
title: "Vitamin D deficiency",
subtitle: "Vitamin D deficiency is very common, including in sunny South Asia, because of covered skin, indoor life, darker skin, obesity, malabsorption, CKD, liver disease and enzyme-inducing drugs. Severe deficiency causes rickets in children and osteomalacia in adults (bone pain, proximal myopathy, waddling gait, low phosphate and calcium, raised ALP). Measure serum 25(OH)D only in symptomatic or high-risk people, not for population screening. UK guidance uses < 25 nmol/L as deficient (treat) and 25–50 nmol/L as insufficient (treat if risk factors or bone disease). Thresholds vary between guidelines. Treat with a cholecalciferol loading dose (about 300,000 IU total over 6–10 weeks), then maintenance at 800–2,000 IU daily. Check adjusted calcium about 1 month after loading, and correct deficiency before bisphosphonates or denosumab. Endocrine Society 2024 advises against routine testing and high-dose supplementation in healthy adults under 75.",
age: "All ages", specs: ["endo","medicine","paeds","ph"],
keywords: ["vitamin D deficiency","25-hydroxyvitamin D","osteomalacia","colecalciferol loading dose","cholecalciferol","vitamin D insufficiency","bone pain proximal myopathy","hypocalcaemia vitamin D","vitamin D supplementation","rickets prevention","sunlight exposure","ergocalciferol"],
related: ["rickets-child","osteoporosis-adult","hyperparathyroidism","ckd-mineral-bone-disorder","hypercalcaemia","coeliac-malabsorption","obesity-adult","older-people-health","nutrition-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">&lt; 25 nmol/L: treat; 25–50: treat if risk factors;${r(1)} loading ~300,000 IU over 6–10 weeks then 800–2000 IU daily;${r(2)} thresholds vary across guidelines.${r(3)}</p>
<div class="glance">
<div><h4>Deficient</h4><p>&lt; 25 nmol/L.</p></div>
<div><h4>Insufficient</h4><p>25–50.</p></div>
<div><h4>Load</h4><p>~300,000 IU.</p></div>
<div><h4>Maintain</h4><p>800–2000 IU/d.</p></div>
<div><h4>Check</h4><p>Ca at 1 month.</p></div>
<div><h4>Children</h4><p>Rickets.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Despite high-altitude sun, deficiency is common in indoor workers, monks and nuns, covered women, infants and the elderly; 25(OH)D testing is limited to larger hospitals ${LB.loc()}. Use cholecalciferol and calcium-vitamin D tablets from the essential medicines list; encourage safe sun exposure ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>25(OH)D below 25 nmol/L affects ~10–20% globally, more in South Asia ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Low 25(OH)D reduces calcium absorption → secondary hyperparathyroidism → bone mineral loss and defective mineralisation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds (25 vs 30 vs 50 nmol/L); loading schedules.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; bone pain, muscle weakness, falls, fractures; children: bowed legs, wrist widening, delayed walking, hypocalcaemic seizures.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Hypophosphataemic rickets, CKD-MBD, primary hyperparathyroidism, polymyalgia rheumatica, myositis, malignancy (bone pain).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>25(OH)D in symptomatic/high-risk; calcium, phosphate, ALP, PTH, U&E, LFT.</li><li>Coeliac screen if refractory; X-ray for rickets/Looser zones.</li></ul>
` },

{ id: "staging", title: "Vitamin D tool", html: `
<p>Enter level and weight: the tool classifies and suggests a regimen.</p>
<div class="calc" data-calc="vitdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>&lt; 25 nmol/L or symptomatic: loading (~300,000 IU over 6–10 weeks, e.g. 50,000 IU weekly × 6) then maintenance.${r(2)}</li><li>25–50 with risk factors: maintenance 800–2000 IU daily.${r(1)}</li><li>Correct before antiresorptive therapy.</li><li>Ensure dietary calcium 700–1000 mg/day.</li><li>Recheck adjusted calcium at 1 month.${r(2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cholecalciferol")}; ${dr("calcium_vitd")}; ${dr("calcium_carbonate")}; ${dr("calcitriol")} (CKD/hypoparathyroidism only); ergocalciferol (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/breastfeeding: 400 IU daily (higher if deficient).</li><li>Infants: 400 IU daily if breastfed.</li><li>Malabsorption/obesity: higher doses.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Level 15 nmol/L before alendronate", "Load first, then start"],["High calcium after loading", "Stop; look for primary hyperparathyroidism"],["Sarcoidosis + low vitamin D", "Caution — hypercalcaemia risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Osteomalacia, rickets, fractures, hypocalcaemia; vitamin D toxicity if overtreated.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Routine re-testing not needed unless symptoms persist or malabsorption.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Symptomatic / high-risk", [F.s("25(OH)D, Ca, PO₄, ALP, PTH"), F.a, F.d("Level?"), F.b([["&lt; 25", F.e("Load then maintain")], ["25–50", F.e("Maintain if risk factors")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Screening everyone", "Cost, overtreatment", "Test if indicated"],["Annual mega-dose", "Falls/fractures", "Daily or weekly"],["Bisphosphonate with deficiency", "Hypocalcaemia", "Correct first"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Adult disease from deficiency?", "Osteomalacia.")}
${qa("Intern/MO", "Deficiency threshold (UK)?", "&lt; 25 nmol/L.")}
${qa("Specialist", "Typical loading total?", "~300,000 IU over 6–10 weeks.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gloucestershire Hospitals. Vitamin D guideline (via search summary). <a href="https://www.gloshospitals.nhs.uk/documents/2020/VitaminD_nrA2PWf.pdf" target="_blank" rel="noopener">NHS</a></li>
<li id="ref-2">GPnotebook. Management of vitamin D deficiency in adults (via search summary). <a href="https://gpnotebook.com/en-GB/pages/nutrition/vitamin-d-deficiency/management-of-vitamin-d-deficiency-in-adults" target="_blank" rel="noopener">GPnotebook</a></li>
<li id="ref-3">Australian Prescriber vitamin D table (PMC9584792) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9584792/table/t1" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Thresholds, loading, maintenance, calcium check", "<span class='warn'>Search summary</span>", "UK guidelines"],["Endocrine Society 2024, NICE", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "vitdcalc"]], "qc")}
` }
]
});
