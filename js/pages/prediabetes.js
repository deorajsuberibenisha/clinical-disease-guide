/* Prediabetes (impaired fasting glucose / impaired glucose tolerance) — NEW (batch N-197, 22 Dec 2026). Related: dm-adult, obesity-adult, masld-adult, pcos-adult, dm-pregnancy, htn-adult, lipids-adult, obesity-child, nutrition-adult, vitamin-d-deficiency. Sources (search summaries): ADA Standards of Care in Diabetes 2026 (PMC12690170; PMC12690167) section on prevention or delay: DPP goals ≥ 7% weight loss and 150 min/week moderate activity; ≥ 150 min/week activity even without weight goal reduced incidence 44%; metformin nearly as effective initially, lifestyle superior long-term; B12 monitoring on metformin; intensive lifestyle programme ≥ 7% weight loss Grade A (secondary summary). ADA Standards 2027 press release (14 Dec 2026) and SOC 2027 PDF: 5–7% initial weight loss goal, preference for GLP-1 RA–based therapies. AAFP 2022 Prevention or delay of T2DM (ADA). ADA thresholds (A1C 5.7–6.4%, FPG 100–125 mg/dL, 2-h 140–199), WHO/NICE IFG 6.1–6.9 and HbA1c 42–47 mmol/mol, DPP 58% reduction, metformin criteria (BMI ≥ 35, &lt; 60 y, prior GDM), South Asian BMI ≥ 23, annual test, 5–10%/yr progression recalled, marked. Calculator: predmcalc. */
registerPage({
id: "prediabetes",
title: "Prediabetes (impaired fasting glucose / impaired glucose tolerance)",
subtitle: "Prediabetes is blood glucose above normal but below the diabetes threshold. ADA cut-offs are HbA1c 5.7–6.4%, fasting glucose 5.6–6.9 mmol/L, or 2-hour OGTT glucose 7.8–11.0 mmol/L. WHO and NICE use a fasting glucose of 6.1–6.9 and an HbA1c of 6.0–6.4%. About 5–10% progress to type 2 diabetes each year, and cardiovascular risk is raised. South Asians develop it at lower BMI (screen if BMI ≥ 23). The Diabetes Prevention Program showed that at least 7% weight loss plus 150 minutes a week of moderate activity cut progression by 58%, and activity alone helped. Metformin (grade A) suits high-risk people (BMI ≥ 35, age < 60, previous GDM). ADA 2027 now sets a 5–7% weight-loss goal and favours GLP-1-based therapy where indicated. Recheck glycaemia yearly and manage blood pressure, lipids and smoking.",
age: "Adults (also adolescents with obesity)", specs: ["endo","medicine","ph"],
keywords: ["prediabetes","impaired fasting glucose","impaired glucose tolerance","HbA1c 5.7","non-diabetic hyperglycaemia","diabetes prevention programme","lifestyle intervention diabetes","metformin prevention","insulin resistance","metabolic syndrome","South Asian diabetes risk","OGTT"],
related: ["dm-adult","obesity-adult","masld-adult","pcos-adult","dm-pregnancy","htn-adult","lipids-adult","obesity-child","nutrition-adult","vitamin-d-deficiency"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">DPP: ≥ 7% weight loss + 150 min/week activity;${r(1)} activity alone reduced incidence 44%; metformin less durable than lifestyle;${r(1)} ADA 2027: 5–7% weight-loss goal, GLP-1-based therapy preferred where drugs used.${r(2)}</p>
<div class="glance">
<div><h4>HbA1c</h4><p>5.7–6.4%.</p></div>
<div><h4>FPG</h4><p>5.6–6.9.</p></div>
<div><h4>2-h</h4><p>7.8–11.0.</p></div>
<div><h4>Lifestyle</h4><p>Weight ↓ 5–7%.</p></div>
<div><h4>Drug</h4><p>Metformin.</p></div>
<div><h4>Retest</h4><p>Yearly.</p></div>
</div>
${box("bt", "Bhutan note", `<p>STEPS surveys show rising diabetes and raised fasting glucose in Bhutan; use the HISC/PEN NCD screening at BHUs (fasting glucose or HbA1c) for adults ≥ 40 or with risk factors ${LB.loc()}. Counsel on reducing sugary suja/tea, refined rice portions, alcohol, and on daily walking ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~1 in 3 adults in many countries; 5–10% progress yearly ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Insulin resistance (visceral fat, inactivity, genetics) with progressive beta-cell dysfunction.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds (ADA vs WHO/NICE); weight goal 7% vs 5–7%.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Usually asymptomatic; acanthosis nigricans, central obesity, PCOS, MASLD, hypertension.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Diabetes (repeat confirms), stress hyperglycaemia, steroid-induced, HbA1c artefact (anaemia, haemoglobinopathy, CKD).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>HbA1c or fasting glucose (OGTT if available); repeat to confirm.</li><li>Lipids, BP, BMI/waist, ALT, urine ACR; CVD risk.</li></ul>
` },

{ id: "staging", title: "Prediabetes tool", html: `
<p>Enter results: the tool classifies glycaemia and suggests action.</p>
<div class="calc" data-calc="predmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Intensive lifestyle: weight loss 5–7% or more, 150 min/week activity, diet quality.${r(1,2)}</li><li>Metformin for high risk (BMI ≥ 35, &lt; 60 years, prior GDM); monitor B12.${r(1)}</li><li>Treat BP, lipids, smoking.</li><li>GLP-1-based therapy if obesity indication.${r(2)}</li><li>Retest yearly.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metformin")}; ${dr("atorvastatin")}; semaglutide, tirzepatide (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Prior GDM: test every 1–3 years; metformin effective.</li><li>Adolescents: lifestyle, family-based.</li><li>South Asians: screen at BMI ≥ 23.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HbA1c 6.2%, BMI 37, age 45", "Lifestyle + metformin"],["HbA1c 6.0% with thalassaemia trait", "Use fasting glucose/OGTT"],["Normal BMI, IFG", "Still lifestyle; South Asian risk"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Type 2 diabetes, CVD, early microvascular change, MASLD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual HbA1c/FPG; weight and activity review.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("At-risk adult", [F.s("HbA1c or FPG"), F.a, F.d("Prediabetes range?"), F.b([["Yes", F.e("Lifestyle ± metformin; yearly test")], ["Diabetes range", F.e("Confirm and treat")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it 'borderline' and ignoring", "Progression", "Structured programme"],["HbA1c in anaemia", "Misleading", "Use glucose"],["No CVD risk review", "Missed risk", "BP/lipids"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ADA HbA1c range?", "5.7–6.4%.")}
${qa("Intern/MO", "Most effective prevention?", "Intensive lifestyle change.")}
${qa("Specialist", "DPP weight goal?", "≥ 7% weight loss.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ADA Standards of Care 2026: prevention or delay of diabetes (PMC12690170) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12690170" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">ADA releases Standards of Care in Diabetes 2027 (via search summary). <a href="https://diabetes.org/newsroom/press-releases/american-diabetes-association-releases-standards-care-diabetes-2027" target="_blank" rel="noopener">ADA</a></li>
<li id="ref-3">AAFP. Prevention or delay of T2DM: ADA recommendations (via search summary). <a href="https://www.aafp.org/afp/2022/0400/p438.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DPP goals, 44%, metformin vs lifestyle, ADA 2027 change", "<span class='warn'>Search summary</span>", "ADA 2026/2027"],["Thresholds, metformin criteria", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "predmcalc"]], "qc")}
` }
]
});
