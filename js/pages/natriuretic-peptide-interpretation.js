/* Natriuretic peptides (BNP and NT-proBNP): interpretation — NEW (batch N-232, 22 Dec 2026). Related: hf-adult, breathlessness-approach, echocardiogram-interpretation, af-adult, ckd-adult, troponin-interpretation, copd-adult, pulmonary-hypertension, oedema-adult, cardiomyopathy-adult. Sources (search summaries): Comparison of ESC vs NICE thresholds (BJGP 2023; Oxford ORA; PubMed 37712339): ESC NT-proBNP ≥ 125 (BNP ≥ 35) sensitivity 94.6%, specificity 50.0%; NICE ≥ 400 sensitivity 81.7%, specificity 80.3%; PPVs 16.4% vs 30.0%; HFA consensus (PMC9799346; table 3): validated cut-points for acute HF in ED and de novo outpatient HF; obesity — lower NT-proBNP threshold by 25/30/40% for BMI 30–34.9/35–39.9/≥ 40; acute rule-out consistent BNP &lt; 100, NT-proBNP &lt; 300; NICE NG106 research recommendations — AF raises natriuretic peptides, optimal AF threshold open question; NICE rapid referral &gt; 400 BNP / &gt; 2000 NT-proBNP. Age-stratified rule-in values, confounders list, sacubitril, prognosis recalled, marked. Calculator: npcalc2. */
registerPage({
id: "natriuretic-peptide-interpretation",
title: "Natriuretic peptides (BNP and NT-proBNP): interpretation",
subtitle: "BNP and NT-proBNP are released from ventricular myocytes in response to wall stress. They are most useful to rule out heart failure (high negative predictive value) and to select who needs echocardiography. Thresholds: Non-acute (community) suspected HF: ESC 2021 says HF is unlikely below NT-proBNP 125 pg/mL or BNP 35. NICE NG106 refers for echo and specialist assessment within 6 weeks at NT-proBNP 400–2000 (BNP 100–400), and within 2 weeks above 2000 (BNP above 400). The ESC threshold is more sensitive (95% vs 82%) but less specific; Acute breathlessness in the ED: HF unlikely below NT-proBNP 300 or BNP 100. Age-stratified rule-in thresholds (NT-proBNP over 450 under 50 years, over 900 at 50–75, over 1800 over 75) per the HFA consensus; Levels are raised in older age, AF (higher thresholds proposed), CKD (reduced clearance), PE and right ventricular strain, pulmonary hypertension, ACS, valve disease, sepsis, critical illness, and anaemia. Sacubitril raises BNP (but not NT-proBNP, so use NT-proBNP on ARNI). Levels are lowered by obesity (HFA: reduce the NT-proBNP threshold by 25%, 30% and 40% for BMI 30–34.9, 35–39.9 and ≥ 40), by treatment with diuretics, ACEi/ARB/ARNI, beta-blockers and MRA, and in flash pulmonary oedema, constriction and tamponade. Prognosis: higher levels predict mortality and admission. A fall with therapy indicates a better prognosis; guided titration is not routinely recommended.",
age: "Adults", specs: ["cardio","medicine","emerg"],
keywords: ["BNP","NT-proBNP","natriuretic peptide","heart failure rule out","NICE NG106 NT-proBNP 400 2000","ESC 125 pg/mL","acute HF NT-proBNP 300","age-stratified NT-proBNP","obesity lowers BNP","atrial fibrillation BNP","sacubitril BNP","echocardiography referral"],
related: ["hf-adult","breathlessness-approach","echocardiogram-interpretation","af-adult","ckd-adult","troponin-interpretation","copd-adult","pulmonary-hypertension","oedema-adult","cardiomyopathy-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use natriuretic peptides to rule out HF and triage echo: non-acute HF unlikely if NT-proBNP &lt; 125 (ESC) — NICE refers at ≥ 400 (urgent &gt; 2000); acute HF unlikely if NT-proBNP &lt; 300 / BNP &lt; 100; adjust for age, obesity, AF, CKD.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Non-acute</h4><p>&lt; 125 (ESC).</p></div>
<div><h4>NICE</h4><p>400 / 2000.</p></div>
<div><h4>Acute</h4><p>&lt; 300 rules out.</p></div>
<div><h4>Obesity</h4><p>Lower cut-offs.</p></div>
<div><h4>AF/CKD</h4><p>Higher levels.</p></div>
<div><h4>ARNI</h4><p>Use NT-proBNP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>NT-proBNP is available at JDWNRH and some regional hospitals; echocardiography is limited to referral centres — use NT-proBNP to prioritise echo referral and avoid unnecessary travel for patients with low values ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Best as a rule-out test ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Myocyte stretch → proBNP cleaved into active BNP and inert NT-proBNP.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>ESC 125 vs NICE 400 thresholds.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, oedema, orthopnoea, raised JVP.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-HF causes of raised levels listed above.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>NT-proBNP/BNP, ECG, CXR, creatinine, Hb.</li><li>Echocardiography.</li></ul>
` },

{ id: "staging", title: "NP tool", html: `
<p>Enter level, age, BMI and setting: the tool interprets.</p>
<div class="calc" data-calc="npcalc2"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Rule out or refer for echo.${r(1,3)}</li><li>Treat HF per phenotype.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; ${dr("sacubitril")}; ${dr("dapagliflozin")} (once HF confirmed).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Older adults: higher normal levels.</li><li>CKD: use higher thresholds cautiously.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["NT-proBNP 2600, breathless", "Echo + specialist within 2 weeks (NICE)"],["BMI 42, NT-proBNP 90, oedema", "Obesity lowers values; still consider echo if suspicion high"],["On sacubitril, BNP rising", "Use NT-proBNP"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>False reassurance in obesity; over-referral in AF/CKD.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Serial levels for prognosis.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Suspected HF", [F.s("NT-proBNP"), F.a, F.d("Above threshold?"), F.b([["Yes", F.e("Echo + specialist")], ["No", F.e("HF unlikely — other causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["BNP on sacubitril", "Falsely high", "NT-proBNP"],["Ignoring obesity", "Missed HF", "Adjust"],["Using to diagnose HF alone", "Over-diagnosis", "Echo"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Acute rule-out NT-proBNP?", "&lt; 300 pg/mL.")}
${qa("Intern/MO", "NICE urgent referral level?", "NT-proBNP &gt; 2000.")}
${qa("Specialist", "Obesity adjustment?", "Lower threshold 25–40% by BMI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BJGP 2023: ESC vs NICE NT-proBNP thresholds (via search summary). <a href="https://bjgp.org/content/bjgp/73/726/e1.full.pdf" target="_blank" rel="noopener">BJGP</a></li>
<li id="ref-2">HFA consensus on natriuretic peptides (PMC9799346) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9799346" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">NICE NG106 recommendations for research (AF thresholds) (via search summary). <a href="https://nice.org.uk/guidance/NG106/chapter/recommendations-for-research" target="_blank" rel="noopener">NICE</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["ESC/NICE thresholds, acute rule-out, obesity, AF", "<span class='warn'>Search summary</span>", "BJGP/HFA/NICE"],["Age-stratified values, confounders, ARNI", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "npcalc2"]], "qc")}
` }
]
});
