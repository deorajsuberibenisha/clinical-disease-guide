/* Metabolic syndrome — NEW (batch N-269, 22 Dec 2026). Related: obesity-adult, prediabetes, dm-adult, htn-adult, lipids-adult, masld-adult, pcos-adult, osa-adult, cardiovascular-risk-assessment, healthy-diet. Sources (search summaries): Alberti KG, et al. Harmonizing the metabolic syndrome — joint interim statement IDF/NHLBI/AHA/WHF/IAS/IASO (Circulation 2009;120:1640): 3 of 5 criteria, no obligatory component, single cut points except population-specific waist; TG ≥ 1.7 mmol/L, BP ≥ 130/85, fasting glucose ≥ 5.6 mmol/L; HDL &lt; 1.0/1.3 mmol/L (AHA/NHLBI); IDF 2005 Asian waist ≥ 90/80 cm (some tables 85/80). Prevalence, risk ratios, DPP/DPS and treatment targets recalled, marked. Calculator: metsyncalc. */
registerPage({
id: "metabolic-syndrome",
title: "Metabolic syndrome",
subtitle: "A cluster of interrelated cardiometabolic risk factors driven by central (visceral) obesity and insulin resistance. It roughly doubles cardiovascular risk and increases the risk of type 2 diabetes about fivefold. It affects about 20–30% of adults worldwide and is rising quickly in South Asia. Harmonised definition (IDF/AHA/NHLBI/WHF/IAS/IASO, 2009): any 3 of 5: Raised waist circumference (population-specific: South and East Asians 90 cm or more for men and 80 cm or more for women by IDF; Europids 94/80 cm by IDF or 102/88 cm by AHA); Triglycerides 1.7 mmol/L (150 mg/dL) or more, or on treatment; HDL under 1.0 mmol/L (40 mg/dL) in men or under 1.3 mmol/L (50 mg/dL) in women, or on treatment; BP 130/85 or more, or on antihypertensives; Fasting glucose 5.6 mmol/L (100 mg/dL) or more, or on treatment for diabetes; Associated: MASLD (fatty liver), PCOS, OSA, gout and hyperuricaemia, CKD, prothrombotic and proinflammatory state, some cancers, depression. Assessment: waist (midway between the lowest rib and the iliac crest), BMI, BP, fasting lipids, fasting glucose or HbA1c, ALT, urate, urine ACR, eGFR; estimate 10-year CVD risk (WHO/ISH charts for South-East Asia, or QRISK/SCORE2); screen for OSA symptoms, PCOS, depression. Management: treat the whole person and each component. Lifestyle is the core treatment: 5–10% weight loss (reduces progression to diabetes by about 58%, DPP and Finnish DPS); at least 150 minutes a week of moderate activity plus resistance training; Mediterranean-style or DASH diet; less refined carbohydrate, sugary drinks and salt; stop smoking; limit alcohol; sleep 7–9 hours; Blood pressure: target under 130/80 (ACE inhibitor or ARB first if diabetes or albuminuria); Lipids: statin according to CVD risk; triglycerides: lifestyle and alcohol reduction, glycaemic control; Glucose: metformin for prediabetes at high risk (e.g. BMI 35 or more, under 60, previous GDM); GLP-1 receptor agonists or SGLT2 inhibitors once diabetes is present; Obesity pharmacotherapy (GLP-1 RA, tirzepatide) or bariatric surgery for those eligible; Aspirin is not routinely recommended for primary prevention; Review at least annually;",
age: "Adults (paediatric definitions differ)", specs: ["medicine","endo","cardio"],
keywords: ["metabolic syndrome","harmonised definition 2009","waist circumference Asian 90 80 cm","central obesity insulin resistance","triglycerides HDL blood pressure fasting glucose criteria","metabolic syndrome cardiovascular risk","metabolic syndrome diabetes risk","lifestyle weight loss 5-10 percent","DASH Mediterranean diet","MASLD metabolic syndrome","syndrome X","cardiometabolic risk South Asia"],
related: ["obesity-adult","prediabetes","dm-adult","htn-adult","lipids-adult","masld-adult","pcos-adult","osa-adult","cardiovascular-risk-assessment","healthy-diet"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Metabolic syndrome = any 3 of: raised waist (Asians ≥ 90 cm men/≥ 80 cm women), TG ≥ 1.7, low HDL (&lt; 1.0 men/&lt; 1.3 women), BP ≥ 130/85, fasting glucose ≥ 5.6 mmol/L; it doubles CVD risk and greatly raises diabetes risk; treat with lifestyle (5–10% weight loss, 150 min activity), plus BP, lipid and glucose management by overall risk.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Criteria</h4><p>3 of 5.</p></div>
<div><h4>Waist</h4><p>90/80 (Asian).</p></div>
<div><h4>CVD</h4><p>×2.</p></div>
<div><h4>Diabetes</h4><p>×5.</p></div>
<div><h4>Core</h4><p>Lifestyle.</p></div>
<div><h4>Weight</h4><p>Lose 5–10%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Bhutan's STEPS surveys show rising central obesity, hypertension and raised glucose; high salt (suja butter tea), refined rice, and reduced physical activity in towns contribute — screen waist, BP and glucose at NCD clinics (PEN protocol) and use culturally adapted diet advice ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A practical label for high cardiometabolic risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Visceral adiposity → free fatty acids, adipokines → insulin resistance, dyslipidaemia, hypertension, inflammation.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Waist cut-offs; clinical value of the label beyond components.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Central obesity, acanthosis nigricans, skin tags; often asymptomatic.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Cushing syndrome, hypothyroidism, PCOS, drug-induced (antipsychotics, steroids).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Waist, BP, fasting lipids, glucose/HbA1c, ALT, urate, ACR, eGFR.</li></ul>
` },

{ id: "staging", title: "Metabolic syndrome calculator", html: `
<p>Enter measurements: the tool counts criteria and suggests actions.</p>
<div class="calc" data-calc="metsyncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Lifestyle + risk-based treatment of components.${r(2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metformin")}; ${dr("atorvastatin")}; ${dr("enalapril")} or ARB; GLP-1 RA/SGLT2i when indicated.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>South Asians: lower waist and BMI thresholds, earlier diabetes.</li><li>Antipsychotic users: monitor metabolic parameters.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Waist 96 cm, TG 2.2, BP 136/88", "3/5 — lifestyle, CVD risk, statin as indicated"],["Normal BMI, high waist (Asian)", "Still high risk — measure waist"],["Prediabetes, BMI 36, age 45", "Lifestyle + consider metformin"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CVD, T2D, MASLD/cirrhosis, CKD, OSA.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Annual review of components and risk.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Cardiometabolic screen", [F.s("Waist, BP, lipids, glucose"), F.a, F.d("≥ 3 criteria?"), F.b([["Yes", F.e("Metabolic syndrome — lifestyle + treat components")], ["No", F.e("Treat individual risks, rescreen")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using BMI only in Asians", "Missed risk", "Measure waist"],["Treating numbers not person", "Poor adherence", "Lifestyle support"],["Ignoring fatty liver", "Missed fibrosis", "FIB-4"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "How many criteria?", "3 of 5.")}
${qa("Intern/MO", "Asian waist cut-offs (IDF)?", "≥ 90 cm men, ≥ 80 cm women.")}
${qa("Specialist", "Weight loss to reduce diabetes?", "5–10% (≈ 58% reduction).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Alberti KG, et al. Harmonizing the metabolic syndrome (Circulation 2009) (via search summary). <a href="https://www.world-heart-federation.org/wp-content/uploads/2017/05/1640.full_.pdf" target="_blank" rel="noopener">WHF PDF</a></li>
<li id="ref-2">Comparison of metabolic syndrome definitions (table) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7245414/table/T1" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Knowler WC, et al. Diabetes Prevention Program (NEJM 2002) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/11832527/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Criteria and cut-offs", "<span class='warn'>Search summary</span>", "Harmonised 2009"],["Risk figures, treatment", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "metsyncalc"]], "qc")}
` }
]
});
