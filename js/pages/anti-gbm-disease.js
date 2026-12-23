/* Anti-GBM disease (Goodpasture disease) — NEW (batch N-257, 22 Dec 2026). Related: glomerular-adult, aki-adult, anca-associated-vasculitis, alport-syndrome, haemoptysis-adult, urinalysis-interpretation, kidney-biopsy, dialysis-adult, kidney-transplant-adult, lupus-nephritis. Sources (search summaries): KDIGO 2021 Guideline for the Management of Glomerular Diseases (Kidney Int 2021;100(4S):S1–S276; executive summary; guideline summaries): rec 11.2.1 — initiate cyclophosphamide + glucocorticoids + plasmapheresis in all anti-GBM GN except those dialysis-dependent at presentation with 100% crescents or &gt; 50% global sclerosis on adequate biopsy and without pulmonary haemorrhage (1C); plasma exchange essential (review). Epidemiology, double-positive disease, dosing, transplant timing recalled, marked. Calculator: antigbmcalc. */
registerPage({
id: "anti-gbm-disease",
title: "Anti-GBM disease (Goodpasture disease)",
subtitle: "Anti-GBM disease is an autoimmune small-vessel vasculitis. Antibodies against the α3 chain of type IV collagen in glomerular and alveolar basement membranes cause rapidly progressive crescentic glomerulonephritis (RPGN), with pulmonary haemorrhage in about 40–60% (Goodpasture syndrome; more common in smokers and after inhaled hydrocarbons). Incidence about 1 per million. Bimodal: young men (lung and kidney), older women (kidney only). Features: Rapidly rising creatinine over days to weeks, haematuria with red cell casts, oliguria; Haemoptysis, dyspnoea, diffuse alveolar infiltrates, falling Hb, raised KCO; Diagnosis — EMERGENCY: Serum anti-GBM antibodies (urgent, same-day if possible); ANCA (double-positive in 30–50%: behaves like both, with relapses like ANCA vasculitis); Kidney biopsy: linear IgG along the GBM, crescents; Do not delay treatment for biopsy if suspicion is high; Treatment (KDIGO 2021, recommendation 11.2.1): Start immediately: plasma exchange (daily, about 14 days or until antibodies are undetectable), plus glucocorticoids (IV methylprednisolone pulses, then oral prednisolone 1 mg/kg tapering), plus cyclophosphamide (oral or IV, 2–3 months). Rituximab as an alternative where cyclophosphamide is not suitable; Exception: patients who are dialysis-dependent at presentation AND have 100% crescents or over 50% global glomerulosclerosis on adequate biopsy, AND have no pulmonary haemorrhage, are unlikely to recover kidney function; immunosuppression may be withheld (individualise); Pulmonary haemorrhage: always treat; airway support and oxygen; avoid fluid overload; stop smoking; No maintenance immunosuppression is usually needed (relapse is rare, except in double-positive disease); Kidney transplant only after antibodies have been undetectable for 6 months or more; Outcome: kidney survival depends on creatinine at presentation (poor if over 500 µmol/L or dialysis-dependent). Patient survival is about 80–90% at 1 year.",
age: "Adults", specs: ["neph","resp"],
keywords: ["anti-GBM disease","Goodpasture syndrome","rapidly progressive glomerulonephritis RPGN","pulmonary renal syndrome","linear IgG GBM","crescentic glomerulonephritis","plasma exchange anti-GBM","cyclophosphamide glucocorticoids anti-GBM","double positive ANCA anti-GBM","pulmonary haemorrhage","KDIGO 2021 glomerular","alveolar haemorrhage smoking"],
related: ["glomerular-adult","aki-adult","anca-associated-vasculitis","alport-syndrome","haemoptysis-adult","urinalysis-interpretation","kidney-biopsy","dialysis-adult","kidney-transplant-adult","lupus-nephritis"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Rapidly rising creatinine with blood and red cell casts ± haemoptysis = pulmonary–renal emergency: send anti-GBM and ANCA today, biopsy (linear IgG), and start plasma exchange + IV methylprednisolone + cyclophosphamide without waiting; withhold only if dialysis-dependent with 100% crescents/heavy sclerosis AND no lung haemorrhage.${r(1,2,3)}</p>
<div class="glance">
<div><h4>Suspect</h4><p>RPGN ± haemoptysis.</p></div>
<div><h4>Test</h4><p>Anti-GBM, ANCA.</p></div>
<div><h4>Biopsy</h4><p>Linear IgG.</p></div>
<div><h4>Treat</h4><p>PLEX + steroid + CYC.</p></div>
<div><h4>Lung bleed</h4><p>Always treat.</p></div>
<div><h4>Double +</h4><p>Relapses.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Anti-GBM testing and plasma exchange are limited in Bhutan — in suspected pulmonary–renal syndrome start IV methylprednisolone and arrange urgent referral (dialysis, plasma exchange) to JDWNRH or abroad; send serum before steroids if possible ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Rare but rapidly fatal without treatment ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Autoantibodies to α3(IV) collagen NC1 domain; complement and neutrophil injury; crescents.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Rituximab vs cyclophosphamide; treatment of dialysis-dependent patients.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>AKI, haematuria, haemoptysis, breathlessness, anaemia.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>ANCA vasculitis, SLE, IgA vasculitis, cryoglobulinaemia, infection-related GN.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Anti-GBM, ANCA, ANA, complement; urine microscopy; biopsy; CXR/CT; KCO.</li></ul>
` },

{ id: "staging", title: "Anti-GBM tool", html: `
<p>Enter findings: the tool advises urgency and treatment.</p>
<div class="calc" data-calc="antigbmcalc"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>PLEX + steroids + cyclophosphamide.${r(1,3)}</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methylprednisolone")}; ${dr("prednisolone")}; ${dr("cyclophosphamide")}; rituximab (alternative); ${dr("cotrimoxazole")} PCP prophylaxis.</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Smokers: lung haemorrhage — stop smoking.</li><li>Alport transplant recipients: de novo anti-GBM.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Young smoker, haemoptysis, creatinine 400", "Start PLEX + steroids + CYC now"],["Dialysis-dependent, 100% crescents, no lung bleed", "May withhold immunosuppression"],["Anti-GBM + MPO-ANCA positive", "Treat both; maintenance for ANCA"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>ESKD, pulmonary haemorrhage, infection, death.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Antibody levels; kidney function; transplant after 6 months antibody-negative.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("RPGN ± haemoptysis", [F.s("Anti-GBM + ANCA urgent"), F.a, F.d("Anti-GBM positive / linear IgG?"), F.b([["Yes", F.e("PLEX + steroids + CYC")], ["No", F.e("ANCA/other GN pathway")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Waiting for biopsy", "Irreversible loss", "Treat on suspicion"],["Missing lung haemorrhage", "Death", "Falling Hb, CT, KCO"],["Not checking ANCA", "Missed relapse risk", "Test both"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Biopsy pattern?", "Linear IgG on GBM.")}
${qa("Intern/MO", "Triple therapy?", "PLEX, steroids, cyclophosphamide.")}
${qa("Specialist", "When withhold?", "Dialysis-dependent + 100% crescents/sclerosis + no lung haemorrhage.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">KDIGO 2021 glomerular diseases guideline — executive summary (via search summary). <a href="https://bibliography.cumc.columbia.edu/node/59296" target="_blank" rel="noopener">Columbia</a></li>
<li id="ref-2">Glomerular diseases guideline summary (via search summary). <a href="https://guidelinecentral.com/guideline/302267" target="_blank" rel="noopener">Guideline Central</a></li>
<li id="ref-3">KDIGO 2021 guideline full text (via search summary). <a href="https://hub.hku.hk/handle/10722/307685" target="_blank" rel="noopener">HKU repository</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["KDIGO rec 11.2.1", "<span class='warn'>Search summary</span>", "KDIGO 2021"],["Epidemiology, dosing, transplant", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "antigbmcalc"]], "qc")}
` }
]
});
