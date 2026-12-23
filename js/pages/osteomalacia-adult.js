/* Osteomalacia in adults — NEW (batch N-270, 22 Dec 2026). Related: vitamin-d-deficiency, rickets-child, raised-alp-approach, osteoporosis-adult, phosphate-disorders, ckd-mineral-bone-disorder, coeliac-malabsorption, hyperparathyroidism, renal-tubular-acidosis, muscle-weakness-approach. Sources: no search run for this topic this batch — content recalled from Global consensus recommendations on prevention and management of nutritional rickets and osteomalacia (Munns 2016), NOS UK vitamin D guideline (2018/2020: loading 300,000 IU), Endocrine Society vitamin D guideline (2011/2024), XLH international guideline (Haffner 2019), tumour-induced osteomalacia reviews, MHRA ferric carboxymaltose hypophosphataemia warning (2020), marked. Calculator: osteomalaciacalc. */
registerPage({
id: "osteomalacia-adult",
title: "Osteomalacia in adults",
subtitle: "Defective mineralisation of newly formed bone (osteoid) in adults, causing soft bones. Rickets is the childhood equivalent, affecting the growth plates. Causes: Vitamin D deficiency (most common): little sun exposure (covered clothing, indoor living, dark skin at high latitude), dietary lack, malabsorption (coeliac, bariatric surgery, pancreatic insufficiency), liver disease, CKD (reduced 1-alpha hydroxylation), anticonvulsants (phenytoin, carbamazepine) or rifampicin (increased breakdown); Phosphate deficiency (hypophosphataemic osteomalacia): renal phosphate wasting (X-linked hypophosphataemia, tumour-induced osteomalacia from FGF23-secreting tumours, Fanconi syndrome including tenofovir and adefovir), IV iron (ferric carboxymaltose) causing FGF23-mediated hypophosphataemia, phosphate binders or antacids; Others: hypophosphatasia (low ALP), drugs (etidronate, fluoride), renal tubular acidosis; Features: diffuse bone pain and tenderness (pelvis, ribs, spine, legs), proximal muscle weakness and a waddling gait, difficulty climbing stairs, fractures (insufficiency fractures), Looser zones (pseudofractures) on X-ray (pubic rami, femoral neck, ribs, scapula). Often misdiagnosed as fibromyalgia, polymyalgia or myopathy. Investigations (vitamin D deficiency type): low or low-normal calcium, low phosphate, HIGH ALP (bone), raised PTH (secondary hyperparathyroidism), low 25-OH vitamin D (usually under 25–30 nmol/L), low urinary calcium. Hypophosphataemic type: very low phosphate, inappropriately high urinary phosphate (low TmP/GFR), normal or low 1,25-vitamin D, high FGF23. Imaging: X-ray for Looser zones; bone scan; bone biopsy (gold standard, rarely needed). DXA shows low BMD (looks like osteoporosis, so check ALP and vitamin D first before starting bisphosphonates). Treatment: Vitamin D deficiency: colecalciferol loading (e.g. 300,000 IU in total over 6–10 weeks, such as 50,000 IU weekly), then maintenance 800–2000 IU daily; plus calcium 1000–1200 mg/day (diet or supplements). Expect ALP to rise initially then normalise over months; bone pain improves within weeks; Malabsorption: higher doses or calcifediol; treat the cause (gluten-free diet); CKD: activated vitamin D (alfacalcidol or calcitriol) under nephrology; Hypophosphataemic: oral phosphate plus calcitriol; burosumab (anti-FGF23) for XLH or TIO; find and remove the tumour in TIO (68Ga-DOTATATE PET); Monitor calcium (hypercalcaemia risk), phosphate, ALP and PTH at 3 months; Avoid bisphosphonates until osteomalacia is corrected;",
age: "Adults", specs: ["endo","rheum","medicine"],
keywords: ["osteomalacia","adult rickets","vitamin D deficiency bone pain","Looser zones pseudofractures","proximal myopathy waddling gait","high ALP low phosphate","secondary hyperparathyroidism vitamin D","hypophosphataemic osteomalacia FGF23","tumour induced osteomalacia","ferric carboxymaltose hypophosphataemia","colecalciferol loading dose","bisphosphonate avoid osteomalacia"],
related: ["vitamin-d-deficiency","rickets-child","raised-alp-approach","osteoporosis-adult","phosphate-disorders","ckd-mineral-bone-disorder","coeliac-malabsorption","hyperparathyroidism","renal-tubular-acidosis","muscle-weakness-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bone pain, proximal weakness, waddling gait and high ALP with low phosphate/vitamin D = osteomalacia (Looser zones on X-ray); usually vitamin D deficiency (load colecalciferol ~300,000 IU then 800–2000 IU/day + calcium), but think phosphate wasting (FGF23: XLH, tumour, IV iron, tenofovir) if phosphate is very low; correct before any bisphosphonate.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Pain</h4><p>Bone + weakness.</p></div>
<div><h4>Labs</h4><p>↑ALP, ↓PO₄.</p></div>
<div><h4>X-ray</h4><p>Looser zones.</p></div>
<div><h4>Treat</h4><p>Load vitamin D.</p></div>
<div><h4>PO₄ wasting</h4><p>FGF23.</p></div>
<div><h4>Avoid</h4><p>Early bisphosphonate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Despite high altitude sun, vitamin D deficiency occurs in Bhutan among women who stay indoors, older people, monks and nuns in retreat, and people with TB on rifampicin or epilepsy on phenytoin — check ALP and vitamin D in unexplained bone pain or weakness ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Treatable cause of pain and weakness ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Low calcium × phosphate product → unmineralised osteoid.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Vitamin D thresholds and loading regimens.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Bone pain, tenderness, proximal myopathy, fractures.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Osteoporosis, fibromyalgia, PMR, myositis, metastases, myeloma, Paget's.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Ca, PO₄, ALP, PTH, 25-OH-D, U&amp;E, LFT, coeliac serology; urine phosphate (TmP/GFR); X-rays.</li></ul>
` },

{ id: "staging", title: "Osteomalacia tool", html: `
<p>Enter labs: the tool suggests type and treatment.</p>
<div class="calc" data-calc="osteomalaciacalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Replace vitamin D/calcium or phosphate; treat cause.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("cholecalciferol")}; ${dr("calcium_carbonate")}; ${dr("calcitriol")} (CKD/phosphate wasting); oral phosphate; burosumab (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy/breastfeeding: maternal deficiency → neonatal hypocalcaemia/rickets.</li><li>After bariatric surgery: lifelong supplementation.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Low BMD on DXA, ALP high", "Check vitamin D before bisphosphonate"],["Severe hypophosphataemia after IV iron", "Ferric carboxymaltose effect — phosphate, switch iron"],["Very low phosphate, high urine PO₄, normal vitamin D", "FGF23 — search for tumour (TIO)"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Fractures, disability, falls.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Ca, PO₄, ALP, PTH at 3 months.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Bone pain + high ALP", [F.s("Ca, PO₄, PTH, 25-OH-D"), F.a, F.d("Vitamin D low?"), F.b([["Yes", F.e("Load vitamin D + calcium")], ["No", F.e("Phosphate wasting / other — specialist")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Bisphosphonate in osteomalacia", "Worse hypocalcaemia, pain", "Correct first"],["Labelling fibromyalgia", "Missed diagnosis", "Check ALP, vitamin D"],["Ignoring phosphate", "Missed FGF23 disorder", "Measure PO₄"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "X-ray sign?", "Looser zones (pseudofractures).")}
${qa("Intern/MO", "Typical labs?", "↑ALP, ↓PO₄, ↓25-OH-D, ↑PTH.")}
${qa("Specialist", "Tumour-induced osteomalacia mediator?", "FGF23.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Munns CF, et al. Global consensus on nutritional rickets (2016) (recalled, not searched). <a href="https://pubmed.ncbi.nlm.nih.gov/26745253/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">National Osteoporosis Society. Vitamin D and bone health guideline (2018) (recalled). <a href="https://theros.org.uk/clinical-publications-and-resources/" target="_blank" rel="noopener">ROS</a></li>
<li id="ref-3">Haffner D, et al. Clinical practice recommendations for XLH (2019) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/31068690/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, labs, treatment", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "osteomalaciacalc"]], "qc")}
` }
]
});
