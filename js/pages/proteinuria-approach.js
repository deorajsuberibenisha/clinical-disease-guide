/* Proteinuria — approach in adults — NEW (batch N-139, 22 Dec 2026). Related: ckd-adult, glomerular-adult, dm-adult, htn-adult, haematuria-adult, preeclampsia-preg, myeloma-adult, sle-adult. Sources (search summaries): KDIGO CKD albuminuria categories via BMJ Best Practice Assessment of proteinuria and reviews (A1 &lt; 30, A2 30–300, A3 &gt; 300 mg/g; PCR 150/500; nephrotic ≥ 3.5 g/day; ACR preferred; confirm with early-morning sample within 3 months; incidental dipstick → eGFR + ACR; transient with fever/exercise); teaching source: A3 → nephrology. Marked: orthostatic proteinuria and referral details (expert). Calculator: protwork. */
registerPage({
id: "proteinuria-approach",
title: "Proteinuria — approach in adults",
subtitle: "Confirm dipstick protein with a urine albumin:creatinine ratio (ACR), repeat to show persistence, and check eGFR and blood pressure. ACR ≥ 30 mg/g (3 mg/mmol) that persists is chronic kidney disease even with normal eGFR.",
age: "Adults", specs: ["neph","medicine"],
keywords: ["proteinuria","albuminuria","ACR","urine albumin creatinine ratio","PCR","protein in urine","microalbuminuria"],
related:["ckd-adult","glomerular-adult","dm-adult","htn-adult","haematuria-adult","preeclampsia-preg","myeloma-adult","sle-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use the <b>ACR</b> (preferred) and repeat it; persistent albuminuria grades CKD risk (A1–A3).${r(1)}</p>
<div class="glance">
<div><h4>A1</h4><p>&lt; 30 mg/g.</p></div>
<div><h4>A2</h4><p>30–300.</p></div>
<div><h4>A3</h4><p>&gt; 300.</p></div>
<div><h4>Nephrotic</h4><p>≥ 3.5 g/day.</p></div>
<div><h4>Repeat</h4><p>Within 3 months.</p></div>
<div><h4>With</h4><p>eGFR, BP.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Urine dipstick is available everywhere; urine ACR/PCR mainly at referral hospitals ${LB.loc()}. Screen people with diabetes and hypertension yearly at NCD clinics ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Causes", html: `
${tbl(["Type", "Examples"], [["Transient", "Fever, heavy exercise, UTI, heart failure"],["Orthostatic", "Young people; protein only when upright"],["Glomerular", "Diabetic kidney disease, hypertension, glomerulonephritis, lupus, amyloid"],["Tubular", "Interstitial nephritis, drugs"],["Overflow", "Myeloma light chains"]])}
` },

{ id: "patho", title: "Mechanism", html: `
<p>Glomerular damage lets albumin leak; albuminuria predicts CKD progression and cardiovascular events.</p>
` },

{ id: "conflicts", title: "Units and test limits", html: `
${tbl(["Category", "ACR mg/g", "ACR mg/mmol", "PCR mg/g"], [["A1 normal–mild", "&lt; 30", "&lt; 3", "&lt; 150"],["A2 moderate", "30–300", "3–30", "150–500"],["A3 severe", "&gt; 300", "&gt; 30", "&gt; 500"]])}
<p>Dipsticks miss A2 and misread dilute/concentrated urine; ratios correct for this but depend on muscle mass.${r(1)}</p>
` },

{ id: "presentation", title: "History and examination", html: `
<ul><li>Diabetes, hypertension, oedema, frothy urine, haematuria, rash, joint pain, NSAIDs, family history.</li><li>BP, oedema, fundi.</li></ul>
` },

{ id: "ddx", title: "Differential clues", html: `
${tbl(["Clue", "Think of"], [["Diabetes with retinopathy", "Diabetic kidney disease"],["Oedema, low albumin", "Nephrotic syndrome"],["Haematuria, red cell casts, high BP", "Glomerulonephritis"],["Young, protein only daytime", "Orthostatic"],["Bone pain, anaemia, high calcium", "Myeloma"]])}
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>ACR (early-morning) ×2–3 over 3 months.${r(1)}</li><li>eGFR, urine microscopy, glucose/HbA1c, lipids.</li><li>Kidney ultrasound if eGFR low or haematuria.</li><li>Nephrotic or nephritic: complement, ANA, HBV/HCV/HIV, serum protein electrophoresis.</li></ul>
` },

{ id: "staging", title: "ACR tool", html: `
<p>Enter ACR and eGFR: the tool gives the category and next steps (KDIGO; referral cut-offs expert).</p>
<div class="calc" data-calc="protwork"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>BP control; ACE inhibitor or ARB for albuminuria (titrate to maximum tolerated) ${LB.exp()}.</li><li>Diabetes: SGLT2 inhibitor where available (see ckd-adult).</li><li>Stop NSAIDs; statin per CV risk.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>ACE inhibitor/ARB per ckd-adult; ${dr("furosemide")} for nephrotic oedema; check potassium and creatinine 1–2 weeks after starting.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: new proteinuria after 20 weeks with hypertension = pre-eclampsia.</li><li>Children: see nephrotic-child.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Diabetic, ACR 80 mg/g twice, eGFR 75", "CKD G2A2 — ACEi/ARB, SGLT2i, yearly review"],["Student, dipstick 1+ at medical, repeat morning ACR normal", "Orthostatic — reassure"],["Woman, 40, oedema, PCR 4 g/g", "Nephrotic — nephrology"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD progression, cardiovascular disease, thrombosis and infection in nephrotic syndrome.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Yearly ACR and eGFR in A2; more often in A3 ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Proteinuria", [F.s("Dipstick positive"), F.a, F.e("ACR + eGFR; exclude UTI/fever"), F.a, F.d("Persistent on repeat?"), F.b([["Yes", F.e("CKD category; ACEi/ARB; refer if A3/nephrotic/haematuria")], ["No", F.e("Transient/orthostatic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on dipstick", "Misses A2", "ACR"],["Single test", "Transient causes", "Repeat"],["Stopping ACEi at small creatinine rise", "Lost protection", "Accept rise &lt; 30%"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "A2 range?", "ACR 30–300 mg/g (3–30 mg/mmol).")}
${qa("Intern/MO", "Preferred test?", "Urine albumin:creatinine ratio.")}
${qa("Specialist", "Nephrotic range?", "≥ 3.5 g/day.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">BMJ Best Practice. Assessment of proteinuria (KDIGO categories; via search summary). <a href="https://bestpractice.bmj.com/topics/en-gb/875" target="_blank" rel="noopener">bestpractice.bmj.com</a></li>
<li id="ref-2">KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD (categories). <a href="https://kdigo.org/guidelines/ckd-evaluation-and-management/" target="_blank" rel="noopener">kdigo.org</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["KDIGO categories", "<span class='warn'>Search summary</span>", "Thresholds"],["Referral details", "<span class='warn'>Expert</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "protwork"]], "qc")}
` }
]
});
