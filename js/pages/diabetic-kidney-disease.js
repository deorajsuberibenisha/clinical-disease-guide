/* Diabetic kidney disease — NEW (batch N-189, 22 Dec 2026). Related: dm-adult, ckd-adult, htn-adult, diabetic-retinopathy, anaemia-of-ckd, ckd-mineral-bone-disorder, potassium-adult, dialysis-adult, proteinuria-approach, lipids-adult. Sources (search summaries): KDIGO 2022 Clinical Practice Guideline for diabetes management in CKD (KDIGO PDF; slides) and ADA–KDIGO consensus report (KDIGO PDF; PMC9941257; PMC9870667; Internist 2023 s00108-023-01485-2; ACP Diabetes Monthly; AAFP 2021): SGLT2i with proven benefit for T2D + CKD with eGFR ≥ 20, continue at lower eGFR; metformin eGFR ≥ 30, reduce to 1000 mg/day at eGFR 30–44; finerenone for T2D with eGFR ≥ 25, normal K⁺, ACR ≥ 30 mg/g despite max RASi; GLP-1 RA with CV benefit if glycaemic target unmet or cannot use metformin/SGLT2i; ACEi/ARB titrated to max for hypertension + albuminuria (T1D/T2D). Annual uACR/eGFR screening, BP &lt; 130/80 (SBP &lt; 120 KDIGO 2021 BP), HbA1c 6.5–8% individualised, statin, potassium/creatinine check 2–4 weeks after RASi (accept ≤ 30% creatinine rise), sick-day rules, referral eGFR &lt; 30 or ACR &gt; 70 mg/mmol recalled, marked. Calculator: dkdcalc. */
registerPage({
id: "diabetic-kidney-disease",
title: "Diabetic kidney disease",
subtitle: "Diabetic kidney disease is the leading cause of CKD and kidney failure worldwide. It shows as persistent albuminuria (uACR ≥ 3 mg/mmol / 30 mg/g) and/or eGFR < 60 in a person with diabetes, often with retinopathy. Screen yearly with uACR and eGFR. The KDIGO 2022 guideline and ADA–KDIGO consensus describe a four-pillar approach. First, an ACEi/ARB at maximum tolerated dose for hypertension or albuminuria. Second, an SGLT2 inhibitor if eGFR ≥ 20, continued as eGFR falls. Third, metformin if eGFR ≥ 30, plus a GLP-1 RA when needed. Fourth, finerenone for persistent albuminuria with normal potassium. Add statins, BP control, an individualised HbA1c target and stopping smoking.",
age: "Adults with type 1 (> 5 years) or type 2 diabetes", specs: ["neph","endo","medicine"],
keywords: ["diabetic kidney disease","diabetic nephropathy","albuminuria","urine albumin creatinine ratio","SGLT2 inhibitor kidney","finerenone","KDIGO 2022 diabetes CKD","ACE inhibitor albuminuria","metformin eGFR","GLP-1 receptor agonist CKD","kidney failure diabetes","ADA KDIGO consensus"],
related: ["dm-adult","ckd-adult","htn-adult","diabetic-retinopathy","anaemia-of-ckd","ckd-mineral-bone-disorder","potassium-adult","dialysis-adult","proteinuria-approach","lipids-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">SGLT2i for T2D + CKD with eGFR ≥ 20;${r(1,2)} ACEi/ARB to max dose with albuminuria;${r(2)} finerenone if ACR ≥ 30 mg/g despite RASi, eGFR ≥ 25, normal K⁺.${r(2)}</p>
<div class="glance">
<div><h4>Screen</h4><p>uACR + eGFR yearly.</p></div>
<div><h4>1</h4><p>ACEi/ARB.</p></div>
<div><h4>2</h4><p>SGLT2i.</p></div>
<div><h4>3</h4><p>Metformin/GLP-1.</p></div>
<div><h4>4</h4><p>Finerenone.</p></div>
<div><h4>Plus</h4><p>Statin, BP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Every person with diabetes should have yearly urine ACR (or dipstick protein if ACR unavailable) and creatinine/eGFR at the health centre ${LB.loc()}. Enalapril/losartan, dapagliflozin and metformin are on the essential list — use them early; teach sick-day rules (pause metformin, SGLT2i, ACEi when vomiting) ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>~30–40% of people with diabetes develop CKD; cardiovascular death exceeds kidney failure risk ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Hyperglycaemia and hyperfiltration → mesangial expansion, nodular glomerulosclerosis (Kimmelstiel–Wilson), podocyte loss, tubulointerstitial fibrosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>eGFR cut-offs for metformin/finerenone and HbA1c targets in advanced CKD vary.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often asymptomatic; hypertension, oedema, retinopathy; later uraemia, anaemia, hyperkalaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Non-diabetic kidney disease (biopsy if no retinopathy, rapid eGFR fall, active sediment, sudden nephrotic): GN, renovascular disease, obstruction.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>uACR (2 of 3 samples raised over 3–6 months), eGFR, urinalysis.</li><li>K⁺, Hb, Ca/PO₄/PTH in advanced CKD; lipids, HbA1c.</li><li>Renal ultrasound; retinal screening.</li></ul>
` },

{ id: "staging", title: "DKD tool", html: `
<p>Enter values: the tool stages CKD and suggests therapy.</p>
<div class="calc" data-calc="dkdcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>ACEi or ARB titrated to maximum tolerated dose (recheck K⁺/creatinine in 2–4 weeks).${r(2)}</li><li>SGLT2 inhibitor if eGFR ≥ 20.${r(1)}</li><li>Metformin if eGFR ≥ 30 (reduce dose 30–44); GLP-1 RA if more glucose lowering needed.${r(2)}</li><li>Finerenone for persistent albuminuria (eGFR ≥ 25, K⁺ normal).${r(2)}</li><li>Statin; BP &lt; 130/80 (lower if tolerated); stop smoking; refer eGFR &lt; 30 or rapid decline.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")}; ${dr("losartan")}; ${dr("dapagliflozin")}; ${dr("metformin")}; ${dr("finerenone")}; ${dr("atorvastatin")}; ${dr("amlodipine")}; ${dr("insulin_analogue")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Type 1 diabetes: ACEi/ARB, glycaemic control; SGLT2i not routinely (DKA risk).</li><li>Pregnancy: stop ACEi/ARB/SGLT2i/finerenone.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["T2D, eGFR 45, ACR 40 mg/mmol on losartan", "Add SGLT2i; consider finerenone"],["Creatinine up 20% after starting ACEi", "Expected — continue if &lt; 30% rise"],["No retinopathy, active sediment", "Biopsy for non-diabetic disease"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Kidney failure, cardiovascular events, hyperkalaemia, anaemia, mineral bone disease, hypoglycaemia.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>uACR/eGFR 1–4 times yearly by stage; K⁺ after drug changes.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Diabetes: annual uACR + eGFR", [F.s("Confirm persistent albuminuria/low eGFR"), F.a, F.d("CKD present?"), F.b([["Yes", F.e("ACEi/ARB + SGLT2i ± finerenone + statin")], ["No", F.e("Repeat yearly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Stopping ACEi for small creatinine rise", "Lost protection", "Accept &lt; 30%"],["Not starting SGLT2i at eGFR 25", "Missed benefit", "Start if ≥ 20"],["Metformin at eGFR 20", "Lactic acidosis", "Stop &lt; 30"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Screening test?", "Urine albumin:creatinine ratio + eGFR.")}
${qa("Intern/MO", "SGLT2i eGFR threshold to start?", "≥ 20 mL/min/1.73m².")}
${qa("Specialist", "Add-on for residual albuminuria?", "Finerenone.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO 2022 Clinical Practice Guideline for diabetes management in CKD (via search summary). <a href="https://kdigo.org/wp-content/uploads/2023/12/KDIGO-2022-Diabetes-Guideline.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-2">Diabetes management in CKD: ADA–KDIGO consensus report (via search summary). <a href="https://kdigo.org/wp-content/uploads/2023/04/Diabetes-Management-in-Chronic-Kidney-Disease-Consensus-Report-by-the-ADA-and-KDIGO.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-3">AAFP. CKD in diabetes: KDIGO guidelines (via search summary). <a href="https://www.aafp.org/pubs/afp/issues/2021/0601/p698.html" target="_blank" rel="noopener">AAFP</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["SGLT2i, metformin, finerenone, GLP-1, RASi thresholds", "<span class='warn'>Search summary</span>", "KDIGO 2022/ADA"],["BP/HbA1c targets, referral, creatinine rule", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "dkdcalc"]], "qc")}
` }
]
});
