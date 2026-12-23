/* Hypercalcaemia — NEW (batch N-190, 22 Dec 2026). Related: calcium-adult, hyperparathyroidism, myeloma-adult, oncology-emergencies, sarcoidosis, tb-adult, aki-adult, breast-cancer-adult, lung-cancer-adult, phosphate-disorders. Sources (search summaries): Walsh J, Gittoes N, Selby P. Society for Endocrinology endocrine emergency guidance: emergency management of acute hypercalcaemia in adult patients (Endocr Connect 2016, EC-16-0055; endocrinology.org PDF; DOAJ; NHS Borders; Medthority; Bioscientifica). Endocrine Society 2022 guideline on hypercalcaemia of malignancy (PMC10541286 context): approach depends on mechanism and severity; severe/rapid rise → nephrogenic DI, dehydration, AKI; check vitamin D before antiresorptives; renal function before IV bisphosphonates. Severity bands (mild &lt; 3.0, moderate 3.0–3.5, severe &gt; 3.5 mmol/L), 4–6 L saline in 24 h guided by cardiac/renal status, zoledronic acid 4 mg (dose adjust renal), pamidronate, calcitonin short-lived, denosumab in renal impairment, glucocorticoids for vitamin D/granuloma/lymphoma, dialysis for refractory/renal failure, stop thiazides/calcium/vitamin D, FHH urine Ca:Cr clearance ratio &lt; 0.01 recalled, marked. Calculator: hypercalccalc. */
registerPage({
id: "hypercalcaemia",
title: "Hypercalcaemia",
subtitle: "Hypercalcaemia (adjusted calcium > 2.6 mmol/L) is a common endocrine emergency. About 90% of cases are primary hyperparathyroidism (outpatients) or malignancy (inpatients: PTHrP, bone metastases, myeloma, lymphoma). Other causes are vitamin D excess, granulomatous disease (sarcoidosis, TB), thiazides, lithium, immobilisation, thyrotoxicosis and familial hypocalciuric hypercalcaemia. Symptoms include \"bones, stones, groans, moans\", polyuria, dehydration, confusion, short QT and AKI. Check PTH first to separate PTH-dependent from PTH-independent causes. For severe (> 3.5 mmol/L) or symptomatic cases, the Society for Endocrinology emergency guidance advises IV 0.9% saline rehydration, then IV bisphosphonate (zoledronic acid) once hydrated, with denosumab or calcitonin as alternatives, and treating the cause.",
age: "Adults (older women — PTH; any age — malignancy)", specs: ["endo","medicine","emerg","onc"],
keywords: ["hypercalcaemia","high calcium","primary hyperparathyroidism","hypercalcaemia of malignancy","PTHrP","zoledronic acid","IV fluids calcium","denosumab hypercalcaemia","vitamin D toxicity","sarcoidosis calcium","familial hypocalciuric hypercalcaemia","short QT"],
related: ["calcium-adult","hyperparathyroidism","myeloma-adult","oncology-emergencies","sarcoidosis","tb-adult","aki-adult","breast-cancer-adult","lung-cancer-adult","phosphate-disorders"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Society for Endocrinology emergency guidance covers initial assessment and management;${r(1)} severe or rapidly rising calcium causes dehydration and AKI;${r(2)} check renal function and vitamin D before IV bisphosphonate.${r(2)}</p>
<div class="glance">
<div><h4>Adjust</h4><p>For albumin.</p></div>
<div><h4>First test</h4><p>PTH.</p></div>
<div><h4>Common</h4><p>PTH, cancer.</p></div>
<div><h4>Severe</h4><p>&gt; 3.5 mmol/L.</p></div>
<div><h4>Treat</h4><p>IV saline.</p></div>
<div><h4>Then</h4><p>Zoledronate.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In confused, dehydrated older patients, check calcium and albumin; start 0.9% saline while arranging PTH and cancer work-up ${LB.loc()}. TB is a cause of granulomatous hypercalcaemia locally; IV bisphosphonates may be limited to referral centres ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Hypercalcaemia of malignancy implies poor prognosis (median survival months) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Increased bone resorption (PTH, PTHrP, metastases, cytokines), increased gut absorption (calcitriol excess), reduced renal excretion (dehydration, thiazides).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Fluid volumes and first-line antiresorptive vary; denosumab in renal impairment.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Fatigue, polyuria, thirst, constipation, abdominal pain, nausea, confusion, depression, renal stones, bone pain, pancreatitis, short QT, arrhythmia, coma.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Primary/tertiary hyperparathyroidism, malignancy (PTHrP, lytic, calcitriol in lymphoma), myeloma, vitamin D/A toxicity, sarcoidosis/TB, milk-alkali, thiazide, lithium, thyrotoxicosis, adrenal insufficiency, immobilisation, FHH.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Adjusted calcium (repeat), phosphate, albumin, creatinine, ALP, magnesium, ECG.</li><li>PTH (high/inappropriately normal = PTH-dependent); if suppressed — PTHrP, 25-OH and 1,25-(OH)₂ vitamin D, SPEP/FLC, TFTs, CXR, imaging for malignancy.</li><li>Urine calcium:creatinine clearance ratio (FHH).</li></ul>
` },

{ id: "staging", title: "Hypercalcaemia tool", html: `
<p>Enter values: the tool adjusts calcium, grades severity and suggests steps.</p>
<div class="calc" data-calc="hypercalccalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stop contributing drugs (thiazides, calcium, vitamin D, lithium).</li><li>IV 0.9% saline (e.g. 4–6 L/24 h if tolerated), monitor fluid balance.${r(1)}</li><li>After rehydration: zoledronic acid (dose for renal function) or pamidronate; denosumab if renal impairment; calcitonin for rapid short-term effect.${r(2)}</li><li>Glucocorticoids for vitamin D excess, granulomatous disease, lymphoma.</li><li>Haemodialysis for severe refractory hypercalcaemia with kidney failure.</li><li>Definitive: parathyroidectomy or cancer treatment.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("hydrocortisone_iv")}; ${dr("furosemide")} (only after volume repletion, if overloaded); zoledronic acid, pamidronate, denosumab, calcitonin (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Heart failure/CKD: cautious fluids, close monitoring.</li><li>Pregnancy: primary hyperparathyroidism — surgery in 2nd trimester.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Calcium 3.8, confused, AKI", "IV saline, zoledronate when hydrated (renal dose), urgent cause"],["Calcium 2.75, PTH high, asymptomatic", "Primary hyperparathyroidism — surgical criteria"],["Low PTH, high 1,25-vitamin D", "Granulomatous disease/lymphoma — steroids"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>AKI, nephrocalcinosis, stones, arrhythmia, pancreatitis, coma.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Calcium daily in acute phase; renal function; rebound after bisphosphonate effect (2–4 weeks).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adjusted calcium &gt; 2.6", [F.s("Repeat; PTH; ECG"), F.a, F.d("Severe/symptomatic?"), F.b([["Yes", F.e("IV saline → bisphosphonate; treat cause")], ["No", F.e("Outpatient work-up by PTH")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Furosemide before rehydration", "Worse AKI", "Fluids first"],["Not adjusting for albumin", "Missed hypercalcaemia", "Adjust"],["Bisphosphonate without renal check", "Nephrotoxicity", "Dose adjust"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Two commonest causes?", "Primary hyperparathyroidism and malignancy.")}
${qa("Intern/MO", "First treatment for severe hypercalcaemia?", "IV 0.9% saline.")}
${qa("Specialist", "Key first discriminating test?", "PTH.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Society for Endocrinology. Emergency guidance: acute hypercalcaemia in adults (via search summary). <a href="https://www.endocrinology.org/media/4277/emergency-guidance_acute-hypercalcaemia-in-adults.pdf" target="_blank" rel="noopener">SfE</a></li>
<li id="ref-2">Endocrine Society guideline context — hypercalcaemia of malignancy (PMC10541286) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10541286" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Emergency management of acute hypercalcaemia in adult patients (DOAJ record) (via search summary). <a href="https://doaj.org/article/6dea33c153d9469cb840422b379f251a" target="_blank" rel="noopener">DOAJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Guidance existence, AKI/DI risk, pre-bisphosphonate checks", "<span class='warn'>Search summary</span>", "SfE/Endocrine Society"],["Severity bands, fluid volume, doses", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "hypercalccalc"]], "qc")}
` }
]
});
