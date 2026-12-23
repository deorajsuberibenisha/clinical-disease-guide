/* Cor pulmonale (right heart failure from lung disease) — NEW (batch N-251, 22 Dec 2026). Related: pulmonary-hypertension, copd-adult, obesity-hypoventilation-syndrome, osa-adult, ild-adult, oxygen-therapy, hypoxaemia-approach, erythrocytosis-approach, altitude-adult, vte-adult. Sources: no search run for this topic this batch — content recalled from ESC/ERS 2022 pulmonary hypertension guideline (mPAP &gt; 20 mmHg; group 3 management; inhaled treprostinil in ILD-PH), NICE NG115 COPD (LTOT criteria 7.3/8.0 kPa), MRC/NOTT trials, and high-altitude medicine consensus on chronic mountain sickness, marked. Calculator: corpulcalc. */
registerPage({
id: "cor-pulmonale",
title: "Cor pulmonale (right heart failure from lung disease)",
subtitle: "Cor pulmonale is right ventricular hypertrophy, dilatation or failure caused by pulmonary hypertension from lung disease or hypoxia (PH group 3), not from left heart disease. Causes: COPD (commonest), ILD, bronchiectasis, cystic fibrosis, obesity hypoventilation syndrome, severe OSA, kyphoscoliosis, neuromuscular disease, chronic high-altitude exposure (chronic mountain sickness: relevant in Bhutan). Acute cor pulmonale: massive PE. Features: Breathlessness, fatigue, exertional syncope, peripheral oedema, raised JVP (large v waves with tricuspid regurgitation), loud P2, parasternal heave, hepatomegaly, ascites; Cyanosis and secondary polycythaemia; Investigations: ECG: right axis, P pulmonale, RVH, RBBB; CXR: enlarged pulmonary arteries; Echo: RV dilatation and dysfunction, TR velocity, estimated PA pressure; ABG, spirometry, CT chest, sleep study, BNP; Right heart catheterisation if severe or out of proportion to lung disease (mPAP over 20 mmHg, PAWR 15 or less; severe if PVR over 5 WU); Management (ESC/ERS 2022 PH guideline): Treat the lung disease; Long-term oxygen therapy if PaO₂ 7.3 kPa or less (or 8.0 or less with cor pulmonale or polycythaemia), for 15 or more hours a day: improves survival in COPD; NIV for hypercapnia or OHS; Diuretics for oedema, with care (RV preload-dependent); Venesection if haematocrit is very high and symptomatic; Pulmonary vasodilators are generally NOT recommended in group 3 PH (they worsen V/Q matching), except inhaled treprostinil in ILD-PH. Refer severe PH to a PH centre; Vaccination, pulmonary rehabilitation;",
age: "Adults", specs: ["resp","cardio"],
keywords: ["cor pulmonale","right heart failure lung disease","group 3 pulmonary hypertension","COPD pulmonary hypertension","long term oxygen therapy 7.3 kPa","chronic mountain sickness","RV dilatation echo","P pulmonale ECG","obesity hypoventilation cor pulmonale","ESC ERS 2022 pulmonary hypertension","mPAP over 20","pulmonary vasodilators group 3 not recommended"],
related: ["pulmonary-hypertension","copd-adult","obesity-hypoventilation-syndrome","osa-adult","ild-adult","oxygen-therapy","hypoxaemia-approach","erythrocytosis-approach","altitude-adult","vte-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Right heart failure from chronic lung disease or hypoxia (COPD, ILD, OHS, altitude): oedema, raised JVP, loud P2, cyanosis; confirm with echo (RV dilatation, TR velocity) and blood gases; treat the lung disease, give LTOT when PaO₂ ≤ 8.0 kPa with cor pulmonale, NIV for hypercapnia, careful diuretics; pulmonary vasodilators are generally not used in group 3 PH.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Cause</h4><p>COPD.</p></div>
<div><h4>Signs</h4><p>JVP, oedema, P2.</p></div>
<div><h4>Echo</h4><p>RV, TR.</p></div>
<div><h4>LTOT</h4><p>PaO₂ ≤ 8 + oedema.</p></div>
<div><h4>Hypercapnia</h4><p>NIV.</p></div>
<div><h4>Vasodilators</h4><p>Generally no.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Biomass COPD and highland residence (chronic mountain sickness in yak herders) cause cor pulmonale in Bhutan — oxygen concentrators for LTOT are provided through the health system; descent improves chronic mountain sickness ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Marks advanced lung disease ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hypoxic vasoconstriction and vascular remodelling raise PA pressure; RV pressure overload fails.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Role of vasodilators in severe group 3 PH.${r(1)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Breathlessness, oedema, cyanosis, raised JVP.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Left heart failure, CTEPH, PAH, constrictive pericarditis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ABG, echo, ECG, CXR, CT, spirometry, sleep study.</li><li>RHC in selected.</li></ul>
` },

{ id: "staging", title: "Cor pulmonale tool", html: `
<p>Enter blood gas and features: the tool assesses LTOT and NIV need.</p>
<div class="calc" data-calc="corpulcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>LTOT, NIV, treat lung disease.${r(1,2)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("furosemide")}; ${dr("spironolactone")}; ${dr("tiotropium")}; ${dr("budesonide_formoterol")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Highlanders: chronic mountain sickness.</li><li>Pregnancy: high risk.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["COPD, oedema, PaO₂ 7.8 kPa", "LTOT ≥ 15 h/day"],["Obese, somnolent, PaCO₂ 7.5", "OHS — NIV"],["Herder at 4000 m, Hb 220, oedema", "Chronic mountain sickness — descend, venesect"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Arrhythmia, death; polycythaemia, thrombosis.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Blood gases, echo, oxygen compliance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("RV failure + lung disease", [F.s("ABG, echo"), F.a, F.d("PaO₂ ≤ 8 kPa with oedema?"), F.b([["Yes", F.e("LTOT ≥ 15 h/day")], ["No", F.e("Optimise lung disease; reassess")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Aggressive diuresis", "Low output", "Gentle"],["Vasodilators in COPD-PH", "Worse hypoxaemia", "PH centre"],["LTOT &lt; 15 h", "No survival benefit", "Educate"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause?", "COPD.")}
${qa("Intern/MO", "LTOT threshold with cor pulmonale?", "PaO₂ ≤ 8.0 kPa.")}
${qa("Specialist", "PH definition 2022?", "mPAP &gt; 20 mmHg.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">ESC/ERS 2022 pulmonary hypertension guidelines (recalled, not searched). <a href="https://www.escardio.org/Guidelines/Clinical-Practice-Guidelines/Pulmonary-Hypertension-Guidelines-on-Diagnosis-and-Treatment-of" target="_blank" rel="noopener">ESC</a></li>
<li id="ref-2">NICE NG115. COPD in over 16s (recalled). <a href="https://www.nice.org.uk/guidance/ng115" target="_blank" rel="noopener">NICE</a></li>
<li id="ref-3">Chronic mountain sickness consensus (Qinghai criteria) (recalled). <a href="https://pubmed.ncbi.nlm.nih.gov/15983462/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Definitions, LTOT, management", "<span class='warn'>Recalled</span>", "Not searched — review"],["Calculator", "<span class='pass'>Tested</span>", "corpulcalc"]], "qc")}
` }
]
});
