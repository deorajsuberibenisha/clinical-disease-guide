/* Lupus nephritis — NEW (batch N-188, 22 Dec 2026). Related: sle-adult, glomerular-adult, ckd-adult, antiphospholipid-syndrome, lupus-pregnancy, htn-adult, proteinuria-approach, kidney-transplant-adult, membranous-nephropathy, cutaneous-lupus. Sources (search summaries): KDIGO 2024 Clinical Practice Guideline for management of lupus nephritis (Kidney Int 2024;105(1S):S1–S69; guideline PDF, executive summary, top 10 takeaways; Healio; Pharmacy Times; Guideline Central; SciELO JBN overview; JCM 2025): hydroxychloroquine (≤ 5 mg/kg) for all; active class III/IV — GC + MPAA or low-dose IV cyclophosphamide (500 mg q2wk × 6), triple therapy with belimumab (10 mg/kg IV q2wk × 3 then q4wk, up to 2.5 years) or CNI (voclosporin) with MPAA; choice by kidney function, histology, proteinuria, flare risk, extrarenal lupus, safety; class V — RAS blockade, BP, HCQ, immunosuppression if nephrotic-range; class V without definitive recommendation. ACR complete response &lt; 0.5 g/g. GC taper to ≤ 7.5 mg by 6 months (reduced-dose), maintenance ≥ 3–5 years, biopsy indications ≥ 0.5 g/day, APS/TMA, contraception (cyclophosphamide/MMF teratogenic), rituximab refractory recalled, marked. Calculator: lncalc. */
registerPage({
id: "lupus-nephritis",
title: "Lupus nephritis",
subtitle: "Lupus nephritis is kidney inflammation in systemic lupus erythematosus, affecting up to 40–60% of patients (more in Asians). It is classified on biopsy by ISN/RPS class (I–VI). Screen every SLE patient regularly with urinalysis, urine PCR and creatinine, and biopsy if proteinuria is ≥ 0.5 g/day or sediment is active. KDIGO 2024 recommends hydroxychloroquine for all. For active class III/IV (± V), give glucocorticoids plus mycophenolate or low-dose IV cyclophosphamide, as triple therapy with belimumab or a calcineurin inhibitor (voclosporin) in selected patients, followed by at least 3 years of maintenance. Add RAS blockade, BP control and a steroid taper.",
age: "Young women 15–45 (higher in Asian, African ancestry)", specs: ["neph","rheum","medicine"],
keywords: ["lupus nephritis","SLE kidney","ISN/RPS class","class IV lupus nephritis","mycophenolate induction","Euro-Lupus cyclophosphamide","belimumab lupus nephritis","voclosporin","hydroxychloroquine","proteinuria SLE","kidney biopsy lupus","KDIGO 2024 lupus"],
related: ["sle-adult","glomerular-adult","ckd-adult","antiphospholipid-syndrome","lupus-pregnancy","htn-adult","proteinuria-approach","kidney-transplant-adult","membranous-nephropathy","cutaneous-lupus"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Hydroxychloroquine for all;${r(1)} class III/IV: GC + MPAA or low-dose IV cyclophosphamide, with belimumab or voclosporin triple therapy;${r(2)} class V: RAS blockade ± immunosuppression if nephrotic.${r(3)}</p>
<div class="glance">
<div><h4>Screen</h4><p>Urine PCR, sediment.</p></div>
<div><h4>Biopsy</h4><p>PCR ≥ 0.5 g/day.</p></div>
<div><h4>All</h4><p>HCQ, RASi.</p></div>
<div><h4>III/IV</h4><p>MMF / CYC + GC.</p></div>
<div><h4>Add-on</h4><p>Belimumab / CNI.</p></div>
<div><h4>Maintain</h4><p>≥ 3 years.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Check urine dipstick and uPCR at every SLE visit; refer proteinuria ≥ 0.5 g/day or rising creatinine to JDWNRH nephrology for biopsy ${LB.loc()}. Low-dose IV cyclophosphamide (Euro-Lupus) or mycophenolate are practical options; ensure contraception ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>10–20% progress to kidney failure within 10 years despite therapy ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Immune complex deposition (anti-dsDNA) → complement activation → glomerular inflammation; also TMA (APS) and tubulointerstitial disease.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice between belimumab and voclosporin triple therapy; cyclophosphamide vs MMF by ancestry.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Often silent; foamy urine, oedema, hypertension, haematuria; nephrotic or nephritic syndrome; extrarenal SLE activity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>APS nephropathy/TMA, drug nephrotoxicity (NSAIDs), lupus podocytopathy, infection-related GN, hypertensive nephrosclerosis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urinalysis + microscopy (RBC casts), uPCR, creatinine/eGFR.</li><li>C3, C4, anti-dsDNA, aPL, FBC.</li><li>Kidney biopsy (ISN/RPS class, activity/chronicity).${r(1)}</li></ul>
` },

{ id: "staging", title: "Lupus nephritis tool", html: `
<p>Enter class and values: the tool suggests treatment and response.</p>
<div class="calc" data-calc="lncalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>All: hydroxychloroquine, ACEi/ARB if proteinuric, BP &lt; 130/80, statin if indicated.${r(1)}</li><li>Class III/IV ± V induction: IV methylprednisolone then reduced-dose prednisolone + MMF (2–3 g/day) or IV cyclophosphamide 500 mg q2wk × 6; consider belimumab or voclosporin add-on.${r(2)}</li><li>Maintenance: MMF (or azathioprine in pregnancy) ≥ 3 years, low-dose GC.</li><li>Class V: RASi; immunosuppression if nephrotic.${r(3)}</li><li>Refractory: rituximab, switch regimen.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("hydroxychloroquine")}; ${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("cyclophosphamide")}; ${dr("azathioprine")}; ${dr("enalapril")}; ${dr("losartan")}; mycophenolate, belimumab, voclosporin, tacrolimus (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: stop MMF ≥ 6 weeks before; azathioprine, HCQ, tacrolimus safe; aspirin.</li><li>APS: anticoagulation for thrombotic TMA.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["SLE with uPCR 1.8 g/day, active sediment", "Biopsy; induction per class"],["Lupus nephritis wanting pregnancy", "Remission ≥ 6 months, switch MMF to azathioprine"],["No response at 6 months", "Rebiopsy/adherence check; switch or add agent"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>CKD/kidney failure, hypertension, infections, infertility (cyclophosphamide), cardiovascular disease.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>uPCR, creatinine, C3/C4, dsDNA monthly in induction, then 3-monthly.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("SLE with proteinuria/haematuria", [F.s("uPCR, sediment, creatinine"), F.a, F.d("PCR ≥ 0.5 g/day or active sediment?"), F.b([["Yes", F.e("Biopsy → class-based induction + HCQ + RASi")], ["No", F.e("Monitor 3-monthly")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Relying on dipstick alone", "Missed LN", "uPCR"],["Stopping HCQ", "Flares", "Continue lifelong"],["No contraception on MMF/CYC", "Teratogenicity", "Counsel"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Classification system?", "ISN/RPS classes I–VI.")}
${qa("Intern/MO", "Drug for every patient?", "Hydroxychloroquine.")}
${qa("Specialist", "Class IV induction options?", "GC + MMF or low-dose IV cyclophosphamide ± belimumab/CNI.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO 2024 Clinical Practice Guideline for lupus nephritis (via search summary). <a href="https://kdigo.org/wp-content/uploads/2024/01/KDIGO_2024_Lupus_Nephritis_Guideline.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-2">KDIGO 2024 LN top 10 takeaways for clinicians (via search summary). <a href="https://kdigo.org/wp-content/uploads/2024/01/KDIGO-2024-Lupus-Nephritis-Guideline-Top-10-Takeaways-for-Clinicians.pdf" target="_blank" rel="noopener">KDIGO</a></li>
<li id="ref-3">Current treatment of lupus nephritis: new guidelines overview (J Bras Nefrol) (via search summary). <a href="https://www.scielo.br/j/jbn/a/gCXzvy7gGPmXMSThbHh63Th/?lang=en" target="_blank" rel="noopener">SciELO</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["HCQ for all, induction regimens, belimumab dosing, class V", "<span class='warn'>Search summary</span>", "KDIGO 2024"],["GC taper, maintenance duration, biopsy threshold", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "lncalc"]], "qc")}
` }
]
});
