/* Primary hyperoxaluria — NEW (batch N-309, 22 Dec 2026). Related: stones-adult, bladder-stones, medullary-sponge-kidney, ckd-child, ckd-adult, kidney-transplant-adult, dialysis-adult, haematuria-child, x-linked-hypophosphataemia, genetic-counselling. Sources (search summaries): GeneReviews PH1 (NBK1283 — suspicion criteria; urine oxalate > 0.5 mmol/1.73 m²/day; AGXT biallelic; pyridoxine for responsive missense; lumasiran and nedosiran; ~10% diagnosed post-transplant; consensus Groothoff 2023, Michael 2024); NKF PH1 pages (~30% pyridoxine responsive; ≥ 3-month trial); review (Drugs 2022 — PH ≥ 0.8–1 mmol/1.73 m²/day; glycolate; B6 until genetics); Breeggemann CJASN. PH2/PH3 genes, fluids, citrate, transplant strategy recalled, marked. Calculator: phcalc. */
registerPage({
id: "primary-hyperoxaluria",
title: "Primary hyperoxaluria",
subtitle: "Inherited liver enzyme defects cause oxalate overproduction, calcium oxalate stones, nephrocalcinosis, progressive CKD and systemic oxalosis. Types (recalled except where marked): PH1: AGXT, the commonest and most severe; elevated glycolate suggests PH1 (via search summary); PH2: GRHPR; PH3: HOGA1; Suspect it (via search summary) at any age with recurrent calcium oxalate stones or nephrocalcinosis, especially with CKD or a family history; in infants with nephrocalcinosis and kidney failure (infantile oxalosis); or when it recurs in a kidney transplant (about 10% are diagnosed after transplant). Tests (via search summary): urine oxalate over 0.5 mmol/1.73 m²/day is abnormal, and PH is typically 0.8–1 or more. Confirm with genetic testing. Measure plasma oxalate in CKD. Treatment (via search summary; consensus Groothoff 2023, Michael 2024): Pyridoxine trial in all PH1 until the genotype is known; about 30% respond, especially missense variants; RNAi therapy: lumasiran (PH1) and nedosiran (LDHA); Recalled: high fluid intake (over 2–3 L/m²/day), citrate, stone management, intensive dialysis when needed, and combined or sequential liver–kidney transplantation in PH1 (less needed with RNAi);",
age: "Infants to adults", specs: ["neph","paeds","uro"],
keywords: ["primary hyperoxaluria","AGXT PH1","calcium oxalate stones child","nephrocalcinosis infant kidney failure","urinary oxalate excretion","plasma oxalate systemic oxalosis","pyridoxine responsive PH1","lumasiran RNAi","nedosiran","recurrence oxalate kidney transplant","combined liver kidney transplant","glycolate PH1"],
related: ["stones-adult","bladder-stones","medullary-sponge-kidney","ckd-child","ckd-adult","kidney-transplant-adult","dialysis-adult","haematuria-child","x-linked-hypophosphataemia","genetic-counselling"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">A child with recurrent calcium oxalate stones or nephrocalcinosis — or an infant with nephrocalcinosis and kidney failure, or a transplant with early oxalate recurrence — may have primary hyperoxaluria: measure 24-hour urine oxalate (and plasma oxalate in CKD), confirm genetically, start pyridoxine for PH1, high fluid and citrate, and refer for RNAi therapy (lumasiran/nedosiran), which has transformed outcomes.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Commonest</h4><p>PH1 (AGXT).</p></div>
<div><h4>Clue</h4><p>Oxalate stones child.</p></div>
<div><h4>Test</h4><p>Urine oxalate.</p></div>
<div><h4>B6</h4><p>Trial in PH1.</p></div>
<div><h4>RNAi</h4><p>Lumasiran.</p></div>
<div><h4>Fluids</h4><p>High intake.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In Bhutan, children with kidney stones should have stone analysis; 24-hour urine oxalate and genetic testing require referral — pyridoxine and high fluid intake can be started locally ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare, often diagnosed late ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Glyoxylate excess → oxalate overproduction → renal crystal deposition → CKD → systemic oxalosis.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Transplant strategy in RNAi era.${r(1,2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Stones, haematuria, UTIs, CKD; oxalosis (bone, heart, retina) in late disease.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Enteric hyperoxaluria, dietary excess, idiopathic stones, distal RTA.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Stone analysis, 24 h urine oxalate/glycolate, plasma oxalate, renal US, genetics.</li></ul>
` },

{ id: "staging", title: "PH tool", html: `
<p>Enter results: the tool interprets.</p>
<div class="calc" data-calc="phcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Pyridoxine, fluids, citrate, RNAi, transplant.${r(1,2,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("pyridoxine")}; lumasiran, nedosiran (specialist).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Infants: infantile oxalosis — urgent.</li><li>Transplant candidates: consider PH.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["5-year-old with oxalate stone", "24 h urine oxalate"],["Infant with nephrocalcinosis + rising creatinine", "Plasma oxalate, genetics, RNAi"],["Graft failure with crystals", "PH diagnosis"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ESKD, oxalosis, fractures, cardiomyopathy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urine oxalate, eGFR, renal US.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Calcium oxalate stone in child", [F.s("24 h urine oxalate"), F.a, F.d("Raised?"), F.b([["Yes", F.e("Genetics; B6, fluids, RNAi")], ["No", F.e("Other stone causes")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No metabolic work-up in child stones", "Missed PH", "Always test"],["Kidney-only transplant in PH1", "Recurrence", "Specialist plan"],["Stopping B6 before genotype", "Missed responders", "Trial ≥ 3 months"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest type gene?", "AGXT (PH1).")}
${qa("Intern/MO", "First drug trial?", "Pyridoxine.")}
${qa("Specialist", "RNAi drugs?", "Lumasiran, nedosiran.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">GeneReviews. PH1 (via search summary). <a href="https://www.ncbi.nlm.nih.gov/books/NBK1283/" target="_blank" rel="noopener">NCBI</a></li>
<li id="ref-2">NKF. PH1 (via search summary). <a href="https://www.kidney.org/kidney-topics/primary-hyperoxaluria-type-1" target="_blank" rel="noopener">NKF</a></li>
<li id="ref-3">PH1 treatment review (Drugs 2022) (via search summary). <a href="https://link.springer.com/doi/10.1007/s40265-022-01735-x" target="_blank" rel="noopener">Springer</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Diagnosis, B6, RNAi", "<span class='warn'>Search summary</span>", "GeneReviews"],["PH2/3, fluids, transplant", "<span class='warn'>Recalled</span>", "Review"],["Calculator", "<span class='pass'>Tested</span>", "phcalc"]], "qc")}
` }
]
});
