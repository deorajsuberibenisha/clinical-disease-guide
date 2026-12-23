/* Cryoglobulinaemic vasculitis — NEW (batch N-188, 22 Dec 2026). Related: vasculitis-adult, polyarteritis-nodosa, hepatitis-adult, sjogren-syndrome, sle-adult, glomerular-adult, neuropathy-adult, waldenstrom-macroglobulinaemia, myeloma-adult, mgus, leg-ulcer-approach. Sources (search summaries): HCV-related CryoVas treatment reviews (PMC8960698; PMC7383649 2020; Sorbonne HAL reviews 03061298, 02934756, 02998024; PMC5522247; Curr Treat Options Rheum 2016 s40674-016-0048-5; PubMed 31741077 Understanding the cryoglobulinemias): DAAs often highly effective/initial in mild–moderate disease; rituximab ± antivirals main option in severe/refractory; rituximab may precede antivirals in organ/life-threatening; rituximab if antivirals contraindicated/failed; refractory — other B-cell therapies, low-dose IL-2; symptomatic vasculitis in 5–10% of HCV cryoglobulinaemia, circulating cryoglobulins in up to 40% chronic HCV. Systematic review 2023 (PMC10648453): rituximab effective/safe alone or with antivirals. PMC4359800 combined therapy. Brouet types, warm sample collection (37 °C), low C4, RF positive, MPGN, plasma exchange, glucocorticoids short, type I management of clone recalled, marked. Calculator: cryocheck. */
registerPage({
id: "cryoglobulinaemic-vasculitis",
title: "Cryoglobulinaemic vasculitis",
subtitle: "Cryoglobulinaemic vasculitis is a small-vessel vasculitis caused by cold-precipitating immunoglobulins. Mixed (type II/III) cryoglobulinaemia is mostly due to hepatitis C, and also to Sjögren syndrome, SLE and B-cell lymphoma. Type I (monoclonal) occurs with myeloma, Waldenström or MGUS. Typical features are the Meltzer triad (purpura, arthralgia, weakness), peripheral neuropathy, membranoproliferative glomerulonephritis, leg ulcers and low C4. Up to 40% of people with chronic HCV have circulating cryoglobulins, but only 5–10% develop vasculitis. Treat the cause (direct-acting antivirals for HCV). Use rituximab for severe or refractory disease, and plasma exchange for life-threatening disease.",
age: "Adults 45–65", specs: ["rheum","neph","medicine"],
keywords: ["cryoglobulinaemia","cryoglobulinemic vasculitis","mixed cryoglobulinaemia","hepatitis C vasculitis","palpable purpura","low C4","membranoproliferative glomerulonephritis","Meltzer triad","rheumatoid factor positive","type I cryoglobulin","rituximab vasculitis","direct-acting antivirals"],
related: ["vasculitis-adult","polyarteritis-nodosa","hepatitis-adult","sjogren-syndrome","sle-adult","glomerular-adult","neuropathy-adult","waldenstrom-macroglobulinaemia","myeloma-adult","mgus","leg-ulcer-approach"],
updated: "22 Dec 2026", review: "Dec 2027", evidenceTo: "Dec 2026",
sections: [
{ id: "glance", title: "At a glance", html: `
<p class="lead">Circulating cryoglobulins in up to 40% of chronic HCV, vasculitis in 5–10%;${r(1)} DAAs first for non-severe HCV-CryoVas;${r(2)} rituximab for severe/refractory disease.${r(3)}</p>
<div class="glance">
<div><h4>Triad</h4><p>Purpura, arthralgia, weakness.</p></div>
<div><h4>Cause</h4><p>HCV mostly.</p></div>
<div><h4>Lab</h4><p>Low C4, RF+.</p></div>
<div><h4>Kidney</h4><p>MPGN.</p></div>
<div><h4>Treat</h4><p>DAA / rituximab.</p></div>
<div><h4>Sample</h4><p>Keep at 37 °C.</p></div>
</div>
${box("bt", "Bhutan note", `<p>Palpable purpura with low C4 and positive RF should prompt HCV and HBV testing; DAAs for hepatitis C are available through the national programme ${LB.loc()}. Cryoglobulin samples must be kept warm (37 °C) until the lab separates them — false negatives are common ${LB.loc()}.</p>${LB.bt()}`)}
` },

{ id: "overview", title: "Overview", html: `
<p>Types: I monoclonal (haematological malignancy); II monoclonal IgM-RF + polyclonal IgG; III polyclonal ${LB.exp()}.</p>
` },

{ id: "patho", title: "Pathophysiology", html: `
<p>Chronic B-cell stimulation (HCV) → RF-type immune complexes that precipitate in cold, deposit in small vessels, activate complement; type I causes hyperviscosity/occlusion.</p>
` },

{ id: "conflicts", title: "Where sources differ", html: `
<p>Timing of rituximab vs antivirals in severe disease.${r(2,3)}</p>
` },

{ id: "presentation", title: "Clinical features", html: `
<p>Palpable purpura of legs (often after standing/cold), arthralgia, fatigue, sensory neuropathy, Raynaud, leg ulcers, glomerulonephritis (haematuria, proteinuria, hypertension), sicca, rarely GI or CNS vasculitis; type I — acrocyanosis, digital necrosis, hyperviscosity.</p>
` },

{ id: "ddx", title: "Differential", html: `
<p>IgA vasculitis, ANCA vasculitis, SLE, PAN, drug vasculitis, endocarditis, hypocomplementaemic urticarial vasculitis.</p>
` },

{ id: "invest", title: "Investigations", html: `
<ul><li>Cryoglobulins (warm collection), cryocrit and immunofixation; C3, C4 (low C4), RF.</li><li>HCV antibody/RNA, HBV, HIV; SPEP/free light chains; ANA, anti-Ro.</li><li>Urinalysis, creatinine, PCR; skin or kidney biopsy; nerve studies.</li></ul>
` },

{ id: "staging", title: "Cryoglobulinaemia tool", html: `
<p>Tick features: the tool grades severity and suggests treatment.</p>
<div class="calc" data-calc="cryocheck"></div>
` },

{ id: "manage", title: "Management", html: `
<ul><li>HCV-related, non-severe: DAA therapy.${r(2)}</li><li>Severe (GN, neuropathy, ulcers, GI/CNS): rituximab ± short glucocorticoids, with DAAs.${r(3)}</li><li>Life-threatening/hyperviscosity: plasma exchange.</li><li>Type I: treat the clone (haematology).</li><li>Avoid cold; treat ulcers; BP and renal care.</li></ul>
` },

{ id: "drugs", title: "Medicines", html: `
<p>${dr("prednisolone")}; ${dr("methylprednisolone")}; ${dr("cyclophosphamide")}; rituximab, sofosbuvir-based DAAs (plain text).</p>
` },

{ id: "populations", title: "Special groups", html: `
<ul><li>HBV co-infection: antiviral prophylaxis before rituximab.</li><li>CKD: DAA choice by eGFR.</li></ul>
` },

{ id: "scenarios", title: "Hard situations", html: `
${tbl(["Situation", "Approach"], [["HCV patient with leg purpura and proteinuria", "Cryoglobulins, C4, kidney biopsy; DAA + rituximab"],["Cryoglobulins negative but strong suspicion", "Repeat with warm collection"],["Digital necrosis with IgM paraprotein", "Type I — haematology, plasma exchange"]])}
` },

{ id: "complications", title: "Complications", html: `
<p>Kidney failure, neuropathy, ulcers, B-cell lymphoma, infection on therapy.</p>
` },

{ id: "followup", title: "Follow-up", html: `
<p>Cryocrit, C4, renal function, HCV RNA (SVR), lymphoma surveillance.</p>
` },

{ id: "images", title: "Images", html: `
<p>No licensed image used.</p>
` },

{ id: "flows", title: "Clinical flowchart", html: `
${F.chart("Purpura + arthralgia ± neuropathy/GN", [F.s("Cryoglobulins (warm), C4, RF, HCV"), F.a, F.d("Severity?"), F.b([["Non-severe HCV", F.e("DAAs")], ["Severe", F.e("Rituximab ± GC + DAAs; PLEX if life-threatening")]])])}
` },

{ id: "pearls", title: "Clinical pearls and common mistakes", html: `
${tbl(["Mistake", "Why harmful", "Prevention"], [["Sample not kept warm", "False negative", "37 °C transport"],["Immunosuppression without treating HCV", "Viral progression", "DAAs"],["Missing lymphoma", "Delayed cancer care", "SPEP, imaging"]])}
` },

{ id: "qbank", title: "Question bank", html: `
${qa("Student", "Commonest cause of mixed cryoglobulinaemia?", "Hepatitis C.")}
${qa("Intern/MO", "Typical complement finding?", "Low C4.")}
${qa("Specialist", "Severe disease treatment?", "Rituximab ± antivirals.")}
` },

{ id: "refs", title: "References", html: `
<ol>
<li id="ref-1">Review of HCV-associated cryoglobulinaemia (PMC8960698) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8960698" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-2">Treatment of HCV-related cryoglobulinaemic vasculitis (PMC7383649) (via search summary). <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7383649" target="_blank" rel="noopener">PMC</a></li>
<li id="ref-3">Rituximab in HCV cryoglobulinaemic vasculitis: systematic review (PMC10648453) (via search summary). <a href="https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10648453/" target="_blank" rel="noopener">PMC</a></li></ol>
` },

{ id: "qc", title: "Quality check and review status", html: `
${tbl(["Check", "Result", "Note"], [["DAA-first, rituximab severe, prevalence", "<span class='warn'>Search summary</span>", "Reviews"],["Types, lab handling, PLEX", "<span class='warn'>Recalled</span>", "Marked"],["Calculator", "<span class='pass'>Tested</span>", "cryocheck"]], "qc")}
` }
]
});
