/* Membranous nephropathy — NEW (batch N-189, 22 Dec 2026). Related: glomerular-adult, minimal-change-disease, fsgs, lupus-nephritis, proteinuria-approach, oedema-adult, ckd-adult, vte-adult, hepatitis-adult, kidney-transplant-adult. Sources (search summaries): KDIGO 2021 Clinical Practice Guideline for glomerular diseases (Kidney Int 2021;100:S1–S276, chapter 3) via reviews (PMC9998552; J Nephrol s40620-022-01493-9; Drugs s40265-021-01656-1; PMC8071613; PMC8844164; PMC9114510; HKU; Leiden; J Nephrol 2023 OUP): four-group risk stratification using eGFR, albumin, proteinuria, selectivity, anti-PLA2R, urinary markers; high risk e.g. eGFR &lt; 60 and/or proteinuria &gt; 8 g/day &gt; 6 months, or albumin &lt; 2.5 g/dL, anti-PLA2R &gt; 50 RU/mL, raised urinary IgG; immunosuppression with cyclophosphamide + steroids, rituximab, or CNI + rituximab; deteriorating function — rituximab or cyclophosphamide first line; rituximab first-line in moderate/high risk; anti-PLA2R in ~70%, specificity ~100%; no biopsy needed with nephrotic syndrome + positive PLA2R (biopsy if atypical/no response); serial PLA2R every 3–6 months. Low-risk observation 6 months with supportive care, prophylactic anticoagulation albumin &lt; 20–25 g/L, spontaneous remission ~30%, cancer screening age-appropriate, HBV secondary recalled, marked. Calculator: mncalc. */
registerPage({
id: "membranous-nephropathy",
title: "Membranous nephropathy",
subtitle: "Membranous nephropathy is the commonest cause of nephrotic syndrome in non-diabetic adults. About 70–80% of cases are primary and autoimmune, with anti-PLA2R antibodies present in ~70% and nearly 100% specific. Secondary causes include hepatitis B, SLE (class V), malignancy and drugs (NSAIDs, gold). Under KDIGO 2021, a positive anti-PLA2R with nephrotic syndrome can avoid biopsy. Give all patients supportive care (RAS blockade, diuretics, statin, anticoagulation if albumin is very low). Choose immunosuppression by risk of progression: rituximab, cyclophosphamide with steroids, or a calcineurin inhibitor with rituximab. Monitor anti-PLA2R every 3–6 months.",
age: "Adults 40–60, men more often", specs: ["neph","medicine"],
keywords: ["membranous nephropathy","primary membranous","anti-PLA2R","THSD7A","nephrotic syndrome adult","rituximab nephrotic","Ponticelli regimen","cyclophosphamide steroids nephropathy","risk stratification KDIGO","hypoalbuminaemia anticoagulation","secondary membranous hepatitis B","malignancy associated membranous"],
related: ["glomerular-adult","minimal-change-disease","fsgs","lupus-nephritis","proteinuria-approach","oedema-adult","ckd-adult","vte-adult","hepatitis-adult","kidney-transplant-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Anti-PLA2R positive in ~70% with ~100% specificity — biopsy may be avoided;${r(1,2)} treat by KDIGO risk group;${r(1)} rituximab first-line for moderate/high risk.${r(3)}</p>
<div class="glance">
<div><h4>Presents</h4><p>Nephrotic syndrome.</p></div>
<div><h4>Test</h4><p>Anti-PLA2R.</p></div>
<div><h4>Exclude</h4><p>HBV, SLE, cancer.</p></div>
<div><h4>All</h4><p>RASi, statin.</p></div>
<div><h4>Clots</h4><p>Anticoagulate if low albumin.</p></div>
<div><h4>IS</h4><p>Rituximab / CYC.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Test HBsAg in every adult with membranous nephropathy — hepatitis B is a common secondary cause in the region and needs antivirals before rituximab ${LB.loc()}. Anti-PLA2R testing may need referral; kidney biopsy at JDWNRH ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>About one-third remit spontaneously, one-third persist, one-third progress to kidney failure without treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autoantibodies to podocyte antigens (PLA2R, THSD7A) → subepithelial immune deposits → complement-mediated podocyte injury.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Thresholds for risk categories and first-line agent (rituximab vs cyclophosphamide).${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Oedema, frothy urine, hyperlipidaemia; venous thromboembolism (renal vein thrombosis, PE); usually normal BP and eGFR at presentation.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Minimal change disease, FSGS, diabetic kidney disease, amyloidosis, lupus nephritis class V.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>uPCR/24 h protein, albumin, lipids, eGFR.</li><li>Anti-PLA2R (± THSD7A); HBV, HCV, HIV, ANA/dsDNA, SPEP/FLC.</li><li>Biopsy if PLA2R negative/atypical; age-appropriate cancer screening.${r(2)}</li></ul>
` },

{ id: "staging", title: "MN risk tool", html: `
<p>Enter values: the tool estimates KDIGO risk and suggests treatment.</p>
<div class="calc" data-calc="mncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Supportive for all: ACEi/ARB, loop diuretic, salt restriction, statin.</li><li>Prophylactic anticoagulation if albumin &lt; 20–25 g/L and low bleeding risk.</li><li>Low risk: observe 6 months on supportive care.</li><li>Moderate/high risk: rituximab, or cyclophosphamide + steroids (modified Ponticelli), or CNI + rituximab.${r(1,3)}</li><li>Very high risk (falling eGFR): cyclophosphamide + steroids.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")}; ${dr("losartan")}; ${dr("furosemide")}; ${dr("atorvastatin")}; ${dr("warfarin")}; ${dr("enoxaparin")}; ${dr("cyclophosphamide")}; ${dr("methylprednisolone")}; ${dr("prednisolone")}; rituximab, tacrolimus (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: high VTE risk; avoid cyclophosphamide; specialist.</li><li>Transplant: recurrence possible — monitor PLA2R.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Nephrotic, anti-PLA2R 180 RU/mL, albumin 18 g/L", "High risk — rituximab/CYC; anticoagulate"],["PLA2R negative membranous, age 68", "Cancer screening"],["HBsAg positive membranous", "Antivirals; avoid immunosuppression first"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>VTE, infections, hyperlipidaemia, AKI, CKD/kidney failure.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>uPCR, albumin, eGFR, anti-PLA2R every 3–6 months.${r(2)}</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Adult nephrotic syndrome", [F.s("Anti-PLA2R; secondary causes"), F.a, F.d("PLA2R+ and typical?"), F.b([["Yes", F.e("No biopsy needed; risk-based treatment")], ["No", F.e("Kidney biopsy")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No anticoagulation with albumin 15 g/L", "Renal vein thrombosis/PE", "Assess VTE risk"],["Rituximab without HBV check", "Fulminant hepatitis", "Screen first"],["Treating all immediately", "Unneeded toxicity", "Risk stratify"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Key antibody?", "Anti-PLA2R.")}
${qa("Intern/MO", "Major complication of severe hypoalbuminaemia?", "Venous thromboembolism.")}
${qa("Specialist", "First-line for moderate-high risk?", "Rituximab (or CYC + steroids).")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Review of KDIGO 2021 membranous nephropathy recommendations (PMC9998552) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9998552" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Membranous nephropathy diagnosis and anti-PLA2R (PMC8071613) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8071613/" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Membranous nephropathy treatment update (J Nephrol 2022) (via search summary). <a href="https://link.springer.com/article/10.1007/s40620-022-01493-9" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Risk groups, PLA2R biopsy rule, regimens", "<span class='warn'>Search summary</span>", "KDIGO 2021 reviews"],["Anticoagulation threshold, natural history", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "mncalc"]], "qc")}
` }
]
});
