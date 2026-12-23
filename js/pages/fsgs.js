/* Focal segmental glomerulosclerosis (FSGS) — NEW (batch N-189, 22 Dec 2026). Related: glomerular-adult, minimal-change-disease, membranous-nephropathy, nephrotic-child, ckd-adult, obesity-adult, hiv-adult, sickle-cell-disease, kidney-transplant-adult, proteinuria-approach. Sources (search summaries): KDIGO 2021 glomerular diseases guideline FSGS chapter 6 and AFRAN 2023 slides (KDIGO): APOL1 testing risks/benefits to be clarified; reviews (PMC9718025; PMC9831941; PMC5338705 table; PMC8162925; PMC8136112; Sorbonne HAL 03915859; NDT 2024 39:569): corticosteroids first-line for primary FSGS; CNI initial if steroids unsuitable; steroid-resistant/contraindicated → CNI, alternatives MMF, ACTH, rituximab; maladaptive FSGS — RASi, immunosuppression ineffective. Primary features (nephrotic, albumin &lt; 30, diffuse effacement), prednisolone 1 mg/kg up to 16 weeks, tacrolimus/ciclosporin ≥ 6 months, genetic testing in steroid-resistant/familial/young, sparsentan, SGLT2i, collapsing variant poor prognosis, transplant recurrence plasma exchange recalled, marked. Calculator: fsgscheck. */
registerPage({
id: "fsgs",
title: "Focal segmental glomerulosclerosis (FSGS)",
subtitle: "Focal segmental glomerulosclerosis is a biopsy pattern of podocyte injury, not one disease. Causes are primary (circulating factor, usually full nephrotic syndrome with diffuse foot-process effacement), genetic (podocyte genes, APOL1 high-risk variants), secondary maladaptive (obesity, reflux nephropathy, reduced nephron mass, sickle cell; sub-nephrotic proteinuria without hypoalbuminaemia), viral (HIV, parvovirus), or drug-induced (pamidronate, anabolic steroids, interferon). Distinguishing these matters because only primary FSGS responds to immunosuppression. Treat primary FSGS with high-dose glucocorticoids, or a calcineurin inhibitor if steroids are unsuitable or fail. Treat maladaptive FSGS with RAS blockade and SGLT2 inhibitors.",
age: "Any age; common cause of adult nephrotic syndrome and kidney failure", specs: ["neph","medicine","paeds"],
keywords: ["FSGS","focal segmental glomerulosclerosis","primary FSGS","secondary FSGS","maladaptive FSGS","APOL1","genetic podocytopathy","steroid-resistant nephrotic syndrome","calcineurin inhibitor FSGS","HIV-associated nephropathy","collapsing FSGS","FSGS recurrence transplant"],
related: ["glomerular-adult","minimal-change-disease","membranous-nephropathy","nephrotic-child","ckd-adult","obesity-adult","hiv-adult","sickle-cell-disease","kidney-transplant-adult","proteinuria-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Steroids first-line for primary FSGS, CNI if unsuitable;${r(1,2)} maladaptive FSGS: RAS blockade — immunosuppression ineffective;${r(3)} genetic/APOL1 testing role still being clarified.${r(1)}</p>
<div class="glance">
<div><h4>It is</h4><p>A pattern.</p></div>
<div><h4>Primary</h4><p>Nephrotic, diffuse EM.</p></div>
<div><h4>Maladaptive</h4><p>No low albumin.</p></div>
<div><h4>Genetic</h4><p>Young, resistant.</p></div>
<div><h4>Treat 1°</h4><p>Steroids / CNI.</p></div>
<div><h4>All</h4><p>RASi, SGLT2i.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Before immunosuppression, check for obesity, reflux nephropathy, HIV and drugs — maladaptive FSGS is treated with ACEi/ARB, weight loss and SGLT2 inhibitors ${LB.loc()}. Biopsy and EM interpretation may need referral ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>A leading cause of steroid-resistant nephrotic syndrome and kidney failure; recurs after transplant in up to 30–50% of primary cases ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Podocyte loss → segmental sclerosis; driven by circulating factor, gene variants, haemodynamic stress (hyperfiltration), viruses or toxins.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>APOL1/genetic testing indications; rituximab role.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Primary: abrupt nephrotic syndrome. Maladaptive: gradual proteinuria, hypertension, normal albumin, CKD. Collapsing: rapid kidney failure.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>MCD (sampling error), membranous, DKD, hypertensive nephrosclerosis, Alport syndrome.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>uPCR, albumin, eGFR, urinalysis; BMI; HIV, HBV, HCV, parvovirus.</li><li>Biopsy with EM (diffuse vs segmental effacement).</li><li>Genetic testing if young, familial, steroid-resistant or syndromic.</li></ul>
` },

{ id: "staging", title: "FSGS tool", html: `
<p>Enter values and tick features: the tool suggests primary vs maladaptive and treatment.</p>
<div class="calc" data-calc="fsgscheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>All: ACEi/ARB max dose, BP control, SGLT2 inhibitor, salt restriction, statin.${r(3)}</li><li>Primary: prednisolone 1 mg/kg/day up to 16 weeks then taper; CNI (tacrolimus/ciclosporin) if contraindicated or resistant.${r(1,2)}</li><li>Genetic: avoid futile immunosuppression; supportive.</li><li>Secondary: treat cause (weight loss, stop drug, ART for HIV).</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("enalapril")}; ${dr("losartan")}; ${dr("dapagliflozin")}; ${dr("prednisolone")}; ${dr("ciclosporin")}; ${dr("furosemide")}; ${dr("atorvastatin")}; tacrolimus (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Children: steroid-resistant nephrotic syndrome — genetic testing.</li><li>Transplant: recurrence — plasma exchange, rituximab.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["BMI 38, uPCR 2 g/day, albumin 38 g/L", "Maladaptive — RASi, SGLT2i, weight loss"],["Nephrotic FSGS, no response at 16 weeks", "CNI; genetic testing"],["HIV with rapid kidney failure", "HIVAN (collapsing) — ART"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Kidney failure, VTE, infections, hypertension, transplant recurrence.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>uPCR, eGFR, BP; CNI levels and toxicity.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Biopsy shows FSGS", [F.s("Albumin, EM, history, genetics"), F.a, F.d("Primary (nephrotic, diffuse effacement)?"), F.b([["Yes", F.e("Steroids → CNI if resistant")], ["No", F.e("Supportive + treat cause")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Steroids for maladaptive FSGS", "Toxicity, no benefit", "Check albumin, EM"],["No genetic testing in resistant child", "Futile IS", "Test"],["Ignoring obesity", "Progression", "Weight management"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Is FSGS one disease?", "No — a histological pattern.")}
${qa("Intern/MO", "Maladaptive FSGS treatment?", "RAS blockade, SGLT2i.")}
${qa("Specialist", "Primary FSGS after steroid failure?", "Calcineurin inhibitor.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO GN guideline update slides (AFRAN 2023) (via search summary). <a href="https://kdigo.org/wp-content/uploads/2022/11/GN_GL_Update_AFRAN_2023.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-2">FSGS treatment review (PMC9718025) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9718025" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">FSGS classification and maladaptive disease review (PMC9831941) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9831941" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["GC/CNI, maladaptive RASi, APOL1 uncertainty", "<span class='warn'>Search summary</span>", "KDIGO/reviews"],["Dose, duration, recurrence", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "fsgscheck"]], "qc")}
` }
]
});
