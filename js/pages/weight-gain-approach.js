/* Unexplained weight gain: approach — NEW (batch N-246, 22 Dec 2026). Related: obesity-adult, cushing-syndrome, thyroid-adult, pcos-adult, oedema-adult, hf-adult, eating-disorders, antipsychotic-adverse-effects, osa-adult, menopause-adult. Sources: no search run for this topic this batch — content recalled from NICE CG189/NG246 (obesity identification; Asian BMI thresholds 23/27.5), WHO expert consultation 2004 (Asian BMI), Endocrine Society 2008 Cushing screening guideline, IDF waist circumference criteria, marked. Calculator: wtgaincalc. */
registerPage({
id: "weight-gain-approach",
title: "Unexplained weight gain: approach",
subtitle: "Weight gain is usually from a positive energy balance, but look for medical causes and fluid. Fluid (rapid gain, more than 2 kg in days, with oedema): heart failure, nephrotic syndrome, cirrhosis or ascites, drugs (amlodipine, NSAIDs, glitazones, steroids), hypothyroidism (myxoedema), pregnancy. Fat: Lifestyle: diet, inactivity, sleep deprivation, stopping smoking, alcohol; Drugs: antipsychotics (olanzapine, clozapine), mirtazapine, tricyclics, valproate, gabapentin or pregabalin, insulin and sulfonylureas, glucocorticoids, beta-blockers, progestogen injection (DMPA); Endocrine: hypothyroidism (modest gain, mostly fluid), Cushing syndrome (central obesity, proximal myopathy, wide purple striae, easy bruising, hypertension: screen with overnight dexamethasone suppression test or late-night salivary cortisol), PCOS, insulinoma (rare), growth hormone deficiency, hypothalamic damage; Menopause; Depression, binge-eating disorder; Genetic syndromes in childhood-onset obesity; Assess: BMI (Asian cut-offs: 23 overweight, 27.5 obese), waist circumference (Asian men 90 cm, women 80 cm); Timeline, drugs, diet, sleep (OSA), mood; Oedema, striae, hirsutism; Tests: TFT, HbA1c, lipids, LFT (MASLD), U&E and urine protein if oedema; cortisol tests only if clinical features suggest Cushing. Management: Treat the cause; switch weight-gaining drugs where possible (metformin can offset antipsychotic gain); Structured diet and activity, behavioural support; Pharmacotherapy (GLP-1 receptor agonists: semaglutide, tirzepatide) for BMI 30 or more, or 27 or more with comorbidity. Use lower Asian thresholds where guidance allows; Bariatric surgery for severe obesity;",
age: "Adults", specs: ["endo","medicine"],
keywords: ["weight gain","unexplained weight gain","fluid vs fat weight gain","drug-induced weight gain antipsychotic","Cushing syndrome screening dexamethasone","hypothyroidism weight","PCOS weight gain","Asian BMI cut-off 23 27.5","waist circumference Asian","binge eating disorder","GLP-1 agonist obesity","nephrotic oedema weight"],
related: ["obesity-adult","cushing-syndrome","thyroid-adult","pcos-adult","oedema-adult","hf-adult","eating-disorders","antipsychotic-adverse-effects","osa-adult","menopause-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rapid gain with oedema = fluid (heart, kidney, liver, drugs); gradual gain — review drugs (antipsychotics, insulin, steroids, DMPA), sleep, mood and diet; screen TFT and HbA1c; test for Cushing only if specific features (striae, proximal myopathy, bruising, hypertension); use Asian BMI cut-offs (23/27.5).${r(1,2,3)}</p>
<div class="glance">
<div><h4>Fast + oedema</h4><p>Fluid.</p></div>
<div><h4>Drugs</h4><p>Review.</p></div>
<div><h4>Bloods</h4><p>TFT, HbA1c.</p></div>
<div><h4>Striae, myopathy</h4><p>Cushing.</p></div>
<div><h4>Asian BMI</h4><p>23 / 27.5.</p></div>
<div><h4>Treat</h4><p>Lifestyle ± GLP-1.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Overweight and obesity are rising in Bhutan with urbanisation; use Asian BMI cut-offs; steroid-containing traditional or unlicensed remedies can cause Cushingoid weight gain — ask specifically ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Separate fluid from fat, then look for causes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Energy imbalance; fluid retention; hormonal effects on appetite and fat distribution.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BMI thresholds for pharmacotherapy in Asians.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Timeline, distribution, oedema, striae, mood, snoring.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Lifestyle, drugs, hypothyroidism, Cushing, PCOS, HF, nephrotic, cirrhosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>TFT, HbA1c, lipids, LFT, U&amp;E.</li><li>Cortisol screening if features.</li></ul>
` },

{ id: "staging", title: "Weight gain tool", html: `
<p>Enter measurements and features: the tool suggests causes and plan.</p>
<div class="calc" data-calc="wtgaincalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Cause-directed; lifestyle; drugs.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("metformin")} (antipsychotic gain); semaglutide; ${dr("thyroxine")} (if hypothyroid); ${dr("furosemide")} (fluid).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: expected gain.</li><li>Severe mental illness: monitor weight on antipsychotics.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["5 kg in 2 weeks, ankle oedema, orthopnoea", "HF — BNP, echo"],["On olanzapine, 10 kg in 6 months", "Switch/add metformin"],["Central obesity, purple striae, hypertension", "Overnight dexamethasone test"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Diabetes, CVD, OSA, MASLD, osteoarthritis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Regular weight, BP, HbA1c.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Weight gain", [F.s("Rapid with oedema?"), F.a, F.d("Fluid?"), F.b([["Yes", F.e("Heart, kidney, liver, drugs")], ["No", F.e("Drugs, endocrine, lifestyle")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Cortisol test for everyone", "False positives", "Test if features"],["Missing drug cause", "Ongoing gain", "Medication review"],["Western BMI cut-offs", "Under-treatment", "Asian thresholds"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Asian obesity BMI?", "≥ 27.5.")}
${qa("Intern/MO", "Cushing screen?", "Overnight 1 mg dexamethasone.")}
${qa("Specialist", "Antipsychotic weight gain?", "Switch or add metformin.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NICE. Overweight and obesity management (NG246) (recalled, not searched). <a href="https://www.nice.org.uk/guidance/ng246" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-2">WHO expert consultation. BMI for Asian populations (Lancet 2004) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/14726171/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Nieman LK, et al. Diagnosis of Cushing syndrome (Endocrine Society 2008) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/18334580/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Causes, thresholds, Cushing screen", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "wtgaincalc"]], "qc")}
` }
]
});
