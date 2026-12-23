/* Full lung function tests: volumes and gas transfer — NEW (batch N-256, 22 Dec 2026). Related: spirometry-interpretation, copd-adult, asthma-adult, ild-adult, pulmonary-hypertension, cteph, systemic-sclerosis, obesity-hypoventilation-syndrome, mnd-adult, breathlessness-approach. Sources: no search run for this topic this batch — content recalled from ERS/ATS technical standard on interpretive strategies for routine lung function tests (Stanojevic et al., ERJ 2022: LLN/z-scores, TLC for restriction, severity by z-score), GLI equations, ERS/ATS 2017 DLCO standard, and Hughes & Pride KCO interpretation framework, marked. Calculator: pftcalc. */
registerPage({
id: "lung-function-tests",
title: "Full lung function tests: volumes and gas transfer",
subtitle: "Beyond spirometry (FEV₁, FVC, ratio), full pulmonary function tests (PFTs) add two measurements. Static lung volumes (body plethysmography or gas dilution): TLC, RV, FRC; Gas transfer: DLCO (TLCO) and KCO (transfer coefficient = DLCO/VA); Interpret against ethnicity-neutral or appropriate reference equations (GLI) using lower limits of normal (LLN, z-score below −1.645) rather than \"80% predicted\" (ERS/ATS 2022 interpretation standard). Patterns: Obstruction: FEV₁/FVC below LLN. Air trapping: RV raised. Hyperinflation: TLC raised (COPD, asthma); Restriction: TLC below LLN (required to confirm restriction; a low FVC alone is \"possible restriction\"); Mixed: both; Gas transfer (DLCO, KCO): Low DLCO with normal volumes: pulmonary vascular disease (PE, CTEPH, PAH), anaemia, early ILD; Low DLCO with low volumes and low KCO: interstitial lung disease (parenchymal); Low DLCO with low volumes but high or normal KCO: extraparenchymal restriction (chest wall, obesity, neuromuscular weakness, pneumonectomy, pleural disease). Alveolar units are normal; Low DLCO with obstruction: emphysema (vs asthma, where it is normal or high); High DLCO: asthma, obesity, polycythaemia, alveolar haemorrhage, left-to-right shunt; Correct DLCO for haemoglobin. Neuromuscular disease: supine vs erect VC (a fall over 20–25% means diaphragm weakness), MIP/MEP, SNIP. Severity of impairment is graded by z-score (ERS/ATS 2022): mild −1.65 to −2.5, moderate −2.51 to −4, severe below −4.",
age: "Adults and older children", specs: ["resp","medicine"],
keywords: ["lung function tests","pulmonary function tests PFT","TLC restriction","residual volume air trapping","DLCO TLCO gas transfer","KCO transfer coefficient","isolated low DLCO pulmonary vascular","extraparenchymal restriction high KCO","GLI reference equations z-score","ERS ATS 2022 interpretation","supine vital capacity diaphragm weakness","DLCO haemoglobin correction"],
related: ["spirometry-interpretation","copd-adult","asthma-adult","ild-adult","pulmonary-hypertension","cteph","systemic-sclerosis","obesity-hypoventilation-syndrome","mnd-adult","breathlessness-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use z-scores/LLN, not % predicted; restriction needs a low TLC; DLCO with KCO localises the problem — low DLCO + low KCO with low volumes = ILD; low volumes with preserved/high KCO = chest wall, obesity or muscle weakness; isolated low DLCO = pulmonary vascular disease or anaemia; low DLCO with obstruction = emphysema; correct for haemoglobin.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Normal</h4><p>z ≥ −1.645.</p></div>
<div><h4>Restriction</h4><p>TLC &lt; LLN.</p></div>
<div><h4>ILD</h4><p>Low KCO.</p></div>
<div><h4>Chest wall</h4><p>KCO high.</p></div>
<div><h4>Isolated low DLCO</h4><p>Vascular.</p></div>
<div><h4>Emphysema</h4><p>Low DLCO.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Full lung function (volumes, DLCO) is available only at referral centres — spirometry plus clinical context and CT guide most decisions; altitude affects DLCO (correct for barometric pressure) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Pattern recognition localises lung disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>DLCO reflects alveolar–capillary surface, membrane, capillary blood volume and haemoglobin.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Race-specific vs race-neutral reference equations.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, cough, desaturation on exertion.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Pattern-based (see tool).</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Spirometry, volumes, DLCO/KCO, Hb, supine VC, MIP/MEP.</li></ul>
` },

{ id: "staging", title: "PFT tool", html: `
<p>Enter z-scores: the tool gives the pattern and likely sites.</p>
<div class="calc" data-calc="pftcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Per diagnosis.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>Not applicable — interpretation tool (see diagnosis pages).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Obesity: low ERV/FRC, normal-high KCO.</li><li>Pregnancy: FRC falls, DLCO normal.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Normal spirometry, DLCO z −3", "Check Hb; echo/V/Q for vascular disease"],["Low TLC, KCO 120%", "Extraparenchymal — muscles, chest wall, obesity"],["Low FVC, ratio normal, TLC normal", "Not restriction — non-specific pattern"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misclassification if % predicted used.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial FVC and DLCO in ILD (10% FVC or 15% DLCO decline significant).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Full PFT result", [F.s("Ratio < LLN?"), F.a, F.d("TLC < LLN?"), F.b([["Yes", F.e("Restriction → KCO localises")], ["No", F.e("Obstruction / normal → DLCO")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Low FVC = restriction", "Wrong diagnosis", "Measure TLC"],["Ignoring Hb", "False low DLCO", "Correct"],["80% predicted cut-off", "Age/sex bias", "LLN/z-score"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Restriction defined by?", "TLC &lt; LLN.")}
${qa("Intern/MO", "Isolated low DLCO?", "Pulmonary vascular disease, anaemia.")}
${qa("Specialist", "High KCO + low volumes?", "Extraparenchymal restriction.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Stanojevic S, et al. ERS/ATS interpretive strategies (ERJ 2022) (recalled, not searched). <a href="https://erj.ersjournals.com/content/60/1/2101499" target="_blank" rel="noopener">ERJ</a></li>
<li id="ref-2">Graham BL, et al. ERS/ATS DLCO standard (2017) (recalled). <a href="https://erj.ersjournals.com/content/49/1/1600016" target="_blank" rel="noopener">ERJ</a></li>
<li id="ref-3">Hughes JMB, Pride NB. Examination of the carbon monoxide diffusing capacity (2012) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/22859525/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Patterns, thresholds", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "pftcalc"]], "qc")}
` }
]
});
