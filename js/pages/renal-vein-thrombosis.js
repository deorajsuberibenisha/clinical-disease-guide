/* Renal vein thrombosis — NEW (batch N-160, 22 Dec 2026). Related: glomerular-adult, nephrotic-child, vte-adult, aki-adult, haematuria-child, bladder-kidney-cancer, asphyxia-child, ckd-adult. Sources (search summaries): Reviews PMC10480654, PMC4009182, PMC6946067: RVT in nephrotic syndrome 25–37% (imaging series); membranous nephropathy higher risk; KDIGO 2012 suggests prophylactic warfarin in high-risk membranous with albumin &lt; 20–25 g/L; KDIGO 2021 expert consensus weighing thrombosis vs bleeding; no RCTs. PLoS One 2021 cohort (PMC8318234): duration of albumin &lt; 20 g/L risk for VTE and bleeding; Kelddal cohort (PMC6482554) prophylaxis prevents events; Cureus case CT shows bilateral RVT. Neonatal RVT features (haematuria, palpable mass, thrombocytopenia), CT/Doppler, treatment duration recalled, marked. Calculator: rvtrisk. */
registerPage({
id: "renal-vein-thrombosis",
title: "Renal vein thrombosis",
subtitle: "A clot in one or both renal veins, seen mostly with nephrotic syndrome (especially membranous nephropathy with very low albumin), in newborns after dehydration or birth asphyxia, and with kidney tumours. It may be silent or cause flank pain, haematuria and worsening kidney function. Treat with anticoagulation, and consider preventive anticoagulation in high-risk nephrotic patients.",
age: "Adults, children and newborns", specs: ["neph","medicine","neo"],
keywords: ["renal vein thrombosis","RVT","nephrotic syndrome thrombosis","membranous nephropathy","hypoalbuminaemia anticoagulation","neonatal renal vein thrombosis","flank pain haematuria"],
related: ["glomerular-adult","nephrotic-child","vte-adult","aki-adult","haematuria-child","bladder-kidney-cancer","asphyxia-child","ckd-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Nephrotic syndrome — especially membranous with albumin &lt; 20–25 g/L — carries high RVT/VTE risk;${r(1,2)} prophylactic anticoagulation is suggested when bleeding risk is acceptable.${r(1,3)}</p>
<div class="glance">
<div><h4>Who</h4><p>Nephrotic, neonates.</p></div>
<div><h4>Clues</h4><p>Flank pain, haematuria.</p></div>
<div><h4>Image</h4><p>Doppler, CT venogram.</p></div>
<div><h4>Treat</h4><p>Anticoagulate.</p></div>
<div><h4>Prevent</h4><p>Albumin &lt; 20–25.</p></div>
<div><h4>Watch</h4><p>PE.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Doppler ultrasound and CT are at JDWNRH and regional referral hospitals; nephrology at JDWNRH ${LB.loc()}. Warfarin INR monitoring is available in districts; enoxaparin is on the essential list ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>RVT is found in 25–37% of nephrotic patients in imaging series, often silent.${r(1)} Other causes: renal cell carcinoma invasion, trauma, transplant, dehydration, antiphospholipid syndrome.</p>
` },

{ id: "patho", title: "Mechanism", html: `
<p>Urinary loss of antithrombin and plasminogen, raised fibrinogen and factor VIII, haemoconcentration from diuretics, and immobility create a hypercoagulable state ${LB.exp()}.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Albumin threshold for prophylaxis 20 vs 25 g/L; evidence is observational only.${r(1,2)}</p>
` },

{ id: "presentation", title: "Presentation", html: `
<ul><li>Acute: flank pain, haematuria, rising creatinine, enlarged kidney.</li><li>Chronic: silent, worsening proteinuria; PE may be first sign.</li><li>Neonates: haematuria, palpable flank mass, thrombocytopenia ${LB.exp()}.</li></ul>
` },

{ id: "ddx", title: "Differential", html: `
<p>Renal colic, pyelonephritis, renal infarction, tumour.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Doppler ultrasound; CT or MR venography.${r(4)}</li><li>Urine protein:creatinine ratio, albumin, creatinine, FBC, coagulation; thrombophilia rarely.</li></ul>
` },

{ id: "staging", title: "Risk tool", html: `
<p>Enter albumin and risks: the tool suggests whether prophylactic anticoagulation should be discussed (expert-consensus based).</p>
<div class="calc" data-calc="rvtrisk"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Established RVT: LMWH then warfarin for at least 6–12 months or while nephrotic ${LB.exp()}.</li><li>Thrombolysis/thrombectomy only for bilateral RVT with AKI or extension ${LB.exp()}.</li><li>Treat nephrotic syndrome; avoid over-diuresis.</li></ul>
` },

{ id: "drugs", title: "Drugs", html: `
<p>${dr("enoxaparin")} (LMWH less effective if antithrombin low — monitor anti-Xa), ${dr("warfarin")}; DOACs limited evidence in nephrotic syndrome.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Neonates: supportive care; anticoagulate if bilateral or extending (paediatric haematology).</li><li>Children with nephrotic syndrome: lower risk than adults; prophylaxis not routine.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Membranous, albumin 18, low bleeding risk", "Prophylactic anticoagulation"],["Nephrotic, sudden AKI and flank pain", "Doppler/CT venography"],["Newborn, haematuria, flank mass after dehydration", "Ultrasound, neonatal team"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>PE, AKI, chronic kidney damage, renal atrophy, hypertension (neonates).</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Repeat imaging at 3 months; continue anticoagulation until remission (albumin &gt; 30 g/L) ${LB.exp()}.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Nephrotic syndrome", [F.d("Albumin &lt; 20–25 g/L (esp. membranous)?"), F.b([["Yes", F.s("Assess bleeding risk → prophylaxis")], ["No", F.s("Monitor; mobilise")]]), F.a, F.e("Flank pain/AKI/haematuria → image for RVT")])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Ignoring thrombosis risk in membranous", "PE, RVT", "Check albumin, consider prophylaxis"],["Aggressive diuresis", "Haemoconcentration", "Gentle diuresis"],["Short anticoagulation", "Recurrence", "Continue while nephrotic"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Glomerular disease with highest RVT risk?", "Membranous nephropathy.")}
${qa("Intern/MO", "Albumin threshold for prophylaxis?", "&lt; 20–25 g/L in high-risk patients.")}
${qa("Specialist", "Why may heparin be less effective?", "Urinary antithrombin loss.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Thrombosis in nephrotic syndrome review (PMC10480654) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10480654" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Prophylactic anticoagulants in nephrotic syndrome. PLoS One 2021 (PMC8318234) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8318234/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Kelddal S, et al. Prophylactic anticoagulation in nephrotic syndrome (PMC6482554) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6482554/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-4">Bilateral renal vein thrombosis case (PMC9637375) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9637375" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk, prophylaxis", "<span class='warn'>Search summary</span>", "Reviews/KDIGO"],["Neonatal, durations", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "rvtrisk"]], "qc")}
` }
]
});
