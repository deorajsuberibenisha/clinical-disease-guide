/* Psoriatic arthritis (PsA) — NEW (batch N-209, 22 Dec 2026). Related: psoriasis, spondyloarthritis-adult, reactive-arthritis, ra-adult, gout-adult, uveitis, crohns-adult, nail-disorders, lipids-adult, obesity-adult. Sources (search summaries): Gossec L, et al. EULAR recommendations for the management of PsA with pharmacological therapies: 2023 update (Ann Rheum Dis 2024; PubMed 38499325; PMC11103320; PMC11350422 commentary; Leiden, Tilburg, Geneva, FAU, RegionH, Glasgow repositories): 7 principles, 11 recommendations; rapid csDMARD initiation in peripheral arthritis, methotrexate preferred; bDMARD if target not reached, no preference among modes of action; relevant skin psoriasis → IL-23p40, IL-23p19, IL-17A, IL-17A/F; JAKi primarily after bDMARD failure; IBD/uveitis → monoclonal TNFi; NSAIDs monotherapy only mild and short term. Coates LC, et al. GRAPPA treatment recommendations 2021 update (Nat Rev Rheumatol 2022; PubMed 35293339; PMC9244095; J Rheumatol 2023): six domains (peripheral arthritis, axial, enthesitis, dactylitis, skin, nail) plus related conditions/comorbidities; GRADE-informed; address all active domains; biosimilars and tapering principles. CASPAR criteria, prevalence, X-ray, PEST screening, comorbidities recalled, marked. Calculator: caspar. */
registerPage({
id: "psoriatic-arthritis",
title: "Psoriatic arthritis (PsA)",
subtitle: "Psoriatic arthritis is an inflammatory spondyloarthritis affecting up to about 30% of people with psoriasis. Arthritis usually follows the skin disease, but it can precede it. Domains (GRAPPA): peripheral arthritis (oligo- or polyarticular, DIP-predominant, arthritis mutilans), axial disease, enthesitis (Achilles, plantar fascia), dactylitis (\"sausage digit\"), skin and nail psoriasis (pitting and onycholysis predict PsA). It is rheumatoid factor-negative, with pencil-in-cup erosions and new bone formation on X-ray. Classify with the CASPAR criteria. Screen people with psoriasis (e.g. PEST questionnaire) and refer early. Comorbidities include cardiometabolic disease, obesity, fatty liver, uveitis, IBD and depression. EULAR 2023 treatment: NSAIDs only short term or for mild disease, and local steroid injections. For peripheral arthritis, start a csDMARD rapidly, preferably methotrexate. If the target is not reached, escalate to a biologic (TNF, IL-17 or IL-12/23/IL-23 inhibitor) without preference; prefer IL-17 or IL-23 agents when skin disease is significant, and monoclonal TNF inhibitors with IBD or uveitis. JAK inhibitors come after biologic failure. Axial disease or enthesitis without peripheral arthritis goes straight to a biologic. Aim for remission or low disease activity.",
age: "Adults 30–50", specs: ["rheum","derm"],
keywords: ["psoriatic arthritis","PsA","CASPAR criteria","dactylitis","enthesitis","DIP arthritis","nail pitting arthritis","pencil in cup","methotrexate psoriatic arthritis","biologic IL-17","GRAPPA","EULAR 2023 PsA"],
related: ["psoriasis","spondyloarthritis-adult","reactive-arthritis","ra-adult","gout-adult","uveitis","crohns-adult","nail-disorders","lipids-adult","obesity-adult"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Peripheral PsA: rapid csDMARD, methotrexate preferred; biologic if target missed (any mode); IL-17/IL-23 if skin prominent; TNF mAb if IBD/uveitis;${r(1)} treat all active GRAPPA domains.${r(2)}</p>
<div class="glance">
<div><h4>Who</h4><p>Psoriasis patients.</p></div>
<div><h4>Clues</h4><p>Dactylitis, nails.</p></div>
<div><h4>Classify</h4><p>CASPAR.</p></div>
<div><h4>First</h4><p>Methotrexate.</p></div>
<div><h4>Next</h4><p>Biologic.</p></div>
<div><h4>Also</h4><p>CV risk.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Methotrexate and sulfasalazine are available; biologics are not routinely available — refer to the JDWNRH rheumatology/dermatology service; ask every psoriasis patient about joint pain and swollen digits ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Delay of &gt; 6 months to diagnosis worsens joint outcomes ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>IL-23/IL-17 axis, entheseal inflammation, HLA-B27 (axial), genetic and mechanical triggers.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Choice of first biologic by domain.${r(1,2)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Asymmetric oligoarthritis, DIP joints, dactylitis, heel pain, inflammatory back pain, nail changes, psoriasis (scalp, natal cleft).</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>RA, gout, OA (DIP), reactive arthritis, axial SpA.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>CRP/ESR (may be normal), RF and anti-CCP (usually negative), urate.</li><li>X-ray hands/feet; ultrasound for enthesitis/synovitis.</li><li>Baseline for DMARDs: FBC, LFT, U&E, hepatitis, TB screen before biologics.</li></ul>
` },

{ id: "staging", title: "CASPAR tool", html: `
<p>Tick features: the tool scores CASPAR and suggests treatment.</p>
<div class="calc" data-calc="caspar"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>NSAIDs short term; intra-articular steroid.${r(1)}</li><li>Methotrexate (or sulfasalazine, leflunomide) for peripheral arthritis.${r(1)}</li><li>Biologic if target not met in 3–6 months.${r(1)}</li><li>Axial/enthesitis predominant: NSAID then biologic (csDMARDs ineffective).</li><li>Manage CV risk, weight, alcohol (MTX), smoking.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("methotrexate")}; ${dr("sulfasalazine")}; ${dr("ibuprofen")}; ${dr("prednisolone")} (short bridge, avoid flaring psoriasis on withdrawal); biologics (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>Pregnancy: stop methotrexate 3 months before; sulfasalazine/certolizumab options.</li><li>Fatty liver: caution with MTX.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["Swollen toe + nail pitting, no rash", "Look for hidden psoriasis; PsA likely"],["MTX with ALT rising", "Review dose, alcohol, NAFLD"],["Uveitis + PsA", "Monoclonal TNFi"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Joint destruction, disability, CV disease, depression.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Treat-to-target every 3 months until controlled; DMARD monitoring.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Psoriasis + joint pain", [F.s("Domains active?"), F.a, F.d("Peripheral arthritis?"), F.b([["Yes", F.e("Methotrexate → biologic")], ["No (axial/enthesitis)", F.e("NSAID → biologic")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Calling it OA of DIPs", "Delay", "Nails, dactylitis"],["Systemic steroid alone", "Psoriasis flare", "DMARD"],["Ignoring CV risk", "Excess mortality", "Screen"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Sausage digit?", "Dactylitis.")}
${qa("Intern/MO", "First DMARD?", "Methotrexate.")}
${qa("Specialist", "Biologic with prominent skin?", "IL-17 or IL-23 inhibitor.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Gossec L, et al. EULAR PsA recommendations 2023 update (PubMed 38499325) (via search summary). <a href="https://pubmed.ncbi.nlm.nih.gov/38499325/" target="_blank" rel="noopener">PubMed</a></li>
<li id="ref-2">Coates LC, et al. GRAPPA treatment recommendations 2021 (PubMed 35293339) (via search summary). <a href="https://www.pubmed.gov/35293339/" target="_blank" rel="noopener">PubMed</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["EULAR treatment sequence, GRAPPA domains", "<span class='warn'>Search summary</span>", "EULAR/GRAPPA"],["CASPAR, prevalence, X-ray", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "caspar"]], "qc")}
` }
]
});
