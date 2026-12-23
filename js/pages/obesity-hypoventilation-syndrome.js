/* Obesity hypoventilation syndrome (OHS) — NEW (batch N-200, 22 Dec 2026). Related: osa-adult, obesity-adult, oxygen-therapy, pulmonary-hypertension, hf-adult, copd-adult, mechanical-ventilation, prediabetes, neuromuscular-child, mpn-polycythaemia. Sources (search summaries): Mokhlesi B, et al. Evaluation and management of obesity hypoventilation syndrome: an official ATS clinical practice guideline (Am J Respir Crit Care Med 2019;200:e6–e24; PMC6680300; PubMed 31368798; Guideline Central; EurekAlert; MedicalXpress; Consultant360; JouleCMA POEM; SOCHOB PDF): five recommendations, low/very low certainty; serum bicarbonate &lt; 27 mmol/L to decide whether to measure PaCO2 in low-to-moderate probability (&lt; 20%); insufficient evidence for other thresholds; stable OHS + severe OSA (AHI ≥ 30) CPAP first rather than NIV; NIV if no/mild-moderate OSA or CPAP inadequate; hospitalised with respiratory failure → discharge on NIV until outpatient testing/titration within 2–3 months; weight loss 25–30% to resolve hypoventilation; bariatric surgery evaluation. Definition (BMI ≥ 30, PaCO2 &gt; 45), ~90% OSA, controlled oxygen, avoid sedatives, pulmonary hypertension, polycythaemia recalled, marked. Calculator: ohscalc. */
registerPage({
id: "obesity-hypoventilation-syndrome",
title: "Obesity hypoventilation syndrome (OHS)",
subtitle: "Obesity hypoventilation syndrome is daytime hypercapnia (PaCO2 > 45 mmHg / 6 kPa) in a person with obesity (BMI ≥ 30) when other causes of hypoventilation are excluded. About 90% also have obstructive sleep apnoea. It is under-recognised and often first found during an acute hypercapnic respiratory failure admission. It carries high morbidity: pulmonary hypertension, cor pulmonale and early death. ATS 2019 suggests using serum bicarbonate in low-to-moderate probability patients (< 27 mmol/L makes OHS very unlikely, so an ABG is unnecessary). For stable OHS with severe OSA (AHI ≥ 30), start CPAP first. Use NIV when there is no severe OSA or CPAP fails. Discharge hospitalised patients on NIV until a sleep study and titration within 2–3 months. Sustained weight loss of 25–30% (often via bariatric surgery) is needed to resolve hypoventilation. Avoid sedatives and give controlled oxygen (SpO2 88–92%).",
age: "Adults with obesity", specs: ["resp","medicine"],
keywords: ["obesity hypoventilation syndrome","OHS","Pickwickian syndrome","hypercapnia obesity","serum bicarbonate 27","CPAP OHS","non-invasive ventilation obesity","sleep hypoventilation","cor pulmonale obesity","bariatric surgery OHS","hypercapnic respiratory failure obesity","controlled oxygen obesity"],
related: ["osa-adult","obesity-adult","oxygen-therapy","pulmonary-hypertension","hf-adult","copd-adult","mechanical-ventilation","prediabetes","neuromuscular-child","mpn-polycythaemia"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Bicarbonate &lt; 27 mmol/L makes OHS unlikely;${r(1,2)} CPAP first if severe OSA, NIV otherwise; discharge admitted patients on NIV;${r(1)} 25–30% sustained weight loss resolves hypoventilation.${r(1,3)}</p>
<div class="glance">
<div><h4>Define</h4><p>BMI ≥ 30 + PaCO₂ &gt; 45.</p></div>
<div><h4>Screen</h4><p>HCO₃ ≥ 27.</p></div>
<div><h4>OSA</h4><p>~90%.</p></div>
<div><h4>Treat</h4><p>CPAP / NIV.</p></div>
<div><h4>Cure</h4><p>Weight loss.</p></div>
<div><h4>O₂</h4><p>88–92%.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Obesity is rising in urban Bhutan; drowsy obese patients with high bicarbonate and CO₂ retention should get controlled oxygen and NIV (BiPAP available at JDWNRH and some regional hospitals) ${LB.loc()}. Sleep studies are limited — clinical diagnosis plus ABG is often used ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Prevalence ~10–20% of obese patients referred for sleep studies ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Reduced chest wall compliance, increased work of breathing, blunted ventilatory drive (leptin resistance) and OSA-related CO₂ loading; renal bicarbonate retention sustains hypercapnia.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>CPAP vs NIV first; bicarbonate threshold.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Daytime sleepiness, snoring, morning headache, dyspnoea, oedema, cyanosis, plethora; acute-on-chronic hypercapnic failure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>COPD, neuromuscular disease, chest wall disease, hypothyroidism, central hypoventilation, sedative use.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Serum bicarbonate; ABG (awake, sitting) if HCO₃ ≥ 27 or high suspicion.</li><li>Polysomnography/polygraphy; spirometry; CXR; echo; TSH; FBC (polycythaemia).</li></ul>
` },

{ id: "staging", title: "OHS tool", html: `
<p>Enter values: the tool screens and suggests therapy.</p>
<div class="calc" data-calc="ohscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Stable OHS + AHI ≥ 30: CPAP first; switch to NIV if inadequate.${r(1)}</li><li>No/mild-moderate OSA: NIV.${r(1)}</li><li>Hospitalised: NIV; discharge on NIV; sleep study in 2–3 months.${r(1)}</li><li>Controlled oxygen (SpO₂ 88–92%); avoid sedatives/opioids.</li><li>Weight loss 25–30%; bariatric surgery referral.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; GLP-1 receptor agonists (plain text); avoid benzodiazepines and opioids.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Perioperative: high risk; NIV/CPAP post-op.</li><li>Pregnancy: rare; close monitoring.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Drowsy, pH 7.28, PaCO₂ 9 kPa, BMI 45", "NIV in HDU"],["Given high-flow O₂, becomes drowsier", "Titrate to 88–92%"],["Not tolerating CPAP", "Mask fitting, NIV"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Cor pulmonale, pulmonary hypertension, arrhythmia, respiratory failure, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Adherence data, ABG/bicarbonate review, weight management.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Obese, sleepy, high HCO₃", [F.s("ABG, sleep study"), F.a, F.d("PaCO₂ &gt; 45 + OSA severe?"), F.b([["Yes", F.e("CPAP (NIV if fails)")], ["No severe OSA", F.e("NIV")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["High-flow oxygen", "CO₂ narcosis", "Controlled O₂"],["Labelled as COPD", "Wrong treatment", "Spirometry"],["Discharged without NIV", "Readmission/death", "Home NIV"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Definition?", "Obesity + daytime hypercapnia, other causes excluded.")}
${qa("Intern/MO", "Screening blood test?", "Serum bicarbonate (&lt; 27 makes OHS unlikely).")}
${qa("Specialist", "First PAP in OHS + severe OSA?", "CPAP.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Mokhlesi B, et al. ATS OHS guideline 2019 (PMC6680300) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6680300" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Guideline Central. Evaluation and management of OHS (via search summary). <a href="https://guidelinecentral.com/guideline/3110" target="_blank" rel="noopener">Guideline Central</a></li>
<li id="ref-3">Consultant360. ATS new guidelines on OHS (via search summary). <a href="https://www.consultant360.com/exclusive/pulmonology/ats-new-guidelines-managing-obesity-hypoventilation-syndrome" target="_blank" rel="noopener">Consultant360</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Bicarbonate, CPAP vs NIV, discharge NIV, weight loss", "<span class='warn'>Search summary</span>", "ATS 2019"],["Definition, oxygen target", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "ohscalc"]], "qc")}
` }
]
});
