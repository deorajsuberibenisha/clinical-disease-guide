/* Kidney function tests (creatinine, eGFR and urea) — NEW (batch N-168, 22 Dec 2026). Related: ckd-adult, aki-adult, proteinuria-approach, prescribing-renal-hepatic, urinalysis-interpretation, rhabdomyolysis, ugib-adult, ckd-child, aki-child. Sources (search summaries): NIDDK GFR equations: use race-free CKD-EPI 2021; creatinine-only less precise; combined creatinine–cystatin C more accurate, especially near decision thresholds (drug dosing, transplant). NKF-ASN task force (PMC8822996): remove race; cystatin C improves accuracy where creatinine confounded by non-GFR factors. JALM 2023, Delanaye 2025 commentary. KDIGO AKI creatinine criteria (≥ 26.5 µmol/L in 48 h or ≥ 1.5× baseline in 7 days), urea:creatinine ratio, Cockcroft-Gault for drug dosing, steady-state assumption recalled, marked. Calculator: egfrcalc. */
registerPage({
id: "renal-function-tests",
title: "Kidney function tests (creatinine, eGFR and urea)",
subtitle: "Creatinine and eGFR estimate kidney filtration but have pitfalls. Creatinine depends on muscle mass, eGFR assumes a steady state, and urea rises with dehydration, GI bleeding and steroids. Use the race-free CKD-EPI 2021 equation, confirm with cystatin C when muscle mass is unusual, and compare with previous values to separate acute kidney injury from chronic kidney disease.",
age: "Adults (children use paediatric formulae)", specs: ["medicine","neph"],
keywords: ["creatinine","eGFR","estimated GFR","urea","BUN","kidney function test","renal function test","CKD-EPI","cystatin C","urea creatinine ratio","creatinine clearance","Cockcroft-Gault"],
related: ["ckd-adult","aki-adult","proteinuria-approach","prescribing-renal-hepatic","urinalysis-interpretation","rhabdomyolysis","ugib-adult","ckd-child","aki-child"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Use race-free CKD-EPI 2021;${r(1,2)} add cystatin C when creatinine is unreliable or near decision thresholds;${r(1)} eGFR is invalid when creatinine is changing (AKI) ${LB.exp()}.</p>
<div class="glance">
<div><h4>Creatinine</h4><p>Muscle-dependent.</p></div>
<div><h4>eGFR</h4><p>Steady state only.</p></div>
<div><h4>Cystatin C</h4><p>Muscle-independent.</p></div>
<div><h4>Urea</h4><p>Dehydration, GI bleed.</p></div>
<div><h4>AKI</h4><p>Change from baseline.</p></div>
<div><h4>Drugs</h4><p>CrCl or eGFR.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Creatinine and urea are available at most hospitals; cystatin C is not — interpret creatinine with body build (thin elderly, amputees, malnourished have low creatinine and overestimated eGFR) ${LB.loc()}. Many labs report creatinine in mg/dL — multiply by 88.4 for µmol/L ${LB.exp()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>eGFR stages CKD (G1–G5) together with albuminuria; a single value needs confirmation over 3 months ${LB.exp()}.</p>
` },

{ id: "patho", title: "What affects creatinine", html: `
<p>Higher: high muscle mass, meat meal, creatine supplements, trimethoprim/cimetidine (block secretion), some lab methods (ketones). Lower: low muscle mass, amputation, malnutrition, cirrhosis, pregnancy.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of equation for drug dosing (Cockcroft–Gault vs eGFR) differs between labels and guidelines ${LB.exp()}.</p>
` },

{ id: "presentation", title: "Urea", html: `
<p>High urea out of proportion to creatinine: dehydration, upper GI bleed, high protein, steroids, catabolism. Low urea: liver failure, malnutrition, pregnancy, SIADH.</p>
` },

{ id: "ddx", title: "Differential of raised creatinine", html: `
<p>AKI (pre-renal, intrinsic, obstructive), CKD, drug interference, rhabdomyolysis, high muscle mass.</p>
` },

{ id: "invest", title: "Acute vs chronic", html: `
<ul><li>Previous results are key; small kidneys, anaemia, high phosphate and PTH suggest chronicity.</li><li>KDIGO AKI: creatinine rise ≥ 26.5 µmol/L (0.3 mg/dL) in 48 h or ≥ 1.5× baseline in 7 days, or low urine output ${LB.exp()}.</li></ul>
` },

{ id: "staging", title: "eGFR and CrCl calculator", html: `
<p>Enter creatinine, age, sex and weight: the tool gives CKD-EPI 2021 eGFR and Cockcroft–Gault CrCl.</p>
<div class="calc" data-calc="egfrcalc"></div>
` },

{ id: "manage", title: "Management by result", html: `
<ul><li>New low eGFR: repeat within 2 weeks to exclude AKI; check urine ACR, BP, renal ultrasound if indicated.</li><li>Confirmed CKD: staging, cardiovascular risk, avoid nephrotoxins, adjust drugs.</li><li>Unclear muscle mass: cystatin C where available.${r(1)}</li></ul>
` },

{ id: "drugs", title: "Drugs needing dose adjustment", html: `
<p>${dr("metformin")}, ${dr("gentamicin")}, ${dr("vancomycin")}, ${dr("enoxaparin")}, ${dr("apixaban")}, ${dr("digoxin")}, ${dr("gabapentin")}, ${dr("nitrofurantoin")} — see prescribing in kidney disease.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Elderly/frail: eGFR may overestimate; use CrCl for narrow-therapeutic drugs.</li><li>Pregnancy: GFR rises; creatinine &gt; 77 µmol/L may be abnormal ${LB.exp()}.</li><li>Children: Schwartz formula (height-based).</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Bodybuilder, creatinine 130, normal urine", "Cystatin C or measured clearance"],["Creatinine 90 → 160 in 2 days", "AKI — eGFR invalid; find cause"],["Urea 25, creatinine 95, melaena", "Upper GI bleed"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Misclassified CKD, drug toxicity, missed AKI.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>CKD monitoring frequency by eGFR and ACR category (KDIGO heat map).</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Abnormal creatinine", [F.s("Compare with previous values"), F.a, F.d("Changing over days?"), F.b([["Yes", F.e("AKI — do not use eGFR; find cause")], ["No", F.e("eGFR + ACR; confirm at 3 months — CKD staging")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Using eGFR in AKI", "Wrong dosing", "Use trend, clinical"],["Normal creatinine in frail elderly = normal kidneys", "Drug toxicity", "Calculate CrCl"],["Ignoring urea:creatinine pattern", "Missed GI bleed/dehydration", "Interpret both"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Main determinant of creatinine besides GFR?", "Muscle mass.")}
${qa("Intern/MO", "Recommended adult eGFR equation?", "CKD-EPI 2021 (race-free).")}
${qa("Specialist", "When add cystatin C?", "When creatinine unreliable or near a critical decision threshold.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">NIDDK. Glomerular filtration rate equations (via search summary). <a href="https://www.niddk.nih.gov/research-funding/research-programs/kidney-clinical-research-epidemiology/laboratory/glomerular-filtration-rate-equations" target="_blank" rel="noopener">NIDDK</a></li>
<li id="ref-2">Delgado C, et al. NKF-ASN task force on reassessing race in eGFR (PMC8822996) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8822996" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">eGFR equations and implementation. J Appl Lab Med 2023 (via search summary). <a href="https://academic.oup.com/jalm/article/8/4/789/7187513" target="_blank" rel="noopener">JALM</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Equation choice, cystatin C", "<span class='warn'>Search summary</span>", "NIDDK/NKF-ASN"],["AKI criteria, urea causes, CG formula", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "egfrcalc"]], "qc")}
` }
]
});
