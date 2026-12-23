/* Spirometry interpretation — NEW (batch N-217, 22 Dec 2026). Related: copd-adult, asthma-adult, asthma-child, ild-adult, pulmonary-rehab, breathlessness-approach, chronic-cough-adult, neuromuscular-child, obesity-hypoventilation-syndrome, household-air-pollution. Sources (search summaries): Stanojevic S, et al. ERS/ATS technical standard on interpretive strategies for routine lung function tests (Eur Respir J 2022;60:2101499; PubMed 34949706; ERS publications pages; Scribd copy); Arch Bronconeumol 2024 Spanish multicentre study; ERJ 63/2/2301910 commentary: LLN at 5th percentile; fixed FEV1/FVC 0.7 not recommended; obstruction FEV1/FVC below 5th percentile (1.645 z below mean); severity by z-score mild −1.65 to −2.5, moderate −2.51 to −4.0, severe &lt; −4.1 (boundaries vary by source); commentary on gap when FEV1 and FVC z-scores used without ratio; bronchodilator criteria ≥ 12% and 200 mL vs &gt; 10% of predicted (2022) — snippets ambiguous. Quality criteria, patterns, GOLD grades, PRISm recalled, marked. Calculator: spirocalc. */
registerPage({
id: "spirometry-interpretation",
title: "Spirometry interpretation",
subtitle: "Spirometry measures FEV1 (forced expiratory volume in 1 second), FVC (forced vital capacity) and the FEV1/FVC ratio. It is essential for diagnosing COPD, asthma and restrictive disease. Quality first: at least 3 acceptable manoeuvres, repeatable within 150 mL, good effort, no cough, adequate exhalation. ERS/ATS 2022 interpretive standard: use reference equations (GLI) and z-scores, with the lower limit of normal (LLN) at the 5th percentile (z = −1.645), rather than fixed % predicted or a fixed ratio of 0.70. The fixed ratio overdiagnoses obstruction in older people and underdiagnoses it in the young. GOLD still uses post-bronchodilator FEV1/FVC < 0.70 for COPD. Patterns: Obstruction: FEV1/FVC below LLN; a scooped flow-volume loop; Possible restriction: normal or high ratio with low FVC; confirm with lung volumes (TLC below LLN); Mixed: both; PRISm (preserved ratio impaired spirometry): low FEV1 with normal ratio; Upper airway obstruction: flattened loops; Severity (ERS/ATS 2022, FEV1 z-score): mild > −2.5, moderate −2.5 to −4, severe < −4. GOLD grades use FEV1 % predicted (≥ 80, 50–79, 30–49, < 30). Bronchodilator response (ERS/ATS 2022): a > 10% change relative to the predicted value of FEV1 or FVC. Older criterion: ≥ 12% and 200 mL from baseline, supporting asthma. Large reversibility suggests asthma; COPD may show some. Normal spirometry does not exclude asthma (variable airflow, so FeNO, PEF variability or challenge testing may be needed). Low FVC needs lung volumes and DLCO. Interpret in clinical context.",
age: "Adults and children ≥ 6", specs: ["resp","medicine"],
keywords: ["spirometry","spirometry interpretation","FEV1","FVC","FEV1/FVC ratio","obstructive pattern","restrictive pattern","lower limit of normal","z-score lung function","bronchodilator reversibility","GLI reference","PRISm"],
related: ["copd-adult","asthma-adult","asthma-child","ild-adult","pulmonary-rehab","breathlessness-approach","chronic-cough-adult","neuromuscular-child","obesity-hypoventilation-syndrome","household-air-pollution"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">ERS/ATS 2022: use LLN (5th percentile, z −1.645), not fixed 0.70; grade severity by z-score (mild &gt; −2.5, moderate −2.5 to −4, severe &lt; −4); BDR &gt; 10% of predicted.${r(1,2)}</p>
<div class="glance">
<div><h4>Quality</h4><p>3 good blows.</p></div>
<div><h4>Obstructive</h4><p>Ratio &lt; LLN.</p></div>
<div><h4>Restrictive?</h4><p>Low FVC → TLC.</p></div>
<div><h4>Severity</h4><p>z-score.</p></div>
<div><h4>BDR</h4><p>&gt; 10% predicted.</p></div>
<div><h4>COPD</h4><p>GOLD &lt; 0.70.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Spirometry is available at JDWNRH and some regional hospitals; South Asian reference values (GLI "other/mixed") matter — fixed ratios overdiagnose COPD in older adults ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Spirometry is underused in COPD diagnosis ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Obstruction slows expiratory flow (low ratio); restriction reduces volumes (low FVC, normal ratio).</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>LLN vs fixed ratio; BDR criterion; z-score cut-offs.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, cough, wheeze — indications for spirometry.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Obstructive (asthma, COPD, bronchiectasis), restrictive (ILD, obesity, neuromuscular, chest wall).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Pre/post-bronchodilator spirometry, flow-volume loop.</li><li>Lung volumes, DLCO, FeNO as needed.</li></ul>
` },

{ id: "staging", title: "Spirometry tool", html: `
<p>Enter values: the tool interprets the pattern.</p>
<div class="calc" data-calc="spirocalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Interpret with LLN/z-scores.${r(1)}</li><li>Confirm restriction with TLC.</li><li>Repeat in variable symptoms.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("salbutamol")} (400 µg for reversibility testing); ${dr("ipratropium")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: z-scores essential.</li><li>Older adults: fixed ratio overdiagnosis.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Ratio 0.68 in 80-year-old, z −1.2", "Not obstructed by LLN"],["Normal spirometry, episodic wheeze", "PEF diary/FeNO"],["Low FVC, normal ratio", "Lung volumes"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Rare: syncope, bronchospasm.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat to monitor disease (COPD yearly).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Spirometry result", [F.s("Check quality"), F.a, F.d("FEV1/FVC &lt; LLN?"), F.b([["Yes", F.e("Obstruction → grade, BDR")], ["No", F.e("FVC &lt; LLN? → lung volumes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Accepting poor blows", "False results", "Quality check"],["Calling low FVC restriction", "Needs TLC", "Lung volumes"],["Fixed % predicted", "Age/sex bias", "z-scores"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Obstructive ratio?", "FEV1/FVC below LLN.")}
${qa("Intern/MO", "Confirm restriction?", "TLC below LLN.")}
${qa("Specialist", "Severe impairment z?", "&lt; −4.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Stanojevic S, et al. ERS/ATS interpretive standard 2022 (via search summary). <a href="https://publications.ersnet.org/content/erj/60/1/2101499.full" target="_blank" rel="noopener">ERJ</a></li>
<li id="ref-2">ERS/ATS technical standard (PubMed 34949706) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/34949706/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-3">Commentary on ERS/ATS interpretation gap (ERJ 2024) (via search summary). <a href="https://publications.ersnet.org/content/erj/63/2/2301910" target="_blank" rel="noopener">ERJ</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["LLN, fixed ratio, z-grading, BDR", "<span class='warn'>Search summary</span>", "ERS/ATS 2022"],["Quality, patterns, GOLD", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "spirocalc"]], "qc")}
` }
]
});
