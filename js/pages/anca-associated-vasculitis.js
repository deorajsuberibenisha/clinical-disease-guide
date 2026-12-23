/* ANCA-associated vasculitis (GPA, MPA, EGPA) — NEW (batch N-187, 22 Dec 2026). Related: vasculitis-adult, glomerular-adult, haematuria-adult, haemoptysis-adult, ckd-adult, rhinosinusitis-adult, ild-adult, giant-cell-arteritis, takayasu-arteritis, long-term-steroid-therapy, asthma-adult. Sources (search summaries): Hellmich B, et al. EULAR recommendations for the management of AAV: 2022 update (Ann Rheum Dis 2024;83:30–47; UEA eprints 93392; Leiden; Lund; RMD Open 2023 review; BMJ rheum summaries; MDedge): 4 overarching principles, 17 recommendations (6 new, 8 revised); induction GC + rituximab or cyclophosphamide (rituximab preferred in relapsing disease); reduced-dose GC (PEXIVAS) schedule; avacopan may be considered as part of GC-reduction strategy with RTX/CYC in GPA/MPA; plasma exchange may be considered for creatinine &gt; 300 µmol/L due to active GN, not routine for alveolar haemorrhage; rituximab maintenance (prolonged maintenance lowers relapse, AZA or RTX) (PMC11210069). Pneumocystis prophylaxis (co-trimoxazole), EGPA mepolizumab, maintenance 24–48 months, ANCA by ELISA, biopsy (kidney), CHCC 2012 definitions, infection and malignancy risks recalled, marked. Calculator: aavcheck. */
registerPage({
id: "anca-associated-vasculitis",
title: "ANCA-associated vasculitis (GPA, MPA, EGPA)",
subtitle: "ANCA-associated vasculitis is a group of small-vessel vasculitides: granulomatosis with polyangiitis (GPA, usually PR3-ANCA), microscopic polyangiitis (MPA, usually MPO-ANCA) and eosinophilic GPA (asthma, eosinophilia). It presents with ENT disease (crusting, epistaxis, saddle nose), pulmonary nodules or haemorrhage, rapidly progressive glomerulonephritis (haematuria, rising creatinine), purpura, mononeuritis multiplex and constitutional symptoms. It is organ- and life-threatening, so test urine dipstick and ANCA early. EULAR 2022 recommends induction with glucocorticoids plus rituximab or cyclophosphamide, a reduced-dose (PEXIVAS) steroid taper, optional avacopan, plasma exchange only for creatinine > 300 µmol/L, and rituximab maintenance.",
age: "Adults, peak 50–70 years", specs: ["rheum","neph","resp","ent","medicine"],
keywords: ["ANCA vasculitis","AAV","granulomatosis with polyangiitis","GPA","Wegener","microscopic polyangiitis","MPA","EGPA","Churg-Strauss","PR3 ANCA","MPO ANCA","rapidly progressive glomerulonephritis","pulmonary renal syndrome","rituximab vasculitis","avacopan","mononeuritis multiplex"],
related: ["vasculitis-adult","glomerular-adult","haematuria-adult","haemoptysis-adult","ckd-adult","rhinosinusitis-adult","ild-adult","giant-cell-arteritis","takayasu-arteritis","long-term-steroid-therapy","asthma-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Induction: glucocorticoids + rituximab or cyclophosphamide, with reduced-dose steroid taper;${r(1,2)} plasma exchange only if creatinine &gt; 300 µmol/L from active GN;${r(1)} rituximab maintenance.${r(3)}</p>
<div class="glance">
<div><h4>Tests</h4><p>Urine dip, ANCA.</p></div>
<div><h4>GPA</h4><p>PR3, ENT, lung.</p></div>
<div><h4>MPA</h4><p>MPO, kidney.</p></div>
<div><h4>EGPA</h4><p>Asthma, eosinophils.</p></div>
<div><h4>Induce</h4><p>RTX / CYC + GC.</p></div>
<div><h4>Maintain</h4><p>Rituximab.</p></div>
</div>
${box("bt", "Bhutan note", `<p>In any patient with "chronic sinusitis" plus haematuria, haemoptysis or rising creatinine, dipstick the urine and send ANCA; refer urgently to JDWNRH nephrology/medicine — kidney function can be lost within days ${LB.loc()}. Cyclophosphamide may be more available than rituximab; give co-trimoxazole prophylaxis ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Incidence ~20/million/year; untreated generalised disease mortality ~80% at 1 year; now 5-year survival &gt; 75% ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>ANCA activate primed neutrophils → necrotising small-vessel vasculitis with few immune deposits (pauci-immune); granulomas in GPA/EGPA.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Avacopan use and plasma exchange thresholds vary; maintenance duration differs.${r(1,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Constitutional (fever, weight loss, arthralgia); ENT (crusting, bloody discharge, septal perforation, deafness); lung (nodules, cavities, alveolar haemorrhage); kidney (RPGN); skin purpura; eye (scleritis); mononeuritis multiplex; EGPA — asthma, eosinophilia, cardiac involvement.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>Infection (endocarditis, TB), anti-GBM disease, SLE, malignancy, drug-induced ANCA vasculitis (hydralazine, levamisole-cocaine), IgA vasculitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Urine dipstick and microscopy (red cell casts), ACR/PCR, creatinine.</li><li>ANCA (PR3/MPO ELISA), anti-GBM, complement, ANA, FBC (eosinophils), CRP, blood cultures.</li><li>Chest imaging (CT); ENT exam; tissue biopsy (kidney, nose, lung).</li></ul>
` },

{ id: "staging", title: "AAV tool", html: `
<p>Enter values and tick features: the tool suggests severity and induction plan.</p>
<div class="calc" data-calc="aavcheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>Organ/life-threatening: IV methylprednisolone then oral prednisolone on reduced-dose taper + rituximab or cyclophosphamide.${r(1,2)}</li><li>Avacopan may be added to reduce steroid exposure.${r(1)}</li><li>Plasma exchange for creatinine &gt; 300 µmol/L from active GN (consider); not routine for alveolar haemorrhage.${r(1)}</li><li>Non-severe: GC + rituximab (or methotrexate/mycophenolate).</li><li>Maintenance: rituximab (or azathioprine) for 24–48 months; co-trimoxazole PJP prophylaxis; vaccines, bone protection.${r(3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("cyclophosphamide")}; ${dr("azathioprine")}; ${dr("methotrexate")}; ${dr("cotrimoxazole")}; rituximab, avacopan (specialist, plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>EGPA: asthma control; mepolizumab for relapsing/refractory; cardiac screening.</li><li>Elderly: infection risk — reduced-dose steroids.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Haemoptysis, haematuria, creatinine 450", "Pulmonary-renal syndrome — ICU, IV steroids, RTX/CYC, consider PLEX"],["Chronic nasal crusting + saddle nose", "ANCA, ENT biopsy"],["Fever on rituximab maintenance", "Infection first; check IgG"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ESKD, alveolar haemorrhage, relapse (~50% GPA), infections, malignancy, cardiovascular disease, steroid toxicity.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Urinalysis, creatinine, CRP, ANCA trends, IgG on rituximab; relapse monitoring lifelong.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Multisystem illness ± haematuria/haemoptysis", [F.s("Urine dip, creatinine, ANCA, CXR"), F.a, F.d("AAV likely, organ-threatening?"), F.b([["Yes", F.e("IV steroids + RTX/CYC ± PLEX; biopsy")], ["No", F.e("GC + rituximab; specialist")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["No urine dipstick in 'sinusitis + arthralgia'", "Missed RPGN", "Dip every patient"],["Waiting for biopsy in fulminant disease", "Organ loss", "Treat while arranging"],["No PJP prophylaxis", "Fatal pneumonia", "Co-trimoxazole"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "ANCA in GPA?", "PR3 (c-ANCA).")}
${qa("Intern/MO", "Bedside test for kidney involvement?", "Urine dipstick for blood/protein.")}
${qa("Specialist", "Induction agents?", "Glucocorticoids + rituximab or cyclophosphamide.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Hellmich B, et al. EULAR recommendations for AAV: 2022 update (via search summary). <a href="https://ueaeprints.uea.ac.uk/id/eprint/93392/" target="_blank" rel="noopener">UEA</a></li>
<li id="ref-2">BMJ Rheumatology summaries. Updated: managing AAV (via search summary). <a href="https://blogs.bmj.com/rheumsummaries/2023/09/11/updated-managing-aav/" target="_blank" rel="noopener">BMJ</a></li>
<li id="ref-3">Review of 2022 EULAR AAV recommendations (PMC11210069) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11210069" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["Induction, avacopan, PLEX threshold, RTX maintenance", "<span class='warn'>Search summary</span>", "EULAR 2022"],["PJP prophylaxis, duration, EGPA", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "aavcheck"]], "qc")}
` }
]
});
