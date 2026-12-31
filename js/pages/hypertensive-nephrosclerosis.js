/* Hypertensive kidney disease (hypertensive nephrosclerosis) — NEW (batch N-372, 22 Dec 2026). Related: ckd-adult, htn-adult, proteinuria-approach, renal-artery-stenosis, kidney-biopsy, aki-adult, ckd-electrolytes, hypertensive-emergency, ttp-hus, secondary-hypertension-approach. Sources (search summaries): Reviews on hypertensive nephrosclerosis and APOL1 (PMC6601639, PMC4165431, PMC3253170, PMC3969022; Nat Rev Nephrol 2015 — non-specific label, APOL1, phenotyping inaccuracy); AASK trial results (MAP targets, ramipril vs amlodipine vs metoprolol; proteinuria predicts); SPRINT CKD subgroup. KDIGO targets, SGLT2, statins, features, malignant hypertension recalled, marked. Calculator: hnscalc. */
registerPage({
id: "hypertensive-nephrosclerosis",
title: "Hypertensive kidney disease (hypertensive nephrosclerosis)",
subtitle: "The label is non-specific — used for non-diabetic CKD with low-level proteinuria and hypertension after a limited work-up; clinical phenotyping is inaccurate and biopsies are rare; APOL1 high-risk variants (African ancestry) drive much \"hypertensive\" CKD; AASK: lower BP target (MAP ≤ 92) did not slow progression overall, ramipril better than amlodipine with proteinuria; benefit of BP lowering/ACE inhibition is mainly in proteinuric patients; SPRINT: intensive BP control gave no renal benefit in non-proteinuric CKD but reduced CV events and death (reviews; via search summary). Recalled: bland urine, small symmetric kidneys, long-standing hypertension, LVH, retinopathy; exclude glomerulonephritis, renovascular disease, obstruction; KDIGO 2021 systolic < 120 if tolerated; ACEi/ARB if albuminuria; SGLT2 inhibitor for CKD; statin; malignant hypertension can cause acute kidney injury (TMA);",
age: "Adults with long-standing hypertension", specs: ["neph","cardio","medicine"],
keywords: ["hypertensive nephrosclerosis","hypertensive kidney disease","hypertension CKD","benign nephrosclerosis","APOL1","AASK trial","small kidneys hypertension","malignant nephrosclerosis","BP target CKD","SGLT2 CKD non-diabetic"],
related: ["ckd-adult","htn-adult","proteinuria-approach","renal-artery-stenosis","kidney-biopsy","aki-adult","ckd-electrolytes","hypertensive-emergency","ttp-hus","secondary-hypertension-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Chronic kidney disease in a person with long-standing high blood pressure, little protein in the urine, no blood in the urine and small, smooth kidneys is often called hypertensive nephrosclerosis — but this is a diagnosis of exclusion, so first rule out glomerulonephritis, diabetes, renal artery stenosis and obstruction; then control blood pressure (systolic below 120–130 if tolerated), use an ACE inhibitor or ARB if there is albuminuria, add an SGLT2 inhibitor and a statin, and watch for malignant hypertension, which can damage the kidneys acutely.${r(1,2)}</p>
<div class="glance">
<div><h4>Label</h4><p>Of exclusion.</p></div>
<div><h4>Urine</h4><p>Bland, low protein.</p></div>
<div><h4>Kidneys</h4><p>Small, smooth.</p></div>
<div><h4>BP</h4><p>SBP &lt; 120–130.</p></div>
<div><h4>Albuminuria</h4><p>ACEi/ARB.</p></div>
<div><h4>Add</h4><p>SGLT2i, statin.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, hypertension is a leading cause of CKD and dialysis; the national NCD programme supports BP control with amlodipine, enalapril and losartan, and urine albumin testing should be done yearly in people with hypertension ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Second commonest recorded cause of kidney failure in many registries, though often mislabelled (recalled) ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Arteriolosclerosis and glomerular ischaemia; genetic susceptibility (APOL1) in people of African ancestry.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>BP targets in non-proteinuric CKD (AASK/SPRINT versus KDIGO 2021).${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<ul><li>Usually silent; gradual eGFR decline.</li><li>LVH, hypertensive retinopathy, long history of hypertension preceding CKD.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Diabetic kidney disease, chronic glomerulonephritis (haematuria, heavy proteinuria), renovascular disease, obstruction, analgesic nephropathy, polycystic kidneys.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>eGFR, urine albumin:creatinine ratio, urine microscopy (no blood/casts).</li><li>Renal ultrasound (size, symmetry, obstruction).</li><li>ECG/echo, fundoscopy; biopsy if atypical (haematuria, ACR &gt; 300 mg/g, rapid decline).</li></ul>
` },

{ id: "staging", title: "Kidney-BP tool", html: `
<p>Enter results: the tool checks for red flags and gives targets.</p>
<div class="calc" data-calc="hnscalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>BP target: systolic &lt; 120 (KDIGO, if tolerated) or &lt; 130/80.${r(1,2)}</li><li>ACE inhibitor or ARB if albuminuria (ACR ≥ 30 mg/g / 3 mg/mmol); diuretic often needed.</li><li>SGLT2 inhibitor if eGFR ≥ 20; statin.</li><li>Salt restriction, weight loss, stop smoking, avoid NSAIDs.</li><li>Refer if eGFR &lt; 30, rapid decline, or atypical features.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")} or ${dr("losartan")}; ${dr("amlodipine")}; ${dr("dapagliflozin")}; ${dr("atorvastatin")}.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>African ancestry: APOL1 risk variants; faster progression.</li><li>Elderly: avoid over-aggressive BP lowering (falls, AKI).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["eGFR 45, ACR 15, small kidneys, 20 years HTN", "Hypertensive CKD — BP control, statin, SGLT2i"],["eGFR 45 with haematuria and ACR 800", "Not nephrosclerosis — refer, biopsy"],["BP 220/130, rising creatinine, papilloedema", "Malignant hypertension — admit"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Kidney failure, cardiovascular events, stroke, heart failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>eGFR and ACR every 6–12 months (more often if eGFR &lt; 45); BP each visit.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("CKD + hypertension", [F.s("ACR, urine microscopy, USS"), F.a, F.d("Haematuria, heavy proteinuria or asymmetry?"), F.b([["Yes", F.e("Other cause — refer")], ["No", F.e("BP control, ACEi if albuminuria, SGLT2i")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Labelling all hypertensive CKD as nephrosclerosis", "Missed GN", "Check urine sediment"],["No ACR test", "Missed albuminuria", "ACR yearly"],["NSAIDs for pain", "Faster decline", "Avoid NSAIDs"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Typical urine findings?", "Bland sediment, low-grade proteinuria.")}
${qa("Intern/MO", "When to add ACE inhibitor?", "When albuminuria is present.")}
${qa("Specialist", "Genetic risk factor in African ancestry?", "APOL1 variants.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hypertensive nephrosclerosis and APOL1 review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6601639/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">AASK trial review (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3253170/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Label limits, AASK, SPRINT, APOL1", "<span class='warn'>Search summary</span>", "Reviews"],["KDIGO targets, SGLT2i", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "hnscalc"]], "qc")}
` }
]
});
